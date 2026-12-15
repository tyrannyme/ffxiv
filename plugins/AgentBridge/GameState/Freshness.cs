using System;
using System.Collections.Generic;
using System.Linq;
using Dalamud.Game.Inventory;

namespace AgentBridge.GameState;

/// <summary>How a data source is populated relative to client memory / network.</summary>
public enum FreshnessKind
{
    /// <summary>Always in client memory while logged in; revalidated on each successful read.</summary>
    Live,

    /// <summary>Server-backed; only trustworthy after the client has fetched it (UI open / events).</summary>
    Fetched,

    /// <summary>Rolling buffer of events observed since plugin load.</summary>
    Buffered,

    /// <summary>Computed on demand (can be heavy); revalidated when the scan runs.</summary>
    OnDemand,
}

/// <summary>Per-source revalidation metadata returned on the HTTP API.</summary>
public sealed record FreshnessMeta(
    string Source,
    string Kind,
    DateTimeOffset? RevalidatedAt,
    DateTimeOffset? FirstObservedAt,
    string Note,
    bool EverRevalidated,
    string? LastTrigger = null);

/// <summary>Answer to a request with <c>?format=raw</c>.</summary>
public sealed record ApiEnvelope<T>(T Data, FreshnessMeta Meta);

/// <summary>Per-inventory-container freshness (included inside inventory data).</summary>
public sealed record ContainerFreshness(
    string Container,
    string Kind,
    DateTimeOffset? RevalidatedAt,
    string Note,
    bool EverRevalidated,
    int ItemCount,
    string? LastTrigger = null);

public sealed record FreshnessSnapshot(
    DateTimeOffset CapturedAt,
    IReadOnlyList<FreshnessMeta> Sources,
    IReadOnlyList<ContainerFreshness> InventoryContainers);

/// <summary>Remembers when each data source was last known to be current. Safe to use from any thread.</summary>
public sealed class FreshnessRegistry
{
    private readonly object gate = new();
    private readonly Dictionary<string, Entry> sources = new(StringComparer.OrdinalIgnoreCase);
    private readonly Dictionary<GameInventoryType, Entry> containers = new();

    public FreshnessRegistry()
    {
        // Live always-on character/world state
        Register(FreshnessKeys.Session, FreshnessKind.Live,
            "Live client session (login, zone, map, PvP). Revalidated on each read while the plugin is loaded.");
        Register(FreshnessKeys.Player, FreshnessKind.Live,
            "Live local player meta + body. Revalidated on each read when logged in and player state is loaded.");
        Register(FreshnessKeys.Conditions, FreshnessKind.Live,
            "Live condition flags. Revalidated on each read.");
        Register(FreshnessKeys.Targets, FreshnessKind.Live,
            "Live target manager. Revalidated on each read.");
        Register(FreshnessKeys.Party, FreshnessKind.Live,
            "Live party/alliance list. Revalidated on each read.");
        Register(FreshnessKeys.Friends, FreshnessKind.OnDemand,
            "Client friend-list proxy. Cached by the game; open Friend List if entries or locations appear missing.");
        Register(FreshnessKeys.FreeCompanyMembers, FreshnessKind.OnDemand,
            "Client Free Company member proxy. Open Free Company > Members if entries or locations appear missing.");
        Register(FreshnessKeys.Buddies, FreshnessKind.Live,
            "Live companion/pet/battle buddies. Revalidated on each read.");
        Register(FreshnessKeys.Duty, FreshnessKind.Live,
            "Live duty state; also updated on duty start/wipe/recommence/complete events when hooked.");
        Register(FreshnessKeys.Fates, FreshnessKind.Live,
            "Live FATE table for the current area. Revalidated on each read.");
        Register(FreshnessKeys.Aetherytes, FreshnessKind.Live,
            "Live unlocked aetheryte list. Revalidated on each read.");
        Register(FreshnessKeys.JobGauge, FreshnessKind.Live,
            "Live job gauge for the current class/job. Revalidated on each read.");
        Register(FreshnessKeys.Unlocks, FreshnessKind.Live,
            "Unlock list-loaded flags + row queries. Achievement/title lists need the player to open those UIs once.");
        Register(FreshnessKeys.GameGui, FreshnessKind.Live,
            "Live UI hover / hidden state. Revalidated on each read.");
        Register(FreshnessKeys.GameConfig, FreshnessKind.Live,
            "Sample of client config values. Revalidated on each read.");
        Register(FreshnessKeys.Input, FreshnessKind.Live,
            "Live keyboard/gamepad snapshot. Revalidated on each read.");
        Register(FreshnessKeys.Health, FreshnessKind.Live,
            "Plugin + HTTP health. Revalidated on each read.");
        Register(FreshnessKeys.Freshness, FreshnessKind.Live,
            "Freshness registry dump. Revalidated on each read of /v1/freshness.");

        // On-demand scans
        Register(FreshnessKeys.Nearby, FreshnessKind.OnDemand,
            "Object-table scan at request time. Revalidated when /v1/nearby (or state?nearby=1) runs.");
        Register(FreshnessKeys.Object, FreshnessKind.OnDemand,
            "Single object lookup by entity id. Revalidated on each lookup.");
        Register(FreshnessKeys.Appearance, FreshnessKind.Live,
            "What the game draws for a character near you, matched to items by model. Ambiguous models list candidates.");
        Register(FreshnessKeys.Examine, FreshnessKind.Fetched,
            "Last CharacterInspect / Examine inventory. Open Examine on a player to revalidate; holds only the most recent examinee.");
        Register(FreshnessKeys.Inventory, FreshnessKind.Fetched,
            "Aggregate inventory view. Per-container revalidatedAt is authoritative; always-resident bags revalidate on read, remote containers only after fetch/UI/events.");
        Register(FreshnessKeys.Currency, FreshnessKind.Live,
            "Gil, Grand Company seals, tomestones, MGP, Wolf Marks, Allied Seals, and elemental crystals from Currency + Crystals containers.");
        Register(FreshnessKeys.Equipment, FreshnessKind.Live,
            "Currently equipped gear (EquippedItems container): slots, item level, glamour, dyes, materia, condition. Always resident; revalidated on each read.");
        Register(FreshnessKeys.State, FreshnessKind.OnDemand,
            "Composite capture. Nested sources keep their own freshness; heavy sections only if requested.");

        // Buffered / event streams
        Register(FreshnessKeys.Chat, FreshnessKind.Buffered,
            "Rolling chat buffer since plugin load. revalidatedAt = last chat message observed (empty until first message).");
        Register(FreshnessKeys.Events, FreshnessKind.Buffered,
            "Persisted rolling game-event log (SQLite). revalidatedAt = last event appended; survives plugin reload.");
        Register(FreshnessKeys.MarketBoard, FreshnessKind.Buffered,
            "Last market offerings/history/tax rates. Open the market board (and request an item) to revalidate.");
        Register(FreshnessKeys.PartyFinder, FreshnessKind.Buffered,
            "Rolling PF listings since plugin load. Open Party Finder and browse/search so listing packets arrive.");

        // Fetched remote storage (UI / network)
        Register(FreshnessKeys.SaddleBag, FreshnessKind.Fetched,
            "Chocobo saddlebag. Open Inventory Buddy / saddlebag UI so the server fills containers; then inventory events revalidate.");
        Register(FreshnessKeys.FreeCompanyChest, FreshnessKind.Fetched,
            "Free Company chest. Open the company chest at the FC chest to revalidate.");
        Register(FreshnessKeys.Retainer, FreshnessKind.Fetched,
            "Retainer inventory/market. Summon and open a retainer to revalidate that retainer's containers.");
        Register(FreshnessKeys.Armoire, FreshnessKind.Fetched,
            "Armoire. Only whether its window was opened is known, not its contents.");
        Register(FreshnessKeys.GlamourDresser, FreshnessKind.Fetched,
            "Glamour dresser. Only whether its window was opened in this zone is known, not its contents.");
        Register(FreshnessKeys.Mail, FreshnessKind.Fetched,
            "Mailbox. Only whether its window was opened is known, not the letters.");

        Register(FreshnessKeys.Nav, FreshnessKind.Live,
            "vnavmesh + Lifestream status and actions. Status is live IPC; movement/teleport are write actions.");
        Register(FreshnessKeys.Travel, FreshnessKind.Live,
            "Lifestream travel actions (aetheryte, aethernet, world, housing).");
        Register(FreshnessKeys.Screenshot, FreshnessKind.OnDemand,
            "Screenshot of the game as PNG, taken at request time. hideHud=1 hides the HUD for it.");

        // Seed known container classifications
        foreach (var type in InventoryClassifier.AlwaysResident)
            EnsureContainer(type, FreshnessKind.Live, InventoryClassifier.Note(type));
        foreach (var type in InventoryClassifier.ServerFetched)
            EnsureContainer(type, FreshnessKind.Fetched, InventoryClassifier.Note(type));
    }

    public void Register(string source, FreshnessKind kind, string note)
    {
        lock (gate)
        {
            sources[source] = new Entry(source, kind, note);
        }
    }

    public void MarkRevalidated(string source, string trigger)
    {
        lock (gate)
        {
            if (!sources.TryGetValue(source, out var entry))
            {
                entry = new Entry(source, FreshnessKind.Fetched, "Unknown source.");
                sources[source] = entry;
            }

            entry.Touch(trigger);
        }
    }

    /// <summary>Live sources: stamp revalidatedAt to now when the API successfully reads them.</summary>
    public void TouchLiveRead(string source, string? trigger = "api_read")
    {
        lock (gate)
        {
            if (!sources.TryGetValue(source, out var entry))
                return;
            if (entry.Kind is FreshnessKind.Live or FreshnessKind.OnDemand)
                entry.Touch(trigger);
        }
    }

    public void MarkContainerRevalidated(GameInventoryType type, string? trigger = null)
    {
        lock (gate)
        {
            var entry = EnsureContainer(type, InventoryClassifier.Kind(type), InventoryClassifier.Note(type));
            entry.Touch(trigger);

            if (InventoryClassifier.IsSaddle(type))
                MarkRevalidatedUnlocked(FreshnessKeys.SaddleBag, trigger ?? $"inventory:{type}");
            else if (InventoryClassifier.IsFreeCompany(type))
                MarkRevalidatedUnlocked(FreshnessKeys.FreeCompanyChest, trigger ?? $"inventory:{type}");
            else if (InventoryClassifier.IsRetainer(type))
                MarkRevalidatedUnlocked(FreshnessKeys.Retainer, trigger ?? $"inventory:{type}");
            else if (type is GameInventoryType.Examine)
                MarkRevalidatedUnlocked(FreshnessKeys.Examine, trigger ?? $"inventory:{type}");

            MarkRevalidatedUnlocked(FreshnessKeys.Inventory, trigger ?? $"inventory:{type}");
        }
    }

    /// <summary>
    /// A window opened, but its data may not have arrived yet, so this does not count as current.
    /// </summary>
    public void MarkUiOpened(string source, string note)
    {
        lock (gate)
        {
            if (!sources.TryGetValue(source, out var entry))
            {
                entry = new Entry(source, FreshnessKind.Fetched, note);
                sources[source] = entry;
            }

            entry.MarkPending("ui_open_pending", note);
        }
    }

    /// <summary>Data for this source is no longer trustworthy (e.g. zone clear).</summary>
    public void Invalidate(string source, string note)
    {
        lock (gate)
        {
            if (!sources.TryGetValue(source, out var entry))
            {
                entry = new Entry(source, FreshnessKind.Fetched, note);
                sources[source] = entry;
            }

            entry.Invalidate("invalidated", note);
        }
    }

    public FreshnessMeta GetMeta(string source)
    {
        lock (gate)
        {
            if (!sources.TryGetValue(source, out var entry))
            {
                return new FreshnessMeta(
                    source,
                    FreshnessKind.Fetched.ToString().ToLowerInvariant(),
                    null,
                    null,
                    "Unknown source — not registered.",
                    false);
            }

            return entry.ToMeta();
        }
    }

    public ContainerFreshness GetContainerMeta(GameInventoryType type, int itemCount)
    {
        lock (gate)
        {
            var entry = EnsureContainer(type, InventoryClassifier.Kind(type), InventoryClassifier.Note(type));

            // These containers are always in memory, so reading one shows its current contents.
            if (entry.Kind == FreshnessKind.Live)
                entry.Touch("container_read");

            var meta = entry.ToMeta();
            return new ContainerFreshness(
                type.ToString(),
                meta.Kind,
                meta.RevalidatedAt,
                meta.Note,
                meta.EverRevalidated,
                itemCount,
                meta.LastTrigger);
        }
    }

    public FreshnessSnapshot Snapshot()
    {
        lock (gate)
        {
            var sourceList = sources.Values
                .OrderBy(e => e.Source, StringComparer.OrdinalIgnoreCase)
                .Select(e => e.ToMeta())
                .ToList();

            var containerList = containers
                .OrderBy(kv => kv.Key.ToString(), StringComparer.OrdinalIgnoreCase)
                .Select(kv =>
                {
                    var m = kv.Value.ToMeta();
                    return new ContainerFreshness(
                        kv.Key.ToString(),
                        m.Kind,
                        m.RevalidatedAt,
                        m.Note,
                        m.EverRevalidated,
                        ItemCount: -1,
                        m.LastTrigger);
                })
                .ToList();

            return new FreshnessSnapshot(DateTimeOffset.UtcNow, sourceList, containerList);
        }
    }

    public void ResetSession()
    {
        lock (gate)
        {
            foreach (var entry in sources.Values)
                entry.ResetKeepRegistration();
            foreach (var entry in containers.Values)
                entry.ResetKeepRegistration();
        }
    }

    /// <summary>The caller must hold <see cref="gate"/>.</summary>
    private void MarkRevalidatedUnlocked(string source, string? trigger)
    {
        if (!sources.TryGetValue(source, out var entry))
            return;
        entry.Touch(trigger);
    }

    /// <summary>The caller must hold <see cref="gate"/>.</summary>
    private Entry EnsureContainer(GameInventoryType type, FreshnessKind kind, string note)
    {
        if (!containers.TryGetValue(type, out var entry))
        {
            entry = new Entry(type.ToString(), kind, note);
            containers[type] = entry;
        }

        return entry;
    }

    private sealed class Entry
    {
        public Entry(string source, FreshnessKind kind, string note)
        {
            Source = source;
            Kind = kind;
            Note = note;
            registeredNote = note;
        }

        /// <summary>The general note, replaced by a more specific one while the data is pending or cleared.</summary>
        private readonly string registeredNote;

        public string Source { get; }
        public FreshnessKind Kind { get; }
        public string Note { get; private set; }
        public DateTimeOffset? RevalidatedAt { get; private set; }
        public DateTimeOffset? FirstObservedAt { get; private set; }
        public string? LastTrigger { get; private set; }

        public void Touch(string? trigger)
        {
            var now = DateTimeOffset.UtcNow;
            FirstObservedAt ??= now;
            RevalidatedAt = now;
            if (trigger is not null)
                LastTrigger = trigger;
            Note = registeredNote;
        }

        /// <summary>UI opened / waiting for data — do not claim revalidated.</summary>
        public void MarkPending(string trigger, string note)
        {
            FirstObservedAt ??= DateTimeOffset.UtcNow;
            LastTrigger = trigger;
            Note = note;
        }

        public void Invalidate(string trigger, string note)
        {
            RevalidatedAt = null;
            LastTrigger = trigger;
            Note = note;
        }

        public void ResetKeepRegistration()
        {
            RevalidatedAt = null;
            FirstObservedAt = null;
            LastTrigger = null;
            Note = registeredNote;
        }

        public FreshnessMeta ToMeta() => new(
            Source,
            Kind.ToString().ToLowerInvariant(),
            RevalidatedAt,
            FirstObservedAt,
            Note,
            RevalidatedAt is not null,
            LastTrigger);
    }
}

public static class FreshnessKeys
{
    public const string Health = "health";
    public const string Session = "session";
    public const string Player = "player";
    public const string Conditions = "conditions";
    public const string Targets = "targets";
    public const string Nearby = "nearby";
    public const string Party = "party";
    public const string Friends = "friends";
    public const string FreeCompanyMembers = "free-company-members";
    public const string Buddies = "buddies";
    public const string Duty = "duty";
    public const string Fates = "fates";
    public const string Inventory = "inventory";
    public const string Currency = "currency";
    public const string Equipment = "equipment";
    public const string Aetherytes = "aetherytes";
    public const string JobGauge = "job-gauge";
    public const string Unlocks = "unlocks";
    public const string Chat = "chat";
    public const string Events = "events";
    public const string MarketBoard = "market-board";
    public const string PartyFinder = "party-finder";
    public const string GameGui = "game-gui";
    public const string GameConfig = "game-config";
    public const string Input = "input";
    public const string Object = "object";
    public const string Appearance = "appearance";
    public const string Examine = "examine";
    public const string State = "state";
    public const string Freshness = "freshness";
    public const string SaddleBag = "saddlebag";
    public const string FreeCompanyChest = "free-company-chest";
    public const string Retainer = "retainer";
    public const string Armoire = "armoire";
    public const string GlamourDresser = "glamour-dresser";
    public const string Mail = "mail";
    public const string Nav = "nav";
    public const string Travel = "travel";
    public const string Screenshot = "screenshot";
}

/// <summary>Which inventory containers are always resident vs server-fetched.</summary>
public static class InventoryClassifier
{
    public static readonly GameInventoryType[] AlwaysResident =
    [
        GameInventoryType.Inventory1,
        GameInventoryType.Inventory2,
        GameInventoryType.Inventory3,
        GameInventoryType.Inventory4,
        GameInventoryType.EquippedItems,
        GameInventoryType.Currency,
        GameInventoryType.Crystals,
        GameInventoryType.KeyItems,
        GameInventoryType.ArmoryOffHand,
        GameInventoryType.ArmoryHead,
        GameInventoryType.ArmoryBody,
        GameInventoryType.ArmoryHands,
        GameInventoryType.ArmoryWaist,
        GameInventoryType.ArmoryLegs,
        GameInventoryType.ArmoryFeets,
        GameInventoryType.ArmoryEar,
        GameInventoryType.ArmoryNeck,
        GameInventoryType.ArmoryWrist,
        GameInventoryType.ArmoryRings,
        GameInventoryType.ArmorySoulCrystal,
        GameInventoryType.ArmoryMainHand,
    ];

    public static readonly GameInventoryType[] ServerFetched =
    [
        GameInventoryType.SaddleBag1,
        GameInventoryType.SaddleBag2,
        GameInventoryType.PremiumSaddleBag1,
        GameInventoryType.PremiumSaddleBag2,
        GameInventoryType.RetainerPage1,
        GameInventoryType.RetainerPage2,
        GameInventoryType.RetainerPage3,
        GameInventoryType.RetainerPage4,
        GameInventoryType.RetainerPage5,
        GameInventoryType.RetainerPage6,
        GameInventoryType.RetainerPage7,
        GameInventoryType.RetainerEquippedItems,
        GameInventoryType.RetainerGil,
        GameInventoryType.RetainerCrystals,
        GameInventoryType.RetainerMarket,
        GameInventoryType.FreeCompanyPage1,
        GameInventoryType.FreeCompanyPage2,
        GameInventoryType.FreeCompanyPage3,
        GameInventoryType.FreeCompanyPage4,
        GameInventoryType.FreeCompanyPage5,
        GameInventoryType.FreeCompanyGil,
        GameInventoryType.FreeCompanyCrystals,
        GameInventoryType.Mail,
        GameInventoryType.MailEdit,
        GameInventoryType.Examine,
    ];

    public static FreshnessKind Kind(GameInventoryType type) =>
        AlwaysResident.Contains(type) ? FreshnessKind.Live : FreshnessKind.Fetched;

    public static bool IsSaddle(GameInventoryType type) =>
        type is GameInventoryType.SaddleBag1 or GameInventoryType.SaddleBag2
            or GameInventoryType.PremiumSaddleBag1 or GameInventoryType.PremiumSaddleBag2;

    public static bool IsFreeCompany(GameInventoryType type) =>
        type is GameInventoryType.FreeCompanyPage1 or GameInventoryType.FreeCompanyPage2
            or GameInventoryType.FreeCompanyPage3 or GameInventoryType.FreeCompanyPage4
            or GameInventoryType.FreeCompanyPage5 or GameInventoryType.FreeCompanyGil
            or GameInventoryType.FreeCompanyCrystals;

    public static bool IsRetainer(GameInventoryType type) =>
        type is GameInventoryType.RetainerPage1 or GameInventoryType.RetainerPage2
            or GameInventoryType.RetainerPage3 or GameInventoryType.RetainerPage4
            or GameInventoryType.RetainerPage5 or GameInventoryType.RetainerPage6
            or GameInventoryType.RetainerPage7 or GameInventoryType.RetainerEquippedItems
            or GameInventoryType.RetainerGil or GameInventoryType.RetainerCrystals
            or GameInventoryType.RetainerMarket;

    public static string Note(GameInventoryType type)
    {
        if (AlwaysResident.Contains(type))
            return $"{type}: always in client memory while logged in. revalidatedAt updates on inventory change events and on read.";

        if (IsSaddle(type))
            return $"{type}: server-fetched. Open saddlebag / Inventory Buddy; revalidated on inventory events for this container.";

        if (IsFreeCompany(type))
            return $"{type}: server-fetched. Open the Free Company chest; revalidated on inventory events.";

        if (IsRetainer(type))
            return $"{type}: server-fetched. Open the relevant retainer; revalidated on inventory events.";

        if (type is GameInventoryType.Mail or GameInventoryType.MailEdit)
            return $"{type}: mail attachment staging, not a full mailbox. Letters are not readable.";

        if (type is GameInventoryType.Examine)
            return $"{type}: last examined player's gear/glamour. Examine a player (CharacterInspect) to revalidate.";

        return $"{type}: availability depends on whether the client has loaded this container this session.";
    }
}

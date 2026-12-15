using System;
using System.Linq;
using System.Numerics;
using AgentBridge.GameState;
using AgentBridge.Navigation;
using Dalamud.Bindings.ImGui;
using Dalamud.Interface.Utility;
using Dalamud.Interface.Windowing;

namespace AgentBridge.Windows;

public class MainWindow : Window, IDisposable
{
    private readonly Plugin plugin;

    private bool includeNearby = true;
    private bool includeInventory;
    private int nearbyDistance = 50;
    private int nearbyLimit = 30;
    private bool nearbyPlayersOnly;
    private string unlockKind = "mount";
    private int unlockRowId;
    private UnlockQueryResult? lastUnlockQuery;

    public MainWindow(Plugin plugin)
        : base("Agent Bridge##AgentBridgeMain")
    {
        SizeConstraints = new WindowSizeConstraints
        {
            MinimumSize = new Vector2(420, 320),
            MaximumSize = new Vector2(float.MaxValue, float.MaxValue),
        };

        this.plugin = plugin;
    }

    public void Dispose() { }

    public override void Draw()
    {
        ImGui.TextUnformatted("Lets Agent XIV see and act in the game.");
        ImGui.TextDisabled("This is what it can read right now.");
        ImGui.Spacing();

        if (ImGui.Button("Settings"))
            plugin.ToggleConfigUi();

        ImGui.SameLine();
        ImGui.TextDisabled($"Captured each frame · {DateTimeOffset.Now:HH:mm:ss}");

        DrawHttpStatus();

        ImGui.Separator();
        ImGuiHelpers.ScaledDummy(4f);

        var gs = plugin.GameState;
        var session = gs.GetSession();
        var player = gs.GetPlayer();

        DrawSection("Navigation", () => DrawNavigation(plugin.Navigation.GetStatus()));
        DrawSection("Freshness", () => DrawFreshness(gs.GetFreshness()));
        DrawSection("Session", () => DrawSession(session));
        DrawSection("Player", () => DrawPlayer(player));
        DrawSection("Conditions", () => DrawConditions(gs.GetConditions()));
        DrawSection("Targets", () => DrawTargets(gs.GetTargets()));
        DrawSection("Examine (last)", () => DrawExamine(gs.GetExamine()));
        DrawSection("Target appearance", () => DrawTargetAppearance(gs));
        DrawSection("Nearby", () => DrawNearby(gs));
        DrawSection("Party", () => DrawParty(gs.GetParty()));
        DrawSection("Buddies", () => DrawBuddies(gs.GetBuddies()));
        DrawSection("Duty", () => DrawDuty(gs.GetDuty()));
        DrawSection("FATEs", () => DrawFates(gs.GetFates()));
        DrawSection("Inventory", () => DrawInventory(gs));
        DrawSection("Aetherytes", () => DrawAetherytes(gs.GetAetherytes()));
        DrawSection("Job gauge", () => DrawJobGauge(gs.GetJobGauge()));
        DrawSection("Unlocks", () => DrawUnlocks(gs));
        DrawSection("Chat buffer", () => DrawChat(gs.GetChat()));
        DrawSection("Market board", () => DrawMarket(gs.GetMarketBoard()));
        DrawSection("Party Finder buffer", () => DrawPartyFinder(gs.GetPartyFinder()));
        DrawSection("Game GUI", () => DrawGameGui(gs.GetGameGui()));
        DrawSection("Game config (sample)", () => DrawGameConfig(gs.GetGameConfigSample()));
        DrawSection("Input", () => DrawInput(gs.GetInput(includeKeyboardScan: true)));
    }

    private void DrawHttpStatus()
    {
        var server = plugin.HttpServer;
        if (server is { IsListening: true })
        {
            ImGui.TextColored(new Vector4(0.45f, 0.85f, 0.5f, 1f), $"HTTP {server.BaseUrl}");
            ImGui.SameLine();
            ImGui.TextDisabled($"Try it: curl -s {server.BaseUrl}v1/player");
        }
        else if (!plugin.Configuration.HttpEnabled)
        {
            ImGui.TextDisabled("HTTP disabled (enable in Settings).");
        }
        else if (server?.LastError is { } err)
        {
            ImGui.TextColored(new Vector4(1f, 0.4f, 0.4f, 1f), $"HTTP error: {err}");
        }
        else
        {
            ImGui.TextColored(new Vector4(1f, 0.65f, 0.3f, 1f), "HTTP not listening.");
        }
    }

    private static void DrawSection(string title, Action body)
    {
        if (ImGui.CollapsingHeader(title))
        {
            ImGui.Indent();
            try { body(); }
            catch (Exception ex)
            {
                ImGui.TextColored(new Vector4(1f, 0.4f, 0.4f, 1f), $"Error: {ex.Message}");
            }

            ImGui.Unindent();
            ImGuiHelpers.ScaledDummy(2f);
        }
    }

    private static void Line(string label, string? value)
    {
        ImGui.TextUnformatted($"{label}: {value ?? "—"}");
    }

    private static void DrawNavigation(NavStatusSnapshot n)
    {
        ImGui.TextUnformatted($"vnavmesh: {(n.VnavmeshLoaded ? (n.VnavmeshReady ? "ready" : $"building {n.BuildProgress:P0}") : "not loaded")}");
        ImGui.TextUnformatted($"pathing: {(n.PathRunning ? $"yes ({n.WaypointCount} wp)" : n.PathfindInProgress ? "pathfind…" : "no")}");
        ImGui.TextUnformatted($"Lifestream: {(n.LifestreamLoaded ? (n.LifestreamBusy ? "busy" : "idle") : "not loaded")}");
        if (n.PlayerPosition is { } p)
            ImGui.TextUnformatted($"pos: {p}");
        ImGui.TextDisabled("HTTP: GET /v1/nav/status · POST /v1/nav/move?x=&y=&z=");
    }

    private static void DrawFreshness(FreshnessSnapshot f)
    {
        ImGui.TextDisabled("revalidatedAt = last time we confirmed this source was current.");
        foreach (var s in f.Sources.Where(x => x.EverRevalidated).Take(20))
            ImGui.TextUnformatted($"  {s.Source}: {s.RevalidatedAt:HH:mm:ss} ({s.LastTrigger ?? s.Kind})");

        var pending = f.Sources.Where(x => !x.EverRevalidated).Select(x => x.Source).ToList();
        if (pending.Count > 0)
            ImGui.TextWrapped("Never revalidated: " + string.Join(", ", pending));
    }

    private static void DrawSession(SessionSnapshot s)
    {
        Line("Logged in", s.IsLoggedIn.ToString());
        Line("Language", s.ClientLanguage);
        Line("Territory", s.TerritoryName is null ? s.TerritoryId.ToString() : $"{s.TerritoryName} ({s.TerritoryId})");
        Line("Map", s.MapId.ToString());
        Line("Instance", s.Instance.ToString());
        Line("PvP", $"{s.IsPvP} (excl. den: {s.IsPvPExcludingDen})");
        Line("GPose", s.IsGPosing.ToString());
        Line("Idle", s.IsClientIdle ? "yes" : $"no ({s.IdleBlockingCondition ?? "?"})");
    }

    private static void DrawPlayer(PlayerSnapshot p)
    {
        if (!p.IsLoaded)
        {
            ImGui.TextDisabled("Player state not loaded.");
            return;
        }

        Line("Name", p.Name);
        Line("Level", $"{p.Level} (effective {p.EffectiveLevel}, synced={p.IsLevelSynced})");
        Line("Job", p.ClassJobAbbreviation is null ? p.ClassJob.ToString() : $"{p.ClassJobAbbreviation} — {p.ClassJob}");
        Line("World", $"current {p.CurrentWorld} / home {p.HomeWorld}");
        Line("Entity / Content", $"{p.EntityId} / {p.ContentId}");
        Line("Race / Tribe / Sex", $"{p.Race} / {p.Tribe} / {p.Sex}");
        Line("GC / Deity", $"{p.GrandCompany} / {p.GuardianDeity}");
        Line("Birthday", $"{p.BirthMonth}/{p.BirthDay}");
        Line("Aetheryte home / free", $"{p.HomeAetheryte} / {p.FreeAetheryte}");
        Line("Favorites", p.FavoriteAetherytes.Count == 0 ? "—" : string.Join(", ", p.FavoriteAetherytes.Select(a => a.ToString())));
        Line("Mentor", $"mentor={p.IsMentor} battle={p.IsBattleMentor} trade={p.IsTradeMentor} novice={p.IsNovice} returner={p.IsReturner}");
        Line("Commends / delivery / rested XP", $"{p.PlayerCommendations} / {p.DeliveryLevel} / {p.BaseRestedExperience}");
        Line("Base stats", $"STR {p.BaseStrength} DEX {p.BaseDexterity} VIT {p.BaseVitality} INT {p.BaseIntelligence} MND {p.BaseMind} PIE {p.BasePiety}");

        if (!p.HasGameObject)
        {
            ImGui.TextDisabled("No local game object (not in world?).");
            return;
        }

        Line("Position", p.Position?.ToString());
        Line("Rotation", p.Rotation?.ToString("F2"));
        Line("HP / MP", $"{p.CurrentHp}/{p.MaxHp} · {p.CurrentMp}/{p.MaxMp}");
        Line("GP / CP", $"{p.CurrentGp}/{p.MaxGp} · {p.CurrentCp}/{p.MaxCp}");
        Line("Shield %", p.ShieldPercentage?.ToString());
        Line("Dead / targetable", $"{p.IsDead} / {p.IsTargetable}");
        Line("Target object", p.TargetObjectId?.ToString("X"));
        if (p.IsCasting == true)
            Line("Casting", $"action {p.CastActionId} {p.CurrentCastTime:F1}/{p.TotalCastTime:F1}s");
        Line("Statuses", p.Statuses.Count == 0 ? "none" : string.Join(", ", p.Statuses.Take(12).Select(s => s.Name ?? s.StatusId.ToString())));
    }

    private static void DrawConditions(ConditionSnapshot c)
    {
        Line("Active", $"{c.ActiveCount} / max {c.MaxEntries}");
        if (c.ActiveFlags.Count == 0)
            ImGui.TextDisabled("No condition flags set.");
        else
            ImGui.TextWrapped(string.Join(", ", c.ActiveFlags));
    }

    private static void DrawTargets(TargetSnapshot t)
    {
        DrawObjectLine("Hard", t.Target);
        DrawObjectLine("Soft", t.SoftTarget);
        DrawObjectLine("Focus", t.FocusTarget);
        DrawObjectLine("Mouseover", t.MouseOverTarget);
        DrawObjectLine("Previous", t.PreviousTarget);
        DrawObjectLine("GPose", t.GPoseTarget);
    }

    private static void DrawExamine(ExamineSnapshot e)
    {
        Line("Has data", e.HasData.ToString());
        Line("Subject", e.SubjectName is null
            ? (e.SubjectEntityId?.ToString() ?? "—")
            : $"{e.SubjectName} ({e.SubjectEntityId})");
        Line("Captured", e.CapturedAt?.ToString("HH:mm:ss") ?? "—");
        ImGui.TextWrapped(e.Note);
        foreach (var s in e.Slots)
        {
            var visible = s.VisibleItemName ?? s.VisibleItemId.ToString();
            var glam = s.GlamourId == 0 ? "" : $" glam={s.GlamourName ?? s.GlamourId.ToString()}";
            ImGui.TextUnformatted($"  {s.SlotName}: {visible}{glam} dye {s.Stain0}/{s.Stain1}");
        }
    }

    private void DrawTargetAppearance(GameStateService gs)
    {
        var target = Plugin.TargetManager.Target;
        if (target is null || !target.IsValid())
        {
            ImGui.TextDisabled("No hard target.");
            return;
        }

        var appearance = gs.GetAppearance(target.EntityId);
        Line("Entity", $"{appearance.Subject?.Name} ({target.EntityId})");
        Line("Company", appearance.CompanyTag);
        Line("Mount / Minion", $"{appearance.Mount} / {appearance.Minion}");
        ImGui.TextWrapped(appearance.Note);
        foreach (var eq in appearance.Equipment)
        {
            var item = eq.ItemName ?? (eq.ItemId?.ToString() ?? "unresolved");
            var amb = eq.Ambiguous ? $" (×{eq.MatchCount})" : "";
            ImGui.TextUnformatted($"  {eq.Slot}: {item}{amb} · model {eq.ModelId} v{eq.Variant} dye {eq.Stain0}/{eq.Stain1}");
        }

        foreach (var w in appearance.Weapons)
        {
            var item = w.ItemName ?? (w.ItemId?.ToString() ?? "unresolved");
            var amb = w.Ambiguous ? $" (×{w.MatchCount})" : "";
            ImGui.TextUnformatted($"  {w.Slot}: {item}{amb} · model {w.ModelId}/{w.Type} v{w.Variant}");
        }
    }

    private static void DrawObjectLine(string label, ObjectSnapshot? o)
    {
        if (o is null)
        {
            Line(label, "—");
            return;
        }

        var vitals = o.CurrentHp is null ? "" : $" HP {o.CurrentHp}/{o.MaxHp}";
        var job = o.ClassJobAbbreviation is null ? "" : $" {o.ClassJobAbbreviation}{o.Level}";
        Line(label, $"{o.Name} [{o.ObjectKind}] d={o.CurrentDistance}y{job}{vitals}");
    }

    private void DrawNearby(GameStateService gs)
    {
        ImGui.Checkbox("Enabled", ref includeNearby);
        ImGui.SameLine();
        ImGui.Checkbox("Players only", ref nearbyPlayersOnly);
        ImGui.SetNextItemWidth(100);
        ImGui.SliderInt("Max dist", ref nearbyDistance, 1, 100);
        ImGui.SameLine();
        ImGui.SetNextItemWidth(80);
        ImGui.SliderInt("Limit", ref nearbyLimit, 5, 100);

        if (!includeNearby)
        {
            ImGui.TextDisabled("Nearby scan disabled (can be expensive).");
            return;
        }

        var snap = gs.GetNearby(
            kind: null,
            maxDistance: (byte)Math.Clamp(nearbyDistance, 0, 255),
            limit: nearbyLimit,
            playersOnly: nearbyPlayersOnly);

        Line("Scanned / matched / returned", $"{snap.TotalScanned} / {snap.Matched} / {snap.Returned}");
        foreach (var o in snap.Objects.Take(nearbyLimit))
            ImGui.TextUnformatted($"  [{o.CurrentDistance,2}y] {o.Name} ({o.ObjectKind})");
    }

    private static void DrawParty(PartySnapshot p)
    {
        Line("Size / alliance / party id", $"{p.Length} / {p.IsAlliance} / {p.PartyId}");
        Line("Leader index", p.PartyLeaderIndex.ToString());
        foreach (var m in p.Members)
        {
            var star = m.IsLeader ? "* " : "  ";
            ImGui.TextUnformatted($"{star}{m.Name} {m.ClassJobAbbreviation}{m.Level} HP {m.CurrentHp}/{m.MaxHp} @ {m.World}");
        }
    }

    private static void DrawBuddies(BuddySnapshot b)
    {
        Line("Battle buddies", b.Length.ToString());
        if (b.Companion is { } c)
            Line("Companion", $"{c.Name ?? c.EntityId.ToString()} HP {c.CurrentHp}/{c.MaxHp}");
        if (b.Pet is { } pet)
            Line("Pet", $"{pet.Name ?? pet.EntityId.ToString()} HP {pet.CurrentHp}/{pet.MaxHp}");
        foreach (var m in b.BattleBuddies)
            ImGui.TextUnformatted($"  {m.Name ?? m.EntityId.ToString()} HP {m.CurrentHp}/{m.MaxHp}");
    }

    private static void DrawDuty(DutySnapshot d)
    {
        Line("Started", d.IsDutyStarted.ToString());
        Line("Content", d.ContentFinderConditionName is null
            ? d.ContentFinderConditionId.ToString()
            : $"{d.ContentFinderConditionName} ({d.ContentFinderConditionId})");
    }

    private static void DrawFates(System.Collections.Generic.IReadOnlyList<FateSnapshot> fates)
    {
        if (fates.Count == 0)
        {
            ImGui.TextDisabled("No active FATEs.");
            return;
        }

        foreach (var f in fates)
            ImGui.TextUnformatted($"[{f.Progress,3}%] Lv{f.Level} {f.Name} ({f.State}) t={f.TimeRemaining}s");
    }

    private void DrawInventory(GameStateService gs)
    {
        ImGui.Checkbox("Scan bags / gear / currency / crystals / keys", ref includeInventory);
        if (!includeInventory)
        {
            ImGui.TextDisabled("Inventory scan disabled until checked.");
            return;
        }

        var inv = gs.GetInventory();
        Line("Items", inv.ItemCount.ToString());
        Line("Containers", string.Join(", ", inv.Containers));

        if (ImGui.TreeNode("Container freshness"))
        {
            foreach (var c in inv.ContainerFreshness)
            {
                var when = c.RevalidatedAt?.ToString("HH:mm:ss") ?? "never";
                ImGui.TextUnformatted($"  {c.Container}: {when} · {c.ItemCount} items · {c.Kind}");
            }

            ImGui.TreePop();
        }

        foreach (var item in inv.Items.Take(40))
        {
            var hq = item.IsHq ? " HQ" : "";
            ImGui.TextUnformatted($"  [{item.ContainerType}#{item.Slot}] {item.ItemName ?? item.BaseItemId.ToString()} x{item.Quantity}{hq}");
        }

        if (inv.ItemCount > 40)
            ImGui.TextDisabled($"  …and {inv.ItemCount - 40} more");
    }

    private static void DrawAetherytes(AetheryteListSnapshot a)
    {
        Line("Unlocked", a.Count.ToString());
        foreach (var e in a.Aetherytes.Take(30))
        {
            var fav = e.IsFavourite ? "*" : " ";
            ImGui.TextUnformatted($"{fav}{e.Name ?? e.AetheryteId.ToString()} @ {e.TerritoryName ?? e.TerritoryId.ToString()} ({e.GilCost}g)");
        }

        if (a.Count > 30)
            ImGui.TextDisabled($"  …and {a.Count - 30} more");
    }

    private static void DrawJobGauge(JobGaugeSnapshot g)
    {
        if (!g.Available)
        {
            ImGui.TextDisabled($"No gauge for job {g.JobAbbreviation ?? "—"}.");
            return;
        }

        Line("Type", g.GaugeType);
        Line("Job", g.JobAbbreviation);
        foreach (var (k, v) in g.Fields)
            ImGui.TextUnformatted($"  {k} = {v}");
    }

    private void DrawUnlocks(GameStateService gs)
    {
        var state = gs.GetUnlockState();
        Line("Achievement list loaded", state.IsAchievementListLoaded.ToString());
        Line("Title list loaded", state.IsTitleListLoaded.ToString());

        ImGui.SetNextItemWidth(120);
        ImGui.InputText("Kind", ref unlockKind, 32);
        ImGui.SameLine();
        ImGui.SetNextItemWidth(100);
        ImGui.InputInt("RowId", ref unlockRowId);
        if (ImGui.Button("Query unlock"))
            lastUnlockQuery = gs.QueryUnlock(unlockKind, (uint)Math.Max(0, unlockRowId));

        ImGui.TextDisabled("Kinds: achievement, action, mount, companion, emote, ornament, title, aethercurrent, adventure, aozaction, mcguffin, orchestrion, duty");

        if (lastUnlockQuery is { } q)
        {
            if (q.Error is not null)
                ImGui.TextColored(new Vector4(1f, 0.5f, 0.3f, 1f), q.Error);
            else
                Line("Result", $"{q.Kind}#{q.RowId} => {q.Unlocked}");
        }
    }

    private static void DrawChat(ChatBufferSnapshot c)
    {
        Line("Buffered", $"{c.Count} / {c.Capacity}");
        Line("Last linked item", c.LastLinkedItemId.ToString());
        foreach (var m in c.Messages.Reverse().Take(15))
            ImGui.TextWrapped($"[{m.Type}] {m.Sender}: {m.Message}");
    }

    private static void DrawMarket(MarketBoardSnapshot m)
    {
        if (m.LatestOfferings is { } o)
        {
            Line("Latest offerings", $"{o.ItemName ?? o.ItemId.ToString()} · {o.ListingCount} listings @ {o.ReceivedAt:HH:mm:ss}");
            foreach (var l in o.Listings.Take(8))
                ImGui.TextUnformatted($"  {l.PricePerUnit}g x{l.Quantity}{(l.IsHq ? " HQ" : "")} · {l.RetainerName}");
        }
        else
        {
            ImGui.TextDisabled("No offerings received yet (open the market board).");
        }

        if (m.LatestHistory is { } h)
            Line("Latest history", $"{h.ItemName ?? h.ItemId.ToString()} · {h.Sales.Count} sales");
        if (m.LatestTaxRates is { } t)
            Line("Tax rates", string.Join(", ", t.CityTaxRates.Select(kv => $"{kv.Key}={kv.Value}")));
    }

    private static void DrawPartyFinder(PartyFinderBufferSnapshot pf)
    {
        Line("Buffered", $"{pf.Count} / {pf.Capacity}");
        if (pf.Count == 0)
        {
            ImGui.TextDisabled("No PF listings received yet (open Party Finder).");
            return;
        }

        foreach (var l in pf.Listings.Take(10))
            ImGui.TextWrapped($"{l.Name} · {l.DutyName ?? l.DutyId.ToString()} · {l.CurrentWorld} · slots {l.SlotsAvailable}");
    }

    private static void DrawGameGui(GameGuiSnapshot g)
    {
        Line("UI hidden", g.GameUiHidden.ToString());
        Line("Hovered item", g.HoveredItemId == 0
            ? "—"
            : $"{g.HoveredItemName ?? g.HoveredItemId.ToString()}{(g.HoveredItemIsHq ? " HQ" : "")}");
        Line("Hovered action", g.HoveredActionId == 0
            ? "—"
            : $"{g.HoveredActionId} (base {g.HoveredActionBaseId}, {g.HoveredActionKind})");
    }

    private static void DrawGameConfig(GameConfigSnapshot c)
    {
        if (!c.Available)
        {
            ImGui.TextColored(new Vector4(1f, 0.5f, 0.3f, 1f), c.Error ?? "Unavailable");
            return;
        }

        if (c.SampleValues.Count == 0)
            ImGui.TextDisabled("No sample values.");
        else
        {
            foreach (var (k, v) in c.SampleValues)
                Line(k, v);
        }
    }

    private static void DrawInput(InputSnapshot i)
    {
        Line("Left stick", i.LeftStick.ToString());
        Line("Right stick", i.RightStick.ToString());
        Line("Gamepad buttons", i.PressedGamepadButtons.Count == 0 ? "—" : string.Join(", ", i.PressedGamepadButtons));
        Line("Keys down", i.PressedKeys is not { Count: > 0 } ? "—" : string.Join(", ", i.PressedKeys.Take(24)));
    }
}

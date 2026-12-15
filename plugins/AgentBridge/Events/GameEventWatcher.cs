using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using AgentBridge.GameState;
using AgentBridge.Navigation;
using Dalamud.Game.Addon.Lifecycle;
using Dalamud.Game.Addon.Lifecycle.AddonArgTypes;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Game.Inventory;
using Dalamud.Game.Inventory.InventoryEventArgTypes;
using Dalamud.Game.Network.Structures;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.System.Framework;
using Lumina.Excel.Sheets;

namespace AgentBridge.Events;

/// <summary>
/// Watches the game and writes what happens to the <see cref="GameEventLog"/>.
/// Emote, free company and countdown events are read from chat text and need an English client.
/// </summary>
public sealed class GameEventWatcher : IDisposable
{
    private static readonly Regex YouPattern = new(@"\byou\b", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    private static readonly GameInventoryType[] CurrencyTypes =
    [
        GameInventoryType.Currency,
        GameInventoryType.Crystals,
    ];

    /// <summary>The game fills inventory and quests in over the first seconds after a login.</summary>
    private static readonly TimeSpan LoginSettleTime = TimeSpan.FromSeconds(10);

    private static readonly TimeSpan SlowPollInterval = TimeSpan.FromMilliseconds(500);

    /// <summary>How long an announced trip may wait for Lifestream to start moving.</summary>
    private static readonly TimeSpan TravelStartTimeout = TimeSpan.FromSeconds(15);

    private readonly GameEventLog log;
    private readonly GameStateService gameState;
    private readonly LifestreamClient? life;
    private readonly IClientState clientState;
    private readonly IDataManager dataManager;
    private readonly IObjectTable objectTable;
    private readonly ICondition condition;
    private readonly ITargetManager targetManager;
    private readonly IBuddyList buddyList;
    private readonly IDutyState dutyState;
    private readonly IGameInventory gameInventory;
    private readonly IMarketBoard marketBoard;
    private readonly IChatGui chatGui;
    private readonly IToastGui toastGui;
    private readonly IFramework framework;
    private readonly IAddonLifecycle addonLifecycle;
    private readonly IPluginLog pluginLog;

    private readonly IAddonLifecycle.AddonEventDelegate addonHandler;
    private readonly IAddonLifecycle.AddonEventDelegate addonFinalizeHandler;
    private bool disposed;

    // Polling snapshots
    private uint lastHardTarget;
    private uint lastSoftTarget;
    private uint lastFocusTarget;
    private byte lastWeatherId = 255;
    private uint lastMinionId;
    private uint lastPetEntityId;
    private bool lastLifeBusy;
    private bool travelPending;
    private DateTimeOffset travelPendingUntil;
    private string? pendingTravelSummary;
    private DateTimeOffset suppressEquipmentUntil;
    private DateTimeOffset letterComposeUntil;
    private uint lastMailItemId;
    private DateTimeOffset lastMailAt;
    private PendingMarketBuy? pendingMarketBuy;
    private uint suppressMarketGilTotal;
    private DateTimeOffset suppressMarketGilUntil;
    private Dictionary<ushort, byte> lastQuestSeq = new();
    private bool seeded;
    private DateTimeOffset settleUntil;
    private DateTimeOffset nextSlowPoll;

    private sealed record PendingMarketBuy(
        uint ItemId,
        string ItemName,
        uint Quantity,
        uint PricePerUnit,
        uint TotalTax,
        ulong TotalGil,
        bool IsHq,
        DateTimeOffset ExpiresAt);

    public GameEventWatcher(
        GameEventLog log,
        GameStateService gameState,
        LifestreamClient? life,
        IClientState clientState,
        IDataManager dataManager,
        IObjectTable objectTable,
        ICondition condition,
        ITargetManager targetManager,
        IBuddyList buddyList,
        IDutyState dutyState,
        IGameInventory gameInventory,
        IMarketBoard marketBoard,
        IChatGui chatGui,
        IToastGui toastGui,
        IFramework framework,
        IAddonLifecycle addonLifecycle,
        IPluginLog pluginLog)
    {
        this.log = log;
        this.gameState = gameState;
        this.life = life;
        this.clientState = clientState;
        this.dataManager = dataManager;
        this.objectTable = objectTable;
        this.condition = condition;
        this.targetManager = targetManager;
        this.buddyList = buddyList;
        this.dutyState = dutyState;
        this.gameInventory = gameInventory;
        this.marketBoard = marketBoard;
        this.chatGui = chatGui;
        this.toastGui = toastGui;
        this.framework = framework;
        this.addonLifecycle = addonLifecycle;
        this.pluginLog = pluginLog;
        addonHandler = OnAddonSetup;
        addonFinalizeHandler = OnAddonFinalize;

        clientState.TerritoryChanged += OnTerritoryChanged;
        clientState.ClassJobChanged += OnClassJobChanged;
        dutyState.DutyStarted += OnDutyStarted;
        dutyState.DutyCompleted += OnDutyCompleted;
        gameInventory.InventoryChanged += OnInventoryChanged;
        marketBoard.PurchaseRequested += OnMarketPurchaseRequested;
        marketBoard.ItemPurchased += OnMarketItemPurchased;
        chatGui.ChatMessageUnhandled += OnChatMessage;
        chatGui.ChatMessageHandled += OnChatMessage;
        toastGui.QuestToast += OnQuestToast;
        condition.ConditionChange += OnConditionChange;
        framework.Update += OnFrameworkUpdate;
        addonLifecycle.RegisterListener(
            AddonEvent.PostSetup,
            ["MiragePrismMiragePlate", "LetterEditor"],
            addonHandler);
        addonLifecycle.RegisterListener(
            AddonEvent.PreFinalize,
            ["LetterEditor"],
            addonFinalizeHandler);
    }

    public void Dispose()
    {
        if (disposed)
            return;
        disposed = true;
        clientState.TerritoryChanged -= OnTerritoryChanged;
        clientState.ClassJobChanged -= OnClassJobChanged;
        dutyState.DutyStarted -= OnDutyStarted;
        dutyState.DutyCompleted -= OnDutyCompleted;
        gameInventory.InventoryChanged -= OnInventoryChanged;
        marketBoard.PurchaseRequested -= OnMarketPurchaseRequested;
        marketBoard.ItemPurchased -= OnMarketItemPurchased;
        chatGui.ChatMessageUnhandled -= OnChatMessage;
        chatGui.ChatMessageHandled -= OnChatMessage;
        toastGui.QuestToast -= OnQuestToast;
        condition.ConditionChange -= OnConditionChange;
        framework.Update -= OnFrameworkUpdate;
        // The (event, handler) overload only removes listeners that were registered without addon names.
        addonLifecycle.UnregisterListener(addonHandler, addonFinalizeHandler);
    }

    /// <summary>Logs a trip that Agent Bridge started. The matching finish is logged when Lifestream goes idle.</summary>
    public void NoteTravelStart(string summary, IReadOnlyDictionary<string, string>? facts = null)
    {
        travelPending = true;
        travelPendingUntil = DateTimeOffset.UtcNow + TravelStartTimeout;
        pendingTravelSummary = summary;
        log.Append(GameEventKinds.TravelStart, summary, facts);
    }

    /// <summary>Stops logging single pieces of gear for a while, for changes that replace a whole set.</summary>
    public void SuppressEquipmentChanges(TimeSpan duration)
    {
        var until = DateTimeOffset.UtcNow.Add(duration);
        if (until > suppressEquipmentUntil)
            suppressEquipmentUntil = until;
    }

    private bool IsGearChurnSuppressed() => DateTimeOffset.UtcNow <= suppressEquipmentUntil;

    private static bool IsGearContainer(GameInventoryType type)
    {
        if (type == GameInventoryType.EquippedItems)
            return true;
        var name = type.ToString();
        return name.StartsWith("Armory", StringComparison.Ordinal);
    }

    private bool ShouldSkipDuplicateMail(uint itemId)
    {
        var now = DateTimeOffset.UtcNow;
        if (itemId != 0 && itemId == lastMailItemId && now - lastMailAt < TimeSpan.FromSeconds(3))
            return true;
        lastMailItemId = itemId;
        lastMailAt = now;
        return false;
    }

    private void OnTerritoryChanged(uint territoryId)
    {
        var name = ObjectMapper.ResolveTerritoryLabel(dataManager, territoryId);
        log.Append(
            GameEventKinds.ZoneChange,
            $"Entered {name}.",
            new Dictionary<string, string>
            {
                ["territoryId"] = territoryId.ToString(),
                ["territory"] = name,
            });
    }

    private void OnClassJobChanged(uint classJobId)
    {
        // Gearset / job swap floods EquippedItems ↔ Armory*; collapse to the job_change row.
        SuppressEquipmentChanges(TimeSpan.FromSeconds(5));

        string? abbr = null;
        string? name = null;
        try
        {
            if (dataManager.GetExcelSheet<ClassJob>().TryGetRow(classJobId, out var row))
            {
                abbr = row.Abbreviation.ToString();
                name = row.Name.ToString();
            }
        }
        catch { /* ignore */ }

        log.Append(
            GameEventKinds.JobChange,
            $"Changed job to {abbr ?? name ?? $"#{classJobId}"}.",
            new Dictionary<string, string>
            {
                ["classJobId"] = classJobId.ToString(),
                ["abbreviation"] = abbr ?? "",
                ["name"] = name ?? "",
            });
    }

    private void OnDutyStarted(Dalamud.Game.DutyState.IDutyStateEventArgs args)
    {
        var duty = gameState.GetDuty();
        var name = duty.ContentFinderConditionName ?? $"duty #{duty.ContentFinderConditionId}";
        log.Append(
            GameEventKinds.DutyStart,
            $"Duty started: {name}.",
            new Dictionary<string, string>
            {
                ["contentFinderConditionId"] = duty.ContentFinderConditionId.ToString(),
                ["name"] = name,
            });
    }

    private void OnDutyCompleted(Dalamud.Game.DutyState.IDutyStateEventArgs args)
    {
        var duty = gameState.GetDuty();
        var name = duty.ContentFinderConditionName ?? $"duty #{duty.ContentFinderConditionId}";
        log.Append(
            GameEventKinds.DutyComplete,
            $"Duty completed: {name}.",
            new Dictionary<string, string>
            {
                ["contentFinderConditionId"] = duty.ContentFinderConditionId.ToString(),
                ["name"] = name,
            });
    }

    private void OnConditionChange(ConditionFlag flag, bool value)
    {
        if (flag == ConditionFlag.TradeOpen && value)
        {
            log.Append(GameEventKinds.Trade, "Trade window opened.");
        }
    }

    private void OnQuestToast(ref Dalamud.Game.Text.SeStringHandling.SeString message, ref Dalamud.Game.Gui.Toast.QuestToastOptions options, ref bool isHandled)
    {
        var text = message.TextValue?.Trim() ?? "";
        if (text.Length == 0)
            return;
        // These toasts report objective counts and similar progress. PollQuests logs completions.
        log.Append(
            GameEventKinds.QuestAdvance,
            $"Quest toast: {text}",
            new Dictionary<string, string> { ["toast"] = text });
    }

    private void OnChatMessage(Dalamud.Game.Chat.IChatMessage message)
    {
        try
        {
            var type = message.LogKind.ToString();
            var sender = message.Sender.TextValue?.Trim() ?? "";
            var body = message.Message.TextValue?.Trim() ?? "";

            if (type is "StandardEmote" or "CustomEmote")
            {
                var local = objectTable.LocalPlayer?.Name.TextValue ?? "";
                var selfAuthored = (local.Length > 0 && sender.Equals(local, StringComparison.OrdinalIgnoreCase))
                                   || body.StartsWith("You ", StringComparison.Ordinal);
                // Standard emotes say "you"; a custom emote is free text, so it has to use the name.
                var aboutMe = (type is "StandardEmote" && YouPattern.IsMatch(body))
                              || (local.Length > 0 && body.Contains(local, StringComparison.OrdinalIgnoreCase));
                if (selfAuthored)
                {
                    log.Append(
                        GameEventKinds.Emote,
                        string.IsNullOrEmpty(sender) ? body : $"{sender}: {body}",
                        new Dictionary<string, string> { ["channel"] = type, ["message"] = body });
                }
                else if (aboutMe)
                {
                    log.Append(
                        GameEventKinds.EmotedAt,
                        string.IsNullOrEmpty(sender) ? body : $"{sender}: {body}",
                        new Dictionary<string, string>
                        {
                            ["channel"] = type,
                            ["sender"] = sender,
                            ["message"] = body,
                        });
                }

                return;
            }

            if (type is "FreeCompanyLoginLogout")
            {
                var kind = body.Contains("logged out", StringComparison.OrdinalIgnoreCase)
                    ? GameEventKinds.FcLogout
                    : GameEventKinds.FcLogin;
                log.Append(
                    kind,
                    string.IsNullOrEmpty(sender) ? body : $"{sender} — {body}",
                    new Dictionary<string, string> { ["message"] = body, ["sender"] = sender });
                return;
            }

            if (type is "SystemMessage"
                && (body.Contains("Battle commencing in", StringComparison.OrdinalIgnoreCase)
                    || body.Contains("Countdown canceled", StringComparison.OrdinalIgnoreCase)))
            {
                log.Append(
                    GameEventKinds.Countdown,
                    body,
                    new Dictionary<string, string> { ["channel"] = type });
            }
        }
        catch (Exception ex)
        {
            pluginLog.Debug(ex, "Chat event parse failed");
        }
    }

    private void OnInventoryChanged(IReadOnlyCollection<InventoryEventArgs> events)
    {
        // At login the game reports every item the character owns as newly added.
        if (!seeded)
            return;

        try
        {
            foreach (var e in events)
            {
                HandleInventoryEvent(e);
            }
        }
        catch (Exception ex)
        {
            pluginLog.Debug(ex, "Inventory event log failed");
        }
    }

    private void HandleInventoryEvent(InventoryEventArgs e)
    {
        var itemId = e.Item.ItemId;
        var itemName = ObjectMapper.ResolveItemName(itemId) ?? $"item #{itemId}";
        var qty = (uint)Math.Max(0, e.Item.Quantity);

        if (e is InventoryItemMovedArgs moved)
        {
            var from = moved.SourceInventory;
            var to = moved.TargetInventory;

            if (from is GameInventoryType.Mail or GameInventoryType.MailEdit
                || to is GameInventoryType.Mail or GameInventoryType.MailEdit)
            {
                ClassifyMailMove(moved, itemName);
                return;
            }

            // A gear set or job change moves every piece; job_change already covers it.
            if (IsGearChurnSuppressed() && (IsGearContainer(from) || IsGearContainer(to)))
                return;

            // Same-bag reshuffle (sort / stack coalesce) is noise.
            if (from == to)
                return;

            var movedQty = moved.SourceEvent.Item.Quantity;
            log.Append(
                GameEventKinds.InventoryMove,
                $"Moved {itemName} ×{movedQty} ({from} → {to}).",
                new Dictionary<string, string>
                {
                    ["itemId"] = itemId.ToString(),
                    ["item"] = itemName,
                    ["from"] = from.ToString(),
                    ["to"] = to.ToString(),
                    ["quantity"] = movedQty.ToString(),
                });
            return;
        }

        if (CurrencyTypes.Contains(e.Item.ContainerType)
            || (e is InventoryComplexEventArgs cx
                && (CurrencyTypes.Contains(cx.SourceInventory) || CurrencyTypes.Contains(cx.TargetInventory))))
        {
            // Prefer explicit add/remove when available.
            if (e.Type.ToString().Contains("Added", StringComparison.OrdinalIgnoreCase)
                || e.Type.ToString().Contains("Merged", StringComparison.OrdinalIgnoreCase))
            {
                log.Append(
                    GameEventKinds.CurrencyIn,
                    $"Gained {itemName} ×{qty}.",
                    FactItem(itemId, itemName, qty));
            }
            else if (e.Type.ToString().Contains("Removed", StringComparison.OrdinalIgnoreCase))
            {
                NoteCurrencyOut(itemId, itemName, qty);
            }
            else if (e is InventoryItemChangedArgs changed)
            {
                var delta = (long)changed.Item.Quantity - changed.OldItemState.Quantity;
                if (delta > 0)
                {
                    log.Append(
                        GameEventKinds.CurrencyIn,
                        $"Gained {itemName} ×{delta}.",
                        FactItem(itemId, itemName, (uint)delta));
                }
                else if (delta < 0)
                {
                    NoteCurrencyOut(itemId, itemName, (uint)(-delta));
                }
            }

            return;
        }

        if (e.Item.ContainerType == GameInventoryType.EquippedItems
            || (e is InventoryComplexEventArgs eq
                && (eq.SourceInventory == GameInventoryType.EquippedItems
                    || eq.TargetInventory == GameInventoryType.EquippedItems)))
        {
            if (IsGearChurnSuppressed())
                return;
            // Wear, spiritbond and similar also raise a change for a piece that stays equipped.
            if (e is InventoryItemChangedArgs worn && IsSameGear(worn.OldItemState, worn.Item))
                return;
            log.Append(
                GameEventKinds.EquipmentChange,
                $"Equipment changed: {itemName} ({e.Type}).",
                FactItem(itemId, itemName, qty));
            return;
        }

        if (e.Item.ContainerType is GameInventoryType.Mail or GameInventoryType.MailEdit
            || (e is InventoryComplexEventArgs mail
                && (mail.SourceInventory is GameInventoryType.Mail or GameInventoryType.MailEdit
                    || mail.TargetInventory is GameInventoryType.Mail or GameInventoryType.MailEdit)))
        {
            var outgoing = e is InventoryComplexEventArgs m
                           && m.TargetInventory is GameInventoryType.Mail or GameInventoryType.MailEdit;
            if (ShouldSkipDuplicateMail(itemId))
                return;
            log.Append(
                outgoing ? GameEventKinds.MailOut : GameEventKinds.MailIn,
                $"{(outgoing ? "Mail out" : "Mail in")}: {itemName} ×{qty}.",
                FactItem(itemId, itemName, qty));
        }
    }

    private static bool IsSameGear(GameInventoryItem before, GameInventoryItem after) =>
        before.ItemId == after.ItemId
        && before.GlamourId == after.GlamourId
        && before.Stains.SequenceEqual(after.Stains);

    private void NoteCurrencyOut(uint itemId, string itemName, uint qty)
    {
        // Gil spent while a letter is being written is its postage.
        if (itemId == 1 && DateTimeOffset.UtcNow <= letterComposeUntil)
        {
            if (!ShouldSkipDuplicateMail(itemId))
            {
                log.Append(
                    GameEventKinds.MailOut,
                    $"Sent mail (postage {itemName} ×{qty}).",
                    FactItem(itemId, itemName, qty));
            }

            letterComposeUntil = DateTimeOffset.UtcNow.AddSeconds(2);
            return;
        }

        // Market board purchase already logged as market_buy (or about to be).
        if (itemId == 1 && IsMarketGilSpend(qty))
            return;

        log.Append(
            GameEventKinds.CurrencyOut,
            $"Spent/lost {itemName} ×{qty}.",
            FactItem(itemId, itemName, qty));
    }

    private bool IsMarketGilSpend(uint gilAmount)
    {
        var now = DateTimeOffset.UtcNow;
        if (pendingMarketBuy is { } pending && now <= pending.ExpiresAt)
        {
            // Exact total, or subtotal without tax if tax posts separately.
            if (gilAmount == pending.TotalGil
                || gilAmount == pending.PricePerUnit * (ulong)pending.Quantity
                || gilAmount == pending.TotalTax)
                return true;
        }

        if (now <= suppressMarketGilUntil
            && suppressMarketGilTotal != 0
            && gilAmount == suppressMarketGilTotal)
            return true;

        return false;
    }

    private void OnMarketPurchaseRequested(IMarketBoardPurchaseHandler req)
    {
        try
        {
            var itemId = req.CatalogId;
            var itemName = ObjectMapper.ResolveItemName(itemId) ?? $"item #{itemId}";
            var qty = Math.Max(1u, req.ItemQuantity);
            var unit = req.PricePerUnit;
            var tax = req.TotalTax;
            var total = (ulong)unit * qty + tax;
            pendingMarketBuy = new PendingMarketBuy(
                itemId,
                itemName,
                qty,
                unit,
                tax,
                total,
                req.IsHq,
                DateTimeOffset.UtcNow.AddSeconds(20));
            suppressMarketGilTotal = total > uint.MaxValue ? uint.MaxValue : (uint)total;
            suppressMarketGilUntil = DateTimeOffset.UtcNow.AddSeconds(20);
        }
        catch (Exception ex)
        {
            pluginLog.Debug(ex, "Market PurchaseRequested handler failed");
        }
    }

    private void OnMarketItemPurchased(IMarketBoardPurchase purchase)
    {
        try
        {
            var itemId = purchase.CatalogId;
            var qty = Math.Max(1u, purchase.ItemQuantity);
            var pending = pendingMarketBuy;
            if (pending is not null
                && pending.ItemId != itemId
                && DateTimeOffset.UtcNow <= pending.ExpiresAt)
            {
                // Another item: its price is unknown, and the pending purchase stays pending.
                pending = null;
            }

            var itemName = pending?.ItemName
                           ?? ObjectMapper.ResolveItemName(itemId)
                           ?? $"item #{itemId}";
            var unit = pending?.PricePerUnit ?? 0u;
            var tax = pending?.TotalTax ?? 0u;
            var isHq = pending?.IsHq ?? false;
            var total = pending?.TotalGil
                        ?? (unit > 0 ? (ulong)unit * qty + tax : 0UL);

            var hqTag = isHq ? " (HQ)" : "";
            string summary;
            if (total > 0)
            {
                summary = tax > 0
                    ? $"Bought {itemName}{hqTag} ×{qty} on the market board for {total:N0} gil (incl. {tax:N0} tax)."
                    : $"Bought {itemName}{hqTag} ×{qty} on the market board for {total:N0} gil.";
            }
            else
            {
                summary = $"Bought {itemName}{hqTag} ×{qty} on the market board.";
            }

            log.Append(
                GameEventKinds.MarketBuy,
                summary,
                new Dictionary<string, string>
                {
                    ["itemId"] = itemId.ToString(),
                    ["item"] = itemName,
                    ["quantity"] = qty.ToString(),
                    ["pricePerUnit"] = unit.ToString(),
                    ["tax"] = tax.ToString(),
                    ["totalGil"] = total.ToString(),
                    ["hq"] = isHq ? "1" : "0",
                    ["source"] = "market_board",
                });

            if (pending is not null && pending.ItemId == itemId)
                pendingMarketBuy = null;

            if (total > 0)
            {
                suppressMarketGilTotal = total > uint.MaxValue ? uint.MaxValue : (uint)total;
                suppressMarketGilUntil = DateTimeOffset.UtcNow.AddSeconds(5);
            }
        }
        catch (Exception ex)
        {
            pluginLog.Debug(ex, "Market ItemPurchased handler failed");
        }
    }

    private void ClassifyMailMove(InventoryItemMovedArgs moved, string itemName)
    {
        var fromMail = moved.SourceInventory is GameInventoryType.Mail or GameInventoryType.MailEdit;
        var toMail = moved.TargetInventory is GameInventoryType.Mail or GameInventoryType.MailEdit;
        if (!fromMail && !toMail)
            return;
        var src = moved.SourceEvent.Item;
        var srcQty = (uint)Math.Max(0, src.Quantity);
        if (ShouldSkipDuplicateMail(src.ItemId))
            return;
        if (toMail)
        {
            letterComposeUntil = DateTimeOffset.UtcNow.AddMinutes(5);
            log.Append(
                GameEventKinds.MailOut,
                $"Attached to mail: {itemName}.",
                FactItem(src.ItemId, itemName, srcQty));
        }
        else
        {
            log.Append(
                GameEventKinds.MailIn,
                $"Took from mail: {itemName}.",
                FactItem(src.ItemId, itemName, srcQty));
        }
    }

    private void OnAddonSetup(AddonEvent type, AddonArgs args)
    {
        var name = args.AddonName;
        if (name.Equals("MiragePrismMiragePlate", StringComparison.OrdinalIgnoreCase))
        {
            SuppressEquipmentChanges(TimeSpan.FromSeconds(6));
            log.Append(GameEventKinds.GlamourPlate, "Glamour plates opened.");
            return;
        }

        if (name.Equals("LetterEditor", StringComparison.OrdinalIgnoreCase))
            letterComposeUntil = DateTimeOffset.UtcNow.AddMinutes(10);
    }

    private void OnAddonFinalize(AddonEvent type, AddonArgs args)
    {
        if (!args.AddonName.Equals("LetterEditor", StringComparison.OrdinalIgnoreCase))
            return;
        // The postage can be charged just after the window closes.
        letterComposeUntil = DateTimeOffset.UtcNow.AddSeconds(3);
    }

    private void OnFrameworkUpdate(IFramework fw)
    {
        if (!clientState.IsLoggedIn)
        {
            seeded = false;
            settleUntil = DateTimeOffset.UtcNow + LoginSettleTime;
            return;
        }

        var now = DateTimeOffset.UtcNow;
        if (now < settleUntil)
            return;

        try
        {
            if (!seeded)
            {
                SeedSnapshots();
                seeded = true;
                return;
            }

            PollTargets();
            PollWeather();
            PollMinionPet();

            if (now < nextSlowPoll)
                return;
            nextSlowPoll = now + SlowPollInterval;
            PollTravel();
            PollQuests();
        }
        catch (Exception ex)
        {
            pluginLog.Debug(ex, "Event watcher framework tick failed");
        }
    }

    private void SeedSnapshots()
    {
        lastHardTarget = targetManager.Target?.EntityId ?? 0;
        lastSoftTarget = targetManager.SoftTarget?.EntityId ?? 0;
        lastFocusTarget = targetManager.FocusTarget?.EntityId ?? 0;
        lastWeatherId = ReadWeatherId();
        lastMinionId = ReadMinionId();
        lastPetEntityId = buddyList.PetBuddy?.EntityId ?? 0;
        lastLifeBusy = life?.IsPluginLoaded == true && life.IsBusy;
        lastQuestSeq = SnapshotQuestSeq();
    }

    private void PollTargets()
    {
        void Check(string slot, IGameObject? obj, ref uint last)
        {
            var id = obj is not null && obj.IsValid() ? obj.EntityId : 0u;
            if (id == last)
                return;
            last = id;
            if (id == 0)
            {
                log.Append(
                    GameEventKinds.TargetChange,
                    $"Cleared {slot} target.",
                    new Dictionary<string, string> { ["slot"] = slot });
                return;
            }

            var name = obj!.Name.TextValue;
            log.Append(
                GameEventKinds.TargetChange,
                $"{slot} target → {name} (#{id}).",
                new Dictionary<string, string>
                {
                    ["slot"] = slot,
                    ["entityId"] = id.ToString(),
                    ["name"] = name,
                });
        }

        var hard = lastHardTarget;
        var soft = lastSoftTarget;
        var focus = lastFocusTarget;
        Check("hard", targetManager.Target, ref hard);
        Check("soft", targetManager.SoftTarget, ref soft);
        Check("focus", targetManager.FocusTarget, ref focus);
        lastHardTarget = hard;
        lastSoftTarget = soft;
        lastFocusTarget = focus;
    }

    private void PollWeather()
    {
        var wid = ReadWeatherId();
        if (wid == lastWeatherId)
            return;
        lastWeatherId = wid;
        string? wname = null;
        try
        {
            if (wid != 0 && dataManager.GetExcelSheet<Weather>().TryGetRow(wid, out var row))
                wname = row.Name.ToString();
        }
        catch { /* ignore */ }

        log.Append(
            GameEventKinds.WeatherChange,
            $"Weather → {wname ?? $"#{wid}"}.",
            new Dictionary<string, string>
            {
                ["weatherId"] = wid.ToString(),
                ["weather"] = wname ?? "",
            });
    }

    private void PollMinionPet()
    {
        var minion = ReadMinionId();
        if (minion != lastMinionId)
        {
            lastMinionId = minion;
            string? name = null;
            try
            {
                if (minion != 0 && dataManager.GetExcelSheet<Companion>().TryGetRow(minion, out var row))
                    name = row.Singular.ToString();
            }
            catch { /* ignore */ }

            log.Append(
                GameEventKinds.MinionChange,
                minion == 0 ? "Minion dismissed." : $"Minion → {name ?? $"#{minion}"}.",
                new Dictionary<string, string>
                {
                    ["minionId"] = minion.ToString(),
                    ["name"] = name ?? "",
                });
        }

        var petId = buddyList.PetBuddy?.EntityId ?? 0;
        if (petId != lastPetEntityId)
        {
            var appeared = lastPetEntityId == 0 && petId != 0;
            lastPetEntityId = petId;
            if (appeared)
            {
                var name = buddyList.PetBuddy?.GameObject?.Name.TextValue;
                log.Append(
                    GameEventKinds.PetSummon,
                    $"Pet summoned{(string.IsNullOrEmpty(name) ? "" : $": {name}")}.",
                    new Dictionary<string, string>
                    {
                        ["entityId"] = petId.ToString(),
                        ["name"] = name ?? "",
                    });
            }
        }
    }

    private void PollTravel()
    {
        if (life is null || !life.IsPluginLoaded)
            return;
        var busy = life.IsBusy;
        if (busy && !lastLifeBusy && !travelPending)
        {
            // Started by the player or another plugin.
            log.Append(GameEventKinds.TravelStart, "Lifestream became busy (travel started).");
            travelPending = true;
            pendingTravelSummary = "Lifestream travel";
        }

        if (!busy && lastLifeBusy && travelPending)
        {
            log.Append(
                GameEventKinds.TravelFinish,
                pendingTravelSummary is null
                    ? "Travel finished (Lifestream idle)."
                    : $"Travel finished: {pendingTravelSummary}",
                null);
            travelPending = false;
            pendingTravelSummary = null;
        }

        // Lifestream refused the trip, or it was over between two polls.
        if (!busy && !lastLifeBusy && travelPending && DateTimeOffset.UtcNow > travelPendingUntil)
        {
            travelPending = false;
            pendingTravelSummary = null;
        }

        lastLifeBusy = busy;
    }

    private void PollQuests()
    {
        var now = SnapshotQuestSeq();
        foreach (var (qid, seq) in now)
        {
            if (lastQuestSeq.TryGetValue(qid, out var prev))
            {
                if (seq != prev)
                {
                    var name = ResolveQuestName(qid);
                    log.Append(
                        GameEventKinds.QuestAdvance,
                        $"Quest advanced: {name} (step {prev} → {seq}).",
                        new Dictionary<string, string>
                        {
                            ["questId"] = qid.ToString(),
                            ["name"] = name,
                            ["fromSequence"] = prev.ToString(),
                            ["toSequence"] = seq.ToString(),
                        });
                }
            }
            else
            {
                var name = ResolveQuestName(qid);
                log.Append(
                    GameEventKinds.QuestAdvance,
                    $"Quest accepted/updated: {name} (step {seq}).",
                    new Dictionary<string, string>
                    {
                        ["questId"] = qid.ToString(),
                        ["name"] = name,
                        ["toSequence"] = seq.ToString(),
                    });
            }
        }

        // Completions: quest left the accepted list.
        foreach (var (qid, _) in lastQuestSeq)
        {
            if (now.ContainsKey(qid))
                continue;
            if (IsQuestComplete(qid))
            {
                var name = ResolveQuestName(qid);
                log.Append(
                    GameEventKinds.QuestComplete,
                    $"Quest completed: {name}.",
                    new Dictionary<string, string>
                    {
                        ["questId"] = qid.ToString(),
                        ["name"] = name,
                    });
            }
        }

        lastQuestSeq = now;
    }

    private unsafe Dictionary<ushort, byte> SnapshotQuestSeq()
    {
        var map = new Dictionary<ushort, byte>();
        var qm = QuestManager.Instance();
        if (qm is null)
            return map;
        foreach (ref var work in qm->NormalQuests)
        {
            if (work.QuestId == 0)
                continue;
            map[work.QuestId] = work.Sequence;
        }

        return map;
    }

    private unsafe bool IsQuestComplete(ushort questId)
    {
        try
        {
            return QuestManager.IsQuestComplete(questId);
        }
        catch
        {
            return false;
        }
    }

    private string ResolveQuestName(ushort questId)
    {
        try
        {
            var rowId = (uint)questId | 0x10000u;
            if (dataManager.GetExcelSheet<Quest>().TryGetRow(rowId, out var row))
            {
                var name = row.Name.ToString();
                if (!string.IsNullOrWhiteSpace(name))
                    return name;
            }
        }
        catch { /* ignore */ }

        return $"quest #{questId}";
    }

    private unsafe byte ReadWeatherId()
    {
        try
        {
            var wm = WeatherManager.Instance();
            return wm is null ? (byte)0 : wm->GetCurrentWeather();
        }
        catch
        {
            return 0;
        }
    }

    private uint ReadMinionId()
    {
        try
        {
            var player = objectTable.LocalPlayer;
            if (player is null || !player.IsValid())
                return 0;
            if (player.CurrentMinion is { IsValid: true } pet)
                return pet.RowId;
            return 0;
        }
        catch
        {
            return 0;
        }
    }

    private static Dictionary<string, string> FactItem(uint itemId, string name, uint qty) =>
        new()
        {
            ["itemId"] = itemId.ToString(),
            ["item"] = name,
            ["quantity"] = qty.ToString(),
        };
}

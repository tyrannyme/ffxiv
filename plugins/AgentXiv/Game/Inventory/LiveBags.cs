using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.Game.State;
using Dalamud.Game.ClientState.Conditions;
using Dalamud.Game.Config;
using AgentXiv.Game.Actions;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Misc;
using FFXIVClientStructs.FFXIV.Component.Exd;
using Lumina.Excel.Sheets;
using GamePlayer = FFXIVClientStructs.FFXIV.Client.Game.UI.PlayerState;

namespace AgentXiv.Game.Inventory;

/// <summary>
/// The running game's bags, in the order the player sees. That order is the game's own list of which real slot each shown slot
/// stands for. Sorting changes it, and so can a slot becoming empty, so it's read again for every move.
/// </summary>
internal sealed class LiveBags(LiveGame game, ItemKinds kinds, IPlayerState player, ICondition condition, IGameConfig config, IDataManager data, ArmoireStore armoires) : IBags
{
    private const int WornSlots = 14;
    private const ushort FullCondition = 30000;
    private const uint HighQuality = 1_000_000;
    private const int MostTries = 40;
    private static readonly TimeSpan BetweenTries = TimeSpan.FromMilliseconds(50);

    private static readonly ConditionFlag[] Duty = [ConditionFlag.BoundByDuty, ConditionFlag.BoundByDuty56, ConditionFlag.BoundByDuty95];

    /// <summary>The game's answers for the job and level of now.</summary>
    private readonly Dictionary<(uint Item, bool IsHighQuality), string?> refusals = [];
    private (uint Job, int Level) refusalsFor;

    /// <summary>Whether the game was asked about an item it hasn't loaded, since the last try began.</summary>
    private bool isUnready;
    private readonly StorageReader storage = new(kinds, data);

    public Job? FindJob(string name) => kinds.FindJob(name);

    public ItemKind? FindKind(uint id) => kinds.Find(id);

    public Task<IReadOnlySet<uint>> FindUnwearableAsync(IReadOnlyList<ItemKind> asked, Job job, CancellationToken ct) => WhenReadyAsync<IReadOnlySet<uint>>(
        () =>
        {
            var level = data.GetExcelSheet<ClassJob>().GetRowOrDefault(job.Id) is { } row ? player.GetClassJobLevel(row) : 0;
            return asked.Where(kind => IsReady(kind) && AskGame(new Stack(kind, false, 1), (byte)job.Id, level) is not null).Select(kind => kind.Id).ToHashSet();
        },
        ct);

    public Task<BagsNow?> ReadAsync(CancellationToken ct) => WhenReadyAsync(() => player.IsLoaded ? Read().Now : null, ct);

    /// <summary>
    /// Reads again until the game has loaded every item it is asked about. It loads one when it's first asked, over the next frames, and says until
    /// then that nobody can wear it.
    /// </summary>
    private async Task<T> WhenReadyAsync<T>(Func<T> read, CancellationToken ct)
    {
        for (var tries = 1; ; tries++)
        {
            var (answer, isDone) = await game.RunAsync(
                () =>
                {
                    isUnready = false;
                    return (read(), !isUnready);
                },
                ct).ConfigureAwait(false);
            if (isDone || tries == MostTries)
                return answer;
            await Task.Delay(BetweenTries, ct).ConfigureAwait(false);
        }
    }

    private unsafe bool IsReady(ItemKind kind)
    {
        var isReady = ExdModule.GetItemRowById(kind.Id) is not null;
        isUnready |= !isReady;
        return isReady;
    }

    public async Task<Storage?> ReadStorageAsync(CancellationToken ct)
    {
        var character = await game.RunAsync(() => player.IsLoaded ? player.ContentId : 0, ct).ConfigureAwait(false);
        var armoire = character == 0 ? null : armoires.Read(character);
        return await game.RunAsync(() => player.IsLoaded && player.ContentId == character ? storage.Read(armoire) : null, ct).ConfigureAwait(false);
    }

    public Task<string?> MoveAsync(Move move, CancellationToken ct) => game.RunAsync(() => Act(now => ItemMover.Move(now.Now, now.Slots, move)), ct);

    public Task<string?> EquipAsync(Choice choice, CancellationToken ct) => game.RunAsync(() => Act(now => ItemMover.Equip(now.Now, now.Slots, choice)), ct);

    public Task<string?> EquipSetAsync(GearSet set, CancellationToken ct) => game.RunAsync(() => Act(now => ItemMover.Equip(now.Now, set)), ct);

    public Task<string?> TakeOffAsync(int slot, Spot to, CancellationToken ct) => game.RunAsync(() => Act(now => ItemMover.TakeOff(now.Now, now.Slots, slot, to)), ct);

    private string? Act(Func<(BagsNow Now, Dictionary<Spot, (InventoryType, ushort)> Slots), string?> act) =>
        player.IsLoaded ? act(Read()) : "No character is in the world.";

    private unsafe (BagsNow Now, Dictionary<Spot, (InventoryType Type, ushort Slot)> Slots) Read()
    {
        var manager = InventoryManager.Instance();
        var order = ItemOrderModule.Instance();
        if (manager is null || order is null)
            throw new InvalidOperationException("The game isn't ready.");

        var slots = new Dictionary<Spot, (InventoryType Type, ushort Slot)>();
        var stacks = new Dictionary<Spot, Stack>();
        var sizes = new Dictionary<Place, int>();
        var isSorting = false;

        Add(Place.Bags, order->InventorySorter);
        Add(Place.MainHand, order->ArmouryMainHandSorter);
        Add(Place.OffHand, order->ArmouryOffHandSorter);
        Add(Place.Head, order->ArmouryHeadSorter);
        Add(Place.Body, order->ArmouryBodySorter);
        Add(Place.Hands, order->ArmouryHandsSorter);
        Add(Place.Legs, order->ArmouryLegsSorter);
        Add(Place.Feet, order->ArmouryFeetSorter);
        Add(Place.Ears, order->ArmouryEarsSorter);
        Add(Place.Neck, order->ArmouryNeckSorter);
        Add(Place.Wrists, order->ArmouryWristsSorter);
        Add(Place.Rings, order->ArmouryRingsSorter);
        Add(Place.SoulCrystals, order->ArmourySoulCrystalSorter);
        Add(Place.Saddlebag, order->SaddleBagSorter);
        var hasSecond = GamePlayer.Instance()->HasPremiumSaddlebag;
        if (hasSecond)
            Add(Place.SecondSaddlebag, order->PremiumSaddleBagSorter);

        var worn = manager->GetInventoryContainer(InventoryType.EquippedItems);
        if (worn is not null && worn->IsLoaded)
        {
            sizes[Place.Worn] = Math.Min(WornSlots, worn->Size);
            for (var slot = 0; slot < sizes[Place.Worn]; slot++)
            {
                if (ReadStack(&worn->Items[slot]) is { } stack)
                    stacks[new Spot(Place.Worn, slot)] = stack;
            }
        }

        var now = new BagsNow
        {
            Stacks = stacks,
            Sizes = sizes,
            Sets = ReadSets(),
            Wearer = ReadWearer(stacks),
            Character = player.ContentId,
            // The setting for the size of the window. Without it, only words that are right for every size are used.
            Layout = config.TryGet(UiConfigOption.ItemInventryWindowSizeType, out uint size) ? size switch
            {
                0 => BagLayout.FourTabs,
                1 => BagLayout.TwoTabs,
                2 => BagLayout.AllAtOnce,
                _ => BagLayout.Unknown,
            } : BagLayout.Unknown,
            // The bags can be sorted in a duty too. Gear and saddlebags can't be reached there.
            NotNow = GearChange.FindProblem(flag => condition[flag] && !Duty.Contains(flag)),
            IsInDuty = Duty.Any(flag => condition[flag]),
            IsSettled = !isSorting && !IsWaiting(manager),
            KeyItems = ReadKeyItems(manager),
            HasSecondSaddlebag = hasSecond,
        };
        return (now, slots);

        void Add(Place place, ItemOrderModuleSorter* sorter)
        {
            if (sorter is null)
                return;
            var first = manager->GetInventoryContainer(sorter->InventoryType);
            // The saddlebags come from the server when the player opens them for the first time.
            if (first is null || !first->IsLoaded)
                return;
            isSorting |= sorter->SortFunctionIndex >= 0;
            var index = 0;
            foreach (var entry in sorter->Items)
            {
                var type = sorter->InventoryType + entry.Value->Page;
                var container = manager->GetInventoryContainer(type);
                if (container is null || entry.Value->Slot >= container->Size)
                    return;
                var spot = new Spot(place, index++);
                slots[spot] = (type, entry.Value->Slot);
                sizes[place] = index;
                if (ReadStack(&container->Items[entry.Value->Slot]) is { } stack)
                    stacks[spot] = stack;
            }
        }
    }

    /// <summary>Whether the server hasn't answered an earlier move yet.</summary>
    private static unsafe bool IsWaiting(InventoryManager* manager)
    {
        foreach (ref var operation in manager->PendingOperations)
        {
            if (!operation.IsEmpty)
                return true;
        }

        return false;
    }

    private unsafe Stack? ReadStack(InventoryItem* item)
    {
        var isLink = item->IsSymbolic;
        if (isLink)
            item = item->GetLinkedItem();
        if (item is null || item->ItemId == 0 || kinds.Find(item->ItemId) is not { } kind)
            return null;
        var isCollectable = item->Flags.HasFlag(InventoryItem.ItemFlags.Collectable);
        var details = item->CrafterContentId == 0 && item->GlamourId == 0 && item->Flags is InventoryItem.ItemFlags.None or InventoryItem.ItemFlags.HighQuality
            && item->SpiritbondOrCollectability == 0 && !item->Materia.ContainsAnyExcept((ushort)0) && !item->Stains.ContainsAnyExcept((byte)0)
            ? ""
            : $"{item->Flags} {item->CrafterContentId} {item->GlamourId} {item->SpiritbondOrCollectability} {item->Condition} "
                + $"{string.Join(',', item->Materia.ToArray())} {string.Join(',', item->MateriaGrades.ToArray())} {string.Join(',', item->Stains.ToArray())}";
        return new Stack(kind, item->Flags.HasFlag(InventoryItem.ItemFlags.HighQuality), item->Quantity,
            kind.Slots.Count == 0 ? 100 : (int)Math.Ceiling(item->Condition * 100.0 / FullCondition),
            // Gear starts to bind when it's worn, and only then.
            kind.Slots.Count > 0 && !isCollectable && item->SpiritbondOrCollectability > 0, details, isLink)
        {
            Partner = item->ItemId == EternityRing ? item->CrafterContentId : 0,
            ChosenStats = kind.Slots.Count == 0 ? "" : ReadChosenStats(item),
        };
    }

    /// <summary>The game stores them as materia that is no item.</summary>
    private unsafe string ReadChosenStats(InventoryItem* item)
    {
        var stats = new SortedDictionary<string, int>(StringComparer.Ordinal);
        for (var slot = 0; slot < item->Materia.Length; slot++)
        {
            int grade = item->MateriaGrades[slot];
            if (item->Materia[slot] == 0 || data.GetExcelSheet<Materia>().GetRowOrDefault(item->Materia[slot]) is not { } materia || grade >= materia.Value.Count)
                continue;
            if (materia.Item[grade].RowId == 0 && materia.Value[grade] > 0 && ChosenStats.FindName(materia.BaseParam.RowId) is { } name)
                stats[name] = stats.GetValueOrDefault(name) + materia.Value[grade];
        }

        return string.Join(", ", stats.Select(stat => $"{stat.Key} {stat.Value}"));
    }

    private const uint EternityRing = 8575;

    private unsafe List<Stack> ReadKeyItems(InventoryManager* manager)
    {
        var items = new List<Stack>();
        var container = manager->GetInventoryContainer(InventoryType.KeyItems);
        for (var slot = 0; container is not null && container->IsLoaded && slot < container->Size; slot++)
        {
            var item = container->Items[slot];
            if (item.ItemId != 0 && data.GetExcelSheet<EventItem>().GetRowOrDefault(item.ItemId) is { } row)
                items.Add(new Stack(new ItemKind { Id = item.ItemId, Name = row.Name.ExtractText(), Category = "Key item" }, false, item.Quantity));
        }

        return items;
    }

    private static unsafe List<GearSet> ReadSets()
    {
        var sets = new List<GearSet>();
        var module = RaptureGearsetModule.Instance();
        for (var index = 0; module is not null && index < module->Entries.Length; index++)
        {
            if (!module->IsValidGearset(index) || module->GetGearset(index) is null)
                continue;
            var set = module->GetGearset(index);
            var items = new List<(uint, bool)>();
            foreach (ref var item in set->Items)
            {
                if (item.ItemId != 0)
                    items.Add((item.ItemId % HighQuality, item.ItemId >= HighQuality));
            }

            sets.Add(new GearSet(set->NameString, items, set->ClassJob, index));
        }

        return sets;
    }

    private unsafe Wearer ReadWearer(Dictionary<Spot, Stack> stacks)
    {
        var id = player.ClassJob.RowId;
        var job = kinds.FindJob(id) ?? throw new InvalidOperationException("The game isn't ready.");
        var level = (int)player.Level;
        if (refusalsFor != (id, level))
        {
            refusals.Clear();
            refusalsFor = (id, level);
        }

        // The game is asked here, on its own thread, and only about what this job could wear.
        foreach (var stack in stacks.Values.Where(stack => stack.Kind.Jobs.Contains(id) && stack.Kind.EquipLevel <= level && !refusals.ContainsKey((stack.Kind.Id, stack.IsHighQuality)) && IsReady(stack.Kind)))
            refusals[(stack.Kind.Id, stack.IsHighQuality)] = AskGame(stack);
        // A weapon makes the character its own class, so for those the game is asked about that one.
        foreach (var stack in stacks.Values.Where(stack => stack.Kind.Slots.Contains(Outfit.MainHand) && !stack.Kind.Jobs.Contains(id) && !refusals.ContainsKey((stack.Kind.Id, stack.IsHighQuality)) && IsReady(stack.Kind)))
            refusals[(stack.Kind.Id, stack.IsHighQuality)] = data.GetExcelSheet<ClassJob>().GetRowOrDefault(stack.Kind.WeaponClass) is { } own
                ? AskGame(stack, (byte)own.RowId, player.GetClassJobLevel(own)) : null;
        var answers = refusals.ToDictionary();
        var levels = data.GetExcelSheet<ClassJob>().ToDictionary(row => row.RowId, row => (int)player.GetClassJobLevel(row));
        return new Wearer(job, level,
            stack => answers.TryGetValue((stack.Kind.Id, stack.IsHighQuality), out var reason) ? reason : "The game hasn't said yet whether you can wear it. Try again.",
            other => levels.GetValueOrDefault(other), kinds.FindJob, item => kinds.Find(item)?.Name);
    }

    private unsafe string? AskGame(Stack stack, byte? job = null, int level = 0)
    {
        var state = GamePlayer.Instance();
        var reason = InventoryManager.CanEquip(stack.Kind.Id + (stack.IsHighQuality ? HighQuality : 0), state->Race, state->Sex, (ushort)(job is null ? state->CurrentLevel : level),
            job ?? state->CurrentClassJobId, state->GrandCompany, 0, null);
        return reason == 0 ? null
            : data.GetExcelSheet<LogMessage>().GetRowOrDefault((uint)reason)?.Text.ExtractText() is { Length: > 0 } text ? text
            : "You can't wear it.";
    }
}

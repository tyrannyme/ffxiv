using System;
using System.Collections.Generic;
using System.Linq;
using AgentXiv.Game.State;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using FFXIVClientStructs.FFXIV.Component.Exd;
using static FFXIVClientStructs.FFXIV.Client.UI.Agent.AgentMiragePrismMiragePlateData;

namespace AgentXiv.Game.Looks;

/// <summary>
/// Puts an outfit on the glamour plate that the player has open at a glamour dresser, as if they had chosen each piece there. Only a
/// button that they press on our page gets here. It never saves: until the player does that in the game, nothing is changed or used up.
/// One is made for each press. Use it on the framework thread.
/// </summary>
internal sealed unsafe class PlateFiller(IReadOnlyList<PlatePiece> pieces, IDataManager data)
{
    private const string OpenFirst = "Open a glamour plate at a glamour dresser first, then press this again.";

    /// <summary>The dresser next to the plate, where a press on a piece puts it on the plate.</summary>
    private const uint ChoosingForPlate = 1;
    private const uint Quality = 500_000;
    private const int FirstClothes = 2;

    private static readonly InventoryType[] Bags = [InventoryType.Inventory1, InventoryType.Inventory2, InventoryType.Inventory3, InventoryType.Inventory4];

    private readonly List<(PlatePiece Piece, PlateSource Source)> waiting = [];
    private readonly Dictionary<(InventoryType Bag, int Slot), int> used = [];
    private readonly List<string> notes = [];
    private readonly List<string> keepDye = [];
    private readonly List<string> refused = [];
    private uint number;

    private static AgentMiragePrismMiragePlate* Plate => AgentMiragePrismMiragePlate.Instance();

    /// <summary>Clears the plate and chooses where each piece comes from. Answers with a problem when nothing was changed.</summary>
    public string? Start()
    {
        var dresser = AgentMiragePrismPrismBox.Instance();
        if (!IsOpen() || dresser is null || dresser->Data is null || dresser->Data->PendingState != ChoosingForPlate)
            return OpenFirst;
        number = Plate->Data->SelectedMiragePlateIndex;

        List<string> missing = [];
        foreach (var piece in pieces)
        {
            if (piece.Choose(FindSources(piece, dresser->Data)) is { } source)
                waiting.Add((piece, source));
            else
                missing.Add(piece.Name);
        }

        if (missing.Count > 0)
        {
            var (isnt, them) = missing.Count == 1 ? ("isn't", "it") : ("aren't", "them");
            notes.Add(ArmoireKeeper.IsLoaded()
                ? $"{Join(missing)} {isnt} in your glamour dresser or armoire. Put {them} in there, then press this again."
                : $"{Join(missing)} {isnt} in your glamour dresser, and the armoire hasn't been opened since you logged in. Open it once, then press this again.");
        }

        if (waiting.Count == 0)
            return notes[0];

        // A weapon only goes when the outfit has another one: a plate that is used for a job has its weapon on it.
        for (var slot = 0; slot < PlatePiece.Slots; slot++)
        {
            var source = waiting.Where(one => one.Piece.Slot == slot).Select(one => one.Source).FirstOrDefault();
            if (Plate->Data->CurrentItems[slot].ItemId != 0 && (source is null ? slot >= FirstClothes : source.In != PlateSourceIn.Plate))
                Plate->ClearItemData((uint)slot);
        }

        keepDye.AddRange(waiting.Where(one => one.Source.Dyes.Where((dye, at) => dye != 0 && one.Piece.Dyes[at] is null).Any()).Select(one => one.Piece.Name));
        return null;
    }

    /// <summary>
    /// Goes on with what the game wasn't ready for. It loads a piece when it's first asked for it, and only knows in a later frame
    /// how many dyes one on the plate takes. Answers whether that was all.
    /// </summary>
    public bool Continue()
    {
        if (!IsOpen() || Plate->Data->SelectedMiragePlateIndex != number)
            return true;
        for (var index = waiting.Count - 1; index >= 0; index--)
        {
            var (piece, source) = waiting[index];
            if (Plate->Data->CurrentItems[piece.Slot].ItemId != piece.Item)
            {
                if (ExdModule.GetItemRowById(piece.Item) is null)
                    continue;
                Put(piece, source);
                // The game has said why in its own words.
                if (Plate->Data->CurrentItems[piece.Slot].ItemId != piece.Item)
                {
                    refused.Add(piece.Name);
                    waiting.RemoveAt(index);
                    continue;
                }
            }

            if (IsReadyForDyes(piece, source))
            {
                PutDyes(piece, source);
                waiting.RemoveAt(index);
            }
        }

        return waiting.Count == 0;
    }

    public PlateResult Finish()
    {
        if (!IsOpen() || Plate->Data->SelectedMiragePlateIndex != number)
            return new("The plate was closed halfway through. Open it and press this again.", []);
        refused.AddRange(waiting.Select(one => one.Piece.Name));
        if (refused.Count > 0)
            notes.Add($"{Join(refused)} wouldn't go on as planned.");
        if (keepDye.Count > 0)
            notes.Add($"{Join(keepDye)} {(keepDye.Count == 1 ? "keeps the dye it has" : "keep the dyes they have")}.");
        return new(null, notes);
    }

    private static bool IsOpen() => Plate is not null && Plate->Data is not null && Plate->IsAddonShown();

    private List<PlateSource> FindSources(PlatePiece piece, MiragePrismPrismBoxData* dresser)
    {
        List<PlateSource> sources = [];
        ref var now = ref Plate->Data->CurrentItems[piece.Slot];
        if (now.ItemId == piece.Item && now.Source == ItemSource.None)
            sources.Add(new(PlateSourceIn.Plate, 0, piece.Item, [now.StainIds[0], now.StainIds[1]]));

        // The game's list has the pieces inside an outfit one by one too, each with the place of its outfit.
        var items = dresser->PrismBoxItems;
        for (var index = 0; index < Math.Min(dresser->ItemCount, (uint)items.Length); index++)
        {
            ref var item = ref items[index];
            if (item.ItemId % Quality == piece.Item)
                sources.Add(new(PlateSourceIn.Dresser, item.Slot, item.ItemId, [item.Stains[0], item.Stains[1]]));
        }

        if (ArmoireKeeper.FindPlace(data, piece.Item) is { } place)
            sources.Add(new(PlateSourceIn.Armoire, place, piece.Item, [0, 0]));
        return sources;
    }

    private static void Put(PlatePiece piece, PlateSource source)
    {
        var selected = Plate->Data->SelectedItemIndex;
        Plate->Data->SelectedItemIndex = (uint)piece.Slot;
        Plate->SetSelectedItemData(source.In == PlateSourceIn.Armoire ? ItemSource.Cabinet : ItemSource.PrismBox, source.Id, source.Item, (byte)source.Dyes[0], (byte)source.Dyes[1]);
        Plate->Data->SelectedItemIndex = selected;
    }

    private static bool IsReadyForDyes(PlatePiece piece, PlateSource source)
    {
        var flags = Plate->Data->CurrentItems[piece.Slot].Flags;
        return (!Needs(piece, source, 0) || flags.HasFlag(ItemFlag.HasStain0)) && (!Needs(piece, source, 1) || flags.HasFlag(ItemFlag.HasStain1));
    }

    private static bool Needs(PlatePiece piece, PlateSource source, int which) => piece.Dyes[which] is { } dye && dye.Id != source.Dyes[which];

    private void PutDyes(PlatePiece piece, PlateSource source)
    {
        var first = FindBottle(piece, source, 0);
        var second = FindBottle(piece, source, 1);
        if (first is null && second is null)
            return;
        var selected = Plate->Data->ContextMenuItemIndex;
        Plate->Data->ContextMenuItemIndex = (uint)piece.Slot;
        // Without a bottle, a dye stays what it was.
        Plate->SetSelectedItemStains(
            first, first is null ? (byte)0 : (byte)piece.Dyes[0]!.Id, first is null ? 0 : first->ItemId,
            second, second is null ? (byte)0 : (byte)piece.Dyes[1]!.Id, second is null ? 0 : second->ItemId);
        Plate->Data->ContextMenuItemIndex = selected;
    }

    /// <summary>One in the bags that no other piece needs, or null.</summary>
    private InventoryItem* FindBottle(PlatePiece piece, PlateSource source, int which)
    {
        if (!Needs(piece, source, which))
            return null;
        var dye = piece.Dyes[which]!;
        foreach (var bag in Bags)
        {
            var container = InventoryManager.Instance()->GetInventoryContainer(bag);
            for (var slot = 0; container is not null && slot < container->Size; slot++)
            {
                var item = container->GetInventorySlot(slot);
                if (item is null || !dye.Items.Contains(item->ItemId) || used.GetValueOrDefault((bag, slot)) >= item->Quantity)
                    continue;
                used[(bag, slot)] = used.GetValueOrDefault((bag, slot)) + 1;
                return item;
            }
        }

        notes.Add($"There's no {dye.Name} dye left in your bags for {piece.Name}, so that part keeps its color.");
        return null;
    }

    private static string Join(List<string> names) => names.Count == 1 ? names[0] : $"{string.Join(", ", names[..^1])} and {names[^1]}";
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AgentXiv.Game.Inventory;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game.UI;
using Cabinet = Lumina.Excel.Sheets.Cabinet;

namespace AgentXiv.Game.State;

/// <summary>Saves the armoire whenever the player opened it or changed what is in it, so that it's still known after a restart.</summary>
internal sealed unsafe class ArmoireKeeper : IDisposable
{
    private static readonly TimeSpan Every = TimeSpan.FromSeconds(1);

    private readonly ArmoireStore store;
    private readonly IPlayerState player;
    private readonly IDataManager data;
    private readonly IFramework framework;
    private DateTimeOffset next;
    private ulong character;
    private byte[] last = [];

    public ArmoireKeeper(ArmoireStore store, IPlayerState player, IDataManager data, IFramework framework)
    {
        (this.store, this.player, this.data, this.framework) = (store, player, data, framework);
        framework.Update += OnUpdate;
    }

    public void Dispose() => framework.Update -= OnUpdate;

    /// <summary>
    /// The numbers of the items in it, or null until the player opened it since they logged in. The copy that the game keeps for its
    /// Item Search is no use: it has room for 4,000 items, the armoire takes more by now, and the first thousand are missing there.
    /// Use it on the framework thread.
    /// </summary>
    public static IReadOnlyList<uint>? Read(IDataManager data) =>
        IsLoaded() ? [.. data.GetExcelSheet<Cabinet>().Where(row => row.Item.RowId != 0 && IsStored(row.RowId)).Select(row => row.Item.RowId)] : null;

    /// <summary>The game's number for this item in the armoire, or null when it isn't there or nobody knows. Use it on the framework thread.</summary>
    public static uint? FindPlace(IDataManager data, uint item) =>
        IsLoaded() ? data.GetExcelSheet<Cabinet>().Where(row => row.Item.RowId == item && IsStored(row.RowId)).Select(row => (uint?)row.RowId).FirstOrDefault() : null;

    private static bool IsStored(uint row) => UIState.Instance()->Cabinet.IsItemInCabinet(row);

    /// <summary>It comes in two parts, and each has a state. The second one, right behind the first, has no name yet.</summary>
    public static bool IsLoaded()
    {
        var armoire = &UIState.Instance()->Cabinet;
        return armoire->IsCabinetLoaded() && *((int*)armoire + 1) == *(int*)armoire;
    }

    private void OnUpdate(IFramework _)
    {
        var now = DateTimeOffset.UtcNow;
        if (now < next)
            return;
        next = now + Every;
        if (!player.IsLoaded || !IsLoaded())
            return;
        var stored = UIState.Instance()->Cabinet.UnlockedItems.AsSpan();
        if (character == player.ContentId && stored.SequenceEqual(last))
            return;
        if (Read(data) is not { } items)
            return;
        last = stored.ToArray();
        var owner = character = player.ContentId;
        // The game never waits for the disk.
        Task.Run(() => store.Save(owner, items));
    }
}

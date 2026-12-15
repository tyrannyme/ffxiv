using System;
using System.Collections.Generic;
using Dalamud.Plugin.Services;
using FFXIVClientStructs.FFXIV.Client.Game;
using FFXIVClientStructs.FFXIV.Client.UI.Agent;
using Lumina.Excel.Sheets;

namespace AgentXiv.Game.State;

/// <summary>
/// What the game got from its server for the Timers window: voyages, the housing lottery and the Masked Carnivale. It keeps that when the
/// window closes, and nothing here asks for it. Must be used on the framework thread.
/// </summary>
/// <remarks>
/// Voyages and lottery aren't in FFXIVClientStructs. The game's code that writes the window says where they are, so after a patch they are
/// found again, or not at all. Only numbers are taken from that code. None of it is called.
/// </remarks>
internal sealed unsafe class TimersReader : IDisposable
{
    // Where the window writes "Results period in progress." and "Voyages completed". These bytes hold the numbers used below too: 60, 0D and 24.
    private const string LotteryCode = "4C 8D 60 60 49 8B CC E8 ?? ?? ?? ?? 4C 8B F0 48 85 C0 0F 84 ?? ?? ?? ?? 0F B6 48 0D FE C9 80 F9 01";
    private const string VoyageCode = "49 8B CC C7 85 ?? ?? ?? ?? ?? ?? ?? ?? 8B DE E8 ?? ?? ?? ?? 48 8B F8 48 85 C0 74 ?? E8 ?? ?? ?? ?? BA 04 00 00 00 8B 0F 85 C9 74 ?? 3B C8 77 ?? "
        + "FF C3 FF C6 48 83 C7 24 48 83 EA 01 75 ?? 49 8B CC E8 ?? ?? ?? ??";

    private const int Estate = 0x60;
    private const int VesselSize = 0x24;
    private const int Vessels = 4;

    private readonly IClientState clientState;
    private readonly IDataManager data;
    private readonly Lazy<Fields> fields;

    private readonly Memory voyagesOfBefore = new();
    private readonly Memory lotteryOfBefore = new();
    private readonly Memory carnivaleOfBefore = new();
    private DateTimeOffset week;

    public TimersReader(IClientState clientState, IDataManager data, ISigScanner scanner, IPluginLog log)
    {
        this.clientState = clientState;
        this.data = data;
        // Not before it's needed, so a search that fails can't keep the plugin from loading.
        fields = new(() => Search(scanner, log));
        clientState.Logout += Forget;
    }

    private static Fields Search(ISigScanner scanner, IPluginLog log)
    {
        var lottery = scanner.TryScanText(LotteryCode, out var code) ? FindField(code + 7) : null;
        var (airships, submersibles) = scanner.TryScanText(VoyageCode, out code) ? (FindField(code + 15), FindField(code + 65)) : (null, null);
        if (lottery is null || airships is null || submersibles is null)
            log.Warning("The game changed how it keeps voyages or the housing lottery, so Agent XIV can't see all of them.");
        return new(lottery, airships, submersibles);
    }

    public void Dispose() => clientState.Logout -= Forget;

    /// <summary>Null when the player hasn't opened the Estate side of Timers since they logged in.</summary>
    public OpenTasks.Errand[]? ReadVoyages()
    {
        var air = Find(fields.Value.Airships);
        var sea = Find(fields.Value.Submersibles);
        if (air is null || sea is null || voyagesOfBefore.Has(Bytes(air, sea)))
            return null;
        var errands = new List<OpenTasks.Errand>();
        for (var vessel = 0; vessel < Vessels; vessel++)
            Add("airship", air, vessel);
        for (var vessel = 0; vessel < Vessels; vessel++)
            Add("submersible", sea, vessel);
        return [.. errands];

        void Add(string kind, byte* vessels, int vessel)
        {
            if (*(uint*)(vessels + (vessel * VesselSize)) is > 0 and var back)
                errands.Add(new($"{kind} {vessel + 1}", DateTimeOffset.FromUnixTimeSeconds(back)));
        }
    }

    /// <summary>The plot they entered for. Null when there is none, or when that isn't known.</summary>
    public OpenTasks.LotteryEntry? ReadLottery()
    {
        var found = Find(fields.Value.Lottery);
        // Three of the highest numbers stand for no house.
        if (found is null || *(ulong*)found is 0 or > ulong.MaxValue - 3 || found[0xD] is not (1 or 2) || lotteryOfBefore.Has(new(found, 16)))
            return null;
        var house = *(HouseId*)found;
        var district = data.GetExcelSheet<TerritoryType>().GetRowOrDefault(house.TerritoryTypeId)?.PlaceName.ValueNullable?.Name.ExtractText();
        return new($"plot {house.PlotIndex + 1}, ward {house.WardIndex + 1}, {district}", *(uint*)(found + 8), found[0xD] == 2);
    }

    /// <summary>Whether the weekly novice, moderate and advanced targets are done.</summary>
    public (bool Novice, bool Moderate, bool Advanced)? ReadCarnivale()
    {
        var agent = AgentAozContentBriefing.Instance();
        if (agent is null || agent->WeeklyAozContentIds[0] == 0)
            return null;
        // The flags and the week's stages. Nobody tells the game when a new week starts.
        var now = new ReadOnlySpan<byte>(&agent->WeeklyCompletion, 4);
        var reset = FixedTimes.WeeklyReset.NextAfter(DateTimeOffset.UtcNow);
        if (week != default && week != reset)
            carnivaleOfBefore.KeepLast();
        week = reset;
        if (carnivaleOfBefore.Has(now))
            return null;
        carnivaleOfBefore.Last = now.ToArray();
        var done = agent->WeeklyCompletion;
        return (done.HasFlag(AozWeeklyFlags.Novice), done.HasFlag(AozWeeklyFlags.Moderate), done.HasFlag(AozWeeklyFlags.Advanced));
    }

    /// <summary>What is there when a character leaves is theirs, and not the next one's.</summary>
    private void Forget(int type, int code)
    {
        var air = Find(fields.Value.Airships);
        var sea = Find(fields.Value.Submersibles);
        var entry = Find(fields.Value.Lottery);
        var agent = AgentAozContentBriefing.Instance();
        voyagesOfBefore.Kept = air is null || sea is null ? null : Bytes(air, sea);
        lotteryOfBefore.Kept = entry is null ? null : new ReadOnlySpan<byte>(entry, 16).ToArray();
        carnivaleOfBefore.Kept = agent is null ? null : new ReadOnlySpan<byte>(&agent->WeeklyCompletion, 4).ToArray();
    }

    private static byte[] Bytes(byte* air, byte* sea) =>
        [.. new ReadOnlySpan<byte>(air, Vessels * VesselSize), .. new ReadOnlySpan<byte>(sea, Vessels * VesselSize)];

    private static byte* Find(byte? field)
    {
        var housing = (byte*)HousingManager.Instance();
        return housing is null || field is null ? null : *(byte**)(housing + Estate + field.Value);
    }

    /// <param name="call">The address of a call to a function that only returns a field: mov rax, [rcx + field]; ret.</param>
    private static byte? FindField(nint call)
    {
        var function = (byte*)call + 5 + *(int*)(call + 1);
        return function[0] == 0x48 && function[1] == 0x8B && function[2] == 0x41 && function[4] == 0xC3 ? function[3] : null;
    }

    private sealed record Fields(byte? Lottery, byte? Airships, byte? Submersibles);

    /// <summary>What was read for another character or another week, so it isn't taken for news.</summary>
    private sealed class Memory
    {
        public byte[]? Kept { get; set; }
        public byte[]? Last { get; set; }

        public void KeepLast() => Kept = Last;
        public bool Has(ReadOnlySpan<byte> now) => Kept is { } kept && now.SequenceEqual(kept);
    }
}

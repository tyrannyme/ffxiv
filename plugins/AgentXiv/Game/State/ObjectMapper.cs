using System;
using System.Collections.Generic;
using Dalamud.Game.ClientState.Objects.Enums;
using Dalamud.Game.ClientState.Objects.SubKinds;
using Dalamud.Game.ClientState.Objects.Types;
using Dalamud.Game.ClientState.Statuses;
using Dalamud.Plugin.Services;
using Dalamud.Utility;
using FFXIVClientStructs.FFXIV.Client.Game.Character;
using Lumina.Excel.Sheets;
using CSCharacter = FFXIVClientStructs.FFXIV.Client.Game.Character.Character;

namespace AgentXiv.Game.State;

internal static class ObjectMapper
{
    private static readonly string[] EquipmentSlotNames =
    [
        "Head", "Body", "Hands", "Legs", "Feet",
        "Ears", "Neck", "Wrists", "RFinger", "LFinger",
    ];

    private static readonly string[] WeaponSlotNames =
    [
        "MainHand", "OffHand", "System",
    ];

    /// <summary>
    /// Slot order of the EquippedItems and Examine containers. Waist is no longer used by the game.
    /// </summary>
    private static readonly string[] EquipmentContainerSlotNames =
    [
        "MainHand", "OffHand", "Head", "Body", "Hands", "Waist", "Legs", "Feet",
        "Ears", "Neck", "Wrists", "RRing", "LRing", "SoulCrystal",
    ];

    public static ObjectSnapshot? Map(IGameObject? obj, IDataManager data)
    {
        if (obj is null || !obj.IsValid())
            return null;

        uint? currentHp = null, maxHp = null, currentMp = null, maxMp = null;
        NamedId? classJob = null;
        string? classJobAbbr = null;
        byte? level = null;
        byte? shield = null;
        bool? isCasting = null, isCastInterruptible = null;
        uint? castActionId = null;
        float? currentCastTime = null, totalCastTime = null;
        IReadOnlyList<StatusSnapshot>? statuses = null;
        NamedId? currentWorld = null, homeWorld = null;
        string? companyTag = null;
        uint? nameId = null;
        NamedId? onlineStatus = null;
        string? statusFlags = null;
        NamedId? mount = null;
        NamedId? minion = null;

        if (obj is ICharacter character)
        {
            nameId = character.NameId;
            currentHp = character.CurrentHp;
            maxHp = character.MaxHp;
            currentMp = character.CurrentMp;
            maxMp = character.MaxMp;
            shield = character.ShieldPercentage;
            level = character.Level;
            companyTag = character.CompanyTag.TextValue;
            if (string.IsNullOrWhiteSpace(companyTag))
                companyTag = null;

            if (character.ClassJob.IsValid)
            {
                var job = character.ClassJob.Value;
                classJob = new NamedId(character.ClassJob.RowId, job.Name.ToString());
                classJobAbbr = job.Abbreviation.ToString();
            }

            if (character.OnlineStatus.IsValid)
                onlineStatus = new NamedId(character.OnlineStatus.RowId, character.OnlineStatus.Value.Name.ToString());

            statusFlags = character.StatusFlags.ToString();

            if (character.CurrentMount is { IsValid: true } m)
                mount = new NamedId(m.RowId, m.Value.Singular.ToString());

            if (character.CurrentMinion is { IsValid: true } pet)
                minion = new NamedId(pet.RowId, pet.Value.Singular.ToString());
        }

        if (obj is IBattleChara battle)
        {
            isCasting = battle.IsCasting;
            isCastInterruptible = battle.IsCastInterruptible;
            castActionId = battle.CastActionId;
            currentCastTime = battle.CurrentCastTime;
            totalCastTime = battle.TotalCastTime;
            statuses = MapStatuses(battle.StatusList, data);
        }

        if (obj is IPlayerCharacter player)
        {
            if (player.CurrentWorld.IsValid)
                currentWorld = new NamedId(player.CurrentWorld.RowId, player.CurrentWorld.Value.Name.ToString());
            if (player.HomeWorld.IsValid)
                homeWorld = new NamedId(player.HomeWorld.RowId, player.HomeWorld.Value.Name.ToString());
        }

        return new ObjectSnapshot(
            Name: obj.Name.TextValue,
            NameId: nameId,
            GameObjectId: obj.GameObjectId,
            EntityId: obj.EntityId,
            BaseId: obj.BaseId,
            OwnerId: obj.OwnerId,
            ObjectIndex: obj.ObjectIndex,
            ObjectKind: obj.ObjectKind.ToString(),
            SubKind: obj.SubKind,
            CurrentDistance: obj.CurrentDistance,
            IsDead: obj.IsDead,
            IsTargetable: obj.IsTargetable,
            Position: Vec3Dto.From(obj.Position),
            Rotation: obj.Rotation,
            HitboxRadius: obj.HitboxRadius,
            TargetObjectId: obj.TargetObjectId,
            CurrentHp: currentHp,
            MaxHp: maxHp,
            CurrentMp: currentMp,
            MaxMp: maxMp,
            ClassJob: classJob,
            ClassJobAbbreviation: classJobAbbr,
            Level: level,
            ShieldPercentage: shield,
            IsCasting: isCasting,
            IsCastInterruptible: isCastInterruptible,
            CastActionId: castActionId,
            CurrentCastTime: currentCastTime,
            TotalCastTime: totalCastTime,
            Statuses: statuses,
            CompanyTag: companyTag,
            OnlineStatus: onlineStatus,
            StatusFlags: statusFlags,
            Mount: mount,
            Minion: minion,
            CurrentWorld: currentWorld,
            HomeWorld: homeWorld);
    }

    public static AppearanceSnapshot? MapAppearance(
        IGameObject? obj,
        IDataManager data,
        EquipmentIdentifier identifier)
    {
        if (obj is null || !obj.IsValid())
            return null;

        var subject = Map(obj, data);
        if (obj is not ICharacter character)
        {
            return new AppearanceSnapshot(
                Found: false,
                Subject: subject,
                Customize: Array.Empty<byte>(),
                CustomizeNamed: new Dictionary<string, byte>(),
                CompanyTag: null,
                OnlineStatus: null,
                StatusFlags: null,
                Mount: null,
                Minion: null,
                Equipment: Array.Empty<EquipmentSlotAppearance>(),
                Weapons: Array.Empty<WeaponAppearance>(),
                Note: "Object is not a character — no draw-data appearance.");
        }

        identifier.EnsureBuilt(data);

        var customize = character.Customize.ToArray();
        var customizeNamed = new Dictionary<string, byte>(StringComparer.Ordinal);
        foreach (CustomizeIndex idx in Enum.GetValues<CustomizeIndex>())
        {
            var i = (int)idx;
            if (i >= 0 && i < customize.Length)
                customizeNamed[idx.ToString()] = customize[i];
        }

        NamedId? onlineStatus = null;
        if (character.OnlineStatus.IsValid)
            onlineStatus = new NamedId(character.OnlineStatus.RowId, character.OnlineStatus.Value.Name.ToString());

        NamedId? mount = null;
        if (character.CurrentMount is { IsValid: true } m)
            mount = new NamedId(m.RowId, m.Value.Singular.ToString());

        NamedId? minion = null;
        if (character.CurrentMinion is { IsValid: true } pet)
            minion = new NamedId(pet.RowId, pet.Value.Singular.ToString());

        var equipment = new List<EquipmentSlotAppearance>();
        var weapons = new List<WeaponAppearance>();
        var ambiguousSlots = 0;
        var resolvedSlots = 0;

        unsafe
        {
            var csChar = (CSCharacter*)obj.Address;
            if (csChar is not null)
            {
                for (var i = 0; i < EquipmentSlotNames.Length; i++)
                {
                    var model = csChar->DrawData.Equipment((DrawDataContainer.EquipmentSlot)i);
                    if (model.Id == 0 && model.Variant == 0)
                        continue;

                    var id = identifier.IdentifyGear(i, model.Id, model.Variant);
                    if (id.Found)
                        resolvedSlots++;
                    if (id.Ambiguous)
                        ambiguousSlots++;

                    equipment.Add(new EquipmentSlotAppearance(
                        EquipmentSlotNames[i],
                        model.Id,
                        model.Variant,
                        model.Stain0,
                        model.Stain1,
                        id.Found ? id.Primary.Id : null,
                        id.Found ? id.Primary.Name : null,
                        id.Ambiguous,
                        id.MatchCount,
                        id.MatchCount > 1 ? id.Candidates : null));
                }

                for (var i = 0; i < WeaponSlotNames.Length; i++)
                {
                    var model = csChar->DrawData.Weapon((DrawDataContainer.WeaponSlot)i).ModelId;
                    if (model.Id == 0 && model.Type == 0 && model.Variant == 0)
                        continue;

                    var id = identifier.IdentifyWeapon(i, model.Id, model.Type, model.Variant);
                    if (id.Found)
                        resolvedSlots++;
                    if (id.Ambiguous)
                        ambiguousSlots++;

                    weapons.Add(new WeaponAppearance(
                        WeaponSlotNames[i],
                        model.Id,
                        model.Type,
                        model.Variant,
                        model.Stain0,
                        model.Stain1,
                        id.Found ? id.Primary.Id : null,
                        id.Found ? id.Primary.Name : null,
                        id.Ambiguous,
                        id.MatchCount,
                        id.MatchCount > 1 ? id.Candidates : null));
                }
            }
        }

        var note =
            "What the game draws for this character, matched to items by model. "
            + $"Resolved {resolvedSlots} slots; {ambiguousSlots} ambiguous, because several items share a model (see candidates). "
            + "It shows glamours, not the gear underneath. Examine the player and use ingame_get_examine for that.";

        return new AppearanceSnapshot(
            Found: true,
            Subject: subject,
            Customize: customize,
            CustomizeNamed: customizeNamed,
            CompanyTag: string.IsNullOrWhiteSpace(character.CompanyTag.TextValue) ? null : character.CompanyTag.TextValue,
            OnlineStatus: onlineStatus,
            StatusFlags: character.StatusFlags.ToString(),
            Mount: mount,
            Minion: minion,
            Equipment: equipment,
            Weapons: weapons,
            Note: note);
    }

    public static IReadOnlyList<StatusSnapshot> MapStatuses(StatusList list, IDataManager data)
    {
        var result = new List<StatusSnapshot>();
        var sheet = data.GetExcelSheet<Status>();

        foreach (var status in list)
        {
            if (status.StatusId == 0)
                continue;

            string? name = null;
            var isOfCompany = false;
            if (sheet.TryGetRow(status.StatusId, out var row))
            {
                name = row.Name.ToString();
                isOfCompany = row.IsFcBuff;
            }

            result.Add(new StatusSnapshot(
                status.StatusId,
                name,
                status.Param,
                // The buffs of a Free Company always say 30 seconds, however long they still last.
                isOfCompany ? 0 : status.RemainingTime,
                status.SourceId));
        }

        return result;
    }

    public static string EquipmentSlotName(int index) =>
        index >= 0 && index < EquipmentContainerSlotNames.Length
            ? EquipmentContainerSlotNames[index]
            : $"Slot{index}";

    public static string? ResolveItemName(uint itemId)
    {
        if (itemId == 0)
            return null;

        // Handles high-quality and collectable ids and the separate sheet for key items.
        var name = ItemUtil.GetItemName(itemId, includeIcon: false).ExtractText();
        return string.IsNullOrEmpty(name) ? null : name;
    }

    public static string? ResolveTerritoryName(IDataManager data, uint territoryId)
    {
        if (territoryId == 0)
            return null;

        if (!data.GetExcelSheet<TerritoryType>().TryGetRow(territoryId, out var territory))
            return null;

        static string? NonEmpty(string? s) =>
            string.IsNullOrWhiteSpace(s) ? null : s.Trim();

        if (territory.PlaceName.IsValid)
        {
            var name = NonEmpty(territory.PlaceName.Value.Name.ToString());
            if (name is not null)
                return name;
        }

        if (territory.PlaceNameZone.IsValid)
        {
            var name = NonEmpty(territory.PlaceNameZone.Value.Name.ToString());
            if (name is not null)
                return name;
        }

        if (territory.PlaceNameRegion.IsValid)
        {
            var name = NonEmpty(territory.PlaceNameRegion.Value.Name.ToString());
            if (name is not null)
                return name;
        }

        return null;
    }

    /// <summary>
    /// Zone name to show. The inside of a house has no name of its own, so houses are described by
    /// district, ward and plot.
    /// </summary>
    public static string ResolveTerritoryLabel(IDataManager data, uint territoryId)
    {
        var sheetName = ResolveTerritoryName(data, territoryId);
        var housing = TryDescribeHousing(data, territoryId, sheetName);
        if (housing is not null)
            return housing;
        return sheetName ?? $"territory #{territoryId}";
    }

    private static unsafe string? TryDescribeHousing(
        IDataManager data,
        uint territoryId,
        string? sheetName)
    {
        try
        {
            var hm = FFXIVClientStructs.FFXIV.Client.Game.HousingManager.Instance();
            if (hm is null)
                return null;

            var inside = hm->IsInside();
            var outside = hm->IsOutside();
            var workshop = hm->IsInWorkshop();
            var intendedHousing = false;
            if (data.GetExcelSheet<TerritoryType>().TryGetRow(territoryId, out var tt)
                && tt.TerritoryIntendedUse.IsValid)
            {
                var use = tt.TerritoryIntendedUse.RowId;
                intendedHousing = use is 13 or 14; // HousingOutdoor / HousingIndoor
            }

            if (!inside && !outside && !workshop && !intendedHousing)
                return null;

            var districtId = FFXIVClientStructs.FFXIV.Client.Game.HousingManager.GetOriginalHouseTerritoryTypeId();
            if (districtId == 0)
                districtId = territoryId;
            var district = ResolveTerritoryName(data, districtId)
                           ?? ResolveTerritoryName(data, territoryId)
                           ?? sheetName
                           ?? "Housing district";

            var ward = hm->GetCurrentWard() + 1;
            var plot = hm->GetCurrentPlot();
            var room = hm->GetCurrentRoom();
            var division = hm->GetCurrentDivision();

            string place;
            if (workshop)
            {
                place = $"{district} Ward {ward} workshop";
            }
            else if (plot is -128 or -127 || (room > 0 && plot < 0))
            {
                var sub = plot == -127 || division == 2 ? " Subdivision" : "";
                place = $"{district} Ward {ward}{sub} Apt {Math.Max(room, (short)1)}";
            }
            else if (plot >= 0 && ward is >= 1 and <= 30)
            {
                place = $"{district} Ward {ward} Plot {plot + 1}";
            }
            else
            {
                place = district;
            }

            if (inside)
                return $"Player house · {place} (interior)";
            if (outside)
                return $"Housing · {place}";
            if (workshop)
                return $"Workshop · {place}";
            // While changing zones the game knows the zone but not yet where in it the player is.
            if (string.IsNullOrWhiteSpace(sheetName))
                return $"Player house · {place}";
            return null;
        }
        catch
        {
            return null;
        }
    }

    public static NamedId NamedFromRowRefWorld(Lumina.Excel.RowRef<World> row)
    {
        if (!row.IsValid)
            return NamedId.Empty;
        return new NamedId(row.RowId, row.Value.Name.ToString());
    }

    public static NamedId NamedFromRowRefClassJob(Lumina.Excel.RowRef<ClassJob> row)
    {
        if (!row.IsValid)
            return NamedId.Empty;
        return new NamedId(row.RowId, row.Value.Name.ToString());
    }

    public static string? ClassJobAbbr(Lumina.Excel.RowRef<ClassJob> row) =>
        row.IsValid ? row.Value.Abbreviation.ToString() : null;
}

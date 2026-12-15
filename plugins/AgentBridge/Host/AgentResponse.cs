using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using AgentBridge.Events;
using AgentBridge.GameState;

namespace AgentBridge.Host;

/// <summary>
/// The default answer: <see cref="Text"/> for the model to read, <see cref="Facts"/> with the ids and
/// numbers it needs for follow-up requests, and one line on how old the data is.
/// </summary>
public sealed record AgentResponse(
    string Text,
    string Source,
    string? Freshness,
    object? Facts = null);

/// <summary>Turns snapshots into text and facts.</summary>
internal static class AgentFormat
{
    public static string FormatFreshness(FreshnessMeta meta)
    {
        if (meta.LastTrigger is "ui_open_pending")
            return $"Pending data after UI open — not revalidated yet. {meta.Note}";

        if (meta.LastTrigger is "invalidated")
            return $"Stale / cleared. {meta.Note}";

        if (!meta.EverRevalidated || meta.RevalidatedAt is null)
            return $"Not revalidated yet. {meta.Note}";

        var age = DateTimeOffset.UtcNow - meta.RevalidatedAt.Value;
        var when = age.TotalSeconds < 2
            ? "just now"
            : age.TotalMinutes < 1
                ? $"{(int)age.TotalSeconds}s ago"
                : age.TotalHours < 1
                    ? $"{(int)age.TotalMinutes}m ago"
                    : $"{(int)age.TotalHours}h ago";

        return $"{meta.Kind} · last revalidated {when}"
               + (string.IsNullOrEmpty(meta.LastTrigger) ? "" : $" ({meta.LastTrigger})");
    }

    // ── Per-source formatters ───────────────────────────────────────────────

    public static (string Text, object? Facts) Session(SessionSnapshot s)
    {
        if (!s.IsLoggedIn)
            return ("Not logged in.", new { loggedIn = false });

        var text = $"In {s.TerritoryName ?? $"territory {s.TerritoryId}"}"
                   + (s.Instance > 0 ? $" (instance {s.Instance})" : "")
                   + $", map {s.MapId}."
                   + (s.IsPvP ? " In PvP." : "")
                   + (s.IsGPosing ? " In GPose." : "")
                   + (s.IsClientIdle
                       ? " Client is idle."
                       : $" Not idle ({s.IdleBlockingCondition}).");

        return (text, new
        {
            loggedIn = true,
            territory = s.TerritoryName,
            territoryId = s.TerritoryId,
            mapId = s.MapId,
            instance = s.Instance,
            idle = s.IsClientIdle,
        });
    }

    public static (string Text, object? Facts) Player(PlayerSnapshot p)
    {
        if (!p.IsLoaded)
            return ("Player state is not loaded.", new { loaded = false });

        var sb = new StringBuilder();
        sb.Append(p.Name ?? "Unknown");
        if (p.ClassJobAbbreviation is not null)
            sb.Append($" ({p.ClassJobAbbreviation} {p.EffectiveLevel}");
        else if (p.ClassJob.Id != 0)
            sb.Append($" ({p.ClassJob.Name} {p.EffectiveLevel}");
        if (p.IsLevelSynced)
            sb.Append(", level synced");
        if (p.ClassJobAbbreviation is not null || p.ClassJob.Id != 0)
            sb.Append(')');

        if (p.CurrentWorld.Name is not null)
            sb.Append($" on {p.CurrentWorld.Name}");
        if (p.HomeWorld.Name is not null && p.HomeWorld.Id != p.CurrentWorld.Id)
            sb.Append($" (home {p.HomeWorld.Name})");
        sb.Append('.');

        if (p.HasGameObject && p.CurrentHp is not null)
        {
            sb.Append($" HP {p.CurrentHp}/{p.MaxHp}, MP {p.CurrentMp}/{p.MaxMp}.");
            if (p.Position is { } pos)
                sb.Append($" Position {pos}.");
        }

        if (p.CompanyTag is not null)
            sb.Append($" FC «{p.CompanyTag}».");
        if (p.Mount is { Name: { } mountName })
            sb.Append($" Mount: {mountName}.");
        if (p.Minion is { Name: { } minionName })
            sb.Append($" Minion: {minionName}.");

        if (p.Statuses.Count > 0)
        {
            var names = p.Statuses
                .Select(s => s.Name ?? $"status {s.StatusId}")
                .Take(12);
            sb.Append(" Statuses: ").Append(string.Join(", ", names)).Append('.');
        }

        return (sb.ToString(), new
        {
            name = p.Name,
            entityId = p.EntityId,
            contentId = p.ContentId.ToString(),
            job = p.ClassJobAbbreviation ?? p.ClassJob.Name,
            level = p.EffectiveLevel,
            world = p.CurrentWorld.Name,
            hp = p.CurrentHp,
            maxHp = p.MaxHp,
            companyTag = p.CompanyTag,
        });
    }

    public static (string Text, object? Facts) Conditions(ConditionSnapshot c)
    {
        if (c.ActiveCount == 0)
            return ("No special condition flags active.", new { flags = Array.Empty<string>() });

        return (
            "Active conditions: " + string.Join(", ", c.ActiveFlags) + ".",
            new { flags = c.ActiveFlags });
    }

    public static (string Text, object? Facts) Targets(TargetSnapshot t)
    {
        var lines = new List<string>();
        void Add(string label, ObjectSnapshot? o)
        {
            if (o is null)
                return;
            lines.Add($"{label}: {DescribeObject(o)}");
        }

        Add("Hard target", t.Target);
        Add("Soft target", t.SoftTarget);
        Add("Focus", t.FocusTarget);
        Add("Mouseover", t.MouseOverTarget);

        if (lines.Count == 0)
            return ("No targets.", new { });

        return (
            string.Join("\n", lines),
            new
            {
                hard = SparseObject(t.Target),
                soft = SparseObject(t.SoftTarget),
                focus = SparseObject(t.FocusTarget),
                mouseover = SparseObject(t.MouseOverTarget),
            });
    }

    public static (string Text, object? Facts) Nearby(NearbySnapshot n)
    {
        if (n.Returned == 0)
            return (
                $"No entities nearby (scanned {n.TotalScanned}"
                + (n.MaxDistance is { } maxDist ? $", within {maxDist} yalms" : "")
                + $"; {n.Matched} matched filters).",
                new { count = 0, matched = n.Matched, scanned = n.TotalScanned });

        var sb = new StringBuilder();
        sb.AppendLine(
            $"{n.Returned} nearest of {n.Matched} matched"
            + (n.MaxDistance is { } maxDist2 ? $" within {maxDist2} yalms" : "")
            + $" ({n.TotalScanned} scanned), closest first:");
        foreach (var o in n.Objects)
            sb.Append("• ").AppendLine(DescribeObject(o));

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = n.Returned,
                matched = n.Matched,
                scanned = n.TotalScanned,
                entities = n.Objects.Select(SparseObject).Where(x => x is not null).ToList(),
            });
    }

    public static (string Text, object? Facts) ObjectLookup(ObjectLookupResult r)
    {
        if (!r.Found || r.Object is null)
            return ($"No object with entity id {r.EntityId}.", new { found = false, entityId = r.EntityId });

        return (DescribeObject(r.Object), SparseObject(r.Object));
    }

    public static (string Text, object? Facts) Appearance(AppearanceSnapshot a)
    {
        if (!a.Found || a.Subject is null)
            return (a.Note, new { found = false });

        var s = a.Subject;
        var sb = new StringBuilder();
        sb.Append(DescribeObject(s));
        sb.AppendLine();
        sb.AppendLine();
        sb.AppendLine("What they look like (visible glam / render data):");

        var gearLines = new List<object>();
        foreach (var eq in a.Equipment)
        {
            var item = eq.ItemName ?? (eq.ItemId is { } id ? $"item #{id}" : $"unknown model {eq.ModelId}");
            if (eq.Ambiguous && eq.Candidates is { Count: > 0 })
                item += " [also: " + string.Join(", ", eq.Candidates.Skip(1).Take(3).Select(c => c.Name ?? $"#{c.Id}")) + "]";
            else if (eq.Ambiguous)
                item += " (ambiguous match)";
            var dyes = FormatDyes(eq.Stain0, eq.Stain1);
            sb.Append("• ").Append(eq.Slot).Append(": ").Append(item);
            if (dyes is not null)
                sb.Append(" · ").Append(dyes);
            sb.AppendLine();
            gearLines.Add(new { slot = eq.Slot, item = eq.ItemName ?? item, itemId = eq.ItemId, ambiguous = eq.Ambiguous });
        }

        foreach (var w in a.Weapons)
        {
            var item = w.ItemName ?? (w.ItemId is { } id ? $"item #{id}" : $"unknown weapon model {w.ModelId}");
            if (w.Ambiguous && w.Candidates is { Count: > 0 })
                item += " [also: " + string.Join(", ", w.Candidates.Skip(1).Take(3).Select(c => c.Name ?? $"#{c.Id}")) + "]";
            else if (w.Ambiguous)
                item += " (ambiguous match)";
            sb.Append("• ").Append(w.Slot).Append(": ").AppendLine(item);
            gearLines.Add(new { slot = w.Slot, item = w.ItemName ?? item, itemId = w.ItemId, ambiguous = w.Ambiguous });
        }

        if (gearLines.Count == 0)
            sb.AppendLine("• (no equipment models resolved)");

        if (a.Mount is { Name: { } mountName })
            sb.Append("Mount: ").Append(mountName).AppendLine(".");
        if (a.Minion is { Name: { } minionName })
            sb.Append("Minion: ").Append(minionName).AppendLine(".");
        if (a.CompanyTag is not null)
            sb.Append("FC tag: «").Append(a.CompanyTag).AppendLine("».");

        sb.AppendLine();
        sb.Append("This is client render data (what you see), reverse-mapped to items without needing Examine.");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                found = true,
                entityId = s.EntityId,
                name = s.Name,
                job = s.ClassJobAbbreviation,
                world = s.CurrentWorld?.Name,
                gear = gearLines,
            });
    }

    public static (string Text, object? Facts) Examine(ExamineSnapshot e)
    {
        if (!e.HasData)
            return (
                "No examine data. Target a player and use the in-game Examine action, then call this again.",
                new { hasData = false });

        var sb = new StringBuilder();
        sb.Append("Examine plate");
        if (e.SubjectName is not null)
            sb.Append(" for ").Append(e.SubjectName);
        else if (e.SubjectEntityId is not null)
            sb.Append(" for entity ").Append(e.SubjectEntityId);
        else
            sb.Append(" (subject unknown — re-examine with them targeted)");
        sb.AppendLine(":");
        if (!string.IsNullOrEmpty(e.Note) && e.Note.Contains("subject", StringComparison.OrdinalIgnoreCase))
            sb.AppendLine(e.Note);

        var slots = new List<object>();
        foreach (var s in e.Slots)
        {
            var visible = s.VisibleItemName ?? $"item #{s.VisibleItemId}";
            var line = $"• {s.SlotName}: {visible}";
            if (s.GlamourId != 0 && s.GlamourId != s.ItemId)
                line += $" (base {s.ItemName ?? s.ItemId.ToString()})";
            if (s.IsHq)
                line += " HQ";
            var dyes = FormatDyes(s.Stain0, s.Stain1);
            if (dyes is not null)
                line += $" · {dyes}";
            sb.AppendLine(line);
            slots.Add(new
            {
                slot = s.SlotName,
                item = visible,
                itemId = s.VisibleItemId,
                glamId = s.GlamourId == 0 ? null : (uint?)s.GlamourId,
            });
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                hasData = true,
                name = e.SubjectName,
                entityId = e.SubjectEntityId,
                slots,
            });
    }

    public static (string Text, object? Facts) Party(PartySnapshot p)
    {
        if (p.Length == 0)
            return ("Not in a party.", new { size = 0, members = Array.Empty<object>() });

        var sb = new StringBuilder();
        sb.AppendLine($"Party of {p.Length}" + (p.IsAlliance ? " (alliance)" : "") + ":");
        foreach (var m in p.Members)
        {
            var star = m.IsLeader ? "★ " : "  ";
            sb.Append(star)
                .Append(m.Name)
                .Append($" {m.ClassJobAbbreviation}{m.Level}")
                .Append($" HP {m.CurrentHp}/{m.MaxHp}")
                .AppendLine(m.World.Name is null ? "" : $" @ {m.World.Name}");
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                size = p.Length,
                alliance = p.IsAlliance,
                partyId = p.PartyId,
                members = p.Members.Select(m => new
                {
                    name = m.Name,
                    entityId = m.EntityId,
                    job = m.ClassJobAbbreviation,
                    level = m.Level,
                    world = m.World.Name,
                    isLeader = m.IsLeader,
                    hp = m.CurrentHp,
                    maxHp = m.MaxHp,
                }),
            });
    }

    public static (string Text, object? Facts) Buddies(BuddySnapshot b)
    {
        var parts = new List<string>();
        if (b.Companion is { } c)
            parts.Add($"Companion: {c.Name ?? c.EntityId.ToString()} HP {c.CurrentHp}/{c.MaxHp}");
        if (b.Pet is { } pet)
            parts.Add($"Pet: {pet.Name ?? pet.EntityId.ToString()} HP {pet.CurrentHp}/{pet.MaxHp}");
        foreach (var m in b.BattleBuddies)
            parts.Add($"Buddy: {m.Name ?? m.EntityId.ToString()} HP {m.CurrentHp}/{m.MaxHp}");

        if (parts.Count == 0)
            return ("No companions, pets, or battle buddies.", new { count = 0 });

        return (string.Join("\n", parts), new { count = parts.Count });
    }

    public static (string Text, object? Facts) Duty(DutySnapshot d)
    {
        if (d.ContentFinderConditionId == 0 && !d.IsDutyStarted)
            return ("Not in a duty.", new { inDuty = false });

        var name = d.ContentFinderConditionName ?? $"duty #{d.ContentFinderConditionId}";
        return (
            $"Duty: {name}. Started: {d.IsDutyStarted}.",
            new
            {
                inDuty = true,
                contentFinderConditionId = d.ContentFinderConditionId,
                name,
                started = d.IsDutyStarted,
                runId = d.RunId,
                enteredAt = d.EnteredAt,
                completed = d.IsCompleted,
                timeRemainingSeconds = d.TimeRemainingSeconds,
                objectives = d.Objectives.Select(objective => new
                {
                    text = objective.Text,
                    current = objective.Current,
                    required = objective.Required,
                    completed = objective.IsCompleted,
                }),
            });
    }

    public static (string Text, object? Facts) DutyUnlocks(IReadOnlyList<DutyUnlockSnapshot> duties)
    {
        var unlocked = duties.Where(duty => duty.Unlocked is true).Select(duty => duty.ContentFinderConditionId).ToArray();
        var completed = duties.Where(duty => duty.Completed is true).Select(duty => duty.ContentFinderConditionId).ToArray();
        return (
            $"{unlocked.Length} of {duties.Count} requested duties unlocked; {completed.Length} completed.",
            new
            {
                count = duties.Count,
                duties = duties.Select(duty => new
                {
                    contentFinderConditionId = duty.ContentFinderConditionId,
                    unlocked = duty.Unlocked,
                    completed = duty.Completed,
                }),
            });
    }

    public static (string Text, object? Facts) Fates(IReadOnlyList<FateSnapshot> fates)
    {
        if (fates.Count == 0)
            return ("No active FATEs here.", new { count = 0, fates = Array.Empty<object>() });

        var sb = new StringBuilder();
        sb.AppendLine($"{fates.Count} FATE(s):");
        foreach (var f in fates)
            sb.AppendLine($"• [{f.Progress}%] Lv{f.Level} {f.Name} ({f.State}, {f.TimeRemaining}s left)");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = fates.Count,
                fates = fates.Select(f => new
                {
                    id = f.FateId,
                    name = f.Name,
                    objective = f.Objective,
                    state = f.State,
                    progress = f.Progress,
                    level = f.Level,
                    timeRemaining = f.TimeRemaining,
                    hasBonus = f.HasBonus,
                    position = f.Position,
                    radius = f.Radius,
                }),
            });
    }

    private const int MaxInventoryLinesInText = 40;

    public static (string Text, object? Facts) Inventory(InventorySnapshot inv)
    {
        var sb = new StringBuilder();
        sb.AppendLine($"{inv.ItemCount} items across {inv.Containers.Count} containers (bags/gear/currency/armory by default).");

        var never = inv.ContainerFreshness.Where(c => !c.EverRevalidated && c.ItemCount == 0).Select(c => c.Container).Take(12).ToList();
        if (never.Count > 0)
            sb.AppendLine("Unconfirmed empty/fetched containers: " + string.Join(", ", never) + ".");

        var lines = 0;
        // Currency first, so that a full inventory does not push it out of the text.
        var byContainer = inv.Items
            .GroupBy(i => i.ContainerType)
            .OrderBy(g => ContainerTextPriority(g.Key))
            .ThenBy(g => g.Key, StringComparer.OrdinalIgnoreCase);
        foreach (var g in byContainer)
        {
            if (lines >= MaxInventoryLinesInText)
                break;

            sb.AppendLine();
            sb.AppendLine($"{g.Key} ({g.Count()}):");
            foreach (var item in g)
            {
                if (lines >= MaxInventoryLinesInText)
                    break;
                var name = item.ItemName ?? $"item #{item.BaseItemId}";
                sb.Append("• ").Append(name).Append(" ×").Append(item.Quantity);
                if (item.IsHq)
                    sb.Append(" HQ");
                if (item.BaseItemId == 8575 && item.CrafterContentId != 0)
                    sb.Append(" · eternal bond partner content ID ").Append(item.CrafterContentId);
                sb.AppendLine();
                lines++;
            }
        }

        if (inv.ItemCount > lines)
            sb.AppendLine($"…showing {lines} of {inv.ItemCount} items. Ask for a container type or search by name if you need more.");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                itemCount = inv.ItemCount,
                shown = lines,
                containers = inv.ContainerFreshness.Select(c => new
                {
                    name = c.Container,
                    items = c.ItemCount,
                    revalidated = c.EverRevalidated,
                }),
                eternityRings = inv.Items
                    .Where(i => i.BaseItemId == 8575)
                    .Select(i => new
                    {
                        i.ContainerType,
                        i.Slot,
                        CrafterContentId = i.CrafterContentId.ToString(),
                    }),
            });
    }

    private static int ContainerTextPriority(string container) =>
        container.Equals("Currency", StringComparison.OrdinalIgnoreCase) ? 0
        : container.Equals("Crystals", StringComparison.OrdinalIgnoreCase) ? 1
        : container.StartsWith("Inventory", StringComparison.OrdinalIgnoreCase) ? 2
        : container.Equals("EquippedItems", StringComparison.OrdinalIgnoreCase) ? 3
        : container.Equals("KeyItems", StringComparison.OrdinalIgnoreCase) ? 4
        : 10;

    public static (string Text, object? Facts) Currency(CurrencySnapshot c)
    {
        if (c.Balances.Count == 0)
        {
            return (
                "No currency or crystal balances found (player not loaded, or Currency/Crystals containers empty).",
                new { count = 0, currencies = Array.Empty<object>() });
        }

        var sb = new StringBuilder();
        sb.AppendLine($"Currency & crystals ({c.Balances.Count}):");

        if (c.WeeklyResetAtUtc is { } reset)
        {
            var remaining = reset - DateTimeOffset.UtcNow;
            if (remaining < TimeSpan.Zero)
                remaining = TimeSpan.Zero;
            var hours = (int)remaining.TotalHours;
            var mins = remaining.Minutes;
            sb.Append("Weekly reset in ")
                .Append(hours).Append('h').Append(' ').Append(mins).Append("m")
                .Append(" [").Append(c.WeeklyResetLocal ?? reset.ToLocalTime().ToString("M/d H:mm"))
                .AppendLine("].");
        }

        if (c.LimitedTomestoneItemId is { } limId)
        {
            var lim = c.Balances.FirstOrDefault(b => b.ItemId == limId);
            if (lim is { WeeklyCap: > 0 })
            {
                sb.Append("Capped tomestone this week: ")
                    .Append(lim.Name ?? c.LimitedTomestoneName ?? $"item #{limId}")
                    .Append(' ')
                    .Append(lim.WeeklyCount ?? 0).Append('/').Append(lim.WeeklyCap.Value);
                if ((lim.WeeklyCount ?? 0) >= lim.WeeklyCap.Value)
                    sb.Append(" (capped)");
                sb.AppendLine(".");
            }
        }

        var ordered = c.Balances
            .OrderBy(b => b.Container, StringComparer.OrdinalIgnoreCase)
            .ThenBy(b => b.Name ?? "", StringComparer.OrdinalIgnoreCase);

        string? lastContainer = null;
        foreach (var item in ordered)
        {
            if (!string.Equals(lastContainer, item.Container, StringComparison.OrdinalIgnoreCase))
            {
                lastContainer = item.Container;
                sb.AppendLine();
                sb.AppendLine($"{item.Container}:");
            }

            var name = item.Name ?? $"item #{item.ItemId}";
            sb.Append("• ").Append(name).Append(" ×").Append(item.Quantity);
            if (item.Capacity is > 0)
                sb.Append(" (cap ").Append(item.Capacity.Value).Append(')');
            if (item.WeeklyCap is > 0)
            {
                sb.Append(" · this week ")
                    .Append(item.WeeklyCount ?? 0)
                    .Append('/')
                    .Append(item.WeeklyCap.Value);
            }

            sb.AppendLine();
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = c.Balances.Count,
                weeklyResetAtUtc = c.WeeklyResetAtUtc,
                weeklyResetLocal = c.WeeklyResetLocal,
                limitedTomestoneItemId = c.LimitedTomestoneItemId,
                limitedTomestoneName = c.LimitedTomestoneName,
                currencies = c.Balances.Select(i => new
                {
                    id = i.ItemId,
                    name = i.Name,
                    quantity = i.Quantity,
                    capacity = i.Capacity,
                    weeklyCount = i.WeeklyCount,
                    weeklyCap = i.WeeklyCap,
                    container = i.Container,
                }),
            });
    }

    public static (string Text, object? Facts) Equipment(EquipmentSnapshot e)
    {
        if (!e.IsLoaded)
            return ("Player state is not loaded.", new { loaded = false });

        if (e.EquippedCount == 0)
            return (
                "No equipped items found (equipment container empty or unavailable).",
                new { loaded = true, equipped = 0, averageItemLevel = 0 });

        var sb = new StringBuilder();
        sb.Append("Equipped gear — average item level ").Append(e.AverageItemLevel).AppendLine(":");

        var slots = new List<object>();
        foreach (var s in e.Slots)
        {
            sb.Append("• ").Append(s.SlotName).Append(": ").Append(s.ItemName ?? $"item #{s.BaseItemId}");
            if (s.ItemLevel > 0)
                sb.Append(" (i").Append(s.ItemLevel).Append(')');
            if (s.IsHq)
                sb.Append(" HQ");
            if (s.GlamourId != 0)
                sb.Append(" · glam: ").Append(s.GlamourName ?? $"#{s.GlamourId}");

            var dyes = new List<string>();
            if (s.Stain0 != 0)
                dyes.Add(s.Stain0Name ?? $"#{s.Stain0}");
            if (s.Stain1 != 0)
                dyes.Add(s.Stain1Name ?? $"#{s.Stain1}");
            if (dyes.Count > 0)
                sb.Append(" · dye: ").Append(string.Join(" / ", dyes));

            if (s.Materia.Count > 0)
            {
                var melds = s.Materia
                    .GroupBy(m => m.ItemId != 0 ? m.ItemId : m.MateriaId)
                    .Select(g =>
                    {
                        var first = g.First();
                        var label = first.ItemName ?? $"materia #{g.Key}";
                        return g.Count() > 1 ? $"{label} ×{g.Count()}" : label;
                    });
                sb.Append(" · melds: ").Append(string.Join(", ", melds));
            }

            if (s.ConditionPercent < 100)
                sb.Append(" · cond ").Append(s.ConditionPercent).Append('%');
            if (s.SpiritbondPercent >= 100)
                sb.Append(" · bonded");
            sb.AppendLine();

            slots.Add(new
            {
                slot = s.SlotName,
                item = s.ItemName,
                itemId = s.BaseItemId,
                itemLevel = s.ItemLevel,
                hq = s.IsHq,
                glamId = s.GlamourId != 0 ? s.GlamourId : (uint?)null,
                glam = s.GlamourName,
                dyes,
                materia = s.Materia
                    .Select(m => new { id = m.ItemId, name = m.ItemName, grade = m.Grade + 1 })
                    .ToList(),
                conditionPercent = s.ConditionPercent,
                spiritbondPercent = s.SpiritbondPercent,
            });
        }

        if (e.EmptySlots.Count > 0)
            sb.Append("Empty: ").Append(string.Join(", ", e.EmptySlots)).Append('.');

        return (
            sb.ToString().TrimEnd(),
            new
            {
                loaded = true,
                averageItemLevel = e.AverageItemLevel,
                equipped = e.EquippedCount,
                slots,
                emptySlots = e.EmptySlots,
            });
    }

    public static (string Text, object? Facts) SocialRoster(SocialRosterSnapshot roster)
    {
        if (!roster.Loaded)
            return (roster.Note, new { loaded = false, kind = roster.Kind, members = Array.Empty<object>() });

        if (roster.Members.Count == 0)
            return (
                $"No matching {roster.Kind.Replace('_', ' ')} members. {roster.Note}",
                new { loaded = true, kind = roster.Kind, totalCount = roster.TotalCount, members = Array.Empty<object>(), roster.Note });

        var sb = new StringBuilder();
        sb.AppendLine($"{roster.Members.Count} matching {roster.Kind.Replace('_', ' ')} member(s):");
        foreach (var member in roster.Members.Take(80))
        {
            sb.Append("• ").Append(member.Name);
            if (member.HomeWorld.Name is not null)
                sb.Append(" @ ").Append(member.HomeWorld.Name);
            sb.Append(member.IsOnline ? " — online" : " — offline");
            if (member.IsOnline && member.Location.Name is not null)
                sb.Append(" in ").Append(member.Location.Name);
            if (member.IsOnline && member.CurrentWorld.Name is not null
                && member.CurrentWorld.Id != member.HomeWorld.Id)
                sb.Append(" on ").Append(member.CurrentWorld.Name);
            if (member.JobAbbreviation is not null)
                sb.Append(" (").Append(member.JobAbbreviation).Append(')');
            sb.AppendLine();
        }

        sb.Append(roster.Note);
        return (
            sb.ToString(),
            new
            {
                loaded = true,
                kind = roster.Kind,
                totalCount = roster.TotalCount,
                members = roster.Members.Select(m => new
                {
                    ContentId = m.ContentId.ToString(),
                    m.Name,
                    currentWorldId = m.CurrentWorld.Id,
                    currentWorld = m.CurrentWorld.Name,
                    homeWorldId = m.HomeWorld.Id,
                    homeWorld = m.HomeWorld.Name,
                    locationId = m.Location.Id,
                    location = m.Location.Name,
                    m.OnlineStatus,
                    m.IsOnline,
                    m.JobId,
                    m.JobAbbreviation,
                }),
                roster.Note,
            });
    }

    public static (string Text, object? Facts) Aetherytes(AetheryteListSnapshot a)
    {
        if (a.Count == 0)
            return ("No aetherytes unlocked (or list empty).", new { count = 0, aetherytes = Array.Empty<object>() });

        var sb = new StringBuilder();
        sb.AppendLine($"{a.Count} unlocked aetherytes (id · name @ territory):");
        foreach (var e in a.Aetherytes)
        {
            var fav = e.IsFavourite ? "★ " : "";
            sb.Append("• #").Append(e.AetheryteId).Append(' ').Append(fav)
                .Append(e.Name ?? "(unnamed)");
            if (e.TerritoryName is not null)
                sb.Append(" @ ").Append(e.TerritoryName);
            if (e.SubIndex != 0)
                sb.Append(" sub=").Append(e.SubIndex);
            sb.Append(" (").Append(e.GilCost).AppendLine(" gil)");
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = a.Count,
                aetherytes = a.Aetherytes.Select(e => new
                {
                    id = e.AetheryteId,
                    name = e.Name,
                    territoryId = e.TerritoryId,
                    territory = e.TerritoryName,
                    subIndex = e.SubIndex,
                    gil = e.GilCost,
                    favourite = e.IsFavourite,
                }).ToList(),
            });
    }

    public static (string Text, object? Facts) JobGauge(JobGaugeSnapshot g)
    {
        if (!g.Available)
            return (
                g.JobAbbreviation is null
                    ? "No job gauge available."
                    : $"No gauge data for {g.JobAbbreviation}.",
                new { available = false });

        var fields = string.Join(", ", g.Fields.Select(kv => $"{kv.Key}={kv.Value}"));
        return (
            $"{g.JobAbbreviation} gauge ({g.GaugeType}): {fields}.",
            new { job = g.JobAbbreviation, type = g.GaugeType, fields = g.Fields });
    }

    public static (string Text, object? Facts) Unlocks(UnlockStateSnapshot u) =>
    (
        $"Achievement list loaded: {u.IsAchievementListLoaded}. Title list loaded: {u.IsTitleListLoaded}.",
        new { achievements = u.IsAchievementListLoaded, titles = u.IsTitleListLoaded }
    );

    public static (string Text, object? Facts) UnlockQuery(UnlockQueryResult q)
    {
        if (q.Error is not null)
            return ($"Unlock query failed: {q.Error}", new { error = q.Error });
        return (
            $"{q.Kind} #{q.RowId}: {(q.Unlocked is true ? "unlocked/complete" : q.Unlocked is false ? "locked/incomplete" : "unknown")}.",
            new { kind = q.Kind, rowId = q.RowId, unlocked = q.Unlocked });
    }

    public static (string Text, object? Facts) Chat(ChatBufferSnapshot c)
    {
        if (c.Messages.Count == 0)
            return (
                c.Count == 0
                    ? "No chat messages buffered since the plugin loaded."
                    : "No chat messages matched the filter.",
                new { count = c.Count, returned = 0, messages = Array.Empty<object>() });

        var sb = new StringBuilder();
        sb.AppendLine($"Last {c.Messages.Count} of {c.Count} buffered messages (since plugin load):");
        foreach (var m in c.Messages)
        {
            var sender = string.IsNullOrEmpty(m.Sender) ? "" : m.Sender + ": ";
            var when = m.ReceivedAt.ToLocalTime().ToString("HH:mm:ss");
            sb.Append(when).Append(" [").Append(m.Type).Append("] ").Append(sender).AppendLine(m.Message);
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = c.Count,
                returned = c.Messages.Count,
                messages = c.Messages.Select(m => new
                {
                    at = m.ReceivedAt,
                    type = m.Type,
                    sender = m.Sender,
                    message = m.Message,
                }),
            });
    }

    public static (string Text, object? Facts) Events(GameEventQueryResult q)
    {
        if (q.Events.Count == 0)
        {
            var emptyWhy = q.SinceId is > 0
                ? $"No events after id {q.SinceId}."
                : q.TotalStored == 0
                    ? "No game events logged yet (they are logged while Agent Bridge is running)."
                    : "No events matched the filter.";
            return (
                emptyWhy,
                new
                {
                    capacity = q.Capacity,
                    totalStored = q.TotalStored,
                    returned = 0,
                    sinceId = q.SinceId,
                    events = Array.Empty<object>(),
                });
        }

        var sb = new StringBuilder();
        sb.AppendLine(
            $"Game events: {q.Returned} shown ({q.TotalStored} stored, capacity {q.Capacity}" +
            (q.SinceId is > 0 ? $", since id {q.SinceId}" : "") +
            "):");
        foreach (var e in q.Events)
        {
            var when = e.At.ToLocalTime().ToString("yyyy-MM-dd HH:mm:ss");
            sb.Append(when).Append(" #").Append(e.Id).Append(" [").Append(e.Kind).Append("] ").AppendLine(e.Summary);
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                capacity = q.Capacity,
                totalStored = q.TotalStored,
                returned = q.Returned,
                sinceId = q.SinceId,
                lastId = q.Events.Count > 0 ? q.Events[^1].Id : (long?)null,
                events = q.Events.Select(e => new
                {
                    id = e.Id,
                    at = e.At,
                    kind = e.Kind,
                    summary = e.Summary,
                    facts = e.Facts,
                }),
            });
    }

    public static (string Text, object? Facts) Environment(EnvironmentSnapshot e)
    {
        var weather = e.WeatherName ?? (e.WeatherId == 0 ? "unknown" : $"weather #{e.WeatherId}");
        var time = $"{e.Hour:D2}:{e.Minute:D2} ({e.TimeOfDay})";
        var forced = e.WeatherForced ? " (forced)" : "";
        return (
            $"Eorzea time {time}. Weather: {weather}{forced}.",
            new
            {
                eorzeaUnix = e.EorzeaUnixSeconds,
                hour = e.Hour,
                minute = e.Minute,
                timeOfDay = e.TimeOfDay,
                weatherId = e.WeatherId,
                weather = e.WeatherName,
                weatherForced = e.WeatherForced,
            });
    }

    public static (string Text, object? Facts) UnlockCatalog(UnlockCatalogSnapshot s)
    {
        if (s.Items.Count == 0)
        {
            var empty = string.IsNullOrEmpty(s.Query)
                ? (s.UnlockedOnly
                    ? $"No unlocked {s.Kind} entries found."
                    : $"No {s.Kind} entries found.")
                : (s.UnlockedOnly
                    ? $"No unlocked {s.Kind} matching “{s.Query}”."
                    : $"No {s.Kind} matching “{s.Query}”.");
            if (!string.IsNullOrEmpty(s.Note))
                empty += " " + s.Note;
            return (
                empty,
                new
                {
                    kind = s.Kind,
                    count = 0,
                    query = s.Query,
                    unlockedOnly = s.UnlockedOnly,
                    titleListLoaded = s.TitleListLoaded,
                    note = s.Note,
                    items = Array.Empty<object>(),
                });
        }

        var sb = new StringBuilder();
        if (s.UnlockedOnly)
        {
            sb.AppendLine(
                string.IsNullOrEmpty(s.Query)
                    ? $"{s.Items.Count} unlocked {s.Kind}(s):"
                    : $"Unlocked {s.Kind} matching “{s.Query}” ({s.Items.Count}):");
        }
        else
        {
            sb.AppendLine(
                string.IsNullOrEmpty(s.Query)
                    ? $"{s.Items.Count} {s.Kind}(s):"
                    : $"{s.Kind} matching “{s.Query}” ({s.Items.Count}):");
        }

        if (!string.IsNullOrEmpty(s.Note))
            sb.AppendLine(s.Note);

        foreach (var item in s.Items)
            sb.Append("• ").Append(item.Name).Append(" (#").Append(item.Id).AppendLine(")");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                kind = s.Kind,
                count = s.Items.Count,
                query = s.Query,
                unlockedOnly = s.UnlockedOnly,
                titleListLoaded = s.TitleListLoaded,
                note = s.Note,
                items = s.Items.Select(i => new { id = i.Id, name = i.Name }),
            });
    }

    public static (string Text, object? Facts) Market(MarketBoardSnapshot m)
    {
        if (m.LatestOfferings is null && m.LatestHistory is null)
            return (
                "No market board data yet. Open the MB and view an item.",
                new { hasData = false });

        var sb = new StringBuilder();
        if (m.LatestOfferings is { } o)
        {
            sb.AppendLine($"Offerings for {o.ItemName ?? $"item #{o.ItemId}"} ({o.ListingCount} listings):");
            foreach (var l in o.Listings.Take(10))
                sb.AppendLine($"• {l.PricePerUnit} gil ×{l.Quantity}{(l.IsHq ? " HQ" : "")} — {l.RetainerName}");
        }

        if (m.LatestHistory is { } h)
            sb.AppendLine($"History for {h.ItemName ?? $"item #{h.ItemId}"}: {h.Sales.Count} recent sales.");

        return (sb.ToString().TrimEnd(), new { hasData = true });
    }

    public static (string Text, object? Facts) PartyFinder(PartyFinderBufferSnapshot pf)
    {
        if (pf.Count == 0)
            return (
                "No Party Finder listings buffered. Open PF and browse/search first.",
                new { count = 0 });

        var sb = new StringBuilder();
        sb.AppendLine($"{pf.Count} recent PF listing(s):");
        foreach (var l in pf.Listings.Take(15))
            sb.AppendLine($"• {l.Name} — {l.DutyName ?? l.DutyId.ToString()} @ {l.CurrentWorld} ({l.SlotsAvailable} slots)");

        return (sb.ToString().TrimEnd(), new { count = pf.Count });
    }

    public static (string Text, object? Facts) GameGui(GameGuiSnapshot g)
    {
        var parts = new List<string>();
        if (g.GameUiHidden)
            parts.Add("Game UI is hidden.");
        if (g.HoveredItemId != 0)
            parts.Add($"Hovering item: {g.HoveredItemName ?? g.HoveredItemId.ToString()}{(g.HoveredItemIsHq ? " HQ" : "")}.");
        if (g.HoveredActionId != 0)
            parts.Add($"Hovering action id {g.HoveredActionId}.");
        if (parts.Count == 0)
            parts.Add("No special UI hover state.");
        return (string.Join(" ", parts), null);
    }

    public static (string Text, object? Facts) GameConfig(GameConfigSnapshot c)
    {
        if (!c.Available)
            return ($"Game config unavailable: {c.Error}", null);
        if (c.SampleValues.Count == 0)
            return ("No sample config values.", null);
        return (
            "Sample config: " + string.Join(", ", c.SampleValues.Select(kv => $"{kv.Key}={kv.Value}")) + ".",
            c.SampleValues);
    }

    public static (string Text, object? Facts) Input(InputSnapshot i) =>
    (
        $"Gamepad sticks L{i.LeftStick} R{i.RightStick}. "
        + (i.PressedGamepadButtons.Count > 0
            ? "Buttons held: " + string.Join(", ", i.PressedGamepadButtons) + ". "
            : "")
        + i.PressedKeys switch
        {
            null => "Keyboard not read (add detail=1).",
            [] => "No keyboard keys down.",
            var keys => $"{keys.Count} keyboard key(s) down: {string.Join(", ", keys.Take(8))}.",
        },
        new
        {
            leftStick = i.LeftStick,
            rightStick = i.RightStick,
            buttons = i.PressedGamepadButtons,
            keyCount = i.PressedKeys?.Count,
        }
    );

    public static (string Text, object? Facts) Freshness(FreshnessSnapshot f)
    {
        var sb = new StringBuilder();
        sb.AppendLine("Data freshness:");
        foreach (var s in f.Sources.Where(x => x.EverRevalidated).Take(25))
            sb.AppendLine($"• {s.Source}: {FormatFreshness(s)}");

        var never = f.Sources.Where(x => !x.EverRevalidated).Select(x => x.Source).ToList();
        if (never.Count > 0)
            sb.AppendLine("Never revalidated: " + string.Join(", ", never));

        return (sb.ToString().TrimEnd(), null);
    }

    public static (string Text, object? Facts) Health(object health) => ("Agent Bridge is up.", health);

    public static (string Text, object? Facts) NavStatus(AgentBridge.Navigation.NavStatusSnapshot s)
    {
        var sb = new StringBuilder();
        sb.Append("Navigation: ");
        if (!s.VnavmeshLoaded)
            sb.Append("vnavmesh not loaded. ");
        else if (!s.VnavmeshReady)
            sb.Append($"vnavmesh building ({s.BuildProgress:P0}). ");
        else
            sb.Append("vnavmesh ready. ");

        if (s.PathRunning)
            sb.Append($"Path running ({s.WaypointCount} waypoints). ");
        else if (s.PathfindInProgress)
            sb.Append("Pathfind in progress. ");
        else if (s.VnavmeshReady)
            sb.Append("Not pathing. ");

        if (!s.LifestreamLoaded)
            sb.Append("Lifestream not loaded.");
        else if (s.LifestreamBusy)
            sb.Append("Lifestream busy.");
        else
            sb.Append("Lifestream idle.");

        if (s.PlayerPosition is { } p)
            sb.Append($" You are at {p}.");

        if (s.CanChangeInstance)
            sb.Append($" Instance {s.CurrentInstance}/{s.InstanceCount}.");

        if (s.PathRunning && s.StuckMs > 500)
            sb.Append($" Stuck ~{s.StuckMs}ms.");
        if (!string.IsNullOrEmpty(s.ActiveMoveLabel))
            sb.Append($" Intent: {s.ActiveMoveLabel}.");

        return (sb.ToString().Trim(), new
        {
            vnavmesh = s.VnavmeshReady,
            pathing = s.PathRunning,
            waypoints = s.WaypointCount,
            lifestream = s.LifestreamLoaded,
            busy = s.LifestreamBusy,
            position = s.PlayerPosition,
            stuckMs = s.StuckMs,
            stuckRecovery = true,
            intent = s.ActiveMoveLabel,
            activeRange = s.ActiveRange,
            repaths = s.RepathCount,
        });
    }

    public static (string Text, object? Facts) NavAction(AgentBridge.Navigation.NavActionResult r) =>
        (r.Text, new { ok = r.Ok });

    public static (string Text, object? Facts) MapFlag(AgentBridge.Actions.MapFlagSnapshot f)
    {
        if (!f.Set)
            return ("No map pin is set.", new { set = false });

        var world = f.World is { } w
            ? $" world ({w.X:F1}, {w.Y:F1}, {w.Z:F1})"
            : "";
        return (
            $"Map pin set on map {f.MapId} / territory {f.TerritoryId} at map-plane ({f.MapX:F1}, {f.MapY:F1}).{world}",
            new
            {
                set = true,
                territoryId = f.TerritoryId,
                mapId = f.MapId,
                mapX = f.MapX,
                mapY = f.MapY,
                x = f.World?.X,
                y = f.World?.Y,
                z = f.World?.Z,
            });
    }

    public static (string Text, object? Facts) EmoteSearch(AgentBridge.Actions.EmoteSearchSnapshot s)
    {
        if (s.Emotes.Count == 0)
        {
            var empty = s.UnlockedOnly
                ? (string.IsNullOrEmpty(s.Query)
                    ? "No unlocked emotes found."
                    : $"No unlocked emotes matching “{s.Query}”.")
                : (string.IsNullOrEmpty(s.Query)
                    ? "No emotes found."
                    : $"No emotes matching “{s.Query}”.");
            return (empty, new { count = 0, query = s.Query, unlockedOnly = s.UnlockedOnly });
        }

        var sb = new StringBuilder();
        if (s.UnlockedOnly)
        {
            sb.AppendLine(
                string.IsNullOrEmpty(s.Query)
                    ? $"{s.Emotes.Count} unlocked emote(s):"
                    : $"Unlocked emotes matching “{s.Query}” ({s.Emotes.Count}):");
        }
        else
        {
            sb.AppendLine(
                string.IsNullOrEmpty(s.Query)
                    ? $"{s.Emotes.Count} emote(s):"
                    : $"Emotes matching “{s.Query}” ({s.Emotes.Count}):");
        }

        foreach (var e in s.Emotes)
            sb.Append("• ").Append(e.Name).Append(" (#").Append(e.Id).AppendLine(")");
        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = s.Emotes.Count,
                query = s.Query,
                unlockedOnly = s.UnlockedOnly,
                emotes = s.Emotes.Select(e => new { id = e.Id, name = e.Name }),
            });
    }

    public static (string Text, object? Facts) GearsetList(AgentBridge.Actions.GearsetListSnapshot s)
    {
        if (s.Gearsets.Count == 0)
        {
            return (
                string.IsNullOrEmpty(s.Query)
                    ? "No gearsets found."
                    : $"No gearsets matching “{s.Query}”.",
                new { count = 0, query = s.Query, activeIndex = s.ActiveIndex });
        }

        var sb = new StringBuilder();
        sb.AppendLine(
            string.IsNullOrEmpty(s.Query)
                ? $"{s.Gearsets.Count} gearset(s):"
                : $"Gearsets matching “{s.Query}” ({s.Gearsets.Count}):");
        foreach (var g in s.Gearsets)
        {
            var active = g.Active ? " [active]" : "";
            var job = g.Job is not null ? $" {g.Job}" : "";
            sb.Append("• [").Append(g.Index).Append("] ").Append(g.Name)
                .Append(job).Append(" i").Append(g.ItemLevel).AppendLine(active);
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = s.Gearsets.Count,
                query = s.Query,
                activeIndex = s.ActiveIndex,
                gearsets = s.Gearsets.Select(g => new
                {
                    index = g.Index,
                    name = g.Name,
                    job = g.Job,
                    itemLevel = g.ItemLevel,
                    active = g.Active,
                }),
            });
    }

    public static (string Text, object? Facts) AchievementSearch(AgentBridge.Actions.AchievementSearchSnapshot s)
    {
        if (s.Achievements.Count == 0)
        {
            return (
                string.IsNullOrEmpty(s.Query)
                    ? "No achievements found."
                    : $"No achievements matching “{s.Query}”.",
                new { count = 0, query = s.Query, listLoaded = s.ListLoaded });
        }

        var sb = new StringBuilder();
        if (!s.ListLoaded)
            sb.AppendLine("Completion list not loaded yet (open Achievements once in-game for complete/incomplete flags).");
        sb.AppendLine(
            string.IsNullOrEmpty(s.Query)
                ? $"{s.Achievements.Count} achievement(s):"
                : $"Achievements matching “{s.Query}” ({s.Achievements.Count}):");
        foreach (var a in s.Achievements)
        {
            var status = a.Complete is true ? "done" : a.Complete is false ? "open" : "?";
            sb.Append("• [#").Append(a.Id).Append("] ").Append(a.Name)
                .Append(" (").Append(a.Points).Append(" pts, ").Append(status).Append(')');
            if (!string.IsNullOrWhiteSpace(a.Title))
                sb.Append(" → title ").Append(a.Title);
            sb.AppendLine();
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = s.Achievements.Count,
                query = s.Query,
                listLoaded = s.ListLoaded,
                achievements = s.Achievements.Select(a => new
                {
                    id = a.Id,
                    name = a.Name,
                    points = a.Points,
                    complete = a.Complete,
                    description = a.Description,
                    titleId = a.TitleId,
                    title = a.Title,
                }),
            });
    }

    public static (string Text, object? Facts) QuestJournal(AgentBridge.Actions.QuestJournalSnapshot j)
    {
        if (j.Count == 0)
            return ("Journal has no accepted normal quests.", new { count = 0 });

        var sb = new StringBuilder();
        sb.AppendLine($"{j.Count} accepted quest(s):");
        foreach (var q in j.Quests)
        {
            var msq = q.IsMsq ? " [MSQ]" : "";
            var lvl = q.Level is not null ? $" Lv{q.Level}" : "";
            sb.Append("• ").Append(q.Name).Append(" (#").Append(q.QuestId).Append(" step ")
                .Append(q.Sequence).Append(')').Append(lvl).AppendLine(msq);
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = j.Count,
                quests = j.Quests.Select(FormatQuestFacts),
            });
    }

    public static (string Text, object? Facts) QuestSearch(AgentBridge.Actions.QuestSearchSnapshot s)
    {
        if (s.Quests.Count == 0)
        {
            return (
                string.IsNullOrEmpty(s.Query)
                    ? "No quests found."
                    : $"No quests matching “{s.Query}”.",
                new { count = 0, query = s.Query, acceptedOnly = s.AcceptedOnly });
        }

        var sb = new StringBuilder();
        sb.AppendLine(
            string.IsNullOrEmpty(s.Query)
                ? $"{s.Quests.Count} quest(s):"
                : $"Quests matching “{s.Query}” ({s.Quests.Count}):");
        foreach (var q in s.Quests)
        {
            var state = q.Complete ? "done" : q.Accepted ? $"active step {q.Sequence}" : "not started";
            var msq = q.IsMsq ? " MSQ" : "";
            sb.Append("• ").Append(q.Name).Append(" (#").Append(q.QuestId).Append(") — ")
                .Append(state).AppendLine(msq);
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = s.Quests.Count,
                query = s.Query,
                acceptedOnly = s.AcceptedOnly,
                quests = s.Quests.Select(FormatQuestFacts),
            });
    }

    public static (string Text, object? Facts) QuestDetail(AgentBridge.Actions.QuestDetailSnapshot? d)
    {
        if (d is null)
            return ("Quest not found.", new { ok = false });

        var q = d.Quest;
        var sb = new StringBuilder();
        sb.Append(q.Name).Append(" (#").Append(q.QuestId).Append(", row ").Append(q.RowId).AppendLine(")");
        if (q.Level is not null)
            sb.Append("Level ").Append(q.Level).AppendLine(".");
        if (q.Expansion is not null)
            sb.Append("Expansion: ").Append(q.Expansion).AppendLine(".");
        if (d.JournalGenre is not null)
            sb.Append("Journal: ").Append(d.JournalGenre).AppendLine(d.IsMsq ? " (MSQ)." : ".");
        if (q.Complete)
            sb.AppendLine("Status: complete.");
        else if (q.Accepted)
            sb.Append("Status: accepted, step ").Append(q.Sequence).AppendLine(".");
        else
            sb.AppendLine("Status: not started / not on journal.");

        if (d.Previous.Count > 0)
        {
            sb.AppendLine("Prerequisites:");
            foreach (var p in d.Previous)
            {
                var st = p.Complete ? "done" : "incomplete";
                sb.Append("• ").Append(p.Name).Append(" (#").Append(p.QuestId).Append(") — ")
                    .AppendLine(st);
            }
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                ok = true,
                quest = FormatQuestFacts(q),
                previous = d.Previous.Select(p => new
                {
                    rowId = p.RowId,
                    questId = p.QuestId,
                    name = p.Name,
                    complete = p.Complete,
                }),
                journalGenre = d.JournalGenre,
                isMsq = d.IsMsq,
            });
    }

    public static (string Text, object? Facts) Msq(AgentBridge.Actions.MsqSnapshot m)
    {
        var sb = new StringBuilder();
        if (m.Current is { } cur)
        {
            sb.Append("Current MSQ: ").Append(cur.Name).Append(" (#").Append(cur.QuestId).Append(')');
            if (cur.Accepted)
                sb.Append(" — active step ").Append(cur.Sequence);
            else if (cur.Complete)
                sb.Append(" — complete");
            sb.AppendLine(".");
        }
        else
            sb.AppendLine("No current MSQ id from scenario tree (finished or unavailable).");

        if (m.Expansion is not null)
            sb.Append("Expansion focus: ").Append(m.Expansion).AppendLine(".");
        if (m.TotalInExpansion > 0)
            sb.Append("Scenario tree progress (this expansion filter): ")
                .Append(m.CompletedInExpansion).Append('/').Append(m.TotalInExpansion).AppendLine(".");
        if (m.LastCompletedHint is { } last && m.Current is null)
            sb.Append("Last completed MSQ hint: ").Append(last.Name).Append(" (#")
                .Append(last.QuestId).AppendLine(").");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                current = m.Current is null ? null : FormatQuestFacts(m.Current),
                lastCompletedHint = m.LastCompletedHint is null ? null : FormatQuestFacts(m.LastCompletedHint),
                expansion = m.Expansion,
                completedInExpansion = m.CompletedInExpansion,
                totalInExpansion = m.TotalInExpansion,
            });
    }

    public static (string Text, object? Facts) QuestGate(AgentBridge.Actions.QuestGateSnapshot g)
    {
        if (g.Detail is null)
            return (g.Advice, new { ok = false, advice = g.Advice });

        var (detailText, detailFacts) = QuestDetail(g.Detail);
        var sb = new StringBuilder();
        sb.AppendLine(g.Advice);
        sb.AppendLine();
        sb.Append(detailText);

        return (
            sb.ToString().TrimEnd(),
            new
            {
                ok = true,
                advice = g.Advice,
                blockers = g.Blockers.Select(b => new
                {
                    rowId = b.RowId,
                    questId = b.QuestId,
                    name = b.Name,
                    complete = b.Complete,
                }),
                detail = detailFacts,
            });
    }

    private static object FormatQuestFacts(AgentBridge.Actions.QuestStatusDto q) => new
    {
        rowId = q.RowId,
        questId = q.QuestId,
        name = q.Name,
        complete = q.Complete,
        accepted = q.Accepted,
        sequence = q.Sequence,
        level = q.Level,
        expansion = q.Expansion,
        isMsq = q.IsMsq,
    };

    public static (string Text, object? Facts) AchievementDetail(AgentBridge.Actions.AchievementDetailSnapshot a)
    {
        if (a.Name is null)
            return ($"No achievement with id {a.Id}.", new { ok = false, id = a.Id });

        var sb = new StringBuilder();
        sb.Append('#').Append(a.Id).Append(' ').Append(a.Name).Append(" (").Append(a.Points).AppendLine(" pts).");
        if (!string.IsNullOrWhiteSpace(a.Description))
            sb.AppendLine(a.Description);
        if (!string.IsNullOrWhiteSpace(a.Title))
            sb.Append("Title reward: ").Append(a.Title)
                .Append(a.TitleId is { } tid ? $" (#{tid})" : "")
                .AppendLine(".");
        if (a.Complete is true)
            sb.AppendLine("Status: complete.");
        else if (a.Complete is false)
            sb.AppendLine("Status: incomplete.");
        else if (!a.ListLoaded)
            sb.AppendLine("Completion unknown (achievement list not loaded — open Achievements UI once).");
        else
            sb.AppendLine("Completion unknown.");

        if (a.ProgressCurrent is not null && a.ProgressMax is not null)
            sb.Append("Progress: ").Append(a.ProgressCurrent).Append('/').Append(a.ProgressMax).AppendLine(".");
        else if (a.ProgressRequested && a.Complete is not true)
            sb.AppendLine("Progress requested from server — call again in a moment for counters.");

        return (
            sb.ToString().TrimEnd(),
            new
            {
                ok = true,
                id = a.Id,
                name = a.Name,
                points = a.Points,
                complete = a.Complete,
                progressCurrent = a.ProgressCurrent,
                progressMax = a.ProgressMax,
                listLoaded = a.ListLoaded,
                progressRequested = a.ProgressRequested,
                titleId = a.TitleId,
                title = a.Title,
            });
    }

    public static (string Text, object? Facts) Screenshot(AgentBridge.Capture.ScreenshotResult r) =>
        (r.Text, r.Ok
            ? new { ok = true, path = r.Path, width = r.Width, height = r.Height, bytes = r.PngBytes?.Length ?? 0 }
            : new { ok = false, path = (string?)null, width = 0, height = 0, bytes = 0 });

    public static (string Text, object? Facts) State(GameStateSnapshot s)
    {
        var (playerText, _) = Player(s.Player);
        var (sessionText, _) = Session(s.Session);
        var sb = new StringBuilder();
        sb.AppendLine(sessionText);
        sb.AppendLine(playerText);
        if (s.Party.Length > 0)
            sb.AppendLine($"Party size {s.Party.Length}.");
        if (s.Fates.Count > 0)
            sb.AppendLine($"{s.Fates.Count} FATE(s) active.");
        if (s.Nearby is { } n)
            sb.AppendLine($"Nearby snapshot: {n.Returned} entities.");
        if (s.Inventory is { } inv)
            sb.AppendLine($"Inventory snapshot: {inv.ItemCount} items.");
        return (sb.ToString().TrimEnd(), null);
    }

    // ── helpers ─────────────────────────────────────────────────────────────

    public static string DescribeObject(ObjectSnapshot o)
    {
        var sb = new StringBuilder();
        sb.Append(o.Name);
        if (o.ClassJobAbbreviation is not null)
            sb.Append($" ({o.ClassJobAbbreviation}{o.Level})");
        else if (o.ObjectKind is not "Player")
            sb.Append($" [{o.ObjectKind}]");

        if (o.CurrentWorld is { Name: { } worldName })
            sb.Append($" @ {worldName}");

        sb.Append($", {o.CurrentDistance}y");

        if (o.CurrentHp is not null && o.MaxHp is not null)
            sb.Append($", HP {o.CurrentHp}/{o.MaxHp}");

        if (o.IsCasting == true)
            sb.Append($" (casting {o.CastActionId})");

        sb.Append($" [id {o.EntityId}]");
        return sb.ToString();
    }

    public static object? SparseObject(ObjectSnapshot? o)
    {
        if (o is null)
            return null;
        return new
        {
            entityId = o.EntityId,
            name = o.Name,
            nameId = o.NameId,
            baseId = o.BaseId,
            kind = o.ObjectKind,
            job = o.ClassJobAbbreviation,
            level = o.Level,
            distance = o.CurrentDistance,
            world = o.CurrentWorld is { Name: { } w } ? w : null,
            hp = o.CurrentHp,
            maxHp = o.MaxHp,
            castActionId = o.IsCasting == true ? o.CastActionId : null,
        };
    }

    private static string? FormatDyes(byte s0, byte s1)
    {
        if (s0 == 0 && s1 == 0)
            return null;
        if (s1 == 0)
            return $"dye {s0}";
        return $"dyes {s0}/{s1}";
    }
}

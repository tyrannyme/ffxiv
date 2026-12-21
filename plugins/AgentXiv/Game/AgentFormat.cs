using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using AgentXiv.Game.Events;
using AgentXiv.Game.State;

namespace AgentXiv.Game;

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
                .Select(s => $"{s.Name ?? $"status {s.StatusId}"}{DescribeTimeLeft(s.RemainingTime)}")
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
            homeWorld = p.HomeWorld.Name,
            hp = p.CurrentHp,
            maxHp = p.MaxHp,
            companyTag = p.CompanyTag,
        });
    }

    /// <summary>Nothing for what doesn't run out, such as a stance.</summary>
    private static string DescribeTimeLeft(float seconds) => seconds switch
    {
        <= 0 => "",
        < 60 => $" ({Math.Ceiling(seconds)} s left)",
        _ => $" ({Math.Floor(seconds / 60)} min left)",
    };

    public static (string Text, object? Facts) Progress(PlayerSnapshot player, ProgressSnapshot progress)
    {
        var me = Player(player);
        if (!player.IsLoaded)
            return me;
        var text = new StringBuilder(me.Text);
        if (progress.Experience is var (have, need, rested))
            text.Append($"\nEXP: {have:N0} of {need:N0} to the next level, {need - have:N0} to go. Rested bonus: {(rested > 0 ? $"{rested:N0}" : "none")}.");
        if (progress.Stats.Count > 0)
        {
            text.Append($"\nStats as they are now, with gear, food{(player.IsLevelSynced ? ", buffs and level sync" : " and buffs")}: ")
                .Append(string.Join(", ", progress.Stats.Select(stat => $"{stat.Name} {stat.Value}"))).Append('.');
        }

        text.Append($"\nLevels, with how far to the next: {string.Join(", ", progress.Levels.Select(job => $"{job.Jobs} {job.Level}{(job.Percent is { } part ? $" ({part}%)" : "")}"))}.");
        if (progress.NotUnlocked.Count > 0)
            text.Append($"\nNot unlocked: {string.Join(", ", progress.NotUnlocked)}.");
        return (text.ToString(), new
        {
            player = me.Facts,
            levels = progress.Levels.Select(job => new { jobs = job.Jobs, level = job.Level, percent = job.Percent }),
            stats = progress.Stats.Select(stat => new { name = stat.Name, value = stat.Value }),
        });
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

    /// <summary>The Duty Finder's own limits: it counts to #50, and to 5 and 30 minutes.</summary>
    private const int LastPosition = 50;
    private const int ShortWait = 5;
    private const int LongWait = 30;

    public static string? DescribePosition(QueueSnapshot queue) => queue.Position is not { } place ? null : place > LastPosition ? $"after #{LastPosition}" : $"#{place}";

    public static string? DescribeAverage(QueueSnapshot queue) => queue.AverageMinutes switch
    {
        null => null,
        <= ShortWait => $"{ShortWait} minutes or less",
        >= LongWait => $"{LongWait} minutes or more",
        var minutes => $"{minutes} minutes",
    };

    public static (string Text, object? Facts) Queue(QueueSnapshot? queue)
    {
        if (queue is null)
            return ("Not in a Duty Finder queue.", null);
        var step = queue.Step switch
        {
            QueueStep.Joining => "joining",
            QueueStep.ReservingServer => "everyone is found, and the game is reserving a server",
            QueueStep.Ready => "the duty is ready, and the player has to accept it in the game now",
            QueueStep.Accepted => "the player accepted, and the others still have to",
            _ => "waiting for a match",
        };
        var (position, average) = (DescribePosition(queue), DescribeAverage(queue));
        string?[] parts =
        [
            $"{(queue.Duties.Count > 0 ? string.Join(", ", queue.Duties) : "a duty")}{(queue.Job is { } job ? $" as {job}" : "")}: {step}",
            queue.Waited is { } waited ? $"In it for {(int)waited.TotalMinutes}:{waited.Seconds:00} (minutes:seconds)" : null,
            position is null ? null : $"Role waiting list: {position}",
            queue.Found is null ? null : $"Found: {string.Join(", ", queue.Found)}",
            average is null ? null : $"Average wait: {average}",
        ];
        return (
            $"In the Duty Finder queue for {string.Join(". ", parts.Where(part => part is not null))}.",
            new
            {
                step = queue.Step.ToString(), duties = queue.Duties, job = queue.Job, waitedSeconds = (int?)queue.Waited?.TotalSeconds, position, averageWait = average, found = queue.Found,
            });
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


    public static string DescribeFull(CurrencyBalanceSnapshot one) => $"{one.Name} {one.Quantity:N0} of {one.Capacity:N0}";

    public static (string Text, object? Facts) Currency(CurrencySnapshot c)
    {
        if (c.Balances.Count == 0)
        {
            return (
                "No currency or crystal balances found (player not loaded, or Currency/Crystals containers empty).",
                new { count = 0, currencies = Array.Empty<object>() });
        }

        var sb = new StringBuilder();
        sb.AppendLine("Currency & crystals:");
        if (c.NearlyFull.ToArray() is { Length: > 0 } full)
            sb.AppendLine($"Nearly full, so more of it soon goes to waste: {string.Join(", ", full.Select(DescribeFull))}.");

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

        var ordered = c.Balances.Where(b => b.Quantity > 0)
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

        if (c.Balances.Where(b => b.Quantity == 0).Select(b => b.Name).ToArray() is { Length: > 0 } none)
            sb.AppendLine($"\nThey have none of these: {string.Join(", ", none)}.");
        sb.AppendLine("\nWhat isn't here can't be read. That is what only counts in one place, such as an island sanctuary or a field operation, and tokens that lie in the bags as items.");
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

    /// <summary>The stats that the player put on a relic, and the materia of any other item.</summary>
    public static (string? Chosen, string? Melds) DescribeMateria(EquippedSlotSnapshot slot)
    {
        var chosen = slot.Materia.Where(one => one.Stat is not null).GroupBy(one => one.Stat!).Select(stat => $"{stat.Key} {stat.Sum(one => one.Amount)}");
        var melds = slot.Materia.Where(one => one.Stat is null).GroupBy(one => one.ItemName ?? $"materia #{one.MateriaId}")
            .Select(materia => materia.Count() > 1 ? $"{materia.Key} ×{materia.Count()}" : materia.Key);
        return (Join(chosen), Join(melds));

        static string? Join(IEnumerable<string> parts) => string.Join(", ", parts) is { Length: > 0 } text ? text : null;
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

            var (chosen, melds) = DescribeMateria(s);
            if (chosen is not null)
                sb.Append(" · stats the player chose: ").Append(chosen);
            if (melds is not null)
                sb.Append(" · melds: ").Append(melds);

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
                chosenStats = chosen,
                materia = s.Materia.Where(m => m.Stat is null)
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
        sb.AppendLine($"{a.Count} unlocked aetherytes (teleport address · name @ territory):");
        foreach (var e in a.Aetherytes)
        {
            var fav = e.IsFavourite ? "★ " : "";
            sb.Append("• /teleport/").Append(e.AetheryteId).Append(' ').Append(fav)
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
                    ? "No game events logged yet (they are logged while Agent XIV is running)."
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

    public static (string Text, object? Facts) MapFlag(AgentXiv.Game.Actions.MapFlagSnapshot? flag)
    {
        if (flag is null)
            return ("No flag is set on the map.", new { set = false });
        var near = flag.Aetheryte is null ? "" : $" The nearest aetheryte is {flag.Aetheryte.Name} ({flag.Aetheryte.Button}).";
        return ($"The flag is in {flag.Zone} at X {flag.X:0.0}, Y {flag.Y:0.0}.{near}",
            new { set = true, zone = flag.Zone, x = Math.Round(flag.X, 1), y = Math.Round(flag.Y, 1), aetheryte = flag.Aetheryte?.Name, teleport = flag.Aetheryte?.Button });
    }

    public static (string Text, object? Facts) EmoteSearch(AgentXiv.Game.Actions.EmoteSearchSnapshot s)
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

    public static (string Text, object? Facts) GearsetList(AgentXiv.Game.Actions.GearsetListSnapshot s)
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

    public static (string Text, object? Facts) AchievementSearch(AgentXiv.Game.Actions.AchievementSearchSnapshot s)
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

    public static (string Text, object? Facts) QuestJournal(AgentXiv.Game.Actions.QuestJournalSnapshot j)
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
                .Append(q.Sequence).Append(')').Append(lvl).Append(msq).AppendLine(q.Next is null ? "" : $": {q.Next}");
        }

        return (
            sb.ToString().TrimEnd(),
            new
            {
                count = j.Count,
                quests = j.Quests.Select(FormatQuestFacts),
            });
    }

    public static (string Text, object? Facts) QuestSearch(AgentXiv.Game.Actions.QuestSearchSnapshot s)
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

    public static (string Text, object? Facts) QuestDetail(AgentXiv.Game.Actions.QuestDetailSnapshot? d)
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
            sb.Append("Status: accepted, step ").Append(q.Sequence).AppendLine(q.Next is null ? "." : $", {q.Next}.");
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

    public static (string Text, object? Facts) Msq(AgentXiv.Game.Actions.MsqSnapshot m)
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

    public static (string Text, object? Facts) QuestGate(AgentXiv.Game.Actions.QuestGateSnapshot g)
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

    private static object FormatQuestFacts(AgentXiv.Game.Actions.QuestStatusDto q) => new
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

    public static (string Text, object? Facts) AchievementDetail(AgentXiv.Game.Actions.AchievementDetailSnapshot a)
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

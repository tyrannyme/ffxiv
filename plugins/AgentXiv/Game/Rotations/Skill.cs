using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Lumina;
using Lumina.Excel.Sheets;
using Lumina.Text.Expressions;
using Lumina.Text.Payloads;
using Lumina.Text.ReadOnly;
using Action = Lumina.Excel.Sheets.Action;

namespace AgentXiv.Game.Rotations;

/// <summary>A skill of a job, as the game's files have it.</summary>
/// <param name="Level">From when the job has it.</param>
/// <param name="IsAbility">It is used between two others, and doesn't wait for the cooldown that weaponskills and spells share.</param>
/// <param name="Charges">0 when it has none. A trait can add one, and the files don't say which does.</param>
/// <param name="After">The skill that has to come before it in a combo.</param>
/// <param name="KeepsCombo">A combo goes on after it.</param>
/// <param name="Describe">What it does at a level.</param>
public sealed record Skill(uint Id, string Name, uint Icon, int Level, bool IsAbility, double Cast, double Recast, int Charges = 0, string? After = null, bool KeepsCombo = true, Func<int, string>? Describe = null)
{
    /// <summary>The cooldown that weaponskills and spells share.</summary>
    private const int Shared = 58;
    private const uint Sprint = 3;

    /// <summary>What the job can use outside of PvP, by the level it comes at. Each name once.</summary>
    public static Skill[] ReadAll(GameData data, JobMatch job)
    {
        var column = typeof(ClassJobCategory).GetProperty(job.Short);
        var texts = data.GetExcelSheet<ActionTransient>()!;
        return [.. data.GetExcelSheet<Action>()!
            .Where(row => row.RowId == Sprint || (!row.IsPvP && row.ClassJobLevel > 0 && row.ClassJobCategory.ValueNullable is { } category && column?.GetValue(category) is true))
            // Some have a second row for when another skill turns into them.
            .OrderByDescending(row => row.IsPlayerAction).ThenBy(row => row.RowId)
            .Select(row => new Skill(
                row.RowId, row.Name.ExtractText(), row.Icon, row.ClassJobLevel, row.CooldownGroup != Shared && row.AdditionalCooldownGroup != Shared,
                row.Cast100ms / 10.0, row.Recast100ms / 10.0, row.MaxCharges, row.ActionCombo is { RowId: > 0, ValueNullable: { } before } ? before.Name.ExtractText() : null, row.PreservesCombo,
                level => texts.GetRowOrDefault(row.RowId) is { } text ? Resolve(text.Description, job.Id, level) : ""))
            .Where(skill => skill.Name.Length > 0)
            .DistinctBy(skill => skill.Name)
            .OrderBy(skill => skill.Level).ThenBy(skill => skill.Id)];
    }

    /// <summary>The game writes one text for all levels, with the numbers for each inside. This gives the one that they'd read in the game.</summary>
    internal static string Resolve(ReadOnlySeString text, uint job, int level)
    {
        var words = new StringBuilder();
        Add(text.AsSpan());
        return words.ToString().Trim();

        void Add(ReadOnlySeStringSpan part)
        {
            foreach (var payload in part)
            {
                if (payload.Type == ReadOnlySePayloadType.Text)
                    words.Append(Encoding.UTF8.GetString(payload.Body));
                else if (payload.MacroCode == MacroCode.NewLine)
                    words.Append('\n');
                else if (payload.MacroCode is MacroCode.NonBreakingSpace)
                    words.Append(' ');
                else if (payload.MacroCode is MacroCode.Hyphen)
                    words.Append('-');
                else if (payload.MacroCode == MacroCode.If && payload.TryGetExpression(out var condition, out var yes, out var no))
                    AddValue(Count(condition) != 0 ? yes : no);
                else if (payload.MacroCode == MacroCode.Num && payload.TryGetExpression(out var number))
                    AddValue(number);
            }
        }

        void AddValue(ReadOnlySeExpressionSpan value)
        {
            if (value.TryGetString(out var inner))
                Add(inner);
            else
                words.Append(Count(value));
        }

        long Count(ReadOnlySeExpressionSpan value)
        {
            if (value.TryGetUInt(out var number))
                return number;
            if (value.TryGetParameterExpression(out var kind, out var which))
                return kind == (int)ExpressionType.GlobalNumber ? Count(which) switch { 68 => job, 72 => level, _ => 0 } : 0;
            if (!value.TryGetBinaryExpression(out var compare, out var left, out var right))
                return 0;
            var (one, other) = (Count(left), Count(right));
            return (ExpressionType)compare switch
            {
                ExpressionType.GreaterThanOrEqualTo => one >= other,
                ExpressionType.GreaterThan => one > other,
                ExpressionType.LessThanOrEqualTo => one <= other,
                ExpressionType.LessThan => one < other,
                ExpressionType.Equal => one == other,
                ExpressionType.NotEqual => one != other,
                _ => false,
            } ? 1 : 0;
        }
    }
}

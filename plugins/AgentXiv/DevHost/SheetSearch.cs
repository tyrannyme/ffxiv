using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;
using Lumina;
using Lumina.Data;
using Lumina.Data.Files.Excel;
using Lumina.Data.Structs.Excel;
using Lumina.Excel;
using Lumina.Excel.Sheets;
using Lumina.Text.ReadOnly;

namespace AgentXiv.DevHost;

/// <summary>
/// Prints the rows of one of the game's sheets that match a pattern: "find &lt;sqpack folder&gt; HowToPage 'allied societ'".
/// Rows that another row points to are printed with their name. Texts are printed with their macros, because those hold
/// the numbers: &lt;setresettime(17,2)&gt; is 17:00 in Japan on weekday 2, where Sunday is 0. With "all" for the sheet it
/// searches the texts of every sheet, also what people in the game say.
/// </summary>
internal static class SheetSearch
{
    public static int Run(GameData data, string name, string pattern)
    {
        if (name == "all")
            return SearchTexts(data, new Regex(pattern, RegexOptions.IgnoreCase));
        if (typeof(Item).Assembly.GetType($"Lumina.Excel.Sheets.{name}") is not { } type)
        {
            Console.Error.WriteLine($"There is no sheet {name}.");
            return 1;
        }

        var wanted = new Regex(pattern, RegexOptions.IgnoreCase);
        var hasSubrows = type.GetInterfaces().Any(one => one.Name.StartsWith("IExcelSubrow", StringComparison.Ordinal));
        var read = typeof(GameData).GetMethods()
            .First(one => one.Name == (hasSubrows ? "GetSubrowExcelSheet" : "GetExcelSheet") && one.IsGenericMethod && one.GetParameters().Length == 2)
            .MakeGenericMethod(type);
        foreach (var row in (IEnumerable)read.Invoke(data, [Language.English, null])!)
        {
            foreach (var one in hasSubrows ? (IEnumerable)row : new[] { row })
            {
                var line = string.Join("\t", ListColumns(type).Select(column => (column.Name, Text: Describe(column, one)))
                    .Where(cell => cell.Text is not ("" or "0" or "False" or "[]")).Select(cell => $"{cell.Name}={cell.Text}"));
                if (wanted.IsMatch(line))
                    Console.WriteLine(line);
            }
        }

        return 0;
    }

    private static int SearchTexts(GameData data, Regex wanted)
    {
        foreach (var name in data.Excel.SheetNames)
        {
            if (data.GetFile<ExcelHeaderFile>($"exd/{name}.exh") is not { } header || header.Header.Variant == ExcelVariant.Subrows)
                continue;
            var texts = Enumerable.Range(0, header.ColumnDefinitions.Length).Where(column => header.ColumnDefinitions[column].Type == ExcelColumnDataType.String).ToArray();
            if (texts.Length == 0)
                continue;
            foreach (var row in data.Excel.GetSheet<RawRow>(header.Languages.Contains(Language.English) ? Language.English : Language.None, name))
            {
                foreach (var text in texts.Select(column => row.ReadStringColumn(column).ToMacroString()).Where(text => wanted.IsMatch(text)))
                    Console.WriteLine($"{name} {row.RowId}\t{text.ReplaceLineEndings(" ")}");
            }
        }

        return 0;
    }

    private static IEnumerable<PropertyInfo> ListColumns(Type type) => type.GetProperties(BindingFlags.Public | BindingFlags.Instance)
        .Where(column => column.Name is not ("ExcelPage" or "RowOffset") && column.GetIndexParameters().Length == 0);

    private static string Describe(PropertyInfo column, object row)
    {
        try
        {
            return Describe(column.GetValue(row), 0);
        }
        catch (TargetInvocationException)
        {
            return "?";
        }
    }

    private static string Describe(object? value, int depth)
    {
        if (value is null)
            return "";
        if (value is ReadOnlySeString text)
            return text.ToMacroString().ReplaceLineEndings(" ").Replace('\t', ' ');
        var type = value.GetType();
        if (type.Name.StartsWith("RowRef", StringComparison.Ordinal) || type.Name.StartsWith("SubrowRef", StringComparison.Ordinal))
        {
            var target = type.IsGenericType && type.Name.StartsWith("RowRef", StringComparison.Ordinal) ? type.GetProperty("ValueNullable")!.GetValue(value) : null;
            var name = target is null ? "" : FindName(target);
            return $"{type.GetProperty("RowId")!.GetValue(value)}{(name.Length > 0 ? $":{name}" : "")}";
        }

        if (value is IEnumerable list and not string)
        {
            var cells = list.Cast<object>().Select(one => Describe(one, depth + 1)).ToList();
            while (cells.Count > 0 && cells[^1] is ("" or "0" or "False"))
                cells.RemoveAt(cells.Count - 1);
            return $"[{string.Join("; ", cells)}]";
        }

        return depth < 3 && type is { IsPrimitive: false, IsEnum: false, Namespace: "Lumina.Excel.Sheets" }
            ? $"{{{string.Join(", ", ListColumns(type).Select(column => $"{column.Name}={Describe(column.GetValue(value), depth + 1)}"))}}}"
            : value.ToString() ?? "";
    }

    private static string FindName(object row) => new[] { "Name", "Singular", "Text", "PlaceName" }
        .Select(name => row.GetType().GetProperty(name)?.GetValue(row)).Where(value => value is not null).Select(value => value is ReadOnlySeString text ? text.ExtractText() : Describe(value, 3)).FirstOrDefault(name => name.Length > 0) ?? "";
}

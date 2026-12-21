using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection.Emit;
using System.Reflection.Metadata;
using System.Reflection.Metadata.Ecma335;
using System.Reflection.PortableExecutable;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>Reads the finished plugin and looks at what it calls in the game.</summary>
public sealed class ForbiddenCallTests
{
    private static readonly Dictionary<short, OpCode> OpCodesByValue = typeof(OpCodes).GetFields().Select(field => field.GetValue(null)).OfType<OpCode>().ToDictionary(code => code.Value);

    private static readonly IReadOnlyList<(string Caller, string Type, string Method)> Calls = ReadCalls(typeof(Organizer).Assembly.Location);

    /// <summary>
    /// Every function of the game that the plugin calls to do something and not only to read. There is nothing here that throws away,
    /// uses, sells, splits, repairs, desynthesizes or glamours an item, or touches its materia. TryOn only shows clothes in the fitting window.
    /// The ones for a glamour plate change what is on the open plate and nothing else: saving it is another function, which only the game's own button calls. The ones for the queue join and leave it, and none accepts a duty that is ready. A new line needs the project's owner.
    /// </summary>
    private static readonly string[] Approved =
    [
        "Achievement.RequestAchievementProgress", "AgentContentsFinder.OpenRegularDuty", "AgentContentsFinder.OpenRouletteDuty", "AgentMap.OpenMap", "AgentMap.SetFlagMapMarker",
        "AgentMiragePrismMiragePlate.ClearItemData", "AgentMiragePrismMiragePlate.SetSelectedItemData", "AgentMiragePrismMiragePlate.SetSelectedItemStains", "AgentTryon.TryOn",
        "ContentsFinderQueueInfo.CancelQueue", "ContentsFinderQueueInfo.QueueDuties", "ContentsFinderQueueInfo.QueueRoulette", "EmoteManager.ExecuteEmote",
        "InventoryManager.MoveItemSlot", "PlayEmoteOption.set_DisableLogMessage", "RaptureAtkModule.set_IsUiVisible", "RaptureGearsetModule.EquipGearset", "Telepo.Teleport",
    ];

    /// <summary>A function that starts with one of these only reads, unless it is one that cancels.</summary>
    private static readonly string[] Reads = ["Get", "Is", "Has", "Can", "Instance", "Resolve", "get_", "op_", "Equipment", "Weapon", "Contains", "ToString", "GetEnumerator", ".ctor", "stfld"];

    [Fact]
    public void Nothing_in_the_game_is_called_but_what_was_approved() => Assert.Equal(
        Approved,
        Calls.Where(call => call.Type.StartsWith("FFXIVClientStructs.FFXIV", StringComparison.Ordinal) && (call.Method.StartsWith("Cancel", StringComparison.Ordinal) || !Reads.Any(read => call.Method.StartsWith(read, StringComparison.Ordinal))))
            .Select(call => $"{call.Type[(call.Type.LastIndexOf('.') + 1)..]}.{call.Method}").Distinct().Order(StringComparer.Ordinal));

    [Fact]
    public void Only_one_small_class_moves_items() => Assert.Equal(
        ["AgentXiv.Game.Inventory.ItemMover"], Calls.Where(call => call.Method == "MoveItemSlot").Select(call => call.Caller).Distinct());

    [Fact]
    public void Only_the_button_on_an_outfit_reaches_a_glamour_plate() => Assert.Equal(
        ["AgentXiv.Game.Looks.PlateFiller"], Calls.Where(call => call.Type.Contains("AgentMiragePrismMiragePlate", StringComparison.Ordinal)).Select(call => call.Caller).Distinct());

    [Fact]
    public void Only_the_buttons_on_a_duty_reach_the_queue() =>
        Assert.Equal(["AgentXiv.Game.Duties.DutyFinder"], Calls.Where(call => call.Method is "QueueDuties" or "QueueRoulette" or "CancelQueue" or "OpenRegularDuty" or "OpenRouletteDuty").Select(call => call.Caller).Distinct());

    [Fact]
    public void Only_the_phone_talks_to_another_plugin() => Assert.Equal(
        ["AgentXiv.Phone"], Calls.Where(call => call.Method.StartsWith("GetIpc", StringComparison.Ordinal)).Select(call => call.Caller).Distinct());

    [Fact]
    public void There_is_no_way_around_that() => Assert.Empty(Calls.Where(call =>
        // It finds the place of two fields in the game's code. It can't call what it finds: that would be a calli.
        !(call.Caller == "AgentXiv.Game.State.TimersReader" && call.Method == "TryScanText") &&
        (
        // A function by its address, a hook, a chat command, or the game's memory changed by hand.
        call.Method is "calli" or "GetDelegateForFunctionPointer" or "HookFromAddress" or "HookFromSignature" or "InitializeFromAttributes" or "ScanText" or "TryScanText" or "ProcessCommand"
            or "WriteByte" or "WriteInt16" or "WriteInt32" or "WriteInt64" or "WriteIntPtr"
        || (call.Method.StartsWith("stfld ", StringComparison.Ordinal) && call.Type.StartsWith("FFXIVClientStructs.FFXIV.Client.Game.Inventory", StringComparison.Ordinal)))));

    private static List<(string, string, string)> ReadCalls(string path)
    {
        using var file = new PEReader(File.OpenRead(path));
        var reader = file.GetMetadataReader();
        var calls = new List<(string, string, string)>();
        foreach (var handle in reader.MethodDefinitions)
        {
            var method = reader.GetMethodDefinition(handle);
            if (method.RelativeVirtualAddress == 0)
                continue;
            var caller = TypeName(reader, method.GetDeclaringType());
            foreach (var (code, token) in ReadTokens(file.GetMethodBody(method.RelativeVirtualAddress).GetILBytes()!))
            {
                if (code == OpCodes.Calli)
                {
                    calls.Add((caller, "", "calli"));
                    continue;
                }

                var called = MetadataTokens.EntityHandle(token);
                if (called.Kind == HandleKind.MethodSpecification)
                    called = reader.GetMethodSpecification((MethodSpecificationHandle)called).Method;
                if (called.Kind != HandleKind.MemberReference)
                    continue;
                var member = reader.GetMemberReference((MemberReferenceHandle)called);
                calls.Add((caller, member.Parent.Kind is HandleKind.TypeReference ? TypeName(reader, member.Parent) : "", 
                    code == OpCodes.Stfld ? $"stfld {reader.GetString(member.Name)}" : reader.GetString(member.Name)));
            }
        }

        return calls;
    }

    private static string TypeName(MetadataReader reader, EntityHandle handle)
    {
        if (handle.Kind == HandleKind.TypeReference)
        {
            var type = reader.GetTypeReference((TypeReferenceHandle)handle);
            return type.ResolutionScope.Kind == HandleKind.TypeReference
                ? $"{TypeName(reader, type.ResolutionScope)}.{reader.GetString(type.Name)}"
                : $"{reader.GetString(type.Namespace)}.{reader.GetString(type.Name)}";
        }

        var definition = reader.GetTypeDefinition((TypeDefinitionHandle)handle);
        // Lambdas and async methods live in types of their own, inside the one they were written in.
        return definition.GetDeclaringType() is { IsNil: false } outer ? TypeName(reader, outer) : $"{reader.GetString(definition.Namespace)}.{reader.GetString(definition.Name)}";
    }

    /// <summary>What each instruction names, for those that call or write something.</summary>
    private static IEnumerable<(OpCode Code, int Token)> ReadTokens(byte[] code)
    {
        for (var at = 0; at < code.Length;)
        {
            var value = code[at] == 0xFE ? (short)(0xFE00 | code[at + 1]) : code[at];
            var opcode = OpCodesByValue[value];
            at += opcode.Size;
            if (opcode.OperandType is OperandType.InlineMethod or OperandType.InlineTok or OperandType.InlineSig || opcode == OpCodes.Stfld)
                yield return (opcode, BitConverter.ToInt32(code, at));
            at += opcode.OperandType switch
            {
                OperandType.InlineNone => 0,
                OperandType.ShortInlineBrTarget or OperandType.ShortInlineI or OperandType.ShortInlineVar => 1,
                OperandType.InlineVar => 2,
                OperandType.InlineI8 or OperandType.InlineR => 8,
                OperandType.InlineSwitch => 4 + 4 * BitConverter.ToInt32(code, at),
                _ => 4,
            };
        }
    }
}

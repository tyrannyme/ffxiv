using System;
using System.Buffers.Binary;
using System.Collections.Generic;
using System.Linq;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.DevHost;
using AgentXiv.Game;
using AgentXiv.Game.Inventory;
using AgentXiv.Game.Looks;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>The AI picks clothes from pictures. Only what the player can wear is in them, and an outfit that can't be worn is refused.</summary>
public sealed class OutfitTests
{
    private static readonly ItemKind Hood = InventoryTests.Gear(50, "Moon Hood", Place.Head, 2);
    private static readonly ItemKind Gown = Dyed(InventoryTests.Gear(51, "Moon Gown", Place.Body, 3, blocks: [6]), 2);
    private static readonly ItemKind Vest = Dyed(InventoryTests.Gear(52, "Moon Vest", Place.Body, 3), 1);
    private static readonly ItemKind Skirt = InventoryTests.Gear(53, "Moon Skirt", Place.Legs, 6);
    private static readonly ItemKind Armor = InventoryTests.Gear(54, "Moon Armor", Place.Body, 3, jobs: [InventoryTests.Warrior]);
    private static readonly ItemKind Dress = InventoryTests.Gear(55, "Star Dress", Place.Body, 3);
    private static readonly ItemKind Tiara = InventoryTests.Gear(56, "Star Tiara", Place.Head, 2);
    private static readonly ItemKind[] Clothes = [Hood, Gown, Vest, Skirt, Armor, Dress, Tiara];

    private static readonly GameFiles Files = new(null!, new GameNames(
        [.. Clothes.Select(kind => new ItemMatch(kind.Id, kind.Name, kind.Id, "", 1, 1, true, IsWorn: true)), new ItemMatch(101, "Moon Paint", 9, "Dye", 1, 0, true)],
        new Dictionary<uint, string>(), [], [], Gear: Clothes.ToDictionary(kind => kind.Id, kind => new GearMatch(kind.Slots, kind.Jobs)),
        Dyes: [new Dye(1, "Moon Black", 0x101010, [101]), new Dye(2, "Moon Red", 0xA01020, [101])]));

    // The dress is for somebody else, and the hood and the tiara aren't theirs.
    private static readonly Organizer Organizer = InventoryTests.Create(new MadeUpBags(InventoryTests.Bags([(0, Vest, 1)]))
    {
        Clothes = Clothes, Unwearable = new HashSet<uint> { Dress.Id },
        Storage = new([new(StoredIn.Dresser, "the glamour dresser", [new(Gown, false, 1), new(Skirt, false, 1), new(Armor, false, 1), new(Dress, false, 1)])], []),
    });

    [Fact]
    public async Task Shows_what_they_own_and_can_wear_with_its_place()
    {
        var seen = await AskAsync("ingame_look_at_clothes", """{"part":"body"}""");

        Assert.StartsWith("2 that they own, for body as ", seen.Text, StringComparison.Ordinal);
        Assert.Contains("1. Moon Gown, in the glamour dresser, 2 dyes, covers legs\n2. Moon Vest, in the bags, 1 dye\n", seen.Text, StringComparison.Ordinal);
        Assert.DoesNotContain("Armor", seen.Text, StringComparison.Ordinal);
        Assert.DoesNotContain("Dress,", seen.Text, StringComparison.Ordinal);
        Assert.False(seen.IsPictureForPlayer);
        Assert.Equal((168, 84), ReadSize(seen.Picture!));
    }

    [Fact]
    public async Task Clothes_they_do_not_have_are_only_shown_by_name()
    {
        Assert.Contains("1. Moon Hood\n", (await AskAsync("ingame_look_at_clothes", """{"part":"head","notOwned":true,"words":["hood"]}""")).Text, StringComparison.Ordinal);
        Assert.Null((await AskAsync("ingame_look_at_clothes", """{"part":"body","notOwned":true,"words":["gown"]}""")).Picture);
        await Assert.ThrowsAsync<InvalidOperationException>(() => AskAsync("ingame_look_at_clothes", """{"part":"head","notOwned":true}"""));
        await Assert.ThrowsAsync<InvalidOperationException>(() => AskAsync("ingame_look_at_clothes", """{"part":"tail"}"""));
    }

    [Fact]
    public async Task An_outfit_becomes_a_card()
    {
        var made = JsonNode.Parse((await AskAsync("ingame_make_outfit", """{"pieces":[{"item":"moon gown","dye":"Moon Black Dye","secondDye":"moon red"},{"item":"Moon Hood"}]}""")).Text)!;
        Assert.Equal("/outfit/51-1-2.50", (string?)made["card"]);
        Assert.Equal("""["Moon Hood"]""", made["theyDontHave"]!.ToJsonString());
        Assert.Equal("""["hands","feet"]""", made["stayAsTheyLookNow"]!.ToJsonString());

        var card = await new OutfitCards(Files, new QuietGame { Organizer = Organizer }).DescribeAsync("51-1-2.50", default);
        Assert.Equal("""{"id":50,"name":"Moon Hood","picture":"/game/icon/50.png","isMissing":true}""", card["pieces"]![0]!.ToJsonString());
        Assert.Equal("in the glamour dresser", (string?)card["pieces"]![1]!["where"]);
        Assert.Equal("""[{"name":"Moon Black","color":"#101010"},{"name":"Moon Red","color":"#a01020"}]""", card["pieces"]![1]!["dyes"]!.ToJsonString());
        Assert.Equal("""[{"name":"Moon Paint","picture":"/game/icon/9.png","amount":2,"have":0}]""", card["dyes"]!.ToJsonString());
    }

    [Theory]
    [InlineData("""[{"item":"Moon Gown"},{"item":"Moon Vest"}]""", "Choose one of Moon Gown and Moon Vest")]
    [InlineData("""[{"item":"Moon Gown"},{"item":"Moon Skirt"}]""", "covers the legs, so Moon Skirt can't be worn")]
    [InlineData("""[{"item":"Moon Vest","dye":"Moon Black","secondDye":"Moon Red"}]""", "takes only one dye")]
    [InlineData("""[{"item":"Moon Vest","dye":"Midnight Black"}]""", "Close ones: Moon Black.")]
    [InlineData("""[{"item":"Star Dress"}]""", "They can't wear Star Dress")]
    [InlineData("""[{"item":"Moon Paint"},{"item":"Shiny Thing"}]""", "no clothes called Shiny Thing")]
    [InlineData("[]", "one to 12 pieces")]
    public async Task What_can_not_be_worn_is_refused_with_the_reason(string pieces, string reason) => Assert.Contains(
        reason, (await Assert.ThrowsAsync<InvalidOperationException>(() => AskAsync("ingame_make_outfit", $$"""{"pieces":{{pieces}}}"""))).Message, StringComparison.Ordinal);

    [Theory]
    [InlineData("51-1-2.50", "51-1-2.50")]
    [InlineData("51-0-2", "51-0-2")]
    [InlineData("51-0", "51")]
    [InlineData("", null)]
    [InlineData("0", null)]
    [InlineData("51-1-2-3", null)]
    [InlineData("51..50", null)]
    [InlineData("-51", null)]
    [InlineData("1.2.3.4.5.6.7.8.9.10.11.12.13", null)]
    public void An_address_is_an_outfit_or_nothing(string address, string? same) =>
        Assert.Equal(same, OutfitPiece.Read(address) is { } pieces ? OutfitPiece.Write(pieces) : null);

    [Fact]
    public void Icons_stand_in_rows_with_a_number_on_each()
    {
        var red = new Pixels([.. Enumerable.Repeat<byte[]>([0, 0, 255, 255], 40 * 40).SelectMany(pixel => pixel)], 40, 40);
        var sheet = PictureSheet.Draw([.. Enumerable.Repeat(red, 11), null, red]);
        Assert.Equal((12 * 84, 2 * 84), ReadSize(sheet));
        // Up to 1 MB each would be sent with every step of an answer.
        Assert.True(sheet.Length < 20_000);
    }

    private static Task<ToolResult> AskAsync(string tool, string arguments) =>
        new StylistTools(Files, Organizer).Create().Single(one => one.Name == tool).Run(JsonNode.Parse(arguments)!.AsObject(), default);

    private static (int Width, int Height) ReadSize(byte[] png) => (BinaryPrimitives.ReadInt32BigEndian(png.AsSpan(16)), BinaryPrimitives.ReadInt32BigEndian(png.AsSpan(20)));

    private static ItemKind Dyed(ItemKind kind, int dyes) => new()
    {
        Id = kind.Id, Name = kind.Name, Armoury = kind.Armoury, Slots = kind.Slots, Blocks = kind.Blocks, Jobs = kind.Jobs, EquipLevel = kind.EquipLevel, Dyes = dyes,
    };
}

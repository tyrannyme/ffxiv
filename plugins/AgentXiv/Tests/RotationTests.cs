using System;
using System.Buffers.Binary;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Text.Json.Nodes;
using System.Threading;
using System.Threading.Tasks;
using AgentXiv.ChatGpt;
using AgentXiv.Game;
using AgentXiv.Game.Rotations;
using Lumina.Text;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>The order comes from a guide and through the AI. Everything about the skills is the game's.</summary>
public sealed class RotationTests : IDisposable
{
    private const string Page = "https://www.thebalanceffxiv.com/jobs/tanks/moon-knight/openers/";

    private static readonly GameFiles Files = new(null!, new GameNames(
        [new(5, "Grade 1 Moondraught of Strength", 50, "Medicine", 10, 80, true), new(6, "Grade 2 Moondraught of Strength", 60, "Medicine", 20, 90, true), new(7, "Grade 3 Moondraught of Strength", 70, "Medicine", 30, 100, true)],
        new Dictionary<uint, string>(), [], [new JobMatch(200, "MKN", "Moon Knight", "tank"), new JobMatch(201, "BKR", "Moon Baker", "crafter")],
        Skills: new Dictionary<uint, IReadOnlyList<Skill>>
        {
            [200] =
            [
                new(1, "Hop", 11, 1, false, 0, 2.5, KeepsCombo: false), new(2, "Big Hop", 12, 4, false, 0, 2.5, After: "Hop", KeepsCombo: false), new(3, "the Last Hop", 13, 60, false, 1.5, 2.5, After: "Big Hop", KeepsCombo: false),
                new(4, "Moonlight", 14, 50, true, 0, 60, Describe: level => $"Shines for {level}.\nDuration: 20s"), new(5, "Dusk", 15, 50, true, 0, 30, Charges: 1), new(6, "Dawn", 16, 50, true, 0, 0), new(7, "Bow", 17, 96, false, 0, 2.5),
                new(8, "Quick Hop", 18, 92, false, 0, 2.5, KeepsCombo: false), new(9, "Weightless", 19, 50, true, 0, 0, Describe: _ => "Hops land without meeting combo prerequisites."),
            ],
        }));

    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");
    private readonly MadeUpSite site = new();
    private readonly HttpClient http;
    private readonly RotationTools tools;

    public RotationTests()
    {
        http = new(site);
        tools = Open();
    }

    public void Dispose()
    {
        http.Dispose();
        folder.Delete(recursive: true);
    }

    [Fact]
    public void The_card_has_the_order_and_the_game_says_the_rest()
    {
        var made = Make("""{"name":"Opener","steps":[{"skill":"Moondraught of Strength","beforePull":1.54},{"skill":"hop"},{"skill":"Moonlight","note":"now"},{"any":"Filler"},{"skill":"Last Hop"}]}""");
        Assert.Null(made["lookAgain"]);

        // It is still there after a restart.
        var card = Open().Describe(((string)made["card"]!)["/rotation/".Length..]);
        Assert.Equal(("Moon Knight", 90), ((string?)card["job"]!["name"], (int)card["level"]!));
        Assert.Equal("""[{"thing":"i6","before":1.5},{"thing":"1"},{"thing":"4","note":"now"},{"any":"Filler"},{"thing":"3"}]""", card["parts"]![0]!["steps"]!.ToJsonString());
        // The best potion that works at 90.
        Assert.Equal("Grade 2 Moondraught of Strength", (string?)card["things"]!["i6"]!["name"]);
        Assert.Equal(("/game/icon/14.png", true, "Shines for 90.\nDuration: 20s"), ((string?)card["things"]!["4"]!["picture"], (bool)card["things"]!["4"]!["isAbility"]!, (string?)card["things"]!["4"]!["does"]));
        Assert.Null(card["things"]!["3"]!["isAbility"]);
        // Nobody read a guide for this one.
        Assert.Null(card["source"]);

        Assert.Equal((string?)made["card"], (string?)Make("""{"name":"Opener","steps":[{"skill":"Moondraught of Strength","beforePull":1.54},{"skill":"hop"},{"skill":"Moonlight","note":"now"},{"any":"Filler"},{"skill":"Last Hop"}]}""")["card"]);
        Assert.Single(Directory.GetFiles(Path.Combine(folder.FullName, "rotations")));
    }

    [Theory]
    [InlineData("""{"skill":"Hopp"}""", "no skill called Hopp")]
    [InlineData("""{"skill":"Great Hop"}""", "Close ones: Hop, Big Hop, the Last Hop")]
    [InlineData("""{"skill":"Bow"}""", "Bow comes at level 96")]
    [InlineData("""{"note":"now"}""", "needs a skill")]
    public void A_step_that_the_job_does_not_have_is_refused(string step, string says) =>
        Assert.Contains(says, Assert.Throws<InvalidOperationException>(() => Make($$"""{"name":"Opener","steps":[{{step}}]}""")).Message, StringComparison.Ordinal);

    [Fact]
    public void A_rotation_needs_a_job_that_fights_and_steps()
    {
        Assert.Throws<InvalidOperationException>(() => tools.Make(JsonNode.Parse("""{"job":"BKR","level":90,"parts":[]}""")!.AsObject()));
        Assert.Throws<InvalidOperationException>(() => tools.Make(JsonNode.Parse("""{"job":"MKN","level":90,"parts":[]}""")!.AsObject()));
        Assert.Throws<InvalidOperationException>(() => Make("""{"name":"Opener","steps":[]}"""));
    }

    [Theory]
    [InlineData("0000000000")]
    [InlineData("../reminders")]
    [InlineData("..")]
    public void A_number_that_is_not_there_is_only_gone(string number) => Assert.NotNull(tools.Describe(number)["problem"]);

    [Theory]
    [InlineData("Hop,Big Hop,Last Hop", false, "")]
    [InlineData("Hop,Last Hop", false, "the Last Hop continues the combo from Big Hop, but Hop comes before it.")]
    // The part starts in the middle of a combo.
    [InlineData("Last Hop,Hop", false, "")]
    [InlineData("Last Hop,Hop", true, "the Last Hop continues the combo from Big Hop, but Hop comes before it.")]
    [InlineData("Big Hop,Last Hop,Hop", true, "")]
    // The better version of Hop.
    [InlineData("Quick Hop,Big Hop", false, "")]
    [InlineData("Hop,Weightless,Last Hop,Hop,Last Hop", false, "")]
    [InlineData("Hop,Dusk,Dawn,Weightless", false, "Weightless is the third ability in a row after the same weaponskill or spell. Two fit.")]
    [InlineData("Hop,Moonlight,Hop,Hop,Moonlight", false, "Moonlight is used again after about 5 seconds, and needs 60.")]
    // One charge more, because a trait can give it.
    [InlineData("Hop,Dusk,Hop,Dusk", false, "")]
    [InlineData("Hop,Dusk,Hop,Dusk", true, "Dusk is used again after about 5 seconds, and needs 30.")]
    public void Says_what_can_not_be_right(string steps, bool repeats, string doubt)
    {
        var made = Make($$"""{"name":"Filler","repeats":{{(repeats ? "true" : "false")}},"steps":[{{string.Join(",", steps.Split(',').Select(name => $$"""{"skill":"{{name}}"}"""))}}]}""", level: 95);
        Assert.Equal(doubt.Length > 0 ? $"Filler: {doubt}" : null, (string?)made["lookAgain"]?[0]);
    }

    [Fact]
    public async Task The_guide_comes_with_its_pictures_and_the_skills()
    {
        site.Pages[Page] = """
            <nav>Paladin</nav><div>Patch Applicable: 7.4</div><div class=job-guides-container><div class="markdown"><h1 id=x>Single&nbsp;Target</h1><p><div class=md__image>
            <img src=/img/jobs/mkn/100open.png onclick=openModal(this) alt="Moon Knight > Opener"></div></p><ul><li><p>Use <strong>Moonlight</strong> first.</p></li></ul>
            <img src="https://example.com/a.png"><img src=http://www.thebalanceffxiv.com/b.png><img src="https://github.com/x/y/blob/main/burst.png?raw=true"></div></div><div class="tabbed md:pt-8">Authors</div>
            """;
        site.Pictures["https://www.thebalanceffxiv.com/img/jobs/mkn/100open.png"] = MakePng(4000, 100);
        site.Pictures["https://github.com/x/y/blob/main/burst.png?raw=true"] = "<html>"u8.ToArray();

        var result = await tools.Create()[0].Run(new JsonObject { ["job"] = "moon knight", ["level"] = 100 }, default);
        var answer = JsonNode.Parse(result.Text)!;
        Assert.Equal("# Single\u00a0Target\n[Picture 1: Moon Knight > Opener (100open)]\n- Use Moonlight first.\n[Picture 2: burst]", (string?)answer["guide"]);
        Assert.Equal(("7.4", "picture 1", Page), ((string?)answer["forPatch"], (string?)answer["picturesYouSee"], (string?)answer["source"]));
        Assert.Contains("the Last Hop (from 60, after Big Hop, cast 1.5s)", answer["skills"]!.AsArray().Select(skill => (string?)skill));
        Assert.Contains("Moonlight (from 50, ability, every 60s): Shines for 100.; Duration: 20s", answer["skills"]!.AsArray().Select(skill => (string?)skill));
        // It stays out of the chat: the player gets a card.
        Assert.False(result.IsPictureForPlayer);
        Assert.Equal("image/png", Assert.Single(result.Pictures).Type);
        Assert.DoesNotContain(site.Asked, address => address.Contains("example.com", StringComparison.Ordinal) || address.StartsWith("http:", StringComparison.Ordinal));

        // Now a rotation says where it is from.
        var card = tools.Describe(((string)Make("""{"name":"Opener","steps":[{"skill":"Hop"}]}""")["card"]!)["/rotation/".Length..]);
        Assert.Equal((Page, "7.4"), ((string?)card["source"], (string?)card["patch"]));
    }

    [Fact]
    public async Task Without_a_guide_there_are_still_the_skills()
    {
        var answer = JsonNode.Parse((await tools.Create()[0].Run(new JsonObject { ["job"] = "MKN", ["level"] = 70 }, default)).Text)!;
        Assert.Equal(["https://www.thebalanceffxiv.com/jobs/tanks/moon-knight/leveling-guide/"], site.Asked);
        Assert.Contains("no such page", (string?)answer["problem"], StringComparison.Ordinal);
        Assert.DoesNotContain(answer["skills"]!.AsArray(), skill => ((string)skill!).StartsWith("Bow", StringComparison.Ordinal));
        await Assert.ThrowsAsync<InvalidOperationException>(() => tools.Create()[0].Run([], default));
    }

    [Fact]
    public void A_long_picture_becomes_two_rows_that_overlap()
    {
        var small = GuidePicture.Prepare(MakePng(8000, 1000))!;
        // Half as wide, so twice as large as when it's sent as it is.
        Assert.Equal((2048, (486 * 2) + 16), (BinaryPrimitives.ReadInt32BigEndian(small.AsSpan(16)), BinaryPrimitives.ReadInt32BigEndian(small.AsSpan(20))));

        var short_ = MakePng(400, 300);
        Assert.Same(short_, GuidePicture.Prepare(short_));
        var wide = GuidePicture.Prepare(MakePng(4096, 2000))!;
        Assert.Equal((2048, 1000), (BinaryPrimitives.ReadInt32BigEndian(wide.AsSpan(16)), BinaryPrimitives.ReadInt32BigEndian(wide.AsSpan(20))));
    }

    [Fact]
    public void A_broken_picture_is_none()
    {
        var picture = MakePng(4000, 1000);
        Assert.Null(GuidePicture.Prepare(picture[..^400]));
        Assert.Null(GuidePicture.Prepare([]));
        Assert.Null(GuidePicture.Prepare([0xFF, 0xD8, 0xFF, 1]));
        // A small file that says it is huge.
        BinaryPrimitives.WriteInt32BigEndian(picture.AsSpan(16), 2_000_000_000);
        Assert.Null(GuidePicture.Prepare(picture));
    }

    [Theory]
    [InlineData(19, 95, "Potency of 460.\nMore.")]
    [InlineData(19, 80, "Potency of 360.\nMore.")]
    [InlineData(20, 95, "Potency of 360.\nMore.")]
    public void The_text_of_a_skill_has_the_numbers_for_the_level(uint job, int level, string text)
    {
        var written = Lumina.Text.ReadOnly.ReadOnlySeString.FromMacroString("Potency of <if([gnum68==19],<if([gnum72>=94],460,360)>,360)>.<br>More.");
        Assert.Equal(text, Skill.Resolve(written, job, level));
    }

    private RotationTools Open() => new(Files, new RotationGuides(http), new RotationStore(folder.FullName), null);

    private JsonObject Make(string part, int level = 90) => tools.Make(JsonNode.Parse($$"""{"job":"MKN","level":{{level}},"parts":[{{part}}]}""")!.AsObject());

    private static byte[] MakePng(int width, int height)
    {
        var pixels = new byte[width * height * 4];
        for (var at = 0; at < pixels.Length; at++)
            pixels[at] = (byte)(at * 31 / 7);
        return Png.Encode(pixels, width, height);
    }

    private sealed class MadeUpSite : HttpMessageHandler
    {
        public Dictionary<string, string> Pages { get; } = [];
        public Dictionary<string, byte[]> Pictures { get; } = [];
        public List<string> Asked { get; } = [];

        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
        {
            var address = request.RequestUri!.AbsoluteUri;
            lock (Asked)
                Asked.Add(address);
            HttpContent? content = Pages.TryGetValue(address, out var page) ? new StringContent(page) : Pictures.TryGetValue(address, out var picture) ? new ByteArrayContent(picture) : null;
            return Task.FromResult(new HttpResponseMessage(content is null ? HttpStatusCode.NotFound : HttpStatusCode.OK) { Content = content, RequestMessage = request });
        }
    }
}

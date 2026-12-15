using AgentXiv.Game;
using Xunit;

namespace AgentXiv.Tests;

public sealed class ZoneTests
{
    private static readonly Zone Harbor = new(1, 2, "Moon Harbor", 0, 0, 100, [new ZoneAetheryte(3, "Old Pier", 30, 30), new ZoneAetheryte(4, "Harbor Gate", 12, 12)]);

    [Fact]
    public void The_middle_of_the_world_is_the_middle_of_the_map()
    {
        var (x, y) = Harbor.ToMap(0, 0);
        Assert.Equal(21.5, x, 0.05);
        Assert.Equal(21.5, y, 0.05);
    }

    [Theory]
    [InlineData(100, 0)]
    [InlineData(200, -448)]
    [InlineData(95, 60)]
    public void Map_coordinates_go_to_the_world_and_back(uint scale, int offset)
    {
        var zone = Harbor with { Scale = scale, OffsetX = offset, OffsetY = -offset };
        var (worldX, worldZ) = zone.ToWorld(10.2, 11.3);
        var (x, y) = zone.ToMap(worldX, worldZ);
        Assert.Equal(10.2, x, 0.001);
        Assert.Equal(11.3, y, 0.001);
    }

    [Fact]
    public void Names_the_nearest_aetheryte()
    {
        Assert.Equal("Harbor Gate", Harbor.FindAetheryte(13, 14)?.Name);
        Assert.Equal("Old Pier", Harbor.FindAetheryte(28, 31)?.Name);
        Assert.Equal("Next Door", (Harbor with { Aetherytes = [new ZoneAetheryte(5, "Next Door")] }).FindAetheryte(13, 14)?.Name);
        Assert.Null((Harbor with { Aetherytes = [] }).FindAetheryte(13, 14)?.Name);
    }

    [Fact]
    public void A_link_finds_its_zone_without_spaces_and_signs()
    {
        var steps = Harbor with { Name = "Ul'dah - Steps of Nald" };
        var zones = new Zones(() => null!, [Harbor, steps, Harbor with { Name = "Moonharbor" }, Harbor with { Name = "The Moon", Aetherytes = [] }]);

        Assert.Equal("/flag/Uldah-Steps-of-Nald/10.2/9.0", steps.Flag(10.21, 9));
        Assert.Same(steps, zones.Find("Uldah-Steps-of-Nald"));
        Assert.Equal("Moonharbor", zones.Find("moonharbor")?.Name);
        Assert.Same(Harbor, zones.Find("Moon-Harbor"));
        Assert.Null(zones.Find(" - "));
        Assert.Equal(["Moon Harbor", "Ul'dah - Steps of Nald", "Moonharbor"], zones.Names);
    }
}

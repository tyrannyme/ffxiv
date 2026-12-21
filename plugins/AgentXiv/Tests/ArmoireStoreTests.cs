using System;
using System.IO;
using AgentXiv.Game.Inventory;
using Xunit;

namespace AgentXiv.Tests;

/// <summary>What is in the armoire is still known after a restart, for each character.</summary>
public sealed class ArmoireStoreTests : IDisposable
{
    private readonly DirectoryInfo folder = Directory.CreateTempSubdirectory("agentxiv-");

    public void Dispose() => folder.Delete(recursive: true);

    [Fact]
    public void Each_character_has_their_own()
    {
        new ArmoireStore(folder.FullName).Save(1, [10, 11]);
        new ArmoireStore(folder.FullName).Save(2, []);
        new ArmoireStore(folder.FullName).Save(1, [11]);

        var after = new ArmoireStore(folder.FullName);
        Assert.Equal([11u], after.Read(1));
        // An empty one is known to be empty, and one that was never opened isn't.
        Assert.Empty(after.Read(2)!);
        Assert.Null(after.Read(3));
    }

    [Fact]
    public void A_broken_file_is_unknown_until_it_is_saved_again()
    {
        var errors = 0;
        var store = new ArmoireStore(folder.FullName, _ => errors++);
        store.Save(1, [10]);
        File.WriteAllText(Path.Combine(folder.FullName, "armoires", "1.json"), "[10,");
        Assert.Null(store.Read(1));
        Assert.Equal(1, errors);
        store.Save(1, [12]);
        Assert.Equal([12u], store.Read(1));
    }
}

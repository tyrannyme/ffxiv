using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace AgentXiv.Game.Inventory;

/// <summary>The character's bags: the running game's, or made-up ones.</summary>
public interface IBags
{
    /// <summary>The class or job with this name or these three letters.</summary>
    Job? FindJob(string name);

    /// <summary>What is in them now, or null when no character is in the world.</summary>
    Task<BagsNow?> ReadAsync(CancellationToken ct);

    /// <summary>Asks the game for one move. Returns why not, or null when the game took it.</summary>
    Task<string?> MoveAsync(Move move, CancellationToken ct);

    /// <summary>Puts one piece on in an empty slot. Returns why not, or null when the game took it.</summary>
    Task<string?> EquipAsync(Choice choice, CancellationToken ct);
}

/// <param name="Change">What was done, or null when nothing moved.</param>
/// <param name="Planned">How many moves it would have taken.</param>
/// <param name="Stopped">Why it ended early, for the player.</param>
public sealed record Organized(Change? Change, int Planned, string? Stopped, IReadOnlyList<(Stack Item, string Reason)> LeftOut);

/// <param name="Ask">Pieces that could still be sold. Wearing them ends that, so the player decides first.</param>
/// <param name="Better">Better than what is worn. That stays on.</param>
/// <param name="Weapon">The weapon the player has to take in hand first, to be the job they want.</param>
public sealed record Dressed(
    Job Job, IReadOnlyList<Choice> On, IReadOnlyList<Choice> Ask, IReadOnlyList<(Choice Better, Stack Worn)> Better, IReadOnlyList<string> Empty,
    IReadOnlyList<(Stack Item, string Reason)> LeftOut, string? Stopped = null, Choice? Weapon = null, bool NeedsWeapon = false);

/// <summary>The player's last message, for what needs their word.</summary>
/// <param name="Id">Differs for every message.</param>
/// <param name="Text">What they wrote.</param>
/// <param name="HasAgreed">The AI says that this message is a yes. It only counts for what they were asked before it.</param>
public sealed record Said(string Id, string Text = "", bool HasAgreed = false)
{
    public bool Names(string item) => Text.Contains(item, StringComparison.OrdinalIgnoreCase);
}

/// <summary>
/// Does what was asked, one move at a time. Each is confirmed from the bags before the next, and it stops when anything is
/// different from what it expects.
/// </summary>
public sealed class Organizer(IBags bags, ItemNotes? notes = null)
{
    private const int Remembered = 20;

    private readonly SemaphoreSlim busy = new(1);
    private readonly Handles handles = new();
    private readonly LinkedList<Change> changes = [];
    private (string Conversation, HashSet<string> Names) askedToBind = ("", []);

    /// <summary>What the player was asked about, or shown in a plan, and in answer to which message. A later message can say yes to it.</summary>
    private readonly Dictionary<string, string> asked = new(StringComparer.OrdinalIgnoreCase);

    public Job? FindJob(string name) => bags.FindJob(name);

    public ItemNotes Notes { get; } = notes ?? new();

    /// <summary>How long the game gets to confirm a move.</summary>
    public TimeSpan Patience { get; init; } = TimeSpan.FromSeconds(4);

    /// <summary>Between two looks at the bags. Tests replace it.</summary>
    public Func<CancellationToken, Task> Pause { get; init; } = ct => Task.Delay(40, ct);

    /// <summary>The bags and the names of what is in them.</summary>
    public Task<(BagsNow Now, Func<Spot, string> NameOf)?> LookAsync(CancellationToken ct) => AloneAsync<(BagsNow, Func<Spot, string>)?>(
        async () =>
        {
            if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                return null;
            var names = now.Stacks.Keys.ToDictionary(spot => spot, spot => handles[spot]);
            return (now, spot => names[spot]);
        },
        ct);

    /// <summary>What the named items are. Null when no character is in the world.</summary>
    public Task<IReadOnlyList<ItemKind>?> FindKindsAsync(IReadOnlyList<string> names, CancellationToken ct) => AloneAsync<IReadOnlyList<ItemKind>?>(
        async () => await ReadAsync(ct).ConfigureAwait(false) is { } now ? [.. Find(names).Values.Select(spot => now[spot]!.Kind)] : null, ct);

    /// <summary>The player saw these in a plan, so their next message can agree to it.</summary>
    /// <param name="message">What the plan answers.</param>
    public void Show(IEnumerable<string> names, Said message)
    {
        lock (asked)
        {
            foreach (var name in names)
                asked.TryAdd(name, message.Id);
        }
    }

    /// <summary>
    /// Why an item has to stay where its player uses it, or null. They can name it, or say yes in a later message than the one
    /// we asked in. The AI can't agree for them.
    /// </summary>
    private string? FindHold(BagsNow now, Spot from, Place to, string name, Said said)
    {
        var item = now[from]!;
        if (from.Place == to || from.Place == Place.Worn || !from.Place.IsArmoury() && !to.IsSaddlebag())
            return null;
        lock (asked)
        {
            var need = Notes.FindNeed(item.Kind)
                ?? (now.IsOnSet(item) ? $"it's on the gear set {string.Join(", ", now.SetsWith(item))}, which only finds it in the armoury chest" : null)
                ?? (asked.ContainsKey(name) ? "it's in the plan, and the player hasn't agreed to that yet" : null);
            if (need is null || said.Names(item.Kind.Name) || said.HasAgreed && asked.TryGetValue(name, out var message) && message != said.Id)
                return null;
            asked.TryAdd(name, said.Id);
            return need + ". Ask the player first";
        }
    }

    /// <param name="groups">With the names of the items instead of their slots.</param>
    public Task<Organized?> OrganizeAsync(IReadOnlyList<(IReadOnlyList<string> Items, Group Where)> groups, bool tidyRest, bool joinStacks, Said said, CancellationToken ct) => AloneAsync(
        async () =>
        {
            if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                return null;
            if (now.NotNow is { } reason)
                return new Organized(null, 0, reason, []);
            var found = Find(groups.SelectMany(group => group.Items));
            var held = groups.SelectMany(group => group.Items.Select(name => (Name: name, Reason: FindHold(now, found[name], group.Where.To, name, said)))).Where(one => one.Reason is not null).DistinctBy(one => one.Name).ToArray();
            var plan = Arranger.Arrange(now, [.. groups.Select(group => group.Where with { Items = [.. group.Items.Where(name => held.All(one => one.Name != name)).Select(name => found[name])] })], tidyRest, joinStacks);
            (Stack, string)[] leftOut = [.. held.Select(one => (now[found[one.Name]]!, one.Reason!)), .. plan.LeftOut];
            if (Planner.Plan(plan.AfterJoins, plan.Goals) is not { } moves)
                return new Organized(null, 0, "It needs one empty slot in the bags, and there is none.", leftOut);
            var change = new Change(now) { Asked = tidyRest ? null : found.Values.ToHashSet() };
            change.LeftOut = leftOut;
            var stopped = change.Stopped = await RunAsync([.. plan.Joins, .. moves], change, ct).ConfigureAwait(false);
            return new Organized(change.Moves == 0 ? null : change, plan.Joins.Count + moves.Count, stopped, leftOut);
        },
        ct);

    /// <summary>The last change that can still be put back, or the one with this number.</summary>
    public Change? FindChange(string? id)
    {
        lock (changes)
            return changes.FirstOrDefault(change => id is null ? !change.IsPutBack : change.Id == id);
    }

    /// <summary>What of a change still lies where we left it, and can go back.</summary>
    public async Task<(IReadOnlyDictionary<Spot, Spot> Goals, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Problem)?> FindWayBackAsync(Change change, CancellationToken ct) =>
        await bags.ReadAsync(ct).ConfigureAwait(false) is { } now ? FindWayBack(now, change) : null;

    public Task<(int Returned, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Stopped)?> PutBackAsync(Change change, CancellationToken ct) =>
        AloneAsync<(int, IReadOnlyList<(Stack, string)>, string?)?>(
            async () =>
            {
                if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                    return null;
                var (goals, stays, problem) = FindWayBack(now, change);
                if (problem is not null)
                    return (0, stays, problem);
                if (Planner.Plan(now, goals) is not { } moves)
                    return (0, stays, "It needs one empty slot in the bags, and there is none.");
                var back = new Change(now);
                var stopped = await RunAsync(moves, back, ct, isPuttingBack: true).ConfigureAwait(false);
                change.IsPutBack = stopped is null;
                var after = await bags.ReadAsync(CancellationToken.None).ConfigureAwait(false);
                return (goals.Count(goal => after?[goal.Value] == now[goal.Key]), stays, stopped);
            },
            ct);

    /// <param name="names">What to put on, or null for the best of everything.</param>
    /// <param name="playerAgreed">The AI says that the player wants to wear what could still be sold. It only counts in a later message than the one we asked in.</param>
    /// <param name="conversation">Differs for every message of the player.</param>
    public Task<Dressed?> EquipAsync(IReadOnlyList<string>? names, Job? job, bool playerAgreed, string conversation, CancellationToken ct) => AloneAsync(
        async () =>
        {
            if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                return null;
            var wearing = now.Wearer.Job;
            if (Rules.FindDressProblem(now) is { } reason)
                return new Dressed(wearing, [], [], [], [], [], reason);
            var wanted = names is null ? null : Find(names);
            var agreed = playerAgreed && conversation != askedToBind.Conversation ? askedToBind.Names : [];
            List<Choice> on = [], ask = [];
            List<(Stack, string)> leftOut = [];
            string? stopped = null;

            if (names is null && now[new Spot(Place.Worn, Outfit.SoulCrystal)] is null)
            {
                // A class becomes its job with the crystal. With two jobs to choose from, the player says which.
                var crystals = Outfit.Within(now).Where(stack => stack.Value.Kind.CrystalOf is { Fights: true } next && next.Class == wearing.Id && (job is null || job.Id == next.Id)).Take(2).ToArray();
                if (crystals.Length == 1)
                    await PutOnAsync(new(Outfit.SoulCrystal, crystals[0].Key, crystals[0].Value)).ConfigureAwait(false);
            }

            if (job is not null && now.Wearer.Job.Id != job.Id && stopped is null)
                return new Dressed(now.Wearer.Job, on, [], [], [], leftOut, null, Outfit.FindWeapon(now, job), NeedsWeapon: true);

            if (names is not null)
            {
                foreach (var name in names)
                {
                    // Putting something on doesn't move the others.
                    if (now[wanted![name]] is not { } item || stopped is not null)
                        continue;
                    var problems = item.Kind.Slots.Select(slot => (Slot: slot, Problem: Rules.FindWearProblem(now, item, slot))).ToArray();
                    if (problems.Length == 0 || problems.All(slot => slot.Problem is not null))
                        leftOut.Add((item, problems.Select(slot => slot.Problem).FirstOrDefault() ?? "It can't be worn."));
                    else
                        await PutOnAsync(new(problems.First(slot => slot.Problem is null).Slot, wanted[name], item)).ConfigureAwait(false);
                }
            }
            else
            {
                foreach (var mayBlock in new[] { false, true })
                {
                    foreach (var slot in Outfit.SlotNames.Keys.Where(slot => slot is not (Outfit.MainHand or Outfit.SoulCrystal)))
                    {
                        if (stopped is null && ask.All(choice => choice.Slot != slot)
                            && Outfit.FindBest(now, slot, mayBlock, ask.Select(choice => choice.From).ToHashSet()) is { } best)
                            await PutOnAsync(best).ConfigureAwait(false);
                    }
                }
            }

            // Asking again starts over, so a "yes" is always about the last question.
            askedToBind = (conversation, [.. ask.Select(choice => handles[choice.From])]);
            return new Dressed(now.Wearer.Job, on, ask, [.. Outfit.FindUpgrades(now)],
                [.. Outfit.SlotNames.Where(slot => now[new Spot(Place.Worn, slot.Key)] is null && ask.All(choice => choice.Slot != slot.Key)
                    && !now.Stacks.Any(worn => worn.Key.Place == Place.Worn && worn.Value.Kind.Blocks.Contains(slot.Key))).Select(slot => slot.Value)],
                leftOut, stopped);

            async Task PutOnAsync(Choice choice)
            {
                if (choice.Item.IsSellable && !agreed.Contains(handles[choice.From]))
                {
                    ask.Add(choice);
                    return;
                }

                if (ct.IsCancellationRequested)
                {
                    stopped = "The player stopped it.";
                    return;
                }

                stopped = await bags.EquipAsync(choice, CancellationToken.None).ConfigureAwait(false)
                    ?? await SettleAsync(after => after[choice.From] is null && after[new Spot(Place.Worn, choice.Slot)]?.IsSameItem(choice.Item) == true).ConfigureAwait(false);
                if (stopped is not null)
                    return;
                on.Add(choice);
                now = await ReadAsync(CancellationToken.None).ConfigureAwait(false) ?? now;
            }
        },
        ct);

    private static (IReadOnlyDictionary<Spot, Spot>, IReadOnlyList<(Stack, string)>, string?) FindWayBack(BagsNow now, Change change)
    {
        if (change.IsPutBack)
            return (new Dictionary<Spot, Spot>(), [], "It was put back already.");
        var goals = new Dictionary<Spot, Spot>();
        var stays = new List<(Stack, string)>();
        foreach (var (start, end, item) in change.Moved)
        {
            var problem = now[end] != item ? "it isn't where it was left anymore"
                : !now.Has(start) ? "its old place can't be used right now"
                : Rules.FindProblem(now, item, end.Place, start.Place);
            if (problem is null)
                goals[end] = start;
            else
                stays.Add((item, problem));
        }

        // When something else lies in an old slot by now, that item stays, and then maybe another one has to.
        while (goals.Where(goal => now[goal.Value] is not null && !goals.ContainsKey(goal.Value)).ToArray() is { Length: > 0 } blocked)
        {
            foreach (var (end, _) in blocked)
            {
                stays.Add((now[end]!, "something else is in its old slot now"));
                goals.Remove(end);
            }
        }

        return (goals, stays, now.NotNow ?? (goals.Count > 0 ? null : stays.Count > 0 ? "None of it can go back." : "Stacks that were put together can't be split again."));
    }

    /// <summary>Returns why it ended early, or null. The change has what was really done.</summary>
    private async Task<string?> RunAsync(IReadOnlyList<Move> moves, Change change, CancellationToken ct, bool isPuttingBack = false)
    {
        string? stopped = null;
        foreach (var move in moves)
        {
            if (ct.IsCancellationRequested)
            {
                stopped = "The player stopped it.";
                break;
            }

            var expected = new Dictionary<Spot, Stack> { [move.From] = move.Item };
            if (move.Other is not null)
                expected[move.To] = move.Other;
            Arranger.Apply(expected, move);
            try
            {
                stopped = await bags.MoveAsync(move, CancellationToken.None).ConfigureAwait(false)
                    ?? await SettleAsync(now => now[move.From] == expected.GetValueOrDefault(move.From) && now[move.To] == expected[move.To]).ConfigureAwait(false);
            }
            catch (TimeoutException)
            {
                stopped = "The game didn't answer. It may be loading.";
            }

            if (stopped is not null)
                break;
            handles.Follow(move);
            change.Add(move);
        }

        if (change.Moves > 0)
        {
            change.After = await bags.ReadAsync(CancellationToken.None).ConfigureAwait(false) ?? change.After;
            if (!isPuttingBack)
                Remember(change);
        }

        return stopped;
    }

    private void Remember(Change change)
    {
        lock (changes)
        {
            changes.AddFirst(change);
            if (changes.Count > Remembered)
                changes.RemoveLast();
        }
    }

    /// <summary>Waits until the game confirmed a move. Returns the problem when the bags don't show it.</summary>
    private async Task<string?> SettleAsync(Func<BagsNow, bool> isDone)
    {
        var end = DateTime.UtcNow + Patience;
        while (true)
        {
            if (await bags.ReadAsync(CancellationToken.None).ConfigureAwait(false) is { IsSettled: true } now && isDone(now))
                return null;
            if (DateTime.UtcNow > end)
                return "The bags changed in the meantime, or the game refused a move.";
            await Pause(CancellationToken.None).ConfigureAwait(false);
        }
    }

    /// <summary>Waits for the game's own sorting, and keeps the names of the items up to date.</summary>
    private async Task<BagsNow?> ReadAsync(CancellationToken ct)
    {
        var end = DateTime.UtcNow + Patience;
        while (true)
        {
            var now = await bags.ReadAsync(ct).ConfigureAwait(false);
            if (now is null || now.IsSettled || DateTime.UtcNow > end)
            {
                if (now is not null)
                    handles.Refresh(now);
                return now;
            }

            await Pause(ct).ConfigureAwait(false);
        }
    }

    private Dictionary<string, Spot> Find(IEnumerable<string> names)
    {
        var found = names.Distinct().ToDictionary(name => name, handles.Find);
        var unknown = found.Where(one => one.Value is null).Select(one => one.Key).Take(10).ToArray();
        return unknown.Length == 0
            ? found.ToDictionary(one => one.Key, one => one.Value!.Value)
            : throw new ArgumentException($"Nothing was moved. These aren't in the bags, or changed since you looked: {string.Join(", ", unknown)}. Look at the inventory again and use the names from there.");
    }

    private async Task<T> AloneAsync<T>(Func<Task<T>> work, CancellationToken ct)
    {
        await busy.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            return await work().ConfigureAwait(false);
        }
        finally
        {
            busy.Release();
        }
    }
}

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

    /// <summary>What the game's files say about an item, or null when there is none with this number.</summary>
    ItemKind? FindKind(uint id) => null;

    /// <summary>What of this the character can't wear as this job, because of their race, their gender, their level or their Grand Company.</summary>
    Task<IReadOnlySet<uint>> FindUnwearableAsync(IReadOnlyList<ItemKind> asked, Job job, CancellationToken ct) => Task.FromResult<IReadOnlySet<uint>>(new HashSet<uint>());

    /// <summary>What is in them now, or null when no character is in the world.</summary>
    Task<BagsNow?> ReadAsync(CancellationToken ct);

    /// <summary>What the player keeps elsewhere, as the game remembers it. Null when that isn't known.</summary>
    Task<Storage?> ReadStorageAsync(CancellationToken ct) => Task.FromResult<Storage?>(null);

    /// <summary>Asks the game for one move. Returns why not, or null when the game took it.</summary>
    Task<string?> MoveAsync(Move move, CancellationToken ct);

    /// <summary>Puts one piece on. What was worn there goes where the new one was. Returns why not, or null when the game took it.</summary>
    Task<string?> EquipAsync(Choice choice, CancellationToken ct);

    /// <summary>Changes into a gear set of the player. Returns why not, or null when the game took it.</summary>
    Task<string?> EquipSetAsync(GearSet set, CancellationToken ct);

    /// <summary>Takes one piece off into an empty slot, to put back what was. Returns why not, or null when the game took it.</summary>
    Task<string?> TakeOffAsync(int slot, Spot to, CancellationToken ct);
}

/// <param name="Change">What was done, or null when nothing moved.</param>
/// <param name="Planned">How many moves it would have taken.</param>
/// <param name="Stopped">Why it ended early, for the player.</param>
public sealed record Organized(Change? Change, int Planned, string? Stopped, IReadOnlyList<(Stack Item, string Reason)> LeftOut);

/// <param name="Job">What the player is now.</param>
/// <param name="On">What was put on, with what came off for it.</param>
/// <param name="Ask">Pieces that could still be sold. Wearing them ends that, so the player decides first.</param>
/// <param name="Empty">Worn slots with nothing in them.</param>
public sealed record Dressed(
    Job Job, Wish? Wish, IReadOnlyList<(int Slot, Stack Item, Stack? Before)> On, IReadOnlyList<Choice> Ask, IReadOnlyList<string> Empty,
    IReadOnlyList<(Stack Item, string Reason)> LeftOut, Change? Change = null, string? Stopped = null);

/// <param name="Goals">What can go back to where it was.</param>
/// <param name="Worn">How many pieces can be put on again or come off.</param>
public sealed record WayBack(IReadOnlyDictionary<Spot, Spot> Goals, int Worn, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Problem)
{
    public int Count => Problem is null ? Goals.Count + Worn : 0;
}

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
/// <param name="store">Without it, changes are gone after a restart.</param>
public sealed class Organizer(IBags bags, ItemNotes? notes = null, ChangeStore? store = null)
{
    private const int RememberedPlans = 20;
    private const int RememberedChanges = 100;

    private readonly SemaphoreSlim busy = new(1);
    private readonly Handles handles = new();

    /// <summary>The newest first. Read from the disk when somebody first asks for one.</summary>
    private readonly Lazy<LinkedList<Change>> changes = new(() => new(store?.Load() ?? []));
    private readonly LinkedList<StoringPlan> plans = [];
    private (string Conversation, HashSet<string> Names) askedToBind = ("", []);

    /// <summary>What the player was asked about, or shown in a plan, and in answer to which message. A later message can say yes to it.</summary>
    private readonly Dictionary<string, string> asked = new(StringComparer.OrdinalIgnoreCase);

    public Job? FindJob(string name) => bags.FindJob(name);

    public ItemKind? FindKind(uint id) => bags.FindKind(id);

    public Task<IReadOnlySet<uint>> FindUnwearableAsync(IReadOnlyList<ItemKind> asked, Job job, CancellationToken ct) => bags.FindUnwearableAsync(asked, job, ct);

    public Task<Storage?> ReadStorageAsync(CancellationToken ct) => bags.ReadStorageAsync(ct);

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

    /// <summary>What the player last did with a button on a card, for the AI. It isn't in the chat.</summary>
    public (DateTimeOffset At, string What)? LastPress { get; private set; }

    public void Remember(StoringPlan plan)
    {
        lock (plans)
        {
            plans.AddFirst(plan);
            if (plans.Count > RememberedPlans)
                plans.RemoveLast();
        }
    }

    public StoringPlan? FindPlan(string id)
    {
        lock (plans)
            return plans.FirstOrDefault(plan => plan.Id == id);
    }

    /// <summary>Does what is lit on the card of a plan, and nothing else. Pressing the button is the player's yes.</summary>
    public async Task<Organized?> StoreAsync(StoringPlan plan, IReadOnlyList<string> ids, CancellationToken ct)
    {
        if (await LookAsync(ct).ConfigureAwait(false) is not { } look)
            return null;
        if (plan.FindProblem(look.Now, ids) is { } problem)
            return new Organized(null, 0, problem, []);
        Planned[] goes = [.. plan.FromChest.Where(one => ids.Contains(one.Id))], makesRoom = [.. plan.MakesRoom.Where(one => ids.Contains(one.Id))];
        var done = await OrganizeAsync(
            [([.. makesRoom.Select(one => one.Id)], new Group([], Place.Bags)), ([.. goes.Select(one => one.Id)], new Group([], plan.To))], false, false, new Said($"card {plan.Id}", HasAgreed: true), ct).ConfigureAwait(false);
        if (done?.Change is null)
            return done;
        plan.Change = done.Change;
        done.Change.Plan = plan.Id;
        store?.Save(done.Change);
        var left = plan.Goes.Where(one => !ids.Contains(one.Id)).Select(one => one.Item.ToString()).ToArray();
        LastPress = (DateTimeOffset.UtcNow, $"said yes on the card of the plan: {goes.Length} of its pieces went to the {plan.To.Describe()}"
            + (left.Length > 0 ? $", and they chose to leave {string.Join(", ", left)}" : "") + (done.Stopped is null ? "." : $". It ended early: {done.Stopped}"));
        return done;
    }

    /// <summary>The player's button on the card of a change.</summary>
    public async Task<(int Returned, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Stopped)?> PressPutBackAsync(Change change, CancellationToken ct)
    {
        var done = await PutBackAsync(change, ct).ConfigureAwait(false);
        if (change.IsPutBack && done is not null)
            LastPress = (DateTimeOffset.UtcNow, $"pressed \"Put it back\": {done.Value.Returned} things are back where they were.");
        return done;
    }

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
                return new Organized(null, 0, "Your bags are packed to the last slot. Free up one empty slot and it works.", leftOut);
            var change = new Change(now) { Asked = tidyRest ? null : found.Values.ToHashSet() };
            change.LeftOut = leftOut;
            var stopped = change.Stopped = await RunAsync([.. plan.Joins, .. moves], change, ct).ConfigureAwait(false);
            if (change.Moves > 0)
                Remember(change);
            return new Organized(change.Moves == 0 ? null : change, plan.Joins.Count + moves.Count, stopped, leftOut);
        },
        ct);

    /// <summary>The last change that can still be put back, or the one with this number.</summary>
    public Change? FindChange(string? id)
    {
        lock (changes)
            return changes.Value.FirstOrDefault(change => id is null ? !change.IsPutBack : change.Id == id);
    }

    /// <summary>What the player's yes to a plan did, also when the plan itself is gone.</summary>
    public Change? FindChangeOf(string plan)
    {
        lock (changes)
            return changes.Value.FirstOrDefault(change => change.Plan == plan);
    }

    /// <summary>What of a change still lies where we left it, and can go back.</summary>
    public async Task<WayBack?> FindWayBackAsync(Change change, CancellationToken ct) => await bags.ReadAsync(ct).ConfigureAwait(false) is { } now ? FindWayBack(now, change) : null;

    public Task<(int Returned, IReadOnlyList<(Stack Item, string Reason)> Stays, string? Stopped)?> PutBackAsync(Change change, CancellationToken ct) =>
        AloneAsync<(int, IReadOnlyList<(Stack, string)>, string?)?>(
            async () =>
            {
                if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                    return null;
                var way = FindWayBack(now, change);
                if (way.Problem is not null)
                    return (0, way.Stays, way.Problem);

                // First what was worn, and then the rest from where that leaves it. That can make the room for what is still worn, so it goes around again.
                string? stopped = null;
                IReadOnlyList<(Stack, string)> stays = way.Stays;
                var rest = change.Copy();
                for (var (round, left) = (0, int.MaxValue); round < 4 && stopped is null && way.Count > 0 && way.Count < left; round++)
                {
                    left = way.Count;
                    IReadOnlyList<(Stack, string)> refused = [];
                    if (way.Worn > 0)
                    {
                        if (round == 0 && (await WearAgainAsync(new Paper(now), now, rest.Copy(), null, ct).ConfigureAwait(false)).Stopped is { } problem)
                            return (0, way.Stays, problem);
                        (stopped, refused) = await WearAgainAsync(bags, now, rest, handles, ct).ConfigureAwait(false);
                        now = await ReadAsync(CancellationToken.None).ConfigureAwait(false) ?? now;
                        way = FindWayBack(now, rest);
                    }

                    if (stopped is null && way.Goals.Count > 0)
                    {
                        if (Planner.Plan(now, way.Goals) is not { } moves)
                            return (CountReturned(change, now), way.Stays, "Your bags are packed to the last slot. Free up one empty slot and it works.");
                        stopped = await RunAsync(moves, rest, ct).ConfigureAwait(false);
                        now = await ReadAsync(CancellationToken.None).ConfigureAwait(false) ?? now;
                        way = FindWayBack(now, rest);
                    }

                    stays = [.. way.Stays, .. way.Worn > 0 ? refused : []];
                }

                change.IsPutBack = stopped is null;
                if (change.IsPutBack)
                    store?.Save(change);
                var after = await bags.ReadAsync(CancellationToken.None).ConfigureAwait(false);
                return (after is null ? 0 : CountReturned(change, after), stays, stopped);
            },
            ct);

    private static int CountReturned(Change change, BagsNow now) => change.Moved.Count(one => one.Item.IsStill(now[one.Start]));

    /// <summary>Puts on again what was worn before a change, and takes off what filled an empty slot.</summary>
    private async Task<(string? Stopped, IReadOnlyList<(Stack Item, string Reason)> Stays)> WearAgainAsync(IBags on, BagsNow now, Change change, Handles? names, CancellationToken ct)
    {
        var dresser = new Dresser(on, now, isDone => SettleAsync(on, isDone), change.Moved.Where(one => one.End.Place.IsArmoury() && !one.Start.Place.IsArmoury() && one.Start.Place != Place.Worn).Select(one => one.End).ToArray(), (shifts, after) =>
        {
            names?.Follow(shifts, after);
            change.Add(shifts);
        }, ct);
        var before = change.Before;
        var job = before.Wearer.Job;
        var worn = before.Stacks.Where(stack => stack.Key.Place == Place.Worn).ToArray();
        // Their gear set is the quickest way, when it was exactly that.
        var set = now.Sets.FirstOrDefault(set => set.Index >= 0 && set.Job == job.Id && Outfit.FindSetPieces(before, set, spot => spot.Place == Place.Worn) is { Missing.Count: 0 } found && found.Pieces.Count == worn.Length);

        // What filled an empty slot comes off first, because it may have no room later. The soul crystal only can when their class holds
        // the weapon, so it may have to wait for the old one. Then the rest goes on.
        var isHeldByClass = now[new(Place.Worn, Outfit.MainHand)]?.Kind is { } weapon && weapon.Jobs.Contains(weapon.WeaponClass);
        var stopped = await TakeOffAsync(one => isHeldByClass || one.End.Index != Outfit.SoulCrystal).ConfigureAwait(false);
        if (!isHeldByClass && before[new(Place.Worn, Outfit.SoulCrystal)] is null && now.Wearer.Job.Id != job.Id && now.Wearer.Job.Class == job.Class)
            stopped ??= await WearAsync(slot => slot == Outfit.MainHand, []).ConfigureAwait(false) ?? await TakeOffAsync(_ => true).ConfigureAwait(false);
        return (stopped ?? await WearAsync(_ => true, set is null ? [] : [set]).ConfigureAwait(false) ?? await TakeOffAsync(_ => true).ConfigureAwait(false), dresser.LeftOut);

        Task<string?> WearAsync(Func<int, bool> isIt, IReadOnlyList<GearSet> sets) => dresser.WearAsync(new Wish(job, worn.Where(stack => isIt(stack.Key.Index))
            .Select(stack => (Slot: stack.Key.Index, change.FindEnd(stack.Key).End, Item: stack.Value)).Where(one => one.Item.IsStill(dresser.Now[one.End])).ToDictionary(one => one.Slot, one => one.End)) { Sets = sets });

        async Task<string?> TakeOffAsync(Func<(Spot Start, Spot End, Stack Item), bool> isIt)
        {
            foreach (var (start, end, item) in change.Moved.Where(one => one.End.Place == Place.Worn && before[one.End] is null && isIt(one)).OrderBy(one => one.End.Index == Outfit.SoulCrystal).ToArray())
            {
                var free = dresser.Now.SpotsOf(item.Kind.Armoury ?? Place.Bags).Concat(dresser.Now.SpotsOf(Place.Bags)).Prepend(start)
                    .Where(spot => Rules.FindTakeOffProblem(dresser.Now, end.Index, spot) is null).Select(spot => (Spot?)spot).FirstOrDefault();
                if (free is null)
                    dresser.LeftOut.Add((item, "there is no free slot to take it off into"));
                else if (free is { } to && await dresser.TakeOffAsync(end.Index, to).ConfigureAwait(false) is { } problem)
                    return problem;
            }

            return null;
        }
    }

    /// <param name="choose">Picks the outfit, without the pieces that the player has to be asked about.</param>
    /// <param name="findSpares">Gear that can make room in the armoury chest.</param>
    /// <param name="playerAgreed">The AI says that the player wants to wear what could still be sold. It only counts in a later message than the one we asked in.</param>
    /// <param name="conversation">Differs for every message of the player.</param>
    public Task<Dressed?> DressAsync(
        Func<BagsNow, Func<string, Spot>, IReadOnlySet<Spot>, Wish> choose, Func<BagsNow, Job, IEnumerable<Spot>> findSpares, bool playerAgreed, string conversation, CancellationToken ct) => AloneAsync(
        async () =>
        {
            if (await ReadAsync(ct).ConfigureAwait(false) is not { } now)
                return null;
            if (Rules.FindDressProblem(now) is { } reason)
                return new Dressed(now.Wearer.Job, null, [], [], [], [], null, reason);

            var agreed = playerAgreed && conversation != askedToBind.Conversation ? askedToBind.Names : [];
            var wish = choose(now, FindOne, new HashSet<Spot>());
            List<Choice> ask = [];
            while (wish.Pieces.Where(piece => piece.Value.Place != Place.Worn && now[piece.Value]!.IsSellable && !agreed.Contains(handles[piece.Value])).ToArray() is { Length: > 0 } sellable)
            {
                ask.AddRange(sellable.Select(piece => new Choice(piece.Key, piece.Value, now[piece.Value]!)));
                wish = choose(now, FindOne, ask.Select(choice => choice.From).ToHashSet());
            }

            // Asking again starts over, so a "yes" is always about the last question.
            askedToBind = (conversation, [.. ask.Select(choice => handles[choice.From])]);
            // Without the weapon there is no job to wear the rest with.
            if (wish.Job.Id != now.Wearer.Job.Id && ask.Any(choice => choice.Slot == Outfit.MainHand))
                return new Dressed(now.Wearer.Job, wish, [], ask, [], []);

            var spares = findSpares(now, wish.Job).Where(spot => !wish.Pieces.Values.Contains(spot)).ToArray();
            var paper = new Paper(now);
            if (await new Dresser(paper, now, isDone => SettleAsync(paper, isDone), spares).WearAsync(wish).ConfigureAwait(false) is { } problem)
                return new Dressed(now.Wearer.Job, wish, [], ask, [], [], null, problem);

            var change = new Change(now);
            var dresser = new Dresser(bags, now, isDone => SettleAsync(bags, isDone), spares, (shifts, after) =>
            {
                handles.Follow(shifts, after);
                change.Add(shifts);
            }, ct);
            var stopped = change.Stopped = await dresser.WearAsync(wish).ConfigureAwait(false);
            change.LeftOut = dresser.LeftOut;
            now = dresser.Now;
            var hasChanged = change.Moved.Any();
            if (hasChanged)
                Remember(change);
            return new Dressed(now.Wearer.Job, wish, dresser.On, ask,
                [.. Outfit.SlotNames.Where(slot => now[new Spot(Place.Worn, slot.Key)] is null && ask.All(choice => choice.Slot != slot.Key)
                    && !now.Stacks.Any(worn => worn.Key.Place == Place.Worn && worn.Value.Kind.Blocks.Contains(slot.Key))).Select(slot => slot.Value)],
                dresser.LeftOut, hasChanged ? change : null, stopped);
        },
        ct);

    private static WayBack FindWayBack(BagsNow now, Change change)
    {
        if (change.IsPutBack)
            return new(new Dictionary<Spot, Spot>(), 0, [], "It's all back already.");
        if (change.Before.Character != now.Character)
            return new(new Dictionary<Spot, Spot>(), 0, [], "This was on another character. Switch to them to put it back.");
        var goals = new Dictionary<Spot, Spot>();
        var worn = new HashSet<Spot>();
        var stays = new List<(Stack, string)>();
        foreach (var (start, end, item) in change.Moved)
        {
            var isWorn = start.Place == Place.Worn || end.Place == Place.Worn;
            var problem = !item.IsStill(now[end]) ? "it isn't where it was left anymore"
                : !now.Has(start) ? "its old place can't be used right now"
                : isWorn ? null : Rules.FindProblem(now, item, end.Place, start.Place);
            if (problem is not null)
                stays.Add((item, problem));
            else if (isWorn)
                worn.Add(end);
            else
                goals[end] = start;
        }

        // When something else lies in an old slot by now, that item stays, and then maybe another one has to.
        while (goals.Where(goal => now[goal.Value] is not null && !goals.ContainsKey(goal.Value) && !worn.Contains(goal.Value)).ToArray() is { Length: > 0 } blocked)
        {
            foreach (var (end, _) in blocked)
            {
                stays.Add((now[end]!, "something else is in its old slot now"));
                goals.Remove(end);
            }
        }

        return new(goals, worn.Count, stays, (worn.Count > 0 ? Rules.FindDressProblem(now) : now.NotNow)
            ?? (goals.Count + worn.Count > 0 ? null : stays.Count > 0 ? "None of it can go back." : "Stacks that were put together can't be split again."));
    }

    /// <summary>Returns why it ended early, or null. The change has what was really done.</summary>
    private async Task<string?> RunAsync(IReadOnlyList<Move> moves, Change change, CancellationToken ct)
    {
        string? stopped = null;
        foreach (var move in moves)
        {
            if (ct.IsCancellationRequested)
            {
                stopped = "You stopped it.";
                break;
            }

            var expected = new Dictionary<Spot, Stack> { [move.From] = move.Item };
            if (move.Other is not null)
                expected[move.To] = move.Other;
            Arranger.Apply(expected, move);
            try
            {
                stopped = await bags.MoveAsync(move, CancellationToken.None).ConfigureAwait(false)
                    ?? (await SettleAsync(bags, now => now[move.From] == expected.GetValueOrDefault(move.From) && now[move.To] == expected[move.To]).ConfigureAwait(false)).Problem;
            }
            catch (TimeoutException)
            {
                stopped = "The game went quiet, probably loading. Give it a moment and try again.";
            }

            if (stopped is not null)
                break;
            handles.Follow(move);
            change.Add(move);
        }

        return stopped;
    }

    private void Remember(Change change)
    {
        lock (changes)
        {
            changes.Value.AddFirst(change);
            store?.Save(change);
            if (changes.Value.Count > RememberedChanges)
            {
                store?.Delete(changes.Value.Last!.Value);
                changes.Value.RemoveLast();
            }
        }
    }

    /// <summary>Waits until the game confirmed a move. Returns the problem when the bags don't show it.</summary>
    private async Task<(BagsNow? Now, string? Problem)> SettleAsync(IBags on, Func<BagsNow, bool> isDone)
    {
        var end = DateTime.UtcNow + Patience;
        while (true)
        {
            var now = await on.ReadAsync(CancellationToken.None).ConfigureAwait(false);
            if (now is { IsSettled: true } && isDone(now))
                return (now, null);
            if (DateTime.UtcNow > end || on is Paper)
                return (now, "The game didn't go along with the next one, so it ended there.");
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

    private Spot FindOne(string name) => Find([name])[name];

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

using System;
using System.Collections.Generic;
using AgentXiv.Game.Unlocks;

namespace AgentXiv.Game.Goals;

public enum ThingKind { Item, Job, Action, Mount, Minion, Emote }

/// <summary>Something that the game has a name and an icon for.</summary>
public sealed record GameThing(ThingKind Kind, uint Id, string Name, uint Icon);

/// <summary>An Allied Society, which players call a tribe.</summary>
/// <param name="Currency">What it pays with.</param>
public sealed record Society(uint Id, string Name, uint Icon, int HighestRank, uint Currency = 0);

/// <param name="Needs">The reputation from this rank to the next one.</param>
public sealed record SocietyRank(string Name, int Needs);

/// <summary>What the game counts for a goal.</summary>
public enum GoalKind { Item, Society, Level, Unlock, Achievement }

/// <param name="Id">The number of the item, the society, the job, or of what the quests open.</param>
/// <param name="Need">How many items, which rank or level, or how many steps were left on the day it was pinned.</param>
/// <param name="Picture">Its address on our page.</param>
/// <param name="Opens">For quests: what kind of thing they open.</param>
public sealed record GoalPart(GoalKind Kind, uint Id, string Name, long Need, string? Picture = null, UnlockKind? Opens = null);

/// <summary>Something the player wants.</summary>
/// <param name="Thing">What it is, when the game has a name for it. The goal is done when they have it.</param>
/// <param name="Today">What of the daily and weekly things brings them closer, from <see cref="OpenTasks.Sources"/>.</param>
/// <param name="How">What to do for it, in a sentence.</param>
public sealed record Goal(string Id, string Name, string? Picture, GameThing? Thing, IReadOnlyList<GoalPart> Parts, IReadOnlyList<string> Today, string? How, DateTimeOffset Since);

/// <summary>What only the running game knows about goals.</summary>
/// <param name="Character">Whose they are: the game's number for the character.</param>
/// <param name="Societies">The rank with each, and the reputation since that rank.</param>
/// <param name="Owned">Which of the things that were asked about they have or have learned.</param>
public sealed record Standings(ulong Character, IReadOnlyDictionary<uint, (int Rank, int Points)> Societies, IReadOnlySet<GameThing> Owned);

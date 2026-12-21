using System.Collections.Generic;

namespace AgentXiv.Game.Looks;

/// <param name="Color">Red, green and blue in one number, as on a web page.</param>
/// <param name="Items">What the player uses up for it. Any one of these will do.</param>
public sealed record Dye(uint Id, string Name, uint Color, IReadOnlyList<uint> Items);

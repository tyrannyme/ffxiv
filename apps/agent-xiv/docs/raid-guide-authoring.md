# Raid guide authoring workflow

Raid Mode is a reaction surface, not a conventional walkthrough. Its job is to put the one thing a
player needs to notice and do in front of them before they need it. A sparse guide is valid; an
exhaustive but badly prioritized guide is not.

## Artifact model

Guides use schema v3 from `lib/raid-mode/types.ts`:

- A guide contains ordered `prep`, `trash`, `boss`, and `note` sections.
- A section contains independent cards instead of a required mechanic checklist.
- `castBar` is required evidence-carrying presentation metadata whenever an included mechanic uses a
  real, player-visible cast as a useful reaction cue. Use the exact English cast name and cite its
  evidence. `alternateAbilityNames` records alternate exact casts that cue the same card, while
  `followupAbilityNames` records sequential casts. Never infer cast visibility from `castActionIds`;
  instant and uncast actions still have IDs.
- Cards are placed as `lead`, `support`, or `reference`.
- A boss section may contain only one lead card.
- Arena visuals are optional. Omitting an uncertain visual is preferable to drawing confident but
  incorrect geometry.
- Fact confidence and editorial confidence are separate. A fact can be verified while its inclusion
  or prominence remains AI-synthesized.
- Player-corrected cards are marked `sticky`. `preserveReviewedCards()` keeps them through later AI
  regeneration, including when the generated candidate omits the card or section.
- `tracking.mode` is `sequence`, `single-boss`, or `phased-single-boss`. Boss sections declare
  `watch.enterWhen` target/cast triggers; phased encounters additionally declare ordered phase
  triggers. Prefer stable game IDs, with normalized English names as a defensive fallback.
- Sequence guides may declare `watch.objectiveIndex`, the zero-based row in the game's Duty
  Information list. Use it only when the duty's objective order has been verified; it drives live
  completion display but does not replace target-triggered page changes.
- Target IDs are `BNpcName` row IDs read from the live object, not BossMod OIDs or BNpcBase IDs.
- Duty banners use the optional `DutyCatalogEntry.bannerImageId`, verified from
  `ContentFinderCondition.Image` on the same CFC row. The UI resolves a local CFC-keyed mirror and
  omits the image if the asset is absent; guide generation and tracking never depend on it.

## Live tracking contract

Tracking state is scoped to the character content ID and the bridge-provided duty run ID. A new,
incomplete run opens on Prep once. The first hard-target match for a later encounter advances the
guide once; losing target, retargeting an earlier boss, manual browsing, or remounting the UI must not
replay that transition. Single-boss duties use the same Prep-to-fight transition without a numbered
sequence. Phased single-boss duties keep one fight view and advance phase state from target or cast
triggers.

The bridge reads rendered Duty Information objectives, including their current/required counts and
completion state. This is authoritative for the progress rail. The first mapped incomplete objective
is the HUD's current objective; target/cast triggers remain authoritative for one-time guide
navigation so objective updates cannot yank a player away from a manually selected page.

Do not assume every content type supplies objective rows. A live test in The Navel (Hard), CFC 60,
returned an empty objective list for the entire trial. The encounter was observable through Titan
(`BNpcName` 1801) and its targetable heart phase, Titan's Heart (`BNpcName` 1802). Trial completion
therefore depends on the bridge duty-complete event, while entry and phase changes depend on target or
cast triggers. Author all targetable phase actors as aliases/phase triggers for a single encounter;
do not turn them into a dungeon-style boss sequence.

An unknown live CFC must still become Raid Mode's current duty. Its CFC ID and in-game name are enough
to create a sparse live catalog identity and show the no-guide/generation state; pre-authoring a full
catalog row is not a prerequisite for following the player into new content.

Spoiler discovery is separate from run progress. Historical instance completion reveals the entire
duty guide for that character. Unlocking a duty does not. In a first-time live run, only encounters
already observed by the watcher are named; an explicit in-page reveal persists per character.

## Research pass

Build the advice from what experienced players have published. Asking one is useful validation, but is
not a prerequisite.

1. Establish identity from game data: duty ID, territory IDs, boss IDs, action IDs, and arena bounds.
2. Read at least two independent mechanic guides when available. Prefer sources that explain the
   visual tell and the action, not only the cast list.
3. Search specifically for trash pulls, crowd control, role-specific traps, common deaths, and
   community corrections. Conventional boss guides often omit these.
4. Use encounter code or structured game data to verify action IDs, shapes, sequence, and arena
   dimensions. Code establishes facts; it does not decide what deserves the lead card.
5. Record conflicts. Do not silently turn “usually alternates” into “always alternates,” or “the mob
   can be stunned while idle” into “stun interrupts this cast.”

## Editorial pass

Rank candidate advice by:

1. Consequence of missing it.
2. How quickly the player must react.
3. How surprising or visually ambiguous the tell is.
4. How often it matters during the encounter.
5. How many roles benefit.

The highest-value item becomes the lead card. Support cards are included only when they materially
change a player's action. Self-explanatory, low-consequence mechanics belong in reference or may be
omitted entirely. Raid Mode does not need to prove that its research was exhaustive.

Write the visible card in this order:

- `mechanicName` or `when`: the recognizable in-game event.
- `see`: the visual trigger.
- `command`: one direct action, front-loaded with a verb.
- `detail`: the nuance that prevents the short command from becoming misleading.

When an actual visible cast is reaction-relevant, `castBar.abilityName` is mandatory. Use the exact
English cast text, cite the evidence in `castBar.sourceIds`, and list other exact casts that can cue
the same card in `castBar.alternateAbilityNames`. If visibility is uncertain, omit `castBar` and leave
the mechanic name as plain text. Put sequential casts in `castBar.followupAbilityNames`. Instant
actions, uncast actions, phase labels, and mechanics whose useful cue is something else also stay
plain. Cast bars are static recognition aids, not simulated live progress.

### Cast-bar audit

The current authored catalog was audited against the English `Action` sheet's `Cast100ms` field and
BossMod revision `9892d815b520f0f9501ac4fee2d3241b7d13e31d`. A positive cast time verifies that an
action is cast, but the card still needs practitioner evidence or encounter-code context showing that
the cast is a useful player cue.

| Guide | Cards with cast-bar treatment |
| --- | --- |
| Origenics | Venomspill; Initialize Androids / Initialize Turrets; Surge; Hard Stomp; Psychokinesis; Electrolance → Psychokinesis; Extrasensory Field |
| The Vault | Hyperdimensional Slash → Faith Unmoving; Dimensional Collapse; Holy Chain; White Knight's Tour / Black Knight's Tour |
| The Navel (Hard) | Landslide; Geocrush; Granite Sepulchre |
| Deltascape V1.0 | the Classical Elements → Downburst; Breath Wing; Charybdis → Roar; Twin Bolt |
| The Labyrinth of the Ancients | Ecliptic Meteor; Ancient Flare |

Important plain-text exceptions are intentional. Shining Blade, Execution, Mountain Buster, Earthen
Fury, and Flash Freeze have no cast. Titan's Bomb Boulders card remains keyed to spawn order rather
than a selected boulder's `Burst` cast, and phase/add labels such as Titan's Heart and Holy Flames are
not ability casts. Re-audit when a card's reaction cue changes; do not copy the presentation merely
because a related action somewhere in the mechanic has a cast time.

On the fight surface, `command` is the callout. Prefer 52 characters or fewer and no more than two
short clauses; move qualifications into `detail`. The primary surface hides `detail` behind “More
guidance” and docks support commands below the lead. This is an editorial target, not a schema limit:
generated guides remain valid when a mechanic cannot be shortened safely.

## Geometry gate

Do not publish an arena visual until all of these are explicit:

- Which edge is north or the boss-facing edge.
- Where the player enters or normally stands.
- Whether source coordinates use X/Z, screen horizontal/vertical, or a rotated local frame.
- The orientation of every lane, wall, knockback, and sequential path relative to that frame.

Compare the draft against an encounter video or screenshot when the structured source does not make
orientation obvious. If the check fails, ship the text-and-icon card without a diagram.

## Review and regeneration

Automated validation checks schema shape, source references, command length, and stable IDs. A browser
review checks hierarchy at desktop and narrow widths. Player feedback can then change both facts and
editorial priority. Mark corrected cards `player-reviewed` and `sticky`; future agents may add new
cards around them but must not overwrite them implicitly.

For duties without an authored guide, a runtime agent follows the same two-pass process and publishes
an `unreviewed` artifact. The UI should display only cards that clear the agent's confidence threshold,
while retaining source and trust metadata for later review.

## Adding a guide

1. `pnpm guides:missing` lists the catalog duties without a guide.
2. `pnpm guides:packet --cfc <id>` collects the duty's identity, route, boss names, and cast data from
   the reference checkouts in the repository's `.repos/` (see the root `scripts/` folder).
3. Write the guide in `lib/raid-mode/guides/<slug>.ts` and the evidence behind it in
   `docs/raid-guides/<slug>.md`, in your own words, with a link to every source.
4. `pnpm guides:registry` adds it to the generated registry, then `pnpm guides:validate` checks it.

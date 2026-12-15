---
name: ffxiv-gearing
description: >
  Use when answering FFXIV questions about equipment, item level, BiS, stat priorities,
  materia, melds, relic weapons, gear progression, Savage loot and books, tomestone
  gear, augmenting/upgrading gear, alliance-raid catch-up, glamour-versus-equipped
  gear, or combat/crafting/gathering gearsets. Provides FFXIV-specific facts and
  current Dawntrail relic context; it complements ffxiv-terminology.
---

# FFXIV gearing

Gearing is specific to the job, level, patch, encounter, and goal. A set that is
best for damage may be wrong for a required GCD tier, healing MP comfort, a synced
duty, crafting reliability, gathering breakpoints, or glamour.

## Core equipment facts

| Concept                    | Meaning                                                                                                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Item level (iLvl)          | A coarse measure of an item's attribute budget. It is useful for entry requirements and baseline strength, but it does not decide the best set by itself.                                     |
| Average item level         | The equipped-set average used by many duties. The main-hand weapon counts twice when no off-hand/shield is equipped.                                                                          |
| Main stat                  | The job's primary offensive attribute (for example Strength, Dexterity, Intelligence, or Mind). At comparable endgame iLvl, it dominates broad performance.                                   |
| Vitality                   | Raises maximum HP for combat jobs. Comparable combat gear normally carries the expected Vitality for its iLvl and role.                                                                       |
| Substats                   | Critical Hit, Direct Hit, Determination, Skill/Spell Speed, Tenacity, and Piety. Their value depends on job, encounter, and chosen GCD/MP plan.                                               |
| Weapon damage              | A major contributor to combat output. A weapon upgrade is usually disproportionately valuable, while still respecting job-specific stat and speed needs.                                      |
| HQ versus NQ               | At the same iLvl, high-quality crafted combat gear has the full expected stats; normal-quality crafted gear has a material stat penalty. This distinction matters for level-cap crafted gear. |
| Unique / Unique Untradable | A `Unique` item cannot be equipped twice. `Untradable` only concerns trade, not its usefulness or ability to glamour it.                                                                      |

At a given iLvl, comparable gear for the same job has broadly comparable main stat
and Vitality. The meaningful differences are usually substats, materia slots,
upgrade state, availability, and special rules such as relic customization.

## Combat stat vocabulary

| Stat                      | Practical meaning                                                                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critical Hit              | Raises both critical-hit chance and critical-hit damage.                                                                                            |
| Direct Hit                | Raises the chance of a damage-only direct hit; it does not improve healing.                                                                         |
| Determination             | A steady multiplier to outgoing damage and healing.                                                                                                 |
| Skill Speed / Spell Speed | Changes weaponskill or spell recast/cast behavior and affects certain damage-over-time effects. The desirable amount is job- and rotation-specific. |
| Tenacity                  | Tank-only offensive/defensive stat.                                                                                                                 |
| Piety                     | Healer-only MP stat; enough for the encounter and playstyle is valuable, excess can displace more output.                                           |

There is no universal substat ranking. “Crit is best” is only a useful default when
the current job guide and intended GCD tier agree; it is not a substitute for a
job- and encounter-specific set.

## What players mean by BiS

**BiS** means a best-in-slot _set under stated assumptions_, not a permanent single
answer. Name the missing assumption instead of treating two incompatible sets as a
contradiction:

- **Patch BiS:** current raid-tier maximum-output set.
- **Progression BiS:** permits more survivability, Piety, or a different speed tier.
- **Encounter/duty BiS:** optimized for a specific fight, especially an old Ultimate
  with item-level sync.
- **Budget / catch-up set:** reaches a practical performance target before raid drops.
- **Comfort set:** deliberately tunes speed, MP, mitigation, crafting CP, or gathering
  perception instead of chasing a spreadsheet maximum.

An Etro or XIVGear link is a specific proposed set, not a general item rule. Its
job, patch, food, potion, materia, and duty assumptions are part of the answer.

Current patch BiS is almost always a **mix** of Savage pieces and augmented
tomestone pieces chosen by substat—not a full set from one source.

## How gear is obtained

Combat progression draws from several overlapping sources each half-tier:

| Source                        | Role                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------- |
| Leveling / dungeon / artifact | Reach level cap and early entry iLvl                                         |
| HQ crafted                    | Tier baseline; pentameldable for early prog                                  |
| Extreme weapons               | Easy weapon step above crafted                                               |
| Normal raid tokens            | Crafted-band armor; feeds tomestone weapons                                  |
| Uncapped tomestones           | Soft catch-up without a weekly earn cap                                      |
| Capped tomestones             | Main non-Savage power; later **augmentable**                                 |
| Alliance raid                 | Catch-up gear at non-augmented tome iLvl; weekly **coin** buys augment items |
| Savage                        | Coffers + books for top armor/weapons; early source of upgrade items         |
| Relic / ultimate weapons      | Long-form or prestige weapon tracks                                          |

These sources overlap intentionally. Read `references/progression-and-loot.md` for
Savage weekly rules, books versus coffers, augmentation, and alliance-raid
catch-up—including the common confusion that alliance-raid _armor_ itself is not
what gets augmented.

Crafting and gathering gear use their own stat systems and breakpoints. Craftsmanship
and Control affect craft difficulty/quality; CP is the crafting resource. Gathering,
Perception, and GP govern gathering actions and collectability/yield thresholds.
Their meld plans are target-stat plans, not combat stat priorities.

## Savage loot in brief

While a Savage tier is current:

- Each floor awards one **book** per character per week (inventory, not a roll).
- Coffers contain job-transforming equipment coffers and sometimes upgrade items;
  lucky players may win multiple rolls on one clear.
- Chest/coffer fullness depends on how many party members already cleared that
  floor this week: full loot if none, reduced if 1–4, none if 5+ (book still drops).
- Entering a higher floor forfeits lower-floor rewards for the week.
- Books buy the same gear and upgrade items that drop; floor-4 books can convert
  into earlier books of the same tier.

PF terms like “2 chest,” “0 chest,” and “book run” are covered in
`ffxiv-terminology`; the mechanical detail is in `references/progression-and-loot.md`.

## Augments and alliance-raid catch-up

**Augmenting** upgrades a capped-tomestone piece with a solvent/ester (weapon),
twine (armor), or glaze (accessory): +10 iLvl and dyeable. Early in a tier those
upgrade items drop from Savage (and books); after the odd-patch alliance raid,
weekly raid **coins** (and usually Hunt vendors) sell armor/accessory upgrades so
non-raiders can reach Savage-band tomestone gear. Weapon upgrades stay Savage-gated
longer.

Alliance-raid **gear drops** are catch-up pieces at non-augmented tomestone iLvl.
They are not augmented with twine/glaze. The raid’s value for augmentation is the
coin → upgrade-item exchange for **tomestone** gear.

## Materia, sync, and appearance

- A normal meld uses a listed materia slot. Eligible crafted gear can accept advanced
  (forbidden/over-)melds until it has five total materia; the extra melds have a
  chance to fail.
- Materia has a per-stat cap. A meld that would exceed the cap contributes only the
  amount still available; a displayed cap makes further of that stat ineffective.
- Item-level sync caps item stats and disables materia. For synced content, the
  relevant question is the item's stats at the sync, not merely its unsynced iLvl.
- Visible appearance is not proof of what is equipped: glamour, replicas, weapon
  skins, and plates can all make a character look unlike their actual gear.

## References

- `references/progression-and-loot.md` — Savage loot, books, tomestones, augments,
  alliance-raid catch-up, and the patch gearing ladder
- `references/gear-systems.md` — equipment budgets, melding, sync, and glamour
- `references/relic-weapons.md` — relic-series context and Dawntrail Phantom stages

## Boundaries with terminology

Use `ffxiv-terminology` for player shorthand, raid/PF language, content codes, and
community terms. This skill supplies the equipment mechanics and progression facts
those terms often rely on.

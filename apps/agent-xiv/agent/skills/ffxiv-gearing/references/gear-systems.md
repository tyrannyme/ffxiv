# Equipment systems

For Savage weekly loot, books, tomestone augmentation, and alliance-raid catch-up,
read `progression-and-loot.md` beside this file. This document covers how equipped
items behave once obtained.

## Item level is a gate and a budget, not a verdict

Item level governs many queue requirements and gives a useful first comparison, but
it compresses several decisions into one number. At a comparable iLvl and role,
main stat and Vitality are generally aligned; substats, materia slots, weapon damage,
and upgrade state decide the remaining trade-offs.

Average iLvl gives the main-hand weapon double weight when the job has no separate
off-hand or shield. This makes a weapon upgrade useful for clearing an entry gate as
well as for its combat value. It does not establish that every other slot should be
chosen by iLvl alone.

For crafted gear, **HQ matters**. At the same stated iLvl, normal-quality crafted
items carry a substantial stat penalty relative to HQ crafted gear and equivalent
uncommon/rare gear. Do not compare an NQ crafted listing to an HQ set as if their
stats were interchangeable.

## Combat-set trade-offs

The largest broad gains come from appropriate level-cap gear, weapon damage, main
stat, and relevant upgrades. Substats tune that baseline. A target GCD can make an
otherwise lower substat total correct for a particular job; Piety and Tenacity are
deliberate MP, safety, and output trade-offs whose useful amount varies by encounter
and group. A synced duty changes the comparison because the sync applies before the
player experiences the item's stats.

Current job guides and set planners encode these job-specific breakpoints. Their
conclusions should not be generalized from one job, fight, or patch to another.

## Materia and advanced melding

Materia adds one substat subject to the item's cap. A full cap is a hard stop: the
remaining value of that materia is zero, even if the game permits attaching it.

**Advanced melding** (also called forbidden melding or pentamelding) permits extra
materia on eligible crafted items, up to five materia total. The additional melds
are probabilistic, and NPC Materia Menders do not perform them. The grade rules
also matter: the highest contemporary grades are restricted to the earliest advanced
slot, so later slots require the corresponding lower grade.

Pentamelding is most consequential during early raid progression and for demanding
crafting or gathering thresholds. It is rarely a prerequisite for ordinary casual
content. A player can extract materia from fully spiritbound gear without destroying
the equipment; that is distinct from removing a specific meld with an item.

## Item-level sync and older content

When a duty syncs item level, the game caps the item's attributes to the duty's
limit and deactivates materia. An overgeared modern item can therefore lose the very
stats that make it look strong on its tooltip. Gear intentionally near the sync cap,
with favorable native substats, can be better for an old Ultimate or other tightly
synced content than a much higher-iLvl replacement.

This is why a duty-specific historical BiS is neither obsolete nor interchangeable
with current endgame BiS. The same logic applies to food, stat caps, and relics with
customizable secondary stats.

## Equipment, glamour, and the dresser

An equipped item and a character's visible appearance are separate layers. Glamours,
replica gear, Fashion Accessories, weapon skins, and Glamour Plates can cause a
visible slot to identify the look rather than the item supplying stats.

Putting an item into the Glamour Dresser consumes a glamour prism and requires 100%
durability. The conversion binds the item, removes its materia and most aetherial
bonuses, resets spiritbond, and preserves dyes. The item cannot be equipped while
stored. These are item-management facts, not a combat gearing conversion.

## Upgrade state matters as much as the base piece

Two items with the same set name can differ by ten item levels once one is
augmented. When comparing “Quetzalli / Historia / Bygone Brass” (or the live
tomestone set) to Savage gear, ask whether the tomestone piece is already
augmented. Unaugmented tomestone gear is a step below Savage armor; augmented
tomestone gear shares that Savage armor band and competes on substats.

Crafted gear has a separate certificate-based “Augmented …” path. Do not confuse
it with raid twine/glaze/solvent upgrades.

## Current-data sources

Use the Lodestone and patch notes for changes to rules and content; the item database
and a source database for exact items and acquisition; The Balance for maintained
job guides; Etro or XIVGear for a shareable, fully specified set. Etro focuses on
current endgame job BiS, while XIVGear is commonly used for duty-specific sets and
its full links record derived stats as well as selected equipment and materia. For
live set names and iLvl tables, prefer the Console Games Wiki level-cap gear guide
over memorized tier brands.

Research basis: [Item Level](https://ffxiv.consolegameswiki.com/wiki/Item_Level),
[Melding Materia](https://ffxiv.consolegameswiki.com/wiki/Melding_Materia),
[official glamour dresser guide](https://na.finalfantasyxiv.com/uiguide/fashion/equipment-glamours/fashion_dresser_how_to.html),
and [XIVGear API documentation](https://api.xivgear.app/docs/).

# The Tam–Tara Deepcroft

Research date: 2026-08-09

## Stable identity

| Field                    | Value                          | Evidence                                             |
| ------------------------ | ------------------------------ | ---------------------------------------------------- |
| Content Finder Condition | `2`                            | XIVAPI `ContentFinderCondition/2`                    |
| English duty name        | The Tam–Tara Deepcroft         | Current CFC row and Lodestone duty page              |
| Territory                | `1037`                         | Current CFC `TerritoryType`; current AutoDuty path   |
| Content type             | Dungeon, normal                | Current CFC `ContentType`                            |
| Required level           | `16` (sync `19`)               | Current CFC and Lodestone                            |
| Minimum item level       | None (`ItemLevelRequired = 0`) | Current CFC                                          |
| Banner                   | `112002`                       | `ContentFinderCondition.Image` on CFC 2              |
| Tracking                 | `sequence`                     | Three repeated altar encounters followed by Galvanth |

Verified `BNpcName` rows from the current English sheet (revision
`76998d66d140c7232ea13d753dc602d5d4dd3cbc`, XIVAPI version `c3f948214b90e498`):

| Encounter actor        | BNpcName row | Use                                                        |
| ---------------------- | ------------ | ---------------------------------------------------------- |
| Void Soulcounter       | `455`        | One section shared by all three identical altar encounters |
| Galvanth the Dominator | `73`         | Final encounter trigger                                    |
| Inconspicuous Imp      | `456`        | Mechanic identity only; not needed as an encounter trigger |

The current AutoDuty territory-1037 route independently retains three Void Soulcounter stops and a
final Galvanth stop. Because every Soulcounter has the same verified target identity, the guide uses
one reusable section rather than pretending the watcher can distinguish the first, second, and third
copies.

The current community-wiki Duty Information list is:

1. Cultist orbs destroyed: 0/4
2. Cultist Rosaries: 0/1
3. Sealed broken barriers: 0/1
4. Defeat Galvanth the Dominator: 0/1

No `objectiveIndex` was authored. These rows have not been observed through the live Agent Bridge,
and the first three objectives describe progression objects rather than clean encounter boundaries.

## Current-version mechanic findings

Current game data, the July 2026 community-wiki revision, and the current AutoDuty route match the
long-standing three-Soulcounter-plus-Galvanth structure. Older practitioner guides were retained only
where their claims also agree with those current sources.

| Claim                                                            | Player cue                               | Action                   | Consequence                                            | Evidence                                                       | Confidence         |
| ---------------------------------------------------------------- | ---------------------------------------- | ------------------------ | ------------------------------------------------------ | -------------------------------------------------------------- | ------------------ |
| Each Void Soulcounter opens with Enthunder, which can be stopped | `Enthunder` cast                         | Stun the cast            | Otherwise its auto-attacks gain added lightning damage | Current Action row 430; Console Games Wiki; FFXIV Pocket Guide | High, corroborated |
| Tethered Inconspicuous Imps shield Galvanth                      | Imp-to-boss tether and invulnerable hits | Kill tethered imps first | Boss remains invulnerable while any tethered imp lives | Console Games Wiki; Icy Veins; FFXIV Pocket Guide              | High, corroborated |
| Mind Blast is a point-blank cast that inflicts Paralysis         | `Mind Blast` cast on Galvanth            | Leave melee range        | Damage plus Paralysis can interrupt later actions      | Current Action row 362; Console Games Wiki; FFXIV Pocket Guide | High, corroborated |

Practitioner conflict: Thonky says to kill the other adds before the imps in later waves, while Icy
Veins, the Console Games Wiki, and FFXIV Pocket Guide prioritize imps. Both orders can complete the
fight, but only imps maintain Galvanth's invulnerability, so Raid Mode calls for imps first. The
remaining adds are low-health cleanup and do not need a separate card.

## Visible-cast audit

| Ability      | Action row | `Cast100ms`  | Useful visible cue?                                                         | Treatment          |
| ------------ | ---------- | ------------ | --------------------------------------------------------------------------- | ------------------ |
| Enthunder    | `430`      | `15` (1.5 s) | Yes. It is the only window to prevent the persistent auto-attack buff.      | `castBar` included |
| Dark Orb     | `911`      | `0`          | No cast. It is routine single-target damage.                                | Omitted            |
| Condemnation | `912`      | `25` (2.5 s) | Visible, but the frontal telegraph is self-explanatory and low consequence. | Card omitted       |
| Mind Blast   | `362`      | `30` (3.0 s) | Yes. The cast provides time to leave the point-blank paralysis AoE.         | `castBar` included |
| Drain Touch  | `363`      | `0`          | No cast and only light single-target damage.                                | Omitted            |

The exact enemy-action mapping is corroborated by practitioner attack lists and the current English
Action sheet. No action ID was inferred merely from a similarly named player spell.

At duty level 16, the tank role action Interject (level 18) and physical-ranged Head Graze (level 24)
are unavailable. The Soulcounter card therefore says “Stun” rather than naming those interrupts:
Low Blow is available to tanks at level 12, Leg Sweep to melee at level 10, and Paladin also has
Shield Bash at level 10.

## Editorial priority

1. **Tethered imps:** the only non-obvious target swap and a hard stop on boss damage.
2. **Enthunder:** a short, repeatable opportunity that materially lowers tank damage across three
   encounters.
3. **Mind Blast:** a clearly cast point-blank AoE whose Paralysis makes failure more disruptive than
   its raw damage suggests.

Ordinary altar packs, Dark Orb, Condemnation, Water, Drain Touch, and low-health non-imp adds were
excluded. No arena visual was authored: none of the retained mechanics needs orientation or lane
geometry, and no visual passed the geometry gate.

## Sources

- [XIVAPI ContentFinderCondition 2](https://v2.xivapi.com/api/sheet/ContentFinderCondition/2?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType,Image)
- [FFXIV data sheets, revision 76998d66](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)
- [Eorzea Database: The Tam-Tara Deepcroft](https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/29e71c3b0a0/)
- [Console Games Wiki, oldid 1490651](https://ffxiv.consolegameswiki.com/wiki/The_Tam-Tara_Deepcroft?oldid=1490651)
- [Icy Veins dungeon guide](https://www.icy-veins.com/ffxiv/the-tam-tara-deepcroft-dungeon-guide)
- [FFXIV Pocket Guide](https://ffxiv.guide/arr/the-tam-tara-deepcroft)
- [AutoDuty path, revision b0547001](https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281037%29%20The%20TamTara%20Deepcroft.json)

## Still to check in the game

The local Agent Bridge was reachable on the research date but reported `inDuty: false`, so no
Tam–Tara encounter signals or objective rows were available to observe.

- Confirm hard-targeting BNpcName `455` opens the shared Soulcounter page only once across all three
  copies, and hard-targeting BNpcName `73` advances to Galvanth.
- Capture the live Duty Information rows before assigning any `objectiveIndex` values.
- Confirm the bridge reports action `430` for Enthunder and action `362` for Galvanth's Mind Blast.
- Confirm the English cast bars are visible with exactly `Enthunder` and `Mind Blast` at level sync.
- Verify the stun callout with current synced jobs, especially Low Blow and Leg Sweep susceptibility.

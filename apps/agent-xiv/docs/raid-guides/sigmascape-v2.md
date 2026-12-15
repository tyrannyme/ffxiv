# Sigmascape V2.0

Research date: 2026-08-09. Scope: normal mode only (O6N), not Sigmascape V2.0 (Savage).

## Stable identity

- Content Finder Condition: `287` (`Sigmascape V2.0`); territory `749`; normal raid; level 70; minimum item level 325; 90-minute limit; banner `112267`.
- Encounter target: Demon Chadarnook, `BNpcName` row `7097`. Related rows are Goddess Chadarnook `7096`, haunt `7098`, and portrayals: fire `7101`, wind `7102`, water `7103`, earth `7104`.
- Tracking: `single-boss`. The normal duty has one defeat objective, but no verified zero-based Duty Information objective index, so the guide deliberately tracks from the target and leaves `objectiveIndex` unset.
- Action identity: `10243` and `10246` are both English Action-sheet rows named `Possession`. The local sheet establishes timed actions but not whether they are useful cast-bar cues; current normal-mode guides explicitly describe the Possession cast and its center/tether tell.

## Prioritized evidence matrix

| Claim                                                                                       | Player-visible tell                                   | Action                                                      | Consequence                                                              | Evidence                                      | Confidence |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------- | ---------- |
| Possession tethers one or two elemental paintings; its matching canvas provides the counter | Chadarnook centers and tethers a painting             | Stand on its canvas and use Chocobo Brush during Possession | The later elemental attack can heavily damage or kill unprepared players | Console Games Wiki, FFXIV Pocket Guide, SEAGM | High       |
| Water canvas creates the cover for Demonic Wave                                             | Water painting is tethered                            | One player paints late; all hide behind the boulder         | Early creation can expire; exposed players take the wave                 | Console Games Wiki, FFXIV Pocket Guide, SEAGM | High       |
| Wind canvas assigns one player to clear Easterlies                                          | Wind painting is tethered and Easterlies appear       | Mount and blow Easterlies to the edge; group away from them | Their delayed large circles leave little safe space                      | Console Games Wiki, FFXIV Pocket Guide, SEAGM | High       |
| A mount canvas prevents a second Paint action                                               | Double Possession includes fire/water plus earth/wind | Paint fire resistance or boulder first, then mount          | Mounting first prevents the required other canvas action                 | Console Games Wiki, FFXIV Pocket Guide, SEAGM | High       |
| Demonic Pain distance is communicated by tether color                                       | Bright-pink boss tether                               | Run until it becomes dark purple                            | Resolving near the boss causes higher damage and Vulnerability Up        | Console Games Wiki, FFXIV Pocket Guide, SEAGM | High       |

## Cast audit

- **Possession** is the only published cast-bar card. Its exact English name and IDs (`10243`, `10246`) are in local Action data; SEAGM calls it a cast and both independent current guides describe its center/tether reaction cue.
- **Demonic Wave**, the painting attacks, Demonic Pain, Prey, Flash Gale, Demonic Howl, and Demonic Shear were reviewed but not given cast bars. The available normal-mode sources establish outcomes or visible markers, not a sufficiently supported useful cast-bar presentation for the cards retained here.

## Editorial decisions

- Possession is the lead because it is the distinctive, repeatable, high-consequence duty-action response; the canvas is always in front of its tethered painting.
- Water, wind, and double-Possession ordering are support cards because they require role assignment or have a non-obvious ordering constraint. Fire and earth are summarized in the lead because their response is direct: fire resistance and a flying mount, respectively.
- Demonic Pain is reference material: its color change is useful but it does not compete with the painting system for the primary surface.
- Demonic Howl, Demonic Shear, Prey, Flash Gale, and the Goddess's off-tank attacks are omitted as conventional or lower-priority normal-mode responses. This is intentionally sparse, not a full timeline.
- No arena visual is published. Sources identify the four painting corners but do not establish a reliable player-entry orientation or normalized coordinate frame; the guide has no need to force a fixed north callout.
- No phase model is used. Double Possession increases overlap but does not introduce a different targetable actor or a stable phase boundary that changes tracking advice.

## Sources

- [Sigmascape V2.0 — Final Fantasy XIV Online Wiki](https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V2.0)
- [Omega: Sigmascape V2.0 (Normal) — FFXIV Pocket Guide](https://ffxiv.guide/sb/o6)
- [FFXIV: Sigmascape V2.0 Normal Text Guide — SEAGM](https://news.seagm.com/ffxiv-sigmascape-v2-0-normal-text-guide/)
- [FFXIV data sheets](https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en)

## Still to check in the game

- Confirm that hard-targeting Demon Chadarnook (`BNpcName` 7097) advances the single boss surface exactly once and that duty completion works without an objective index.
- Confirm the live English cast bar uses `Possession` for both local Action rows and that its practical timing remains after enough cast progress to avoid expiring temporary canvas effects.
- Confirm all live canvas labels and mount actions, especially that mounted users cannot invoke Paint and that the retained water/wind assignments remain legible in an unsynced or roulette group.
- Confirm two-painting combinations in the current normal duty and whether a practical party marker improves the wind-Easterly grouping call.

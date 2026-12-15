---
name: raid-guide-authoring
description: Research, generate, validate, and publish a Raid Mode guide for an FFXIV duty when the app has no useful guide or the user asks for one.
---

# Author a Raid Mode guide

Use the app's tools as the source of truth for the artifact shape. Do not assume repository access or
invent fields from memory.

1. Call `get_raid_guide_contract` and follow its current schema and editorial rules.
2. If the player is online, call `ingame_get_raid_mode` for the atomic duty, character, target, and
   objective snapshot. Stable game identity is more important than filling every optional field.
   When available, resolve `duty.bannerImageId` from that exact CFC row's
   `ContentFinderCondition.Image.id`; omit zero or unverified values.
3. Research encounter behavior with web search and page tools. Prefer two independent practitioner
   sources when available, and structured game data for CFC, territory, BNpcName, and action IDs.
4. Search separately for lethal trash pulls, crowd control, common wipes, role traps, and phase
   transitions. Rank advice by consequence and reaction time; a single excellent lead card is valid.
5. Audit every included mechanic for a real, player-visible cast. When that cast is a useful reaction
   cue, `castBar` is required: use the exact English cast name and cite the confirming source IDs in
   `castBar.sourceIds`. Put alternate exact names in `castBar.alternateAbilityNames` and sequential
   follow-up casts in `castBar.followupAbilityNames`. Never infer this from an action ID alone;
   instant actions, uncast actions, phase labels, and mechanics whose useful cue is not the cast stay
   plain.
6. Produce one artifact containing both `duty` and `guide`. Runtime work is `origin: generated`,
   `reviewState: unreviewed`, and includes generation provenance.
7. Call `validate_raid_guide`. Correct every returned issue before calling `publish_raid_guide`.
8. Tell the user what was published, what evidence was used, and which live tracking facts remain
   unverified. Never present an unreviewed guide as player-reviewed.

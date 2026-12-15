# Final Fantasy XIV information sources

**Research snapshot:** August 7, 2026  
**Purpose:** Wikis, databases, open APIs, and data dumps a program can read, with what each is good for.
**Access testing:** Live-probed with plain `curl` (no browser) on 2026-08-07. Only sources that work programmatically are detailed below.

---

## TL;DR

| Priority | Source | Type | Access | Best for |
| -------- | ------ | ---- | ------ | -------- |
| **P0** | [XIVAPI v2](https://xivapi.com/) | REST API | Open JSON, no key | Items, actions, quests, jobs, sheets, icons |
| **P0** | [Console Games Wiki](https://ffxiv.consolegameswiki.com/) | Wiki + MediaWiki API | Open HTML + API | MSQ, mechanics, side content |
| **P0** | [Gamer Escape Wiki](https://ffxiv.gamerescape.com/) | Wiki + MediaWiki API | Open with descriptive UA (CF blocks bare `curl/*`) | Quests, duties, lore |
| **P1** | [Garland Tools](https://www.garlandtools.org/) | Informal JSON API | Open | Crafting trees, nodes, vendors, sources & uses |
| **P1** | [Universalis](https://universalis.app/) | REST API | Open | Market board prices / history |
| **P1** | [FFXIV Collect](https://ffxivcollect.com/) | REST API | Open | Mounts, minions, achievements, acquisition sources |
| **P1** | [Lodestone / Eorzea DB](https://na.finalfantasyxiv.com/lodestone/) | Official HTML | Open HTML (no official API) | Authoritative SE text, characters |
| **P2** | [The Balance](https://www.thebalanceffxiv.com/) | Static Hugo HTML | Open | Job guides, openers |
| **P2** | [ffxiv-datamining CSVs](https://github.com/xivapi/ffxiv-datamining) | Raw CSV | Open via raw.githubusercontent | Offline RAG / bulk |
| **P2** | [Thaliak](https://thaliak.xiv.dev/) | GraphQL | Open `POST /graphql` | Patch / version tracking |
| **P2** | [Lodestone News](https://lodestonenews.com/) | REST API | Open | Official news feeds |
| **P2** | [Etro API](https://etro.gg/api/jobs/) | REST API | Open (trailing slash; large dumps) | Gear / job data |

**Meta index:** [karashiiro/xiv-resources](https://github.com/karashiiro/xiv-resources).

**Not suitable** (blocked, auth-walled, SPA-only, or down in testing — do not depend on these): Fandom wiki HTML, Lalachievements, Eorzea Collection, FF Logs site/API (OAuth + human verification), Faloop API (401), CafeMaker host, SaltedXIV, fx.fo, xivleve.org, cactpot.xyz, Teamcraft/xivanalysis/Faloop **web UIs** (empty SPA shells). Prefer the open APIs/HTML sources above instead. See [§ Not suitable](#not-suitable).

---

## How FFXIV data is organized

1. **Client Excel sheets (EXD)** — Items, recipes, actions, quests, etc. in SqPack. Most community APIs derive from these.
2. **Server-side / Lodestone** — Characters, free companies, news. HTML only (community scrapers); no first-party public API.
3. **Crowdsourced runtime data** — Market board (Universalis), some collection stats.
4. **Human documentation** — Wikis and guides for procedures, strategy, and story.

**Rule of thumb:** XIVAPI/CSV for facts; wikis/guides for “how do I…?”; Universalis/Collect/Lodestone for economy, collections, and characters.

---

## Programmatic access (2026-08-07)

### Method

Plain `curl` GET/POST, no browser/cookies/JS. Compared bare `curl/8.5.0` vs a descriptive one.

### Working sources matrix

| Source | Endpoint | Result | Notes |
| ------ | -------- | ------ | ----- |
| XIVAPI v2 search / sheet / OpenAPI / assets | `v2.xivapi.com/api/...` | 200 JSON/PNG | Prefer v2; v1 item works, v1 search cluster broken |
| Universalis current / history / marketable / DC | `universalis.app/api/v2/...` | 200 JSON | Crowdsourced; surface last-updated |
| FFXIV Collect | `ffxivcollect.com/api/mounts|minions|achievements|...` | 200 JSON | Acquisition sources |
| Garland item / search / NPC / core | `garlandtools.org/db/doc/...`, `/api/search.php` | 200 JSON | Informal API; be polite |
| Thaliak | `POST thaliak.xiv.dev/graphql` | 200 JSON | Patch versions |
| Lodestone News | `lodestonenews.com/news/{topics,notices,maintenance,updates,all}?locale=na` | 200 JSON | Use apex host only |
| Etro | `etro.gg/api/jobs/`, `/api/equipment/` | 200 JSON | Trailing slash; equipment ~18MB |
| Teamcraft extracts (bulk) | `api.ffxivteamcraft.com/data/extracts/{id}` | 200 JSON ~28MB | Full dump style, not a light single-item API |
| ffxiv-datamining | `raw.githubusercontent.com/xivapi/ffxiv-datamining/master/csv/en/Item.csv` | 200 CSV ~20MB | Locale subdirs: `csv/en`, `de`, `fr`, `ja` |
| Gamer Escape API | `ffxiv.gamerescape.com/w/api.php` | 200 with good UA | **403 CF** with UA `curl/*` |
| Gamer Escape HTML | wiki pages | 200 HTML | Use descriptive UA |
| Console Games Wiki API | `.../mediawiki/api.php` | 200 JSON | Best bot-friendly wiki API |
| Console Games Wiki HTML | article pages | 200 HTML | Full content |
| RPC Library | wiki + `api.php` | 200 | RP lore |
| Lodestone / Eorzea DB | `na.finalfantasyxiv.com/lodestone/...` | 200 HTML | Scrape or Nodestone/NetStone |
| The Balance | job guide pages | 200 static HTML | Ideal for RAG |
| Allagan Studies, Angler, Eriones, Ariyala, PF Strat, maps, etc. | various | 200 HTML | Scrape / link-out |

**User-Agent rule:** Always send a descriptive UA + contact URL. Required for Gamer Escape; good practice everywhere.

### Sample payloads

```text
GET v2.xivapi.com/api/sheet/Item/1675?fields=Name,Description,LevelItem
→ Curtana, "One of the fabled relic weapons.", LevelItem 80

GET universalis.app/api/v2/Cerberus/5
→ listings[], lastUploadTime, pricePerUnit, ...

GET ffxivcollect.com/api/mounts/186
→ Demi-Ozma + sources[{type:"Achievement",...}]

GET garlandtools.org/db/doc/item/en/3/1675.json
→ name, ilvl, jobCategories, sources/uses graph

POST thaliak.xiv.dev/graphql { repositories { name latestVersion { versionString } } }
→ live client/ex patch versions

GET lodestonenews.com/news/topics?locale=na
→ [{id,url,title,time,image,...}]

GET .../csv/en/Item.csv → ~20MB sheet export
```

---

## 1. Open APIs

### 1.1 XIVAPI v2 — primary game data

| | |
| --- | --- |
| **Site / docs** | https://xivapi.com/ · https://v2.xivapi.com/docs/welcome/ |
| **OpenAPI** | `/api/openapi.json` |
| **Source** | https://github.com/xivapi |

Every client sheet and many textures. Search, field filters, schema pinning, browser-ready icons. **Not** for live players/FCs/inventory (use Lodestone scrapers). Prefer v2 over v1.

**Use for:** item/action/quest facts, job data, ID resolution for other APIs.

**Icons:** `GET /api/asset?path=ui/icon/{folder}/{id}_hr1.tex&format=png` returns any game texture as a
PNG, where `{folder}` is the ID rounded down to a thousand and both are padded to six digits. The
`Icon` column of `Action`, `Status`, `Item`, `OnlineStatus`, `ContentType`, and `MapSymbol` holds the
ID. `ContentFinderCondition.Image` is a duty's wide banner. A few IDs in the sheets have no texture
and return 404 (215049, for example). The pictures are © Square Enix: fetch them, don't commit them.

Agent XIV downloads the ones it needs with `pnpm sync`. Its raid markers and role icons come from
[xivplan](https://github.com/joelspadin/xivplan), and its area-of-effect shapes from raidplan.io.

### 1.2 Universalis — market board

| | |
| --- | --- |
| **Site / docs** | https://universalis.app/ · https://docs.universalis.app/ |
| **Source** | https://github.com/Universalis-FFXIV/Universalis |

Crowdsourced listings and history by world or data center.

**Use for:** prices, gil-making (always note freshness).

### 1.3 FFXIV Collect — collectables

| | |
| --- | --- |
| **Site / API** | https://ffxivcollect.com/ · https://ffxivcollect.com/api/docs |

Mounts, minions, achievements, emotes, orchestrions, sources, ownership %.

**Example:** `GET https://ffxivcollect.com/api/mounts/186`

### 1.4 Garland Tools — sources & uses

| | |
| --- | --- |
| **Site / DB** | https://www.garlandtools.org/ · https://www.garlandtools.org/db/ |
| **Source / wrapper** | https://github.com/ufx/GarlandTools · https://github.com/karashiiro/garlandtools-api |

Items with full sources & uses, crafting trees, nodes, NPCs/shops, instances, leves, mobs. Frontend JSON doubles as an API (`/db/doc/item/en/3/{id}.json`, `/api/search.php`).

**Use for:** “where do I get X?”, shopping lists, gather routes.

### 1.5 Thaliak — patch versions

| | |
| --- | --- |
| **Site / source** | https://thaliak.xiv.dev/ · https://github.com/avafloww/Thaliak |

GraphQL for game repository versions. Use to pin caches / warn on stale data.

### 1.6 Lodestone News + character scraping

No official Lodestone REST API.

| Resource | URL | Notes |
| -------- | --- | ----- |
| **Lodestone News** | https://lodestonenews.com/news/topics?locale=na (also notices, maintenance, updates, all) | Open JSON |
| **Nodestone** | https://github.com/xivapi/nodestone | TS scraper |
| **Godestone / NetStone** | https://github.com/xivapi/godestone · NetStone | Go / C# |
| **CSS selectors** | https://github.com/xivapi/lodestone-css-selectors | Shared selectors |

**Use for:** news, character/FC lookup (cache; HTML changes break scrapers).

### 1.7 Etro (gear data API)

| | |
| --- | --- |
| **API** | https://etro.gg/api/jobs/ · https://etro.gg/api/equipment/ · https://etro.gg/api/gearsets/bis/ · https://etro.gg/api/gearsets/{id}/ |
| **Docs** | https://etro.gg/api/docs/ |

Open JSON with **trailing slash**. Equipment dump is large — prefer `/equipment/{id}/` for single items. Official BiS list: `GET /api/gearsets/bis/` (filter client-side by `jobAbbrev`; query params are ignored). Gearset detail: `GET /api/gearsets/{uuid}/`. UI is SPA; use API only.

**Scope caveat:** `/gearsets/bis/` is Etro’s **current endgame** BiS (latest savage/raid tier, e.g. Arcadion tier-3 era sets named by GCD). It is **not** duty-specific BiS (FRU/TEA/etc.) and not a historical tier archive. Don’t relabel those sets as “FRU BiS.”

**Search:** There is **no public gearset search**. Docs say `GET /api/gearsets/` is “List all gearsets **owned by user**” — unauthenticated calls return `[]` for any query params (`search`, `name`, `name__icontains`, etc.). No `/api/search/` gearset endpoint. Community/public set discovery is not available without auth/ownership.

### 1.7b XivGear (duty-scoped BiS + planner API)

| | |
| --- | --- |
| **Site** | https://xivgear.app/ |
| **API** | https://api.xivgear.app/ (`basedata`, `fulldata`, `shortlink`) · docs: [API_DOC.md](https://github.com/xiv-gear-planner/gear-planner/blob/main/API_DOC.md) |
| **Static BiS** | [xiv-gear-planner/static-bis-sets](https://github.com/xiv-gear-planner/static-bis-sets) |

**URL pattern (canonical for duty BiS):**

```text
https://xivgear.app/?page=bis|{job}|{category}|{slug}
# e.g. ?page=bis|war|ultimate|fru
# API: GET https://api.xivgear.app/basedata?page=bis|war|ultimate|fru
#  or: GET https://api.xivgear.app/fulldata?page=bis|war|ultimate|fru
#  or: GET https://api.xivgear.app/fulldata?url=<urlencode full xivgear URL>
```

Also: shortlinks `?page=sl|{uuid}` → `/shortlink/{uuid}` / fulldata.

**What you get:** Sheet named e.g. `FRU BIS`, job `WAR`, multiple named sets (`7.55 BiS - Fru Axe`, `… Relic`, `… Savage Axe`, alternates). Items are **ids** (resolve via local sheets / Etro equipment / XIVAPI); `fulldata` adds `computedStats`. Static JSON mirrors paths like `war/ultimate/fru.json`, `war/current.json`, `war/prog.json`, archives, criterion.

**Use for:** Duty-scoped BiS (FRU, other ultimates, current/prog sheets). Prefer over Etro when the user names a **duty/tier**, not just “current WAR BiS.”

### 1.8 Niche (optional)

| Name | Link | Use |
| ---- | ---- | --- |
| Teamcraft extracts API | https://api.ffxivteamcraft.com/data/extracts/... | Bulk extract JSON (~28MB) |
| eorzea-weather / FFXIVWeather | https://github.com/eorzea-weather · https://github.com/karashiiro/FFXIVWeather | Weather forecast libs |
| XIV Plugins API | [SwaggerHub](https://app.swaggerhub.com/apis/kalilistic/xiv-plugins-api) | Plugin catalog |

---

## 2. Wikis & guides

MediaWiki APIs are excellent for tools (`action=query`, `action=parse`, opensearch).

### 2.1 Console Games Wiki (best wiki API)

| | |
| --- | --- |
| **URL** | https://ffxiv.consolegameswiki.com/wiki/FF14_Wiki |
| **API** | https://ffxiv.consolegameswiki.com/mediawiki/api.php |

Open even with bare curl. Strong MSQ / feature content.

### 2.2 Gamer Escape

| | |
| --- | --- |
| **URL** | https://ffxiv.gamerescape.com/wiki/Main_Page |
| **API** | https://ffxiv.gamerescape.com/w/api.php |

Deep quest/duty coverage. **Requires descriptive User-Agent** for API.

### 2.3 Other open documentation

| Resource | URL | Notes |
| -------- | --- | ----- |
| The Balance | https://www.thebalanceffxiv.com/ | Job/raid guides (static HTML) |
| Allagan Studies | https://www.akhmorning.com/allagan-studies/ | Damage/heal formulas, stat tiers |
| The PF Strat | https://www.thepfstrat.com/ | Common PF strategies |
| PF Strat jargon | https://www.thepfstrat.com/jargon | Mechanic/PF slang glossary |
| CGWiki acronyms | https://ffxiv.consolegameswiki.com/wiki/Acronyms,_abbreviations,_and_common_terms | Broad player acronym dictionary |
| Gamer Escape slang | https://ffxiv.gamerescape.com/wiki/Dictionary_of_Terms_and_Slang | Alternate slang dictionary |
| RPC Library | https://wiki.ffxiv-roleplayers.com/ | RP lore; MediaWiki API open |
| XIV Dev Wiki | https://xiv.dev/ | File formats / datamining (pipeline, not player Q&A) |

**Job guidance:** Cite The Balance first; Allagan Studies for math; never invent openers.

**Player slang and social customs:** Agent XIV carries its own glossary and etiquette notes in
[`ffxiv-terminology`](../../apps/agent-xiv/agent/skills/ffxiv-terminology/) and
[`ffxiv-socializing`](../../apps/agent-xiv/agent/skills/ffxiv-socializing/).

---

## 3. Official SE + specialized HTML DBs

### 3.1 Lodestone / Eorzea Database

| | |
| --- | --- |
| **Lodestone** | https://na.finalfantasyxiv.com/lodestone/ |
| **Eorzea DB** | https://na.finalfantasyxiv.com/lodestone/playguide/db/ |

Authoritative item/quest/duty text, characters, news, patch notes. HTML only — scrape carefully or use Nodestone-class libraries.

### 3.2 Specialized sites (open HTML)

| Resource | URL | Best for |
| -------- | --- | -------- |
| Eriones | https://en.eriones.com/ | JP/EN item DB |
| FF14 Angler | https://en.ff14angler.com/ | Fishing |
| A Realm Remapped / Heavenswhere / pf-n.co | maps & weather helpers | Exploration |
| Ariyala | https://ffxiv.ariyala.com/ | Classic gear planner (may lag patches) |
| DDCompendium | https://www.ddcompendium.com/ | Deep dungeon |
| Is XIV Up / XIVStatus | server status monitors | Status checks |

### 3.3 Legal / ToS note

Prefer public HTTPS APIs and docs. Avoid packet capture / gameplay automation. Attribute fan sources; rate-limit; do not mass-redistribute copyrighted assets.

---

## 4. Raw / offline data

### 4.1 ffxiv-datamining CSVs

| | |
| --- | --- |
| **Global** | https://github.com/xivapi/ffxiv-datamining (`csv/en/Item.csv`, etc.) |
| **CN / KO** | https://github.com/thewakingsands/ffxiv-datamining-cn · https://github.com/Ra-Workspace/ffxiv-datamining-ko |

Ideal for local vector indexes, offline mode, patch diffs.

`./scripts/prepare-reference-repos.sh --repo ffxiv-datamining` clones it to
`.repos/ffxiv-datamining`; guide tooling reads the English CSVs
there and records the checked-out revision. Treat `Cast100ms > 0` as evidence that an action has a
cast time, not proof that its cast bar is visible or useful as a player reaction cue.

### 4.2 Client readers (build-time / advanced)

Lumina, SaintCoinach, EXDViewer, EXDSchema — see https://xiv.dev/community-projects. Useful for pipelines that read a game install; not required if XIVAPI + CSVs suffice.

---

## 5. Which source for which question

| Question | Source |
| -------- | ------ |
| Item, action, and quest facts, IDs, stats | XIVAPI v2, or the CSV sheets offline |
| How to get, craft, or gather something | Garland Tools, FFXIV Collect, wikis |
| Market price | Universalis |
| Job rotation, Savage strategy | The Balance, The PF Strat |
| Character, Free Company, news | Lodestone, Lodestone News |
| Mount, minion, or achievement source | FFXIV Collect |
| Lore, main story | Console Games Wiki, Gamer Escape |

Join them on XIVAPI item IDs: Universalis, Garland, and Collect all use them. Show the date with
market data and the patch with guide advice, and send a descriptive User-Agent everywhere.

---

## 6. Quick reference

**APIs:** https://xivapi.com/ · https://universalis.app/ · https://ffxivcollect.com/api/docs · https://www.garlandtools.org/ · https://thaliak.xiv.dev/ · https://lodestonenews.com/ · https://etro.gg/api/jobs/ · https://github.com/xivapi/ffxiv-datamining  

**Wikis / guides:** https://ffxiv.consolegameswiki.com/ · https://ffxiv.gamerescape.com/ · https://www.thebalanceffxiv.com/ · https://www.akhmorning.com/allagan-studies/  

**Official:** https://na.finalfantasyxiv.com/lodestone/ · https://na.finalfantasyxiv.com/lodestone/playguide/db/  

**Specialized HTML:** https://en.eriones.com/ · https://en.ff14angler.com/ · https://ffxivcollect.com/  

**Ecosystem list:** https://github.com/karashiiro/xiv-resources  

---

## Not suitable

These were probed and are **not recommended** as dependencies (brief notes only):

| Source | Why not suitable |
| ------ | ---------------- |
| **Fandom wiki HTML** (ffxiv.fandom.com, finalfantasy.fandom.com pages) | Hard Cloudflare challenge on HTML. (MediaWiki API sometimes works; prefer CGW/GE.) |
| **Lalachievements** | Hard CF challenge |
| **Eorzea Collection** | Hard CF challenge |
| **FF Logs website + anonymous API** | Human verification on site; GraphQL needs OAuth client registration |
| **Faloop API** | `401 Unauthorized` without credentials; UI is SPA-only |
| **Teamcraft / xivanalysis / Faloop / etro web UIs** | Empty SPA shells without JS — use their APIs (or skip) instead of scraping the UI |
| **CafeMaker** (`cafemaker.wakingsands.com`) | CF 530 / origin DNS fail in test |
| **SaltedXIV, fx.fo, xivleve.org, cactpot.xyz** | Timeout, 521, or unreachable |
| **XIVAPI v1 search** | Search cluster error; use v2 |
| **na.lodestonenews.com** | DNS failed; use `lodestonenews.com` |

---

## Research basis

Catalogs: [xiv-resources](https://github.com/karashiiro/xiv-resources), XIVAPI v2 docs, Universalis/Collect/Garland docs, Lodestone, GE/CGW.  
**Access tests (2026-08-07):** plain curl of APIs, wikis, Lodestone, SPAs, and GitHub CSVs; bare vs descriptive UA; Cloudflare detection. Unsuitable targets listed above only.

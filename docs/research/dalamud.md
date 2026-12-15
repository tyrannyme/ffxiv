# XIVLauncher, Dalamud, and plugin development

**Research snapshot:** August 7, 2026  
**Primary docs:** [dalamud.dev](https://dalamud.dev/)  
**Purpose:** How the launcher, the plugin framework, and its API fit together, and which open-source plugins are worth reading.

---

## TL;DR

| Piece | What it is | Repo |
| ----- | ---------- | ---- |
| **XIVLauncher (XL)** | Custom FFXIV launcher: faster login/patching, credential save, injects Dalamud | [goatcorp/FFXIVQuickLauncher](https://github.com/goatcorp/FFXIVQuickLauncher) |
| **Dalamud** | In-process plugin framework + public C# API loaded into `ffxiv_dx11.exe` | [goatcorp/Dalamud](https://github.com/goatcorp/Dalamud) |
| **Plugin installer** | In-game UI (`/xlplugins`) fed by PluginMaster JSON from mainline + optional custom repos | Built into Dalamud |
| **Mainline repo (D17)** | Official plugin manifests; CI builds auditable DLLs from public git commits | [goatcorp/DalamudPluginsD17](https://github.com/goatcorp/DalamudPluginsD17) |
| **Dev docs / API** | Guides + full generated API reference | [dalamud.dev](https://dalamud.dev/), [API index](https://dalamud.dev/api/) |
| **Starter template** | Recommended bootstrap | [goatcorp/SamplePlugin](https://github.com/goatcorp/SamplePlugin) |

**Current stack (as of this research):** Dalamud **15.x / API level 15**, **.NET 10**, game patch era **7.5**. API level equals major version since Dalamud v9.

**How plugins are built:** Implement `IDalamudPlugin`, use `Dalamud.NET.Sdk`, inject services via IoC attributes, package via the SDK. Distribution is either mainline D17 (PAC review) or a **custom repository** JSON the user adds in `/xlsettings`.

**In this repository:** The plugins are built from source and loaded as dev plugins. They are not submitted to the mainline repository, so the mainline rules below are background, not constraints.

---

## 1. Architecture: how the pieces fit

```
┌─────────────────────┐
│   XIVLauncher (XL)  │  login, patches, optional auto-login
│  FFXIVQuickLauncher │  disables game ACL protections so inject works
└──────────┬──────────┘
           │ launches / injects
           ▼
┌─────────────────────┐
│  ffxiv_dx11.exe     │
│  + Dalamud.Boot     │  loads .NET host into process
│  + Dalamud core     │  services, UI, plugin host, ImGui overlay
│  + plugins (DLLs)   │  community / official / dev paths
└─────────────────────┘
```

### 1.1 XIVLauncher

- **Role:** Replace the official Square Enix launcher with a faster one that can manage credentials, patches, Steam Deck/Linux (via a tuned Wine path), and **Dalamud injection**.
- **Source:** [goatcorp/FFXIVQuickLauncher](https://github.com/goatcorp/FFXIVQuickLauncher) (~3.1k GitHub stars at research time).
- **User-facing plugin access:** Escape menu → “Dalamud Plugins”, or chat command `/xlplugins`. Requires the in-game addon (Dalamud) enabled in launcher settings.
- **Safety / ToS:** Not ToS-compliant by Square’s letter; maintainers document risk mitigation and an official plugin ethics guideline (no server-side cheating, no paywall circumvention, limited combat interference). See [goatcorp FAQ](https://goatcorp.github.io/faq/).
- **Developer note:** Manual injection of a local Dalamud build is supported for core development (`Dalamud.Injector`), but end users should only use XL-managed Dalamud.

### 1.2 Dalamud

- **Role:** Plugin development framework providing game data access, native interop, ImGui UI, slash commands, configuration, IPC between plugins, and the plugin installer.
- **Source:** [goatcorp/Dalamud](https://github.com/goatcorp/Dalamud) (~1.6k stars). Assets: [goatcorp/DalamudAssets](https://github.com/goatcorp/DalamudAssets).
- **Docs home:** [https://dalamud.dev/](https://dalamud.dev/)

**Load pipeline (from Dalamud README):**

| Component | Language | Purpose |
| --------- | -------- | ------- |
| `Dalamud.Injector.Boot` | C++ | Hostfxr: bring .NET runtime into a process, start injector |
| `Dalamud.Injector` | C# | DLL injection into target process |
| `Dalamud.Boot` | C++ | Hostfxr in active process / entrypoint rewrite |
| `Dalamud` | C# | Core API, game bindings, plugin framework |
| `Dalamud.CorePlugin` | C# | Internal testbed with access to Dalamud internals |

**Building Dalamud itself** (only needed if changing the framework, not for normal plugins):

- Windows 10+, Visual Studio with C++ and .NET desktop workloads, **.NET 10 SDK**, Nuke via `.\build.ps1`
- Clone recursive: `git clone --recursive https://github.com/goatcorp/Dalamud.git`
- Docs: [Building Dalamud](https://dalamud.dev/building)

---

## 2. Plugin development model

### 2.1 Language and tooling

- **Primary language:** C# on modern .NET (API 15 → **.NET 10**).
- **IDE:** Visual Studio or JetBrains Rider recommended.
- **SDK:** Prefer **`Dalamud.NET.Sdk`** (e.g. `<Project Sdk="Dalamud.NET.Sdk/…">`). This replaces older manual references to `Dalamud.dll`, `ImGui.NET`, `Lumina`, `FFXIVClientStructs`, and standalone **DalamudPackager** NuGet usage ([SDK migration guide](https://dalamud.dev/plugin-development/how-tos/v12-SDK-migration)).
- **Template:** [goatcorp/SamplePlugin](https://github.com/goatcorp/SamplePlugin) — use “Use this template”, do not fork.
- **Alternate templates (older/secondary):** karashiiro/DalamudPluginProjectTemplate, lmcintyre/PluginTemplate.

### 2.2 Project layout

Minimal shape (from [project layout docs](https://dalamud.dev/plugin-development/project-layout)):

```
MySolution/
├── MySolution.sln
└── MyPlugin/
    ├── MyPlugin.csproj      # AssemblyName → InternalName (immutable once published)
    ├── MyPlugin.json|.yml   # manifest template (packager fills remaining fields)
    ├── packages.lock.json
    └── Plugin.cs            # IDalamudPlugin implementation
```

- **InternalName** = assembly name (usually `.csproj` name). Used for config directory, logs, DLL name, and D17 path. **Do not rename after publish.**
- Display name is separate: manifest `Name` field.
- Output DLL must match InternalName; default MSBuild behavior does this.

### 2.3 Plugin entrypoint

Plugins implement **`IDalamudPlugin`** (`Dalamud.Plugin`). Construction uses **IoC**: public properties/fields marked with **`[PluginService]`** (and related attributes) are injected by Dalamud before the plugin is considered loaded. Dispose via `IDisposable` when the plugin unloads.

Typical responsibilities in the constructor / startup:

- Register slash commands (`ICommandManager`)
- Subscribe to framework ticks (`IFramework.Update`)
- Open ImGui windows via **Windowing API** (`Dalamud.Interface.Windowing`)
- Load/save config (`IPluginConfiguration` / `PluginConfigurations`)

Hot-reload / local dev: Dalamud Settings → Experimental → **Dev Plugin Locations** → path to built DLL or folder; then enable under Dev Tools → Installed Dev Plugins. Dev menu: `/xldev`. Anti-debug toggle lives there for attaching VS/Rider.

### 2.4 Manifest metadata

Manifest template is JSON or YAML named after InternalName. Required keys: **Name, Author, Description, Punchline**. Optional: tags, icons/image URLs, changelog, load priority/sync flags, feedback fields, etc. YAML uses `snake_case` keys. See [plugin metadata](https://dalamud.dev/plugin-development/plugin-metadata) and `IPluginManifest` in the API.

Installer-facing packaging for mainline is **not** “upload a zip”: D17 + Plogon rebuild from a public git commit.

---

## 3. The public API surface

Full generated reference: **[https://dalamud.dev/api/](https://dalamud.dev/api/)** (DocFxMarkdownGen). Core namespaces of interest:

### 3.1 Plugin host & IoC

| Namespace / type | Role |
| ---------------- | ---- |
| `Dalamud.Plugin` | `IDalamudPlugin`, load context |
| `Dalamud.Plugin.Services` | **Primary injected services** (see below) |
| `Dalamud.Plugin.Ipc` | Cross-plugin IPC (call gates, providers) |
| `Dalamud.IoC` | Container attributes for service injection |
| `Dalamud.Configuration` | `IPluginConfiguration`, config persistence |

### 3.2 High-value injected services (`Dalamud.Plugin.Services`)

Grouped by use case (interface names are what you inject):

**Lifecycle / scheduling**

- `IFramework` — game framework tick (`Update` event); main place for per-frame work
- `IGameLifecycle` — cancellation tokens for common gameplay events
- `IPluginLog` — structured plugin logging

**Player / world state**

- `IClientState` — local player, login/logout, job/level changes, territory
- `IPlayerState` — richer player state
- `ICondition` — condition flags (combat, mounted, crafting, …)
- `IObjectTable` — spawned game objects
- `ITargetManager` — soft/hard/focus targets
- `IPartyList`, `IBuddyList`, `IFateTable`
- `IDutyState` — duty start/wipe/complete events
- `IJobGauges` — job gauge structs
- `IAetheryteList` — teleport list
- `IUnlockState` — content unlock queries/events

**UI / input**

- `IChatGui` — read/send chat, handle messages
- `IGameGui` — native UI helpers
- `IToastGui`, `IFlyTextGui`, `IDtrBar`, `INamePlateGui`
- `IContextMenu`, `IPartyFinderGui`, `ITitleScreenMenu`
- `INotificationManager` — ImGui notifications
- `ICommandManager`, `IConsole`
- `IKeyState`, `IGamepadState`
- Windowing lives under `Dalamud.Interface.Windowing` (not a single service name in the list above)

**Data / content**

- `IDataManager` — Excel/sheet access (backed by **Lumina** over local game files)
- `ISeStringEvaluator` — localized / macro-aware text
- `ITextureProvider`, `ITextureReadbackProvider`, `ITextureSubstitutionProvider`
- `IGameConfig`, `IGameInventory`, `IMarketBoard`

**Interop / RE**

- `IGameInteropProvider` — create hooks (with backend selection)
- `ISigScanner` — signature scan in process modules
- `IAddonLifecycle`, `IAddonEventManager`, `IAgentLifecycle` — native UI addon/agent events

**Storage**

- `IReliableFileStorage` — atomic-ish small-file storage (config uses this under the hood); not for large blobs

### 3.3 Interaction priority (official guidance)

From [Interacting with the game](https://dalamud.dev/plugin-development/interaction/):

1. **Dalamud services / stable APIs** — preferred; documented, versioned with API level.
2. **FFXIVClientStructs** — community reverse-engineered C# bindings shipped with Dalamud; pointer-heavy, “game as a library.” Prefer contributing findings upstream ([aers/FFXIVClientStructs](https://github.com/aers/FFXIVClientStructs)).
3. **Raw memory / signatures / hooks** — escape hatch for unreved behavior.

### 3.4 Related libraries you will touch

| Library | Role |
| ------- | ---- |
| **Lumina** (+ Lumina.Excel) | Read local game Excel sheets / files; preferred over remote XIVAPI for in-plugin data ([technical considerations](https://dalamud.dev/plugin-development/technical-considerations)) |
| **FFXIVClientStructs** | Native struct/function definitions |
| **ImGui / Dalamud.Bindings** | Immediate-mode UI for plugin windows |
| **SeString / Utf8String** | Game string format with binary payloads (colors, links, macros). Prefer Lumina `ReadOnlySeString` + convert to Dalamud SeString via `ToDalamudString()` when APIs require it ([SeString guide](https://dalamud.dev/plugin-development/sestring)) |

### 3.5 Versions & channels

From [Versions & Channels](https://dalamud.dev/versions/):

| Concept | Meaning |
| ------- | ------- |
| **API Level** | Breaking-change counter. Plugins compiled against N will not load on Dalamud with a different API level without rebuild. Since v9, **API Level = major version**. |
| **Release channel** | Default users; tracks `master` |
| **Canary** | Small auto cohort on `master` |
| **Staging** | Developers / testers |

Recent API levels (from docs table): **15** (.NET 10, patch 7.5), 14 (.NET 10, 7.4), 13 (.NET 9, 7.3), … back through 9 (.NET 7, 6.5).

---

## 4. Publishing and policy

Official mainline rules are documented here for ecosystem literacy. They do not apply to plugins you build and load yourself or ship from a custom repository.

### 4.1 Official repository (DIP17 / D17)

- **Repo:** [goatcorp/DalamudPluginsD17](https://github.com/goatcorp/DalamudPluginsD17)
- **CI system:** [Plogon](https://github.com/goatcorp/Plogon) builds the plugin from a pinned public git commit so binaries are reproducible and auditable.
- **Tracks:**
  - `stable/<PluginName>/` — public stable
  - `testing/live/<PluginName>/` — new plugins and experimental builds (**required for first submission**)
- **Per-plugin layout:**

```
MyPlugin/
├── manifest.toml    # repository URL, commit hash, owners, optional project_path, secrets
└── images/
    └── icon.png     # 64–512 px square required
```

- **Submission:** One plugin per PR, own branch. Review checks guidelines, combat rules, informal code review, install/config smoke tests, version stability (no timestamp-based assembly versions).

### 4.2 Restrictions (must-read before designing features)

Official policy: [Plugin Restrictions](https://dalamud.dev/plugin-publishing/restrictions). Highlights:

- Do not automate or invent server interactions outside normal player capability.
- Combat: generally **informational about own party/alliance only**; new combat-adjacent plugins need prior PAC discussion. No DPS meters / parsing / FFLogs-style tools on mainline (use ACT ecosystem instead).
- No Mog Station / paywall bypass.
- No account-ID collection of **other** characters.
- No PvP advantage tools.
- No hard dependency on guideline-violating plugins.
- Common rejections: cutscene/dialog skip, auto-craft, autoroll loot, non-telegraphed AOE reveals, camera cheats, emote looping, “more XIVCombo without PAC”, etc.

Custom repositories host many of the most-used plugins in practice (asset modding, appearance, navmesh, animation-lock tools, etc.). Dalamud loads them when the user adds the repo URL under Experimental settings. Their popularity is **not** reflected in mainline PluginMaster `DownloadCount`.

### 4.3 AI usage policy (mainline only)

[AI Usage Policy](https://dalamud.dev/plugin-publishing/ai-policy): AI assist is allowed if the author understands, tests, and can explain the code. Disclose Assist/Pair/Copilot/Auto levels on the PR. Entirely AI-generated plugins are auto-rejected; undisclosed heavy AI use can ban.

### 4.4 Backend servers from plugins

Allowed with constraints (HTTPS, DNS hostname not raw IP, minimize data, opt-in telemetry, no easy “is this person a plugin user?” oracle, etc.). Details in [technical considerations](https://dalamud.dev/plugin-development/technical-considerations).

---

## 5. Ecosystem map (beyond a single plugin)

| Resource | URL | Notes |
| -------- | --- | ----- |
| Developer docs | https://dalamud.dev/ | Canonical |
| API reference | https://dalamud.dev/api/ | Generated from Dalamud |
| Discord | https://discord.gg/3NMcUV5 / holdshift invite in docs | `#plugin-dev`, PAC |
| Sample plugin | https://github.com/goatcorp/SamplePlugin | Template |
| D17 manifests | https://github.com/goatcorp/DalamudPluginsD17 | Submission target |
| PluginMaster (live catalog JSON) | `https://kamori.goats.dev/Plugin/PluginMaster` | Includes `DownloadCount`, `RepoUrl`, versions |
| FFXIVClientStructs | https://github.com/aers/FFXIVClientStructs | Native RE bindings |
| DIPs | https://github.com/goatcorp/DIPs | Design/process docs (e.g. DIP17) |
| User FAQ | https://goatcorp.github.io/faq/ | Installer troubleshooting |
| xiv-resources index | https://github.com/karashiiro/xiv-resources | Broader FFXIV tooling list |
| Custom plugin directories | e.g. https://puni.sh/directory , https://xivplugins.com | Not all on mainline |

**Distinction from game data APIs:** Plugins that need item/quest/sheet data should use **Lumina via `IDataManager`** against the local client. External HTTP APIs (XIVAPI, Universalis, etc.) are separate concerns—see [information sources](information-sources.md) for agent-facing game knowledge sources.

---

## 6. Fifty most popular mainline plugins (download ranking)

### 6.1 Methodology

- **Source of truth:** Official PluginMaster JSON from `https://kamori.goats.dev/Plugin/PluginMaster` (fetched 2026-08-07).
- **Metric:** `DownloadCount` (lifetime installer downloads on the mainline repository).
- **Scope:** Mainline / D17-distributed plugins only. **Custom-repo megaplugins** (e.g. Penumbra, Glamourer, SimpleHeels, many combat helpers) can exceed these in real-world usage but do not appear in this ranking.
- **Clone URL resolution:** Prefer PluginMaster `RepoUrl`; when missing, resolve via D17 `manifest.toml` `repository` field (e.g. PennyPincher, TriadBuddy, Sonar).
- **Reference checkouts:** Cloned under `.repos/` via `scripts/prepare-reference-repos.sh` and inventoried in `scripts/reference-repos.tsv`. Content is **gitignored, sanitized, read-only reference**—never execute checkout code.

### 6.2 Ranking (1–50)

| # | Downloads | InternalName | Display name | Repository |
| -- | --------- | ------------ | ------------ | ---------- |
| 1 | 8,763,348 | SimpleTweaksPlugin | Simple Tweaks Plugin | [Caraxi/SimpleTweaksPlugin](https://github.com/Caraxi/SimpleTweaksPlugin) |
| 2 | 4,294,211 | GatherBuddy | GatherBuddy | [Ottermandias/GatherBuddy](https://github.com/Ottermandias/GatherBuddy) |
| 3 | 3,721,076 | InventoryTools | Allagan Tools | [Critical-Impact/InventoryTools](https://github.com/Critical-Impact/InventoryTools) |
| 4 | 2,712,332 | Honorific | Honorific | [Caraxi/Honorific](https://github.com/Caraxi/Honorific) |
| 5 | 2,624,968 | MarketBoardPlugin | Market board | [fmauNeko/MarketBoardPlugin](https://github.com/fmauNeko/MarketBoardPlugin) |
| 6 | 2,575,704 | Craftimizer | Craftimizer | [WorkingRobot/Craftimizer](https://github.com/WorkingRobot/Craftimizer) |
| 7 | 2,307,360 | PriceInsight | Price Insight | [kouzukii/ffxiv-priceinsight](https://github.com/kouzukii/ffxiv-priceinsight) |
| 8 | 2,175,058 | SonarPlugin | Sonar | [FFXIV-Sonar/SonarDistrib](https://github.com/FFXIV-Sonar/SonarDistrib) |
| 9 | 2,088,382 | PetRenamer | Pet Nicknames | [Glyceri/FFXIVPetRenamer](https://github.com/Glyceri/FFXIVPetRenamer) |
| 10 | 2,020,034 | DailyDuty | DailyDuty | [MidoriKami/DailyDuty](https://github.com/MidoriKami/DailyDuty) |
| 11 | 1,681,236 | orchestrion | Orchestrion Plugin | [perchbirdd/OrchestrionPlugin](https://github.com/perchbirdd/OrchestrionPlugin) |
| 12 | 1,667,906 | PingPlugin | PingPlugin | [karashiiro/PingPlugin](https://github.com/karashiiro/PingPlugin) |
| 13 | 1,657,606 | EurekaTrackerAutoPopper | Eureka Linker | [Infiziert90/EurekaTrackerAutoPopper](https://github.com/Infiziert90/EurekaTrackerAutoPopper) |
| 14 | 1,633,508 | WondrousTailsSolver | ezWondrousTails | [MidoriKami/WondrousTailsSolver](https://github.com/MidoriKami/WondrousTailsSolver) |
| 15 | 1,616,200 | MiniCactpotSolver | ezMiniCactpot | [Etheirys/EzMiniCactpot](https://github.com/Etheirys/EzMiniCactpot) |
| 16 | 1,542,672 | PeepingTom | Peeping Tom | [Caraxi/PeepingTom](https://github.com/Caraxi/PeepingTom) |
| 17 | 1,495,342 | ChatBubbles | Chat Butt Bubbles | [Haplo064/ChatBubbles](https://github.com/Haplo064/ChatBubbles) |
| 18 | 1,266,404 | Globetrotter | Globetrotter | [chirpxiv/Globetrotter](https://github.com/chirpxiv/Globetrotter) |
| 19 | 1,193,599 | VanillaPlus | VanillaPlus | [MidoriKami/VanillaPlus](https://github.com/MidoriKami/VanillaPlus) |
| 20 | 1,171,587 | CharacterPanelRefined | Character Panel Refined | [Kouzukii/ffxiv-characterstatus-refined](https://github.com/Kouzukii/ffxiv-characterstatus-refined) |
| 21 | 1,084,709 | TriadBuddy | TriadBuddy | [MgAl2O4/FFTriadBuddyDalamud](https://github.com/MgAl2O4/FFTriadBuddyDalamud) |
| 22 | 1,074,323 | ItemVendorLocation | Item Vendor Location | [electr0sheep/ItemVendorLocation](https://github.com/electr0sheep/ItemVendorLocation) |
| 23 | 1,059,764 | EngageTimer | EngageTimer | [xorus/EngageTimer](https://github.com/xorus/EngageTimer) |
| 24 | 1,053,442 | DeepDungeonDex | MonsterDex | [wolfcomp/MonsterDex](https://github.com/wolfcomp/MonsterDex) |
| 25 | 1,053,258 | PennyPincher | Penny Pincher | [tesu/PennyPincher](https://github.com/tesu/PennyPincher) |
| 26 | 1,043,347 | VFXEditor | VFXEditor | [0ceal0t/Dalamud-VFXEditor](https://github.com/0ceal0t/Dalamud-VFXEditor) |
| 27 | 1,041,422 | NoTankYou | NoTankYou | [MidoriKami/NoTankYou](https://github.com/MidoriKami/NoTankYou) |
| 28 | 1,025,936 | Umbra | Umbra XIV | [una-xiv/umbra](https://github.com/una-xiv/umbra) |
| 29 | 1,019,392 | ChatTwo | Chat 2 | [Infiziert90/ChatTwo](https://github.com/Infiziert90/ChatTwo) |
| 30 | 941,303 | DeathRecap | Death Recap | [Kouzukii/ffxiv-deathrecap](https://github.com/Kouzukii/ffxiv-deathrecap) |
| 31 | 917,071 | SubmarineTracker | Submarine Tracker | [Infiziert90/SubmarineTracker](https://github.com/Infiziert90/SubmarineTracker) |
| 32 | 878,676 | JobBars | JobBars | [0ceal0t/JobBars](https://github.com/0ceal0t/JobBars) |
| 33 | 820,793 | Glamaholic | Glamaholic | [caitlyn-gg/Glamaholic](https://github.com/caitlyn-gg/Glamaholic) |
| 34 | 798,444 | XIVCombo | XIV Combo | [MKhayle/XivComboPlugin](https://github.com/MKhayle/XivComboPlugin) |
| 35 | 789,303 | WaymarkPresetPlugin | Waymark Preset Plugin | [sourpuh/WaymarkPresetPlugin](https://github.com/sourpuh/WaymarkPresetPlugin) |
| 36 | 786,053 | MiniMappingway | Mini-Mappingway | [GemPlugins/MiniMappingway](https://github.com/GemPlugins/MiniMappingway) |
| 37 | 784,043 | Dalamud.RichPresence | Discord Rich Presence | [Bronya-Rand/Dalamud.RichPresence](https://github.com/Bronya-Rand/Dalamud.RichPresence) |
| 38 | 709,144 | FPSPlugin | FPS Plugin | [Caraxi/FPSPlugin](https://github.com/Caraxi/FPSPlugin) |
| 39 | 686,014 | PixelPerfect | Pixel Perfect | [Haplo064/PixelPerfect](https://github.com/Haplo064/PixelPerfect) |
| 40 | 671,250 | Visibility | Visibility | [SheepGoMeh/VisibilityPlugin](https://github.com/SheepGoMeh/VisibilityPlugin) |
| 41 | 666,573 | ItemSearchPlugin | Item Search | [Caraxi/ItemSearchPlugin](https://github.com/Caraxi/ItemSearchPlugin) |
| 42 | 638,619 | Hunty | Hunty | [Infiziert90/Hunty](https://github.com/Infiziert90/Hunty) |
| 43 | 632,324 | DamageInfoPlugin | Damage Info | [perchbirdd/DamageInfoPlugin](https://github.com/perchbirdd/DamageInfoPlugin) |
| 44 | 606,631 | DelvUI | DelvUI | [delvui/delvui](https://github.com/delvui/delvui) |
| 45 | 599,050 | BlueMageHelper | Blue Mage Helper | [harbingerftw/BlueMageHelper](https://github.com/harbingerftw/BlueMageHelper) |
| 46 | 596,835 | HuntHelper | Hunt Helper | [img02/HuntHelper](https://github.com/img02/HuntHelper) |
| 47 | 573,684 | TeleporterPlugin | Teleporter | [pohky/TeleporterPlugin](https://github.com/pohky/TeleporterPlugin) |
| 48 | 564,449 | HuntBuddy | Hunt Buddy | [SheepGoMeh/HuntBuddy](https://github.com/SheepGoMeh/HuntBuddy) |
| 49 | 538,048 | BigPlayerDebuffs | BigPlayerDebuffs | [rgd87/BigPlayerDebuffs](https://github.com/rgd87/BigPlayerDebuffs) |
| 50 | 528,538 | Accountant | Accountant | [Ottermandias/Accountant](https://github.com/Ottermandias/Accountant) |

### 6.3 Patterns worth studying in popular plugins

| Pattern | Examples in the top 50 |
| ------- | ---------------------- |
| Kitchen-sink QoL toggles | SimpleTweaks, VanillaPlus, Umbra |
| Gathering / crafting / inventory economy | GatherBuddy, Craftimizer, Allagan Tools, Accountant, Market Board, Price Insight, Penny Pincher |
| Daily / weekly trackers | DailyDuty, Wondrous Tails, Mini Cactpot, Eureka helpers, Submarine Tracker |
| Social / presentation | Honorific, Pet Nicknames, Chat Bubbles, ChatTwo, Visibility, FC-adjacent tools |
| Combat **presentation** (not parsing) | NoTankYou, JobBars, DelvUI, Damage Info, Death Recap, Pixel Perfect, BigPlayerDebuffs, EngageTimer |
| Content solvers / helpers | TriadBuddy, Blue Mage Helper, Hunt Helper/Buddy, Deep Dungeon dex |
| Creative / GPose-adjacent | VFXEditor, Glamaholic |
| Grandfathered combo logic | XIVCombo (new combos are PAC-gated) |

Caraxi, MidoriKami, Infiziert90/Infi, Ottermandias, and Kouzukii appear repeatedly—useful authors to follow for idiomatic API usage across API bumps.

---

## 7. Suggested path to build your own plugin

1. Install XIVLauncher, run the game once with Dalamud so `(%AppData%\XIVLauncher\addon\Hooks\dev\)` exists.
2. “Use this template” on SamplePlugin; set InternalName carefully.
3. Target current `Dalamud.NET.Sdk` matching API 15.
4. Implement features with services first; escalate to ClientStructs only when needed.
5. Use Windowing API for any window-like UI; check Plugin Stats (`/xldev`) for perf.
6. For mainline submission only: read restrictions and AI policy; otherwise ship via a custom `pluginmaster.json` repo URL.
7. Load the built DLL via Dev Plugin Locations (`/xlsettings` → Experimental) while iterating.

---

## 8. Local reference checkouts

| Path | Purpose |
| ---- | ------- |
| `scripts/prepare-reference-repos.sh` | Clone/sanitize inventory into `.repos/` (never runs checkout code) |
| `scripts/fetch-dalamud-api-docs.sh` | Mirror live [dalamud.dev/api](https://dalamud.dev/api/) → markdown under `.repos/dalamud-api-docs/` |
| `scripts/reference-repos.tsv` | Name / path / URL inventory (framework + top 50 + custom references) |
| `.repos/` | Gitignored shallow clones + API doc mirror; sanitized / read-only reference |
| `.repos/dalamud-api-docs/` | **Local Dalamud API reference** (markdown snapshot of official API site) |
| `.repos/Dalamud/` | Framework source (services, plugin host, real implementations) |
| `.repos/dalamud-docs/` | Docusaurus guide sources (plugin-dev, publishing; API pages are generated, not fully checked in) |
| `.repos/SamplePlugin/` | Official plugin template |
| `.repos/FFXIVClientStructs/` | Native game bindings used alongside the Dalamud API |

**Refresh API docs:** `./scripts/fetch-dalamud-api-docs.sh`  
**Start here in the mirror:** `.repos/dalamud-api-docs/README.md`, `.repos/dalamud-api-docs/PAGE-MAP.md`, `.repos/dalamud-api-docs/Dalamud.Plugin.Services/index.md`

### Extra reference plugins (custom-repo)

High-signal plugins outside mainline PluginMaster ranking. Cloned into `.repos/` under the same read-only sanitize policy. These are the closest references for the plugins in this repository.

#### How custom popularity was measured (2026-08-07)

There is no single official “all custom plugins” download board. Ranking below merges:

1. **[puni.sh](https://puni.sh/) studio + publisher repos** — public `DownloadCount` on plugin/repo APIs (strongest numeric signal for automation/QoL custom plugins).
2. **Sea of Stars** (`https://raw.githubusercontent.com/Ottermandias/SeaOfStars/main/repo.json`) — de-facto modding/customization suite; many entries report `0` downloads in the JSON even when near-universal among mod users (Penumbra/Glamourer/SimpleHeels/etc.), so they are ranked by **ecosystem centrality**, not that field.
3. **Other custom pluginmasters** — NightmareXIV, UnknownX7, awgil/veyn, croizat, ice, erdelf (via puni publisher endpoints).

Caveat: counts are **per-repo installer totals**, not unique players; some plugins appear in multiple repos; Sea of Stars hubs often omit real download telemetry.

#### Puni.sh studio (highest reported custom downloads)

| Downloads | Plugin | Role | Repository |
| --------- | ------ | ---- | ---------- |
| ~5.74M | **Artisan** | Automated / assisted crafting | [PunishXIV/Artisan](https://github.com/PunishXIV/Artisan) |
| ~2.38M | **AutoRetainer** | Retainer venture automation | [PunishXIV/AutoRetainer](https://github.com/PunishXIV/AutoRetainer) |
| ~2.23M | **AutoHook** | Fishing automation | [PunishXIV/AutoHook](https://github.com/PunishXIV/AutoHook) |
| ~2.19M | **Splatoon** | Scriptable world overlays / accessibility | [PunishXIV/Splatoon](https://github.com/PunishXIV/Splatoon) |
| ~1.71M | **Questionable** | Quest helper / MSQ assist | [PunishXIV/Questionable](https://github.com/PunishXIV/Questionable) |
| ~1.34M | **Pandora's Box** | Broad QoL automation toggles | [PunishXIV/PandorasBox](https://github.com/PunishXIV/PandorasBox) |
| ~1.30M | **Yes Already** | Auto-confirm dialogs | [PunishXIV/YesAlready](https://github.com/PunishXIV/YesAlready) |
| ~1.10M | **Wrath Combo** | Expanded combo / rotation buttons | [PunishXIV/WrathCombo](https://github.com/PunishXIV/WrathCombo) |
| ~0.95M | **Saucy** | Gold Saucer mini-game automation | [PunishXIV/Saucy](https://github.com/PunishXIV/Saucy) |
| ~0.36M | **Avarice** | Positional combat feedback | [PunishXIV/Avarice](https://github.com/PunishXIV/Avarice) |
| ~0.24M | **Palace Pal** | Deep dungeon trap/hoard helpers | [PunishXIV/PalacePal](https://github.com/PunishXIV/PalacePal) |
| ~0.24M | **LazyLoot** | Loot roll automation | [PunishXIV/LazyLoot](https://github.com/PunishXIV/LazyLoot) |

#### Other high-download custom publishers

| Downloads | Plugin | Publisher signal | Repository |
| --------- | ------ | ---------------- | ---------- |
| ~2.41M | **BossMod** | veyn / awgil repo | [awgil/ffxiv_bossmod](https://github.com/awgil/ffxiv_bossmod) |
| ~2.35M | **Brio** | Sea of Stars | [Etheirys/Brio](https://github.com/Etheirys/Brio) |
| ~1.81M | **AutoDuty** | erdelf | [erdelf/AutoDuty](https://github.com/erdelf/AutoDuty) |
| ~1.79M | **vnavmesh** | veyn (same project as ffxiv_navmesh) | [awgil/ffxiv_navmesh](https://github.com/awgil/ffxiv_navmesh) |
| ~1.35M | **Lifestream** | NightmareXIV | [NightmareXIV/Lifestream](https://github.com/NightmareXIV/Lifestream) |
| ~1.20M | **ICE** (Cosmic Exploration) | Ice | [LeontopodiumNivale14/Ices-Cosmic-Exploration](https://github.com/LeontopodiumNivale14/Ices-Cosmic-Exploration) |
| ~1.09M | **Moodles** | Sea of Stars | [kawaii/Moodles](https://github.com/kawaii/Moodles) |
| ~0.86M | **visland** | awgil island sanctuary | [awgil/ffxiv_visland](https://github.com/awgil/ffxiv_visland) |
| ~0.85M | **Automaton** | croizat / Jaksuhn | [Jaksuhn/Automaton](https://github.com/Jaksuhn/Automaton) |
| ~0.79M | **Something Need Doing** | croizat / Jaksuhn (macros + Lua) | [Jaksuhn/SomethingNeedDoing](https://github.com/Jaksuhn/SomethingNeedDoing) |
| ~0.56M | **TextAdvance** | NightmareXIV quest skip assist | [NightmareXIV/TextAdvance](https://github.com/NightmareXIV/TextAdvance) |

#### Sea of Stars modding suite (centrality > download field)

Install repo: `https://raw.githubusercontent.com/Ottermandias/SeaOfStars/main/repo.json`

| Plugin | Why it matters | Repository |
| ------ | -------------- | ---------- |
| **Penumbra** | Asset/mod loader; IPC hub for almost all modding plugins | [xivdev/Penumbra](https://github.com/xivdev/Penumbra) |
| **Glamourer** | Appearance / design system on Penumbra | [Ottermandias/Glamourer](https://github.com/Ottermandias/Glamourer) |
| **Customize+** | Bone/body scaling | [Aether-Tools/CustomizePlus](https://github.com/Aether-Tools/CustomizePlus) |
| **Simple Heels** | Heel height offsets (synced in multiplayer mod stacks) | [Caraxi/SimpleHeels](https://github.com/Caraxi/SimpleHeels) |
| **Ktisis** | GPose posing | [ktisis-tools/Ktisis](https://github.com/ktisis-tools/Ktisis) |
| **Brio** | GPose actors / spawn helpers | [Etheirys/Brio](https://github.com/Etheirys/Brio) |
| **Moodles** | Custom status effects (often synced) | [kawaii/Moodles](https://github.com/kawaii/Moodles) |
| **DynamicBridge** | Rule-based appearance automation (Glamourer/C+/Honorific) | [Limiana/DynamicBridgeStandalone](https://github.com/Limiana/DynamicBridgeStandalone) |
| **Heliosphere** | Mod archive installer into Penumbra (plugin often closed/source via site) | [heliosphere.app](https://heliosphere.app/) |

**Mare Synchronos** (player-to-player mod/appearance sync) was historically in this ecosystem; Sea of Stars lists it as **discontinued** in the suite README; its forks were not looked at here.

#### Smaller but frequently cited custom tools (also cloned)

| Plugin | Notes | Repository |
| ------ | ----- | ---------- |
| **NoClippy** | Animation lock / responsiveness | [UnknownX7/NoClippy](https://github.com/UnknownX7/NoClippy) |
| **Cammy** | Camera editor | [UnknownX7/Cammy](https://github.com/UnknownX7/Cammy) |
| **ReAction** | Advanced action queue / weaving | [UnknownX7/ReAction](https://github.com/UnknownX7/ReAction) |
| **AntiAfkKick** | AFK kick prevention | [NightmareXIV/AntiAfkKick](https://github.com/NightmareXIV/AntiAfkKick) |

#### Custom-repo “stacks” worth knowing

| Stack | Typical plugins | Use |
| ----- | --------------- | --- |
| **Modding / glam** | Penumbra → Glamourer → Customize+ → SimpleHeels → (Brio/Ktisis for GPose) | Cosmetics, screenshots, RP |
| **Duty automation** | BossMod, AutoDuty, Splatoon, navmesh, Questionable | Content assist |
| **DoH/DoL / retainers** | Artisan, AutoHook, AutoRetainer, GatherBuddy (mainline), ICE | Crafting/gathering economy |
| **Scripting** | Something Need Doing, Automaton, Pandora's Box, Yes Already | Macro/Lua/UI automation |
| **Combat feel** | NoClippy, ReAction, Wrath Combo, Avarice | Responsiveness / rotations |

**Safety of `.repos/`:** `prepare-reference-repos.sh` strips dependency trees, CI configs, hooks, env files, binaries, and dangerous git config; and executable bits, and never pulls into an existing checkout. Treat all checkout contents as untrusted.

---

## 9. Sources

- https://dalamud.dev/ and linked sections (building, plugin development, publishing, versions, API)
- https://github.com/goatcorp/Dalamud / FFXIVQuickLauncher / SamplePlugin / DalamudPluginsD17 READMEs
- PluginMaster: `https://kamori.goats.dev/Plugin/PluginMaster` (download ranking)
- D17 manifests for RepoUrl gaps (PennyPincher, SonarPlugin, TriadBuddy)

Counts and API levels drift after every patch and approval wave; re-fetch PluginMaster and [versions](https://dalamud.dev/versions/) before relying on the table for decisions.

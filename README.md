# Shockr TA Tools

**NL:** Eén userscript voor C&C Tiberium Alliances: kaart-overlays, gevechtsinfo, economie-overzichten, chat-verbeteringen en alliance-samenwerking (targets, aanvallen, buit, layouts).

**DE:** Ein Userscript für C&C Tiberium Alliances: Karten-Overlays, Kampfinfos, Wirtschaftsübersichten, Chat-Verbesserungen und Allianz-Zusammenarbeit (Ziele, Angriffe, Beute, Layouts).

---

## What is this?

A Tampermonkey userscript for [C&C Tiberium Alliances](https://www.tiberiumalliances.com/) with 39 plugins, plus a website for your alliance.

One script replaces the old scriptpack, MaelstromTools/HuffyTools and the infernal wrapper. You no longer need a pile of separate scripts that each break in their own way: every plugin can be switched on or off with `/st plugin enable|disable <name>`. TABS V2 works without the infernal wrapper since 5.51/5.52.

**Shockr button** — one shield icon top left (drag it anywhere, the position is remembered). Click it for a grid with every Shockr panel and a **Config** button for export/import of your settings. Escape or a click outside closes it.

Solo plugins work offline; alliance plugins (marked 🌐 below) need the alliance server.

This is a rebuild based on the original [Shockr Tools](https://github.com/blacha/st) by Blayne Chard (MIT; used in-game as v4.5.3.6, NetquiK fork), which stopped working after the shockr.dev API went offline. Parts of its code were ported and are still under its MIT license — see [NOTICE](NOTICE).

## Plugins

One line per plugin. The full description of every plugin, with all its settings, is on the [info page](https://packetlab.nl/shockr/info) of the alliance website, and in-game under `/st help`. Turn a plugin on or off with `/st plugin enable <name>` / `/st plugin disable <name>`, using the name in brackets.

### Map

- **CampTracker** (`camp-tracker`) — numbered markers on the nearest Forgotten camps, outposts and bases, chat alert with clickable coordinates on a new spawn and who caused the respawn
- **BaseInfo** (`base-info`) — base number and offense/defense level at every player base on the world map
- **AttackRange** (`attack-range`) — dashed attack range circle around each of your bases
- **PlayerStatus** (`player-status`) — alliance bases coloured by online status, own bases cyan — `/st config set colors shockr|maelstrom`
- **PoiAnalyser** (`poi-analyser`) — alliance POI bonuses on the map and in the info panel
- **SectorHud** (`sector-hud`) — sector HUD with view coordinates and POIs per sector
- **TunnelInfo** (`tunnel-info`) — tunnel level, required offense and influence range
- **TunnelPoiAnalyzer** (`tunnel-poi-analyzer`) — who activates each tunnel exit, spawn-risk bases, worthless POIs — `/st tunnels`
- **MarkerNav** (`marker-nav`) — list of your map markers, click to jump to one — `/st markers`
- **Wavy** (`wavy`) — Forgotten attack waves per base
- 🌐 **MapLabels** (`map-labels`) — who views, claimed or attacked a Forgotten target, on the world map

### Combat

- **KillInfo** (`kill-info`) — plunder panel for the selected Forgotten base — `/st plunder`
- **LootSummary** (`loot-summary`) — lootable resources of a Forgotten target in the info panel, with a Tib/Crystal ratio bar
- **FormationSaver** (`formation-saver`) — save attack formations by name and load them back — `/st formation save|load|list|delete [name]`
- **ArmyOverview** (`army-overview`) — level, health and repair charges of every base in one panel — `/st army`
- **AutoRepair** (`auto-repair`) — repairs the attacking base's units right after every attack; cannot run together with RepairGuard. Off by default
- **RepairGuard** (`repair-guard`) — blocks the Repair All buttons so you don't fully repair by accident. Off by default
- **PvpAlert** (`pvp-alert`) — alarm when your base is attacked while the game is in the background
- **SupportCalibrate** (`support-calibrate`) — calibrate all support weapons on a base in one click from the world-map menu — `/st support recall [base]`
- **GhoztWatch** (`ghozt-watch`) — follow up to 20 enemy players over time, with chat alerts — `/st ghoztwatch [add|remove <name>|list|clear]`. Off by default
- 🌐 **AttackTracker** (`attack-tracker`) — logs your won and lost attacks on Forgotten targets (loot, CP, RT and RP) from your combat reports; PvP never leaves the browser

### Economy

- **ProductionOverview** (`production-overview`) — production per base per hour in one panel — `/st production`
- **ResourceOverview** (`resource-overview`) — storage per base: how full, and when it is full — `/st resources`
- **UpgradePriority** (`upgrade-priority`) — which production building to upgrade first, per resource, over all bases — `/st upgrades [tib|cry|power|credits]`
- **UpgradeCalc** (`upgrade-calc`) — upgrade cost and saving time per building of the current base. Off by default
- **AutoCollect** (`auto-collect`) — collects the resource packages of all your bases every few minutes. Off by default
- **TransferAll** (`transfer-all`) — pull all tiberium or crystal into one base in one click
- **McvTimer** (`mcv-timer`) — progress to the next MCV in a small movable panel, with expected dates from your loot and from the measured rise — `/st mcv`. Off by default

### QoL

- **BaseStatus** (`base-status`) — cooldown, protection, alert and support weapon of every base, with Recall — `/st basestatus`
- **ChatHelper** (`chat-helper`) — clickable coordinates, BB-code shortcuts and contacts in chat — `/chelp`
- **ChatManager** (`chat-manager`) — longer chat history, your name highlighted, clickable links, unread counts, resizable chat. Off by default
- **MovableMenu** (`movable-menu`) — drag game windows and menus to another spot
- **MissionHider** (`mission-hider`) — hides the mission tracker on the left. Off by default
- **SpamBlock** (`spam-block`) — hide in-game mail from players you block — `/st blocklist`

### Alliance

- 🌐 **LayoutScanner** (`layout-scanner`) — scans nearby Forgotten base layouts for the alliance — `/st scan`
- 🌐 **AllianceScanner** (`alliance-scanner`) — scans the base layouts of your alliance members — `/st scanalliance`
- 🌐 **TargetWatcher** (`target-watcher`) — tells the alliance which target you are looking at, warns when a mate looks at the same one
- 🌐 **TargetBoard** (`target-board`) — in-game overview of alliance targets: who is watching and who is attacking — `/st targets`
- 🌐 **WatchList** (`watch-list`) — claim Forgotten targets you intend to attack — `/st watch [force]`, `/st unwatch [all]`

## Installation

Step-by-step instructions: **<https://packetlab.nl/shockr/install>**. See also [INSTALL.md](INSTALL.md) (NL + DE).

Quick version:

1. Install [Tampermonkey](https://www.tampermonkey.net/)
2. Open `dist/shockr-ta-tools.user.js` → click "Install"
3. Reload the game

### Choose your language and type commands

**Language:** click the shield icon in the top-left → **Config** → **Language** (English, Deutsch, Nederlands). Applies immediately. Or type `/st config set language de`.

**Commands** go in the normal chat box at the bottom of the game, where you also write messages; then press Enter. Start the line with `/st`, without quotation marks: with anything before it, the line is sent as normal chat.

**Config → Import** only takes the full text from `/st config export`, not commands.

### Connect to the alliance server

The alliance plugins need the server and a personal key. Get the **enrollment code** privately from your alliance leader (never post it in the alliance chat; it is not in the script or this repo) and type, in one go:

```
/st config set api.url https://packetlab.nl/shockr?code=YOUR_CODE
```

The code is split off the URL and used to register you right away; only the URL is stored. The popup then shows your personal key (you need it with your player name to log in to the website) and your backup code.

Alternative, in two steps:

1. `/st config set api.url https://packetlab.nl/shockr`
2. `/st register` — a popup asks for the enrollment code (skipped step 1? It also asks for the server address, already filled in)

**Lost the key but still have it from an export?** `/st register` → "I still have my key" → paste it. The key simply becomes active again in this browser. Registering again (e.g. new browser) gives you a new key and invalidates the old one. `/st status` shows whether you are registered.

### Updating without losing your settings

The script checks for updates by itself (daily) and installs them automatically — the header's `@updateURL` points at this repo's `dist/shockr-ta-tools.user.js` on `main`. Normally you don't have to do anything. The game chat tells you when a newer version is out, with a link to update right away; a dot on the shield icon stays until you are up to date. Reload the game (F5) after updating.

Want it right away? Click the Tampermonkey icon in your browser → **Check for userscript updates**. Or click the install link on GitHub again — Tampermonkey recognises the script and updates it in place.

**Never do this:**
- Delete the script and install it again
- Tampermonkey → Utilities → Import
- Drag a `.user.js` file into the Tampermonkey dashboard

With those three methods Tampermonkey wipes your settings **and** your API key (it creates the script as a new one, with new storage). You would have to register again.

**Backup:** after registering, run `/st config export` once and keep the code (the register popup shows it right away). If things do go wrong, `/st config import` puts everything back — or choose "I still have my key" in `/st register` and paste just the key.

**Troubleshooting — `[ST] no server configured` or key gone after an update:** you updated via Tampermonkey → Import or by deleting and reinstalling. Fix: `/st register`; if you have an export code, choose "I still have my key" and paste the key, otherwise create a new key.

## Chat Commands

All configuration via in-game chat. `/st help` shows the same list in the game (popup; `/st config set help.popup false` puts it in the chat). Plugin commands only work while that plugin is enabled.

| Command | Description |
|---------|-------------|
| `/st help` | Overview of all commands, plugins and useful settings |
| `/st status` | Plugin status and whether you are registered with the alliance server |
| `/st version` | Show the script version |
| `/st register` | Register with the alliance server (personal key) |
| `/st plugin list` | Show all plugins (on/off) |
| `/st plugin enable <name>` | Enable a plugin |
| `/st plugin disable <name>` | Disable a plugin |
| `/st menu add\|remove <plugin>` | Show/hide a plugin in the Plugins menu |
| `/st config set <key> <value>` | Change a setting |
| `/st config get <key>` | Show a setting |
| `/st config list` | Show all settings |
| `/st config export` | Copy all settings (incl. your key) as text — for another world/browser |
| `/st config import [text]` | Put settings from `/st config export` back |
| `/st plunder` | Toggle the plunder panel (KillInfo) |
| `/st scan` | Scan nearby FG bases now (LayoutScanner) |
| `/st scanalliance` | Scan alliance bases now (AllianceScanner) |
| `/st watch [force]` | Claim the selected FG target (`force`: claim anyway) |
| `/st unwatch [all]` | Remove your claim on the selected target (`all`: every claim) |
| `/st formation save\|load\|list\|delete [name]` | Save/load attack formations |
| `/st targets` | Open/close the Target Watch panel |
| `/st markers` | Open/close the Marker Navigator (your map markers) |
| `/st production` | Open/close the production overview |
| `/st resources` | Open/close the resource (storage) overview |
| `/st army` | Open/close the army overview |
| `/st mcv` | Show/hide the MCV timer panel |
| `/st basestatus` | Open/close the base status panel |
| `/st upgrades [tib\|cry\|power\|credits]` | Open/close the upgrade priority panel (optional tab) |
| `/st support recall [base]` | Recall all support, or the support of one base |
| `/st tunnels` | Open/close the Tunnel & POI Analyzer |
| `/st blocklist` | Open/close the block list (SpamBlock) |
| `/st blocklist remove <name>` | Unblock a player: their mail shows again |
| `/st ghoztwatch [add\|remove <name>\|list\|clear]` | GhoztWatch: watch an enemy player, stop watching, list, clear; without arguments the panel |

### Language

All chat messages, panels and `/st` output are available in English, German and Dutch (default: English). Switching applies immediately:

```
/st config set language nl    # en | de | nl
```

## Website

The alliance server at <https://packetlab.nl/shockr> has a website for your alliance. Log in with your player name and your personal key.

| Page | What it shows |
|------|---------------|
| **⚔ Bases** | Scanned Forgotten and player bases with layout, defense/offense and scan history; sort and filter by freshness |
| **🗡 Attacks** | Who attacked what, per tunnel, with filters per player, day and target type |
| **💰 Loot** | Loot per target over a period (today, 3 or 7 days), per target type |
| **📌 WatchList** | Forgotten targets your alliance has claimed, and by whom |
| **🛡 War** | Won and lost attacks per target and sector, for the alliance leadership only |
| **🧩 Layouts** | Base layouts with resource spots, to compare and pick targets |
| **ℹ Info** | Notices (if any), current version with changelog, roadmap, installation, troubleshooting, all commands and plugins |

### Self-hosting

The `server/` directory contains the FastAPI backend behind the website. See [docs/DEPLOY.md](docs/DEPLOY.md) for deployment and [docs/SECURITY.md](docs/SECURITY.md) for the security design.

## Build from Source

```bash
npm install
node build.js
# Output: dist/shockr-ta-tools.user.js
```

## Credits

- **Shockr** (Blayne Chard) — original author, [blacha/st](https://github.com/blacha/st)
- **NetquiK [SoO]** — maintained fork
- **Ghoϟt** — rebuild (v5.0.0+), alliance scanner and website

## License

GPL-3.0-or-later — see [LICENSE](LICENSE). Shockr TA Tools is free software: you can redistribute and/or modify it under the terms of the GNU General Public License version 3 or (at your option) any later version. Code taken over from other userscripts names its source and license in the file (see [docs/LICENTIES_DERDEN.md](docs/LICENTIES_DERDEN.md)). MIT-licensed parts from the original Shockr Tools: see [NOTICE](NOTICE).

## A note on licensing and attribution

Shockr Alliance Tools started as a rebuild of community scripts for Tiberium Alliances, many of which were abandoned years ago. We have put considerable effort into tracing the origin of every piece of code, identifying the original authors and their licenses, and either rewriting code where the license did not allow reuse or crediting it properly where it did. The full inventory is in [docs/LICENTIES_DERDEN.md](docs/LICENTIES_DERDEN.md).

We may still have missed something. If you are the author of code or assets used here and believe we have not credited you correctly, or if you object to the way your work is used, please open an issue or contact Ghozt on the TA forum. We will work with you to resolve it properly — whether that means adding attribution, changing the license note, or replacing the code.

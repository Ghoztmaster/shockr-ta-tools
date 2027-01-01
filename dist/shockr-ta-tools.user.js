// ==UserScript==
// @name            Shockr - Tiberium Alliances Tools
// @author          Ghozt [SoO] (original: Shockr, fixed by NetquiK [SoO])
// @license         GPL-3.0-or-later
// @description     Camp tracker, kill info, player status, alliance recon, upgrade calculator, target watcher, attack tracker, watchlist, base info, attack range, map labels, tunnel info, formation saver, wavy, loot summary, chat helper, spam blocker, PvP alert & enemy player watch for C&C Tiberium Alliances
// @match           https://*.alliances.commandandconquer.com/*/index.aspx*
// @grant           GM_getValue
// @grant           GM_setValue
// @version         5.59.3
// @homepage        https://github.com/Ghoztmaster/shockr-ta-tools
// @updateURL       https://raw.githubusercontent.com/Ghoztmaster/shockr-ta-tools/main/dist/shockr-ta-tools.user.js
// @downloadURL     https://raw.githubusercontent.com/Ghoztmaster/shockr-ta-tools/main/dist/shockr-ta-tools.user.js
// ==/UserScript==

/*
A note on licensing and attribution

Shockr Alliance Tools started as a rebuild of community scripts for Tiberium
Alliances, many of which were abandoned years ago. We have put considerable
effort into tracing the origin of every piece of code, identifying the
original authors and their licenses, and either rewriting code where the
license did not allow reuse or crediting it properly where it did. The full
inventory is in docs/LICENTIES_DERDEN.md.

We may still have missed something. If you are the author of code or assets
used here and believe we have not credited you correctly, or if you object to
the way your work is used, please open an issue or contact Ghozt on the TA
forum. We will work with you to resolve it properly — whether that means
adding attribution, changing the license note, or replacing the code.

------------------------------------------------------------------------------

Shockr TA Tools
Copyright (C) 2026 Ghozt [SoO]
Licensed under the GNU General Public License v3 or later (see LICENSE).

This project is a rebuild of Shockr Tools by Blayne Chard
(https://github.com/blacha/st, archived 2020). Parts of the following files
are derived from that MIT-licensed code (ported from TypeScript to JavaScript
and modified); those parts remain available under the MIT license below:

  lib/packer.js                <- packages/clientlib-util/src/util/base.n.ts, base.62.ts, pack/*.packer.ts
  lib/clientlib-patch.js       <- packages/clientlib-util/src/patch/patch.data.ts, client.patcher.ts
  lib/city-util.js             <- packages/clientlib-util/src/util/city.ts
  lib/scanner-util.js          <- packages/clientlib-util/src/util/city.scan.ts
  lib/cli.js                   <- packages/st-extension/src/st.cli.ts
  plugins/camp-tracker.js      <- packages/st-extension/src/plugins/camp.tracker/camp.tracker.ts
  plugins/player-status.js     <- packages/st-extension/src/plugins/player.status/player.status.ts
  plugins/alliance-scanner.js  <- packages/st-extension/src/plugins/alliance.scanner/alliance.scanner.ts
  plugins/layout-scanner.js    <- packages/st-extension/src/plugins/layout/layout.ts

------------------------------------------------------------------------------

MIT License

Copyright (c) 2020 Blayne Chard

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

(function () {
function __stBundle(__stInfo) {
var ShockrTools = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // lib/main.js
  var main_exports = {};
  __export(main_exports, {
    chatMessage: () => chatMessage
  });

  // <define:__ST_PLUGIN_SHORT__>
  var define_ST_PLUGIN_SHORT_default = { AllianceScanner: { en: "Scans the bases of your alliance members", de: "Scannt die Basen deiner Allianzmitglieder", nl: "Scant de bases van je alliance-leden" }, ArmyOverview: { en: "Base, defense, army and repair charges of every base in one panel", de: "Basis, Verteidigung, Armee und Reparaturladungen jeder Basis in einem Panel", nl: "Base, defense, leger en repair charges van elke base in \xE9\xE9n paneel" }, AttackRange: { en: "Attack range circle around your own bases", de: "Angriffsreichweite als Kreis um deine eigenen Basen", nl: "Aanvalsbereik als cirkel rond je eigen bases" }, AttackTracker: { en: "Logs your attacks on Forgotten targets", de: "Meldet deine Angriffe auf Forgotten-Ziele", nl: "Meldt je aanvallen op Forgotten-targets" }, AutoCollect: { en: "Collects the resource packages of all your bases automatically", de: "Sammelt die Ressourcenpakete aller deiner Basen automatisch ein", nl: "Verzamelt de resource-pakketten van al je bases automatisch" }, AutoRepair: { en: "Repairs damaged units right after every attack", de: "Repariert besch\xE4digte Einheiten direkt nach jedem Angriff", nl: "Repareert beschadigde units direct na elke aanval" }, BaseInfo: { en: "Offense/defense level and number at player bases", de: "Offensiv-/Defensivlevel und Nummer an Spielerbasen", nl: "Offense-/defense-level en nummer bij spelerbases" }, BaseStatus: { en: "One panel with cooldown, protection, alert and support weapon of every base", de: "Ein Panel mit Cooldown, Schutz, Alarm und Unterst\xFCtzungswaffe jeder Basis", nl: "E\xE9n paneel met cooldown, protection, alert en support weapon van elke base" }, CampTracker: { en: "FG base markers on the world map", de: "FG-Basen-Markierungen auf der Weltkarte", nl: "FG-base markers op de wereldkaart" }, ChatHelper: { en: "Clickable coordinates, BB-code shortcuts and contacts in chat", de: "Anklickbare Koordinaten, BB-Code-K\xFCrzel und Kontakte im Chat", nl: "Klikbare co\xF6rdinaten, BB-code-sneltoetsen en contacten in de chat" }, ChatManager: { en: "Chat: close at start, longer history, your name highlighted, links clickable", de: "Chat: beim Start schlie\xDFen, l\xE4ngerer Verlauf, dein Name hervorgehoben, Links anklickbar", nl: "Chat: dichtklappen bij opstarten, langere geschiedenis, je naam gemarkeerd, links klikbaar" }, FormationSaver: { en: "Save attack formations by name and load them back", de: "Angriffsformationen unter einem Namen speichern und laden", nl: "Aanvalsformaties op naam opslaan en terugladen" }, GhoztWatch: { en: "Follow enemy players over time, with chat alerts", de: "Feindliche Spieler \xFCber Zeit verfolgen, mit Chat-Meldungen", nl: "Vijandelijke spelers over tijd volgen, met chatmeldingen" }, KillInfo: { en: "Plunder panel for the selected Forgotten base", de: "Pl\xFCnder-Panel f\xFCr die gew\xE4hlte Forgotten-Basis", nl: "Plunderpaneel voor de geselecteerde Forgotten-base" }, LayoutScanner: { en: "Scans nearby Forgotten base layouts for the alliance", de: "Scannt Layouts naher Forgotten-Basen f\xFCr die Allianz", nl: "Scant layouts van Forgotten-bases in de buurt voor de alliance" }, LootSummary: { en: "Lootable resources of a Forgotten target in the info panel", de: "Pl\xFCnderbare Ressourcen eines Forgotten-Ziels im Infofenster", nl: "Plunderbare resources van een Forgotten-target in het infopaneel" }, MapLabels: { en: "Who views, claimed or attacked a Forgotten target", de: "Wer ein Forgotten-Ziel ansieht, reserviert oder angegriffen hat", nl: "Wie een Forgotten-target bekijkt, claimde of aanviel" }, MarkerNav: { en: "List of your map markers, click to jump to one", de: "Liste deiner Kartenmarkierungen, Klick springt hin", nl: "Lijst van je kaartmarkers, klik om erheen te springen" }, McvTimer: { en: "Progress to the next MCV in a small movable panel", de: "Fortschritt zum n\xE4chsten MBF in einem kleinen verschiebbaren Panel", nl: "Voortgang naar de volgende MCV in een klein verplaatsbaar paneel" }, MissionHider: { en: "Hide the mission tracker on the left", de: "Das Missionsfenster links ausblenden", nl: "De mission tracker links verbergen" }, MovableMenu: { en: "Drag game windows and menus to another spot", de: "Spielfenster und Men\xFCs an eine andere Stelle ziehen", nl: "Game-vensters en menu's naar een andere plek slepen" }, PlayerStatus: { en: "Alliance base colors by online status", de: "Allianz-Basisfarben nach Online-Status", nl: "Alliance-basekleuren op online-status" }, PoiAnalyser: { en: "Alliance POI bonuses on the map and in the info panel", de: "Allianz-POI-Boni auf der Karte und im Infofenster", nl: "Alliance-POI-bonussen op de kaart en in het infopaneel" }, ProductionOverview: { en: "Production per base per hour in one panel", de: "Produktion pro Basis pro Stunde in einem Panel", nl: "Productie per base per uur in \xE9\xE9n paneel" }, PvpAlert: { en: "Alarm when your base is attacked while the game is in the background", de: "Alarm, wenn deine Basis angegriffen wird, w\xE4hrend das Spiel im Hintergrund ist", nl: "Alarm als je base wordt aangevallen terwijl de game op de achtergrond staat" }, RepairGuard: { en: "Blocks the Repair All buttons", de: "Blockiert die Repair-All-Buttons", nl: "Blokkeert de Repair All-knoppen" }, ResourceOverview: { en: "Storage per base: how full, and when it is full", de: "Lager pro Basis: wie voll, und wann es voll ist", nl: "Opslag per base: hoe vol, en wanneer hij vol is" }, SectorHud: { en: "Sector HUD with view coordinates and POIs per sector", de: "Sektor-HUD mit Ansichtskoordinaten und POIs pro Sektor", nl: "Sector-HUD met kijkco\xF6rdinaten en POI's per sector" }, SpamBlock: { en: "Hide in-game mail from players you block", de: "Ingame-Mails blockierter Spieler ausblenden", nl: "In-game mail van geblokkeerde spelers verbergen" }, SupportCalibrate: { en: "Calibrate all support weapons on a base in one click from the world-map menu", de: "Alle Unterst\xFCtzungswaffen mit einem Klick im Weltkarten-Men\xFC auf eine Basis kalibrieren", nl: "Alle support weapons met \xE9\xE9n klik vanuit het wereldkaart-menu op een base kalibreren" }, TargetBoard: { en: "In-game overview of alliance targets \u2014 who is watching and who is attacking", de: "In-Game-\xDCbersicht der Allianz-Ziele \u2014 wer schaut und wer greift an", nl: "In-game overzicht van alliance-targets \u2014 wie kijkt en wie valt aan" }, TargetWatcher: { en: "Tells the alliance which target you are looking at", de: "Zeigt der Allianz, welches Ziel du ansiehst", nl: "Laat de alliance zien welk target je bekijkt" }, TransferAll: { en: "Pull all tiberium and crystal into one base in one click", de: "Alles Tiberium und Kristall mit einem Klick in eine Basis holen", nl: "Alle tiberium en crystal met \xE9\xE9n klik naar \xE9\xE9n base halen" }, TunnelInfo: { en: "Tunnel level, required offense and influence range", de: "Tunnel-Level, ben\xF6tigte Offensive und Einflussbereich", nl: "Tunnel-level, benodigde offense en invloedsbereik" }, TunnelPoiAnalyzer: { en: "Who activates each tunnel exit, spawn-risk bases, worthless POIs", de: "Wer Tunnelausg\xE4nge aktiviert, Basen mit Spawn-Risiko, wertlose POIs", nl: "Wie tunnel exits activeert, bases met spawn-risico, waardeloze POI's" }, UpgradeCalc: { en: "Upgrade cost and saving time per building", de: "Upgrade-Kosten und Sparzeit pro Geb\xE4ude", nl: "Upgrade-kosten en spaartijd per gebouw" }, UpgradePriority: { en: "Which production building to upgrade first, per resource, over all bases", de: "Welches Produktionsgeb\xE4ude zuerst ausbauen, pro Ressource, \xFCber alle Basen", nl: "Welk productiegebouw eerst upgraden, per resource, over alle bases" }, WatchList: { en: "Claim Forgotten targets you intend to attack", de: "Forgotten-Ziele reservieren, die du angreifen willst", nl: "Forgotten-targets claimen die je wilt aanvallen" }, Wavy: { en: "Forgotten attack waves per base", de: "Forgotten-Angriffswellen pro Basis", nl: "Forgotten-aanvalsgolven per base" } };

  // <define:__ST_WHATS_NEW__>
  var define_ST_WHATS_NEW_default = { en: 'CampTracker, who caused the respawn: one destroyed target names at most one new spawn; with two spawns only the nearest gets the name, with "?"', de: 'CampTracker, wer den Respawn ausgel\xF6st hat: ein zerst\xF6rtes Ziel gibt h\xF6chstens einem neuen Spawn einen Namen; bei zwei Spawns bekommt nur der n\xE4chstgelegene den Namen, mit "?"', nl: 'CampTracker, wie de repop veroorzaakte: \xE9\xE9n vernietigd target geeft hooguit \xE9\xE9n nieuwe spawn een naam; bij twee spawns krijgt alleen de dichtstbijzijnde de naam, met "?"' };

  // lib/game-ready.js
  async function waitForGame({ maxAttempts = 200, intervalMs = 100 } = {}) {
    for (let i = 0; i < maxAttempts; i++) {
      if (isGameReady()) return true;
      await sleep(intervalMs);
    }
    return false;
  }
  function isGameReady() {
    try {
      if (typeof ClientLib === "undefined") return false;
      if (typeof qx === "undefined") return false;
      const app = qx.core.Init.getApplication();
      if (!app) return false;
      if (!app.getMenuBar()) return false;
      const md = ClientLib.Data.MainData.GetInstance();
      if (!md) return false;
      const player = md.get_Player();
      if (!player || !player.name) return false;
      return true;
    } catch {
      return false;
    }
  }
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // lib/clientlib-patch.js
  var ID = "[A-Za-z_$][\\w$]*";
  function globalizePhe({ maxAttempts = 200, intervalMs = 100, root = globalThis } = {}) {
    const attempt = () => {
      if (typeof root.phe !== "undefined") return "existing";
      const phe2 = root.webfrontend?.phe;
      if (typeof phe2 === "undefined") return null;
      root.phe = phe2;
      return "set";
    };
    return new Promise((resolve) => {
      let tries = 0;
      const tick = () => {
        let r = null;
        try {
          r = attempt();
        } catch {
        }
        if (r) return resolve(r);
        if (++tries >= maxAttempts) return resolve(false);
        setTimeout(tick, intervalMs);
      };
      tick();
    });
  }
  function findInFunction(proto, funcName, patterns, matchGroup = 1) {
    const func = proto[funcName];
    if (typeof func !== "function") return null;
    const src = func.toString();
    for (const re of patterns) {
      const m = src.match(re);
      if (m && m[matchGroup]) return m[matchGroup];
    }
    return null;
  }
  function matchSource(src, patterns, accept = () => true) {
    for (const re of patterns) {
      const m = src.match(re);
      if (m && accept(m)) return m;
    }
    return null;
  }
  function findFunctionByContent(proto, searchFor) {
    for (const name of Object.keys(proto)) {
      if (typeof proto[name] !== "function") continue;
      const src = proto[name].toString();
      if (src.includes(searchFor)) return { name, src };
    }
    return null;
  }
  function defineGetter(proto, publicName, obfuscatedName) {
    if (typeof proto[publicName] !== "undefined") return;
    Object.defineProperty(proto, publicName, {
      configurable: true,
      get() {
        return this[obfuscatedName];
      }
    });
  }
  function defineFieldMethod(proto, publicName, obfuscatedName) {
    if (typeof proto[publicName] === "function") return;
    proto[publicName] = function() {
      return this[obfuscatedName];
    };
  }
  function applyPatches(patches) {
    return patches.map((patch) => {
      const result = { name: patch.name, ok: true, failed: [], matched: {} };
      let proto;
      try {
        proto = patch.getProto();
      } catch (err) {
        return { name: patch.name, ok: false, error: `prototype not found: ${err.message}` };
      }
      for (const prop of patch.properties) {
        if (prop.resolver) {
          try {
            const resolved = prop.resolver(proto);
            if (resolved !== false) {
              result.matched[prop.publicName] = resolved || "(custom)";
            } else {
              result.ok = false;
              result.failed.push(prop.publicName);
            }
          } catch {
            result.ok = false;
            result.failed.push(prop.publicName);
          }
        } else {
          const obfName = findInFunction(
            proto,
            prop.funcName || "$ctor",
            prop.patterns,
            prop.matchGroup || 1
          );
          if (obfName) {
            if (prop.kind === "method") defineFieldMethod(proto, prop.publicName, obfName);
            else defineGetter(proto, prop.publicName, obfName);
            result.matched[prop.publicName] = obfName;
          } else {
            result.ok = false;
            result.failed.push(prop.publicName);
          }
        }
      }
      return result;
    });
  }
  var UNIT_PATTERNS = [
    // 2026-09: for(t in{d:this.TBXDNO}...for(i in{d:this.IPEJRQ}
    /\{d:this\.([A-Z]{6})\}\.d\.d\).*\{d:this\.([A-Z]{6})\}/,
    // infernal wrapper 1.52: for(.+a:this.XXXX...a:this.YYYY
    /for ?\(.+[a-z]:this\.([A-Z]{6}).+[a-z]:this\.([A-Z]{6})/,
    // any name length, whitespace and newlines allowed: {d: this.X} ... {d: this.Y}
    new RegExp(String.raw`\{\s*\w+\s*:\s*this\.(${ID})\s*\}[\s\S]*\{\s*\w+\s*:\s*this\.(${ID})\s*\}`)
  ];
  var SIM_PATTERNS = [
    // infernal wrapper 1.52 (game 22.x and later)
    /this\.([a-zA-Z]+)=\(new \$I\.([a-zA-Z]+)\)\..+\{this\.\1\.([a-zA-Z]+)\((?:false|!1)\)/,
    // optional parentheses around `new`, whitespace, newlines, any identifier
    new RegExp(String.raw`this\.(${ID})\s*=\s*\(?\s*new\s+\$I\.(${ID})\s*\)?[\s\S]+\{\s*this\.\1\.(${ID})\(\s*(?:false|!1|0)\s*\)`),
    // the step call not right after `{` (e.g. `;this.X.Y(!1)` or `while(this.X.Y(!1))`)
    new RegExp(String.raw`this\.(${ID})\s*=\s*\(?\s*new\s+\$I\.(${ID})\s*\)?[\s\S]+[;,(&|]\s*this\.\1\.(${ID})\(\s*(?:false|!1|0)\s*\)`)
  ];
  function findSimulation(proto) {
    const lib = typeof $I !== "undefined" ? $I : null;
    const accept = (m) => typeof lib?.[m[2]]?.prototype?.[m[3]] === "function";
    const names2 = ["StartBattle", ...Object.keys(proto).filter((n) => n !== "StartBattle")];
    for (const name of names2) {
      let fn;
      try {
        fn = proto[name];
      } catch {
        continue;
      }
      if (typeof fn !== "function") continue;
      const src = fn.toString();
      if (!src.includes("$I.")) continue;
      const m = matchSource(src, SIM_PATTERNS, accept);
      if (m) return { field: m[1], cls: m[2], step: m[3] };
    }
    return null;
  }
  var PATCHES = [
    {
      name: "WorldObjectNPCCamp",
      getProto: () => ClientLib.Data.WorldSector.WorldObjectNPCCamp.prototype,
      properties: [
        {
          publicName: "$CampType",
          funcName: "$ctor",
          patterns: [
            // 2026-09: this.TBDAVQ=e>>22&$I.YKSGFB.Event
            /this\.([A-Z]{6})=e>>22&/,
            // older: this.XXXX=(*e*>>(22|0x16))
            /this\.([A-Z]{6})=\(*[a-z]\>?>>(22|0x16)\)?/
          ]
        },
        {
          publicName: "$Level",
          funcName: "$ctor",
          patterns: [
            // 2026-09: this.PSHQNJ=Math.floor(Math.floor(this.NXRIFD+.5))
            /this\.([A-Z]{6})=Math\.floor\(Math\.floor\(/,
            // older: this.XXXX=(((e>>4...
            /this\.([A-Z]{6})=\(\(?\(?[a-z]>>>?4/
          ]
        },
        {
          publicName: "$Id",
          funcName: "$ctor",
          patterns: [
            // 2026-09: first unconditional JTCQOG after conditionals
            // o&&(...),this.YQTCJB=(u.$r=
            /\),this\.([A-Z]{6})=\(u\.\$r=\$I\.[A-Z]{6}\.JTCQOG/,
            // older: &.*=-1,}?this.XXXX=(
            /\&.*=-1[,;]\}?this\.([A-Z]{6})=\(/
          ]
        }
      ]
    },
    {
      name: "WorldObjectNPCBase",
      getProto: () => ClientLib.Data.WorldSector.WorldObjectNPCBase.prototype,
      properties: [
        {
          publicName: "$Level",
          funcName: "$ctor",
          patterns: [
            // 2026-09: this.YPKZKK=Math.floor(Math.floor(this.HUTUEI+.5))
            /this\.([A-Z]{6})=Math\.floor\(Math\.floor\(/,
            /this\.([A-Z]{6})=\(\(?\(?[a-z]>>>?4/
          ]
        },
        {
          publicName: "$Id",
          funcName: "$ctor",
          patterns: [
            // 2026-09: first unconditional JTCQOG — this.NZFAHM=(u.$r=
            /\),this\.([A-Z]{6})=\(u\.\$r=\$I\.[A-Z]{6}\.JTCQOG/,
            /.*[a-z][;,]this\.([A-Z]{6})=\(/
          ]
        }
      ]
    },
    {
      name: "WorldObjectCity",
      getProto: () => ClientLib.Data.WorldSector.WorldObjectCity.prototype,
      properties: [
        // $PlayerId / $AllianceId removed in 5.31.0: seen live (2026-10-29) the field
        // matched as $PlayerId was a small index (e>>22&1023) and the one matched as
        // $AllianceId held the PLAYER id. Use the region vis object's
        // get_PlayerId() / get_AllianceId() instead (base-info, tunnel-poi-analyzer).
        {
          publicName: "$Id",
          funcName: "$ctor",
          patterns: [
            // 2026-09: first unconditional JTCQOG
            /\),this\.([A-Z]{6})=\(u\.\$r=\$I\.[A-Z]{6}\.JTCQOG/,
            /.*[a-z]\+=[a-z][;,]this\.([A-Z]{6})=\(.*[a-z]\+=[a-z].*[a-z]\+=/
          ]
        }
      ]
    },
    {
      name: "CityUnits",
      getProto: () => ClientLib.Data.CityUnits.prototype,
      properties: [
        {
          publicName: "$OffenseUnits",
          funcName: "HasUnitMdbId",
          patterns: UNIT_PATTERNS,
          matchGroup: 1
          // first collection = offense
        },
        {
          publicName: "$DefenseUnits",
          funcName: "HasUnitMdbId",
          patterns: UNIT_PATTERNS,
          matchGroup: 2
          // second collection = defense
        },
        // 5.51.0: wrapper methods for TABS — city.get_CityUnitsData().get_OffenseUnits().d
        {
          publicName: "get_OffenseUnits",
          kind: "method",
          funcName: "HasUnitMdbId",
          patterns: UNIT_PATTERNS,
          matchGroup: 1
        },
        {
          publicName: "get_DefenseUnits",
          kind: "method",
          funcName: "HasUnitMdbId",
          patterns: UNIT_PATTERNS,
          matchGroup: 2
        }
      ]
    },
    // 5.51.0: wrapper functions for TABS — bG.get_Simulation().DoStep(false)
    {
      name: "Battleground",
      getProto: () => ClientLib.Vis.Battleground.Battleground.prototype,
      properties: [
        {
          publicName: "get_Simulation",
          resolver(proto) {
            const sim = findSimulation(proto);
            if (!sim) return false;
            defineFieldMethod(proto, "get_Simulation", sim.field);
            return sim.field;
          }
        },
        {
          publicName: "DoStep",
          resolver(proto) {
            const sim = findSimulation(proto);
            if (!sim) return false;
            const simProto = $I[sim.cls].prototype;
            if (typeof simProto.DoStep !== "function") simProto.DoStep = simProto[sim.step];
            return `$I.${sim.cls}.prototype.${sim.step}`;
          }
        }
      ]
    },
    {
      name: "CommunicationManager",
      getProto: () => ClientLib.Net.CommunicationManager.prototype,
      properties: [
        {
          publicName: "$Poll",
          resolver(proto) {
            const fn = findFunctionByContent(proto, '"Poll"');
            if (!fn) return null;
            if (typeof proto["$Poll"] === "undefined") {
              proto["$Poll"] = proto[fn.name];
            }
            return null;
          }
        }
      ]
    }
  ];

  // lib/config.js
  var SYNC_SUFFIX = "-gm-sync";
  var gmConfig = null;
  var CONFIG_LOST_MESSAGE = '[ST] Config niet gevonden in localStorage en GM-storage. Als je het script via "Importeren" hebt bijgewerkt, is je config gewist. Gebruik /st config import met je export-code, of /st register.';
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("st-gm-config", (e) => {
      try {
        const parsed = JSON.parse(e.detail);
        const cfg = parsed && parsed.config;
        gmConfig = cfg && typeof cfg === "object" && !Array.isArray(cfg) ? cfg : {};
      } catch {
        gmConfig = null;
      }
    });
    try {
      window.dispatchEvent(new CustomEvent("st-gm-request"));
    } catch {
    }
  }
  var same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function mergeWithGm(local, gm, base) {
    const merged = { ...local };
    for (const [k, v] of Object.entries(gm || {})) {
      if (v === void 0 || v === null) continue;
      if (!(k in merged)) {
        merged[k] = v;
      } else if (base && k in base && same(merged[k], base[k]) && !same(merged[k], v)) {
        merged[k] = v;
      }
    }
    return merged;
  }
  var Config = class {
    /**
     * @param {string} storageKey — localStorage key for all config
     * @param {object|null} [gm] — GM mirror config; defaults to what the bootstrapper sent
     */
    constructor(storageKey = "st-config", gm = gmConfig) {
      this.storageKey = storageKey;
      this.data = {};
      this.isNew = true;
      this.configLost = false;
      this._gm = gm && typeof gm === "object" ? gm : null;
      this._synced = null;
      this.load();
    }
    load() {
      let raw = null;
      try {
        raw = localStorage.getItem(this.storageKey);
        if (raw) this.data = JSON.parse(raw);
      } catch {
        this.data = {};
      }
      this.isNew = !raw;
      if (!this._gm) return;
      const base = this._readSync();
      this.configLost = !raw && base !== null && Object.keys(this._gm).length === 0;
      if (this.configLost) console.warn(CONFIG_LOST_MESSAGE);
      const before = JSON.stringify(this.data);
      this.data = mergeWithGm(this.data, this._gm, base);
      if (Object.keys(this._gm).length) this.isNew = false;
      this._synced = { ...this._gm };
      this.save(JSON.stringify(this.data) !== before);
      this._writeSync();
    }
    /**
     * Pin `<plugin>.enabled` for plugins whose default changed, so the new default
     * only reaches fresh installs. Unset key: fresh install -> the plugin's current
     * default, existing install -> the old default from `legacyDefaults`. A key the
     * player set is never touched. After this runs the key is always stored,
     * so later startups (when isNew is false) can't flip it.
     * @param {Array<{name: string, defaultEnabled?: boolean}>} plugins
     * @param {Object<string, boolean>} legacyDefaults — plugin name -> old default
     */
    pinChangedDefaults(plugins, legacyDefaults) {
      for (const plugin of plugins) {
        if (!(plugin.name in legacyDefaults)) continue;
        const key = `${plugin.name}.enabled`;
        if (this.get(key) !== void 0) continue;
        this.set(key, this.isNew ? plugin.defaultEnabled !== false : legacyDefaults[plugin.name]);
      }
    }
    /** @param {boolean} [writeLocal=true] — false: only mirror, localStorage is already current */
    save(writeLocal = true) {
      if (writeLocal) {
        try {
          localStorage.setItem(this.storageKey, JSON.stringify(this.data));
        } catch (e) {
          console.warn("[ST] Config save failed:", e);
        }
      }
      this._mirror();
    }
    /** Send every key that differs from what GM holds (also catches direct `data` writes, e.g. import). */
    _mirror() {
      if (!this._synced) return;
      const keys = /* @__PURE__ */ new Set([...Object.keys(this.data), ...Object.keys(this._synced)]);
      let changed = false;
      for (const k of keys) {
        const v = this.data[k];
        if (same(v, this._synced[k])) continue;
        const detail = v === void 0 ? { key: k } : { key: k, value: v };
        try {
          window.dispatchEvent(new CustomEvent("st-config-changed", { detail: JSON.stringify(detail) }));
        } catch {
        }
        if (v === void 0) delete this._synced[k];
        else this._synced[k] = v;
        changed = true;
      }
      if (changed) this._writeSync();
    }
    _readSync() {
      try {
        const raw = localStorage.getItem(this.storageKey + SYNC_SUFFIX);
        const v = raw ? JSON.parse(raw) : null;
        return v && typeof v === "object" && !Array.isArray(v) ? v : null;
      } catch {
        return null;
      }
    }
    _writeSync() {
      try {
        localStorage.setItem(this.storageKey + SYNC_SUFFIX, JSON.stringify(this._synced));
      } catch {
      }
    }
    /**
     * Get a config value.
     * @param {string} key — dot-separated key, e.g. 'CampTracker.size'
     * @param {*} defaultValue — returned if key is not set
     */
    get(key, defaultValue = void 0) {
      const val = this.data[key.toLowerCase()];
      return val !== void 0 ? val : defaultValue;
    }
    /**
     * Set a config value and persist.
     * @param {string} key
     * @param {*} value — pass undefined to delete
     */
    set(key, value) {
      const k = key.toLowerCase();
      if (value === void 0) {
        delete this.data[k];
      } else {
        this.data[k] = value;
      }
      this.save();
    }
  };

  // lib/i18n.js
  var LANGUAGES = ["en", "de", "nl"];
  var DEFAULT_LANGUAGE = "en";
  var STRINGS = {
    en: {
      // ── Core ──
      loaded: "v{version} loaded \u2014 {active}/{total} plugins active",
      patchFailed: "\u26A0 Patch failed: {names} \u2014 some features may not work. Check for a script update.",
      pluginStartFailed: "\u26A0 {name} failed to start: {error}",
      unknownPlugin: "Unknown plugin. Available: {names}",
      pluginEnabledMsg: "{name} enabled",
      pluginDisabledMsg: "{name} disabled",
      pluginExcludedOff: "{off} turned off \u2014 cannot run together with {on}",
      pluginUsage: "Usage: /st plugin list|enable|disable <name>",
      pluginReselectHint: "{name}: visible after selecting the object again",
      menuUsage: "Usage: /st menu add|remove <plugin>",
      menuAdded: "{name} shown in the Plugins menu",
      menuRemoved: "{name} hidden from the Plugins menu",
      statusHeader: "Shockr Tools v{version} \u2014 status",
      pluginEnabled: "on",
      pluginDisabled: "off",
      versionLine: "Shockr TA Tools v{version}",
      // ── CLI ──
      noConfig: "No config set",
      configUsage: "Usage: /st config set|get|list <key> [value] \u2014 /st config export|import",
      configExportTitle: "Export Shockr config",
      configExportIntro: "Copy this text and on the other world type /st config import (paste field) or /st config import <text>.",
      configExportSecret: "\u26A0 Contains your personal API key \u2014 never share this text.",
      configExportChat: "Config export opened \u2014 copy the text in the panel.",
      configImportTitle: "Import Shockr config",
      configImportIntro: "Paste the text from /st config export. Imported settings overwrite the ones here; other settings stay.",
      configImportButton: "Import",
      configImportInvalid: "\u274C That is not a Shockr config export \u2014 copy the whole text from /st config export.",
      configImportDone: "\u2705 Config imported: {n} settings. Reload the game (F5) so every plugin uses them.",
      registerAlreadyHasKey: "You already have a key. Registering again makes the old one invalid. Continue?",
      registerContinue: "Continue",
      cancel: "Cancel",
      commandError: "Error: {error}",
      unknownCommand: "Unknown command: {cmd}. Type /st help",
      languageName: "English",
      languageChanged: "Language: {language}",
      configMenuLanguage: "Language",
      configImportIsCommand: "\u274C This is a command \u2014 type it in the normal chat box at the bottom of the game and press Enter. Only the text from /st config export goes here.",
      missingSlash: "Did you mean /st {cmd}? Commands start with /st \u2014 your message was sent as normal chat.",
      // ── Help ──
      helpHeader: "Shockr Tools v{version} \u2014 Commands",
      helpPlugins: "Plugins",
      helpPluginList: "show all plugins (on/off)",
      helpEnable: "Enable a plugin",
      helpDisable: "Disable a plugin",
      helpAvailablePlugins: "Available plugins:",
      helpTools: "Tools",
      helpCmdPlunder: "Toggle plunder panel",
      helpCmdScan: "Scan nearby FG bases now",
      helpCmdScanAlliance: "Scan alliance bases now",
      helpSettings: "Settings",
      helpConfigSet: "Change a setting",
      helpConfigGet: "Show a setting",
      helpConfigList: "Show all settings",
      helpConfigExport: "Copy all settings (incl. your key) as text \u2014 for another world/browser",
      helpConfigImport: "Put settings from /st config export back",
      helpRegister: "Register with the alliance server (personal key)",
      helpStatus: "Show plugin & registration status",
      helpVersion: "Show script version",
      helpUsefulSettings: "Useful settings:",
      helpSetLanguage: "en / de / nl (default: en)",
      helpSetColors: "shockr / maelstrom (default: shockr)",
      helpSetApiUrl: "Server URL for scanners/watcher (default https://packetlab.nl/shockr); add ?code=<enrollment code> to register in the same step",
      helpSetApiKey: "Shared alliance key (transition \u2014 use /st register)",
      helpSetPvpSound: "PvP Alert siren on/off (default: true)",
      helpSetTpaSpawnMargin: "Spawn risk = base level more than this below the tunnel level (default 5)",
      helpSetTpaGuardRange: "Fields around a POI for the bases next to it (default 5)",
      helpSetTpaRange: "Fields around a tunnel exit that count (default 5)",
      helpSetTpaPlayers: "Players needed to activate a tunnel exit (default 5)",
      helpSetAutoRepairBuildings: "AutoRepair also repairs buildings after an attack on your base (default false)",
      helpSetAutoRepairInterval: "AutoRepair safety-net check, minutes (default 5)",
      helpSetAutoCollectInterval: "AutoCollect: collect packages every N minutes (default 5)",
      helpSetTunnelWidth: "Width of the red tunnel circle, 1-10 px (default 3)",
      helpSetTunnelColor: "Colour of the red tunnel circle, #rrggbb (default #ff3600)",
      helpHelp: "This message",
      helpCloseHint: "Press Escape, click \u2715 or type /st help again to close. Show help in the chat instead: /st config set help.popup false",
      // ── Plugin descriptions ──
      descCampTracker: "FG base markers on world map",
      descKillInfo: "Plunder panel for the selected FG base",
      descPlayerStatus: "Alliance base colors by online status",
      colorSchemeSet: "Color scheme set to: {scheme}",
      colorSchemeUnknown: "Unknown color scheme: {scheme} (choose: {schemes})",
      descLayoutScanner: "Scan FG base layouts (100 ms per base on the world map)",
      descAllianceScanner: "Scan alliance base layouts (100 ms per base on the world map)",
      descRepairGuard: "Block Repair All buttons",
      descAutoRepair: "Repair damaged units right after every attack; buildings too with autorepair.buildings",
      descUpgradeCalc: "Building upgrade cost & time panel",
      descTargetWatcher: "Report viewed targets to alliance server",
      descAttackTracker: "Log your attacks on Forgotten targets (won and lost) to the alliance server",
      descTargetBoard: "In-game overview of alliance targets \u2014 who is watching and who is attacking",
      descMarkerNav: "Marker Navigator: list of your map markers, click to jump",
      descAutoCollect: "Collect the resource packages of all your bases automatically (autocollect.interval)",
      descTunnelPoi: "Tunnel & POI Analyzer: who activates each tunnel exit, low bases that are a spawn risk, which POI bases can move",
      descStabs: "STABS battle simulator (replaces TABS): simulate an attack and see HP, repair and loot",
      // ── Shared ──
      close: "Close",
      // ── Overviews (ProductionOverview, 5.39.0) ──
      descProductionOverview: "Production per base per hour (continuous, bonus, POI, total), click a base to open it",
      helpCmdProduction: "Open/close the production overview",
      toolbarProduction: "Production",
      prodTitle: "Production per hour",
      prodColContinuous: "Cont.",
      prodColBonus: "Bonus",
      prodColPoi: "POI",
      prodColTotal: "Total/h",
      prodStatusOpen: "panel open",
      prodStatusClosed: "panel closed (/st production)",
      resTiberium: "Tiberium",
      resCrystal: "Crystal",
      resPower: "Power",
      resCredits: "Credits",
      ovColBase: "Base",
      ovTotal: "Total",
      ovJumpHint: "Click to open this base",
      ovNoData: "No base data available",
      // ResourceOverview (5.40.0)
      descResourceOverview: "Storage per base: stock, max, fill % and when it is full; red = full, yellow = over 75 %",
      helpCmdResources: "Open/close the resource (storage) overview",
      toolbarResources: "Resources",
      resTitle: "Storage per base",
      resColCurrent: "Stock",
      resColMax: "Max",
      resColFullAt: "Full at",
      resFull: "full",
      resStatusOpen: "panel open",
      resStatusClosed: "panel closed (/st resources)",
      // ArmyOverview (5.41.0)
      descArmyOverview: "Base, defense and army per base (level, buildings/units, health) plus repair charges: repair time per unit type, charges, attacks, next at, max+1 at",
      helpCmdArmy: "Open/close the army overview",
      toolbarArmy: "Army",
      armyTitle: "Overview",
      armyGroupBase: "Base",
      armyGroupDefense: "Defense",
      armyGroupArmy: "Army",
      armyColLevel: "Level",
      armyColBuildings: "Buildings",
      armyColUnits: "Units",
      armyColHealth: "Health",
      armyRepairTitle: "Repair charges",
      armyColInf: "Infantry",
      armyColVeh: "Vehicle",
      armyColAir: "Aircraft",
      armyColCharges: "Charges",
      armyColAttacks: "Attacks",
      armyColNextAt: "Next at",
      armyColMaxAt: "Max+1 at",
      armyNoArmies: "No base with an army",
      armyJumpHintOffense: "Click to open the offense view of this base",
      armyStatusOpen: "panel open",
      armyStatusClosed: "panel closed (/st army)",
      // McvTimer (5.42.0)
      // GhoztWatch (5.53.0)
      descGhoztWatch: "Follow enemy players: activity (points), bases, destroyed bases, alliance and name changes, with chat alerts",
      helpCmdGhoztWatch: "GhoztWatch: watch an enemy player, stop watching, list, clear; without arguments the panel",
      toolbarGhoztWatch: "GhoztWatch",
      gwUsage: "Usage: /st ghoztwatch add <name> | remove <name> | list | clear",
      gwAdded: "Watching {name} ({alliance}, {bases} bases, {points} points) \u2014 {n}/{max}",
      gwAlready: "{name} is already on the watchlist",
      gwFull: "Watchlist full (max {max} players) \u2014 remove someone first",
      gwNotFound: "Player {name} not found",
      gwRemoved: "{name} removed from the watchlist",
      gwNotWatched: "{name} is not on the watchlist",
      gwCleared: "Watchlist cleared ({n} players)",
      gwListEmpty: "Watchlist is empty \u2014 /st ghoztwatch add <name>",
      gwListHeader: "Watchlist ({n}/{max}): \u{1F7E2} active < 15 min, \u{1F7E1} < 60 min, \u26AB longer",
      gwBasesN: "{n} bases",
      gwStatus: "{n}/{max} players watched",
      gwEvActive: "is active ({detail} points)",
      gwEvInactive: "no activity for 60 min",
      gwEvBaseCount: "bases {detail}",
      gwEvAttack: "destroyed bases: {detail}",
      gwEvAllianceChange: "changed alliance: {detail}",
      gwEvNameChange: "renamed: {detail}",
      gwEvDefenseChanged: "defense changed: {detail}",
      gwEvUnitUpgrade: "unit upgrade: {detail}",
      gwNever: "no activity seen yet",
      gwAgoNow: "just now",
      gwAgoMin: "{n} min ago",
      gwAgoHour: "{n} h ago",
      gwAgoDay: "{n} d ago",
      gwEmpty: "Nobody watched yet \u2014 /st ghoztwatch add <name>",
      gwColPlayer: "Player",
      gwColPoints: "Points",
      gwColBases: "Bases",
      gwColStatus: "Activity",
      gwColEvents: "Last events",
      gwColDefense: "Defense",
      gwExpandHint: "Click for the full history",
      gwHistoryEmpty: "No events yet",
      gwRemoveHint: "Stop watching",
      gwRefresh: "Check all players now",
      gwPolling: "checking\u2026",
      descMcvTimer: "Small movable panel with the progress to the next MCV: credits and research points, % and estimated time",
      helpCmdMcv: "Show/hide the MCV timer panel",
      helpSetMcvCompact: "McvTimer compact view (default false; the \u25BE/\u25B8 button does the same)",
      mcvTitle: "Next MCV",
      mcvTimeLabel: "Time C$:",
      mcvTimerReady: "ready",
      mcvNoGrowth: "no growth",
      mcvProduction: "{time} production",
      mcvWithLoot: "{time} with loot",
      mcvMeasured: "{time} measured",
      mcvExpected: "Expected:",
      mcvTipProduction: "Production: {credits} credits per day (RP is not produced)",
      mcvTipLoot: "With loot: your {n} won attacks of the last {days} days gave {credits} credits and {rp} RP per day",
      mcvTipLootNone: "With loot: no won attacks logged in the last {days} days",
      mcvTipLootNoServer: "With loot: no data; needs /st register and the AttackTracker plugin",
      mcvTipMeasured: "Measured: real rise over the last {days} days, spending included",
      mcvTipMeasuredWait: "Measured: available after about {hours} more hours of readings",
      mcvTipRates: "Total per day: {credits} credits, {rp} RP.",
      mcvTipSlowest: "Slowest: {what}",
      mcvCredits: "Credits",
      mcvRp: "RP",
      mcvOk: "OK!",
      mcvExpand: "Extended view",
      mcvCollapse: "Compact view",
      mcvAllDone: "Every MCV is researched",
      mcvNoData: "No research data yet",
      mcvStatus: "credits {credits}% \xB7 RP {rp}%",
      mcvStatusDone: "every MCV researched",
      mcvStatusNoData: "no research data yet",
      // SupportCalibrate (5.43.0)
      descSupportCalibrate: "Calibrate all support weapons in range on a base (world-map menu) and recall support per base or all at once",
      helpCmdSupportRecall: "Recall all support, or the support of one base",
      supportCalibrateAll: "Calibrate all support",
      supportColWeapon: "Weapon",
      supportColOn: "Calibrated on",
      supportNotCalibrated: "not calibrated",
      supportRecall: "Recall",
      supportRecallAll: "Recall all",
      supportCalibrated: "Support calibrated on {name}: {n} weapon(s)",
      supportAlready: "{n} already on it",
      supportOutOfRange: "{n} out of range",
      supportRecalled: "Support recalled: {bases}",
      supportNothingToRecall: "No support to recall",
      supportUnknownBase: 'No own base named "{name}"',
      supportUsage: "Usage: /st support recall [base name] | /st support debug",
      supportDebug: "Support debug: menu hook {hook}, called {calls}x, {composites} Composite(s), {menus} menu(s) - details in the console (F12)",
      supportStatus: "{n} support weapon(s), {on} calibrated",
      supportStatusNoData: "no base data yet",
      // MissionHider (5.44.0)
      descMissionHider: "Hide the mission tracker on the left (disable the plugin to show it again)",
      missionHiderEnabled: "Mission tracker hidden - /st plugin disable mission-hider shows it again",
      missionHiderStatusOn: "mission tracker hidden",
      missionHiderStatusOff: "off",
      missionHiderStatusNoBar: "mission tracker not found",
      // BaseStatus (5.45.0)
      descBaseStatus: "Panel with every own base: move cooldown, protection, alerted, support weapon, calibrated on, recall and focus",
      helpCmdBaseStatus: "Open/close the base status panel",
      toolbarBaseStatus: "Base status",
      baseStatusTitle: "Base status",
      baseStatusColCooldown: "Cooldown",
      baseStatusColProtection: "Protection",
      baseStatusNone: "none",
      baseStatusAlerted: "Alerted",
      baseStatusFocus: "Centre on the world map",
      baseStatusNoData: "No base data yet",
      baseStatusStatus: "{n} base(s), {cooldown} with cooldown, {alerted} alerted",
      // UpgradePriority (5.46.0)
      descUpgradePriority: "Which production building to upgrade first, per resource, over all bases (gain/h, factor, ETA, upgrade)",
      helpCmdUpgrades: "Open/close the upgrade priority panel (optional tab: tib, cry, power, credits)",
      toolbarUpgradePriority: "Upgrade priority",
      upTitle: "Upgrade priority",
      upOnlyTop: "only top buildings",
      upOnlyAffordable: "only affordable",
      upUpgradeAll: "Upgrade all",
      upUpgradeAllHint: "Upgrade every affordable building shown",
      upUpgrade: "Upgrade",
      upTransfer: "transfer",
      upTransferHint: "Affordable after transferring Tiberium from your other bases",
      upNone: "No building to upgrade with these filters",
      upColType: "Type (coord)",
      upColLevel: "to Level",
      upColGain: "Gain/h",
      upColFactor: "Factor",
      upColTibGain: "Tib/gain",
      upColPowGain: "Pow/gain",
      upColEta: "ETA",
      upPowerPlant: "Power Plant",
      upRefinery: "Refinery",
      upHarvester: "Harvester",
      upSilo: "Silo",
      upAccumulator: "Accumulator",
      upUpgraded: "Upgrade: {ok} of {n} sent",
      upStatus: "tab {tab}",
      // ChatManager (5.47.0)
      descChatManager: "Chat: close at start, longer history, your name highlighted, links clickable, compact mode, adjustable width, unread badges, auto-scroll toggle (chatmanager.*)",
      helpSetChatClose: "ChatManager: close the chat when the game loads (true/false, default false)",
      helpSetChatHistory: "ChatManager: messages kept per chat channel (64-512, default 512)",
      helpSetChatMention: "ChatManager: colour of your player name in chat (#hex or colour word, default #ffff00; none = off)",
      helpSetChatLinkify: "ChatManager: http(s) links in chat clickable, open in a new tab (true/false, default true)",
      helpSetChatCompact: "ChatManager: smaller chat text with tighter lines (true/false, default false)",
      helpSetChatWidth: "ChatManager: width of the docked chat in px (200 to half the screen; null = game default). Or drag the chat's right edge",
      chatWidthHandle: "Drag to change the chat width (double-click: game default)",
      chatWidthDefault: "game default",
      helpSetChatUnread: "ChatManager: count bubble on chat tabs with unread messages and on the chat button while the chat is closed (true/false, default true)",
      helpSetChatAutoScroll: 'ChatManager: chat follows new messages (true/false, default true); also the \u2B07 button in the chat. Off: a "\u2193 X new messages" bar appears',
      chatScrollPause: "Auto-scroll on - click to stay where you are",
      chatScrollResume: "Auto-scroll off - click to follow new messages again",
      chatNewMessages: "\u2193 {n} new message(s)",
      chatManagerEnabled: "ChatManager: chat history {n} messages per channel",
      chatManagerStatusOn: "history {n} per channel, {grown} channel(s) grown, {enriched} mention(s)/link(s) marked",
      chatManagerStatusOff: "off",
      apiKeyRejected: "\u26A0 API key rejected \u2014 check /st config set api.key",
      notAMember: "\u26A0\uFE0F Server: not recognized \u2014 scan a base first to register.",
      scansFailed: "\u26A0 {count} scan(s) failed to send",
      configSecretSet: "set",
      configSecretNotSet: "not set",
      // ── Registration (/st register) ──
      notRegistered: "\u26A0\uFE0F Not registered \u2014 type /st register",
      playerKeyRejected: "\u26A0\uFE0F Personal key rejected \u2014 type /st register to get a new one",
      registerTitle: "Register with the alliance server",
      registerIntro: "Enter the enrollment code you got from your alliance leader. Never post it in the alliance chat. Your personal key is stored automatically.",
      registerServer: "Server address",
      registerBadUrl: "\u274C That is not a server address",
      registerCode: "Enrollment code",
      registerButton: "Register",
      registerBusy: "Registering...",
      registerSuccess: "\u2705 Registered! Your personal key is active.",
      registerKeyNotice: "This is your personal API key. Copy it now \u2014 you can see it again later with /st config get api.playerkey. Use it to log in to the Shockr Alliance website.",
      copy: "Copy",
      copied: "\u2705 Copied",
      copyFailed: "Copy failed \u2014 select the key and press Ctrl+C",
      registerSuccessChat: "Registered \u2713 \u2013 key saved",
      registerAutoAlready: "Already registered \u2014 the enrollment code was not used",
      registerAutoElsewhere: "Already registered in another browser \u2014 type /st register to restore or replace your key",
      registerAutoKeyHint: "Your personal key (website login): /st config get api.playerkey \u2014 backup: /st config export",
      registerInvalidCode: "\u274C Invalid enrollment code",
      registerNotAuthorized: "\u274C Alliance not authorized",
      registerRateLimited: "\u274C Too many attempts \u2014 try again in an hour",
      registerFailed: "\u274C Registration failed: {error}",
      registerNoServer: "\u274C No server configured \u2014 set api.url first",
      registerNoGameData: "\u274C Game data not ready \u2014 try again in a moment",
      registerNoAlliance: "\u274C You are not in an alliance",
      registerStatusOn: "Registration: \u2705 registered \u2014 personal key active",
      registerStatusShared: "Registration: \u26A0\uFE0F not registered \u2014 using the shared alliance key (type /st register)",
      registerStatusOff: "Registration: \u26A0\uFE0F not registered \u2014 type /st register",
      // 5.25.0: key restore + export prompt in the register popup, update notice, wiped-config notice
      registerHaveKey: "I still have my key",
      registerRestoreIntro: "Paste the key from an earlier /st config export (or from the register popup). It stays the same key \u2014 other browsers keep working.",
      registerRestoreLabel: "Your key",
      registerRestoreButton: "Restore key",
      registerRestoreBusy: "Checking key...",
      registerRestored: "\u2705 Key restored \u2014 your personal key is active again.",
      registerRestoredChat: "\u2705 Key restored",
      registerRestoreInvalid: "\u274C Key not valid",
      registerExportTitle: "Your backup code",
      registerExportNotice: "Keep this code somewhere safe. If you ever have to reinstall the script, it puts your settings and key back via /st config import.",
      updateAvailable: "New version {version} available \u2014 Tampermonkey updates within 24 hours, or {link} to update now, then reload the game (F5).",
      updateClickHere: "click here",
      updateDot: "new version {version} available",
      updateDone: "Updated to {version} \u2014 new: {line}",
      updateDoneShort: "Updated to {version}",
      updatePanelTitle: "Important update: Shockr {version}",
      updatePanelReload: "After updating, reload the game (F5). Your settings are kept.",
      updatePanelNow: "Update now",
      updatePanelLater: "Later",
      configLost: '\u26A0\uFE0F Config not found in localStorage or GM storage. If you updated the script via "Import", your config was wiped. Use /st config import with your export code, or /st register.',
      // ── CampTracker ──
      campSpawned: "{time}: New L{level} {type} spawned at {coord}",
      campTypeCamp: "Camp",
      campTypeOutpost: "Outpost",
      campTypeInfected: "Infected Camp",
      markerTitle: "Object #{id}",
      // ── KillInfo ──
      plunderSelectFirst: "Select a Forgotten base first",
      plunderChat: "Plunder: {name} Lvl {level} \u2014 {loot}",
      plunderTitle: "Plunder",
      plunderUnit: "Unit",
      plunderLevel: "Lv",
      plunderTib: "Tib",
      plunderCrystal: "Crystal",
      plunderCredits: "Credits",
      plunderResearch: "Research",
      plunderTotal: "Total",
      // ── LayoutScanner ──
      scanNotConfigured: "Scanner not linked to the alliance server yet \u2014 type /st register.",
      scanInProgress: "Scan already in progress...",
      scanManualStarted: "Manual scan started...",
      scanNoServer: "LayoutScanner is on, but not linked to the alliance server yet. Two options: 1) link it: type /st register and enter the code from your alliance leader; 2) don't need the scanner: type /st plugin disable LayoutScanner. Step by step: {guide}",
      scanConsent: "\u26A0 LayoutScanner sends base layouts to an external server ({url}). This includes base positions, units, and buildings of FG camps/outposts/bases near you. Disable with /st plugin disable LayoutScanner",
      scanComplete: "Scan complete: {scanned} base(s) sent, {skipped} skipped ({duration}s)",
      scanFailed: "\u26A0 Scan failed: {error}",
      // ── AllianceScanner ──
      allianceScanNotConfigured: "Alliance scan not linked to the alliance server yet \u2014 type /st register.",
      allianceScanInProgress: "Alliance scan already in progress...",
      allianceScanLocked: "{holder} is scanning \u2014 try again when it is done.",
      allianceScanStarted: "Alliance scan started...",
      allianceScanComplete: "Alliance scan complete: {scanned} base(s) sent, {skipped} skipped ({duration}s)",
      allianceScanFailed: "\u26A0 Alliance scan failed: {error}",
      // ── RepairGuard ──
      repairGuardEnabled: "Repair Guard active \u2014 Repair All blocked",
      repairGuardBlocked: "Repair Guard: Repair All blocked \u2014 repair per unit or /st plugin disable repair-guard",
      repairGuardStatusOff: "Repair All allowed",
      repairGuardStatusOn: "Repair All blocked ({count} patches)",
      autoRepairEnabled: "Auto Repair active \u2014 damaged units are repaired right after every attack (safety net: every {min} min)",
      autoRepairRepaired: "Auto Repair: units repaired in {bases}",
      autoRepairAfterAttack: "Auto Repair: units repaired in {bases} (after the attack)",
      autoRepairBuildingsRepaired: "Auto Repair: buildings repaired in {bases}",
      autoRepairBuildingsAfterAttack: "Auto Repair: buildings repaired in {bases} (after the attack on your base)",
      autoRepairBuildingsOn: "Auto Repair: buildings too (autorepair.buildings)",
      autoRepairStatusBuildingsOn: "buildings on",
      autoRepairStatusBuildingsOff: "buildings off",
      autoRepairStatusOff: "off",
      autoRepairStatusOn: "every {min} min \xB7 last repair {last} \xB7 {count} repair(s)",
      autoRepairNever: "none yet",
      autoRepairSkipCombat: "skipped: attack screen open",
      autoRepairSkipLocked: "skipped (lockdown): {bases}",
      autoCollectEnabled: "Auto Collect active \u2014 packages are collected every {min} min",
      autoCollectCollected: "Collected packages on {count} bases",
      autoCollectStatusOff: "off",
      autoCollectStatusOn: "every {min} min \xB7 last collect {last} \xB7 {count} round(s)",
      autoCollectNever: "none yet",
      // ── UpgradeCalc ──
      upgradeCalcTitle: "Upgrades",
      upgradeCalcError: "Upgrade Calculator: error \u2014 {error}",
      upgradeCalcPerHour: "/h",
      upgradeCalcAllMax: "All buildings at max level",
      upgradeCalcBuilding: "Building",
      upgradeCalcLevel: "Level",
      upgradeCalcTib: "Tib",
      upgradeCalcPower: "Power",
      upgradeCalcTime: "Time",
      upgradeCalcReady: "Ready",
      upgradeCalcHours: "{h}h {m}m",
      upgradeCalcStatusButton: "in the Shockr toolbar (own base)",
      upgradeCalcStatusOpen: "in the Shockr toolbar, panel open",
      upgradeCalcOwnBaseOnly: "Upgrade Calculator: open one of your own bases first",
      // ── TargetWatcher ──
      targetWatcherNoServer: "TargetWatcher is on, but not linked to the alliance server yet \u2014 type /st register.",
      targetWatcherWarning: "\u26A0\uFE0F {player} is also viewing {target}{since}",
      targetWatcherWarningMulti: "\u26A0\uFE0F {players} are also viewing {target}",
      targetWatcherSinceNow: " (just now)",
      targetWatcherSince: " (since {min} min)",
      targetWatcherStatusNoServer: "no server configured (api.url / /st register)",
      targetWatcherStatusWatching: "viewing {target} ({x}:{y}), {count} report(s) sent",
      targetWatcherStatusIdle: "no target in view, {count} report(s) sent",
      // ── AttackTracker ──
      attackTrackerStatus: "{count} attack(s) logged this session, {queued} waiting to be sent",
      attackTrackerStatusNoServer: "no server configured (api.url / /st register)",
      attackLogged: "Attack logged: {type} L{level} @ {x}:{y}",
      attackLoggedLost: "Attack logged: {type} L{level} @ {x}:{y} (lost)",
      attackLoggedMany: "{n} attacks logged",
      attacksUsage: "Usage: /st attacks backfill \u2014 read up to 500 reports back and log missed attacks of the last 7 days",
      attacksBackfillStart: "Backfill: reading up to {max} reports back\u2026",
      attacksBackfillBusy: "Backfill is already running",
      attacksBackfillDone: "Backfill: {read} reports read, {queued} attack(s) queued to log",
      descWatchList: "Claim Forgotten targets you intend to attack (/st watch) \u2014 visible to the alliance",
      descBaseInfo: "Offense/defense level + number (#1, #2\u2026) at player bases on the world map",
      descAttackRange: "Attack range circle around your own bases on the world map",
      baseInfoTitle: "Offense {off} \xB7 Defense {def}",
      baseInfoUnknown: "Levels unknown \u2014 select the base once to load them",
      scannerPausePaused: "Scanners: paused (you are online)",
      scannerPauseActive: "Scanners: active (you are away/offline)",
      scannerPauseUnknown: "Scanners: online status not readable \u2014 not paused",
      scannerPauseStopped: "Scanners: online watch not running",
      descMapLabels: "Who is viewing \u{1F441}, has claimed \u{1F4CC} or attacked \u2694 Forgotten targets, on the world map",
      descTunnelInfo: "Tunnel level, required offense and influence range on the world map (red circle colour/width: tunnel.color, tunnel.width)",
      tunnelInfoTitle: "Tunnel level {level} \xB7 active from offense {required} \xB7 range {range}",
      descFormationSaver: "Save attack formations by name and load them back (/st formation)",
      formationUsage: "Usage: /st formation save|load|delete <name> \xB7 /st formation list",
      formationNotInSetup: "Open the attack setup of a target first",
      formationNoUnits: "No offense units in this formation",
      formationSaved: 'Formation "{name}" saved ({count} units)',
      formationOverwritten: 'Formation "{name}" overwritten ({count} units)',
      formationLoaded: 'Formation "{name}" loaded: {placed}/{total} units placed',
      formationMissing: "missing: {units}",
      formationNotFound: 'No formation "{name}" in this world',
      formationDeleted: 'Formation "{name}" deleted',
      formationListEmpty: "No saved formations in this world",
      formationListHeader: "Saved formations ({count}):",
      formationListLine: "{count} units \xB7 {base} \xB7 {date}",
      formationStorageFailed: "Could not save (browser storage unavailable)",
      helpCmdFormation: "Save/load attack formations",
      helpCmdTargets: "Open/close the Target Watch panel",
      helpCmdTunnels: "Open/close the Tunnel & POI Analyzer",
      helpCmdMarkers: "Open/close the Marker Navigator (your map markers)",
      helpCmdMenu: "Show/hide a plugin in the Plugins menu",
      helpCmdBlocklist: "Open/close the block list (Spam Blocker): block by name, unblock",
      helpCmdBlocklistRemove: "Unblock a player: their mail shows again",
      descWavy: "Forgotten attack waves per base: Forgotten bases in range, level distribution, waves + distance lines on the world map",
      descPoiAnalyser: "Alliance POI bonuses: POI labels on the world map (gold = yours), the active bonuses in the base info panel and the real gain/loss of a selected POI",
      descSectorHud: "Sector HUD on the world map: view coordinates + sector, and per sector the POIs held (own green, enemy red, free grey)",
      descMovableMenu: "Movable menus: drag game windows and menu overlays (alliance, mail, forum, \u2026) by their title bar; the position is remembered per window",
      movableMenuStatus: "{n} remembered window position(s)",
      descTransferAll: "Transfer All in the resource-transfer panel: pulls all tiberium and crystal from your other bases into the open base in one click (tick the box first: shows the cost)",
      transferAllButton: "Transfer All",
      transferAllTooltip: "Pull all tiberium and crystal from your other bases into this base",
      transferAllCheckTooltip: "Tick to show the total transfer cost and enable Transfer All",
      transferAllCost: "Cost: {cost}",
      transferAllSkippedFull: "{res} skipped (storage full)",
      transferAllSkippedCredits: "{n} base(s) skipped (not enough credits)",
      transferAllFailed: "{n} transfer(s) refused",
      descChatHelper: "Chat Helper: coordinates and urls in chat, mail and forum are tagged automatically ([coords] = clickable), Alt shortcuts for BB codes ([player], [alliance], [b], [i], [u], [s]) and a contact list for /whisper \u2014 type /chelp in the chat",
      chatHelperStatus: "{n} contact(s)",
      chatHelperHooked: "chat input hooked",
      chatHelperNotHooked: "chat input NOT found",
      chatHelperUrlPrompt: "Website (syntax: google.com or www.google.com)",
      chatHelperAddConfirm: "Add {name} to your contacts list?\n\nYou can see your contacts by typing /list",
      chatHelperAdded: "{name} added to your contacts",
      chatHelperAlready: "{name} is already in your contacts list",
      chatHelperNotInList: "{name} is not in your contacts list",
      chatHelperDelConfirm: "Really delete {name} from your contacts?",
      chatHelperDelAllConfirm: "Really delete ALL your contacts?",
      chatHelperDeleted: "{name} deleted from your contacts",
      chatHelperDeletedAll: "All contacts deleted",
      chatHelperEmptyPrompt: "Your contacts list is empty.\n\nType a name here to add a contact:",
      chatHelperListHeader: "{n} contact(s):",
      descSpamBlock: 'Spam Blocker: a "Block sender" button in an opened mail hides all mail from that player \u2014 only for you, nothing is sent or deleted; /st blocklist shows the list',
      spamBlockButton: "Block sender",
      spamBlockTooltip: "Hide all mail from {name} (only for you: they notice nothing, nothing is deleted)",
      spamBlockNoSender: "System mail or unknown sender: cannot be blocked",
      spamBlockBlocked: "Blocked: {name}",
      spamBlockAlready: "{name} is already blocked",
      spamBlockUnblocked: "Unblocked: {name} \u2014 their mail shows again",
      spamBlockNotFound: '"{name}" is not on your block list (see /st blocklist)',
      spamBlockUsage: "Usage: /st blocklist | /st blocklist remove <name>",
      spamBlockStatus: "{n} blocked player(s)",
      spamBlockTitle: "Blocked players",
      spamBlockPlaceholder: "Player name",
      spamBlockAdd: "Block",
      spamBlockUnblock: "Unblock",
      spamBlockByName: "by name",
      spamBlockPanelEmpty: 'Nobody blocked \u2014 type a name above, or open a mail and click "Block sender"',
      chatHelperHelp1: "Chat Helper \u2014 space in the chat tags coordinates (123:456) and urls before sending; Enter does it in mail/forum.",
      chatHelperHelp2: "Alt+1: tag coordinates/urls in a message or forum post \xB7 Alt+2: insert a url \xB7 Alt+0: remove all tags",
      chatHelperHelp3: "Alt+p or Alt+3: [player] \xB7 Alt+a or Alt+4: [alliance] \xB7 Alt+b bold \xB7 Alt+i italic \xB7 Alt+u underline \xB7 Alt+s strikethrough",
      chatHelperHelp4: "Tags go around the selection, or around the word at the cursor; in an empty box or after a space an empty pair is inserted.",
      chatHelperHelp5: "Shorthands: [p]name[/p] \u2192 [player], [a]name[/a] \u2192 [alliance]",
      chatHelperHelp6: 'Contacts: /list or /contacts \xB7 /add <name> \xB7 /del <name> \xB7 /del all \u2014 "/whisper <first letters>" completes a contact',
      descPvpAlert: "PvP Alert: when one of your bases is attacked while the game tab is in the background, the tab title and icon turn to ALERT and a siren sounds; resets when you return (siren: PvpAlert.sound)",
      pvpAlertTitle: "ALERT - Base {base} under attack!",
      pvpAlertStatusAlarm: "ALARM: base {base} under attack",
      pvpAlertStatusWatching: "watching your bases (siren {sound})",
      pvpAlertSoundOn: "on",
      pvpAlertSoundOff: "off",
      descLootSummary: "Loot Summary in the info panel of a Forgotten camp/outpost/base: lootable tiberium, crystal, credits, research and total, per CP and for the 2nd/3rd run, and the possible attacks from your current base",
      lootPossibleAttacks: "Possible attacks from this base (available CP)",
      lootLootable: "Lootable resources",
      lootPerCpRow: "per CP",
      loot2nd: "2nd run",
      loot3rd: "3rd run",
      lootCalculating: "Calculating resources...",
      lootOutOfRange: "Target out of range, no resource calculation possible",
      lootCpFrom: "{cp} CP from {base}",
      lootStatus: "{n} target(s) inspected",
      poiShort_tib: "Tib",
      poiShort_cry: "Cry",
      poiShort_pow: "Pow",
      poiShort_inf: "Inf",
      poiShort_veh: "Veh",
      poiShort_air: "Air",
      poiShort_def: "Def",
      poiName_tib: "Tiberium",
      poiName_cry: "Crystal",
      poiName_pow: "Power",
      poiName_inf: "Infantry",
      poiName_veh: "Vehicle",
      poiName_air: "Aircraft",
      poiName_def: "Resonator (defense)",
      poiTitle: "POI",
      poiAllianceBonus: "Alliance POI bonus (all bases):",
      poiNone: "No POI bonus",
      poiBonusLine: "{type} {bonus}",
      poiBonusLineRank: "{type} {bonus} (rank {rank})",
      poiLabelTitle: "{type} POI level {level} \xB7 score {score} \xB7 {owner}",
      poiOwnerNone: "not occupied",
      poiInfoLine: "{type} level {level} \xB7 score {score} \xB7 {owner}",
      poiRealGain: "Real gain: {value}",
      poiRealLoss: "Real loss: {value}",
      poiLoading: "loading\u2026",
      poiStatus: "{labels} POI label(s) \xB7 {types} bonus type(s) active",
      sectorHudPoi: "POI {own} own \xB7 {enemy} enemy \xB7 {free} free",
      sectorHudSeenNote: "Own POIs: complete list. Enemy/free: POIs seen on the map this session.",
      sectorHudClickNote: "Left click: coordinates into the chat \xB7 right click: jump to coordinates",
      sectorHudJumpPrompt: "Jump to coordinates (x:y):",
      sectorHudStatus: "{n} POI(s) seen this session",
      wavyTitle: "Wavy",
      wavyReach: "Forgotten bases that can attack this spot: {countW} \xB7 {waves} waves",
      wavyReachOne: "Forgotten bases that can attack this spot: {countW} \xB7 1 wave",
      wavyRange: "Forgotten bases in your attack range from here: {count}",
      wavyReachTip: "Forgotten bases within {radius} fields: they have a smaller attack range than you. This number sets the waves: up to 19 = 1, 20-29 = 2, 30-39 = 3, 40-49 = 4, 50 or more = 5.",
      wavyRangeTip: "Forgotten bases a base on this spot can attack: within {range} fields. This number does not count for the waves. The levels below belong to these bases.",
      wavyLevels: "Levels: {levels}",
      helpCmdWatch: "Claim the selected FG target (force: claim anyway)",
      helpCmdAttacksBackfill: "Log missed attacks: read up to 500 reports back (last 7 days)",
      helpCmdUnwatch: "Remove your claim on the selected target (all: every claim)",
      watchClaimed: "{type} lvl {level} @ {x}:{y} claimed",
      watchRefreshed: "{type} lvl {level} @ {x}:{y} claimed again (24 h from now)",
      watchAlsoClaimedBy: "(also claimed by {players})",
      watchConflict: "this target is already claimed by {players} \u2014 /st watch force to claim it anyway",
      watchClaimedBy: "This target is claimed by {players}",
      watchUnclaimed: "claim on {type} @ {x}:{y} removed",
      watchUnclaimedAll: "{count} claim(s) removed",
      watchNothingToRemove: "you have no claim on {x}:{y}",
      watchDefeated: "{type} @ {x}:{y} defeated \u2014 claim removed",
      watchSelectFirst: "select a Forgotten camp, outpost or base first (world map or base view)",
      watchOnlyForgotten: "only Forgotten targets (camp, outpost, base) can be claimed",
      watchNoServer: "not linked to the alliance server yet \u2014 type /st register",
      watchFailed: "request failed \u2014 see the console (F12)",
      watchStatus: "{own} own claim(s), {total} in the alliance",
      watchStatusNoServer: "no server configured (api.url / /st register)",
      watchAgoNow: "just now",
      watchAgoMin: "{n} min ago",
      watchAgoHour: "1 hour ago",
      watchAgoHours: "{n} hours ago",
      // ── Toolbar (5.26.0) ──
      toolbarConfig: "Config",
      toolbarConfigHint: "Language, export / import your Shockr settings",
      toolbarPlugins: "Plugins",
      toolbarPluginsHint: "Turn plugins on and off",
      pluginPanelTitle: "Plugins",
      pluginPanelEditTitle: "Show in the menu",
      pluginPanelEdit: "Choose which plugins the menu shows",
      pluginPanelDone: "Back to the list",
      pluginPanelEmpty: "No plugins in the menu. Use the gear to choose them.",
      pluginPanelTurnOn: "Turn on",
      pluginPanelTurnOff: "Turn off",
      pluginPanelShow: "Show in the menu",
      toolbarHelp: "Help",
      toolbarUpgradeCalc: "Upgrade Calculator",
      toolbarTargetBoard: "Target Watch",
      toolbarMarkerNav: "Markers",
      toolbarTunnelPoi: "Tunnels & POIs",
      toolbarSpamBlock: "Block list",
      toolbarStabs: "Battle Simulator",
      configMenuTitle: "Shockr config",
      configMenuIntro: "Export: take all settings incl. your key to another world or browser. Import: paste an export.",
      configMenuExport: "Export",
      configMenuImport: "Import",
      // ── TargetBoard ──
      targetBoardNoServer: "Target Watch needs the alliance server \u2014 type /st register",
      targetBoardStatusOpen: "panel open",
      targetBoardStatusClosed: "panel closed (/st targets)",
      targetBoardLoading: "loading\u2026",
      targetBoardFailed: "Could not load the targets \u2014 see the console (F12)",
      targetBoardRefreshFailed: "refresh failed",
      targetBoardEmpty: "Nobody in the alliance is watching a target right now",
      targetBoardUpdated: "refreshed at {time}",
      targetBoardAgoNow: "now",
      targetBoardAgoMin: "{n} min",
      targetBoardAgoHour: "{n} h",
      targetBoardColTarget: "Target",
      targetBoardColLevel: "Level",
      targetBoardColWatchers: "Watchers",
      targetBoardColSeen: "Last seen",
      targetBoardCenterHint: "Click: centre the map on this target",
      // ── MarkerNav ──
      markerNavTitle: "\u{1F4CD} Markers",
      markerNavStatusOpen: "panel open, {n} marker(s)",
      markerNavStatusClosed: "panel closed (/st markers)",
      markerNavEmpty: "You have no markers on the map. Place one via a base or empty field \u2192 Marker.",
      markerNavNoData: "No marker data yet (no alliance?)",
      markerNavTypeReserve: "Layout reservation",
      markerNavTypeOther: "Marker (type {n})",
      markerNavColMarker: "Marker",
      markerNavColCoords: "Coordinates",
      markerNavCenterHint: "Click: centre the map on this marker",
      // ── TunnelPoiAnalyzer ──
      tpaTitle: "\u{1F573} Tunnels & POIs",
      tpaTitleCount: "{active}/{tunnels} tunnels active, {worthless} worthless POI(s)",
      tpaStatusOpen: "panel open, {t} tunnel(s), {p} POI(s)",
      tpaStatusClosed: "panel closed (/st tunnels)",
      tpaNoAlliance: "No alliance data (no alliance?)",
      tpaEmpty: "No tunnels or alliance POIs seen yet \u2014 open the world map and scroll over the area",
      tpaMapHint: "Not on the world map: showing the last scan. Open the world map to refresh.",
      tpaColName: "Tunnel / POI",
      tpaColCoords: "Coordinates",
      tpaColStatus: "Status",
      tpaColPlayers: "Players",
      tpaColAdvice: "Advice",
      tpaSectionTunnels: "Tunnel exits",
      tpaSectionPois: "Alliance POIs",
      tpaTunnelName: "Tunnel T{level}",
      tpaStatusActive: "active",
      tpaStatusInactive: "inactive",
      tpaStatusWorthless: "worthless",
      tpaStatusValuable: "valuable",
      tpaStatusUnknown: "loss unknown",
      tpaPlayersCount: "{n}/{need} players",
      tpaAdviceActive: "OK",
      tpaAdviceNeed: "{n} more player(s) needed within {range} fields",
      tpaAdviceSpawnRisk: "Spawn risk (base level below {threshold}, low camps spawn in the zone): {list}",
      tpaAdviceMovable: "Real loss 0: can move: {list}",
      tpaAdviceKeep: "Keep: the POI is worth something",
      tpaAdviceUnknown: "Real loss not known yet (ranking loading or POI type unknown)",
      tpaAlsoSpawnRisk: "(also a tunnel spawn risk)",
      tpaGuardSpawnRisk: "Also a tunnel spawn risk: {list}",
      tpaNotInView: "Not in view since {time} \u2014 scroll the map there to refresh. Click: centre the map here",
      tpaNeverInView: "Not seen on the map yet \u2014 click to centre the map here",
      tpaCenterHint: "Click: centre the map here",
      // ── STABS ──
      stabsTitle: "STABS: Statistic",
      stabsSimulate: "Simulate battle [NUM 0]",
      stabsPreset: "Preset",
      stabsPresetLive: "live",
      stabsPresetLiveDesc: "Shows the current army formation.",
      stabsPresetCyDesc: "Best cached simulation for the construction yard (and everything in front of it); then the whole base, your repair time, your losses and the battle duration.",
      stabsEnemy: "Defender",
      stabsLoadSimulate: "Load this formation and simulate",
      stabsViewSimulation: "View simulation",
      stabsReplayBack: "Back to the attack setup",
      stabsOutcome: "Combat report",
      stabsDuration: "Battle duration",
      stabsBase: "Base",
      stabsMorale: "Morale",
      stabsMoraleWarning: "Morale reduced by {v}%",
      stabsMoraleError: "Morale strongly reduced by {v}%",
      stabsTotalDefeat: "Total defeat",
      stabsTotalVictory: "Total victory",
      stabsVictory: "Victory",
      stabsTotal: "Total",
      stabsDefense: "Defense",
      stabsStructure: "Base",
      stabsSupport: "Support",
      stabsRepair: "Own repair costs",
      stabsRepairStorage: "Offense repair time",
      stabsRepairPoints: "Repair points",
      stabsCrystal: "Crystal",
      stabsRepairInf: "Infantry repair",
      stabsRepairVeh: "Vehicle repair",
      stabsRepairAir: "Aircraft repair",
      stabsLoot: "Loot",
      stabsTiberium: "Tiberium",
      stabsCredits: "Credits",
      stabsResearch: "Research points",
      stabsLootTotal: "Total loot",
      stabsCacheCount: "{n} simulations in cache",
      stabsReset: "Reset",
      stabsStatus: "{n} simulations in cache for this target",
      stabsStatusTabs: "turn one off: /st plugin disable stabs, or disable TABS in Tampermonkey",
      stabsInactiveTabs: "inactive \u2014 TABS detected",
      stabsTabsDetected: "TABS is loaded, so STABS stays inactive. Two simulators side by side get confusing \u2014 turn one off (/st plugin disable stabs, or TABS in Tampermonkey)."
    },
    de: {
      loaded: "v{version} geladen \u2014 {active}/{total} Plugins aktiv",
      patchFailed: "\u26A0 Patch fehlgeschlagen: {names} \u2014 einige Funktionen gehen evtl. nicht. Pr\xFCfe auf ein Script-Update.",
      pluginStartFailed: "\u26A0 {name} konnte nicht starten: {error}",
      unknownPlugin: "Unbekanntes Plugin. Verf\xFCgbar: {names}",
      pluginEnabledMsg: "{name} aktiviert",
      pluginDisabledMsg: "{name} deaktiviert",
      pluginExcludedOff: "{off} ausgeschaltet \u2014 l\xE4uft nicht zusammen mit {on}",
      pluginUsage: "Verwendung: /st plugin list|enable|disable <name>",
      pluginReselectHint: "{name}: sichtbar nach erneutem Ausw\xE4hlen",
      menuUsage: "Verwendung: /st menu add|remove <plugin>",
      menuAdded: "{name} wird im Plugins-Men\xFC angezeigt",
      menuRemoved: "{name} wird im Plugins-Men\xFC ausgeblendet",
      statusHeader: "Shockr Tools v{version} \u2014 Status",
      pluginEnabled: "an",
      pluginDisabled: "aus",
      versionLine: "Shockr TA Tools v{version}",
      noConfig: "Keine Einstellungen gesetzt",
      configUsage: "Verwendung: /st config set|get|list <key> [value] \u2014 /st config export|import",
      configExportTitle: "Shockr-Einstellungen exportieren",
      configExportIntro: "Kopiere diesen Text und tippe in der anderen Welt /st config import (Einf\xFCgefeld) oder /st config import <Text>.",
      configExportSecret: "\u26A0 Enth\xE4lt deinen pers\xF6nlichen API-Key \u2014 gib diesen Text nie weiter.",
      configExportChat: "Export der Einstellungen ge\xF6ffnet \u2014 kopiere den Text im Fenster.",
      configImportTitle: "Shockr-Einstellungen importieren",
      configImportIntro: "F\xFCge den Text aus /st config export ein. Importierte Einstellungen \xFCberschreiben die hiesigen; andere bleiben.",
      configImportButton: "Importieren",
      configImportInvalid: "\u274C Das ist kein Shockr-Export \u2014 kopiere den ganzen Text aus /st config export.",
      configImportDone: "\u2705 Einstellungen importiert: {n}. Lade das Spiel neu (F5), damit jedes Plugin sie verwendet.",
      registerAlreadyHasKey: "Du hast schon einen Key. Erneutes Registrieren macht den alten ung\xFCltig. Fortfahren?",
      registerContinue: "Fortfahren",
      cancel: "Abbrechen",
      commandError: "Fehler: {error}",
      unknownCommand: "Unbekannter Befehl: {cmd}. Tippe /st help",
      languageName: "Deutsch",
      languageChanged: "Sprache: {language}",
      configMenuLanguage: "Sprache",
      configImportIsCommand: "\u274C Das ist ein Befehl \u2014 tippe ihn ins normale Chatfeld unten im Spiel und dr\xFCcke Enter. Hier geh\xF6rt nur der Text aus /st config export hinein.",
      missingSlash: "Meintest du /st {cmd}? Befehle beginnen mit /st \u2014 deine Nachricht ging als normaler Chat raus.",
      helpHeader: "Shockr Tools v{version} \u2014 Befehle",
      helpPlugins: "Plugins",
      helpPluginList: "alle Plugins anzeigen (an/aus)",
      helpEnable: "Plugin aktivieren",
      helpDisable: "Plugin deaktivieren",
      helpAvailablePlugins: "Verf\xFCgbare Plugins:",
      helpTools: "Werkzeuge",
      helpCmdPlunder: "Pl\xFCnder-Panel ein/aus",
      helpCmdScan: "FG-Basen in der N\xE4he jetzt scannen",
      helpCmdScanAlliance: "Allianz-Basen jetzt scannen",
      helpSettings: "Einstellungen",
      helpConfigSet: "Einstellung \xE4ndern",
      helpConfigGet: "Einstellung anzeigen",
      helpConfigList: "Alle Einstellungen anzeigen",
      helpConfigExport: "Alle Einstellungen (inkl. Key) als Text kopieren \u2014 f\xFCr eine andere Welt/Browser",
      helpConfigImport: "Einstellungen aus /st config export zur\xFCckholen",
      helpRegister: "Beim Allianz-Server registrieren (pers\xF6nlicher Key)",
      helpStatus: "Plugin- & Registrierungsstatus anzeigen",
      helpVersion: "Script-Version anzeigen",
      helpUsefulSettings: "N\xFCtzliche Einstellungen:",
      helpSetLanguage: "en / de / nl (Standard: en)",
      helpSetColors: "shockr / maelstrom (Standard: shockr)",
      helpSetApiUrl: "Server-URL f\xFCr Scanner/Watcher (Standard https://packetlab.nl/shockr); mit ?code=<Registrierungscode> registrierst du dich im selben Schritt",
      helpSetApiKey: "Gemeinsamer Allianz-Key (\xDCbergang \u2014 nutze /st register)",
      helpSetPvpSound: "PvP-Alarm-Sirene an/aus (Standard: true)",
      helpSetTpaSpawnMargin: "Spawn-Risiko = Basislevel mehr als dies unter dem Tunnellevel (Standard 5)",
      helpSetTpaGuardRange: "Felder um einen POI f\xFCr die Basen daneben (Standard 5)",
      helpSetTpaRange: "Felder um einen Tunnelausgang, die z\xE4hlen (Standard 5)",
      helpSetTpaPlayers: "Spieler, die einen Tunnelausgang aktivieren (Standard 5)",
      helpSetAutoRepairBuildings: "AutoRepair repariert nach einem Angriff auf deine Basis auch Geb\xE4ude (Standard false)",
      helpSetAutoRepairInterval: "AutoRepair-Sicherheitspr\xFCfung, Minuten (Standard 5)",
      helpSetAutoCollectInterval: "AutoCollect: Pakete alle N Minuten einsammeln (Standard 5)",
      helpSetTunnelWidth: "Breite des roten Tunnelkreises, 1-10 px (Standard 3)",
      helpSetTunnelColor: "Farbe des roten Tunnelkreises, #rrggbb (Standard #ff3600)",
      helpHelp: "Diese Hilfe",
      helpCloseHint: "Schlie\xDFen mit Escape, \u2715 oder erneut /st help. Hilfe stattdessen im Chat: /st config set help.popup false",
      descCampTracker: "FG-Basis-Markierungen auf der Weltkarte",
      descKillInfo: "Pl\xFCnder-Panel f\xFCr die gew\xE4hlte FG-Basis",
      descPlayerStatus: "Allianz-Basisfarben nach Online-Status",
      colorSchemeSet: "Farbschema gesetzt auf: {scheme}",
      colorSchemeUnknown: "Unbekanntes Farbschema: {scheme} (Auswahl: {schemes})",
      descLayoutScanner: "FG-Basis-Layouts scannen (100 ms pro Basis auf der Weltkarte)",
      descAllianceScanner: "Allianz-Basis-Layouts scannen (100 ms pro Basis auf der Weltkarte)",
      descRepairGuard: "Repair-All-Buttons blockieren",
      descAutoRepair: "Besch\xE4digte Einheiten direkt nach jedem Angriff reparieren; mit autorepair.buildings auch Geb\xE4ude",
      descUpgradeCalc: "Panel mit Upgrade-Kosten & -Dauer der Geb\xE4ude",
      descTargetWatcher: "Angesehene Ziele an den Allianz-Server melden",
      descAttackTracker: "Angriffe auf Forgotten-Ziele (gewonnen und verloren) an den Allianz-Server melden",
      descTargetBoard: "In-Game-\xDCbersicht der Allianz-Ziele \u2014 wer schaut und wer greift an",
      descMarkerNav: "Marker-Navigator: Liste deiner Kartenmarkierungen, Klick springt hin",
      descAutoCollect: "Die Ressourcenpakete aller deiner Basen automatisch einsammeln (autocollect.interval)",
      descTunnelPoi: "Tunnel- & POI-Analyse: wer welchen Tunnelausgang aktiviert, niedrige Basen mit Spawn-Risiko, welche POI-Basen umziehen k\xF6nnen",
      descStabs: "STABS-Kampfsimulator (ersetzt TABS): Angriff simulieren, HP, Reparatur und Beute sehen",
      close: "Schlie\xDFen",
      // ── Overviews (ProductionOverview, 5.39.0) ──
      descProductionOverview: "Produktion pro Basis pro Stunde (kontinuierlich, Bonus, POI, gesamt), Klick auf eine Basis \xF6ffnet sie",
      helpCmdProduction: "Produktions\xFCbersicht \xF6ffnen/schlie\xDFen",
      toolbarProduction: "Produktion",
      prodTitle: "Produktion pro Stunde",
      prodColContinuous: "Kont.",
      prodColBonus: "Bonus",
      prodColPoi: "POI",
      prodColTotal: "Gesamt/h",
      prodStatusOpen: "Panel offen",
      prodStatusClosed: "Panel zu (/st production)",
      resTiberium: "Tiberium",
      resCrystal: "Kristall",
      resPower: "Strom",
      resCredits: "Credits",
      ovColBase: "Basis",
      ovTotal: "Gesamt",
      ovJumpHint: "Klicken, um diese Basis zu \xF6ffnen",
      ovNoData: "Keine Basisdaten verf\xFCgbar",
      // ResourceOverview (5.40.0)
      descResourceOverview: "Lager pro Basis: Bestand, Maximum, F\xFCllstand % und wann es voll ist; rot = voll, gelb = \xFCber 75 %",
      helpCmdResources: "Ressourcen-(Lager-)\xDCbersicht \xF6ffnen/schlie\xDFen",
      toolbarResources: "Ressourcen",
      resTitle: "Lager pro Basis",
      resColCurrent: "Bestand",
      resColMax: "Max",
      resColFullAt: "Voll um",
      resFull: "voll",
      resStatusOpen: "Panel offen",
      resStatusClosed: "Panel zu (/st resources)",
      // ArmyOverview (5.41.0)
      descArmyOverview: "Basis, Verteidigung und Armee pro Basis (Level, Geb\xE4ude/Einheiten, Zustand) plus Reparaturladungen: Reparaturzeit pro Einheitentyp, Ladungen, Angriffe, n\xE4chster um, Max+1 um",
      helpCmdArmy: "Armee-\xDCbersicht \xF6ffnen/schlie\xDFen",
      toolbarArmy: "Armee",
      armyTitle: "\xDCbersicht",
      armyGroupBase: "Basis",
      armyGroupDefense: "Verteidigung",
      armyGroupArmy: "Armee",
      armyColLevel: "Level",
      armyColBuildings: "Geb\xE4ude",
      armyColUnits: "Einheiten",
      armyColHealth: "Zustand",
      armyRepairTitle: "Reparaturladungen",
      armyColInf: "Infanterie",
      armyColVeh: "Fahrzeuge",
      armyColAir: "Flugzeuge",
      armyColCharges: "Ladungen",
      armyColAttacks: "Angriffe",
      armyColNextAt: "N\xE4chster in",
      armyColMaxAt: "Max+1 in",
      armyNoArmies: "Keine Basis mit Armee",
      armyJumpHintOffense: "Klicken, um die Offensiv-Ansicht dieser Basis zu \xF6ffnen",
      armyStatusOpen: "Panel offen",
      armyStatusClosed: "Panel zu (/st army)",
      // McvTimer (5.42.0)
      // GhoztWatch (5.53.0)
      descGhoztWatch: "Feindliche Spieler verfolgen: Aktivit\xE4t (Punkte), Basen, zerst\xF6rte Basen, Allianz- und Namenswechsel, mit Chat-Meldungen",
      helpCmdGhoztWatch: "GhoztWatch: feindlichen Spieler beobachten, entfernen, Liste, leeren; ohne Argumente das Panel",
      toolbarGhoztWatch: "GhoztWatch",
      gwUsage: "Verwendung: /st ghoztwatch add <Name> | remove <Name> | list | clear",
      gwAdded: "{name} wird beobachtet ({alliance}, {bases} Basen, {points} Punkte) \u2014 {n}/{max}",
      gwAlready: "{name} steht schon auf der Beobachtungsliste",
      gwFull: "Beobachtungsliste voll (max. {max} Spieler) \u2014 erst jemanden entfernen",
      gwNotFound: "Spieler {name} nicht gefunden",
      gwRemoved: "{name} von der Beobachtungsliste entfernt",
      gwNotWatched: "{name} steht nicht auf der Beobachtungsliste",
      gwCleared: "Beobachtungsliste geleert ({n} Spieler)",
      gwListEmpty: "Beobachtungsliste ist leer \u2014 /st ghoztwatch add <Name>",
      gwListHeader: "Beobachtungsliste ({n}/{max}): \u{1F7E2} aktiv < 15 Min., \u{1F7E1} < 60 Min., \u26AB l\xE4nger",
      gwBasesN: "{n} Basen",
      gwStatus: "{n}/{max} Spieler beobachtet",
      gwEvActive: "ist aktiv ({detail} Punkte)",
      gwEvInactive: "seit 60 Min. keine Aktivit\xE4t",
      gwEvBaseCount: "Basen {detail}",
      gwEvAttack: "Basen zerst\xF6rt: {detail}",
      gwEvAllianceChange: "Allianz gewechselt: {detail}",
      gwEvNameChange: "umbenannt: {detail}",
      gwEvDefenseChanged: "Verteidigung ge\xE4ndert: {detail}",
      gwEvUnitUpgrade: "Einheiten-Upgrade: {detail}",
      gwNever: "noch keine Aktivit\xE4t gesehen",
      gwAgoNow: "gerade eben",
      gwAgoMin: "vor {n} Min.",
      gwAgoHour: "vor {n} Std.",
      gwAgoDay: "vor {n} T.",
      gwEmpty: "Noch niemand beobachtet \u2014 /st ghoztwatch add <Name>",
      gwColPlayer: "Spieler",
      gwColPoints: "Punkte",
      gwColBases: "Basen",
      gwColStatus: "Aktivit\xE4t",
      gwColEvents: "Letzte Ereignisse",
      gwColDefense: "Verteidigung",
      gwExpandHint: "Klick f\xFCr den ganzen Verlauf",
      gwHistoryEmpty: "Noch keine Ereignisse",
      gwRemoveHint: "Nicht mehr beobachten",
      gwRefresh: "Alle Spieler jetzt pr\xFCfen",
      gwPolling: "pr\xFCfe\u2026",
      descMcvTimer: "Kleines verschiebbares Panel mit dem Fortschritt zum n\xE4chsten MBF: Credits und Forschungspunkte, % und gesch\xE4tzte Zeit",
      helpCmdMcv: "MBF-Timer-Panel zeigen/verbergen",
      helpSetMcvCompact: "McvTimer kompakte Ansicht (Standard false; der \u25BE/\u25B8-Knopf macht dasselbe)",
      mcvTitle: "N\xE4chstes MBF",
      mcvTimeLabel: "Zeit C$:",
      mcvTimerReady: "bereit",
      mcvNoGrowth: "kein Wachstum",
      mcvProduction: "{time} Produktion",
      mcvWithLoot: "{time} mit Beute",
      mcvMeasured: "{time} gemessen",
      mcvExpected: "Erwartet:",
      mcvTipProduction: "Produktion: {credits} Credits pro Tag (FP werden nicht produziert)",
      mcvTipLoot: "Mit Beute: deine {n} gewonnenen Angriffe der letzten {days} Tage brachten {credits} Credits und {rp} FP pro Tag",
      mcvTipLootNone: "Mit Beute: keine gewonnenen Angriffe in den letzten {days} Tagen erfasst",
      mcvTipLootNoServer: "Mit Beute: keine Daten; braucht /st register und das Plugin AttackTracker",
      mcvTipMeasured: "Gemessen: echter Anstieg der letzten {days} Tage, Ausgaben eingerechnet",
      mcvTipMeasuredWait: "Gemessen: verf\xFCgbar nach etwa {hours} weiteren Stunden Messung",
      mcvTipRates: "Gesamt pro Tag: {credits} Credits, {rp} FP.",
      mcvTipSlowest: "Am langsamsten: {what}",
      mcvCredits: "Credits",
      mcvRp: "FP",
      mcvOk: "OK!",
      mcvExpand: "Erweiterte Ansicht",
      mcvCollapse: "Kompakte Ansicht",
      mcvAllDone: "Alle MBF sind erforscht",
      mcvNoData: "Noch keine Forschungsdaten",
      mcvStatus: "Credits {credits}% \xB7 FP {rp}%",
      mcvStatusDone: "alle MBF erforscht",
      mcvStatusNoData: "noch keine Forschungsdaten",
      // SupportCalibrate (5.43.0)
      descSupportCalibrate: "Alle Unterst\xFCtzungswaffen in Reichweite auf eine Basis kalibrieren (Weltkarten-Men\xFC) und Unterst\xFCtzung pro Basis oder alle zur\xFCckrufen",
      helpCmdSupportRecall: "Alle Unterst\xFCtzung zur\xFCckrufen, oder die einer Basis",
      supportCalibrateAll: "Alle Unterst\xFCtzung kalibrieren",
      supportColWeapon: "Waffe",
      supportColOn: "Kalibriert auf",
      supportNotCalibrated: "nicht kalibriert",
      supportRecall: "Zur\xFCckrufen",
      supportRecallAll: "Alle zur\xFCckrufen",
      supportCalibrated: "Unterst\xFCtzung auf {name} kalibriert: {n} Waffe(n)",
      supportAlready: "{n} bereits darauf",
      supportOutOfRange: "{n} au\xDFer Reichweite",
      supportRecalled: "Unterst\xFCtzung zur\xFCckgerufen: {bases}",
      supportNothingToRecall: "Keine Unterst\xFCtzung zum Zur\xFCckrufen",
      supportUnknownBase: "Keine eigene Basis namens \u201E{name}\u201C",
      supportUsage: "Verwendung: /st support recall [Basisname] | /st support debug",
      supportDebug: "Support-Debug: Men\xFC-Hook {hook}, {calls}x aufgerufen, {composites} Composite(s), {menus} Men\xFC(s) - Details in der Konsole (F12)",
      supportStatus: "{n} Unterst\xFCtzungswaffe(n), {on} kalibriert",
      supportStatusNoData: "noch keine Basisdaten",
      // MissionHider (5.44.0)
      descMissionHider: "Das Missionsfenster links ausblenden (Plugin deaktivieren zeigt es wieder)",
      missionHiderEnabled: "Missionsfenster ausgeblendet - /st plugin disable mission-hider zeigt es wieder",
      missionHiderStatusOn: "Missionsfenster ausgeblendet",
      missionHiderStatusOff: "aus",
      missionHiderStatusNoBar: "Missionsfenster nicht gefunden",
      // BaseStatus (5.45.0)
      descBaseStatus: "Panel mit jeder eigenen Basis: Umzugs-Cooldown, Schutz, Alarm, Unterst\xFCtzungswaffe, kalibriert auf, Zur\xFCckrufen und Fokus",
      helpCmdBaseStatus: "Basisstatus-Panel \xF6ffnen/schlie\xDFen",
      toolbarBaseStatus: "Basisstatus",
      baseStatusTitle: "Basisstatus",
      baseStatusColCooldown: "Cooldown",
      baseStatusColProtection: "Schutz",
      baseStatusNone: "keine",
      baseStatusAlerted: "Alarmiert",
      baseStatusFocus: "Auf der Weltkarte zentrieren",
      baseStatusNoData: "Noch keine Basisdaten",
      baseStatusStatus: "{n} Basis/Basen, {cooldown} mit Cooldown, {alerted} alarmiert",
      // UpgradePriority (5.46.0)
      descUpgradePriority: "Welches Produktionsgeb\xE4ude zuerst ausbauen, pro Ressource, \xFCber alle Basen (Ertrag/h, Faktor, ETA, Ausbau)",
      helpCmdUpgrades: "Ausbau-Priorit\xE4t-Panel \xF6ffnen/schlie\xDFen (optionaler Tab: tib, cry, power, credits)",
      toolbarUpgradePriority: "Ausbau-Priorit\xE4t",
      upTitle: "Ausbau-Priorit\xE4t",
      upOnlyTop: "nur Top-Geb\xE4ude",
      upOnlyAffordable: "nur bezahlbare",
      upUpgradeAll: "Alle ausbauen",
      upUpgradeAllHint: "Jedes angezeigte bezahlbare Geb\xE4ude ausbauen",
      upUpgrade: "Ausbauen",
      upTransfer: "Transfer",
      upTransferHint: "Bezahlbar nach Transfer von Tiberium aus deinen anderen Basen",
      upNone: "Kein Geb\xE4ude zum Ausbauen mit diesen Filtern",
      upColType: "Typ (Koord.)",
      upColLevel: "auf Level",
      upColGain: "Ertrag/h",
      upColFactor: "Faktor",
      upColTibGain: "Tib/Ertrag",
      upColPowGain: "Strom/Ertrag",
      upColEta: "ETA",
      upPowerPlant: "Kraftwerk",
      upRefinery: "Raffinerie",
      upHarvester: "Sammler",
      upSilo: "Silo",
      upAccumulator: "Akkumulator",
      upUpgraded: "Ausbau: {ok} von {n} gesendet",
      upStatus: "Tab {tab}",
      // ChatManager (5.47.0)
      descChatManager: "Chat: beim Start schlie\xDFen, l\xE4ngerer Verlauf, dein Name hervorgehoben, Links anklickbar, Kompaktmodus, einstellbare Breite, Ungelesen-Z\xE4hler, Auto-Scroll-Schalter (chatmanager.*)",
      helpSetChatClose: "ChatManager: Chat beim Laden des Spiels schlie\xDFen (true/false, Standard false)",
      helpSetChatHistory: "ChatManager: behaltene Nachrichten pro Chat-Kanal (64-512, Standard 512)",
      helpSetChatMention: "ChatManager: Farbe deines Spielernamens im Chat (#hex oder Farbwort, Standard #ffff00; none = aus)",
      helpSetChatLinkify: "ChatManager: http(s)-Links im Chat anklickbar, \xF6ffnen in neuem Tab (true/false, Standard true)",
      helpSetChatCompact: "ChatManager: kleinerer Chattext mit engeren Zeilen (true/false, Standard false)",
      helpSetChatWidth: "ChatManager: Breite des angedockten Chats in px (200 bis halbe Bildschirmbreite; null = Spielstandard). Oder den rechten Rand des Chats ziehen",
      chatWidthHandle: "Ziehen, um die Chatbreite zu \xE4ndern (Doppelklick: Spielstandard)",
      chatWidthDefault: "Spielstandard",
      helpSetChatUnread: "ChatManager: Z\xE4hler auf Chat-Tabs mit ungelesenen Nachrichten und auf dem Chat-Knopf, solange der Chat geschlossen ist (true/false, Standard true)",
      helpSetChatAutoScroll: 'ChatManager: Chat folgt neuen Nachrichten (true/false, Standard true); auch der \u2B07-Knopf im Chat. Aus: eine Leiste "\u2193 X neue Nachrichten" erscheint',
      chatScrollPause: "Auto-Scroll an - klicken, um an der Stelle zu bleiben",
      chatScrollResume: "Auto-Scroll aus - klicken, um neuen Nachrichten wieder zu folgen",
      chatNewMessages: "\u2193 {n} neue Nachricht(en)",
      chatManagerEnabled: "ChatManager: Chatverlauf {n} Nachrichten pro Kanal",
      chatManagerStatusOn: "Verlauf {n} pro Kanal, {grown} Kanal/Kan\xE4le vergr\xF6\xDFert, {enriched} Erw\xE4hnung(en)/Link(s) markiert",
      chatManagerStatusOff: "aus",
      apiKeyRejected: "\u26A0 API-Key abgelehnt \u2014 pr\xFCfe /st config set api.key",
      notAMember: "\u26A0\uFE0F Server: nicht erkannt \u2014 scanne zuerst eine Basis, um dich zu registrieren.",
      scansFailed: "\u26A0 {count} Scan(s) konnten nicht gesendet werden",
      configSecretSet: "gesetzt",
      configSecretNotSet: "nicht gesetzt",
      notRegistered: "\u26A0\uFE0F Nicht registriert \u2014 tippe /st register",
      playerKeyRejected: "\u26A0\uFE0F Pers\xF6nlicher Key abgelehnt \u2014 tippe /st register f\xFCr einen neuen",
      registerTitle: "Beim Allianz-Server registrieren",
      registerIntro: "Gib den Registrierungscode ein, den du von deinem Allianzleiter bekommen hast. Schreibe ihn nie in den Allianz-Chat. Dein pers\xF6nlicher Schl\xFCssel wird automatisch gespeichert.",
      registerServer: "Serveradresse",
      registerBadUrl: "\u274C Das ist keine Serveradresse",
      registerCode: "Registrierungscode",
      registerButton: "Registrieren",
      registerBusy: "Registriere...",
      registerSuccess: "\u2705 Registriert! Dein pers\xF6nlicher Key ist aktiv.",
      registerKeyNotice: "Das ist dein pers\xF6nlicher API-Key. Kopiere ihn jetzt \u2014 du kannst ihn sp\xE4ter erneut sehen mit /st config get api.playerkey. Verwende ihn, um dich auf der Shockr Alliance Website anzumelden.",
      copy: "Kopieren",
      copied: "\u2705 Kopiert",
      copyFailed: "Kopieren fehlgeschlagen \u2014 markiere den Key und dr\xFCcke Strg+C",
      registerSuccessChat: "Registriert \u2713 \u2013 Schl\xFCssel gespeichert",
      registerAutoAlready: "Bereits registriert \u2014 der Registrierungscode wurde nicht verwendet",
      registerAutoElsewhere: "Bereits in einem anderen Browser registriert \u2014 tippe /st register, um deinen Key wiederherzustellen oder zu ersetzen",
      registerAutoKeyHint: "Dein pers\xF6nlicher Key (Website-Login): /st config get api.playerkey \u2014 Sicherung: /st config export",
      registerInvalidCode: "\u274C Ung\xFCltiger Registrierungscode",
      registerNotAuthorized: "\u274C Allianz nicht berechtigt",
      registerRateLimited: "\u274C Zu viele Versuche \u2014 versuche es in einer Stunde erneut",
      registerFailed: "\u274C Registrierung fehlgeschlagen: {error}",
      registerNoServer: "\u274C Kein Server eingerichtet \u2014 setze zuerst api.url",
      registerNoGameData: "\u274C Spieldaten noch nicht geladen \u2014 versuche es gleich erneut",
      registerNoAlliance: "\u274C Du bist in keiner Allianz",
      registerStatusOn: "Registrierung: \u2705 registriert \u2014 pers\xF6nlicher Key aktiv",
      registerStatusShared: "Registrierung: \u26A0\uFE0F nicht registriert \u2014 gemeinsamer Allianz-Key in Gebrauch (tippe /st register)",
      registerStatusOff: "Registrierung: \u26A0\uFE0F nicht registriert \u2014 tippe /st register",
      registerHaveKey: "Ich habe meinen Key noch",
      registerRestoreIntro: "F\xFCge den Key aus einem fr\xFCheren /st config export (oder aus dem Registrierungsfenster) ein. Es bleibt derselbe Key \u2014 andere Browser funktionieren weiter.",
      registerRestoreLabel: "Dein Key",
      registerRestoreButton: "Key wiederherstellen",
      registerRestoreBusy: "Pr\xFCfe Key...",
      registerRestored: "\u2705 Key wiederhergestellt \u2014 dein pers\xF6nlicher Key ist wieder aktiv.",
      registerRestoredChat: "\u2705 Key wiederhergestellt",
      registerRestoreInvalid: "\u274C Key nicht g\xFCltig",
      registerExportTitle: "Dein Sicherungscode",
      registerExportNotice: "Bewahre diesen Code sicher auf. Falls du das Script jemals neu installieren musst, setzt er deine Einstellungen und deinen Key \xFCber /st config import zur\xFCck.",
      updateAvailable: "Neue Version {version} verf\xFCgbar \u2014 Tampermonkey aktualisiert innerhalb von 24 Stunden, oder {link}, um jetzt zu aktualisieren, danach das Spiel neu laden (F5).",
      updateClickHere: "klicke hier",
      updateDot: "neue Version {version} verf\xFCgbar",
      updateDone: "Aktualisiert auf {version} \u2014 neu: {line}",
      updateDoneShort: "Aktualisiert auf {version}",
      updatePanelTitle: "Wichtiges Update: Shockr {version}",
      updatePanelReload: "Lade das Spiel nach dem Aktualisieren neu (F5). Deine Einstellungen bleiben erhalten.",
      updatePanelNow: "Jetzt aktualisieren",
      updatePanelLater: "Sp\xE4ter",
      configLost: '\u26A0\uFE0F Konfiguration weder im localStorage noch im GM-Speicher gefunden. Wenn du das Script \xFCber "Importieren" aktualisiert hast, wurde sie gel\xF6scht. Nutze /st config import mit deinem Export-Code oder /st register.',
      campSpawned: "{time}: Neues L{level} {type} erschienen bei {coord}",
      campTypeCamp: "Camp",
      campTypeOutpost: "Outpost",
      campTypeInfected: "Infiziertes Camp",
      markerTitle: "Objekt #{id}",
      plunderSelectFirst: "W\xE4hle zuerst eine Forgotten-Basis",
      plunderChat: "Beute: {name} Lvl {level} \u2014 {loot}",
      plunderTitle: "Beute",
      plunderUnit: "Einheit",
      plunderLevel: "Lv",
      plunderTib: "Tib",
      plunderCrystal: "Kristall",
      plunderCredits: "Credits",
      plunderResearch: "Forschung",
      plunderTotal: "Gesamt",
      scanNotConfigured: "Scanner noch nicht mit dem Allianz-Server verbunden \u2014 tippe /st register.",
      scanInProgress: "Scan l\xE4uft bereits...",
      scanManualStarted: "Manueller Scan gestartet...",
      scanNoServer: "LayoutScanner ist aktiv, aber noch nicht mit dem Allianz-Server verbunden. Zwei M\xF6glichkeiten: 1) verbinden: tippe /st register und gib den Code von deinem Allianzleiter ein; 2) Scanner nicht n\xF6tig: tippe /st plugin disable LayoutScanner. Schritt f\xFCr Schritt: {guide}",
      scanConsent: "\u26A0 LayoutScanner sendet Basis-Layouts an einen externen Server ({url}). Das umfasst Positionen, Einheiten und Geb\xE4ude von FG-Camps/-Outposts/-Basen in deiner N\xE4he. Deaktivieren mit /st plugin disable LayoutScanner",
      scanComplete: "Scan fertig: {scanned} Basis/Basen gesendet, {skipped} \xFCbersprungen ({duration}s)",
      scanFailed: "\u26A0 Scan fehlgeschlagen: {error}",
      allianceScanNotConfigured: "Allianz-Scan noch nicht mit dem Allianz-Server verbunden \u2014 tippe /st register.",
      allianceScanInProgress: "Allianz-Scan l\xE4uft bereits...",
      allianceScanLocked: "{holder} scannt gerade \u2014 versuche es danach erneut.",
      allianceScanStarted: "Allianz-Scan gestartet...",
      allianceScanComplete: "Allianz-Scan fertig: {scanned} Basis/Basen gesendet, {skipped} \xFCbersprungen ({duration}s)",
      allianceScanFailed: "\u26A0 Allianz-Scan fehlgeschlagen: {error}",
      repairGuardEnabled: "Repair Guard aktiv \u2014 Repair All blockiert",
      repairGuardBlocked: "Repair Guard: Repair All blockiert \u2014 einzeln reparieren oder /st plugin disable repair-guard",
      repairGuardStatusOff: "Repair All erlaubt",
      repairGuardStatusOn: "Repair All blockiert ({count} Patches)",
      autoRepairEnabled: "Auto Repair aktiv \u2014 besch\xE4digte Einheiten werden direkt nach jedem Angriff repariert (Sicherheitsnetz: alle {min} Min.)",
      autoRepairRepaired: "Auto Repair: Einheiten repariert in {bases}",
      autoRepairAfterAttack: "Auto Repair: Einheiten repariert in {bases} (nach dem Angriff)",
      autoRepairBuildingsRepaired: "Auto Repair: Geb\xE4ude repariert in {bases}",
      autoRepairBuildingsAfterAttack: "Auto Repair: Geb\xE4ude repariert in {bases} (nach dem Angriff auf deine Basis)",
      autoRepairBuildingsOn: "Auto Repair: auch Geb\xE4ude (autorepair.buildings)",
      autoRepairStatusBuildingsOn: "Geb\xE4ude an",
      autoRepairStatusBuildingsOff: "Geb\xE4ude aus",
      autoRepairStatusOff: "aus",
      autoRepairStatusOn: "alle {min} Min. \xB7 letzte Reparatur {last} \xB7 {count} Reparatur(en)",
      autoRepairNever: "noch keine",
      autoRepairSkipCombat: "\xFCbersprungen: Angriffsbildschirm offen",
      autoRepairSkipLocked: "\xFCbersprungen (Lockdown): {bases}",
      autoCollectEnabled: "Auto Collect aktiv \u2014 Pakete werden alle {min} Min. eingesammelt",
      autoCollectCollected: "Pakete in {count} Basen eingesammelt",
      autoCollectStatusOff: "aus",
      autoCollectStatusOn: "alle {min} Min. \xB7 zuletzt eingesammelt {last} \xB7 {count} Runde(n)",
      autoCollectNever: "noch nie",
      upgradeCalcTitle: "Upgrades",
      upgradeCalcError: "Upgrade Calculator: Fehler \u2014 {error}",
      upgradeCalcPerHour: "/h",
      upgradeCalcAllMax: "Alle Geb\xE4ude auf Max-Level",
      upgradeCalcBuilding: "Geb\xE4ude",
      upgradeCalcLevel: "Level",
      upgradeCalcTib: "Tib",
      upgradeCalcPower: "Strom",
      upgradeCalcTime: "Zeit",
      upgradeCalcReady: "Bereit",
      upgradeCalcHours: "{h}h {m}m",
      upgradeCalcStatusButton: "in der Shockr-Leiste (eigene Basis)",
      upgradeCalcStatusOpen: "in der Shockr-Leiste, Panel offen",
      upgradeCalcOwnBaseOnly: "Upgrade Calculator: \xF6ffne zuerst eine deiner eigenen Basen",
      targetWatcherNoServer: "TargetWatcher ist aktiv, aber noch nicht mit dem Allianz-Server verbunden \u2014 tippe /st register.",
      targetWatcherWarning: "\u26A0\uFE0F {player} schaut sich auch {target} an{since}",
      targetWatcherWarningMulti: "\u26A0\uFE0F {players} schauen sich auch {target} an",
      targetWatcherSinceNow: " (gerade eben)",
      targetWatcherSince: " (seit {min} Min.)",
      targetWatcherStatusNoServer: "kein Server eingerichtet (api.url / /st register)",
      targetWatcherStatusWatching: "schaut {target} ({x}:{y}) an, {count} Meldung(en) gesendet",
      targetWatcherStatusIdle: "kein Ziel im Blick, {count} Meldung(en) gesendet",
      attackTrackerStatus: "{count} Angriff(e) in dieser Sitzung gemeldet, {queued} warten auf Versand",
      attackTrackerStatusNoServer: "kein Server eingerichtet (api.url / /st register)",
      attackLogged: "Angriff gemeldet: {type} L{level} @ {x}:{y}",
      attackLoggedLost: "Angriff gemeldet: {type} L{level} @ {x}:{y} (verloren)",
      attackLoggedMany: "{n} Angriffe gemeldet",
      attacksUsage: "Verwendung: /st attacks backfill \u2014 bis zu 500 Berichte zur\xFCcklesen und verpasste Angriffe der letzten 7 Tage melden",
      attacksBackfillStart: "Backfill: lese bis zu {max} Berichte zur\xFCck\u2026",
      attacksBackfillBusy: "Backfill l\xE4uft bereits",
      attacksBackfillDone: "Backfill: {read} Berichte gelesen, {queued} Angriff(e) zum Melden eingereiht",
      descWatchList: "Forgotten-Ziele reservieren, die du angreifen willst (/st watch) \u2014 f\xFCr die Allianz sichtbar",
      descBaseInfo: "Offensiv-/Defensivlevel + Nummer (#1, #2\u2026) an Spielerbasen auf der Weltkarte",
      descAttackRange: "Angriffsreichweite als Kreis um deine eigenen Basen auf der Weltkarte",
      baseInfoTitle: "Offensive {off} \xB7 Defensive {def}",
      baseInfoUnknown: "Level unbekannt \u2014 Basis einmal ausw\xE4hlen, um sie zu laden",
      scannerPausePaused: "Scanner: pausiert (du bist online)",
      scannerPauseActive: "Scanner: aktiv (du bist abwesend/offline)",
      scannerPauseUnknown: "Scanner: Online-Status nicht lesbar \u2014 nicht pausiert",
      scannerPauseStopped: "Scanner: Online-\xDCberwachung l\xE4uft nicht",
      descMapLabels: "Wer Forgotten-Ziele ansieht \u{1F441}, reserviert hat \u{1F4CC} oder angegriffen hat \u2694, auf der Weltkarte",
      descTunnelInfo: "Tunnel-Level, ben\xF6tigte Offensive und Einflussbereich auf der Weltkarte (Farbe/Breite des roten Kreises: tunnel.color, tunnel.width)",
      tunnelInfoTitle: "Tunnel-Level {level} \xB7 aktiv ab Offensive {required} \xB7 Reichweite {range}",
      descFormationSaver: "Angriffsformationen unter einem Namen speichern und wieder laden (/st formation)",
      formationUsage: "Verwendung: /st formation save|load|delete <Name> \xB7 /st formation list",
      formationNotInSetup: "\xD6ffne zuerst die Angriffsaufstellung eines Ziels",
      formationNoUnits: "Keine Offensiveinheiten in dieser Formation",
      formationSaved: "Formation \u201E{name}\u201C gespeichert ({count} Einheiten)",
      formationOverwritten: "Formation \u201E{name}\u201C \xFCberschrieben ({count} Einheiten)",
      formationLoaded: "Formation \u201E{name}\u201C geladen: {placed}/{total} Einheiten platziert",
      formationMissing: "fehlt: {units}",
      formationNotFound: "Keine Formation \u201E{name}\u201C in dieser Welt",
      formationDeleted: "Formation \u201E{name}\u201C gel\xF6scht",
      formationListEmpty: "Keine gespeicherten Formationen in dieser Welt",
      formationListHeader: "Gespeicherte Formationen ({count}):",
      formationListLine: "{count} Einheiten \xB7 {base} \xB7 {date}",
      formationStorageFailed: "Speichern fehlgeschlagen (Browserspeicher nicht verf\xFCgbar)",
      helpCmdFormation: "Angriffsformationen speichern/laden",
      helpCmdTargets: "Target-Watch-Panel \xF6ffnen/schlie\xDFen",
      helpCmdTunnels: "Tunnel- & POI-Analyse \xF6ffnen/schlie\xDFen",
      helpCmdMarkers: "Marker-Navigator \xF6ffnen/schlie\xDFen (deine Kartenmarkierungen)",
      helpCmdMenu: "Plugin im Plugins-Men\xFC anzeigen/ausblenden",
      helpCmdBlocklist: "Blockliste \xF6ffnen/schlie\xDFen (Spam Blocker): nach Name blockieren, entsperren",
      helpCmdBlocklistRemove: "Spieler entsperren: die Mails werden wieder angezeigt",
      descWavy: "Forgotten-Angriffswellen pro Basis: Forgotten-Basen in Reichweite, Level-Verteilung, Wellen + Entfernungslinien auf der Weltkarte",
      descPoiAnalyser: "Allianz-POI-Boni: POI-Labels auf der Weltkarte (gold = eure), aktive Boni im Basis-Infofenster und der echte Gewinn/Verlust eines gew\xE4hlten POI",
      descSectorHud: "Sektor-HUD auf der Weltkarte: Ansichtskoordinaten + Sektor, und pro Sektor die gehaltenen POIs (eigene gr\xFCn, feindliche rot, freie grau)",
      descMovableMenu: "Verschiebbare Men\xFCs: Spielfenster und Men\xFC-Overlays (Allianz, Post, Forum, \u2026) an der Titelleiste verschieben; die Position wird pro Fenster gespeichert",
      movableMenuStatus: "{n} gespeicherte Fensterposition(en)",
      descTransferAll: "Alles transferieren im Ressourcen-Transferfenster: holt mit einem Klick alles Tiberium und Kristall aus deinen anderen Basen in die offene Basis (erst das K\xE4stchen anhaken: zeigt die Kosten)",
      transferAllButton: "Alles holen",
      transferAllTooltip: "Alles Tiberium und Kristall aus deinen anderen Basen in diese Basis holen",
      transferAllCheckTooltip: "Anhaken zeigt die gesamten Transferkosten und aktiviert den Knopf",
      transferAllCost: "Kosten: {cost}",
      transferAllSkippedFull: "{res} \xFCbersprungen (Lager voll)",
      transferAllSkippedCredits: "{n} Basis/Basen \xFCbersprungen (nicht genug Credits)",
      transferAllFailed: "{n} Transfer(s) abgelehnt",
      descChatHelper: "Chat Helper: Koordinaten und URLs in Chat, Post und Forum werden automatisch getaggt ([coords] = anklickbar), Alt-K\xFCrzel f\xFCr BB-Codes ([player], [alliance], [b], [i], [u], [s]) und eine Kontaktliste f\xFCr /whisper \u2014 tippe /chelp im Chat",
      chatHelperStatus: "{n} Kontakt(e)",
      chatHelperHooked: "Chat-Eingabe verbunden",
      chatHelperNotHooked: "Chat-Eingabe NICHT gefunden",
      chatHelperUrlPrompt: "Webseite (Syntax: google.com oder www.google.com)",
      chatHelperAddConfirm: "{name} zu deiner Kontaktliste hinzuf\xFCgen?\n\nDeine Kontakte siehst du mit /list",
      chatHelperAdded: "{name} zu deinen Kontakten hinzugef\xFCgt",
      chatHelperAlready: "{name} ist schon in deiner Kontaktliste",
      chatHelperNotInList: "{name} ist nicht in deiner Kontaktliste",
      chatHelperDelConfirm: "{name} wirklich aus deinen Kontakten l\xF6schen?",
      chatHelperDelAllConfirm: "Wirklich ALLE Kontakte l\xF6schen?",
      chatHelperDeleted: "{name} aus deinen Kontakten gel\xF6scht",
      chatHelperDeletedAll: "Alle Kontakte gel\xF6scht",
      chatHelperEmptyPrompt: "Deine Kontaktliste ist leer.\n\nGib hier einen Namen ein, um einen Kontakt hinzuzuf\xFCgen:",
      chatHelperListHeader: "{n} Kontakt(e):",
      descSpamBlock: "Spam Blocker: ein Knopf \u201EAbsender blockieren\u201C in einer ge\xF6ffneten Mail blendet alle Mails dieses Spielers aus \u2014 nur f\xFCr dich, nichts wird gesendet oder gel\xF6scht; /st blocklist zeigt die Liste",
      spamBlockButton: "Absender blockieren",
      spamBlockTooltip: "Alle Mails von {name} ausblenden (nur f\xFCr dich: {name} merkt nichts, nichts wird gel\xF6scht)",
      spamBlockNoSender: "Systemmail oder unbekannter Absender: kann nicht blockiert werden",
      spamBlockBlocked: "Blockiert: {name}",
      spamBlockAlready: "{name} ist bereits blockiert",
      spamBlockUnblocked: "Entsperrt: {name} \u2014 die Mails werden wieder angezeigt",
      spamBlockNotFound: "\u201E{name}\u201C steht nicht auf deiner Blockliste (siehe /st blocklist)",
      spamBlockUsage: "Verwendung: /st blocklist | /st blocklist remove <Name>",
      spamBlockStatus: "{n} blockierte(r) Spieler",
      spamBlockTitle: "Blockierte Spieler",
      spamBlockPlaceholder: "Spielername",
      spamBlockAdd: "Blockieren",
      spamBlockUnblock: "Entsperren",
      spamBlockByName: "nach Name",
      spamBlockPanelEmpty: "Niemand blockiert \u2014 oben einen Namen eingeben oder eine Mail \xF6ffnen und \u201EAbsender blockieren\u201C klicken",
      chatHelperHelp1: "Chat Helper \u2014 Leertaste im Chat taggt Koordinaten (123:456) und URLs vor dem Senden; Enter tut das in Post/Forum.",
      chatHelperHelp2: "Alt+1: Koordinaten/URLs in Nachricht oder Forumsbeitrag taggen \xB7 Alt+2: URL einf\xFCgen \xB7 Alt+0: alle Tags entfernen",
      chatHelperHelp3: "Alt+p oder Alt+3: [player] \xB7 Alt+a oder Alt+4: [alliance] \xB7 Alt+b fett \xB7 Alt+i kursiv \xB7 Alt+u unterstrichen \xB7 Alt+s durchgestrichen",
      chatHelperHelp4: "Tags kommen um die Auswahl oder um das Wort am Cursor; in einem leeren Feld oder nach einem Leerzeichen wird ein leeres Paar eingef\xFCgt.",
      chatHelperHelp5: "K\xFCrzel: [p]Name[/p] \u2192 [player], [a]Name[/a] \u2192 [alliance]",
      chatHelperHelp6: 'Kontakte: /list oder /contacts \xB7 /add <Name> \xB7 /del <Name> \xB7 /del all \u2014 "/whisper <Anfangsbuchstaben>" erg\xE4nzt einen Kontakt',
      descPvpAlert: "PvP Alert: wird eine deiner Basen angegriffen, w\xE4hrend der Spiel-Tab im Hintergrund ist, zeigen Tab-Titel und -Symbol ALARM und eine Sirene ert\xF6nt; zur\xFCckgesetzt, sobald du zur\xFCckkommst (Sirene: PvpAlert.sound)",
      pvpAlertTitle: "ALARM - Basis {base} wird angegriffen!",
      pvpAlertStatusAlarm: "ALARM: Basis {base} wird angegriffen",
      pvpAlertStatusWatching: "\xFCberwacht deine Basen (Sirene {sound})",
      pvpAlertSoundOn: "an",
      pvpAlertSoundOff: "aus",
      descLootSummary: "Beute-\xDCbersicht im Infofenster eines Forgotten-Camps/-Au\xDFenpostens/-Basis: pl\xFCnderbares Tiberium, Kristall, Credits, Forschung und Summe, pro KP und f\xFCr den 2./3. Angriff, und die m\xF6glichen Angriffe von deiner aktuellen Basis",
      lootPossibleAttacks: "M\xF6gliche Angriffe (verf\xFCgbare KP)",
      lootLootable: "Pl\xFCnderbare Ressourcen",
      lootPerCpRow: "pro KP",
      loot2nd: "2. Angriff",
      loot3rd: "3. Angriff",
      lootCalculating: "Ressourcen werden berechnet...",
      lootOutOfRange: "Ziel au\xDFer Reichweite, keine Ressourcenberechnung m\xF6glich",
      lootCpFrom: "{cp} KP ab {base}",
      lootStatus: "{n} Ziel(e) angesehen",
      poiShort_tib: "Tib",
      poiShort_cry: "Kri",
      poiShort_pow: "Str",
      poiShort_inf: "Inf",
      poiShort_veh: "Fz",
      poiShort_air: "Luft",
      poiShort_def: "Def",
      poiName_tib: "Tiberium",
      poiName_cry: "Kristall",
      poiName_pow: "Strom",
      poiName_inf: "Infanterie",
      poiName_veh: "Fahrzeuge",
      poiName_air: "Luftwaffe",
      poiName_def: "Resonator (Verteidigung)",
      poiTitle: "POI",
      poiAllianceBonus: "Allianz-POI-Bonus (alle Basen):",
      poiNone: "Kein POI-Bonus",
      poiBonusLine: "{type} {bonus}",
      poiBonusLineRank: "{type} {bonus} (Rang {rank})",
      poiLabelTitle: "{type}-POI Level {level} \xB7 Punkte {score} \xB7 {owner}",
      poiOwnerNone: "nicht besetzt",
      poiInfoLine: "{type} Level {level} \xB7 Punkte {score} \xB7 {owner}",
      poiRealGain: "Echter Gewinn: {value}",
      poiRealLoss: "Echter Verlust: {value}",
      poiLoading: "l\xE4dt\u2026",
      poiStatus: "{labels} POI-Label(s) \xB7 {types} Bonusart(en) aktiv",
      sectorHudPoi: "POI {own} eigene \xB7 {enemy} feindl. \xB7 {free} frei",
      sectorHudSeenNote: "Eigene POIs: vollst\xE4ndige Liste. Feindlich/frei: in dieser Sitzung auf der Karte gesehene POIs.",
      sectorHudClickNote: "Linksklick: Koordinaten in den Chat \xB7 Rechtsklick: zu Koordinaten springen",
      sectorHudJumpPrompt: "Zu Koordinaten springen (x:y):",
      sectorHudStatus: "{n} POI(s) in dieser Sitzung gesehen",
      wavyTitle: "Wavy",
      wavyReach: "Forgotten-Basen, die diesen Ort angreifen k\xF6nnen: {countW} \xB7 {waves} Wellen",
      wavyReachOne: "Forgotten-Basen, die diesen Ort angreifen k\xF6nnen: {countW} \xB7 1 Welle",
      wavyRange: "Forgotten-Basen in deiner Angriffsreichweite von hier: {count}",
      wavyReachTip: "Forgotten-Basen innerhalb von {radius} Feldern: ihre Angriffsreichweite ist kleiner als deine. Diese Zahl bestimmt die Wellen: bis 19 = 1, 20-29 = 2, 30-39 = 3, 40-49 = 4, ab 50 = 5.",
      wavyRangeTip: "Forgotten-Basen, die eine Basis an diesem Ort angreifen kann: innerhalb von {range} Feldern. Diese Zahl z\xE4hlt nicht f\xFCr die Wellen. Die Level darunter geh\xF6ren zu diesen Basen.",
      wavyLevels: "Level: {levels}",
      helpCmdWatch: "Ausgew\xE4hltes FG-Ziel reservieren (force: trotzdem reservieren)",
      helpCmdAttacksBackfill: "Verpasste Angriffe melden: bis zu 500 Berichte zur\xFCcklesen (letzte 7 Tage)",
      helpCmdUnwatch: "Deine Reservierung des ausgew\xE4hlten Ziels entfernen (all: alle)",
      watchClaimed: "{type} Lv {level} @ {x}:{y} reserviert",
      watchRefreshed: "{type} Lv {level} @ {x}:{y} erneut reserviert (24 Std. ab jetzt)",
      watchAlsoClaimedBy: "(auch reserviert von {players})",
      watchConflict: "dieses Ziel ist bereits von {players} reserviert \u2014 /st watch force, um es trotzdem zu reservieren",
      watchClaimedBy: "Dieses Ziel ist reserviert von {players}",
      watchUnclaimed: "Reservierung f\xFCr {type} @ {x}:{y} entfernt",
      watchUnclaimedAll: "{count} Reservierung(en) entfernt",
      watchNothingToRemove: "du hast keine Reservierung auf {x}:{y}",
      watchDefeated: "{type} @ {x}:{y} besiegt \u2014 Reservierung entfernt",
      watchSelectFirst: "w\xE4hle zuerst ein Forgotten-Camp, -Outpost oder -Base aus (Weltkarte oder Basisansicht)",
      watchOnlyForgotten: "nur Forgotten-Ziele (Camp, Outpost, Base) k\xF6nnen reserviert werden",
      watchNoServer: "noch nicht mit dem Allianz-Server verbunden \u2014 tippe /st register",
      watchFailed: "Anfrage fehlgeschlagen \u2014 siehe Konsole (F12)",
      watchStatus: "{own} eigene Reservierung(en), {total} in der Allianz",
      watchStatusNoServer: "kein Server eingerichtet (api.url / /st register)",
      watchAgoNow: "gerade eben",
      watchAgoMin: "vor {n} Min.",
      watchAgoHour: "vor 1 Stunde",
      watchAgoHours: "vor {n} Stunden",
      // ── Toolbar (5.26.0) ──
      toolbarConfig: "Config",
      toolbarConfigHint: "Sprache, Shockr-Einstellungen exportieren / importieren",
      toolbarPlugins: "Plugins",
      toolbarPluginsHint: "Plugins ein- und ausschalten",
      pluginPanelTitle: "Plugins",
      pluginPanelEditTitle: "Im Men\xFC anzeigen",
      pluginPanelEdit: "Ausw\xE4hlen, welche Plugins das Men\xFC zeigt",
      pluginPanelDone: "Zur\xFCck zur Liste",
      pluginPanelEmpty: "Keine Plugins im Men\xFC. W\xE4hle sie \xFCber das Zahnrad aus.",
      pluginPanelTurnOn: "Einschalten",
      pluginPanelTurnOff: "Ausschalten",
      pluginPanelShow: "Im Men\xFC anzeigen",
      toolbarHelp: "Hilfe",
      toolbarUpgradeCalc: "Upgrade Calculator",
      toolbarTargetBoard: "Target Watch",
      toolbarMarkerNav: "Markierungen",
      toolbarTunnelPoi: "Tunnel & POIs",
      toolbarSpamBlock: "Blockliste",
      toolbarStabs: "Kampfsimulator",
      configMenuTitle: "Shockr-Einstellungen",
      configMenuIntro: "Exportieren: alle Einstellungen inkl. Key in eine andere Welt oder einen anderen Browser mitnehmen. Importieren: einen Export einf\xFCgen.",
      configMenuExport: "Exportieren",
      configMenuImport: "Importieren",
      // ── TargetBoard ──
      targetBoardNoServer: "Target Watch braucht den Allianz-Server \u2014 tippe /st register",
      targetBoardStatusOpen: "Panel offen",
      targetBoardStatusClosed: "Panel geschlossen (/st targets)",
      targetBoardLoading: "l\xE4dt\u2026",
      targetBoardFailed: "Ziele konnten nicht geladen werden \u2014 siehe Konsole (F12)",
      targetBoardRefreshFailed: "Aktualisierung fehlgeschlagen",
      targetBoardEmpty: "Gerade schaut niemand aus der Allianz ein Ziel an",
      targetBoardUpdated: "aktualisiert um {time}",
      targetBoardAgoNow: "jetzt",
      targetBoardAgoMin: "{n} Min",
      targetBoardAgoHour: "{n} Std",
      targetBoardColTarget: "Ziel",
      targetBoardColLevel: "Level",
      targetBoardColWatchers: "Beobachter",
      targetBoardColSeen: "Zuletzt",
      targetBoardCenterHint: "Klick: Karte auf dieses Ziel zentrieren",
      // ── MarkerNav ──
      markerNavTitle: "\u{1F4CD} Markierungen",
      markerNavStatusOpen: "Panel offen, {n} Markierung(en)",
      markerNavStatusClosed: "Panel zu (/st markers)",
      markerNavEmpty: "Du hast keine Markierungen auf der Karte. Setze eine \xFCber eine Basis oder ein leeres Feld \u2192 Markierung.",
      markerNavNoData: "Noch keine Markierungsdaten (keine Allianz?)",
      markerNavTypeReserve: "Layout-Reservierung",
      markerNavTypeOther: "Markierung (Typ {n})",
      markerNavColMarker: "Markierung",
      markerNavColCoords: "Koordinaten",
      markerNavCenterHint: "Klick: Karte auf diese Markierung zentrieren",
      // ── TunnelPoiAnalyzer ──
      tpaTitle: "\u{1F573} Tunnel & POIs",
      tpaTitleCount: "{active}/{tunnels} Tunnel aktiv, {worthless} wertlose(r) POI(s)",
      tpaStatusOpen: "Panel offen, {t} Tunnel, {p} POI(s)",
      tpaStatusClosed: "Panel zu (/st tunnels)",
      tpaNoAlliance: "Keine Allianzdaten (keine Allianz?)",
      tpaEmpty: "Noch keine Tunnel oder Allianz-POIs gesehen \u2014 \xF6ffne die Weltkarte und scrolle \xFCber das Gebiet",
      tpaMapHint: "Nicht auf der Weltkarte: letzter Scan. \xD6ffne die Weltkarte zum Aktualisieren.",
      tpaColName: "Tunnel / POI",
      tpaColCoords: "Koordinaten",
      tpaColStatus: "Status",
      tpaColPlayers: "Spieler",
      tpaColAdvice: "Empfehlung",
      tpaSectionTunnels: "Tunnelausg\xE4nge",
      tpaSectionPois: "Allianz-POIs",
      tpaTunnelName: "Tunnel T{level}",
      tpaStatusActive: "aktiv",
      tpaStatusInactive: "inaktiv",
      tpaStatusWorthless: "wertlos",
      tpaStatusValuable: "wertvoll",
      tpaStatusUnknown: "Verlust unbekannt",
      tpaPlayersCount: "{n}/{need} Spieler",
      tpaAdviceActive: "OK",
      tpaAdviceNeed: "noch {n} Spieler innerhalb von {range} Feldern n\xF6tig",
      tpaAdviceSpawnRisk: "Spawn-Risiko (Basislevel unter {threshold}, niedrige Camps spawnen in der Zone): {list}",
      tpaAdviceMovable: "Realer Verlust 0: kann umziehen: {list}",
      tpaAdviceKeep: "Behalten: der POI bringt etwas",
      tpaAdviceUnknown: "Realer Verlust noch unbekannt (Rangliste l\xE4dt oder POI-Typ unbekannt)",
      tpaAlsoSpawnRisk: "(auch Spawn-Risiko an einem Tunnel)",
      tpaGuardSpawnRisk: "Auch Spawn-Risiko an einem Tunnel: {list}",
      tpaNotInView: "Seit {time} nicht im Bild \u2014 scrolle die Karte dorthin zum Aktualisieren. Klick: Karte hierauf zentrieren",
      tpaNeverInView: "Noch nicht auf der Karte gesehen \u2014 Klick zentriert die Karte hierauf",
      tpaCenterHint: "Klick: Karte hierauf zentrieren",
      // ── STABS ──
      stabsTitle: "STABS: Statistik",
      stabsSimulate: "Kampf simulieren [NUM 0]",
      stabsPreset: "Vorgabe",
      stabsPresetLive: "live",
      stabsPresetLiveDesc: "Zeigt die aktuelle Armee-Formation.",
      stabsPresetCyDesc: "Beste gespeicherte Simulation f\xFCr den Bauhof (und alles davor); danach die ganze Basis, deine Reparaturzeit, deine Verluste und die Kampfdauer.",
      stabsEnemy: "Verteidiger",
      stabsLoadSimulate: "Diese Formation laden und simulieren",
      stabsViewSimulation: "Simulation ansehen",
      stabsReplayBack: "Zur\xFCck zur Angriffsaufstellung",
      stabsOutcome: "Kampfbericht",
      stabsDuration: "Kampfdauer",
      stabsBase: "Basis",
      stabsMorale: "Moral",
      stabsMoraleWarning: "Moral um {v}% reduziert",
      stabsMoraleError: "Moral stark um {v}% reduziert",
      stabsTotalDefeat: "Totale Niederlage",
      stabsTotalVictory: "Totaler Sieg",
      stabsVictory: "Sieg",
      stabsTotal: "Gesamt",
      stabsDefense: "Verteidigung",
      stabsStructure: "Basis",
      stabsSupport: "Unterst\xFCtzung",
      stabsRepair: "Eigene Reparaturkosten",
      stabsRepairStorage: "Reparaturzeit Offensive",
      stabsRepairPoints: "Reparaturpunkte",
      stabsCrystal: "Kristall",
      stabsRepairInf: "Reparatur Infanterie",
      stabsRepairVeh: "Reparatur Fahrzeuge",
      stabsRepairAir: "Reparatur Flugzeuge",
      stabsLoot: "Beute",
      stabsTiberium: "Tiberium",
      stabsCredits: "Credits",
      stabsResearch: "Forschungspunkte",
      stabsLootTotal: "Beute gesamt",
      stabsCacheCount: "{n} Simulationen im Cache",
      stabsReset: "Zur\xFCcksetzen",
      stabsStatus: "{n} Simulationen im Cache f\xFCr dieses Ziel",
      stabsStatusTabs: "schalte eines ab: /st plugin disable stabs, oder TABS in Tampermonkey deaktivieren",
      stabsInactiveTabs: "inaktiv \u2014 TABS erkannt",
      stabsTabsDetected: "TABS ist geladen, deshalb bleibt STABS inaktiv. Zwei Simulatoren nebeneinander verwirren \u2014 schalte einen ab (/st plugin disable stabs, oder TABS in Tampermonkey)."
    },
    nl: {
      loaded: "v{version} geladen \u2014 {active}/{total} plugins actief",
      patchFailed: "\u26A0 Patch mislukt: {names} \u2014 sommige functies werken mogelijk niet. Kijk of er een script-update is.",
      pluginStartFailed: "\u26A0 {name} kon niet starten: {error}",
      unknownPlugin: "Onbekende plugin. Beschikbaar: {names}",
      pluginEnabledMsg: "{name} aangezet",
      pluginDisabledMsg: "{name} uitgezet",
      pluginExcludedOff: "{off} uitgezet \u2014 kan niet samen met {on}",
      pluginUsage: "Gebruik: /st plugin list|enable|disable <naam>",
      pluginReselectHint: "{name}: zichtbaar na opnieuw selecteren",
      menuUsage: "Gebruik: /st menu add|remove <plugin>",
      menuAdded: "{name} staat in het Plugins-menu",
      menuRemoved: "{name} is verborgen in het Plugins-menu",
      statusHeader: "Shockr Tools v{version} \u2014 status",
      pluginEnabled: "aan",
      pluginDisabled: "uit",
      versionLine: "Shockr TA Tools v{version}",
      noConfig: "Geen instellingen gezet",
      configUsage: "Gebruik: /st config set|get|list <key> [waarde] \u2014 /st config export|import",
      configExportTitle: "Shockr-config exporteren",
      configExportIntro: "Kopieer deze tekst en typ op de andere wereld /st config import (plakveld) of /st config import <tekst>.",
      configExportSecret: "\u26A0 Bevat je persoonlijke API-key \u2014 deel deze tekst nooit.",
      configExportChat: "Config-export geopend \u2014 kopieer de tekst in het venster.",
      configImportTitle: "Shockr-config importeren",
      configImportIntro: "Plak de tekst van /st config export. Ge\xEFmporteerde instellingen overschrijven die van hier; andere blijven staan.",
      configImportButton: "Importeren",
      configImportInvalid: "\u274C Dat is geen Shockr-config-export \u2014 kopieer de hele tekst van /st config export.",
      configImportDone: "\u2705 Config ge\xEFmporteerd: {n} instellingen. Herlaad de game (F5) zodat elke plugin ze gebruikt.",
      registerAlreadyHasKey: "Je hebt al een key. Opnieuw registreren maakt de oude ongeldig. Doorgaan?",
      registerContinue: "Doorgaan",
      cancel: "Annuleren",
      commandError: "Fout: {error}",
      unknownCommand: "Onbekend commando: {cmd}. Typ /st help",
      languageName: "Nederlands",
      languageChanged: "Taal: {language}",
      configMenuLanguage: "Taal",
      configImportIsCommand: "\u274C Dit is een commando \u2014 typ het in het gewone chatvak onderin het spel en druk op Enter. Hier hoort alleen de tekst van /st config export.",
      missingSlash: "Bedoelde je /st {cmd}? Commando's beginnen met /st \u2014 je bericht is als gewone chat verstuurd.",
      helpHeader: "Shockr Tools v{version} \u2014 Commando's",
      helpPlugins: "Plugins",
      helpPluginList: "toon alle plugins (aan/uit)",
      helpEnable: "Plugin aanzetten",
      helpDisable: "Plugin uitzetten",
      helpAvailablePlugins: "Beschikbare plugins:",
      helpTools: "Tools",
      helpCmdPlunder: "Plunder-paneel aan/uit",
      helpCmdScan: "FG-bases in de buurt nu scannen",
      helpCmdScanAlliance: "Alliance-bases nu scannen",
      helpSettings: "Instellingen",
      helpConfigSet: "Instelling wijzigen",
      helpConfigGet: "Instelling tonen",
      helpConfigList: "Alle instellingen tonen",
      helpConfigExport: "Alle instellingen (incl. je key) als tekst kopi\xEBren \u2014 voor een andere wereld/browser",
      helpConfigImport: "Instellingen uit /st config export terugzetten",
      helpRegister: "Registreren bij de alliance-server (persoonlijke key)",
      helpStatus: "Plugin- & registratiestatus tonen",
      helpVersion: "Script-versie tonen",
      helpUsefulSettings: "Handige instellingen:",
      helpSetLanguage: "en / de / nl (standaard: en)",
      helpSetColors: "shockr / maelstrom (standaard: shockr)",
      helpSetApiUrl: "Server-URL voor scanners/watcher (standaard https://packetlab.nl/shockr); met ?code=<enrollment-code> registreer je in dezelfde stap",
      helpSetApiKey: "Gedeelde alliance-key (overgang \u2014 gebruik /st register)",
      helpSetPvpSound: "PvP Alert-sirene aan/uit (standaard: true)",
      helpSetTpaSpawnMargin: "Spawn-risico = base level meer dan dit onder het tunnellevel (standaard 5)",
      helpSetTpaGuardRange: "Velden rond een POI voor de bases ernaast (standaard 5)",
      helpSetTpaRange: "Velden rond een tunnel exit die meetellen (standaard 5)",
      helpSetTpaPlayers: "Spelers nodig om een tunnel exit te activeren (standaard 5)",
      helpSetAutoRepairBuildings: "AutoRepair repareert na een aanval op je base ook gebouwen (standaard false)",
      helpSetAutoRepairInterval: "AutoRepair-vangnetcheck, minuten (standaard 5)",
      helpSetAutoCollectInterval: "AutoCollect: pakketten elke N minuten verzamelen (standaard 5)",
      helpSetTunnelWidth: "Breedte van de rode tunnelcirkel, 1-10 px (standaard 3)",
      helpSetTunnelColor: "Kleur van de rode tunnelcirkel, #rrggbb (standaard #ff3600)",
      helpHelp: "Dit bericht",
      helpCloseHint: "Sluiten met Escape, \u2715 of nogmaals /st help. Help liever in de chat: /st config set help.popup false",
      descCampTracker: "FG-base-markeringen op de wereldkaart",
      descKillInfo: "Plunder-paneel voor de geselecteerde FG-base",
      descPlayerStatus: "Alliance-basekleuren op online-status",
      colorSchemeSet: "Kleurschema ingesteld op: {scheme}",
      colorSchemeUnknown: "Onbekend kleurschema: {scheme} (kies: {schemes})",
      descLayoutScanner: "FG-base-layouts scannen (100 ms per base op de wereldkaart)",
      descAllianceScanner: "Alliance-base-layouts scannen (100 ms per base op de wereldkaart)",
      descRepairGuard: "Repair All-knoppen blokkeren",
      descAutoRepair: "Beschadigde units direct na elke aanval repareren; met autorepair.buildings ook gebouwen",
      descUpgradeCalc: "Paneel met upgrade-kosten & -tijd van gebouwen",
      descTargetWatcher: "Bekeken targets melden aan de alliance-server",
      descAttackTracker: "Aanvallen op Forgotten-targets (gewonnen en verloren) melden aan de alliance-server",
      descTargetBoard: "In-game overzicht van alliance-targets \u2014 wie kijkt en wie valt aan",
      descMarkerNav: "Marker-navigator: lijst van je kaartmarkers, klik om erheen te springen",
      descAutoCollect: "De resource-pakketten van al je bases automatisch verzamelen (autocollect.interval)",
      descTunnelPoi: "Tunnel & POI Analyzer: wie elke tunnel exit activeert, lage bases met spawn-risico, welke POI-bases kunnen verhuizen",
      descStabs: "STABS-gevechtssimulator (vervangt TABS): simuleer een aanval en zie HP, repair en loot",
      close: "Sluiten",
      // ── Overviews (ProductionOverview, 5.39.0) ──
      descProductionOverview: "Productie per base per uur (continu, bonus, POI, totaal), klik op een base om hem te openen",
      helpCmdProduction: "Productie-overzicht openen/sluiten",
      toolbarProduction: "Productie",
      prodTitle: "Productie per uur",
      prodColContinuous: "Continu",
      prodColBonus: "Bonus",
      prodColPoi: "POI",
      prodColTotal: "Totaal/u",
      prodStatusOpen: "paneel open",
      prodStatusClosed: "paneel dicht (/st production)",
      resTiberium: "Tiberium",
      resCrystal: "Crystal",
      resPower: "Power",
      resCredits: "Credits",
      ovColBase: "Base",
      ovTotal: "Totaal",
      ovJumpHint: "Klik om deze base te openen",
      ovNoData: "Geen basegegevens beschikbaar",
      // ResourceOverview (5.40.0)
      descResourceOverview: "Opslag per base: voorraad, max, vulling % en wanneer hij vol is; rood = vol, geel = boven 75 %",
      helpCmdResources: "Resource-(opslag-)overzicht openen/sluiten",
      toolbarResources: "Resources",
      resTitle: "Opslag per base",
      resColCurrent: "Voorraad",
      resColMax: "Max",
      resColFullAt: "Vol om",
      resFull: "vol",
      resStatusOpen: "paneel open",
      resStatusClosed: "paneel dicht (/st resources)",
      // ArmyOverview (5.41.0)
      descArmyOverview: "Base, defense en leger per base (level, gebouwen/units, health) plus repair charges: repair time per unit-type, charges, aanvallen, volgende over, max+1 over",
      helpCmdArmy: "Leger-overzicht openen/sluiten",
      toolbarArmy: "Leger",
      armyTitle: "Overzicht",
      armyGroupBase: "Base",
      armyGroupDefense: "Defense",
      armyGroupArmy: "Army",
      armyColLevel: "Level",
      armyColBuildings: "Gebouwen",
      armyColUnits: "Units",
      armyColHealth: "Health",
      armyRepairTitle: "Repair charges",
      armyColInf: "Infantry",
      armyColVeh: "Vehicle",
      armyColAir: "Aircraft",
      armyColCharges: "Charges",
      armyColAttacks: "Aanvallen",
      armyColNextAt: "Volgende over",
      armyColMaxAt: "Max+1 over",
      armyNoArmies: "Geen base met een leger",
      armyJumpHintOffense: "Klik om de offense-weergave van deze base te openen",
      armyStatusOpen: "paneel open",
      armyStatusClosed: "paneel dicht (/st army)",
      // McvTimer (5.42.0)
      // GhoztWatch (5.53.0)
      descGhoztWatch: "Vijandelijke spelers volgen: activiteit (punten), bases, vernietigde bases, alliance- en naamwissels, met chatmeldingen",
      helpCmdGhoztWatch: "GhoztWatch: vijandelijke speler volgen, verwijderen, lijst, wissen; zonder argumenten het paneel",
      toolbarGhoztWatch: "GhoztWatch",
      gwUsage: "Gebruik: /st ghoztwatch add <naam> | remove <naam> | list | clear",
      gwAdded: "{name} wordt gevolgd ({alliance}, {bases} bases, {points} punten) \u2014 {n}/{max}",
      gwAlready: "{name} staat al op de watchlist",
      gwFull: "Watchlist vol (max {max} spelers) \u2014 verwijder eerst iemand",
      gwNotFound: "Speler {name} niet gevonden",
      gwRemoved: "{name} van de watchlist gehaald",
      gwNotWatched: "{name} staat niet op de watchlist",
      gwCleared: "Watchlist gewist ({n} spelers)",
      gwListEmpty: "Watchlist is leeg \u2014 /st ghoztwatch add <naam>",
      gwListHeader: "Watchlist ({n}/{max}): \u{1F7E2} actief < 15 min, \u{1F7E1} < 60 min, \u26AB langer",
      gwBasesN: "{n} bases",
      gwStatus: "{n}/{max} spelers gevolgd",
      gwEvActive: "is actief ({detail} punten)",
      gwEvInactive: "al 60 min geen activiteit",
      gwEvBaseCount: "bases {detail}",
      gwEvAttack: "bases vernietigd: {detail}",
      gwEvAllianceChange: "van alliance gewisseld: {detail}",
      gwEvNameChange: "hernoemd: {detail}",
      gwEvDefenseChanged: "defense veranderd: {detail}",
      gwEvUnitUpgrade: "unit-upgrade: {detail}",
      gwNever: "nog geen activiteit gezien",
      gwAgoNow: "zojuist",
      gwAgoMin: "{n} min geleden",
      gwAgoHour: "{n} u geleden",
      gwAgoDay: "{n} d geleden",
      gwEmpty: "Nog niemand gevolgd \u2014 /st ghoztwatch add <naam>",
      gwColPlayer: "Speler",
      gwColPoints: "Punten",
      gwColBases: "Bases",
      gwColStatus: "Activiteit",
      gwColEvents: "Laatste events",
      gwColDefense: "Defense",
      gwExpandHint: "Klik voor de volledige history",
      gwHistoryEmpty: "Nog geen events",
      gwRemoveHint: "Niet meer volgen",
      gwRefresh: "Alle spelers nu controleren",
      gwPolling: "bezig\u2026",
      descMcvTimer: "Klein verplaatsbaar paneel met de voortgang naar de volgende MCV: credits en research points, % en geschatte tijd",
      helpCmdMcv: "MCV-timer-paneel tonen/verbergen",
      helpSetMcvCompact: "McvTimer compacte weergave (standaard false; de \u25BE/\u25B8-knop doet hetzelfde)",
      mcvTitle: "Volgende MCV",
      mcvTimeLabel: "Tijd C$:",
      mcvTimerReady: "klaar",
      mcvNoGrowth: "geen groei",
      mcvProduction: "{time} productie",
      mcvWithLoot: "{time} met loot",
      mcvMeasured: "{time} gemeten",
      mcvExpected: "Verwacht:",
      mcvTipProduction: "Productie: {credits} credits per dag (RP wordt niet geproduceerd)",
      mcvTipLoot: "Met loot: je {n} gewonnen aanvallen van de laatste {days} dagen gaven {credits} credits en {rp} RP per dag",
      mcvTipLootNone: "Met loot: geen gewonnen aanvallen gelogd in de laatste {days} dagen",
      mcvTipLootNoServer: "Met loot: geen gegevens; vereist /st register en de plugin AttackTracker",
      mcvTipMeasured: "Gemeten: werkelijke stijging over de laatste {days} dagen, uitgaven meegeteld",
      mcvTipMeasuredWait: "Gemeten: beschikbaar na nog ongeveer {hours} uur meten",
      mcvTipRates: "Totaal per dag: {credits} credits, {rp} RP.",
      mcvTipSlowest: "Traagste: {what}",
      mcvCredits: "Credits",
      mcvRp: "RP",
      mcvOk: "OK!",
      mcvExpand: "Uitgebreide weergave",
      mcvCollapse: "Compacte weergave",
      mcvAllDone: "Alle MCV's zijn onderzocht",
      mcvNoData: "Nog geen researchgegevens",
      mcvStatus: "credits {credits}% \xB7 RP {rp}%",
      mcvStatusDone: "alle MCV's onderzocht",
      mcvStatusNoData: "nog geen researchgegevens",
      // SupportCalibrate (5.43.0)
      descSupportCalibrate: "Alle support weapons in bereik op een base kalibreren (wereldkaart-menu) en support per base of allemaal terugroepen",
      helpCmdSupportRecall: "Alle support terugroepen, of die van \xE9\xE9n base",
      supportCalibrateAll: "Calibrate all support",
      supportColWeapon: "Weapon",
      supportColOn: "Gekalibreerd op",
      supportNotCalibrated: "niet gekalibreerd",
      supportRecall: "Recall",
      supportRecallAll: "Recall all",
      supportCalibrated: "Support gekalibreerd op {name}: {n} weapon(s)",
      supportAlready: "{n} stond er al op",
      supportOutOfRange: "{n} buiten bereik",
      supportRecalled: "Support teruggeroepen: {bases}",
      supportNothingToRecall: "Geen support om terug te roepen",
      supportUnknownBase: 'Geen eigen base met de naam "{name}"',
      supportUsage: "Gebruik: /st support recall [basenaam] | /st support debug",
      supportDebug: "Support-debug: menu-hook {hook}, {calls}x aangeroepen, {composites} Composite(s), {menus} menu(s) - details in de console (F12)",
      supportStatus: "{n} support weapon(s), {on} gekalibreerd",
      supportStatusNoData: "nog geen basegegevens",
      // MissionHider (5.44.0)
      descMissionHider: "De mission tracker links verbergen (plugin uitzetten toont hem weer)",
      missionHiderEnabled: "Mission tracker verborgen - /st plugin disable mission-hider toont hem weer",
      missionHiderStatusOn: "mission tracker verborgen",
      missionHiderStatusOff: "uit",
      missionHiderStatusNoBar: "mission tracker niet gevonden",
      // BaseStatus (5.45.0)
      descBaseStatus: "Paneel met elke eigen base: verhuis-cooldown, protection, alerted, support weapon, gekalibreerd op, recall en focus",
      helpCmdBaseStatus: "Base-status-paneel openen/sluiten",
      toolbarBaseStatus: "Base-status",
      baseStatusTitle: "Base-status",
      baseStatusColCooldown: "Cooldown",
      baseStatusColProtection: "Protection",
      baseStatusNone: "geen",
      baseStatusAlerted: "Alerted",
      baseStatusFocus: "Centreren op de wereldkaart",
      baseStatusNoData: "Nog geen basegegevens",
      baseStatusStatus: "{n} base(s), {cooldown} met cooldown, {alerted} alerted",
      // UpgradePriority (5.46.0)
      descUpgradePriority: "Welk productiegebouw eerst upgraden, per resource, over alle bases (gain/h, factor, ETA, upgrade)",
      helpCmdUpgrades: "Upgrade-prioriteit-paneel openen/sluiten (optioneel tabblad: tib, cry, power, credits)",
      toolbarUpgradePriority: "Upgrade-prioriteit",
      upTitle: "Upgrade-prioriteit",
      upOnlyTop: "alleen top-gebouwen",
      upOnlyAffordable: "alleen betaalbare",
      upUpgradeAll: "Upgrade all",
      upUpgradeAllHint: "Elk getoond betaalbaar gebouw upgraden",
      upUpgrade: "Upgrade",
      upTransfer: "transfer",
      upTransferHint: "Betaalbaar na een transfer van Tiberium uit je andere bases",
      upNone: "Geen gebouw om te upgraden met deze filters",
      upColType: "Type (co\xF6rd.)",
      upColLevel: "naar level",
      upColGain: "Gain/h",
      upColFactor: "Factor",
      upColTibGain: "Tib/gain",
      upColPowGain: "Pow/gain",
      upColEta: "ETA",
      upPowerPlant: "Power Plant",
      upRefinery: "Refinery",
      upHarvester: "Harvester",
      upSilo: "Silo",
      upAccumulator: "Accumulator",
      upUpgraded: "Upgrade: {ok} van {n} verstuurd",
      upStatus: "tabblad {tab}",
      // ChatManager (5.47.0)
      descChatManager: "Chat: dichtklappen bij opstarten, langere geschiedenis, je naam gemarkeerd, links klikbaar, compacte modus, instelbare breedte, ongelezen-teller, auto-scroll aan/uit (chatmanager.*)",
      helpSetChatClose: "ChatManager: chat dichtklappen als de game laadt (true/false, standaard false)",
      helpSetChatHistory: "ChatManager: bewaarde berichten per chatkanaal (64-512, standaard 512)",
      helpSetChatMention: "ChatManager: kleur van je spelernaam in de chat (#hex of kleurwoord, standaard #ffff00; none = uit)",
      helpSetChatLinkify: "ChatManager: http(s)-links in de chat klikbaar, openen in een nieuw tabblad (true/false, standaard true)",
      helpSetChatCompact: "ChatManager: kleinere chattekst met krappere regels (true/false, standaard false)",
      helpSetChatWidth: "ChatManager: breedte van de gedockte chat in px (200 tot de helft van het scherm; null = game-standaard). Of sleep de rechterrand van de chat",
      chatWidthHandle: "Sleep om de chatbreedte te veranderen (dubbelklik: game-standaard)",
      chatWidthDefault: "game-standaard",
      helpSetChatUnread: "ChatManager: teller op chattabs met ongelezen berichten en op de chatknop zolang de chat dicht is (true/false, standaard true)",
      helpSetChatAutoScroll: 'ChatManager: chat volgt nieuwe berichten (true/false, standaard true); ook de \u2B07-knop in de chat. Uit: er verschijnt een balk "\u2193 X nieuwe berichten"',
      chatScrollPause: "Auto-scroll aan - klik om te blijven staan waar je bent",
      chatScrollResume: "Auto-scroll uit - klik om nieuwe berichten weer te volgen",
      chatNewMessages: "\u2193 {n} nieuwe bericht(en)",
      chatManagerEnabled: "ChatManager: chatgeschiedenis {n} berichten per kanaal",
      chatManagerStatusOn: "geschiedenis {n} per kanaal, {grown} kanaal/kanalen vergroot, {enriched} vermelding(en)/link(s) gemarkeerd",
      chatManagerStatusOff: "uit",
      apiKeyRejected: "\u26A0 API-key geweigerd \u2014 controleer /st config set api.key",
      notAMember: "\u26A0\uFE0F Server: niet herkend \u2014 scan eerst een base om je te registreren.",
      scansFailed: "\u26A0 {count} scan(s) konden niet verstuurd worden",
      configSecretSet: "ingesteld",
      configSecretNotSet: "niet ingesteld",
      notRegistered: "\u26A0\uFE0F Niet geregistreerd \u2014 typ /st register",
      playerKeyRejected: "\u26A0\uFE0F Persoonlijke key geweigerd \u2014 typ /st register voor een nieuwe",
      registerTitle: "Registreren bij de alliance-server",
      registerIntro: "Vul de enrollment-code in die je van je alliantieleider kreeg. Zet hem nooit in de alliantiechat. Je persoonlijke sleutel wordt automatisch opgeslagen.",
      registerServer: "Serveradres",
      registerBadUrl: "\u274C Dat is geen serveradres",
      registerCode: "Enrollment-code",
      registerButton: "Registreren",
      registerBusy: "Bezig met registreren...",
      registerSuccess: "\u2705 Geregistreerd! Je persoonlijke key is actief.",
      registerKeyNotice: "Dit is je persoonlijke API key. Kopieer hem nu \u2014 je kunt hem later opnieuw zien met /st config get api.playerkey. Gebruik hem om in te loggen op de Shockr Alliance website.",
      copy: "Kopi\xEBren",
      copied: "\u2705 Gekopieerd",
      copyFailed: "Kopi\xEBren mislukt \u2014 selecteer de key en druk Ctrl+C",
      registerSuccessChat: "Geregistreerd \u2713 \u2013 sleutel opgeslagen",
      registerAutoAlready: "Al geregistreerd \u2014 de enrollment-code is niet gebruikt",
      registerAutoElsewhere: "Al geregistreerd in een andere browser \u2014 typ /st register om je key terug te zetten of te vervangen",
      registerAutoKeyHint: "Je persoonlijke key (website-login): /st config get api.playerkey \u2014 back-up: /st config export",
      registerInvalidCode: "\u274C Ongeldige enrollment-code",
      registerNotAuthorized: "\u274C Alliance niet geautoriseerd",
      registerRateLimited: "\u274C Te veel pogingen \u2014 probeer het over een uur opnieuw",
      registerFailed: "\u274C Registratie mislukt: {error}",
      registerNoServer: "\u274C Geen server ingesteld \u2014 zet eerst api.url",
      registerNoGameData: "\u274C Spelgegevens nog niet geladen \u2014 probeer het zo opnieuw",
      registerNoAlliance: "\u274C Je zit niet in een alliance",
      registerStatusOn: "Registratie: \u2705 geregistreerd \u2014 persoonlijke key actief",
      registerStatusShared: "Registratie: \u26A0\uFE0F niet geregistreerd \u2014 gedeelde alliance-key in gebruik (typ /st register)",
      registerStatusOff: "Registratie: \u26A0\uFE0F niet geregistreerd \u2014 typ /st register",
      registerHaveKey: "Ik heb mijn key nog",
      registerRestoreIntro: "Plak de key uit een eerdere /st config export (of uit het registratievenster). Het blijft dezelfde key \u2014 andere browsers blijven werken.",
      registerRestoreLabel: "Je key",
      registerRestoreButton: "Key terugzetten",
      registerRestoreBusy: "Key controleren...",
      registerRestored: "\u2705 Key hersteld \u2014 je persoonlijke key is weer actief.",
      registerRestoredChat: "\u2705 Key hersteld",
      registerRestoreInvalid: "\u274C Key niet geldig",
      registerExportTitle: "Je back-upcode",
      registerExportNotice: "Bewaar deze code ergens veilig. Als je het script ooit opnieuw moet installeren, kun je hiermee je instellingen en key terugzetten via /st config import.",
      updateAvailable: "Nieuwe versie {version} beschikbaar \u2014 Tampermonkey werkt binnen 24 uur bij, of {link} om nu bij te werken, daarna het spel herladen (F5).",
      updateClickHere: "klik hier",
      updateDot: "nieuwe versie {version} beschikbaar",
      updateDone: "Bijgewerkt naar {version} \u2014 nieuw: {line}",
      updateDoneShort: "Bijgewerkt naar {version}",
      updatePanelTitle: "Belangrijke update: Shockr {version}",
      updatePanelReload: "Herlaad het spel na het bijwerken (F5). Je instellingen blijven behouden.",
      updatePanelNow: "Nu bijwerken",
      updatePanelLater: "Later",
      configLost: '\u26A0\uFE0F Config niet gevonden in localStorage en GM-storage. Als je het script via "Importeren" hebt bijgewerkt, is je config gewist. Gebruik /st config import met je export-code, of /st register.',
      campSpawned: "{time}: Nieuw L{level} {type} verschenen op {coord}",
      campTypeCamp: "Camp",
      campTypeOutpost: "Outpost",
      campTypeInfected: "Ge\xEFnfecteerd camp",
      markerTitle: "Object #{id}",
      plunderSelectFirst: "Selecteer eerst een Forgotten-base",
      plunderChat: "Buit: {name} Lvl {level} \u2014 {loot}",
      plunderTitle: "Buit",
      plunderUnit: "Unit",
      plunderLevel: "Lv",
      plunderTib: "Tib",
      plunderCrystal: "Crystal",
      plunderCredits: "Credits",
      plunderResearch: "Research",
      plunderTotal: "Totaal",
      scanNotConfigured: "Scanner nog niet gekoppeld aan de alliance-server \u2014 typ /st register.",
      scanInProgress: "Scan loopt al...",
      scanManualStarted: "Handmatige scan gestart...",
      scanNoServer: "LayoutScanner staat aan, maar is nog niet gekoppeld aan de alliance-server. Twee opties: 1) koppelen: typ /st register en vul de code van je alliantieleider in; 2) scanner niet nodig: typ /st plugin disable LayoutScanner. Stap voor stap: {guide}",
      scanConsent: "\u26A0 LayoutScanner stuurt base-layouts naar een externe server ({url}). Dit omvat posities, units en gebouwen van FG-camps/-outposts/-bases bij jou in de buurt. Uitzetten met /st plugin disable LayoutScanner",
      scanComplete: "Scan klaar: {scanned} base(s) verstuurd, {skipped} overgeslagen ({duration}s)",
      scanFailed: "\u26A0 Scan mislukt: {error}",
      allianceScanNotConfigured: "Alliance-scan nog niet gekoppeld aan de alliance-server \u2014 typ /st register.",
      allianceScanInProgress: "Alliance-scan loopt al...",
      allianceScanLocked: "{holder} is aan het scannen \u2014 probeer het daarna opnieuw.",
      allianceScanStarted: "Alliance-scan gestart...",
      allianceScanComplete: "Alliance-scan klaar: {scanned} base(s) verstuurd, {skipped} overgeslagen ({duration}s)",
      allianceScanFailed: "\u26A0 Alliance-scan mislukt: {error}",
      repairGuardEnabled: "Repair Guard actief \u2014 Repair All geblokkeerd",
      repairGuardBlocked: "Repair Guard: Repair All geblokkeerd \u2014 repareer per unit of /st plugin disable repair-guard",
      repairGuardStatusOff: "Repair All toegestaan",
      repairGuardStatusOn: "Repair All geblokkeerd ({count} patches)",
      autoRepairEnabled: "Auto Repair actief \u2014 beschadigde units worden direct na elke aanval gerepareerd (vangnet: elke {min} min)",
      autoRepairRepaired: "Auto Repair: units gerepareerd in {bases}",
      autoRepairAfterAttack: "Auto Repair: units gerepareerd in {bases} (na de aanval)",
      autoRepairBuildingsRepaired: "Auto Repair: buildings gerepareerd in {bases}",
      autoRepairBuildingsAfterAttack: "Auto Repair: buildings gerepareerd in {bases} (na de aanval op je base)",
      autoRepairBuildingsOn: "Auto Repair: ook buildings (autorepair.buildings)",
      autoRepairStatusBuildingsOn: "buildings aan",
      autoRepairStatusBuildingsOff: "buildings uit",
      autoRepairStatusOff: "uit",
      autoRepairStatusOn: "elke {min} min \xB7 laatste reparatie {last} \xB7 {count} reparatie(s)",
      autoRepairNever: "nog geen",
      autoRepairSkipCombat: "overgeslagen: aanvalsscherm open",
      autoRepairSkipLocked: "overgeslagen (lockdown): {bases}",
      autoCollectEnabled: "Auto Collect actief \u2014 pakketten worden elke {min} min verzameld",
      autoCollectCollected: "Pakketten verzameld op {count} bases",
      autoCollectStatusOff: "uit",
      autoCollectStatusOn: "elke {min} min \xB7 laatst verzameld {last} \xB7 {count} ronde(s)",
      autoCollectNever: "nog niet",
      upgradeCalcTitle: "Upgrades",
      upgradeCalcError: "Upgrade Calculator: fout \u2014 {error}",
      upgradeCalcPerHour: "/u",
      upgradeCalcAllMax: "Alle gebouwen op max-level",
      upgradeCalcBuilding: "Gebouw",
      upgradeCalcLevel: "Level",
      upgradeCalcTib: "Tib",
      upgradeCalcPower: "Power",
      upgradeCalcTime: "Tijd",
      upgradeCalcReady: "Gereed",
      upgradeCalcHours: "{h}u {m}m",
      upgradeCalcStatusButton: "in de Shockr-knop (eigen basis)",
      upgradeCalcStatusOpen: "in de Shockr-knop, paneel open",
      upgradeCalcOwnBaseOnly: "Upgrade Calculator: open eerst een van je eigen bases",
      targetWatcherNoServer: "TargetWatcher staat aan, maar is nog niet gekoppeld aan de alliance-server \u2014 typ /st register.",
      targetWatcherWarning: "\u26A0\uFE0F {player} kijkt ook naar {target}{since}",
      targetWatcherWarningMulti: "\u26A0\uFE0F {players} kijken ook naar {target}",
      targetWatcherSinceNow: " (net)",
      targetWatcherSince: " (sinds {min} min)",
      targetWatcherStatusNoServer: "geen server ingesteld (api.url / /st register)",
      targetWatcherStatusWatching: "kijkt naar {target} ({x}:{y}), {count} melding(en) verstuurd",
      targetWatcherStatusIdle: "geen target in beeld, {count} melding(en) verstuurd",
      attackTrackerStatus: "{count} aanval(len) gemeld deze sessie, {queued} wachten op verzenden",
      attackTrackerStatusNoServer: "geen server ingesteld (api.url / /st register)",
      attackLogged: "Aanval gemeld: {type} L{level} @ {x}:{y}",
      attackLoggedLost: "Aanval gemeld: {type} L{level} @ {x}:{y} (verloren)",
      attackLoggedMany: "{n} aanvallen gemeld",
      attacksUsage: "Gebruik: /st attacks backfill \u2014 leest tot 500 rapporten terug en meldt gemiste aanvallen van de afgelopen 7 dagen",
      attacksBackfillStart: "Backfill: leest tot {max} rapporten terug\u2026",
      attacksBackfillBusy: "Backfill loopt al",
      attacksBackfillDone: "Backfill: {read} rapporten gelezen, {queued} aanval(len) in de wachtrij om te melden",
      descWatchList: "Forgotten-targets claimen die je wilt aanvallen (/st watch) \u2014 zichtbaar voor de alliance",
      descBaseInfo: "Offense-/defense-level + nummer (#1, #2\u2026) bij speler-bases op de wereldkaart",
      descAttackRange: "Aanvalsbereik als cirkel rond je eigen bases op de wereldkaart",
      baseInfoTitle: "Offense {off} \xB7 Defense {def}",
      baseInfoUnknown: "Levels onbekend \u2014 selecteer de base \xE9\xE9n keer om ze te laden",
      scannerPausePaused: "Scanners: gepauzeerd (je bent online)",
      scannerPauseActive: "Scanners: actief (je bent away/offline)",
      scannerPauseUnknown: "Scanners: online-status niet leesbaar \u2014 niet gepauzeerd",
      scannerPauseStopped: "Scanners: online-bewaking draait niet",
      descMapLabels: "Wie Forgotten-targets bekijkt \u{1F441}, geclaimd heeft \u{1F4CC} of aangevallen heeft \u2694, op de wereldkaart",
      descTunnelInfo: "Tunnel-level, benodigde offense en invloedsbereik op de wereldkaart (kleur/breedte rode cirkel: tunnel.color, tunnel.width)",
      tunnelInfoTitle: "Tunnel level {level} \xB7 actief vanaf offense {required} \xB7 bereik {range}",
      descFormationSaver: "Aanvalsformaties op naam opslaan en terugladen (/st formation)",
      formationUsage: "Gebruik: /st formation save|load|delete <naam> \xB7 /st formation list",
      formationNotInSetup: "Open eerst het aanvalsscherm van een target",
      formationNoUnits: "Geen offense-units in deze formatie",
      formationSaved: 'Formatie "{name}" opgeslagen ({count} units)',
      formationOverwritten: 'Formatie "{name}" overschreven ({count} units)',
      formationLoaded: 'Formatie "{name}" geladen: {placed}/{total} units geplaatst',
      formationMissing: "ontbreekt: {units}",
      formationNotFound: 'Geen formatie "{name}" in deze wereld',
      formationDeleted: 'Formatie "{name}" verwijderd',
      formationListEmpty: "Geen opgeslagen formaties in deze wereld",
      formationListHeader: "Opgeslagen formaties ({count}):",
      formationListLine: "{count} units \xB7 {base} \xB7 {date}",
      formationStorageFailed: "Opslaan mislukt (browseropslag niet beschikbaar)",
      helpCmdFormation: "Aanvalsformaties opslaan/laden",
      helpCmdTargets: "Target Watch-paneel openen/sluiten",
      helpCmdTunnels: "Tunnel & POI Analyzer openen/sluiten",
      helpCmdMarkers: "Marker-navigator openen/sluiten (je kaartmarkers)",
      helpCmdMenu: "Plugin tonen/verbergen in het Plugins-menu",
      helpCmdBlocklist: "Blokkeerlijst openen/sluiten (Spam Blocker): blokkeren op naam, deblokkeren",
      helpCmdBlocklistRemove: "Speler deblokkeren: de mail is weer zichtbaar",
      descWavy: "Forgotten-aanvalsgolven per base: Forgotten-bases in bereik, level-verdeling, waves + afstandslijnen op de wereldkaart",
      descPoiAnalyser: "Alliance-POI-bonussen: POI-labels op de wereldkaart (goud = van jullie), de actieve bonussen in het base-infopaneel en de echte winst/verlies van een geselecteerde POI",
      descSectorHud: "Sector-HUD op de wereldkaart: kijkco\xF6rdinaten + sector, en per sector de bezette POIs (eigen groen, vijandelijk rood, vrij grijs)",
      descMovableMenu: "Verplaatsbare menu's: game-vensters en menu-overlays (alliance, mail, forum, \u2026) verslepen aan de titelbalk; de positie wordt per venster onthouden",
      movableMenuStatus: "{n} onthouden vensterpositie(s)",
      descTransferAll: "Alles overzetten in het resource-transferpaneel: haalt met \xE9\xE9n klik alle tiberium en crystal uit je andere bases naar de open base (eerst het vakje aanvinken: toont de kosten)",
      transferAllButton: "Alles halen",
      transferAllTooltip: "Alle tiberium en crystal uit je andere bases naar deze base halen",
      transferAllCheckTooltip: "Aanvinken toont de totale transferkosten en zet de knop aan",
      transferAllCost: "Kosten: {cost}",
      transferAllSkippedFull: "{res} overgeslagen (opslag vol)",
      transferAllSkippedCredits: "{n} base(s) overgeslagen (niet genoeg credits)",
      transferAllFailed: "{n} transfer(s) geweigerd",
      descChatHelper: "Chat Helper: co\xF6rdinaten en urls in chat, mail en forum worden automatisch getagd ([coords] = klikbaar), Alt-sneltoetsen voor BB-codes ([player], [alliance], [b], [i], [u], [s]) en een contactlijst voor /whisper \u2014 typ /chelp in de chat",
      chatHelperStatus: "{n} contact(en)",
      chatHelperHooked: "chat-invoer gekoppeld",
      chatHelperNotHooked: "chat-invoer NIET gevonden",
      chatHelperUrlPrompt: "Website (syntax: google.com of www.google.com)",
      chatHelperAddConfirm: "{name} aan je contactlijst toevoegen?\n\nJe contacten zie je met /list",
      chatHelperAdded: "{name} toegevoegd aan je contacten",
      chatHelperAlready: "{name} staat al in je contactlijst",
      chatHelperNotInList: "{name} staat niet in je contactlijst",
      chatHelperDelConfirm: "{name} echt uit je contacten verwijderen?",
      chatHelperDelAllConfirm: "Echt ALLE contacten verwijderen?",
      chatHelperDeleted: "{name} verwijderd uit je contacten",
      chatHelperDeletedAll: "Alle contacten verwijderd",
      chatHelperEmptyPrompt: "Je contactlijst is leeg.\n\nTyp hier een naam om een contact toe te voegen:",
      chatHelperListHeader: "{n} contact(en):",
      descSpamBlock: 'Spam Blocker: een knop "Afzender blokkeren" in een geopende mail verbergt alle mail van die speler \u2014 alleen voor jou, er wordt niets verstuurd of verwijderd; /st blocklist toont de lijst',
      spamBlockButton: "Afzender blokkeren",
      spamBlockTooltip: "Verberg alle mail van {name} (alleen voor jou: {name} merkt niets, er wordt niets verwijderd)",
      spamBlockNoSender: "Systeemmail of onbekende afzender: kan niet geblokkeerd worden",
      spamBlockBlocked: "Geblokkeerd: {name}",
      spamBlockAlready: "{name} is al geblokkeerd",
      spamBlockUnblocked: "Gedeblokkeerd: {name} \u2014 de mail is weer zichtbaar",
      spamBlockNotFound: '"{name}" staat niet op je blokkeerlijst (zie /st blocklist)',
      spamBlockUsage: "Gebruik: /st blocklist | /st blocklist remove <naam>",
      spamBlockStatus: "{n} geblokkeerde speler(s)",
      spamBlockTitle: "Geblokkeerde spelers",
      spamBlockPlaceholder: "Spelernaam",
      spamBlockAdd: "Blokkeren",
      spamBlockUnblock: "Deblokkeren",
      spamBlockByName: "op naam",
      spamBlockPanelEmpty: 'Niemand geblokkeerd \u2014 typ hierboven een naam, of open een mail en klik "Afzender blokkeren"',
      chatHelperHelp1: "Chat Helper \u2014 spatie in de chat tagt co\xF6rdinaten (123:456) en urls v\xF3\xF3r het versturen; Enter doet dat in mail/forum.",
      chatHelperHelp2: "Alt+1: co\xF6rdinaten/urls taggen in een bericht of forumpost \xB7 Alt+2: url invoegen \xB7 Alt+0: alle tags weghalen",
      chatHelperHelp3: "Alt+p of Alt+3: [player] \xB7 Alt+a of Alt+4: [alliance] \xB7 Alt+b vet \xB7 Alt+i cursief \xB7 Alt+u onderstreept \xB7 Alt+s doorgehaald",
      chatHelperHelp4: "Tags komen om de selectie, of om het woord bij de cursor; in een leeg vak of na een spatie komt een leeg paar.",
      chatHelperHelp5: "Afkortingen: [p]naam[/p] \u2192 [player], [a]naam[/a] \u2192 [alliance]",
      chatHelperHelp6: 'Contacten: /list of /contacts \xB7 /add <naam> \xB7 /del <naam> \xB7 /del all \u2014 "/whisper <beginletters>" vult een contact aan',
      descPvpAlert: "PvP Alert: wordt een van je bases aangevallen terwijl het game-tabblad op de achtergrond staat, dan tonen titel en icoon van het tabblad ALARM en klinkt een sirene; reset zodra je terugkomt (sirene: PvpAlert.sound)",
      pvpAlertTitle: "ALARM - Base {base} wordt aangevallen!",
      pvpAlertStatusAlarm: "ALARM: base {base} wordt aangevallen",
      pvpAlertStatusWatching: "bewaakt je bases (sirene {sound})",
      pvpAlertSoundOn: "aan",
      pvpAlertSoundOff: "uit",
      descLootSummary: "Loot-overzicht in het infopaneel van een Forgotten camp/outpost/base: plunderbare tiberium, crystal, credits, research en totaal, per CP en voor de 2e/3e aanval, en de mogelijke aanvallen vanaf je huidige base",
      lootPossibleAttacks: "Mogelijke aanvallen vanaf deze base (beschikbare CP)",
      lootLootable: "Plunderbare resources",
      lootPerCpRow: "per CP",
      loot2nd: "2e aanval",
      loot3rd: "3e aanval",
      lootCalculating: "Resources worden berekend...",
      lootOutOfRange: "Target buiten bereik, geen resource-berekening mogelijk",
      lootCpFrom: "{cp} CP vanaf {base}",
      lootStatus: "{n} target(s) bekeken",
      poiShort_tib: "Tib",
      poiShort_cry: "Cry",
      poiShort_pow: "Pow",
      poiShort_inf: "Inf",
      poiShort_veh: "Veh",
      poiShort_air: "Air",
      poiShort_def: "Def",
      poiName_tib: "Tiberium",
      poiName_cry: "Crystal",
      poiName_pow: "Power",
      poiName_inf: "Infantry",
      poiName_veh: "Vehicle",
      poiName_air: "Aircraft",
      poiName_def: "Resonator (defense)",
      poiTitle: "POI",
      poiAllianceBonus: "Alliance-POI-bonus (alle bases):",
      poiNone: "Geen POI-bonus",
      poiBonusLine: "{type} {bonus}",
      poiBonusLineRank: "{type} {bonus} (rang {rank})",
      poiLabelTitle: "{type}-POI level {level} \xB7 score {score} \xB7 {owner}",
      poiOwnerNone: "niet bezet",
      poiInfoLine: "{type} level {level} \xB7 score {score} \xB7 {owner}",
      poiRealGain: "Echte winst: {value}",
      poiRealLoss: "Echt verlies: {value}",
      poiLoading: "laden\u2026",
      poiStatus: "{labels} POI-label(s) \xB7 {types} bonustype(s) actief",
      sectorHudPoi: "POI {own} eigen \xB7 {enemy} vijandelijk \xB7 {free} vrij",
      sectorHudSeenNote: "Eigen POIs: volledige lijst. Vijandelijk/vrij: POIs die je deze sessie op de kaart zag.",
      sectorHudClickNote: "Linksklik: co\xF6rdinaten in de chat \xB7 rechtsklik: naar co\xF6rdinaten springen",
      sectorHudJumpPrompt: "Spring naar co\xF6rdinaten (x:y):",
      sectorHudStatus: "{n} POI(s) gezien deze sessie",
      wavyTitle: "Wavy",
      wavyReach: "Forgotten-bases die deze plek kunnen aanvallen: {countW} \xB7 {waves} waves",
      wavyReachOne: "Forgotten-bases die deze plek kunnen aanvallen: {countW} \xB7 1 wave",
      wavyRange: "Forgotten-bases binnen jouw aanvalsbereik vanaf hier: {count}",
      wavyReachTip: "Forgotten-bases binnen {radius} velden: hun aanvalsbereik is kleiner dan het jouwe. Dit getal bepaalt de waves: t/m 19 = 1, 20-29 = 2, 30-39 = 3, 40-49 = 4, 50 of meer = 5.",
      wavyRangeTip: "Forgotten-bases die een base op deze plek kan aanvallen: binnen {range} velden. Dit getal telt niet voor de waves. De levels hieronder horen bij deze bases.",
      wavyLevels: "Levels: {levels}",
      helpCmdWatch: "Geselecteerd FG-target claimen (force: toch claimen)",
      helpCmdAttacksBackfill: "Gemiste aanvallen melden: leest tot 500 rapporten terug (laatste 7 dagen)",
      helpCmdUnwatch: "Je claim op het geselecteerde target verwijderen (all: alle claims)",
      watchClaimed: "{type} lvl {level} @ {x}:{y} geclaimd",
      watchRefreshed: "{type} lvl {level} @ {x}:{y} opnieuw geclaimd (24 uur vanaf nu)",
      watchAlsoClaimedBy: "(ook geclaimd door {players})",
      watchConflict: "dit target is al geclaimd door {players} \u2014 /st watch force om het toch te claimen",
      watchClaimedBy: "Dit target is geclaimd door {players}",
      watchUnclaimed: "claim op {type} @ {x}:{y} verwijderd",
      watchUnclaimedAll: "{count} claim(s) verwijderd",
      watchNothingToRemove: "je hebt geen claim op {x}:{y}",
      watchDefeated: "{type} @ {x}:{y} verslagen \u2014 claim verwijderd",
      watchSelectFirst: "selecteer eerst een Forgotten camp, outpost of base (wereldkaart of base-view)",
      watchOnlyForgotten: "alleen Forgotten-targets (camp, outpost, base) kun je claimen",
      watchNoServer: "nog niet gekoppeld aan de alliance-server \u2014 typ /st register",
      watchFailed: "verzoek mislukt \u2014 zie de console (F12)",
      watchStatus: "{own} eigen claim(s), {total} in de alliance",
      watchStatusNoServer: "geen server ingesteld (api.url / /st register)",
      watchAgoNow: "net",
      watchAgoMin: "{n} min geleden",
      watchAgoHour: "1 uur geleden",
      watchAgoHours: "{n} uur geleden",
      // ── Toolbar (5.26.0) ──
      toolbarConfig: "Config",
      toolbarConfigHint: "Taal, Shockr-instellingen exporteren / importeren",
      toolbarPlugins: "Plugins",
      toolbarPluginsHint: "Plugins aan- en uitzetten",
      pluginPanelTitle: "Plugins",
      pluginPanelEditTitle: "Tonen in het menu",
      pluginPanelEdit: "Kies welke plugins het menu toont",
      pluginPanelDone: "Terug naar de lijst",
      pluginPanelEmpty: "Geen plugins in het menu. Kies ze via het tandwiel.",
      pluginPanelTurnOn: "Aanzetten",
      pluginPanelTurnOff: "Uitzetten",
      pluginPanelShow: "Tonen in het menu",
      toolbarHelp: "Help",
      toolbarUpgradeCalc: "Upgrade Calculator",
      toolbarTargetBoard: "Target Watch",
      toolbarMarkerNav: "Markers",
      toolbarTunnelPoi: "Tunnels & POIs",
      toolbarSpamBlock: "Blokkeerlijst",
      toolbarStabs: "Gevechtssimulator",
      configMenuTitle: "Shockr-config",
      configMenuIntro: "Exporteren: neem alle instellingen incl. je key mee naar een andere wereld of browser. Importeren: plak een export.",
      configMenuExport: "Exporteren",
      configMenuImport: "Importeren",
      // ── TargetBoard ──
      targetBoardNoServer: "Target Watch heeft de alliance-server nodig \u2014 typ /st register",
      targetBoardStatusOpen: "paneel open",
      targetBoardStatusClosed: "paneel dicht (/st targets)",
      targetBoardLoading: "laden\u2026",
      targetBoardFailed: "Targets konden niet geladen worden \u2014 zie de console (F12)",
      targetBoardRefreshFailed: "verversen mislukt",
      targetBoardEmpty: "Niemand in de alliance kijkt nu naar een target",
      targetBoardUpdated: "ververst om {time}",
      targetBoardAgoNow: "nu",
      targetBoardAgoMin: "{n} min",
      targetBoardAgoHour: "{n} u",
      targetBoardColTarget: "Target",
      targetBoardColLevel: "Level",
      targetBoardColWatchers: "Kijkers",
      targetBoardColSeen: "Laatst gezien",
      targetBoardCenterHint: "Klik: centreer de kaart op dit target",
      // ── MarkerNav ──
      markerNavTitle: "\u{1F4CD} Markers",
      markerNavStatusOpen: "paneel open, {n} marker(s)",
      markerNavStatusClosed: "paneel dicht (/st markers)",
      markerNavEmpty: "Je hebt geen markers op de kaart. Zet er een via een base of leeg veld \u2192 Marker.",
      markerNavNoData: "Nog geen markerdata (geen alliance?)",
      markerNavTypeReserve: "Layout-reservering",
      markerNavTypeOther: "Marker (type {n})",
      markerNavColMarker: "Marker",
      markerNavColCoords: "Co\xF6rdinaten",
      markerNavCenterHint: "Klik: centreer de kaart op deze marker",
      // ── TunnelPoiAnalyzer ──
      tpaTitle: "\u{1F573} Tunnels & POIs",
      tpaTitleCount: "{active}/{tunnels} tunnels actief, {worthless} waardeloze POI('s)",
      tpaStatusOpen: "paneel open, {t} tunnel(s), {p} POI('s)",
      tpaStatusClosed: "paneel dicht (/st tunnels)",
      tpaNoAlliance: "Geen alliance-data (geen alliance?)",
      tpaEmpty: "Nog geen tunnels of alliance-POI's gezien \u2014 open de wereldkaart en scroll over het gebied",
      tpaMapHint: "Niet op de wereldkaart: laatste scan. Open de wereldkaart om te verversen.",
      tpaColName: "Tunnel / POI",
      tpaColCoords: "Co\xF6rdinaten",
      tpaColStatus: "Status",
      tpaColPlayers: "Spelers",
      tpaColAdvice: "Advies",
      tpaSectionTunnels: "Tunnel exits",
      tpaSectionPois: "Alliance-POI's",
      tpaTunnelName: "Tunnel T{level}",
      tpaStatusActive: "actief",
      tpaStatusInactive: "inactief",
      tpaStatusWorthless: "waardeloos",
      tpaStatusValuable: "waardevol",
      tpaStatusUnknown: "loss onbekend",
      tpaPlayersCount: "{n}/{need} spelers",
      tpaAdviceActive: "OK",
      tpaAdviceNeed: "nog {n} speler(s) nodig binnen {range} velden",
      tpaAdviceSpawnRisk: "Spawn-risico (base level onder {threshold}, er spawnen lage camps in de zone): {list}",
      tpaAdviceMovable: "Real loss 0: kan verhuizen: {list}",
      tpaAdviceKeep: "Laten staan: de POI levert iets op",
      tpaAdviceUnknown: "Real loss nog onbekend (ranking laadt of POI-type onbekend)",
      tpaAlsoSpawnRisk: "(ook spawn-risico bij een tunnel)",
      tpaGuardSpawnRisk: "Ook spawn-risico bij een tunnel: {list}",
      tpaNotInView: "Sinds {time} niet in beeld \u2014 scroll de kaart erheen om te verversen. Klik: centreer de kaart hier",
      tpaNeverInView: "Nog niet op de kaart gezien \u2014 klik om de kaart hier te centreren",
      tpaCenterHint: "Klik: centreer de kaart hier",
      // ── STABS ──
      stabsTitle: "STABS: Statistiek",
      stabsSimulate: "Gevecht simuleren [NUM 0]",
      stabsPreset: "Preset",
      stabsPresetLive: "live",
      stabsPresetLiveDesc: "Toont de huidige legerformatie.",
      stabsPresetCyDesc: "Beste opgeslagen simulatie voor de construction yard (en alles ervoor); daarna de hele base, je reparatietijd, je verliezen en de gevechtsduur.",
      stabsEnemy: "Verdediger",
      stabsLoadSimulate: "Deze formatie laden en simuleren",
      stabsViewSimulation: "Simulatie bekijken",
      stabsReplayBack: "Terug naar de aanvalsopstelling",
      stabsOutcome: "Gevechtsrapport",
      stabsDuration: "Gevechtsduur",
      stabsBase: "Base",
      stabsMorale: "Moraal",
      stabsMoraleWarning: "Moraal {v}% lager",
      stabsMoraleError: "Moraal sterk verlaagd, {v}% lager",
      stabsTotalDefeat: "Totale nederlaag",
      stabsTotalVictory: "Totale overwinning",
      stabsVictory: "Overwinning",
      stabsTotal: "Totaal",
      stabsDefense: "Verdediging",
      stabsStructure: "Base",
      stabsSupport: "Support",
      stabsRepair: "Eigen reparatiekosten",
      stabsRepairStorage: "Repairtijd offense",
      stabsRepairPoints: "Repairpunten",
      stabsCrystal: "Crystal",
      stabsRepairInf: "Repair infanterie",
      stabsRepairVeh: "Repair voertuigen",
      stabsRepairAir: "Repair vliegtuigen",
      stabsLoot: "Buit",
      stabsTiberium: "Tiberium",
      stabsCredits: "Credits",
      stabsResearch: "Researchpunten",
      stabsLootTotal: "Totale loot",
      stabsCacheCount: "{n} simulaties in cache",
      stabsReset: "Reset",
      stabsStatus: "{n} simulaties in cache voor dit target",
      stabsStatusTabs: "zet er \xE9\xE9n uit: /st plugin disable stabs, of TABS uitschakelen in Tampermonkey",
      stabsInactiveTabs: "inactief \u2014 TABS gedetecteerd",
      stabsTabsDetected: "TABS is geladen, dus STABS blijft inactief. Twee simulators naast elkaar is verwarrend \u2014 zet er \xE9\xE9n uit (/st plugin disable stabs, of TABS in Tampermonkey)."
    }
  };
  var _config = null;
  function initI18n(config) {
    _config = config;
  }
  function getLanguage() {
    const lang = String(_config ? _config.get("language", DEFAULT_LANGUAGE) : DEFAULT_LANGUAGE).toLowerCase();
    return LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
  }
  function languageName(code) {
    return STRINGS[code].languageName;
  }
  function t(key, vars) {
    const table = STRINGS[getLanguage()];
    let str = table[key] !== void 0 ? table[key] : STRINGS[DEFAULT_LANGUAGE][key];
    if (str === void 0) return key;
    if (vars) {
      str = str.replace(/\{(\w+)\}/g, (m, name) => vars[name] !== void 0 ? String(vars[name]) : m);
    }
    return str;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  // lib/st-command.js
  function isStCommand(text) {
    return /^\s*\/st(?=\s|$)/.test(String(text || ""));
  }
  function missingSlashCommand(text, names2) {
    const m = String(text || "").match(/^\s*st\s+(\S+)/i);
    const cmd = m && m[1].toLowerCase();
    return cmd && names2.includes(cmd) ? cmd : null;
  }
  function looksLikeStCommand(text) {
    return /^[\s"'`„“”‚‘’«»]*\/?st\s+[a-z]/i.test(String(text || ""));
  }

  // lib/register-panel.js
  var PANEL_ID = "st-register-panel";
  var FOCUS_DELAY_MS = 50;
  var BTN_PRIMARY = "padding:5px 12px;background:#2a5a8a;color:#fff;border:1px solid #3a7ab8;border-radius:3px;cursor:pointer;font-size:12px;";
  var BTN_GREY = "padding:5px 12px;background:#444;color:#fff;border:1px solid #666;border-radius:3px;cursor:pointer;font-size:12px;";
  var FIELD = "width:100%;box-sizing:border-box;padding:5px 6px;background:#111;color:#eee;border:1px solid #555;border-radius:3px;font-size:12px;";
  var MONO_FIELD = "flex:1;min-width:0;box-sizing:border-box;padding:5px 6px;background:#111;color:#fd8;border:1px solid #555;border-radius:3px;font-family:Consolas,monospace;font-size:12px;";
  var RegisterPanel = class {
    /**
     * @param {(code: string, replace: boolean, url?: string) => Promise<{ok: boolean, message: string, vars?: object, confirm?: boolean, playerKey?: string}>} onSubmit
     *        — performs the enrollment; message is an i18n key, confirm = ask before replacing a key
     * @param {{onRestore?: (key: string, url?: string) => Promise<{ok: boolean, message: string, vars?: object}>, getExport?: () => string, askServerUrl?: () => string}} [hooks]
     *        — onRestore: check + store an existing key (absent = no restore option);
     *          getExport: the /st config export text, shown after a success (absent = no export block);
     *          askServerUrl: address to fill in the server field, '' = don't ask
     */
    constructor(onSubmit, hooks = {}) {
      this.onSubmit = onSubmit;
      this.onRestore = typeof hooks.onRestore === "function" ? hooks.onRestore : null;
      this.getExport = typeof hooks.getExport === "function" ? hooks.getExport : null;
      this.askServerUrl = typeof hooks.askServerUrl === "function" ? hooks.askServerUrl : null;
      this._panel = null;
    }
    isOpen() {
      return !!this._panel && document.body.contains(this._panel);
    }
    /** Show a fresh form (rebuilt each time so a previous result is gone). */
    open() {
      this.hide();
      this._panel = this._build();
      document.body.appendChild(this._panel);
      setTimeout(() => this._input && this._input.focus(), FOCUS_DELAY_MS);
    }
    hide() {
      if (this._panel) this._panel.remove();
      this._panel = null;
      this._input = null;
      this._urlInput = null;
      this._restoreInput = null;
      this._restoreBlock = null;
      this._confirm = null;
    }
    async _submit(form, button, status, replace = false) {
      const code = this._input.value.trim();
      if (!code) {
        this._input.focus();
        return;
      }
      if (this._urlMissing()) return;
      button.disabled = true;
      this._input.disabled = true;
      this._showStatus(status, t("registerBusy"), "#ccc");
      const panel = this._panel;
      const result = await this.onSubmit(code, replace, this._serverUrl());
      if (panel !== this._panel) return;
      if (result.confirm) {
        this._showStatus(status, t(result.message, result.vars), "#fb5");
        panel.appendChild(this._buildConfirm(form, button, status));
      } else if (result.ok) {
        this._finish(panel, form, status, result, result.playerKey ? this._buildKeyBlock(result.playerKey) : null);
      } else {
        this._showStatus(status, t(result.message, result.vars), "#f77");
        button.disabled = false;
        this._input.disabled = false;
        this._input.select();
        this._input.focus();
      }
    }
    /** The typed server address; undefined when the panel did not ask for one. */
    _serverUrl() {
      return this._urlInput ? this._urlInput.value.trim() : void 0;
    }
    _urlMissing() {
      if (this._serverUrl() !== "") return false;
      this._urlInput.focus();
      return true;
    }
    /** "I still have my key" → check it with the server and store it. */
    async _submitRestore(form, button, status) {
      const key = this._restoreInput.value.trim();
      if (!key) {
        this._restoreInput.focus();
        return;
      }
      if (this._urlMissing()) return;
      button.disabled = true;
      this._restoreInput.disabled = true;
      this._showStatus(status, t("registerRestoreBusy"), "#ccc");
      const panel = this._panel;
      const result = await this.onRestore(key, this._serverUrl());
      if (panel !== this._panel) return;
      if (result.ok) {
        this._finish(panel, form, status, result, null);
      } else {
        this._showStatus(status, t(result.message, result.vars), "#f77");
        button.disabled = false;
        this._restoreInput.disabled = false;
        this._restoreInput.select();
        this._restoreInput.focus();
      }
    }
    /** Success (new key or restored): form away, green status, key block, export block, Close. */
    _finish(panel, form, status, result, keyBlock) {
      form.style.display = "none";
      if (this._restoreBlock) this._restoreBlock.style.display = "none";
      this._showStatus(status, t(result.message, result.vars), "#7c7");
      if (keyBlock) panel.appendChild(keyBlock);
      const exportText = this._exportText();
      if (exportText) panel.appendChild(this._buildExportBlock(exportText));
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = t("close");
      close.style.cssText = BTN_GREY + "margin-top:10px;";
      close.addEventListener("click", () => this.hide());
      panel.appendChild(close);
      if (!keyBlock) setTimeout(() => close.focus(), FOCUS_DELAY_MS);
    }
    /** The export text AFTER the key was stored (so it contains the key); '' when unavailable. */
    _exportText() {
      if (!this.getExport) return "";
      try {
        return String(this.getExport() || "");
      } catch (e) {
        console.warn("[ST] Register: export text failed:", e);
        return "";
      }
    }
    /** "You already have a key …": Continue (send again with replace) or Cancel (form back). */
    _buildConfirm(form, button, status) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;gap:6px;margin-top:8px;";
      const go = document.createElement("button");
      go.type = "button";
      go.textContent = t("registerContinue");
      go.style.cssText = BTN_PRIMARY + "background:#8a4a1a;border-color:#b8662a;";
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.textContent = t("cancel");
      cancel.style.cssText = BTN_GREY;
      go.addEventListener("click", () => {
        row.remove();
        this._confirm = null;
        this._submit(form, button, status, true);
      });
      cancel.addEventListener("click", () => {
        row.remove();
        this._confirm = null;
        status.style.display = "none";
        button.disabled = false;
        this._input.disabled = false;
        this._input.focus();
      });
      this._confirm = row;
      setTimeout(() => cancel.focus(), FOCUS_DELAY_MS);
      row.append(go, cancel);
      return row;
    }
    /** The new key: notice, read-only field + Copy. */
    _buildKeyBlock(key) {
      const block = document.createElement("div");
      block.style.marginTop = "10px";
      const notice = document.createElement("div");
      notice.textContent = t("registerKeyNotice");
      notice.style.cssText = "color:#ddd;margin-bottom:8px;line-height:1.4;";
      const field = document.createElement("input");
      field.type = "text";
      field.readOnly = true;
      field.value = key;
      field.spellcheck = false;
      field.style.cssText = MONO_FIELD;
      field.addEventListener("focus", () => field.select());
      const { row, feedback } = this._copyRow(field, key);
      block.append(notice, row, feedback);
      setTimeout(() => {
        field.focus();
        field.select();
      }, FOCUS_DELAY_MS);
      return block;
    }
    /** The /st config export text (incl. the key) as a backup, with Copy. */
    _buildExportBlock(text) {
      const block = document.createElement("div");
      block.style.cssText = "margin-top:12px;padding-top:10px;border-top:1px solid #444;";
      const title = document.createElement("div");
      title.innerHTML = `<b style="color:#8cf">${escapeHtml(t("registerExportTitle"))}</b>`;
      title.style.marginBottom = "4px";
      const notice = document.createElement("div");
      notice.textContent = t("registerExportNotice");
      notice.style.cssText = "color:#ddd;margin-bottom:8px;line-height:1.4;";
      const area = document.createElement("textarea");
      area.value = text;
      area.readOnly = true;
      area.spellcheck = false;
      area.rows = 4;
      area.style.cssText = "flex:1;min-width:0;box-sizing:border-box;padding:5px 6px;background:#111;color:#fd8;border:1px solid #555;border-radius:3px;font-family:Consolas,monospace;font-size:11px;resize:vertical;word-break:break-all;";
      area.addEventListener("focus", () => area.select());
      const { row, feedback } = this._copyRow(area, text);
      block.append(title, notice, row, feedback);
      return block;
    }
    /** field + Copy button side by side, with a feedback line underneath. */
    _copyRow(field, text) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;gap:6px;align-items:flex-start;";
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = t("copy");
      copy.style.cssText = BTN_PRIMARY;
      const feedback = document.createElement("div");
      feedback.style.cssText = "min-height:16px;margin-top:4px;font-size:11px;";
      copy.addEventListener("click", async () => {
        const ok = await copyText(text, field);
        feedback.textContent = t(ok ? "copied" : "copyFailed");
        feedback.style.color = ok ? "#7c7" : "#f77";
        if (!ok) field.select();
      });
      row.append(field, copy);
      return { row, feedback };
    }
    /** "I still have my key": a link that opens the restore field + button. */
    _buildRestoreBlock(status) {
      const block = document.createElement("div");
      block.style.cssText = "margin-top:12px;padding-top:8px;border-top:1px solid #444;";
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.textContent = t("registerHaveKey");
      toggle.style.cssText = "padding:0;background:none;border:none;color:#8cf;cursor:pointer;font-size:12px;text-decoration:underline;";
      const section = document.createElement("form");
      section.autocomplete = "off";
      section.style.cssText = "display:none;margin-top:8px;";
      const intro = document.createElement("div");
      intro.textContent = t("registerRestoreIntro");
      intro.style.cssText = "color:#aaa;margin-bottom:8px;line-height:1.4;";
      const label = document.createElement("label");
      label.textContent = t("registerRestoreLabel");
      label.style.cssText = "display:block;margin-bottom:4px;";
      const input = document.createElement("input");
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.maxLength = 100;
      input.style.cssText = FIELD + "font-family:Consolas,monospace;";
      label.htmlFor = input.id = `${PANEL_ID}-restore-key`;
      const button = document.createElement("button");
      button.type = "submit";
      button.textContent = t("registerRestoreButton");
      button.style.cssText = BTN_PRIMARY + "margin-top:10px;";
      section.append(intro, label, input, button);
      section.addEventListener("submit", (e) => {
        e.preventDefault();
        this._submitRestore(section, button, status);
      });
      toggle.addEventListener("click", () => {
        const open = section.style.display === "none";
        section.style.display = open ? "block" : "none";
        if (open) setTimeout(() => input.focus(), FOCUS_DELAY_MS);
      });
      block.append(toggle, section);
      this._restoreInput = input;
      return block;
    }
    /** Label + field for the server address, filled in. */
    _buildUrlField(value) {
      const label = document.createElement("label");
      label.textContent = t("registerServer");
      label.style.cssText = "display:block;margin-bottom:4px;";
      const input = document.createElement("input");
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.maxLength = 200;
      input.value = value;
      input.style.cssText = FIELD + "margin-bottom:10px;";
      label.htmlFor = input.id = `${PANEL_ID}-server`;
      this._urlInput = input;
      return [label, input];
    }
    _showStatus(el2, text, color) {
      el2.textContent = text;
      el2.style.color = color;
      el2.style.display = "block";
    }
    _build() {
      const panel = document.createElement("div");
      panel.id = PANEL_ID;
      panel.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            z-index: 10000;
            width: 360px;
            max-width: calc(100vw - 16px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            padding: 10px 14px 14px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      for (const type of ["keydown", "keyup", "keypress"]) {
        panel.addEventListener(type, (e) => {
          e.stopPropagation();
          if (type === "keydown" && e.key === "Escape") this.hide();
        });
      }
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "float:right;cursor:pointer;color:#999;font-size:14px;line-height:1;padding:2px 0 4px 8px;";
      close.addEventListener("click", () => this.hide());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      const title = document.createElement("div");
      title.innerHTML = `<b style="color:#8cf;font-size:13px">${escapeHtml(t("registerTitle"))}</b>`;
      title.style.marginBottom = "8px";
      const form = document.createElement("form");
      form.autocomplete = "off";
      const intro = document.createElement("div");
      intro.textContent = t("registerIntro");
      intro.style.cssText = "color:#aaa;margin-bottom:10px;";
      const label = document.createElement("label");
      label.textContent = t("registerCode");
      label.style.cssText = "display:block;margin-bottom:4px;";
      const input = document.createElement("input");
      input.type = "password";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.maxLength = 100;
      input.style.cssText = FIELD;
      label.htmlFor = input.id = `${PANEL_ID}-code`;
      const button = document.createElement("button");
      button.type = "submit";
      button.textContent = t("registerButton");
      button.style.cssText = BTN_PRIMARY + "margin-top:10px;";
      const status = document.createElement("div");
      status.style.cssText = "display:none;margin-top:10px;font-weight:bold;";
      const prefill = this.askServerUrl ? this.askServerUrl() : "";
      form.append(intro);
      if (prefill) form.append(...this._buildUrlField(prefill));
      form.append(label, input, button);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        this._submit(form, button, status);
      });
      panel.append(close, title, form, status);
      this._restoreBlock = this.onRestore ? this._buildRestoreBlock(status) : null;
      if (this._restoreBlock) panel.appendChild(this._restoreBlock);
      this._input = input;
      return panel;
    }
  };
  async function copyText(text, field) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
    }
    try {
      field.focus();
      field.select();
      return document.execCommand("copy");
    } catch {
      return false;
    }
  }

  // lib/config-transfer.js
  var PANEL_ID2 = "st-config-transfer-panel";
  var FORMAT_KEY = "st-config";
  var FOCUS_DELAY_MS2 = 50;
  function exportConfig(data) {
    const settings = Object.fromEntries(Object.entries(data || {}).filter(([k]) => !k.startsWith("update.")));
    return JSON.stringify({ [FORMAT_KEY]: settings });
  }
  function parseImport(text) {
    let obj;
    try {
      obj = JSON.parse(String(text || "").trim());
    } catch {
      return { ok: false };
    }
    if (obj && typeof obj === "object" && !Array.isArray(obj) && FORMAT_KEY in obj) obj = obj[FORMAT_KEY];
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { ok: false };
    const data = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v === void 0 || v === null) continue;
      data[k.toLowerCase()] = v;
    }
    return Object.keys(data).length ? { ok: true, data } : { ok: false };
  }
  function applyImport(config, data) {
    for (const [k, v] of Object.entries(data)) config.data[k] = v;
    config.save();
    return Object.keys(data).length;
  }
  var ConfigTransferPanel = class {
    constructor() {
      this._panel = null;
    }
    hide() {
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** 5.26.0: the toolbar's "Config" button - language, Export or Import. onLanguage(code) stores the choice. */
    openMenu({ onExport, onImport, onLanguage }) {
      const { panel, body } = this._open(t("configMenuTitle"));
      const select = document.createElement("select");
      select.style.cssText = "padding:3px 6px;background:#111;color:#ddd;border:1px solid #555;border-radius:3px;font-size:12px;";
      for (const code of LANGUAGES) {
        const option = document.createElement("option");
        option.value = code;
        option.textContent = languageName(code);
        select.append(option);
      }
      select.value = getLanguage();
      select.addEventListener("change", () => {
        onLanguage(select.value);
        this.openMenu({ onExport, onImport, onLanguage });
      });
      const label = document.createElement("label");
      label.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:10px;";
      label.append(t("configMenuLanguage"), select);
      body.append(label);
      body.append(this._note(t("configMenuIntro")));
      const exp = this._button(t("configMenuExport"));
      exp.addEventListener("click", () => onExport());
      const imp = this._button(t("configMenuImport"));
      imp.addEventListener("click", () => onImport());
      body.append(this._row(exp, imp, this._closeButton()));
      return panel;
    }
    /** Read-only text of the config + Copy. */
    openExport(text) {
      const { panel, body } = this._open(t("configExportTitle"));
      body.append(this._note(t("configExportIntro")), this._note(t("configExportSecret"), "#fb5"));
      const area = this._area(text, true);
      const feedback = this._feedback();
      const copy = this._button(t("copy"));
      copy.addEventListener("click", async () => {
        const ok = await copyText(text, area);
        feedback.textContent = t(ok ? "copied" : "copyFailed");
        feedback.style.color = ok ? "#7c7" : "#f77";
        if (!ok) area.select();
      });
      body.append(area, this._row(copy, this._closeButton()), feedback);
      setTimeout(() => {
        area.focus();
        area.select();
      }, FOCUS_DELAY_MS2);
      return panel;
    }
    /**
     * Empty text field + Import. onImport(text) returns the chat/panel result:
     * {ok: boolean, message: string} (message already translated).
     */
    openImport(onImport) {
      const { panel, body } = this._open(t("configImportTitle"));
      body.append(this._note(t("configImportIntro")));
      const area = this._area("", false);
      const feedback = this._feedback();
      const go = this._button(t("configImportButton"));
      go.addEventListener("click", () => {
        const result = onImport(area.value);
        feedback.textContent = result.message;
        feedback.style.color = result.ok ? "#7c7" : "#f77";
        if (result.ok) {
          area.disabled = true;
          go.disabled = true;
        }
      });
      body.append(area, this._row(go, this._closeButton()), feedback);
      setTimeout(() => area.focus(), FOCUS_DELAY_MS2);
      return panel;
    }
    _open(titleText) {
      this.hide();
      const panel = document.createElement("div");
      panel.id = PANEL_ID2;
      panel.style.cssText = `
            position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%);
            z-index: 10000; width: 440px; max-width: calc(100vw - 16px); box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92); color: #ddd; border: 1px solid #444; border-radius: 4px;
            padding: 10px 14px 14px; font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px;
            pointer-events: auto;
        `;
      for (const type of ["keydown", "keyup", "keypress"]) {
        panel.addEventListener(type, (e) => {
          e.stopPropagation();
          if (type === "keydown" && e.key === "Escape") this.hide();
        });
      }
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "float:right;cursor:pointer;color:#999;font-size:14px;line-height:1;padding:2px 0 4px 8px;";
      close.addEventListener("click", () => this.hide());
      const title = document.createElement("div");
      title.innerHTML = `<b style="color:#8cf;font-size:13px">${escapeHtml(titleText)}</b>`;
      title.style.marginBottom = "8px";
      const body = document.createElement("div");
      panel.append(close, title, body);
      document.body.appendChild(panel);
      this._panel = panel;
      return { panel, body };
    }
    _note(text, color = "#aaa") {
      const el2 = document.createElement("div");
      el2.textContent = text;
      el2.style.cssText = `color:${color};margin-bottom:8px;line-height:1.4;`;
      return el2;
    }
    _area(value, readOnly) {
      const area = document.createElement("textarea");
      area.value = value;
      area.readOnly = readOnly;
      area.spellcheck = false;
      area.rows = 6;
      area.style.cssText = "width:100%;box-sizing:border-box;padding:5px 6px;background:#111;color:#fd8;border:1px solid #555;border-radius:3px;font-family:Consolas,monospace;font-size:11px;resize:vertical;word-break:break-all;";
      if (readOnly) area.addEventListener("focus", () => area.select());
      return area;
    }
    _button(text) {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      b.style.cssText = "padding:5px 12px;background:#2a5a8a;color:#fff;border:1px solid #3a7ab8;border-radius:3px;cursor:pointer;font-size:12px;";
      return b;
    }
    _closeButton() {
      const b = this._button(t("close"));
      b.style.background = "#444";
      b.style.borderColor = "#666";
      b.addEventListener("click", () => this.hide());
      return b;
    }
    _row(...buttons) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;gap:6px;margin-top:8px;";
      row.append(...buttons);
      return row;
    }
    _feedback() {
      const el2 = document.createElement("div");
      el2.style.cssText = "min-height:16px;margin-top:6px;font-size:12px;font-weight:bold;";
      return el2;
    }
  };

  // lib/cli.js
  var SECRET_KEYS = ["api.playerkey"];
  var Cli = class {
    constructor(config) {
      this.config = config;
      this.commands = {};
      this._setHooks = {};
      this._handleKeyDown = this._handleKeyDown.bind(this);
      this._transferPanel = new ConfigTransferPanel();
    }
    /** Register a command handler. */
    register(name, handler) {
      this.commands[name.toLowerCase()] = handler;
    }
    /** Remove a command again (a plugin's stop()): it is then unknown, as when the plugin was off at load. */
    unregister(name) {
      delete this.commands[name.toLowerCase()];
    }
    /**
     * Let a plugin own `/st config set <key> <value>` for one key: the hook
     * validates, stores and confirms itself (no generic "key = value" line).
     */
    onConfigSet(key, hook) {
      this._setHooks[key.toLowerCase()] = hook;
    }
    /** Start listening for chat input. */
    start() {
      const el2 = this._getInputElement();
      if (el2) {
        el2.addEventListener("keydown", this._handleKeyDown);
      }
      this.register("config", (args, rawArgs = "") => {
        const [action, ...rest] = args;
        if (action === "export") {
          this.openExport();
        } else if (action === "import") {
          const text = rawArgs.replace(/^import\s*/i, "");
          if (text) {
            chatMessage(`[ST] ${escapeHtml(this._importConfig(text).message)}`);
          } else {
            this.openImport();
          }
        } else if (action === "set" && rest.length >= 2) {
          const key = rest[0];
          const value = this._parseValue(rest.slice(1).join(" "));
          const hook = this._setHooks[key.toLowerCase()];
          if (hook) {
            hook(value);
            return;
          }
          this.config.set(key, value);
          chatMessage(`[ST] ${key} = ${this._display(key, value)}`);
        } else if (action === "get" && rest.length >= 1) {
          const val = this.config.get(rest[0]);
          const shown = SECRET_KEYS.includes(rest[0].toLowerCase()) && val ? escapeHtml(String(val)) : this._display(rest[0], val);
          chatMessage(`[ST] ${escapeHtml(rest[0])} = ${shown}`);
        } else if (action === "list") {
          const keys = Object.keys(this.config.data).sort();
          if (keys.length === 0) {
            chatMessage(`[ST] ${t("noConfig")}`);
          } else {
            for (const k of keys) {
              chatMessage(`[ST] ${k} = ${this._display(k, this.config.data[k])}`);
            }
          }
        } else {
          chatMessage(`[ST] ${escapeHtml(t("configUsage"))}`);
        }
      });
    }
    /** 5.26.0: the toolbar's "Config" button. */
    openConfigMenu() {
      this._transferPanel.openMenu({
        onExport: () => this.openExport(),
        onImport: () => this.openImport(),
        onLanguage: (lang) => this.setLanguage(lang)
      });
    }
    /** The Config panel's language list: t() reads the config on every call, so this applies at once. */
    setLanguage(lang) {
      this.config.set("language", lang);
      chatMessage(`[ST] ${escapeHtml(t("languageChanged", { language: t("languageName") }))}`);
      return getLanguage();
    }
    openExport() {
      this._transferPanel.openExport(exportConfig(this.config.data));
      chatMessage(`[ST] ${t("configExportChat")}`);
    }
    /** Paste field; the result goes to the panel and the chat. */
    openImport() {
      this._transferPanel.openImport((pasted) => {
        const result = this._importConfig(pasted);
        chatMessage(`[ST] ${escapeHtml(result.message)}`);
        return result;
      });
    }
    /** Import an export text; @returns {{ok: boolean, message: string}} (translated). */
    _importConfig(text) {
      const parsed = parseImport(text);
      if (!parsed.ok) return { ok: false, message: t(looksLikeStCommand(text) ? "configImportIsCommand" : "configImportInvalid") };
      const n = applyImport(this.config, parsed.data);
      return { ok: true, message: t("configImportDone", { n }) };
    }
    /** Stop listening. */
    stop() {
      const el2 = this._getInputElement();
      if (el2) {
        el2.removeEventListener("keydown", this._handleKeyDown);
      }
    }
    _handleKeyDown(e) {
      if (e.key !== "Enter") return;
      const el2 = this._getInputElement();
      if (!el2) return;
      if (!isStCommand(el2.value)) {
        const cmd2 = missingSlashCommand(el2.value, Object.keys(this.commands));
        if (cmd2) setTimeout(() => chatMessage(`[ST] ${escapeHtml(t("missingSlash", { cmd: cmd2 }))}`), 50);
        return;
      }
      const line = el2.value.trim();
      const parts = line.split(/\s+/);
      const cmd = (parts[1] || "").toLowerCase();
      const args = parts.slice(2);
      const raw = line.match(/^\S+\s+\S+\s*([\s\S]*)$/);
      const handler = this.commands[cmd];
      if (handler) {
        try {
          handler(args, raw ? raw[1] : "");
        } catch (err) {
          chatMessage(`[ST] ${t("commandError", { error: err.message })}`);
        }
      } else {
        chatMessage(`[ST] ${escapeHtml(t("unknownCommand", { cmd }))}`);
      }
      el2.value = "";
      el2.focus();
      setTimeout(() => el2.focus(), 5);
      e.preventDefault();
      return false;
    }
    _getInputElement() {
      try {
        return qx.core.Init.getApplication().getChat().getChatWidget().getEditable().getContentElement().getDomElement();
      } catch {
        return null;
      }
    }
    /** Config value for the chat — secrets only as "set" / "not set". */
    _display(key, value) {
      if (SECRET_KEYS.includes(key.toLowerCase())) {
        return t(value ? "configSecretSet" : "configSecretNotSet");
      }
      return JSON.stringify(value);
    }
    /** Parse string → number/boolean/string */
    _parseValue(str) {
      if (str === "true") return true;
      if (str === "false") return false;
      const num4 = parseFloat(str);
      if (!isNaN(num4) && String(num4) === str) return num4;
      return str;
    }
  };

  // lib/idle-detect.js
  var IDLE_TIMEOUT_MS = 20 * 60 * 1e3;
  var ACTIVITY_EVENTS = ["mousedown", "mousemove", "keydown", "scroll", "touchstart"];
  var IdleDetect = class {
    constructor() {
      this.lastActivity = Date.now();
      this.idle = false;
      this._interval = null;
      this._onActivity = this._onActivity.bind(this);
      this.listeners = { idle: [], active: [] };
    }
    start() {
      for (const evt of ACTIVITY_EVENTS) {
        document.addEventListener(evt, this._onActivity, true);
      }
      this._interval = setInterval(() => this._check(), 1e3);
    }
    stop() {
      for (const evt of ACTIVITY_EVENTS) {
        document.removeEventListener(evt, this._onActivity, true);
      }
      if (this._interval) {
        clearInterval(this._interval);
        this._interval = null;
      }
    }
    /** Register a callback for 'idle' or 'active' events. */
    on(event, fn) {
      if (this.listeners[event]) this.listeners[event].push(fn);
    }
    get isIdle() {
      return this.idle;
    }
    _onActivity() {
      this.lastActivity = Date.now();
      if (this.idle) {
        this.idle = false;
        this.listeners.active.forEach((fn) => fn());
      }
    }
    _check() {
      if (this.idle) return;
      if (Date.now() - this.lastActivity > IDLE_TIMEOUT_MS) {
        this.idle = true;
        this.listeners.idle.forEach((fn) => fn());
      }
    }
  };

  // lib/online-state.js
  var POLL_MS = 1e4;
  var ONLINE = 1;
  var REFRESH_EVERY_POLLS = 3;
  var STATE_NAMES = { 0: "offline", 1: "online", 2: "away", 3: "hidden" };
  function ownPlayerId(player) {
    if (!player) return null;
    try {
      if (typeof player.get_Id === "function") {
        const id2 = Number(player.get_Id());
        if (id2 > 0) return id2;
      }
    } catch {
    }
    const id = Number(player.id);
    return id > 0 ? id : null;
  }
  function refreshMemberData() {
    try {
      const alliance = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (alliance && alliance.get_Id() > 0 && typeof alliance.RefreshMemberData === "function") {
        alliance.RefreshMemberData();
      }
    } catch {
    }
  }
  function readOwnOnlineState() {
    let md;
    try {
      md = ClientLib.Data.MainData.GetInstance();
    } catch {
      return null;
    }
    try {
      const alliance = md.get_Alliance();
      if (alliance && alliance.get_Id() > 0) {
        const id = ownPlayerId(md.get_Player());
        const member = id === null ? null : alliance.get_MemberData().d[id];
        if (member && typeof member.OnlineState === "number") return member.OnlineState;
      }
    } catch {
    }
    try {
      const player = md.get_Player();
      if (typeof player.get_OnlineState === "function") {
        const s = player.get_OnlineState();
        if (typeof s === "number") return s;
      }
    } catch {
    }
    return null;
  }
  var OnlineStateWatch = class {
    constructor(read = readOwnOnlineState, refresh = refreshMemberData) {
      this._read = read;
      this._refresh = refresh;
      this._polls = 0;
      this.state = null;
      this.paused = false;
      this._interval = null;
      this._warned = false;
      this.listeners = { pause: [], resume: [] };
    }
    start() {
      if (this._interval) return;
      this._refresh();
      this.check();
      this._interval = setInterval(() => this._tick(), POLL_MS);
    }
    _tick() {
      this._polls++;
      if (this._polls % REFRESH_EVERY_POLLS === 0) this._refresh();
      this.check();
    }
    stop() {
      if (this._interval) {
        clearInterval(this._interval);
        this._interval = null;
      }
    }
    /** Register a callback for 'pause' or 'resume'. */
    on(event, fn) {
      if (this.listeners[event]) this.listeners[event].push(fn);
    }
    /** True once start() ran (for /st status). */
    get started() {
      return this._interval !== null;
    }
    /** 'paused' | 'active' | 'unknown' | 'stopped' — for /st status. */
    describe() {
      if (!this.started) return "stopped";
      if (this.state === null) return "unknown";
      return this.paused ? "paused" : "active";
    }
    /** True while the player is Online — scanners start no new scan. */
    get isPaused() {
      return this.paused;
    }
    check() {
      const state = this._read();
      if (state === null) {
        if (!this._warned) {
          console.warn("[ST] Scanner: online state not readable \u2014 scanners not paused");
          this._warned = true;
        }
        this.state = null;
        this._set(false, null);
        return;
      }
      this._warned = false;
      this.state = state;
      this._set(state === ONLINE, state);
    }
    _set(paused, state) {
      if (paused === this.paused) return;
      this.paused = paused;
      if (paused) {
        console.log("[ST] Scanner paused (player online)");
        this.listeners.pause.forEach((fn) => fn());
      } else {
        const why = state === null ? "state unknown" : `player ${STATE_NAMES[state] || state}`;
        console.log(`[ST] Scanner resumed (${why})`);
        this.listeners.resume.forEach((fn) => fn());
      }
    }
  };

  // lib/api-client.js
  var MAX_BATCH = 25;
  var FLUSH_INTERVAL_MS = 3e4;
  var MAX_RETRIES = 3;
  var SCAN_MIN_INTERVAL_MS = 2e3;
  var RATE_LIMIT_BACKOFF_MS = 5e3;
  var REJECT_NOTIFY_INTERVAL_MS = 6e4;
  var MEMBERS_INTERVAL_MS = 3600 * 1e3;
  var REJECT_MESSAGES = [
    ["Not a recognized alliance member", "notAMember"],
    ["Not registered", "notRegistered"],
    ["Invalid player key", "playerKeyRejected"]
  ];
  var DEFAULT_API_URL = "https://packetlab.nl/shockr";
  var ALREADY_REGISTERED = "Already registered";
  var ENROLL_ERRORS = {
    "Invalid enrollment code": "registerInvalidCode",
    "Alliance not authorized": "registerNotAuthorized"
  };
  var KEY_NOT_VALID = "Key not valid";
  var ApiClient = class {
    constructor(config) {
      this.config = config;
      this.queue = [];
      this._flushTimer = null;
      this._lastRejectNotify = 0;
      this._nextScanAt = 0;
      this._flushing = null;
      this._gate = null;
      this._heldLogged = false;
      this._membersSentAt = 0;
    }
    /** Hold the scan queue while gate() returns true (e.g. () => online.isPaused). */
    setSendGate(gate) {
      this._gate = gate;
    }
    /** True while scans must not be sent. */
    get isHeld() {
      try {
        return !!(this._gate && this._gate());
      } catch {
        return false;
      }
    }
    _logHeld() {
      if (this._heldLogged) return;
      this._heldLogged = true;
      console.log(`[ST] API: sending held (scanner paused) \u2014 ${this.queue.length} scan(s) buffered`);
    }
    /** Send what was buffered during the hold (call when the scanners resume). */
    resumeQueue() {
      if (this.isHeld) return;
      const wasHeld = this._heldLogged;
      this._heldLogged = false;
      if (this.queue.length === 0) return;
      if (wasHeld) console.log(`[ST] API: sending resumed \u2014 ${this.queue.length} buffered scan(s)`);
      this.flush();
    }
    /** Check if the API is configured (URL + personal or shared key set). */
    get isConfigured() {
      return !!(this._url && (this._playerKey || this._key));
    }
    /** 'player' (personal key active), 'shared' (only the alliance key) or 'none'. */
    get registration() {
      if (this._playerKey) return "player";
      return this._key ? "shared" : "none";
    }
    get _url() {
      return this.config.get("api.url", "") || DEFAULT_API_URL;
    }
    get _key() {
      return this.config.get("api.key", "");
    }
    /**
     * Personal key — only when it was issued to the logged-in player (several
     * accounts/worlds can share this browser's localStorage).
     */
    get _playerKey() {
      const key = this.config.get("api.playerKey", "");
      if (!key) return "";
      const owner = this.config.get("api.playerKeyId", 0);
      return owner && owner === readPlayer()?.id ? key : "";
    }
    /**
     * POST /api/enroll with the enrollment code and the player's identity; on
     * success the personal key is stored in api.playerKey and returned once as
     * playerKey, so the register popup can show it (website login).
     *
     * Re-register guard (5.24.0): a new key invalidates the old one, also in
     * other browsers / game servers. Without `replace` the call stops with
     * `confirm: true` when this browser holds the player's key, or when the
     * server answers 409 (the player has a key elsewhere); the popup asks and
     * calls again with replace = true.
     * @param {string} code
     * @param {boolean} [replace] — the player confirmed replacing an existing key
     * @returns {Promise<{ok: boolean, message: string, vars?: object, playerKey?: string, confirm?: boolean}>} message = i18n key
     */
    async enroll(code, replace = false) {
      if (!this._url) return { ok: false, message: "registerNoServer" };
      const player = readPlayer();
      if (!player || !player.id || !player.name || !player.worldId) {
        return { ok: false, message: "registerNoGameData" };
      }
      if (!player.allianceId) return { ok: false, message: "registerNoAlliance" };
      if (!replace && this._playerKey) return { ok: false, message: "registerAlreadyHasKey", confirm: true };
      try {
        const resp = await fetch(this._url.replace(/\/$/, "") + "/api/enroll", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            playerId: player.id,
            playerName: player.name,
            allianceId: player.allianceId,
            worldId: player.worldId,
            enrollmentCode: code,
            replace,
            role: readOwnRole() || void 0
          })
        });
        let data = {};
        try {
          data = await resp.json();
        } catch {
        }
        if (resp.ok && data.playerKey) {
          this.config.set("api.playerKey", String(data.playerKey));
          this.config.set("api.playerKeyId", player.id);
          return { ok: true, message: "registerSuccess", playerKey: String(data.playerKey) };
        }
        if (resp.status === 409 && data.detail === ALREADY_REGISTERED) {
          return { ok: false, message: "registerAlreadyHasKey", confirm: true };
        }
        if (resp.status === 403 && ENROLL_ERRORS[data.detail]) {
          return { ok: false, message: ENROLL_ERRORS[data.detail] };
        }
        if (resp.status === 429) return { ok: false, message: "registerRateLimited" };
        return { ok: false, message: "registerFailed", vars: { error: `HTTP ${resp.status}` } };
      } catch (e) {
        console.warn("[ST] API: enroll network error", e.message);
        return { ok: false, message: "registerFailed", vars: { error: e.message } };
      }
    }
    /**
     * POST /api/enroll/restore (5.25.0): put a key the player still has (from
     * /st config export) back after the browser lost it. The server only checks
     * it against the stored hash - nothing new is issued, so other browsers /
     * game servers that still hold the key keep working. On success the key is
     * stored like after an enrollment (api.playerKey + api.playerKeyId).
     * @param {string} key
     * @returns {Promise<{ok: boolean, message: string, vars?: object, playerKey?: string}>} message = i18n key
     */
    async restoreKey(key) {
      if (!this._url) return { ok: false, message: "registerNoServer" };
      const player = readPlayer();
      if (!player || !player.id) return { ok: false, message: "registerNoGameData" };
      const raw = String(key || "").trim();
      if (!raw) return { ok: false, message: "registerRestoreInvalid" };
      try {
        const resp = await fetch(this._url.replace(/\/$/, "") + "/api/enroll/restore", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ playerId: player.id, key: raw })
        });
        let data = {};
        try {
          data = await resp.json();
        } catch {
        }
        if (resp.ok && data.status === "ok") {
          this.config.set("api.playerKey", raw);
          this.config.set("api.playerKeyId", player.id);
          return { ok: true, message: "registerRestored", playerKey: raw };
        }
        if (resp.status === 403 && data.detail === KEY_NOT_VALID) {
          return { ok: false, message: "registerRestoreInvalid" };
        }
        if (resp.status === 429) return { ok: false, message: "registerRateLimited" };
        return { ok: false, message: "registerFailed", vars: { error: `HTTP ${resp.status}` } };
      } catch (e) {
        console.warn("[ST] API: key restore network error", e.message);
        return { ok: false, message: "registerFailed", vars: { error: e.message } };
      }
    }
    /** Queue a scan payload for sending. */
    send(payload) {
      if (!this.isConfigured) return;
      this.queue.push(payload);
      if (this.isHeld) {
        this._logHeld();
        return;
      }
      if (this.queue.length >= MAX_BATCH) {
        this.flush();
      } else if (!this._flushTimer) {
        this._flushTimer = setTimeout(() => this.flush(), FLUSH_INTERVAL_MS);
      }
    }
    /**
     * Flush all queued scans to the server. Only one flush runs at a time: a
     * call during a running flush waits for it and then sends what is left.
     */
    async flush() {
      while (this._flushing) await this._flushing;
      this._flushing = this._flush();
      try {
        await this._flushing;
      } finally {
        this._flushing = null;
      }
    }
    async _flush() {
      if (this._flushTimer) {
        clearTimeout(this._flushTimer);
        this._flushTimer = null;
      }
      if (this.queue.length === 0 || !this.isConfigured) return;
      if (this.isHeld) {
        this._logHeld();
        return;
      }
      const batch = this.queue.splice(0, MAX_BATCH);
      let success = 0;
      let failed = 0;
      for (let i = 0; i < batch.length; i++) {
        if (this.isHeld) {
          this.queue.unshift(...batch.slice(i));
          this._logHeld();
          break;
        }
        const members = this._membersDue() ? readAllianceMembers() : null;
        const payload = members ? { ...batch[i], allianceMembers: members } : batch[i];
        const result = await this._sendOne(payload);
        if (result === true) {
          success++;
          if (members) this._membersSentAt = Date.now();
        } else if (result === "rateLimited") {
          const rest = batch.slice(i);
          this.queue.unshift(...rest);
          console.warn(`[ST] API: rate limited \u2014 ${rest.length} scan(s) kept for the next flush`);
          if (!this._flushTimer) {
            this._flushTimer = setTimeout(() => this.flush(), FLUSH_INTERVAL_MS);
          }
          break;
        } else {
          failed++;
        }
      }
      if (success > 0) {
        console.log(`[ST] API: ${success} scan(s) sent`);
      }
      if (failed > 0) {
        chatMessage(`[ST] ${t("scansFailed", { count: failed })}`);
      }
    }
    /** True when the next scan should carry the alliance member list. */
    _membersDue(now = Date.now()) {
      return !this._membersSentAt || now - this._membersSentAt >= MEMBERS_INTERVAL_MS;
    }
    /** Wait until the scan slot is free (>= SCAN_MIN_INTERVAL_MS since the previous request). */
    async _paceScan() {
      const wait2 = this._nextScanAt - Date.now();
      if (wait2 > 0) await sleep2(wait2);
      this._nextScanAt = Date.now() + SCAN_MIN_INTERVAL_MS;
    }
    /**
     * Send a single scan with retry.
     * @returns {Promise<true|false|'rateLimited'>} 'rateLimited' = still 429 after all backoffs
     */
    async _sendOne(payload, attempt = 0) {
      const url = this._url.replace(/\/$/, "") + "/api/scan";
      try {
        await this._paceScan();
        const resp = await fetch(url, {
          method: "POST",
          headers: this._headers(true),
          body: JSON.stringify(payload)
        });
        if (resp.ok) {
          const data = await resp.json();
          return true;
        }
        if (resp.status === 403) {
          await this._notifyRejected(resp);
          return false;
        }
        if (resp.status === 429) {
          if (attempt < MAX_RETRIES) {
            const backoff = RATE_LIMIT_BACKOFF_MS * Math.pow(2, attempt);
            console.warn(`[ST] API: 429 rate limited \u2014 retry in ${backoff / 1e3}s`);
            await sleep2(backoff);
            return this._sendOne(payload, attempt + 1);
          }
          return "rateLimited";
        }
        console.warn(`[ST] API: ${resp.status} ${resp.statusText}`);
        return false;
      } catch (e) {
        if (attempt < MAX_RETRIES) {
          await sleep2(1e3 * Math.pow(2, attempt));
          return this._sendOne(payload, attempt + 1);
        }
        console.warn("[ST] API: network error", e.message);
        return false;
      }
    }
    /**
     * One-off JSON request without queue/batching/retry (e.g. target-watch).
     * @param {string} method — 'GET' | 'POST'
     * @param {string} path — e.g. '/api/target-watch'
     * @param {object} [body] — sent as JSON when given
     * @returns {Promise<object|null>} parsed response ({} if empty), or null on failure
     */
    async request(method, path, body) {
      if (!this.isConfigured) return null;
      const url = this._url.replace(/\/$/, "") + path;
      const headers = this._headers(body !== void 0);
      try {
        const resp = await fetch(url, {
          method,
          headers,
          body: body !== void 0 ? JSON.stringify(body) : void 0
        });
        if (resp.status === 403) {
          await this._notifyRejected(resp);
          return null;
        }
        if (!resp.ok) {
          let detail = "";
          if (resp.status === 422) {
            try {
              detail = " " + JSON.stringify((await resp.json()).detail);
            } catch {
            }
          }
          console.warn(`[ST] API: ${method} ${path} \u2192 ${resp.status} ${resp.statusText}${detail}`);
          return null;
        }
        return await resp.json().catch(() => ({}));
      } catch (e) {
        console.warn(`[ST] API: ${method} ${path} network error`, e.message);
        return null;
      }
    }
    /** Auth + player identity headers (the name is URI-encoded: headers must be Latin-1). */
    _headers(json) {
      const playerKey = this._playerKey;
      const headers = playerKey ? { "X-Player-Key": playerKey } : { "X-Alliance-Key": this._key };
      Object.assign(headers, getPlayerIdentity());
      if (json) headers["Content-Type"] = "application/json";
      return headers;
    }
    /** Chat message for a 403: not a member / not registered / wrong key (at most once per minute). */
    async _notifyRejected(resp) {
      let detail = "";
      try {
        detail = String((await resp.json()).detail || "");
      } catch {
      }
      const now = Date.now();
      if (now - this._lastRejectNotify < REJECT_NOTIFY_INTERVAL_MS) return;
      this._lastRejectNotify = now;
      const match = REJECT_MESSAGES.find(([prefix]) => detail.startsWith(prefix));
      chatMessage(`[ST] ${t(match ? match[1] : "apiKeyRejected")}`);
    }
    /** Stop the flush timer. */
    stop() {
      if (this._flushTimer) {
        clearTimeout(this._flushTimer);
        this._flushTimer = null;
      }
      this.flush();
    }
  };
  function readPlayer() {
    try {
      const md = ClientLib.Data.MainData.GetInstance();
      const player = md.get_Player();
      const id = typeof player.get_Id === "function" ? player.get_Id() : player.id;
      const name = typeof player.get_Name === "function" ? player.get_Name() : player.name;
      let allianceId = typeof player.get_AllianceId === "function" ? player.get_AllianceId() : 0;
      if (!allianceId) {
        const alliance = md.get_Alliance();
        allianceId = alliance ? alliance.get_Id() : 0;
      }
      let worldId4 = 0;
      try {
        worldId4 = md.get_Server().get_WorldId();
      } catch {
      }
      if (!worldId4) {
        const m = location.pathname.match(/\/(\d+)\/index\.aspx/i);
        worldId4 = m ? Number(m[1]) : 0;
      }
      return { id: id || 0, name: name || "", allianceId: allianceId || 0, worldId: worldId4 };
    } catch {
      return null;
    }
  }
  function readOwnRole() {
    try {
      const alliance = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (!alliance || !alliance.get_Id()) return null;
      if (alliance.get_IsFirstLeader()) return "cic";
      if (alliance.get_IsAdmin()) return "second";
      if (alliance.get_IsOfficer()) return "officer";
      return "member";
    } catch {
      return null;
    }
  }
  function readAllianceMembers() {
    try {
      const alliance = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (!alliance || !alliance.get_Id()) return null;
      const data = alliance.get_MemberData().d;
      const out = [];
      for (const key of Object.keys(data || {})) {
        const m = data[key];
        const id = Number(m && m.Id || key);
        if (!Number.isInteger(id) || id <= 0) continue;
        out.push({ playerId: id, playerName: String(m && m.Name || "").slice(0, 50) });
      }
      return out.length ? out : null;
    } catch {
      return null;
    }
  }
  function getPlayerIdentity() {
    const out = {};
    const player = readPlayer();
    if (!player) return out;
    if (player.id) out["X-Player-Id"] = String(player.id);
    if (player.name) out["X-Player-Name"] = encodeURIComponent(player.name);
    out["X-Alliance-Id"] = String(player.allianceId);
    return out;
  }
  function sleep2(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // lib/bugfix.js
  function fixUnload() {
    try {
      const mgr = qx.event.Registration.getManager(window);
      if (mgr) {
        const handlers = mgr.getHandlers("unload", window);
        if (handlers && handlers.length > 0) {
          for (const handler of handlers) {
            try {
              qx.event.Registration.removeListenerById(window, handler);
            } catch {
            }
          }
          console.log(`[ST] BugFix: removed ${handlers.length} qooxdoo unload handler(s)`);
          return;
        }
      }
    } catch {
    }
    console.log("[ST] BugFix: no qooxdoo unload handler found (may already be patched)");
  }

  // lib/help.js
  var RULE = "\u2550".repeat(44);
  var COL = 30;
  var TOOL_COMMANDS = [
    { cmd: "plunder", usage: "/st plunder", key: "helpCmdPlunder" },
    { cmd: "scan", usage: "/st scan", key: "helpCmdScan" },
    { cmd: "scanalliance", usage: "/st scanalliance", key: "helpCmdScanAlliance" },
    { cmd: "watch", usage: "/st watch [force]", key: "helpCmdWatch" },
    { cmd: "unwatch", usage: "/st unwatch [all]", key: "helpCmdUnwatch" },
    { cmd: "attacks", usage: "/st attacks backfill", key: "helpCmdAttacksBackfill" },
    { cmd: "formation", usage: "/st formation save|load|list|delete [name]", key: "helpCmdFormation" },
    { cmd: "targets", usage: "/st targets", key: "helpCmdTargets" },
    { cmd: "markers", usage: "/st markers", key: "helpCmdMarkers" },
    { cmd: "production", usage: "/st production", key: "helpCmdProduction" },
    { cmd: "resources", usage: "/st resources", key: "helpCmdResources" },
    { cmd: "army", usage: "/st army", key: "helpCmdArmy" },
    { cmd: "mcv", usage: "/st mcv", key: "helpCmdMcv" },
    { cmd: "basestatus", usage: "/st basestatus", key: "helpCmdBaseStatus" },
    { cmd: "upgrades", usage: "/st upgrades [tib|cry|power|credits]", key: "helpCmdUpgrades" },
    { cmd: "support", usage: "/st support recall [base]", key: "helpCmdSupportRecall" },
    { cmd: "tunnels", usage: "/st tunnels", key: "helpCmdTunnels" },
    { cmd: "blocklist", usage: "/st blocklist", key: "helpCmdBlocklist" },
    { cmd: "blocklist", usage: "/st blocklist remove <name>", key: "helpCmdBlocklistRemove" },
    { cmd: "ghoztwatch", usage: "/st ghoztwatch [add|remove <name>|list|clear]", key: "helpCmdGhoztWatch" },
    { cmd: "menu", usage: "/st menu add|remove <plugin>", key: "helpCmdMenu" }
  ];
  var USEFUL_SETTINGS = [
    ["language", "helpSetLanguage"],
    ["colors", "helpSetColors"],
    ["api.url", "helpSetApiUrl"],
    ["api.key", "helpSetApiKey"],
    ["PvpAlert.sound", "helpSetPvpSound"],
    ["tunnel.color", "helpSetTunnelColor"],
    ["tunnel.width", "helpSetTunnelWidth"],
    ["autorepair.interval", "helpSetAutoRepairInterval"],
    ["autorepair.buildings", "helpSetAutoRepairBuildings"],
    ["autocollect.interval", "helpSetAutoCollectInterval"],
    ["chatmanager.closeOnStart", "helpSetChatClose"],
    ["chatmanager.historyLength", "helpSetChatHistory"],
    ["chatmanager.mentionColor", "helpSetChatMention"],
    ["chatmanager.linkify", "helpSetChatLinkify"],
    ["chatmanager.compact", "helpSetChatCompact"],
    ["chatmanager.width", "helpSetChatWidth"],
    ["chatmanager.unreadBadge", "helpSetChatUnread"],
    ["chatmanager.autoScroll", "helpSetChatAutoScroll"],
    ["mcvtimer.compact", "helpSetMcvCompact"],
    ["tpa.players", "helpSetTpaPlayers"],
    ["tpa.range", "helpSetTpaRange"],
    ["tpa.guardrange", "helpSetTpaGuardRange"],
    ["tpa.spawnmargin", "helpSetTpaSpawnMargin"]
  ];
  function getHelpModel(version, plugins, commands) {
    const sections = [{
      title: t("helpPlugins"),
      rows: [
        ["/st plugin list", t("helpPluginList")],
        ["/st plugin enable <name>", t("helpEnable")],
        ["/st plugin disable <name>", t("helpDisable")]
      ],
      sub: {
        kind: "plugins",
        title: t("helpAvailablePlugins"),
        rows: plugins.filter((p) => !p.parked).map((p) => [kebab(p.name), p.description || ""])
        // parked = built, off, not offered
      }
    }];
    const tools = TOOL_COMMANDS.filter((c) => commands[c.cmd]);
    if (tools.length) {
      sections.push({ title: t("helpTools"), rows: tools.map((c) => [c.usage, t(c.key)]) });
    }
    sections.push({
      title: t("helpSettings"),
      rows: [
        ["/st config set <key> <val>", t("helpConfigSet")],
        ["/st config get <key>", t("helpConfigGet")],
        ["/st config list", t("helpConfigList")],
        ["/st config export", t("helpConfigExport")],
        ["/st config import [text]", t("helpConfigImport")],
        ["/st register", t("helpRegister")],
        ["/st status", t("helpStatus")],
        ["/st version", t("helpVersion")]
      ],
      sub: {
        kind: "settings",
        title: t("helpUsefulSettings"),
        rows: USEFUL_SETTINGS.map(([key, desc]) => [key, t(desc)])
      }
    });
    return {
      header: t("helpHeader", { version }),
      sections,
      footer: ["/st help", t("helpHelp")]
    };
  }
  function buildHelp(version, plugins, commands) {
    const model = getHelpModel(version, plugins, commands);
    const row = ([left, right], indent = 2) => " ".repeat(indent) + left.padEnd(COL - indent) + " " + right;
    const lines = [RULE, `  ${model.header}`, RULE];
    for (const section of model.sections) {
      lines.push("", `  ${section.title}`, `  ${"\u2500".repeat(section.title.length)}`);
      lines.push(...section.rows.map((r) => row(r)));
      if (section.sub) {
        lines.push("", `  ${section.sub.title}`);
        if (section.sub.kind === "plugins") {
          const nameWidth = Math.max(...section.sub.rows.map(([name]) => name.length)) + 1;
          lines.push(...section.sub.rows.map(([name, desc]) => `    ${name.padEnd(nameWidth)}\u2014 ${desc}`));
        } else {
          lines.push(...section.sub.rows.map((r) => row(r, 4)));
        }
      }
    }
    lines.push("", row(model.footer), RULE);
    const body = lines.map(escapeHtml).join("<br>");
    return `<span style="font-family:Consolas,'Courier New',monospace;white-space:pre;">${body}</span>`;
  }
  function buildHelpPanel(version, plugins, commands) {
    const model = getHelpModel(version, plugins, commands);
    const mono = "font-family:Consolas,'Courier New',monospace;";
    const cmdCell = `padding:2px 12px 2px 0;${mono}font-size:12px;color:#81d4fa;white-space:nowrap;vertical-align:top;`;
    const descCell = "padding:2px 0;color:#999;vertical-align:top;";
    const table = (rows, sub = false) => `<table class="${sub ? "st-sub" : ""}" style="border-collapse:collapse;">` + rows.map(([cmd, desc]) => `<tr><td class="st-cmd" style="${cmdCell}">${escapeHtml(cmd)}</td><td style="${descCell}">${escapeHtml(desc)}</td></tr>`).join("") + "</table>";
    const heading = (text) => `<div style="margin:12px 0 4px;padding-bottom:2px;border-bottom:1px solid #444;color:#fff;font-weight:bold;">${escapeHtml(text)}</div>`;
    let html = `<div style="font-size:14px;font-weight:bold;color:#fff;">${escapeHtml(model.header)}</div>`;
    for (const section of model.sections) {
      html += heading(section.title) + table(section.rows);
      if (section.sub) {
        html += `<div style="margin:8px 0 2px;color:#bbb;">${escapeHtml(section.sub.title)}</div>` + table(section.sub.rows, true);
      }
    }
    html += `<div style="margin-top:12px;padding-top:6px;border-top:1px solid #444;">${table([model.footer])}</div>`;
    html += `<div style="margin-top:6px;color:#777;font-size:11px;">${escapeHtml(t("helpCloseHint"))}</div>`;
    return html;
  }
  function kebab(name) {
    return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  }

  // lib/help-panel.js
  var PANEL_ID3 = "st-help-panel";
  var PANEL_CSS = `
#${PANEL_ID3} td.st-cmd { width: 230px; }
#${PANEL_ID3} table.st-sub { margin-left: 10px; }
#${PANEL_ID3} table.st-sub td.st-cmd { width: 220px; }
@media (max-width: 600px) {
    #${PANEL_ID3} tr, #${PANEL_ID3} td { display: block; }
    #${PANEL_ID3} td.st-cmd, #${PANEL_ID3} table.st-sub td.st-cmd { width: auto; padding-top: 4px; }
    #${PANEL_ID3} td.st-cmd + td { padding-left: 12px; }
}
`;
  var HelpPanel = class {
    constructor() {
      this._panel = null;
      this._content = null;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.hide();
      };
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    /** Close if open, otherwise show `html`. */
    toggle(html) {
      if (this.isOpen()) {
        this.hide();
        return;
      }
      this._ensurePanel();
      this._content.innerHTML = html;
      this._close.title = t("close");
      this._panel.style.display = "block";
      this._panel.scrollTop = 0;
      document.addEventListener("keydown", this._onKeyDown);
    }
    hide() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._panel) this._panel.style.display = "none";
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return this._panel;
      const panel = document.createElement("div");
      panel.id = PANEL_ID3;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            z-index: 10000;
            width: 580px;
            max-width: calc(100vw - 16px);
            max-height: 80vh;
            overflow: auto;
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            padding: 10px 14px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.style.cssText = "position:sticky;top:0;float:right;cursor:pointer;color:#999;font-size:14px;line-height:1;padding:2px 0 4px 8px;";
      close.addEventListener("click", () => this.hide());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      const content = document.createElement("div");
      const style = document.createElement("style");
      style.textContent = PANEL_CSS;
      panel.appendChild(style);
      panel.appendChild(close);
      panel.appendChild(content);
      document.body.appendChild(panel);
      this._panel = panel;
      this._content = content;
      this._close = close;
      return panel;
    }
  };

  // lib/auto-enroll.js
  function splitEnrollCode(value) {
    if (typeof value !== "string") return { url: value, code: "" };
    let parsed;
    try {
      parsed = new URL(value);
    } catch {
      return { url: value, code: "" };
    }
    const code = (parsed.searchParams.get("code") || "").trim();
    if (!code) return { url: value, code: "" };
    parsed.searchParams.delete("code");
    return { url: parsed.toString(), code };
  }
  function normalizeServerUrl(text) {
    const raw = String(text || "").trim();
    if (!raw || /\s/.test(raw)) return "";
    try {
      const parsed = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return "";
      parsed.searchParams.delete("code");
      parsed.hash = "";
      return parsed.toString();
    } catch {
      return "";
    }
  }
  async function withServerUrl(config, url, action) {
    if (url === void 0) return action();
    const clean = normalizeServerUrl(url);
    if (!clean) return { ok: false, message: "registerBadUrl" };
    const before = config.get("api.url");
    config.set("api.url", clean);
    const result = await action();
    if (!result.ok) config.set("api.url", before);
    return result;
  }
  async function setApiUrl(config, api, value, say4) {
    const { url, code } = splitEnrollCode(value);
    config.set("api.url", url);
    say4(`[ST] api.url = ${escapeHtml(JSON.stringify(url))}`);
    if (!code) return;
    if (api.registration === "player") {
      say4(`[ST] ${escapeHtml(t("registerAutoAlready"))}`);
      return;
    }
    say4(`[ST] ${escapeHtml(t("registerBusy"))}`);
    const result = await api.enroll(code);
    if (result.ok) {
      say4(`[ST] ${escapeHtml(t("registerSuccessChat"))}`);
      say4(`[ST] ${escapeHtml(t("registerAutoKeyHint"))}`);
    } else if (result.confirm) {
      say4(`[ST] ${escapeHtml(t("registerAutoElsewhere"))}`);
    } else if (result.message === "registerFailed") {
      say4(`[ST] ${escapeHtml(t("registerFailed", result.vars))}`);
    } else {
      const reason = t(result.message, result.vars).replace(/^❌\s*/, "");
      say4(`[ST] ${escapeHtml(t("registerFailed", { error: reason }))}`);
    }
  }

  // lib/update-check.js
  var VERSION_PATH = "/api/version";
  var FETCH_TIMEOUT_MS = 8e3;
  var CHECK_INTERVAL_MS = 60 * 60 * 1e3;
  var VERSION_RE = /^\d+(\.\d+){1,3}$/;
  var KEY_NOTIFIED = "update.notified";
  var KEY_LAST = "update.lastversion";
  var DOWNLOAD_URL = true ? "https://raw.githubusercontent.com/Ghoztmaster/shockr-ta-tools/main/dist/shockr-ta-tools.user.js" : "";
  var WHATS_NEW = typeof define_ST_WHATS_NEW_default === "object" ? define_ST_WHATS_NEW_default : null;
  function ownVersion(fallback) {
    const v = typeof __stInfo === "object" && __stInfo ? String(__stInfo.version || "").trim() : "";
    return VERSION_RE.test(v) ? v : fallback;
  }
  function compareVersions(a, b) {
    const pa = parse(a);
    const pb = parse(b);
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const d = (pa[i] || 0) - (pb[i] || 0);
      if (d !== 0) return d;
    }
    return 0;
  }
  function parse(v) {
    return String(v || "").trim().replace(/^v/i, "").split(".").map((p) => {
      const n = parseInt(p, 10);
      return Number.isFinite(n) ? n : 0;
    });
  }
  async function fetchVersion(baseUrl, fetchFn = globalThis.fetch) {
    const base = String(baseUrl || "").trim().replace(/\/$/, "");
    if (!base) throw new Error("no server url");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
    try {
      const resp = await fetchFn(base + VERSION_PATH, { method: "GET", signal: ctrl.signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const version = String(data && data.version || "").trim();
      if (!VERSION_RE.test(version)) throw new Error("no version in the answer");
      const entry = Array.isArray(data.changelog) ? data.changelog.find((e) => e && e.version === version) : null;
      const changes = entry && entry.changes && typeof entry.changes === "object" ? entry.changes : {};
      return { version, important: data.important === true, changes };
    } finally {
      clearTimeout(timer);
    }
  }
  function changesFor(changes, lang) {
    const list = [changes && changes[lang], changes && changes.en].find((l) => Array.isArray(l) && l.length);
    return (list || []).filter((c) => typeof c === "string");
  }
  var UpdateNotifier = class {
    /**
     * @param {object} opts
     * @param {import('./config.js').Config} opts.config
     * @param {string} opts.current — the running version
     * @param {() => string} opts.getUrl — server url, read on every check
     * @param {(version: string) => void} opts.onNewVersion — chat line, once per version
     * @param {(version: string|null) => void} opts.onPending — newer version known / null = up to date (dot)
     * @param {(info: {version: string, changes: object}) => void} opts.onImportant — popup, once per page load
     * @param {(version: string) => void} opts.onUpdated — first start after an update
     */
    constructor(opts) {
      this._o = opts;
      this._timer = null;
      this._popupShown = /* @__PURE__ */ new Set();
    }
    start() {
      this._reportUpdated();
      this._timer = setInterval(() => this.check(), CHECK_INTERVAL_MS);
      return this.check();
    }
    stop() {
      clearInterval(this._timer);
      this._timer = null;
    }
    /** Never throws. */
    async check() {
      const { config, current, getUrl, fetchFn, onNewVersion, onPending, onImportant } = this._o;
      try {
        const info = await fetchVersion(getUrl(), fetchFn);
        if (compareVersions(info.version, current) <= 0) {
          onPending(null);
          return;
        }
        onPending(info.version);
        if (config.get(KEY_NOTIFIED) !== info.version) {
          config.set(KEY_NOTIFIED, info.version);
          onNewVersion(info.version);
        }
        if (info.important && !this._popupShown.has(info.version)) {
          this._popupShown.add(info.version);
          onImportant(info);
        }
      } catch (e) {
        console.log(`[ST] Update check failed: ${e && e.message ? e.message : e}`);
      }
    }
    /** One line when this version is higher than the one that ran last. */
    _reportUpdated() {
      const { config, current, onUpdated } = this._o;
      const last = config.get(KEY_LAST);
      if (last === current) return;
      config.set(KEY_LAST, current);
      const updated = last === void 0 ? !config.isNew : compareVersions(current, last) > 0;
      if (updated) onUpdated(current);
    }
  };

  // lib/update-panel.js
  var PANEL_ID4 = "st-update-panel";
  var BTN = "padding:5px 12px;color:#fff;border-radius:3px;cursor:pointer;font-size:12px;text-decoration:none;";
  var UpdatePanel = class {
    constructor() {
      this._panel = null;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.hide();
      };
    }
    hide() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** @param {{version: string, changes: string[], url: string}} info — changes in the player's language */
    show({ version, changes, url }) {
      this.hide();
      const panel = document.createElement("div");
      panel.id = PANEL_ID4;
      panel.style.cssText = `
            position: fixed; left: 50%; top: 50%; transform: translate(-50%, -50%);
            z-index: 10002; width: 440px; max-width: calc(100vw - 16px); max-height: calc(100vh - 32px);
            overflow-y: auto; box-sizing: border-box;
            background: rgba(20, 20, 20, 0.95); color: #ddd; border: 1px solid #ff9800; border-radius: 4px;
            padding: 10px 14px 14px; font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px;
            pointer-events: auto;`;
      const close = el("div", "\u2715", "float:right;cursor:pointer;color:#999;font-size:14px;line-height:1;padding:2px 0 4px 8px;");
      close.title = t("close");
      close.addEventListener("click", () => this.hide());
      const title = el("div", t("updatePanelTitle", { version }), "color:#ffb74d;font-size:13px;font-weight:bold;margin-bottom:8px;");
      panel.append(close, title);
      if (changes.length) {
        const list = el("ul", "", "margin:0 0 10px;padding-left:18px;line-height:1.5;");
        for (const c of changes) list.append(el("li", c, ""));
        panel.append(list);
      }
      panel.append(el("div", t("updatePanelReload"), "color:#aaa;line-height:1.4;"));
      const now = el("a", t("updatePanelNow"), `${BTN}background:#2a5a8a;border:1px solid #3a7ab8;`);
      now.href = url;
      now.target = "_blank";
      now.rel = "noopener";
      const later = el("button", t("updatePanelLater"), `${BTN}background:#444;border:1px solid #666;`);
      later.type = "button";
      later.addEventListener("click", () => this.hide());
      const row = el("div", "", "display:flex;gap:6px;margin-top:10px;");
      row.append(now, later);
      panel.append(row);
      document.body.appendChild(panel);
      document.addEventListener("keydown", this._onKeyDown);
      this._panel = panel;
    }
  };
  function el(tag, text, css) {
    const node = document.createElement(tag);
    node.textContent = text;
    node.style.cssText = css;
    return node;
  }

  // lib/drag.js
  var DRAG_THRESHOLD_PX = 4;
  var MIN_VISIBLE_PX = 24;
  function loadPosition(config, prefix, fallback) {
    const x = Number(config.get(`${prefix}.x`));
    const y = Number(config.get(`${prefix}.y`));
    return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : fallback;
  }
  function clampPosition(pos, size, viewport) {
    const maxX = Math.max(0, viewport.w - Math.min(size.w, MIN_VISIBLE_PX));
    const maxY = Math.max(0, viewport.h - Math.min(size.h, MIN_VISIBLE_PX));
    return {
      x: Math.round(Math.min(Math.max(0, pos.x), maxX)),
      y: Math.round(Math.min(Math.max(0, pos.y), maxY))
    };
  }
  function makeDraggable(el2, handle, { config, prefix, onClick, onMove }) {
    handle.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      const startX = e.clientX;
      const startY = e.clientY;
      const rect = el2.getBoundingClientRect();
      let dragging = false;
      const move = (ev) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!dragging && Math.abs(dx) + Math.abs(dy) < DRAG_THRESHOLD_PX) return;
        dragging = true;
        const pos = clampPosition(
          { x: rect.left + dx, y: rect.top + dy },
          { w: rect.width, h: rect.height },
          { w: window.innerWidth, h: window.innerHeight }
        );
        el2.style.left = `${pos.x}px`;
        el2.style.top = `${pos.y}px`;
        if (onMove) onMove();
      };
      const up = () => {
        document.removeEventListener("mousemove", move);
        document.removeEventListener("mouseup", up);
        if (dragging) {
          config.set(`${prefix}.x`, parseInt(el2.style.left, 10));
          config.set(`${prefix}.y`, parseInt(el2.style.top, 10));
        } else if (onClick) {
          onClick();
        }
      };
      document.addEventListener("mousemove", move);
      document.addEventListener("mouseup", up);
      e.preventDefault();
    });
  }

  // lib/toolbar.js
  var BUTTON_ID = "st-toolbar-button";
  var GRID_ID = "st-toolbar-grid";
  var DEFAULT_POSITION = { x: 80, y: 46 };
  var BUTTON_SIZE = 40;
  var ITEM_SIZE = 40;
  var GAP = 4;
  var COLUMNS = 2;
  var ICON_COLOR = "#4fc3f7";
  var BUTTON_CSS = `
    box-sizing: border-box;
    display: flex; align-items: center; justify-content: center;
    background: linear-gradient(to bottom, #1a4a6e, #0d2a40);
    color: ${ICON_COLOR};
    border: 1px solid #5f8fb4;
    border-radius: 4px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15), 0 1px 3px rgba(0, 0, 0, 0.6);
    cursor: pointer;
    user-select: none;
    pointer-events: auto;
`;
  var ICONS = {
    shield: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.4 8.8-8 10.5-4.6-1.7-8-5.5-8-10.5v-6z"/><path d="M13.2 6.5L9 13h3l-1.2 4.8L15 11h-3z" fill="currentColor" stroke="none"/></svg>',
    calc: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="2"/><rect x="8" y="5.5" width="8" height="4" rx="0.5"/><path d="M8.5 13h1M12 13h0M15.5 13h0M8.5 16.5h0M12 16.5h0M15.5 16.5h0" stroke-width="2.4" stroke-linecap="round"/></svg>',
    help: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.2 9.3a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4.2"/><circle cx="12" cy="17.6" r="0.6" fill="currentColor"/></svg>',
    sim: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3.5l9.5 9.5M3.5 3.5h3l9 9M20 3.5L10.5 13M20.5 3.5h-3l-9 9"/><path d="M6.5 15.5l2 2M15.5 15.5l-2 2M4.5 19.5l3-3M19.5 19.5l-3-3"/></svg>',
    radar: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 22s-7-7.2-7-12.5a7 7 0 0 1 14 0C19 14.8 12 22 12 22z"/><circle cx="12" cy="9.5" r="2.6" fill="currentColor" stroke="none"/></svg>',
    block: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/></svg>',
    factory: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2.5 21.5v-11l5 3v-3l5 3v-3l5 3V3.5h4v18z"/><path d="M6 17.5h2M11 17.5h2M16 17.5h2" stroke-linecap="round"/></svg>',
    silo: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 21.5V8a7 4 0 0 1 14 0v13.5z"/><path d="M5 12.5h14M5 17h14"/><path d="M3 21.5h18" stroke-linecap="round"/></svg>',
    tank: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><rect x="2.5" y="14" width="19" height="6" rx="3"/><path d="M6 14v-3.5h10V14"/><path d="M16 11.5h6"/><circle cx="7" cy="17" r="0.8" fill="currentColor"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/><circle cx="17" cy="17" r="0.8" fill="currentColor"/></svg>',
    crosshair: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6"/></svg>',
    upgrade: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l7 7h-4.2v6H9.2v-6H5z"/><path d="M6 20.5h12"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
    tunnel: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2.5 21.5v-9a9.5 9.5 0 0 1 19 0v9z"/><path d="M7 21.5v-8a5 5 0 0 1 10 0v8"/><path d="M12 17.5v4" stroke-linecap="round"/></svg>'
  };
  var Toolbar = class {
    /**
     * @param {object} config
     * @param {object} opts
     * @param {Function} opts.onConfig — the "Config" button (export/import panel)
     * @param {Function} [opts.onPlugins] — the "Plugins" button (plugin panel)
     */
    constructor(config, { onConfig, onPlugins }) {
      this.config = config;
      this._onConfig = onConfig;
      this._onPlugins = onPlugins || null;
      this._items = [];
      this._button = null;
      this._grid = null;
      this._dot = null;
      this._notice = null;
      this._onDocDown = (e) => {
        if (this._grid && this._grid.contains(e.target)) return;
        if (this._button && this._button.contains(e.target)) return;
        this.close();
      };
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    /** Add a grid item; the same id again replaces it in place. */
    register(item) {
      const i = this._items.findIndex((x) => x.id === item.id);
      if (i >= 0) this._items[i] = item;
      else this._items.push(item);
      if (this.isOpen()) this._renderGrid();
    }
    unregister(id) {
      this._items = this._items.filter((i) => i.id !== id);
      if (this.isOpen()) this._renderGrid();
    }
    /** Items the grid shows now (isAvailable() false → hidden). */
    visibleItems() {
      return this._items.filter((i) => {
        try {
          return !i.isAvailable || i.isAvailable();
        } catch {
          return false;
        }
      });
    }
    /** Create the main button (once the game UI is up). */
    start() {
      if (this._button && document.body.contains(this._button)) return;
      const pos = clampPosition(
        loadPosition(this.config, "toolbar", DEFAULT_POSITION),
        { w: BUTTON_SIZE, h: BUTTON_SIZE },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const btn = document.createElement("div");
      btn.id = BUTTON_ID;
      btn.title = "Shockr TA Tools";
      btn.innerHTML = ICONS.shield;
      btn.style.cssText = `${BUTTON_CSS}
            position: fixed; left: ${pos.x}px; top: ${pos.y}px; z-index: 9999;
            width: ${BUTTON_SIZE}px; height: ${BUTTON_SIZE}px;`;
      hover(btn);
      document.body.appendChild(btn);
      this._button = btn;
      this._renderNotice();
      makeDraggable(btn, btn, {
        config: this.config,
        prefix: "toolbar",
        onClick: () => this.toggle(),
        onMove: () => {
          if (this.isOpen()) this._placeGrid();
        }
      });
    }
    /** 5.56.0: orange dot on the main button with `text` as its tooltip; null removes it. */
    setNotice(text) {
      this._notice = text || null;
      this._renderNotice();
    }
    _renderNotice() {
      if (!this._button) return;
      if (this._dot) this._dot.remove();
      this._dot = null;
      this._button.title = this._notice ? `Shockr TA Tools \u2014 ${this._notice}` : "Shockr TA Tools";
      if (!this._notice) return;
      const dot = document.createElement("div");
      dot.style.cssText = `
            position: absolute; right: -4px; top: -4px; width: 11px; height: 11px; box-sizing: border-box;
            background: #ff9800; border: 1px solid #1a1a1a; border-radius: 50%; pointer-events: none;`;
      this._button.appendChild(dot);
      this._dot = dot;
    }
    isOpen() {
      return !!this._grid && this._grid.style.display !== "none";
    }
    /** The main button's rect (panels opened from the grid anchor to it); null before start(). */
    anchorRect() {
      return this._button ? this._button.getBoundingClientRect() : null;
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      if (!this._grid || !document.body.contains(this._grid)) {
        const grid = document.createElement("div");
        grid.id = GRID_ID;
        grid.style.cssText = `
                position: fixed; z-index: 10001; box-sizing: border-box;
                padding: ${GAP}px; background: rgba(10, 25, 38, 0.92);
                border: 1px solid #3d6a8c; border-radius: 4px; pointer-events: auto;`;
        document.body.appendChild(grid);
        this._grid = grid;
      }
      this._renderGrid();
      this._grid.style.display = "block";
      this._placeGrid();
      document.addEventListener("mousedown", this._onDocDown, true);
      document.addEventListener("keydown", this._onKeyDown);
    }
    close() {
      document.removeEventListener("mousedown", this._onDocDown, true);
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._grid) this._grid.style.display = "none";
    }
    _renderGrid() {
      const grid = this._grid;
      grid.innerHTML = "";
      const cells = document.createElement("div");
      cells.style.cssText = `display: grid; grid-template-columns: repeat(${COLUMNS}, ${ITEM_SIZE}px); gap: ${GAP}px;`;
      for (const item of this.visibleItems()) {
        const cell = document.createElement("div");
        cell.innerHTML = item.icon;
        cell.title = typeof item.label === "function" ? item.label() : item.label;
        cell.style.cssText = `${BUTTON_CSS} width: ${ITEM_SIZE}px; height: ${ITEM_SIZE}px;`;
        hover(cell);
        cell.addEventListener("click", () => this._run(item.onClick));
        cells.appendChild(cell);
      }
      if (cells.childElementCount) grid.appendChild(cells);
      if (this._onPlugins) grid.appendChild(this._wideButton(t("toolbarPlugins"), t("toolbarPluginsHint"), this._onPlugins));
      grid.appendChild(this._wideButton(t("toolbarConfig"), t("toolbarConfigHint"), this._onConfig));
    }
    /** A full-width text button under the icons ("Plugins", "Config"). */
    _wideButton(label, hint, onClick) {
      const btn = document.createElement("div");
      btn.textContent = label;
      btn.title = hint;
      btn.style.cssText = `${BUTTON_CSS}
            width: ${COLUMNS * ITEM_SIZE + (COLUMNS - 1) * GAP}px; height: 24px;
            margin-top: ${this._grid.childElementCount ? GAP : 0}px;
            font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px; font-weight: bold;`;
      hover(btn);
      btn.addEventListener("click", () => this._run(onClick));
      return btn;
    }
    /** Below the button, or above it when there is no room; kept inside the viewport. */
    _placeGrid() {
      const b = this._button.getBoundingClientRect();
      const g = this._grid.getBoundingClientRect();
      let top = b.bottom + GAP;
      if (top + g.height > window.innerHeight) top = Math.max(0, b.top - GAP - g.height);
      const left = Math.min(Math.max(0, b.left), Math.max(0, window.innerWidth - g.width));
      this._grid.style.left = `${Math.round(left)}px`;
      this._grid.style.top = `${Math.round(top)}px`;
    }
    _run(fn) {
      this.close();
      try {
        if (fn) fn();
      } catch (err) {
        console.error("[ST] Toolbar: item failed", err);
      }
    }
  };
  function hover(el2) {
    el2.addEventListener("mouseenter", () => {
      el2.style.borderColor = "#9fd4f5";
      el2.style.color = "#b3e5fc";
    });
    el2.addEventListener("mouseleave", () => {
      el2.style.borderColor = "#5f8fb4";
      el2.style.color = ICON_COLOR;
    });
  }

  // lib/plugin-manager.js
  var MENU_HIDDEN_KEY = "menu.hidden";
  var norm = (s) => String(s || "").toLowerCase().replace(/[-_]/g, "");
  var PluginManager = class {
    /**
     * @param {object} config
     * @param {Array<object>} plugins — in /st help and info-page order
     * @param {Function} say — chat line (main.js chatMessage)
     */
    constructor(config, plugins, say4) {
      this.config = config;
      this.plugins = plugins;
      this._say = say4;
    }
    /** Plugins the player gets to see (parked ones are built but not offered). */
    offered() {
      return this.plugins.filter((p) => !p.parked);
    }
    find(name) {
      return this.plugins.find((p) => norm(p.name) === norm(name)) || null;
    }
    isEnabled(plugin) {
      return this.config.get(`${plugin.name}.enabled`, plugin.defaultEnabled !== false);
    }
    /**
     * Start one plugin; a failure is reported and undone.
     * @returns {Promise<boolean>} started
     */
    async start(plugin) {
      try {
        await plugin.start();
        return true;
      } catch (err) {
        console.error(`[ST] ${plugin.name}: failed to start`, err);
        try {
          plugin.stop();
        } catch {
        }
        plugin.running = false;
        this._say(`[ST] ${t("pluginStartFailed", { name: plugin.name, error: err && err.message })}`);
        return false;
      }
    }
    /**
     * Turn a plugin on or off now and remember it; confirms in the chat.
     * A failed start is not stored as enabled.
     * @returns {Promise<boolean>} the plugin's state matches `on`
     */
    async setEnabled(plugin, on) {
      if (on) {
        for (const other of this._excluded(plugin)) {
          if (!other.running && !this.isEnabled(other)) continue;
          await this.setEnabled(other, false);
          this._say(`[ST] ${t("pluginExcludedOff", { off: other.name, on: plugin.name })}`);
        }
        if (!plugin.running && !await this.start(plugin)) return false;
        this.config.set(`${plugin.name}.enabled`, true);
        this._say(`[ST] ${t("pluginEnabledMsg", { name: plugin.name })}`);
        if (plugin.appearsOnSelect) this._say(`[ST] ${t("pluginReselectHint", { name: plugin.name })}`);
        return true;
      }
      this.config.set(`${plugin.name}.enabled`, false);
      if (plugin.running) {
        try {
          plugin.stop();
        } catch (err) {
          console.error(`[ST] ${plugin.name}: failed to stop`, err);
        }
      }
      this._say(`[ST] ${t("pluginDisabledMsg", { name: plugin.name })}`);
      return true;
    }
    /** The plugins named in `plugin.excludes` (both sides should name each other). */
    _excluded(plugin) {
      return (plugin.excludes || []).map((n) => this.find(n)).filter((p) => p && p !== plugin);
    }
    /**
     * At startup, before any plugin starts: two enabled plugins that exclude each
     * other (an old config, or one edited by hand) - the one marked
     * `yieldsOnConflict` is stored off, with a chat line. Nothing is started here.
     * @returns {Array<string>} names turned off
     */
    resolveConflicts() {
      const off = [];
      for (const plugin of this.plugins) {
        if (!plugin.yieldsOnConflict || !this.isEnabled(plugin)) continue;
        const winner = this._excluded(plugin).find((o) => this.isEnabled(o));
        if (!winner) continue;
        this.config.set(`${plugin.name}.enabled`, false);
        off.push(plugin.name);
        this._say(`[ST] ${t("pluginExcludedOff", { off: plugin.name, on: winner.name })}`);
      }
      return off;
    }
    // ─── Which plugins the panel shows ───────────────────────────────
    _hidden() {
      const v = this.config.get(MENU_HIDDEN_KEY, []);
      return Array.isArray(v) ? v : [];
    }
    inMenu(plugin) {
      return !this._hidden().includes(plugin.name);
    }
    setInMenu(plugin, show) {
      const hidden = this._hidden().filter((n) => n !== plugin.name);
      if (!show) hidden.push(plugin.name);
      this.config.set(MENU_HIDDEN_KEY, hidden);
    }
    /** Offered plugins with inMenu() true, in order. */
    menuPlugins() {
      return this.offered().filter((p) => this.inMenu(p));
    }
  };

  // lib/plugin-panel.js
  var SHORT = typeof define_ST_PLUGIN_SHORT_default === "object" && define_ST_PLUGIN_SHORT_default ? define_ST_PLUGIN_SHORT_default : {};
  var PANEL_ID5 = "st-plugin-panel";
  var PANEL_WIDTH = 320;
  var MAX_LIST_HEIGHT = 480;
  var MARGIN = 8;
  var GAP2 = 4;
  var CHROME_HEIGHT = 40;
  function shortText(plugin) {
    const s = SHORT[plugin.name];
    return s && (s[getLanguage()] || s.en) || plugin.description || "";
  }
  function placement(anchor, viewportHeight) {
    const below = viewportHeight - anchor.bottom - GAP2 - MARGIN;
    const above = anchor.top - GAP2 - MARGIN;
    const useBelow = below >= above || below >= MAX_LIST_HEIGHT + CHROME_HEIGHT;
    const room = (useBelow ? below : above) - CHROME_HEIGHT;
    return { below: useBelow, maxHeight: Math.max(80, Math.min(MAX_LIST_HEIGHT, room)) };
  }
  var PluginPanel = class {
    /**
     * @param {import('./plugin-manager.js').PluginManager} manager
     * @param {Function} getAnchor — the toolbar button's DOMRect (or null)
     */
    constructor(manager, getAnchor) {
      this.manager = manager;
      this._getAnchor = getAnchor;
      this._panel = null;
      this._list = null;
      this._title = null;
      this._gear = null;
      this._editing = false;
      this._onDocDown = (e) => {
        if (this._panel && this._panel.contains(e.target)) return;
        this.close();
      };
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      if (!this._panel || !document.body.contains(this._panel)) this._build();
      this._editing = false;
      this._panel.style.display = "block";
      this.render();
      this._place();
      document.addEventListener("mousedown", this._onDocDown, true);
      document.addEventListener("keydown", this._onKeyDown);
    }
    close() {
      document.removeEventListener("mousedown", this._onDocDown, true);
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._panel) this._panel.style.display = "none";
    }
    /** Redraw the rows (after a toggle, or a `/st menu` / `/st plugin` change while open). */
    render() {
      if (!this.isOpen()) return;
      this._title.textContent = t(this._editing ? "pluginPanelEditTitle" : "pluginPanelTitle");
      this._gear.title = t(this._editing ? "pluginPanelDone" : "pluginPanelEdit");
      this._gear.dataset.active = this._editing ? "1" : "";
      this._gear.style.color = this._editing ? "#4fc3f7" : "#999";
      this._list.innerHTML = "";
      if (this._editing) {
        for (const p of this.manager.offered()) this._list.appendChild(this._checkRow(p));
      } else {
        const shown = this.manager.menuPlugins();
        for (const p of shown) this._list.appendChild(this._toggleRow(p));
        if (!shown.length) {
          const empty = document.createElement("div");
          empty.textContent = t("pluginPanelEmpty");
          empty.style.cssText = "padding:8px 2px;color:#999;";
          this._list.appendChild(empty);
        }
      }
    }
    _build() {
      const panel = document.createElement("div");
      panel.id = PANEL_ID5;
      panel.style.cssText = `
            display: none;
            position: fixed;
            z-index: 10001;
            width: ${PANEL_WIDTH}px;
            max-width: calc(100vw - ${2 * MARGIN}px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:center;gap:10px;padding:8px 10px 6px;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;font-weight:bold;";
      const gear = headerButton("\u2699", () => {
        this._editing = !this._editing;
        this.render();
      });
      gear.style.fontSize = "15px";
      const close = headerButton("\u2715", () => this.close());
      close.title = t("close");
      header.append(title, gear, close);
      const list = document.createElement("div");
      list.style.cssText = "overflow-y:auto;padding:2px 6px 6px;";
      panel.append(header, list);
      document.body.appendChild(panel);
      this._panel = panel;
      this._list = list;
      this._title = title;
      this._gear = gear;
    }
    _toggleRow(plugin) {
      const row = rowElement(plugin);
      const sw = switchElement(!!plugin.running);
      sw.title = t(plugin.running ? "pluginPanelTurnOff" : "pluginPanelTurnOn");
      let busy = false;
      sw.addEventListener("click", async () => {
        if (busy) return;
        busy = true;
        sw.style.opacity = "0.5";
        try {
          await this.manager.setEnabled(plugin, !plugin.running);
        } finally {
          this.render();
        }
      });
      row.appendChild(sw);
      return row;
    }
    _checkRow(plugin) {
      const row = rowElement(plugin);
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = this.manager.inMenu(plugin);
      box.title = t("pluginPanelShow");
      box.style.cssText = "flex:none;margin:0;cursor:pointer;";
      box.addEventListener("change", () => this.manager.setInMenu(plugin, box.checked));
      row.insertBefore(box, row.firstChild);
      return row;
    }
    _place() {
      const a = this._getAnchor && this._getAnchor();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (!a) {
        this._list.style.maxHeight = `${MAX_LIST_HEIGHT}px`;
        this._panel.style.left = `${MARGIN}px`;
        this._panel.style.top = `${MARGIN}px`;
        return;
      }
      const { below, maxHeight } = placement(a, vh);
      this._list.style.maxHeight = `${maxHeight}px`;
      const h = this._panel.getBoundingClientRect().height;
      const top = below ? a.bottom + GAP2 : Math.max(MARGIN, a.top - GAP2 - h);
      const left = Math.min(Math.max(MARGIN, a.left), Math.max(MARGIN, vw - PANEL_WIDTH - MARGIN));
      this._panel.style.left = `${Math.round(left)}px`;
      this._panel.style.top = `${Math.round(top)}px`;
    }
  };
  function headerButton(text, onClick) {
    const b = document.createElement("div");
    b.textContent = text;
    b.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
    b.addEventListener("click", onClick);
    b.addEventListener("mouseenter", () => {
      b.style.color = "#fff";
    });
    b.addEventListener("mouseleave", () => {
      b.style.color = b.dataset.active ? "#4fc3f7" : "#999";
    });
    return b;
  }
  function rowElement(plugin) {
    const row = document.createElement("div");
    row.style.cssText = "display:flex;align-items:center;gap:8px;padding:5px 4px;border-bottom:1px solid #2e2e2e;";
    row.title = plugin.description || "";
    const text = document.createElement("div");
    text.style.cssText = "flex:1;min-width:0;line-height:1.3;";
    const name = document.createElement("div");
    name.textContent = plugin.name;
    name.style.cssText = "color:#e0e0e0;";
    const short = document.createElement("div");
    short.textContent = shortText(plugin);
    short.style.cssText = "color:#999;font-size:11px;";
    text.append(name, short);
    row.appendChild(text);
    return row;
  }
  function switchElement(on) {
    const sw = document.createElement("div");
    sw.style.cssText = `
        flex: none; position: relative; box-sizing: border-box;
        width: 30px; height: 16px; border-radius: 8px; cursor: pointer;
        background: ${on ? "#2e7d32" : "#444"};
        border: 1px solid ${on ? "#4caf50" : "#666"};`;
    const knob = document.createElement("div");
    knob.style.cssText = `
        position: absolute; top: 1px; left: ${on ? 15 : 1}px;
        width: 12px; height: 12px; border-radius: 50%;
        background: ${on ? "#c8e6c9" : "#aaa"};`;
    sw.appendChild(knob);
    return sw;
  }

  // lib/city-util.js
  function getMainCity() {
    let main = null;
    const allCities = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities();
    for (const city of Object.values(allCities.d)) {
      if (!main || main.get_LvlOffense() < city.get_LvlOffense()) {
        main = city;
      }
    }
    return main;
  }
  function getObjectsNearCity(city) {
    const cx = city.get_PosX();
    const cy = city.get_PosY();
    const maxDist = ClientLib.Data.MainData.GetInstance().get_Server().get_MaxAttackDistance();
    const world = ClientLib.Data.MainData.GetInstance().get_World();
    const output = /* @__PURE__ */ new Map();
    for (let dy = -maxDist; dy < maxDist; dy++) {
      for (let dx = -maxDist; dx < maxDist; dx++) {
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist >= maxDist) continue;
        const x = cx + dx;
        const y = cy + dy;
        const obj = world.GetObjectFromPosition(x, y);
        if (!obj) continue;
        if (typeof obj.$Id === "undefined") continue;
        const key = x * 1e5 + y;
        if (!output.has(key)) {
          output.set(key, { id: obj.$Id, object: obj, x, y, distance: dist });
        }
      }
    }
    return output;
  }
  function getAllNearbyObjects() {
    const allCities = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities();
    const combined = /* @__PURE__ */ new Map();
    for (const city of Object.values(allCities.d)) {
      const nearby = getObjectsNearCity(city);
      for (const [key, obj] of nearby) {
        if (!combined.has(key)) combined.set(key, obj);
      }
    }
    return Array.from(combined.values());
  }
  var CITY_CHECK_MS = 20;
  var CITY_POLL_MIN_GAP_MS = 70;
  var CITY_LOAD_TIMEOUT_MS = 2e3;
  async function waitForCity(cityId, timeoutMs = CITY_LOAD_TIMEOUT_MS) {
    const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
    const start = Date.now();
    let lastPoll = -Infinity;
    for (; ; ) {
      const city = cities2.GetCity(cityId);
      if (city && !city.get_IsGhostMode() && city.GetBuildingsConditionInPercent() > 0) {
        return city;
      }
      const now = Date.now();
      if (now - start >= timeoutMs) return null;
      if (now - lastPoll >= CITY_POLL_MIN_GAP_MS) {
        lastPoll = now;
        try {
          const comm = ClientLib.Net.CommunicationManager.GetInstance();
          if (typeof comm.$Poll === "function") comm.$Poll();
        } catch {
        }
      }
      await new Promise((r) => setTimeout(r, CITY_CHECK_MS));
    }
  }

  // lib/camp-types.js
  var REPORT_CAMP_TYPES = Object.freeze({ 1: "camp", 2: "camp", 3: "outpost", 4: "base", 10: "infected" });
  var MAP_CAMP_TYPES = Object.freeze({ 1: "camp", 2: "camp", 3: "outpost", 4: "base", 7: "infected" });

  // lib/repop.js
  var TUNNEL_RADIUS = 10;
  var TIME_BEFORE_MS = 10 * 1e3;
  var TIME_AFTER_MS = 2 * 1e3;
  var TARGET_MAX_MS = 3 * 60 * 1e3;
  var RETRY_MS = [8, 20, 45, 90, 150, 210].map((s) => s * 1e3);
  var MAX_PENDING = 20;
  var ANSWER_MAX_AGE_MS = 5e3;
  var NAMES_MAX = 50;
  var RECENT_MS = 10 * 60 * 1e3;
  function candidates(spawn, destroyed, offset, sectorOf2) {
    const sector = sectorOf2(spawn.x, spawn.y) ?? null;
    const found = [];
    for (const d of destroyed) {
      if (d.targetType !== spawn.type) continue;
      const delta = spawn.at + offset - d.timestamp;
      const dist = Math.hypot(d.targetX - spawn.x, d.targetY - spawn.y);
      let rank = null;
      if (Math.abs(delta) <= TARGET_MAX_MS && spawn.gone.some((g) => isTarget(g, d))) rank = 0;
      else if (delta <= TIME_BEFORE_MS && delta >= -TIME_AFTER_MS) {
        if (dist <= TUNNEL_RADIUS) rank = 1;
        else if (sector !== null && sectorOf2(d.targetX, d.targetY) === sector) rank = 2;
      }
      if (rank !== null) found.push({ d, rank, delta, dist });
    }
    return found;
  }
  var isTarget = (g, d) => g.type === d.targetType && (d.targetId ? d.targetId === g.id : d.targetX === g.x && d.targetY === g.y);
  function matchRepop(spawn, destroyed, { offset = 0, sectorOf: sectorOf2 = () => null, last = false, others = [] } = {}) {
    if (!spawn.type) return null;
    const mine = candidates(spawn, destroyed, offset, sectorOf2);
    const everyone = new Set(mine.map((c) => c.d.playerName));
    if (!everyone.size || everyone.size > 2) return null;
    const rivals = others.filter((o) => o.id !== spawn.id && o.type === spawn.type);
    const pairs = [
      ...mine.map((c) => ({ ...c, s: spawn })),
      ...rivals.flatMap((s) => candidates(s, destroyed, offset, sectorOf2).map((c) => ({ ...c, s })))
    ].sort((a, b) => a.rank - b.rank || a.dist - b.dist || Math.abs(a.delta) - Math.abs(b.delta) || a.s.id - b.s.id);
    const owner = /* @__PURE__ */ new Map();
    const served = /* @__PURE__ */ new Set();
    for (const { d, s } of pairs) {
      if (owner.has(d) || served.has(s)) continue;
      owner.set(d, s);
      served.add(s);
    }
    for (const { d, s } of pairs) if (!owner.has(d)) owner.set(d, s);
    const own = pairs.filter((p) => p.s === spawn && owner.get(p.d) === spawn);
    if (!own.length) return null;
    const best = own[0];
    if (best.rank === 2 && !last) return null;
    const contested = pairs.some((p) => p.s !== spawn && owner.get(p.d) === spawn);
    const explained = spawn.gone.filter((g) => g.type === spawn.type).every((g) => mine.some((c) => c.rank === 0 && isTarget(g, c.d)));
    return {
      names: [...new Set(own.map((p) => p.d.playerName))],
      sure: everyone.size === 1 && best.rank === 0 && explained && !contested,
      by: ["target", "tunnel", "sector"][best.rank],
      deltaMs: Math.round(best.delta)
    };
  }
  function missReason(spawn, destroyed, offset = 0) {
    if (destroyed.length && destroyed.every((d) => !d.targetType)) return "the server sends no target type (older than 5.59.2)";
    const near = destroyed.filter((d) => d.targetType === spawn.type).map((d) => ({ d, delta: spawn.at + offset - d.timestamp })).sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta)).slice(0, 3);
    if (!near.length) return `no destroyed ${spawn.type} reported in the last 15 minutes`;
    return "nearest reports: " + near.map(({ d, delta }) => `${d.targetX}:${d.targetY} by ${d.playerName}, spawn seen ${(delta / 1e3).toFixed(1)} s after the report time, ${Math.hypot(d.targetX - spawn.x, d.targetY - spawn.y).toFixed(1)} fields away`).join("; ");
  }
  function repopText(hit) {
    if (!hit) return "";
    return hit.sure ? hit.names[0] : hit.names.map((n) => `${n}?`).join(" / ");
  }
  var RepopNames = class {
    /**
     * @param {{api, say: (html: string) => void, worldId: () => ?number,
     *          sectorOf?: (x, y) => ?number, chatRoot?: () => ?Element}} deps
     */
    constructor({ api, say: say4, worldId: worldId4, sectorOf: sectorOf2, chatRoot = gameChatRoot }) {
      this.api = api;
      this.say = say4;
      this.worldId = worldId4;
      this.sectorOf = sectorOf2;
      this.chatRoot = chatRoot;
      this._timers = /* @__PURE__ */ new Map();
      this._names = /* @__PURE__ */ new Map();
      this._recent = [];
      this._observer = null;
      this._asking = null;
      this._answer = null;
    }
    /** Show the spawn line; the name follows when it is known. */
    announce(spawn, html) {
      this._recent = this._recent.filter((s) => spawn.at - s.at <= RECENT_MS).concat(spawn);
      if (!spawn.type || !this.api || !this.api.isConfigured || this._timers.size >= MAX_PENDING) {
        this.say(html);
        return;
      }
      const key = String(spawn.id);
      this.say(`${html}<span data-st-repop="${escapeHtml(key)}"></span>`);
      this._schedule(key, { ...spawn, inChat: this._spans(key).length > 0 }, html, 0);
    }
    stop() {
      for (const timer of this._timers.values()) clearTimeout(timer);
      this._timers.clear();
      this._names.clear();
      this._recent = [];
      if (this._observer) this._observer.disconnect();
      this._observer = null;
    }
    _schedule(key, spawn, html, n) {
      const wait2 = Math.max(0, spawn.at + RETRY_MS[n] - Date.now());
      this._timers.set(key, setTimeout(() => this._try(key, spawn, html, n), wait2));
    }
    async _try(key, spawn, html, n) {
      const timer = this._timers.get(key);
      const last = n === RETRY_MS.length - 1;
      const res = await this._ask();
      if (this._timers.get(key) !== timer) return;
      if (res) {
        const hit = matchRepop(spawn, res.destroyed, { offset: res.offset, sectorOf: this.sectorOf, last, others: this._recent });
        const text2 = repopText(hit);
        if (text2 !== (this._names.get(key) || "")) {
          console.log(`[ST] CampTracker: repop at ${spawn.x}:${spawn.y} by ${text2 || "nobody after all (too many candidates, or a better match for another spawn)"}` + (hit ? ` (${hit.by}, spawn seen ${(hit.deltaMs / 1e3).toFixed(1)} s after the report time)` : ""));
          this._show(key, text2);
        }
      }
      if (!last) {
        this._schedule(key, spawn, html, n + 1);
        return;
      }
      this._timers.delete(key);
      if (!this._names.get(key)) {
        console.log(`[ST] CampTracker: no name for the ${spawn.type} at ${spawn.x}:${spawn.y} \u2014 ` + (res ? missReason(spawn, res.destroyed, res.offset) : "no usable answer from the server"));
      }
      const text = this._names.get(key);
      if (text && !spawn.inChat && !this._spans(key).length) this.say(`${html} \u2014 ${escapeHtml(text)}`);
    }
    /** {destroyed, offset} from the server, one request at a time; null = no answer or an older server. */
    _ask() {
      if (this._asking) return this._asking;
      if (this._answer && Date.now() - this._answer.at < ANSWER_MAX_AGE_MS) return Promise.resolve(this._answer.res);
      const wid = this.worldId();
      if (!wid) return Promise.resolve(null);
      const t0 = Date.now();
      this._asking = Promise.resolve(this.api.request("GET", `/api/attacks/alliance?worldId=${wid}&destroyed=1`)).then((res) => res && Array.isArray(res.destroyed) && Number.isFinite(res.serverTime) ? { destroyed: res.destroyed, offset: res.serverTime - (t0 + Date.now()) / 2 } : null).catch(() => null).then((res) => {
        this._answer = { at: Date.now(), res };
        return res;
      }).finally(() => {
        this._asking = null;
      });
      return this._asking;
    }
    _show(key, text) {
      this._names.set(key, text);
      if (this._names.size > NAMES_MAX) this._names.delete(this._names.keys().next().value);
      this.fill();
      this._observe();
    }
    _spans(key) {
      const root = this.chatRoot();
      if (!root) return [];
      return [...root.querySelectorAll("[data-st-repop]")].filter((el2) => key === void 0 || el2.getAttribute("data-st-repop") === key);
    }
    /** Put every known text in its span. Only changes what differs, so the observer does not loop. */
    fill() {
      for (const el2 of this._spans()) {
        const text = this._names.get(el2.getAttribute("data-st-repop"));
        if (text === void 0) continue;
        const want = text && ` \u2014 ${text}`;
        if (el2.textContent !== want) el2.textContent = want;
      }
    }
    _observe() {
      const root = this.chatRoot();
      if (this._observer || !root || typeof MutationObserver === "undefined") return;
      this._observer = new MutationObserver(() => this.fill());
      this._observer.observe(root, { childList: true, subtree: true });
    }
  };
  function gameChatRoot() {
    try {
      return qx.core.Init.getApplication().getChat().getContentElement().getDomElement();
    } catch {
      return null;
    }
  }

  // lib/map-overlay.js
  function isWorldMapVisible() {
    try {
      const vis = ClientLib.Vis.VisMain.GetInstance();
      return vis.get_Mode() === ClientLib.Vis.Mode.Region;
    } catch {
      return false;
    }
  }
  function cellToScreen(x, y, fx = 0.5, fy = 0.5) {
    const visMain = ClientLib.Vis.VisMain.GetInstance();
    const region = visMain.get_Region();
    return {
      left: visMain.ScreenPosFromWorldPosX((x + fx) * region.get_GridWidth()),
      top: visMain.ScreenPosFromWorldPosY((y + fy) * region.get_GridHeight())
    };
  }
  function viewSize() {
    const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
    return { width: region.get_ViewWidth(), height: region.get_ViewHeight() };
  }
  function visibleCellRange(margin = 1, maxCells = 80) {
    const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
    const gw = region.get_GridWidth();
    const gh = region.get_GridHeight();
    const zoom = region.get_ZoomFactor() || 1;
    const x0 = region.get_PosX() / gw;
    const y0 = region.get_PosY() / gh;
    const w = Math.min(region.get_ViewWidth() / zoom / gw, maxCells);
    const h = Math.min(region.get_ViewHeight() / zoom / gh, maxCells);
    return {
      minX: Math.floor(x0) - margin,
      minY: Math.floor(y0) - margin,
      maxX: Math.ceil(x0 + w) + margin,
      maxY: Math.ceil(y0 + h) + margin
    };
  }
  function addToMap(el2) {
    try {
      const canvas = document.querySelector("canvas");
      if (canvas && canvas.parentElement && el2.parentElement !== canvas.parentElement) {
        canvas.parentElement.appendChild(el2);
      }
    } catch {
    }
  }
  function attachMapEvents(owner, onMove, onData) {
    const events = [];
    const attach = (source, name, type, cb) => {
      try {
        webfrontend.phe.cnc.Util.attachNetEvent(source, name, type, owner, cb);
        events.push({ source, name, type, cb });
      } catch {
      }
    };
    const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
    attach(region, "PositionChange", ClientLib.Vis.PositionChange, onMove);
    attach(region, "ZoomFactorChange", ClientLib.Vis.ZoomFactorChange, onMove);
    attach(region, "SectorUpdated", ClientLib.Vis.Region.SectorUpdated, onData);
    attach(ClientLib.Data.MainData.GetInstance().get_Cities(), "Change", ClientLib.Data.CitiesChange, onData);
    return events;
  }
  function detachMapEvents(owner, events) {
    for (const ev of events) {
      try {
        webfrontend.phe.cnc.Util.detachNetEvent(ev.source, ev.name, ev.type, owner, ev.cb);
      } catch {
      }
    }
  }
  function cityObjectType() {
    try {
      const t2 = ClientLib.Data.WorldSector.ObjectType.City;
      if (typeof t2 === "number") return t2;
    } catch {
    }
    return 1;
  }

  // lib/poi-util.js
  var POI_KEYS = {
    TiberiumBonus: "tib",
    CrystalBonus: "cry",
    PowerBonus: "pow",
    InfanteryBonus: "inf",
    VehicleBonus: "veh",
    AirBonus: "air",
    DefenseBonus: "def"
  };
  var KEY_ORDER = ["tib", "cry", "pow", "inf", "veh", "air", "def"];
  var RESOURCE_KEYS = /* @__PURE__ */ new Set(["tib", "cry", "pow"]);
  var BONUS_GETTERS = {
    tib: "get_POITiberiumBonus",
    cry: "get_POICrystalBonus",
    pow: "get_POIPowerBonus",
    inf: "get_POIInfantryBonus",
    veh: "get_POIVehicleBonus",
    air: "get_POIAirBonus",
    def: "get_POIDefenseBonus"
  };
  var SECTOR_FALLBACK = ["S", "SW", "W", "NW", "N", "NE", "E", "SE"];
  var SECTOR_TR = ["south", "southwest", "west", "northwest", "north", "northeast", "east", "southeast"];
  function fmtNumber(n) {
    n = Number(n) || 0;
    const a = Math.abs(n);
    if (a >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, "") + "G";
    if (a >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
    if (a >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
    return String(Math.round(n * 10) / 10);
  }
  function fmtBonus(key, value, sign = false) {
    const s = sign && value > 0 ? "+" : "";
    return RESOURCE_KEYS.has(key) ? `${s}${fmtNumber(value)}/h` : `${s}${fmtNumber(value)}%`;
  }
  function poiKey(poiType) {
    try {
      const e = ClientLib.Base.EPOIType;
      for (const name of Object.keys(POI_KEYS)) if (e[name] === poiType) return POI_KEYS[name];
    } catch {
    }
    return null;
  }
  function sectorNo(x, y, worldWidth, worldHeight, count) {
    const dx = x - Math.floor(worldWidth / 2);
    const dy = y - Math.floor(worldHeight / 2);
    const turn = Math.atan2(-dx, dy) / (2 * Math.PI);
    const slice = Math.round(turn * count);
    return (slice % count + count) % count;
  }
  function worldGeometry() {
    try {
      const s = ClientLib.Data.MainData.GetInstance().get_Server();
      const g = { width: s.get_WorldWidth(), height: s.get_WorldHeight(), count: s.get_SectorCount() };
      return g.width > 0 && g.height > 0 && g.count > 0 ? g : null;
    } catch {
      return null;
    }
  }
  function sectorAbbr(i) {
    try {
      const name = SECTOR_TR[i];
      const text = name ? String(qx.core.Init.getApplication().tr(`tnf:${name} abbr`)) : "";
      if (text && !text.startsWith("tnf:")) return text;
    } catch {
    }
    return SECTOR_FALLBACK[i] || String(i);
  }
  function ownAlliance() {
    try {
      const a = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (!a || typeof a.get_Exists === "function" && !a.get_Exists()) return null;
      const id = Number(a.get_Id());
      return id > 0 ? { id, name: String(a.get_Name() || "") } : null;
    } catch {
      return null;
    }
  }
  function allianceBonuses() {
    try {
      const a = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (!ownAlliance()) return null;
      let ranks = [];
      try {
        ranks = a.get_POIRankScore() || [];
      } catch {
      }
      let begin = 0;
      try {
        begin = ClientLib.Base.EPOIType.RankedTypeBegin;
      } catch {
      }
      const out = [];
      for (const [name, key] of Object.entries(POI_KEYS)) {
        let value = 0;
        try {
          value = Number(a[BONUS_GETTERS[key]]()) || 0;
        } catch {
        }
        let rs = null;
        try {
          rs = ranks[ClientLib.Base.EPOIType[name] - begin] || null;
        } catch {
        }
        out.push({ key, value, rank: rs ? rs.r : null, score: rs ? rs.s : null });
      }
      return out;
    } catch {
      return null;
    }
  }
  function ownedPois() {
    try {
      const a = ClientLib.Data.MainData.GetInstance().get_Alliance();
      if (!ownAlliance()) return [];
      return (a.get_OwnedPOIs() || []).map((p) => ({ x: Number(p.x), y: Number(p.y), level: Number(p.l), worldType: p.t }));
    } catch {
      return [];
    }
  }
  function poiObjectType() {
    try {
      const v = ClientLib.Data.WorldSector.ObjectType.PointOfInterest;
      if (typeof v === "number") return v;
    } catch {
    }
    return 4;
  }
  function poiFromVisObject(obj) {
    try {
      if (!obj) return null;
      const visType = ClientLib.Vis.VisObject.EObjectType.RegionPointOfInterest;
      if (typeof obj.get_VisObjectType === "function" && obj.get_VisObjectType() !== visType) return null;
      const worldType = obj.get_Type();
      let tunnel;
      try {
        tunnel = ClientLib.Data.WorldSector.WorldObjectPointOfInterest.EPOIType.TunnelExit;
      } catch {
        tunnel = void 0;
      }
      if (tunnel !== void 0 && worldType === tunnel) return null;
      const poiType = ClientLib.Base.PointOfInterestTypes.GetPOITypeFromWorldPOIType(worldType);
      const key = poiKey(poiType);
      if (!key) return null;
      return {
        key,
        poiType,
        level: Number(obj.get_Level()),
        ownerId: Number(obj.get_OwnerAllianceId()) || 0,
        ownerName: String(typeof obj.get_OwnerAllianceName === "function" && obj.get_OwnerAllianceName() || "")
      };
    } catch {
      return null;
    }
  }
  function visiblePois() {
    const md = ClientLib.Data.MainData.GetInstance();
    const world = md.get_World();
    const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
    const gw = region.get_GridWidth();
    const gh = region.get_GridHeight();
    const type = poiObjectType();
    const range = visibleCellRange();
    const out = [];
    for (let y = range.minY; y <= range.maxY; y++) {
      for (let x = range.minX; x <= range.maxX; x++) {
        try {
          const w = world.GetObjectFromPosition(x, y);
          if (!w || w.Type !== type) continue;
          const poi = poiFromVisObject(region.GetObjectFromPosition(x * gw, y * gh));
          if (poi) out.push({ x, y, ...poi });
        } catch {
        }
      }
    }
    return out;
  }
  function poiScore(level2) {
    try {
      return Number(ClientLib.Base.PointOfInterestTypes.GetScoreByLevel(level2)) || 0;
    } catch {
      return 0;
    }
  }
  function realPoiDelta(ctx, total) {
    const { own, ownerIsAlliance, poiScore: ps, rank, score, nextScore, prevScore } = ctx;
    const current = total(rank, score);
    if (own) {
      if (prevScore <= 0 || score - ps >= prevScore) return { kind: "loss", value: current - total(rank, score - ps) };
      return { kind: "loss", value: null };
    }
    if (!score) return { kind: "gain", value: null };
    if (nextScore <= 0 || rank <= 1) return { kind: "gain", value: total(rank, score + ps) - current };
    if (ownerIsAlliance) return { kind: "gain", value: null };
    if (score + ps > nextScore) return { kind: "gain", value: null };
    if (score + ps < nextScore) return { kind: "gain", value: total(rank, score + ps) - current };
    return { kind: "gain", value: total(rank - 1, score + ps) - current };
  }
  function rankedPoiDelta(ctx, rows, total) {
    let others = rows.map((r) => ({ a: r.a, pois: Number(r.pois) || 0 }));
    const isGain = !ctx.own;
    if (isGain && ctx.poiOwnerId) {
      const owner = others.find((r) => r.a === ctx.poiOwnerId);
      if (owner) {
        owner.pois -= ctx.poiScore;
        others.sort((a, b) => b.pois - a.pois);
      }
    }
    const newScore = ctx.score + (isGain ? ctx.poiScore : -ctx.poiScore);
    let i = 0;
    while (i < others.length && others[i].pois > newScore) i++;
    const current = total(ctx.rank, ctx.score);
    const next = total(i + 1, newScore);
    return { kind: isGain ? "gain" : "loss", value: isGain ? next - current : current - next };
  }
  function poiDeltaContext(poiType, poiOwnerId, ownId, poiScoreValue) {
    try {
      const md = ClientLib.Data.MainData.GetInstance();
      const rs = md.get_Alliance().get_POIRankScore()[poiType - ClientLib.Base.EPOIType.RankedTypeBegin];
      if (!rs) return null;
      const factor = md.get_Server().get_POIGlobalBonusFactor();
      const util = ClientLib.Base.PointOfInterestTypes;
      let noAlliance = 0;
      try {
        noAlliance = webfrontend.gui.widgets.AllianceLabel.ESpecialNoAllianceName;
      } catch {
      }
      return {
        own: poiOwnerId === ownId,
        ownerIsAlliance: !!poiOwnerId && poiOwnerId !== noAlliance,
        poiScore: poiScoreValue,
        rank: rs.r,
        score: rs.s,
        nextScore: rs.ns,
        prevScore: rs.ps,
        total: (rank, s) => util.GetTotalBonusByType(poiType, rank, s, factor)
      };
    } catch {
      return null;
    }
  }
  var RANKING_CACHE_MS = 10 * 60 * 1e3;
  var RANKING_RETRY_MS = 30 * 1e3;
  var rankingCache = {};
  var rankingInflight = {};
  function fetchPoiRanking(poiType, ownId, done) {
    const hit = rankingCache[poiType];
    if (hit && hit.expire >= Date.now()) {
      done(hit.rows);
      return true;
    }
    const busy = rankingInflight[poiType];
    if (busy && Date.now() - busy.since < RANKING_RETRY_MS) {
      busy.waiting.push(done);
      return true;
    }
    rankingInflight[poiType] = { since: Date.now(), waiting: [done] };
    try {
      const R = ClientLib.Data.Ranking;
      const E = ClientLib.Base.EPOIType;
      const rankingType = {
        [E.TiberiumBonus]: R.ERankingType.BonusTiberium,
        [E.CrystalBonus]: R.ERankingType.BonusCrystal,
        [E.PowerBonus]: R.ERankingType.BonusPower,
        [E.InfanteryBonus]: R.ERankingType.BonusInfantry,
        [E.VehicleBonus]: R.ERankingType.BonusVehicles,
        [E.AirBonus]: R.ERankingType.BonusAircraft,
        [E.DefenseBonus]: R.ERankingType.BonusDefense
      }[poiType];
      const sortColumn = {
        [R.ERankingType.BonusTiberium]: R.ESortColumn.TiberiumScore,
        [R.ERankingType.BonusCrystal]: R.ESortColumn.CrystalScore,
        [R.ERankingType.BonusPower]: R.ESortColumn.PowerScore,
        [R.ERankingType.BonusInfantry]: R.ESortColumn.InfantryScore,
        [R.ERankingType.BonusVehicles]: R.ESortColumn.VehicleScore,
        [R.ERankingType.BonusAircraft]: R.ESortColumn.AircraftScore,
        [R.ERankingType.BonusDefense]: R.ESortColumn.DefenseScore
      }[rankingType];
      const lastIndex = Object.keys(ClientLib.Res.ResMain.GetInstance().GetGamedata().poibmbr).length;
      ClientLib.Net.CommunicationManager.GetInstance().SendSimpleCommand("RankingGetData", {
        firstIndex: 0,
        lastIndex,
        view: R.EViewType.Alliance,
        rankingType,
        sortColumn,
        ascending: true
      }, webfrontend.phe.cnc.Util.createEventDelegate(ClientLib.Net.CommandResult, null, (ctx, data) => {
        const waiting = rankingInflight[poiType] ? rankingInflight[poiType].waiting : [];
        delete rankingInflight[poiType];
        if (!data || !Array.isArray(data.a)) return;
        const rows = data.a.filter((r) => r.a !== ownId).map((r) => ({ a: r.a, pois: r.pois || 0 }));
        rankingCache[poiType] = { expire: Date.now() + RANKING_CACHE_MS, rows };
        for (const fn of waiting) fn(rows);
      }), null);
      return true;
    } catch {
      delete rankingInflight[poiType];
      return false;
    }
  }
  function sectorSummary(pois, ownId, geo) {
    const out = [];
    for (let i = 0; i < geo.count; i++) out.push({ sector: i, own: 0, enemy: 0, free: 0, status: "none" });
    for (const p of pois) {
      const s = out[sectorNo(p.x, p.y, geo.width, geo.height, geo.count)];
      if (!s) continue;
      if (!p.ownerId) s.free++;
      else if (ownId && p.ownerId === ownId) s.own++;
      else s.enemy++;
    }
    for (const s of out) {
      if (s.own > 0 && s.own >= s.enemy) s.status = "own";
      else if (s.enemy > 0) s.status = "enemy";
    }
    return out;
  }

  // plugins/camp-tracker.js
  var DEFAULTS = {
    size: 24,
    font: "Iosevka Term",
    fontsize: 20,
    offense: -1,
    count: 10,
    alert: true
  };
  var CampTracker = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descCampTracker");
    }
    constructor(config, cli, api = null) {
      this.name = "CampTracker";
      this.config = config;
      this.running = false;
      this.markers = /* @__PURE__ */ new Map();
      this._firstUpdate = true;
      this._updateTimer = null;
      this._lastStep = -1;
      this._events = [];
      this._live = null;
      this._gone = [];
      this._repop = new RepopNames({ api, say: chatMessage, worldId, sectorOf });
      this.onTargetGone = null;
      this._onRegionChange = () => this._updatePositions();
      this._onSectorUpdate = () => this._scheduleUpdate();
      this._onCitiesChange = () => this._scheduleUpdate();
    }
    async start() {
      this.running = true;
      try {
        const rc = ClientLib.Vis.Region.RegionNPCBase.prototype;
        if (rc.get_BaseLevelFloat && !rc._st_patched_baselevel) {
          rc.get_BaseLevel = rc.get_BaseLevelFloat;
          rc._st_patched_baselevel = true;
        }
      } catch {
      }
      try {
        const rc2 = ClientLib.Vis.Region.RegionNPCCamp.prototype;
        if (rc2.get_BaseLevelFloat && !rc2._st_patched_baselevel) {
          rc2.get_BaseLevel = rc2.get_BaseLevelFloat;
          rc2._st_patched_baselevel = true;
        }
      } catch {
      }
      const visMain = ClientLib.Vis.VisMain.GetInstance();
      const region = visMain.get_Region();
      const md = ClientLib.Data.MainData.GetInstance();
      this._attachEvent(region, "PositionChange", ClientLib.Vis.PositionChange, this._onRegionChange);
      this._attachEvent(region, "ZoomFactorChange", ClientLib.Vis.ZoomFactorChange, this._onRegionChange);
      this._attachEvent(region, "SectorUpdated", ClientLib.Vis.Region.SectorUpdated, this._onSectorUpdate);
      this._attachEvent(md.get_Cities(), "Change", ClientLib.Data.CitiesChange, this._onCitiesChange);
      this._doUpdate();
      console.log("[ST] CampTracker: started");
    }
    stop() {
      this.running = false;
      for (const ev of this._events) {
        try {
          webfrontend.phe.cnc.Util.detachNetEvent(ev.source, ev.name, ev.type, this, ev.cb);
        } catch {
        }
      }
      this._events = [];
      for (const [, marker] of this.markers) {
        marker.el.remove();
      }
      this.markers.clear();
      this._firstUpdate = true;
      this._live = null;
      this._gone = [];
      this._repop.stop();
      if (this._updateTimer) {
        cancelAnimationFrame(this._updateTimer);
        this._updateTimer = null;
      }
    }
    /** Get a config value with default fallback. */
    _cfg(key) {
      return this.config.get(`camptracker.${key}`, DEFAULTS[key]);
    }
    /** Attach a ClientLib event and track for cleanup. */
    _attachEvent(source, name, type, cb) {
      this._events.push({ source, name, type, cb });
      webfrontend.phe.cnc.Util.attachNetEvent(source, name, type, this, cb);
    }
    /** Schedule an update on next animation frame (debounced). */
    _scheduleUpdate() {
      if (this._updateTimer) return;
      const serverStep = ClientLib.Data.MainData.GetInstance().get_Time().GetServerStep();
      if (serverStep === this._lastStep) return;
      this._lastStep = serverStep;
      this._updateTimer = requestAnimationFrame(() => {
        this._updateTimer = null;
        this._doUpdate();
      });
    }
    /** Main update: find camps, manage markers, alert on new spawns. */
    _doUpdate() {
      const mainCity = getMainCity();
      if (!mainCity) return;
      const offLevel = parseInt(mainCity.get_LvlOffense());
      const minLevel = offLevel + this._cfg("offense");
      const maxCount = this._cfg("count");
      const alertEnabled = this._cfg("alert");
      const nearby = getObjectsNearCity(mainCity);
      this._trackGone(nearby, Date.now());
      const camps = [];
      for (const entry of nearby.values()) {
        const obj = entry.object;
        if (typeof obj.$CampType === "undefined") continue;
        if (obj.$CampType === 0) continue;
        if (typeof obj.$Level !== "undefined" && obj.$Level < minLevel) continue;
        camps.push({ ...entry, campType: obj.$CampType, level: obj.$Level });
      }
      const newest = camps.sort((a, b) => b.id - a.id).slice(0, maxCount);
      const keepIds = /* @__PURE__ */ new Set();
      newest.forEach((camp, index) => {
        keepIds.add(camp.id);
        const existing = this.markers.get(camp.id);
        if (existing) {
          existing.index = index;
          existing.x = camp.x;
          existing.y = camp.y;
        } else {
          this._addMarker(camp.id, camp.x, camp.y, index);
          if (!this._firstUpdate && alertEnabled && index === 0) {
            const type = t(campTypeKey(camp.campType));
            const time = (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour12: false });
            const cx = Math.round(camp.x);
            const cy = Math.round(camp.y);
            const coord = `<a style="color:${webfrontend.gui.util.BBCode.clrLink};cursor:pointer;" onClick="webfrontend.gui.UtilView.centerCoordinatesOnRegionViewWindow(${cx},${cy});">${cx}:${cy}</a>`;
            this._repop.announce(
              { id: camp.id, type: MAP_CAMP_TYPES[camp.campType] || null, x: cx, y: cy, at: Date.now(), gone: this._gone.slice() },
              `[ST] ${t("campSpawned", { time, level: camp.level || "?", type, coord })}`
            );
          }
        }
      });
      this._firstUpdate = false;
      for (const [cityId, marker] of this.markers) {
        if (!keepIds.has(cityId)) {
          marker.el.remove();
          this.markers.delete(cityId);
        }
      }
      this._updatePositions();
    }
    /** Remember which targets vanished since the last update (destroyed, or another object on that cell). */
    _trackGone(nearby, now) {
      const live = /* @__PURE__ */ new Map();
      for (const [key, { id, object: o, x, y }] of nearby) {
        if (o.Type === 2) live.set(key, { id, type: "base", x, y });
        else if (o.Type === 3 && o.$CampType !== 0) live.set(key, { id, type: MAP_CAMP_TYPES[o.$CampType] || null, x, y });
      }
      const gone = [];
      if (this._live) {
        for (const [key, was] of this._live) {
          const is = live.get(key);
          if (!is || is.id !== was.id) gone.push({ ...was, at: now });
        }
      }
      this._live = live;
      this._gone = this._gone.filter((g) => now - g.at <= TIME_BEFORE_MS).concat(gone);
      if (gone.length && this.onTargetGone) this.onTargetGone();
    }
    /** Create a marker DOM element and track it. */
    _addMarker(cityId, x, y, index) {
      const el2 = document.createElement("div");
      el2.title = t("markerTitle", { id: cityId });
      this._applyStyle(el2);
      this.markers.set(cityId, { el: el2, x, y, index });
      this._updateElement(el2, x, y, index);
      this._addToDom(el2);
    }
    /** Apply CSS styling to a marker element. */
    _applyStyle(el2) {
      const size = this._cfg("size");
      Object.assign(el2.style, {
        position: "absolute",
        pointerEvents: "none",
        fontFamily: this._cfg("font"),
        fontWeight: "bold",
        fontSize: this._cfg("fontsize") + "px",
        zIndex: "10",
        borderRadius: "50%",
        width: size + "px",
        height: size + "px",
        padding: "2px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        border: "2px solid rgba(0,0,0,0.87)"
      });
    }
    /** Update a single marker element's position and label. */
    _updateElement(el2, x, y, index) {
      const visMain = ClientLib.Vis.VisMain.GetInstance();
      const region = visMain.get_Region();
      const gw = region.get_GridWidth();
      const gh = region.get_GridHeight();
      const screenTop = visMain.ScreenPosFromWorldPosY((y + 0.1) * gh);
      const screenLeft = visMain.ScreenPosFromWorldPosX((x + 0.1) * gw);
      const viewH = region.get_ViewHeight();
      const viewW = region.get_ViewWidth();
      if (screenTop < 0 || screenLeft < 0 || screenTop > viewH || screenLeft > viewW) {
        if (el2.parentElement) el2.remove();
        return;
      }
      el2.style.top = screenTop + "px";
      el2.style.left = screenLeft + "px";
      if (el2.getAttribute("st-idx") !== String(index)) {
        el2.innerHTML = "#" + (index + 1);
        el2.style.backgroundColor = index < 3 ? "rgba(0,240,0,0.9)" : "rgba(200,240,0,0.9)";
        el2.setAttribute("st-idx", String(index));
      }
      if (!el2.parentElement) this._addToDom(el2);
    }
    /** Update positions of all markers (called on scroll/zoom). */
    _updatePositions() {
      for (const [, { el: el2, x, y, index }] of this.markers) {
        this._updateElement(el2, x, y, index);
      }
    }
    /** Append a marker to the game's canvas parent. */
    _addToDom(el2) {
      try {
        const canvas = document.querySelector("canvas");
        if (canvas && canvas.parentElement) {
          canvas.parentElement.appendChild(el2);
        }
      } catch {
      }
    }
  };
  function worldId() {
    try {
      return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId()) || null;
    } catch {
      return null;
    }
  }
  function sectorOf(x, y) {
    const g = worldGeometry();
    return g ? sectorNo(x, y, g.width, g.height, g.count) : null;
  }
  function campTypeKey(campType) {
    const type = MAP_CAMP_TYPES[campType];
    if (type === "camp") return "campTypeCamp";
    if (type === "infected") return "campTypeInfected";
    return "campTypeOutpost";
  }

  // plugins/kill-info.js
  var PANEL_ID6 = "shockr-killinfo-panel";
  var RESOURCES = [
    { type: 1, key: "tib", label: "plunderTib", color: "#8bc34a", always: true },
    { type: 2, key: "cry", label: "plunderCrystal", color: "#42a5f5", always: true },
    { type: 3, key: "cred", label: "plunderCredits", color: "#ffd54f" },
    { type: 6, key: "rp", label: "plunderResearch", color: "#ce93d8" }
  ];
  var PLAYER_FACTIONS = [1, 2];
  var plunderCache = /* @__PURE__ */ new Map();
  var KillInfo = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descKillInfo");
    }
    constructor(config, cli) {
      this.name = "KillInfo";
      this.config = config;
      this.cli = cli;
      this.running = false;
      this._panel = null;
      this._content = null;
    }
    async start() {
      this.running = true;
      this.cli.register("plunder", () => this.toggle());
    }
    stop() {
      this.running = false;
      this.cli.unregister("plunder");
      if (this._panel) {
        this._panel.remove();
        this._panel = null;
        this._content = null;
      }
    }
    /** `/st plunder`: close the panel if open, otherwise show it for the selected FG base. */
    toggle() {
      if (this._isOpen()) {
        this._hide();
        return;
      }
      const city = getSelectedForgottenCity();
      const units = city ? getDefenseUnits(city) : [];
      if (!city || !units.length) {
        chatMessage(`[ST] ${t("plunderSelectFirst")}`);
        return;
      }
      this._ensurePanel();
      this._content.innerHTML = renderPanel(city, units);
      this._panel.style.display = "block";
      const totals3 = getTotals(city, units);
      const loot = shownResources(totals3).map((r) => `${t(r.label)} ${fmt(totals3[r.key])}`).join(", ");
      chatMessage(`[ST] ${t("plunderChat", { name: city.get_Name(), level: Math.floor(city.get_LvlBase()), loot })}`);
    }
    _isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    _hide() {
      if (this._panel) this._panel.style.display = "none";
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return this._panel;
      const panel = document.createElement("div");
      panel.id = PANEL_ID6;
      panel.style.cssText = `
            display: none;
            position: fixed;
            right: 0px;
            bottom: 40px;
            z-index: 9999;
            width: 420px;
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.88);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            padding: 8px 10px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "position:absolute;top:4px;right:8px;cursor:pointer;color:#999;font-size:13px;line-height:1;";
      close.addEventListener("click", () => this._hide());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      const content = document.createElement("div");
      content.style.paddingRight = "14px";
      panel.appendChild(close);
      panel.appendChild(content);
      document.body.appendChild(panel);
      this._panel = panel;
      this._content = content;
      return panel;
    }
  };
  function getPlunder(unitId2, level2, forgotten = true) {
    const cacheKey = `${unitId2}:${level2}:${forgotten ? 1 : 0}`;
    if (plunderCache.has(cacheKey)) return plunderCache.get(cacheKey);
    let result = null;
    const gd = typeof GAMEDATA !== "undefined" && GAMEDATA.units && GAMEDATA.units[unitId2];
    if (gd && gd.r) {
      const keys = Object.keys(gd.r).filter((k) => gd.r[k] != null).map(Number).sort((a, b) => a - b);
      if (keys.length) {
        const eligible = keys.filter((k) => k <= level2);
        const useLvl = eligible.length ? eligible[eligible.length - 1] : keys[keys.length - 1];
        const entry = gd.r[useLvl];
        const costs = forgotten ? entry.rer || entry.rr : entry.rr || entry.rer;
        result = noLoot();
        for (const c of costs || []) {
          const res = RESOURCES.find((r) => r.type === c.t);
          if (res) result[res.key] += c.c;
        }
      }
    }
    plunderCache.set(cacheKey, result);
    return result;
  }
  function noLoot() {
    return Object.fromEntries(RESOURCES.map((r) => [r.key, 0]));
  }
  function addLoot(sum2, loot) {
    for (const r of RESOURCES) sum2[r.key] += loot[r.key];
  }
  function sumLoot(loot) {
    return RESOURCES.reduce((s, r) => s + loot[r.key], 0);
  }
  function shownResources(totals3) {
    return RESOURCES.filter((r) => r.always || totals3[r.key] > 0);
  }
  function getSelectedForgottenCity() {
    const md = ClientLib.Data.MainData.GetInstance();
    const cities2 = md.get_Cities();
    let city = null;
    try {
      const sel = ClientLib.Vis.VisMain.GetInstance().get_SelectedObject();
      if (sel && typeof sel.get_Id === "function") city = cities2.GetCity(sel.get_Id());
    } catch {
    }
    if (!city) {
      try {
        city = cities2.get_CurrentCity();
      } catch {
      }
    }
    if (!city || city.get_IsGhostMode()) return null;
    if (PLAYER_FACTIONS.includes(city.get_CityFaction())) return null;
    return city;
  }
  function getDefenseUnits(city) {
    const data = city.get_CityUnitsData();
    if (!data) return [];
    const def = data.$DefenseUnits;
    return def && def.d ? Object.values(def.d) : [];
  }
  function renderPanel(city, units) {
    const forgotten = !PLAYER_FACTIONS.includes(city.get_CityFaction());
    const rows = /* @__PURE__ */ new Map();
    const totals3 = noLoot();
    for (const unit of units) {
      const id = unit.get_MdbUnitId();
      const level2 = unit.get_CurrentLevel();
      const plunder = getPlunder(id, level2, forgotten);
      if (!plunder) continue;
      const key = `${id}:${level2}`;
      let row = rows.get(key);
      if (!row) {
        const gd = GAMEDATA.units[id];
        row = { name: gd ? gd.dn : `Unit ${id}`, level: level2, count: 0, ...noLoot() };
        rows.set(key, row);
      }
      row.count++;
      addLoot(row, plunder);
      addLoot(totals3, plunder);
    }
    const sorted = [...rows.values()].sort((a, b) => sumLoot(b) - sumLoot(a));
    const shown = shownResources(totals3);
    const td = "padding:1px 4px;";
    const num4 = td + "text-align:right;";
    let html = `<div style="font-weight:bold;margin-bottom:6px;color:#fff;">\u2694 ${t("plunderTitle")} \u2014 ${escapeHtml2(city.get_Name())}</div>`;
    html += '<table style="width:100%;border-collapse:collapse;">';
    html += `<tr style="color:#999;"><th style="${td}text-align:left;">${t("plunderUnit")}</th><th style="${num4}">${t("plunderLevel")}</th><th style="${num4}">#</th>${shown.map((r) => `<th style="${num4}color:${r.color};">${t(r.label)}</th>`).join("")}</tr>`;
    for (const r of sorted) {
      html += `<tr><td style="${td}">${escapeHtml2(r.name)}</td><td style="${num4}">${r.level}</td><td style="${num4}">${r.count}</td>${shown.map((res) => `<td style="${num4}">${fmt(r[res.key])}</td>`).join("")}</tr>`;
    }
    html += `<tr style="border-top:1px solid #555;font-weight:bold;"><td style="${td}" colspan="3">${t("plunderTotal")}</td>${shown.map((r) => `<td style="${num4}color:${r.color};">${fmt(totals3[r.key])}</td>`).join("")}</tr>`;
    html += "</table>";
    return html;
  }
  function getTotals(city, units) {
    const forgotten = !PLAYER_FACTIONS.includes(city.get_CityFaction());
    const totals3 = noLoot();
    for (const unit of units) {
      const plunder = getPlunder(unit.get_MdbUnitId(), unit.get_CurrentLevel(), forgotten);
      if (plunder) addLoot(totals3, plunder);
    }
    return totals3;
  }
  function fmt(n) {
    return Math.round(n).toLocaleString("de-DE");
  }
  function escapeHtml2(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  // plugins/player-status.js
  var COLOR_SCHEMES = {
    shockr: {
      0: "#5a5653",
      // Offline
      1: "#76ff03",
      // Online
      2: "#ffd600",
      // Away
      3: "#5a5653"
      // Hidden — same as Offline
    },
    maelstrom: {
      0: "#FF0000",
      // Offline
      1: "#B700FF",
      // Online
      2: "#FFFF00",
      // Away
      3: "#C2C2C2"
      // Hidden
    }
  };
  var DEFAULT_SCHEME = "shockr";
  var SCHEME_KEY = "colors";
  var PLAYER_COLORS = COLOR_SCHEMES[DEFAULT_SCHEME];
  function schemeName(value) {
    const name = String(value || "").toLowerCase();
    return COLOR_SCHEMES[name] ? name : DEFAULT_SCHEME;
  }
  var RELATION_COLORS = {
    1: "#76ff03",
    // Friend
    2: "#bbdefb",
    // NAP
    3: "#f44336"
    // Foe
  };
  var OWN_COLOR = "#00bcd4";
  var DEFAULT_COLOR = "#ffffff";
  function getPlayerColor(playerId, allianceId) {
    const md = ClientLib.Data.MainData.GetInstance();
    const alliance = md.get_Alliance();
    const myAllianceId = alliance.get_Id();
    if (md.get_Player().id === playerId) {
      return OWN_COLOR;
    }
    if (myAllianceId > 0 && myAllianceId === allianceId) {
      try {
        const memberData = alliance.get_MemberData().d[playerId];
        if (memberData) {
          return PLAYER_COLORS[memberData.OnlineState] || "#c8c800";
        }
      } catch {
      }
      return "#c8c800";
    }
    try {
      const relation = alliance.GetRelation(allianceId);
      if (RELATION_COLORS[relation]) {
        return RELATION_COLORS[relation];
      }
    } catch {
    }
    return DEFAULT_COLOR;
  }
  var PlayerStatus = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descPlayerStatus");
    }
    constructor(config, cli) {
      this.name = "PlayerStatus";
      this.running = false;
      this._patchedNames = [];
      this._oldFunctions = {};
      this._refreshInterval = null;
      this._events = [];
      this.config = config;
      if (config) PLAYER_COLORS = COLOR_SCHEMES[schemeName(config.get(SCHEME_KEY))];
      if (cli) cli.onConfigSet(SCHEME_KEY, (value) => this.setScheme(value));
    }
    /** `/st config set colors <scheme>` — store, switch, repaint, confirm. */
    setScheme(value) {
      const name = String(value).toLowerCase();
      if (!COLOR_SCHEMES[name]) {
        chatMessage(`[ST] ${escapeHtml(t("colorSchemeUnknown", {
          scheme: value,
          schemes: Object.keys(COLOR_SCHEMES).join(", ")
        }))}`);
        return;
      }
      if (this.config) this.config.set(SCHEME_KEY, name);
      PLAYER_COLORS = COLOR_SCHEMES[name];
      if (this.running) {
        try {
          ClientLib.Vis.VisMain.GetInstance().get_Region().SetColorDirty();
        } catch {
        }
      }
      chatMessage(`[ST] ${escapeHtml(t("colorSchemeSet", { scheme: name }))}`);
    }
    async start() {
      const proto = ClientLib.Data.BaseColors.prototype;
      const obfName = this._findObfuscatedName(proto);
      if (!obfName && typeof proto.GetBaseColor !== "function") {
        console.warn("[ST] PlayerStatus: BaseColors function not found \u2014 feature disabled");
        this.running = true;
        return;
      }
      const toReplace = [];
      if (obfName && typeof proto[obfName] === "function") toReplace.push(obfName);
      if (typeof proto.GetBaseColor === "function") toReplace.push("GetBaseColor");
      for (const name of toReplace) {
        this._oldFunctions[name] = proto[name];
        proto[name] = getPlayerColor;
        this._patchedNames.push(name);
      }
      const alliance = ClientLib.Data.MainData.GetInstance().get_Alliance();
      this._attachEvent(alliance, "Change", ClientLib.Data.AllianceChange, () => {
        try {
          ClientLib.Vis.VisMain.GetInstance().get_Region().SetColorDirty();
        } catch {
        }
      });
      this._refreshInterval = setInterval(() => {
        try {
          ClientLib.Data.MainData.GetInstance().get_Alliance().RefreshMemberData();
        } catch {
        }
      }, 3e4);
      try {
        ClientLib.Vis.VisMain.GetInstance().get_Region().SetColorDirty();
      } catch {
      }
      this.running = true;
      console.log(`[ST] PlayerStatus: started (patched: ${this._patchedNames.join(", ")})`);
    }
    stop() {
      const proto = ClientLib.Data.BaseColors.prototype;
      for (const name of this._patchedNames) {
        if (this._oldFunctions[name]) {
          proto[name] = this._oldFunctions[name];
        }
      }
      this._patchedNames = [];
      this._oldFunctions = {};
      for (const ev of this._events) {
        try {
          webfrontend.phe.cnc.Util.detachNetEvent(ev.source, ev.name, ev.type, this, ev.cb);
        } catch {
        }
      }
      this._events = [];
      if (this._refreshInterval) {
        clearInterval(this._refreshInterval);
        this._refreshInterval = null;
      }
      try {
        ClientLib.Vis.VisMain.GetInstance().get_Region().SetColorDirty();
      } catch {
      }
      this.running = false;
    }
    _attachEvent(source, name, type, cb) {
      this._events.push({ source, name, type, cb });
      webfrontend.phe.cnc.Util.attachNetEvent(source, name, type, this, cb);
    }
    /**
     * Find the obfuscated function name by looking at proto keys.
     * The obfuscated name (6 uppercase letters) sits right before
     * 'GetBaseColor' in the prototype key list.
     */
    _findObfuscatedName(proto) {
      const keys = Object.keys(proto);
      const idx = keys.indexOf("GetBaseColor");
      if (idx <= 0) return null;
      const candidate = keys[idx - 1];
      if (/^[A-Z]{6}$/.test(candidate) && typeof proto[candidate] === "function") {
        return candidate;
      }
      return null;
    }
  };

  // lib/guide-link.js
  var GUIDE = "https://packetlab.nl/shockr/install";
  function guideUrl() {
    return `${GUIDE}?lang=${encodeURIComponent(getLanguage())}#server`;
  }
  function textWithGuide(key, vars) {
    const link = `<a href="${escapeHtml(guideUrl())}" target="_blank" rel="noopener" style="color:#ffb74d;text-decoration:underline;cursor:pointer;">${GUIDE.replace("https://", "")}</a>`;
    return escapeHtml(t(key, vars)).replace("{guide}", () => link);
  }

  // lib/packer.js
  var BASE62_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  var BASE62_SEP = ".";
  var BASE = BASE62_CHARS.length;
  var DECODE_TABLE = {};
  for (let i = 0; i < BASE62_CHARS.length; i++) {
    DECODE_TABLE[BASE62_CHARS.charCodeAt(i)] = i;
  }
  var Base62 = {
    encode(num4, padLength = 0) {
      if (num4 === 0 && padLength <= 1) return BASE62_CHARS[0];
      const output = [];
      let current = num4;
      while (current > 0) {
        output.push(BASE62_CHARS[current % BASE]);
        current = Math.floor(current / BASE);
      }
      while (output.length < padLength) {
        output.push(BASE62_CHARS[0]);
      }
      return output.join("");
    },
    decode(str, offset = 0, maxBytes = 6) {
      let multiplier = 1;
      let value = 0;
      let bytes = 0;
      for (let i = 0; i < maxBytes; i++) {
        bytes++;
        const idx = offset + i;
        if (idx >= str.length) break;
        const code = str.charCodeAt(idx);
        if (code === BASE62_SEP.charCodeAt(0)) break;
        const charValue = DECODE_TABLE[code];
        if (charValue === void 0) break;
        value += multiplier * charValue;
        multiplier *= BASE;
      }
      return { value, bytes };
    },
    /** Pack an array of numbers into a separator-joined string. */
    pack(data) {
      return data.map((n) => this.encode(n)).join(BASE62_SEP);
    },
    /** Unpack a separator-joined string into an array of numbers. */
    unpack(str) {
      const output = [];
      let offset = 0;
      while (offset < str.length) {
        const { value, bytes } = this.decode(str, offset);
        output.push(value);
        offset += bytes;
      }
      return output;
    }
  };
  var LayoutPacker = {
    pack(tiles) {
      let output = 0;
      for (let x = 0; x < tiles.length; x++) {
        output |= tiles[x] << 3 * x;
      }
      return output;
    }
  };
  var BinaryPacker = class {
    constructor(format) {
      this.fields = [];
      let offset = 0;
      for (const [name, length] of Object.entries(format)) {
        const mask = (1 << length) - 1;
        this.fields.push({ name, length, offset, mask });
        offset += length;
      }
    }
    pack(values) {
      let output = 0;
      for (const field of this.fields) {
        const value = values[field.name] || 0;
        output |= (value & field.mask) << field.offset;
      }
      return output;
    }
  };
  var UnitPacker = new BinaryPacker({ xy: 8, id: 9, level: 7 });
  function packUnitXY(x, y) {
    return y * 9 + x;
  }

  // lib/scanner-util.js
  var SCAN_DELAY_FAST_MS = 100;
  var SCAN_DELAY_SAFE_MS = 2e3;
  function scanDelayMs() {
    return isWorldMapVisible() ? SCAN_DELAY_FAST_MS : SCAN_DELAY_SAFE_MS;
  }
  function extractScan(city) {
    try {
      const md = ClientLib.Data.MainData.GetInstance();
      const player = md.get_Player();
      const server = md.get_Server();
      return {
        city_id: city.get_Id(),
        world_id: server.get_WorldId(),
        world_name: server.get_Name() || "",
        x: city.get_PosX(),
        y: city.get_PosY(),
        name: city.get_Name(),
        owner: city.get_OwnerName() || player.name,
        owner_id: city.get_OwnerId(),
        alliance: getAllianceName(city, md),
        alliance_id: getAllianceId(city, md),
        faction: city.get_CityFaction(),
        level_base: city.get_LvlBase(),
        level_off: city.get_LvlOffense(),
        level_def: city.get_LvlDefense(),
        tiles: getLayout(city),
        buildings: getBuildings(city),
        ...getUnits(city),
        unit_names: getUnitNames(city),
        upgrades: getUpgrades(city),
        scanned_by: player.name,
        version: city.get_Version(),
        timestamp: Date.now()
      };
    } catch (e) {
      console.warn("[ST] extractScan failed:", e);
      return null;
    }
  }
  function getAllianceName(city, md) {
    if (city.get_OwnerId() === md.get_Player().id) {
      const alliance = md.get_Alliance();
      return alliance ? alliance.get_Name() : "";
    }
    return city.get_OwnerAllianceName() || "";
  }
  function getAllianceId(city, md) {
    if (city.get_OwnerId() === md.get_Player().id) {
      const alliance = md.get_Alliance();
      return alliance ? alliance.get_Id() : 0;
    }
    return city.get_OwnerAllianceId() || 0;
  }
  function getLayout(city) {
    const rows = [];
    for (let y = 0; y < 16; y++) {
      const row = [];
      for (let x = 0; x < 9; x++) {
        row.push(city.GetResourceType(x, y));
      }
      rows.push(LayoutPacker.pack(row));
    }
    return Base62.pack(rows);
  }
  function getBuildings(city) {
    try {
      const buildings = city.get_Buildings();
      if (!buildings || !buildings.d) return "";
      const packed = Object.values(buildings.d).map((unit) => packUnit(unit));
      return Base62.pack(packed);
    } catch {
      return "";
    }
  }
  function getUnits(city) {
    try {
      const units = city.get_CityUnitsData();
      if (!units) return { defense_units: "", offense_units: "" };
      const defUnits = units.$DefenseUnits;
      const offUnits = units.$OffenseUnits;
      const faction = city.get_CityFaction();
      const def = defUnits && defUnits.d ? Base62.pack(Object.values(defUnits.d).map((u) => packUnit(u))) : "";
      const off = (faction === 1 || faction === 2) && offUnits && offUnits.d ? Base62.pack(Object.values(offUnits.d).map((u) => packUnit(u))) : "";
      return { defense_units: def, offense_units: off };
    } catch {
      return { defense_units: "", offense_units: "" };
    }
  }
  function packUnit(unit) {
    const xy = packUnitXY(unit.get_CoordX(), unit.get_CoordY());
    return UnitPacker.pack({
      xy,
      id: unit.get_MdbUnitId(),
      level: unit.get_CurrentLevel()
    });
  }
  function getUnitNames(city) {
    const names2 = {};
    try {
      const units = city.get_CityUnitsData();
      if (!units) return names2;
      for (const list of [units.$DefenseUnits, units.$OffenseUnits]) {
        if (!list || !list.d) continue;
        for (const u of Object.values(list.d)) {
          try {
            const id = u.get_MdbUnitId();
            if (names2[id]) continue;
            const entry = readUnitName(u, id);
            if (entry) names2[id] = entry;
          } catch {
          }
        }
      }
    } catch {
    }
    return names2;
  }
  function readUnitName(unit, id) {
    const sources = [
      () => unit.get_UnitGameData_Obj(),
      () => GAMEDATA.units[id],
      () => ClientLib.Res.ResMain.GetInstance().GetUnit_Obj(id)
    ];
    for (const src of sources) {
      let info = null;
      try {
        info = src();
      } catch {
        continue;
      }
      if (!info) continue;
      const name = typeof info.n === "string" ? info.n.slice(0, 60) : "";
      const displayName = typeof info.dn === "string" ? info.dn.slice(0, 60) : "";
      if (name || displayName) return { name, displayName };
    }
    return null;
  }
  function getUpgrades(city) {
    try {
      if (city.IsOwnBase()) {
        return getPlayerResearch();
      }
      const modules = city.get_ActiveModules();
      if (!modules) return {};
      const upgrades = {};
      for (const mod of modules) {
        const unitMod = getUnitModule(mod);
        if (!unitMod) continue;
        const { id, level: level2 } = unitMod;
        if (!upgrades[id] || upgrades[id] < level2) {
          upgrades[id] = level2;
        }
      }
      return upgrades;
    } catch {
      return {};
    }
  }
  function getPlayerResearch() {
    try {
      const research = ClientLib.Data.MainData.GetInstance().get_Player().get_PlayerResearch();
      const output = {};
      for (const type of [1, 2]) {
        for (const re of research.GetResearchItemListByType(type).l) {
          if (re.get_CurrentLevel() === 0) continue;
          output[re.get_GameDataUnit_Obj().i] = re.get_CurrentLevel();
        }
      }
      return output;
    } catch {
      return {};
    }
  }
  var _unitModuleCache = /* @__PURE__ */ new Map();
  function getUnitModule(moduleId) {
    if (_unitModuleCache.size === 0) {
      try {
        for (const unit of Object.values(GAMEDATA.units)) {
          for (const mod of unit.m) {
            _unitModuleCache.set(mod.i, {
              id: unit.i,
              level: mod.r.length === 0 ? 1 : 2
            });
          }
        }
      } catch {
      }
    }
    return _unitModuleCache.get(moduleId) || null;
  }
  var PAGE_LOCK_KEY = "__taCityLock";
  var scanLockOwner = null;
  function acquireScanLock(owner) {
    const blocker = scanBlocker();
    if (blocker && blocker !== owner) return false;
    scanLockOwner = owner;
    globalThis[PAGE_LOCK_KEY] = owner;
    return true;
  }
  function releaseScanLock(owner) {
    if (scanLockOwner === owner) scanLockOwner = null;
    if (globalThis[PAGE_LOCK_KEY] === owner) globalThis[PAGE_LOCK_KEY] = null;
  }
  function scanLockHolder() {
    return scanLockOwner || globalThis[PAGE_LOCK_KEY] || null;
  }
  function scanBlocker() {
    const holder = scanLockHolder();
    if (holder) return holder;
    try {
      return typeof globalThis.__taRunActive === "function" && globalThis.__taRunActive() ? "External optimizer" : null;
    } catch {
      return null;
    }
  }
  var LOCK_WAIT_MS = 5e3;
  var LOCK_WAIT_MAX = 120;
  async function waitForScanLock(allowed) {
    for (let i = 0; i < LOCK_WAIT_MAX && scanBlocker(); i++) {
      await new Promise((r) => setTimeout(r, LOCK_WAIT_MS));
      if (!allowed()) return false;
    }
    return !scanBlocker();
  }
  function restoreCity(originalCityId, lastLoadedId) {
    if (!originalCityId || lastLoadedId === null) return;
    try {
      const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
      if (cities2.get_CurrentCityId() === lastLoadedId) cities2.set_CurrentCityId(originalCityId);
    } catch {
    }
  }

  // plugins/layout-scanner.js
  var SCAN_INTERVAL_MS = 36e5;
  var scannedVersions = /* @__PURE__ */ new Map();
  var MAX_CACHED_VERSIONS = 500;
  var LayoutScanner = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descLayoutScanner");
    }
    constructor(config, cli, apiClient, idleDetect, onlineWatch) {
      this.name = "LayoutScanner";
      this.config = config;
      this.cli = cli;
      this.api = apiClient;
      this.idle = idleDetect;
      this.online = onlineWatch;
      this.running = false;
      this._scanning = false;
      this._scanInterval = null;
    }
    async start() {
      this.cli.register("scan", () => {
        if (!this.api.isConfigured) {
          chatMessage(`[ST] ${t("scanNotConfigured")}`);
          return;
        }
        if (this._scanning) {
          chatMessage(`[ST] ${t("scanInProgress")}`);
          return;
        }
        const holder = scanBlocker();
        if (holder) {
          chatMessage(`[ST] ${t("allianceScanLocked", { holder })}`);
          return;
        }
        chatMessage(`[ST] ${t("scanManualStarted")}`);
        this.scanAll({ manual: true });
      });
      if (!this.api.isConfigured) {
        console.log("[ST] LayoutScanner: no API configured \u2014 scanner inactive");
        chatMessage(`[ST] ${textWithGuide("scanNoServer")}`);
        this.running = true;
        return;
      }
      const consentShown = this.config.get("layoutscanner.consent", false);
      if (!consentShown) {
        chatMessage(`[ST] ${t("scanConsent", { url: this.api._url })}`);
        this.config.set("layoutscanner.consent", true);
      }
      this.idle.on("idle", () => this._autoScan());
      this.online.on("resume", () => this._autoScan());
      this._scanInterval = setInterval(() => this._autoScan(), SCAN_INTERVAL_MS);
      this.running = true;
      console.log("[ST] LayoutScanner: started (server: " + this.api._url + ")");
    }
    stop() {
      this.running = false;
      this.cli.unregister("scan");
      if (this._scanInterval) {
        clearInterval(this._scanInterval);
        this._scanInterval = null;
      }
    }
    /** Automatic trigger: only when idle and not paused by the online status. */
    async _autoScan() {
      const allowed = () => this.running && this.idle.isIdle && !this.online.isPaused;
      if (!allowed() || this._scanning) return;
      if (scanBlocker() && !await waitForScanLock(allowed)) return;
      this.scanAll({ manual: false });
    }
    /** Scan all nearby FG objects. */
    async scanAll({ manual = false } = {}) {
      if (this._scanning) return;
      if (!this.api.isConfigured) return;
      if (!acquireScanLock(this.name)) return;
      this._scanning = true;
      const startTime = Date.now();
      let scanned = 0;
      let skipped2 = 0;
      let aborted = false;
      let loaded = 0;
      let loadMs = 0;
      let loadFailed = 0;
      let originalCityId = null;
      let lastLoadedId = null;
      try {
        const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
        originalCityId = cities2.get_CurrentCityId();
      } catch {
      }
      try {
        const nearbyObjects = getAllNearbyObjects();
        for (const obj of nearbyObjects) {
          if (!manual && this.online.isPaused) {
            aborted = true;
            break;
          }
          if (obj.object.Type !== 2 && obj.object.Type !== 3) continue;
          if (typeof obj.object.$CampType !== "undefined" && obj.object.$CampType === 0) continue;
          const cityId = obj.id;
          try {
            const existingCity = ClientLib.Data.MainData.GetInstance().get_Cities().GetCity(cityId);
            if (existingCity) {
              const version2 = existingCity.get_Version();
              if (scannedVersions.get(cityId) === version2) {
                skipped2++;
                continue;
              }
            }
          } catch {
          }
          const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
          cities2.set_CurrentCityId(cityId);
          lastLoadedId = cityId;
          const loadStart = Date.now();
          const city = await waitForCity(cityId);
          if (!city) {
            loadFailed++;
            continue;
          }
          loadMs += Date.now() - loadStart;
          loaded++;
          const version = city.get_Version();
          if (scannedVersions.get(cityId) === version) {
            skipped2++;
            continue;
          }
          const payload = extractScan(city);
          if (!payload) continue;
          this.api.send(payload);
          scannedVersions.set(cityId, version);
          if (scannedVersions.size > MAX_CACHED_VERSIONS) {
            const excess = scannedVersions.size - MAX_CACHED_VERSIONS;
            let i = 0;
            for (const key of scannedVersions.keys()) {
              if (i++ >= excess) break;
              scannedVersions.delete(key);
            }
          }
          scanned++;
          await sleep3(scanDelayMs());
        }
        await this.api.flush();
        const duration = ((Date.now() - startTime) / 1e3).toFixed(1);
        if (scanned > 0) {
          chatMessage(`[ST] ${t("scanComplete", { scanned, skipped: skipped2, duration })}`);
        }
        console.log(`[ST] LayoutScanner: ${scanned} sent, ${skipped2} skipped, ${duration}s, city load avg ${loaded ? Math.round(loadMs / loaded) : "-"} ms (${loadFailed} not loaded)${aborted ? " (aborted: player online)" : ""}`);
      } catch (e) {
        console.error("[ST] LayoutScanner error:", e);
        chatMessage(`[ST] ${t("scanFailed", { error: e.message })}`);
      } finally {
        restoreCity(originalCityId, lastLoadedId);
        this._scanning = false;
        releaseScanLock(this.name);
      }
    }
  };
  function sleep3(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // plugins/alliance-scanner.js
  var SCAN_INTERVAL_MS2 = 36e5;
  var PLAYER_INFO_DELAY_MS = 300;
  var PLAYER_INFO_TIMEOUT_MS = 1e4;
  var scannedVersions2 = /* @__PURE__ */ new Map();
  var MAX_CACHED_VERSIONS2 = 500;
  var AllianceScanner = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descAllianceScanner");
    }
    constructor(config, cli, apiClient, idleDetect, onlineWatch) {
      this.name = "AllianceScanner";
      this.config = config;
      this.cli = cli;
      this.api = apiClient;
      this.idle = idleDetect;
      this.online = onlineWatch;
      this.running = false;
      this._scanning = false;
      this._scanInterval = null;
    }
    async start() {
      this.cli.register("scanalliance", () => {
        if (!this.api.isConfigured) {
          chatMessage(`[ST] ${t("allianceScanNotConfigured")}`);
          return;
        }
        if (this._scanning) {
          chatMessage(`[ST] ${t("allianceScanInProgress")}`);
          return;
        }
        const holder = scanBlocker();
        if (holder) {
          chatMessage(`[ST] ${t("allianceScanLocked", { holder })}`);
          return;
        }
        chatMessage(`[ST] ${t("allianceScanStarted")}`);
        this.scanAll({ manual: true });
      });
      if (!this.api.isConfigured) {
        console.log("[ST] AllianceScanner: no API configured \u2014 scanner inactive");
        this.running = true;
        return;
      }
      this.idle.on("idle", () => this._scanWhenFree());
      this.online.on("resume", () => this._scanWhenFree());
      this._scanInterval = setInterval(() => this._scanWhenFree(), SCAN_INTERVAL_MS2);
      this.running = true;
      console.log("[ST] AllianceScanner: started (server: " + this.api._url + ")");
    }
    stop() {
      this.running = false;
      this.cli.unregister("scanalliance");
      if (this._scanInterval) {
        clearInterval(this._scanInterval);
        this._scanInterval = null;
      }
    }
    /**
     * Automatic trigger (idle / interval / online-resume): only when idle and
     * not paused by the online status; waits for another scanner (e.g.
     * LayoutScanner) to finish first.
     */
    async _scanWhenFree() {
      const allowed = () => this.running && this.idle.isIdle && !this.online.isPaused;
      if (!allowed() || this._scanning) return;
      if (scanBlocker() && !await waitForScanLock(allowed)) return;
      this.scanAll({ manual: false });
    }
    /** Scan all bases of all alliance members. */
    async scanAll({ manual = false } = {}) {
      if (this._scanning) return;
      if (!this.api.isConfigured) return;
      if (!acquireScanLock(this.name)) return;
      this._scanning = true;
      const startTime = Date.now();
      let scanned = 0;
      let skipped2 = 0;
      let aborted = false;
      let loaded = 0;
      let loadMs = 0;
      let loadFailed = 0;
      let originalCityId = null;
      let lastLoadedId = null;
      try {
        originalCityId = ClientLib.Data.MainData.GetInstance().get_Cities().get_CurrentCityId();
      } catch {
      }
      try {
        const cityIds = await getAllianceCityIds();
        const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
        for (const cityId of cityIds) {
          if (!manual && (!this.idle.isIdle || this.online.isPaused)) {
            aborted = this.online.isPaused ? "player online" : "player active";
            break;
          }
          try {
            const existingCity = cities2.GetCity(cityId);
            if (existingCity && scannedVersions2.get(cityId) === existingCity.get_Version()) {
              skipped2++;
              continue;
            }
          } catch {
          }
          cities2.set_CurrentCityId(cityId);
          lastLoadedId = cityId;
          const loadStart = Date.now();
          const city = await waitForCity(cityId);
          if (!city) {
            loadFailed++;
            continue;
          }
          loadMs += Date.now() - loadStart;
          loaded++;
          const version = city.get_Version();
          if (scannedVersions2.get(cityId) === version) {
            skipped2++;
            continue;
          }
          const payload = extractScan(city);
          if (!payload) continue;
          this.api.send(payload);
          scannedVersions2.set(cityId, version);
          if (scannedVersions2.size > MAX_CACHED_VERSIONS2) {
            const excess = scannedVersions2.size - MAX_CACHED_VERSIONS2;
            let i = 0;
            for (const key of scannedVersions2.keys()) {
              if (i++ >= excess) break;
              scannedVersions2.delete(key);
            }
          }
          scanned++;
          await sleep4(scanDelayMs());
        }
        await this.api.flush();
        const duration = ((Date.now() - startTime) / 1e3).toFixed(1);
        if (manual || scanned > 0) {
          chatMessage(`[ST] ${t("allianceScanComplete", { scanned, skipped: skipped2, duration })}`);
        }
        console.log(`[ST] AllianceScanner: ${scanned} sent, ${skipped2} skipped, ${duration}s, city load avg ${loaded ? Math.round(loadMs / loaded) : "-"} ms (${loadFailed} not loaded)${aborted ? ` (aborted: ${aborted})` : ""}`);
      } catch (e) {
        console.error("[ST] AllianceScanner error:", e);
        chatMessage(`[ST] ${t("allianceScanFailed", { error: e.message })}`);
      } finally {
        restoreCity(originalCityId, lastLoadedId);
        this._scanning = false;
        releaseScanLock(this.name);
      }
    }
  };
  async function getAllianceCityIds() {
    const alliance = ClientLib.Data.MainData.GetInstance().get_Alliance();
    if (!alliance || !alliance.get_Id()) return [];
    const members = alliance.get_MemberDataAsArray() || [];
    const ids = [];
    for (const member of members) {
      if (!member || !member.Id) continue;
      const info = await getPublicPlayerInfo(member.Id);
      if (info && Array.isArray(info.c)) {
        for (const c of info.c) {
          if (c && c.i && !ids.includes(c.i)) ids.push(c.i);
        }
      }
      await sleep4(PLAYER_INFO_DELAY_MS);
    }
    return ids;
  }
  function getPublicPlayerInfo(playerId) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), PLAYER_INFO_TIMEOUT_MS);
      try {
        ClientLib.Net.CommunicationManager.GetInstance().SendSimpleCommand(
          "GetPublicPlayerInfo",
          { id: playerId },
          webfrontend.phe.cnc.Util.createEventDelegate(ClientLib.Net.CommandResult, null, (context, data) => {
            clearTimeout(timer);
            resolve(data || null);
          }),
          null
        );
      } catch (e) {
        clearTimeout(timer);
        console.warn("[ST] AllianceScanner: GetPublicPlayerInfo failed", e);
        resolve(null);
      }
    });
  }
  function sleep4(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // plugins/repair-guard.js
  var REPAIR_ALL_FN = /^RepairAll/;
  var REPAIR_ALL_TEXT = /repair\s*all|alle[s]?\s*repar|tout\s*r[ée]parer/i;
  var NOTIFY_INTERVAL_MS = 3e3;
  var RepairGuard = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descRepairGuard");
    }
    constructor(config) {
      this.name = "RepairGuard";
      this.defaultEnabled = false;
      this.excludes = ["AutoRepair"];
      this.config = config;
      this.running = false;
      this._patches = [];
      this._lastNotify = 0;
    }
    async start() {
      this.running = true;
      const fnCount = this._patchRepairFunctions();
      const btnPatched = this._patchButtons();
      chatMessage(`[ST] ${t("repairGuardEnabled")}`);
      console.log(`[ST] RepairGuard: started (functions: ${fnCount}, button fallback: ${btnPatched})`);
    }
    stop() {
      for (const p of this._patches) {
        p.proto[p.key] = p.original;
      }
      this._patches = [];
      this.running = false;
      console.log("[ST] RepairGuard: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return t("repairGuardStatusOff");
      return t("repairGuardStatusOn", { count: this._patches.length });
    }
    /** Wrap every RepairAll* method (plus its obfuscated aliases) on city prototypes. */
    _patchRepairFunctions() {
      let count = 0;
      for (const proto of this._cityPrototypes()) {
        const keys = Object.keys(proto);
        const targets = /* @__PURE__ */ new Set();
        for (const key of keys) {
          if (REPAIR_ALL_FN.test(key) && typeof proto[key] === "function") {
            targets.add(proto[key]);
          }
        }
        for (const fn of targets) {
          for (const key of keys) {
            if (proto[key] !== fn) continue;
            this._wrap(proto, key, () => () => {
              this._notifyBlocked();
              return void 0;
            });
            count++;
          }
        }
      }
      return count;
    }
    /** Wrap qooxdoo Button.execute so only "Repair All" buttons are refused. */
    _patchButtons() {
      let proto;
      try {
        proto = qx.ui.form.Button.prototype;
      } catch {
        return false;
      }
      if (typeof proto.execute !== "function") return false;
      const guard = this;
      this._wrap(proto, "execute", (original) => function(...args) {
        if (isRepairAllButton(this)) {
          guard._notifyBlocked();
          return void 0;
        }
        return original.apply(this, args);
      });
      return true;
    }
    /** Replace proto[key] with makeWrapper(original) and remember the original. */
    _wrap(proto, key, makeWrapper) {
      const original = proto[key];
      this._patches.push({ proto, key, original });
      proto[key] = makeWrapper(original);
    }
    _cityPrototypes() {
      const protos = [];
      const candidates2 = [
        () => ClientLib.Data.City.prototype,
        () => ClientLib.Data.CityUnits.prototype,
        () => ClientLib.Data.CityBuildings.prototype,
        // RepairAll / RepairAllUnits on city.get_CityRepairData(); CanRepairAll does not match /^RepairAll/
        () => ClientLib.Data.CityRepair.prototype
      ];
      for (const get of candidates2) {
        try {
          const p = get();
          if (p) protos.push(p);
        } catch {
        }
      }
      return protos;
    }
    _notifyBlocked() {
      const now = Date.now();
      if (now - this._lastNotify < NOTIFY_INTERVAL_MS) return;
      this._lastNotify = now;
      chatMessage(`[ST] ${t("repairGuardBlocked")}`);
    }
  };
  function isRepairAllButton(btn) {
    const texts = [];
    try {
      texts.push(String(btn.getLabel() || ""));
    } catch {
    }
    try {
      texts.push(String(btn.getToolTipText() || ""));
    } catch {
    }
    return texts.some((t2) => REPAIR_ALL_TEXT.test(t2));
  }

  // plugins/auto-repair.js
  var DEFAULT_INTERVAL_MIN = 5;
  var MIN_INTERVAL_MIN = 1;
  var FIRST_CHECK_DELAY_MS = 10 * 1e3;
  var TRIGGER_POLL_MS = 3 * 1e3;
  var TRIGGER_WINDOW_MS = 3 * 60 * 1e3;
  var ALERT_POLL_MS = 5 * 1e3;
  var BATTLE_COMMAND = "InvokeBattle";
  var HOOKED_FUNCTIONS = ["SendCommand", "SendSimpleCommand"];
  var KINDS = {
    units: { mode: "ArmySetup", repaired: "autoRepairRepaired", triggered: "autoRepairAfterAttack" },
    buildings: { mode: "City", repaired: "autoRepairBuildingsRepaired", triggered: "autoRepairBuildingsAfterAttack" }
  };
  var AutoRepair = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descAutoRepair");
    }
    constructor(config) {
      this.name = "AutoRepair";
      this.defaultEnabled = false;
      this.excludes = ["RepairGuard"];
      this.yieldsOnConflict = true;
      this.config = config;
      this.running = false;
      this._timer = null;
      this._triggerTimer = null;
      this._alertTimer = null;
      this._pending = /* @__PURE__ */ new Map();
      this._hooks = [];
      this._lastRepairAt = 0;
      this._lastSkip = null;
      this._repairs = 0;
    }
    async start() {
      this.running = true;
      this._installHook();
      this._schedule(FIRST_CHECK_DELAY_MS);
      this._alertTimer = setInterval(() => this._alertTick(), ALERT_POLL_MS);
      chatMessage(`[ST] ${t("autoRepairEnabled", { min: this.intervalMin() })}`);
      if (this.buildingsOn()) chatMessage(`[ST] ${t("autoRepairBuildingsOn")}`);
      console.log(`[ST] AutoRepair: started (units after every attack + every ${this.intervalMin()} min; buildings ${this.buildingsOn() ? "on" : "off"})`);
    }
    stop() {
      this.running = false;
      if (this._timer) clearTimeout(this._timer);
      if (this._triggerTimer) clearTimeout(this._triggerTimer);
      if (this._alertTimer) clearInterval(this._alertTimer);
      this._timer = this._triggerTimer = this._alertTimer = null;
      this._pending.clear();
      this._removeHook();
      console.log("[ST] AutoRepair: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return t("autoRepairStatusOff");
      const last = this._lastRepairAt ? new Date(this._lastRepairAt).toLocaleTimeString("de-DE", { hour12: false }) : t("autoRepairNever");
      return t("autoRepairStatusOn", { min: this.intervalMin(), last, count: this._repairs }) + ` \xB7 ${t(this.buildingsOn() ? "autoRepairStatusBuildingsOn" : "autoRepairStatusBuildingsOff")}` + (this._lastSkip ? ` \xB7 ${this._lastSkip}` : "");
    }
    /** Interval from `autorepair.interval`, default 5, at least 1 minute. */
    intervalMin() {
      const v = Number(this.config.get("autorepair.interval", DEFAULT_INTERVAL_MIN));
      if (!Number.isFinite(v)) return DEFAULT_INTERVAL_MIN;
      return Math.max(MIN_INTERVAL_MIN, v);
    }
    /** `autorepair.buildings` (default off); read every time, so a change applies at once. */
    buildingsOn() {
      const v = this.config.get("autorepair.buildings", false);
      return v === true || v === "true" || v === 1;
    }
    // ─── Trigger 1: units, after an own attack ───────────────────────
    /** Wrap SendCommand / SendSimpleCommand once; the wrappers only watch. */
    _installHook() {
      let cm = null;
      try {
        cm = ClientLib.Net.CommunicationManager.GetInstance();
      } catch {
        cm = null;
      }
      if (!cm) {
        console.warn("[ST] AutoRepair: CommunicationManager not found - no repair right after an attack, only the interval");
        return;
      }
      const plugin = this;
      for (const fn of HOOKED_FUNCTIONS) {
        const original = cm[fn];
        if (typeof original !== "function") continue;
        const wrapper = function(name, args) {
          try {
            if (plugin.running && name === BATTLE_COMMAND) plugin._onBattle(args, fn);
          } catch (err) {
            console.error("[ST] AutoRepair: battle observer failed", err);
          }
          return original.apply(this, arguments);
        };
        cm[fn] = wrapper;
        this._hooks.push({ cm, fn, original, wrapper });
      }
    }
    /** Put the originals back - only where nobody wrapped on top of us since. */
    _removeHook() {
      for (const h of this._hooks) {
        if (h.cm[h.fn] === h.wrapper) h.cm[h.fn] = h.original;
      }
      this._hooks = [];
    }
    _onBattle(args, via) {
      const setup = args && args.battleSetup || args || {};
      let id = setup && setup.a !== void 0 && setup.a !== null ? setup.a : null;
      if (id === null) {
        try {
          id = ClientLib.Data.MainData.GetInstance().get_Cities().get_CurrentOwnCityId();
        } catch {
          id = null;
        }
      }
      if (id === null) return;
      console.log(`[ST] AutoRepair: attack from ${id} seen (${via}) - repairing units as soon as possible`);
      this._remember("units", id);
    }
    // ─── Trigger 2: buildings, after an attack on a base ─────────────
    _alertTick() {
      if (!this.running || !this.buildingsOn()) return;
      let all;
      try {
        all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
      } catch {
        return;
      }
      for (const city of Object.values(all)) {
        try {
          if (!city || !city.IsOwnBase() || city.get_IsGhostMode()) continue;
          if (typeof city.get_isAlerted !== "function" || !city.get_isAlerted()) continue;
          const id = city.get_Id();
          if (!this._pending.has(`buildings:${id}`)) {
            console.log(`[ST] AutoRepair: ${city.get_Name()} is under attack - repairing buildings once it is over`);
          }
          this._remember("buildings", id);
        } catch (err) {
          console.error("[ST] AutoRepair: alert check failed", err);
        }
      }
    }
    // ─── Remembered bases: try until repaired or the window ends ─────
    _remember(kind, id) {
      this._pending.set(`${kind}:${id}`, { kind, id, until: Date.now() + TRIGGER_WINDOW_MS });
      if (!this._triggerTimer) this._triggerTimer = setTimeout(() => this._triggerTick(), TRIGGER_POLL_MS);
    }
    _triggerTick() {
      this._triggerTimer = null;
      if (!this.running) return;
      const now = Date.now();
      const repaired = { units: [], buildings: [] };
      for (const [key, p] of [...this._pending]) {
        if (p.kind === "buildings" && !this.buildingsOn()) {
          this._pending.delete(key);
          continue;
        }
        let status = "wait";
        try {
          status = this._tryCity(p.id, p.kind);
        } catch (err) {
          console.error(`[ST] AutoRepair: ${p.id} - ${p.kind} repair failed`, err);
        }
        if (status === "repaired" || status === "gone") {
          this._pending.delete(key);
          if (status === "repaired") repaired[p.kind].push(this._name(p.id));
        } else if (status === "held") {
          p.until = now + TRIGGER_WINDOW_MS;
        } else if (now >= p.until) {
          this._pending.delete(key);
          console.log(`[ST] AutoRepair: ${this._name(p.id)} - no ${p.kind} repaired within ${TRIGGER_WINDOW_MS / 1e3} s; the interval takes over`);
        }
      }
      for (const kind of Object.keys(repaired)) {
        if (repaired[kind].length) this._repaired(kind, repaired[kind], true);
      }
      if (this._pending.size) this._triggerTimer = setTimeout(() => this._triggerTick(), TRIGGER_POLL_MS);
    }
    /** 'repaired' | 'held' (locked / under attack) | 'wait' (attack screen, nothing to repair yet) | 'gone' */
    _tryCity(id, kind) {
      if (this._inAttackScreen()) return "wait";
      const city = ClientLib.Data.MainData.GetInstance().get_Cities().GetCity(id);
      if (!city || !city.IsOwnBase() || city.get_IsGhostMode()) return "gone";
      if (city.get_IsLocked()) return "held";
      if (kind === "buildings" && typeof city.get_isAlerted === "function" && city.get_isAlerted()) return "held";
      return this._repairCity(city, kind) ? "repaired" : "wait";
    }
    // ─── Trigger 3: the interval ─────────────────────────────────────
    _schedule(ms) {
      if (this._timer) clearTimeout(this._timer);
      this._timer = setTimeout(() => {
        this._timer = null;
        if (!this.running) return;
        try {
          this.check();
        } catch (err) {
          console.error("[ST] AutoRepair: check failed", err);
        }
        if (this.running) this._schedule(this.intervalMin() * 60 * 1e3);
      }, ms);
    }
    /**
     * One interval check: units of every own base, plus buildings when
     * autorepair.buildings is on.
     * @returns {{skipped: ?string, repaired: Array<string>, buildings: Array<string>, locked: Array<string>}}
     */
    check() {
      const result = { skipped: null, repaired: [], buildings: [], locked: [] };
      if (this._inAttackScreen()) {
        result.skipped = t("autoRepairSkipCombat");
        this._lastSkip = result.skipped;
        return result;
      }
      this._lastSkip = null;
      const withBuildings = this.buildingsOn();
      const all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
      for (const city of Object.values(all)) {
        let name = "?";
        try {
          if (!city || !city.IsOwnBase() || city.get_IsGhostMode()) continue;
          name = city.get_Name();
          if (city.get_IsLocked()) {
            result.locked.push(name);
            continue;
          }
          if (this._repairCity(city, "units")) result.repaired.push(name);
          const attacked = typeof city.get_isAlerted === "function" && city.get_isAlerted();
          if (withBuildings && !attacked && this._repairCity(city, "buildings")) result.buildings.push(name);
        } catch (err) {
          console.error(`[ST] AutoRepair: ${name} - repair failed`, err);
        }
      }
      if (result.locked.length) {
        this._lastSkip = t("autoRepairSkipLocked", { bases: result.locked.join(", ") });
      }
      if (result.repaired.length) this._repaired("units", result.repaired, false);
      if (result.buildings.length) this._repaired("buildings", result.buildings, false);
      return result;
    }
    // ─── Shared ──────────────────────────────────────────────────────
    _inAttackScreen() {
      return ClientLib.Vis.VisMain.GetInstance().get_Mode() === ClientLib.Vis.Mode.CombatSetup;
    }
    /** RepairAll(<vis mode of kind>) if there is something to repair. @returns {boolean} repaired */
    _repairCity(city, kind) {
      const modeName = KINDS[kind].mode;
      const mode = ClientLib.Vis.Mode[modeName];
      const rep = city.get_CityRepairData();
      if (!rep || !rep.CanRepairAll(mode)) return false;
      rep.RepairAll(mode);
      const still = rep.CanRepairAll(mode);
      console.log(`[ST] AutoRepair: ${city.get_Name()} - RepairAll(${modeName}) called (${kind}); CanRepairAll before true, after ${still}`);
      return true;
    }
    _repaired(kind, names2, triggered) {
      this._lastRepairAt = Date.now();
      this._repairs += names2.length;
      const k = KINDS[kind];
      chatMessage(`[ST] ${t(triggered ? k.triggered : k.repaired, { bases: names2.join(", ") })}`);
    }
    _name(id) {
      try {
        const c = ClientLib.Data.MainData.GetInstance().get_Cities().GetCity(id);
        return c ? c.get_Name() : String(id);
      } catch {
        return String(id);
      }
    }
  };

  // plugins/auto-collect.js
  var DEFAULT_INTERVAL_MIN2 = 5;
  var MIN_INTERVAL_MIN2 = 1;
  var FIRST_CHECK_DELAY_MS2 = 10 * 1e3;
  var AutoCollect = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descAutoCollect");
    }
    constructor(config) {
      this.name = "AutoCollect";
      this.defaultEnabled = false;
      this.config = config;
      this.running = false;
      this._timer = null;
      this._lastCollectAt = 0;
      this._rounds = 0;
      this._warnedMissing = false;
    }
    async start() {
      this.running = true;
      this._schedule(FIRST_CHECK_DELAY_MS2);
      chatMessage(`[ST] ${t("autoCollectEnabled", { min: this.intervalMin() })}`);
      console.log(`[ST] AutoCollect: started (every ${this.intervalMin()} min)`);
    }
    stop() {
      this.running = false;
      if (this._timer) clearTimeout(this._timer);
      this._timer = null;
      console.log("[ST] AutoCollect: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return t("autoCollectStatusOff");
      const last = this._lastCollectAt ? new Date(this._lastCollectAt).toLocaleTimeString("de-DE", { hour12: false }) : t("autoCollectNever");
      return t("autoCollectStatusOn", { min: this.intervalMin(), last, count: this._rounds });
    }
    /** Interval from `autocollect.interval`, default 5, at least 1 minute. */
    intervalMin() {
      const v = Number(this.config.get("autocollect.interval", DEFAULT_INTERVAL_MIN2));
      if (!Number.isFinite(v)) return DEFAULT_INTERVAL_MIN2;
      return Math.max(MIN_INTERVAL_MIN2, v);
    }
    _schedule(ms) {
      if (this._timer) clearTimeout(this._timer);
      this._timer = setTimeout(() => {
        this._timer = null;
        if (!this.running) return;
        try {
          this.collect();
        } catch (err) {
          console.error("[ST] AutoCollect: collect failed", err);
        }
        if (this.running) this._schedule(this.intervalMin() * 60 * 1e3);
      }, ms);
    }
    /**
     * Collect the packages of every own, non-ghost base that has any.
     * @returns {Array<string>} names of the bases that were collected
     */
    collect() {
      const collected = [];
      const all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
      for (const city of Object.values(all)) {
        let name = "?";
        try {
          if (!city || !city.IsOwnBase() || city.get_IsGhostMode()) continue;
          name = city.get_Name();
          if (typeof city.CanCollectResources !== "function" || typeof city.CollectAllResources !== "function") {
            if (!this._warnedMissing) {
              console.warn("[ST] AutoCollect: CanCollectResources / CollectAllResources not found on City - client changed?");
              this._warnedMissing = true;
            }
            continue;
          }
          if (!city.CanCollectResources()) continue;
          city.CollectAllResources();
          collected.push(name);
          console.log(`[ST] AutoCollect: ${name} - CollectAllResources called`);
        } catch (err) {
          console.error(`[ST] AutoCollect: ${name} - collect failed`, err);
        }
      }
      if (collected.length) {
        this._lastCollectAt = Date.now();
        this._rounds++;
        chatMessage(`[ST] ${t("autoCollectCollected", { count: collected.length })}`);
      }
      return collected;
    }
  };

  // plugins/upgrade-calc.js
  var PANEL_ID7 = "st-upgradecalc-panel";
  var TOOLBAR_ID = "upgradecalc";
  var RES_TIB = 1;
  var RES_POWER = 5;
  var VIEW_CHECK_INTERVAL_MS = 1e3;
  var REFRESH_INTERVAL_MS = 3e4;
  var UpgradeCalc = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descUpgradeCalc");
    }
    constructor(config, toolbar) {
      this.name = "UpgradeCalc";
      this.defaultEnabled = false;
      this.config = config;
      this.toolbar = toolbar;
      this.running = false;
      this._panel = null;
      this._content = null;
      this._viewTimer = null;
      this._refreshTimer = null;
      this._viewKey = null;
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID,
        icon: ICONS.calc,
        label: () => t("toolbarUpgradeCalc"),
        onClick: () => this.toggle()
      });
      this._checkView();
      this._viewTimer = setInterval(() => this._checkView(), VIEW_CHECK_INTERVAL_MS);
    }
    stop() {
      this.running = false;
      this._hide();
      if (this._viewTimer) {
        clearInterval(this._viewTimer);
        this._viewTimer = null;
      }
      this.toolbar.unregister(TOOLBAR_ID);
      if (this._panel) this._panel.remove();
      this._panel = null;
      this._content = null;
      this._viewKey = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return "/st plugin enable upgradecalc";
      return t(this._isOpen() ? "upgradeCalcStatusOpen" : "upgradeCalcStatusButton");
    }
    /** Toolbar item: close the panel if open, otherwise show it for the current own city. */
    toggle() {
      if (this._isOpen()) {
        this._hide();
        return;
      }
      const city = getViewedOwnCity();
      if (!city) {
        chatMessage(`[ST] ${t("upgradeCalcOwnBaseOnly")}`);
        return;
      }
      this._ensurePanel();
      this._render(city);
      this._panel.style.display = "block";
      this._refreshTimer = setInterval(() => {
        const current = getViewedOwnCity();
        if (current) this._render(current);
      }, REFRESH_INTERVAL_MS);
    }
    /** Close the panel when the view/base changes. */
    _checkView() {
      const city = getViewedOwnCity();
      const key = city ? String(city.get_Id()) : null;
      if (key !== this._viewKey) {
        this._viewKey = key;
        this._hide();
      }
    }
    _render(city) {
      try {
        this._content.innerHTML = renderPanel2(city, getUpgradeRows(city));
      } catch (err) {
        console.error("[ST] UpgradeCalc: render failed", err);
        this._content.innerHTML = `<div style="color:#e57373;">${escapeHtml3(t("upgradeCalcError", { error: err.message }))}</div>`;
      }
    }
    _isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    _hide() {
      if (this._refreshTimer) {
        clearInterval(this._refreshTimer);
        this._refreshTimer = null;
      }
      if (this._panel) this._panel.style.display = "none";
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return this._panel;
      const panel = document.createElement("div");
      panel.id = PANEL_ID7;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: 0px;
            bottom: 40px;
            z-index: 9999;
            width: 440px;
            max-height: 60vh;
            overflow-y: auto;
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.88);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            padding: 8px 10px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "position:absolute;top:4px;right:8px;cursor:pointer;color:#999;font-size:13px;line-height:1;";
      close.addEventListener("click", () => this._hide());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      const content = document.createElement("div");
      content.style.paddingRight = "14px";
      panel.appendChild(close);
      panel.appendChild(content);
      document.body.appendChild(panel);
      this._panel = panel;
      this._content = content;
      return panel;
    }
  };
  function getViewedOwnCity() {
    try {
      const vis = ClientLib.Vis.VisMain.GetInstance();
      if (vis.get_Mode() !== ClientLib.Vis.Mode.City) return null;
      const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
      const own = cities2.get_CurrentOwnCity();
      const viewed = cities2.get_CurrentCity();
      if (!own || !viewed || own.get_Id() !== viewed.get_Id()) return null;
      return own;
    } catch {
      return null;
    }
  }
  function getUpgradeRows(city) {
    const stock = { tib: city.GetResourceCount(RES_TIB), power: city.GetResourceCount(RES_POWER) };
    const rate2 = {
      tib: city.GetResourceGrowPerHour(RES_TIB, true, true),
      power: city.GetResourceGrowPerHour(RES_POWER, true, true)
    };
    const rows = [];
    for (const { name, buildings } of getBuildingsByType(city)) {
      buildings.forEach((b, i) => {
        if (b.HasReachedMaxLevel()) return;
        const level2 = b.get_CurrentLevel();
        const cost = getUpgradeCost(b, level2 + 1);
        if (!cost) return;
        const hours = Math.max(
          hoursNeeded(cost.tib, stock.tib, rate2.tib),
          hoursNeeded(cost.power, stock.power, rate2.power)
        );
        rows.push({
          name: buildings.length > 1 ? `${name} ${i + 1}` : name,
          level: level2,
          tib: cost.tib,
          power: cost.power,
          hours
        });
      });
    }
    rows.sort((a, b) => a.hours - b.hours || a.tib + a.power - (b.tib + b.power));
    return { rows, stock, rate: rate2 };
  }
  function getBuildingsByType(city) {
    const bd = city.get_CityBuildingsData();
    const techNames = ClientLib.Base.ETechName;
    const seen = /* @__PURE__ */ new Set();
    const groups = [];
    const values = [...new Set(Object.values(techNames).filter((v) => typeof v === "number"))];
    for (const tech of values) {
      let buildings = [];
      try {
        buildings = toArray(bd.GetAllBuildingsByTechName(tech));
      } catch {
      }
      if (!buildings.length) {
        try {
          const unique = bd.GetUniqueBuildingByTechName(tech);
          if (unique) buildings = [unique];
        } catch {
        }
      }
      buildings = buildings.filter((b) => b && !seen.has(b));
      if (!buildings.length) continue;
      buildings.forEach((b) => seen.add(b));
      groups.push({ name: buildingName(buildings[0], tech), buildings });
    }
    return groups;
  }
  function getUpgradeCost(building, level2) {
    const tgd = building.get_TechGameData_Obj();
    if (!tgd) return null;
    const reqs = ClientLib.Base.Util.GetTechLevelResourceRequirements_Obj(level2, tgd);
    if (!reqs || !reqs.length) return null;
    let tib = 0, power = 0;
    for (const r of reqs) {
      if (r.Type === RES_TIB) tib += r.Count;
      else if (r.Type === RES_POWER) power += r.Count;
    }
    return { tib, power };
  }
  function hoursNeeded(cost, stock, perHour) {
    const missing = cost - stock;
    if (missing <= 0) return 0;
    if (!(perHour > 0)) return Infinity;
    return missing / perHour;
  }
  function buildingName(building, tech) {
    try {
      const tgd = building.get_TechGameData_Obj();
      if (tgd && typeof tgd.dn === "string" && tgd.dn) return tgd.dn;
      if (tgd && typeof tgd.n === "string" && tgd.n && !/^\d+$/.test(tgd.n)) return tgd.n;
    } catch {
    }
    const key = Object.keys(ClientLib.Base.ETechName).find((k) => ClientLib.Base.ETechName[k] === tech);
    return key ? key.replace(/_/g, " ") : `Tech ${tech}`;
  }
  function toArray(coll) {
    if (!coll) return [];
    if (Array.isArray(coll)) return coll;
    if (Array.isArray(coll.l)) return coll.l;
    if (coll.d) return Object.values(coll.d);
    return [];
  }
  function renderPanel2(city, { rows, stock, rate: rate2 }) {
    const td = "padding:1px 4px;";
    const num4 = td + "text-align:right;white-space:nowrap;";
    const tibColor = "color:#8bc34a;";
    const powColor = "color:#ffca28;";
    const perHour = t("upgradeCalcPerHour");
    let html = `<div style="font-weight:bold;margin-bottom:4px;color:#fff;">\u{1F527} ${t("upgradeCalcTitle")} \u2014 ${escapeHtml3(city.get_Name())}</div>`;
    html += `<div style="margin-bottom:6px;color:#aaa;"><span style="${tibColor}">${t("upgradeCalcTib")}</span> ${fmt2(stock.tib)} (+${fmt2(rate2.tib)}${perHour}) \xB7 <span style="${powColor}">${t("upgradeCalcPower")}</span> ${fmt2(stock.power)} (+${fmt2(rate2.power)}${perHour})</div>`;
    if (!rows.length) {
      return html + `<div style="color:#999;">${t("upgradeCalcAllMax")}</div>`;
    }
    html += '<table style="width:100%;border-collapse:collapse;">';
    html += `<tr style="color:#999;"><th style="${td}text-align:left;">${t("upgradeCalcBuilding")}</th><th style="${num4}">${t("upgradeCalcLevel")}</th><th style="${num4}${tibColor}">${t("upgradeCalcTib")}</th><th style="${num4}${powColor}">${t("upgradeCalcPower")}</th><th style="${num4}">${t("upgradeCalcTime")}</th></tr>`;
    for (const r of rows) {
      const ready = r.hours === 0;
      html += `<tr><td style="${td}">${escapeHtml3(r.name)}</td><td style="${num4}">${r.level}\u2192${r.level + 1}</td><td style="${num4}">${fmt2(r.tib)}</td><td style="${num4}">${fmt2(r.power)}</td><td style="${num4}${ready ? "color:#8bc34a;font-weight:bold;" : ""}">${fmtHours(r.hours)}</td></tr>`;
    }
    html += "</table>";
    return html;
  }
  function fmtHours(h) {
    if (h === 0) return t("upgradeCalcReady");
    if (!isFinite(h)) return "\u221E";
    const totalMin = Math.ceil(h * 60);
    return t("upgradeCalcHours", { h: Math.floor(totalMin / 60), m: String(totalMin % 60).padStart(2, "0") });
  }
  function fmt2(n) {
    return Math.round(n).toLocaleString("de-DE");
  }
  function escapeHtml3(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  // plugins/target-watcher.js
  function roundLevel(level2) {
    return Math.round(Number(level2) * 10) / 10;
  }
  function formatLevel(level2) {
    const l = roundLevel(level2);
    if (!Number.isFinite(l)) return "0";
    return Number.isInteger(l) ? String(l) : l.toFixed(1);
  }
  var POLL_INTERVAL_MS = 2500;
  var POST_MIN_INTERVAL_MS = 5e3;
  var NAME_MAX_LENGTH = 50;
  var PLAYER_FACTIONS2 = [1, 2];
  var BASE_VIEW_MODES = ["City", "CombatSetup", "Battleground"];
  var TargetWatcher = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descTargetWatcher");
    }
    constructor(config, apiClient) {
      this.name = "TargetWatcher";
      this.config = config;
      this.api = apiClient;
      this.running = false;
      this._timer = null;
      this._currentId = null;
      this._current = null;
      this._posted = false;
      this._lastPostAt = 0;
      this._postCount = 0;
    }
    async start() {
      this.running = true;
      if (!this.api.isConfigured) {
        chatMessage(`[ST] ${t("targetWatcherNoServer")}`);
      }
      this._tick();
      this._timer = setInterval(() => this._tick(), POLL_INTERVAL_MS);
      console.log("[ST] TargetWatcher: started");
    }
    stop() {
      this.running = false;
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      this._currentId = null;
      this._current = null;
      this._posted = false;
      console.log("[ST] TargetWatcher: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return "/st plugin enable target-watcher";
      if (!this.api.isConfigured) return t("targetWatcherStatusNoServer");
      const count = this._postCount;
      if (!this._current) return t("targetWatcherStatusIdle", { count });
      const { targetName: target, targetX: x, targetY: y } = this._current;
      return t("targetWatcherStatusWatching", { target, x, y, count });
    }
    _tick() {
      if (!this.running || !this.api.isConfigured) return;
      if (scanLockHolder()) return;
      const target = getViewedTarget();
      const id = target ? target.targetId : null;
      if (id !== this._currentId) {
        this._currentId = id;
        this._current = target;
        this._posted = false;
      }
      if (!target || this._posted) return;
      if (!(target.targetX >= 0 && target.targetY >= 0)) return;
      if (Date.now() - this._lastPostAt < POST_MIN_INTERVAL_MS) return;
      this._posted = true;
      this._lastPostAt = Date.now();
      this._report(target);
    }
    /** POST the watch, then show who else is watching this target. */
    async _report(target) {
      const ok = await this.api.request("POST", "/api/target-watch", target);
      if (ok) this._postCount++;
      const data = await this.api.request("GET", `/api/target-watch/${target.worldId}/${target.targetId}`);
      if (!data || this._currentId !== target.targetId) return;
      const others = toWatcherList(data).filter((w) => w && Number(w.playerId) !== target.playerId);
      if (!others.length) return;
      const name = (w) => escapeHtml4(w.playerName || "?");
      const targetName = escapeHtml4(target.targetName);
      if (others.length === 1) {
        chatMessage(`[ST] ${t("targetWatcherWarning", { player: name(others[0]), target: targetName, since: since(others[0].timestamp) })}`);
      } else {
        const names2 = others.map((w) => `${name(w)}${since(w.timestamp)}`).join(", ");
        chatMessage(`[ST] ${t("targetWatcherWarningMulti", { players: names2, target: targetName })}`);
      }
    }
  };
  function getViewedTarget() {
    try {
      const vis = ClientLib.Vis.VisMain.GetInstance();
      const modes = BASE_VIEW_MODES.map((m) => ClientLib.Vis.Mode[m]).filter((m) => m !== void 0);
      if (!modes.includes(vis.get_Mode())) return null;
      const md = ClientLib.Data.MainData.GetInstance();
      const city = md.get_Cities().get_CurrentCity();
      if (!city || city.get_IsGhostMode()) return null;
      if (city.IsOwnBase()) return null;
      const player = md.get_Player();
      const playerId = Number(typeof player.get_Id === "function" ? player.get_Id() : player.id) || 0;
      const playerName = String((typeof player.get_Name === "function" ? player.get_Name() : player.name) || "");
      if (!playerId || !playerName) return null;
      if (city.get_OwnerId() === playerId) return null;
      const faction = city.get_CityFaction();
      const alliance = md.get_Alliance();
      const myAllianceId = alliance ? alliance.get_Id() : 0;
      if (PLAYER_FACTIONS2.includes(faction) && myAllianceId && city.get_OwnerAllianceId() === myAllianceId) {
        return null;
      }
      const x = city.get_PosX();
      const y = city.get_PosY();
      const level2 = roundLevel(city.get_LvlBase());
      const type = getTargetType(x, y, faction);
      const label = { camp: "Camp", outpost: "Outpost", base: "FG Base", player: "Base" }[type];
      return {
        playerId,
        playerName: clip(playerName),
        targetId: Number(city.get_Id()),
        targetName: clip(city.get_Name() || `${label} L${formatLevel(level2)}`),
        targetX: Math.round(Number(x)),
        targetY: Math.round(Number(y)),
        targetLevel: Number.isFinite(level2) ? level2 : 0,
        targetType: type,
        worldId: Number(md.get_Server().get_WorldId()),
        timestamp: Math.floor(Date.now() / 1e3)
      };
    } catch {
      return null;
    }
  }
  function getTargetType(x, y, faction) {
    if (PLAYER_FACTIONS2.includes(faction)) return "player";
    try {
      const obj = ClientLib.Data.MainData.GetInstance().get_World().GetObjectFromPosition(x, y);
      if (obj && obj.Type === 3) return obj.$CampType === 2 ? "camp" : "outpost";
    } catch {
    }
    return "base";
  }
  function clip(s) {
    return String(s).trim().slice(0, NAME_MAX_LENGTH);
  }
  function toWatcherList(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.watchers)) return data.watchers;
    return [];
  }
  function since(ts) {
    const n = Number(ts);
    if (!n) return "";
    const ms = n < 1e12 ? n * 1e3 : n;
    const min = Math.max(0, Math.round((Date.now() - ms) / 6e4));
    return min < 1 ? t("targetWatcherSinceNow") : t("targetWatcherSince", { min });
  }
  function escapeHtml4(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  // plugins/attack-tracker.js
  var POLL_INTERVAL_MS2 = 2 * 60 * 1e3;
  var FIRST_POLL_DELAY_MS = 15 * 1e3;
  var HEADER_TAKE = 50;
  var SOON_DELAY_MS = 3e3;
  var SOON_MIN_GAP_MS = 30 * 1e3;
  var REQUEST_SPACING_MS = 1e3;
  var ANSWER_TIMEOUT_MS = 15 * 1e3;
  var MAX_ATTEMPTS = 3;
  var POST_MIN_INTERVAL_MS2 = 5e3;
  var POST_BATCH = 20;
  var MAX_POST_FAILURES = 5;
  var OUTBOX_MAX = 200;
  var DONE_MAX = 100;
  var BACKFILL_DAYS = 7;
  var BACKFILL_PAGE = 50;
  var BACKFILL_MAX = 500;
  var CHAT_MAX_LINES = 3;
  var OUTBOX_KEY = "st-attacks-outbox";
  var DONE_KEY_PREFIX = "st-attacks-done-";
  var REPORT_TYPE_NPC_RAID = 2;
  var REPORT_OUTCOME_DESTROYED = 1;
  var AttackTracker = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descAttackTracker");
    }
    constructor(config, apiClient, cli = null) {
      this.name = "AttackTracker";
      this.config = config;
      this.api = apiClient;
      this.cli = cli;
      this._backfillBusy = false;
      this.running = false;
      this._pollTimer = null;
      this._firstTimer = null;
      this._flushTimer = null;
      this._soonTimer = null;
      this._soonAt = -Infinity;
      this._listener = false;
      this._pollBusy = false;
      this._pending = [];
      this._inFlight = null;
      this._lastRequestAt = 0;
      this._nextRequestTimer = null;
      this._lastPostAt = 0;
      this._posting = false;
      this._logged = 0;
      this.onUnclaimed = null;
    }
    async start() {
      this.running = true;
      if (this.cli) this.cli.register("attacks", (args) => this.command(args));
      this._firstTimer = setTimeout(() => this.poll(), FIRST_POLL_DELAY_MS);
      this._pollTimer = setInterval(() => this.poll(), POLL_INTERVAL_MS2);
    }
    stop() {
      this.running = false;
      if (this.cli) this.cli.unregister("attacks");
      this._backfillBusy = false;
      for (const timer of [this._firstTimer, this._flushTimer, this._nextRequestTimer, this._soonTimer]) {
        if (timer) clearTimeout(timer);
      }
      if (this._pollTimer) clearInterval(this._pollTimer);
      if (this._inFlight && this._inFlight.timer) clearTimeout(this._inFlight.timer);
      this._pollTimer = this._firstTimer = this._flushTimer = this._nextRequestTimer = this._soonTimer = null;
      this._pending = [];
      this._inFlight = null;
      this._pollBusy = false;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.api.isConfigured) return t("attackTrackerStatusNoServer");
      return t("attackTrackerStatus", { count: this._logged, queued: loadOutbox().length });
    }
    // ─── Reports ─────────────────────────────────────────────────────
    /** Read the newest report headers and queue the new won FG attacks. */
    poll() {
      if (!this.running || this._pollBusy || !this.api.isConfigured) return;
      const util = gameUtil();
      let md, net, worldId4;
      try {
        md = ClientLib.Data.MainData.GetInstance();
        net = ClientLib.Net.CommunicationManager.GetInstance();
        worldId4 = Number(md.get_Server().get_WorldId());
      } catch {
        return;
      }
      if (!util || !worldId4 || !this._ensureListener(md, util)) return;
      this._pollBusy = true;
      try {
        net.SendSimpleCommand(
          "GetReportHeaderAll",
          { type: 1, skip: 0, take: HEADER_TAKE, sort: 1, ascending: false },
          util.createEventDelegate(ClientLib.Net.CommandResult, this, (ctx, data) => {
            this._pollBusy = false;
            this._onHeaders(worldId4, Array.isArray(data) ? data : []);
          }),
          null
        );
      } catch (e) {
        this._pollBusy = false;
        console.warn("[ST] AttackTracker: GetReportHeaderAll failed", e && e.message);
      }
      this.flush();
    }
    /** A target nearby was destroyed (CampTracker, 5.59.0): maybe by us, so look now instead of at the next poll. */
    pollSoon() {
      const now = Date.now();
      if (!this.running || this._soonTimer || now - this._soonAt < SOON_MIN_GAP_MS) return;
      this._soonAt = now;
      this._soonTimer = setTimeout(() => {
        this._soonTimer = null;
        this.poll();
      }, SOON_DELAY_MS);
    }
    _onHeaders(worldId4, headers) {
      if (!this.running) return;
      this._queue(worldId4, headers, loadDone(worldId4).cutoff);
    }
    /** Queue the loggable headers newer than `since` that are not done, pending or in flight. Returns the count. */
    _queue(worldId4, headers, since2) {
      const state = loadDone(worldId4);
      const fresh = headers.filter((h) => isLoggable(h) && h.t > since2 && !state.done.some(([id]) => id === h.i) && !(this._inFlight && this._inFlight.header.i === h.i) && !this._pending.some((p) => p.header.i === h.i)).sort((a, b) => a.t - b.t);
      for (const h of fresh) this._pending.push({ header: h, worldId: worldId4, attempts: 0 });
      this._processNext();
      return fresh.length;
    }
    /** `/st attacks backfill`. */
    command(args = []) {
      if ((args[0] || "").toLowerCase() === "backfill") return this.backfill();
      chatMessage(`[ST] ${t("attacksUsage")}`);
      return null;
    }
    /**
     * One-off deep read: header pages of BACKFILL_PAGE down to BACKFILL_MAX
     * (stops at an empty/short page or once past BACKFILL_DAYS), then every
     * loggable report of the last BACKFILL_DAYS not yet done is queued -
     * the cutoff is ignored. Resolves to {read, queued} or null.
     */
    async backfill() {
      if (!this.running) return null;
      if (!this.api.isConfigured) {
        chatMessage(`[ST] ${t("attackTrackerStatusNoServer")}`);
        return null;
      }
      if (this._backfillBusy) {
        chatMessage(`[ST] ${t("attacksBackfillBusy")}`);
        return null;
      }
      const util = gameUtil();
      let md, net, worldId4;
      try {
        md = ClientLib.Data.MainData.GetInstance();
        net = ClientLib.Net.CommunicationManager.GetInstance();
        worldId4 = Number(md.get_Server().get_WorldId());
      } catch {
        return null;
      }
      if (!util || !worldId4 || !this._ensureListener(md, util)) return null;
      this._backfillBusy = true;
      chatMessage(`[ST] ${t("attacksBackfillStart", { max: BACKFILL_MAX })}`);
      const since2 = Date.now() - BACKFILL_DAYS * 86400 * 1e3;
      const headers = [];
      try {
        for (let skip = 0; skip < BACKFILL_MAX && this.running; skip += BACKFILL_PAGE) {
          if (skip) await new Promise((r) => setTimeout(r, REQUEST_SPACING_MS));
          const page = await requestHeaders(net, util, skip, BACKFILL_PAGE);
          if (!page) break;
          headers.push(...page);
          if (page.length < BACKFILL_PAGE || page.some((h) => h.t < since2)) break;
        }
      } finally {
        this._backfillBusy = false;
      }
      if (!this.running) return null;
      const queued = this._queue(worldId4, headers, since2);
      chatMessage(`[ST] ${t("attacksBackfillDone", { read: headers.length, queued })}`);
      return { read: headers.length, queued };
    }
    _ensureListener(md, util) {
      if (this._listener) return true;
      try {
        util.attachNetEvent(
          md.get_Reports(),
          "ReportDelivered",
          ClientLib.Data.Reports.ReportDelivered,
          this,
          (rep) => this._onDelivered(rep)
        );
        this._listener = true;
        return true;
      } catch (e) {
        console.warn("[ST] AttackTracker: ReportDelivered listener not attached", e && e.message);
        return false;
      }
    }
    /** Request the next report: one at a time, REQUEST_SPACING_MS apart. */
    _processNext() {
      if (!this.running || this._inFlight || this._nextRequestTimer || !this._pending.length) return;
      const wait2 = REQUEST_SPACING_MS - (Date.now() - this._lastRequestAt);
      if (wait2 > 0) {
        this._nextRequestTimer = setTimeout(() => {
          this._nextRequestTimer = null;
          this._processNext();
        }, wait2);
        return;
      }
      const item = this._pending.shift();
      item.attempts++;
      this._inFlight = item;
      this._lastRequestAt = Date.now();
      item.timer = setTimeout(() => this._onTimeout(), ANSWER_TIMEOUT_MS);
      try {
        ClientLib.Data.MainData.GetInstance().get_Reports().RequestReportData(item.header.i);
      } catch (e) {
        clearTimeout(item.timer);
        this._onTimeout();
      }
    }
    /** ReportDelivered also fires when the player opens a report — only ours counts. */
    _onDelivered(rep) {
      const item = this._inFlight;
      let id;
      try {
        id = rep.get_Id();
      } catch {
        return;
      }
      if (!item || item.header.i !== id) return;
      clearTimeout(item.timer);
      this._inFlight = null;
      this._commit(item, { ...readLoot(rep), ...readDefenderHealth(rep), repairSeconds: readRepairSeconds(rep) });
      this._processNext();
    }
    _onTimeout() {
      const item = this._inFlight;
      this._inFlight = null;
      if (!item) return;
      if (item.attempts < MAX_ATTEMPTS) {
        this._pending.push(item);
      } else {
        console.warn(`[ST] AttackTracker: report ${item.header.i} not delivered after ${item.attempts} attempts \u2014 logged without loot`);
        this._commit(item, { tib: 0, cry: 0, credits: 0 });
      }
      this._processNext();
    }
    /** Outbox first, then the done list: a crash in between can only re-send (server dedups), never lose. */
    _commit(item, report) {
      const attack = buildAttack(item.header, item.worldId, {
        ...report,
        cpCost: cpCostOf(item.header),
        world: worldGeometry(),
        role: readOwnRole()
      });
      if (!attack) return;
      const outbox = loadOutbox();
      outbox.push({ attack, failures: 0 });
      saveOutbox(outbox.slice(-OUTBOX_MAX));
      markDone(item.worldId, item.header.i, item.header.t);
      this._scheduleFlush();
    }
    // ─── POST ────────────────────────────────────────────────────────
    _scheduleFlush() {
      if (this._flushTimer) return;
      const wait2 = Math.max(0, POST_MIN_INTERVAL_MS2 - (Date.now() - this._lastPostAt));
      this._flushTimer = setTimeout(() => {
        this._flushTimer = null;
        this.flush();
      }, wait2);
    }
    /** Send what the outbox holds — one POST, at most one per POST_MIN_INTERVAL_MS. */
    async flush() {
      if (!this.running || this._posting || !this.api.isConfigured) return;
      if (Date.now() - this._lastPostAt < POST_MIN_INTERVAL_MS2) {
        this._scheduleFlush();
        return;
      }
      const batch = loadOutbox().slice(0, POST_BATCH);
      if (!batch.length) return;
      this._posting = true;
      this._lastPostAt = Date.now();
      let result = null;
      try {
        result = await this.api.request("POST", "/api/attack", batch.map((e) => e.attack));
      } finally {
        this._posting = false;
      }
      const sent = new Set(batch.map((e) => attackKey(e.attack)));
      let outbox = loadOutbox();
      if (result) {
        outbox = outbox.filter((e) => !sent.has(attackKey(e.attack)));
        for (const { attack: a } of batch) {
          console.log(`[ST] Attack logged: ${a.targetType} lvl ${a.targetLevel} @ ${a.targetX}:${a.targetY}${a.won ? "" : " (lost)"}`);
        }
        for (const line of chatLines(batch.map((e) => e.attack))) chatMessage(`[ST] ${line}`);
        this._logged += batch.length;
        if (this.onUnclaimed && Array.isArray(result.unclaimed)) {
          for (const claim of result.unclaimed) this.onUnclaimed(claim);
        }
      } else {
        outbox = outbox.map((e) => sent.has(attackKey(e.attack)) ? { ...e, failures: (e.failures || 0) + 1 } : e).filter((e) => {
          if ((e.failures || 0) < MAX_POST_FAILURES) return true;
          console.warn(`[ST] AttackTracker: dropped after ${e.failures} failed POSTs`, e.attack);
          return false;
        });
      }
      saveOutbox(outbox);
      if (result && outbox.length) this._scheduleFlush();
    }
  };
  function isLoggable(h) {
    if (!h || h.i === void 0 || h.tp !== REPORT_TYPE_NPC_RAID) return false;
    const ad = h.ad || {};
    return !!REPORT_CAMP_TYPES[parseInt(ad.dbn, 10)] && Number.isFinite(Number(ad.dbx)) && Number.isFinite(Number(ad.dby)) && typeof h.t === "number";
  }
  function buildAttack(h, worldId4, d) {
    if (!isLoggable(h)) return null;
    const ad = h.ad;
    const level2 = Number(ad.dbl);
    const cr = parseInt(ad.cr, 10);
    const attack = {
      targetType: REPORT_CAMP_TYPES[parseInt(ad.dbn, 10)],
      targetLevel: Number.isFinite(level2) && level2 >= 0 ? level2 : 0,
      targetX: Math.round(Number(ad.dbx)),
      targetY: Math.round(Number(ad.dby)),
      lootTib: nonNeg(d.tib),
      lootCrystal: nonNeg(d.cry),
      lootCredits: nonNeg(d.credits),
      worldId: Number(worldId4),
      timestamp: h.t,
      reportId: h.i,
      won: h.s === true
    };
    if (Number.isInteger(cr) && cr >= 0) {
      attack.outcome = cr;
      attack.destroyed = cr === REPORT_OUTCOME_DESTROYED;
    }
    if (Number.isInteger(h.obi) && h.obi > 0) attack.targetId = h.obi;
    if (Number.isFinite(d.cpCost) && d.cpCost >= 0) attack.cpCost = Math.round(d.cpCost);
    if (Number.isFinite(d.rp) && d.rp >= 0) attack.rpGained = Math.round(d.rp);
    if (Number.isFinite(d.repairSeconds) && d.repairSeconds >= 0) attack.repairSeconds = Math.round(d.repairSeconds);
    for (const k of ["defenderHpStart", "defenderHpEnd"]) {
      if (Number.isFinite(d[k])) attack[k] = Math.min(100, Math.max(0, Math.round(d[k] * 10) / 10));
    }
    if (d.world) {
      attack.worldWidth = d.world.width;
      attack.worldHeight = d.world.height;
      attack.sectorCount = d.world.count;
    }
    if (d.role) attack.playerRole = d.role;
    return attack;
  }
  function chatLines(attacks) {
    if (attacks.length > CHAT_MAX_LINES) return [t("attackLoggedMany", { n: attacks.length })];
    return attacks.map((a) => t(a.won ? "attackLogged" : "attackLoggedLost", {
      type: a.targetType.charAt(0).toUpperCase() + a.targetType.slice(1),
      level: Math.floor(a.targetLevel),
      x: a.targetX,
      y: a.targetY
    }));
  }
  function cpCostOf(h) {
    try {
      const own = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d[h.bi];
      if (!own) return null;
      const cost = own.CalculateAttackCommandPointCostToCoord(Number(h.ad.dbx), Number(h.ad.dby));
      return Number.isFinite(cost) ? cost : null;
    } catch {
      return null;
    }
  }
  function readDefenderHealth(rep) {
    const get = (name) => {
      try {
        const v = typeof rep[name] === "function" ? Number(rep[name]()) : NaN;
        return Number.isFinite(v) ? v : void 0;
      } catch {
        return void 0;
      }
    };
    return { defenderHpStart: get("get_DefenderStartHealthPercent"), defenderHpEnd: get("get_DefenderEndHealthPercent") };
  }
  function readLoot(rep) {
    const E = ClientLib.Base.EResourceType;
    const get = (name, fallback) => {
      try {
        if (E[name] === void 0) return fallback;
        const v = Number(rep.GetAttackerTotalResourceReceived(E[name]));
        return Number.isFinite(v) ? v : fallback;
      } catch {
        return fallback;
      }
    };
    return { tib: get("Tiberium", 0), cry: get("Crystal", 0), credits: get("Gold", 0), rp: get("ResearchPoints", void 0) };
  }
  function readRepairSeconds(rep) {
    try {
      const v = typeof rep.GetAttackerMaxRepairTime === "function" ? Number(rep.GetAttackerMaxRepairTime()) : NaN;
      return Number.isFinite(v) ? v : void 0;
    } catch {
      return void 0;
    }
  }
  function nonNeg(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  }
  function attackKey(a) {
    return `${a.worldId}:${a.reportId}:${a.targetX}:${a.targetY}:${a.timestamp}`;
  }
  function gameUtil() {
    if (typeof webfrontend !== "undefined" && webfrontend.phe && webfrontend.phe.cnc && webfrontend.phe.cnc.Util) return webfrontend.phe.cnc.Util;
    if (typeof phe !== "undefined" && phe.cnc && phe.cnc.Util) return phe.cnc.Util;
    return null;
  }
  function requestHeaders(net, util, skip, take) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), ANSWER_TIMEOUT_MS);
      try {
        net.SendSimpleCommand(
          "GetReportHeaderAll",
          { type: 1, skip, take, sort: 1, ascending: false },
          util.createEventDelegate(ClientLib.Net.CommandResult, null, (ctx, data) => {
            clearTimeout(timer);
            resolve(Array.isArray(data) ? data : []);
          }),
          null
        );
      } catch (e) {
        clearTimeout(timer);
        console.warn("[ST] AttackTracker: GetReportHeaderAll failed", e && e.message);
        resolve(null);
      }
    });
  }
  function loadOutbox() {
    try {
      const v = JSON.parse(localStorage.getItem(OUTBOX_KEY) || "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }
  function saveOutbox(outbox) {
    try {
      localStorage.setItem(OUTBOX_KEY, JSON.stringify(outbox));
    } catch {
    }
  }
  function loadDone(worldId4) {
    try {
      const v = JSON.parse(localStorage.getItem(DONE_KEY_PREFIX + worldId4) || "null");
      if (v && Array.isArray(v.done) && typeof v.cutoff === "number") return v;
    } catch {
    }
    return { cutoff: Date.now() - BACKFILL_DAYS * 86400 * 1e3, done: [] };
  }
  function markDone(worldId4, id, time) {
    const state = loadDone(worldId4);
    if (!state.done.some(([d]) => d === id)) state.done.push([id, time]);
    state.done.sort((a, b) => a[1] - b[1]);
    while (state.done.length > DONE_MAX) {
      const [, dropped] = state.done.shift();
      state.cutoff = Math.max(state.cutoff, dropped);
    }
    try {
      localStorage.setItem(DONE_KEY_PREFIX + worldId4, JSON.stringify(state));
    } catch {
    }
  }

  // plugins/watchlist.js
  var POLL_INTERVAL_MS3 = 2500;
  var LIST_REFRESH_MS = 60 * 1e3;
  var PLAYER_FACTIONS3 = [1, 2];
  var BASE_VIEW_MODES2 = ["City", "CombatSetup", "Battleground"];
  var WatchList = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descWatchList");
    }
    constructor(config, cli, apiClient) {
      this.name = "WatchList";
      this.config = config;
      this.cli = cli;
      this.api = apiClient;
      this.running = false;
      this._timer = null;
      this._viewKey = null;
      this._warned = false;
      this._claims = null;
      this._claimsAt = 0;
      this._refreshing = null;
    }
    async start() {
      this.running = true;
      this.cli.register("watch", (args) => this.watch(args));
      this.cli.register("unwatch", (args) => this.unwatch(args));
      this._timer = setInterval(() => this._tick(), POLL_INTERVAL_MS3);
    }
    stop() {
      this.running = false;
      this.cli.unregister("watch");
      this.cli.unregister("unwatch");
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      this._viewKey = null;
      this._claims = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.api.isConfigured) return t("watchStatusNoServer");
      const me = myPlayerId();
      const own = (this._claims || []).filter((c) => c.playerId === me).length;
      return t("watchStatus", { own, total: (this._claims || []).length });
    }
    // ─── Commands ────────────────────────────────────────────────────
    /** `/st watch [force]` */
    async watch(args = []) {
      if (!this._ready()) return;
      const target = readSelectedTarget();
      if (!this._usable(target)) return;
      const force = String(args[0] || "").toLowerCase() === "force";
      const result = await this.api.request("POST", "/api/watchlist", {
        action: "claim",
        targetType: target.targetType,
        targetLevel: target.targetLevel,
        targetX: target.targetX,
        targetY: target.targetY,
        worldId: target.worldId,
        force
      });
      if (!result) {
        say(t("watchFailed"));
        return;
      }
      const others = Array.isArray(result.others) ? result.others : [];
      if (result.status === "conflict") {
        say(`\u26A0 ${t("watchConflict", { players: names(others) })}`);
        this._remember(others, result.serverTime);
        this._markWarned(target);
        return;
      }
      const vars = { type: target.targetType, level: Math.floor(target.targetLevel), x: target.targetX, y: target.targetY };
      say(t(result.status === "refreshed" ? "watchRefreshed" : "watchClaimed", vars) + (others.length ? ` ${t("watchAlsoClaimedBy", { players: names(others) })}` : ""));
      this._remember([result.claim, ...others], result.serverTime);
      this._markWarned(target);
    }
    /** `/st unwatch [all]` */
    async unwatch(args = []) {
      if (!this._ready()) return;
      if (String(args[0] || "").toLowerCase() === "all") {
        const worldId4 = currentWorldId();
        const result2 = worldId4 && await this.api.request("POST", "/api/watchlist", { action: "unclaim_all", worldId: worldId4 });
        if (!result2) {
          say(t("watchFailed"));
          return;
        }
        const removed2 = result2.removed || [];
        this._forget(removed2);
        say(t("watchUnclaimedAll", { count: removed2.length }));
        return;
      }
      const target = readSelectedTarget();
      if (!this._usable(target)) return;
      const result = await this.api.request("POST", "/api/watchlist", {
        action: "unclaim",
        targetX: target.targetX,
        targetY: target.targetY,
        worldId: target.worldId
      });
      if (!result) {
        say(t("watchFailed"));
        return;
      }
      const removed = result.removed || [];
      this._forget(removed);
      say(removed.length ? t("watchUnclaimed", { type: target.targetType, x: target.targetX, y: target.targetY }) : t("watchNothingToRemove", { x: target.targetX, y: target.targetY }));
    }
    /** AttackTracker hook: the server removed this claim because the attack on it was won. */
    notifyDefeated(claim) {
      if (!claim || !this.running) return;
      this._forget([claim]);
      say(t("watchDefeated", { type: claim.targetType, x: claim.targetX, y: claim.targetY }));
    }
    // ─── Warning while viewing ───────────────────────────────────────
    _tick() {
      if (!this.running || !this.api.isConfigured || scanLockHolder()) return;
      const target = readSelectedTarget();
      const key = target && target.targetType ? `${target.worldId}:${target.targetX}:${target.targetY}` : null;
      if (key !== this._viewKey) {
        this._viewKey = key;
        this._warned = false;
      }
      if (!key || this._warned) return;
      if (this._claims && Date.now() - this._claimsAt < LIST_REFRESH_MS) {
        this._warned = true;
        this._warnIfClaimed(target);
        return;
      }
      if (this._refreshing) return;
      this._refreshing = this._refresh(target.worldId).finally(() => {
        this._refreshing = null;
      });
    }
    async _refresh(worldId4) {
      const result = await this.api.request("POST", "/api/watchlist", { action: "list", worldId: worldId4 });
      this._claimsAt = Date.now();
      if (result && Array.isArray(result.claims)) {
        this._claims = result.claims;
        this._serverOffset = Number(result.serverTime) ? Number(result.serverTime) - Date.now() : 0;
      } else if (!this._claims) {
        this._claims = [];
      }
    }
    _markWarned(target) {
      this._viewKey = `${target.worldId}:${target.targetX}:${target.targetY}`;
      this._warned = true;
    }
    _warnIfClaimed(target) {
      const me = myPlayerId();
      const others = claimsAt(this._claims, target.targetX, target.targetY).filter((c) => c.playerId !== me);
      if (!others.length) return;
      const now = Date.now() + (this._serverOffset || 0);
      const list = others.map((c) => `${escapeHtml(c.playerName || "?")} (${ago(now - c.claimedAt)})`).join(", ");
      say(`\u26A0 ${t("watchClaimedBy", { players: list })}`, false);
    }
    // ─── Local claims cache ──────────────────────────────────────────
    /** Merge claims the server just returned into the cached list (by id, or by player + coordinate). */
    _remember(claims, serverTime) {
      if (!this._claims) return;
      for (const c of claims) {
        if (!c) continue;
        this._claims = this._claims.filter((k) => k.id !== c.id && !(k.playerId === c.playerId && k.targetX === c.targetX && k.targetY === c.targetY));
        this._claims.push(c);
      }
      if (Number(serverTime)) this._serverOffset = Number(serverTime) - Date.now();
    }
    _forget(claims) {
      if (!this._claims) return;
      const ids = new Set(claims.map((c) => c && c.id));
      this._claims = this._claims.filter((c) => !ids.has(c.id));
    }
    // ─── Checks ──────────────────────────────────────────────────────
    _ready() {
      if (!this.running) return false;
      if (!this.api.isConfigured) {
        say(t("watchNoServer"));
        return false;
      }
      return true;
    }
    _usable(target) {
      if (!target) {
        say(t("watchSelectFirst"));
        return false;
      }
      if (target.notForgotten) {
        say(t("watchOnlyForgotten"));
        return false;
      }
      if (!target.targetType) {
        say(t("watchSelectFirst"));
        return false;
      }
      return true;
    }
  };
  function readSelectedTarget() {
    try {
      const md = ClientLib.Data.MainData.GetInstance();
      const vis = ClientLib.Vis.VisMain.GetInstance();
      const baseModes = BASE_VIEW_MODES2.map((m) => ClientLib.Vis.Mode[m]).filter((m) => m !== void 0);
      let x, y, cityLevel = null, inBaseView = false;
      if (baseModes.includes(vis.get_Mode())) {
        const city = md.get_Cities().get_CurrentCity();
        if (!city || city.get_IsGhostMode() || city.IsOwnBase()) return null;
        if (PLAYER_FACTIONS3.includes(city.get_CityFaction())) return { notForgotten: true };
        x = city.get_PosX();
        y = city.get_PosY();
        cityLevel = city.get_LvlBase();
        inBaseView = true;
      } else {
        const sel = vis.get_SelectedObject();
        if (!sel || typeof sel.get_VisObjectType !== "function") return null;
        const types = ClientLib.Vis.VisObject.EObjectType;
        const type = sel.get_VisObjectType();
        if (type === types.RegionCityType) return { notForgotten: true };
        if (type !== types.RegionNPCBase && type !== types.RegionNPCCamp) return null;
        x = sel.get_RawX();
        y = sel.get_RawY();
        try {
          const city = md.get_Cities().GetCity(sel.get_Id());
          if (city && !city.get_IsGhostMode()) cityLevel = city.get_LvlBase();
        } catch {
        }
      }
      if (!(x >= 0 && y >= 0)) return null;
      const obj = md.get_World().GetObjectFromPosition(x, y);
      let targetType = null;
      let level2 = null;
      if (obj && obj.Type === 3) {
        targetType = MAP_CAMP_TYPES[obj.$CampType] || null;
        level2 = obj.$Level;
      } else if (obj && obj.Type === 2) {
        targetType = "base";
        level2 = obj.$Level;
      } else if (inBaseView) {
        targetType = "base";
      }
      if (!targetType) return null;
      if (level2 === null || level2 === void 0 || !Number.isFinite(Number(level2))) level2 = cityLevel;
      level2 = Number(level2);
      return {
        targetType,
        targetLevel: Number.isFinite(level2) && level2 >= 0 ? Math.min(level2, 100) : 0,
        targetX: Math.round(Number(x)),
        targetY: Math.round(Number(y)),
        worldId: Number(md.get_Server().get_WorldId())
      };
    } catch {
      return null;
    }
  }
  function claimsAt(claims, x, y) {
    return (claims || []).filter((c) => c && c.targetX === x && c.targetY === y);
  }
  function ago(ms) {
    const min = Math.max(0, Math.round(ms / 6e4));
    if (min < 1) return t("watchAgoNow");
    if (min < 60) return t("watchAgoMin", { n: min });
    const h = Math.round(min / 60);
    return t(h === 1 ? "watchAgoHour" : "watchAgoHours", { n: h });
  }
  function names(claims) {
    return claims.map((c) => escapeHtml(c && c.playerName || "?")).join(", ");
  }
  function myPlayerId() {
    try {
      const player = ClientLib.Data.MainData.GetInstance().get_Player();
      return Number(typeof player.get_Id === "function" ? player.get_Id() : player.id) || 0;
    } catch {
      return 0;
    }
  }
  function currentWorldId() {
    try {
      return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId()) || 0;
    } catch {
      return 0;
    }
  }
  function say(msg, withPrefix = true) {
    const text = `[ST] ${withPrefix ? "WatchList: " : ""}${msg}`;
    chatMessage(text);
    console.log(text.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
  }

  // plugins/base-info.js
  var REFRESH_MS = 2e3;
  var OWN_COLOR2 = "#00bcd4";
  var OTHER_COLOR = "#ffcc80";
  function labelText(number, levels) {
    if (!levels) return `#${number}`;
    return `#${number} ${levels.off.toFixed(1)}/${levels.def.toFixed(1)}`;
  }
  function baseNumber(ids, id) {
    const sorted = Array.from(ids).sort((a, b) => a - b);
    return sorted.indexOf(id) + 1;
  }
  function visPlayerId(vis) {
    try {
      const id = vis && typeof vis.get_PlayerId === "function" ? Number(vis.get_PlayerId()) : NaN;
      return id > 0 ? id : null;
    } catch {
      return null;
    }
  }
  var BaseInfo = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descBaseInfo");
    }
    constructor(config) {
      this.name = "BaseInfo";
      this.config = config;
      this.running = false;
      this.labels = /* @__PURE__ */ new Map();
      this.levels = /* @__PURE__ */ new Map();
      this.seen = /* @__PURE__ */ new Map();
      this._events = [];
      this._interval = null;
      this._raf = null;
    }
    async start() {
      this.running = true;
      this._events = attachMapEvents(this, () => this._reposition(), () => this._schedule());
      this._interval = setInterval(() => this.update(), REFRESH_MS);
      this.update();
      console.log("[ST] BaseInfo: started");
    }
    stop() {
      this.running = false;
      detachMapEvents(this, this._events);
      this._events = [];
      if (this._interval) {
        clearInterval(this._interval);
        this._interval = null;
      }
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      this._clear();
    }
    _schedule() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this.update();
      });
    }
    _clear() {
      for (const { el: el2 } of this.labels.values()) el2.remove();
      this.labels.clear();
    }
    /**
     * Player bases in view with number and levels.
     * @returns {Array<{id, x, y, own, number, levels}>}
     */
    collect() {
      const md = ClientLib.Data.MainData.GetInstance();
      const world = md.get_World();
      const cities2 = md.get_Cities();
      const cityType = cityObjectType();
      const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
      const gw = region.get_GridWidth();
      const gh = region.get_GridHeight();
      let ownPlayerId2 = null;
      try {
        ownPlayerId2 = md.get_Player().id;
      } catch {
      }
      let ownIds = [];
      try {
        ownIds = Object.values(cities2.get_AllCities().d).map((c) => c.get_Id());
      } catch {
      }
      const range = visibleCellRange();
      const found = [];
      for (let y = range.minY; y <= range.maxY; y++) {
        for (let x = range.minX; x <= range.maxX; x++) {
          try {
            const obj = world.GetObjectFromPosition(x, y);
            if (!obj || obj.Type !== cityType) continue;
            if (typeof obj.$Id === "undefined") continue;
            const id = obj.$Id;
            const playerId = visPlayerId(region.GetObjectFromPosition(x * gw, y * gh));
            const own = ownIds.includes(id) || ownPlayerId2 !== null && playerId === ownPlayerId2;
            if (!own) {
              if (!this.seen.has(playerId)) this.seen.set(playerId, /* @__PURE__ */ new Set());
              this.seen.get(playerId).add(id);
            }
            found.push({ id, x, y, own, playerId });
          } catch {
          }
        }
      }
      for (const base of found) {
        base.number = base.own ? baseNumber(ownIds.includes(base.id) ? ownIds : [...ownIds, base.id], base.id) : baseNumber(this.seen.get(base.playerId), base.id);
        this._readLevels(cities2, base.id);
        base.levels = this.levels.get(base.id) || null;
      }
      return found;
    }
    _readLevels(cities2, id) {
      try {
        const city = cities2.GetCity(id);
        if (!city) return;
        const off = Number(city.get_LvlOffense());
        const def = Number(city.get_LvlDefense());
        if (off > 0) this.levels.set(id, { off, def: def > 0 ? def : 0 });
      } catch {
      }
    }
    /** Rescan and render; never throws. */
    update() {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        const bases = this.collect();
        const keep = /* @__PURE__ */ new Set();
        for (const base of bases) {
          keep.add(base.id);
          let label = this.labels.get(base.id);
          if (!label) {
            label = { el: this._createElement(), x: base.x, y: base.y };
            this.labels.set(base.id, label);
          }
          label.x = base.x;
          label.y = base.y;
          const el2 = label.el;
          el2.textContent = labelText(base.number, base.levels);
          el2.style.color = base.own ? OWN_COLOR2 : OTHER_COLOR;
          el2.title = base.levels ? t("baseInfoTitle", { off: base.levels.off.toFixed(2), def: base.levels.def.toFixed(2) }) : t("baseInfoUnknown");
          this._place(label);
        }
        for (const [id, label] of this.labels) {
          if (!keep.has(id)) {
            label.el.remove();
            this.labels.delete(id);
          }
        }
      } catch (e) {
        console.warn("[ST] BaseInfo: update failed", e);
      }
    }
    _reposition() {
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        for (const label of this.labels.values()) this._place(label);
      } catch {
      }
    }
    _place(label) {
      const { left, top } = cellToScreen(label.x, label.y, 0.1, 0.1);
      const view = viewSize();
      if (top < 0 || left < 0 || top > view.height || left > view.width) {
        if (label.el.parentElement) label.el.remove();
        return;
      }
      label.el.style.left = left + "px";
      label.el.style.top = top + "px";
      addToMap(label.el);
    }
    _createElement() {
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        position: "absolute",
        pointerEvents: "none",
        zIndex: "10",
        fontFamily: "Iosevka Term",
        fontWeight: "bold",
        fontSize: "12px",
        padding: "1px 4px",
        borderRadius: "3px",
        background: "rgba(0,0,0,0.75)",
        whiteSpace: "nowrap"
      });
      el2.setAttribute("data-st-baseinfo", "1");
      return el2;
    }
  };

  // plugins/attack-range.js
  var REFRESH_MS2 = 2e3;
  function ownBases() {
    const out = [];
    try {
      const all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
      for (const city of Object.values(all)) {
        try {
          out.push({ id: city.get_Id(), x: city.get_PosX(), y: city.get_PosY() });
        } catch {
        }
      }
    } catch {
    }
    return out;
  }
  function attackRange() {
    try {
      const r = Number(ClientLib.Data.MainData.GetInstance().get_Server().get_MaxAttackDistance());
      return r > 0 ? r : null;
    } catch {
      return null;
    }
  }
  function circleBox(x, y, range) {
    const c = cellToScreen(x, y, 0.5, 0.5);
    const e = cellToScreen(x + range, y + range, 0.5, 0.5);
    const rx = Math.abs(e.left - c.left);
    const ry = Math.abs(e.top - c.top);
    return { left: c.left - rx, top: c.top - ry, width: 2 * rx, height: 2 * ry };
  }
  var AttackRange = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descAttackRange");
    }
    constructor(config) {
      this.name = "AttackRange";
      this.config = config;
      this.defaultEnabled = true;
      this.running = false;
      this.circles = /* @__PURE__ */ new Map();
      this._events = [];
      this._interval = null;
      this._range = null;
      this._onMove = () => this._reposition();
      this._onData = () => this._update();
    }
    async start() {
      this.running = true;
      this._range = attackRange();
      try {
        this._events = attachMapEvents(this, this._onMove, this._onData);
      } catch {
        this._events = [];
      }
      this._interval = setInterval(() => this._update(), REFRESH_MS2);
      this._update();
      console.log(`[ST] AttackRange: started (range ${this._range ?? "?"})`);
    }
    stop() {
      this.running = false;
      detachMapEvents(this, this._events);
      this._events = [];
      if (this._interval) {
        clearInterval(this._interval);
        this._interval = null;
      }
      for (const [, c] of this.circles) c.el.remove();
      this.circles.clear();
    }
    /** Sync the circle set with the own bases, then position them. */
    _update() {
      if (!this.running) return;
      try {
        if (!this._range) this._range = attackRange();
        const bases = ownBases();
        const keep = /* @__PURE__ */ new Set();
        for (const b of bases) {
          keep.add(b.id);
          const existing = this.circles.get(b.id);
          if (existing) {
            existing.x = b.x;
            existing.y = b.y;
          } else {
            this.circles.set(b.id, { el: this._createEl(), x: b.x, y: b.y });
          }
        }
        for (const [id, c] of this.circles) {
          if (!keep.has(id)) {
            c.el.remove();
            this.circles.delete(id);
          }
        }
        this._reposition();
      } catch (e) {
        console.warn("[ST] AttackRange: update failed", e);
      }
    }
    _createEl() {
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        position: "absolute",
        pointerEvents: "none",
        zIndex: "9",
        borderRadius: "50%",
        border: "2px dashed rgba(255,152,0,0.85)",
        background: "rgba(255,152,0,0.06)",
        boxSizing: "border-box"
      });
      el2.className = "st-attack-range";
      return el2;
    }
    /** Position every circle; hide all off the world map or off-screen. */
    _reposition() {
      if (!this.running) return;
      try {
        const visible = isWorldMapVisible() && this._range;
        const view = visible ? viewSize() : null;
        for (const [, c] of this.circles) {
          if (!visible) {
            if (c.el.parentElement) c.el.remove();
            continue;
          }
          const box = circleBox(c.x, c.y, this._range);
          const offScreen = box.left + box.width < 0 || box.top + box.height < 0 || box.left > view.width || box.top > view.height;
          if (offScreen) {
            if (c.el.parentElement) c.el.remove();
            continue;
          }
          Object.assign(c.el.style, {
            left: box.left + "px",
            top: box.top + "px",
            width: box.width + "px",
            height: box.height + "px"
          });
          if (!c.el.parentElement) addToMap(c.el);
        }
      } catch (e) {
        console.warn("[ST] AttackRange: reposition failed", e);
      }
    }
  };

  // plugins/map-labels.js
  var WATCH_POLL_MS = 10 * 1e3;
  var CLAIM_POLL_MS = 60 * 1e3;
  var ATTACK_POLL_MS = 60 * 1e3;
  var ALLIANCE_ATTACK_POLL_MS = 60 * 1e3;
  var RENDER_MS = 2e3;
  var ATTACK_MAX_AGE_MS = 7 * 24 * 3600 * 1e3;
  var NAME_MAX = 10;
  var LABEL_TOP = 1.25;
  var STATUS = {
    attacked: { rank: 3, icon: "\u2694", color: "#f44336" },
    claimed: { rank: 2, icon: "\u{1F4CC}", color: "#ff9800" },
    viewing: { rank: 1, icon: "\u{1F441}", color: "#ffeb3b" }
  };
  function truncateName(name) {
    const s = String(name || "?");
    return s.length > NAME_MAX ? s.slice(0, NAME_MAX - 1) + "\u2026" : s;
  }
  function mergeLabels(data, own = {}) {
    const out = /* @__PURE__ */ new Map();
    const add2 = (entry, status) => {
      const x = Math.round(Number(entry.x));
      const y = Math.round(Number(entry.y));
      if (!Number.isFinite(x) || !Number.isFinite(y)) return;
      const key = `${x}:${y}`;
      if (!out.has(key)) out.set(key, { x, y, players: /* @__PURE__ */ new Map() });
      const players = out.get(key).players;
      const pid = String(entry.playerId ?? entry.playerName);
      const known = players.get(pid);
      if (!known || STATUS[status].rank > STATUS[known.status].rank) {
        players.set(pid, { status, playerId: entry.playerId, playerName: entry.playerName || "?" });
      }
    };
    for (const w of data.watches || []) {
      const isOwn = own.ownId != null && Number(w.playerId) === Number(own.ownId);
      if (isOwn && Number(own.ownCurrentTargetId) !== Number(w.targetId)) continue;
      add2(w, "viewing");
    }
    for (const c of data.claims || []) add2(c, "claimed");
    for (const a of data.attacks || []) add2(a, "attacked");
    const result = /* @__PURE__ */ new Map();
    for (const [key, { x, y, players }] of out) {
      const lines = [...players.values()].sort((a, b) => STATUS[b.status].rank - STATUS[a.status].rank || String(a.playerName).localeCompare(String(b.playerName)));
      result.set(key, { x, y, lines });
    }
    return result;
  }
  function currentTarget(world, x, y) {
    try {
      const obj = world.GetObjectFromPosition(x, y);
      if (!obj) return null;
      let type = null;
      if (obj.Type === 2) type = "base";
      else if (obj.Type === 3 && obj.$CampType !== 0) type = MAP_CAMP_TYPES[obj.$CampType] || null;
      else return null;
      const level2 = typeof obj.$Level === "number" && Number.isFinite(obj.$Level) ? obj.$Level : null;
      return { type, level: level2 };
    } catch {
      return null;
    }
  }
  function sameTarget(attack, current) {
    if (!current) return false;
    if (attack.targetType && current.type && attack.targetType !== current.type) return false;
    const a = Number(attack.targetLevel);
    if (attack.targetLevel != null && Number.isFinite(a) && current.level != null && Math.floor(a) !== Math.floor(current.level)) return false;
    return true;
  }
  function isFgTarget(world, x, y) {
    try {
      const obj = world.GetObjectFromPosition(x, y);
      if (!obj) return false;
      if (obj.Type === 2) return true;
      if (obj.Type === 3) return obj.$CampType !== 0;
      return false;
    } catch {
      return false;
    }
  }
  function ownPlayer() {
    try {
      const p = ClientLib.Data.MainData.GetInstance().get_Player();
      const id = Number(typeof p.get_Id === "function" ? p.get_Id() : p.id) || null;
      const name = String((typeof p.get_Name === "function" ? p.get_Name() : p.name) || "");
      return { id, name };
    } catch {
      return { id: null, name: "" };
    }
  }
  function worldId2() {
    try {
      return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId()) || null;
    } catch {
      return null;
    }
  }
  function gameUtil2() {
    if (typeof webfrontend !== "undefined" && webfrontend.phe && webfrontend.phe.cnc && webfrontend.phe.cnc.Util) return webfrontend.phe.cnc.Util;
    if (typeof phe !== "undefined" && phe.cnc && phe.cnc.Util) return phe.cnc.Util;
    return null;
  }
  var ANSWER_TIMEOUT_MS2 = 15 * 1e3;
  var MapLabels = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descMapLabels");
    }
    constructor(config, apiClient, plugins = {}) {
      this.name = "MapLabels";
      this.config = config;
      this.api = apiClient;
      this.plugins = plugins || {};
      this.running = false;
      this.watches = [];
      this.claims = [];
      this.attacks = [];
      this.allianceAttacks = [];
      this._last = { watch: 0, claim: 0, attack: 0, alliance: 0 };
      this._busy = { watch: false, claim: false, attack: false, alliance: false };
      this.labels = /* @__PURE__ */ new Map();
      this._events = [];
      this._timer = null;
      this._renderTimer = null;
    }
    async start() {
      this.running = true;
      try {
        this._events = attachMapEvents(this, () => this._reposition(), () => this.render());
      } catch {
        this._events = [];
      }
      this._timer = setInterval(() => this.poll(), 1e3);
      this._renderTimer = setInterval(() => this.render(), RENDER_MS);
      this.poll();
      console.log("[ST] MapLabels: started");
    }
    stop() {
      this.running = false;
      detachMapEvents(this, this._events);
      this._events = [];
      if (this._timer) clearInterval(this._timer);
      if (this._renderTimer) clearInterval(this._renderTimer);
      this._timer = this._renderTimer = null;
      this._clear();
    }
    /** One-line status for `/st status`. */
    statusText() {
      return `\u{1F441} ${this.watches.length} \xB7 \u{1F4CC} ${this.claims.length} \xB7 \u2694 ${new Set(this._allAttacks().map((a) => `${a.x}:${a.y}:${a.playerId ?? a.playerName}`)).size}`;
    }
    /** Called every second: fires each source when its interval is due. Only on the world map. */
    poll(now = Date.now()) {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) return;
        const configured = !!(this.api && this.api.isConfigured);
        if (configured && now - this._last.watch >= WATCH_POLL_MS) this._fetchWatches(now);
        if (configured && now - this._last.claim >= CLAIM_POLL_MS) this._fetchClaims(now);
        if (configured && now - this._last.alliance >= ALLIANCE_ATTACK_POLL_MS) this._fetchAllianceAttacks(now);
        if (now - this._last.attack >= ATTACK_POLL_MS) this._readAttacks(now);
      } catch (e) {
        console.warn("[ST] MapLabels: poll failed", e && e.message);
      }
    }
    async _fetchWatches(now) {
      if (this._busy.watch) return;
      const wid = worldId2();
      if (!wid) return;
      this._busy.watch = true;
      this._last.watch = now;
      try {
        const data = await this.api.request("GET", `/api/target-watch/${wid}`);
        if (data && Array.isArray(data.targets)) {
          const list = [];
          for (const tg of data.targets) {
            for (const w of tg.watchers || []) {
              list.push({ x: tg.targetX, y: tg.targetY, targetId: tg.targetId, playerId: w.playerId, playerName: w.playerName });
            }
          }
          this.watches = list;
          this.render();
        }
      } catch {
      } finally {
        this._busy.watch = false;
      }
    }
    async _fetchClaims(now) {
      if (this._busy.claim) return;
      const wid = worldId2();
      if (!wid) return;
      this._busy.claim = true;
      this._last.claim = now;
      try {
        const data = await this.api.request("POST", "/api/watchlist", { action: "list", worldId: wid });
        if (data && Array.isArray(data.claims)) {
          this.claims = data.claims.map((c) => ({ x: c.targetX, y: c.targetY, playerId: c.playerId, playerName: c.playerName }));
          this.render();
        }
      } catch {
      } finally {
        this._busy.claim = false;
      }
    }
    /** Every alliance member's won attacks of the last 24 h (GET /api/attacks/alliance). */
    async _fetchAllianceAttacks(now) {
      if (this._busy.alliance) return;
      const wid = worldId2();
      if (!wid) return;
      this._busy.alliance = true;
      this._last.alliance = now;
      try {
        const data = await this.api.request("GET", `/api/attacks/alliance?worldId=${wid}`);
        if (data && Array.isArray(data.attacks)) {
          const me = ownPlayer();
          this.allianceAttacks = data.attacks.map((a) => ({
            x: a.targetX,
            y: a.targetY,
            playerName: a.playerName,
            targetType: a.targetType,
            targetLevel: a.targetLevel,
            // No playerId from the server: the own name -> the own id, so it merges with the report-based ⚔
            playerId: me.id != null && a.playerName === me.name ? me.id : void 0
          }));
          this.render();
        }
      } catch {
      } finally {
        this._busy.alliance = false;
      }
    }
    /** Own (report headers) + alliance (server) attacks, for mergeLabels. */
    _allAttacks() {
      return [...this.attacks, ...this.allianceAttacks];
    }
    /** Own won FG attacks from the report headers (read-only, same route/filter as AttackTracker). */
    _readAttacks(now) {
      if (this._busy.attack && now - this._last.attack < ANSWER_TIMEOUT_MS2) return;
      const util = gameUtil2();
      if (!util) return;
      let net;
      try {
        net = ClientLib.Net.CommunicationManager.GetInstance();
      } catch {
        return;
      }
      this._busy.attack = true;
      this._last.attack = now;
      try {
        net.SendSimpleCommand(
          "GetReportHeaderAll",
          { type: 1, skip: 0, take: 50, sort: 1, ascending: false },
          util.createEventDelegate(ClientLib.Net.CommandResult, this, (ctx, data) => {
            this._busy.attack = false;
            this._onHeaders(Array.isArray(data) ? data : []);
          }),
          null
        );
      } catch (e) {
        this._busy.attack = false;
        console.warn("[ST] MapLabels: GetReportHeaderAll failed", e && e.message);
      }
    }
    _onHeaders(headers, now = Date.now()) {
      const me = ownPlayer();
      this.attacks = headers.filter((h) => isLoggable(h) && now - h.t <= ATTACK_MAX_AGE_MS).map((h) => ({
        x: Number(h.ad.dbx),
        y: Number(h.ad.dby),
        playerId: me.id,
        playerName: me.name,
        targetType: REPORT_CAMP_TYPES[parseInt(h.ad.dbn, 10)] || null,
        targetLevel: Number.isFinite(Number(h.ad.dbl)) ? Number(h.ad.dbl) : null
      }));
      this.render();
    }
    _clear() {
      for (const { el: el2 } of this.labels.values()) el2.remove();
      this.labels.clear();
    }
    /** Rebuild the labels from the current data; never throws. */
    render() {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        const me = ownPlayer();
        const tw = this.plugins.targetWatcher;
        const world = ClientLib.Data.MainData.GetInstance().get_World();
        const attacks = this._allAttacks().filter((a) => sameTarget(a, currentTarget(world, Math.round(Number(a.x)), Math.round(Number(a.y)))));
        const merged = mergeLabels(
          { watches: this.watches, claims: this.claims, attacks },
          { ownId: me.id, ownCurrentTargetId: tw && tw.running ? tw._currentId : null }
        );
        const keep = /* @__PURE__ */ new Set();
        for (const [key, entry] of merged) {
          if (!entry.lines.length || !isFgTarget(world, entry.x, entry.y)) continue;
          keep.add(key);
          let label = this.labels.get(key);
          if (!label) {
            label = { el: this._createElement(), x: entry.x, y: entry.y };
            this.labels.set(key, label);
          }
          this._fill(label.el, entry.lines);
          this._place(label);
        }
        for (const [key, label] of this.labels) {
          if (!keep.has(key)) {
            label.el.remove();
            this.labels.delete(key);
          }
        }
      } catch (e) {
        console.warn("[ST] MapLabels: render failed", e && e.message);
      }
    }
    _fill(el2, lines) {
      el2.textContent = "";
      for (const line of lines) {
        const st = STATUS[line.status];
        const row = document.createElement("div");
        row.textContent = `${st.icon} ${truncateName(line.playerName)}`;
        row.style.color = st.color;
        el2.appendChild(row);
      }
      el2.title = lines.map((l) => `${STATUS[l.status].icon} ${l.playerName}`).join("\n");
    }
    _reposition() {
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        for (const label of this.labels.values()) this._place(label);
      } catch {
      }
    }
    _place(label) {
      const offset = this.config ? this.config.get("maplabels.offset", "auto") : "auto";
      const { left, top } = cellToScreen(label.x, label.y, 0.5, typeof offset === "number" ? offset : LABEL_TOP);
      const view = viewSize();
      if (top < 0 || left < 0 || top > view.height || left > view.width) {
        if (label.el.parentElement) label.el.remove();
        return;
      }
      label.el.style.left = left + "px";
      label.el.style.top = top + "px";
      addToMap(label.el);
    }
    _createElement() {
      const size = Math.max(11, Math.round(Number(this.config ? this.config.get("camptracker.fontsize", 20) : 20) * 0.6));
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        position: "absolute",
        transform: "translateX(-50%)",
        pointerEvents: "none",
        zIndex: "10",
        fontFamily: this.config ? this.config.get("camptracker.font", "Iosevka Term") : "Iosevka Term",
        fontWeight: "bold",
        fontSize: size + "px",
        lineHeight: "1.15",
        padding: "1px 4px",
        borderRadius: "3px",
        background: "rgba(0,0,0,0.7)",
        whiteSpace: "nowrap"
      });
      el2.setAttribute("data-st-maplabel", "1");
      return el2;
    }
  };

  // plugins/tunnel-info.js
  var REFRESH_MS3 = 5e3;
  var DEFAULT_INFLUENCE_RANGE = 6;
  var COLOR_ACTIVE = "#06ff00";
  var COLOR_BLOCKED = "#ff3600";
  var TIR_TAG = /\[tir\]([0-9])\[\/tir\]/;
  var HEX_COLOR = /^#[0-9a-f]{6}$/i;
  var DEFAULT_WIDTH = 3;
  var MAX_WIDTH = 10;
  function blockedColor(value) {
    return typeof value === "string" && HEX_COLOR.test(value.trim()) ? value.trim() : COLOR_BLOCKED;
  }
  function blockedWidth(value) {
    const n = Number(value);
    return n >= 1 ? Math.min(MAX_WIDTH, n) : DEFAULT_WIDTH;
  }
  function parseInfluenceRange(announcement) {
    const m = typeof announcement === "string" ? announcement.match(TIR_TAG) : null;
    const n = m ? parseInt(m[1], 10) : NaN;
    return n > 0 ? n : DEFAULT_INFLUENCE_RANGE;
  }
  function requiredOffense(level2, activationDiff) {
    return level2 - (Number(activationDiff) || 0);
  }
  function labelText2(level2, required) {
    return `T${fmt3(level2)} \xB7 \u2265${fmt3(required)}`;
  }
  function tunnelColor(offense, required, blocked = COLOR_BLOCKED) {
    return offense >= required ? COLOR_ACTIVE : blocked;
  }
  function fmt3(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1);
  }
  function rgba(hex, a) {
    const v = parseInt(hex.slice(1), 16);
    return `rgba(${v >> 16 & 255},${v >> 8 & 255},${v & 255},${a})`;
  }
  function circleBox2(x, y, range) {
    const c = cellToScreen(x, y, 0.5, 0.5);
    const e = cellToScreen(x + range, y + range, 0.5, 0.5);
    const rx = Math.abs(e.left - c.left);
    const ry = Math.abs(e.top - c.top);
    return { left: c.left - rx, top: c.top - ry, width: 2 * rx, height: 2 * ry };
  }
  function readInfluenceRange() {
    try {
      return parseInfluenceRange(ClientLib.Data.MainData.GetInstance().get_Alliance().get_Announcement());
    } catch {
      return DEFAULT_INFLUENCE_RANGE;
    }
  }
  function readActivationDiff() {
    try {
      return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_POIActivationLevelDifference()) || 0;
    } catch {
      return 0;
    }
  }
  function maxOwnOffense() {
    let max = 0;
    try {
      const all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
      for (const city of Object.values(all)) {
        try {
          const off = Number(city.get_LvlOffense());
          if (off > max) max = off;
        } catch {
        }
      }
    } catch {
    }
    return max;
  }
  var TunnelInfo = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descTunnelInfo");
    }
    constructor(config) {
      this.name = "TunnelInfo";
      this.config = config;
      this.running = false;
      this.tunnels = /* @__PURE__ */ new Map();
      this._events = [];
      this._interval = null;
      this._raf = null;
    }
    async start() {
      this.running = true;
      try {
        this._events = attachMapEvents(this, () => this._reposition(), () => this._schedule());
      } catch {
        this._events = [];
      }
      this._interval = setInterval(() => this.update(), REFRESH_MS3);
      this.update();
      console.log("[ST] TunnelInfo: started");
    }
    stop() {
      this.running = false;
      detachMapEvents(this, this._events);
      this._events = [];
      if (this._interval) {
        clearInterval(this._interval);
        this._interval = null;
      }
      if (this._raf) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
      this._clear();
    }
    _schedule() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this.update();
      });
    }
    _clear() {
      for (const tn of this.tunnels.values()) {
        tn.label.remove();
        tn.circle.remove();
      }
      this.tunnels.clear();
    }
    /** Tunnels in the visible cell range: [{x, y, level}]. */
    collect() {
      const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
      const gw = region.get_GridWidth();
      const gh = region.get_GridHeight();
      const poiType = ClientLib.Vis.VisObject.EObjectType.RegionPointOfInterest;
      const range = visibleCellRange();
      const found = /* @__PURE__ */ new Map();
      for (let y = range.minY; y <= range.maxY; y++) {
        for (let x = range.minX; x <= range.maxX; x++) {
          try {
            const obj = region.GetObjectFromPosition(x * gw, y * gh);
            if (!obj || obj.get_VisObjectType() !== poiType || obj.get_Type() !== 0) continue;
            const tx = obj.get_RawX();
            const ty = obj.get_RawY();
            const key = `${tx}:${ty}`;
            if (!found.has(key)) found.set(key, { x: tx, y: ty, level: Number(obj.get_Level()) });
          } catch {
          }
        }
      }
      return Array.from(found.entries());
    }
    /** Rescan and render; never throws. */
    update() {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        const influence = readInfluenceRange();
        const diff = readActivationDiff();
        const offense = maxOwnOffense();
        const blocked = blockedColor(this._cfg("tunnel.color"));
        const width = blockedWidth(this._cfg("tunnel.width"));
        const keep = /* @__PURE__ */ new Set();
        for (const [key, tunnel] of this.collect()) {
          keep.add(key);
          let tn = this.tunnels.get(key);
          if (!tn) {
            tn = { label: this._createLabel(), circle: this._createCircle(), x: tunnel.x, y: tunnel.y };
            this.tunnels.set(key, tn);
          }
          const required = requiredOffense(tunnel.level, diff);
          const color = tunnelColor(offense, required, blocked);
          const active = offense >= required;
          tn.range = influence;
          tn.label.textContent = labelText2(tunnel.level, required);
          tn.label.style.color = color;
          tn.label.title = t("tunnelInfoTitle", { level: fmt3(tunnel.level), required: fmt3(required), range: influence });
          tn.circle.style.borderColor = rgba(color, active ? 0.6 : 1);
          tn.circle.style.borderWidth = (active ? 2 : width) + "px";
          tn.circle.style.background = rgba(color, 0.05);
          this._place(tn);
        }
        for (const [key, tn] of this.tunnels) {
          if (!keep.has(key)) {
            tn.label.remove();
            tn.circle.remove();
            this.tunnels.delete(key);
          }
        }
      } catch (e) {
        console.warn("[ST] TunnelInfo: update failed", e);
      }
    }
    _cfg(key) {
      try {
        return this.config && typeof this.config.get === "function" ? this.config.get(key) : void 0;
      } catch {
        return void 0;
      }
    }
    _reposition() {
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        for (const tn of this.tunnels.values()) this._place(tn);
      } catch {
      }
    }
    _place(tn) {
      const view = viewSize();
      const pos = cellToScreen(tn.x, tn.y, 0.1, 0.1);
      const labelOn = !(pos.top < 0 || pos.left < 0 || pos.top > view.height || pos.left > view.width);
      if (labelOn) {
        tn.label.style.left = pos.left + "px";
        tn.label.style.top = pos.top + "px";
        addToMap(tn.label);
      } else if (tn.label.parentElement) {
        tn.label.remove();
      }
      if (!labelOn || !(tn.range > 0)) {
        if (tn.circle.parentElement) tn.circle.remove();
        return;
      }
      const box = circleBox2(tn.x, tn.y, tn.range);
      Object.assign(tn.circle.style, {
        left: box.left + "px",
        top: box.top + "px",
        width: box.width + "px",
        height: box.height + "px"
      });
      addToMap(tn.circle);
    }
    _createLabel() {
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        position: "absolute",
        pointerEvents: "none",
        zIndex: "10",
        fontFamily: "Iosevka Term",
        fontWeight: "bold",
        fontSize: "12px",
        padding: "1px 4px",
        borderRadius: "3px",
        background: "rgba(0,0,0,0.75)",
        whiteSpace: "nowrap"
      });
      el2.className = "st-tunnel-info";
      return el2;
    }
    _createCircle() {
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        position: "absolute",
        pointerEvents: "none",
        zIndex: "8",
        borderRadius: "50%",
        borderWidth: "2px",
        borderStyle: "dashed",
        boxSizing: "border-box"
      });
      el2.className = "st-tunnel-range";
      return el2;
    }
  };

  // plugins/formation-saver.js
  var STORAGE_KEY = "st-formations";
  var NAME_MAX2 = 30;
  function cleanName(name) {
    return String(name || "").trim().slice(0, NAME_MAX2);
  }
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : {};
      return data && typeof data === "object" ? data : {};
    } catch {
      return {};
    }
  }
  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      return true;
    } catch (e) {
      console.warn("[ST] FormationSaver: save failed", e);
      return false;
    }
  }
  function findFormation(list, name) {
    const key = cleanName(name).toLowerCase();
    return (list || []).find((f) => f.name.toLowerCase() === key) || null;
  }
  function matchUnits(saved, army) {
    const used = /* @__PURE__ */ new Set();
    const moves = [];
    const missing = [];
    for (const s of saved) {
      let best = null;
      for (const a of army) {
        if (used.has(a.id) || a.type !== s.type) continue;
        if (!best || Math.abs(a.level - s.level) < Math.abs(best.level - s.level)) best = a;
      }
      if (best) {
        used.add(best.id);
        moves.push({ id: best.id, x: s.x, y: s.y, enabled: s.enabled });
      } else {
        missing.push({ type: s.type, name: s.name, level: s.level });
      }
    }
    return { moves, missing };
  }
  function summarizeMissing(missing) {
    const counts = /* @__PURE__ */ new Map();
    for (const m of missing) {
      const name = m.name || String(m.type);
      counts.set(name, (counts.get(name) || 0) + 1);
    }
    return Array.from(counts, ([name, n]) => `${n}\xD7 ${name}`).join(", ");
  }
  function worldId3() {
    try {
      return String(ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId());
    } catch {
      return null;
    }
  }
  function inCombatSetup() {
    try {
      return ClientLib.Vis.VisMain.GetInstance().get_Mode() === ClientLib.Vis.Mode.CombatSetup;
    } catch {
      return false;
    }
  }
  function currentFormation() {
    const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
    const own = cities2.get_CurrentOwnCity();
    let targetId = 0;
    try {
      targetId = cities2.get_CurrentForeignCityId();
    } catch {
    }
    if (!targetId) {
      try {
        targetId = cities2.get_CurrentCity().get_Id();
      } catch {
      }
    }
    if (!own || !targetId || targetId === own.get_Id()) return null;
    const formation = own.get_CityArmyFormationsManager().GetFormationByTargetBaseId(targetId);
    if (!formation) return null;
    const units = formation.get_ArmyUnits();
    if (!units || !units.l) return null;
    return { formation, units: units.l, own };
  }
  function unitType(unit) {
    try {
      if (typeof unit.get_MdbUnitId === "function") return unit.get_MdbUnitId();
    } catch {
    }
    try {
      return unit.get_UnitGameData_Obj().i;
    } catch {
      return null;
    }
  }
  function unitName(unit) {
    try {
      const gd = unit.get_UnitGameData_Obj();
      return gd.dn || gd.n || String(unitType(unit));
    } catch {
      return String(unitType(unit));
    }
  }
  function unitLevel(unit) {
    try {
      return Number(unit.get_CurrentLevel()) || 0;
    } catch {
      return 0;
    }
  }
  function unitId(unit) {
    try {
      return unit.get_Id();
    } catch {
      return null;
    }
  }
  function readUnits(units) {
    return units.map((u) => ({
      type: unitType(u),
      name: unitName(u),
      level: unitLevel(u),
      x: u.get_CoordX(),
      y: u.get_CoordY(),
      enabled: typeof u.get_Enabled === "function" ? !!u.get_Enabled() : true
    }));
  }
  function moveUnit(formation, unit, x, y) {
    if (typeof unit.MoveBattleUnit === "function") {
      unit.MoveBattleUnit(x, y);
    } else if (typeof formation.MoveBattleUnit === "function") {
      formation.MoveBattleUnit(unit.get_Id(), x, y);
    }
  }
  function applyMoves(formation, units, moves) {
    const byId = new Map(units.map((u) => [unitId(u), u]));
    const at = (m) => {
      const u = byId.get(m.id);
      return u && u.get_CoordX() === m.x && u.get_CoordY() === m.y;
    };
    for (let pass = 0; pass < moves.length + 2; pass++) {
      let changed = false;
      for (const m of moves) {
        if (at(m)) continue;
        try {
          moveUnit(formation, byId.get(m.id), m.x, m.y);
          changed = true;
        } catch (e) {
          console.warn("[ST] FormationSaver: move failed", e && e.message);
        }
      }
      if (!changed) break;
    }
    for (const m of moves) {
      const u = byId.get(m.id);
      if (!u || m.enabled === void 0) continue;
      try {
        if (typeof u.set_Enabled === "function") u.set_Enabled(m.enabled);
      } catch {
      }
    }
    return moves.filter(at).length;
  }
  var FormationSaver = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descFormationSaver");
    }
    constructor(config, cli) {
      this.name = "FormationSaver";
      this.config = config;
      this.cli = cli;
      this.running = false;
    }
    async start() {
      this.running = true;
      this.cli.register("formation", (args) => this.command(args || []));
      console.log("[ST] FormationSaver: started");
    }
    stop() {
      this.running = false;
      this.cli.unregister("formation");
    }
    /** `/st formation save|load|list|delete [name]` */
    command(args) {
      if (!this.running) return;
      const [action, ...rest] = args;
      const name = cleanName(rest.join(" "));
      switch (String(action || "").toLowerCase()) {
        case "save":
          return name ? this.save(name) : say2(escapeHtml(t("formationUsage")));
        case "load":
          return name ? this.load(name) : say2(escapeHtml(t("formationUsage")));
        case "delete":
          return name ? this.remove(name) : say2(escapeHtml(t("formationUsage")));
        case "list":
          return this.list();
        default:
          return say2(escapeHtml(t("formationUsage")));
      }
    }
    save(name) {
      const ctx = this._context();
      if (!ctx) return;
      const units = readUnits(ctx.units);
      if (!units.length) return say2(t("formationNoUnits"));
      const store = loadStore();
      const list = store[ctx.world] || [];
      const existing = findFormation(list, name);
      const entry = { name, base: safeName(ctx.own), units, savedAt: Date.now() };
      store[ctx.world] = existing ? list.map((f) => f === existing ? entry : f) : [...list, entry];
      if (!saveStore(store)) return say2(t("formationStorageFailed"));
      say2(t(existing ? "formationOverwritten" : "formationSaved", { name: escapeHtml(name), count: units.length }));
    }
    load(name) {
      const ctx = this._context();
      if (!ctx) return;
      const saved = findFormation(loadStore()[ctx.world], name);
      if (!saved) return say2(t("formationNotFound", { name: escapeHtml(name) }));
      const army = ctx.units.map((u) => ({ id: unitId(u), type: unitType(u), level: unitLevel(u) }));
      const { moves, missing } = matchUnits(saved.units, army);
      const placed = applyMoves(ctx.formation, ctx.units, moves);
      const total = saved.units.length;
      let msg = t("formationLoaded", { name: escapeHtml(saved.name), placed, total });
      if (missing.length) msg += " \u2014 " + t("formationMissing", { units: escapeHtml(summarizeMissing(missing)) });
      say2(msg);
      console.log(`[ST] FormationSaver: loaded "${saved.name}" ${placed}/${total}, missing ${missing.length}`);
    }
    list() {
      const world = worldId3();
      const list = world && loadStore()[world] || [];
      if (!list.length) return say2(t("formationListEmpty"));
      say2(t("formationListHeader", { count: list.length }));
      for (const f of list) {
        const date = new Date(f.savedAt).toLocaleString(void 0, { dateStyle: "short", timeStyle: "short" });
        say2(`${escapeHtml(f.name)} \u2014 ${t("formationListLine", { count: f.units.length, base: escapeHtml(f.base || "?"), date })}`);
      }
    }
    remove(name) {
      const world = worldId3();
      if (!world) return;
      const store = loadStore();
      const list = store[world] || [];
      const found = findFormation(list, name);
      if (!found) return say2(t("formationNotFound", { name: escapeHtml(name) }));
      store[world] = list.filter((f) => f !== found);
      if (!saveStore(store)) return say2(t("formationStorageFailed"));
      say2(t("formationDeleted", { name: escapeHtml(found.name) }));
    }
    /** World + formation in the attack setup view, or null after telling the player why. */
    _context() {
      const world = worldId3();
      if (!world || !inCombatSetup()) {
        say2(t("formationNotInSetup"));
        return null;
      }
      let ctx = null;
      try {
        ctx = currentFormation();
      } catch (e) {
        console.warn("[ST] FormationSaver: formation not readable", e);
      }
      if (!ctx) {
        say2(t("formationNotInSetup"));
        return null;
      }
      return { ...ctx, world };
    }
  };
  function safeName(city) {
    try {
      return city.get_Name();
    } catch {
      return "";
    }
  }
  function say2(msg) {
    chatMessage(`[ST] ${msg}`);
  }

  // plugins/wavy.js
  var CACHE_MS = 30 * 1e3;
  var LINE_RANGE = 50;
  var LINE_COLOR = "#00bcd4";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var FALLBACK = {
    wavyTitle: "Wavy",
    wavyReach: "Forgotten bases that can attack this spot: {countW} \xB7 {waves} waves",
    wavyReachOne: "Forgotten bases that can attack this spot: {countW} \xB7 1 wave",
    wavyRange: "Forgotten bases in your attack range from here: {count}",
    wavyReachTip: "Forgotten bases within {radius} fields: they have a smaller attack range than you. This number sets the waves: up to 19 = 1, 20-29 = 2, 30-39 = 3, 40-49 = 4, 50 or more = 5.",
    wavyRangeTip: "Forgotten bases a base on this spot can attack: within {range} fields. This number does not count for the waves. The levels below belong to these bases.",
    wavyLevels: "Levels: {levels}"
  };
  function tr(key, vars) {
    const s = t(key, vars);
    if (s !== key || !(key in FALLBACK)) return s;
    return FALLBACK[key].replace(/\{(\w+)\}/g, (m, name) => vars && vars[name] !== void 0 ? String(vars[name]) : m);
  }
  var STATUS_INFOS = [
    "RegionCityStatusInfoOwn",
    "RegionCityStatusInfoAlliance",
    "RegionCityStatusInfoEnemy",
    "RegionNPCBaseStatusInfo",
    "RegionNPCCampStatusInfo",
    "RegionRuinStatusInfo"
  ];
  function wavesFor(countW) {
    return Math.min(5, Math.max(1, Math.floor(countW / 10)));
  }
  function formatLevels(levels) {
    const keys = Object.keys(levels).map(Number).sort((a, b) => b - a);
    if (!keys.length) return "-";
    return keys.map((l) => `${levels[l]}\xD7${l}`).join(", ");
  }
  function npcBaseType() {
    try {
      const v = ClientLib.Data.WorldSector.ObjectType.NPCBase;
      if (typeof v === "number") return v;
    } catch {
    }
    return 2;
  }
  function baseLevel(obj) {
    if (typeof obj.$Level === "number") return obj.$Level;
    try {
      if (typeof obj.get_BaseLevel === "function") return Number(obj.get_BaseLevel());
    } catch {
    }
    return null;
  }
  function scanWaves(world, x, y, range) {
    const type = npcBaseType();
    const floored = Math.floor(range);
    const reach = floored + 1;
    const levels = {};
    let count = 0;
    let countW = 0;
    for (let sx = x - reach; sx <= x + reach; sx++) {
      for (let sy = y - reach; sy <= y + reach; sy++) {
        const dist = Math.hypot(x - sx, y - sy);
        if (dist > range) continue;
        let obj;
        try {
          obj = world.GetObjectFromPosition(sx, sy);
        } catch {
          continue;
        }
        if (!obj || obj.Type !== type) continue;
        count++;
        if (dist <= floored) countW++;
        const level2 = baseLevel(obj);
        if (level2 !== null && Number.isFinite(level2)) levels[level2] = (levels[level2] || 0) + 1;
      }
    }
    return { count, countW, waves: wavesFor(countW), levels, range, radius: floored };
  }
  function ownBases2() {
    const out = [];
    try {
      for (const c of Object.values(ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d)) {
        try {
          out.push({ x: c.get_PosX(), y: c.get_PosY() });
        } catch {
        }
      }
    } catch {
    }
    return out;
  }
  function lineTargets(x, y, bases, range = LINE_RANGE) {
    return bases.filter((b) => !(b.x === x && b.y === y)).map((b) => ({ ...b, dist: Math.hypot(b.x - x, b.y - y) })).filter((b) => b.dist <= range);
  }
  var Wavy = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descWavy");
    }
    constructor(config) {
      this.name = "Wavy";
      this.appearsOnSelect = true;
      this.config = config;
      this.running = false;
      this._cache = /* @__PURE__ */ new Map();
      this._listeners = [];
      this._panel = null;
      this._selected = null;
      this._svg = null;
      this._events = [];
      this._warned = false;
    }
    async start() {
      this.running = true;
      this._hookPanels();
      try {
        this._events = attachMapEvents(this, () => this._drawLines(), () => this._drawLines());
      } catch {
        this._events = [];
      }
      console.log("[ST] Wavy: started");
    }
    stop() {
      this.running = false;
      for (const { widget, id } of this._listeners) {
        try {
          widget.removeListenerById(id);
        } catch {
        }
      }
      this._listeners = [];
      if (this._panel) {
        try {
          const parent = this._panel.container.getLayoutParent();
          if (parent) parent.remove(this._panel.container);
          this._panel.container.dispose();
        } catch {
        }
        this._panel = null;
      }
      detachMapEvents(this, this._events);
      this._events = [];
      this._selected = null;
      this._removeSvg();
      this._cache.clear();
    }
    /** Wave info for a position, cached CACHE_MS. */
    info(x, y, now = Date.now()) {
      const key = `${x}:${y}`;
      const hit = this._cache.get(key);
      if (hit && now - hit.at < CACHE_MS) return hit.result;
      const md = ClientLib.Data.MainData.GetInstance();
      const range = Number(md.get_Server().get_MaxAttackDistance());
      const result = scanWaves(md.get_World(), x, y, range);
      this._cache.set(key, { at: now, result });
      if (this._cache.size > 200) this._cache.delete(this._cache.keys().next().value);
      return result;
    }
    // ─── Info panel ──────────────────────────────────────────────────
    _warn(msg, e) {
      if (this._warned) return;
      this._warned = true;
      console.warn(`[ST] Wavy: ${msg}`, e && e.message ? e.message : "");
    }
    _hookPanels() {
      let region;
      try {
        region = webfrontend.gui.region;
      } catch (e) {
        this._warn("region info widgets not available \u2014 panel disabled", e);
        return;
      }
      for (const name of STATUS_INFOS) {
        try {
          const cls = region && region[name];
          if (!cls || typeof cls.getInstance !== "function") continue;
          const widget = cls.getInstance();
          const appear = widget.addListener("appear", () => this._onAppear(widget), this);
          const disappear = widget.addListener("disappear", () => this._onDisappear(widget), this);
          this._listeners.push({ widget, id: appear }, { widget, id: disappear });
        } catch (e) {
          this._warn(`could not hook ${name}`, e);
        }
      }
    }
    /** Position of the object whose info panel is shown: the selection, else the panel's own object. */
    _panelObject(widget) {
      try {
        const sel = ClientLib.Vis.VisMain.GetInstance().get_SelectedObject();
        if (sel && typeof sel.get_RawX === "function") return { x: sel.get_RawX(), y: sel.get_RawY() };
      } catch {
      }
      try {
        const parent = widget.getLayoutParent();
        const obj = parent && typeof parent.getObject === "function" ? parent.getObject() : null;
        if (obj) return { x: obj.get_RawX(), y: obj.get_RawY() };
      } catch {
      }
      return null;
    }
    _onAppear(widget) {
      if (!this.running) return;
      try {
        const pos = this._panelObject(widget);
        if (!pos) return;
        const panel = this._ensurePanel();
        if (!panel) return;
        const r = this.info(pos.x, pos.y);
        panel.title.setValue(tr("wavyTitle"));
        panel.reach.setValue(tr(r.waves === 1 ? "wavyReachOne" : "wavyReach", { countW: r.countW, waves: r.waves }));
        panel.reach.setToolTipText(tr("wavyReachTip", { radius: r.radius }));
        panel.range.setValue(tr("wavyRange", { count: r.count }));
        panel.range.setToolTipText(tr("wavyRangeTip", { range: r.range }));
        panel.levels.setValue(tr("wavyLevels", { levels: formatLevels(r.levels) }));
        widget.add(panel.container);
        this._selected = pos;
        this._drawLines();
      } catch (e) {
        this._warn("panel update failed", e);
      }
    }
    _onDisappear(widget) {
      try {
        if (this._panel && this._panel.container.getLayoutParent() !== widget) return;
      } catch {
      }
      this._selected = null;
      this._drawLines();
    }
    _ensurePanel() {
      if (this._panel) return this._panel;
      try {
        const box = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({
          marginTop: 6,
          textColor: "text-region-tooltip"
        });
        const title = new qx.ui.basic.Label("Wavy").set({ font: "font_size_14", textColor: "text-region-value" });
        const reach = new qx.ui.basic.Label("");
        const range = new qx.ui.basic.Label("");
        const levels = new qx.ui.basic.Label("").set({ textColor: "text-region-value" });
        box.add(title);
        box.add(reach);
        box.add(range);
        box.add(levels);
        this._panel = { container: box, title, reach, range, levels };
      } catch (e) {
        this._warn("could not build the panel", e);
      }
      return this._panel;
    }
    // ─── Distance lines ──────────────────────────────────────────────
    _removeSvg() {
      if (this._svg) {
        try {
          this._svg.remove();
        } catch {
        }
        this._svg = null;
      }
    }
    /** (Re)draw the lines from the selected object to nearby own bases; never throws. */
    _drawLines() {
      if (!this.running) return;
      try {
        if (!this._selected || !isWorldMapVisible()) {
          this._removeSvg();
          return;
        }
        const { x, y } = this._selected;
        const targets = lineTargets(x, y, ownBases2());
        if (!targets.length) {
          this._removeSvg();
          return;
        }
        const view = viewSize();
        const svg = this._svg || document.createElementNS(SVG_NS, "svg");
        this._svg = svg;
        while (svg.firstChild) svg.removeChild(svg.firstChild);
        svg.setAttribute("width", String(view.width));
        svg.setAttribute("height", String(view.height));
        svg.setAttribute("data-st-wavy", "1");
        Object.assign(svg.style, {
          position: "absolute",
          left: "0px",
          top: "0px",
          pointerEvents: "none",
          zIndex: "9",
          overflow: "visible"
        });
        const from = cellToScreen(x, y);
        for (const b of targets) {
          const to = cellToScreen(b.x, b.y);
          const line = document.createElementNS(SVG_NS, "line");
          line.setAttribute("x1", String(from.left));
          line.setAttribute("y1", String(from.top));
          line.setAttribute("x2", String(to.left));
          line.setAttribute("y2", String(to.top));
          line.setAttribute("stroke", LINE_COLOR);
          line.setAttribute("stroke-width", "2");
          line.setAttribute("stroke-dasharray", "6 4");
          svg.appendChild(line);
          const text = document.createElementNS(SVG_NS, "text");
          text.setAttribute("x", String((from.left + to.left) / 2));
          text.setAttribute("y", String((from.top + to.top) / 2));
          text.setAttribute("fill", LINE_COLOR);
          text.setAttribute("font-size", "13");
          text.setAttribute("font-weight", "bold");
          text.setAttribute("text-anchor", "middle");
          text.setAttribute("stroke", "rgba(0,0,0,0.8)");
          text.setAttribute("stroke-width", "3");
          text.setAttribute("paint-order", "stroke");
          text.textContent = b.dist.toFixed(1);
          svg.appendChild(text);
        }
        addToMap(svg);
      } catch (e) {
        this._warn("drawing distance lines failed", e);
      }
    }
  };

  // plugins/poi-analyser.js
  var REFRESH_MS4 = 3e3;
  var COLORS = { own: "#ffc107", enemy: "#ef5350", free: "#bdbdbd" };
  var BASE_INFOS = ["RegionCityStatusInfoOwn", "RegionCityStatusInfoAlliance"];
  var POI_INFO = "RegionPointOfInterestStatusInfo";
  function labelText3(poi) {
    return `${t(`poiShort_${poi.key}`)} ${Math.floor(poi.level)}`;
  }
  function ownerKind(ownerId, ownId) {
    if (!ownerId) return "free";
    return ownId && ownerId === ownId ? "own" : "enemy";
  }
  function bonusLines(bonuses) {
    return (bonuses || []).filter((b) => b.value > 0).sort((a, b) => KEY_ORDER.indexOf(a.key) - KEY_ORDER.indexOf(b.key)).map((b) => t(
      b.rank ? "poiBonusLineRank" : "poiBonusLine",
      { type: t(`poiName_${b.key}`), bonus: fmtBonus(b.key, b.value, true), rank: b.rank }
    ));
  }
  var PoiAnalyser = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descPoiAnalyser");
    }
    constructor(config) {
      this.name = "PoiAnalyser";
      this.appearsOnSelect = true;
      this.config = config;
      this.running = false;
      this.labels = /* @__PURE__ */ new Map();
      this._events = [];
      this._interval = null;
      this._raf = null;
      this._listeners = [];
      this._panel = null;
      this._poiPanelKey = null;
      this._warned = false;
    }
    async start() {
      this.running = true;
      try {
        this._events = attachMapEvents(this, () => this._reposition(), () => this._schedule());
      } catch {
        this._events = [];
      }
      this._interval = setInterval(() => this.update(), REFRESH_MS4);
      this._hookPanels();
      this.update();
      console.log("[ST] PoiAnalyser: started");
    }
    stop() {
      this.running = false;
      detachMapEvents(this, this._events);
      this._events = [];
      if (this._interval) clearInterval(this._interval);
      if (this._raf) cancelAnimationFrame(this._raf);
      this._interval = this._raf = null;
      for (const { widget, id } of this._listeners) {
        try {
          widget.removeListenerById(id);
        } catch {
        }
      }
      this._listeners = [];
      if (this._panel) {
        try {
          const parent = this._panel.container.getLayoutParent();
          if (parent) parent.remove(this._panel.container);
          this._panel.container.dispose();
        } catch {
        }
        this._panel = null;
      }
      this._poiPanelKey = null;
      this._clear();
    }
    /** One-line status for `/st status`. */
    statusText() {
      const n = (allianceBonuses() || []).filter((b) => b.value > 0).length;
      return t("poiStatus", { labels: this.labels.size, types: n });
    }
    _warn(msg, e) {
      if (this._warned) return;
      this._warned = true;
      console.warn(`[ST] PoiAnalyser: ${msg}`, e && e.message ? e.message : "");
    }
    // ─── Map labels ──────────────────────────────────────────────────
    _schedule() {
      if (this._raf) return;
      this._raf = requestAnimationFrame(() => {
        this._raf = null;
        this.update();
      });
    }
    _clear() {
      for (const { el: el2 } of this.labels.values()) el2.remove();
      this.labels.clear();
    }
    /** Rescan the visible POIs and render their labels; never throws. */
    update() {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        const own = ownAlliance();
        const keep = /* @__PURE__ */ new Set();
        for (const poi of visiblePois()) {
          const key = `${poi.x}:${poi.y}`;
          keep.add(key);
          let label = this.labels.get(key);
          if (!label) {
            label = { el: this._createElement(), x: poi.x, y: poi.y };
            this.labels.set(key, label);
          }
          const kind = ownerKind(poi.ownerId, own && own.id);
          label.el.textContent = labelText3(poi);
          label.el.style.color = COLORS[kind];
          label.el.title = t("poiLabelTitle", {
            type: t(`poiName_${poi.key}`),
            level: Math.floor(poi.level),
            score: fmtNumber(poiScore(poi.level)),
            owner: poi.ownerId ? poi.ownerName || `#${poi.ownerId}` : t("poiOwnerNone")
          });
          this._place(label);
        }
        for (const [key, label] of this.labels) {
          if (!keep.has(key)) {
            label.el.remove();
            this.labels.delete(key);
          }
        }
      } catch (e) {
        this._warn("update failed", e);
      }
    }
    _reposition() {
      try {
        if (!isWorldMapVisible()) {
          this._clear();
          return;
        }
        for (const label of this.labels.values()) this._place(label);
      } catch {
      }
    }
    _place(label) {
      const { left, top } = cellToScreen(label.x, label.y, 0.1, 0.1);
      const view = viewSize();
      if (top < 0 || left < 0 || top > view.height || left > view.width) {
        if (label.el.parentElement) label.el.remove();
        return;
      }
      label.el.style.left = left + "px";
      label.el.style.top = top + "px";
      addToMap(label.el);
    }
    _createElement() {
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        // Base Info's label style
        position: "absolute",
        pointerEvents: "none",
        zIndex: "10",
        fontFamily: "Iosevka Term",
        fontWeight: "bold",
        fontSize: "12px",
        padding: "1px 4px",
        borderRadius: "3px",
        background: "rgba(0,0,0,0.75)",
        whiteSpace: "nowrap"
      });
      el2.setAttribute("data-st-poi", "1");
      return el2;
    }
    // ─── Info panel ──────────────────────────────────────────────────
    _hookPanels() {
      let region;
      try {
        region = webfrontend.gui.region;
      } catch (e) {
        this._warn("region info widgets not available \u2014 panel disabled", e);
        return;
      }
      for (const name of [...BASE_INFOS, POI_INFO]) {
        try {
          const cls = region && region[name];
          if (!cls || typeof cls.getInstance !== "function") continue;
          const widget = cls.getInstance();
          const id = widget.addListener("appear", () => this._onAppear(widget, name), this);
          this._listeners.push({ widget, id });
        } catch (e) {
          this._warn(`could not hook ${name}`, e);
        }
      }
    }
    _ensurePanel() {
      if (this._panel) return this._panel;
      try {
        const box = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({
          marginTop: 6,
          textColor: "text-region-tooltip"
        });
        const title = new qx.ui.basic.Label("POI").set({ font: "font_size_14", textColor: "text-region-value" });
        const body = new qx.ui.basic.Label("").set({ rich: true, textColor: COLORS.own });
        box.add(title);
        box.add(body);
        this._panel = { container: box, title, body };
      } catch (e) {
        this._warn("could not build the panel", e);
      }
      return this._panel;
    }
    _setPanel(widget, lines, color = COLORS.own) {
      const panel = this._ensurePanel();
      if (!panel) return;
      panel.title.setValue(t("poiTitle"));
      panel.body.setValue(lines.map(escape).join("<br>"));
      panel.body.setTextColor(color);
      widget.add(panel.container);
    }
    _onAppear(widget, name) {
      if (!this.running) return;
      try {
        if (name === POI_INFO) this._showPoi(widget);
        else this._showBase(widget);
      } catch (e) {
        this._warn("panel update failed", e);
      }
    }
    _showBase(widget) {
      this._poiPanelKey = null;
      const bonuses = allianceBonuses();
      if (!bonuses) return;
      const lines = bonusLines(bonuses);
      this._setPanel(
        widget,
        lines.length ? [t("poiAllianceBonus"), ...lines] : [t("poiNone")],
        lines.length ? COLORS.own : COLORS.free
      );
    }
    /** The selected POI vis object (selection first, else the panel's own object). */
    _selectedPoi(widget) {
      try {
        const sel = ClientLib.Vis.VisMain.GetInstance().get_SelectedObject();
        if (sel && poiFromVisObject(sel)) return sel;
      } catch {
      }
      try {
        const obj = typeof widget.getObject === "function" ? widget.getObject() : null;
        if (obj && poiFromVisObject(obj)) return obj;
      } catch {
      }
      return null;
    }
    _showPoi(widget) {
      const vis = this._selectedPoi(widget);
      const poi = vis && poiFromVisObject(vis);
      if (!poi) return;
      const own = ownAlliance();
      const kind = ownerKind(poi.ownerId, own && own.id);
      const score = poiScore(poi.level);
      const head = t("poiInfoLine", {
        type: t(`poiName_${poi.key}`),
        level: Math.floor(poi.level),
        score: fmtNumber(score),
        owner: poi.ownerId ? poi.ownerName || `#${poi.ownerId}` : t("poiOwnerNone")
      });
      let key = null;
      try {
        key = `${vis.get_RawX()}:${vis.get_RawY()}`;
      } catch {
        key = `${poi.key}:${poi.level}:${poi.ownerId}`;
      }
      this._poiPanelKey = key;
      if (!own) {
        this._setPanel(widget, [head], COLORS[kind]);
        return;
      }
      const ctx = this._deltaContext(poi, own, score);
      if (!ctx) {
        this._setPanel(widget, [head], COLORS[kind]);
        return;
      }
      const direct = realPoiDelta(ctx, ctx.total);
      if (direct.value !== null) {
        this._setPanel(widget, [head, this._deltaText(poi.key, direct)], COLORS[kind]);
        return;
      }
      this._setPanel(widget, [head, t(direct.kind === "loss" ? "poiRealLoss" : "poiRealGain", { value: t("poiLoading") })], COLORS[kind]);
      this._fetchRanking(poi.poiType, own.id, (rows) => {
        if (!this.running || this._poiPanelKey !== key) return;
        const ranked = rankedPoiDelta({ ...ctx, poiOwnerId: poi.ownerId }, rows, ctx.total);
        this._setPanel(widget, [head, this._deltaText(poi.key, ranked)], COLORS[kind]);
      });
    }
    _deltaText(key, d) {
      return t(d.kind === "loss" ? "poiRealLoss" : "poiRealGain", { value: fmtBonus(key, d.value, d.kind === "gain") });
    }
    /** Rank/score of the own alliance for this POI type + the game's bonus formula. */
    _deltaContext(poi, own, score) {
      return poiDeltaContext(poi.poiType, poi.ownerId, own.id, score);
    }
    /** Other alliances' scores for this POI type (RankingGetData, read-only), cached 10 min. */
    _fetchRanking(poiType, ownId, done) {
      if (!fetchPoiRanking(poiType, ownId, done)) this._warn("RankingGetData failed");
    }
  };
  function escape(s) {
    return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  }

  // plugins/sector-hud.js
  var TICK_MS = 1e3;
  var SCAN_MS = 3e3;
  var STATUS_COLORS = { own: "#66bb6a", enemy: "#ef5350", none: "#9e9e9e" };
  function viewCenter(region) {
    const zoom = region.get_ZoomFactor() || 1;
    const midX = region.get_PosX() + region.get_ViewWidth() / (2 * zoom);
    const midY = region.get_PosY() + region.get_ViewHeight() / (2 * zoom);
    return { x: Math.floor(midX / region.get_GridWidth()), y: Math.floor(midY / region.get_GridHeight()) };
  }
  function parseCoords(text) {
    const nums = String(text || "").match(/\d+/g);
    if (!nums || nums.length < 2) return null;
    return { x: Number(nums[0]), y: Number(nums[1]) };
  }
  function insertAt(value, from, to, tag) {
    const before = value.slice(0, from);
    const gap = before && !/\s$/.test(before) ? " " : "";
    return before + gap + tag + value.slice(to);
  }
  var SectorHud = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descSectorHud");
    }
    constructor(config) {
      this.name = "SectorHud";
      this.config = config;
      this.running = false;
      this.seen = /* @__PURE__ */ new Map();
      this.el = null;
      this._timer = null;
      this._lastScan = 0;
      this._warned = false;
    }
    async start() {
      this.running = true;
      this._timer = setInterval(() => this.tick(), TICK_MS);
      this.tick();
      console.log("[ST] SectorHud: started");
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      if (this.el) {
        this.el.remove();
        this.el = null;
      }
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("sectorHudStatus", { n: this.seen.size });
    }
    /** All known POIs: seen on the map + the complete own list (own wins). */
    knownPois(ownId) {
      const all = new Map(this.seen);
      for (const p of ownedPois()) all.set(`${p.x}:${p.y}`, { x: p.x, y: p.y, ownerId: ownId });
      return [...all.values()];
    }
    tick(now = Date.now()) {
      if (!this.running) return;
      try {
        if (!isWorldMapVisible()) {
          if (this.el) this.el.style.display = "none";
          return;
        }
        if (now - this._lastScan >= SCAN_MS) {
          this._lastScan = now;
          for (const p of visiblePois()) this.seen.set(`${p.x}:${p.y}`, { x: p.x, y: p.y, ownerId: p.ownerId });
        }
        this.render();
      } catch (e) {
        if (!this._warned) {
          this._warned = true;
          console.warn("[ST] SectorHud: update failed", e && e.message);
        }
      }
    }
    render() {
      const geo = worldGeometry();
      if (!geo) return;
      const c = viewCenter(ClientLib.Vis.VisMain.GetInstance().get_Region());
      const here = sectorNo(c.x, c.y, geo.width, geo.height, geo.count);
      const own = ownAlliance();
      const summary = sectorSummary(this.knownPois(own && own.id), own && own.id, geo);
      const cur = summary[here];
      const el2 = this._ensureElement();
      el2.style.display = "";
      el2.textContent = "";
      const line1 = document.createElement("div");
      const coords = document.createElement("span");
      coords.textContent = `${c.x}:${c.y} `;
      const sec = document.createElement("span");
      sec.textContent = `[${sectorAbbr(here)}]`;
      sec.style.color = STATUS_COLORS[cur.status];
      sec.style.fontWeight = "bold";
      const poi = document.createElement("span");
      poi.textContent = " \xB7 " + t("sectorHudPoi", { own: cur.own, enemy: cur.enemy, free: cur.free });
      line1.append(coords, sec, poi);
      const line2 = document.createElement("div");
      line2.style.marginTop = "1px";
      for (const s of summary) {
        const chip = document.createElement("span");
        chip.textContent = `${sectorAbbr(s.sector)} ${s.own}`;
        chip.style.color = STATUS_COLORS[s.status];
        chip.style.marginRight = "6px";
        if (s.sector === here) chip.style.textDecoration = "underline";
        line2.appendChild(chip);
      }
      el2.append(line1, line2);
      el2.title = [
        ...summary.map((s) => `${sectorAbbr(s.sector)}: ${t("sectorHudPoi", { own: s.own, enemy: s.enemy, free: s.free })}`),
        t("sectorHudSeenNote"),
        t("sectorHudClickNote")
      ].join("\n");
    }
    _ensureElement() {
      if (this.el) return this.el;
      const el2 = document.createElement("div");
      Object.assign(el2.style, {
        // top-left, right of the game's own corner menu
        position: "fixed",
        left: "128px",
        top: "0px",
        zIndex: "100000",
        padding: "2px 8px",
        background: "rgba(0,0,0,0.75)",
        borderRadius: "0 0 4px 4px",
        color: "#ffffff",
        fontFamily: "Iosevka Term, monospace",
        fontSize: "11px",
        lineHeight: "1.35",
        cursor: "pointer",
        userSelect: "none",
        whiteSpace: "nowrap"
      });
      el2.setAttribute("data-st-sectorhud", "1");
      el2.addEventListener("mousedown", (e) => {
        if (e.button === 0) this._pasteCoords();
        if (e.button === 2) this._jumpCoords();
      });
      el2.addEventListener("contextmenu", (e) => e.preventDefault());
      document.body.appendChild(el2);
      this.el = el2;
      return el2;
    }
    /** Left click: "[coords]x:y[/coords]" into the chat input at the cursor. */
    _pasteCoords() {
      try {
        const c = viewCenter(ClientLib.Vis.VisMain.GetInstance().get_Region());
        const input = qx.core.Init.getApplication().getChat().getChatWidget().getEditable();
        const dom = input.getContentElement().getDomElement();
        const value = dom.value || "";
        const from = typeof dom.selectionStart === "number" ? dom.selectionStart : value.length;
        const to = typeof dom.selectionEnd === "number" ? dom.selectionEnd : from;
        input.setValue(insertAt(value, from, to, `[coords]${c.x}:${c.y}[/coords]`));
      } catch (e) {
        console.warn("[ST] SectorHud: paste coords failed", e && e.message);
      }
    }
    /** Right click: ask for coordinates and centre the map there. */
    _jumpCoords() {
      try {
        const c = parseCoords(window.prompt(t("sectorHudJumpPrompt")));
        if (c) ClientLib.Vis.VisMain.GetInstance().get_Region().CenterGridPosition(c.x, c.y);
      } catch (e) {
        console.warn("[ST] SectorHud: jump failed", e && e.message);
      }
    }
  };

  // plugins/movable-menu.js
  var SCAN_MS2 = 1e3;
  var HEADER_PX = 40;
  var DRAG_THRESHOLD_PX2 = 4;
  var MIN_VISIBLE_PX2 = 80;
  var MAX_ENTRIES = 60;
  var STORE_KEY = "MovableMenu.positions";
  function clampPosition2(left, top, w, vw, vh) {
    const minLeft = -Math.max(0, w - MIN_VISIBLE_PX2);
    const maxLeft = Math.max(0, vw - MIN_VISIBLE_PX2);
    return {
      left: Math.round(Math.min(Math.max(left, minLeft), maxLeft)),
      top: Math.round(Math.min(Math.max(top, 0), Math.max(0, vh - 30)))
    };
  }
  function widgetId(w) {
    const cls = String(w && w.classname || "");
    if (cls === "webfrontend.gui.OverlayWindow" && typeof w.getCaption === "function") {
      const cap = String(w.getCaption() || "").replace(/[\d()]/g, "").trim();
      if (cap) return `${cls}:${cap}`;
    }
    return cls;
  }
  function domOf(widget) {
    try {
      const el2 = typeof widget.getContainerElement === "function" ? widget.getContainerElement() : widget.getContentElement();
      return el2 && el2.getDomElement() || null;
    } catch {
      return null;
    }
  }
  function windowClass() {
    try {
      return qx.ui.window.Window;
    } catch {
      return null;
    }
  }
  function overlayClass() {
    try {
      return webfrontend.gui.MenuOverlayWidget;
    } catch {
      return null;
    }
  }
  var MovableMenu = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descMovableMenu");
    }
    constructor(config) {
      this.name = "MovableMenu";
      this.config = config;
      this.running = false;
      this._timer = null;
      this._hooked = /* @__PURE__ */ new Set();
      this._qxListeners = [];
      this._domListeners = [];
      this._madeMovable = [];
      this._shifted = /* @__PURE__ */ new Set();
      this._attached = /* @__PURE__ */ new Set();
      this._warned = false;
    }
    async start() {
      this.running = true;
      this._timer = setInterval(() => this.scan(), SCAN_MS2);
      this.scan();
      console.log("[ST] MovableMenu: started");
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      for (const { widget, id } of this._qxListeners) {
        try {
          widget.removeListenerById(id);
        } catch {
        }
      }
      for (const { el: el2, type, fn, capture } of this._domListeners) el2.removeEventListener(type, fn, capture);
      for (const win of this._madeMovable) {
        try {
          win.setMovable(false);
        } catch {
        }
      }
      for (const el2 of this._shifted) el2.style.transform = "";
      this._qxListeners = [];
      this._domListeners = [];
      this._madeMovable = [];
      this._shifted.clear();
      this._attached.clear();
      this._hooked.clear();
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("movableMenuStatus", { n: Object.keys(this._positions()).length });
    }
    // ─── Storage ─────────────────────────────────────────────────────
    _positions() {
      const p = this.config.get(STORE_KEY, {});
      return p && typeof p === "object" ? p : {};
    }
    _save(id, pos) {
      const all = this._positions();
      delete all[id];
      all[id] = pos;
      const keys = Object.keys(all);
      for (const k of keys.slice(0, Math.max(0, keys.length - MAX_ENTRIES))) delete all[k];
      this.config.set(STORE_KEY, all);
    }
    // ─── Scan ────────────────────────────────────────────────────────
    /** Root + desktop children that are game windows or menu overlays. */
    candidates() {
      const out = [];
      let app;
      try {
        app = qx.core.Init.getApplication();
      } catch {
        return out;
      }
      for (const getter of ["getRoot", "getDesktop"]) {
        try {
          const parent = typeof app[getter] === "function" ? app[getter]() : null;
          if (parent) {
            for (const c of parent.getChildren()) if (!out.includes(c)) out.push(c);
          }
        } catch {
        }
      }
      return out;
    }
    scan() {
      if (!this.running) return;
      try {
        const Win = windowClass();
        const Overlay = overlayClass();
        for (const w of this.candidates()) {
          if (this._hooked.has(w)) continue;
          if (Overlay && w instanceof Overlay) this._hookOverlay(w);
          else if (Win && w instanceof Win && widgetId(w).startsWith("webfrontend.")) this._hookWindow(w);
        }
      } catch (e) {
        if (!this._warned) {
          this._warned = true;
          console.warn("[ST] MovableMenu: scan failed", e && e.message);
        }
      }
    }
    _listen(widget, type, fn) {
      const id = widget.addListener(type, fn, this);
      this._qxListeners.push({ widget, id });
    }
    _domListen(el2, type, fn, capture = false) {
      el2.addEventListener(type, fn, capture);
      this._domListeners.push({ el: el2, type, fn, capture });
    }
    _viewport() {
      return { vw: window.innerWidth || 1024, vh: window.innerHeight || 768 };
    }
    // ─── qx windows ──────────────────────────────────────────────────
    _hookWindow(win) {
      this._hooked.add(win);
      try {
        if (typeof win.getMovable === "function" && !win.getMovable()) {
          win.setMovable(true);
          this._madeMovable.push(win);
        }
      } catch {
      }
      this._listen(win, "appear", () => {
        this._attachWindowDom(win);
        this._restoreWindow(win);
        setTimeout(() => this._restoreWindow(win), 0);
      });
      if (win.isVisible && win.isVisible()) {
        this._attachWindowDom(win);
        this._restoreWindow(win);
      }
    }
    _attachWindowDom(win) {
      const el2 = domOf(win);
      if (!el2 || this._attached.has(el2)) return;
      this._attached.add(el2);
      this._domListen(el2, "mousedown", () => {
        const start = { ...win.getLayoutProperties() || {} };
        const up = () => {
          document.removeEventListener("mouseup", up, true);
          setTimeout(() => this._saveWindow(win, start), 0);
        };
        document.addEventListener("mouseup", up, true);
      }, true);
    }
    _saveWindow(win, start) {
      if (!this.running) return;
      const p = win.getLayoutProperties() || {};
      if (typeof p.left !== "number" || typeof p.top !== "number") return;
      if (p.left === start.left && p.top === start.top) return;
      this._save(widgetId(win), { left: p.left, top: p.top });
    }
    _restoreWindow(win) {
      if (!this.running) return;
      const pos = this._positions()[widgetId(win)];
      if (!pos || typeof pos.left !== "number") return;
      const b = win.getBounds && win.getBounds() || {};
      const { vw, vh } = this._viewport();
      const c = clampPosition2(pos.left, pos.top, b.width || 0, vw, vh);
      const cur = win.getLayoutProperties() || {};
      if (cur.left !== c.left || cur.top !== c.top) win.moveTo(c.left, c.top);
    }
    // ─── Menu overlays ───────────────────────────────────────────────
    _hookOverlay(ov) {
      this._hooked.add(ov);
      this._listen(ov, "appear", () => {
        this._attachOverlayDom(ov);
        this._restoreOverlay(ov);
      });
      if (ov.isVisible && ov.isVisible()) {
        this._attachOverlayDom(ov);
        this._restoreOverlay(ov);
      }
    }
    _offset(el2) {
      const m = /translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/.exec(el2.style.transform || "");
      return m ? { dx: Number(m[1]), dy: Number(m[2]) } : { dx: 0, dy: 0 };
    }
    /** Clamp a translate offset so the overlay stays reachable, then apply it. */
    _shift(el2, dx, dy) {
      const cur = this._offset(el2);
      const r = el2.getBoundingClientRect();
      const baseLeft = r.left - cur.dx;
      const baseTop = r.top - cur.dy;
      const { vw, vh } = this._viewport();
      const c = clampPosition2(baseLeft + dx, baseTop + dy, r.width, vw, vh);
      const off = { dx: c.left - Math.round(baseLeft), dy: c.top - Math.round(baseTop) };
      el2.style.transform = off.dx || off.dy ? `translate(${off.dx}px, ${off.dy}px)` : "";
      this._shifted.add(el2);
      return off;
    }
    _restoreOverlay(ov) {
      if (!this.running) return;
      const el2 = domOf(ov);
      const pos = this._positions()[widgetId(ov)];
      if (el2 && pos && typeof pos.dx === "number") this._shift(el2, pos.dx, pos.dy);
    }
    _attachOverlayDom(ov) {
      const el2 = domOf(ov);
      if (!el2 || this._attached.has(el2)) return;
      this._attached.add(el2);
      this._domListen(el2, "mousedown", (e) => {
        if (!this.running || e.button !== 0) return;
        const r = el2.getBoundingClientRect();
        if (e.clientY - r.top > HEADER_PX) return;
        const start = { x: e.clientX, y: e.clientY, ...this._offset(el2) };
        let dragging = false;
        let off = null;
        const move = (ev) => {
          const dx = ev.clientX - start.x;
          const dy = ev.clientY - start.y;
          if (!dragging && Math.abs(dx) < DRAG_THRESHOLD_PX2 && Math.abs(dy) < DRAG_THRESHOLD_PX2) return;
          if (!dragging) {
            dragging = true;
            document.body.style.userSelect = "none";
          }
          off = this._shift(el2, start.dx + dx, start.dy + dy);
        };
        const up = () => {
          document.removeEventListener("mousemove", move, true);
          document.removeEventListener("mouseup", up, true);
          if (!dragging) return;
          document.body.style.userSelect = "";
          if (off) this._save(widgetId(ov), off);
          const swallow = (ev) => {
            ev.stopPropagation();
            ev.preventDefault();
          };
          document.addEventListener("click", swallow, true);
          setTimeout(() => document.removeEventListener("click", swallow, true), 0);
        };
        document.addEventListener("mousemove", move, true);
        document.addEventListener("mouseup", up, true);
      }, true);
    }
  };

  // plugins/transfer-all.js
  var COST_OK = "#ffffff";
  var COST_TOO_HIGH = "#ef5350";
  function resourceTypes() {
    const e = ClientLib.Base.EResourceType;
    return [{ key: "tib", type: e.Tiberium }, { key: "cry", type: e.Crystal }];
  }
  function tradeOk(city) {
    try {
      return city.CanTrade() === ClientLib.Data.ETradeError.None;
    } catch {
      return false;
    }
  }
  function freeStorage(city, type) {
    try {
      const max = Number(city.GetResourceMaxStorage(type));
      if (!(max > 0)) return Infinity;
      return Math.max(0, Math.floor(max - Number(city.GetResourceCount(type))));
    } catch {
      return Infinity;
    }
  }
  function planTransfers(target, sources, credits2) {
    const items = [];
    const skippedFull = [];
    let skippedCredits = 0;
    let left = Number(credits2);
    if (!Number.isFinite(left)) left = Infinity;
    if (!tradeOk(target)) return { items, skippedFull, skippedCredits, cost: 0 };
    for (const { key, type } of resourceTypes()) {
      let free = freeStorage(target, type);
      if (free <= 0) {
        skippedFull.push(key);
        continue;
      }
      for (const source of sources) {
        if (free <= 0) break;
        if (source === target || !tradeOk(source)) continue;
        const amount = Math.min(Math.floor(Number(source.GetResourceCount(type)) || 0), free);
        if (amount <= 0) continue;
        const cost = Number(source.CalculateTradeCostToCoord(target.get_PosX(), target.get_PosY(), amount)) || 0;
        if (cost > left) {
          skippedCredits++;
          continue;
        }
        left -= cost;
        free -= amount;
        items.push({ source, type, key, amount, cost });
      }
    }
    return { items, skippedFull, skippedCredits, cost: items.reduce((s, i) => s + i.cost, 0) };
  }
  function ownCities() {
    const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
    return { target: cities2.get_CurrentOwnCity(), all: Object.values(cities2.get_AllCities().d) };
  }
  function credits() {
    try {
      return ClientLib.Data.MainData.GetInstance().get_Player().GetCreditsCount();
    } catch {
      return Infinity;
    }
  }
  function fmt4(n) {
    try {
      return String(phe.cnc.gui.util.Numbers.formatNumbersCompactAfterMillion(n));
    } catch {
      return fmtNumber(n);
    }
  }
  var TransferAll = class _TransferAll {
    /** Short description for `/st help`. */
    get description() {
      return t("descTransferAll");
    }
    constructor(config) {
      this.name = "TransferAll";
      this.config = config;
      this.running = false;
      this.busy = false;
      this._widgets = null;
      this._listeners = [];
      this._timer = null;
    }
    async start() {
      this.running = true;
      if (!this._install()) {
        let tries = 0;
        this._timer = setInterval(() => {
          if (this._install() || ++tries >= 30) {
            clearInterval(this._timer);
            this._timer = null;
            if (!this._widgets) console.warn("[ST] TransferAll: transfer panel not found \u2014 no button");
          }
        }, 2e3);
      }
      console.log("[ST] TransferAll: started");
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      for (const { widget, id } of this._listeners) {
        try {
          widget.removeListenerById(id);
        } catch {
        }
      }
      this._listeners = [];
      if (this._widgets) {
        const { container, button, check: check2, cost } = this._widgets;
        for (const w of [button, check2, cost]) {
          try {
            container.remove(w);
            w.dispose();
          } catch {
          }
        }
        this._widgets = null;
      }
    }
    /** The overlay's container the original adds its button to, or null. */
    static findContainer() {
      try {
        const overlay = webfrontend.gui.trade.TradeOverlay.getInstance();
        const parts = overlay.getLayoutChildren()[13].getLayoutChildren()[1].getLayout()._getLayoutChildren();
        const container = parts[3];
        return container && typeof container.add === "function" ? { overlay, container } : null;
      } catch {
        return null;
      }
    }
    _install() {
      if (this._widgets || !this.running) return !!this._widgets;
      const found = _TransferAll.findContainer();
      if (!found) return false;
      const { overlay, container } = found;
      const button = new webfrontend.ui.SoundButton(t("transferAllButton")).set({
        width: 90,
        enabled: false,
        toolTipText: t("transferAllTooltip")
      });
      const check2 = new qx.ui.form.CheckBox("");
      check2.setToolTipText(t("transferAllCheckTooltip"));
      const cost = new qx.ui.basic.Label("").set({ textColor: COST_OK });
      const on = (widget, type, fn) => this._listeners.push({ widget, id: widget.addListener(type, fn, this) });
      on(check2, "changeValue", () => this._onCheck());
      on(button, "click", () => this.transfer());
      on(overlay, "appear", () => check2.setValue(false));
      container.add(button, { right: 2, top: 100 });
      container.add(check2, { right: 96, top: 104 });
      container.add(cost, { right: 2, top: 126 });
      this._widgets = { container, button, check: check2, cost };
      return true;
    }
    /** Checkbox: show the cost of transferring everything, arm the button. */
    _onCheck() {
      const { button, check: check2, cost } = this._widgets;
      const armed = !!check2.getValue();
      button.setEnabled(armed && !this.busy);
      if (!armed) {
        cost.setValue("");
        return;
      }
      try {
        const { target, all } = ownCities();
        const plan = planTransfers(target, all, Infinity);
        cost.setValue(t("transferAllCost", { cost: fmt4(plan.cost) }));
        cost.setTextColor(plan.cost > credits() ? COST_TOO_HIGH : COST_OK);
      } catch (e) {
        cost.setValue("");
        console.warn("[ST] TransferAll: cost calculation failed", e && e.message);
      }
    }
    /** Send the plan's SelfTrade commands one by one. */
    async transfer() {
      if (this.busy) return;
      let target;
      let plan;
      try {
        const c = ownCities();
        target = c.target;
        plan = planTransfers(target, c.all, credits());
      } catch (e) {
        console.warn("[ST] TransferAll: transfer failed", e && e.message);
        return;
      }
      this.busy = true;
      if (this._widgets) {
        this._widgets.check.setValue(false);
        this._widgets.button.setEnabled(false);
      }
      const done = { tib: 0, cry: 0 };
      let failed = 0;
      for (const item of plan.items) {
        let ok = await this._send(target, item);
        if (!ok) ok = await this._send(target, item);
        if (ok) done[item.key] += item.amount;
        else failed++;
      }
      this.busy = false;
      const name = String(target.get_Name());
      const skipped2 = [
        ...plan.skippedFull.map((k) => t("transferAllSkippedFull", { res: t(`poiShort_${k}`) })),
        ...plan.skippedCredits ? [t("transferAllSkippedCredits", { n: plan.skippedCredits })] : [],
        ...failed ? [t("transferAllFailed", { n: failed })] : []
      ];
      if (done.tib || done.cry) {
        console.log(`[ST] Transferred all resources to ${name} (tib ${fmtNumber(done.tib)}, cry ${fmtNumber(done.cry)})` + (skipped2.length ? ` \u2014 ${skipped2.join(", ")}` : ""));
      } else {
        console.log(`[ST] TransferAll: nothing transferred to ${name}` + (skipped2.length ? ` \u2014 ${skipped2.join(", ")}` : ""));
      }
      return { done, failed, skippedFull: plan.skippedFull, skippedCredits: plan.skippedCredits };
    }
    /** One SelfTrade; resolves true when the server answered 0 (ok). */
    _send(target, item) {
      return new Promise((resolve) => {
        try {
          ClientLib.Net.CommunicationManager.GetInstance().SendCommand("SelfTrade", {
            targetCityId: target.get_Id(),
            sourceCityId: item.source.get_Id(),
            resourceType: item.type,
            amount: item.amount
          }, phe.cnc.Util.createEventDelegate(
            ClientLib.Net.CommandResult,
            this,
            (ctx, result) => resolve(Number(result) === 0)
          ), null, true);
        } catch (e) {
          console.warn("[ST] TransferAll: SelfTrade failed", e && e.message);
          resolve(false);
        }
      });
    }
  };

  // plugins/loot-summary.js
  var STATUS_INFOS2 = ["RegionNPCBaseStatusInfo", "RegionNPCCampStatusInfo"];
  var HISTORY_MAX = 30;
  var RETRY_MS2 = 500;
  var RETRY_MAX = 20;
  var COLORS2 = { high: "#8bc34a", low: "#ef5350", mid: "#ffffff", muted: "#bdbdbd", tib: "#8bc34a", cry: "#4fc3f7" };
  var LOOT_TYPES = { 1: "tib", 2: "cry", 3: "cred", 6: "rp" };
  var COLUMNS2 = [
    { key: "tib", icon: "ui/common/icn_res_tiberium.png" },
    { key: "cry", icon: "ui/common/icn_res_chrystal.png" },
    { key: "cred", icon: "ui/common/icn_res_dollar.png" },
    { key: "rp", icon: "ui/common/icn_res_research_mission.png" },
    { key: "total", icon: "ui/common/icn_build_slots.png" }
  ];
  function getLoots(ul, r = {}) {
    for (const j in ul.d) {
      const u = ul.d[j];
      const p = u.get_HitpointsPercent();
      const cl = u.get_UnitLevelRepairRequirements();
      for (const i in cl) {
        const c = cl[i];
        if (typeof c !== "object") continue;
        const k = LOOT_TYPES[c.Type] === void 0 ? c.Type : LOOT_TYPES[c.Type];
        if (r[k] === void 0) r[k] = 0;
        r[k] += p * c.Count;
      }
    }
    return r;
  }
  function calcLoot(buildings, defences) {
    const loot = { rp: 0, tib: 0, cry: 0, cred: 0 };
    if (buildings) getLoots(buildings, loot);
    if (defences) getLoots(defences, loot);
    loot.total = loot.rp + loot.tib + loot.cry + loot.cred;
    return loot;
  }
  function lootRows(cp) {
    const rows = [["lootLootable", 1, true]];
    if (cp > 0) {
      rows.push(["lootPerCpRow", cp, cp <= 1], ["loot2nd", 2 * cp, false], ["loot3rd", 3 * cp, false]);
    }
    return rows;
  }
  function possibleAttacks(available, cp) {
    return cp > 0 && Number.isFinite(available) ? Math.floor(available / cp) : null;
  }
  function defenceUnits(city) {
    const ud = city.get_CityUnitsData();
    if (!ud) return null;
    try {
      if (typeof ud.get_DefenseUnits === "function") {
        const d = ud.get_DefenseUnits();
        if (d && d.d) return d;
      }
    } catch {
    }
    return ud.$DefenseUnits && ud.$DefenseUnits.d ? ud.$DefenseUnits : null;
  }
  function isBuildingList(o) {
    if (o === null || typeof o !== "object") return false;
    if (typeof o.c === "undefined" || o.c === 0 || typeof o.d === "undefined") return false;
    const ks = Object.keys(o.d);
    if (ks.length !== o.c) return false;
    const u = o.d[ks[0]];
    return typeof u === "object" && u !== null && typeof u.get_UnitLevelRepairRequirements === "function" && typeof u.GetUnitGroupType === "undefined";
  }
  function buildingList(city) {
    try {
      if (typeof city.get_Buildings === "function") {
        const b = city.get_Buildings();
        if (isBuildingList(b)) return b;
      }
    } catch {
    }
    let bd = null;
    try {
      bd = city.get_CityBuildingsData();
    } catch {
    }
    for (const src of [city, bd]) {
      if (!src) continue;
      for (const k in src) {
        let o;
        try {
          o = src[k];
        } catch {
          continue;
        }
        if (isBuildingList(o)) return o;
      }
    }
    return null;
  }
  function rankColor(value, history) {
    if (value === null || history.length < 3) return "mid";
    const below = history.filter((v) => v < value).length;
    const share = below / (history.length - 1 || 1);
    if (share >= 2 / 3) return "high";
    if (share <= 1 / 3) return "low";
    return "mid";
  }
  function compact(v) {
    try {
      return webfrontend.phe.cnc.gui.util.Numbers.formatNumbersCompact(v);
    } catch {
    }
    try {
      return webfrontend.gui.Util.formatNumbersCompact(v);
    } catch {
    }
    return fmtNumber(v);
  }
  var LootSummary = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descLootSummary");
    }
    constructor(config) {
      this.name = "LootSummary";
      this.appearsOnSelect = true;
      this.config = config;
      this.running = false;
      this._listeners = [];
      this._citiesHooked = false;
      this._grid = null;
      this._icons = null;
      this._timer = null;
      this._shown = null;
      this._history = { total: [], ratio: [] };
      this._seen = /* @__PURE__ */ new Set();
      this._warned = false;
      this._mtNoted = false;
    }
    async start() {
      this.running = true;
      this._hookPanels();
      try {
        webfrontend.phe.cnc.Util.attachNetEvent(
          ClientLib.Data.MainData.GetInstance().get_Cities(),
          "Change",
          ClientLib.Data.CitiesChange,
          this,
          this._onCitiesChange
        );
        this._citiesHooked = true;
      } catch (e) {
        this._warn("could not listen to city changes", e);
      }
      console.log("[ST] LootSummary: started");
    }
    stop() {
      this.running = false;
      if (this._citiesHooked) {
        try {
          webfrontend.phe.cnc.Util.detachNetEvent(
            ClientLib.Data.MainData.GetInstance().get_Cities(),
            "Change",
            ClientLib.Data.CitiesChange,
            this,
            this._onCitiesChange
          );
        } catch {
        }
        this._citiesHooked = false;
      }
      for (const { widget, id } of this._listeners) {
        try {
          widget.removeListenerById(id);
        } catch {
        }
      }
      this._listeners = [];
      if (this._grid) {
        try {
          const parent = this._grid.getLayoutParent();
          if (parent) parent.remove(this._grid);
          this._grid.dispose();
        } catch {
        }
        this._grid = null;
      }
      this._shown = null;
      this._clearTimer();
    }
    _clearTimer() {
      if (this._timer) clearTimeout(this._timer);
      this._timer = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("lootStatus", { n: this._seen.size });
    }
    _warn(msg, e) {
      if (this._warned) return;
      this._warned = true;
      console.warn(`[ST] LootSummary: ${msg}`, e && e.message ? e.message : "");
    }
    // ─── Info panel ──────────────────────────────────────────────────
    _hookPanels() {
      let region;
      try {
        region = webfrontend.gui.region;
      } catch (e) {
        this._warn("region info widgets not available \u2014 panel disabled", e);
        return;
      }
      for (const name of STATUS_INFOS2) {
        try {
          const cls = region && region[name];
          if (!cls || typeof cls.getInstance !== "function") continue;
          const widget = cls.getInstance();
          const appear = widget.addListener("appear", () => this._onAppear(widget), this);
          const disappear = widget.addListener("disappear", () => this._onDisappear(widget), this);
          this._listeners.push({ widget, id: appear }, { widget, id: disappear });
        } catch (e) {
          this._warn(`could not hook ${name}`, e);
        }
      }
    }
    /** MaelstromTools' loot widget: Composite with Grid(5, 5), white text. */
    _ensureGrid() {
      if (this._grid) return this._grid;
      try {
        this._grid = new qx.ui.container.Composite(new qx.ui.layout.Grid(5, 5)).set({ marginTop: 6 });
        this._grid.setTextColor("white");
      } catch (e) {
        this._warn("could not build the panel", e);
      }
      return this._grid;
    }
    /** MaelstromTools Util.addLabel. */
    _label(grid, row, column, value, { width, align, bold, color, colSpan } = {}) {
      const label = new qx.ui.basic.Label().set({ value: String(value) });
      if (width) label.setWidth(width);
      if (align) label.setTextAlign(align);
      if (color) label.setTextColor(color);
      if (bold) label.setFont("bold");
      grid.add(label, { row, column, colSpan: colSpan || 1 });
      return label;
    }
    /** MaelstromTools Util.getImage + addImage: 20x20, scaled. */
    _image(grid, row, column, key) {
      if (!this._icons) {
        this._icons = {};
        try {
          const fm = ClientLib.File.FileManager.GetInstance();
          for (const c of COLUMNS2) this._icons[c.key] = fm.GetPhysicalPath(c.icon);
        } catch {
        }
      }
      if (!this._icons[key]) return;
      const image = new qx.ui.basic.Image(this._icons[key]);
      image.setScale(true);
      image.setWidth(20);
      image.setHeight(20);
      grid.add(image, { row, column });
    }
    /** The selected vis object's position, or null. */
    _selected() {
      try {
        const sel = ClientLib.Vis.VisMain.GetInstance().get_SelectedObject();
        if (sel && typeof sel.get_RawX === "function") return { x: sel.get_RawX(), y: sel.get_RawY() };
      } catch {
      }
      return null;
    }
    /**
     * MaelstromTools with "Show lootable resources" wraps onCitiesChange of
     * these widgets (__MTCity_NPCCamp / __MTCity_NPCBase) and draws the same
     * table in the same panel - ours would show it twice, so we step aside.
     */
    _maelstromLoot() {
      try {
        const region = webfrontend.gui.region;
        return !!(region.RegionNPCBaseStatusInfo.prototype.__MTCity_NPCBase || region.RegionNPCCampStatusInfo.prototype.__MTCity_NPCCamp);
      } catch {
        return false;
      }
    }
    _onAppear(widget) {
      if (!this.running) return;
      if (this._maelstromLoot()) {
        if (!this._mtNoted) {
          this._mtNoted = true;
          console.log('[ST] LootSummary: MaelstromTools loot table active \u2014 Shockr panel skipped (turn off "Show lootable resources" in MaelstromTools to use this one)');
        }
        if (this._grid && this._grid.getLayoutParent()) this._grid.getLayoutParent().remove(this._grid);
        this._shown = null;
        this._clearTimer();
        return;
      }
      const sel = this._selected();
      this._shown = sel ? { widget, sel, tries: 0 } : null;
      if (sel) this._render();
    }
    _onDisappear(widget) {
      if (this._shown && this._shown.widget === widget) {
        this._shown = null;
        this._clearTimer();
      }
    }
    /** MHTools recomputes on every city change; the target's data arrives that way. */
    _onCitiesChange() {
      if (this.running && this._shown) this._render();
    }
    _render() {
      this._clearTimer();
      const shown = this._shown;
      const { widget, sel } = shown;
      try {
        const grid = this._ensureGrid();
        if (!grid) return;
        grid.removeAll();
        const own = this._ownCity();
        if (own && !this._inRange(own, sel)) {
          this._label(grid, 1, 1, t("lootOutOfRange"), { bold: true, colSpan: 11 });
        } else {
          const target = this._target(sel);
          if (target) {
            this._fill(grid, sel, target, own);
          } else {
            this._label(grid, 1, 1, t("lootCalculating"), { bold: true, colSpan: 11 });
            if (shown.tries++ < RETRY_MAX) {
              this._timer = setTimeout(() => {
                this._timer = null;
                if (this.running && this._shown === shown) this._render();
              }, RETRY_MS2);
            }
          }
        }
        widget.add(grid);
      } catch (e) {
        this._warn("panel update failed", e);
      }
    }
    _ownCity() {
      try {
        return ClientLib.Data.MainData.GetInstance().get_Cities().get_CurrentOwnCity() || null;
      } catch {
        return null;
      }
    }
    /** MaelstromTools: distance from the current own base <= get_MaxAttackDistance(). */
    _inRange(own, sel) {
      try {
        const dist = Math.hypot(own.get_PosX() - sel.x, own.get_PosY() - sel.y);
        return dist <= Number(ClientLib.Data.MainData.GetInstance().get_Server().get_MaxAttackDistance());
      } catch {
        return true;
      }
    }
    /** Loot of the selected target, or null while it is not loaded. */
    _target(sel) {
      const ec = ClientLib.Data.MainData.GetInstance().get_Cities().get_CurrentCity();
      if (!ec) return null;
      try {
        if (ec.get_PosX() !== sel.x || ec.get_PosY() !== sel.y) return null;
      } catch {
      }
      if (!ec.get_CityBuildingsData() || !ec.get_CityUnitsData()) return null;
      const buildings = buildingList(ec);
      const defences = defenceUnits(ec);
      if (!buildings && !defences) return null;
      const loot = calcLoot(buildings, defences);
      return loot.total > 0 ? loot : null;
    }
    _fill(grid, sel, loot, own) {
      let cp = null;
      try {
        cp = Number(own.CalculateAttackCommandPointCostToCoord(sel.x, sel.y));
        if (!Number.isFinite(cp)) cp = null;
      } catch {
        cp = null;
      }
      const ratio = cp > 0 ? loot.total / cp : null;
      const key = `${sel.x}:${sel.y}`;
      if (!this._seen.has(key)) {
        this._seen.add(key);
        this._history.total.push(loot.total);
        if (ratio !== null) this._history.ratio.push(ratio);
        for (const k of ["total", "ratio"]) {
          if (this._history[k].length > HISTORY_MAX) this._history[k].shift();
        }
      }
      let row = 1;
      let available = NaN;
      try {
        available = Number(ClientLib.Data.MainData.GetInstance().get_Player().GetCommandPointCount());
      } catch {
      }
      const attacks = possibleAttacks(available, cp);
      if (attacks !== null) {
        this._label(grid, ++row, 1, `${t("lootPossibleAttacks")}: ${attacks}`, { align: "left", bold: true, colSpan: 9 });
      }
      for (const [labelKey, div, bold] of lootRows(cp)) {
        row++;
        let col = 1;
        this._label(grid, row, col++, `${t(labelKey)}:`, { bold });
        for (const c of COLUMNS2) {
          this._image(grid, row, col++, c.key);
          let color;
          if (c.key === "total" && div === 1) color = COLORS2[rankColor(loot.total, this._history.total)];
          if (c.key === "total" && div === cp) color = COLORS2[rankColor(ratio, this._history.ratio)];
          this._label(grid, row, col++, compact(loot[c.key] / div), { width: 50, align: "right", bold, color });
        }
      }
      const tibVal = loot.tib || 0;
      const cryVal = loot.cry || 0;
      const tcTotal = tibVal + cryVal;
      if (tcTotal > 0) {
        row++;
        const tibPct = Math.round(100 * tibVal / tcTotal);
        const cryPct = 100 - tibPct;
        const barWidget = new qx.ui.core.Widget().set({ height: 8, marginTop: 2, marginBottom: 2 });
        barWidget.addListenerOnce("appear", () => {
          const el2 = barWidget.getContentElement().getDomElement();
          if (!el2) return;
          Object.assign(el2.style, {
            background: `linear-gradient(to right, ${COLORS2.tib} 0%, ${COLORS2.tib} ${tibPct}%, ${COLORS2.cry} ${tibPct}%, ${COLORS2.cry} 100%)`,
            borderRadius: "3px",
            opacity: "0.85"
          });
        });
        grid.add(barWidget, { row, column: 2, colSpan: 9 });
        if (tibPct > 0) this._label(grid, row + 1, 2, `T ${tibPct}%`, { color: COLORS2.tib, colSpan: 4 });
        if (cryPct > 0) this._label(grid, row + 1, 7, `C ${cryPct}%`, { color: COLORS2.cry, align: "right", colSpan: 4 });
        row++;
      }
      if (cp !== null) {
        let base = "";
        try {
          base = own.get_Name();
        } catch {
        }
        this._label(grid, ++row, 1, t("lootCpFrom", { cp, base }), { color: COLORS2.muted, colSpan: 11 });
      }
    }
  };

  // plugins/chat-helper.js
  var STORAGE_KEY2 = "chatHelper";
  var LEGACY_KEY = "myContacts";
  var SAVE_VERSION = "3.2.0";
  var KEYUP_DELAY_MS = 50;
  var WHISPER = "/whisper ";
  var WORD_CHAR = /[A-Za-z0-9_.-]/;
  var LINE_TYPES = /* @__PURE__ */ new Set(["text", "search", ""]);
  var DIAG_AFTER = 5;
  var TAGGED_BLOCK = /\[(coords|url|player|alliance)\][\s\S]*?\[\/\1\]/gi;
  var SHORTHAND = /\[(p|a)\]([^[\]]+?)\[\/\1\]/gi;
  var URL2 = /https?:\/\/[^\s[\]]+/gi;
  var COORDS = /(^|[^\d])(\d{3,4})[:.](\d{3,4})([:.]\w+)?(?!\d)/g;
  var NO_COORDS_LINE = /^(http:\/\/cnc-map|\[url\])/i;
  var CLEARABLE = /* @__PURE__ */ new Set(["coords", "url", "player", "alliance", "b", "i", "u", "s"]);
  function outsideTags(text, fn) {
    let out = "";
    let last = 0;
    for (const m of text.matchAll(TAGGED_BLOCK)) {
      out += fn(text.slice(last, m.index)) + m[0];
      last = m.index + m[0].length;
    }
    return out + fn(text.slice(last));
  }
  function autoTag(text) {
    let s = String(text);
    const keepCoords = NO_COORDS_LINE.test(s);
    s = outsideTags(s, (part) => part.replace(SHORTHAND, (m, kind, name) => {
      const tag = kind.toLowerCase() === "p" ? "player" : "alliance";
      return `[${tag}]${name}[/${tag}]`;
    }));
    s = outsideTags(s, (part) => part.replace(URL2, (url) => `[url]${url}[/url]`));
    if (!keepCoords) {
      s = outsideTags(s, (part) => part.replace(COORDS, (m, before, x, y, extra) => `${before}[coords]${x}:${y}${extra ? ":" + extra.slice(1) : ""}[/coords]`));
    }
    return s;
  }
  function clearTags(text) {
    return String(text).replace(/\[\/?([a-z]+)\]/gi, (m, name) => CLEARABLE.has(name.toLowerCase()) ? "" : m);
  }
  function wordAt(text, pos) {
    if (!WORD_CHAR.test(text.charAt(pos - 1))) return null;
    let s = pos;
    let e = pos;
    while (s > 0 && WORD_CHAR.test(text.charAt(s - 1))) s--;
    while (e < text.length && WORD_CHAR.test(text.charAt(e))) e++;
    return [s, e];
  }
  function wrapTag(tag, text, selStart, selEnd) {
    const eTag = tag.replace("[", "[/");
    if (selStart !== selEnd) {
      const mid = text.slice(selStart, selEnd);
      return { value: text.slice(0, selStart) + tag + mid + eTag + text.slice(selEnd), caret: selStart + tag.length + eTag.length + mid.length };
    }
    const pos = selStart;
    if ((text === "" || text.charAt(pos - 1) === " ") && text.charAt(pos) !== "[") {
      return { value: text.slice(0, pos) + tag + eTag + text.slice(pos), caret: pos + tag.length };
    }
    const w = wordAt(text, pos);
    if (w) {
      const [s, e] = w;
      return { value: text.slice(0, s) + tag + text.slice(s, e) + eTag + text.slice(e), caret: e + tag.length + eTag.length };
    }
    return null;
  }
  function completeWhisper(text, contacts) {
    if (!text.startsWith(WHISPER) || text.length < WHISPER.length + 1) return null;
    const typed = text.slice(WHISPER.length);
    if (/\s/.test(typed)) return null;
    let hit = null;
    for (const c of contacts) if (c.startsWith(typed)) hit = c;
    if (!hit) return null;
    return { value: WHISPER + hit + " ", selStart: WHISPER.length + typed.length, selEnd: WHISPER.length + hit.length };
  }
  function parseCommand(text) {
    const s = String(text);
    if (/^\/chelp\s*$/.test(s)) return { cmd: "help" };
    if (/^\/(list|contacts)\s*$/.test(s)) return { cmd: "list" };
    let m = s.match(/^\/(add|del) +(\S+)\s*$/);
    if (m) return { cmd: m[1], name: m[2] };
    m = s.match(/^\/whisper (\w+)\s/);
    if (m) return { cmd: "whisper", name: m[1] };
    return null;
  }
  function loadContacts() {
    try {
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        localStorage.removeItem(LEGACY_KEY);
        const list = legacy.split(",").filter(Boolean);
        saveContacts(list);
        return list;
      }
      const raw = localStorage.getItem(STORAGE_KEY2);
      const obj = raw ? JSON.parse(raw) : null;
      return obj && Array.isArray(obj.contacts) ? obj.contacts.filter((c) => typeof c === "string" && c) : [];
    } catch {
      return [];
    }
  }
  function saveContacts(contacts) {
    try {
      localStorage.setItem(STORAGE_KEY2, JSON.stringify({ saveObjVer: SAVE_VERSION, contacts }));
    } catch {
    }
  }
  function sortContacts(contacts) {
    return [...contacts].sort((a, b) => {
      a = a.toLowerCase();
      b = b.toLowerCase();
      return a > b ? 1 : a < b ? -1 : 0;
    });
  }
  function isLineInput(el2) {
    return !!el2 && String(el2.tagName).toUpperCase() === "INPUT" && LINE_TYPES.has(String(el2.type || "text").toLowerCase());
  }
  function isTextInput(el2) {
    return isLineInput(el2) || !!el2 && (el2.type === "textarea" || String(el2.tagName).toUpperCase() === "TEXTAREA");
  }
  function eventTarget(e) {
    try {
      const path = typeof e.composedPath === "function" ? e.composedPath() : null;
      if (path && path.length && path[0] && path[0].tagName) return path[0];
    } catch {
    }
    return e.target;
  }
  function isSpace(e) {
    return e.keyCode === 32 || e.key === " ";
  }
  function isEnter(e) {
    return e.keyCode === 13 || e.key === "Enter";
  }
  function widgetDom(w, which) {
    try {
      const h = typeof w[which] === "function" ? w[which]() : null;
      return h && typeof h.getDomElement === "function" ? h.getDomElement() : null;
    } catch {
      return null;
    }
  }
  function textBoxIn(el2) {
    if (!el2) return null;
    if (isTextInput(el2)) return el2;
    try {
      const all = el2.querySelectorAll ? el2.querySelectorAll("input, textarea") : [];
      for (const c of all) if (isLineInput(c)) return c;
      for (const c of all) if (isTextInput(c)) return c;
    } catch {
    }
    return null;
  }
  function chatWidget() {
    try {
      return qx.core.Init.getApplication().getChat().getChatWidget() || null;
    } catch {
      return null;
    }
  }
  function findChatInput() {
    const chat = chatWidget();
    if (!chat) return null;
    let widget = null;
    try {
      widget = typeof chat.getEditable === "function" ? chat.getEditable() : null;
    } catch {
      widget = null;
    }
    if (widget) {
      const el3 = textBoxIn(widgetDom(widget, "getContentElement")) || textBoxIn(widgetDom(widget, "getContainerElement"));
      if (el3) return { widget, el: el3 };
    }
    const el2 = textBoxIn(widgetDom(chat, "getContentElement")) || textBoxIn(widgetDom(chat, "getContainerElement"));
    return el2 ? { widget: null, el: el2 } : null;
  }
  function inChatWidget(el2) {
    const chat = chatWidget();
    if (!chat || !el2) return false;
    for (const root of [widgetDom(chat, "getContainerElement"), widgetDom(chat, "getContentElement")]) {
      try {
        if (root && root !== el2 && root.contains(el2)) return true;
      } catch {
      }
    }
    return false;
  }
  function describeChatRoute() {
    const tag = (el2) => el2 ? `<${String(el2.tagName).toLowerCase()}${el2.type ? " type=" + el2.type : ""}>` : "null";
    const out = [];
    let app = null;
    try {
      app = qx.core.Init.getApplication();
    } catch (e) {
      return `qx app: ${e && e.message}`;
    }
    let chat = null;
    try {
      chat = app.getChat();
      out.push(`getChat: ${chat ? "ok" : "null"}`);
    } catch (e) {
      out.push(`getChat: ${e && e.message}`);
    }
    try {
      chat = chat && chat.getChatWidget();
      out.push(`getChatWidget: ${chat ? chat.classname || "ok" : "null"}`);
    } catch (e) {
      out.push(`getChatWidget: ${e && e.message}`);
      chat = null;
    }
    if (!chat) return out.join(" \xB7 ");
    let ed = null;
    try {
      ed = typeof chat.getEditable === "function" ? chat.getEditable() : void 0;
      out.push(`getEditable: ${ed === void 0 ? "no such method" : ed ? ed.classname || "ok" : "null"}`);
    } catch (e) {
      out.push(`getEditable: ${e && e.message}`);
    }
    if (ed) out.push(`editable content ${tag(widgetDom(ed, "getContentElement"))}, container ${tag(widgetDom(ed, "getContainerElement"))}`);
    out.push(`chat widget content ${tag(widgetDom(chat, "getContentElement"))}, container ${tag(widgetDom(chat, "getContainerElement"))}`);
    return out.join(" \xB7 ");
  }
  function setFieldValue(el2, value, widget) {
    let w = widget || null;
    if (!w) {
      try {
        w = qx.ui.core.Widget.getWidgetByElement(el2);
      } catch {
        w = null;
      }
    }
    if (w && typeof w.setValue === "function") {
      try {
        const own = w.getContentElement && w.getContentElement().getDomElement();
        if (own === el2) {
          w.setValue(value);
          if (el2.value !== value) el2.value = value;
          return;
        }
      } catch {
      }
    }
    el2.value = value;
    try {
      el2.dispatchEvent(new Event("input", { bubbles: true }));
    } catch {
    }
  }
  var ChatHelper = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descChatHelper");
    }
    constructor(config) {
      this.name = "ChatHelper";
      this.config = config;
      this.running = false;
      this.contacts = [];
      this._declined = /* @__PURE__ */ new Set();
      this._timer = null;
      this._chat = null;
      this._hookTimer = null;
      this._warned = false;
      this._misses = 0;
      this._loggedTarget = false;
      this._onKeyUp = this._onKeyUp.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onEnterCapture = this._onEnterCapture.bind(this);
      this._onWinKeyUp = (e) => {
        const el2 = eventTarget(e);
        if (this._isChat(el2)) return;
        this._logUnhookedTarget(el2);
        this._onKeyUp(e);
      };
      this._onWinKeyDown = (e) => {
        if (this._isChat(eventTarget(e))) return;
        this._onEnterCapture(e);
        this._onKeyDown(e);
      };
      this._onFocusIn = (e) => {
        const el2 = eventTarget(e);
        if (this._isChat(el2) || !isLineInput(el2) || !inChatWidget(el2)) return;
        let widget = null;
        try {
          widget = qx.ui.core.Widget.getWidgetByElement(el2);
        } catch {
          widget = null;
        }
        this._attach({ widget, el: el2 }, "focus");
      };
    }
    async start() {
      this.contacts = loadContacts();
      this.running = true;
      window.addEventListener("keyup", this._onWinKeyUp, true);
      window.addEventListener("keydown", this._onWinKeyDown, true);
      window.addEventListener("focusin", this._onFocusIn, true);
      this._hookChat();
      this._hookTimer = setInterval(() => this._hookChat(), 2e3);
    }
    stop() {
      window.removeEventListener("keyup", this._onWinKeyUp, true);
      window.removeEventListener("keydown", this._onWinKeyDown, true);
      window.removeEventListener("focusin", this._onFocusIn, true);
      this._unhookChat();
      clearInterval(this._hookTimer);
      this._hookTimer = null;
      clearTimeout(this._timer);
      this._timer = null;
      this.running = false;
    }
    statusText() {
      const hook = t(this._chat ? "chatHelperHooked" : "chatHelperNotHooked");
      return `${t("chatHelperStatus", { n: this.contacts.length })} \xB7 ${hook}`;
    }
    _isChat(el2) {
      return !!this._chat && el2 === this._chat.el;
    }
    _hookChat() {
      if (!this.running) return;
      const found = findChatInput();
      if (found && this._chat && found.el === this._chat.el) return;
      if (!found) {
        if (this._chat && this._chat.el.isConnected !== false) return;
        this._unhookChat();
        this._misses++;
        if (!this._warned) {
          this._warned = true;
          console.warn("[ST] ChatHelper: chat input not found yet \u2014 retrying every 2 s");
        }
        if (this._misses === DIAG_AFTER) console.warn(`[ST] ChatHelper: chat route - ${describeChatRoute()}`);
        return;
      }
      this._attach(found, "qx");
    }
    _attach(found, how) {
      this._unhookChat();
      const { el: el2 } = found;
      el2.addEventListener("keyup", this._onKeyUp);
      el2.addEventListener("keydown", this._onEnterCapture);
      el2.addEventListener("keydown", this._onKeyDown);
      try {
        el2.setAttribute("data-st-chathelper", "chat");
      } catch {
      }
      this._chat = found;
      this._misses = 0;
      console.log(`[ST] ChatHelper: chat input hooked via ${how} (<${String(el2.tagName).toLowerCase()} type=${el2.type}>)`);
    }
    /** Once, while the chat is not hooked: what the first key was typed in (diagnostics). */
    _logUnhookedTarget(el2) {
      if (this._chat || this._loggedTarget || !el2) return;
      this._loggedTarget = true;
      const cls = el2.className ? ` class="${String(el2.className).slice(0, 60)}"` : "";
      console.warn(`[ST] ChatHelper: key in <${String(el2.tagName).toLowerCase()}${el2.type ? " type=" + el2.type : ""}${cls}> while the chat is not hooked (in chat widget: ${inChatWidget(el2)}) - ${describeChatRoute()}`);
    }
    _unhookChat() {
      if (!this._chat) return;
      const { el: el2 } = this._chat;
      el2.removeEventListener("keyup", this._onKeyUp);
      el2.removeEventListener("keydown", this._onEnterCapture);
      el2.removeEventListener("keydown", this._onKeyDown);
      try {
        el2.removeAttribute("data-st-chathelper");
      } catch {
      }
      this._chat = null;
    }
    _set(el2, value) {
      setFieldValue(el2, value, this._isChat(el2) ? this._chat.widget : null);
    }
    // ── keyboard ──
    _onKeyUp(e) {
      const el2 = eventTarget(e);
      if (!isTextInput(el2) || el2.value === "" || isStCommand(el2.value)) return;
      if (isSpace(e)) {
        if (this._runCommand(el2, el2.value)) return;
        this._applyAutoTag(el2);
      }
      clearTimeout(this._timer);
      this._timer = setTimeout(() => this._whisperComplete(e, el2), KEYUP_DELAY_MS);
    }
    /** Enter on a chat line with a chat-helper command: handle it, never send it. */
    _onEnterCapture(e) {
      if (!isEnter(e)) return;
      const el2 = eventTarget(e);
      if (!isLineInput(el2) || !el2.value || isStCommand(el2.value)) return;
      const c = parseCommand(el2.value);
      if (!c || c.cmd === "whisper") return;
      if (this._runCommand(el2, el2.value)) {
        e.preventDefault();
        e.stopPropagation();
      }
    }
    _onKeyDown(e) {
      const el2 = eventTarget(e);
      if (!isTextInput(el2)) return;
      if (isEnter(e)) {
        if (el2.type === "textarea" && el2.value !== "") this._applyAutoTag(el2);
        return;
      }
      if (!e.altKey || e.shiftKey || e.ctrlKey || e.altGraphKey) return;
      const kc = e.keyCode;
      const suppress = this.config.get("ChatHelper.suppressAltKeys", true);
      const wrap = (tag) => {
        this._wrap(el2, tag);
        if (suppress) e.preventDefault();
      };
      if (kc === 49 && el2.type === "textarea") {
        const st = el2.scrollTop;
        this._set(el2, autoTag(el2.value));
        el2.scrollTop = st;
        this._caret(el2, 0);
      } else if (kc === 50) {
        const url = prompt(t("chatHelperUrlPrompt"), "");
        if (url !== null) this._set(el2, el2.value + "[url]" + url + "[/url]");
      } else if (kc === 80 || kc === 51) {
        wrap("[player]");
      } else if (kc === 65 || kc === 52) {
        wrap("[alliance]");
      } else if (kc === 48) {
        const st = el2.scrollTop;
        this._set(el2, clearTags(el2.value));
        el2.scrollTop = st;
      } else if (kc === 66) {
        wrap("[b]");
      } else if (kc === 73) {
        wrap("[i]");
      } else if (kc === 85) {
        wrap("[u]");
      } else if (kc === 83) {
        wrap("[s]");
      }
    }
    _applyAutoTag(el2) {
      const tagged = autoTag(el2.value);
      if (tagged !== el2.value) this._set(el2, tagged);
    }
    _wrap(el2, tag) {
      const st = el2.scrollTop;
      const r = wrapTag(tag, el2.value, el2.selectionStart, el2.selectionEnd);
      if (!r) return;
      this._set(el2, r.value);
      this._caret(el2, r.caret);
      if (el2.type === "textarea") el2.scrollTop = st;
    }
    _caret(el2, pos) {
      try {
        el2.setSelectionRange(pos, pos);
        el2.focus();
      } catch {
      }
    }
    _whisperComplete(e, el2) {
      if (!isLineInput(el2) || !el2.value) return;
      if (e.altGraphKey || e.ctrlKey || e.altKey || !(e.keyCode > 47 && e.keyCode < 91)) return;
      const r = completeWhisper(el2.value, this.contacts);
      if (!r) return;
      this._set(el2, r.value);
      try {
        el2.setSelectionRange(r.selStart, r.selEnd, "forward");
      } catch {
      }
    }
    // ── commands ──
    /** Runs a chat-helper command; true if the line was one (and is consumed). */
    _runCommand(el2, text) {
      const c = parseCommand(text);
      if (!c) return false;
      if (c.cmd === "whisper") {
        if (!this.contacts.includes(c.name) && !this._declined.has(c.name)) {
          const name = c.name;
          this._declined.add(name);
          setTimeout(() => {
            if (confirm(t("chatHelperAddConfirm", { name }))) this._add(name);
          }, 500);
        }
        return false;
      }
      this._set(el2, "");
      if (c.cmd === "help") this._showHelp();
      else if (c.cmd === "list") this._list();
      else if (c.cmd === "add") {
        if (this.contacts.includes(c.name)) chatMessage(`[ST] ${escapeHtml(t("chatHelperAlready", { name: c.name }))}`);
        else if (confirm(t("chatHelperAddConfirm", { name: c.name }))) this._add(c.name);
      } else if (c.cmd === "del") {
        if (c.name !== "all" && !this.contacts.includes(c.name)) {
          chatMessage(`[ST] ${escapeHtml(t("chatHelperNotInList", { name: c.name }))}`);
        } else if (confirm(t(c.name === "all" ? "chatHelperDelAllConfirm" : "chatHelperDelConfirm", { name: c.name }))) {
          this.contacts = c.name === "all" ? [] : this.contacts.filter((x) => x !== c.name);
          saveContacts(this.contacts);
          chatMessage(`[ST] ${escapeHtml(t(c.name === "all" ? "chatHelperDeletedAll" : "chatHelperDeleted", { name: c.name }))}`);
        }
      }
      setTimeout(() => {
        try {
          el2.focus();
        } catch {
        }
      }, 5);
      return true;
    }
    _add(name) {
      if (this.contacts.includes(name)) return;
      this.contacts.push(name);
      saveContacts(this.contacts);
      chatMessage(`[ST] ${escapeHtml(t("chatHelperAdded", { name }))}`);
    }
    _list() {
      if (this.contacts.length === 0) {
        const p = prompt(t("chatHelperEmptyPrompt"), "");
        if (p && p.trim()) this._add(p.trim());
        return;
      }
      const sorted = sortContacts(this.contacts);
      chatMessage(`[ST] ${escapeHtml(t("chatHelperListHeader", { n: sorted.length }))}`);
      chatMessage(`[ST] ${escapeHtml(sorted.join(", "))}`);
    }
    _showHelp() {
      for (const key of ["chatHelperHelp1", "chatHelperHelp2", "chatHelperHelp3", "chatHelperHelp4", "chatHelperHelp5", "chatHelperHelp6"]) {
        chatMessage(`[ST] ${escapeHtml(t(key))}`);
      }
    }
  };

  // plugins/pvp-alert-assets.js
  var ALERT_FAVICON = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.5" fill="%23e53935"/><rect x="6.75" y="3" width="2.5" height="6.5" rx="1" fill="%23fff"/><circle cx="8" cy="12.25" r="1.4" fill="%23fff"/></svg>';
  var ALERT_FAVICON_TYPE = "image/svg+xml";
  var NORMAL_FAVICON = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M8 .8 14.2 3v4.6c0 3.7-2.6 6.6-6.2 7.6C4.4 14.2 1.8 11.3 1.8 7.6V3z" fill="%23546e7a"/><path d="M8 3 12 4.4v3.2c0 2.5-1.7 4.5-4 5.3z" fill="%2390a4ae"/></svg>';
  var SIREN_SOUND = "data:audio/ogg;base64,T2dnUwACAAAAAAAAAAAperNRAAAAAHFDyGQBHgF2b3JiaXMAAAAAAgB3AQAAAAAA/v///wAAAAC4AU9nZ1MAAAAAAAAAAAAAKXqzUQEAAACcoql0Dz//////////////////qQN2b3JiaXMvAAAAWGlwaC5PcmcgbGliVm9yYmlzIEkgMjAxNDAxMjIgKFR1cnBha8OkcsOkamlpbikAAAAAAQV2b3JiaXMhQkNWAQAAAQAYY1QpRplS0kqJGXOUMUaZYpJKiaWEFkJInXMUU6k515xrrLm1IIQQGlNQKQWZUo5SaRljkCkFmVIQS0kldBI6J51jEFtJwdaYa4tBthyEDZpSTCnElFKKQggZU4wpxZRSSkIHJXQOOuYcU45KKEG4nHOrtZaWY4updJJK5yRkTEJIKYWSSgelU05CSDWW1lIpHXNSUmpB6CCEEEK2IIQNgtCQVQAAAQDAQBAasgoAUAAAEIqhGIoChIasAgAyAAAEoCiO4iiOIzmSY0kWEBqyCgAAAgAQAADAcBRJkRTJsSRL0ixL00RRVX3VNlVV9nVd13Vd13UgNGQVAAABAEBIp5mlGiDCDGQYCA1ZBQAgAAAARijCEANCQ1YBAAABAABiKDmIJrTmfHOOg2Y5aCrF5nRwItXmSW4q5uacc845J5tzxjjnnHOKcmYxaCa05pxzEoNmKWgmtOacc57E5kFrqrTmnHPGOaeDcUYY55xzmrTmQWo21uaccxa0pjlqLsXmnHMi5eZJbS7V5pxzzjnnnHPOOeecc6oXp3NwTjjnnHOi9uZabkIX55xzPhmne3NCOOecc84555xzzjnnnHOC0JBVAAAQAABBGDaGcacgSJ+jgRhFiGnIpAfdo8MkaAxyCqlHo6ORUuoglFTGSSmdIDRkFQAACAAAIYQUUkghhRRSSCGFFFKIIYYYYsgpp5yCCiqppKKKMsoss8wyyyyzzDLrsLPOOuwwxBBDDK20EktNtdVYY62555xrDtJaaa211koppZRSSikIDVkFAIAAABAIGWSQQUYhhRRSiCGmnHLKKaigAkJDVgEAgAAAAgAAADzJc0RHdERHdERHdERHdETHczxHlERJlERJtEzL1ExPFVXVlV1b1mXd9m1hF3bd93Xf93Xj14VhWZZlWZZlWZZlWZZlWZZlWYLQkFUAAAgAAIAQQgghhRRSSCGlGGPMMeegk1BCIDRkFQAACAAgAAAAwFEcxXEkR3IkyZIsSZM0S7M8zdM8TfREURRN01RFV3RF3bRF2ZRN13RN2XRVWbVdWbZt2dZtX5Zt3/d93/d93/d93/d93/d1HQgNWQUASAAA6EiOpEiKpEiO4ziSJAGhIasAABkAAAEAKIqjOI7jSJIkSZakSZ7lWaJmaqZneqqoAqEhqwAAQAAAAQAAAAAAKJriKabiKaLiOaIjSqJlWqKmaq4om7Lruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7rui4QGrIKAJAAANCRHMmRHEmRFEmRHMkBQkNWAQAyAAACAHAMx5AUybEsS9M8zdM8TfRET/RMTxVd0QVCQ1YBAIAAAAIAAAAAADAkw1IsR3M0SZRUS7VUTbVUSxVVT1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTVN0zRNIDRkJQAQBQBAOWyx5t4bYZhyFHNpjFOOalCRQspZDSpCCjGJvVXMMScxx84x5qTlnDGEGLSaO6cUc5ICoSErBIDQDACH4wCSZgGSpQEAAAAAAACApGmA5nmA5nkAAAAAAAAAIGkaoHkeoHkeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACOpgGa5wGa5wEAAAAAAACA5nmAJ5qAJ4oAAAAAAAAAYHke4Ike4IkiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACOpgGa5wGaJwIAAAAAAACA5XmAZ4qA54kAAAAAAAAAoHke4Iki4IkiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAACAAAcAgAALodCQFQFAnACAQ3EsCQAAHMexLAAAcBzJsgAAwLIszwMAAMuyPA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAwIADAECACWWg0JCVAEAUAIBBMTQNyLJlAZdlATQNoGkATwR4HkA1AYAAAIACBwCAABs0JRYHKDRkJQAQBQBgUBRLsizPg6ZpmihC0zRNFKFpnmea0DTPM02IoueZJjzP80wTpimKqgpEUVUFAAAUOAAABNigKbE4QKEhKwGAkAAAg6NYlqZ5nueJommqKjTN80RRFE3TNFUVmuZ5oiiKpmmaqgpN8zxRFEXTVFVVhaZ5niiKommqqqvC80RRNE3TNFXVdeF5omiKpmmaquq6EEVRNE3TVFXXdV0giqZpmqrquq4LRNE0TVVVXVeWgSiapmmqquvKMjBN01RV13VdWQaYpqq6ruvKMkBVXdd1ZVmWAaqqqq4ry7IMcF3XdV1Ztm0Aruu6smzbAgAADhwAAAKMoJOMKouw0YQLD0ChISsCgCgAAMAYphRTyjAmIaQQGsYkhBRCJSWllEqpIKRSUikVhFRSKiWjklJqKWUQUikplQpCKaWVVAAA2IEDANiBhVBoyEoAIA8AgCBEKcYYc05KqRRjzjknpVSKMeeck1IyxphzzkkpGWPMOeeklIw555xzUkrGnHPOOSmlc84555yUUkrnnHNOSiklhM45J6WU0jnnnBMAAFTgAAAQYKPI5gQjQYWGrAQAUgEADI5jWZqmaZ5nippkaZrneZ4omqYmSZrmeZ4niqbJ8zxPFEXRNFWT53meKIqiaaoq1xVF0TRNVVVVsiyKomiaqqqqME3TVFVXdV2YpimqqqvKLmTZNFXVdWUZtm2aquq6sgxUV1Vd15aBq6qqbNqyAADwBAcAoAIbVkc4KRoLLDRkJQCQAQBAEIKQUgohpRRCSimElFIICQAAGHAAAAgwoQwUGrISAEgFAAAMkVJKKaWU0jglpZRSSimlcUxKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSikFAC5VOADoPtiwOsJJ0VhgoSErAYBUAADAGIUYg1BKaxVCjDknpaXWKoQYc05KSq3ljDkHIaXWYsudcwxCKa3F2FPpnJSUWouxpxQ6Kim1FlvvvaSSWmstxt57CinU1lqMvfdWU2stxhp77zm2EkusMfbee4+1xdhi7L33HltLteVYAABmgwMARIINqyOcFI0FFhqyEgAICQAgjFFKKcacc84556SUjDHmHIQQQgihlJIxx5yDEEIIIZRSMuacgxBCCCWEUkrGnIMOQgglhFJS6pxzEEIIoYRQSimdcw5CCCGEUEpKqXMQQgghhBBKKSWl1DkIIZQQQggppZRCCCGEEEIIIZWSUgghhBBCKKWUVFIKIYQQQgilhFJSSimFEEoIIYRQUkoppVJKCSGEEEpKKaUUSgghlBBCSimllEoJIYQQSkippJRSSSGEEEIIBQAAHDgAAAQYQScZVRZhowkXHoBCQ1YCAFEAABCCEkJJLQJIKSathkg5J63WEjmkHMUaIqaUk5ZCBplSTEoJLXSMSUspthI6SKnmHFMIKQAAAIIAgAATQGCAoOALISDGAAAEITJDJBRWwQKDMmhwmAcADxAREgFAYoIi7eICugxwQRd3HQghCEEIYnEABSTg4IQbnnjDE25wgk5RqQMBAAAAADAAgAcAAIQCiIho5iosLjAyNDY4Ojw+QAQAAAAAQAUAPgAAkBAgIqKZq7C4wMjQ2ODo8PgACQAABBAAAAAAAAEEICAgAAAAAAAQAAAAICBPZ2dTAABAngAAAAAAACl6s1ECAAAAgsrVmikBUVxxaWhmZmNjZ2RnbWhlZmZlZ2lpa2loZmZsZ2hrbG5oaWxlZmhtcAC6Rp1nKABM+3WN+jGe4blGXXckAMzPdagf4xmeFCuyQ3AaaTiMQ6DlPwCmY4WowP+Pcg9Aqhjw99HBx1ogaiDG5jcaEjpATt3HAAOAWrIAcAA+RmXU0cf9umbXn/EZnmNUIyQ9X9cV6mtkesPTFsokCzGZKTOBipAunZWMY5BCcUghUAXLMUgDHhrICVgC1iYdAUvAJcmdjsABENo4dRlOALDGyLf1CQrJ+T8HAD5I1coo1Au8Dr2/xmd4DlId34W+hdehz6fZ/IanjUr5Y01NmDRgysEnZaLZ3KX7Z0minefZwv//SJKqSgJJkgCpqkKhUCWQAMPftsUf/7+h/b/UefAd+N8rKzJisfZZ2RX3skBl5cwK5/QgKS6lgQMAHkllwSkkp+uQf2gkz/CMpNJgKyTj6wj9+W+knuHpEoCWsn5QBZ3KdQFUFbJWDJiULiwEnWUrINy2OVBfB9TLkGirGIQiAaKVGMmqaMH78dDcCqgThdo7GBuk+28IcEIoQ1w1ODArZzEOPkllma2SBAB6v4PhtDM8N6nGOoWR6XXo/WOGU8/wdElAUmJyEFXxeRoBqAw5gsHzx2fjRUxLQORaWkikQwuuSs1j0Q0kjRrYDRX9cTfF4CESZ+eWgi0dcQSM4MUUMAFK/gANJqnUZwH+SBXZU8kNAK3jG1QpitXwbKSK3C4k1+so3W8jcQ1PDxIkqhkjeADIaQYJACREuszgFgop81SAqdaCdmrJKCqR0+gkUBOAlHvWdIN+CYhG67G0awAHEcMnsOAOzAUKe3FAAiziIAH+SI0Ds5IgAELPOzgFJZ3h+Ug1uVXJCACl9zsYJJ3h6dDxC3Yc08ofdCwr0EiSZCrjhZSEGcSJoOFzIZBCgJ0Kk6ANASAaf4XHoTw6EMfZIbe0LU6TcZtyGPgMJkvkgIhU4A+nCDTeSPWDsyIhAErHNyiedIZnIzUOTkIkXYeWr5F0hqdD0Wn2MVEDx5LIhWajy2d0BA3zJFH6grnWcA5CBIxXvHANBQRQ7DhyycFdBtAYweRZMIKZaz90ognCZFYx5wDlvl0xAgg+SS25RYEAMHqP4HqPb8NrkuqzuyIZAKXfHRTbhpdLAAolyWMAleQMwDmYoSEdJJJhYaITgEYCbhnkWsTAZV1n0BJAWJXC0JKN8D2OiY7dgrSA50ajjXZw0wsoCLQzADRhVQz+SE0Ds2IhAErnic7g1fCMpMaBVREQALP3M8huJsPLgwAF1Yw9AIUEFQ4EyOOz5U/pCKxKjlYBHA85eNwlQxEzuJvqA4cAhK2u42ZrbR8LRMApAecK5whJPoVCrQY0oHpWAJZCvNUBHlmNuVmRBIDSvYOaZ3g+UuPAokAASJ0zKL4NL8ekxGOMMWbKk+N2QFzR4/PTMQ7DoeNIWggvJHCVuy7HXgLnEezVAQQBWNP8FfyBoWSaZDYP8eJzpJzNwE0HKwY4yCjHx6gBAJ5ZLdlZWBZeR+v5MVWSnuH5SE2DE8j/OnT8mCqJz/B0FNRgH9OR5XIXxhS2D5NvslRswVBjYTXAe0hlf1twSijkZKg5gJBj3QK1AZgHIAJagirBuMu5wUEGrsCHDiMAZB2lqdgFABq+WW3BJAzwuih0fq18lcGf4VlJTblZCHgdpftr6j7D000k8DESYPFS+seglPGxzmICsuHGm10ASoXUAhKtBAz1alokwXRgKSQKIOxoMRzCLjgWE62VepcMJMuUTJbAaJ1WYKoFaHGc/eIsCTAAPlmtg1PsB4DR5zM6767hWUn1A6sCBMDo9x0Uv4anBwkKKrJxAKHJbxX2BHg1mZ/uLusRGDefRwWQPfRo1yED5JScVlEBbg1gp0phnQJ7myQPqRiQG5oEIavnSCWoHFdaT74AH60CIwo+WY3ZJeYHQOp5BoWv4TlJTfkl8gWAnmdw2GzDy0Galy57QMLAe8l6oTR22hxtfaOzKXTc0bwG7CRhFnqFRkADAEWBwUFDAYRTQkMQUJqhO1lgkA/AkZK7gDvIJMDVFwCgcUvAcT5ZjYOLIiEAQu87qPIMz0pqyi8xHwBSzzOo8gxPR0EFYw8YcdqEJK6A4WF8/voilwujUXSaIkCF4UiGOkMECgoKqSE8AKlXDDIR7BgBAU5g5EYnJEIyndxHTGcD+NTlAOCoLWgwAD5ZjQNL+AFQ+n4HZ/A2PCOpbmCP/ABQ+vcNxlfDy4PAoJTOxhhAGjLJ1NumgD5G8U1qZSGl2UW6BE3vdG4yYuA278kCSgGUM5tiKKKv15aZEvOdMTrSA1zBpfluleBSd4mIDwhVIj5JTQNz5A2A0PONzqCsanhWUmt+iXkBEDtPUDMbXo6iiHoc08TYtXa9o4RriAcdXFEYJRLfgElk6ImpI2gBILK0DYgWINo2UWNlzHA2y4nRCmVLimSgkCHgAIYBM7uDQMQqQAIEHkktQ0vEA4DS+x1c914SYHg9UsvQEnkAEPt8Rmcmlw0vR6FEhmMMsGXKV9KxD4rR0comd5sAmtGxpAFQuQE7G2nXcErISg2BlCNAXEUBBiZ0qTR40lMKDYcZOCjSg95PBH0UYP+XAD5JLQNL5AOA1PkOrhm8Gl6T1DSwxLwASJ3foGY2vGwK1dkDYsyuO83PXLTG/Lmn3N9tJeAu3f2w2oOs9SC3UBBok6QIhwWo3LSJO8PX42/OeWnIGSM4BjGvU+4BOmtBszuDQtMZtw24BF5JLYNr5AOA0PsdnZvB8JqkpoEl5gVA6fMOTrnJ8HIUmqjPAKOR/aCdf1TQ2Pmmp2YyQ4hpQ2vBzGAj2ScpkmJiXHeAhKgBUq/lOlcbSrs+nXeUyq20CEmvZqgzpAA+yHc4oAHAjjUQAD5JjQNr5AuA0vMMalbDK5LqB/aYDwCp9x0Uy8CGl0NRMjsyzDC67cGGlx+OsHq8rbuGzBjM9np5kQuQjfuh1mCElENnttBKAXMxuYZn2RrjmzRh9s0ZthsYOubu5TlgRQ6lggEMwHR3DBoAHkn1A3vMB4DR/QzqJVTDq5Ka8mvsDYDZ8wz6gLPa8LIVRdQPSHnQy+QiL4jZikvO5w774F57mxsQZmBtfNlUoOEB1sRKQaQAa5NUo/xxxgfHlaSUcxQSpDgJiV3jbiJpeiXABcfT8QooPkktg0u4AaA/z+DMZVXDq5Ja8nPkB4DU9zM4x1fD0+ZFdTZkgOHcA5P26YeC6NQuNTYjHOqmK4C5laFlCk0hAgVFTaeFLAOEE2tYp166YbhcQGQz7STEtP12Q94l/MqZneAnhEIeAzheSY35PbwAKH3+BFUmwyuT2nJL5A2A0v0NagbDy1YoOnLMAB26vVarJ0ZIZ3syTj3B4ah3iEFoDVK78zopYhBb27gblBRgseYgU8keM9EYdmFQiJbguIHD5yBdZ+HahWSALjcgVQBeSfX5NfIHgJ5vUHgbnpXUMjBHvgAIPd/g8NmGp6Moxo8xMvb8PXrw0vkUiR16PA1xbD5OEaBZQGNzEwdQA0BYCYFEAJRNvYAGGK4LpsGqpG3BgM88KVk+dKUUELAAWViqPUtyCqA+SU0Dc8QHgNLzDLJ52/CcpKb8EvMBIPR5B2fYNbwck15kw4AYs8yjdOKnIY2pt9vX7iVgQaIVKPcUOHJHuwleA0DHubYFrQCI66pJq2c+cfN+0SnjCRb2GJCMnnEsYQewCqxeKhD8ybKgSQB+Sa25JekDQOk4wTmWqIbXJbXkl8gfAKHzGZzDSWt4OgoqfkA37sqdxxTFtNxIt7kvoKlmogIhEZCDteZcJIWmPm0NIhEABSp6r+Z2BQgF3RVTR/Kbjkg/cwHXOPClfQNwiTOCs6UBXkmt+SXmBYC+n8G524bXJbXk14gHAKnfb3CV46vh5SiUqB8wDPGgmH5mTsQZpO1K94F5dTEZoDI4lsmpyAnJqd0bSCWAkGYJMrvaZ1gr04S/QG2lqDlHxD78q4e7MEaGFjAGEKqJOQF+SS35NeYDwOi5g3N4G16TVJ/fI18AlD7fQZUENrwcRRHZGWBU29443HZySHTKJD487kRhRLJfDXAEDNqZ400gPECtzXFcw5EEIJq/rrDntF8KHK4D48UsJDDuKYSDcFnCN8ABAXrI0RBQAF5JLbkl9gVA6bmDc2U1vDapPViGfQHQek5wjq+Gl5f1QAVQCsvGDENqpl9o9KkM0VHMx4n6BCBLNQnms8rATI5JlwuEBHBN5a4NJBIA+JcrufvKlLpLJaHEjYHhDMHvOKhBs8lFAOj8AQFFAV5Jrfkl9gZA6XkH59A1vCqpbWBKegBQOu+oDyhRDU8PYHlRwdgZgI44KFRsF4K9HXbFtfkxSMR9rgAmgRjXu8WmCA6X6qbYAxOA1aomuycG3wjg6BWc9k6QjGujfd66lfIGsp3zAEgBZs4QYUcOPkmNA2v0AyCXzjvICT8kYMOrktoHxpgdAKXtHZ03CdTwchRUM3ZkgEjFm8ZmkMAs/0QsflaPwao4kgyouYVs5Q5JETPEbirFgDgEhC33XDZA4ATQuDUKrgEg5LzLOEh4wFpQAAcg2hA+SS0DS8wDAN0zqHuG12S15qekFwCt+wT1EszwdBR6mQ2RYYyZ8Fuj7PMkmP4yd/TowSMWYLh2LKlBGIFNc1JreAFA9moCqYbBCuqvoF4QUJ0rAAJT+TwQHClnbjgB7A7CeRgwwo4VQAB+Se35KeIBIMeeZ3CjefcMz8dqHJxjPgCUPu/gmrvP8HQUxcge0zMtejLfnrtFOAPJT04UKQx1dvw1wNNCKue2oB0AMaS5KUwKAGc2AKMB3xOlBzsKYy8EiZBzAxLAOhujBcGAwT1bFuADkAB+SW25JeIFgI4TXHP8Gl6V1ZhfFAEBUHruIJuSqIanoyiCsQfE0F25YmrFfOVRr2UmmcN6xEknMKYC0YUW1ACgo5w3cIgCiFvqEQL5mRAkXC+hd4QxpMnSyQYIyh0WBYAmtg3cAx5JjYNreAAQe95B8dnwiqzGoTniBUDq/Q2ywlfD04PESko+ZgDyHRafkdjJAdXfog6yKikYN0+jAcHU8FpRgJySejZvB1AFcNokzdAwKtA/uAtSJmIRlJCUNgC9sdI3MACMeYThAH5Jjdk1/ADQc4Kh3/CsrLrcIkTxOkLP1xRL9Ianw8urGXvMsLJfGQ5aGg86xNIdxgrdkvQYkKkg6BUaARUB0Aq6a0ApQHCjh+gQsaqmAQJnjg5HiOBIhcI9AaAnIqXJCQBUBUYnCQFIXkmNuTXyA0Dp8x1U2YbnZDUNTCD+60Q9b1PlMzwdBZU/ZiucODvL7CzF0eZEuhlgDKSNZqQFR4MOHJPLsLEKEUdBQdMUIQwgquuLgSpeMrKOEw7jq22qCI6nyPQPrhP4JGwHTwEBrrbtkgHgAD5JTfkJ7H8drfc7qHuGZ2S1Dusg3uuI/f6Y8941PB2FMrLHrFP3lkTuogTxDZ0NvtgqSOm4WxCaEMhRbnswEQyu1+RcaLUAR8+FWUiIBthbD4YrH+cgnD/g8lxy8eCOxH2u1P4EyLTUmMoTrQWnDRhPZ2dTAABAOgEAAAAAACl6s1EDAAAAkW9QnCdtZ2VnaWloamloaGpva2xpaWtsYXBraGpob25samhqZ2ppaWlsa2weWa2DY8wOgNTzE/SBZ7XhWVmtgyP4cx16/pn+qIBdw9OLWEYCCiUYOwPgHPo2LWHwkWhJdAUQBqT+BCDU4J6pIziPWM7tMZA1BaBNqPEVSVwYEOfyqpmRG4AhWDMEAW6lhul8HoAzjZEOhhNzXlmt+RHSdx2t+2nOK5/h2Vh1w2YFBMDoOUEf+G94Ogql62FMz5R5rYMn45h3d1ewyFhAp7lMA3AIdDFl0zWcTcjIIaAUAPey5mSTFsfR5+wAyrlSgMH52WCSo8/Iumvg1ldQgi0OGn5ZbZkp2QOA0v0MzpRneE5S/eAa+QNg9tzRGfQML0dBGTkMiFW7N10YZAbfGLPxB0nWYLeOEkNoMWSt93ELBYFiqpRbOAyYcEp3TJs9mhg+lM5ZNDiIeT1rAMpTolxAIdTEEGoAXlmNA0vkD4DR5zs6x6/hOUl1A6siIQB29zOokriGp0NTxMOAdON6brODDhEL8/TEJMlZiCPDZllPkIo4KVpIawBkr+4tBAWE1Gu5TpN8K+da4zyrhoymWK6DYQpCMGRDAlLIeAQLax5ZTYMTiPc6Uu//QTZlG56NVDO0R74ASP3+BSur4eUSAErPsmFcaZen7AKUQ0hmpW7eRN62LGI2cfuQWlMtcAKAre87baGlgJpm7fanNEovurljwOmQDMSszwXhRb4+oEENhEYJlAkYAF5ZjYMzyO86LfX5ExR/hmcktQzOsQ8AQp/P4JTyDE8PDFBekT2GnojuyR0ENDQGPYhVmGk6GgdZUCm0L9AAwBohDwhRgF2IalfOXXEUpcOFbmZ+gmQgyJMCbdh1opc6wEBIF1WFsfYmAB5ZjYOTEIXXoecbXKXwZ3guUtPwKeYFgLYdnCvX8HJ4Uf0w5nLWqbMxxakxNEnmk+63XwmzSroKjDWgZQdziBicovQVIQuAyIk1rGfS80Opu6425palnXYkNwiOgwceCw6MYLWCAUABXlltgx3kfR2h+yc4jz3DfZIa80vsAwB9/wVD1/B0FEVkj9mMOSyyaOdzNE1mL5bqSoi5TpAHWAtS8yVJ4TDgytomC9hEAND4VLqcrM+SEflQUbTWjAiOC449B4lOstrbAYiiJFddMqwgAF5ZLUMjxHOdGPv+C25891rDPZLqB9dwA6D0/gmyKYlreDpSYRk7ptvESauDFCa2D4y1Y+BYF1wDZA0QV9EEjgNQMUYDAwEY/EtfYV2KBULgdxr2FMJAQAkTXoAuBSjxAwFol2RbyGgSAB5ZLYNTuAEQ+/4Larbh2Ug1g3vkB4DR7x1k82bDyyUAicpsGGTcCPkIAHUCmF1hwvXmP85gmH4Ck9VAS+GLgRNCW4wCeAEQF9NooaJtTHaSVJm0SCCsCZGMXsRP5xzQghMmWplyNsYAPllNQxOI7zpK9485h57hGUn1g3v4AFB63sE5vBpetkJp9gyTXjI9mu+nXsTqzOrHdgN0Op6SCiAE5GDdZlckhcOu6QZEAIptDPQVsHcMFCFUIM2XDtIRaWMA1nW2CgiAAIpyQqQdQAM+SfUDC+h/nTh6/wRx6N41PBepemiPuAHQev8F2dxseNmSEoQ94IqznU22/fnH4cEde5fVNWzK3fKARAe0U9OMJOCudv8FQgCsyapKl+AZ7yDA8BhhtxnBcRtDDgi3iphagwAYZawmkqhrXkn1+TX8ABh9PoMq1/B8pKaBJWYHQOrzGZwpmdnwcuh5jWwYc2YY5cbiB59hk1yON2TlB4yYHZkHQ4JDezymN4FmAKy3Mf9gBiUCIHJuG7hhx75fGT5hpRD2tJ7gIOdu8tOGvQK9cShAoSLJkIAAHkn1A2t4ABD78w021/B8pPr8Gj4A6PsOxq7h5YGF5BVMP4CVOtGKzgYyZB+rHoz8wmjoOLJAOGpQLKTu5gMJANdi3PnXLkEEAcAtRS4FlzYNBg0dDfU/2oCFyxGCFWAQgBcVAAzB1MRZtQHeSPXDJzDPdZTOt6lSZQ3PRaobmmMeAJTuO6hJfIanTa/I7DFPT5Adi2V+zlI/PV05WI7gRs44MIPAonfJBqgAWLLu4c8TWsJgRWkMNUGwtwB4lZtW1sdIxnW+9o+DRPmgnJIPADI5lkhIABg+SS2Dc+wDgNTnNzg3z/B8pJqBNfIHQOr3HRRfDU9boYxsGHN+pebEnSn3WGc/TPdbXiA3cpIM0zLI1mFsUsQMsR7iBQgBCHcwgJo5w1h0ZBBwCqdlryEYch6pQIJUgkskh7krec5woABeSS35OfIBQOj+C7IpCWx4LlLlwB75AyB03kFNYhtejlT+mHhzq9t75oOGGH7zlV2cidEJGK6bNmmH8BKoV1lAkQzQ6H5dB1KCtPFfiDHl6IRnklkqwclUMMc5YBUAYhYAD8yLVXAMgAQeSY0DS+QHgNTvM7juyjU8H6l+aAkfAFKfz+AqUz7D0zGlfBiTnikTvfvMYyKeN2JJo/dgqLO0XgBstJCy04J6B5AoOBlaBABFamDH1TBvhvRgSoOoZblM9pKVVxZKsE5u3caRVO//WhDFAR5JdblVAQKg9PkMsrsENTwbqX5wiXkAUPr9Bld5fDK8PDCQlGDHDEDyhXNRdjsEvenLMcXI/gSsx5lgAZGagMrF6I0kmI7sLYQGINqjuPYPpv6yoOgnRsQeLykHyfS0zAH+cCvXgCEGdwRBAR5JNflDAQEwumeQzSWy4dVI9cOWyB8AqXMG2ZTV8LIVimVjjLkymCz3qwTph/Z0O7p/ATubTTQgZAbVxAmSQl8yewOqADOOrLMRRiVkjQeEWsAZeZydggkdaEA0JwC8Bkj+SE0Dc8wNgNLzF5w32/B8pKahOfIBQOn5C86VbXi6A5aXJrLH0DpxWMB+4gjseZI7fXSE7qw3pxmmmgaCXmUeCYyQYkNeoaEAQYGGHphUmehB2JRk0IQRHKngnie4VerBJCIScHfGmGlwrxQjKcMBHkktA0vEB4DU/QyuObQaXolUPXyNeQFQut9BscRseDmKzA4Z4NkJthkO37RYXXplrxyzG6QNK6UdRIUWGpds7AUNAJ6CQl8L2dA/8Z0iTJezEN8gIWomGxxXi4Rs0EFC9+BKBXAZIvnWAATeSDX5QwECIPXeUbHJ8GqkuqE19gfA6DnBKXw2vByFMh4HnJ1sfELc9/AI01cs9uB1N1gIo1G0AEEgL7JrukGAWJvcDTa0gJYdEzSEwNYvpgfBvd4yo8WnJMlZ29VEgBwdo8gDYAsEAB5J9QNr9AFA6vcnyI4nVMOzkWqGreEFQOrzHVT5DE8HpRf1A+IqcVX3Dyphao2rN6YD5olhWk95DzTUVDACwMm5FQgtIFxIrvFlZl+ylJJBqYrtpEiG4OT2UB/sDbQ8RZKjDZByocqajALeSNWDe+QHgNL7DmI9q+HVSPXDJpDPdYQ+3+a88hmejqQzsmHA8XONXdHMb80xfv+k5jwjmYGMWEkFkBC4qJUTvACgVKuAPUA4SQoi4VHPDJkOgdImNGMDl2qGnEeiHwjrjoYSsFQBBZ5I1YNrzA2A1Oc7qMs6w6uR6ofN4QNA6HwHNQlseDoUamSPOXlFJx369cwRFnZaMny4w2waYrfRZhn24JD2LjZQEEzdJHfgeIA6OHYbKMZowfZe6qlrwKidIDhCzHW90RusKg3DvpgAcEqy1QkKCP5IjQNz5ANA0P0OejQ4oRmei1SzwRL9AFD68wzOlc/w9MDP0lGasccwcE53wJ1nBSbSPpuII5hNG9Y82Kig7SaFq0dScnZswKFaACzauJBkXjOCIGSKYXhcgSPFTEdyANOTKOMBBw5KngsVocEBvkg1A2vMDYDU9zsoltWGVyPVDO4xLwBKzzsontWGl6PQyfoMM+lODzu5+9Mxxu6b6HmxG6bpSh8INRm8iNpCGAA+pS9QxABR10lxaHlqMDze0cYoqtzMNABCtIJxAjOZu3NJAAwgwocRHMAB/khNA0vMA4DU8Q6qzIbXItVssEQ+ABg9P0GV1fC0FV6R4ZhhnntkfDzuXOueSK7an9UNH8Fw1J0bgDfIQT7s5rmGBgCvs4iTIEIU4NRVUtgNEnaAFNzBTIPAJoWiaz6DBBgHJhi5VQQADh5JLfk55gAgdf4F5/FEang2Uv3QHPMAIPX8BYfj1fB0h59RKM0YPoaLAgqk6GsK6nQuzR2ed8F6Wuc0YCygXPeyWhhwppwnqAAEWwa4AnQOIAZQQ/CFCIEQTPDf+kBAgQ7hNmK1woED3kj1A0vSC4DWeQdn8DW8HqlxaIn8ATB77iC7tw0vW1KCsXHARY4u8YaJxxj/eE/2LF4+guzMddIOIRtkxV6SFsHBocfuvYeSEphoT3R5MW07BYRiKQfGHVJwpIibNooQyMKKsQA62bPgcB5JjQNrzA+A1OcOztw2vB6pZXCO2QGQ+n4GD4NbDS8PDKtQIjsyAF5HhbQ/N9gvZqbgeBpsMdEtQEWA6HBwAmcI9uldFwgpwC66ps9tjfLT0fi3sOELgRAiFlIBoINBjFMAB0NYmwD+SPWDe+QLgNTniapkJcOrkeqG1sgXAKH3MziPrYaXgzQlHzPA9HNMSHrq8zRd52+6JNybQbdE0hPsxMBI5GlncB7h2EPeCq0AiJPUQ4OoJ5R/IAW3ely1JkN6iT4HF1I5AeRsYCJoQgAJHkl1A3vMB4DU7zeoshpejVQ5sCsGAVB6vkHNNjwdSensMdmnZUaj61M/lNXHV0aa68QQRhtpRAOQCEhBIa0WCorJuVpIBEDYykBfHT/zKRxAp79hEJE2rh8ohY8SoKZ+qLgE8qmy4CABPkmN+TX2A0DqvoMqCWx4LVL14B7xAZBDn88gK2U1vDwwXDRKZCyMYe3MaRGtvxlIx7fzjFMBI5z40BkYVdyHIifkctNuAioAluqbRk8u7cfoJlJdhl1lBJSwAPAG4A7KfIA3YtsekMABHkmtQ3OyGwCp8wRn+Gp4NVLNwB7zAiD1eQfFZsPLoZeCHTPAlXujpXHqwY+wmXA5lmQtDRiF2bR5MCRYa3exBoUNoHZyoYFDACL1H6zGtvIMA8WaNwmTVXE2OXcDQwkuYfScDcBwd4EC/kiNA0vsC4DQ+x0cPqvh9UiNuTnyA4De32DlGp5eWMgFUhHZA1ip01ixfKwM2UeXG0yTAbIuE2WBoDGoC7mbDzQAuMNO/nYLawQALUUuEzblInrEWEpAXBS5xOUhASTVCIPeh6Rw3AWzDI4AnklN+YUuvuuY/X7NNcN/w7OR6gaW8AGg9H4G1zH8GZ6OwcseBlxa6URmdrqfF1PPE911b2LBqjjBFqjGGmhppB66AeCIWWOnAoQBxl27VRjZxeiUq9RgKckoH+1sICQqWa6SjUyItFkKhixeSfUDC/Bfx+z7GRyOP8PzkZoG5pgHAK3nDs4rn+HpgQFFyewBtNdxTKOFgNRnxvgpE1MwJjl6xTrBY+iQrsciViE8bw6b5wBCACKFVaBFiERuP5mghS1Z4HYRgLRLBQfQwqVg2wCQzvzGrQFPZ2dTAABA1gEAAAAAACl6s1EEAAAAYXjHCydta2xoZ2xoa21pZ2toaGZob2lpaGdkbGloaWplamxsbG5ma2Vsa2leWfX5NfwAmL1/grpneC5SzeAS+QBg9PkvuO7hRDU8HUkJlh0Tz7G6qFeetop4zqgvTxofh5iZD5MahEmgJbvQIOYRene6B6QEgOoXFwIkHojZHJBbS3CAhfEiKr5Ot3oAJyElpl4ZtgnbppEA/lj1w+fEB0DW509wozKzDc9Gqh9aYj8AhN4nOFO24eUoqPED0mct2nfJ1Qvo9og3ZKXjECrrGtg8OPKh7gKnRAq3SQ1tCEC55QjeaPC/hyIdMdLrqxJT4BaVn8KVAp/5pMZqBaBGKijBOAD+WPVDc/wFIIeed5CVu4bnJNXn9sgHAK3vZ5CV24aXFwYSkJSRPYZgif0o7Q0tyEi5oY0LAEqTBi8gXhoQt0k7CkLOPtmAgQYgOuNcJLUswMon3a1li9B/imSgID2Z8sEB0ikfAAeFlQQFzAE+We1DHdivI/d+B+fuMzwfqXFwib0BELu/QfFteDkKnc6GMdsuOM0Ut2PoxGEHHEVsg1iQRlQgmKE1L4ecijAD8Ne5F3gDqJ4S1bNm2vu4Pv5UEXJDtIGCnYIAkC0FyRqBS6VvRWhIAF5ZTfkJxHsdsc+foC38Gp6R1DY0xewA0HOCc2UbXg6v1NljLld6z2zqRWQbEx+wHocek0uGyTSwxnb2ARUBuJVWr9AHYoCQQ93QGmEwP3RjERRqSgRINXchAtDOTYA2AMEf/aIYABo+afUDS/QHQOnzG2RTEs3w7KTOuXlPOwBSzzM4ZRKw4eVIpHX2mNHMifPkqkFShIX5y2WspjA/iLEzQNDCURV2cApgkIhPIwgKIHJW0R3h40OS8aNhrzBwPM7CXAC96UWnwxlgRRNGPCUGgAH+WHWDM4j/OkLvb5BN+QzPR6ob3GNeAIze76D4bHg5ktKMPeBs1r2c2dLt04iThtde7HJhLkaiBUhoIB1VuyFArE9dLZQCqM1t7Ohg4LUug0G7pWZwy0iQav4ekEjc5ICcwAHBMKzQAB5ZjQMT8F1H6f0OsrnP8Kykxvwe8QKg9XuCrFxCanh5EQsJKIrMjjGQQw9mAwyeFse2aTVAFZDmX2BUtGDNmYC6AUBk100GSBQg1JJbpjIZuTRrBi0W2yzUYmAIcQIFgAuYMhUFcJB+qgEOXlmN+Rnkfx2t73dwjn+G5yPVDy0xHwBmzzPqA96Gl0NPr7PH9EyZuzr4bBzzLurUpq0M6DSXcYBRQBcvPfQSvAJA6/vaA1otQNjKofDNheqh0I9El1KhBsMF0pu5lANw53opBlBF2U114AAyAF5ZLbkJ7Hcdpftr6hJ6w3OyWgaX8ABg9L6DetlqeDkUqjN2QKy6e9OFQWZBvzFm2dMM1xC7dbTMrWCI3sWd4ARTF5rKIAxQhxyN3FdOv0anUy62mB21YwR4zOkAJAihFdQXL0BDk2wwAF5ZbQMdzH0dpfvP9ElJcIbnZLUOTuEFQOr9Dc67Z3g6kjJmYcxo4/rSZqcaIk7N0zTPcAhJYtVaMC0CxW5SuGAkJWcvE6xLAXBWYEJq5pmFNVyKbSmOhCMjJGhDBa7xJMc9LEvSA3BeWU3ZOfIHgD6/wfg2PB+rbmhJfADE0PdfEIdK2YanoxhG9pjLOnoTk7LjmDmOQRYzhISOWQAtasiLlBGEADhr0vZ6gTFAbMRtoeaakYfG052MQaN2IBkJgfTLIDgmx8agHBheE9uJc+4BFF5Jjfk15gPA6HlHNYlseEZW09CcegHIer+DG7/h1/D0wDBSMR7H0BPRh4AMgX5TU8cQhmWcBoSnDGmktgYqHvC6lruAUIDqVlIYoQXlKNfr5Pc2b1tgXIp4N4s2XGBn2pYGYkrNoo0CXkn1+TXiB4De36DYMzwfq3HYBP5fJ8Xur7mmsGd4OhSqf8xq6r7LMXnbGLrrUQes1CEMU8N4xXofSs/cDRELTlE6RTADQtbcE9au/hKGTBFZ50lAw0uuFJyk9GwOMgUAp3B3FoIeCQVeSY35NXwAaD3PoOYzPCurMT8D33WU3k9TvDU8HYWS2WM6dLurzMAR5ue7h4edpEMwLp1FC2CD1O6Z5Ih4RyxtVwONFCDimwayxLXx0kAyCsMNGCfJYu0bIwBtWKENwA5yfwSHAQR+SW35OeIBQOh+B9e8SVzDc7IaBxYFCIDU8w2qbMPToeiN2QG2DN9g+gxL+yYxem6ONMAWixfBD9Z6RwzwCgAZ0/s1HEgBylkbyFAP6h40fLvKUM2TBCFC0PEFkQ4NHShgSGCAHMFIAz5JLUNz5AMAPT/BOf4Mz8lqyk9gvutIff6ZM/wZni4BIE0vyMcjnqsIAfAyZUmMWfKpO47GaAw0ByzMwEgsKYEXAJg9uClMAiBOk3pdLtyUgtgNw859qknJJGNvhrFeYDbBlBTM7bVkmu3e6O6AA15JLfkl5gVA6rmDc+UaXpXVkp+TPgCM3s+gD+UzPB2KYtljunHXxHlMXZm+WBpTPe0EGG3Mj6IoBcjaaJpQAJP91UIiAIaT9I0N1oUw2JfMzjy8ZThbBjk3YieaS4HS1SLigAP+tgAScF5JTdkl5gNA6nkGNdfwrKT2XId0X0fpfAd94Nfw9CAxNEowNmQA0ra1T2QtBKU3jjZ3PceJwhbe+ENnYFTxAIokpNzUBCohYJVvoju0zTiC6LaVWbvMCI5PznQmB3BfpyHEaKuDwQGgy35JLfk18gNA6TlB3TW8JqlxYAbzXUfq8x1UeYa7I+n0w5gttr0xti0ZEh0wPfxgooXCKMz2qwFEAwrfKzYqCDMAX3dz1cAkgERutQes3A39uOZcJZasahzk9DMQBrBrsGWNwiRWBQ4IXkkt+SX2AUDp8w7OlawzvCqpKbeEHwCt5w6qXMPToSidsThmWKfO43AtgYUu8tPDwhw6NJ+uY5WBzTa9z/UYGAsFG7kvhARQumNCKbA4g2nwsKhrICEXXjBkNEBQWKeMAGxshVYHAF5Jrfk59gZA6X4HfSgJ2fC8pJb8GnsDoPT+BjWr4eUolHjIMJtwLy9yblPaB0t61drxMUi4zxXABDhzkl1hrMSSWi20EoCdpB6r4E5gFkPNvAZDJ9t8P4AOsjytBBoItUACQBMeSfWDe/gAMPp8B9nManhVUuvAEnMDIPX5Dc6V2fByRwwrKc0YngFQyPxGFo0Clw3nzA/NFzAYDqcCKDJIpSKFETOErrPpCRIJQOS+WdfNBGxjQKcfv0KY2yEEPgU3jaODOfEZBcAwDD4AdwA+SY35JeYHQOq+g3PwDM9KasotioAACB13cJVBz/C0UXo6xsYxxuR8bbTw3BkysdrbO2zuhsPB3P5i5YeW1C4ELwOgntM9QAmAOEqoyQRYlAcCZLVgB+IJUDDnK7BCgLtgFYDdKDCsoAE+SS0Dc+wDgNTzDGqu4flITYNzzAOA2PcdnLtneHoYGIVOZzgMwD1mLsO1ox5IWeOqUYxOwEzlUgO8QY56p87gNQAo3KZ0qOMAVHf6Elc2UhkKkXPVPixwS+D0CnqJ9Uxg6MBTmGLANV5JTbk1fAAIHc8gK/waXpXUMrCEDwCh8xmcwQlqeDkKTTP2mBi6a2Bdo8RoQBKTqydgNpcMXwBaAeJ9xrEoAJaIFAxpAMRGvMA64vSyAJ0o9wIfsmRoq9fp9LjncckiYuASEKjGuRMQAB5JjYNLzAeA1PczOJw/w3OSGvNLxAeA0uc7yG624emOBDqps8cQmt5xir8MgHxvpeM22Q/OdpEDCuvw2iQZygNgxU4+YAdQ6TaxwWz02+usxxrXUkwbAsPVDIMIAJ/U5xAgJGCkimABCABeSS0DS+QLgNTzDPpQtuFVSa0Dc3gAEHqewTl+DU+bRgnGxgwzZOlXcTa3tLtMLA4L9EXufOhhCAzODHJQyJExIBpASLMC+A3EnBRBkmXNORZGQDvm7mMgUe4g3VkBB+gICEqJBj5JdQN7+AGQej+D4W14XVJ97lAEBMDseQbZlARqeNmS0uxjRuGBlbOj5xTDpbvuH5wWOD6TD6QFopnhaAqtA2OlZnC4vkCqAcBZQyeDlRwgdKY6TKZOcTxvchMBaCE6JatAA51cFcbJBQBeSY3ZNeYFQOv9DWq24flI9UNL5AOA1vsnOMe34enwUoJjjxmm7gwmzrw+RPJM1q4sWoBjMWpuA6FBILYk99WoiFiIla4GSgHsNoq0LzEvHQBhrwGgO4xUcMSbDgHhMgJrDmjgs548wSIRIAEeSU1Dc8QDgNL3T/Aw4NvwvKSW/BL5AmD05ye45pVteHoQGImy7AE4IPe5VQSIvkOcOphQmCeGo28CEzKoKEYFwREU1U0BCgzAOGtkfu0i6nqWX4fIb4xkdDUosIlpcKVdgOaXQjJyDL7LgqIeSU2DS+QLgNJxB/WSquEVSU0DS8wDgNb5Ds5jyWp4OQqlsyED2DLglXnmgxG2dq/s9EmTCjKslGYQiQNdvCS9BM4QcmjuKLRagANbORzhy1EKOdb0kA26pxgYCOaTkFI4UiK5HJg0Bg6A0wM+SY35NeIBQOnzL8huMrHhNUktA0vMAwC9v0FNQmp4OQpl1GeYGLPrTvMzM2v0I5n9/j4TQEzruLRDEGlhHQZ2UPCgY9YtiBZQWasR3BgjlzfdZQZlmkpz1sA4R3AM/1UEQhkOvwBOcCP4EdAAAf5Idfk14gNA6c8dDD3D85EaB5aIDwClzxMUv4aXB7mspBhjwwDCDhoyehdY/e0bp5sJGA6bxFowx4FikuqCFjkldfVggtAyUHjTDU0GrKCNb7gRc44wDoJU9hMCpRPahIqD9kcJKJ5IjfkxvAAI3e+geNIanoNUMzhGXwDEnneQeKIzPF0CUOhVGY6DS39u17oAOQhzXNFe84Gxy7cbrN7JAuiQIS9SvQtOALCbZ7s+QFGAqINbGDp49vxM4TAwetchZSQYO01hACAfA7WHIh8CPkg1g6OiCAC9T+AanoVUPzAqHQHoY88JonXX8HToFMY+YDyJ07YnvQLiw+nstDuNVRiWE+OAIEAjtQ9UAPhct9YfbUAoYGgx+E/cMIKs2GLvz9UhtgvurAYBVlmE9BqAhLl8wQDeR3WDVSkEIOeeO+gRQ8/wHKSmXBHS8Tpd7L5NnEvJ8IanBwEUxbIHkCayt6G9LKDTv56PvaFWYZiaJa+wHjyrCy8QIKayFFQAiD1J35nwP1GvWK3kRL87GIjkMVbZCLdJlyGkRWinAEWCowHeR/UDVWkMQO3aWhD0GZ591JgrShAAXe5oQazwb3g6CopO4oDYmUkn02FajC5W4+OlLq3Cess8kho+hECOdsd1UsSEkK8vjCNo5wIcpEXWOizqWYz6h6zG77pijfz0uwNgLoDckwEw5VIAAP5HbXkvbI7XEVtuq5yCfsNzj5ryUYjg69BzG7/h6dIFMCj2Azx1xHIKoB4ckU52/7LHVgtX6i0IBRDFQjTglODAtrAGDIMfKWGz9+Q8rLasrdb5zup8STLjXAB1scdxYAHj1Aw2Iz4MAE9nZ1MABCUgAgAAAAAAKXqzUQUAAABrhiVTE19iZWZkW2VfX19eWlldW0c7JwHeR20ZJ8TxOrXrmGb5DM896pQz0Q8AXdsMBs/wdBQ0+4CcsRrUKAKR1rVubAXYEkcvYC2Asg+ABXO5qVITLyR6fhcnaGSM0Ng2KRbUl1Ltg95YikEfAacbD4AfWDrKAH5HrRkH/Neh5RiJ3/Cso5acExLwOnRu4zc8HYMS7AN2LiYvTowg1qNZ/rEt0JHjOPQGXOOIgmjKpwPJClllowUIAw0Z57B7BzPTgZ++Pf+Za4O/gsnDcOgGmfMBG4WYHT4AvkddbUGZ97qgdE5TuDU866hTKID3OkrnMcV+w9MxUfFjJmV7+mWmZwoTzFfvNyp0JE5xAy60gJIXWRfGkFK1zyDMEaJdzOE2C41l2Jlr10tshZQcGeICbuIFRtsKgMHcfXAAAQC+R10tQcj3ukDnbZbP8JyjdluCf9eh8zbbz/D0GAGSQn8AfQNysSgFsIYxnR+jEYwYTl8ZsWcI6lwOItukzSE5JQXi3BSPm+A/8b0jtnIb3O1mRP7gMn7WIoAjeDqtDO2IkLT0cAB+Rz0sjHNfF+hpRmd45lEPixLivS7RXcyoZ3g6PBQ6iQNioJwVZDVoR2H5aQoj0kiKoEZLoEYv+NcSs4nbZ1NIUlnknNYqsOy7tL5aWjIHXyvI5Af7Z0zGhxw4knGfD2AqrB0Afkc9FExwX1foPMZneN5RDxUTel+X6LyN3/B0hIImD4i8DjKeVYiF6HIoNMRiH6jCwPlUHdlAoOdDxKSAA1MNscGyaYOYaC+v1AJMwBHmDs6IHjJ0NcBBML6IAH5H3XKQJp7rktBym/3EZ3jeUU8O0/S5LtH2NttEZ3i6I0GiGXkAYZQIRgDiuF6dUuhBtmsglgEaQmHETsJRF9gJ2IPL7v3TCK8wwJJMsM7Gx7XABDwjFy3sEoQZstTaJ2AADE4APkfdAkTJdV2Q+nya5N/wnKNeAKLycx2t7W3a7Gd4uiNByIyNY4jIIUEoAMrWiuEIDmajGREVZryS1uEAnopmWCadU0X0NqIwO5+VMGTxMlAA8aUzTLCB4xmh4dwlABweR71Cksm8LindX1N0Dc856gNwTDGvS9TbeIanLVFxOGBxxAonLrIQzBzJnsXhCDl0fTwt1hACMjUtq9C11JMQltQANkKnz0BgTCg0KUQptOUR8DfGommdAmBS0pMCAH5GPQEHuq4j1tN8iqRneJ5Rt5AHsV+n0zZN8G94OgYPmsU4IJOVn5fMFIIdM7NC0DFegpRQ1ESnyCEcGasjVOBosgZnAI0y0dtiK1ClmJaJGIGx6RrfJsOlG9QARwEAHkd9C5Xp87pG3cZneMZRn4xn+bou0fm0kmd4ehAgpDgcgCM4SWsMYKIrrh2BWRlp05ibJdPLB2kDYmpBiozoRYRl7xKu4EzSoM7IWutkg0l8VmSf5Cub1hcFRwDYAV5G/WQZehbXNeppPMPzjPqhQ3pe16GexjM83RGgUVQPMQSgZhpmqWMB40pePuw9jcfRJXUPwibgBKM8mSkPiwcrFqAGc/vSNgpSJjLBdclDoUOj8+GkdQcJAD5GfeuQaeq6Qz2NZ3iOUd8yZFHXNeppPMPTFgT9EGBRp3Y7MU6o2H3fs+9bB0Xu1rUMaaNGcgN5GDGGmR3zkcU1UHeNhbohC1kwxqOeIwUhoQAXEEiTOgADXkb9mEP2vK5TRz2NZ3iWUT9KyDF13ai7nlb2DE93JEj5MQTgisIbzaOhDLbH6wd6iPTes5kMJC2k+UgCkETaECoRiSQuXFeZop25M+0Pkm5FgDsTHAoA6QBA4Q4Mnkb9XjO8+HWop/EMzzTqz5Llxa9DPY1neLojQUgxxBACkNyeLagLhMfNLs9DbHSXocNffetckCjOi040KG/IcuRIrzuJmKH3V2VTkmwIlq4s5ahB4KChClBAAZ5G/V4yvPh1qKfxDM806q85x4teh3oaz/DU+hhCCAGlH65zDBoGtjRDUdZ3f0LH1xZ1NmE2JmRkd9qrTqsLzh3ABSAAOAAMnkb9ted40OtQT+MZnmnU32ueV8V1qKfxDE9UHGMMAGCM8iZnkFZc9pSNXFk3InV0FgWHHzgAAyA0gAGeRv2z53kQ16H1aVzDs426+ZHnRVyH1qdxDU+MAQAAAAAAYXqMMw4O";

  // plugins/pvp-alert.js
  var CHECK_INTERVAL_MS2 = 5e3;
  var PvpAlert = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descPvpAlert");
    }
    constructor(config) {
      this.name = "PvpAlert";
      this.config = config;
      this.running = false;
      this._timer = null;
      this._siren = null;
      this._alarmed = false;
      this._victim = null;
      this._savedTitle = null;
      this._savedIcons = null;
      this._iconLink = null;
      this._alerted = /* @__PURE__ */ new Set();
    }
    async start() {
      this.running = true;
      this._timer = setInterval(() => this.check(), CHECK_INTERVAL_MS2);
      console.log("[ST] PvpAlert: started");
    }
    stop() {
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      if (this._alarmed) this._relax();
      this._alerted.clear();
      this.running = false;
      console.log("[ST] PvpAlert: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (this._alarmed) return t("pvpAlertStatusAlarm", { base: this._victim });
      const sound = t(this._soundOn() ? "pvpAlertSoundOn" : "pvpAlertSoundOff");
      return t("pvpAlertStatusWatching", { sound });
    }
    /** One poll: the original checkAlert(). */
    check() {
      const inBackground = !document.hasFocus();
      const alerted = alertedBases();
      this._logNew(alerted);
      if (inBackground && alerted.length && !this._alarmed) {
        this._alarm(alerted[alerted.length - 1]);
      } else if (this._alarmed && !inBackground) {
        this._relax();
      }
    }
    _alarm(victim) {
      this._alarmed = true;
      this._victim = victim;
      this._savedTitle = document.title;
      document.title = t("pvpAlertTitle", { base: victim });
      this._setFavicon(ALERT_FAVICON, ALERT_FAVICON_TYPE);
      if (this._soundOn()) {
        try {
          if (!this._siren) this._siren = new Audio(SIREN_SOUND);
          const p = this._siren.play();
          if (p && typeof p.catch === "function") p.catch(() => {
          });
        } catch {
        }
      }
    }
    _relax() {
      if (this._savedTitle !== null) document.title = this._savedTitle;
      this._savedTitle = null;
      this._restoreFavicon();
      if (this._siren) {
        try {
          this._siren.pause();
          this._siren.currentTime = 0;
        } catch {
        }
      }
      this._alarmed = false;
      this._victim = null;
    }
    _soundOn() {
      return this.config.get("PvpAlert.sound", true) !== false;
    }
    /** `[ST] PvP Alert: ... attacks <base>` once per base when its alert flag goes up. */
    _logNew(alerted) {
      const now = new Set(alerted);
      for (const base of now) {
        if (!this._alerted.has(base)) console.log(`[ST] PvP Alert: (unknown) attacks ${base}`);
      }
      this._alerted = now;
    }
    _setFavicon(href, type) {
      const head = document.getElementsByTagName("head")[0];
      if (!head) return;
      if (!this._savedIcons) {
        this._savedIcons = [...document.querySelectorAll('link[rel~="icon"]')].filter((el2) => el2 !== this._iconLink).map((el2) => ({ el: el2, href: el2.getAttribute("href") }));
      }
      for (const { el: el2 } of this._savedIcons) el2.removeAttribute("href");
      if (!this._iconLink) {
        this._iconLink = document.createElement("link");
        this._iconLink.rel = "shortcut icon";
      }
      if (type) this._iconLink.type = type;
      else this._iconLink.removeAttribute("type");
      this._iconLink.href = href;
      if (!this._iconLink.parentNode) head.appendChild(this._iconLink);
    }
    _restoreFavicon() {
      const saved = (this._savedIcons || []).filter((s) => s.href);
      if (saved.length) {
        for (const { el: el2, href } of saved) el2.setAttribute("href", href);
        if (this._iconLink && this._iconLink.parentNode) this._iconLink.parentNode.removeChild(this._iconLink);
      } else if (this._iconLink) {
        this._setFavicon(NORMAL_FAVICON, null);
      }
      this._savedIcons = null;
    }
  };
  function alertedBases() {
    const names2 = [];
    let all;
    try {
      all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
    } catch {
      return names2;
    }
    for (const key in all) {
      const city = all[key];
      try {
        if (city && city.get_isAlerted()) names2.push(city.get_Name());
      } catch {
      }
    }
    return names2;
  }

  // plugins/target-board.js
  var PANEL_ID8 = "st-targetboard-panel";
  var TOOLBAR_ID2 = "targetboard";
  var REFRESH_INTERVAL_MS2 = 2e4;
  var PANEL_WIDTH2 = 400;
  var DEFAULT_POSITION2 = { x: 130, y: 46 };
  var DOUBLE_WATCHERS = 2;
  var TargetBoard = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descTargetBoard");
    }
    constructor(config, api, toolbar, cli) {
      this.name = "TargetBoard";
      this.config = config;
      this.api = api;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this._panel = null;
      this._title = null;
      this._content = null;
      this._timer = null;
      this._targets = null;
      this._updatedAt = null;
      this._error = false;
      this._loading = false;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID2,
        icon: ICONS.radar,
        label: () => t("toolbarTargetBoard"),
        onClick: () => this.toggle(),
        isAvailable: () => this.api.isConfigured
      });
      this.cli.register("targets", () => this.toggle());
    }
    stop() {
      this.running = false;
      this.close();
      this.toolbar.unregister(TOOLBAR_ID2);
      this.cli.unregister("targets");
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return "/st plugin enable target-board";
      if (!this.api.isConfigured) return t("targetBoardNoServer");
      return t(this.isOpen() ? "targetBoardStatusOpen" : "targetBoardStatusClosed");
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      if (!this.api.isConfigured) {
        chatMessage(`[ST] ${t("targetBoardNoServer")}`);
        return;
      }
      this._ensurePanel();
      this._targets = null;
      this._error = false;
      this._render();
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this._load();
      this._timer = setInterval(() => this._load(), REFRESH_INTERVAL_MS2);
    }
    close() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      if (this._panel) this._panel.style.display = "none";
    }
    async _load() {
      if (this._loading) return;
      const worldId4 = currentWorldId2();
      if (worldId4 === null) return;
      this._loading = true;
      let data = null;
      try {
        data = await this.api.request("GET", `/api/target-watch/${worldId4}`);
      } finally {
        this._loading = false;
      }
      if (!this.isOpen()) return;
      if (data && Array.isArray(data.targets)) {
        this._targets = data.targets;
        this._updatedAt = /* @__PURE__ */ new Date();
        this._error = false;
      } else {
        this._error = true;
      }
      this._render();
    }
    _render() {
      const rows = this._targets ? sortTargets(this._targets) : null;
      this._title.innerHTML = renderTitle(rows, this._updatedAt, this._error);
      if (!rows) {
        this._content.innerHTML = `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t(this._error ? "targetBoardFailed" : "targetBoardLoading"))}</div>`;
        return;
      }
      this._content.innerHTML = renderTable(rows, Date.now());
      this._content.querySelectorAll("tr[data-x]").forEach((tr2) => {
        tr2.addEventListener("click", () => centerMap(Number(tr2.dataset.x), Number(tr2.dataset.y)));
      });
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const pos = clampPosition(
        loadPosition(this.config, "TargetBoard", DEFAULT_POSITION2),
        { w: PANEL_WIDTH2, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID8;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: ${pos.x}px;
            top: ${pos.y}px;
            z-index: 10000;
            width: ${PANEL_WIDTH2}px;
            max-width: calc(100vw - 16px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
      close.addEventListener("mousedown", (e) => e.stopPropagation());
      close.addEventListener("click", () => this.close());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      header.append(title, close);
      const content = document.createElement("div");
      content.style.cssText = "max-height:60vh;overflow-y:auto;padding:4px 10px 8px;";
      panel.append(header, content);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "TargetBoard" });
      this._panel = panel;
      this._title = title;
      this._content = content;
    }
  };
  function sortTargets(targets) {
    return targets.filter((tg) => tg && Array.isArray(tg.watchers) && tg.watchers.length).sort((a, b) => b.watchers.length - a.watchers.length || latest(b) - latest(a));
  }
  function latest(target) {
    return Math.max(...target.watchers.map((w) => toMs(w.timestamp)));
  }
  function toMs(ts) {
    const n = Number(ts) || 0;
    return n < 1e12 ? n * 1e3 : n;
  }
  function relativeTime(ms, now) {
    const min = Math.floor(Math.max(0, now - ms) / 6e4);
    if (min < 1) return t("targetBoardAgoNow");
    if (min < 60) return t("targetBoardAgoMin", { n: min });
    return t("targetBoardAgoHour", { n: Math.floor(min / 60) });
  }
  function renderTitle(rows, updatedAt, error) {
    let html = `<b style="color:#fff;">\u{1F3AF} Target Watch</b>`;
    if (rows) html += ` <span style="color:#aaa;">(${rows.length})</span>`;
    if (updatedAt) {
      const time = updatedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      html += ` <span style="color:#777;font-size:11px;">\xB7 ${escapeHtml(t("targetBoardUpdated", { time }))}</span>`;
    }
    if (error && rows) html += ` <span style="color:#e57373;font-size:11px;">\xB7 ${escapeHtml(t("targetBoardRefreshFailed"))}</span>`;
    return html;
  }
  function renderTable(rows, now) {
    if (!rows.length) {
      return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("targetBoardEmpty"))}</div>`;
    }
    const th = "padding:3px 4px;text-align:left;font-weight:normal;color:#999;border-bottom:1px solid #444;";
    const td = "padding:3px 4px;vertical-align:top;";
    let html = '<table style="width:100%;border-collapse:collapse;">';
    html += `<tr><th style="${th}">${escapeHtml(t("targetBoardColTarget"))}</th><th style="${th}">${escapeHtml(t("targetBoardColLevel"))}</th><th style="${th}">${escapeHtml(t("targetBoardColWatchers"))}</th><th style="${th}white-space:nowrap;">${escapeHtml(t("targetBoardColSeen"))}</th></tr>`;
    for (const tg of rows) {
      const double = tg.watchers.length >= DOUBLE_WATCHERS;
      const rowStyle = double ? "background:#3a2e14;box-shadow:inset 3px 0 0 #ff9800;" : "box-shadow:inset 3px 0 0 #555;";
      const x = Number(tg.targetX);
      const y = Number(tg.targetY);
      const names2 = tg.watchers.map((w) => escapeHtml(w.playerName || "?")).join(", ");
      html += `<tr data-x="${x}" data-y="${y}" title="${escapeHtml(t("targetBoardCenterHint"))}" style="${rowStyle}cursor:pointer;border-bottom:1px solid #2a2a2a;"><td style="${td}padding-left:8px;"><div style="color:#e0e0e0;">${escapeHtml(tg.targetName || "?")}</div><div style="color:#4fc3f7;">${x}:${y}</div></td><td style="${td}white-space:nowrap;">L${formatLevel(tg.targetLevel)}</td><td style="${td}"><span style="color:${double ? "#ffb74d" : "#aaa"};font-weight:${double ? "bold" : "normal"};">${tg.watchers.length}</span> \xB7 ${names2}</td><td style="${td}white-space:nowrap;color:#888;">${escapeHtml(relativeTime(latest(tg), now))}</td></tr>`;
    }
    return html + "</table>";
  }
  function currentWorldId2() {
    try {
      return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId());
    } catch {
      return null;
    }
  }
  function centerMap(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    try {
      const vis = ClientLib.Vis.VisMain.GetInstance();
      if (vis.get_Mode() !== ClientLib.Vis.Mode.Region) {
        qx.core.Init.getApplication().getPlayArea().setView(ClientLib.Data.PlayerAreaViewMode.pavmNone, -1, 0, 0);
      }
      vis.CenterGridPosition(x, y);
    } catch (e) {
      console.warn("[ST] TargetBoard: centre map failed", e && e.message);
    }
  }

  // plugins/marker-nav.js
  var PANEL_ID9 = "st-markernav-panel";
  var TOOLBAR_ID3 = "markernav";
  var REFRESH_INTERVAL_MS3 = 2e3;
  var PANEL_WIDTH3 = 340;
  var DEFAULT_POSITION3 = { x: 130, y: 90 };
  var RESERVE_MARKER_TYPE = 5;
  var TEXT_GETTERS = ["get_Name", "get_Title", "get_Caption", "get_Description", "get_Text", "get_Comment", "get_Message"];
  function markerText(m) {
    for (const g of TEXT_GETTERS) {
      try {
        if (typeof m[g] !== "function") continue;
        const v = m[g]();
        if (typeof v === "string" && v.trim()) return v.trim();
      } catch {
      }
    }
    return "";
  }
  function ownMarkers(markers, playerName) {
    if (!playerName) return [];
    const out = [];
    for (const m of markers || []) {
      try {
        if (m.get_NamePlayerCreated() !== playerName) continue;
        const x = m.get_CoordX();
        const y = m.get_CoordY();
        if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
        out.push({ x, y, type: m.get_Type(), text: markerText(m) });
      } catch {
      }
    }
    return out;
  }
  function typeLabel(type) {
    return type === RESERVE_MARKER_TYPE ? t("markerNavTypeReserve") : t("markerNavTypeOther", { n: type });
  }
  function renderList(rows) {
    if (!rows.length) {
      return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("markerNavEmpty"))}</div>`;
    }
    const th = "padding:3px 4px;text-align:left;font-weight:normal;color:#999;border-bottom:1px solid #444;";
    const td = "padding:3px 4px;vertical-align:top;";
    let html = '<table style="width:100%;border-collapse:collapse;">';
    html += `<tr><th style="${th}">${escapeHtml(t("markerNavColMarker"))}</th><th style="${th}">${escapeHtml(t("markerNavColCoords"))}</th></tr>`;
    for (const m of rows) {
      html += `<tr data-x="${m.x}" data-y="${m.y}" title="${escapeHtml(t("markerNavCenterHint"))}" style="box-shadow:inset 3px 0 0 #555;cursor:pointer;border-bottom:1px solid #2a2a2a;"><td style="${td}padding-left:8px;"><div style="color:#e0e0e0;">${escapeHtml(typeLabel(m.type))}</div>` + (m.text ? `<div style="color:#aaa;">${escapeHtml(m.text)}</div>` : "") + `</td><td style="${td}white-space:nowrap;color:#4fc3f7;">${m.x}:${m.y}</td></tr>`;
    }
    return html + "</table>";
  }
  var MarkerNav = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descMarkerNav");
    }
    constructor(config, toolbar, cli) {
      this.name = "MarkerNav";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this._panel = null;
      this._title = null;
      this._content = null;
      this._timer = null;
      this._rows = null;
      this._shown = null;
      this._logged = false;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID3,
        icon: ICONS.pin,
        label: () => t("toolbarMarkerNav"),
        onClick: () => this.toggle()
      });
      this.cli.register("markers", () => this.toggle());
    }
    stop() {
      this.running = false;
      this.close();
      this.toolbar.unregister(TOOLBAR_ID3);
      this.cli.unregister("markers");
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.isOpen()) return t("markerNavStatusClosed");
      return t("markerNavStatusOpen", { n: this._rows ? this._rows.length : 0 });
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      this._ensurePanel();
      this._shown = null;
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this._refresh();
      this._timer = setInterval(() => this._refresh(), REFRESH_INTERVAL_MS3);
    }
    close() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      if (this._panel) this._panel.style.display = "none";
    }
    /** Own markers from the client, or null when there is no alliance / player data. */
    _read() {
      try {
        const md = ClientLib.Data.MainData.GetInstance();
        const list = md.get_Alliance().get_Markers().l;
        if (!this._logged && list && list.length) {
          this._logged = true;
          logGetters(list[0]);
        }
        return ownMarkers(list, md.get_Player().get_Name());
      } catch {
        return null;
      }
    }
    _refresh() {
      if (!this.isOpen()) return;
      this._rows = this._read();
      const key = JSON.stringify(this._rows);
      if (key === this._shown) return;
      this._shown = key;
      const count = this._rows ? ` <span style="color:#aaa;">(${this._rows.length})</span>` : "";
      this._title.innerHTML = `<b style="color:#fff;">${escapeHtml(t("markerNavTitle"))}</b>${count}`;
      if (!this._rows) {
        this._content.innerHTML = `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("markerNavNoData"))}</div>`;
        return;
      }
      this._content.innerHTML = renderList(this._rows);
      this._content.querySelectorAll("tr[data-x]").forEach((tr2) => {
        tr2.addEventListener("click", () => centerMap(Number(tr2.dataset.x), Number(tr2.dataset.y)));
      });
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const pos = clampPosition(
        loadPosition(this.config, "MarkerNav", DEFAULT_POSITION3),
        { w: PANEL_WIDTH3, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID9;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: ${pos.x}px;
            top: ${pos.y}px;
            z-index: 10000;
            width: ${PANEL_WIDTH3}px;
            max-width: calc(100vw - 16px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
      close.addEventListener("mousedown", (e) => e.stopPropagation());
      close.addEventListener("click", () => this.close());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      header.append(title, close);
      const content = document.createElement("div");
      content.style.cssText = "max-height:60vh;overflow-y:auto;padding:4px 10px 8px;";
      panel.append(header, content);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "MarkerNav" });
      this._panel = panel;
      this._title = title;
      this._content = content;
    }
  };
  function logGetters(m) {
    try {
      const names2 = /* @__PURE__ */ new Set();
      for (let o = m; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) {
        for (const k of Object.getOwnPropertyNames(o)) if (k.startsWith("get_")) names2.add(k);
      }
      console.log("[ST] MarkerNav: marker getters", [...names2].sort().join(", "));
    } catch {
    }
  }

  // plugins/tunnel-poi-analyzer.js
  var PANEL_ID10 = "st-tpa-panel";
  var TOOLBAR_ID4 = "tunnelpoi";
  var REFRESH_INTERVAL_MS4 = 3e3;
  var PANEL_WIDTH4 = 620;
  var DEFAULT_POSITION4 = { x: 150, y: 110 };
  var DEFAULTS2 = { players: 5, range: 5, guardRange: 5, spawnMargin: 5 };
  var STATUS_COLORS2 = { active: "#66bb6a", inactive: "#ef5350", worthless: "#ffa726", valuable: "#66bb6a", unknown: "#999" };
  function cfgInt(value, def, min, max) {
    const n = Math.floor(Number(value));
    return Number.isFinite(n) && n >= min && n <= max ? n : def;
  }
  function inRange(a, b, range) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return dx * dx + dy * dy <= range * range;
  }
  var baseKey = (b) => `${b.x}:${b.y}`;
  var byName = (a, b) => String(a).localeCompare(String(b));
  function analyzeTunnel(tunnel, bases, { players = DEFAULTS2.players, range = DEFAULTS2.range, required, margin = DEFAULTS2.spawnMargin }) {
    const threshold = required - margin;
    const names2 = /* @__PURE__ */ new Map();
    const spawnRisks = [];
    for (const b of bases) {
      if (!inRange(b, tunnel, range)) continue;
      if (!names2.has(b.playerId)) names2.set(b.playerId, b.name);
      if (Number.isFinite(b.level) && Number.isFinite(threshold) && b.level < threshold) spawnRisks.push(b);
    }
    const list = [...names2.values()].sort(byName);
    return {
      count: list.length,
      players: list,
      needed: Math.max(0, players - list.length),
      threshold,
      active: list.length >= players,
      spawnRisks: spawnRisks.sort((a, b) => a.level - b.level)
    };
  }
  function poiStatus(loss) {
    if (typeof loss !== "number" || !Number.isFinite(loss)) return "unknown";
    return Math.round(loss * 10) / 10 <= 0 ? "worthless" : "valuable";
  }
  function poiGuards(poi, bases, range, spawnRiskKeys) {
    return bases.filter((b) => inRange(b, poi, range)).map((b) => ({ ...b, spawnRisk: spawnRiskKeys.has(baseKey(b)) })).sort((a, b) => byName(a.name, b.name));
  }
  function poiTypeFromOwned(t2) {
    return t2 != null && poiKey(t2) ? t2 : null;
  }
  function buildRows({ tunnels, pois, bases, opts, diff, inView }) {
    const rows = [];
    const spawnRiskKeys = /* @__PURE__ */ new Set();
    for (const tn of tunnels) {
      const required = requiredOffense(tn.level, diff);
      const a = analyzeTunnel(tn, bases, { players: opts.players, range: opts.range, required, margin: opts.spawnMargin });
      for (const b of a.spawnRisks) spawnRiskKeys.add(baseKey(b));
      rows.push({
        kind: "tunnel",
        x: tn.x,
        y: tn.y,
        level: tn.level,
        required,
        ...a,
        status: a.active ? "active" : "inactive",
        stale: !inView(tn.x, tn.y),
        seen: tn.seen
      });
    }
    for (const p of pois) {
      const status = poiStatus(p.loss);
      const guards = poiGuards(p, bases, opts.guardRange, spawnRiskKeys);
      if (status === "worthless" && !guards.length) continue;
      rows.push({
        kind: "poi",
        x: p.x,
        y: p.y,
        level: p.level,
        key: p.key,
        loss: p.loss,
        status,
        guards,
        stale: !inView(p.x, p.y),
        seen: p.seen
      });
    }
    const tunnelOrder = (r) => r.active ? 1 : 0;
    const poiOrder = { worthless: 0, unknown: 1, valuable: 2 };
    return rows.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "tunnel" ? -1 : 1;
      if (a.kind === "tunnel") return tunnelOrder(a) - tunnelOrder(b) || a.needed - b.needed || b.level - a.level;
      return poiOrder[a.status] - poiOrder[b.status] || b.level - a.level;
    });
  }
  function fmtLevel(n) {
    return Number.isInteger(n) ? String(n) : Number(n).toFixed(1);
  }
  function baseText(b) {
    return `${b.name} (L${fmtLevel(b.level)} ${b.x}:${b.y})`;
  }
  function rowTexts(r, opts) {
    if (r.kind === "tunnel") {
      const advice2 = [];
      if (r.needed > 0) advice2.push(t("tpaAdviceNeed", { n: r.needed, range: opts.range }));
      if (r.spawnRisks.length) advice2.push(t("tpaAdviceSpawnRisk", { threshold: fmtLevel(r.threshold), list: r.spawnRisks.map(baseText).join(", ") }));
      if (!advice2.length) advice2.push(t("tpaAdviceActive"));
      return {
        name: t("tpaTunnelName", { level: fmtLevel(r.level) }),
        status: t(r.active ? "tpaStatusActive" : "tpaStatusInactive"),
        count: t("tpaPlayersCount", { n: r.count, need: opts.players }),
        players: r.players,
        advice: advice2
      };
    }
    let advice;
    if (r.status === "worthless") {
      advice = t("tpaAdviceMovable", { list: r.guards.map((g) => g.name + (g.spawnRisk ? ` ${t("tpaAlsoSpawnRisk")}` : "")).join(", ") });
    } else if (r.status === "valuable") {
      advice = t("tpaAdviceKeep");
    } else {
      advice = t("tpaAdviceUnknown");
    }
    const risky = r.guards.filter((g) => g.spawnRisk);
    return {
      name: `${t(`poiShort_${r.key}`)} ${Math.floor(r.level)}`,
      status: r.status === "unknown" ? t("tpaStatusUnknown") : `${t(r.status === "worthless" ? "tpaStatusWorthless" : "tpaStatusValuable")} \xB7 ${fmtBonus(r.key, r.loss)}`,
      count: "",
      players: [...new Set(r.guards.map((g) => g.name + (g.spawnRisk ? " \u26A0" : "")))],
      advice: risky.length && r.status !== "worthless" ? [advice, t("tpaGuardSpawnRisk", { list: risky.map(baseText).join(", ") })] : [advice]
    };
  }
  function seenText(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function renderTable2(rows, opts) {
    if (!rows.length) {
      return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("tpaEmpty"))}</div>`;
    }
    const th = "padding:3px 4px;text-align:left;font-weight:normal;color:#999;border-bottom:1px solid #444;";
    const td = "padding:3px 4px;vertical-align:top;";
    const cols = ["tpaColName", "tpaColCoords", "tpaColStatus", "tpaColPlayers", "tpaColAdvice"];
    let html = '<table style="width:100%;border-collapse:collapse;"><tr>' + cols.map((c) => `<th style="${th}">${escapeHtml(t(c))}</th>`).join("") + "</tr>";
    let section = null;
    for (const r of rows) {
      if (r.kind !== section) {
        section = r.kind;
        html += `<tr><td colspan="5" style="${td}padding-top:8px;color:#fff;font-weight:bold;">${escapeHtml(t(section === "tunnel" ? "tpaSectionTunnels" : "tpaSectionPois"))}</td></tr>`;
      }
      const x = rowTexts(r, opts);
      const color = STATUS_COLORS2[r.status];
      const hint = !r.stale ? t("tpaCenterHint") : r.seen ? t("tpaNotInView", { time: seenText(r.seen) }) : t("tpaNeverInView");
      html += `<tr data-x="${r.x}" data-y="${r.y}" title="${escapeHtml(hint)}" style="box-shadow:inset 3px 0 0 ${color};cursor:pointer;border-bottom:1px solid #2a2a2a;${r.stale ? "opacity:0.55;" : ""}"><td style="${td}padding-left:8px;white-space:nowrap;color:#e0e0e0;">${escapeHtml(x.name)}</td><td style="${td}white-space:nowrap;color:#4fc3f7;">${r.x}:${r.y}</td><td style="${td}white-space:nowrap;color:${color};">${escapeHtml(x.status)}` + (x.count ? `<div style="color:#aaa;">${escapeHtml(x.count)}</div>` : "") + `</td><td style="${td}color:#ccc;">${x.players.length ? x.players.map(escapeHtml).join(", ") : '<span style="color:#666;">\u2013</span>'}</td><td style="${td}color:#aaa;">${x.advice.map(escapeHtml).join("<br>")}</td></tr>`;
    }
    return html + "</table>";
  }
  var TunnelPoiAnalyzer = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descTunnelPoi");
    }
    constructor(config, toolbar, cli) {
      this.name = "TunnelPoiAnalyzer";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this._panel = null;
      this._title = null;
      this._content = null;
      this._timer = null;
      this._shown = null;
      this._rows = [];
      this._bases = /* @__PURE__ */ new Map();
      this._tunnels = /* @__PURE__ */ new Map();
      this._pois = /* @__PURE__ */ new Map();
      this._view = null;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID4,
        icon: ICONS.tunnel,
        label: () => t("toolbarTunnelPoi"),
        onClick: () => this.toggle()
      });
      this.cli.register("tunnels", () => this.toggle());
    }
    stop() {
      this.running = false;
      this.close();
      this.toolbar.unregister(TOOLBAR_ID4);
      this.cli.unregister("tunnels");
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.isOpen()) return t("tpaStatusClosed");
      return t("tpaStatusOpen", { t: this._tunnels.size, p: this._rows.filter((r) => r.kind === "poi").length });
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      this._ensurePanel();
      this._shown = null;
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this._refresh();
      this._timer = setInterval(() => this._refresh(), REFRESH_INTERVAL_MS4);
    }
    close() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      if (this._panel) this._panel.style.display = "none";
    }
    _opts() {
      const get = (k) => {
        try {
          return this.config.get(k);
        } catch {
          return void 0;
        }
      };
      return {
        players: cfgInt(get("tpa.players"), DEFAULTS2.players, 1, 50),
        range: cfgInt(get("tpa.range"), DEFAULTS2.range, 1, 30),
        guardRange: cfgInt(get("tpa.guardrange"), DEFAULTS2.guardRange, 1, 30),
        spawnMargin: cfgInt(get("tpa.spawnmargin"), DEFAULTS2.spawnMargin, 0, 50)
      };
    }
    /**
     * Scan the visible map (+ a margin so bases around an edge tunnel count) into
     * the remembered maps. Entries inside the view that are gone now are dropped.
     */
    _scan(own, opts) {
      const md = ClientLib.Data.MainData.GetInstance();
      const world = md.get_World();
      const region = ClientLib.Vis.VisMain.GetInstance().get_Region();
      const gw = region.get_GridWidth();
      const gh = region.get_GridHeight();
      const visTypes = ClientLib.Vis.VisObject.EObjectType;
      const cityType = cityObjectType();
      let members = {};
      try {
        members = md.get_Alliance().get_MemberData().d || {};
      } catch {
      }
      const view = visibleCellRange();
      const scan = visibleCellRange(Math.max(opts.range, opts.guardRange) + 1);
      const inside = (o) => o.x >= view.minX && o.x <= view.maxX && o.y >= view.minY && o.y <= view.maxY;
      for (const m of [this._bases, this._tunnels, this._pois]) {
        for (const [k, o] of m) if (inside(o)) m.delete(k);
      }
      const now = Date.now();
      for (let y = scan.minY; y <= scan.maxY; y++) {
        for (let x = scan.minX; x <= scan.maxX; x++) {
          try {
            const w = world.GetObjectFromPosition(x, y);
            const vis = region.GetObjectFromPosition(x * gw, y * gh);
            if (w && w.Type === cityType) {
              const base = this._readBase(vis, x, y, own.id, members, visTypes);
              if (base) this._bases.set(baseKey(base), base);
              continue;
            }
            if (!vis || vis.get_VisObjectType() !== visTypes.RegionPointOfInterest) continue;
            if (vis.get_Type() === 0) {
              const tx = vis.get_RawX();
              const ty = vis.get_RawY();
              this._tunnels.set(`${tx}:${ty}`, { x: tx, y: ty, level: Number(vis.get_Level()), seen: now });
              continue;
            }
            const poi = poiFromVisObject(vis);
            if (poi && poi.ownerId === own.id) {
              this._pois.set(`${x}:${y}`, { x, y, level: poi.level, poiType: poi.poiType, key: poi.key, seen: now });
            }
          } catch {
          }
        }
      }
      this._view = view;
    }
    /** Alliance base at (x, y) from its map object, or null (another alliance, not loaded). */
    _readBase(vis, x, y, ownId, members, visTypes) {
      if (!vis || vis.get_VisObjectType() !== visTypes.RegionCityType) return null;
      if (Number(vis.get_AllianceId()) !== ownId) return null;
      const playerId = Number(vis.get_PlayerId());
      let level2 = NaN;
      try {
        level2 = Number(vis.get_BaseLevel());
      } catch {
      }
      let name = "";
      try {
        name = String(vis.get_PlayerName() || "");
      } catch {
      }
      const member = members[playerId];
      if (!name && member && member.Name) name = String(member.Name);
      return { x, y, playerId, name: name || `#${playerId}`, level: level2 > 0 ? level2 : NaN };
    }
    /** Own POIs (world-wide list + the ones seen on the map), each with its real loss or undefined. */
    _ownPois(own) {
      const out = /* @__PURE__ */ new Map();
      for (const p of ownedPois()) {
        const poiType = poiTypeFromOwned(p.worldType);
        out.set(`${p.x}:${p.y}`, { x: p.x, y: p.y, level: p.level, poiType, key: poiType == null ? null : poiKey(poiType), seen: null });
      }
      for (const [k, p] of this._pois) out.set(k, { ...out.get(k), ...p });
      const list = [];
      for (const p of out.values()) {
        if (!p.key) continue;
        list.push({ ...p, loss: this._loss(p, own.id) });
      }
      return list;
    }
    /** Real loss of an own POI; a ranking that is still on its way re-renders when it arrives. */
    _loss(p, ownId) {
      const ctx = poiDeltaContext(p.poiType, ownId, ownId, poiScore(p.level));
      if (!ctx) return void 0;
      const direct = realPoiDelta(ctx, ctx.total);
      if (direct.value !== null) return direct.value;
      let value;
      let sync = true;
      fetchPoiRanking(p.poiType, ownId, (rows) => {
        if (sync) {
          value = rankedPoiDelta({ ...ctx, poiOwnerId: ownId }, rows, ctx.total).value;
        } else if (this.isOpen()) {
          this._shown = null;
          this._refresh();
        }
      });
      sync = false;
      return value;
    }
    _readDiff() {
      try {
        return Number(ClientLib.Data.MainData.GetInstance().get_Server().get_POIActivationLevelDifference()) || 0;
      } catch {
        return 0;
      }
    }
    _refresh() {
      if (!this.isOpen()) return;
      const own = ownAlliance();
      const onMap = isWorldMapVisible();
      let html;
      if (!own) {
        this._rows = [];
        html = `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("tpaNoAlliance"))}</div>`;
      } else {
        const opts = this._opts();
        if (onMap) {
          try {
            this._scan(own, opts);
          } catch (e) {
            console.warn("[ST] TunnelPoiAnalyzer: scan failed", e && e.message);
          }
        }
        const view = onMap ? this._view : null;
        const inView = (x, y) => !!view && x >= view.minX && x <= view.maxX && y >= view.minY && y <= view.maxY;
        this._rows = buildRows({
          tunnels: [...this._tunnels.values()],
          pois: this._ownPois(own),
          bases: [...this._bases.values()],
          opts,
          diff: this._readDiff(),
          inView
        });
        html = (onMap ? "" : `<div style="color:#ffb74d;padding:4px 0;">${escapeHtml(t("tpaMapHint"))}</div>`) + renderTable2(this._rows, opts);
      }
      if (html === this._shown) return;
      this._shown = html;
      const tunnels = this._rows.filter((r) => r.kind === "tunnel");
      const count = own ? ` <span style="color:#aaa;">(${t("tpaTitleCount", {
        active: tunnels.filter((r) => r.active).length,
        tunnels: tunnels.length,
        worthless: this._rows.filter((r) => r.status === "worthless").length
      })})</span>` : "";
      this._title.innerHTML = `<b style="color:#fff;">${escapeHtml(t("tpaTitle"))}</b>${count}`;
      this._content.innerHTML = html;
      this._content.querySelectorAll("tr[data-x]").forEach((tr2) => {
        tr2.addEventListener("click", () => centerMap(Number(tr2.dataset.x), Number(tr2.dataset.y)));
      });
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const pos = clampPosition(
        loadPosition(this.config, "TunnelPoiAnalyzer", DEFAULT_POSITION4),
        { w: PANEL_WIDTH4, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID10;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: ${pos.x}px;
            top: ${pos.y}px;
            z-index: 10000;
            width: ${PANEL_WIDTH4}px;
            max-width: calc(100vw - 16px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
      close.addEventListener("mousedown", (e) => e.stopPropagation());
      close.addEventListener("click", () => this.close());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      header.append(title, close);
      const content = document.createElement("div");
      content.style.cssText = "max-height:60vh;overflow-y:auto;padding:4px 10px 8px;";
      panel.append(header, content);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "TunnelPoiAnalyzer" });
      this._panel = panel;
      this._title = title;
      this._content = content;
    }
  };

  // plugins/spam-block.js
  var STORE_KEY2 = "SpamBlock.blocked";
  var HEADER_CMD = "IGMGetMsgHeader";
  var OPEN_CMD = "IGMGetMsg";
  var VIEW_CLASS = "webfrontend.gui.mail.MailMessageDisplay";
  var ANCHOR_OBJID = "btndelete";
  var BACK_OBJID = "btnback";
  var BUTTON_OBJID = "stblocksender";
  var SCAN_MS3 = 1e3;
  var MAX_DEPTH = 40;
  var HEADER_DEPTH = 2;
  var LOOK_PROPS = [
    "Width",
    "Height",
    "MinWidth",
    "MinHeight",
    "MaxWidth",
    "MaxHeight",
    "PaddingTop",
    "PaddingRight",
    "PaddingBottom",
    "PaddingLeft",
    "Font",
    "TextColor",
    "AllowGrowX",
    "AllowGrowY",
    "AllowShrinkX",
    "AllowShrinkY",
    "Center",
    "Gap"
  ];
  var PANEL_ID11 = "st-spamblock-panel";
  var TOOLBAR_ID5 = "spamblock";
  var PANEL_WIDTH5 = 300;
  var DEFAULT_POSITION5 = { x: 150, y: 110 };
  var BTN2 = "padding:3px 10px;border-radius:3px;cursor:pointer;font-size:12px;color:#fff;";
  var BTN_PRIMARY2 = BTN2 + "background:#2a5a8a;border:1px solid #3a7ab8;";
  var BTN_GREY2 = BTN2 + "background:#444;border:1px solid #666;";
  var FIELD2 = "flex:1;min-width:0;box-sizing:border-box;padding:4px 6px;background:#111;color:#eee;border:1px solid #555;border-radius:3px;font-size:12px;";
  function isHeaderList(x) {
    return Array.isArray(x) && x.length > 0 && x.every((h) => h && typeof h === "object" && "i" in h && "fi" in h);
  }
  function filterHeaders(headers, blockedIds, blockedNames = /* @__PURE__ */ new Set()) {
    if (!blockedIds.size && !blockedNames.size) return headers;
    return headers.filter((h) => !blockedIds.has(Number(h.fi)) && !blockedNames.has(String(h.f || "").toLowerCase()));
  }
  function normalizeList(v) {
    if (!Array.isArray(v)) return [];
    return v.filter((e) => e && typeof e === "object").map((e) => ({
      id: e.id !== null && e.id !== void 0 && e.id !== "" && Number.isFinite(Number(e.id)) ? Number(e.id) : null,
      name: String(e.name || "").trim()
    })).filter((e) => e.id !== null || e.name);
  }
  function findEntry(list, query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return null;
    return list.find((e) => String(e.name).toLowerCase() === q || e.id !== null && String(e.id) === q) || null;
  }
  var PLAYER_MAIL = 0;
  function isBlockable(header, ownId) {
    if (!header || header.type !== void 0 && header.type !== PLAYER_MAIL) return false;
    const id = Number(header.fi);
    return Number.isFinite(id) && id > 0 && id !== ownId;
  }
  function isMailData(v) {
    return !!v && typeof v === "object" && "FromId" in v && "From" in v;
  }
  function findHeaderIn(obj, depth = HEADER_DEPTH, seen = /* @__PURE__ */ new Set()) {
    if (!obj || typeof obj !== "object" || seen.has(obj)) return null;
    seen.add(obj);
    let keys = [];
    try {
      keys = Object.keys(obj);
    } catch {
      return null;
    }
    for (const k of keys) {
      let v;
      try {
        v = obj[k];
      } catch {
        continue;
      }
      if (isMailData(v)) {
        const type = v.Type === void 0 || v.Type === null ? void 0 : Number(v.Type);
        return { i: Number(v.Id), fi: Number(v.FromId), f: String(v.From || ""), type };
      }
    }
    if (depth <= 0) return null;
    for (const k of keys) {
      let v;
      try {
        v = obj[k];
      } catch {
        continue;
      }
      if (!v || typeof v !== "object" || v.classname || v.nodeType) continue;
      const h = findHeaderIn(v, depth - 1, seen);
      if (h) return h;
    }
    return null;
  }
  function wrapDelegate(delegate, { map, after } = {}) {
    if (typeof delegate !== "function") return delegate;
    const wrapped = function(...args) {
      const out = map ? args.map((a) => isHeaderList(a) ? map(a) : a) : args;
      const result = delegate.apply(this, out);
      if (after) after();
      return result;
    };
    return Object.assign(wrapped, delegate);
  }
  function copyLook(from, to) {
    try {
      to.setAppearance(from.getAppearance());
    } catch {
    }
    for (const p of LOOK_PROPS) {
      try {
        if (typeof from[`get${p}`] !== "function" || typeof to[`set${p}`] !== "function") continue;
        const v = from[`get${p}`]();
        if (v !== null && v !== void 0) to[`set${p}`](v);
      } catch {
      }
    }
    try {
      const lp = from.getLayoutProperties();
      if (lp && Object.keys(lp).length) to.setLayoutProperties({ ...lp });
    } catch {
    }
  }
  function renderBlockList(list) {
    if (!list.length) {
      return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("spamBlockPanelEmpty"))}</div>`;
    }
    const td = "padding:4px;vertical-align:middle;";
    let html = '<table style="width:100%;border-collapse:collapse;">';
    list.forEach((e, i) => {
      const id = e.id !== null ? String(e.id) : t("spamBlockByName");
      html += `<tr style="border-bottom:1px solid #2a2a2a;"><td style="${td}color:#e0e0e0;">${escapeHtml(e.name || "?")}</td><td style="${td}color:#888;white-space:nowrap;">${escapeHtml(id)}</td><td style="${td}text-align:right;"><button data-unblock="${i}" style="${BTN_GREY2}">${escapeHtml(t("spamBlockUnblock"))}</button></td></tr>`;
    });
    return html + "</table>";
  }
  function childrenOf(w) {
    try {
      return (typeof w._getChildren === "function" ? w._getChildren() : typeof w.getChildren === "function" ? w.getChildren() : []) || [];
    } catch {
      return [];
    }
  }
  function isShown(w) {
    try {
      return typeof w.isSeeable === "function" ? w.isSeeable() : w.isVisible();
    } catch {
      return false;
    }
  }
  function findShown(root, test, out = [], depth = 0) {
    if (!root || depth > MAX_DEPTH || !isShown(root)) return out;
    if (test(root)) out.push(root);
    for (const k of childrenOf(root)) findShown(k, test, out, depth + 1);
    return out;
  }
  function buttonIn(view, objid) {
    const found = [];
    const walk = (w, d) => {
      if (!w || d > MAX_DEPTH || found.length) return;
      if (w.objid === objid) found.push(w);
      for (const k of childrenOf(w)) walk(k, d + 1);
    };
    walk(view, 0);
    return found[0] || null;
  }
  function buttonClass() {
    try {
      return qx.ui.form.Button;
    } catch {
      return null;
    }
  }
  var SpamBlock = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descSpamBlock");
    }
    constructor(config, toolbar, cli) {
      this.name = "SpamBlock";
      this.defaultEnabled = true;
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this._patches = [];
      this._send = null;
      this._headers = /* @__PURE__ */ new Map();
      this._openId = null;
      this._lastList = null;
      this._buttons = /* @__PURE__ */ new Map();
      this._timer = null;
      this._warned = false;
      this._panel = null;
      this._title = null;
      this._input = null;
      this._list = null;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    async start() {
      this.running = true;
      this._patchSend();
      if (this.cli) this.cli.register("blocklist", (args) => this.command(args || []));
      if (this.toolbar) {
        this.toolbar.register({
          id: TOOLBAR_ID5,
          icon: ICONS.block,
          label: () => t("toolbarSpamBlock"),
          onClick: () => this.toggle()
        });
      }
      this._timer = setInterval(() => this.scan(), SCAN_MS3);
      this.scan();
      console.log(`[ST] SpamBlock: started (${this.blocked().length} blocked, send patched: ${this._patches.length})`);
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      for (const btn of this._buttons.keys()) {
        try {
          btn.destroy();
        } catch {
        }
      }
      this._buttons.clear();
      for (const p of this._patches) p.proto[p.key] = p.original;
      this._patches = [];
      if (this.cli) this.cli.unregister("blocklist");
      if (this.toolbar) this.toolbar.unregister(TOOLBAR_ID5);
      this.close();
      if (this._panel) this._panel.remove();
      this._panel = null;
      this._refreshList();
      this._send = null;
      console.log("[ST] SpamBlock: stopped");
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("spamBlockStatus", { n: this.blocked().length });
    }
    // ─── Block list ──────────────────────────────────────────────────
    blocked() {
      return normalizeList(this.config.get(STORE_KEY2, []));
    }
    blockedIds() {
      return new Set(this.running ? this.blocked().filter((e) => e.id !== null).map((e) => e.id) : []);
    }
    blockedNames() {
      return new Set(this.running ? this.blocked().map((e) => e.name.toLowerCase()).filter(Boolean) : []);
    }
    /**
     * Add a sender; id null = by name only (the panel field, not checked against the game).
     * An entry already there by name gets the id when it is now known.
     * @returns {boolean} newly blocked
     */
    block(id, name) {
      const pid = id === null || id === void 0 ? null : Number(id);
      const label = String(name || "").trim();
      if (pid === null && !label) return false;
      const list = this.blocked();
      const same2 = list.find((e) => pid !== null && e.id === pid || label && e.name.toLowerCase() === label.toLowerCase());
      if (same2) {
        if (same2.id === null && pid !== null) {
          same2.id = pid;
          this.config.set(STORE_KEY2, list);
          this.renderPanel();
        }
        chatMessage(`[ST] ${t("spamBlockAlready", { name: escapeHtml(label || same2.name) })}`);
        return false;
      }
      list.push({ id: pid, name: label });
      this.config.set(STORE_KEY2, list);
      chatMessage(`[ST] ${t("spamBlockBlocked", { name: escapeHtml(label || String(pid)) })}`);
      this._refreshList();
      this.renderPanel();
      return true;
    }
    /** Remove by name or id; @returns {boolean} found */
    unblock(query) {
      const entry = findEntry(this.blocked(), query);
      if (!entry) {
        chatMessage(`[ST] ${t("spamBlockNotFound", { name: escapeHtml(query) })}`);
        return false;
      }
      this._removeEntry(entry);
      return true;
    }
    /** Remove one stored entry, confirm, redraw the mail list and the panel. */
    _removeEntry(entry) {
      this.config.set(STORE_KEY2, this.blocked().filter((e) => !(e.id === entry.id && e.name === entry.name)));
      chatMessage(`[ST] ${t("spamBlockUnblocked", { name: escapeHtml(entry.name || String(entry.id)) })}`);
      this._refreshList();
      this.renderPanel();
    }
    /** /st blocklist (panel) | /st blocklist remove <name> */
    command(args) {
      const [action, ...rest] = args;
      if (!action) {
        this.toggle();
        return;
      }
      if (action.toLowerCase() === "remove" && rest.length) {
        this.unblock(rest.join(" "));
        return;
      }
      chatMessage(`[ST] ${escapeHtml(t("spamBlockUsage"))}`);
    }
    // ─── Server traffic ──────────────────────────────────────────────
    /** Wrap SendSimpleCommand and every prototype key pointing at the same function. */
    _patchSend() {
      let proto;
      try {
        proto = ClientLib.Net.CommunicationManager.prototype;
      } catch {
        return;
      }
      const original = proto && proto.SendSimpleCommand;
      if (typeof original !== "function") return;
      this._send = original;
      const plugin = this;
      const wrapper = function(name, params, delegate, ...rest) {
        return original.call(this, name, params, plugin._onSend(this, name, params, delegate, rest), ...rest);
      };
      for (const key of Object.getOwnPropertyNames(proto)) {
        const d = Object.getOwnPropertyDescriptor(proto, key);
        if (!d || d.value !== original) continue;
        this._patches.push({ proto, key, original });
        proto[key] = wrapper;
      }
    }
    /** The delegate the game's command goes out with (wrapped for the mail commands). */
    _onSend(self, name, params, delegate, rest) {
      if (name === HEADER_CMD) {
        const wrapped = wrapDelegate(delegate, { map: (headers) => this._receiveHeaders(headers) });
        this._lastList = { self, args: [name, params, wrapped, ...rest] };
        return wrapped;
      }
      if (name === OPEN_CMD && params && params.mailId !== void 0) {
        this._openId = Number(params.mailId);
        return wrapDelegate(delegate, { after: () => setTimeout(() => this.scan(), 0) });
      }
      return delegate;
    }
    /** Remember every sender (fallback for the button), fill in ids of name entries, hand the game the unblocked ones. */
    _receiveHeaders(headers) {
      for (const h of headers) this._headers.set(Number(h.i), { i: Number(h.i), fi: Number(h.fi), f: String(h.f || "") });
      if (this.running) this._learnIds(headers);
      return filterHeaders(headers, this.blockedIds(), this.blockedNames());
    }
    /** A name-only entry takes the player id of the first mail from that name. */
    _learnIds(headers) {
      const list = this.blocked();
      let changed = false;
      for (const e of list) {
        if (e.id !== null) continue;
        const h = headers.find((x) => String(x.f || "").toLowerCase() === e.name.toLowerCase() && Number(x.fi) > 0);
        if (!h) continue;
        e.id = Number(h.fi);
        changed = true;
      }
      if (!changed) return;
      this.config.set(STORE_KEY2, list);
      this.renderPanel();
    }
    /** Ask the server for the same header page again; the game redraws its list. */
    _refreshList() {
      const last = this._lastList;
      if (!last || !this._send) return;
      try {
        this._send.apply(last.self, last.args);
      } catch (err) {
        console.warn("[ST] SpamBlock: list refresh failed", err);
      }
    }
    // ─── Message view ────────────────────────────────────────────────
    /** Find visible message views; add or update their "Block sender" button. */
    scan() {
      if (!this.running) return;
      try {
        for (const view of this._messageViews()) this._injectButton(view);
      } catch (e) {
        if (!this._warned) {
          this._warned = true;
          console.warn("[ST] SpamBlock: scan failed", e && e.message);
        }
      }
    }
    /** Visible MailMessageDisplay widgets under the root and desktop children (hidden overlays not entered). */
    _messageViews() {
      let app;
      try {
        app = qx.core.Init.getApplication();
      } catch {
        return [];
      }
      const views = [];
      for (const getter of ["getRoot", "getDesktop"]) {
        let parent = null;
        try {
          parent = typeof app[getter] === "function" ? app[getter]() : null;
        } catch {
        }
        for (const c of parent ? childrenOf(parent) : []) {
          for (const v of findShown(c, (w) => w.classname === VIEW_CLASS)) if (!views.includes(v)) views.push(v);
        }
      }
      return views;
    }
    /** Sender of the mail the view shows: its own mail data, else the last IGMGetMsg. */
    senderOf(view) {
      return findHeaderIn(view) || this._headers.get(this._openId) || null;
    }
    _injectButton(view) {
      const Button = buttonClass();
      let btn = buttonIn(view, BUTTON_OBJID);
      if (!btn) {
        const anchor = buttonIn(view, ANCHOR_OBJID);
        const parent = anchor && anchor.getLayoutParent();
        if (!Button || !parent) return;
        btn = new Button(t("spamBlockButton"));
        btn.objid = BUTTON_OBJID;
        copyLook(anchor, btn);
        btn.addListener("execute", () => this._onBlockClick(view));
        if (typeof parent.addAfter === "function") parent.addAfter(btn, anchor);
        else parent.add(btn);
        this._buttons.set(btn, view);
      }
      const header = this.senderOf(view);
      const ok = isBlockable(header, this._ownId());
      btn.setEnabled(ok);
      btn.setToolTipText(ok ? t("spamBlockTooltip", { name: header.f }) : t("spamBlockNoSender"));
    }
    /** Sender read now (the view may show another mail than at the last scan). */
    _onBlockClick(view) {
      const h = this.senderOf(view);
      if (!isBlockable(h, this._ownId())) {
        chatMessage(`[ST] ${t("spamBlockNoSender")}`);
        return;
      }
      if (!this.block(h.fi, h.f)) return;
      const back = buttonIn(view, BACK_OBJID);
      try {
        if (back && isShown(back)) back.execute();
      } catch {
      }
    }
    // ─── Panel ───────────────────────────────────────────────────────
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      this._ensurePanel();
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this.renderPanel();
    }
    close() {
      if (!this._panel) return;
      document.removeEventListener("keydown", this._onKeyDown);
      this._panel.style.display = "none";
    }
    /** Redraw the list (open panel only); called after every change. */
    renderPanel() {
      if (!this.isOpen()) return;
      const list = this.blocked();
      this._title.innerHTML = `<b style="color:#fff;">${escapeHtml(t("spamBlockTitle"))}</b> <span style="color:#aaa;">(${list.length})</span>`;
      this._list.innerHTML = renderBlockList(list);
      this._list.querySelectorAll("button[data-unblock]").forEach((b) => {
        b.addEventListener("click", () => {
          const entry = list[Number(b.dataset.unblock)];
          if (entry) this._removeEntry(entry);
        });
      });
    }
    /** The panel field: block by name as typed. */
    blockTyped() {
      const name = this._input ? this._input.value.trim() : "";
      if (!name) return;
      this.block(null, name);
      this._input.value = "";
      this.renderPanel();
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const pos = clampPosition(
        loadPosition(this.config, "SpamBlock", DEFAULT_POSITION5),
        { w: PANEL_WIDTH5, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID11;
      panel.style.cssText = `
            display: none;
            position: fixed;
            left: ${pos.x}px;
            top: ${pos.y}px;
            z-index: 10000;
            width: ${PANEL_WIDTH5}px;
            max-width: calc(100vw - 16px);
            box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92);
            color: #ddd;
            border: 1px solid #444;
            border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 12px;
            pointer-events: auto;
        `;
      for (const type of ["keydown", "keyup", "keypress"]) panel.addEventListener(type, (e) => e.stopPropagation());
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
      close.addEventListener("mousedown", (e) => e.stopPropagation());
      close.addEventListener("click", () => this.close());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      header.append(title, close);
      const form = document.createElement("div");
      form.style.cssText = "display:flex;gap:6px;padding:8px 10px 4px;";
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = t("spamBlockPlaceholder");
      input.style.cssText = FIELD2;
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") this.blockTyped();
        else if (e.key === "Escape") this.close();
      });
      const add2 = document.createElement("button");
      add2.textContent = t("spamBlockAdd");
      add2.style.cssText = BTN_PRIMARY2;
      add2.addEventListener("click", () => this.blockTyped());
      form.append(input, add2);
      const list = document.createElement("div");
      list.style.cssText = "max-height:50vh;overflow-y:auto;padding:4px 10px 8px;";
      panel.append(header, form, list);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "SpamBlock" });
      this._panel = panel;
      this._title = title;
      this._input = input;
      this._list = list;
    }
    _ownId() {
      try {
        return ClientLib.Data.MainData.GetInstance().get_Player().get_Id();
      } catch {
        return null;
      }
    }
  };

  // lib/overview-panel.js
  var REFRESH_MS5 = 5e3;
  function ownBases3() {
    const all = ClientLib.Data.MainData.GetInstance().get_Cities().get_AllCities().d;
    const out = [];
    for (const city of Object.values(all)) {
      try {
        if (city && city.IsOwnBase() && !city.get_IsGhostMode()) out.push(city);
      } catch {
      }
    }
    return out;
  }
  function openBase(id) {
    try {
      const uv = webfrontend.gui.UtilView;
      if (uv && typeof uv.openCityInMainWindow === "function") {
        uv.openCityInMainWindow(id);
        return true;
      }
    } catch {
    }
    try {
      const cities2 = ClientLib.Data.MainData.GetInstance().get_Cities();
      cities2.set_CurrentCityId(id);
      cities2.set_CurrentOwnCityId(id);
      qx.core.Init.getApplication().getPlayArea().setView(ClientLib.Data.PlayerAreaViewMode.pavmPlayerBase, id, 0, 0);
      return true;
    } catch (err) {
      console.warn("[ST] Overview: open base failed", err && err.message);
      return false;
    }
  }
  function compact2(n) {
    if (n === null || n === void 0 || !Number.isFinite(n)) return "\u2014";
    const a = Math.abs(n);
    const sign = n < 0 ? "-" : "";
    if (a >= 1e9) return `${sign}${(a / 1e9).toFixed(2)}G`;
    if (a >= 1e6) return `${sign}${(a / 1e6).toFixed(2)}M`;
    if (a >= 1e4) return `${sign}${(a / 1e3).toFixed(1)}k`;
    return `${sign}${Math.round(a)}`;
  }
  function renderTable3({ columns: columns3, rows, total = null, jumpHint = "", view = "" }) {
    const th = "padding:3px 5px;font-weight:normal;color:#999;white-space:nowrap;";
    const td = "padding:3px 5px;text-align:right;white-space:nowrap;";
    const sep = "border-left:1px solid #333;";
    const groupStart = (i) => i > 0 && columns3[i].group !== columns3[i - 1].group;
    const cell = (c, i, v, row) => {
      const text = c.format ? c.format(v, row) : compact2(v);
      const extra = c.style ? c.style(v, row) || "" : "";
      return `<td style="${td}${groupStart(i) || i === 0 ? sep : ""}${extra}">${escapeHtml(String(text))}</td>`;
    };
    let html = '<table style="border-collapse:collapse;width:100%;">';
    if (columns3.some((c) => c.group)) {
      html += `<tr><th style="${th}"></th>`;
      for (let i = 0; i < columns3.length; ) {
        let span2 = 1;
        while (i + span2 < columns3.length && columns3[i + span2].group === columns3[i].group) span2++;
        html += `<th colspan="${span2}" style="${th}${sep}text-align:center;color:#ccc;">${escapeHtml(columns3[i].group || "")}</th>`;
        i += span2;
      }
      html += "</tr>";
    }
    html += `<tr style="border-bottom:1px solid #444;"><th style="${th}text-align:left;">${escapeHtml(t("ovColBase"))}</th>`;
    columns3.forEach((c, i) => {
      html += `<th style="${th}text-align:right;${groupStart(i) || i === 0 ? sep : ""}">${escapeHtml(c.label)}</th>`;
    });
    html += "</tr>";
    for (const row of rows) {
      html += `<tr style="border-bottom:1px solid #2a2a2a;"><td data-id="${escapeHtml(String(row.id))}"${view ? ` data-view="${escapeHtml(view)}"` : ""} title="${escapeHtml(jumpHint)}" style="padding:3px 5px;color:#4fc3f7;cursor:pointer;white-space:nowrap;">${escapeHtml(row.name)}</td>`;
      columns3.forEach((c, i) => {
        html += cell(c, i, row.values[c.key], row);
      });
      html += "</tr>";
    }
    if (total) {
      html += `<tr style="border-top:2px solid #555;font-weight:bold;"><td style="padding:3px 5px;color:#fff;">${escapeHtml(total.name || t("ovTotal"))}</td>`;
      columns3.forEach((c, i) => {
        html += cell(c, i, total.values[c.key], total);
      });
      html += "</tr>";
    }
    return html + "</table>";
  }
  var OverviewPanel = class {
    constructor(config, { id, prefix, width = 600, defaultPosition = { x: 140, y: 90 }, title, read, render: render2, onRowClick }) {
      this.config = config;
      this._opts = { id, prefix, width, defaultPosition, title, read, render: render2, onRowClick };
      this._panel = null;
      this._title = null;
      this._content = null;
      this._timer = null;
      this._shown = null;
      this.data = null;
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      this._ensurePanel();
      this._shown = null;
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this.refresh();
      this._timer = setInterval(() => this.refresh(), REFRESH_MS5);
    }
    close() {
      document.removeEventListener("keydown", this._onKeyDown);
      if (this._timer) {
        clearInterval(this._timer);
        this._timer = null;
      }
      if (this._panel) this._panel.style.display = "none";
    }
    /** Close and remove the DOM (the plugin's stop()). */
    destroy() {
      this.close();
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    refresh() {
      if (!this.isOpen()) return;
      let data = null;
      try {
        data = this._opts.read();
      } catch (err) {
        console.error(`[ST] ${this._opts.prefix}: read failed`, err);
      }
      this.data = data;
      const key = JSON.stringify(data);
      if (key === this._shown) return;
      this._shown = key;
      this._title.innerHTML = `<b style="color:#fff;">${escapeHtml(this._opts.title())}</b>`;
      if (!data) {
        this._content.innerHTML = `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("ovNoData"))}</div>`;
        return;
      }
      this._content.innerHTML = this._opts.render(data);
      if (this._opts.onRowClick) {
        this._content.querySelectorAll("[data-id]").forEach((el2) => {
          el2.addEventListener("click", () => this._opts.onRowClick(Number(el2.dataset.id), el2.dataset.view || ""));
        });
      }
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const { id, prefix, width, defaultPosition } = this._opts;
      const pos = clampPosition(
        loadPosition(this.config, prefix, defaultPosition),
        { w: Math.min(width, window.innerWidth), h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = id;
      panel.style.cssText = `
            display: none; position: fixed; left: ${pos.x}px; top: ${pos.y}px; z-index: 10000;
            width: ${width}px; max-width: calc(100vw - 16px); box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92); color: #ddd;
            border: 1px solid #444; border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px; pointer-events: auto;`;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const close = document.createElement("div");
      close.textContent = "\u2715";
      close.title = t("close");
      close.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
      close.addEventListener("mousedown", (e) => e.stopPropagation());
      close.addEventListener("click", () => this.close());
      close.addEventListener("mouseenter", () => {
        close.style.color = "#fff";
      });
      close.addEventListener("mouseleave", () => {
        close.style.color = "#999";
      });
      header.append(title, close);
      const content = document.createElement("div");
      content.style.cssText = "max-height:65vh;overflow:auto;padding:4px 10px 8px;";
      panel.append(header, content);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix });
      this._panel = panel;
      this._title = title;
      this._content = content;
    }
  };

  // plugins/production-overview.js
  var TOOLBAR_ID6 = "production";
  var RESOURCES2 = ["tib", "cry", "power", "credits"];
  var PARTS = ["cont", "bonus", "poi", "total"];
  var RES_KEY = { tib: "resTiberium", cry: "resCrystal", power: "resPower", credits: "resCredits" };
  var PART_KEY = { cont: "prodColContinuous", bonus: "prodColBonus", poi: "prodColPoi", total: "prodColTotal" };
  function num(fn) {
    try {
      const v = Number(fn());
      return Number.isFinite(v) ? v : null;
    } catch {
      return null;
    }
  }
  function sum(values) {
    let s = null;
    for (const v of values) if (v !== null && v !== void 0) s = (s || 0) + v;
    return s;
  }
  function readCity(city, alliance) {
    const R = ClientLib.Base.EResourceType;
    const out = {};
    for (const [key, type] of [["tib", R.Tiberium], ["cry", R.Crystal], ["power", R.Power]]) {
      const cont2 = num(() => city.GetResourceGrowPerHour(type, false, false));
      const bonus2 = num(() => city.GetResourceBonusGrowPerHour(type));
      const poi = alliance ? num(() => alliance.GetPOIBonusFromResourceType(type)) : 0;
      out[key] = { cont: cont2, bonus: bonus2, poi, total: sum([cont2, bonus2, poi]) };
    }
    const res = ClientLib.Base.Resource;
    const cont = num(() => res.GetResourceGrowPerHour(city.get_CityCreditsProduction(), false));
    const bonus = num(() => res.GetResourceBonusGrowPerHour(city.get_CityCreditsProduction(), false));
    out.credits = { cont, bonus, poi: 0, total: sum([cont, bonus]) };
    return out;
  }
  function flatten(prod) {
    const v = {};
    for (const r of RESOURCES2) for (const p of PARTS) v[`${r}_${p}`] = prod[r][p];
    return v;
  }
  function totals(rows) {
    const v = {};
    for (const r of RESOURCES2) for (const p of PARTS) {
      const k = `${r}_${p}`;
      v[k] = sum(rows.map((row) => row.values[k]));
    }
    return v;
  }
  function columns() {
    const cols = [];
    for (const r of RESOURCES2) {
      for (const p of PARTS) {
        if (r === "credits" && p === "poi") continue;
        cols.push({
          key: `${r}_${p}`,
          group: t(RES_KEY[r]),
          label: t(PART_KEY[p]),
          style: p === "total" ? () => "color:#fff;font-weight:bold;" : null
        });
      }
    }
    return cols;
  }
  var ProductionOverview = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descProductionOverview");
    }
    constructor(config, toolbar, cli) {
      this.name = "ProductionOverview";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.panel = new OverviewPanel(config, {
        id: "st-production-panel",
        prefix: "ProductionOverview",
        width: 860,
        title: () => t("prodTitle"),
        read: () => this.read(),
        render: (data) => renderTable3({ columns: columns(), rows: data.rows, total: data.total, jumpHint: t("ovJumpHint") }),
        onRowClick: (id) => openBase(id)
      });
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID6,
        icon: ICONS.factory,
        label: () => t("toolbarProduction"),
        onClick: () => this.panel.toggle()
      });
      this.cli.register("production", () => this.panel.toggle());
    }
    stop() {
      this.running = false;
      this.panel.destroy();
      this.toolbar.unregister(TOOLBAR_ID6);
      this.cli.unregister("production");
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t(this.panel.isOpen() ? "prodStatusOpen" : "prodStatusClosed");
    }
    /** { rows: [{id, name, values}], total: {values} }, or null without city data. */
    read() {
      let alliance = null;
      try {
        const a = ClientLib.Data.MainData.GetInstance().get_Alliance();
        if (a && (typeof a.get_Exists !== "function" || a.get_Exists())) alliance = a;
      } catch {
        alliance = null;
      }
      const rows = ownBases3().map((city) => ({
        id: city.get_Id(),
        name: city.get_Name(),
        values: flatten(readCity(city, alliance))
      }));
      if (!rows.length) return null;
      return { rows, total: { values: totals(rows) } };
    }
  };

  // plugins/resource-overview.js
  var TOOLBAR_ID7 = "resources";
  var RESOURCES3 = ["tib", "cry", "power"];
  var RES_KEY2 = { tib: "resTiberium", cry: "resCrystal", power: "resPower" };
  var WARN_PCT = 75;
  var RED = "color:#ff5252;font-weight:bold;";
  var YELLOW = "color:#ffd740;";
  function num2(fn) {
    try {
      const v = Number(fn());
      return Number.isFinite(v) ? v : null;
    } catch {
      return null;
    }
  }
  function pct(cur, max) {
    if (cur === null || max === null || !(max > 0)) return null;
    return cur / max * 100;
  }
  function fullAt(cur, max, ratePerHour, now) {
    if (cur === null || max === null || !(max > 0)) return null;
    if (cur >= max) return now;
    if (ratePerHour === null || !(ratePerHour > 0)) return null;
    return now + (max - cur) / ratePerHour * 3600 * 1e3;
  }
  function formatFullAt(ts, now) {
    if (ts === null || ts === void 0) return "\u2014";
    if (ts <= now) return t("resFull");
    const d = new Date(ts);
    const n = new Date(now);
    const time = d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", hour12: false });
    if (d.toDateString() === n.toDateString()) return time;
    return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}. ${time}`;
  }
  function levelStyle(p) {
    if (p === null || p === void 0) return "";
    if (p >= 100) return RED;
    if (p > WARN_PCT) return YELLOW;
    return "";
  }
  function readCity2(city, now) {
    const R = ClientLib.Base.EResourceType;
    const v = {};
    for (const [key, type] of [["tib", R.Tiberium], ["cry", R.Crystal], ["power", R.Power]]) {
      const cur = num2(() => city.GetResourceCount(type));
      const max = num2(() => city.GetResourceMaxStorage(type));
      const rate2 = num2(() => city.GetResourceGrowPerHour(type, true, true));
      v[`${key}_cur`] = cur;
      v[`${key}_max`] = max;
      v[`${key}_pct`] = pct(cur, max);
      const full = fullAt(cur, max, rate2, now);
      v[`${key}_full`] = full === null ? null : Math.round(full / 6e4) * 6e4;
    }
    return v;
  }
  function totals2(rows) {
    const v = {};
    for (const r of RESOURCES3) {
      let cur = null;
      let max = null;
      for (const row of rows) {
        const c = row.values[`${r}_cur`];
        const m = row.values[`${r}_max`];
        if (c !== null && m !== null) {
          cur = (cur || 0) + c;
          max = (max || 0) + m;
        }
      }
      v[`${r}_cur`] = cur;
      v[`${r}_max`] = max;
      v[`${r}_pct`] = pct(cur, max);
      v[`${r}_full`] = null;
    }
    return v;
  }
  function columns2(now) {
    const cols = [];
    for (const r of RESOURCES3) {
      const group = t(RES_KEY2[r]);
      const rowPct = (row) => row.values[`${r}_pct`];
      cols.push({ key: `${r}_cur`, group, label: t("resColCurrent"), style: (v, row) => levelStyle(rowPct(row)) });
      cols.push({ key: `${r}_max`, group, label: t("resColMax") });
      cols.push({
        key: `${r}_pct`,
        group,
        label: "%",
        format: (v) => v === null || v === void 0 ? "\u2014" : `${Math.floor(v)}%`,
        style: (v) => levelStyle(v)
      });
      cols.push({
        key: `${r}_full`,
        group,
        label: t("resColFullAt"),
        format: (v, row) => row.id === void 0 ? "" : formatFullAt(v, now),
        style: (v, row) => levelStyle(rowPct(row))
      });
    }
    return cols;
  }
  var ResourceOverview = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descResourceOverview");
    }
    constructor(config, toolbar, cli) {
      this.name = "ResourceOverview";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.panel = new OverviewPanel(config, {
        id: "st-resource-panel",
        prefix: "ResourceOverview",
        width: 760,
        title: () => t("resTitle"),
        read: () => this.read(),
        render: (data) => renderTable3({ columns: columns2(data.now), rows: data.rows, total: data.total, jumpHint: t("ovJumpHint") }),
        onRowClick: (id) => openBase(id)
      });
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID7,
        icon: ICONS.silo,
        label: () => t("toolbarResources"),
        onClick: () => this.panel.toggle()
      });
      this.cli.register("resources", () => this.panel.toggle());
    }
    stop() {
      this.running = false;
      this.panel.destroy();
      this.toolbar.unregister(TOOLBAR_ID7);
      this.cli.unregister("resources");
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t(this.panel.isOpen() ? "resStatusOpen" : "resStatusClosed");
    }
    /** { now, rows: [{id, name, values}], total: {values} }, or null without city data. */
    read(now = Date.now()) {
      now = Math.floor(now / 6e4) * 6e4;
      const rows = ownBases3().map((city) => ({
        id: city.get_Id(),
        name: city.get_Name(),
        values: readCity2(city, now)
      }));
      if (!rows.length) return null;
      for (const row of rows) for (const r of RESOURCES3) {
        const k = `${r}_cur`;
        if (row.values[k] !== null) row.values[k] = Math.floor(row.values[k]);
      }
      return { now, rows, total: { values: totals2(rows) } };
    }
  };

  // plugins/army-overview.js
  var TOOLBAR_ID8 = "army";
  var RT_KEYS = ["rt_inf", "rt_veh", "rt_air"];
  var RED2 = "color:#ff5252;";
  var YELLOW2 = "color:#ffd740;";
  var VIEW_OFFENSE = "offense";
  function num3(fn) {
    try {
      const v = Number(fn());
      return Number.isFinite(v) ? v : null;
    } catch {
      return null;
    }
  }
  function fallbackTimespan(sec) {
    const s = Math.max(0, Math.round(sec));
    const d = Math.floor(s / 86400);
    const h = Math.floor(s % 86400 / 3600);
    const m = Math.floor(s % 3600 / 60);
    const pad = (n) => String(n).padStart(2, "0");
    if (d > 0) return `${d}:${pad(h)}:${pad(m)}:${pad(s % 60)}`;
    if (h > 0) return `${h}:${pad(m)}:${pad(s % 60)}`;
    return `${m}:${pad(s % 60)}`;
  }
  function formatDuration(sec) {
    if (sec === null || sec === void 0 || !Number.isFinite(sec)) return "\u2014";
    try {
      const fmt6 = ClientLib.Vis.VisMain.FormatTimespan;
      if (typeof fmt6 === "function") {
        const out = fmt6(sec);
        if (typeof out === "string" && out) return out;
      }
    } catch {
    }
    return fallbackTimespan(sec);
  }
  function longestRepair(values) {
    let max = 0;
    for (const k of RT_KEYS) {
      const v = values[k];
      if (v !== null && v !== void 0 && v > max) max = v;
    }
    return max;
  }
  function repairStats(charges, maxCharges, rt, health) {
    const out = { cur: null, star: false, max: null, next: null, nextOver: false, maxNext: null };
    if (charges === null) return out;
    if (!(rt > 0)) return { ...out, cur: 0, max: 0 };
    const k = Math.ceil(charges / rt);
    out.star = health !== null && health !== void 0 && health < 100;
    out.cur = out.star ? k - 1 : k;
    out.max = maxCharges !== null ? Math.ceil(maxCharges / rt) : null;
    const nextLevel = rt * k;
    if (nextLevel - charges > 0) {
      out.next = nextLevel - charges;
      out.nextOver = maxCharges !== null && nextLevel > maxCharges;
    }
    if (out.max !== null && rt * out.max - charges > 0) out.maxNext = rt * out.max - charges;
    return out;
  }
  function readCity3(city) {
    const R = ClientLib.Base.EResourceType;
    let ud = null;
    try {
      ud = city.get_CityUnitsData();
    } catch {
      ud = null;
    }
    const u = (fn) => ud ? num3(() => fn(ud)) : null;
    const v = {
      base_lvl: num3(() => city.get_LvlBase()),
      base_cur: num3(() => city.GetBuildingSlotCount()),
      base_max: num3(() => city.GetBuildingSlotLimit()),
      base_health: num3(() => city.GetBuildingsConditionInPercent()),
      def_lvl: num3(() => city.get_LvlDefense()),
      def_cur: u((d) => d.get_TotalDefenseHeadCount()),
      def_max: u((d) => d.get_UnitLimitDefense()),
      def_health: num3(() => city.GetDefenseConditionInPercent()),
      off_lvl: num3(() => city.get_LvlOffense()),
      off_cur: u((d) => d.get_TotalOffenseHeadCount()),
      off_max: u((d) => d.get_UnitLimitOffense()),
      off_health: num3(() => city.GetOffenseConditionInPercent()),
      rt_inf: null,
      rt_veh: null,
      rt_air: null,
      charges: num3(() => city.GetResourceCount(R.RepairChargeInf)),
      charges_max: num3(() => city.GetResourceMaxStorage(R.RepairChargeInf))
    };
    for (const key of ["def_health", "off_health"]) if (v[key] !== null && v[key] < 0) v[key] = 0;
    if (ud) {
      const G = ClientLib.Data.EUnitGroup;
      v.rt_inf = u((d) => d.GetRepairTimeFromEUnitGroup(G.Infantry, false));
      v.rt_veh = u((d) => d.GetRepairTimeFromEUnitGroup(G.Vehicle, false));
      v.rt_air = u((d) => d.GetRepairTimeFromEUnitGroup(G.Aircraft, false));
    }
    if (v.charges !== null) v.charges = Math.floor(v.charges);
    v.rt_max = longestRepair(v);
    const s = repairStats(v.charges, v.charges_max, v.rt_max, v.off_health);
    v.att_cur = s.cur;
    v.att_star = s.star;
    v.att_max = s.max;
    v.next = s.next;
    v.next_over = s.nextOver;
    v.max_next = s.maxNext;
    return v;
  }
  var level = (v) => v === null || v === void 0 ? "\u2014" : (Math.floor(v * 100) / 100).toFixed(2);
  var pair = (a, b) => `${a === null ? "\u2014" : a} / ${b === null ? "\u2014" : b}`;
  var percent = (v) => v === null || v === void 0 ? "\u2014" : `${Math.round(v)}%`;
  var healthStyle = (v) => v === null || v === void 0 ? "" : v < 25 ? RED2 : v < 100 ? YELLOW2 : "";
  var freeStyle = (cur, max, red, yellow) => {
    if (cur === null || max === null) return "";
    const free = max - cur;
    return free >= red ? RED2 : yellow !== null && free >= yellow ? YELLOW2 : "";
  };
  var unless = (limitKey, fmt6) => (v, row) => row.values[limitKey] === 0 ? "" : fmt6(v, row);
  function overviewColumns() {
    const gB = t("armyGroupBase");
    const gD = t("armyGroupDefense");
    const gA = t("armyGroupArmy");
    const L = t("armyColLevel");
    const H = t("armyColHealth");
    return [
      { key: "base_lvl", group: gB, label: L, format: level },
      {
        key: "base_cur",
        group: gB,
        label: t("armyColBuildings"),
        format: (v, row) => pair(v, row.values.base_max),
        style: (v, row) => freeStyle(v, row.values.base_max, 1, null)
      },
      { key: "base_health", group: gB, label: H, format: percent, style: healthStyle },
      { key: "def_lvl", group: gD, label: L, format: unless("def_max", level) },
      {
        key: "def_cur",
        group: gD,
        label: t("armyColBuildings"),
        format: unless("def_max", (v, row) => pair(v, row.values.def_max)),
        style: (v, row) => freeStyle(v, row.values.def_max, 5, 3)
      },
      { key: "def_health", group: gD, label: H, format: unless("def_max", percent), style: healthStyle },
      { key: "off_lvl", group: gA, label: L, format: unless("off_max", level) },
      {
        key: "off_cur",
        group: gA,
        label: t("armyColUnits"),
        format: unless("off_max", (v, row) => pair(v, row.values.off_max)),
        style: (v, row) => freeStyle(v, row.values.off_max, 10, 5)
      },
      { key: "off_health", group: gA, label: H, format: unless("off_max", percent), style: healthStyle }
    ];
  }
  function repairColumns() {
    const rtStyle = (v, row) => row.values.rt_max > 0 && v === row.values.rt_max ? YELLOW2 : "";
    const wait2 = (v) => v === null || v === void 0 ? "" : formatDuration(v);
    return [
      { key: "rt_inf", label: t("armyColInf"), format: formatDuration, style: rtStyle },
      { key: "rt_veh", label: t("armyColVeh"), format: formatDuration, style: rtStyle },
      { key: "rt_air", label: t("armyColAir"), format: formatDuration, style: rtStyle },
      { key: "charges", label: t("armyColCharges"), format: formatDuration },
      {
        key: "att_cur",
        label: t("armyColAttacks"),
        format: (v, row) => `${v === null ? "\u2014" : v}${row.values.att_star ? "*" : ""} / ${row.values.att_max === null ? "\u2014" : row.values.att_max}`,
        style: (v, row) => row.values.att_star ? RED2 : "color:#fff;font-weight:bold;"
      },
      { key: "next", label: t("armyColNextAt"), format: wait2, style: (v, row) => row.values.next_over ? YELLOW2 : "" },
      { key: "max_next", label: t("armyColMaxAt"), format: wait2 }
    ];
  }
  function render(data) {
    const armies = data.rows.filter((r) => r.values.off_max !== null && r.values.off_max > 0);
    let html = renderTable3({ columns: overviewColumns(), rows: data.rows, jumpHint: t("ovJumpHint") });
    html += `<div style="margin:14px 0 4px;color:#fff;font-weight:bold;">${escapeHtml(t("armyRepairTitle"))}</div>`;
    html += armies.length ? renderTable3({ columns: repairColumns(), rows: armies, jumpHint: t("armyJumpHintOffense"), view: VIEW_OFFENSE }) : `<div style="color:#999;padding:6px 0;">${escapeHtml(t("armyNoArmies"))}</div>`;
    return html;
  }
  function openOffense(id) {
    try {
      const uv = webfrontend.gui.UtilView;
      if (uv && typeof uv.openVisModeInMainWindow === "function") {
        uv.openVisModeInMainWindow(ClientLib.Data.PlayerAreaViewMode.pavmPlayerOffense, id, false);
        return true;
      }
    } catch (err) {
      console.warn("[ST] ArmyOverview: offense view failed, opening the base", err && err.message);
    }
    return openBase(id);
  }
  var ArmyOverview = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descArmyOverview");
    }
    constructor(config, toolbar, cli) {
      this.name = "ArmyOverview";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.panel = new OverviewPanel(config, {
        id: "st-army-panel",
        prefix: "ArmyOverview",
        width: 640,
        title: () => t("armyTitle"),
        read: () => this.read(),
        render,
        onRowClick: (id, view) => view === VIEW_OFFENSE ? openOffense(id) : openBase(id)
      });
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID8,
        icon: ICONS.tank,
        label: () => t("toolbarArmy"),
        onClick: () => this.panel.toggle()
      });
      this.cli.register("army", () => this.panel.toggle());
    }
    stop() {
      this.running = false;
      this.panel.destroy();
      this.toolbar.unregister(TOOLBAR_ID8);
      this.cli.unregister("army");
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t(this.panel.isOpen() ? "armyStatusOpen" : "armyStatusClosed");
    }
    /** { rows: [{id, name, values}] }, or null without city data. */
    read() {
      const rows = ownBases3().map((city) => ({ id: city.get_Id(), name: city.get_Name(), values: readCity3(city) }));
      return rows.length ? { rows } : null;
    }
  };

  // plugins/mcv-timer.js
  var PANEL_ID12 = "st-mcv-panel";
  var REFRESH_MS6 = 10 * 1e3;
  var PANEL_WIDTH6 = 310;
  var GREEN = "#92ff7f";
  var RED3 = "#ff8a7f";
  var HOUR_MS = 3600 * 1e3;
  var DAY_MS = 24 * HOUR_MS;
  var WINDOW_DAYS = 3;
  var SAMPLE_MS = HOUR_MS;
  var MIN_SPAN_MS = DAY_MS;
  var LOOT_REFRESH_MS = 10 * 60 * 1e3;
  var HISTORY_KEY_PREFIX = "st-mcv-history-";
  function fmt5(n) {
    try {
      const f = webfrontend.phe.cnc.gui.util.Numbers.formatNumbersCompact;
      if (typeof f === "function") return f(n);
    } catch {
    }
    return compact2(n);
  }
  function daysFromHours(hours) {
    const d = Math.floor(hours / 24);
    const rest = hours - d * 24;
    const h = Math.floor(rest);
    const m = Math.floor((rest - h) * 60);
    return `${d}d.${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }
  function progress({ credits: credits2, creditsNeeded, rp, rpNeeded, creditsPerHour }) {
    const part = (have, need) => {
      const pct2 = need > 0 ? have / need * 100 : 100;
      return { have, need, pct: pct2, ok: pct2 >= 100 };
    };
    const c = part(credits2, creditsNeeded);
    c.hoursLeft = !c.ok && creditsPerHour > 0 ? (creditsNeeded - credits2) / creditsPerHour : null;
    return { credits: c, rp: part(rp, rpNeeded) };
  }
  function readMcv() {
    const md = ClientLib.Data.MainData.GetInstance();
    const player = md.get_Player();
    const techId = ClientLib.Base.Tech.GetTechIdFromTechNameAndFaction(ClientLib.Base.ETechName.Research_BaseFound, player.get_Faction());
    const item = player.get_PlayerResearch().GetResearchItemFomMdbId(techId);
    if (!item) return void 0;
    const next = item.get_NextLevelInfo_Obj();
    if (!next) return null;
    const needed = {};
    for (const r of Object.values(next.rr || {})) if (r && r.t > 0) needed[r.t] = r.c;
    const R = ClientLib.Base.EResourceType;
    const cr = player.get_Credits();
    return {
      credits: Number(player.GetCreditsCount()) || 0,
      creditsNeeded: Number(needed[R.Gold]) || 0,
      rp: Number(player.get_ResearchPoints()) || 0,
      rpNeeded: Number(needed[R.ResearchPoints]) || 0,
      creditsPerHour: ((Number(cr.Delta) || 0) + (Number(cr.ExtraBonusDelta) || 0)) * md.get_Time().get_StepsPerHour()
    };
  }
  function estimate(m, creditsPerDay, rpPerDay) {
    const days = (have, need, rate2) => have >= need ? 0 : rate2 > 0 ? (need - have) / rate2 : Infinity;
    const c = days(m.credits, m.creditsNeeded, creditsPerDay);
    const r = days(m.rp, m.rpNeeded, rpPerDay);
    const max = Math.max(c, r);
    return { days: Number.isFinite(max) ? max : null, slowest: r > c ? "rp" : "credits", creditsPerDay, rpPerDay };
  }
  function addSample(history, m, now) {
    const need = [m.creditsNeeded, m.rpNeeded];
    if (!(m.credits > 0 || m.rp > 0) || !(need[0] > 0)) return history;
    let s = history.s.filter(([time]) => time <= now);
    const old = history.need;
    const bought = !!old && s.length > 0 && (old[0] !== need[0] || old[1] !== need[1]);
    if (bought) s = s.map(([time, c, r]) => [time, c - old[0], r - old[1]]);
    const last = s[s.length - 1];
    if (last && !bought && now - last[0] < SAMPLE_MS) return history;
    s.push([now, Math.round(m.credits), Math.round(m.rp)]);
    const cutoff = now - WINDOW_DAYS * DAY_MS;
    while (s.length > 1 && s[1][0] <= cutoff) s.shift();
    return { need, s };
  }
  function measure(history, m, now) {
    const s = history.s.filter(([time]) => time <= now);
    if (!s.length) return { waitMs: MIN_SPAN_MS };
    const cutoff = now - WINDOW_DAYS * DAY_MS;
    let base = s[0];
    if (base[0] < cutoff) {
      const next = s[1] || [now, m.credits, m.rp];
      const f = (cutoff - base[0]) / (next[0] - base[0]);
      base = [cutoff, base[1] + (next[1] - base[1]) * f, base[2] + (next[2] - base[2]) * f];
    }
    const span2 = now - base[0];
    if (span2 < MIN_SPAN_MS) return { waitMs: MIN_SPAN_MS - span2 };
    const days = span2 / DAY_MS;
    return { creditsPerDay: (m.credits - base[1]) / days, rpPerDay: (m.rp - base[2]) / days, spanDays: days };
  }
  function loadHistory(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      if (v && Array.isArray(v.need) && Array.isArray(v.s) && v.s.every((x) => Array.isArray(x) && x.every(Number.isFinite))) return v;
    } catch {
    }
    return { need: null, s: [] };
  }
  function whoAmI() {
    try {
      const md = ClientLib.Data.MainData.GetInstance();
      const worldId4 = Number(md.get_Server().get_WorldId());
      const playerId = Number(md.get_Player().get_Id());
      return worldId4 > 0 && playerId > 0 ? { worldId: worldId4, playerId } : null;
    } catch {
      return null;
    }
  }
  function shortDays(days) {
    return days >= 1 ? `~${Math.round(days)}d` : `~${Math.max(1, Math.round(days * 24))}h`;
  }
  function dateText(days, now) {
    const opts = { day: "numeric", month: "short" };
    if (days > 300) opts.year = "numeric";
    return new Date(now + days * DAY_MS).toLocaleDateString(getLanguage(), opts);
  }
  function expected(m, loot, measured, now) {
    const p = progress(m);
    if (p.credits.ok && p.rp.ok) return null;
    const prodPerDay = m.creditsPerHour * 24;
    const est = { loot: null, measured: null };
    if (loot && loot.attacks > 0) est.loot = estimate(m, prodPerDay + loot.credits / loot.days, loot.rp / loot.days);
    if (measured && measured.waitMs === void 0) est.measured = estimate(m, measured.creditsPerDay, measured.rpPerDay);
    const part = (e, key, none) => t(key, { time: !e ? none : e.days === null ? t("mcvNoGrowth") : shortDays(e.days) });
    const parts = [
      part(est.loot, "mcvWithLoot", "\u2013"),
      part(est.measured, "mcvMeasured", "\u2013")
    ];
    const line = p.credits.hoursLeft === null ? parts : [t("mcvProduction", { time: `${Math.floor(p.credits.hoursLeft / 24)}d` }), ...parts];
    const dates = [["mcvWithLoot", est.loot], ["mcvMeasured", est.measured]].filter(([, e]) => e && e.days !== null).map(([key, e]) => t(key, { time: dateText(e.days, now) }));
    const rates = (e) => t("mcvTipRates", { credits: fmt5(e.creditsPerDay), rp: fmt5(e.rpPerDay) }) + (e.days === null || e.days > 0 ? ` ${t("mcvTipSlowest", { what: t(e.slowest === "rp" ? "mcvRp" : "mcvCredits") })}` : "");
    const tip = [t("mcvTipProduction", { credits: fmt5(prodPerDay) })];
    if (est.loot) {
      tip.push(t("mcvTipLoot", { days: loot.days, n: loot.attacks, credits: fmt5(loot.credits / loot.days), rp: fmt5(loot.rp / loot.days) }));
      tip.push(`  ${rates(est.loot)}`);
    } else {
      tip.push(t(loot ? "mcvTipLootNone" : "mcvTipLootNoServer", { days: WINDOW_DAYS }));
    }
    if (est.measured) {
      tip.push(t("mcvTipMeasured", { days: Math.round(measured.spanDays * 10) / 10 }));
      tip.push(`  ${rates(est.measured)}`);
    } else {
      tip.push(t("mcvTipMeasuredWait", { hours: Math.ceil((measured ? measured.waitMs : MIN_SPAN_MS) / HOUR_MS) }));
    }
    return { line: line.join(" \xB7 "), short: parts.join(" \xB7 "), dates: dates.join(" \xB7 "), tip: tip.join("\n") };
  }
  function renderExpected(x, compact4) {
    if (!x) return "";
    if (compact4) return `<div>${escapeHtml(x.short)}</div>`;
    return `<div>${escapeHtml(x.line)}</div>` + (x.dates ? `<div style="color:#aaa;">${escapeHtml(t("mcvExpected"))} ${escapeHtml(x.dates)}</div>` : "");
  }
  var span = (color, text) => `<span style="color:${color};">${escapeHtml(text)}</span>`;
  function renderExtended(p) {
    const c = p.credits;
    const r = p.rp;
    const timer = c.ok ? span(GREEN, t("mcvTimerReady")) : c.hoursLeft !== null ? escapeHtml(daysFromHours(c.hoursLeft)) : span(RED3, t("mcvNoGrowth"));
    const line = (label, x) => `<div>${span(x.ok ? GREEN : RED3, label)} <span style="color:#ff8f00;">${escapeHtml(fmt5(x.have))}</span> / ${escapeHtml(fmt5(x.need))} <span style="color:#aaa;">${x.ok ? escapeHtml(t("mcvOk")) : `${Math.floor(x.pct * 10) / 10}%`}</span></div>`;
    return `<div>${escapeHtml(t("mcvTimeLabel"))} ${timer}</div>` + line(t("mcvCredits"), c) + line(t("mcvRp"), r);
  }
  function renderCompact(p) {
    const c = p.credits;
    const r = p.rp;
    const cLine = c.ok ? span(GREEN, `C$ (+${fmt5(c.have - c.need)})`) : span(RED3, `T$ ${c.hoursLeft !== null ? daysFromHours(c.hoursLeft) : t("mcvNoGrowth")}`);
    const rLine = r.ok ? span(GREEN, `RP (+${fmt5(r.have - r.need)})`) : span(RED3, `RP (@${Math.floor(r.pct * 10) / 10}%)`);
    return `<div>${cLine}</div><div>${rLine}</div>`;
  }
  var McvTimer = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descMcvTimer");
    }
    constructor(config, cli, api = null) {
      this.name = "McvTimer";
      this.defaultEnabled = false;
      this.config = config;
      this.cli = cli;
      this.api = api;
      this.running = false;
      this._panel = null;
      this._body = null;
      this._toggle = null;
      this._title = null;
      this._timer = null;
      this._hidden = false;
      this._last = void 0;
      this._loot = null;
      this._lootBusy = false;
    }
    async start() {
      this.running = true;
      this._hidden = false;
      this._ensurePanel();
      this.refresh();
      this._timer = setInterval(() => this.refresh(), REFRESH_MS6);
      this.cli.register("mcv", () => this.toggleVisible());
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      this.cli.unregister("mcv");
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (this._last === null) return t("mcvStatusDone");
      if (!this._last) return t("mcvStatusNoData");
      const p = progress(this._last);
      return t("mcvStatus", { credits: Math.floor(p.credits.pct), rp: Math.floor(p.rp.pct) });
    }
    isCompact() {
      const v = this.config.get("mcvtimer.compact", false);
      return v === true || v === "true";
    }
    toggleVisible() {
      this._hidden = !this._hidden;
      if (this._panel) this._panel.style.display = this._hidden ? "none" : "block";
    }
    toggleCompact() {
      this.config.set("mcvtimer.compact", !this.isCompact());
      this.refresh();
    }
    /** Own loot totals (last answer), asked again every LOOT_REFRESH_MS; null = no personal key or no answer yet. */
    _ownLoot(who, now) {
      if (!who || !this.api || !this.api.isConfigured || this.api.registration !== "player") return null;
      const key = `${who.worldId}-${who.playerId}`;
      if (!this._loot || this._loot.key !== key) this._loot = { key, at: 0, data: null };
      const slot = this._loot;
      if (!this._lootBusy && now - slot.at >= LOOT_REFRESH_MS) {
        this._lootBusy = true;
        slot.at = now;
        this.api.request("GET", `/api/attacks/alliance?worldId=${who.worldId}&own=${WINDOW_DAYS}`).then((res) => {
          if (!res || !res.own || !(res.own.days > 0)) return;
          slot.data = res.own;
          this._lootBusy = false;
          this.refresh();
        }).catch(() => {
        }).finally(() => {
          this._lootBusy = false;
        });
      }
      return slot.data;
    }
    /** Store this reading (hourly) and return the measured rise per day. */
    _measured(who, now) {
      if (!who) return null;
      const key = `${HISTORY_KEY_PREFIX}${who.worldId}-${who.playerId}`;
      const before = loadHistory(key);
      const history = addSample(before, this._last, now);
      if (history !== before) {
        try {
          localStorage.setItem(key, JSON.stringify(history));
        } catch {
        }
      }
      return measure(history, this._last, now);
    }
    refresh() {
      if (!this.running || !this._panel) return;
      try {
        this._last = readMcv();
      } catch (err) {
        this._last = void 0;
        console.warn("[ST] McvTimer: read failed", err && err.message);
      }
      const compact4 = this.isCompact();
      let tip = "";
      this._title.textContent = t("mcvTitle");
      this._toggle.textContent = compact4 ? "\u25B8" : "\u25BE";
      this._toggle.title = t(compact4 ? "mcvExpand" : "mcvCollapse");
      if (this._last === null) {
        this._body.innerHTML = `<div style="color:#aaa;">${escapeHtml(t("mcvAllDone"))}</div>`;
      } else if (!this._last) {
        this._body.innerHTML = `<div style="color:#aaa;">${escapeHtml(t("mcvNoData"))}</div>`;
      } else {
        const p = progress(this._last);
        const now = Date.now();
        const who = whoAmI();
        const x = expected(this._last, this._ownLoot(who, now), this._measured(who, now), now);
        this._body.innerHTML = (compact4 ? renderCompact(p) : renderExtended(p)) + renderExpected(x, compact4);
        if (x) tip = x.tip;
      }
      if (this._body.title !== tip) this._body.title = tip;
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const fallback = { x: Math.max(0, window.innerWidth - PANEL_WIDTH6 - 20), y: Math.max(0, window.innerHeight - 160) };
      const pos = clampPosition(
        loadPosition(this.config, "McvTimer", fallback),
        { w: PANEL_WIDTH6, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID12;
      panel.style.cssText = `
            position: fixed; left: ${pos.x}px; top: ${pos.y}px; z-index: 9998;
            min-width: 140px; max-width: ${PANEL_WIDTH6}px; box-sizing: border-box;
            background: rgba(20, 20, 20, 0.88); color: #ddd;
            border: 1px solid #444; border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px; line-height: 1.5;
            pointer-events: auto;`;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:center;gap:6px;padding:3px 8px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;color:#fff;font-weight:bold;";
      title.textContent = t("mcvTitle");
      const toggle = document.createElement("div");
      toggle.style.cssText = "cursor:pointer;color:#999;font-size:13px;line-height:1;";
      toggle.addEventListener("mousedown", (e) => e.stopPropagation());
      toggle.addEventListener("click", () => this.toggleCompact());
      header.append(title, toggle);
      const body = document.createElement("div");
      body.style.cssText = "padding:4px 8px 6px;white-space:nowrap;";
      panel.append(header, body);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "McvTimer" });
      this._panel = panel;
      this._body = body;
      this._toggle = toggle;
      this._title = title;
    }
  };

  // plugins/support-calibrate.js
  function cityPos(city) {
    const x = typeof city.get_X === "function" ? city.get_X() : city.get_PosX();
    const y = typeof city.get_Y === "function" ? city.get_Y() : city.get_PosY();
    return { x: Number(x), y: Number(y) };
  }
  function supportWeapon(city) {
    try {
      return typeof city.get_SupportWeapon === "function" ? city.get_SupportWeapon() : null;
    } catch {
      return null;
    }
  }
  function dedicatedId(city) {
    try {
      return Number(city.get_SupportDedicatedBaseId()) || 0;
    } catch {
      return 0;
    }
  }
  function isSupportTarget(visObject) {
    try {
      if (!visObject) return false;
      if (visObject.get_VisObjectType() !== ClientLib.Vis.VisObject.EObjectType.RegionCityType) return false;
      const T = ClientLib.Vis.Region.RegionCity.ERegionCityType;
      const type = visObject.get_Type();
      return type === T.Own || type === T.Alliance;
    } catch {
      return false;
    }
  }
  function calibrateAll(target) {
    const out = { calibrated: [], already: [], outOfRange: [] };
    for (const city of ownBases3()) {
      let name = "?";
      try {
        name = city.get_Name();
        const weapon = supportWeapon(city);
        if (!weapon) continue;
        const r = Number(weapon.r);
        const p = cityPos(city);
        const dx = p.x - target.x;
        const dy = p.y - target.y;
        if (!(r > 0) || dx * dx + dy * dy > r * r) {
          out.outOfRange.push(name);
          continue;
        }
        if (dedicatedId(city) === target.id) {
          out.already.push(name);
          continue;
        }
        city.SetDedicatedSupport(target.id);
        out.calibrated.push(name);
        console.log(`[ST] SupportCalibrate: ${name} - SetDedicatedSupport(${target.id})`);
      } catch (err) {
        console.error(`[ST] SupportCalibrate: ${name} - calibrate failed`, err);
      }
    }
    return out;
  }
  function recallCity(city) {
    if (!dedicatedId(city)) return false;
    city.RecallDedicatedSupport();
    console.log(`[ST] SupportCalibrate: ${city.get_Name()} - RecallDedicatedSupport()`);
    return true;
  }
  function recallAll() {
    const names2 = [];
    for (const city of ownBases3()) {
      try {
        if (recallCity(city)) names2.push(city.get_Name());
      } catch (err) {
        console.error("[ST] SupportCalibrate: recall failed", err);
      }
    }
    return names2;
  }
  function qxName(o) {
    try {
      return o && typeof o === "object" ? o.classname || o.constructor && o.constructor.classname || null : null;
    } catch {
      return null;
    }
  }
  function widgetLabel(o) {
    try {
      return typeof o.getLabel === "function" ? o.getLabel() : void 0;
    } catch {
      return void 0;
    }
  }
  function widgetTree(w, depth = 0) {
    if (!w || depth > 5) return [];
    let kids = [];
    try {
      kids = typeof w.getChildren === "function" ? w.getChildren() : [];
    } catch {
      kids = [];
    }
    return (kids || []).map((k) => ({
      cls: qxName(k),
      base: k && k.basename,
      label: widgetLabel(k),
      children: widgetTree(k, depth + 1)
    }));
  }
  function describeMenu(menu) {
    const own = [];
    const inherited = [];
    try {
      for (const k in menu) {
        let v;
        try {
          v = menu[k];
        } catch {
          continue;
        }
        if (!v || typeof v !== "object" || !qxName(v)) continue;
        const entry = { key: k, cls: qxName(v), base: v.basename, label: widgetLabel(v) };
        if (Object.prototype.hasOwnProperty.call(menu, k)) own.push(entry);
        else if (v.basename === "Composite") inherited.push(entry);
      }
    } catch {
    }
    return { cls: qxName(menu), own, inheritedComposites: inherited, tree: widgetTree(menu) };
  }
  function describeTarget(v, allowed) {
    const get = (fn) => {
      try {
        return fn();
      } catch {
        return null;
      }
    };
    return {
      visType: get(() => v.get_VisObjectType()),
      regionCityType: get(() => ClientLib.Vis.VisObject.EObjectType.RegionCityType),
      type: get(() => v.get_Type()),
      ownAlliance: get(() => [ClientLib.Vis.Region.RegionCity.ERegionCityType.Own, ClientLib.Vis.Region.RegionCity.ERegionCityType.Alliance]),
      name: get(() => v.get_Name()),
      allowed
    };
  }
  function findMenuInstances() {
    const out = [];
    try {
      const Cls = webfrontend.gui.region.RegionCityMenu;
      const reg = qx.core.ObjectRegistry.getRegistry();
      for (const k in reg) if (reg[k] instanceof Cls) out.push(reg[k]);
    } catch {
    }
    return out;
  }
  var SupportCalibrate = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descSupportCalibrate");
    }
    constructor(config, cli) {
      this.name = "SupportCalibrate";
      this.config = config;
      this.cli = cli;
      this.running = false;
      this._proto = null;
      this._original = null;
      this._wrapper = null;
      this._buttons = [];
      this._menus = /* @__PURE__ */ new Set();
      this._diag = { calls: 0, lastError: null, composites: null };
      this._target = null;
    }
    async start() {
      this.running = true;
      this._installMenuHook();
      this.cli.register("support", (args) => this._command(args));
    }
    stop() {
      this.running = false;
      this._removeMenuHook();
      this.cli.unregister("support");
    }
    /** One-line status for `/st status`. */
    statusText() {
      try {
        const bases = ownBases3().filter((c) => supportWeapon(c));
        return t("supportStatus", { n: bases.length, on: bases.filter((c) => dedicatedId(c)).length });
      } catch {
        return t("supportStatusNoData");
      }
    }
    // ─── Chat command ────────────────────────────────────────────────
    _command(args) {
      const [action, ...rest] = args;
      if (action === "debug") {
        this.debug();
        return;
      }
      if (action !== "recall") {
        chatMessage(`[ST] ${escapeHtml(t("supportUsage"))}`);
        return;
      }
      const name = rest.join(" ").trim();
      if (!name || name.toLowerCase() === "all") {
        this._reportRecall(recallAll());
        return;
      }
      const city = ownBases3().find((c) => c.get_Name().toLowerCase() === name.toLowerCase());
      if (!city) {
        chatMessage(`[ST] ${escapeHtml(t("supportUnknownBase", { name }))}`);
        return;
      }
      this._reportRecall(recallCity(city) ? [city.get_Name()] : []);
    }
    _reportRecall(names2) {
      chatMessage(`[ST] ${escapeHtml(names2.length ? t("supportRecalled", { bases: names2.join(", ") }) : t("supportNothingToRecall"))}`);
    }
    // ─── Diagnostics ─────────────────────────────────────────────────
    /** `/st support debug`: hook state + menu structure to the console, a summary to the chat. */
    debug() {
      let proto = null;
      try {
        proto = webfrontend.gui.region.RegionCityMenu.prototype;
      } catch {
        proto = null;
      }
      const current = proto && proto.showMenu;
      const menus = [...this._menus];
      if (!menus.length) menus.push(...findMenuInstances());
      const report = {
        classFound: !!proto,
        hookInstalled: !!this._wrapper,
        wrapperIsCurrent: !!current && current === this._wrapper,
        currentShowMenuSource: typeof current === "function" ? String(current).slice(0, 400) : String(current),
        wrapperCalls: this._diag.calls,
        lastError: this._diag.lastError,
        compositesFound: this._diag.composites,
        lastTarget: this._diag.lastTarget || null,
        buttonsAdded: this._buttons.length,
        menus: menus.map(describeMenu)
      };
      console.log("[ST] SupportCalibrate debug", report);
      try {
        console.log("[ST] SupportCalibrate debug (JSON)", JSON.stringify(report, null, 1));
      } catch {
      }
      let hook = "not installed";
      if (report.wrapperIsCurrent) hook = "on top";
      else if (report.hookInstalled) hook = "not on top";
      chatMessage(`[ST] ${escapeHtml(t("supportDebug", {
        hook,
        calls: report.wrapperCalls,
        composites: report.compositesFound === null ? "-" : report.compositesFound,
        menus: report.menus.length
      }))}`);
      return report;
    }
    // ─── World-map menu ──────────────────────────────────────────────
    _installMenuHook() {
      let proto = null;
      try {
        proto = webfrontend.gui.region.RegionCityMenu.prototype;
      } catch {
        proto = null;
      }
      if (!proto || typeof proto.showMenu !== "function") {
        console.warn("[ST] SupportCalibrate: RegionCityMenu.showMenu not found - no menu button (/st support recall still works)");
        return;
      }
      const plugin = this;
      const original = proto.showMenu;
      const wrapper = function(visObject) {
        try {
          plugin._diag.calls++;
          if (plugin.running) plugin._onShowMenu(this, visObject);
        } catch (err) {
          plugin._diag.lastError = err && err.message;
          console.error("[ST] SupportCalibrate: menu hook failed", err);
        }
        return original.apply(this, arguments);
      };
      proto.showMenu = wrapper;
      this._proto = proto;
      this._original = original;
      this._wrapper = wrapper;
    }
    _removeMenuHook() {
      if (this._proto && this._proto.showMenu === this._wrapper) this._proto.showMenu = this._original;
      for (const b of this._buttons) {
        try {
          const parent = b.getLayoutParent();
          if (parent) parent.remove(b);
          b.dispose();
        } catch {
        }
      }
      this._buttons = [];
      for (const m of this._menus) delete m.__stSupportButtons;
      this._menus.clear();
      this._proto = this._original = this._wrapper = null;
    }
    /** First show of a menu instance: add our button to its Composite children; then show/hide it per target. */
    _onShowMenu(menu, visObject) {
      this._target = visObject;
      if (!menu.__stSupportButtons) {
        menu.__stSupportButtons = [];
        this._menus.add(menu);
        for (const k of Object.keys(menu)) {
          const c = menu[k];
          if (!c || c.basename !== "Composite" || typeof c.add !== "function") continue;
          const button = new qx.ui.form.Button(t("supportCalibrateAll"));
          button.addListener("execute", () => this._calibrateFromMenu());
          c.add(button);
          menu.__stSupportButtons.push(button);
          this._buttons.push(button);
        }
        this._diag.composites = menu.__stSupportButtons.length;
        console.log(`[ST] SupportCalibrate: menu opened first time - ${this._diag.composites} Composite(s) found for the button`);
        if (!this._diag.composites) {
          console.warn("[ST] SupportCalibrate: no Composite on the menu - structure:", describeMenu(menu));
        }
      }
      const show = isSupportTarget(visObject);
      this._diag.lastTarget = describeTarget(visObject, show);
      for (const b of menu.__stSupportButtons) {
        try {
          b.setLabel(t("supportCalibrateAll"));
          b.setVisibility(show ? "visible" : "excluded");
        } catch {
        }
      }
    }
    _calibrateFromMenu() {
      const v = this._target;
      if (!isSupportTarget(v)) return;
      let target;
      try {
        target = { id: v.get_Id(), x: Number(v.get_RawX()), y: Number(v.get_RawY()), name: v.get_Name() };
      } catch (err) {
        console.error("[ST] SupportCalibrate: target not readable", err);
        return;
      }
      const res = calibrateAll(target);
      const parts = [t("supportCalibrated", { name: target.name, n: res.calibrated.length })];
      if (res.already.length) parts.push(t("supportAlready", { n: res.already.length }));
      if (res.outOfRange.length) parts.push(t("supportOutOfRange", { n: res.outOfRange.length }));
      chatMessage(`[ST] ${escapeHtml(parts.join(" \xB7 "))}`);
    }
  };

  // plugins/mission-hider.js
  function missionsBar() {
    try {
      const app = qx.core.Init.getApplication();
      if (typeof app.getMissionsBar === "function") return app.getMissionsBar();
      if (typeof app.getMissionTracker === "function") return app.getMissionTracker();
    } catch {
    }
    return null;
  }
  function resizeDesktop() {
    try {
      const app = qx.core.Init.getApplication();
      if (typeof app.triggerDesktopResize === "function") app.triggerDesktopResize();
    } catch {
    }
  }
  var MissionHider = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descMissionHider");
    }
    constructor(config) {
      this.name = "MissionHider";
      this.defaultEnabled = false;
      this.config = config;
      this.running = false;
      this._bar = null;
      this._listenerId = null;
    }
    async start() {
      this.running = true;
      const bar = missionsBar();
      if (!bar) {
        console.warn("[ST] MissionHider: missions bar not found - client changed?");
        return;
      }
      this._bar = bar;
      this._hide();
      try {
        this._listenerId = bar.addListener("changeVisibility", () => {
          if (this.running && bar.getVisibility() !== "excluded") this._hide();
        });
      } catch {
        this._listenerId = null;
      }
      chatMessage(`[ST] ${t("missionHiderEnabled")}`);
      console.log("[ST] MissionHider: mission tracker hidden");
    }
    stop() {
      this.running = false;
      const bar = this._bar;
      this._bar = null;
      if (!bar) return;
      try {
        if (this._listenerId !== null) bar.removeListenerById(this._listenerId);
      } catch {
      }
      this._listenerId = null;
      try {
        bar.show();
      } catch {
      }
      resizeDesktop();
      console.log("[ST] MissionHider: mission tracker shown again");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return t("missionHiderStatusOff");
      return this._bar ? t("missionHiderStatusOn") : t("missionHiderStatusNoBar");
    }
    _hide() {
      try {
        if (this._bar.getVisibility() === "excluded") return;
        this._bar.exclude();
        resizeDesktop();
      } catch (err) {
        console.error("[ST] MissionHider: hide failed", err);
      }
    }
  };

  // plugins/base-status.js
  var TOOLBAR_ID9 = "basestatus";
  var VIEW_RECALL = "recall";
  var VIEW_RECALL_ALL = "recallall";
  var VIEW_FOCUS = "focus";
  function call(city, fn, fallback) {
    try {
      return typeof city[fn] === "function" ? city[fn]() : fallback;
    } catch {
      return fallback;
    }
  }
  function stepTime(endStep) {
    try {
      const time = ClientLib.Data.MainData.GetInstance().get_Time();
      const s = time.GetTimespanString(Number(endStep) || 0, time.GetServerStep());
      return s === "00:00" ? "" : s;
    } catch {
      return "";
    }
  }
  function weaponLabel(city) {
    try {
      const sd = city.get_SupportData();
      if (!sd) return null;
      const faction = ClientLib.Data.MainData.GetInstance().get_Player().get_Faction();
      const Tech = ClientLib.Base.Tech;
      const name = Tech.GetProductionBuildingNameFromFaction(Tech.GetTechNameFromTechId(sd.get_Type(), faction), faction);
      return `${name || "?"} (${sd.get_Level()})`;
    } catch {
      return null;
    }
  }
  function readStatus() {
    const rows = [];
    for (const city of ownBases3()) {
      try {
        const cooldownEnd = Math.max(
          Number(call(city, "get_MoveCooldownEndStep", 0)) || 0,
          Number(call(city, "get_MoveRestictionEndStep", 0)) || 0
        );
        const weapon = weaponLabel(city);
        const dedicated = Number(call(city, "get_SupportDedicatedBaseId", 0)) || 0;
        let on = null;
        if (weapon && dedicated) on = call(city, "get_SupportDedicatedBaseName", "") || String(dedicated);
        rows.push({
          id: city.get_Id(),
          name: city.get_Name(),
          alerted: !!call(city, "get_isAlerted", false),
          cooldown: stepTime(cooldownEnd),
          protection: stepTime(call(city, "get_ProtectionEndStep", 0)),
          weapon,
          on
        });
      } catch {
      }
    }
    return rows;
  }
  var BTN3 = "cursor:pointer;padding:1px 8px;border:1px solid #5f8fb4;border-radius:3px;background:#0d2a40;color:#4fc3f7;white-space:nowrap;";
  var FOCUS = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="vertical-align:-2px;"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
  function renderStatus(rows) {
    if (!rows.length) return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("baseStatusNoData"))}</div>`;
    const th = "padding:3px 5px;text-align:left;font-weight:normal;color:#999;";
    const td = "padding:3px 5px;white-space:nowrap;";
    let html = "";
    if (rows.some((r) => r.on)) {
      html += `<div style="margin:4px 0 6px;"><span data-id="0" data-view="${VIEW_RECALL_ALL}" style="${BTN3}">${escapeHtml(t("supportRecallAll"))}</span></div>`;
    }
    html += `<table style="border-collapse:collapse;width:100%;"><tr style="border-bottom:1px solid #444;"><th style="${th}">${escapeHtml(t("ovColBase"))}</th><th style="${th}">${escapeHtml(t("baseStatusColCooldown"))}</th><th style="${th}">${escapeHtml(t("baseStatusColProtection"))}</th><th style="${th}">${escapeHtml(t("supportColWeapon"))}</th><th style="${th}">${escapeHtml(t("supportColOn"))}</th><th></th><th></th></tr>`;
    for (const r of rows) {
      const nameColor = r.alerted ? "#ff5252" : "#4fc3f7";
      const nameTitle = r.alerted ? `${t("baseStatusAlerted")} - ${t("ovJumpHint")}` : t("ovJumpHint");
      let onCell = "";
      if (r.weapon) onCell = r.on ? escapeHtml(r.on) : `<span style="color:#777;">${escapeHtml(t("supportNotCalibrated"))}</span>`;
      html += `<tr style="border-bottom:1px solid #2a2a2a;"><td data-id="${r.id}" title="${escapeHtml(nameTitle)}" style="${td}color:${nameColor};cursor:pointer;">${escapeHtml(r.name)}</td><td style="${td}text-align:right;">${escapeHtml(r.cooldown)}</td><td style="${td}text-align:right;">${escapeHtml(r.protection)}</td><td style="${td}${r.weapon ? "" : "color:#777;"}">${escapeHtml(r.weapon || t("baseStatusNone"))}</td><td style="${td}">${onCell}</td><td style="${td}text-align:right;">${r.on ? `<span data-id="${r.id}" data-view="${VIEW_RECALL}" style="${BTN3}">${escapeHtml(t("supportRecall"))}</span>` : ""}</td><td style="${td}"><span data-id="${r.id}" data-view="${VIEW_FOCUS}" title="${escapeHtml(t("baseStatusFocus"))}" style="cursor:pointer;color:#4fc3f7;">${FOCUS}</span></td></tr>`;
    }
    return html + "</table>";
  }
  function focusBase(id) {
    try {
      const city = ownBases3().find((c) => c.get_Id() === id);
      if (!city || call(city, "get_IsGhostMode", false)) return false;
      webfrontend.gui.UtilView.centerCityOnRegionViewWindow(id);
      return true;
    } catch (err) {
      console.error("[ST] BaseStatus: focus failed", err);
      return false;
    }
  }
  var BaseStatus = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descBaseStatus");
    }
    constructor(config, toolbar, cli) {
      this.name = "BaseStatus";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.panel = new OverviewPanel(config, {
        id: "st-basestatus-panel",
        prefix: "BaseStatus",
        width: 640,
        title: () => t("baseStatusTitle"),
        read: () => readStatus(),
        render: (rows) => renderStatus(rows),
        onRowClick: (id, view) => this._onPanelClick(id, view)
      });
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID9,
        icon: ICONS.crosshair,
        label: () => t("toolbarBaseStatus"),
        onClick: () => this.panel.toggle()
      });
      this.cli.register("basestatus", () => this.panel.toggle());
    }
    stop() {
      this.running = false;
      this.panel.destroy();
      this.toolbar.unregister(TOOLBAR_ID9);
      this.cli.unregister("basestatus");
    }
    /** One-line status for `/st status`. */
    statusText() {
      try {
        const rows = readStatus();
        return t("baseStatusStatus", {
          n: rows.length,
          cooldown: rows.filter((r) => r.cooldown).length,
          alerted: rows.filter((r) => r.alerted).length
        });
      } catch {
        return t("baseStatusNoData");
      }
    }
    _report(names2) {
      chatMessage(`[ST] ${escapeHtml(names2.length ? t("supportRecalled", { bases: names2.join(", ") }) : t("supportNothingToRecall"))}`);
      this.panel.refresh();
    }
    _onPanelClick(id, view) {
      if (view === VIEW_RECALL_ALL) {
        this._report(recallAll());
      } else if (view === VIEW_RECALL) {
        const city = ownBases3().find((c) => c.get_Id() === id);
        this._report(city && recallCity(city) ? [city.get_Name()] : []);
      } else if (view === VIEW_FOCUS) {
        focusBase(id);
      } else {
        openBase(id);
      }
    }
  };

  // plugins/upgrade-priority.js
  var TOOLBAR_ID10 = "upgrades";
  var TABS = ["tib", "cry", "power", "credits"];
  var DEFAULT_TAB = "credits";
  var TAB_LABEL = { tib: "resTiberium", cry: "resCrystal", power: "resPower", credits: "resCredits" };
  var UPGRADE_GAP_MS = 100;
  var AFTER_UPGRADE_MS = 1e3;
  var STATE = { AFFORDABLE: 1, TRANSFER: 2, NO: 3 };
  function tabSpec(tab) {
    const T = ClientLib.Base.ETechName;
    const M = ClientLib.Base.EModifierType;
    switch (tab) {
      case "tib":
        return { techs: [T.Harvester, T.Harvester_Crystal, T.Silo], pkg: M.TiberiumPackageSize, prod: M.TiberiumProduction };
      case "cry":
        return { techs: [T.Harvester, T.Harvester_Crystal, T.Silo], pkg: M.CrystalPackageSize, prod: M.CrystalProduction };
      case "power":
        return { techs: [T.PowerPlant, T.Accumulator], pkg: M.PowerPackageSize, prod: M.PowerProduction };
      default:
        return { techs: [T.Refinery, T.PowerPlant], pkg: M.CreditsPackageSize, prod: M.CreditsProduction };
    }
  }
  function typeName(tech) {
    const T = ClientLib.Base.ETechName;
    const key = {
      [T.PowerPlant]: "upPowerPlant",
      [T.Refinery]: "upRefinery",
      [T.Harvester]: "upHarvester",
      [T.Harvester_Crystal]: "upHarvester",
      [T.Silo]: "upSilo",
      [T.Accumulator]: "upAccumulator"
    }[Number(tech)];
    return key ? t(key) : "?";
  }
  function gainPerHour(mods, mainId, pkgType, prodType) {
    let gain = 0;
    for (const key of Object.keys(mods)) {
      const m = mods[key];
      const type = Number(key);
      if (type === Number(pkgType)) {
        const main = mods[mainId];
        if (!main) continue;
        const prev = 3600 / main.TotalValue * m.TotalValue;
        const next = 3600 / (main.TotalValue + main.NewLvlDelta) * (m.TotalValue + m.NewLvlDelta);
        const d = next - prev;
        if (Number.isFinite(d)) gain += d;
      } else if (type === Number(prodType)) {
        const d = Number(m.NewLvlDelta);
        if (Number.isFinite(d)) gain += d;
      }
    }
    return gain;
  }
  function rate({ gain, costs, have, perHour, totalTib }) {
    const R = ClientLib.Base.EResourceType;
    let factor = 0;
    let eta = 0;
    let enough = true;
    let tibOk = true;
    let powerOk = true;
    for (const [type, count] of Object.entries(costs)) {
      if (!(count > 0)) continue;
      const prod = perHour[type] || 0;
      if (prod > 0) factor = Math.max(factor, 3600 * (count / gain) / prod);
      const missing = count - (have[type] || 0);
      if (missing > 0) {
        enough = false;
        if (Number(type) === R.Tiberium) tibOk = false;
        if (Number(type) === R.Power) powerOk = false;
        if (Number(type) === R.Tiberium || Number(type) === R.Power) {
          eta = Math.max(eta, prod > 0 ? 3600 * missing / prod : Infinity);
        }
      }
    }
    let state = STATE.NO;
    if (enough) state = STATE.AFFORDABLE;
    else if (powerOk && (tibOk || totalTib >= (costs[R.Tiberium] || 0))) state = STATE.TRANSFER;
    return { factor, eta, state };
  }
  function topRows(rows) {
    if (!rows.length) return [];
    const firstNo = rows.findIndex((r) => r.state !== STATE.AFFORDABLE);
    const firstYes = rows.findIndex((r) => r.state === STATE.AFFORDABLE);
    const beforeYes = firstYes === -1 ? rows.length - 1 : firstYes - 1;
    const pick = new Set([firstNo, beforeYes, firstYes].filter((i) => i >= 0));
    return [...pick].sort((a, b) => a - b).map((i) => rows[i]);
  }
  function resMap(city) {
    const R = ClientLib.Base.EResourceType;
    const have = {};
    for (const type of [R.Tiberium, R.Crystal, R.Power]) {
      try {
        have[type] = Number(city.GetResourceCount(type)) || 0;
      } catch {
        have[type] = 0;
      }
    }
    return have;
  }
  function perHourMap(city) {
    const R = ClientLib.Base.EResourceType;
    let p = null;
    try {
      p = readCity(city, ClientLib.Data.MainData.GetInstance().get_Alliance());
    } catch {
      p = null;
    }
    if (!p) return {};
    return { [R.Tiberium]: p.tib.total || 0, [R.Crystal]: p.cry.total || 0, [R.Power]: p.power.total || 0 };
  }
  function cityRows(city, tab, totalTib) {
    const spec = tabSpec(tab);
    const R = ClientLib.Base.EResourceType;
    let cap = Infinity;
    try {
      cap = Number(ClientLib.Data.MainData.GetInstance().get_Server().get_PlayerUpgradeCap()) || Infinity;
    } catch {
    }
    const have = resMap(city);
    const perHour = perHourMap(city);
    const rows = [];
    for (const b of Object.values(city.get_Buildings().d)) {
      try {
        const level2 = b.get_CurrentLevel();
        if (level2 + 1 > cap) continue;
        const tech = Number(b.get_TechName());
        if (!spec.techs.includes(tech)) continue;
        const dv = city.GetBuildingDetailViewInfo(b);
        if (!dv || !dv.OwnProdModifiers) continue;
        const gain = gainPerHour(dv.OwnProdModifiers.d, b.get_MainModifierTypeId(), spec.pkg, spec.prod);
        if (!(gain > 0)) continue;
        const costs = {};
        for (const req of ClientLib.Base.Util.GetTechLevelResourceRequirements_Obj(level2 + 1, b.get_TechGameData_Obj()) || []) {
          if (!req || Number(req.Type) === 0) continue;
          costs[req.Type] = Number(req.Count) || 0;
        }
        const r = rate({ gain, costs, have, perHour, totalTib });
        const tib = costs[R.Tiberium] || 0;
        const power = costs[R.Power] || 0;
        rows.push({
          id: b.get_Id(),
          cityId: city.get_Id(),
          city: city.get_Name(),
          type: typeName(tech),
          x: b.get_CoordX(),
          y: b.get_CoordY(),
          level: level2 + 1,
          gain,
          factor: r.factor,
          tib,
          power,
          tibPerGain: tib / gain,
          powPerGain: power / gain,
          eta: r.eta,
          state: r.state
        });
      } catch (err) {
        console.warn("[ST] UpgradePriority: building skipped", err && err.message);
      }
    }
    return rows.sort((a, b) => a.factor - b.factor);
  }
  function readPriority(filters) {
    const { tab, top, affordable, cityOn } = filters;
    const R = ClientLib.Base.EResourceType;
    const bases = ownBases3();
    let totalTib = 0;
    for (const c of bases) {
      try {
        totalTib += Number(c.GetResourceCount(R.Tiberium)) || 0;
      } catch {
      }
    }
    const cities2 = [];
    const rows = [];
    for (const city of bases) {
      const id = city.get_Id();
      const on = cityOn(id);
      cities2.push({ id, name: city.get_Name(), on });
      if (!on) continue;
      let list = cityRows(city, tab, totalTib);
      if (affordable) list = list.filter((r) => r.state === STATE.AFFORDABLE);
      if (top) list = topRows(list);
      rows.push(...list);
    }
    return { tab, top, affordable, cities: cities2, rows };
  }
  var BTN4 = "cursor:pointer;padding:1px 8px;border:1px solid #5f8fb4;border-radius:3px;background:#0d2a40;color:#4fc3f7;white-space:nowrap;";
  function check(on, label, view, id = 0) {
    return `<span data-id="${id}" data-view="${view}" style="cursor:pointer;white-space:nowrap;margin-right:12px;${on ? "color:#fff;" : "color:#888;"}">${on ? "\u2611" : "\u2610"} ${escapeHtml(label)}</span>`;
  }
  function fixed(n, digits) {
    if (!Number.isFinite(n)) return "\u2014";
    return Math.abs(n) >= 1e4 ? compact2(n) : n.toFixed(digits);
  }
  function renderPriority(d) {
    const tabs = TABS.map((tab, i) => {
      const sel = tab === d.tab;
      return `<span data-id="${i}" data-view="tab" style="cursor:pointer;padding:3px 10px;margin-right:4px;border:1px solid ${sel ? "#5f8fb4" : "#444"};border-radius:3px 3px 0 0;${sel ? "background:#0d2a40;color:#4fc3f7;" : "color:#999;"}">${escapeHtml(t(TAB_LABEL[tab]))}</span>`;
    }).join("");
    let html = `<div style="margin:2px 0 8px;">${tabs}</div>`;
    html += '<div style="margin:0 0 6px;line-height:1.9;">' + check(d.top, t("upOnlyTop"), "top") + check(d.affordable, t("upOnlyAffordable"), "affordable") + `<span data-id="0" data-view="upgradeall" title="${escapeHtml(t("upUpgradeAllHint"))}" style="${BTN4}">${escapeHtml(t("upUpgradeAll"))}</span></div><div style="margin:0 0 8px;line-height:1.9;">` + d.cities.map((c) => check(c.on, c.name, "city", c.id)).join("") + "</div>";
    if (!d.rows.length) return html + `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("upNone"))}</div>`;
    const th = "padding:3px 5px;font-weight:normal;color:#999;white-space:nowrap;";
    const td = "padding:3px 5px;white-space:nowrap;";
    const head = [
      ["ovColBase", "left"],
      ["upColType", "left"],
      ["upColLevel", "right"],
      ["upColGain", "right"],
      ["upColFactor", "right"],
      ["resTiberium", "right"],
      ["resPower", "right"],
      ["upColTibGain", "right"],
      ["upColPowGain", "right"],
      ["upColEta", "right"]
    ];
    html += '<table style="border-collapse:collapse;width:100%;"><tr style="border-bottom:1px solid #444;">' + head.map(([k, a]) => `<th style="${th}text-align:${a};">${escapeHtml(t(k))}</th>`).join("") + "<th></th></tr>";
    for (const r of d.rows) {
      let action = "";
      if (r.state === STATE.AFFORDABLE) action = `<span data-id="${r.id}" data-view="upgrade" style="${BTN4}">${escapeHtml(t("upUpgrade"))}</span>`;
      else if (r.state === STATE.TRANSFER) action = `<span style="color:#e0b84f;" title="${escapeHtml(t("upTransferHint"))}">${escapeHtml(t("upTransfer"))}</span>`;
      const right = `${td}text-align:right;`;
      html += `<tr style="border-bottom:1px solid #2a2a2a;${r.state === STATE.NO ? "color:#888;" : ""}"><td data-id="${r.cityId}" title="${escapeHtml(t("ovJumpHint"))}" style="${td}color:#4fc3f7;cursor:pointer;">${escapeHtml(r.city)}</td><td style="${td}">${escapeHtml(`${r.type} (${r.x}:${r.y})`)}</td><td style="${right}">${r.level}</td><td style="${right}">${fixed(r.gain, 2)}</td><td style="${right}">${fixed(r.factor, 5)}</td><td style="${right}">${compact2(r.tib)}</td><td style="${right}">${compact2(r.power)}</td><td style="${right}">${compact2(r.tibPerGain)}</td><td style="${right}">${compact2(r.powPerGain)}</td><td style="${right}">${r.eta > 0 ? escapeHtml(formatDuration(r.eta)) : ""}</td><td style="${right}">${action}</td></tr>`;
    }
    return html + "</table>";
  }
  function sendUpgrade(row) {
    return new Promise((resolve) => {
      try {
        ClientLib.Net.CommunicationManager.GetInstance().SendCommand(
          "UpgradeBuilding",
          { cityid: row.cityId, posX: row.x, posY: row.y, isPaid: true },
          phe.cnc.Util.createEventDelegate(
            ClientLib.Net.CommandResult,
            null,
            (ctx, result) => resolve(Number(result) === 0)
          ),
          null,
          true
        );
        console.log(`[ST] UpgradePriority: ${row.city} - UpgradeBuilding ${row.type} (${row.x}:${row.y}) to ${row.level}`);
      } catch (err) {
        console.warn("[ST] UpgradePriority: UpgradeBuilding failed", err && err.message);
        resolve(false);
      }
    });
  }
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  var UpgradePriority = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descUpgradePriority");
    }
    constructor(config, toolbar, cli) {
      this.name = "UpgradePriority";
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.busy = false;
      this.panel = new OverviewPanel(config, {
        id: "st-upgradeprio-panel",
        prefix: "UpgradePriority",
        width: 860,
        title: () => t("upTitle"),
        read: () => readPriority(this.filters()),
        render: (d) => renderPriority(d),
        onRowClick: (id, view) => this._onClick(id, view)
      });
    }
    async start() {
      this.running = true;
      this.toolbar.register({
        id: TOOLBAR_ID10,
        icon: ICONS.upgrade,
        label: () => t("toolbarUpgradePriority"),
        onClick: () => this.panel.toggle()
      });
      this.cli.register("upgrades", (args) => this._command(args));
    }
    stop() {
      this.running = false;
      this.panel.destroy();
      this.toolbar.unregister(TOOLBAR_ID10);
      this.cli.unregister("upgrades");
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("upStatus", { tab: t(TAB_LABEL[this.tab()]) });
    }
    tab() {
      const v = String(this.config.get("upgradeprio.tab", DEFAULT_TAB));
      return TABS.includes(v) ? v : DEFAULT_TAB;
    }
    /** Persistent filters of the selected tab. */
    filters() {
      const tab = this.tab();
      return {
        tab,
        top: this.config.get(`upgradeprio.top.${tab}`, true) !== false,
        affordable: this.config.get(`upgradeprio.affordable.${tab}`, true) !== false,
        cityOn: (id) => this.config.get(`upgradeprio.city.${tab}.${id}`, true) !== false
      };
    }
    _command(args) {
      const tab = String(args[0] || "").toLowerCase();
      if (TABS.includes(tab)) {
        this.config.set("upgradeprio.tab", tab);
        if (!this.panel.isOpen()) this.panel.open();
        else this.panel.refresh();
        return;
      }
      this.panel.toggle();
    }
    _onClick(id, view) {
      const f = this.filters();
      switch (view) {
        case "tab":
          if (TABS[id]) this.config.set("upgradeprio.tab", TABS[id]);
          break;
        case "top":
          this.config.set(`upgradeprio.top.${f.tab}`, !f.top);
          break;
        case "affordable":
          this.config.set(`upgradeprio.affordable.${f.tab}`, !f.affordable);
          break;
        case "city":
          this.config.set(`upgradeprio.city.${f.tab}.${id}`, !f.cityOn(id));
          break;
        case "upgrade": {
          const row = (this.panel.data && this.panel.data.rows || []).find((r) => r.id === id);
          if (row) this.upgrade([row]);
          return;
        }
        case "upgradeall":
          this.upgrade((this.panel.data && this.panel.data.rows || []).filter((r) => r.state === STATE.AFFORDABLE));
          return;
        default:
          openBase(id);
          return;
      }
      this.panel.refresh();
    }
    /** Upgrade rows one after another; chat reports how many went through. */
    async upgrade(rows) {
      if (this.busy || !rows.length) return 0;
      this.busy = true;
      let ok = 0;
      try {
        for (let i = 0; i < rows.length; i++) {
          if (!this.running) break;
          if (await sendUpgrade(rows[i])) ok++;
          if (i < rows.length - 1) await wait(UPGRADE_GAP_MS);
        }
      } finally {
        this.busy = false;
      }
      chatMessage(`[ST] ${escapeHtml(t("upUpgraded", { ok, n: rows.length }))}`);
      await wait(AFTER_UPGRADE_MS);
      this.panel.refresh();
      return ok;
    }
  };

  // lib/chat-enrich.js
  var URL_RE = /\bhttps?:\/\/[^\s<>"'\[\]]+/gi;
  var TRAILING = /[.,;:!?)]+$/;
  var SKIP = 'a,[onclick],[id^="CHAT_SENDER_"],[data-st-cm],script,style';
  var DEFAULT_COLOR2 = "#ffff00";
  function safeUrl(text) {
    try {
      const u = new URL(text);
      return u.protocol === "http:" || u.protocol === "https:" ? u.href : null;
    } catch {
      return null;
    }
  }
  function mentionColor(value) {
    if (value === void 0 || value === null) return DEFAULT_COLOR2;
    const v = String(value).trim();
    if (v === "" || v.toLowerCase() === "none" || v.toLowerCase() === "off") return null;
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?([0-9a-f]{2})?$/i.test(v) || /^[a-z]{3,20}$/i.test(v)) return v;
    return DEFAULT_COLOR2;
  }
  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function segments(text, { name = "", linkify = true } = {}) {
    const hits = [];
    if (linkify) {
      for (const m of text.matchAll(URL_RE)) {
        const raw = m[0].replace(TRAILING, "");
        const href = safeUrl(raw);
        if (href) hits.push({ start: m.index, end: m.index + raw.length, type: "url", href });
      }
    }
    if (name) {
      const re = new RegExp(`(?<![\\w])${escapeRe(name)}(?![\\w])`, "gi");
      for (const m of text.matchAll(re)) {
        const start = m.index;
        const end = start + m[0].length;
        if (!hits.some((h) => start < h.end && end > h.start)) hits.push({ start, end, type: "mention" });
      }
    }
    if (!hits.length) return [{ type: "text", value: text }];
    hits.sort((a, b) => a.start - b.start);
    const out = [];
    let last = 0;
    for (const h of hits) {
      if (h.start > last) out.push({ type: "text", value: text.slice(last, h.start) });
      const seg = { type: h.type, value: text.slice(h.start, h.end) };
      if (h.href) seg.href = h.href;
      out.push(seg);
      last = h.end;
    }
    if (last < text.length) out.push({ type: "text", value: text.slice(last) });
    return out;
  }
  function skipped(node, root) {
    for (let el2 = node.parentElement; el2 && el2 !== root; el2 = el2.parentElement) {
      if (el2.matches && el2.matches(SKIP)) return true;
    }
    return false;
  }
  function enrich(root, { name = "", linkify = true, color = DEFAULT_COLOR2 } = {}) {
    const doc = root.ownerDocument;
    const walker = doc.createTreeWalker(
      root,
      4
      /* NodeFilter.SHOW_TEXT */
    );
    const nodes = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.nodeValue && n.nodeValue.trim() && !skipped(n, root)) nodes.push(n);
    }
    const mentionName = color ? name : "";
    let added = 0;
    for (const n of nodes) {
      const segs = segments(n.nodeValue, { name: mentionName, linkify });
      if (segs.length === 1 && segs[0].type === "text") continue;
      const frag = doc.createDocumentFragment();
      for (const s of segs) {
        if (s.type === "text") {
          frag.appendChild(doc.createTextNode(s.value));
          continue;
        }
        added++;
        if (s.type === "url") {
          const a = doc.createElement("a");
          a.href = s.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = s.value;
          a.setAttribute("data-st-cm", "url");
          a.style.cssText = "color:#4fc3f7;text-decoration:underline;cursor:pointer;";
          frag.appendChild(a);
        } else {
          const span2 = doc.createElement("span");
          span2.textContent = s.value;
          span2.setAttribute("data-st-cm", "mention");
          span2.style.cssText = `color:${color};font-weight:bold;`;
          frag.appendChild(span2);
        }
      }
      n.parentNode.replaceChild(frag, n);
    }
    return added;
  }
  function keepSelectable(root) {
    let fixed2 = 0;
    try {
      const seen = /* @__PURE__ */ new Set();
      for (const el2 of root.querySelectorAll("div[qxselectable]")) {
        const w = qx.ui.core.Widget.getWidgetByElement(el2);
        if (!w || seen.has(w) || typeof w.getSelectable !== "function") continue;
        seen.add(w);
        if (w.classname === "qx.ui.basic.Label" && !w.getSelectable()) {
          w.setSelectable(true);
          fixed2++;
        }
      }
    } catch {
    }
    return fixed2;
  }

  // lib/chat-activity.js
  var CHANNEL = { all: 1, alliance: 2, officers: 4, whisper: 8, global: 16 };
  var MARK = "data-st-cm";
  var USER_MS = 1500;
  function tabUnread(unread, flags) {
    let n = 0;
    for (const [ch, count] of Object.entries(unread)) {
      if (flags & CHANNEL.all || flags & Number(ch)) n += count;
    }
    return n;
  }
  function markRead(unread, flags) {
    for (const ch of Object.keys(unread)) {
      if (flags & CHANNEL.all || flags & Number(ch)) delete unread[ch];
    }
    return unread;
  }
  function badgeText(n) {
    return n > 99 ? "99+" : String(n);
  }
  function setText(el2, text) {
    if (el2.textContent !== text) el2.textContent = text;
  }
  function setStyle(el2, prop, value) {
    if (el2.style[prop] !== value) el2.style[prop] = value;
  }
  var ChatActivity = class {
    constructor(config) {
      this.config = config;
      this.unread = {};
      this.newCount = 0;
      this.running = false;
      this._listeners = [];
      this._badges = /* @__PURE__ */ new Map();
      this._chatButton = null;
      this._scrollBtn = null;
      this._bar = null;
      this._root = null;
      this._userAt = 0;
      this._onUser = () => {
        this._userAt = Date.now();
      };
      this._frame = 0;
    }
    _app() {
      try {
        return qx.core.Init.getApplication();
      } catch {
        return null;
      }
    }
    _chat() {
      const app = this._app();
      try {
        return app ? app.getChat() : null;
      } catch {
        return null;
      }
    }
    _widget() {
      const chat = this._chat();
      try {
        return chat && typeof chat.getChatWidget === "function" ? chat.getChatWidget() : null;
      } catch {
        return null;
      }
    }
    _tabView() {
      const w = this._widget();
      if (!w || typeof w._getChildren !== "function") return null;
      return w._getChildren().find((c) => typeof c.getSelection === "function" && typeof c.getChildren === "function") || null;
    }
    _pages() {
      const tv = this._tabView();
      return tv ? tv.getChildren().filter((p) => p.meta && typeof p.meta.flags === "number") : [];
    }
    _selected() {
      const tv = this._tabView();
      const sel = tv && tv.getSelection()[0];
      return sel && sel.meta ? sel : null;
    }
    _isOpen() {
      const chat = this._chat();
      try {
        return !!chat && chat.isVisible();
      } catch {
        return false;
      }
    }
    _following() {
      return this.config.get("chatmanager.autoScroll", true) !== false;
    }
    _badgesOn() {
      return this.config.get("chatmanager.unreadBadge", true) !== false;
    }
    _listen(obj, event, fn) {
      if (obj && typeof obj.addListener === "function") this._listeners.push([obj, obj.addListener(event, fn, this)]);
    }
    /** Hook the game's chat events; false when the chat widget is not there yet. */
    start(root) {
      const w = this._widget();
      if (!w || typeof w.addListener !== "function" || this.running) return this.running;
      this.running = true;
      this._root = root;
      if (root && typeof root.addEventListener === "function") {
        for (const ev of ["wheel", "pointerdown", "keydown"]) root.addEventListener(ev, this._onUser, true);
      }
      this._listen(w, "chatmessagein", (e) => this.onIncoming(e.getData()));
      this._listen(w, "chatmessageout", (e) => this.onShown(e.getData()));
      const chat = this._chat();
      this._listen(chat, "changeVisibility", () => {
        const s = this._selected();
        if (s && this._isOpen()) this.onShown(s.meta.flags);
        else this.refresh();
      });
      this._listen(chat, "resize", () => this._placeSoon());
      for (const page of this._pages()) {
        try {
          const sb = page.ui.scrcontent.getChildControl("scrollbar-y");
          this._listen(sb, "scroll", () => this.onScroll(page));
        } catch {
        }
      }
      if (!this._following()) this._pause(true);
      this.refresh();
      return true;
    }
    stop() {
      for (const [obj, id] of this._listeners) {
        try {
          obj.removeListenerById(id);
        } catch {
        }
      }
      this._listeners = [];
      if (this._root && typeof this._root.removeEventListener === "function") {
        for (const ev of ["wheel", "pointerdown", "keydown"]) this._root.removeEventListener(ev, this._onUser, true);
      }
      for (const el2 of [...this._badges.values(), this._scrollBtn, this._bar]) {
        if (el2 && el2.parentNode) el2.parentNode.removeChild(el2);
      }
      this._badges.clear();
      this._scrollBtn = this._bar = this._root = this._chatButton = null;
      for (const page of this._pages()) if (page.autoscroll === false) page.autoscroll = true;
      if (this._frame && typeof cancelAnimationFrame === "function") cancelAnimationFrame(this._frame);
      this._frame = 0;
      this.running = false;
      this.unread = {};
      this.newCount = 0;
    }
    /** A message came in on channel `flag`. */
    onIncoming(flag) {
      if (!this.running) return;
      const f = Number(flag) || 0;
      const sel = this._selected();
      const shown = this._isOpen() && sel && (sel.meta.flags & CHANNEL.all || sel.meta.flags & f);
      if (!shown) this.unread[f] = (this.unread[f] || 0) + 1;
      else if (sel.autoscroll === false) this.newCount++;
      this.refresh();
    }
    /** A tab was shown (switch or chat opened): its channels are read. */
    onShown(flags) {
      if (!this.running) return;
      markRead(this.unread, Number(flags) || 0);
      this.newCount = 0;
      if (!this._following()) this._pause(true);
      this.refresh();
    }
    /** The shown tab's scrollbar moved (after the game's own listener set page.autoscroll). */
    onScroll(page) {
      if (!this.running || page !== this._selected()) return;
      if (page.autoscroll === true && !this._following()) {
        if (Date.now() - this._userAt > USER_MS) {
          page.autoscroll = false;
          return;
        }
        this.config.set("chatmanager.autoScroll", true);
      }
      if (page.autoscroll === true) this.newCount = 0;
      this.refresh();
    }
    /**
     * Stop following in the shown tab (again after the game's own scrollToEnd(true) of a tab
     * switch). toEnd: a tab that is shown opens at its newest message first (VERIFIED LIVE:
     * without it a reopened, paused chat sat at its oldest line), then stays there.
     */
    _pause(toEnd = false) {
      const pause = () => {
        const p = this._selected();
        if (!p) return;
        if (toEnd) {
          try {
            p.ui.scrcontent.scrollToY(p.ui.scrcontent.getChildControl("scrollbar-y").getMaximum());
          } catch {
          }
        }
        p.autoscroll = false;
        this.refresh();
      };
      pause();
      setTimeout(pause, 0);
      if (toEnd) setTimeout(pause, 300);
    }
    /** ⬇ button / `chatmanager.autoScroll`: true = follow (and jump to the end), false = stay. */
    setFollow(on) {
      this.config.set("chatmanager.autoScroll", !!on);
      if (!this.running) return;
      if (on) {
        this.newCount = 0;
        const w = this._widget();
        try {
          w.scrollToEnd(true);
        } catch {
          const p = this._selected();
          if (p) p.autoscroll = true;
        }
      } else {
        this._pause();
      }
      this.refresh();
    }
    toggleFollow() {
      const sel = this._selected();
      const paused = sel ? sel.autoscroll === false : !this._following();
      this.setFollow(paused);
    }
    /** Draw badges and the scroll button / bar from the current state (only real changes touch the DOM). */
    refresh() {
      if (!this.running) return;
      try {
        this._renderBadges();
        this._placeScrollUi();
      } catch (err) {
        console.warn("[ST] ChatManager: chat activity failed", err && err.message);
      }
    }
    _placeSoon() {
      if (this._frame || typeof requestAnimationFrame !== "function") return;
      this._frame = requestAnimationFrame(() => {
        this._frame = 0;
        this.refresh();
      });
    }
    _findChatButton() {
      if (this._chatButton) return this._chatButton;
      const app = this._app();
      let found = null;
      const walk = (w, depth) => {
        if (!w || found || depth > 4) return;
        if (w.classname === "webfrontend.gui.chat.ChatButtonWidget") {
          found = w;
          return;
        }
        for (const k of typeof w._getChildren === "function" ? w._getChildren() : []) walk(k, depth + 1);
      };
      try {
        walk(app.getRoot(), 0);
      } catch {
      }
      this._chatButton = found;
      return found;
    }
    _renderBadges() {
      const on = this._badgesOn();
      const open = this._isOpen();
      const sel = this._selected();
      let total = 0;
      for (const n of Object.values(this.unread)) total += n;
      for (const page of this._pages()) {
        const n = on && open && page !== sel ? tabUnread(this.unread, page.meta.flags) : 0;
        try {
          this._badge(page.getButton(), n);
        } catch {
        }
      }
      this._badge(this._findChatButton(), on && !open ? total : 0);
    }
    _badge(widget, n) {
      if (!widget) return;
      let b = this._badges.get(widget);
      if (n <= 0) {
        if (b) setStyle(b, "display", "none");
        return;
      }
      const dom = widget.getContentElement && widget.getContentElement().getDomElement();
      if (!dom) return;
      if (!b) {
        b = dom.ownerDocument.createElement("div");
        b.setAttribute(MARK, "badge");
        b.style.cssText = "position:absolute;top:1px;right:1px;min-width:15px;height:15px;padding:0 3px;box-sizing:border-box;border-radius:8px;background:#e53935;color:#fff;font:bold 10px/15px Arial,sans-serif;text-align:center;z-index:30;pointer-events:none;";
        this._badges.set(widget, b);
      }
      if (b.parentNode !== dom) dom.appendChild(b);
      setText(b, badgeText(n));
      setStyle(b, "display", "block");
    }
    _makeScrollUi(doc) {
      const btn = doc.createElement("div");
      btn.setAttribute(MARK, "scroll");
      btn.textContent = "\u2B07";
      btn.style.cssText = "position:absolute;width:18px;height:18px;border-radius:9px;font:bold 12px/18px Arial,sans-serif;text-align:center;cursor:pointer;z-index:1001;user-select:none;";
      const bar = doc.createElement("div");
      bar.setAttribute(MARK, "scroll");
      bar.style.cssText = "position:absolute;height:18px;padding:0 8px;border-radius:9px;background:#f57c00;color:#fff;font:bold 11px/18px Arial,sans-serif;cursor:pointer;z-index:1001;user-select:none;white-space:nowrap;";
      for (const el2 of [btn, bar]) el2.addEventListener("pointerdown", (e) => e.stopPropagation());
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleFollow();
      });
      bar.addEventListener("click", (e) => {
        e.stopPropagation();
        this.setFollow(true);
      });
      this._scrollBtn = btn;
      this._bar = bar;
    }
    _placeScrollUi() {
      const root = this._root;
      const sel = this._selected();
      let scEl = null;
      try {
        scEl = sel.ui.scrcontent.getContentElement().getDomElement();
      } catch {
      }
      if (!root || !scEl || !this._isOpen()) {
        if (this._scrollBtn) setStyle(this._scrollBtn, "display", "none");
        if (this._bar) setStyle(this._bar, "display", "none");
        return;
      }
      if (!this._scrollBtn) this._makeScrollUi(root.ownerDocument);
      for (const el2 of [this._scrollBtn, this._bar]) if (el2.parentNode !== root) root.appendChild(el2);
      const rr = root.getBoundingClientRect();
      const sr = scEl.getBoundingClientRect();
      let sbw = 15;
      try {
        const b = sel.ui.scrcontent.getChildControl("scrollbar-y").getBounds();
        if (b) sbw = b.width;
      } catch {
      }
      const bottom = `${Math.round(Math.max(0, rr.bottom - sr.bottom) + 4)}px`;
      const right = `${Math.round(Math.max(0, rr.right - (sr.right - sbw)) + 4)}px`;
      const paused = sel.autoscroll === false;
      const btn = this._scrollBtn;
      setStyle(btn, "display", "block");
      setStyle(btn, "bottom", bottom);
      setStyle(btn, "right", right);
      setStyle(btn, "background", paused ? "#f57c00" : "rgba(0,0,0,0.45)");
      setStyle(btn, "color", paused ? "#fff" : "rgba(255,255,255,0.75)");
      const tip = paused ? t("chatScrollResume") : t("chatScrollPause");
      if (btn.title !== tip) btn.title = tip;
      const bar = this._bar;
      if (paused && this.newCount > 0) {
        setText(bar, t("chatNewMessages", { n: this.newCount }));
        setStyle(bar, "display", "block");
        setStyle(bar, "bottom", bottom);
        setStyle(bar, "left", `${Math.round(Math.max(0, sr.left - rr.left) + 6)}px`);
      } else {
        setStyle(bar, "display", "none");
      }
    }
  };

  // plugins/chat-manager.js
  var DEFAULT_HISTORY = 512;
  var MIN_HISTORY = 64;
  var MAX_HISTORY = 512;
  var STARTUP_WINDOW_MS = 3 * 60 * 1e3;
  var FIND_CHAT_MS = 2e3;
  var MIN_WIDTH = 200;
  var MAX_WIDTH_SHARE = 0.5;
  var COMPACT_SIZE = 10;
  var COMPACT_LINE_HEIGHT = 1.15;
  var HANDLE_ATTR = "data-st-cm-handle";
  var DOCK_FALLBACK = { dock_width: 122, dock_maxwidth: 624 };
  function chatWidth(value, screenWidth2) {
    if (value === void 0 || value === null) return null;
    const s = String(value).trim().toLowerCase();
    if (["", "null", "reset", "default", "none"].includes(s)) return null;
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return null;
    const max = Math.max(MIN_WIDTH, Math.floor(screenWidth2 * MAX_WIDTH_SHARE));
    return Math.min(max, Math.max(MIN_WIDTH, n));
  }
  function screenWidth() {
    return typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1920;
  }
  function historyLength(config) {
    const v = Math.round(Number(config.get("chatmanager.historyLength", DEFAULT_HISTORY)));
    if (!Number.isFinite(v)) return DEFAULT_HISTORY;
    return Math.min(MAX_HISTORY, Math.max(MIN_HISTORY, v));
  }
  function capacity(ring) {
    try {
      for (const k of Object.keys(ring)) if (Array.isArray(ring[k])) return ring[k].length;
    } catch {
    }
    return -1;
  }
  var ChatManager = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descChatManager");
    }
    constructor(config, cli = null) {
      this.name = "ChatManager";
      this.defaultEnabled = false;
      this.config = config;
      this._setWA = null;
      this._setDocked = null;
      this._customWidth = false;
      this._ownMinWidth = DOCK_FALLBACK.dock_width;
      this._dragWidth = null;
      this._handle = null;
      this._fonts = /* @__PURE__ */ new Map();
      this._compactFont = null;
      this.activity = new ChatActivity(config);
      if (cli && typeof cli.onConfigSet === "function") {
        cli.onConfigSet("chatmanager.compact", (v) => this.setCompact(v));
        cli.onConfigSet("chatmanager.width", (v) => this.setWidth(v));
        cli.onConfigSet("chatmanager.unreadBadge", (v) => this.setUnreadBadge(v));
        cli.onConfigSet("chatmanager.autoScroll", (v) => this.setAutoScroll(v));
      }
      this.running = false;
      this._oldSize = null;
      this._push = null;
      this._wrapper = null;
      this._grown = 0;
      this._observer = null;
      this._chatRoot = null;
      this._findTimer = null;
      this._pending = false;
      this._enriched = 0;
    }
    async start() {
      this.running = true;
      this.applyHistory();
      const atStartup = typeof performance === "undefined" || performance.now() < STARTUP_WINDOW_MS;
      if (atStartup && this.config.get("chatmanager.closeOnStart", false) === true) this.closeChat();
      this._startEnrich();
      chatMessage(`[ST] ${t("chatManagerEnabled", { n: historyLength(this.config) })}`);
    }
    stop() {
      this.running = false;
      const W = this._widgetClass();
      if (W && this._oldSize !== null) W.recvbufsize = this._oldSize;
      const P = this._ringProto();
      if (P && this._wrapper && P.push === this._wrapper) P.push = this._push;
      this._oldSize = this._push = this._wrapper = null;
      this._stopEnrich();
      console.log("[ST] ChatManager: stopped (chat history back to the game default for new channels)");
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return t("chatManagerStatusOff");
      return t("chatManagerStatusOn", { n: historyLength(this.config), grown: this._grown, enriched: this._enriched });
    }
    _widgetClass() {
      try {
        return webfrontend.gui.chat.ChatWidget;
      } catch {
        return null;
      }
    }
    _ringProto() {
      try {
        return webfrontend.phe.cnc.RingArray.prototype;
      } catch {
        return null;
      }
    }
    /** Set recvbufsize for new channels and grow the existing ones lazily. */
    applyHistory() {
      const W = this._widgetClass();
      if (!W || typeof W.recvbufsize !== "number") {
        console.warn("[ST] ChatManager: ChatWidget.recvbufsize not found - client changed?");
        return;
      }
      if (this._oldSize === null) this._oldSize = W.recvbufsize;
      const size = historyLength(this.config);
      W.recvbufsize = size;
      const P = this._ringProto();
      if (!P || typeof P.push !== "function" || typeof P.resize !== "function" || this._wrapper) return;
      const plugin = this;
      const original = P.push;
      const old = this._oldSize;
      this._push = original;
      this._wrapper = function() {
        try {
          if (plugin.running) {
            const target = historyLength(plugin.config);
            const cap = capacity(this);
            if (cap === old && target > cap) {
              this.resize(target);
              plugin._grown++;
            }
          }
        } catch (err) {
          console.warn("[ST] ChatManager: grow failed", err && err.message);
        }
        return original.apply(this, arguments);
      };
      P.push = this._wrapper;
      console.log(`[ST] ChatManager: chat history ${old} -> ${size}`);
    }
    // ─── Enrichment (5.48.0) ──────────────────────────────────────────
    _chatDom() {
      try {
        return qx.core.Init.getApplication().getChat().getContentElement().getDomElement();
      } catch {
        return null;
      }
    }
    _playerName() {
      try {
        return String(ClientLib.Data.MainData.GetInstance().get_Player().get_Name() || "");
      } catch {
        return "";
      }
    }
    _enrichOptions() {
      return {
        name: this._playerName(),
        linkify: this.config.get("chatmanager.linkify", true) !== false,
        color: mentionColor(this.config.get("chatmanager.mentionColor", void 0))
      };
    }
    /** Observe the chat window; every change (a new message re-renders the pane) is enriched. */
    _startEnrich() {
      const root = this._chatDom();
      if (!root || typeof MutationObserver === "undefined") {
        if (this.running && !this._findTimer) {
          this._findTimer = setTimeout(() => {
            this._findTimer = null;
            if (this.running) this._startEnrich();
          }, FIND_CHAT_MS);
        }
        return;
      }
      this._chatRoot = root;
      this._observer = new MutationObserver(() => this._schedule());
      this._startLayout();
      this.activity.start(root);
      this.enrichNow();
    }
    _stopEnrich() {
      this.activity.stop();
      this._stopLayout();
      if (this._findTimer) clearTimeout(this._findTimer);
      this._findTimer = null;
      if (this._observer) this._observer.disconnect();
      this._observer = null;
      this._chatRoot = null;
    }
    _schedule() {
      if (this._pending) return;
      this._pending = true;
      setTimeout(() => {
        this._pending = false;
        if (this.running) this.enrichNow();
      }, 0);
    }
    /** One pass: enrich + selection safety net, with our own changes not observed. */
    enrichNow() {
      const root = this._chatRoot;
      if (!root) return 0;
      let added = 0;
      if (this._observer) this._observer.disconnect();
      try {
        added = enrich(root, this._enrichOptions());
        this._enriched += added;
        if (keepSelectable(root)) console.log("[ST] ChatManager: chat text made selectable again");
        this.applyCompact();
        this._updateHandle();
        this.activity.refresh();
      } catch (err) {
        console.warn("[ST] ChatManager: enrich failed", err && err.message);
      }
      if (this._observer && this.running) this._observer.observe(root, { childList: true, subtree: true, characterData: true });
      return added;
    }
    // ─── Layout: compact mode and chat width (5.49.0) ─────────────────
    _chat() {
      try {
        return qx.core.Init.getApplication().getChat();
      } catch {
        return null;
      }
    }
    _dims() {
      try {
        return webfrontend.gui.chat.ChatWindow.dimension || DOCK_FALLBACK;
      } catch {
        return DOCK_FALLBACK;
      }
    }
    _resizeDesktop() {
      try {
        qx.core.Init.getApplication().triggerDesktopResize();
      } catch {
      }
    }
    /** Shadow the game's width calls on the chat instance, then apply width, handle and compact. */
    _startLayout() {
      const chat = this._chat();
      if (!chat || typeof chat.setWidthAvailable !== "function" || this._setWA) return;
      const plugin = this;
      const ownWA = chat.setWidthAvailable;
      const ownDocked = chat.setDocked;
      this._setWA = function() {
        const r = ownWA.apply(this, arguments);
        plugin._applyWidth();
        return r;
      };
      chat.setWidthAvailable = this._setWA;
      if (typeof ownDocked === "function") {
        this._setDocked = function() {
          const r = ownDocked.apply(this, arguments);
          plugin._applyWidth();
          plugin._updateHandle();
          return r;
        };
        chat.setDocked = this._setDocked;
      }
      this._applyWidth();
      this._updateHandle();
      this.applyCompact();
    }
    _stopLayout() {
      const chat = this._chat();
      if (chat) {
        if (this._setWA && chat.setWidthAvailable === this._setWA) delete chat.setWidthAvailable;
        if (this._setDocked && chat.setDocked === this._setDocked) delete chat.setDocked;
      }
      this._setWA = this._setDocked = null;
      if (this._handle && this._handle.parentNode) this._handle.parentNode.removeChild(this._handle);
      this._handle = null;
      this._restoreFonts();
      this._resetWidth();
    }
    /** The width we want now: while dragging the drag width, else the setting (null = game). */
    _wantedWidth() {
      if (this._dragWidth !== null) return this._dragWidth;
      return chatWidth(this.config.get("chatmanager.width", null), screenWidth());
    }
    /** Set our width on the docked chat (called after every game width call). */
    _applyWidth() {
      const chat = this._chat();
      if (!chat || !this.running || !this._setWA) return;
      try {
        if (typeof chat.getDocked === "function" && !chat.getDocked()) {
          if (this._customWidth) chat.setMinWidth(this._ownMinWidth);
          this._customWidth = false;
          return;
        }
        const w = this._wantedWidth();
        if (w === null) {
          this._resetWidth();
          return;
        }
        if (!this._customWidth) this._ownMinWidth = chat.getMinWidth();
        chat.set({ minWidth: w, maxWidth: w, width: w });
        this._customWidth = true;
      } catch (err) {
        console.warn("[ST] ChatManager: chat width failed", err && err.message);
      }
    }
    /** Back to the game's own width (as its widthAvailable apply would set it). */
    _resetWidth() {
      if (!this._customWidth) return;
      this._customWidth = false;
      const chat = this._chat();
      if (!chat) return;
      try {
        const d = this._dims();
        chat.setMinWidth(this._ownMinWidth);
        if (typeof chat.getDocked !== "function" || chat.getDocked()) {
          chat.setMaxWidth(d.dock_maxwidth);
          chat.setWidth(Math.max(d.dock_width, chat.getWidthAvailable()));
        }
      } catch (err) {
        console.warn("[ST] ChatManager: chat width reset failed", err && err.message);
      }
    }
    /** The drag handle on the chat's free (right) edge, only while docked. */
    _updateHandle() {
      const root = this._chatRoot || this._chatDom();
      const chat = this._chat();
      if (!root || !chat || !this.running) return;
      const docked = typeof chat.getDocked !== "function" || chat.getDocked();
      if (!this._handle) this._handle = this._makeHandle(root.ownerDocument);
      if (this._handle.parentNode !== root) root.appendChild(this._handle);
      this._handle.style.display = docked ? "block" : "none";
    }
    _makeHandle(doc) {
      const h = doc.createElement("div");
      h.setAttribute(HANDLE_ATTR, "1");
      h.title = t("chatWidthHandle");
      h.style.cssText = "position:absolute;top:0;right:0;width:6px;height:100%;cursor:ew-resize;z-index:1000;";
      h.addEventListener("pointerdown", (e) => this._onDragStart(e));
      h.addEventListener("dblclick", (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.setWidth(null);
      });
      h.addEventListener("mouseenter", () => {
        h.style.background = "rgba(79,195,247,0.5)";
      });
      h.addEventListener("mouseleave", () => {
        if (this._dragWidth === null) h.style.background = "";
      });
      return h;
    }
    _onDragStart(e) {
      if (e.button !== 0) return;
      const chat = this._chat();
      if (!chat) return;
      e.preventDefault();
      e.stopPropagation();
      const doc = e.target.ownerDocument;
      const win = doc.defaultView || window;
      const startX = e.clientX;
      const bounds = chat.getBounds && chat.getBounds();
      const startW = bounds ? bounds.width : chat.getWidth();
      const oldSelect = doc.body.style.userSelect;
      doc.body.style.userSelect = "none";
      this._dragWidth = chatWidth(startW, screenWidth());
      let frame = 0;
      const move = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        this._dragWidth = chatWidth(startW + (ev.clientX - startX), screenWidth());
        if (frame) return;
        frame = win.requestAnimationFrame(() => {
          frame = 0;
          this._applyWidth();
          this._resizeDesktop();
        });
      };
      const up = (ev) => {
        ev.stopPropagation();
        win.removeEventListener("pointermove", move, true);
        win.removeEventListener("pointerup", up, true);
        if (frame) win.cancelAnimationFrame(frame);
        doc.body.style.userSelect = oldSelect;
        if (this._handle) this._handle.style.background = "";
        const w = this._dragWidth;
        this._dragWidth = null;
        if (ev.clientX === startX) return;
        this.config.set("chatmanager.width", w);
        this._applyWidth();
        this._resizeDesktop();
        console.log(`[ST] ChatManager: chat width ${w}px`);
      };
      win.addEventListener("pointermove", move, true);
      win.addEventListener("pointerup", up, true);
    }
    /** `/st config set chatmanager.width <px|null>`: clamp, store, apply, confirm. */
    setWidth(value) {
      const w = chatWidth(value, screenWidth());
      this.config.set("chatmanager.width", w);
      this._applyWidth();
      this._resizeDesktop();
      chatMessage(`[ST] chatmanager.width = ${w === null ? t("chatWidthDefault") : `${w} px`}`);
    }
    /** `/st config set chatmanager.compact <true|false>`: store, apply, confirm. */
    setCompact(value) {
      const on = value === true || /^(on|yes|1)$/i.test(String(value));
      this.config.set("chatmanager.compact", on);
      this.applyCompact();
      chatMessage(`[ST] chatmanager.compact = ${on}`);
    }
    /** `/st config set chatmanager.unreadBadge <true|false>`. */
    setUnreadBadge(value) {
      const on = value !== false && !/^(off|no|0|false)$/i.test(String(value));
      this.config.set("chatmanager.unreadBadge", on);
      this.activity.refresh();
      chatMessage(`[ST] chatmanager.unreadBadge = ${on}`);
    }
    /** `/st config set chatmanager.autoScroll <true|false>` (the ⬇ button does the same). */
    setAutoScroll(value) {
      const on = value !== false && !/^(off|no|0|false)$/i.test(String(value));
      this.activity.setFollow(on);
      chatMessage(`[ST] chatmanager.autoScroll = ${on}`);
    }
    /** The chat's message Labels (rich + selectable), found through the widget tree. */
    _chatLabels() {
      const chat = this._chat();
      const out = [];
      if (!chat) return out;
      const seen = /* @__PURE__ */ new Set();
      const walk = (w) => {
        if (!w || seen.has(w)) return;
        seen.add(w);
        if (w.classname === "qx.ui.basic.Label" && w.getRich && w.getRich() && w.getSelectable && w.getSelectable()) out.push(w);
        const kids = typeof w._getChildren === "function" ? w._getChildren() : [];
        for (const k of kids) walk(k);
      };
      try {
        walk(chat);
      } catch {
      }
      return out;
    }
    _font() {
      if (this._compactFont) return this._compactFont;
      let family = ["Segoe UI", "Tahoma", "Liberation Sans", "Arial"];
      try {
        const def = qx.theme.manager.Font.getInstance().resolve("default");
        if (def && typeof def.getFamily === "function" && def.getFamily()) family = def.getFamily();
      } catch {
      }
      const f = new qx.bom.Font(COMPACT_SIZE, family);
      f.setLineHeight(COMPACT_LINE_HEIGHT);
      this._compactFont = f;
      return f;
    }
    /** Compact on: every chat Label gets the small font (once); off: own fonts back. */
    applyCompact() {
      const on = this.running && this.config.get("chatmanager.compact", false) === true;
      if (!on) {
        this._restoreFonts();
        return 0;
      }
      let n = 0;
      try {
        const font = this._font();
        for (const label of this._chatLabels()) {
          if (this._fonts.has(label)) continue;
          this._fonts.set(label, label.getFont());
          label.setFont(font);
          n++;
        }
      } catch (err) {
        console.warn("[ST] ChatManager: compact failed", err && err.message);
      }
      return n;
    }
    _restoreFonts() {
      for (const [label, font] of this._fonts) {
        try {
          if (font === null || font === void 0) label.resetFont();
          else label.setFont(font);
        } catch {
        }
      }
      this._fonts.clear();
    }
    /** Close the chat window (as MaelstromTools' "Chat closed at start"). */
    closeChat() {
      try {
        const app = qx.core.Init.getApplication();
        if (app.getChat().isVisible()) {
          app.toggleChat(false);
          if (typeof app.triggerDesktopResize === "function") app.triggerDesktopResize();
          console.log("[ST] ChatManager: chat closed at start");
          return true;
        }
      } catch (err) {
        console.warn("[ST] ChatManager: close chat failed", err && err.message);
      }
      return false;
    }
  };

  // plugins/stabs-stats.js
  var RES = { TIB: 1, CRY: 2, CREDITS: 3, RP: 6, RC_BASE: 7, RC_AIR: 8, RC_INF: 9, RC_VEH: 10 };
  var RES_KEYS = Object.values(RES);
  var DECAYING = /* @__PURE__ */ new Set([RES.TIB, RES.CRY, RES.CREDITS, RES.RP]);
  var ENEMY_KEYS = [
    "overall",
    "structure",
    "cy",
    "cc",
    "barracks",
    "factory",
    "airport",
    "df",
    "dhq",
    "support",
    "defense",
    "defenseArmored",
    "defenseNonArmored"
  ];
  var OFFENSE_KEYS = ["overall", "infantry", "vehicle", "aircraft"];
  var FRONT_KEYS = ["cy", "cc", "barracks", "factory", "airport", "df", "dhq", "support"];
  function emptyHp() {
    return { max: 0, start: 0, end: 0, rep: 0, maxFront: 0, startFront: 0, endFront: 0 };
  }
  function emptyRes() {
    const r = {};
    for (const k of RES_KEYS) r[k] = 0;
    return r;
  }
  function emptyEntity() {
    return { hp: emptyHp(), res: emptyRes() };
  }
  function emptyStats() {
    const stats = { battleDuration: 0, enemy: {}, offense: {} };
    for (const k of ENEMY_KEYS) stats.enemy[k] = emptyEntity();
    for (const k of OFFENSE_KEYS) stats.offense[k] = emptyEntity();
    return stats;
  }
  function add(entity, hp, res) {
    for (const k of ["max", "start", "end", "rep"]) entity.hp[k] += hp[k];
    for (const k of RES_KEYS) entity.res[k] += res[k];
  }
  function addFront(entity, hp) {
    entity.hp.maxFront += hp.max;
    entity.hp.startFront += hp.start;
    entity.hp.endFront += hp.end;
  }
  function battleDuration(cs, md) {
    return cs * 100 + (cs < md * 10 ? 3e3 : 0);
  }
  function repairCost(getCosts, hp, attackCounter = 0) {
    const res = emptyRes();
    let ratio;
    if (hp.start !== hp.end) {
      ratio = (hp.start - hp.end) / hp.max;
      const costs = getCosts(ratio);
      for (const c of costs || []) {
        if (!(c.Type in res)) continue;
        res[c.Type] = DECAYING.has(c.Type) ? c.Count * Math.pow(0.7, attackCounter) : c.Count;
      }
    }
    if (res[RES.RP] > 0) res[RES.RP] = Math.max(1, Math.floor(res[RES.RP] * ratio));
    return res;
  }
  function computeStats(data, env) {
    const { E } = env;
    const d = data.d;
    const stats = emptyStats();
    const enemy = stats.enemy;
    const offense = stats.offense;
    const sim = {};
    for (const e of data.e) sim[e.Key] = e.Value;
    const playerBase = d.df === E.GDI || d.df === E.NOD;
    const info = env.buildingInfo;
    const hasInfo = info.cy !== void 0;
    const costsFor = (unit, u) => (ratio) => env.repairCosts(unit, u.i, u.l, ratio);
    stats.battleDuration = battleDuration(d.cs, d.md);
    let efficiency = 0;
    let dfLevel = 1;
    for (const b of d.s) {
      const unit = env.unit(b.i);
      const hp = emptyHp();
      if (playerBase) {
        hp.max = sim[b.ci].mh;
        hp.start = sim[b.ci].h;
      } else {
        hp.max = Math.max(env.maxHealth(b.l, unit, false, d.dm), b.h * 16);
        hp.start = b.h * 16;
      }
      hp.end = sim[b.ci].h;
      const res = repairCost(costsFor(unit, b), hp);
      add(enemy.overall, hp, res);
      add(enemy.structure, hp, res);
      const kind = buildingKind(env.techName(unit), E.tech);
      if (kind) add(enemy[kind], hp, res);
      if (kind === "df") {
        efficiency = 0.7 * (hp.end / hp.max);
        dfLevel = b.l;
      }
      if (hasInfo) {
        for (const k of FRONT_KEYS) {
          const pos = info[k];
          if (pos && pos.x === b.x && pos.y < b.y) addFront(enemy[k], hp);
        }
      }
    }
    for (const u of d.d) {
      const unit = env.unit(u.i);
      const hp = emptyHp();
      hp.max = Math.max(env.maxHealth(u.l, unit, playerBase, d.dm), u.h * 16);
      hp.start = u.h * 16;
      hp.end = sim[u.ci].h;
      hp.rep = (u.h * 16 - sim[u.ci].h) * efficiency * dfLevel / Math.max(dfLevel, u.l);
      const res = repairCost(costsFor(unit, u), hp, u.ac);
      add(enemy.overall, hp, res);
      add(enemy.defense, hp, res);
      add(unit.ptt === E.ArmorNone ? enemy.defenseNonArmored : enemy.defenseArmored, hp, res);
      if (hasInfo && unit.mt === E.Structure) {
        for (const k of FRONT_KEYS) {
          const pos = info[k];
          if (pos && pos.x === u.x) addFront(enemy[k], hp);
        }
      }
    }
    env.asAttacker(() => {
      for (const u of d.a) {
        const unit = env.unit(u.i);
        const hp = emptyHp();
        hp.max = Math.max(env.maxHealth(u.l, unit, false, d.am), u.h * 16);
        hp.start = u.h * 16;
        hp.end = sim[u.ci] !== void 0 ? sim[u.ci].h : u.h * 16;
        const res = repairCost(costsFor(unit, u), hp);
        add(offense.overall, hp, res);
        const group = offenseGroup(unit.mt, E);
        if (group) add(offense[group], hp, res);
      }
    });
    return stats;
  }
  function buildingKind(techName2, tech) {
    if (techName2 === tech.cy) return "cy";
    if (techName2 === tech.cc) return "cc";
    if (techName2 === tech.barracks) return "barracks";
    if (techName2 === tech.factory) return "factory";
    if (techName2 === tech.airport) return "airport";
    if (techName2 === tech.df) return "df";
    if (techName2 === tech.dhq) return "dhq";
    if (tech.support.includes(techName2)) return "support";
    return null;
  }
  function offenseGroup(mt, E) {
    if (mt === E.Feet) return "infantry";
    if (mt === E.Wheel || mt === E.Track) return "vehicle";
    if (mt === E.Air || mt === E.Air2) return "aircraft";
    return null;
  }
  function formationKey(units, ownId) {
    const parts = units.filter((u) => u.enabled && u.h > 0).map((u) => [u.x, u.y, u.i, u.l]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2] || a[3] - b[3]).map((p) => p.join(","));
    return `${ownId}|${parts.join(";")}`;
  }
  function mergeFormation(formation, attackers) {
    for (const f of formation) {
      for (const a of attackers) {
        if (f.gs === a.gs && f.i === a.i && f.l === a.l && f.x === a.x && f.y === a.y) Object.assign(f, a);
      }
    }
    return formation;
  }
  var SimCache = class {
    constructor() {
      this.cities = {};
    }
    city(targetId) {
      if (!this.cities[targetId]) this.cities[targetId] = { data: {}, entries: {} };
      return this.cities[targetId];
    }
    /**
     * Re-validate against the current game state, then the valid entry for `key`.
     * @param {object} state — { version: target version (-1 unknown), own: null | { version, recovery, poi: {air, inf, veh} | null } }
     */
    check(targetId, key, state) {
      this._validate(targetId, key, state);
      return this.get(targetId, key);
    }
    get(targetId, key) {
      const entry = this.city(targetId).entries[key];
      return entry && entry.valid ? entry : null;
    }
    add(targetId, key, entry) {
      this.city(targetId).entries[key] = { ...entry, valid: true };
    }
    /** Entries for the target, valid or not (the panel's count). */
    count(targetId) {
      const c = this.cities[targetId];
      return c ? Object.keys(c.entries).length : 0;
    }
    clear(targetId) {
      delete this.cities[targetId];
    }
    /** All entries for the target, valid or not. */
    entries(targetId) {
      const c = this.cities[targetId];
      return c ? Object.entries(c.entries).map(([key, entry]) => ({ key, entry })) : [];
    }
    /** The preset column's pick: see bestEntry. */
    best(targetId, criteria) {
      return bestEntry(this.entries(targetId), criteria);
    }
    _validate(targetId, key, state) {
      const c = this.city(targetId);
      const invalidateAll = () => {
        for (const k in c.entries) c.entries[k].valid = false;
      };
      if (state.version !== -1 && c.data.version !== state.version) {
        c.data.version = state.version;
        invalidateAll();
      }
      const own = state.own;
      if (!own || own.version === -1) return;
      const entry = c.entries[key];
      if (entry && entry.recovery !== own.recovery) entry.valid = false;
      const poi = own.poi;
      if (poi && own.recovery === false && (c.data.air !== poi.air || c.data.inf !== poi.inf || c.data.veh !== poi.veh)) {
        c.data.air = poi.air;
        c.data.inf = poi.inf;
        c.data.veh = poi.veh;
        if (state.version !== -1) c.data.version = state.version;
        invalidateAll();
      }
    }
  };
  var MAX_DURATION_MS = 12e4;
  function hpWithFront(hp) {
    return Math.min(Math.max(hp.end + hp.endFront, 0), hp.max + hp.maxFront);
  }
  var CRITERIA = {
    /** Enemy group (cy, overall, …) left standing, its front included. */
    enemyLeft: (group) => (s) => hpWithFront(s.enemy[group].hp),
    /** The slowest of the three offense repair times. */
    offenseRepair: (s) => {
      const r = s.offense.overall.res;
      return Math.max(r[RES.RC_AIR], r[RES.RC_INF], r[RES.RC_VEH]);
    },
    /** Own units left - more is better, hence negative. */
    offenseLost: (s) => -hpWithFront(s.offense.overall.hp),
    duration: (s) => Math.min(Math.max(s.battleDuration, 0), MAX_DURATION_MS)
  };
  var PRESETS = {
    live: { id: "live", name: "live", criteria: null },
    cy: {
      id: "cy",
      name: "CY",
      criteria: [
        CRITERIA.enemyLeft("cy"),
        CRITERIA.enemyLeft("overall"),
        CRITERIA.offenseRepair,
        CRITERIA.offenseLost,
        CRITERIA.duration
      ]
    }
  };
  function compareByCriteria(a, b, criteria) {
    for (const c of criteria) {
      const d = c(a) - c(b);
      if (d) return d;
    }
    return 0;
  }
  function bestEntry(list, criteria) {
    if (!list.length) return null;
    const sorted = [...list].sort((a, b) => compareByCriteria(a.entry.stats, b.entry.stats, criteria));
    return sorted.find((x) => x.entry.valid) || sorted[0];
  }
  function formatPercent(part, whole) {
    const percent2 = part / whole * 100;
    const digits = percent2 <= 0 || percent2 >= 100 ? 0 : percent2 >= 10 ? 1 : 2;
    const rounded = Math.round(percent2 * Math.pow(10, digits)) / Math.pow(10, digits);
    return `${rounded.toFixed(digits)} %`;
  }
  function colorFromRatio(value) {
    if (!Number.isFinite(value)) return null;
    const hue = 120 * (1 - value);
    const light = 25 + Math.round((Math.max(value - 0.4, 0) * 2 + Math.max(0.4 - value, 0)) * 25);
    return `hsl(${hue}, 100%, ${light}%)`;
  }
  function battleOutcome(stats) {
    if (stats.offense.overall.hp.end <= 0) return "total-defeat";
    if (stats.enemy.overall.hp.end <= 0) return "total-victory";
    return "victory";
  }
  var ENEMY_ROWS = ["overall", "defense", "structure", "cy", "df", "cc", "barracks", "factory", "airport", "support"];
  var ALWAYS_SHOWN = /* @__PURE__ */ new Set(["overall", "structure", "cy"]);
  var REPAIR_ROWS = ["storage", "overall", "crystal", "infantry", "vehicle", "aircraft"];
  var LOOT_ROWS = ["tiberium", "crystal", "credits", "research", "total"];
  var LOOT_TYPES2 = {
    tiberium: [RES.TIB],
    crystal: [RES.CRY],
    credits: [RES.CREDITS],
    research: [RES.RP],
    total: [RES.TIB, RES.CRY, RES.CREDITS, RES.RP]
  };
  var EMPTY = { text: "-", color: null };
  function visibleEnemyRows(liveStats) {
    return ENEMY_ROWS.filter((k) => ALWAYS_SHOWN.has(k) || liveStats && liveStats.enemy[k].hp.max > 0);
  }
  function hpCell(entity) {
    const hp = entity && entity.hp;
    if (!hp || hp.max <= 0) return EMPTY;
    return { text: formatPercent(hp.end, hp.max), color: colorFromRatio(hp.end / hp.max) };
  }
  function repairCell(entity, seconds, fmt6) {
    const hp = entity && entity.hp;
    if (!hp || hp.max <= 0) return EMPTY;
    return { text: fmt6.time(seconds), color: colorFromRatio(1 - hp.end / hp.max) };
  }
  function lootCell(stats, loot, types, fmt6) {
    if (!stats || stats.enemy.overall.hp.max <= 0 || !loot) return EMPTY;
    const got = types.reduce((s, k) => s + stats.enemy.overall.res[k], 0);
    const all = types.reduce((s, k) => s + (loot[k] || 0), 0);
    return { text: fmt6.number(got), color: colorFromRatio(1 - got / all) };
  }
  function columnCells(view, fmt6) {
    const s = view && view.stats;
    const e = s ? s.enemy : null;
    const o = s ? s.offense : null;
    const rc = o ? o.overall.res : null;
    const battle = {
      outcome: s ? battleOutcome(s) : null,
      duration: { text: s && s.battleDuration > 0 ? fmt6.time(s.battleDuration / 1e3) : "-:--", color: null },
      base: { text: view && view.base ? view.base : "-", color: null },
      morale: view && view.morale ? {
        text: view.morale.text,
        color: view.morale.level === 2 ? "#ff4d4d" : view.morale.level === 1 ? "#ff9a3c" : null
      } : EMPTY
    };
    const enemy = {};
    for (const k of ENEMY_ROWS) enemy[k] = hpCell(e && e[k]);
    const has = o && o.overall.hp.max > 0;
    const repair = {
      storage: { text: view && view.storage !== null && view.storage !== void 0 ? fmt6.time(view.storage) : "-", color: null },
      // the slowest repair type: TABS' "repair points" row, the bottleneck, glows
      overall: { ...repairCell(o && o.overall, rc ? Math.max(rc[RES.RC_BASE], rc[RES.RC_AIR], rc[RES.RC_INF], rc[RES.RC_VEH]) : 0, fmt6), glow: true },
      crystal: has ? { text: fmt6.number(rc[RES.CRY]), color: colorFromRatio(1) } : EMPTY,
      infantry: repairCell(o && o.infantry, rc ? rc[RES.RC_INF] : 0, fmt6),
      vehicle: repairCell(o && o.vehicle, rc ? rc[RES.RC_VEH] : 0, fmt6),
      aircraft: repairCell(o && o.aircraft, rc ? rc[RES.RC_AIR] : 0, fmt6)
    };
    const loot = {};
    for (const k of LOOT_ROWS) loot[k] = lootCell(s, view && view.loot, LOOT_TYPES2[k], fmt6);
    return { battle, enemy, repair, loot };
  }

  // plugins/stabs-window.js
  var IMG = {
    stats: "FactionUI/icons/icn_build_slots.png",
    simulate: "FactionUI/icons/icon_attack_simulate_combat.png",
    play: "webfrontend/theme/arrows/right.png",
    back: "FactionUI/icons/icon_return.png",
    "total-defeat": "FactionUI/icons/icon_reports_total_defeat.png",
    victory: "FactionUI/icons/icon_reports_victory.png",
    "total-victory": "FactionUI/icons/icon_reports_total_victory.png",
    enemyAll: "FactionUI/icons/icon_arsnl_show_all.png",
    enemyBase: "FactionUI/icons/icon_arsnl_base_buildings.png",
    enemyDefense: "FactionUI/icons/icon_def_army_points.png",
    infantry: "FactionUI/icons/icon_arsnl_off_squad.png",
    vehicle: "FactionUI/icons/icon_arsnl_off_vehicle.png",
    aircraft: "FactionUI/icons/icon_arsnl_off_plane.png",
    rcBase: "webfrontend/ui/icons/icn_repair_points.png",
    rcOffense: "webfrontend/ui/icons/icn_repair_off_points.png",
    rcInf: "webfrontend/ui/icons/icon_res_repair_inf.png",
    rcVeh: "webfrontend/ui/icons/icon_res_repair_tnk.png",
    rcAir: "webfrontend/ui/icons/icon_res_repair_air.png",
    tiberium: "webfrontend/ui/common/icn_res_tiberium.png",
    crystal: "webfrontend/ui/common/icn_res_chrystal.png",
    credits: "webfrontend/ui/common/icn_res_dollar.png",
    research: "webfrontend/ui/common/icn_res_research_mission.png",
    transfer: "FactionUI/icons/icon_transfer_resource.png"
  };
  var WIDTH = 201;
  var ROW_HEIGHT = 18;
  var LABEL_COLUMN = 29;
  var DIM_OPACITY = 0.7;
  var SECTIONS = ["enemy", "repair", "loot"];
  function gameText(id, fallback) {
    try {
      const s = String(qx.locale.Manager.tr(id));
      return s && s !== id ? s.replace(/:\s*$/, "") : fallback;
    } catch {
      return fallback;
    }
  }
  function techName(name, fallback) {
    try {
      const tech = ClientLib.Base.Tech;
      return tech.GetTechDisplayNameFromTechId(tech.GetTechIdFromTechNameAndFaction(name, ClientLib.Base.EFactionType.GDIFaction)) || fallback;
    } catch {
      return fallback;
    }
  }
  function rowLabel(text, icon, tip) {
    const atom = new qx.ui.basic.Atom(icon ? null : text, icon || null).set({
      alignX: "center",
      alignY: "middle",
      gap: 0,
      iconPosition: "top",
      minHeight: ROW_HEIGHT,
      show: icon ? "icon" : "label",
      toolTipText: tip || text
    });
    if (icon) {
      atom.setToolTipIcon(icon);
      atom.getChildControl("icon").set({ width: 18, height: 18, scale: true, alignY: "middle" });
    }
    return atom;
  }
  function valueLabel(align) {
    return new qx.ui.basic.Label("-").set({ alignX: align, alignY: "middle", minHeight: ROW_HEIGHT });
  }
  function iconButton(icon, tip, onClick) {
    const btn = new qx.ui.form.Button(null, icon).set({
      maxHeight: 22,
      minWidth: 22,
      toolTipText: tip,
      show: "icon",
      iconPosition: "top",
      appearance: "button-addpoints"
    });
    btn.getChildControl("icon").set({ maxWidth: 16, maxHeight: 16, scale: true });
    btn.addListener("click", onClick);
    return btn;
  }
  var StatsWindow = class {
    /**
     * @param {object} opts
     * @param {object} opts.config
     * @param {Array<{id, name, description}>} opts.presets — the columns
     * @param {() => void} opts.onUserClose
     * @param {(columnId) => void} opts.onSimulate — load the column's formation and simulate
     * @param {(columnId) => void} opts.onReplay
     * @param {(columnId) => void} opts.onLoad — double click: load the column's formation
     * @param {() => void} opts.onReset
     */
    constructor(opts) {
      this.opts = opts;
      this.win = null;
      this.rows = {};
      this.columns = [];
      this.sections = {};
    }
    isOpen() {
      return !!this.win && this.win.isVisible();
    }
    open() {
      this._ensure();
      if (!this.win.isVisible()) this.win.open();
    }
    close() {
      if (this.win && this.win.isVisible()) this.win.close();
    }
    dispose() {
      if (!this.win) return;
      try {
        this.win.close();
        this.win.destroy();
      } catch {
      }
      this.win = null;
      this.columns = [];
      this.rows = {};
      this.sections = {};
    }
    _ensure() {
      if (this.win) return;
      const { config, presets } = this.opts;
      const win = new qx.ui.window.Window(t("stabsTitle"), IMG.stats).set({
        layout: new qx.ui.layout.VBox(),
        contentPadding: 4,
        contentPaddingTop: 0,
        contentPaddingBottom: 3,
        width: WIDTH,
        allowMaximize: false,
        showMaximize: false,
        allowMinimize: false,
        showMinimize: false,
        resizable: false
      });
      win.getChildControl("icon").set({ width: 20, height: 20, scale: true, alignY: "middle" });
      const x = Number(config.get("stabs.panel.x"));
      const y = Number(config.get("stabs.panel.y"));
      win.moveTo(Number.isFinite(x) ? x : 124, Number.isFinite(y) ? y : 31);
      win.addListener("move", () => {
        const b = win.getBounds();
        if (b) {
          config.set("stabs.panel.x", b.left);
          config.set("stabs.panel.y", b.top);
        }
      });
      win.getChildControl("close-button").addListener("execute", () => this.opts.onUserClose());
      this.columns = presets.map(() => ({ boxes: [], cells: {}, outcome: null }));
      win.add(this._section("battle", null, [
        ["preset", rowLabel("P", null, t("stabsPreset"))],
        ["outcome", rowLabel("O", null, gameText("tnf:combat report", t("stabsOutcome")))],
        ["duration", rowLabel("D", null, t("stabsDuration"))],
        ["base", rowLabel("B", null, gameText("tnf:base", t("stabsBase")))],
        ["morale", rowLabel("M", null, t("stabsMorale"))]
      ]));
      const T = ClientLib.Base.ETechName;
      const enemyLabels = {
        overall: rowLabel(null, IMG.enemyAll, gameText("tnf:total", t("stabsTotal"))),
        defense: rowLabel(null, IMG.enemyDefense, gameText("tnf:defense", t("stabsDefense"))),
        structure: rowLabel(null, IMG.enemyBase, gameText("tnf:base", t("stabsStructure"))),
        cy: rowLabel("CY", null, techName(T.Construction_Yard, "CY")),
        df: rowLabel("DF", null, techName(T.Defense_Facility, "DF")),
        cc: rowLabel("CC", null, techName(T.Command_Center, "CC")),
        barracks: rowLabel("B", IMG.infantry, techName(T.Barracks, "B")),
        factory: rowLabel("F", IMG.vehicle, techName(T.Factory, "F")),
        airport: rowLabel("A", IMG.aircraft, techName(T.Airport, "A")),
        support: rowLabel("S", null, gameText("tnf:support", t("stabsSupport")))
      };
      this._header(win, "enemy", gameText("tnf:combat target", t("stabsEnemy")));
      win.add(this._section("enemy", true, ENEMY_ROWS.map((k) => [k, enemyLabels[k]])));
      const repairLabels = {
        storage: rowLabel(null, IMG.rcBase, gameText("tnf:offense repair time", t("stabsRepairStorage"))),
        overall: rowLabel(null, IMG.rcOffense, gameText("tnf:repair points", t("stabsRepairPoints"))),
        crystal: rowLabel(null, IMG.crystal, gameText("tnf:crystals", t("stabsCrystal"))),
        infantry: rowLabel(null, IMG.rcInf, gameText("tnf:infantry repair title", t("stabsRepairInf"))),
        vehicle: rowLabel(null, IMG.rcVeh, gameText("tnf:vehicle repair title", t("stabsRepairVeh"))),
        aircraft: rowLabel(null, IMG.rcAir, gameText("tnf:aircraft repair title", t("stabsRepairAir")))
      };
      this._header(win, "repair", gameText("tnf:own repair cost", t("stabsRepair")));
      win.add(this._section("repair", true, REPAIR_ROWS.map((k) => [k, repairLabels[k]])));
      const lootLabels = {
        tiberium: rowLabel(null, IMG.tiberium, gameText("tnf:tiberium", t("stabsTiberium"))),
        crystal: rowLabel(null, IMG.crystal, gameText("tnf:crystals", t("stabsCrystal"))),
        credits: rowLabel(null, IMG.credits, gameText("tnf:credits", t("stabsCredits"))),
        research: rowLabel(null, IMG.research, gameText("tnf:research points", t("stabsResearch"))),
        total: rowLabel(null, IMG.transfer, t("stabsLootTotal"))
      };
      this._header(win, "loot", gameText("tnf:lootable resources:", t("stabsLoot")));
      win.add(this._section("loot", true, LOOT_ROWS.map((k) => [k, lootLabels[k]])));
      win.add(this._buttons());
      win.setShowStatusbar(true);
      const bar = win.getChildControl("statusbar").set({ paddingBottom: 6, paddingTop: 4 });
      win.add(bar);
      win.getChildControl("statusbar-text").set({ textColor: "#BBBBBB" });
      bar.add(new qx.ui.core.Spacer(), { flex: 1 });
      const reset = new qx.ui.basic.Label(t("stabsReset")).set({ textColor: "#115274" });
      reset.getContentElement().setStyle("text-decoration", "underline");
      reset.addListener("click", () => this.opts.onReset());
      bar.add(reset);
      for (const key of SECTIONS) {
        if (config.get(`stabs.section.${key}`, true) === false) this.sections[key].exclude();
      }
      this.win = win;
    }
    /** Section header over the section box; a click folds the section. */
    _header(win, key, text) {
      const header = new qx.ui.container.Composite(new qx.ui.layout.Grow()).set({ alignX: "center", alignY: "middle", zIndex: 11 });
      header.add(new qx.ui.container.Composite(new qx.ui.layout.VBox(5)).set({
        decorator: "pane-light-opaque",
        allowGrowX: true,
        allowGrowY: true
      }));
      header.add(new qx.ui.basic.Label(text).set({
        paddingLeft: 9,
        paddingBottom: 2,
        allowGrowX: true,
        allowGrowY: true,
        font: "font_size_13_bold_shadow"
      }));
      header.addListener("click", () => {
        const section = this.sections[key];
        const open = !section.isVisible();
        if (open) section.show();
        else section.exclude();
        this.opts.config.set(`stabs.section.${key}`, open);
      });
      win.add(header);
    }
    /**
     * A row of boxes: the label column, then one box per preset column.
     * @param {Array<[key, labelWidget]>} rows
     */
    _section(key, underHeader, rows) {
      const section = new qx.ui.container.Composite(new qx.ui.layout.HBox(-2)).set({
        decorator: "pane-light-plain",
        allowGrowX: true,
        marginTop: underHeader ? -18 : 0
      });
      const labels = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({
        width: LABEL_COLUMN,
        padding: 9,
        marginTop: underHeader ? 10 : 0,
        allowGrowX: true
      });
      this.rows[key] = {};
      for (const [rowKey, label] of rows) {
        labels.add(label);
        this.rows[key][rowKey] = [label];
      }
      section.add(labels, { flex: 0 });
      this.opts.presets.forEach((preset, i) => {
        const box = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({
          allowGrowX: true,
          marginTop: underHeader ? 10 : 0,
          decorator: "pane-light-opaque"
        });
        const col = this.columns[i];
        col.cells[key] = {};
        for (const [rowKey] of rows) {
          let cell;
          if (key === "battle" && rowKey === "preset") {
            cell = valueLabel("center").set({ value: preset.name, toolTipText: preset.description });
          } else if (key === "battle" && rowKey === "outcome") {
            cell = new qx.ui.basic.Atom("-", null).set({ alignX: "center", alignY: "middle", gap: 0, iconPosition: "top", minHeight: ROW_HEIGHT, show: "label" });
            cell.getChildControl("icon").set({ width: 18, height: 18, scale: true, alignY: "middle" });
          } else {
            cell = valueLabel(key === "battle" ? "center" : "right");
          }
          if (key === "repair" && rowKey === "overall") cell.getContentElement().setStyle("text-shadow", "0 0 3pt");
          box.add(cell, { flex: 1 });
          col.cells[key][rowKey] = cell;
          this.rows[key][rowKey].push(cell);
        }
        box.addListener("dblclick", () => this.opts.onLoad(preset.id));
        col.boxes.push(box);
        section.add(box, { flex: 1 });
      });
      this.sections[key] = section;
      return section;
    }
    _buttons() {
      const section = new qx.ui.container.Composite(new qx.ui.layout.HBox(-2)).set({ decorator: "pane-light-plain", allowGrowX: true });
      const labels = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({ width: LABEL_COLUMN, padding: 9, allowGrowX: true });
      labels.add(rowLabel(null, IMG.simulate, t("stabsViewSimulation")).set({ marginTop: 1, marginBottom: 5 }));
      section.add(labels, { flex: 0 });
      this.opts.presets.forEach((preset, i) => {
        const box = new qx.ui.container.Composite(new qx.ui.layout.VBox()).set({ allowGrowX: true, decorator: "pane-light-opaque" });
        const pair2 = new qx.ui.container.Composite(new qx.ui.layout.HBox()).set({ allowGrowX: true });
        pair2.add(iconButton(IMG.simulate, t("stabsLoadSimulate"), () => this.opts.onSimulate(preset.id)));
        pair2.add(iconButton(IMG.play, t("stabsViewSimulation"), () => this.opts.onReplay(preset.id)));
        box.add(pair2, { flex: 1 });
        this.columns[i].boxes.push(box);
        section.add(box, { flex: 1 });
      });
      return section;
    }
    /**
     * Fill the window.
     * @param {object} s
     * @param {Array<{cells, dim}>} s.columns — per preset, cells from columnCells()
     * @param {string[]} s.enemyRows — Defender rows to show
     * @param {boolean} s.moraleVisible
     * @param {number} s.cacheCount
     * @param {object} s.outcomeTitles — outcome key -> tooltip
     */
    update(s) {
      if (!this.win) return;
      s.columns.forEach(({ cells, dim }, i) => {
        const col = this.columns[i];
        if (!col) return;
        for (const section of ["enemy", "repair", "loot"]) {
          for (const [k, cell] of Object.entries(cells[section])) setCell(col.cells[section][k], cell);
        }
        for (const k of ["duration", "base", "morale"]) setCell(col.cells.battle[k], cells.battle[k]);
        const outcome = col.cells.battle.outcome;
        if (cells.battle.outcome) {
          outcome.set({ icon: IMG[cells.battle.outcome], toolTipIcon: IMG[cells.battle.outcome], toolTipText: s.outcomeTitles[cells.battle.outcome], show: "icon" });
        } else {
          outcome.set({ show: "label" });
          outcome.resetIcon();
          outcome.resetToolTipText();
        }
        for (const box of col.boxes) {
          box.setDecorator(dim ? "pane-light-plain" : "pane-light-opaque");
          box.setOpacity(dim ? DIM_OPACITY : 1);
        }
      });
      const shown = new Set(s.enemyRows);
      for (const k of ENEMY_ROWS) for (const w of this.rows.enemy[k]) w.setVisibility(shown.has(k) ? "visible" : "excluded");
      for (const w of this.rows.battle.morale) w.setVisibility(s.moraleVisible ? "visible" : "excluded");
      this.win.setStatus(t("stabsCacheCount", { n: s.cacheCount }));
    }
  };
  function setCell(widget, cell) {
    if (!widget || !cell) return;
    if (widget.getValue() !== cell.text) widget.setValue(cell.text);
    if (cell.color) widget.setTextColor(cell.color);
    else widget.resetTextColor();
  }

  // plugins/stabs.js
  var TOOLBAR_ID11 = "stabs";
  var SIM_LOCK_MS = 3e3;
  var TICK_MS2 = 300;
  var KEY_NUM0 = 96;
  var KEY_NUM7 = 103;
  function tabsLoaded(win = window) {
    try {
      if (typeof win.TABS !== "undefined") return true;
      return !!(win.qx && win.qx.Class && win.qx.Class.getByName && win.qx.Class.getByName("TABS"));
    } catch {
      return false;
    }
  }
  function mainData() {
    return ClientLib.Data.MainData.GetInstance();
  }
  function cities() {
    return mainData().get_Cities();
  }
  function viewMode() {
    try {
      return ClientLib.Vis.VisMain.GetInstance().get_Mode();
    } catch {
      return null;
    }
  }
  function inReplay() {
    try {
      return qx.core.Init.getApplication().getPlayArea().getViewMode() === ClientLib.Data.PlayerAreaViewMode.pavmCombatReplay;
    } catch {
      return false;
    }
  }
  function targetReady() {
    try {
      const city = cities().get_CurrentCity();
      return !!city && city.get_Version() >= 0 && ClientLib.Vis.VisMain.GetInstance().GetActiveView().get_VisAreaComplete();
    } catch {
      return false;
    }
  }
  function readFormation() {
    try {
      const c = cities();
      const own = c.get_CurrentOwnCity();
      if (!own) return null;
      const formation = own.get_CityArmyFormationsManager().GetFormationByTargetBaseId(c.get_CurrentCityId());
      const units = formation && formation.get_ArmyUnits();
      if (!units) return null;
      return units.l.map((u) => {
        const carried = u.get_IsTransportedCityEntity();
        const carrying = u.get_TransportedCityEntity();
        return {
          id: u.get_Id(),
          gid: carried ? u.get_TransporterCityEntity().get_Id() : carrying !== null ? carrying.get_Id() : 0,
          gs: carried ? 2 : carrying !== null ? 1 : 0,
          i: u.get_MdbUnitId(),
          l: u.get_CurrentLevel(),
          h: Math.ceil(u.get_Health()),
          enabled: u.get_Enabled(),
          x: u.get_CoordX(),
          y: u.get_CoordY(),
          t: carried
        };
      });
    } catch {
      return null;
    }
  }
  function cacheState(targetId, ownId) {
    const c = cities();
    const target = c.GetCity(targetId);
    const own = c.GetCity(ownId);
    let poi = null;
    try {
      const alliance = mainData().get_Alliance();
      if (alliance) poi = { air: alliance.get_POIAirBonus(), inf: alliance.get_POIInfantryBonus(), veh: alliance.get_POIVehicleBonus() };
    } catch {
    }
    return {
      version: target ? target.get_Version() : -1,
      own: own ? { version: own.get_Version(), recovery: own.get_hasRecovery(), poi } : null
    };
  }
  function enums() {
    const B = ClientLib.Base;
    const T = B.ETechName;
    return {
      GDI: B.EFactionType.GDIFaction,
      NOD: B.EFactionType.NODFaction,
      Offense: B.EPlacementType.Offense,
      Feet: B.EUnitMovementType.Feet,
      Wheel: B.EUnitMovementType.Wheel,
      Track: B.EUnitMovementType.Track,
      Air: B.EUnitMovementType.Air,
      Air2: B.EUnitMovementType.Air2,
      Structure: B.EUnitMovementType.Structure,
      ArmorNone: B.EArmorType.NONE,
      tech: {
        cy: T.Construction_Yard,
        cc: T.Command_Center,
        barracks: T.Barracks,
        factory: T.Factory,
        airport: T.Airport,
        df: T.Defense_Facility,
        dhq: T.Defense_HQ,
        support: [T.Support_Air, T.Support_Ion, T.Support_Art]
      }
    };
  }
  function buildingInfo(targetId) {
    const city = cities().GetCity(targetId);
    if (!city) return {};
    const bd = city.get_CityBuildingsData();
    const T = ClientLib.Base.ETechName;
    const unique = (name) => bd.GetUniqueBuildingByTechName(name);
    const pos = (b) => b ? { x: b.get_CoordX(), y: b.get_CoordY() } : null;
    return {
      cy: pos(unique(T.Construction_Yard) || bd.GetBuildingByMDBId(ClientLib.Base.ETech.FOR_Fortress_ConstructionYard)),
      cc: pos(unique(T.Command_Center)),
      barracks: pos(unique(T.Barracks)),
      factory: pos(unique(T.Factory)),
      airport: pos(unique(T.Airport)),
      df: pos(unique(T.Defense_Facility)),
      dhq: pos(unique(T.Defense_HQ)),
      support: pos(unique(T.Support_Air) || unique(T.Support_Art) || unique(T.Support_Ion))
    };
  }
  function clientEnv(data) {
    const E = enums();
    const util = ClientLib.API.Util;
    const resMain = ClientLib.Res.ResMain.GetInstance();
    const hpOverride = ClientLib.Base.EUnitModuleType.HitpointOverride;
    const ownCosts = typeof util.GetOwnUnitRepairCosts === "function";
    return {
      E,
      unit: (mdbId) => resMain.GetUnit_Obj(mdbId),
      maxHealth(level2, unit, bonus, modules) {
        const mod = (unit.m || []).find((m) => m.t === hpOverride);
        const u = mod && (modules || []).indexOf(mod.i) !== -1 ? Object.assign({}, unit, { lp: mod.h }) : unit;
        return Math.floor(util.GetUnitMaxHealthByLevel(level2, u, bonus)) * 16;
      },
      techName: (unit) => parseInt(ClientLib.Base.Tech.GetTechNameFromTechId(unit.tl, unit.f), 10),
      repairCosts(unit, mdbId, level2, ratio) {
        if (unit.pt !== E.Offense || !ownCosts) {
          return cities().get_CurrentCity() !== null ? util.GetUnitRepairCosts(level2, mdbId, ratio) : null;
        }
        return util.GetOwnUnitRepairCosts(level2, mdbId, ratio);
      },
      buildingInfo: buildingInfo(data.d.di),
      asAttacker(fn) {
        if (ownCosts) return fn();
        const c = cities();
        c.set_CurrentCityId(data.d.ai);
        try {
          fn();
        } finally {
          c.set_CurrentCityId(data.d.di);
        }
      }
    };
  }
  function timespan(seconds) {
    try {
      return webfrontend.phe.cnc.Util.getTimespanString(seconds);
    } catch {
      return `${Math.round(seconds)} s`;
    }
  }
  function compact3(n) {
    try {
      return webfrontend.phe.cnc.gui.util.Numbers.formatNumbersCompact(n);
    } catch {
      return String(Math.round(n));
    }
  }
  function lootFromCurrentCity() {
    try {
      const list = ClientLib.API.Battleground.GetInstance().GetLootFromCurrentCity();
      if (list === null) return null;
      const loot = {};
      for (const r of list) loot[r.Type] = r.Count;
      return loot;
    } catch {
      return null;
    }
  }
  function morale(cityId, ownId) {
    const c = cities();
    const target = c.GetCity(cityId);
    const own = c.GetCity(ownId);
    if (!target || !own) return null;
    const sign = ClientLib.Base.Util.GetMoralSignType(own.get_LvlOffense(), target.get_LvlBase());
    let center = null;
    try {
      center = mainData().get_EndGame().GetCenter().get_CombatId();
    } catch {
    }
    if (mainData().get_Server().get_CombatUseMoral() && target.IsNPC() && target.get_Id() !== center && (sign.k === 1 || sign.k === 2)) {
      return { text: `~${100 - sign.v}%`, level: sign.k, value: sign.v };
    }
    return { text: "100%", level: 0, value: 0 };
  }
  var Stabs = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descStabs");
    }
    constructor(config, toolbar) {
      this.name = "STABS";
      this.defaultEnabled = false;
      this.parked = true;
      this.config = config;
      this.toolbar = toolbar;
      this.running = false;
      this.tabsActive = false;
      this.cache = new SimCache();
      this._events = [];
      this._timer = null;
      this._button = null;
      this._win = null;
      this._backButton = null;
      this._replayTarget = null;
      this._lock = false;
      this._lockUntil = 0;
      this._lockTimer = null;
      this._request = false;
      this._formationSig = null;
      this._shown = null;
      this._columns = {};
      this._dirty = true;
      this._onKeyDown = (e) => this._hotkey(e);
    }
    async start() {
      this.running = true;
      this.tabsActive = false;
      if (tabsLoaded()) {
        this._goIdle();
        return;
      }
      if (!this.parked) {
        this.toolbar.register({
          id: TOOLBAR_ID11,
          icon: ICONS.sim,
          label: () => t("toolbarStabs"),
          onClick: () => this.togglePanel()
        });
      }
      this._attach(ClientLib.Vis.VisMain.GetInstance(), "ViewModeChange", ClientLib.Vis.ViewModeChange, this._onViewChanged);
      this._attach(cities(), "CurrentChange", ClientLib.Data.CurrentCityChange, this._onCityChange);
      this._onViewChanged(null, viewMode());
    }
    stop() {
      this.running = false;
      this._teardown();
      this.cache = new SimCache();
    }
    /** One-line status for `/st status`. */
    statusText() {
      if (!this.running) return "/st plugin enable stabs";
      if (this.tabsActive) return t("stabsStatusTabs");
      return t("stabsStatus", { n: this._cacheCount() });
    }
    /**
     * /st status: "inactive — TABS detected" instead of "on" while TABS runs.
     * Checked live: TABS may load after STABS started.
     */
    statusState() {
      if (!this.running) return null;
      if (!this.tabsActive && tabsLoaded()) this._goIdle();
      return this.tabsActive ? t("stabsInactiveTabs") : null;
    }
    // ── Lifecycle ──
    /** TABS runs here: drop everything and stay idle. */
    _goIdle() {
      if (!this.tabsActive) chatMessage(`[ST] ${t("stabsTabsDetected")}`);
      this.tabsActive = true;
      this._teardown();
      console.log("[ST] STABS: TABS is loaded - staying inactive");
    }
    _teardown() {
      for (const ev of this._events) {
        try {
          webfrontend.phe.cnc.Util.detachNetEvent(ev.source, ev.name, ev.type, this, ev.cb);
        } catch {
        }
      }
      this._events = [];
      this._stopTimer();
      clearTimeout(this._lockTimer);
      this._lockTimer = null;
      this._lock = false;
      this._request = false;
      document.removeEventListener("keydown", this._onKeyDown);
      this.toolbar.unregister(TOOLBAR_ID11);
      if (this._button) {
        try {
          const parent = this._button.getLayoutParent();
          if (parent) parent.remove(this._button);
          this._button.dispose();
        } catch {
        }
        this._button = null;
      }
      if (this._win) this._win.dispose();
      this._win = null;
      if (this._backButton) {
        try {
          const parent = this._backButton.getLayoutParent();
          if (parent) parent.remove(this._backButton);
          this._backButton.dispose();
        } catch {
        }
        this._backButton = null;
      }
      this._shown = null;
      this._columns = {};
    }
    _attach(source, name, type, cb) {
      webfrontend.phe.cnc.Util.attachNetEvent(source, name, type, this, cb);
      this._events.push({ source, name, type, cb });
    }
    _onViewChanged(oldMode, newMode) {
      const V = ClientLib.Vis.Mode;
      if (newMode === V.CombatSetup) {
        this._ensureButton();
        if (this._button) this._button.show();
        document.addEventListener("keydown", this._onKeyDown);
        this._formationSig = null;
      } else if (oldMode === V.CombatSetup) {
        if (this._button) this._button.hide();
        document.removeEventListener("keydown", this._onKeyDown);
      }
      if ((newMode === V.CombatSetup || newMode === V.Battleground) && this.config.get("stabs.panel.open", true) && !inReplay() && !this.isPanelOpen()) {
        this.openPanel();
      }
      if (newMode !== V.CombatSetup && newMode !== V.Battleground && newMode !== V.City) this.closePanel();
      this._syncTimer();
    }
    _onCityChange(oldId, newId) {
      if (cities().GetCity(newId) === null) this._shown = null;
      this._dirty = true;
    }
    /** The tick runs while the attack setup or the panel is open. */
    _syncTimer() {
      const needed = viewMode() === ClientLib.Vis.Mode.CombatSetup || this.isPanelOpen();
      if (needed && !this._timer) {
        this._timer = setInterval(() => this._tick(), TICK_MS2);
        this._tick();
      } else if (!needed) {
        this._stopTimer();
      }
    }
    _stopTimer() {
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
    }
    _tick() {
      if (tabsLoaded()) {
        this._goIdle();
        return;
      }
      try {
        if (viewMode() === ClientLib.Vis.Mode.CombatSetup) this._watchFormation();
        this._updateButton();
        if (this.isPanelOpen()) this._render();
      } catch (e) {
        console.warn("[ST] STABS: tick failed", e);
      }
    }
    /** A formation change (move, enable/disable) marks the panel dirty and, with auto simulate, simulates. */
    _watchFormation() {
      if (!targetReady()) return;
      const formation = readFormation();
      const sig = formation ? `${cities().get_CurrentCityId()}#${JSON.stringify(formation.map((u) => [u.id, u.x, u.y, u.enabled, u.h]))}` : null;
      if (sig === this._formationSig) return;
      this._formationSig = sig;
      this._dirty = true;
      if (formation && formation.length && this.config.get("stabs.autoSimulate", true) && !this._cachedEntry(formation)) {
        this.simulate();
      }
    }
    _hotkey(e) {
      const el2 = e.target;
      if (el2 && (el2.tagName === "INPUT" || el2.tagName === "TEXTAREA" || el2.isContentEditable)) return;
      if (e.keyCode === KEY_NUM0) this._onSimulateClick();
      else if (e.keyCode === KEY_NUM7) this.togglePanel();
    }
    // ── Simulation ──
    _cachedEntry(formation) {
      const c = cities();
      const ownId = c.get_CurrentOwnCityId();
      const targetId = c.get_CurrentCityId();
      if (!formation || ownId === null || targetId === null) return null;
      return this.cache.check(targetId, formationKey(formation, ownId), cacheState(targetId, ownId));
    }
    _onSimulateClick() {
      if (this._cachedEntry(readFormation())) {
        this.openPanel();
        return;
      }
      this.simulate();
    }
    /** Simulate the current formation; during the 3 s lock it runs once the lock ends. */
    simulate() {
      if (this._lock) {
        this._request = true;
        return;
      }
      const c = cities();
      const own = c.get_CurrentOwnCity();
      const target = c.get_CurrentCity();
      if (!own || !target || target.CheckInvokeBattle(own, true) !== ClientLib.Data.EAttackBaseResult.OK) return;
      const formation = readFormation();
      if (!formation) return;
      this._lock = true;
      this._lockUntil = 0;
      this._restartLock();
      const units = formation.filter((u) => u.enabled && u.h > 0).map((u) => ({ i: u.id, x: u.x, y: u.y }));
      ClientLib.Net.CommunicationManager.GetInstance().SendSimpleCommand("SimulateBattle", {
        battleSetup: { d: target.get_Id(), a: own.get_Id(), u: units, s: 0 }
      }, webfrontend.phe.cnc.Util.createEventDelegate(ClientLib.Net.CommandResult, this, (ctx, result) => {
        this._restartLock();
        this._lockUntil = Date.now() + SIM_LOCK_MS;
        this._onResult(result, formation);
      }), null);
    }
    _restartLock() {
      clearTimeout(this._lockTimer);
      this._lockTimer = setTimeout(() => this._unlock(), SIM_LOCK_MS);
    }
    _unlock() {
      this._lockTimer = null;
      this._lock = false;
      this._lockUntil = 0;
      if (this._request && this.running && !this.tabsActive) {
        this._request = false;
        this.simulate();
      }
    }
    _onResult(data, formation) {
      if (!this.running || this.tabsActive || !data || cities().get_CurrentCity() === null) return;
      try {
        const d = data.d;
        const merged = mergeFormation(formation, d.a);
        const key = formationKey(merged, d.ai);
        this.cache.check(d.di, key, cacheState(d.di, d.ai));
        const stats = computeStats(data, clientEnv(data));
        const own = cities().GetCity(d.ai);
        this.cache.add(d.di, key, {
          stats,
          formation: merged,
          combat: d,
          ownId: d.ai,
          cityId: d.di,
          recovery: own ? own.get_hasRecovery() : void 0
        });
        this._dirty = true;
      } catch (e) {
        console.error("[ST] STABS: simulation result not readable", e);
      }
    }
    _cacheCount() {
      try {
        return this.cache.count(cities().get_CurrentCityId());
      } catch {
        return 0;
      }
    }
    // ── Simulate button (attack setup bar) ──
    _ensureButton() {
      if (this._button) return;
      try {
        const hud = qx.core.Init.getApplication().getPlayArea().getHUD();
        const swap = hud.getUIItem(ClientLib.Data.Missions.PATH.WDG_COMBATSWAPVIEW);
        const btn = new webfrontend.ui.SoundButton(null, IMG.simulate).set({
          toolTipText: t("stabsSimulate"),
          width: 44,
          height: 44,
          allowGrowX: false,
          allowGrowY: false,
          appearance: "button-baseviews",
          marginRight: 6
        });
        btn.addListener("click", () => this._onSimulateClick());
        swap.getLayoutParent().addAfter(btn, swap);
        this._button = btn;
      } catch (e) {
        console.warn("[ST] STABS: Simulate button not placed", e && e.message);
      }
    }
    /** Enabled unless locked or empty; a cached formation is always clickable. Counts down after a result. */
    _updateButton() {
      const btn = this._button;
      if (!btn) return;
      const formation = readFormation();
      const cached = formation ? !!this._cachedEntry(formation) : false;
      btn.setEnabled(!!formation && (cached || !this._lock && formation.length > 0));
      const left = this._lockUntil - Date.now();
      if (!cached && formation && formation.length && this._lock && left > 0) {
        btn.setLabel((left / 1e3).toFixed(1));
        btn.setShow("label");
      } else {
        btn.setShow("icon");
      }
    }
    // ── Statistics window ──
    isPanelOpen() {
      return !!this._win && this._win.isOpen();
    }
    togglePanel() {
      if (this.isPanelOpen()) {
        this.config.set("stabs.panel.open", false);
        this.closePanel();
      } else {
        this.config.set("stabs.panel.open", true);
        this.openPanel();
      }
    }
    openPanel() {
      if (this.tabsActive) return;
      this._ensureWindow();
      if (!this._win) return;
      this._win.open();
      this._dirty = true;
      this._render();
      this._syncTimer();
    }
    /** Closing forgets the shown results (TABS resets its columns on close). */
    closePanel() {
      if (this._win) this._win.close();
      this._shown = null;
      this._columns = {};
      this._syncTimer();
    }
    _ensureWindow() {
      if (this._win) return;
      try {
        this._win = new StatsWindow({
          config: this.config,
          presets: [PRESETS.live, PRESETS.cy].map((p) => ({
            id: p.id,
            name: p.id === "live" ? t("stabsPresetLive") : p.name,
            description: t(p.id === "live" ? "stabsPresetLiveDesc" : "stabsPresetCyDesc")
          })),
          onUserClose: () => {
            this.config.set("stabs.panel.open", false);
            this._shown = null;
            this._columns = {};
            this._syncTimer();
          },
          onSimulate: (id) => this._simulateColumn(id),
          onReplay: (id) => this._replayColumn(id),
          onLoad: (id) => this._loadColumn(id),
          onReset: () => {
            const targetId = cities().get_CurrentCityId();
            if (targetId) this.cache.clear(targetId);
            this._shown = null;
            this._columns = {};
            this._dirty = true;
            this._render();
          }
        });
      } catch (e) {
        console.warn("[ST] STABS: statistics window not built", e && e.message);
        this._win = null;
      }
    }
    /** The live column: the cached result of the current formation, else the last one (dimmed). */
    _refreshShown() {
      if (!targetReady()) return false;
      const c = cities();
      const formation = readFormation();
      if (formation) {
        const ownId = c.get_CurrentOwnCityId();
        const key = formationKey(formation, ownId);
        const entry = this.cache.check(c.get_CurrentCityId(), key, cacheState(c.get_CurrentCityId(), ownId));
        if (entry) this._shown = { key, entry };
      }
      return !!this._shown && !!formation && this._shown.key === formationKey(formation, this._shown.entry.ownId);
    }
    /** Key of the current formation, or null. */
    _currentKey() {
      const formation = readFormation();
      if (!formation) return null;
      return formationKey(formation, cities().get_CurrentOwnCityId());
    }
    _render() {
      if (!this._win || !this._win.isOpen()) return;
      if (this._dirty) {
        this._dirty = false;
        this._refreshShown();
        this._columns = { live: this._shown };
        if (targetReady()) {
          const best = this.cache.best(cities().get_CurrentCityId(), PRESETS.cy.criteria);
          if (best) this._columns.cy = best;
        }
      }
      const current = targetReady() ? this._currentKey() : null;
      const loot = lootFromCurrentCity();
      const fmt6 = { time: timespan, number: compact3 };
      const columns3 = ["live", "cy"].map((id) => {
        const shown = this._columns[id] || null;
        const view = shown ? this._columnView(shown.entry, loot) : null;
        return { cells: columnCells(view, fmt6), dim: !!shown && shown.key !== current, view };
      });
      this._win.update({
        columns: columns3,
        enemyRows: visibleEnemyRows(columns3[0].view && columns3[0].view.stats),
        moraleVisible: columns3.some((c) => c.view && c.view.morale && c.view.morale.text !== "100%"),
        cacheCount: this._cacheCount(),
        outcomeTitles: { "total-defeat": t("stabsTotalDefeat"), "total-victory": t("stabsTotalVictory"), victory: t("stabsVictory") }
      });
    }
    /** What one column needs from the client, for a cache entry. */
    _columnView(entry, loot) {
      const view = { stats: entry.stats, loot, base: "", morale: null, storage: null };
      const own = cities().GetCity(entry.ownId);
      if (own) {
        view.base = own.get_Name();
        const rc = Math.min(own.GetResourceCount(RES.RC_INF), own.GetResourceCount(RES.RC_VEH), own.GetResourceCount(RES.RC_AIR));
        try {
          view.storage = mainData().get_Time().GetTimeSpan(rc);
        } catch {
          view.storage = null;
        }
      }
      try {
        view.morale = morale(entry.cityId, entry.ownId);
      } catch {
        view.morale = null;
      }
      return view;
    }
    // ── Column buttons ──
    _columnEntry(id) {
      const shown = this._columns[id];
      return shown ? shown.entry : null;
    }
    /** Double click: put the column's formation in the attack setup. */
    _loadColumn(id) {
      const entry = this._columnEntry(id);
      if (entry) applyFormation(entry);
      this._dirty = true;
    }
    /** ⊕: load the column's formation and simulate it (the current one when the column is empty). */
    _simulateColumn(id) {
      const entry = this._columnEntry(id);
      if (entry) applyFormation(entry);
      this._dirty = true;
      this.simulate();
    }
    /** ▶: view the column's battle; the back button returns to the attack setup. */
    _replayColumn(id) {
      const entry = this._columnEntry(id);
      if (!entry || !entry.combat) return;
      try {
        this._replayTarget = entry.cityId;
        this._ensureBackButton();
        if (this._win) this._win.close();
        startReplay(entry.cityId, entry.combat);
      } catch (e) {
        console.warn("[ST] STABS: replay failed", e && e.message);
      }
    }
    /** A back button on the game's replay overlay (that overlay belongs to the reports and has none for a simulation). */
    _ensureBackButton() {
      if (this._backButton) return;
      const overlay = qx.core.Init.getApplication().getReportReplayOverlay();
      const btn = new qx.ui.form.Button().set({
        width: 48,
        height: 48,
        icon: IMG.back,
        appearance: "button-friendlist-scroll",
        toolTipText: t("stabsReplayBack")
      });
      btn.addListener("click", () => this._backToSetup());
      overlay.add(btn, { top: 11, left: 346 });
      this._backButton = btn;
    }
    _backToSetup() {
      try {
        const area = qx.core.Init.getApplication().getPlayArea();
        const target = this._replayTarget || cities().get_CurrentCityId();
        area.setView(ClientLib.Data.PlayerAreaViewMode.pavmCombatSetupDefense, target, 0, 0);
        ClientLib.Vis.VisMain.GetInstance().get_CombatSetup().SetPosition(0, area.getHUD().getCombatSetupOffset(ClientLib.Vis.CombatSetup.CombatSetupViewMode.Defense));
      } catch (e) {
        console.warn("[ST] STABS: back to the attack setup failed", e && e.message);
      }
    }
  };
  function applyFormation(entry) {
    const c = cities();
    if (c.get_CurrentOwnCityId() !== entry.ownId) c.set_CurrentOwnCityId(entry.ownId);
    const own = c.GetCity(entry.ownId);
    const formation = own && own.get_CityArmyFormationsManager().GetFormationByTargetBaseId(entry.cityId);
    const list = formation && formation.get_ArmyUnits();
    if (!list) return false;
    const byId = (id) => list.l.find((u) => u.get_Id() === id) || null;
    const carried = [];
    for (const f of entry.formation) {
      if (f.gs === 2) {
        carried.push(f);
        continue;
      }
      const unit = byId(f.id);
      if (!unit) continue;
      unit.set_Enabled(f.enabled);
      const inTheWay = formation.GetUnitByCoord(f.x, f.y);
      if (inTheWay && inTheWay !== unit && ClientLib.Base.Unit.CanBeTransported(inTheWay.get_UnitGameData_Obj(), unit.get_UnitGameData_Obj())) {
        inTheWay.MoveBattleUnit(unit.get_CoordX(), unit.get_CoordY());
      }
      unit.MoveBattleUnit(f.x, f.y);
    }
    for (const f of carried) {
      const unit = byId(f.id);
      const carrier = formation.GetUnitByCoord(f.x, f.y);
      if (unit && carrier && carrier.get_Enabled()) unit.set_Enabled(true);
    }
    return true;
  }
  function startReplay(cityId, combat) {
    qx.core.Init.getApplication().getPlayArea().setView(ClientLib.Data.PlayerAreaViewMode.pavmCombatReplay, cityId, 0, 0);
    const battleground = ClientLib.Vis.VisMain.GetInstance().get_Battleground();
    battleground.Init();
    battleground.LoadCombatDirect(combat);
    setTimeout(() => {
      battleground.RestartReplay();
      battleground.set_ReplaySpeed(1);
    }, 0);
  }

  // plugins/ghozt-watch.js
  var PANEL_ID13 = "st-ghoztwatch-panel";
  var TOOLBAR_ID12 = "ghoztwatch";
  var CMD = "ghoztwatch";
  var PANEL_WIDTH7 = 560;
  var DEFAULT_POSITION6 = { x: 140, y: 56 };
  var POLL_MS2 = 5 * 60 * 1e3;
  var GAP_MS = 500;
  var TIMEOUT_MS = 5e3;
  var MAX_PLAYERS = 20;
  var MAX_HISTORY2 = 100;
  var ACTIVE_MS = 15 * 60 * 1e3;
  var RECENT_MS2 = 60 * 60 * 1e3;
  var EVENT_TYPES = ["active", "inactive", "base_count", "attack", "alliance_change", "name_change", "defense_changed", "unit_upgrade"];
  var EVENT_KEY = {
    active: "gwEvActive",
    inactive: "gwEvInactive",
    base_count: "gwEvBaseCount",
    attack: "gwEvAttack",
    alliance_change: "gwEvAllianceChange",
    name_change: "gwEvNameChange",
    defense_changed: "gwEvDefenseChanged",
    unit_upgrade: "gwEvUnitUpgrade"
  };
  var FACTION = { 1: "GDI", 2: "NOD" };
  var STATUS_ICON = { green: "\u{1F7E2}", yellow: "\u{1F7E1}", grey: "\u26AB" };
  function newRecord(playerId, now) {
    return {
      playerId,
      name: "",
      alliance: "",
      allianceId: 0,
      faction: 0,
      rank: 0,
      points: null,
      bd: 0,
      bde: 0,
      baseCount: 0,
      bases: [],
      state: null,
      lastActive: null,
      lastPoll: null,
      addedAt: now,
      defense: null,
      // phase 2: last defense scan
      history: []
    };
  }
  function pushEvent(rec, event) {
    if (!EVENT_TYPES.includes(event.event)) return;
    rec.history.push(event);
    if (rec.history.length > MAX_HISTORY2) rec.history.splice(0, rec.history.length - MAX_HISTORY2);
  }
  function applyInfo(rec, info, now) {
    const events = [];
    const ev = (event, detail) => events.push({ ts: now, event, detail });
    const bases = Array.isArray(info.c) ? info.c.map((c) => ({ i: c.i, n: String(c.n || ""), p: Number(c.p) || 0, x: c.x, y: c.y })) : [];
    const points = Number(info.p) || 0;
    const bd = Number(info.bd) || 0;
    const bde = Number(info.bde) || 0;
    const name = String(info.n || rec.name || "");
    const allianceId = Number(info.a) || 0;
    const alliance = String(info.an || "");
    if (rec.points !== null) {
      if (rec.name && name !== rec.name) ev("name_change", `${rec.name} \u2192 ${name}`);
      if (allianceId !== rec.allianceId) ev("alliance_change", `${rec.alliance || "-"} \u2192 ${alliance || "-"}`);
      if (bases.length !== rec.baseCount) ev("base_count", `${rec.baseCount} \u2192 ${bases.length}${baseDiff(rec.bases, bases)}`);
      const pvp = bd - bde - (rec.bd - rec.bde);
      const pve = bde - rec.bde;
      if (pvp > 0 || pve > 0) ev("attack", [pvp > 0 && `PvP +${pvp}`, pve > 0 && `PvE +${pve}`].filter(Boolean).join(" \xB7 "));
      if (points > rec.points) {
        rec.lastActive = now;
        if (rec.state !== "active") {
          rec.state = "active";
          ev("active", `+${compact2(points - rec.points)}`);
        }
      } else if (rec.state === "active" && rec.lastActive !== null && now - rec.lastActive >= RECENT_MS2) {
        rec.state = "inactive";
        ev("inactive", "");
      }
    }
    Object.assign(rec, {
      name,
      allianceId,
      alliance,
      points,
      bd,
      bde,
      bases,
      baseCount: bases.length,
      faction: Number(info.f) || 0,
      rank: Number(info.r) || 0,
      lastPoll: now
    });
    for (const e of events) pushEvent(rec, e);
    return events;
  }
  function baseDiff(before, after) {
    const had = new Set(before.map((b) => b.i));
    const has = new Set(after.map((b) => b.i));
    const parts = [
      ...after.filter((b) => !had.has(b.i)).map((b) => `+${b.n}`),
      ...before.filter((b) => !has.has(b.i)).map((b) => `-${b.n}`)
    ];
    return parts.length ? ` (${parts.join(", ")})` : "";
  }
  function statusOf(rec, now) {
    if (rec.lastActive === null) return "grey";
    const age = now - rec.lastActive;
    if (age < ACTIVE_MS) return "green";
    if (age < RECENT_MS2) return "yellow";
    return "grey";
  }
  function eventText(e) {
    return t(EVENT_KEY[e.event] || "gwEvActive", { detail: e.detail || "" });
  }
  function relativeTime2(ms, now) {
    if (ms === null || ms === void 0) return t("gwNever");
    const min = Math.floor(Math.max(0, now - ms) / 6e4);
    if (min < 1) return t("gwAgoNow");
    if (min < 60) return t("gwAgoMin", { n: min });
    if (min < 48 * 60) return t("gwAgoHour", { n: Math.floor(min / 60) });
    return t("gwAgoDay", { n: Math.floor(min / 1440) });
  }
  function serverCommand(command, params) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => resolve(null), TIMEOUT_MS);
      try {
        ClientLib.Net.CommunicationManager.GetInstance().SendSimpleCommand(
          command,
          params,
          webfrontend.phe.cnc.Util.createEventDelegate(ClientLib.Net.CommandResult, null, (ctx, data) => {
            clearTimeout(timer);
            resolve(data && typeof data === "object" ? data : null);
          }),
          null
        );
      } catch (e) {
        clearTimeout(timer);
        console.warn(`[ST] GhoztWatch: ${command} failed`, e && e.message);
        resolve(null);
      }
    });
  }
  var fetchById = (id) => serverCommand("GetPublicPlayerInfo", { id });
  var fetchByName = (name) => serverCommand("GetPublicPlayerInfoByName", { name });
  var say3 = (msg) => chatMessage(`[GW] \u{1F50D} ${msg}`);
  var sleep5 = (ms) => new Promise((r) => setTimeout(r, ms));
  var GhoztWatch = class {
    /** Short description for `/st help`. */
    get description() {
      return t("descGhoztWatch");
    }
    constructor(config, toolbar, cli) {
      this.name = "GhoztWatch";
      this.defaultEnabled = false;
      this.config = config;
      this.toolbar = toolbar;
      this.cli = cli;
      this.running = false;
      this.gapMs = GAP_MS;
      this.players = [];
      this._key = null;
      this._timer = null;
      this._polling = false;
      this._panel = null;
      this._title = null;
      this._content = null;
      this._expanded = /* @__PURE__ */ new Set();
      this._onKeyDown = (e) => {
        if (e.key === "Escape") this.close();
      };
    }
    async start() {
      this.running = true;
      this._load();
      this.toolbar.register({
        id: TOOLBAR_ID12,
        icon: ICONS.eye,
        label: () => t("toolbarGhoztWatch"),
        onClick: () => this.toggle()
      });
      this.cli.register(CMD, (args) => this.command(args));
      this._timer = setInterval(() => this.poll(), POLL_MS2);
      if (this.players.length) this.poll();
    }
    stop() {
      this.running = false;
      if (this._timer) clearInterval(this._timer);
      this._timer = null;
      this.close();
      this.toolbar.unregister(TOOLBAR_ID12);
      this.cli.unregister(CMD);
      if (this._panel) this._panel.remove();
      this._panel = null;
    }
    /** One-line status for `/st status`. */
    statusText() {
      return t("gwStatus", { n: this.players.length, max: MAX_PLAYERS });
    }
    // ── storage ──
    _storageKey() {
      if (this._key) return this._key;
      try {
        const world = ClientLib.Data.MainData.GetInstance().get_Server().get_WorldId();
        if (world) this._key = `st-ghoztwatch-${world}`;
      } catch {
      }
      return this._key;
    }
    _load() {
      const key = this._storageKey();
      this.players = [];
      if (!key) return;
      try {
        const data = JSON.parse(localStorage.getItem(key) || "null");
        if (data && Array.isArray(data.players)) this.players = data.players.slice(0, MAX_PLAYERS);
      } catch (e) {
        console.warn("[ST] GhoztWatch: stored list unreadable", e && e.message);
      }
    }
    _save() {
      const key = this._storageKey();
      if (!key) return;
      try {
        localStorage.setItem(key, JSON.stringify({ v: 1, players: this.players }));
      } catch (e) {
        console.warn("[ST] GhoztWatch: save failed", e && e.message);
      }
    }
    // ── commands ──
    async command(args) {
      const [action, ...rest] = args || [];
      const name = rest.join(" ").trim();
      switch ((action || "").toLowerCase()) {
        case "":
          return this.toggle();
        case "add":
          return name ? this.add(name) : say3(escapeHtml(t("gwUsage")));
        case "remove":
          return name ? this.remove(name) : say3(escapeHtml(t("gwUsage")));
        case "list":
          return this.list();
        case "clear":
          return this.clear();
        default:
          return say3(escapeHtml(t("gwUsage")));
      }
    }
    _find(name) {
      const n = String(name).toLowerCase();
      return this.players.find((p) => p.name.toLowerCase() === n || String(p.playerId) === n) || null;
    }
    async add(name) {
      if (this._find(name)) return say3(escapeHtml(t("gwAlready", { name })));
      if (this.players.length >= MAX_PLAYERS) return say3(escapeHtml(t("gwFull", { max: MAX_PLAYERS })));
      const info = await fetchByName(name);
      if (!info || !info.i) return say3(escapeHtml(t("gwNotFound", { name })));
      if (this.players.some((p) => p.playerId === info.i)) return say3(escapeHtml(t("gwAlready", { name: info.n || name })));
      if (this.players.length >= MAX_PLAYERS) return say3(escapeHtml(t("gwFull", { max: MAX_PLAYERS })));
      const rec = newRecord(info.i, Date.now());
      applyInfo(rec, info, Date.now());
      this.players.push(rec);
      this._save();
      say3(escapeHtml(t("gwAdded", {
        name: rec.name,
        alliance: rec.alliance || "-",
        bases: rec.baseCount,
        points: compact2(rec.points),
        n: this.players.length,
        max: MAX_PLAYERS
      })));
      this._renderIfOpen();
    }
    remove(name) {
      const rec = this._find(name);
      if (!rec) return say3(escapeHtml(t("gwNotWatched", { name })));
      this.players = this.players.filter((p) => p !== rec);
      this._expanded.delete(rec.playerId);
      this._save();
      say3(escapeHtml(t("gwRemoved", { name: rec.name })));
      this._renderIfOpen();
    }
    list() {
      if (!this.players.length) return say3(escapeHtml(t("gwListEmpty")));
      const now = Date.now();
      say3(escapeHtml(t("gwListHeader", { n: this.players.length, max: MAX_PLAYERS })));
      for (const p of this.players) {
        const last = p.history[p.history.length - 1];
        chatMessage(`[GW] ${STATUS_ICON[statusOf(p, now)]} ${escapeHtml(p.name)} [${escapeHtml(p.alliance || "-")}] \xB7 ${escapeHtml(compact2(p.points))} \xB7 ${escapeHtml(t("gwBasesN", { n: p.baseCount }))} \xB7 ${escapeHtml(relativeTime2(p.lastActive, now))}` + (last ? ` \xB7 ${escapeHtml(eventText(last))}` : ""));
      }
    }
    clear() {
      const n = this.players.length;
      this.players = [];
      this._expanded.clear();
      this._save();
      say3(escapeHtml(t("gwCleared", { n })));
      this._renderIfOpen();
    }
    // ── polling ──
    /** Ask every watched player once, one after the other; alert on each new event. */
    async poll() {
      if (this._polling || !this.running) return;
      this._polling = true;
      try {
        for (const rec of [...this.players]) {
          if (!this.running) break;
          const info = await fetchById(rec.playerId);
          if (!this.players.includes(rec)) continue;
          if (info && info.i === rec.playerId) {
            for (const e of applyInfo(rec, info, Date.now())) say3(`${escapeHtml(rec.name)}: ${escapeHtml(eventText(e))}`);
          }
          if (this.gapMs) await sleep5(this.gapMs);
        }
        this._save();
      } finally {
        this._polling = false;
      }
      this._renderIfOpen();
    }
    // ── panel ──
    isOpen() {
      return !!this._panel && this._panel.style.display !== "none";
    }
    toggle() {
      if (this.isOpen()) this.close();
      else this.open();
    }
    open() {
      this._ensurePanel();
      this._panel.style.display = "block";
      document.addEventListener("keydown", this._onKeyDown);
      this._render();
    }
    close() {
      if (!this._panel) return;
      document.removeEventListener("keydown", this._onKeyDown);
      this._panel.style.display = "none";
    }
    _renderIfOpen() {
      if (this.isOpen()) this._render();
    }
    _render() {
      this._title.innerHTML = `<b style="color:#fff;">\u{1F441} GhoztWatch</b> <span style="color:#aaa;">(${this.players.length}/${MAX_PLAYERS})</span>` + (this._polling ? ` <span style="color:#777;font-size:11px;">\xB7 ${escapeHtml(t("gwPolling"))}</span>` : "");
      this._content.innerHTML = renderTable4(this.players, Date.now(), this._expanded);
      this._content.querySelectorAll("tr[data-pid]").forEach((tr2) => {
        tr2.addEventListener("click", () => {
          const pid = Number(tr2.dataset.pid);
          if (this._expanded.has(pid)) this._expanded.delete(pid);
          else this._expanded.add(pid);
          this._render();
        });
      });
      this._content.querySelectorAll("[data-remove]").forEach((el2) => {
        el2.addEventListener("click", (e) => {
          e.stopPropagation();
          const rec = this.players.find((p) => p.playerId === Number(el2.dataset.remove));
          if (rec) this.remove(rec.name);
        });
      });
    }
    _ensurePanel() {
      if (this._panel && document.body.contains(this._panel)) return;
      const pos = clampPosition(
        loadPosition(this.config, "GhoztWatch", DEFAULT_POSITION6),
        { w: PANEL_WIDTH7, h: 40 },
        { w: window.innerWidth, h: window.innerHeight }
      );
      const panel = document.createElement("div");
      panel.id = PANEL_ID13;
      panel.style.cssText = `
            display: none; position: fixed; left: ${pos.x}px; top: ${pos.y}px; z-index: 10000;
            width: ${PANEL_WIDTH7}px; max-width: calc(100vw - 16px); box-sizing: border-box;
            background: rgba(20, 20, 20, 0.92); color: #ddd; border: 1px solid #444; border-radius: 4px;
            font-family: 'Segoe UI', Tahoma, sans-serif; font-size: 12px; pointer-events: auto;`;
      const header = document.createElement("div");
      header.style.cssText = "display:flex;align-items:baseline;gap:8px;padding:8px 10px 6px;cursor:move;user-select:none;border-bottom:1px solid #333;";
      const title = document.createElement("div");
      title.style.cssText = "flex:1;min-width:0;";
      const button = (text, tip, fn) => {
        const b = document.createElement("div");
        b.textContent = text;
        b.title = tip;
        b.style.cssText = "cursor:pointer;color:#999;font-size:14px;line-height:1;";
        b.addEventListener("mousedown", (e) => e.stopPropagation());
        b.addEventListener("click", fn);
        b.addEventListener("mouseenter", () => {
          b.style.color = "#fff";
        });
        b.addEventListener("mouseleave", () => {
          b.style.color = "#999";
        });
        return b;
      };
      header.append(
        title,
        button("\u21BB", t("gwRefresh"), () => {
          this.poll();
          this._render();
        }),
        button("\u2715", t("close"), () => this.close())
      );
      const content = document.createElement("div");
      content.style.cssText = "max-height:60vh;overflow-y:auto;padding:4px 10px 8px;";
      panel.append(header, content);
      document.body.appendChild(panel);
      makeDraggable(panel, header, { config: this.config, prefix: "GhoztWatch" });
      this._panel = panel;
      this._title = title;
      this._content = content;
    }
  };
  function renderTable4(players, now, expanded = /* @__PURE__ */ new Set()) {
    if (!players.length) {
      return `<div style="color:#999;padding:12px 0;text-align:center;">${escapeHtml(t("gwEmpty"))}</div>`;
    }
    const th = "padding:3px 4px;text-align:left;font-weight:normal;color:#999;border-bottom:1px solid #444;white-space:nowrap;";
    const td = "padding:3px 4px;vertical-align:top;";
    const cols = ["gwColPlayer", "gwColPoints", "gwColBases", "gwColStatus", "gwColEvents", "gwColDefense"];
    let html = '<table style="width:100%;border-collapse:collapse;"><tr>' + cols.map((k) => `<th style="${th}">${escapeHtml(t(k))}</th>`).join("") + `<th style="${th}"></th></tr>`;
    for (const p of players) {
      const status = statusOf(p, now);
      const recent = p.history.slice(-3).reverse().map((e) => `<div style="color:#bbb;">${escapeHtml(eventText(e))} <span style="color:#666;">${escapeHtml(relativeTime2(e.ts, now))}</span></div>`).join("");
      html += `<tr data-pid="${p.playerId}" title="${escapeHtml(t("gwExpandHint"))}" style="cursor:pointer;border-bottom:1px solid #2a2a2a;"><td style="${td}"><div style="color:#e0e0e0;">${escapeHtml(p.name)}</div><div style="color:#888;font-size:11px;">${escapeHtml(p.alliance || "-")}${FACTION[p.faction] ? ` \xB7 ${FACTION[p.faction]}` : ""}${p.rank ? ` \xB7 #${p.rank}` : ""}</div></td><td style="${td}white-space:nowrap;">${escapeHtml(compact2(p.points))}</td><td style="${td}">${p.baseCount}</td><td style="${td}white-space:nowrap;">${STATUS_ICON[status]} <span style="color:#888;">${escapeHtml(relativeTime2(p.lastActive, now))}</span></td><td style="${td}font-size:11px;">${recent || '<span style="color:#666;">-</span>'}</td><td style="${td}color:#666;">${p.defense ? "" : "-"}</td><td style="${td}"><span data-remove="${p.playerId}" title="${escapeHtml(t("gwRemoveHint"))}" style="color:#777;cursor:pointer;">\u2715</span></td></tr>`;
      if (expanded.has(p.playerId)) {
        const rows = p.history.slice().reverse().map((e) => {
          const when = new Date(e.ts).toLocaleString([], { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
          return `<div><span style="color:#777;">${escapeHtml(when)}</span> ${escapeHtml(eventText(e))}</div>`;
        }).join("");
        html += `<tr><td colspan="7" style="${td}padding-left:14px;background:#1b1b1b;font-size:11px;max-height:200px;">` + (rows || `<span style="color:#777;">${escapeHtml(t("gwHistoryEmpty"))}</span>`) + "</td></tr>";
      }
    }
    return html + "</table>";
  }

  // lib/main.js
  var ST_VERSION = "5.59.3";
  async function startup() {
    console.log(`[ST] Shockr TA Tools v${ST_VERSION} loading...`);
    const pheGlobal = globalizePhe();
    const ready = await waitForGame({ maxAttempts: 200, intervalMs: 100 });
    if (!ready) {
      console.error("[ST] Game client did not load in time \u2014 aborting.");
      return;
    }
    const config = new Config("st-config");
    initI18n(config);
    const patchResults = applyPatches(PATCHES);
    const pheState = await Promise.race([pheGlobal, new Promise((r) => setTimeout(() => r(false), 1e3))]);
    if (pheState === false) patchResults.push({ name: "phe", ok: false, failed: [] });
    const failed = patchResults.filter((r) => !r.ok);
    if (failed.length > 0) {
      const names2 = failed.map((r) => r.failed?.length ? `${r.name} (${r.failed.join(", ")})` : r.name).join(", ");
      console.warn(`[ST] Patch failures: ${names2}`);
      chatMessage(`[ST] ${t("patchFailed", { names: names2 })}`);
    }
    const cli = new Cli(config);
    const idle = new IdleDetect();
    const online = new OnlineStateWatch();
    const api = new ApiClient(config);
    api.setSendGate(() => online.isPaused);
    online.on("resume", () => api.resumeQueue());
    online.start();
    let pluginPanel = null;
    const toolbar = new Toolbar(config, {
      onConfig: () => cli.openConfigMenu(),
      onPlugins: () => pluginPanel && pluginPanel.toggle()
    });
    const attackTracker = new AttackTracker(config, api, cli);
    const watchList = new WatchList(config, cli, api);
    const targetWatcher = new TargetWatcher(config, api);
    const campTracker = new CampTracker(config, cli, api);
    campTracker.onTargetGone = () => attackTracker.pollSoon();
    attackTracker.onUnclaimed = (claim) => watchList.notifyDefeated(claim);
    const plugins = [
      campTracker,
      new KillInfo(config, cli),
      new PlayerStatus(config, cli),
      new LayoutScanner(config, cli, api, idle, online),
      new AllianceScanner(config, cli, api, idle, online),
      new RepairGuard(config),
      new AutoRepair(config),
      new AutoCollect(config),
      new UpgradeCalc(config, toolbar),
      targetWatcher,
      attackTracker,
      watchList,
      new BaseInfo(config),
      new AttackRange(config),
      new MapLabels(config, api, { targetWatcher, attackTracker }),
      new TunnelInfo(config),
      new FormationSaver(config, cli),
      new Wavy(config),
      new PoiAnalyser(config),
      new SectorHud(config),
      new MovableMenu(config),
      new TransferAll(config),
      new LootSummary(config),
      new ChatHelper(config),
      new PvpAlert(config),
      new TargetBoard(config, api, toolbar, cli),
      new MarkerNav(config, toolbar, cli),
      new TunnelPoiAnalyzer(config, toolbar, cli),
      new SpamBlock(config, toolbar, cli),
      new ProductionOverview(config, toolbar, cli),
      new ResourceOverview(config, toolbar, cli),
      new ArmyOverview(config, toolbar, cli),
      new McvTimer(config, cli, api),
      new SupportCalibrate(config, cli),
      new BaseStatus(config, toolbar, cli),
      new UpgradePriority(config, toolbar, cli),
      new ChatManager(config, cli),
      new MissionHider(config),
      new Stabs(config, toolbar),
      new GhoztWatch(config, toolbar, cli)
    ];
    config.pinChangedDefaults(plugins, { TargetWatcher: false });
    const manager = new PluginManager(config, plugins, chatMessage);
    manager.resolveConflicts();
    for (const plugin of plugins) {
      if (!manager.isEnabled(plugin)) {
        console.log(`[ST] ${plugin.name}: disabled`);
        continue;
      }
      if (await manager.start(plugin)) console.log(`[ST] ${plugin.name}: started`);
    }
    plugins.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    pluginPanel = new PluginPanel(manager, () => toolbar.anchorRect());
    const unknownPlugin = () => chatMessage(`[ST] ${t("unknownPlugin", { names: manager.offered().map((p) => p.name).join(", ") })}`);
    cli.register("plugin", async (args) => {
      const [action, name] = args;
      if (action === "list") {
        for (const p of plugins) {
          chatMessage(`[ST] ${kebab(p.name)}: ${t(p.running ? "pluginEnabled" : "pluginDisabled")}`);
        }
        return;
      }
      if (action !== "enable" && action !== "disable") {
        chatMessage(`[ST] ${escapeHtml(t("pluginUsage"))}`);
        return;
      }
      const plugin = manager.find(name);
      if (!plugin) {
        unknownPlugin();
        return;
      }
      await manager.setEnabled(plugin, action === "enable");
      pluginPanel.render();
    });
    cli.register("menu", (args) => {
      const [action, name] = args;
      if (action !== "add" && action !== "remove") {
        chatMessage(`[ST] ${escapeHtml(t("menuUsage"))}`);
        return;
      }
      const plugin = manager.find(name);
      if (!plugin || plugin.parked) {
        unknownPlugin();
        return;
      }
      manager.setInMenu(plugin, action === "add");
      chatMessage(`[ST] ${t(action === "add" ? "menuAdded" : "menuRemoved", { name: plugin.name })}`);
      pluginPanel.render();
    });
    cli.register("status", () => {
      chatMessage(`[ST] ${t("statusHeader", { version: ST_VERSION })}`);
      for (const p of plugins) {
        const state = typeof p.statusState === "function" && p.statusState() || t(p.running ? "pluginEnabled" : "pluginDisabled");
        const extra = typeof p.statusText === "function" ? ` \u2014 ${p.statusText()}` : "";
        chatMessage(`[ST] ${p.name}: ${state}${extra}`);
      }
      const reg = { player: "registerStatusOn", shared: "registerStatusShared", none: "registerStatusOff" };
      chatMessage(`[ST] ${t(reg[api.registration])}`);
      const pause = { paused: "scannerPausePaused", active: "scannerPauseActive", unknown: "scannerPauseUnknown", stopped: "scannerPauseStopped" };
      chatMessage(`[ST] ${t(pause[online.describe()])}`);
    });
    const registerPanel = new RegisterPanel(async (code, replace, url) => {
      const result = await withServerUrl(config, url, () => api.enroll(code, replace));
      if (result.ok) chatMessage(`[ST] ${t("registerSuccessChat")}`);
      return result;
    }, {
      onRestore: async (key, url) => {
        const result = await withServerUrl(config, url, () => api.restoreKey(key));
        if (result.ok) chatMessage(`[ST] ${t("registerRestoredChat")}`);
        return result;
      },
      getExport: () => exportConfig(config.data),
      // 5.57.0: api.url not set -> the popup asks for it, with the default filled in
      askServerUrl: () => config.get("api.url", "") ? "" : DEFAULT_API_URL
    });
    cli.register("register", () => registerPanel.open());
    cli.onConfigSet("api.url", (value) => {
      setApiUrl(config, api, value, chatMessage);
    });
    cli.register("version", () => {
      chatMessage(`[ST] ${t("versionLine", { version: ST_VERSION })}`);
    });
    const helpPanel = new HelpPanel();
    cli.register("help", () => {
      if (config.get("help.popup", true)) {
        helpPanel.toggle(buildHelpPanel(ST_VERSION, plugins, cli.commands));
      } else {
        helpPanel.hide();
        chatMessage(buildHelp(ST_VERSION, plugins, cli.commands));
      }
    });
    toolbar.register({
      id: "help",
      icon: ICONS.help,
      label: () => t("toolbarHelp"),
      onClick: () => helpPanel.toggle(buildHelpPanel(ST_VERSION, plugins, cli.commands))
    });
    toolbar.start();
    cli.start();
    idle.start();
    fixUnload();
    chatMessage(`[ST] ${t("loaded", { version: ST_VERSION, active: plugins.filter((p) => p.running).length, total: plugins.length })}`);
    console.log(`[ST] v${ST_VERSION} ready`);
    if (config.configLost) chatMessage(`[ST] ${t("configLost")}`);
    const updatePanel = new UpdatePanel();
    new UpdateNotifier({
      config,
      current: ownVersion(ST_VERSION),
      getUrl: () => api._url,
      onNewVersion: (version) => {
        const link = `<a href="${escapeHtml(DOWNLOAD_URL)}" target="_blank" rel="noopener" style="color:#ffb74d;text-decoration:underline;cursor:pointer;">${escapeHtml(t("updateClickHere"))}</a>`;
        chatMessage(`[ST] ${escapeHtml(t("updateAvailable", { version })).replace("{link}", () => link)}`);
      },
      onPending: (version) => toolbar.setNotice(version && t("updateDot", { version })),
      onImportant: ({ version, changes }) => updatePanel.show({ version, changes: changesFor(changes, getLanguage()), url: DOWNLOAD_URL }),
      onUpdated: (version) => {
        const line = WHATS_NEW && (WHATS_NEW[getLanguage()] || WHATS_NEW.en);
        chatMessage(`[ST] ${escapeHtml(t(line ? "updateDone" : "updateDoneShort", { version, line }))}`);
      }
    }).start();
  }
  function chatMessage(msg) {
    try {
      const chat = qx.core.Init.getApplication().getChat().getChatWidget();
      chat.showMessage(
        `<font color="lightblue">${msg}</font>`,
        webfrontend.gui.chat.ChatWidget.sender.system,
        31
      );
    } catch (e) {
      console.warn("[ST] Chat not available:", msg);
    }
  }
  startup().catch((err) => console.error("[ST] Fatal:", err));
  return __toCommonJS(main_exports);
})();
}

// Shockr TA Tools - Copyright (C) 2026 Ghozt [SoO]
// SPDX-License-Identifier: GPL-3.0-or-later
// Free software under the GNU General Public License v3 or later; see LICENSE. No warranty.
/**
 * bootstrap.js — userscript-manager side of Shockr TA Tools (5.25.0).
 *
 * Not an ES module: build.js pastes this file as-is into the .user.js, after
 * `function __stBundle() { ...whole bundle... }`, and calls stBootstrap(__stBundle).
 *
 * With @grant GM_getValue/GM_setValue the manager runs the script in a sandbox,
 * where ClientLib, qx and the game objects are not reachable. So the bundle is
 * injected into the page as a <script> and talks to this side via window events
 * (see lib/config.js): it asks for the mirrored config ('st-gm-request') while
 * it loads, gets it back synchronously ('st-gm-config'), and reports every
 * config change ('st-config-changed'), which is written to GM storage. GM
 * storage is shared by all game hosts (cncappXX), localStorage is not.
 *
 * 5.56.0: GM_info is not reachable in the page either, so the running script's
 * version goes in as the bundle's argument: __stInfo = {version} (lib/update-check.js).
 */
function stBootstrap(bundle) {
    const GM_KEY = 'st-config';
    const hasGm = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';

    function readGm() {
        try {
            const v = GM_getValue(GM_KEY, {});
            return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
        } catch (e) {
            console.warn('[ST] GM config read failed:', e);
            return {};
        }
    }

    let requested = false;
    if (hasGm) {
        window.addEventListener('st-gm-request', () => {
            requested = true;
            window.dispatchEvent(new CustomEvent('st-gm-config', {
                detail: JSON.stringify({ config: readGm() }),
            }));
        });

        window.addEventListener('st-config-changed', (e) => {
            let change;
            try {
                change = JSON.parse(e.detail);
            } catch {
                return;
            }
            if (!change || typeof change.key !== 'string' || !change.key) return;
            // Read fresh each time: another tab (other host) may have written since
            const cfg = readGm();
            if ('value' in change) cfg[change.key] = change.value;
            else delete cfg[change.key];
            try {
                GM_setValue(GM_KEY, cfg);
            } catch (err) {
                console.warn('[ST] GM config write failed:', err);
            }
        });
    } else {
        console.warn('[ST] GM storage not available — config is not mirrored across game hosts');
    }

    // Synchronous: an inline script runs during appendChild, before the next line
    const script = document.createElement('script');
    let version = '';
    try {
        version = String(GM_info.script.version || '');
    } catch { /* no GM_info: the bundle uses its built-in version */ }
    script.textContent = '(' + bundle.toString() + ')(' + JSON.stringify({ version }) + ');';
    (document.head || document.documentElement).appendChild(script);
    script.remove();

    if (hasGm && !requested) {
        console.error('[ST] Bundle did not start in the page (script injection blocked?)');
    }
}

stBootstrap(__stBundle);
})();

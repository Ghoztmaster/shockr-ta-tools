# Roadmap — Shockr TA Tools

Status of the rebuild. Background, architecture and the data format are in [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md).

Legend: ✅ done · 🟡 mostly done · ⬜ open · 🔲 not started

---

## Nog gepland / Noch geplant / Still planned

Stand 2026-12-28 (v5.55.0), gecontroleerd tegen code en changelog.

### 🇳🇱 Nederlands

- ✅ MapLabels: spelersnamen onder het camp-label — klaar in v5.34.0 (labels zelf sinds v5.14.0)
- ✅ Alliance scanner auto-pause — klaar in v5.8.0, aangevuld in v5.12.1 (verzendwachtrij) en v5.13.0 (status wordt zelf ververst)
- 🟡 AutoCollect: `CanCollectResources`-getter op de huidige client — deels: plugin klaar in v5.38.0, getter nog niet live geverifieerd

### 🇩🇪 Deutsch

- ✅ MapLabels: Spielernamen unter dem Camp-Label — fertig in v5.34.0 (Labels selbst seit v5.14.0)
- ✅ Allianz-Scanner Auto-Pause — fertig in v5.8.0, ergänzt in v5.12.1 (Sendewarteschlange) und v5.13.0 (Status wird selbst aktualisiert)
- 🟡 AutoCollect: `CanCollectResources`-Getter im aktuellen Client — teilweise: Plugin fertig in v5.38.0, Getter noch nicht live geprüft

### 🇬🇧 English

- ✅ MapLabels: player names below the camp label — done in v5.34.0 (the labels themselves since v5.14.0)
- ✅ Alliance scanner auto-pause — done in v5.8.0, extended in v5.12.1 (send queue) and v5.13.0 (refreshes the status itself)
- 🟡 AutoCollect: `CanCollectResources` getter on the current client — partly: plugin done in v5.38.0, getter not yet verified live

---

## Fase 0 — Repo setup ✅

- [x] `Ghoztmaster/shockr-ta-tools` aangemaakt op GitHub
- [x] README.md met wat het doet, installatie, credits (Shockr, NetquiK, Ghozt)
- [x] LICENSE
- [x] `legacy/` als referentie voor de v4.5.3.6 bundel
- [x] `.gitignore`, `package.json`, esbuild config

## Fase 1 — Clean-room herschrijving lokale features 🟡

Doel: werkend script zonder server-dependency.

### 1a — Fundament ✅

- [x] `game-ready.js` — wacht op ClientLib + qooxdoo + player data
- [x] `clientlib-patch.js` — fingerprint-scan patcher met fallback (`$CampType`, `$Id`, `$Level`, `$OffenseUnits`, `$DefenseUnits`, `$PlayerId`, `$AllianceId`, `$Poll`)
- [x] `config.js` — localStorage-based, per-plugin settings
- [x] `cli.js` — `/st` chat-commando's (help, config, plugin enable/disable)
- [x] `idle-detect.js` — 20 min inactiviteit-detectie
- [x] `city-util.js` — main city, objecten in range, distance, waitForCity
- [x] `packer.js` — base62, layout- en unit-packers
- [x] `build.js` — esbuild bundel naar `dist/shockr-ta-tools.user.js`

### 1b — Plugins ✅

- [x] `camp-tracker.js` — markers op de wereldkaart + chat-alerts bij nieuwe spawns
- [x] `kill-info.js` — plunder panel via `/st plunder`, toont per-unit breakdown en totalen voor geselecteerde FG base (pure GAMEDATA-berekening)
- [x] `player-status.js` — alliance-bases kleuren op online-status

> De battle-view tooltip uit v4.x is vervallen: die tooltip wordt op canvas gerenderd en is niet via de DOM aan te vullen.

### 1c — Opschoning ✅

- [x] `BugFixer.fixOnUnload()` — alleen de qooxdoo handler patchen, niet globale `addEventListener`
- [x] Alle shockr.dev API-calls verwijderd
- [x] `@match` URL gevalideerd tegen huidige game-client
- [x] Error handling: chat-melding bij patch-failures

### 1d — Tests & release 🟡

- [x] Handmatige in-game tests
- [x] v5.0.0 tag
- [x] Repo public
- [x] Installatie-instructie ([INSTALL.md](INSTALL.md))
- [ ] Unit tests (patcher, packers, config)

## Fase 2 — Scanner-backend ✅

Backend live op `packetlab.nl/shockr/`.

- [x] `POST /api/alliance/scan` — API key auth, validatie, JSONL-opslag per world
- [x] `GET /api/alliance/bases` — lijst + filters
- [x] `GET /api/alliance/base/{cityId}` — detail + scan-history
- [x] Rate limiting, CORS beperkt tot game-domein, gehard container

## Fase 3 — Alliance-website ✅

Alliance website live.

- [x] Base-lijst — sorteerbaar, filterbaar, kleurcodering op leeftijd
- [x] Base-detail — 9×16 raster, defense/offense units met levels en posities, scan-history
- [x] Alliance-overzicht

## Fase 4 — Script scanner-integratie 🟡

- [x] `layout-scanner.js` — FG base scanning werkt
- [x] `alliance-scanner.js` — alliance-bases scannen, automatisch of via `/st scanalliance` (v5.1.0)
- [ ] `plugins/scan-button.js` — "Bekijk online" knop op wereldkaart (toekomstig, als er behoefte aan is)
- [x] Config — `api.url` / `api.key` via `/st config set`
- [x] Consent — scanner pas actief na expliciete opt-in
- [x] Chat-feedback bij scans
- [x] Error handling bij gefaalde POST
- [x] Pacing — respecteert server rate limits

## Fase 5 — Documentatie & release ✅

- [x] README.md
- [x] CHANGELOG.md
- [x] CONTRIBUTING.md
- [x] ALLIANCE_GUIDE
- [x] v5.1.0 release

## Fase 6 — Nieuwe plugins 🟡

### 6a — Repair Guard ✅

- [x] `plugins/repair-guard.js` — blokkeert de "Repair All"-functies van de client, per unit repareren blijft werken (v5.2.0)
- [x] Toggle via `/st plugin enable/disable repair-guard`
- Doel: voorkom per ongeluk volledig reppen van units (crystal besparen op FA-werelden)
- Puur client-side, geen server nodig
- Inspiratie: Leo's script (alliance-intern)

### 6b — Upgrade Calculator ✅

- [x] `plugins/upgrade-calc.js` — leest upgrade-kosten per gebouw/level via `GetTechLevelResourceRequirements_Obj` (client-side)
- [x] Leest huidige productiesnelheid live uit ClientLib
- [x] Toont: "gebouw X naar level Y kost Z resources, duurt N uur sparen bij huidig tempo"
- [x] Paneel in-game via "UC"-knop in de base-view (plugin aan via `/st plugin enable upgradecalc`)
- Puur client-side, geen server nodig

### 6c — Alliance War Dashboard 🟡 in progress

Uitbreiding van de bestaande alliance-website (`packetlab.nl/shockr/`).

- [x] 6c-1 Target Watcher (userscript, v5.4.0) — `plugins/target-watcher.js` detecteert welke niet-eigen base je bekijkt, POST naar `/api/target-watch` bij target-wissel (max 1 per 5 s), GET wie er nog meer kijkt → chat-melding
- [x] 6c-2 backend — `server/target_watch.py`: `POST /api/target-watch`, `GET /api/target-watch/{worldId}/{targetId}` en `GET /api/target-watch/{worldId}`; in-memory per alliance, 10 min TTL (lazy cleanup)
- [x] 6c-3 website — `/targets`: live-tabel wie naar welk target kijkt, ≥2 watchers gemarkeerd, world-selector, auto-refresh (data via `GET /api/targets`)

- [ ] Combineert WatchList-watcher data (`get_AllianceWatchListWatcher()`) met scan-data en loot-logs
- [ ] Toont wie naar welk target kijkt, voorkomt dubbele aanvallen, alliance-voortgang per sector
- [ ] Nieuw snapshot-veld (`watchlist`) in het userscript
- [ ] Backend-opslag voor watchlist-snapshots
- Bouwt voort op de bestaande Fase 2/3/4 infrastructuur

## Auth — van gedeelde alliance-key naar per-speler keys 🟡

- [x] Stap 1 (v5.5.1) — membership check: `X-Player-Id` / `X-Player-Name` / `X-Alliance-Id` bij elke scan/target-watch; alliance-wissel → 403; 30 dagen inactief → opgeruimd (`data/members.jsonl`)
- [x] Stap 2 (v5.6.0) — per-speler keys met enrollment: `/st register` → popup met enrollment-code (alleen via alliance-chat gedeeld, staat in `config/enrollment.json` op de VPS, roteerbaar) → `POST /api/enroll` → persoonlijke key (bcrypt-hash in `data/player_keys.jsonl`) automatisch in `api.playerKey`
- [x] Requests sturen `X-Player-Key` (key moet bij `X-Player-Id` horen); gedeelde `X-Alliance-Key` blijft geldig tot `allianceKeyUntil`
- [x] Admin: `GET /api/members`, `DELETE /api/enroll/{playerId}` (Basic Auth); enroll rate limit 5/uur per IP
- [ ] Overgangsperiode afsluiten — `allianceKeyUntil` zetten zodra alle actieve spelers geregistreerd zijn, daarna `api.key` uit docs/help halen

---

## Samenvatting

| Fase | Onderdeel | Status |
|------|-----------|--------|
| 0 | Repo setup | ✅ Klaar |
| 1 | Lokale features (fundament, plugins, opschoning) | 🟡 Grotendeels klaar — unit tests open |
| 2 | Scanner-backend | ✅ Live op packetlab.nl/shockr/ |
| 3 | Alliance-website | ✅ Live |
| 4 | Script scanner-integratie | 🟡 Grotendeels klaar — scan-button open |
| 5 | Documentatie & release | ✅ Klaar (v5.1.0) |
| 6 | Nieuwe plugins (Repair Guard, Upgrade Calculator, Alliance War Dashboard) | 🟡 In progress — Repair Guard en Upgrade Calculator klaar; 6c-1 userscript, 6c-2 backend en 6c-3 dashboard klaar |
| Auth | Per-speler keys met enrollment | 🟡 Stap 1 + 2 klaar (v5.6.0) — overgangsperiode gedeelde key loopt |

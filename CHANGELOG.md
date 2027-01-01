# Changelog

## [5.59.3] — 2027-01-01

Userscript, server, website, handleiding en `config/*.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging.

### CampTracker: één vernietiging, hooguit één naam
- Live gezien om 06:44:29: twee outposts (192:295 en 186:294) kregen allebei dezelfde naam na één vernietiging (193:291). Nu krijgt alleen de best passende spawn de naam (bewijs, dan afstand), altijd met "?"; de andere krijgt geen naam. Bij twee vernietigingen en twee spawns krijgt elke spawn er één
- Blijft een spawn zonder naam, dan staat na de laatste poging (3,5 minuut) in de console waarom: `[ST] CampTracker: no name for the outpost at x:y — …` met de dichtstbijzijnde meldingen, tijdverschil en afstand. Eerder stond er dan niets
- Tests: `tests/repop.test.mjs`

### Website: kortere aankondigingen
- Banner op elke pagina: alleen de nieuwste versie in één zin, met de link "Alle wijzigingen →" naar de changelog op de Info-pagina
- Info-pagina: blok "Aankondigingen" alleen nog bij echte mededelingen (zonder versie, bijv. onderhoud); de changelog per versie blijft
- `config/announcements.json`: item met `version` = de nieuwste release, bij elke release vervangen in plaats van aangevuld. De server toont het alleen als het bij de versie in `version.json` hoort
- Releaseroutine in `CLAUDE.md` en `docs/DEPLOY.md` aangepast; `tests/test_siteinfo.py` bewaakt versie, lengte (max. 200 tekens) en dat er geen versienummers in de tekst staan
- Tests: `tests/test_siteinfo.py`, `tests/banner.test.mjs`

## [5.59.2] — 2027-01-01

Userscript, server, handleiding en `config/*.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging.

### CampTracker: repop-naam alleen bij hetzelfde type
- Live gezien: "Nieuw L49 Camp op 193:295 — naam?" terwijl die speler een outpost op 186:297 vernietigde. Nu telt alleen hetzelfde type: outpost → outpost, camp → camp, infected → infected. Geldt voor alle koppelingen (target, tunnel, sector) en voor de twijfel: een ander type maakt een zekere naam niet meer onzeker
- Server: `GET /api/attacks/alliance?destroyed=1` stuurt `targetType` mee. Zonder de server-update komen er geen namen
- Tests: `tests/repop.test.mjs`, `tests/camp-tracker.test.mjs`, `tests/test_attacks.py`

## [5.59.1] — 2026-12-31

Userscript, handleiding en `config/*.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### CampTracker: repop-naam alleen zonder voorbehoud als hij zeker is
- Praktijkregels van de alliantieleider: wie zijn eigen gevecht tot het eind bekijkt ziet de spawn 3-5 s later; twee outposts in dezelfde seconde vernietigd komt vaak voor en soms respawnt er maar één; een spawn kan buiten je bereik vallen (andere kant van de tunnel)
- "Naam": het verdwenen target zelf staat bij de server, elk target dat rond de spawn verdween is verklaard, en er is geen andere speler binnen de marge (10 s, tunnel of sector)
- "Naam?": alleen tijd + tunnel of tijd + sector, of er verdween nog een target waarvan de vernietiger niet bekend is. Twee kandidaten: "Naam1? / Naam2?". Drie of meer: geen naam
- Alle zes pogingen (tot 210 s) worden nu gebruikt: meldt een tweede kandidaat zich later, dan wordt de naam bijgewerkt. Spawns kort na elkaar delen één serverantwoord
- De marge van 10 s blijft: die dekt de 3-5 s vertraging van regel 1
- Tests: `tests/repop.test.mjs`

## [5.59.0] — 2026-12-31

Userscript, server, handleiding en `config/*.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging.

### CampTracker: wie veroorzaakte de repop
- Achter de spawn-melding komt de naam van het alliantielid dat het vorige target vernietigde (`lib/repop.js`). Geen match = geen naam
- Koppeling, beste eerst: (1) het target dat in de seconden vóór de spawn van de eigen kaart verdween staat als vernietigd bij de server (city id, anders coördinaten); (2) vernietigd hooguit 10 s ervoor, binnen 10 velden; (3) idem in dezelfde sector, alleen bij de laatste poging en als er één kandidaat-speler is
- Tijden gecontroleerd op 702 eigen rapporten: de rapporttijd is het EINDE van het gevecht in echte servertijd (nooit later dan de ontvangst, minimaal 1,6 s ervoor; 11-140 s na de klik op aanvallen). De speltijd in de client volgt de pc-klok; die wordt gecorrigeerd met `serverTime` uit het antwoord
- De melding verschijnt direct; de naam wordt ingevuld zodra hij bekend is (pogingen na 8, 20, 45, 90, 150 en 210 s)
- AttackTracker: verdwijnt er een target bij de hoofdbase, dan kijkt hij na 3 s naar nieuwe rapporten in plaats van bij de volgende ronde van 2 minuten (hooguit eens per 30 s extra)
- Server: `GET /api/attacks/alliance?worldId=&destroyed=1` geeft de vernietigde targets van de eigen alliance van de laatste 15 minuten (naam, coördinaten, target-id, tijd; geen loot) plus `serverTime`
- Tests: `tests/repop.test.mjs`, `tests/camp-tracker.test.mjs`, `tests/test_attacks.py`
- NIET LIVE GEVERIFIEERD: dat TA binnen ~1 s respawnt, dat een target aan het einde van het gevecht verdwijnt, en dat de naam in de chat blijft staan. Elke koppeling logt soort en tijdverschil in de console: `[ST] CampTracker: repop at ...`

## [5.58.0] — 2026-12-31

Userscript, server, handleiding en `config/*.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging.

### McvTimer: verwachte datum
- Extra regel, bijv. "85d productie · ~25d met loot · ~24d gemeten", met daaronder de datums; de compacte weergave toont alleen de laatste twee. De traagste van credits/RP bepaalt de datum (RP heeft geen productie). Tooltip op het paneel: de gebruikte gemiddelden per dag en welke de traagste is
- Met loot: productie + credits/RP uit de eigen gewonnen aanvallen van de laatste 3 dagen, uit dezelfde serverrecords als de Loot-pagina. Vereist de persoonlijke sleutel en AttackTracker; ververst elke 10 minuten
- Gemeten: werkelijke stijging over de laatste 3 dagen, dus met alle uitgaven. Elk uur een stand in localStorage (`st-mcv-history-<wereld>-<speler>`), alleen terwijl de plugin draait; zichtbaar vanaf 24 uur aan metingen. De aankoop van een MCV zelf telt niet als uitgave
- Server: `GET /api/attacks/alliance?worldId=&own=3` geeft alleen de eigen totalen `{days, attacks, credits, rp}`; met de gedeelde alliance-sleutel `null`. Zonder `own` is het antwoord ongewijzigd (geen loot)
- Tests: `tests/mcv-timer.test.mjs`, `tests/test_attacks.py`
- NIET LIVE GEVERIFIEERD: het paneel in het spel

## [5.57.1] — 2026-12-31

Userscript, handleiding, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Wavy: grenzen en weergave
- Grenzen gecorrigeerd: t/m 19 bases → 1 wave, 20-29 → 2, 30-39 → 3, 40-49 → 4, 50+ → 5. Dit was ≤21/≤31/≤41/≤51, overgenomen uit de aangepaste TA Wavy 0.6.2. Petui's originele Wavy (0.5.4, ook 0.5.8.1) rekent `floor(bases / 10)`, begrensd op 1-5; de forumgids over Forgotten-aanvallen en alliantieleden noemen dezelfde grenzen
- Radius was al goed: de waves komen uit het KLEINSTE getal, de Forgotten-bases binnen 10 velden (`floor(get_MaxAttackDistance())`; vast 10 in petui's Wavy) die de plek kunnen aanvallen. Dat stond tussen haakjes; het getal ervoor is wat een base op die plek zelf kan aanvallen (10,5)
- Weergave: twee regels in plaats van "34 (31)": "Forgotten-bases die deze plek kunnen aanvallen: 31 · 3 waves" en "Forgotten-bases binnen jouw aanvalsbereik vanaf hier: 34", elk met tooltip. De levels horen bij het tweede getal
- Plugin-info: de afstandslijnen lopen naar je eigen bases, niet naar de Forgotten-bases
- Tests: `tests/wavy.test.mjs`
- NIET LIVE GEVERIFIEERD: de grenzen in het spel (vooral of precies 50 bases al 5 waves geeft) en de tooltips in het info-paneel

## [5.57.0] — 2026-12-30

Userscript, handleiding, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Aanleiding: een Duitse speler liep vast op de serverkoppeling.

### Registreren
- `/st register` vraagt ook het serveradres als `api.url` niet is ingesteld, met de standaard-URL ingevuld (`lib/register-panel.js`); geldt ook voor "Ik heb mijn key nog". Het adres wordt alleen bewaard als de registratie lukt (`withServerUrl` in `lib/auto-enroll.js`), dus na een typefout vraagt het venster het opnieuw. Een `?code=` in het adres wordt niet opgeslagen
- Chatregel na registratie: "Registriert ✓ – Schlüssel gespeichert" (en/nl vertaald), ook bij `?code=`
- Venster, README en `docs/DEPLOY.md`: de code komt privé van de alliantieleider, niet uit de alliantiechat

### Meldingen
- LayoutScanner zonder koppeling: noemt koppelen en uitzetten, met link naar de gids in de taal van de speler (`lib/guide-link.js`). De oude tekst "kein Server eingerichtet" klopte niet: er is altijd een standaardserver, de persoonlijke sleutel ontbrak
- AllianceScanner, TargetWatcher en WatchList: zelfde bewoording, zonder "zet eerst api.url"

### Handleiding (`INSTALL_GUIDE.html`)
- Stap 6: vier genummerde stappen met schermafbeelding (het echte venster, per taal) en wat `/st status` hoort te tonen; adres `#server`
- Config-export: back-up voor jezelf, niet nodig om te koppelen, nooit versturen (de persoonlijke sleutel staat erin)
- Verwijzingen naar "stap 5" wezen naar de checklist; nu stap 6
- Tests: `tests/register-server.test.mjs`
- NIET LIVE GEVERIFIEERD: venster en link in het spel

## [5.56.2] — 2026-12-30

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Loot per resource goed toegewezen
- LootSummary (`plugins/loot-summary.js`): elke waarde onder zijn eigen icoon. De tabel nam sinds 5.21.0 het schermbeeld van MHTools over, dat één plek verschoven is: tib-icoon = RP, crystal = tib, credits = crystal, research = credits. Live bevestigd op een outpost (2026-12-29). Het totaal en de waarden zelf waren goed. MHTools ernaast toont nog wel de verschoven volgorde
- Tib/Crystal-balk (sinds 5.53.1): vergelijkt nu `loot.tib` met `loot.cry`; dat was RP met tib
- KillInfo (`/st plunder`): las `t` 2 als tiberium en 6 als crystal. Volgens `EResourceType` is 1 = tiberium, 2 = crystal, 3 = credits, 6 = research. Credits en research krijgen een kolom (en staan in de chatregel) als er iets van is, zodat de research die eerst onder Crystal stond zichtbaar blijft. Paneel 360 → 420 px
- Nagelopen en al goed: STABS, AttackTracker, upgrade-berekening, resource- en productie-overzicht, Transfer All, de Loot-pagina en de Basescanners
- Tests: `tests/loot-summary.test.mjs`, `tests/kill-info.test.mjs` (nieuw)
- NIET LIVE GEVERIFIEERD: welke resources Forgotten-verdedigingsunits in `GAMEDATA` hebben (`rer`)

## [5.56.1] — 2026-12-29

Userscript, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Scanslot gedeeld met andere scripts (`lib/scanner-util.js`)
- LayoutScanner en AllianceScanner wisselden de huidige stad terwijl een ander script daarop aan het meten was. Het slot staat nu ook op de pagina (`window.__taCityLock`: naam van de houder, of null), zodat andere scripts het kunnen lezen en zetten; zonder zo'n script verandert er niets
- Geen start zolang `window.__taRunActive()` waar is: een externe optimizer meldt daarmee een lopende simulatie
- LayoutScanner wacht nu net als AllianceScanner tot 10 min op het slot, in plaats van de beurt een uur over te slaan; `/st scan` meldt wie er bezig is
- Stad terugzetten alleen als de huidige stad nog de laatst gescande is (`restoreCity`): een keuze van de speler tijdens de scan blijft staan
- TargetWatcher en WatchList slaan hun controle over zolang een ander script een doel laadt, zoals al bij de eigen scanners: dat doel bekijkt de speler niet zelf
- Tests: `tests/scan-lock.test.mjs`

### Neutrale namen
- Id van het KillInfo-paneel is nu `shockr-killinfo-panel`; teksten en commentaar noemen andere scripts alleen nog in algemene zin
- `dist/`: Basescanner AIO + Basic 1.11.1 (alleen logtekst en een interne functienaam)
- `tests/neutral-names.test.mjs` bewaakt dit

## [5.56.0] — 2026-12-28

Userscript + server + `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Daarnaast één keer het nginx-blok uit `docs/DEPLOY.md` §14.

### Versiemelding voor spelers (`lib/update-check.js`, `lib/update-panel.js`)
- Eigen versie uit `GM_info` (`lib/bootstrap.js` geeft hem als `__stInfo` mee aan de bundel; terugval: de ingebouwde versie). Alleen een hogere serverversie telt
- Controle bij het laden en daarna elk uur, ook zonder key
- Chatregel (lokaal) met link naar de `@downloadURL`, één keer per versie (`update.notified`, via de config voor alle werelden). De link komt nooit van de server
- Oranje stipje op het schild (`Toolbar.setNotice`) zolang er een nieuwere versie bekend is
- `"important": true` in `config/version.json`: pop-up met de changelog van die versie, "Nu bijwerken" en "Later" (tot de volgende keer laden)
- Na een update één regel "Bijgewerkt naar X — nieuw: ..."; de eerste changelog-regel wordt door `build.js` ingebakken, dus ook zonder server
- Server onbereikbaar of fout: alleen een console-regel
- `update.*` gaat niet mee in `/st config export`

### Server
- `GET /api/version`: vlag `important` erbij; het antwoord bevat precies `version`, `date`, `changelog` en `important`
- `docs/DEPLOY.md` §14: nginx-blok met alleen GET en `limit_req`

### Tests
- `tests/update-check.test.mjs`, `tests/toolbar.test.mjs`, `tests/config-transfer.test.mjs`, `tests/test_siteinfo.py` (velden, methodes, foutgevallen, CORS, en dat geen andere `/api`-route zonder login antwoord geeft)
- NIET LIVE GEVERIFIEERD: klikken op de link in het chatvenster van het spel

## [5.55.0] — 2026-12-28

Userscript, handleiding, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Aanleiding: een alliantielid plakte `/st config set language de` in het importvenster en kreeg alleen "geen Shockr-config-export".

### Taal en commando's
- Config-paneel (schildje → Config): keuzelijst English / Deutsch / Nederlands, direct toegepast (`lib/config-transfer.js`, `Cli.setLanguage`)
- Importvenster: geplakt commando (ook met aanhalingstekens of zonder slash) → melding dat het in het gewone chatvak hoort
- `lib/st-command.js` (nieuw): één herkenning voor CLI, ChatHelper en importvenster. Een regel is een commando als hij met `/st` als los woord begint, na eventuele spaties; `/stconfig` telt niet meer
- "st <bekend commando>" zonder slash gaat als gewone chat weg, met een lokale hint

### Handleiding
- `INSTALL_GUIDE.html` (NL/DE/EN): nieuwe stap 4 "Taal kiezen en commando's typen", volgende stappen hernummerd; zelfde uitleg in `INSTALL.md` (NL/DE) en `README.md` (EN)

### Tests
- `tests/cli.test.mjs` (nieuw): commandoherkenning, hint, importmelding en taalkeuzelijst
- Bekend, apart op te lossen (ook al in 5.54.0): één falende test in `tests/watchlist.test.mjs` en één in `tests/map-labels.test.mjs`, dat daarna ook niet afsluit; zie `docs/ISSUES.md` #11

## [5.54.0] — 2026-12-26

Server (website) + userscript-versie, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Layouts-pagina: Growth per gekozen resource
- `GET /api/layouts` stuurt per base `growthTib` (tib-buren²), `growthCry` (crystal-buren²) en `growth` (samen), elk / 10
- Eén Growth-kolom die de tab bij "Sorteren op" volgt: Tiberium → `growthTib`, Crystal → `growthCry`, Mixed / Power / Attack → `growth`. Kolomkop en tooltip noemen de variant (en/de/nl); sorteren op de kolom en de G-waarde op de layout-kaarten gebruiken dezelfde waarde

### Tests
- `tests/test_layouts.py`: de drie growth-waarden, en aanwezig in de route
- `tests/layouts-page.test.mjs`: kolomkop, waarde, sortering en kaarten per tab

## [5.53.1] — 2026-11-20

Userscript, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### LootSummary: Tib vs Crystal ratio-balk (`plugins/loot-summary.js`)
- Horizontale balk (8 px) onder de loot-rijen in het info-paneel: groen (`#8bc34a`) = Tib-aandeel, blauw (`#4fc3f7`) = Crystal-aandeel, harde overgang; labels `T x%` links en `C y%` rechts eronder
- Volgt de iconen op het scherm (legacy MHTools-kolommapping): Tib = `loot.rp` (waarde bij het Tib-icoon), Crystal = `loot.tib` (waarde bij het Crystal-icoon)
- Alleen zichtbaar als een van beide > 0; de groen/rood-ranking op het totaal is ongewijzigd

## [5.53.0] — 2026-11-17

Userscript, `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe plugin: GhoztWatch (`plugins/ghozt-watch.js`) — fase 1, passive
- Volgt gemarkeerde vijandelijke spelers zonder aanvalsbereik. Standaard uit: `/st plugin enable ghoztwatch`
- `/st ghoztwatch add <naam>` (naam → id via `GetPublicPlayerInfoByName`, veld `i`), `remove <naam>`, `list`, `clear`; zonder argument het paneel. Max 20 spelers
- Elke 5 min (alleen zolang de game open is) per speler `GetPublicPlayerInfo {id}`, 500 ms tussen spelers, 5 s timeout
- Geen online-veld voor spelers buiten de eigen alliance (live bevestigd): "online" = **activiteit**. Upgrades zijn in TA direct, dus stijgende punten (`p`) = speelt nu. 🟢 < 15 min, 🟡 < 60 min, ⚫ langer
- Events (vergelijking met de opgeslagen snapshot, dus elke toestand maar één melding, ook na herladen): `active`/`inactive` (overgangen), `base_count` (met namen van bijgekomen/verdwenen bases), `attack` (`bd`/`bde` gestegen: PvP/PvE), `alliance_change`, `name_change`. `defense_changed` en `unit_upgrade` staan klaar voor fase 2
- Chat: `[GW] 🔍 <naam>: <event>`
- Paneel (oog-icoon in de Shockr-knop): speler + alliance/factie/rank, punten, bases, activiteit, laatste 3 events, lege Defense-kolom (fase 2), ✕ per speler, ↻ = nu controleren. Klik op een rij = volledige history
- Opslag: localStorage `st-ghoztwatch-<worldId>`, max 100 events per speler. Geen server-component
- Live geverifieerd (2026-11-17, game 26.1): beide commando's antwoorden, inclusief `i`, `p`, `c[]`, `bd`/`bde`, `a`/`an`, `f`, `r`. De rest (pollen, meldingen, paneel) NIET LIVE GEVERIFIEERD
- Afwijking van de werkorder: base/off/def-levels zitten niet in de publieke info (off/def alleen voor geladen bases) en zijn naar fase 2 verschoven; punten/bases/vernietigde bases vervangen ze

### Tests
- `tests/ghozt-watch.test.mjs`: gemockte `GetPublicPlayerInfo(ByName)`; baseline zonder events, active/inactive-overgang één keer, base count/attack/alliance/naam, history max 100, max 20 spelers, geen herhaalde melding na herstart, paneel-render
- `tests/test_siteinfo.py`: GhoztWatch in de lijst van plugins die standaard uit staan

## [5.52.1] — 2026-11-17

Server (`server/attacks.py`, `server/static/loot.html`), `config/version.json` en `config/announcements.json`; userscript alleen versie. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Fix: loot page groepeert op city id i.p.v. coördinaten
- `per_target` groepeerde op `(targetX, targetY)`. Camps/outposts respawnen op dezelfde plek met een nieuw city id en ander level/loot, waardoor twee verschillende targets werden samengeteld (totaal, gemiddelde en opbrengst/CP onbetrouwbaar)
- Groepeersleutel is nu `targetId` (report `obi` = city id van het target, al sinds 5.33.0 in het record; `plugins/attack-tracker.js` hoefde niet aangepast). Records zonder `targetId` (vóór 5.33.0) vallen terug op de coördinaat
- Coördinaten, type en level komen uit de laatste aanval op dat city id; coördinaten blijven zichtbaar in de tabel
- Elke rij krijgt `key` (`id:<targetId>` of `pos:<x>:<y>`) en `targetId`; de loot page gebruikt `key` voor uitgeklapte rijen

### Tests
- `tests/test_attacks.py`: zelfde plek met twee city ids = twee rijen met eigen level/totaal/gemiddelde; records zonder city id groeperen op coördinaat

## [5.52.0] — 2026-11-11

Userscript, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Globale `phe` (`lib/clientlib-patch.js`, `globalizePhe`)
- Zoals de infernal wrapper: `window.phe = webfrontend.phe`. Sinds game 22.3 staat phe alleen nog onder `webfrontend`; scripts die een kale `phe.cnc.Util...` aanroepen (externe optimizers, TAMap, en in het SoO-pack o.a. Attack Range, Auto Repair, BaseShare, CD Compass, PvP Quick Map, Chat Colorize, CityMoveInfoExtend) gooien zonder dat een ReferenceError
- Start als eerste stap van de opstart, vóór het wachten op de game, zodat phe zo vroeg mogelijk globaal is: elke 100 ms kijken of `webfrontend.phe` er is
- Max-retry: na 200 pogingen (20 s, dezelfde grens als het wachten op de game) stopt de poll. Is phe dan niet gezet, dan meldt de chat `[ST] ⚠ Patch failed: phe`. Is de game klaar maar phe er na 1 s nog niet, dan gaat de rest van de opstart gewoon door (de melding volgt)
- Bestaat er al een globale `phe` (de game zelf, of de wrapper staat nog aan), dan blijft die staan

### `System = $I` / `SharedLib = $I`: bewust niet
- Nagekeken in het SoO-pack, externe optimizers, TAMap, TABS en Shockr zelf: `System.` en `SharedLib.` komen alleen voor in commentaar (C#-signaturen als `System.Int32`) en in logtekst van de wrappers. Geen enkel script gebruikt ze in code, dus geen extra globals

### Tests
- `tests/clientlib-patch.test.mjs`: phe wordt gezet, wacht tot `webfrontend.phe` verschijnt, bestaande `phe` blijft, stopt na `maxAttempts`
- NIET LIVE GEVERIFIEERD in de game

## [5.51.0] — 2026-11-11

Userscript, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Infernal wrapper ingebouwd (`lib/clientlib-patch.js`)
- De vier functies die TABS V2 van het losse "infernal wrapper"-script (NetquiK 1.52) verwacht, staan nu in Shockr, op dezelfde globals en met dezelfde namen, zodat TABS ze zonder aanpassing vindt:
  - `ClientLib.Vis.Battleground.Battleground.prototype.get_Simulation()`
  - `$I.<simulatieklasse>.prototype.DoStep` (één stap van de gevechtssimulatie)
  - `ClientLib.Data.CityUnits.prototype.get_OffenseUnits()` en `get_DefenseUnits()`
- Fingerprint-aanpak zoals de bestaande patches, met de regex van de wrapper als eerste patroon en fallbacks erachter: haakjes rond `new` optioneel, witruimte en regeleinden, elke identifier-lengte, de stap-aanroep ook na `;`/`(` (bijv. `while(...)`). Wordt `StartBattle` niet (meer) herkend, dan zoekt de patch in de andere Battleground-functies
- Een treffer telt alleen als de gevonden stap-methode echt een functie is op `$I[klasse].prototype`; anders volgt het volgende patroon, en zonder treffer de chatmelding
- Bestaat de methode al (de game zelf, of de wrapper staat nog aan), dan blijft die staan
- `get_OffenseUnits`/`get_DefenseUnits` gebruiken dezelfde patronen als `$OffenseUnits`/`$DefenseUnits` (nu één gedeelde lijst `UNIT_PATTERNS`, met een extra fallback voor witruimte en langere namen)
- De wrapper deed meer (`System`/`SharedLib` = `$I`, phe-, Opera- en blank.gif-fixes, `GetNerfAndBoostModifier`); dat zit er niet in. TABS gebruikt het niet; andere scripts mogelijk wel, dus de wrapper alleen weghalen als niets anders hem nodig heeft

### Patch-melding
- `[ST] ⚠ Patch failed: ...` noemt nu ook de functies, bijv. `Battleground (get_Simulation, DoStep)`

### Tests
- `tests/clientlib-patch.test.mjs`: wrapper-vorm, fallbacks, hernoemde `StartBattle`, bestaande methode blijft, stap-methode ontbreekt = melding in plaats van een verkeerde patch
- NIET LIVE GEVERIFIEERD: de patronen op de huidige client (de wrapper-regex is die van 1.52, die nu in gebruik is)

## [5.50.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 13 (laatste ChatManager-ronde): ongelezen-teller en auto-scroll-schakelaar (`plugins/chat-manager.js`, nieuw `lib/chat-activity.js`).

### ChatManager
- Ongelezen-teller (`chatmanager.unreadBadge`, standaard true): een rood bolletje met het aantal op chattabs met ongelezen berichten, en op de chatknop zolang de chat dicht is. Openen van de chat of de tab zet de teller van die kanalen op nul; de All-tab telt alles en leest alles
- Hook: het game-event `chatmessagein` van `ChatWidget` (komt voor elk binnenkomend bericht met het kanaal, niet voor je eigen berichten); `chatmessageout` komt als een tab getoond wordt. Geen versleutelde namen. De game zelf laat alleen het tab-icoon knipperen
- Auto-scroll (`chatmanager.autoScroll`, standaard true): ⬇-knop rechtsonder in de chat. Uit: de chat blijft staan, en bij nieuwe berichten verschijnt een oranje balk "↓ X nieuwe berichten" die naar beneden scrollt en auto-scroll weer aanzet. Zelf naar beneden scrollen zet hem ook weer aan. De stand wordt onthouden in de config
- Gebouwd op de game zelf: elke tab heeft een eigen `autoscroll`-vlag (omhoog scrollen zet hem uit, onderaan aankomen weer aan, `scrollToEnd(true)`); "uit" is die vlag op false, ook na de scroll-naar-onder die de game bij een tabwissel doet
- De ⬇-knop staat tegen de zichtbare rand: de gedockte chat is smaller dan zijn inhoud (scrollbalk valt buiten beeld tot je erover beweegt)
- Alleen een scroll naar onder vlak na je eigen invoer in de chat (wiel, klik, toets) zet auto-scroll weer aan; de scroll-naar-onder die de game zelf doet bij een tabwissel of het openen van de chat wordt weer gepauzeerd. Live gevonden: een tijdvenster na de tabwissel was niet genoeg, de scroll van de game kan later komen
- Een getoonde tab opent op pauze bij het nieuwste bericht en blijft daar staan. Live gevonden: zonder dat stond een heropende, gepauzeerde chat op de oudste regel
- Live geverifieerd (2026-11-09) met de plugin in de game en lokaal nagebootste berichten (`showMessage` + `fireDataEvent`, niets verstuurd): echte klik op ⬇ pauzeert (positie blijft 173 terwijl de inhoud groeit naar 223), balk "↓ 3", klik op de balk scrollt naar onder en zet aan, zelf omhoog en weer naar onder scrollen zet aan, bolletjes op de tabs (All 3, Whisper 1, Global 2) en op de chatknop (6), heropenen en tabwissel wissen de juiste tellers, gepauzeerd heropenen en wisselen blijft op pauze bij het nieuwste bericht, uitzetten laat niets achter
- Bij uitzetten: listeners weg, bolletjes/knop/balk weg, geen tab blijft op pauze staan

## [5.49.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 12: chat-layout in ChatManager (`plugins/chat-manager.js`).

### ChatManager
- Compacte modus (`chatmanager.compact`, standaard false): de chattekst wordt 10px met regelhoogte 1.15 (game: 12px / 1.4), via `setFont` op het chat-Label zodat qx de hoogte opnieuw meet. De berichtregels hebben zelf geen padding; de regelhoogte is de ruimte tussen de regels. Onthouden in de config, direct toegepast bij `/st config set`
- Chatbreedte (`chatmanager.width`, standaard null = game-standaard): sleep de rechterrand van de gedockte chat; tijdens het slepen `triggerDesktopResize()`, bij loslaten opgeslagen in de config. Minimaal 200px, maximaal de helft van het scherm. Dubbelklik op de rand of `/st config set chatmanager.width null` = terug naar de game-standaard
- Rechterrand in plaats van linkerrand: de chat zit linksonder op left 0, dus de vrije rand is rechts
- Hoe: de game zet de breedte van de gedockte chat via `setWidthAvailable` (links van de onderbalk, max 624px). De plugin legt `setWidthAvailable` / `setDocked` op de chat-instantie over (geen versleutelde namen) en zet daarna zijn eigen breedte. De gedockte chat groeit in de game bij hover tot 624px en krimpt daarna terug (eigenschap `focusedOrMoused`); met een eigen breedte zet de plugin minWidth = maxWidth = breedte, zodat hover die niet verschuift. Met `null` blijft dat game-gedrag zoals het is. Een bredere chat overlapt de onderbalk. Een losgemaakte chat heeft zijn eigen resize van de game en blijft ongemoeid
- Bij uitzetten: lettertype en breedte terug naar de game, rand weg
- Live geverifieerd (2026-11-09): `ChatWindow.dimension`, `setWidthAvailable`-pad in `_onDesktopResize`, compact-lettertype via `setFont` (hoogte 101 → 69px), en de plugin zelf in de game: echte muissleep 450 → 601px en opgeslagen, hover verandert niets, ver doorslepen stopt op 960px (helft van 1920), dubbelklik terug naar de game-standaard (hover-groei werkt weer), compact aan/uit (10px ↔ 12px), uitzetten zet alles terug (breedte, lettertype, rand, overgelegde methodes)

## [5.48.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 11: chat enrichment in ChatManager (`plugins/chat-manager.js`, `lib/chat-enrich.js`).

### ChatManager
- Mention highlighting (`chatmanager.mentionColor`, standaard `#ffff00`, `none` = uit): je spelernaam (`get_Player().get_Name()`) in een chatbericht wordt vet in die kleur gezet, hoofdletterongevoelig, niet midden in een langer woord. In alliance, officers, global en whisper. Je naam als afzender wordt niet gemarkeerd
- Links klikbaar (`chatmanager.linkify`, standaard true): gewone `http://` / `https://`-tekst wordt een `<a target="_blank" rel="noopener noreferrer">`. Alleen http(s) (via `new URL`), dus nooit `javascript:`; een leesteken aan het eind hoort niet bij de link. Game-links (`[url]`, `[coords]`, `[player]`) blijven zoals ze zijn
- Werkt op de getekende chat (MutationObserver op het chatvenster): de game-methode die berichten verwerkt heeft een versleutelde naam, dus er wordt niets in de game gepatcht
- Selectie-vangnet (zonder instelling): chat-labels die ooit niet meer selecteerbaar zijn, worden weer selecteerbaar gezet. Op de huidige client zijn ze dat al (live getest: slepen selecteert, Ctrl+C kopieert)
- Coördinaten in whispers: live onderzocht - alle binnenkomende berichten (alliance, officers, global, whisper in/uit) gaan door dezelfde game-methode, die `BBCode.convertBBCode` toepast vóór de splitsing per kanaal. Een `[coords]`-tag is in een whisper dus even klikbaar als in alliance, en ChatHelper tagt coördinaten in elke chatregel die je verstuurt, ook whispers. Geen extra hook nodig; vastgelegd in `lib/chat-enrich.js`
- Live geverifieerd (2026-11-09): DOM van een chatbericht, enrichment op een kopie van de echte chat (naam gemarkeerd, link gemaakt, afzender en coördinaat-link onaangeroerd, tweede run doet niets), en een klik op zo'n link wordt door de game niet tegengehouden

## [5.47.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 10 (laatste extra ronde na de MaelstromTools-reeks).

### Nieuwe plugin: ChatManager (`plugins/chat-manager.js`, standaard uit)
- Chatgeschiedenis: `webfrontend.gui.chat.ChatWidget.recvbufsize` (game-standaard 64) wordt `chatmanager.historyLength` (standaard 512, min 64, max 512); dat geldt voor kanalen die daarna worden aangemaakt
- Kanalen die al bestonden houden hun buffer van 64 - daarom wikkelt de plugin ook `RingArray.prototype.push`: een buffer met precies de oude capaciteit groeit bij het volgende bericht via zijn eigen `resize(n)` (berichten blijven behouden). Het globale kanaal (`recvbufsizeGlobal`, 1000) en de verzonden-geschiedenis (32) blijven ongemoeid. Afwijking van MaelstromTools, dat alleen de statische waarde zette
- `chatmanager.closeOnStart` (standaard false): chat dichtklappen via `app.toggleChat(false)` + `triggerDesktopResize()` als de game laadt (binnen 3 minuten na het laden van de pagina; niet als je de plugin later in de sessie aanzet)
- Bij uitzetten: `recvbufsize` en `push` terug; al vergrote buffers houden hun grootte
- Live geverifieerd (2026-11-09): `toggleChat`, `recvbufsize` (64), `recvbufsizeGlobal` (1000), `RingArray.resize` / `push`

## [5.46.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 9 (extra na de MaelstromTools-reeks).

### Nieuwe plugin: UpgradePriority (`plugins/upgrade-priority.js`, standaard aan)
- Toolbar-icoon (pijl omhoog) of `/st upgrades [tib|cry|power|credits]`: tabbladen per resource; per base de productiegebouwen gesorteerd op factor, met type (coörd.), naar level, gain/h, factor, Tiberium- en Power-kosten, Tib/gain, Pow/gain, ETA en een Upgrade-knop
- Eigen implementatie van de HuffyTools.UpgradePriority-logica (MaelstromTools 0.1.5.5): gain/h uit `OwnProdModifiers` (production `NewLvlDelta` + package size via de main modifier), kosten via `GetTechLevelResourceRequirements_Obj`, factor = max over kostensoorten van `3600 * (kosten / gain) / productie per uur`, gebouwen boven `get_PlayerUpgradeCap()` overgeslagen
- Filters per tabblad: alleen top-gebouwen, alleen betaalbare, per base aan/uit; Upgrade all. Tabblad en filters in de config (`upgradeprio.*`)
- Upgrade via `SendCommand('UpgradeBuilding', {cityid, posX, posY, isPaid: true})`, één voor één
- Afwijkingen van HuffyTools: "betaalbaar via transfer" telt echt de Tiberium van alle bases (bij HuffyTools altijd 0); top-lijst toont elke rij één keer; Upgrade all loopt de getoonde betaalbare rijen op volgorde af
- UpgradeCalc blijft apart (kosten van de huidige base)
- Live geverifieerd (2026-11-09): gebouwdata, `OwnProdModifiers` en de gain-formule (Accumulator 34: +47.264/h; Power Plant 14: +1.182/h). `get_TechName()` geeft op de huidige client een string ("16"); die wordt nu als getal vergeleken - zonder dat bleef elke tab leeg. NIET live getest: `UpgradeBuilding` zelf

## [5.45.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 8 (extra na de MaelstromTools-reeks).

### Nieuwe plugin: BaseStatus (`plugins/base-status.js`, standaard aan)
- Toolbar-icoon (vizier) of `/st basestatus`: per eigen base de verhuis-cooldown (`max(get_MoveCooldownEndStep, get_MoveRestictionEndStep)`), protection (`get_ProtectionEndStep`), alerted (basenaam rood, `get_isAlerted`), support weapon (naam + level), gekalibreerd op, Recall per base en bovenaan Recall all
- Tijden via `GetTimespanString(eindstap, serverstap)`; "00:00" wordt leeg getoond, zoals MaelstromTools
- Klik op de basenaam opent de base; de focus-knop centreert de wereldkaart (`UtilView.centerCityOnRegionViewWindow`)
- Live geverifieerd (2026-11-09): alle getters op de huidige client

### SupportCalibrate
- Het eigen paneel en toolbar-icoon vervallen; die informatie staat nu in BaseStatus. De menu-knop "Calibrate all support", `/st support recall [base]` en `/st support debug` blijven

## [5.44.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 7 van 7 (laatste): MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: MissionHider (`plugins/mission-hider.js`, standaard uit)
- Verbergt de mission tracker: `app.getMissionsBar()` (oudere clients: `getMissionTracker()`) op `excluded`, daarna `triggerDesktopResize()`; de balken eronder schuiven omhoog
- Toont de game hem opnieuw, dan verbergt een `changeVisibility`-listener hem weer
- `/st plugin disable mission-hider`: `show()` + `triggerDesktopResize()`, de tracker staat er weer
- Live geverifieerd (2026-11-09): `webfrontend.gui.missions.MissionsBar` in `LeftBarsGroup`; exclude/show werken zoals verwacht

## [5.43.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 6 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: SupportCalibrate (`plugins/support-calibrate.js`, standaard aan)
- Wereldkaart, menu van een eigen of alliance-base: knop "Calibrate all support". Elke eigen base waarvan het support weapon die base bereikt (`(x − doelX)² + (y − doelY)² <= weapon.r²`) krijgt `SetDedicatedSupport(doel)`; bases die er al op staan worden overgeslagen (opnieuw zetten kan de kalibratie herstarten - afwijking van MaelstromTools). Chat: aantal gekalibreerd / stond er al op / buiten bereik
- Menu-hook zoals MaelstromTools: `RegionCityMenu.prototype.showMenu` gewikkeld, qx-knop in de Composite-kinderen van het menu, alleen zichtbaar bij `RegionCityType` met type Own of Alliance. Bij stop: origineel terug (als niemand er later overheen wikkelde) en onze knoppen weg
- Toolbar-icoon (vizier) of `/st support`: paneel met per base het support weapon (naam + level), waar het op gekalibreerd is, Recall per base en Recall all (`RecallDedicatedSupport()`); klik op de basenaam opent de base
- `/st support recall` roept alles terug, `/st support recall <basenaam>` één base
- NIET LIVE GEVERIFIEERD: de menu-hook en de support-calls uit MaelstromTools 0.1.5.5 op de huidige client

## [5.42.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 5 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: McvTimer (`plugins/mcv-timer.js`, standaard uit)
- Klein versleepbaar paneel (DOM, zelfde stijl als de andere Shockr-panels) met de voortgang naar de volgende MCV, zoals het "Next MCV"-venster van MaelstromTools (NetquiK-mod; eigen implementatie)
- Uitgebreid: tijd tot genoeg credits (`1d.04:30`, het formaat van MaelstromTools), credits huidig / nodig met %, RP huidig / nodig met %. Groen = genoeg, rood = nog niet
- Compact (▾/▸): `C$ (+overschot)` of `T$ <tijd>`, en `RP (+overschot)` of `RP (@ %)`. Keuze in `mcvtimer.compact`, positie in `McvTimer.x/y` (Shockr-config, localStorage)
- `/st mcv` toont/verbergt het paneel; ververst elke 10 s; alle MCV's onderzocht: melding in het paneel
- Game-API: `GetTechIdFromTechNameAndFaction(ETechName.Research_BaseFound, faction)`, `get_PlayerResearch().GetResearchItemFomMdbId(id).get_NextLevelInfo_Obj().rr` (benodigde credits/RP), `GetCreditsCount()`, `get_ResearchPoints()`, credits/uur = `(get_Credits().Delta + .ExtraBonusDelta) × get_Time().get_StepsPerHour()`
- NIET LIVE GEVERIFIEERD: de research-getters uit MaelstromTools 0.1.5.5 Mod MCV op de huidige client
- `tests/test_siteinfo.py`: McvTimer bij de standaard-uit plugins

## [5.41.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 4 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: ArmyOverview (`plugins/army-overview.js`, standaard aan)
- Toolbar-icoon (tank) of `/st army`: het Overview-venster van MaelstromTools (RepairTime-class, dezelfde getters en regels, eigen implementatie), in twee secties
- Overzicht, elke eigen base: Base (level, buildings `GetBuildingSlotCount` / `GetBuildingSlotLimit`, health `GetBuildingsConditionInPercent`), Defense (level, `get_TotalDefenseHeadCount` / `get_UnitLimitDefense`, `GetDefenseConditionInPercent`), Army (level, `get_TotalOffenseHeadCount` / `get_UnitLimitOffense`, `GetOffenseConditionInPercent`). Levels op 2 decimalen naar beneden; kleuren als MaelstromTools (vrije slots, health < 25 % rood, < 100 % geel); Defense/Army leeg bij unit limit 0. Klik: base-weergave
- Repair charges, alleen bases met een leger: repair time Inf/Veh/Air (`GetRepairTimeFromEUnitGroup(..., false)`, langste geel), Charges = `GetResourceCount(RepairChargeInf)` als tijdspan, Attacks huidig / max = `ceil(charges / langste RT)` (één minder + `*` als de offense-health onder 100 % is) / `ceil(GetResourceMaxStorage(RepairChargeInf) / langste RT)`
- Next at = wachttijd tot er één aanval bij komt (`RT × ceil(charges / RT) − charges`, geel als dat boven de max opslag uitkomt); Max+1 at = wachttijd tot `RT × max` (het niveau voor max+1 aanvallen). MaelstromTools toont daar het charge-niveau; hier de resterende tijd
- Alle tijden (repair time, charges, Next at, Max+1 at) via de game-formatter `ClientLib.Vis.VisMain.FormatTimespan`, zoals MaelstromTools: boven 24 uur `d:hh:mm:ss` (bijv. `4:12:11:42`); zonder die formatter een eigen fallback in hetzelfde formaat
- Klik in de repair-sectie: offense-weergave via `openVisModeInMainWindow(PlayerAreaViewMode.pavmPlayerOffense, id, false)`, fallback de base-weergave
- `lib/overview-panel.js`: `renderTable` krijgt een optionele `view` (data-view), zodat `onRowClick` per sectie een ander klik-doel kan kiezen
- NIET LIVE GEVERIFIEERD: de getters uit MaelstromTools 0.1.5.5 op de huidige client

## [5.40.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 3 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: ResourceOverview (`plugins/resource-overview.js`, standaard aan)
- Toolbar-icoon (silo) of `/st resources`: paneel met per eigen base voor Tiberium, Crystal en Power de voorraad, max opslag, vulling % en "vol om" (kloktijd; met datum als het niet vandaag is). Rood = vol, geel = boven 75 %
- Totaalrij: voorraad en opslag opgeteld, met het totaalpercentage (geen "vol om")
- Klik op de basenaam opent die base (gedeelde `openBase` uit `lib/overview-panel.js`)
- Game-API: `city.GetResourceCount(type)` en `city.GetResourceMaxStorage(type)` (zoals TransferAll), groei via `city.GetResourceGrowPerHour(type, true, true)` (zoals UpgradeCalc, incl. pakketten en POI). Vol om = nu + (max - voorraad) / groei per uur; geen groei of onbekend: "—"
- Voorraad en "vol om" afgerond (hele eenheden, minuten), zodat de verversing elke 5 s niet steeds opnieuw tekent

## [5.39.0] — 2026-11-09

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 2 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: ProductionOverview (`plugins/production-overview.js`, standaard aan)
- Toolbar-icoon (fabriek) of `/st production`: paneel met per eigen base per uur Continu, Bonus, POI en Totaal voor Tiberium, Crystal, Power en Credits (credits zonder POI), totaalrij onderaan; klik op de basenaam opent die base
- Game-API (zelfde calls als het Production-venster van MaelstromTools, eigen implementatie): `city.GetResourceGrowPerHour(type, false, false)`, `city.GetResourceBonusGrowPerHour(type)`, `alliance.GetPOIBonusFromResourceType(type)`; credits via `ClientLib.Base.Resource.GetResource(Bonus)GrowPerHour(city.get_CityCreditsProduction(), false)`. Ontbrekende of falende getter: "—", telt niet mee in het totaal
- Ververst elke 5 s zolang het paneel open is, alleen opnieuw getekend als de data veranderde
- NIET LIVE GEVERIFIEERD: de productie-getters en het openen van een base (`webfrontend.gui.UtilView.openCityInMainWindow`, met fallback `set_CurrentOwnCityId` + `setView(pavmPlayerBase)`)

### Gedeelde basis voor de overzichten (`lib/overview-panel.js`)
- Versleepbaar paneel (zelfde DOM-stijl als MarkerNav/TargetBoard), tabel met gegroepeerde kolommen en totaalrij, `ownBases()`, `openBase(id)`, `compact(n)`; ResourceOverview en ArmyOverview (rondes 3 en 4) bouwen hierop

### Plugin-lijst alfabetisch
- Plugins-paneel, `/st plugin list`, `/st status` en `/st help` tonen de plugins op alfabet: `lib/main.js` sorteert de lijst na het starten (de startvolgorde blijft zoals hij was)
- `config/plugins.json` (info-pagina) staat op alfabet; `tests/test_siteinfo.py` controleert dat nu, en kent AutoCollect als standaard-uit plugin (miste sinds 5.38.0)

## [5.38.0] — 2026-11-08

Userscript, `config/version.json`, `config/announcements.json` en `config/plugins.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Ronde 1 van 7: MaelstromTools-functies als Shockr-plugins.

### Nieuwe plugin: AutoCollect (`plugins/auto-collect.js`, standaard uit)
- Elke `autocollect.interval` minuten (standaard 5, minimaal 1; elke ronde opnieuw gelezen) per eigen base (geen ghost): `city.CanCollectResources()` → `city.CollectAllResources()`, dezelfde ClientLib-calls als MaelstromTools' "collect all packages" (eigen implementatie)
- Eerste ronde 10 s na start; chat alleen bij een ronde die iets verzamelde: "[ST] Collected packages on X bases"; `/st status` toont interval, laatste ronde en aantal rondes
- Ontbreekt een van de twee functies (client gewijzigd): base overgeslagen, één waarschuwing in de console
- NIET LIVE GEVERIFIEERD: de twee City-calls op de huidige client

## [5.37.0] — 2026-11-05

Userscript + server (website), `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Attack Tracker: repair time en RP per aanval
- `repairSeconds` uit `rep.GetAttackerMaxRepairTime()` en `rpGained` uit `rep.GetAttackerTotalResourceReceived(EResourceType.ResearchPoints)` (beide live geverifieerd, GAME_CLIENT_API §12)
- Bewust uit het rapport en niet uit de huidige RT van de base (AutoRepair-route): de tracker pakt rapporten ook uren/dagen later op (backfill), dan hoort de RT van nu niet bij die aanval
- Getter ontbreekt of rapport kwam niet binnen (timeout): het veld blijft weg uit de POST

### Server
- `AttackPayload`: optioneel `repairSeconds` (0 - 7 dagen) en `rpGained`; oude records zonder deze velden blijven werken
- `GET /api/attacks/targets` per target: `totalRp`, `totalRepairSeconds`, `totalCp` (null als geen enkele aanval het veld heeft), `totalAll` (tib + crystal + credits + RP), `perCp`, `perRt`. Opbrengst/CP en /RT rekenen alleen met de aanvallen die CP resp. RT hebben, zodat oude aanvallen het getal niet scheeftrekken. Per aanval in `attackList` ook `repairSeconds` en `rpGained`

### Loot-pagina
- Nieuwe kolommen RP, Totaal, RT ("45m" / "2u 05m"), Opbrengst/CP en Opbrengst/RT (per uur RT), alle sorteerbaar; onbekend = "—" en onderaan bij sorteren
- Gem/aanval telt RP nu mee: (tib + crystal + credits + RP) / aanvallen, consistent met Totaal
- Samenvatting met RP en totale RT; detailregels per aanval met RP, RT en CP
- Drie talen

## [5.35.0] — 2026-11-02

Server (website) + userscript-versie, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe pagina: Base Layouts (`/layouts`)
- Achter de enrollment-login (website-sessie); 🧩 Layouts in het menu van alle pagina's. Mix van Leo's BaseScanner (web) en BaseScanner AIO, als eigen implementatie
- `GET /api/layouts` (`server/layouts.py`): per stad de nieuwste LayoutScanner-scan van de eigen storage-scope (laatste 7 dagen, `ScanStorage.latest_scans`, cache per bestand op mtime + grootte) met layout-metrics, buit, CP en aanvalsstatus. Niets nieuws van de userscript nodig
- Layout: 16 rijen × 9 uit de scan-`tiles` (base62, 3 bits per veld; rij 0-7 base, 8-15 defense). Spots `7|6|5|4|3` Tib/Cry/Mix = lege base-velden met N tiberium- / crystal- / gemengde buren (8-buurt; 8 telt als 7). Power8 = lege velden met 8 lege buren, centra die elkaar niet raken. CY/DF = rij van onderen uit de gebouwen in de scan (mdb-ids GDI/NOD/Forgotten)
- Growth = eigen layout-score (per leeg veld tib-buren² + crystal-buren², / 10), **niet** de AIO-groeisimulatie
- Buit = gemiddelde van de gewonnen alliance-aanvallen op dat target (city id, anders coördinaat); zonder: schatting uit hetzelfde type + level in die wereld (gemarkeerd). CP = kosten van de eigen nieuwste aanval op het target (`cpCost` sinds 5.33.0), anders onbekend
- Aanvalsstatus: vernietigd / geclaimd (WatchList) / aangevallen na de scan / vrij
- Resource-tabs Tiberium / Crystal / Mixed / Power / Attack: sorteren op die resource en markeren de kolom; Attack sorteert op het grootste vrije blok en toont Rule OUT en buit
- Filters: eigen base of locatie + bereik (afstandskolom), CP-limiet, min. level, Player/Base/Outpost/Camp, scan-leeftijd. Alle kolommen sorteerbaar. "Get Layouts" = tegeloverzicht van alle gefilterde bases
- Klik op coördinaat = `[coords]` naar het klembord; Rule OUT (alleen in deze browser); Optimizer opent de layout in CnCOpt (alleen terrein)
- Drie talen (`ly*`-sleutels in `server/static/i18n.js`)

### Fix: oude i18n.js uit de browsercache
- Pagina's en scripts gingen zonder `Cache-Control` de deur uit; de browser cachete heuristisch (Last-Modified) en hield een pre-5.34 `i18n.js` onder de nieuwe `layouts.html` - elke `ly*`-sleutel verscheen ruw
- Alle pagina's en `static/*.js` nu met `Cache-Control: no-cache` (altijd revalideren, goedkope 304 via ETag) en de scripts met `?v=2` in de pagina's
- Tests: `tests/test_layouts.py`, `tests/test_web_auth.py` (cache-headers, cache-bust, alle gebruikte T()-sleutels bestaan), `tests/test_siteinfo.py`

## [5.34.0] — 2026-10-31

Userscript + `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Map Labels: spelernamen onder het game-label
- De spelernaam-labels onder camps en outposts stonden op het game-label ("Camp Lvl 25", onderaan de cel op het canvas getekend). Ze staan nu daaronder: top op `LABEL_TOP` = 1,25 celhoogte vanaf de bovenkant van de cel (was 0,95). In celhoogtes, dus het schaalt mee met de zoom
- Nieuwe instelling `/st config set maplabels.offset <n>` (celhoogtes vanaf de bovenkant van de cel, bijv. 1.5; 0.95 = de oude plek); standaard `auto`
- Test: `tests/map-labels.test.mjs`

## [5.33.0] — 2026-10-30

Userscript + server + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging (zie `docs/DEPLOY.md`, War Tracker).

### War Tracker
- Gebouwd op de bestaande Attack Tracker (geen tweede plugin die dezelfde rapporten leest): `plugins/attack-tracker.js` meldt nu ook **verloren** aanvallen. Per aanval extra: `won`, `outcome`/`destroyed` (header `ad.cr`, 1 = target vernietigd), `targetId` (header `obi` = city id, koppelt aan de LayoutScanner-scans), `cpCost` (`CalculateAttackCommandPointCostToCoord` vanaf de eigen base `bi`, berekend bij het loggen), `defenderHpStart/End` (`get_DefenderStart/EndHealthPercent`), wereldgrootte + sectoraantal (sector) en de eigen alliance-rol
- Chat na elke geslaagde POST: `[ST] Attack logged: Camp L27 @ 102:296` (verloren: `(lost)`); meer dan 3 tegelijk (achterstand): `[ST] 12 attacks logged`. Server onbereikbaar: de bestaande localStorage-outbox houdt ze vast tot de volgende flush
- CY%/DF% vernietigd: geen geverifieerde getter op een offense-rapport; de server accepteert `cyPct`/`dfPct` al, de userscript vult ze nog niet. Probe: `docs/probes/war-tracker-probe.js`
- Server: retentie 7 → **30 dagen**; de Attacks- en Loot-pagina's en Map Labels ⚔ tonen nog steeds alleen gewonnen aanvallen; de WatchList-claim vervalt alleen bij een gewonnen aanval. Oude records (zonder `won`/`destroyed`) tellen als gewonnen = vernietigd
- `GET /api/attacks`: nieuwe filters `result` (won/lost/all, default won), `sector`, `xMin/xMax/yMin/yMax`
- `GET /api/attacks/summary` (nieuw, `server/war.py`): alle Forgotten-targets van de scope met status open / aangevallen / vernietigd, per speler, per sector en per tunnel (voortgang). Open = gescand door een LayoutScanner (laatste 7 dagen, faction 4/5/6) en niet aangevallen in de periode; vernietigd vóór de periode = weg
- Pagina `/war` (Engels): samenvatting (targets, % vernietigd, aanvallen won/lost, loot, CP, meest actieve spelers), sectorkaarten, tunnelkaarten, targettabel met kleur (groen vernietigd, geel aangevallen, wit open), filters periode/sector/speler/type/coördinaten
- Toegang: rol CIC / Second Commander / Officer (`readOwnRole()`, meegestuurd bij `/st register` en met elke aanval, dus een degradatie gaat mee met de volgende aanval) of de whitelist `data/alliance/war-whitelist.json` (`{"playerIds": [...]}`, met de hand op de VPS, direct actief). Gecontroleerd bij elke paginalaad en API-call; anders 403. De 🛡 War-link in het menu verschijnt alleen bij toegang
- Rol-mapping: `get_IsFirstLeader` → cic, `get_IsAdmin` → second, `get_IsOfficer` → officer. Dat "admin" = Second Commander is een aanname - de probe bevestigt het
- Tests: `tests/test_war.py`, `tests/attack-tracker.test.mjs`

## [5.32.0] — 2026-10-30

Userscript + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe plugin: Spam Blocker
- `plugins/spam-block.js`, standaard aan. In een geopende mail staat een knop "Block sender" / "Absender blockieren" / "Afzender blokkeren" achter de knoppen van de game zelf (zelfde appearance als de knop waar hij achter staat). Klik: `[ST] Blocked: <naam>` in de chat, de lijst wordt direct opnieuw getekend zonder die afzender en het open bericht verdwijnt
- Puur client-side: `ClientLib.Net.CommunicationManager.SendSimpleCommand` (plus obfuscated aliassen, op referentie) wordt gewrapt; het antwoord op `IGMGetMsgHeader` gaat zonder de geblokte afzenders (`fi`) naar de delegate van de game. Er wordt niets verstuurd, verwijderd of als gelezen gemarkeerd; het enige extra request is een herhaling van de laatste `IGMGetMsgHeader` (een read) om de lijst te verversen
- Berichtvenster = `webfrontend.gui.mail.MailMessageDisplay` (probe 2026-10-30): de knop komt via `addAfter` direct na `btndelete` in de Composite met de actieknoppen (`btnback`, `btndelete`, `btnreport`, `btnforward`, `btnreplyall`, `btnreply`, `btn_close`). Gecachete mail stuurt geen `IGMGetMsg`, dus een scan van 1 s over de zichtbare root/desktop-children vindt het venster (verborgen overlays worden niet doorzocht); `IGMGetMsg` triggert alleen een directe scan
- Afzender wordt bij de klik gelezen uit de maildata op het venster (probe: obfuscated veld `__dS` met `Id`, `Type`, `Subject`, `From`, `To`, `Date`, `Read`, `FromId`, `ToIds`, …). Gezocht op vorm (object met `FromId` en `From`), niet op veldnaam: die verandert per build. Anders de header van de laatste `IGMGetMsg`. Alleen `Type` 0 (spelermail) is blokkeerbaar; systeemmail en eigen mail: knop uitgeschakeld. Na blokkeren drukt de plugin de `btnback` van de game zelf in
- Blocklist in config `SpamBlock.blocked` (`[{ id, name }]`, localStorage + GM-mirror)
- Blocklist-paneel (stijl Marker Nav, versleepbaar): toolbar-icoon "Block list" of `/st blocklist`. Per speler naam, id (of "op naam") en een Unblock-knop; de lijst ververst direct na elke wijziging, ook na blokkeren vanuit een mail
- Blokkeren op naam: invoerveld + Block (of Enter) bovenaan het paneel. Niet gecontroleerd tegen de game: opgeslagen als `{ id: null, name }` en gefilterd op afzendernaam (hoofdletterongevoelig); de eerste mail van die naam vult het id in
- `/st blocklist remove <naam>` deblokkeert vanuit de chat (naam of id, hoofdletterongevoelig); beide commando's in `/st help`
- De knop neemt naast de appearance ook breedte/hoogte, padding, font en layout-properties van `btndelete` over (alleen de appearance maakte hem groter dan de rest van de rij)
- Bekende beperkingen: de ongelezen-teller van de game telt geblokte mail mee; een inbox-pagina toont minder rijen als er geblokte mail op stond
- Tests: `tests/spam-block.test.mjs`

## [5.31.2] — 2026-10-29

Userscript + `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Tunnel & POI Analyzer: waardeloze POI's zonder bases verborgen
- Worthless POIs without nearby alliance bases are now hidden from the tunnel panel: een POI met real loss 0/h verschijnt alleen als er minstens één alliance-base binnen `tpa.guardrange` (5) velden staat - anders is er niets te verplaatsen. Waardevolle POI's en POI's met onbekende loss blijven altijd staan
- Het advies "geen alliance-base binnen N velden" (`tpaAdviceNoGuards`, en/de/nl) is weg: die situatie komt niet meer in de lijst
- Bases zijn alleen bekend uit kaartdelen die deze sessie in beeld waren: een waardeloze POI in een nog niet bekeken gebied verschijnt pas als je daar geweest bent
- Tests: `tests/tunnel-poi-analyzer.test.mjs`

## [5.31.1] — 2026-10-29

Userscript + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Tunnel & POI Analyzer: "blokkeerder" heet nu "spawn-risico"
- Lage bases in een tunnel-zone (base level meer dan de marge onder het vereiste tunnellevel) heten nu overal spawn risk / Spawn-Risiko / spawn-risico: ze blokkeren de tunnel niet zelf, ze laten lage camps in de zone spawnen
- Config-key `tpa.blockmargin` → `tpa.spawnmargin` (default 5). De oude key is nooit uitgebracht (5.31.0 was nog niet gedeployd), dus geen migratie
- Hernoemd in het paneel, `/st help`, `config/plugins.json`, `INSTALL_GUIDE.html`, `config/version.json` en `config/announcements.json` (en/de/nl); in de code `blockers` → `spawnRisks`, `blocksTunnel` → `spawnRisk`
- Tests: `tests/tunnel-poi-analyzer.test.mjs` (ook de config-key)

## [5.31.0] — 2026-10-29

Userscript + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe plugin: Tunnel & POI Analyzer
- `plugins/tunnel-poi-analyzer.js`, standaard aan: tunnel-icoon in de toolbar (of `/st tunnels`) opent een paneel (stijl Target Watch / Marker Nav). Kolommen: tunnel/POI, coördinaten, status, spelers, advies. Klik op een rij centreert de kaart (`centerMap`)
- Tunnel exit actief bij ≥ `tpa.players` (5) verschillende alliance-spelers met een base binnen `tpa.range` (5) velden (Euclidisch, zoals de Tunnel Info-cirkel). Per tunnel: aantal, namen, hoeveel er nog nodig zijn
- Spawn-risico: alliance-base in de zone met base level meer dan `tpa.spawnmargin` (5) onder het vereiste offense level van de tunnel (level − `POIActivationLevelDifference`, als Tunnel Info): vereist 30 → onder 25. Zonder marge was live bijna elke base een spawn-risico. Base level, geen offense: andermans offense is client-side niet leesbaar. Een base met spawn-risico telt wel mee als speler (regel uit de werkorder)
- Alliance-POI's: real loss uit PoiAnalyser's berekening; 0/h = waardeloos, bases binnen `tpa.guardrange` (5) velden kunnen verhuizen; een bewaker die ook een spawn-risico bij een tunnel is wordt gemarkeerd (⚠)
- Alleen gescand zolang het paneel open is (elke 3 s, alleen op de wereldkaart); wat gescand is wordt per sessie onthouden, rijen buiten beeld worden gedimd met hun laatst-gezien-tijd. Eigen POI's buiten beeld komen uit `get_OwnedPOIs()`
- Live gecontroleerd met `docs/probes/tunnel-poi-probe.js` (wereld 477): bases via de vis-getters `get_AllianceId`/`get_PlayerId`/`get_PlayerName`/`get_BaseLevel` (geen `get_BaseLevelFloat`); `get_OwnedPOIs()` `t` is al het EPOIType. Let op: de gepatchte `$AllianceId`/`$PlayerId` van het world-object geven live andere waarden (`$AllianceId` = player id, `$PlayerId` = kleine index) en worden hier niet gebruikt
- `lib/poi-util.js`: `poiDeltaContext` en `fetchPoiRanking` (uit PoiAnalyser gehaald, gedeelde ranking-cache, één request per POI-type tegelijk); `ownedPois()` geeft ook `worldType`
- Tests: `tests/tunnel-poi-analyzer.test.mjs`

### BaseInfo: nummering per speler gefixt
- De eigenaar van een base komt nu uit de vis-getter `get_PlayerId()`. De gepatchte `$PlayerId` was live een kleine index, waardoor bases van verschillende spelers één nummering konden delen (#1, #2, #3 over spelers heen)
- `lib/clientlib-patch.js`: de patch-definities `$PlayerId` en `$AllianceId` van `WorldObjectCity` verwijderd (verkeerde velden: `$AllianceId` bevatte het player id); `$Id` blijft
- Tests: `tests/base-info.test.mjs`

### Help en documentatie (v5.30.0 + v5.31.0)
- `/st help`: commando's `/st markers` en `/st tunnels`; nuttige instellingen `tunnel.color`, `tunnel.width`, `autorepair.interval`, `autorepair.buildings`, `tpa.players`, `tpa.range`, `tpa.guardrange`, `tpa.spawnmargin`; plugin-omschrijvingen TunnelInfo, AutoRepair en de scanners bijgewerkt (en/de/nl)
- Info-pagina (`config/plugins.json`): LayoutScanner/AllianceScanner (100 ms per base), TunnelInfo (kleur/breedte), SectorHud (sector vanaf het wereldcentrum), TunnelPoiAnalyzer (spawnmargin)
- `INSTALL_GUIDE.html`: nieuwe sectie "Nieuw in v5.30 en v5.31" in alle drie de talen

## [5.30.0] — 2026-10-29

Userscript + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe plugin: Marker-navigator
- `plugins/marker-nav.js`, standaard aan: pin-icoon in de toolbar (of `/st markers`) opent een paneel (stijl Target Watch) met de eigen kaartmarkers uit `alliance.get_Markers()` (gefilterd op `get_NamePlayerCreated()` = eigen speler): type (5 = Layout-reservering), tekst en coördinaten. Klik op een rij centreert de wereldkaart (`centerMap` uit target-board, nu geëxporteerd)
- Alleen gelezen zolang het paneel open is (elke 2 s, geen re-render zonder wijziging); geen `AllianceMarkerChange`-listener (crashte het spel), half-verwijderde markers worden overgeslagen
- Naam/omschrijving-getter nog niet bevestigd: `markerText()` probeert een paar namen; het eerste openen logt de `get_*`-methodes van een marker in de console
- Tests: `tests/marker-nav.test.mjs`

### Sector HUD: terug naar het beeldcentrum
- De reserveringsmarker-focus (5.27.1-5.29.0) is verwijderd: coördinaten = midden van het beeld, sector = richting vanaf het wereldcentrum (hub). Tooltip-regel `sectorHudReserveNote` en de marker-zin in `config/plugins.json` weg

### Scanners: poll-on-demand
- LayoutScanner/AllianceScanner: 100 ms tussen twee base-scans op de wereldkaart, 2 s in andere views (daar wisselt `set_CurrentCityId` de getoonde base - geen flikkering) (`scanDelayMs()` in `lib/scanner-util.js`)

### Tunnel Info
- Rode cirkel ("niet bereikbaar") dekkend en standaard 3 px; instelbaar met `tunnel.color` (#rrggbb) en `tunnel.width` (1-10)

### AutoRepair: buildings (nog niet live getest)
- Nieuwe config `autorepair.buildings` (standaard uit; `/st config set autorepair.buildings true|false`, elke keer opnieuw gelezen): `CityRepair.CanRepairAll(Vis.Mode.City)` → `RepairAll(City)`, per eigen basis, geen ghost/vreemde bases, console-log met CanRepairAll voor/na, chatregel "Auto Repair: buildings gerepareerd in Ghozt"
- Trigger na een aanval OP je basis: elke 5 s de spelvlag `city.get_isAlerted()` (dezelfde die PvpAlert leest, hier direct gelezen - werkt ook zonder PvpAlert); zo'n basis wordt elke 3 s geprobeerd tot hij gerepareerd is. Zolang hij nog aangevallen wordt of op slot staat schuift het venster van 3 min mee. Vangnet: de interval-check repareert ook buildings (niet bij een basis die nog aangevallen wordt)
- Zelfde guards als units: niet bij CombatSetup, niet bij `get_IsLocked()`. RepairGuard blokkeert `RepairAll(City)` al (CityRepair-fix in 5.29.0)
- Units-trigger: een basis op slot laat het venster nu ook meeschuiven i.p.v. na 3 min op te geven
- Tests: `tests/auto-repair.test.mjs` (City-route, config aan/uit, geen City-aanroep als hij uit staat, defensieve trigger met aanval + lockdown)

## [5.29.0] — 2026-10-23

Userscript + `config/plugins.json`, `config/version.json` en `config/announcements.json`. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Bevat ook 5.28.0, waarvan de versiebump nooit op `main` landde (de code wel, in 7b7dfeb).

### Nieuwe plugin: AutoRepair
- `plugins/auto-repair.js`, standaard uit (`/st plugin enable auto-repair`). Repareert alleen offense-units: `city.get_CityRepairData().CanRepairAll(Vis.Mode.ArmySetup)` → `RepairAll(ArmySetup)` - de weergave wordt nooit omgezet
- Direct na een eigen aanval: een doorgeefluik op `SendCommand`/`SendSimpleCommand` ziet `InvokeBattle` en probeert de aanvallende basis (`battleSetup.a`) elke 3 s tot hij gerepareerd is of 3 min voorbij zijn. Vangnet: elke `autorepair.interval` minuten alle eigen bases (standaard 5, minimaal 1)
- Nooit als het aanvalsscherm open staat (CombatSetup) of de basis `get_IsLocked()` is. Chatregel per reparatie; `/st status` toont interval, laatste reparatie en reden van overslaan
- Live getest door Wilco (2026-10-23)

### Wederzijdse uitsluiting
- `PluginManager`: plugin-eigenschap `excludes` - aanzetten zet de andere eerst uit (opgeslagen) met een chatregel; `resolveConflicts()` bij het opstarten: staan beide aan, dan gaat de plugin met `yieldsOnConflict` uit. AutoRepair ↔ RepairGuard, RepairGuard wint

### Fix: RepairGuard
- `ClientLib.Data.CityRepair.prototype` staat nu in de lijst gewrapte prototypes: `RepairAll`/`RepairAllUnits` daarop waren alleen via de knop-terugval geblokkeerd (`CanRepairAll` blijft ongemoeid)

- Tests: `tests/auto-repair.test.mjs`, `tests/plugin-manager.test.mjs`, `tests/test_siteinfo.py`

## [5.28.0] — 2026-10-21

Userscript + website (`server/static/info.html`, `server/static/i18n.js`); `config/version.json` en `config/announcements.json` gewijzigd. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Plugins-paneel in de toolbar
- Nieuwe knop "Plugins" in de toolbar-grid, boven "Config": één rij per plugin (naam, korte beschrijving, aan/uit-schakelaar), in `/st help`- en info-pagina-volgorde. Een schakelaar doet hetzelfde als `/st plugin enable|disable`, inclusief de chatregel (`lib/plugin-panel.js`)
- Korte beschrijvingen uit `config/plugins.json` `short`, door `build.js` ingebakken als `__ST_PLUGIN_SHORT__` (alleen `short`; de lange teksten blijven op de server)
- Het tandwiel wisselt de lijst voor een checklist van welke plugins het paneel toont; ook via `/st menu add|remove <plugin>` (nieuw commando, in `/st help` en op de info-pagina). Opgeslagen als config `menu.hidden` (standaard leeg: een nieuwe plugin verschijnt vanzelf)

### Plugins live aan/uit
- `lib/plugin-manager.js` (`PluginManager`): gedeeld door startup, `/st plugin enable|disable` en het paneel. Een start die faalt wordt weer gestopt (`running` false, volgende enable probeert opnieuw) en niet als aan opgeslagen; de speler krijgt de fout in de chat i.p.v. "aangezet"
- `stop()` ruimt nu ook de eigen `/st`-commando's op (`Cli.unregister`): AllianceScanner, FormationSaver, KillInfo, LayoutScanner, TargetBoard, WatchList. CampTracker meldt na herstart niet meer het #1-kamp als nieuw; WatchList reageert niet meer op `notifyDefeated` als hij uit staat
- Plugins met een blok in het info-paneel van de game (Wavy, LootSummary, PoiAnalyser: `appearsOnSelect`) tonen het pas bij opnieuw selecteren; live aanzetten zegt dat in de chat
- Tests: `tests/plugin-manager.test.mjs`, `tests/formation-saver.test.mjs`, `tests/online-state.test.mjs`, `tests/watchlist.test.mjs`

## [5.27.4] — 2026-10-20

Userscript-only (geen server-wijziging; `config/version.json` en `config/announcements.json` zijn wel gewijzigd). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Fix: Sector HUD
- fix: marker event handler crashed the game when removing a reservation marker; removed event listener, tick-only fallback.
- `plugins/sector-hud.js`: geen `add_AllianceMarkerChange`/`remove_AllianceMarkerChange` meer. De tick van 1 s leest `get_Markers().l`, elke marker in een eigen try/catch (kapotte objecten overgeslagen); geen geldige type-5-marker → het midden van het beeld. Een verplaatste marker staat binnen 1 s in de HUD. Tests: `tests/poi-sector.test.mjs`

## [5.27.2] — 2026-10-20

Userscript-only (geen server-wijziging; `config/version.json`, `config/announcements.json` en `config/plugins.json` zijn wel gewijzigd). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Sector HUD: eigen reserveringsmarker
- De coördinaat (met sector en POI-regel) in de HUD is die van je eigen reserveringsmarker als je er een hebt: alliance-marker met `get_Type() === 5` en `get_NamePlayerCreated()` gelijk aan `get_Player().get_Name()`, getoond als `📌 116:318`. Zonder marker: het midden van het beeld, zoals voorheen. Linksklik plakt de getoonde coördinaat
- Markers via `get_Alliance().get_Markers().l` (getters, geen ruwe keys); bijgewerkt op `AllianceMarkerChange` (delegate `ClientLib.Data.AllianceMarkerChange`), niet per tick. Type 5 = reservering is live afgeleid (2026-10-20); het spel heeft er geen benoemd enum voor (`RESERVE_MARKER_TYPE`)
- Tests: `tests/poi-sector.test.mjs`

## [5.27.1] — 2026-10-20

Userscript + website (`server/static/targets.html`); `config/version.json` en `config/announcements.json` gewijzigd. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Target Watch: level met één decimaal
- Het level werd overal afgekapt (`Math.floor`): een base van 30.9 stond als "L30". Nu één decimaal, zoals de game het toont, hele levels zonder ".0" (`L30.9`, `L31`)
- Bron: TargetWatcher stuurt `targetLevel` met één decimaal (`roundLevel`; de server nam al een float aan, `TargetWatchPayload.targetLevel: float`). Weergave: Target Board in de game (`formatLevel`) en de website `/targets` (`fmtLevel`). Map Labels vergelijkt levels nog steeds als heel getal - ongewijzigd
- Spelers op een oudere versie sturen nog hele getallen; die staan als `L30` tot ze bijgewerkt zijn. Tests: `tests/toolbar.test.mjs`

### Build
- `dist/` opnieuw gebouwd (de `@description` zonder STABS stond al in 5.27.0)
- `@updateURL`/`@downloadURL` blijven op `raw.githubusercontent.com`. Gemeten (2026-10-20): GitHub raw `Cache-Control: max-age=300` (max 5 min oud), jsDelivr `@main` `max-age=604800, s-maxage=43200` (CDN 12 uur, browser 7 dagen) - jsDelivr zou updates juist langer vertragen

## [5.27.0] — 2026-10-19

Userscript-only (geen server-wijziging; `config/version.json` en `config/announcements.json` zijn wel gewijzigd). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Licentie (commits `chore: relicense to GPL-3.0` en `fix: replace third-party code without a compatible license`)
- MIT → **GPL-3.0-or-later**: GPL-tekst in `LICENSE`, SPDX-header in elk bestand in `lib/` en `plugins/`, `@license` in de userscript-header, `package.json`, README en CONTRIBUTING
- Bronvermelding van de oorspronkelijke Shockr Tools (`blacha/st`, MIT, © 2020 Blayne Chard): `NOTICE` met de MIT-tekst en de negen bestanden die ervan afgeleid zijn, een "Portions derived from"-regel in die bestanden, NOTICE ook in het geïnstalleerde userscript. README noemt het geen clean-room-herbouw meer
- "A note on licensing and attribution" in README en NOTICE; inventaris van code van derden in `docs/LICENTIES_DERDEN.md`
- Vervangen omdat de licentie het niet toeliet: Sector HUD (`sectorNo`, `viewCenter`, coördinaten plakken/springen - WarChiefs is CC-BY-NC-SA; de getoonde coördinaat is nu de cel die echt onder het midden ligt, kan 1 hoger zijn dan voorheen), Chat Helper (eigen auto-tag-code, zelfde gedrag), PvP-alarm (eigen favicons, CC0-alarmgeluid "Alarm 2_9.wav" van Joao_Janz, freesound 478295). Movable Menu regel voor regel vergeleken met MovableMenuOverlay: geen gedeelde code
- TABS heeft geen licentie (alleen NetquiK's pack is GPL): de originelen blijven buiten git (`legacy/*.user.js` in `.gitignore`)

### STABS
- STABS fase 1 gebouwd maar uitgeschakeld — TABS wordt apart onderhouden. Code in `plugins/stabs.js`, `plugins/stabs-stats.js`, `plugins/stabs-window.js` blijft staan (`defaultEnabled: false`, niet in `/st help`, de Shockr-knop of `config/plugins.json`); `/st plugin enable stabs` zet hem voor tests aan

### Overig
- `/st status`: een plugin kan met `statusState()` een eigen toestand tonen in plaats van "aan" (STABS naast TABS: "inactief — TABS gedetecteerd")
- `lib/toolbar.js`: icoon `sim` (gekruiste zwaarden)

## [5.26.1] — 2026-10-18

Userscript-only (geen server-wijziging; `config/version.json` en `config/announcements.json` zijn wel gewijzigd). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

- Shockr-knop van 32×32 naar 40×40 (schild-icoon 20 → 25 px), zodat hij even groot oogt als de MaelstromTools-knop ernaast

## [5.26.0] — 2026-10-18

Userscript-only (geen server-wijziging; `config/version.json`, `config/announcements.json` en `config/plugins.json` zijn wel gewijzigd). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Shockr-knop (`lib/toolbar.js`, `lib/drag.js`)
- Eén gedeelde knop (schild met bliksem, 32×32, blauwe TA-stijl) in plaats van een zwevende knop per plugin. Klik → raster van 2 kolommen met de geregistreerde panels, daaronder een brede **Config**-knop (kiezen tussen export en import, `ConfigTransferPanel.openMenu`). Esc, klik buiten het raster of klik op een item sluit het
- Versleepbaar, positie in `toolbar.x`/`toolbar.y`; standaard linksboven net onder de oude UC-plek (80, 46). Lib-module, geen plugin: altijd aanwezig, ook als niets zich registreert (dan alleen Config)
- API: `toolbar.register({ id, icon, label, onClick, isAvailable })` / `unregister(id)`; `label` mag een functie zijn (i18n), `isAvailable()` false verbergt het item
- Help registreert zich met een "?"-icoon (opent altijd de popup, los van `help.popup`)

### UpgradeCalc
- De eigen "UC"-knop is weg; UC registreert zich met een rekenmachine-icoon. Buiten een eigen base geeft het item een chatregel. Panel-logica ongewijzigd. `UpgradeCalc.buttonLeft/Top` blijven in de config staan maar worden niet meer gebruikt (en staan niet meer onder "nuttige instellingen" in `/st help`)

### TargetBoard (`plugins/target-board.js`, nieuw, plugin 24)
- In-game versie van de Target Watch-pagina: radar-icoon in de Shockr-knop of `/st targets`. Kolommen Target (naam + coördinaten), Level, Kijkers (aantal + namen), Laatst gezien (relatief: "2 min", "1 u"); ≥2 kijkers = oranje rij. Klik op een rij → wereldkaart, gecentreerd op het target. Titel: aantal + "ververst om HH:MM:SS"
- Data: `GET /api/target-watch/{worldId}` met de persoonlijke key (eigen alliance, huidige wereld). Niet `/api/targets`: dat endpoint vraagt een website-sessie (cookie), die de game-pagina niet heeft. `/api/target-watch*` heeft al CORS voor de game-pagina (TargetWatcher gebruikt het)
- Requests alleen zolang het panel open is: één bij openen, dan elke 20 s; dicht = timer weg. Zonder server/key (`api.isConfigured`, dezelfde check als TargetWatcher) geen toolbar-item
- Panel versleepbaar aan de titelbalk (`TargetBoard.x/y`), ✕ en Esc sluiten
- Er is geen "Aanvallers"-kolom: Target Watch-data kent alleen kijkers (ook het dashboard toont alleen Watchers)

## [5.25.0] — 2026-10-18

Userscript + server (`@grant GM_getValue`/`GM_setValue` - Tampermonkey vraagt bij de update één keer om die toestemming; nieuw `POST /api/enroll/restore`, CORS-header op `GET /api/version`). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`. Geen nginx-wijziging nodig (zie `docs/DEPLOY.md` §13).

Aanleiding: Wilco werkte het script bij via Tampermonkey → Importeren. Tampermonkey maakt het script dan als NIEUW aan (ander script-id) en de GM-storage van het oude is weg - de GM-mirror (hieronder) helpt daar niet tegen. Spelers moeten kunnen updaten zonder hun key te verliezen, liefst zonder er iets voor te doen.

### GM-mirror van de config
- localStorage is per gamehost (`cncappXX`), de opslag van Tampermonkey niet. Nieuw `lib/bootstrap.js` draait in de Tampermonkey-sandbox, injecteert de bundle in de pagina en spiegelt de config via window-events (`st-gm-request`/`st-gm-config`/`st-config-changed`) naar GM-storage; `lib/config.js` voegt bij het opstarten samen (`mergeWithGm`: alleen-GM komt binnen, alleen-lokaal blijft, hier ongewijzigd sinds de laatste sync maar elders gewijzigd → GM wint, conflict → lokaal wint; een sleutel die in GM ontbreekt wist nooit een lokale)
- Een wereld op een andere server start dus met je config in plaats van leeg; een instelling die je op één server wijzigt nemen de andere bij de volgende herlaad over
- `build.js` wikkelt de bundle in `__stBundle()` en start hem via `stBootstrap()`; zonder GM-storage (harnassen) werkt Config op localStorage alleen

### Auto-update via de header
- `build.js`: `@updateURL` en `@downloadURL` wijzen naar `raw.githubusercontent.com/Ghoztmaster/shockr-ta-tools/main/dist/shockr-ta-tools.user.js` (branch `main`). Tampermonkey controleert daarmee zelf (standaard dagelijks) en werkt bij een hogere `@version` in-place bij - script-id en GM-storage blijven. Ze hebben nooit eerder in `build.js` gestaan (git-log: alleen de Basescanner-bestanden in `dist/` hadden ze), dus er is niets bewust verwijderd
- **Eenmalig**: 5.24.0 en ouder hebben de velden niet, dus 5.25.0 moet nog één keer met de hand geïnstalleerd worden - plakken in de Tampermonkey-editor, NIET via Importeren. Daarna gaat het vanzelf

### In-game melding bij een nieuwe versie
- Nieuw `lib/update-check.js`: na het laden één `GET {api.url}/api/version` (het bestaande publieke endpoint voor `config/version.json`; de game-pagina haalde dat bestand nog nergens op) en een semver-vergelijking per getal (`5.26.0 > 5.9.0`). Nieuwer → één keer per pagina-laad in de chat: `[ST] Nieuwe versie X beschikbaar. Tampermonkey-menu → "Controleren op updates" (je instellingen blijven behouden).` Niet nieuwer, geen server-URL of een mislukte fetch → stil
- De bundle draait in de pagina (bootstrap injecteert hem), dus `GM_info` is er niet: de eigen versie is `ST_VERSION`. Server-URL = dezelfde als de plugins (`api.url`, anders de standaard uit 5.24.0)
- Server: `GET /api/version` draagt nu `Access-Control-Allow-Origin` voor de game-domeinen (nginx heeft voor dit pad geen CORS-blok; zonder header ziet de userscript alleen een netwerkfout)

### Key terugzetten bij /st register
- Paneel: tweede optie "Ik heb mijn key nog" (link onder het formulier, klapt een veld + knop uit). Submit → `POST /api/enroll/restore` met `{playerId, key}`. Klopt → key opgeslagen via de bestaande Config (localStorage + GM-mirror), "✅ Key hersteld"; klopt niet → "❌ Key niet geldig", niets opgeslagen
- Server (`server/main.py`, `RestorePayload` in `player_keys.py`): verifieert tegen de opgeslagen bcrypt-hash (`PlayerKeyStore.verify`, dezelfde check als de website-login); geeft niets uit en wijzigt niets. Onbekende speler, ingetrokken key of verkeerde key → altijd dezelfde 403 `Key not valid`. Eigen rate-limit `restore_limiter`: 5 pogingen per uur per IP (ook een juiste key telt mee). CORS in de app zelf (ook op 403/429, en een OPTIONS-preflight), alleen voor `https://*.alliances.commandandconquer.com`
- `lib/api-client.js`: `restoreKey(key)`, zelfde foutafhandeling als `enroll()`

### Export-prompt na registratie
- Na elke geslaagde registratie (nieuw of hersteld) toont het paneel de `/st config export`-tekst (dezelfde `exportConfig()` als het commando - bevat `api.playerkey`, gecontroleerd in de test) met de uitleg "Bewaar deze code ergens veilig …" en een Kopieer-knop. De tekst wordt ná het opslaan van de key opgebouwd

### GM-mirror: diagnose bij gewiste config
- `lib/config.js`: localStorage leeg én GM-mirror leeg én een `-gm-sync`-marker aanwezig → één console-regel (`CONFIG_LOST_MESSAGE`) en `config.configLost = true`; `main.js` zet dezelfde boodschap ook in de chat (een speler kijkt niet in de console). De merge-logica (`mergeWithGm`, `_readSync`, `_writeSync`) is ongewijzigd

### Documentatie
- `INSTALL.md` (NL/DE) en `README.md` (EN): sectie "Updaten zonder je instellingen te verliezen" + probleem-item "no server configured na een update". `ALLIANCE_GUIDE.md` uit de werkorder bestaat niet; dit zijn de bestaande handleidingen. De werkorder noemt `/st export`/`/st import`; de echte commando's zijn `/st config export`/`/st config import` en zo staan ze in alle teksten
- Info-pagina: troubleshooting-rij 14 (key kwijt na Importeren) in EN/DE/NL
- `docs/DEPLOY.md` §13: restore-endpoint + version-CORS, waarom er GEEN nginx-blok bij mag

### Tests
- `tests/config-mirror.test.mjs` (merge-regels, events, end-to-end met de gebouwde `.user.js` in een sandbox + pagina)
- `tests/update-check.test.mjs` (semver, endpoint, stil bij fouten, één melding), `tests/config-transfer.test.mjs` (restoreKey: opslaan/403/429, export bevat de key), `tests/config-mirror.test.mjs` (diagnose wel/niet), `tests/test_enroll.py` (restore 200/403/429, CORS alleen voor de game-origin, preflight, `/api/version`-CORS)

## [5.24.0] — 2026-10-14

Userscript + server (`POST /api/enroll` kent het veld `replace`). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

Aanleiding: na de update naar v5.23.2 was `api.url` kwijt en moest opnieuw geregistreerd worden. Onderzoek: de config staat sinds de eerste versie in de localStorage van de gamepagina onder `st-config` (geen Tampermonkey-opslag, `@grant none`), en geen versie wist of migreert hem. localStorage geldt per host (`cncappXX`), dus een wereld op een andere host begint leeg. Opnieuw registreren maakt bovendien de oude key ongeldig, ook op de andere host.

### Standaard api.url
- `lib/api-client.js`: `DEFAULT_API_URL = 'https://packetlab.nl/shockr'` als `api.url` niet is ingesteld; `/st config set api.url` overschrijft hem. Alle plugins lezen de URL via `api._url`
- `/st help` en de info-pagina noemen de standaard

### /st config export | import
- Nieuw `lib/config-transfer.js`. `/st config export` opent een venster met de hele config als één regel tekst (`{"st-config":{...}}`, incl. de persoonlijke key) met een Kopieer-knop en de waarschuwing dat de tekst nooit gedeeld mag worden
- `/st config import <tekst>` zet hem terug; `/st config import` zonder tekst opent een plakveld (de chat-invoer van het spel is mogelijk te kort voor een volledige config). Geïmporteerde sleutels overschrijven, andere lokale sleutels blijven staan. Chatbevestiging met het aantal en "herlaad de game (F5)"
- `lib/cli.js` geeft handlers nu ook de ruwe tekst na het commando mee (spaties in JSON-waarden blijven behouden)

### Waarschuwing bij opnieuw registreren
- `/st register` met een bestaande key: "Je hebt al een key. Opnieuw registreren maakt de oude ongeldig. Doorgaan?" met Doorgaan / Annuleren; pas na Doorgaan wordt een nieuwe key aangevraagd
- Bestaande key in deze browser (van deze speler): de vraag komt direct, er gaat niets naar de server
- Geen key hier maar wel op de server (andere host/browser): de userscript stuurt `replace: false`, de server antwoordt `409 Already registered` (pas na een geldige code en alliance, dus niet publiek op te vragen) en het venster vraagt alsnog. Oudere userscripts sturen geen `replace` en vervangen zoals voorheen

### Info-pagina
- Troubleshooting-rij 13: config kwijt na wisselen van wereld → `/st config export` / `/st config import`
- Commando-referentie: `/st config export` en `/st config import [tekst]`

### Tests
- `tests/config-transfer.test.mjs` (export/import, standaard-URL, waarschuwing bij opnieuw registreren) en `tests/test_enroll.py` (409, bevestigd vervangen, oude userscripts, geen lek zonder code)

## [5.23.2] — 2026-10-14

Userscript + server (nieuwe `config/plugins.json`, `/api/info` geeft `plugins` mee). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Info-pagina: sectie 🔌 Plugins
- Nieuw `config/plugins.json`: alle 23 plugins met `name`, `slug` (= wat `/st plugin list` toont), `defaultEnabled`, `replaces` (oud script of `null`) en `short`/`long` in EN/DE/NL. Wordt net als de andere config-bestanden opnieuw gelezen bij wijziging (`server/siteinfo.py`, geen restart)
- Per plugin een uitklapbare rij (`<details>`): ingeklapt naam + korte beschrijving + standaard aan/uit; uitgeklapt de uitgebreide beschrijving, "Vervangt: …" of "—" en `/st plugin enable|disable <slug>`. Uitgeklapte rijen blijven open bij een taalwissel
- Desktop: rechterkolom onder de commando's. Mobiel (< 900 px): één kolom, Plugins tussen de changelog en de roadmap
- Test: `config/plugins.json` moet precies de plugins uit `lib/main.js` bevatten, in dezelfde volgorde, met slug = kebab-naam en de juiste standaardstatus

### Fix LootSummary: dubbele loot-tabel
- Oorzaak: MaelstromTools met "Show lootable resources" tekent dezelfde tabel (LootSummary heeft die layout overgenomen) in dezelfde FG-infopanelen. LootSummary zelf voegt maar één grid toe
- LootSummary herkent de MaelstromTools-wrapper (`__MTCity_NPCBase` / `__MTCity_NPCCamp` op `RegionNPCBaseStatusInfo` / `RegionNPCCampStatusInfo`) en toont dan niets, met één console-regel. Shockr-versie gebruiken: "Show lootable resources" uitzetten in MaelstromTools
- Troubleshooting-rij 12 op de info-pagina met die oplossing

## [5.23.0] — 2026-10-14

Alleen userscript (geen API-wijziging). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Nieuwe plugin PvP Alert (vervangt CENTER DRIVEN PvP Alert Status v1.00)
- `plugins/pvp-alert.js`, standaard aan (`/st plugin enable|disable pvp-alert`). Functie voor functie overgenomen: elke 5 s, alleen als het venster geen focus heeft, alle eigen bases via `City.get_isAlerted()` (de aanvalsvlag van het spel zelf); bij een aanval tab-titel `ALERT - Base <naam> under attack!` (EN/DE/NL), het alarm-favicon en de sirene; terug in het spel (focus) → titel, favicon en sirene terug. Geen game-code gepatcht
- Sirene: `enable_sound` van het origineel is nu de instelling `PvpAlert.sound` (standaard aan, staat in `/st help` onder nuttige instellingen)
- Favicons en sirene zijn de data-URI's uit het origineel (`plugins/pvp-alert-assets.js`, ~31 kB)
- Fixes t.o.v. het origineel: (1) het origineel zette `was_attacked` al in de scan-lus, vóór de check `is_alerted && !was_attacked` - het alarm ging daardoor nooit af; nu één alarm per aanval, reset bij terugkomst; (2) het eigen favicon van het spel wordt teruggezet (het "relax"-icoon van het origineel alleen als het spel er geen heeft) en er wordt één `<link>` hergebruikt i.p.v. per alarm een nieuwe; (3) de titel van vlak vóór het alarm wordt teruggezet
- Console: `[ST] PvP Alert: (unknown) attacks <base>` zodra de aanvalsvlag van een base aangaat (ook met focus). De aanvaller staat niet in de aanvalsvlag van de client, dus de naam is onbekend
- `/st status`: "bewaakt je bases (sirene aan/uit)" of "ALARM: base … wordt aangevallen"
- Raakt PlayerStatus/CampTracker/MapLabels niet (eigen bases, alleen titel/favicon)
- Tests: `tests/pvp-alert.test.mjs`

## [5.22.1] — 2026-10-14

Userscript + statische info-pagina (geen API-wijziging). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Info-pagina: commando-referentiekaart
- `server/static/info.html`: tweede kolom (`aside.col-side`, sectie "⌨ Commands") naast de bestaande inhoud, zelfde sectiestijl. Commando's en instellingen als `<code>` (Engels, letterlijk te typen), beschrijvingen via i18n (`infoCmd*`/`infoSet*` in `server/static/i18n.js`, EN/DE/NL). Desktop: `grid` 1fr + 320-400 px; onder 900 px onder elkaar (kaart onder de info), onder 420 px staat elke beschrijving onder zijn commando. Bestaande secties ongewijzigd
- **`/st plugin list` bestond nog niet** (de `plugin`-handler kende alleen enable/disable en gaf de usage-regel) - toegevoegd in `lib/main.js`: één regel per plugin `<naam>: aan/uit`, namen met koppelteken zoals `/st help`. Ook in `/st help` (`helpPluginList`) en de usage-regel. `lib/cli.js` ongewijzigd

### Fix Chat Helper: deed niets in de live game
- Live (5.22.0): plugin aan, maar `840:293` + spatie werd niet getagd. 5.22.0 luisterde alleen op `document` (bubble-fase) en schreef direct in de DOM. Oorzaak niet live vastgesteld - vermoedelijk vangt de qooxdoo-toetsafhandeling van het spel de events eerder af, en/of houdt het qx-veld zijn eigen waarde bij
- Nu: de chat-invoer via dezelfde route als `/st` (`lib/cli.js`: `getChat().getChatWidget().getEditable()` → content element → DOM-element), listeners OP dat element, elke 2 s opnieuw gekoppeld als het spel het element vervangt; gemarkeerd met `data-st-chathelper="chat"` zolang gekoppeld. Console: `[ST] ChatHelper: chat input hooked (<input type=text>)`, of één waarschuwing zolang hij niet gevonden wordt. `/st status` toont "chat-invoer gekoppeld / NIET gevonden"
- Schrijven via `setValue()` van het qx-widget (zoals TA_Coords_Button de chat vult), zodat widget en DOM gelijk blijven
- Mail/forum en andere tekstvakken: `window`-listeners in de capture-fase (vóór de afhandeling van het spel); het gekoppelde chatelement slaan die over, zodat niets dubbel gebeurt
- `[data-st-chathelper]` was in 5.22.0 altijd 0: de plugin maakte toen geen DOM-elementen en zette nergens een markering. Dat zegt dus niets over 5.22.0; vanaf nu is 1 = gekoppeld
- Tests: `tests/chat-helper.test.mjs` (nagebootst qx-chatwidget: koppelen, later verschijnend element, tagging via setValue, geen dubbele afhandeling, `/st` onaangeroerd, mail via window capture)

### Fix Chat Helper (2): chat-invoer werd live nog steeds niet gevonden
- Live met de eerste 5.22.1-fix: plugin start, maar `[data-st-chathelper]` = 0 en `840:293` + spatie niet getagd. De exacte DOM van de huidige client is niet live bekeken (geen toegang vanuit de ontwikkelomgeving); de hook is daarom op alle plausibele oorzaken robuuster gemaakt:
  - `findChatInput()`: is het DOM-element van `getEditable()` geen `<input>` (wrapper-div), dan het tekstvak daarbinnen; geen `getEditable()` of geen tekstvak → het eerste tekstvak in de DOM van de chatwidget zelf (content- of container-element, qx 1.x-3.x)
  - `focusin` (window, capture): een `<input>` binnen de chatwidget die focus krijgt wordt gekoppeld, ongeacht hoe het spel het veld bouwt (console: `hooked via focus`)
  - doelelement via `composedPath()[0]` (shadow DOM / retargeting), en `<input type=search>` / zonder type telt ook als chatregel
  - schrijven zonder gevonden qx-widget stuurt een `input`-event, zodat het qx-veld de getagde tekst overneemt i.p.v. de oude te versturen
- Diagnose in de console (eenmalig): na 5 mislukte pogingen (10 s) `[ST] ChatHelper: chat route - getChat: ok · getChatWidget: … · getEditable: … · editable content <…>` - per stap wat de route oplevert; en bij de eerste toets terwijl de chat niet gekoppeld is: in welk element getypt werd en of dat in de chatwidget zit. Werkt het live nog niet, dan zeggen die twee regels waar het vastloopt
- Tests: wrapper-div, chatwidget-DOM-fallback, koppelen via focus, composedPath

## [5.22.0] — 2026-10-14

Puur client-side, geen server-wijziging. Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Chat Helper (nieuw, `chat-helper`, standaard aan)
- Vervangt C&C: Tiberium Alliances Chat Helper Enhanced Yiannis Mod 3.2.3 (Netquik-fixes). `plugins/chat-helper.js`, functie voor functie uit de broncode overgenomen:
  - auto-taggen: spatie in een chatregel, Enter in een mail/forum-textarea, Alt+1 in een textarea. Coördinaten `123:456` / `123.456[:x]` → `[coords]` (het spel maakt die klikbaar → springt naar de locatie), http(s)-urls → `[url]`, `[p]..[/p]` → `[player]`, `[a]..[/a]` → `[alliance]`. Zelfde regexen als het origineel - coördinaten dus 3-4 cijfers aan beide kanten
  - Alt-sneltoetsen in elk tekstvak: Alt+2 url-popup, Alt+p/3 `[player]`, Alt+a/4 `[alliance]`, Alt+b/i/u/s, Alt+0 alle tags weg; om selectie, om het woord bij de cursor, of een leeg paar. Browser-Alt-menu's onderdrukt (`ChatHelper.suppressAltKeys`, standaard true)
  - contactlijst voor whispers: `/whisper Gh` vult aan tot een contact; onbekende naam → "toevoegen?"; `/add <naam>`, `/del <naam>`, `/del all`, `/list` / `/contacts`, `/chelp`
  - opslag: localStorage `chatHelper` - de sleutel en het formaat van het origineel, dus een bestaande contactlijst komt mee (oude `myContacts` wordt gemigreerd zoals het origineel deed)
- **Samenspel met `/st`**: geen `document.onkeydown`/`onkeyup`-overschrijving (het origineel deed dat), alleen `addEventListener`, en een regel die met `/st` begint wordt nooit aangeraakt (auto-taggen zou `/st config set api.url https://…` in een `[url]`-tag zetten). `lib/cli.js` ongewijzigd. Enter op een chat-helper-commando wordt in de capture-fase afgehandeld en niet verstuurd
- `/st plugin disable chat-helper` haalt alle listeners weg - chat is weer standaard
- **Afwijkingen, bewust**: help en contactlijst als lokale chatregels (EN/DE/NL) i.p.v. `alert()` (bevestigingen en de url-popup blijven browser-dialogen); `/add`/`/del` wachten op een naam (het origineel vuurde op de eerste spatie: "  is not in your contacts list"); een geannuleerde delete meldt niets; "toevoegen?" bij een whisper één keer per naam per sessie (het origineel vroeg het bij elke spatie); commando's werken ook met Enter
- **Niet gebouwd - staat niet in de broncode**: timestamps bij chatberichten, extra scrollback, kleuren. De werkorder noemde ze als indicatie; de broncode (de waarheid volgens de werkorder) heeft ze niet
- Geen game-code gepatcht. Niet live geverifieerd: of de game-chat het Enter-commando nog ziet na `preventDefault` + `stopPropagation` in de capture-fase, en `[coords]`-rendering met een `:naam`-suffix. Tests: `tests/chat-helper.test.mjs`

## [5.21.0] — 2026-10-14

Userscript + statische info-pagina (geen API-wijziging). Deploy op de VPS volgens de staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Loot Summary (nieuw, `loot-summary`, standaard aan)
- Vervangt MHTools Tiberium Alliances Available Loot Summary + Info 1.8.3.9. `plugins/loot-summary.js`
- Tabel onderaan het info-paneel van een geselecteerd Forgotten camp / outpost / base (`RegionNPCCampStatusInfo` / `RegionNPCBaseStatusInfo`, zelfde plek als Wavy), **layout van MaelstromTools** (`updateLoot` / `createResourceLabels` - het overzicht dat naast MHTools in het spel staat): qx `Grid(5, 5)`, witte tekst, icoon vóór elke waarde, kolommen Research · Tiberium · Crystal · Credits · Som (iconen `ui/common/icn_res_research/tiberium/chrystal/dollar.png` + `icn_build_slots.png` via `FileManager.GetPhysicalPath`, 20×20). Rijen:
  - `Possible attacks from this base (available CP): N` = `floor(get_Player().GetCommandPointCount() / CP)`
  - `Lootable resources:` (vet), `per CP:` (waarde / CP), `2nd run:` (/ 2×CP), `3rd run:` (/ 3×CP) - vet alleen bij modifier ≤ 1, zoals Maelstrom
  - CP = `get_CurrentOwnCity().CalculateAttackCommandPointCostToCoord(x, y)` (huidige eigen base, zoals Maelstrom - niet meer de dichtstbijzijnde)
  - buiten aanvalsbereik van de huidige base: `Target out of range, no resource calculation possible`; tijdens laden: `Calculating resources...`
  - getallen met de eigen formatter van het spel (`formatNumbersCompact`), zoals Maelstrom
  - Shockr-extra (werkorder): regel `11 CP from <base>`, en de Som van `Lootable resources` en `per CP` groen/rood t.o.v. de targets die je deze sessie bekeek (max 30; neutraal tot er 3 bekend zijn)
- Spelerbases krijgen geen sectie: die info-widgets worden niet gehookt
- **Afwijking van de werkorder**: `get_LootTiberium()` e.d. bestaan niet in de client. De loot-formule is identiek in MHTools (`getLoots`) en MaelstromTools (`getResourcesPart`):
  - loot = voor elk gebouw en elke verdedigingsunit (aanval telt niet): `get_HitpointsPercent() × Count` over `get_UnitLevelRepairRequirements()`, per `EResourceType` (1 tib, 2 crystal, 3 credits, 6 research)
  - **Totaal = research + tib + crystal + credits** (Maelstrom `Total`). Eerdere build telde research niet mee - dat was het enige echte verschil in de vergelijking (329.2k vs 218.4k). De vier losse waarden waren al gelijk: in het origineel staat het icoon vóór het getal en is de eerste kolom Research (110.8k), niet Tiberium
  - target = `get_Cities().get_CurrentCity()`; null tot het spel de selectie geladen heeft, en hij moet op de geselecteerde positie staan (anders is het nog het vorige target)
- Lijsten lezen - **niet** via MHTools' key-zoektocht: in de huidige client staan de `{c, d}`-lijsten op het city-object zelf, en `get_CityBuildingsData()` bevat alleen een telling (`{c: 3, d: {2: 1, 5: 2, 29: 5}}`, live gemeten):
  - verdediging: `get_CityUnitsData().get_DefenseUnits()` (publieke getter, live geverifieerd), anders de gepatchte `$DefenseUnits`
  - gebouwen: `city.get_Buildings()` als die bestaat, anders MHTools' regel (eerste element heeft `get_UnitLevelRepairRequirements()` en geen `GetUnitGroupType`) op de velden van het city-object zelf, daarna op `get_CityBuildingsData()`
  - geen patch op `ClientLib.Data.City.prototype`
- MHTools rekent opnieuw in `onCitiesChange` van het widget (overschrijft die methode); Shockr luistert naar hetzelfde Cities-`Change`-event, zonder het widget te patchen, en kijkt daarnaast elke 500 ms opnieuw (max 10 s) zolang er "Calculating resources..." staat
- KillInfo (`/st plunder`, per-unit tabel in eigen paneel) ongewijzigd
- Niet live geverifieerd: de gebouwen-lijst op het city-object (welke van de 7 `{c, d}`-velden), `get_UnitLevelRepairRequirements()` op FG-gebouwen en -units, `CalculateAttackCommandPointCostToCoord` en de volgorde met de Wavy-sectie. Tests: `tests/loot-summary.test.mjs`

### Roadmap
- v5.21.0 uit `planned` in `config/roadmap.json`

## [5.20.0] — 2026-10-13

Geen server-wijziging. Deploy op de VPS volgens de nieuwe staande regel: `git pull && docker compose build --no-cache && docker compose up -d`.

### Transfer All (nieuw, `transfer-all`, standaard aan)
- Vervangt Tiberium Alliances Transfer All Resources 1.6.2 (KRS_L). `plugins/transfer-all.js`
- **Afwijking van de werkorder, met Wilco afgestemd**: het transferpaneel van het spel haalt resources UIT je andere bases NAAR de open base, en credits zijn in het spel per speler (niet per base) - die zijn niet over te zetten, ze betalen alleen de transferkosten. Het origineel haalt de geselecteerde resource (tib OF crystal) uit alle andere bases. Shockr haalt tiberium EN crystal in één klik
- Veiligheid zoals het origineel: een vinkje naast de knop; aanvinken toont de totale kosten (rood als je credits tekortschieten) en zet de knop aan; na elke transfer gaat het vinkje weer uit. Geen dialoog. De kostenregel is een eigen label - het origineel schreef in het kostenlabel van het spel
- Limieten (het origineel stuurde alles en liet de server weigeren): per resource begrensd op de vrije opslag van de open base (`GetResourceMaxStorage - GetResourceCount`), vol = die resource overgeslagen; een base waarvan de transfer meer kost dan de resterende credits wordt overgeslagen; alleen bases waar `CanTrade()` aan beide kanten `None` is; een geweigerde `SelfTrade` krijgt één herhaling en wordt dan overgeslagen (regel van het origineel)
- Spel-API: `SendCommand("SelfTrade", {targetCityId, sourceCityId, resourceType, amount})` en `CalculateTradeCostToCoord` - precies wat het origineel gebruikt. Console: `[ST] Transferred all resources to <base> (tib …, cry …)` plus wat er overgeslagen is
- Knop op de plek van het origineel (zelfde kindpad in `TradeOverlay`); niet gevonden = één waarschuwing, geen knop. De eigen transferknoppen van het spel blijven ongemoeid
- Niet live geverifieerd: het kindpad in de huidige client, de knop/vinkje-posities, en `GetResourceMaxStorage` (onleesbaar = geen begrenzing, de server beslist). Tests: `tests/transfer-all.test.mjs`

### Roadmap
- `config/roadmap.json` vervangen door de huidige Shockr-roadmap (gepland v5.21.0-v5.23.0, ideeën: Resource overflow alarm en Loot efficiency dashboard; v5.20.0 zelf, Sector progress en POI Analyser / Real POI Bonus staan er niet in - die zijn geleverd). De twee oude items (een externe scanner, Alliance War Dashboard) zijn eruit
- `tests/test_siteinfo.py` vergelijkt de roadmap nu met het bestand zelf in plaats van een vast aantal items

### Deploy-regel
- Staande regel in `CLAUDE.md`: config-bestanden alleen in de repo bewerken, nooit op de VPS; elke release deployen met `git pull && docker compose build --no-cache && docker compose up -d`

## [5.19.0] — 2026-10-13

Puur client-side, geen server-wijziging.

### Movable Menu (nieuw, `movable-menu`, standaard aan)
- Vervangt SoO MovableMenuOverlay 1.0.9. `plugins/movable-menu.js`
- **Afwijking van de werkorder-beschrijving, op basis van de broncode van het origineel**: het origineel doet niets met qx-vensters (`qx.ui.window.Window` is in qooxdoo al van zichzelf verplaatsbaar aan de titelbalk). Het maakt de **menu-overlays** (`webfrontend.gui.MenuOverlayWidget`: alliance, mail, forum, …) verplaatsbaar - die centreert het spel altijd. Beide zijn nu gedekt:
  - Game-vensters (qx Window, klasse `webfrontend.*`): verplaatsbaar gemaakt als het spel dat uit had staan; positie na het slepen per vensterklasse onthouden en bij heropenen hersteld
  - Menu-overlays: slepen aan de kopstrook (bovenste 40 px, pas vanaf 4 px beweging, dus een klik op een knop in de kop blijft een klik); verschoven met een CSS-transform, waar de qx-layout niet aan komt. Offset per overlay-klasse onthouden
- Geen game-code gepatcht: het origineel vervangt een geobfusceerde app-methode (regex op de broncode van `switchMenuOverlay`) en `MenuOverlayWidget.prototype.centerPosition`. Shockr scant elke seconde de root/desktop-kinderen en hangt alleen listeners op; uitschakelen haalt alles weg, zet de movable-vlag terug en zet overlays terug op hun plek
- Nooit aangeraakt: wereldkaart, tooltips, hoofdmenu, en vensters van andere scripts (zoals TABS - klasse niet `webfrontend.*`)
- Posities in Shockr's config (localStorage, `MovableMenu.positions`, max 60), geklemd zodat een venster altijd bereikbaar blijft
- Bij het eerste openen van een venster kan het tot 1 s op de standaardplek staan voordat het naar de onthouden plek springt (de scan); daarna direct
- Na uitschakelen blijven vensters die het spel zelf al verplaatsbaar maakt gewoon verplaatsbaar (zo levert het spel ze)
- Niet live geverifieerd: of menu-overlays kinderen van root/desktop zijn, de hoogte van de kopstrook, en welke game-vensters `movable` uit hebben. Tests: `tests/movable-menu.test.mjs` (nagebootste qx)

## [5.18.1] — 2026-10-13

Alleen userscript, geen server-wijziging.

### Fix POI Analyser: label over de game-tekst
- Het POI-label ("Air 23") stond gecentreerd onderin de cel (`cellToScreen(x, y, 0.5, 0.95)`), precies waar het spel de eigen naam/level-tekst van de POI tekent. Nu op de plek van CampTracker en Base Info: linksboven in de cel (`0.1, 0.1`), zonder `translateX(-50%)`. Geen botsing met Base Info (alleen spelerbases) of CampTracker (alleen FG camps/outposts) - een POI deelt nooit een cel met die twee
- Niet live geverifieerd

### Geen wijziging: Sector HUD
- Gemeld als "rendert niet", door Wilco ingetrokken ("werkt wel, geen bug")

## [5.18.0] — 2026-10-13

Puur client-side, geen server-wijziging.

### Afwijking van de werkorder (met Wilco afgestemd: "game-faithful")
- POI-bonussen zijn in het spel **alliance-breed** (elke base van elk lid krijgt dezelfde bonus): er bestaat geen bonus per base en geen "base binnen bereik van een POI". De bonus van een ANDERE alliance is client-side niet leesbaar
- Sectoren hebben in het spel **geen eigenaar**, en `get_World().get_Sectors()` / `get_POIs()` bestaan niet. De originele WarChiefs Sector HUD toont alleen kijkcoördinaten + windrichting-sector

### POI Analyser (nieuw, `poi-analyser`, standaard aan)
- Vervangt het POI-deel van Info Sticker en Real POI Bonus. Bron: `lib/poi-util.js` (gedeeld met Sector HUD)
- Label bij elke POI in beeld: "Tib 32" (type + level), goud = eigen alliance (bonus actief), rood = andere alliance, grijs = vrij; tooltip met score en eigenaar. Detail uit het region-visobject (`get_Region().GetObjectFromPosition`, `get_Type/get_Level/get_OwnerAllianceId/Name`), tunnel-uitgangen overgeslagen
- Infopaneel van een eigen/alliance-base: sectie "POI" met de actieve alliance-bonussen (`get_POITiberiumBonus` … `get_POIDefenseBonus`, rang uit `get_POIRankScore()`); zonder bonus "Geen POI-bonus"
- Infopaneel van een POI: type, level, score, eigenaar + echte winst/verlies voor de eigen alliance (Real POI Bonus' berekening incl. rang-multiplier, geport; bij rangwissel één alleen-lezen `RankingGetData`, 10 min gecachet)

### Sector HUD (nieuw, `sector-hud`, standaard aan)
- Vervangt WarChiefs Sector HUD 22.05.04: zelfde plek (links 128 px, boven), "450:620 [NE]", linksklik = coördinaten in de chat, rechtsklik = springen (prompt), sectorformule 1-op-1 geport
- Erbij: POIs per sector - eigen (volledig, `get_OwnedPOIs()`), vijandelijk en vrij (alleen deze sessie op de kaart gezien; tooltip zegt dat). Groen = eigen alliance houdt de meeste, rood = een andere, grijs = niets bezet. Tweede regel: alle 8 sectoren met het aantal eigen POIs
- Alleen op de wereldkaart

### Fix Map Labels: ⚔ bij een opnieuw verschenen target
- Een ⚔ telt alleen nog als het object op die cel nu hetzelfde target is: zelfde type (camp/outpost/base, uit `Type` + `$CampType`) én hetzelfde (afgeronde) level (`$Level`). Een verslagen outpost die als camp of op een ander level terugkomt = nieuw target, geen ⚔. Onleesbaar type/level wordt niet vergeleken (nooit verbergen op ontbrekende data)
- Eigen aanvallen dragen het type/level nu ook uit het rapport (`dbn`/`dbl`); server-aanvallen hadden ze al

### Niet live geverifieerd
- De qx-infopanelen (POI-sectie, winst/verlies) en de echte waarden van de POI-getters op de huidige client; de tests draaien tegen een nagebootste client
- Tests: `tests/poi-sector.test.mjs`, `tests/map-labels.test.mjs`

## [5.17.0] — 2026-10-13

### Auto-revoke van keys bij vertrek uit de alliance (server + userscript)
- Userscript (`lib/api-client.js`): de eerste scan van de eerste scan-batch na het inloggen, en daarna één scan per uur, draagt `allianceMembers` [{playerId, playerName}] uit `get_Alliance().get_MemberData().d`. Telt pas als verstuurd als die scan-request lukte; geen alliance / onleesbaar / leeg = niet meesturen (een lege lijst mag nooit bij de check komen). Omdat scanners pauzeren zolang je online bent, gaat de lijst mee zodra er weer gescand wordt
- Server (`server/player_keys.py`, `AllianceMembershipCheck.check_alliance_membership()`): per alliance de LAATSTE lijst per scanner in het geheugen (max. 24 u oud); hooguit 1× per uur per alliance vergelijken met de geregistreerde keys van díe alliance. ≥ 3 verschillende scanners zien iemand niet meer → key ingetrokken (`INFO Key revoked: naam (id) — no longer in alliance`), website-sessie vervalt mee; minder → alleen `WARNING naam not in alliance list (reported by N/3 required scanners)`
- Extra veiligheid (bovenop de werkorder): een lijst zonder de scanner zelf wordt genegeerd (kapotte lezing); is de NIEUWSTE lijst die iets over de speler zegt er een waarin hij nog staat, dan geen revoke; alleen lijsten van NA de huidige key tellen - wie terugkomt en opnieuw `/st register` doet, verliest zijn nieuwe key niet door de oude lijsten
- `allianceMembers` is optioneel op `POST /api/scan` en wordt NIET in de scan-opslag bewaard; wordt verwerkt vóór de duplicaat-check, zodat ook een dubbele scan de lijst aflevert. Scans zonder het veld: ongewijzigd
- Tests: `tests/test_auto_revoke.py`, `tests/api-members.test.mjs`

### Publieke alliance-aanvallen voor Map Labels
- Nieuw endpoint `GET /api/attacks/alliance?worldId=` (zelfde member-auth als scan/watchlist: X-Player-Key + identiteitsheaders; zonder key 403): de gewonnen aanvallen van de EIGEN alliance (opslag-scope) in die wereld, laatste 24 u, nieuwste eerst - alleen `playerName`, `targetType`, `targetLevel`, `targetX`, `targetY`, `timestamp`. Geen loot (die blijft achter de website-login)
- Map Labels: pollt dit endpoint elke 60 s op de wereldkaart; ⚔ toont nu alle alliance-leden. De eigen aanvallen uit de rapportkoppen (7 dagen) blijven ernaast; een server-regel met de eigen naam krijgt het eigen id, zodat er één ⚔-regel per speler staat
- nginx: nieuw CORS-blok `location = /shockr/api/attacks/alliance`, zie docs/DEPLOY.md §11
- Tests: `tests/test_attacks.py`, `tests/map-labels.test.mjs`

## [5.16.0] — 2026-10-13

### Loot-logs per target (website + server, geen userscript-wijziging)
- Nieuw endpoint `GET /api/attacks/targets?worldId=&days=` (website-sessie; ook `since`/`player`/`type` zoals `/api/attacks`): de bestaande gewonnen aanvallen uit `data/attacks/{worldId}.jsonl` gegroepeerd per target-coördinaat - `attackCount`, `players` (uniek, meeste aanvallen eerst), `total*`/`avg*` per grondstof, `avgTotal` (tib + crystal + credits per aanval), `lastAttack` (ISO) + `lastAttackMs`, type/level van de meest recente aanval en `attackList` voor het detail. Geen extra opslag (`AttackStore.targets()` / `per_target()`)
- Nieuwe pagina `/loot` (💰 Loot, in de navigatie van elke pagina tussen 🗡 Attacks en 📌 WatchList): samenvatting = de totalen van de getoonde tabel, elke kolom sorteerbaar (standaard Gem/aanval aflopend), filters speler / periode (vandaag, 3, 7 dagen; standaard 7) / type / min. aanvallen (≥1-≥10, client-side), klik op een rij = de losse aanvallen. Geen data: "Nog geen aanvallen gelogd". EN/DE/NL
- `/attacks` en `/api/attacks` inhoudelijk ongewijzigd (alleen de nav-link erbij; de periode-berekening is gedeeld met het nieuwe endpoint via `_attack_period()`)
- `tests/test_siteinfo.py` leest de versie uit `build.js` i.p.v. een vaste `5.11.0` (faalde al sinds 5.12)

## [5.15.0] — 2026-10-13

### Formation Saver (nieuw, `formation-saver`, standaard aan)
- Vervangt SoO Formation Saver. `/st formation save <naam>` / `load <naam>` / `list` / `delete <naam>`; alleen in het aanvalsscherm met een target open, alleen offense
- Opslag in localStorage (`st-formations`), per wereld, naam uniek (hoofdletterongevoelig, max 30 tekens); opnieuw `save` overschrijft. Per unit: type, naam, level, x/y, aan/uit
- Laden koppelt op TYPE (dichtstbijzijnde level), niet op lijstvolgorde zoals het origineel - zo laadt een formatie ook op een ander target/leger; ontbrekende units worden gemeld ("geladen 12/14, ontbreekt: 2× Predator"). Verplaatsen via `unit.MoveBattleUnit` (terugval `formation.MoveBattleUnit`), meerdere rondes voor ruilen. Nooit InvokeBattle, niets naar de server
- Tests: `tests/formation-saver.test.mjs`

### Wavy (nieuw, `wavy`, standaard aan)
- Vervangt TA Wavy. Onderaan het info-paneel van het geselecteerde object (dezelfde zes widgets als TA Wavy): "Forgotten bases within attack range: 34 (31) · 2 waves" + "Levels: 2×31, 2×30, 4×29, 1×28"
- Telregel van TA Wavy zelf: alleen Forgotten-BASES (geen camps/outposts; een verslagen base is een ruïne en telt niet), euclidisch binnen `get_MaxAttackDistance()`; waves uit het aantal binnen het afgeronde bereik (tussen haakjes): ≤21 → 1, ≤31 → 2, ≤41 → 3, ≤51 → 4, anders 5 (grenzen onjuist, gecorrigeerd in 5.57.1). Cache per positie 30 s
- Afstandslijnen: TA Wavy tekent die niet; eigen ontwerp - zolang een info-paneel open is op de wereldkaart een cyaan stippellijn van het geselecteerde object naar elke eigen base binnen 50 cellen, met de afstand
- Niet overgenomen: TA Wavy's hook die verdedigingsrapporten als gelezen markeert (Shockr raakt de inbox niet aan) en de verplaats-modus-weergave
- Tests: `tests/wavy.test.mjs`

## [5.14.0] — 2026-10-13

### Map Labels (nieuw, `map-labels`, standaard aan)
- Labels bij Forgotten-targets (camp/outpost/base) op de wereldkaart: 👁 kijkt (geel), 📌 geclaimd (oranje), ⚔ aangevallen (rood) + spelernaam (> 10 tekens → 9 + …). Per speler alleen de hoogste status (⚔ > 📌 > 👁), meerdere spelers onder elkaar. Gecentreerd onder het target, dus niet over het CampTracker-bolletje (linksboven); font = CampTracker-font × 0,6 (min 11 px) - de volle CampTracker-grootte was te breed voor namen
- Alleen waar het wereldobject nog een Forgotten-target is (Type 2, of Type 3 met `$CampType` ≠ 0) - verdwijnt het target, dan verdwijnen de labels. Nooit op speler-bases. Pollen en tekenen alleen op de wereldkaart
- Bronnen, allemaal bestaand (geen server-wijziging):
  - 👁 `GET /api/target-watch/{worldId}` elke 10 s (de werkorder noemde `POST action list` - die bestaat niet; dit is de bestaande route met spelerauth). Eigen 👁 alleen zolang TargetWatcher dat target nog in beeld heeft (`_currentId`, alleen gelezen) → weg zodra je de base verlaat
  - 📌 `POST /api/watchlist {action:"list"}` elke 60 s
  - ⚔ de eigen rapportkoppen (`GetReportHeaderAll`, alleen lezen, filter `isLoggable` uit AttackTracker), laatste 7 dagen, elke 60 s
- **Beperkingen t.o.v. de werkorder**: 👁 van ANDERE spelers blijft tot 10 min staan (TargetWatcher meldt één keer per base-view, de server bewaart 10 min - "binnen 10-15 s weg" kan alleen met een heartbeat/unwatch op de server). ⚔ van ANDERE spelers ontbreekt: de alliance-aanvallen staan alleen achter `GET /api/attacks`, en die vraagt een website-sessie. Beide vragen een server-wijziging die de werkorder uitsloot
- Tests: `tests/map-labels.test.mjs`

### Tunnel Info (nieuw, `tunnel-info`, standaard aan)
- Vervangt TA Tunnel Info: bij elke tunnel in beeld (`RegionPointOfInterest`, `get_Type() === 0`) een label `T42 · ≥39` (level, offense nodig = level − `get_POIActivationLevelDifference()`) en een gestippelde cirkel van het invloedsbereik. Groen als je sterkste eigen offense het haalt, anders rood (TA Tunnel Info vergeleek met de base die je verplaatst; buiten de verplaats-modus is dat er niet)
- Bereik uit de `[tir]N[/tir]`-tag in de alliance-aankondiging, anders 6 - zoals TA Tunnel Info
- **Niet gebouwd**: "welke target-levels de tunnel spawnt" - dat zit niet in de client-data die TA Tunnel Info leest en er is geen getter voor bekend; niet geschat
- Tests: `tests/tunnel-info.test.mjs`

### Overig
- `main.js` houdt de TargetWatcher als benoemde instantie bij (Map Labels leest hem); TargetWatcher zelf ongewijzigd

## [5.13.0] — 2026-10-13

### Scanner-pauze bij online: twee gaten gedicht
- Melding: LayoutScanner/AllianceScanner pauzeerden niet bij OnlineState 1. De bedrading (`lib/online-state.js`, send-gate uit 5.12.1) bestond wel; twee zwakke plekken:
  - De eigen OnlineState komt uit `alliance.get_MemberData()`, die alleen vers is na `RefreshMemberData()` - en die riep alleen PlayerStatus aan. Met PlayerStatus uit bleef de stand op de waarde van bij het inloggen staan. De watcher ververst nu zelf elke 30 s (elke 3e poll)
  - `online.start()` stond helemaal aan het eind van de startup, na alle plugins en CLI-commando's; gooide daar iets, dan draaide de watcher nooit (= nooit gepauzeerd). Hij start nu direct na het aanmaken, vóór de plugins
- `/st status` toont een regel met de scannerstand (gepauzeerd / actief / status niet leesbaar / bewaking draait niet) - voor de live-controle
- Console ongewijzigd: `[ST] Scanner paused (player online)` / `[ST] Scanner resumed (...)`. Tests: `tests/online-state.test.mjs`
- NIET live geverifieerd: of één van deze twee de oorzaak was; controleer met `/st status` terwijl je online bent

### Base Info (nieuw, `base-info`, standaard aan)
- Vervangt "CENTER DRIVEN Base Info": bij speler-bases op de wereldkaart een label `#2 23.4/21.0` (nummer per speler, offense/defense)
- Off/def via `city.get_LvlOffense()`/`get_LvlDefense()` - die bestaan alleen voor bases die de client geladen heeft (eigen bases; andere zodra je ze één keer selecteert). Anders alleen het nummer
- Nummering: stad-id oplopend; eigen bases uit de volledige stedenlijst, andere spelers over de bases die deze sessie in beeld zijn geweest
- Tests: `tests/base-info.test.mjs`

### Attack Range (nieuw, `attack-range`, standaard aan)
- Vervangt "TA Attack Range": een gestippelde cirkel rond elke eigen base op de wereldkaart
- Straal = `get_Server().get_MaxAttackDistance()` (euclidisch, zelfde maat als de camp-tracker/scanners). Afwijking van de werkorder: die noemde een straal "op basis van het offense-level", maar het aanvalsbereik is in TA een serverconstante, niet offense-afhankelijk
- Tests: `tests/attack-range.test.mjs`

### Gedeeld
- `lib/map-overlay.js`: wereldkaart-overlayhelpers (zichtbaar bereik, cel → scherm, events). CampTracker is bewust niet omgezet

## [5.12.1] — 2026-10-12

### Scanner-pauze houdt ook de verzendwachtrij vast
- Bug: na "[ST] Scanner paused (player online)" gingen er alsnog scans naar de server ("[ST] API: 7 scan(s) sent") - de pauze stopte wel nieuwe scans, maar niet de wachtrij van `ApiClient` (flush-timer, de eigen `flush()` van een scanner, een batch die al verstuurd werd)
- Zolang de scanners gepauzeerd zijn gaat er geen `/api/scan`-request meer uit: `send()` buffert, `flush()` doet niets, en een lopende batch stopt vóór de volgende scan (de rest gaat terug in de wachtrij). Console: `[ST] API: sending held (scanner paused) — N scan(s) buffered`, één keer per pauze
- Bij hervatten gaat de buffer in de oorspronkelijke volgorde de deur uit (`[ST] API: sending resumed — N buffered scan(s)`), met dezelfde pacing van 2 s per request
- Losse requests (TargetWatcher, WatchList, AttackTracker) worden niet vastgehouden. De buffer staat in het geheugen; een herlaad van de pagina tijdens de pauze gooit hem weg (zoals de wachtrij altijd al deed)
- Tests: `tests/api-hold.test.mjs`

## [5.12.0] — 2026-10-12

### Standaard-plugins
- **TargetWatcher** staat voortaan standaard **aan** voor nieuwe installaties (was uit). **LayoutScanner** stond al standaard aan — ongewijzigd
- Bestaande installaties houden hun huidige stand: bij de eerste start van 5.12.0 wordt een niet-gezette `targetwatcher.enabled` vastgezet op de oude standaard (uit); wie hem zelf aan- of uitzette, houdt die keuze. Nieuw = geen `st-config` in localStorage bij het laden (`Config.isNew`, `Config.pinChangedDefaults`)
- Tests: `tests/config-defaults.test.mjs`

## [5.11.0] — 2026-10-11

### WatchList — vaste targets claimen (userscript + server + website + nginx, VPS)
- Nieuwe plugin **WatchList** (standaard aan, `/st plugin disable watchlist`). Anders dan Target Watcher (automatisch, 10 min "ik kijk hiernaar") is een claim handmatig en blijft hij staan tot je hem verwijdert, een aanval erop wint of 24 uur verstreken zijn
- `/st watch` claimt het geselecteerde target: op de wereldkaart de selectie (`get_SelectedObject`), in de base-view de base in beeld. Alleen Forgotten camp/outpost/base; type + level uit het wereldobject (`$CampType`/`$Level`). Chat + console: `[ST] WatchList: outpost lvl 18 @ 84:293 claimed`
- Al geclaimd door een ander → `⚠ this target is already claimed by OzookerO`, er wordt niets opgeslagen. `/st watch force` claimt toch: je claim komt **naast** de zijne (die van de ander wordt nooit verwijderd — "één claim per speler per coördinaat")
- `/st unwatch` (geselecteerd target) en `/st unwatch all` (al je claims in deze wereld)
- Waarschuwing bij bekijken: een lokale 2,5 s-timer leest het geselecteerde target; staat het op de WatchList van een ander → één regel per target-view `[ST] ⚠ This target is claimed by OzookerO (2 hours ago)`. De claimlijst komt via `POST /api/watchlist {action:"list"}`, hooguit 1× per minuut en alleen als er een FG-target in beeld is; pauzeert tijdens een scan (scan-lock)
- Automatisch weg: wint AttackTracker een aanval op een target dat je geclaimd had, dan haalt de server je claim weg (alleen claims van vóór de aanval) en meldt hem in het `/api/attack`-antwoord (`unclaimed`, alleen als er iets weg is — anders is het antwoord ongewijzigd); de plugin zegt `outpost @ 84:293 defeated — claim removed`. AttackTracker kreeg alleen die hook (`onUnclaimed`), verder ongewijzigd
- Server: `POST /api/watchlist` (X-Player-Key; `action` claim / unclaim / unclaim_all / list — `list` is een POST zodat het ene nginx-CORS-blok volstaat), `GET /api/watchlist?worldId=` en `DELETE /api/watchlist/{id}` (sessie-cookie; alleen eigen claims, anders 403), `DELETE /api/admin/watchlist/{id}` (elke claim; Basic Auth bij nginx bovenop de sessie). Opslag in het geheugen + `data/watchlist/{worldId}.json` (atomisch herschreven), claims verlopen na 24 uur
- Website: pagina **📌 WatchList** (`/watchlist`, in de navigatie tussen 🗡 Attacks en ℹ Info op alle pagina's): speler, type, level, coördinaten, geclaimd, verloopt; filters speler/type; ✕ bij eigen claims; vinkje "Admin" toont ✕ bij alle claims (browser vraagt het admin-wachtwoord); EN/DE/NL
- nginx: CORS-blok `location = /shockr/api/watchlist` + admin-blok, zie docs/DEPLOY.md §10
- Ongewijzigd: Target Watcher, scan/enrollment, Attack Tracker-logica
- Tests: `tests/test_watchlist.py`, `tests/watchlist.test.mjs`

## [5.10.0] — 2026-10-10

### Alliance Attack Tracker (userscript + server + website + nginx, VPS)
- Nieuwe plugin **AttackTracker** (standaard aan): leest elke 2 min de eigen gevechtsrapporten (`GetReportHeaderAll` type 1, alleen lezen — nooit gelezen-markeren of verwijderen) en meldt elke **gewonnen** aanval (`s`) op een **Forgotten** camp/outpost/base (`tp` 2 = NPCRaid; `dbn` 1-2 camp, 3 outpost, 4 base) via `POST /api/attack`: type, level, coördinaten, buit tib/crystal/credits (`RequestReportData` + `ReportDelivered`, één tegelijk, 1 s ertussen). Verloren aanvallen, PvP, fortress/event worden niet verstuurd
- Console bij succes: `[ST] Attack logged: outpost lvl 18 @ 84:293`. Buffer in localStorage (`st-attacks-outbox`), max 1 POST per 5 s met tot 20 aanvallen; mislukte POST blijft staan voor de volgende flush (na 5 mislukkingen weg). Dedup: laatste 100 rapport-id's per wereld (`st-attacks-done-<world>`); een verse installatie neemt de laatste 7 dagen mee
- Server: `POST /api/attack` (X-Player-Key, één aanval of een lijst van max 50; extra veld `reportId`), opslag `data/attacks/{worldId}.jsonl` met playerId/playerName/receivedAt, dedup op speler + target + ±60 s (en reportId), 7 dagen bewaard, oudere regels weg bij het opstarten
- `GET /api/attacks?worldId=&days=|since=&player=&type=` (website-sessie): aanvallen, totalen en een **per-tunnel overzicht** — aanvallen binnen 10 velden van een centrum (het meest aangevallen target begint een cluster); per tunnel aantal, buit en bijdrage per speler
- Website: pagina **🗡 Attacks** (`/attacks`, link naast 🎯 Target Watch op beide pagina's): samenvatting, tunnelkaarten met per-speler-bijdrage, uitklapbare detailtabel, filters speler / vandaag-3-7 dagen / type; EN/DE/NL
- nginx: nieuw CORS-blok `location = /shockr/api/attack`, zie docs/DEPLOY.md §9
- Ongewijzigd: scan, target-watch, login, enrollment
- Tests: `tests/test_attacks.py`, `tests/attack-tracker.test.mjs`

### Fix: player_keys.jsonl één regel per speler (server, VPS)
- Herregistratie (`/st register`) en intrekken (`DELETE /api/enroll/{id}`) voegden een regel toe; de oude regel (met de oude key-hash) bleef in het bestand tot de volgende herstart. Nu overschrijven ze de regel van die speler: het hele bestand wordt atomisch herschreven (tijdelijk bestand + rename)
- Oude bestanden met meerdere regels per speler worden nog gelezen: per speler wint de nieuwste `createdAt`/`revokedAt` (niet meer de laatste regel; bij gelijke tijd wel de laatste regel), en het bestand wordt bij het opstarten opgeschoond
- Geen gedragsverandering voor spelers: ook vóór de fix gold in het geheugen al de nieuwste key. Tests: `tests/test_player_keys.py`

## [5.9.0] — 2026-10-10

### API key zichtbaar na registratie (userscript)
- `/st register`: na succes toont de popup de persoonlijke key in een alleen-lezen veld met een Copy/Kopieren/Kopiëren-knop (clipboard-API, terugval select + `execCommand('copy')`) en de tekst "This is your personal API key. Copy it now — you can see it again later with /st config get api.playerkey. …" in EN/DE/NL (volgt `/st config set language`)
- De popup sluit niet meer vanzelf na 2 s, maar pas op Close/Schließen/Sluiten (of ✕ / Escape)
- `/st config get api.playerkey` toont de echte key i.p.v. "set" (alleen een lokaal systeembericht in de eigen chat); `config list` en `config set` tonen hem nog steeds als set/not set

### Website in EN/DE/NL (server, VPS)
- Nieuw `server/static/i18n.js`: alle vaste tekst op login, base-overzicht (incl. detailpaneel) en Target Watch in Engels, Duits en Nederlands; vlaggen 🇬🇧 🇩🇪 🇳🇱 rechtsboven, keuze in localStorage (`shockr_lang`), zonder keuze de browsertaal (de/nl) en anders Engels. Wisselen vertaalt direct, zonder herladen
- Login-pagina: labels, placeholders, knop en foutmeldingen (onbekende speler/ongeldige key, te veel pogingen, server onbereikbaar) vertaald; "Ingelogd als: … [Uitloggen]" ook
- Spelbegrippen (Camp/Outpost/Base, factie- en unitnamen, Lv) blijven zoals het spel ze toont
- `GET /static/{name}` serveert alleen `session.js` en `i18n.js` (whitelist), publiek zodat de login-pagina vertaald is vóór er een sessie is

### Website login via persoonlijke API key (server + nginx, VPS)
- Vervangt het gedeelde Basic Auth-wachtwoord op `/shockr/`: inloggen op `/shockr/login` met speler-naam + de API key uit `/st register`
- `POST /api/login {playerName, apiKey}` → sessie-cookie `shockr_session` (HttpOnly, Secure achter https, SameSite=Lax, 7 dagen, in het geheugen — na een herstart opnieuw inloggen); fout → 401 `{"error": "Onbekende speler of ongeldige key"}`; max 10 pogingen/IP/minuut
- `POST /api/logout` (sessie + cookie weg, redirect naar login), `GET /api/me` (ingelogde speler)
- Key-check via dezelfde `PlayerKeyStore.verify()` als `X-Player-Key`; naam hoofdletterongevoelig. Een sessie vervalt direct als de key wordt ingetrokken (`DELETE /api/enroll/{id}`) of opnieuw uitgegeven
- Pagina's `/` en `/targets` zonder sessie → redirect naar login; viewer-API (`/api/bases`, `/api/base/{id}`, `/api/targets`) zonder sessie → 401 (de pagina gaat dan naar login)
- Rechtsboven op beide pagina's "Ingelogd als: <naam> [Uitloggen]" (`static/session.js`)
- Ongewijzigd: enrollment, `player_keys.py`, scan/target-watch op `X-Player-Key`, CORS, website-inhoud. Admin-endpoints (`/api/members`, `DELETE /api/enroll/{id}`) blijven Basic Auth — **nginx moet die nu expliciet afschermen**, zie docs/DEPLOY.md §8
- Geen userscript-wijziging, dus geen versiebump. Tests: `tests/test_web_auth.py`

### Planning
- Roadmap: Fase 6 toegevoegd — Repair Guard, Upgrade Calculator, Alliance War Dashboard

### Target Watch backend (VPS)
- `POST /api/target-watch` — register/refresh that a player is viewing a target (one entry per player per target, timestamp = server time)
- `GET /api/target-watch/{worldId}/{targetId}` — `{"watchers": [...]}` of that target; `GET /api/target-watch/{worldId}` — all watched targets of a world (for the dashboard)
- In-memory only (no database/JSONL), scoped per alliance via the API key, 10 min TTL with lazy cleanup on every request
- Same `X-Alliance-Key` auth as the scanner; scanner endpoints and storage unchanged
- **Caddy:** `/shockr/api/target-watch*` must bypass Basic Auth (like `/api/scan`) — see docs/DEPLOY.md; otherwise the userscript gets 401

### Alliance War Dashboard (VPS)
- `/targets` page (Basic Auth) — live table of watched targets per world: target, coords, level, type, watchers with "x min ago"; auto-refresh every 20 s
- Most watchers first, then most recent; targets with ≥2 watchers highlighted orange with ⚠️ (possible double attack); world selector when several worlds are active; friendly message when nobody is watching
- `GET /api/targets` — read-only viewer endpoint (Basic Auth, like `/api/bases`) with all active worlds, so the page needs no alliance API key
- Plain HTML/CSS/JS in the same dark theme, responsive (cards on mobile); "🎯 Target Watch" link in the base overview header

### Unit-symbolen in het base-detail grid (website, VPS)
- Elk unit-vakje in het layout-grid toont symbool + level (bv. `✕12`, `◆18`); past dat niet in de cel (> 4 tekens), dan alleen het symbool. De tooltip toont nu volledige naam, level en positie, in elke modus
- Vier modi via een dropdown naast "Base Layout": Afkortingen (AT, MS, RF, …) / Emoji (🛡 👤 🚗 💣 ✈️) / Kleur (gekleurde badge + eerste letter) / **NATO (standaard)** (▬ ✕ ◆ ● △). Wisselt zonder herladen, keuze in localStorage (`shockr_unit_symbol_mode`)
- Defense- en offense-lijst: symbool vóór de naam, plus een legenda per unit-type met aantal
- Categorie uit `UNIT_SYMBOL_MAP` op displayName/name (prefix `FOR_`/`GDI_`/`NOD_` en `_` genegeerd). Onbekende units: `?` / eerste 2 letters / 🔲 / eerste letter; oude scans zonder namen: fallback-symbool + "ID 192"
- Puur frontend (`server/static/index.html`); grid-nummering, unit-namen, scan- en opslaglogica ongewijzigd. Geen userscript-wijziging, dus geen versiebump

## [5.8.0] — 2026-10-05

### Scanner auto-pause bij online-status
- LayoutScanner en AllianceScanner starten geen automatische scan zolang de eigen status **Online** (OnlineState 1) is; bij Away (2) of Offline (0) hervatten ze. Een batch die al loopt maakt zijn scan af. Geldt niet voor de TargetWatcher
- Console: `[ST] Scanner: gepauzeerd (speler online)` / `[ST] Scanner: hervat (speler away)` (of `offline`) — één regel per overgang, één gedeelde watcher (`lib/online-state.js`, elke 10 s)
- Bij hervatten start meteen een scan als de speler ook idle is (de 20-min-idle-regel blijft gelden); handmatige `/st scan` en `/st scanalliance` blijven altijd werken
- Bron eigen status: `alliance.get_MemberData().d[eigen id].OnlineState` (zelfde veld als player-status), anders `get_Player().get_OnlineState()` (niet live geverifieerd). Niet leesbaar → nooit gepauzeerd, één waarschuwing
- `npm test` draait nu `node --test` (de oude `node --test tests/` werkt niet op Node 24); eerste test: `tests/online-state.test.mjs`

## [5.7.1] — 2026-10-05

### Fixes
- **Alliance scanner: geen 429-bursts meer** — `ApiClient` stuurt hooguit één `/api/scan` per 2 s (ook als twee flushes tegelijk starten: die wachten nu op elkaar). Bij een 429: backoff 5 s, 10 s, 20 s; blijft de server 429 geven, dan gaan deze en de resterende scans terug in de wachtrij voor de volgende flush in plaats van door te hameren
- **Target-watch: geen POST met -1-coördinaten** — als `targetX` of `targetY` geen geldige positie (≥ 0) is, wordt de POST overgeslagen

## [5.7.0] — 2026-10-04

### Unit-namen op de base-detail pagina
- **Userscript:** de scan stuurt `unit_names` mee: per unit-type (mdb-id) `{name, displayName}` uit `info.n`/`info.dn` (bron: `get_UnitGameData_Obj()`, dan `GAMEDATA.units[id]`, dan `ClientLib.Res.ResMain.GetInstance().GetUnit_Obj(id)`). Een unit waarvan geen naam te lezen is valt eruit; de scan zelf gaat altijd door. De gepakte unit-strings (`defense_units`/`offense_units`) zijn ongewijzigd
- **Server (VPS):** `ScanPayload.unit_names` is optioneel (oude clients sturen het niet), `GET /api/base/...` geeft het terug
- **Website (VPS):** units tonen `displayName`, anders `name`, anders `ID {type}` (oude scans); het layout-grid heeft kolomnummers (0-8) bovenaan en rijnummers links, 0-based zoals de game telt

## [5.6.1] — 2026-10-03

### Target Watch: 422 Unprocessable Entity
- **Userscript:** the watch payload reads the player via `get_Id()`/`get_Name()` first (same order as `readPlayer()` in api-client), skips the tick while id/name are unknown, and sends every field typed and bounded as `TargetWatchPayload` expects (integers, names trimmed and cut to 50 chars) - an undefined `player.id`/`.name` is dropped by `JSON.stringify`, which the server answers with 422
- **Userscript:** a 422 from any one-off API request now logs the server's `detail` (which field was rejected) in the console, not just the status
- **Server (VPS):** a rejected `POST /api/target-watch` is logged as `target-watch 422 from player <id>: <field>: <reason> (got ...) | body: ...`; the 422 response itself is unchanged (FastAPI's default handler)
- Root cause not confirmed live yet - if the 422 persists after the update, the server log line names the field

## [5.6.0] — 2026-10-02

### Per-player API keys with enrollment
- **Userscript:** `/st register` opens a popup (same style as the help panel, closes via ✕ / Escape) with one password field for the enrollment code; player id, name, alliance id and world id are read from the game and sent to `POST /api/enroll`
- **Userscript:** on success the personal key is stored automatically in `api.playerKey` (plus `api.playerKeyId`, the player it belongs to — several accounts can share one browser); popup shows `✅ Registered! Your personal key is active.` and closes after 2 s, chat shows `[ST] ✅ Registered successfully`; errors (wrong code, alliance not authorized, too many attempts) shown as ❌ in the popup
- **Userscript:** all scan/target-watch requests send `X-Player-Key` when a personal key is set for the logged-in player, otherwise the shared `X-Alliance-Key`; identity headers unchanged
- **Userscript:** `/st status` shows the registration state (registered / shared key / not registered); `/st config get|set|list` never shows `api.playerKey`, only *set* / *not set*
- **Userscript:** new 403 chat messages — `⚠️ Not registered — type /st register` and `⚠️ Personal key rejected — type /st register ...`; all new texts in EN/DE/NL
- **Server (VPS):** `POST /api/enroll` (no auth header — the code is the auth): checks the enrollment code and the alliance whitelist from `config/enrollment.json` (re-read when the file changes), issues a 32-char hex key, stored as bcrypt hash in `data/player_keys.jsonl`; the plaintext is returned once. Enrolling again issues a new key and invalidates the old one. Rate limit 5 attempts per IP per hour
- **Server:** `X-Player-Key` is checked first and must belong to `X-Player-Id` and be used from the alliance it was enrolled with; fallback to the shared `X-Alliance-Key` until `allianceKeyUntil` in `enrollment.json` (no deadline when absent); no key → `403 Not registered — type /st register`. Response header `X-Auth-Method: player-key | alliance-key`. Membership check (5.5.1) unchanged on top
- **Server:** admin endpoints behind Basic Auth — `GET /api/members` (registered players + last activity), `DELETE /api/enroll/{playerId}` (revoke without restart)
- **Proxy:** new public location for `/shockr/api/enroll`; `X-Player-Key` must be added to `Access-Control-Allow-Headers` for scan/target-watch — see docs/DEPLOY.md

## [5.5.1] — 2026-10-02

### Alliance membership check
- **Userscript:** every scan and target-watch request now sends the player's identity — `X-Player-Id`, `X-Player-Name` (URI-encoded) and `X-Alliance-Id` headers
- **Userscript:** a server rejection shows `[ST] ⚠️ Server: not recognized — scan a base first to register.` (EN/DE/NL); a wrong API key keeps its own message; both at most once per minute
- **Server (VPS):** extra layer on top of the `X-Alliance-Key` check for `/api/scan` and `/api/target-watch`: the first request with a valid key registers the player automatically; afterwards the in-game alliance id must match the registered one, otherwise `403 Not a recognized alliance member`; missing identity or alliance id 0 → 403; target-watch body `playerId` must match the header
- **Server:** members not seen for 30 days are dropped (lazy cleanup); member list persisted in `data/members.jsonl` (written on registration, name change and at most hourly for `lastSeen`; compacted on startup) — survives restarts
- **Server:** `CORSMiddleware` removed — nginx is the sole CORS handler; its `Access-Control-Allow-Headers` must include the three new headers (`/shockr/api/scan` and `/shockr/api/target-watch`)
- `/api/bases`, `/api/targets` and the website are not affected
- **Breaking:** script versions before 5.5.1 send no identity and get 403 on scan/target-watch — update the userscript before deploying the server

## [5.5.0] — 2026-10-02

### Help as popup panel
- `/st help` opens a centered popup panel (same dark style as the KillInfo / Upgrade Calculator panels): section headings, command | description tables with aligned columns, commands in monospace light blue, descriptions in grey
- Close with ✕, Escape or typing `/st help` again; scrolls when it doesn't fit; full width with stacked rows on mobile
- `/st config set help.popup false` — help in the chat as before (unchanged output); default `true`
- Escape listener only while the panel is open, removed on close; help content and translations unchanged (new: close hint in EN/DE/NL)

## [5.4.0] — 2026-10-01

### Target Watcher
- **TargetWatcher plugin** — detects when you view a base that is not yours (Forgotten camp/outpost/base or enemy player base; alliance mates' bases are ignored) and reports it to the alliance server: `POST /api/target-watch` with player, target id/name/coords/level/type and world
- Then `GET /api/target-watch/{worldId}/{targetId}`: if other alliance members watch the same target, one chat warning per target view — `[ST] ⚠️ NeoJackson1 kijkt ook naar Camp L47 (sinds 3 min)`
- POST only on target change (2.5 s poll timer), max 1 POST per 5 s; nothing is sent on your own base or the world map (backend expires watches by TTL); paused while a scanner is switching cities
- Off by default — `/st plugin enable target-watcher`; uses the existing `api.url` / `api.key`; `/st status` shows the current target and number of reports
- Requires the backend endpoint (separate VPS update)

### Languages (EN / DE / NL)
- `lib/i18n.js` — every user-facing text (chat messages, panel labels, `/st status`, `/st help`, errors) in English, German and Dutch; `t(key, vars)` with `{placeholder}` substitution and English fallback
- `/st config set language en|de|nl` — default `en`, applies immediately without reload; console logs stay English, game names come from the client

### Help
- `/st help` rewritten — monospace overview of plugin commands, available plugins (generated from the registered plugins, each with a translated `description`), tool commands, settings and useful config keys
- `<name>`/`<key>` placeholders in usage messages are now escaped (were swallowed as HTML in chat)

### API client
- `ApiClient.request(method, path, body)` — one-off JSON request with the alliance key (scan queue unchanged)

## [5.3.0] — 2026-10-01

### Upgrade Calculator
- **UpgradeCalc plugin** — panel listing every building of the current own city that is not max level, with the Tiberium + Power cost of the next level and the time to save up for it at the current production rate (incl. packages and POI), fastest first; "Gereed" when you already have enough
- Off by default — `/st plugin enable upgradecalc`; while enabled a floating "UC" button appears top left when you view one of your own bases (hidden on the world map and on enemy/Forgotten bases), click toggles the panel
- Switching base closes the panel (recalculated on the next click); refreshes every 30 s while open
- Pure client-side (`GetTechLevelResourceRequirements_Obj` + city resource getters) — no fetch, no document-wide listeners

## v5.2.0 — 2026-10-01

### Repair Guard
- **RepairGuard plugin** — blocks "Repair All" / bulk repair so units are not fully repaired by accident (saves crystal on Forgotten Attack worlds); per-unit repair keeps working
- Off by default; toggle with `/st plugin enable|disable repair-guard`, chat message on activation and on a blocked attempt
- Blocks `RepairAll*` client functions (aliases found by reference, no obfuscated names) with a qooxdoo button-text fallback — no DOM observers or document-wide listeners

### CLI
- `/st status` — shows every plugin's on/off state (plus Repair Guard details)
- `/st plugin` accepts hyphenated names (`repair-guard` = `RepairGuard`)
- Plugins can default to disabled (`defaultEnabled = false`)

## v5.1.0 — 2026-10-01

### Alliance Scanner
- **Scanner backend** — FastAPI server receives and stores base scans (JSONL per world, bcrypt API key auth, rate limiting, Pydantic validation)
- **Layout Scanner plugin** — scans nearby FG bases/camps/outposts and POSTs to the alliance server; runs on idle or via `/st scan`
- **Alliance website** — base list with sorting, filtering (world, type, level, age), color-coded freshness; base detail with 9×16 resource grid, defense/offense units with levels and positions, scan history
- **Security** — API key per alliance, Basic Auth on viewer, CORS restricted to game domain, container hardened (non-root, read-only fs, own network), timestamp validation

### Fixes
- **KillInfo** rewritten as an on-demand plunder panel (`/st plunder`) — pure GAMEDATA, no polling, hover listeners or obfuscated-function discovery (fixes game crash from document-wide mouseover)
- Validation: allow negative owner_id (FG bases) and faction values 3–8 (Forgotten variants)
- CORS headers on scan endpoint for cross-origin POST from game client

## v5.0.0 — 2026-09-30

### Complete rebuild from Shockr Tools v4.5.3.6

All shockr.dev API dependencies removed. Script works fully offline.

### Plugins
- **CampTracker** — numbered markers on the world map for nearby FG camps/outposts/bases; configurable size, font, alert threshold; chat alerts with clickable coordinates
- **KillInfo** — plunder tooltip in battle view showing tib/crystal loot per unit
- **PlayerStatus** — alliance base colors by online status (green/yellow/red/grey); own bases cyan

### Infrastructure
- **ClientLib Patcher** — fingerprint-based patching (10 patterns verified against Perforce 576232 / game v26.1); self-healing on client updates; chat alert on patch failure
- **CLI** — `/st help`, `/st config`, `/st plugin enable/disable`
- **Config** — localStorage-based, per-plugin settings
- **Idle Detect** — 20-minute inactivity tracking
- **BugFixer** — patches qooxdoo `_onNativeUnload` to prevent page unload errors
- **Build** — esbuild single-file bundle with Tampermonkey header

### Credits
- Original: Shockr (shockr.dev)
- Fork: NetquiK [SoO] (v4.5.3.6)
- Rebuild: Ghozt [SoO] (v5.0.0+)

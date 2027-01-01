# CLAUDE.md

## Release-regel (staande regel, niet apart vragen)
Bij elke `@version`-bump (`build.js` VERSION, ook in `package.json` en `ST_VERSION` in `lib/main.js`) hoort ook `config/version.json`:
- top-level `version` en `date` bijwerken;
- een nieuw item bovenaan `changelog` met `version`, `date` en `changes` in `en`/`de`/`nl` (korte regels);
- maximaal 5 versies in het bestand - de oudste valt eraf.

En ook `config/announcements.json`: VERVANG het item met `"version"` door de nieuwste versie. Nooit een stuk ervoor plakken, geen oudere versies noemen.
- `version`: de nieuwe versie; `message` in `en`/`de`/`nl`: één zin (max. 200 tekens) over het belangrijkste, zonder versienummer (de banner zet `v… —` ervoor en de link "Alle wijzigingen" erachter);
- het is alleen de banner; de Info-pagina toont de changelog uit `version.json`;
- items zonder `version` zijn echte mededelingen (bijv. onderhoud): banner + Info-pagina. Een release laat ze staan; weghalen als ze voorbij zijn.

Commits doet Wilco zelf.

## Deploy-regel (staande regel)
De repo is de single source of truth. Config-bestanden (`config/version.json`, `config/announcements.json`, `config/roadmap.json`) worden ALLEEN in de repo bewerkt, nooit op de VPS. Elke release - ook userscript-only zonder server-wijzigingen - wordt op de VPS gedeployd met:

```bash
git pull && docker compose build --no-cache && docker compose up -d
```

Dus nooit "geen VPS-update nodig" melden: elke release noemt deze deploy-stap.
De deploy zelf voert Wilco altijd uit — CC noemt de stap alleen, vraagt er geen goedkeuring voor en voert hem niet uit.

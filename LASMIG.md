# Lystring startsida

Startsida som installeras som app och fästs i aktivitetsfältet i Windows. Sidan är guiden; Lystring-tillägget gör arbetet.

## Filer

| Fil | Vad |
|---|---|
| `index.html` | Startsidan: installera → fäst i aktivitetsfältet → guiden i fyra steg |
| `manifest.webmanifest` | Gör sidan installerbar som app (namn, ikon, eget fönster) |
| `sw.js` | Minimal service worker; krävs för installation och snabb start |
| `icon-192.png`, `icon-512.png` | Ikonen i aktivitetsfältet |
| `tillagg-content-script.js` | Exempel på den del som läggs i tillägget |

## Publicering

Sidan måste ligga på en https-adress, till exempel GitHub Pages eller lystring.se/start. Alla filer i samma mapp.

## Test utan tillägg

Öppna `index.html?demo=1`. En liten demoruta nere till höger simulerar 1177, Kivra och inläsning.

## Flödet för patienten

1. Sidan öppnas första gången i Chrome eller Edge → **Installera Lystring**.
2. Appfönstret öppnas → sidan visar fäst-steget: högerklick på ikonen längst ned → **Fäst i aktivitetsfältet** → **Klart**.
3. Därefter öppnar knappen i aktivitetsfältet guiden direkt.
4. Guiden: 1177 ✓ → Kivra ✓ → **Läs in** → **Gör patientsidan i Claude** (öppnar Claude-appen med filerna bifogade och prompten ifylld; patienten trycker själv på skicka).

## Ändringar i tillägget

1. `manifest.json`: lägg startsidans adress i `content_scripts.matches` och behörigheten `downloads`.
2. Spara exporten i en fast undermapp: `chrome.downloads.download({ filename: "Lystring/lystring-journal-….json" })`.
3. Läs den fullständiga sökvägen ur `chrome.downloads.search({ id })` → `filename`, och skicka den i `lastExport.files`.
4. Vid installation: öppna startsidan (`chrome.runtime.onInstalled` → `chrome.tabs.create`).
5. Kontraktet (meddelandena) står överst i skriptet i `index.html`.

## Att kontrollera i första testet

- Bifogar `claude://cowork/new?...&file=...` filerna i Claude-appen på Windows?
- Lägger Chrome även en genväg på skrivbordet vid installationen?
- Fungerar Windows-sökvägar med `\` i `file`-parametern efter URL-kodning?

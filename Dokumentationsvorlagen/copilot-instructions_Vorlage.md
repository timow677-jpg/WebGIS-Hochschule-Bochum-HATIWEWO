# Projekt-Leitplanken für KI-Coding-Agenten (`.github/copilot-instructions.md`)

> **Hinweis:** Legt diese Datei im versteckten Ordner `.github/copilot-instructions.md` eures Repositories ab. Agent-based Coding Tools (wie GitHub Copilot oder Cline) lesen diese Regeln automatisch bei jedem Prompt mit.

## Technologie-Stack & Versionen
- Nutze ausschließlich **Leaflet 1.9.4** (klassisches Plain Old JavaScript / Vanilla JS). Verwende KEIN Leaflet 2.0, KEIN TypeScript und KEINE Build-Tools (kein npm/Webpack/Vite).
- Binde externe Bibliotheken nur in den im Konzept festgelegten Versionen über CDN ein.

## Architektur & Code-Qualität (Clean Code)
- **Separation of Concerns:** Trenne HTML (`index.html`), CSS (`style.css`) und JavaScript (`script.js`) strikt voneinander. Schreibe kein Inline-CSS und kein Inline-JavaScript in die HTML-Datei.
- **Modularität:** Gliedere den JavaScript-Code in kleine, übersichtliche Funktionen mit sprechenden englischen Verben (z. B. `initMap()`, `loadCampusGeoJSON()`, `handleSearchSubmit()`).
- **Dokumentation:** Kommentiere jede Funktion oberhalb im JSDoc-Stil auf Deutsch (inkl. `@param` und `@returns`) sowie komplexe Logikschritte verständlich im Code.
- **Robustheit:** Sichere alle externen API-Abfragen (`fetch`) mit `try / catch` sowie Prüfung von `response.ok` ab und gib verständliche Fehlermeldungen im UI aus.

## Geoinformatik-Spezifika
- Achte strikt auf die Achsenreihenfolge: Leaflet erwartet `[Latitude, Longitude]`, während GeoJSON und OpenRouteService `[Longitude, Latitude]` verwenden.
- Prüfe bei WMS-Overlays auf `transparent: true` und `format: 'image/png'`.
- Setze bei allen Kartenlayern korrekte `attribution`-Hinweise.

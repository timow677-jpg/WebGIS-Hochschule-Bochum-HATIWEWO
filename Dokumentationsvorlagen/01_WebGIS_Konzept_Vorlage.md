# 01 – WebGIS-Projektkonzept: [Projekttitel eures HSBO-Viewers]

> **Hinweis zur Nutzung:** Legt diese Datei zu Projektbeginn in eurem GitHub-Repository an (z. B. im Ordner `/docs/01_KONZEPT.md`) und aktualisiert sie bei wesentlichen Architekturentscheidungen.

---

## 1. Team- & Projektdaten
* **Teammitglieder:** [Vorname Nachname 1], [Vorname Nachname 2]
* **GitHub-Repository:** `[https://github.com/username/repo-name]`
* **Primäre Zielgruppe:** [z. B. Studieninteressierte am Tag der offenen Tür / Erstsemester im Fachbereich Geodäsie]
* **Gerätefokus (Responsive-Strategie):** [z. B. Mobile-First für Smartphone-Nutzung auf dem Campus + Desktop-Ansicht für vertiefte Analysen]

---

## 2. Grundidee & Fachlicher Mehrwert
* **Was soll die WebGIS-Anwendung am Ende ermöglichen?**
  > [Beschreibt in 3–5 Sätzen eure Kernidee und die Geschichte, die eure Karte erzählt.]

* **Wie begeistert die App für Geoinformatik, Umweltinformatik & Geodäsie/Vermessung?**
  > [Welche konkreten Fragestellungen oder interaktiven Aha-Momente erleben die Nutzer:innen?]

* **Pflichtbestandteile & eigene Ideen (Funktionsumfang):**
  * [ ] Verortung Zentralcampus Bochum (optional: Gesundheitscampus, Velbert/Heiligenhaus)
  * [ ] Zielgruppengerechte Informationen zu Fachbereich & Studiengängen
  * [ ] Layer Control (`L.control.layers`) & metrische Maßstabsleiste (`L.control.scale`)
  * [ ] Mehrere auswählbare Hintergrundkarten (Base Layers)
  * [ ] Thematische Fachdaten-Overlays (WMS / GeoJSON / etc.)
  * [ ] Interaktives GIS-Werkzeug / räumliche Analyse: *[Hier euer konkretes Werkzeug benennen]*
  * [ ] Eigene kreative Erweiterung: *[Optional]*

---

## 3. Geodaten, externe Dienste & Drittsysteme
Listet hier alle geplanten Geodatenquellen und externen APIs auf:

| Dienst / Datenquelle | Typ / Format | Endpunkt / URL | Einsatzzweck in der App | CRS / Hinweise |
| :--- | :--- | :--- | :--- | :--- |
| *Beispiel: OpenStreetMap* | *XYZ-Tiles* | *`https://tile.openstreetmap.org/{z}/{x}/{y}.png`* | *Standard-Basiskarte* | *EPSG:3857, Attribution beachten* |
| *Beispiel: HSBO Nominatim* | *REST API (JSON)* | *`https://geocoder.fbg-hsbo.de/nominatim/search?`* | *Adress- & Ortssuche* | *WGS84 (EPSG:4326)* |
| *Beispiel: HSBO OpenRouteService* | *REST API (GeoJSON)* | *`https://ors.fbg-hsbo.de/v2/...`* | *Routing / Isochronen* | *Achtung: Koordinaten [Lon, Lat]* |
| [Eigener Dienst 1] | | | | |
| [Eigener Dienst 2] | | | | |

---

## 4. Eingesetzte Bibliotheken & Versionen
Legt vorab verbindliche Versionen fest (inkl. CDN-Einbindung ohne Build-Tools), damit KI-Tools keine veralteten oder inkompatiblen APIs mischen:

| Bibliothek / Plugin | Verbindliche Version | Einbindung (CDN / Lokal) | Zweck im Projekt |
| :--- | :--- | :--- | :--- |
| **Leaflet** | **1.9.4** (verbindlich) | `unpkg.com/leaflet@1.9.4/...` | Kern-Kartenbibliothek (Vanilla JS) |
| *[z. B. Bootstrap]* | *[z. B. 5.3.3]* | *[CDN]* | *[Responsive Grid & UI-Komponenten]* |
| *[z. B. Leaflet.heat]* | *[z. B. 0.2.0]* | *[CDN]* | *[Heatmap-Visualisierung]* |
| | | | |

---

## 5. Projekt- & Entwicklungssetup (KI- & Git-Umgebung)
* **IDE & Erweiterungen:** [z. B. VS Code + Live Server + GitLens]
* **Chat-based KI (Konzeption, Recherche, Erklärungen):** [z. B. KI:Connect]
* **Agent-based Coding (Multi-File-Implementierung in IDE):** [z. B. GitHub Copilot (Education) / Cline + KI:Connect API]
* **Repository- & Architekturregeln (`.github/copilot-instructions.md`):**
  * [ ] Strikte Trennung von `index.html`, `style.css` und `script.js` (*Separation of Concerns*)
  * [ ] Ausschließlich Leaflet 1.9.4 (kein TypeScript, kein Leaflet 2.0)
  * [ ] Modulare Funktionen mit englischen Verben & deutschen JSDoc-Kommentaren

---

## 6. Geplantes Vorgehen (Arbeitspakete & Inkremente)
Zerlegt euer Gesamtsystem in kleine, handhabbare Teilprobleme (jeweils 1 Git-Feature-Branch):

| Nr. | Arbeitspaket / Feature-Branch | Beschreibung & Akzeptanzkriterium | Geplanter KI-Einsatz (Chat vs. Agent) | Verantwortlich |
| :--- | :--- | :--- | :--- | :--- |
| **AP 1** | `setup/base-layout` | Grundgerüst (HTML/CSS/JS), responsive Layout & Leaflet-Karte auf HSBO zentriert | *Agent: Grundgerüst & CSS-Grid generieren* | [Name] |
| **AP 2** | `feature/basemaps-controls` | Mehrere Base Layers (OSM, basemap.de WMS), Layer Control & Maßstabsleiste | *Chat: WMS-Parameter prüfen; Agent: Einbau* | [Name] |
| **AP 3** | `feature/campus-studiengaenge` | Campus-Marker, Popups & Info-Panel zu Geoinformatik / Umweltinformatik / Geodäsie | *Chat: Texte/Struktur; Agent: UI & GeoJSON* | [Name] |
| **AP 4** | `feature/fachdaten-layer` | Einbindung thematischer Overlays (GeoJSON / WMS) inkl. Styling & Filter | *Agent: `style` & `onEachFeature` implementieren* | [Name] |
| **AP 5** | `feature/gis-analyse` | Interaktives GIS-Werkzeug (z. B. Nominatim-Suche / ORS-Isochronen) | *Chat: API-Logik planen; Agent: `fetch()` umsetzen* | [Name] |
| **AP 6** | `polish/responsive-qa` | Mobile-Testing (DevTools), Fehlerbehandlung (`try/catch`), Code-Review & Doku | *Chat: Code-Erklärung & Refactoring-Check* | [Beide] |

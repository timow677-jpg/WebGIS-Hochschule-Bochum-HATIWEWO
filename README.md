# WebGIS – Hochschule Bochum (Fachbereich Geodäsie)

Eine interaktive, responsive WebGIS-Anwendung zur räumlichen Präsentation der **Hochschule Bochum** und des **Fachbereichs Geodäsie** mit seinen Studiengängen *Geoinformatik*, *Umweltinformatik* sowie *Geodäsie & Vermessung*.

Dieses Projekt wurde im Rahmen des Moduls **WebGIS** entwickelt und vereint clientseitige Vektordaten (GeoJSON), offene Geodaten-Schnittstellen (OGC WMS, REST-APIs) sowie interaktive räumliche Analysewerkzeuge in einer modernen, barrierearmen Benutzeroberfläche.

---

## Inhaltsverzeichnis
1. [Funktionsumfang & Pflichtbestandteile](#1-funktionsumfang--pflichtbestandteile)
2. [Eingebundene Open-Source-APIs & Kartendienste](#2-eingebundene-open-source-apis--kartendienste)
3. [Projektstruktur & Software-Architektur](#3-projektstruktur--software-architektur)
4. [Responsive Design & Mobile-First-Konzept](#4-responsive-design--mobile-first-konzept)
5. [Installation & Lokale Ausführung](#5-installation--lokale-ausführung)
6. [Verwendete Technologien & Bibliotheken](#6-verwendete-technologien--bibliotheken)

---

## 1. Funktionsumfang & Pflichtbestandteile

* **Campus-Verortung & Navigation:**
  * Visualisierung aller drei Hochschulstandorte: **Zentralcampus Bochum**, **Gesundheitscampus Bochum** und **Campus Velbert/Heiligenhaus**.
  * Sanfte Kameraflüge (`map.flyTo`) über die Header-Schnellauswahl oder das schwebende Standort-Menü.
* **Fachbereich & Studiengänge (Storytelling & UI):**
  * Zielgruppengerechte Aufbereitung des Fachbereichs Geodäsie sowie der Bachelorstudiengänge **Geoinformatik**, **Umweltinformatik** und **Geodäsie & Vermessung**.
  * Interaktive Akkordeon-Karten mit Studienschwerpunkten und direkter räumlicher Verknüpfung (z. B. Fokussieren von Gebäude AW, der Umweltsensorstation oder dem geodätischen Kalibrier-Testfeld auf der Karte).
* **Karten-Steuerelemente:**
  * `L.control.layers`: Interaktiver Layer-Switcher zum Wechseln der Hintergrundkarten und Zu-/Abschalten thematischer Overlays.
  * `L.control.scale`: Metrische Maßstabsleiste (`metric: true, imperial: false`) unten rechts.
* **Hintergrundkarten (Base Layers – komplett ohne API-Keys):**
  * *OpenStreetMap Standard*
  * *OpenStreetMap (DE-Style)*
  * *OpenTopoMap* (Geländedarstellung & Höhenlinien)
  * *ESRI Satellit / Luftbild*
  * *ESRI Hellgrau Canvas* (reduzierte Basiskarte für thematische Overlays)
* **Fachdaten-Overlays & Filter:**
  * Clientseitiger **GeoJSON-Layer** mit kategoriebasiertem Styling (*Labore & IT-Räume*, *Campus Infrastruktur*, *Geodätische Praxiszonen*) und interaktiven Attribut-Popups.
  * Live-Objektfilter mit dynamischer Zähleraktualisierung in der Sidebar.
* **Interaktive GIS-Werkzeuge & Analysen:**
  * **Nominatim Geocoding:** Freie Adress- und Ortssuche über OpenStreetMap.
  * **Erreichbarkeits-Isochronen:** Simulation der 5-, 10- und 15-Minuten-Erreichbarkeit rund um den Zentralcampus für Fußgänger und Radfahrer.
  * **Campus-Routing:** Darstellung der ÖPNV-/Verbindungsroute zwischen *Bochum Hauptbahnhof* und dem *Zentralcampus*.
  * **Interaktives Distanz-Messwerkzeug:** Setzen beliebiger Stützpunkte auf der Karte zur Echtzeit-Streckenberechnung (`LatLng.distanceTo()`).
  * **Studentendichte-Heatmap:** Visualisierung hochfrequentierter Campusbereiche via `Leaflet.heat`.
  * **Geolocation:** Bestimmung und Zentrierung des eigenen Standorts über die Browser Geolocation API.

---

## 2. Eingebundene Open-Source-APIs & Kartendienste

Um Studieninteressierten die praktische Relevanz von Geodaten und offenen Standards im Studium aufzuzeigen, integriert die Anwendung drei API-Key-freie Live-Dienste als ein- und ausschaltbare Karten-Layer (Lazy Loading bei Aktivierung):

| Dienst / API | Protokoll / Format | Fachlicher Bezug & Nutzen in der App |
| :--- | :--- | :--- |
| **OSM Overpass API** | REST / JSON | Fragt im aktuellen Kartenausschnitt live geodätische Festpunkte (`man_made=survey_point`) sowie ÖPNV-Haltestellen ab (*Geodäsie & Geoinformatik*). |
| **Open-Meteo & Air Quality API** | REST / JSON | Ruft Echtzeit-Wetterdaten (Temperatur, Luftfeuchtigkeit, Wind, Luftdruck) sowie Feinstaubwerte (`PM10`, `PM2.5`, `EU-AQI`) für alle drei Hochschulstandorte ab (*Umweltinformatik*). |
| **GEOBASIS.NRW (ALKIS)** | OGC WMS | Bindet das amtliche Liegenschaftskataster (Flurstücke, Gebäude, tatsächliche Nutzung) des Landes NRW als Open-Geodata-Dienst ein (*Vermessung & Katasterwesen*). |
| **OSM Nominatim API** | REST / JSON | Wandelt Orts- und Adressangaben in geografische Koordinaten um (Forward Geocoding). |

---

## 3. Projektstruktur & Software-Architektur

Der Quellcode folgt dem Prinzip der *Separation of Concerns* und ist modular in übersichtliche Dateien aufgeteilt:

```text
webgis-hochschule-bochum/
├── index.html          # Semantisches HTML5-Grundgerüst, Responsive Layout & Modals
├── README.md           # Projektdokumentation & Konzepterläuterung
├── css/
│   └── style.css       # Custom Styles, Scrollbars, Glassmorphism & Leaflet-Overrides
└── js/
    ├── data.js         # Statische Geodaten (CAMPUS_COORDS, GeoJSON-Features, Heatmap-Daten)
    ├── apis.js         # Anbindung externer APIs (Overpass, Open-Meteo, Nominatim)
    ├── tools.js        # Räumliche Analysewerkzeuge (Isochronen, Routing, Messung, Geolocation)
    └── app.js          # Hauptsteuerung (Karten-Init, Layer-Control, Filter, UI-Events)
```

---

## 4. Responsive Design & Mobile-First-Konzept

### Primäre Zielgeräte & Nutzungsszenarien
Die Anwendung wurde für ein **duales Nutzungsszenario** konzipiert:

1. **Smartphones & Tablets (Mobile-First – Einsatz vor Ort):**
   * *Szenario:* Studieninteressierte und Besucher bewegen sich am **Tag der offenen Tür** oder bei Campus-Führungen zu Fuß über das Gelände.
   * *Umsetzung:* Auf kleinen Viewports (`< 768px`) nimmt die Karte **100 % der Bildschirmfläche** ein. Die Sidebar wird standardmäßig ausgeblendet (`-translate-x-full`) und lässt sich über ein Hamburger-Menü im Header bei Bedarf als Overlay einblenden. Ein schwebendes Schnellwahl-Menü oben links ermöglicht den schnellen Standortwechsel und die GPS-Ortung (`locateUser()`), ohne die Sidebar öffnen zu müssen.
2. **Desktop-Arbeitsplätze (Studienberatung & Vertiefung):**
   * *Szenario:* Ausführliche Recherche zu Hause oder im Rahmen der Studienberatung an größeren Monitoren (`≥ 768px`).
   * *Umsetzung:* Die Sidebar (`w-80` bis `w-96`) bleibt dauerhaft neben dem Kartenfenster geöffnet (`md:translate-x-0`), sodass Studiengangs-Informationen, Objektfilter und GIS-Werkzeuge parallel zur Karteninteraktion bedient werden können.

### Berücksichtigung unterschiedlicher Viewports
* **Flexbox-Layout (`h-full w-full overflow-hidden`):** Verhindert unerwünschtes Scrollen der Gesamtseite; nur der Inhalt innerhalb der Sidebar-Tabs scrollt vertikal (`overflow-y-auto`).
* **Touch-optimierte Interaktion:** Großzügige Klickflächen (Buttons, Akkordeons, Tab-Leiste) und kontrastreiche Farbgebung im Corporate Design der Hochschule Bochum.
* **Adaptive Steuerelemente:** Campus-Schnellwahlbuttons wandern auf mobilen Geräten automatisch aus der Header-Leiste in den ersten Tab der Sidebar, um Platzmangel im Kopfbereich zu vermeiden.

---

## 5. Installation & Lokale Ausführung

Da die Anwendung komplett clientseitig ohne Build-Step (wie Webpack oder Node.js) auskommt, lässt sie sich direkt starten:

1. **Repository klonen oder Dateien herunterladen:**
   Stelle sicher, dass die oben beschriebene Ordnerstruktur (`css/`, `js/`) beibehalten wird.
2. **Lokalen Webserver starten (empfohlen):**
   * **VS Code:** Rechtsklick auf `index.html` → *"Open with Live Server"*.
   * **Python:** Im Projektordner `python -m http.server 8000` ausführen und im Browser `http://localhost:8000` öffnen.
3. *(Hinweis: Ein lokaler Webserver verhindert mögliche CORS-Einschränkungen moderner Browser beim Nachladen externer Skripte oder APIs.)*

---

## 6. Verwendete Technologien & Bibliotheken

* **[Leaflet.js (v1.9.4)](https://leafletjs.com/):** Open-Source-JavaScript-Bibliothek für interaktive Webkarten.
* **[Leaflet.heat (v0.2.0)](https://github.com/Leaflet/Leaflet.heat):** Plugin zur Darstellung von Punktdichten als Heatmap.
* **[Tailwind CSS (CDN)](https://tailwindcss.com/):** Utility-First CSS-Framework für das responsive Layout.
* **[Font Awesome (v6.4.0)](https://fontawesome.com/):** Vektor-Icons für UI und Kartenmarker.
* **Google Fonts (*Inter*):** Moderne, gut lesbare Typografie für Kartenoberflächen.
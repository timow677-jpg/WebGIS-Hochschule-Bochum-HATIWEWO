/**
 * js/data.js
 * Enthält alle statischen Geodaten, Koordinaten der Hochschulstandorte,
 * den GeoJSON-Datensatz für Campus-Gebäude sowie die Heatmap-Stützpunkte.
 */

// Exakte GPS-Koordinaten der drei Standorte der Hochschule Bochum
const CAMPUS_COORDS = {
    bochum: {
        lat: 51.4472,
        lng: 7.2713,
        zoom: 16,
        title: "Zentralcampus Bochum (Am Hochschulcampus 1)"
    },
    gesundheit: {
        lat: 51.4473,
        lng: 7.2457,
        zoom: 16,
        title: "Gesundheitscampus Bochum (Gesundheitscampus 6–8)"
    },
    velbert: {
        lat: 51.3276,
        lng: 6.9680,
        zoom: 16,
        title: "Campus Velbert/Heiligenhaus (Kettwiger Str. 20)"
    }
};

// Clientseitiger GeoJSON-Datensatz für den Zentralcampus Bochum
const campusGeoData = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "id": "AW",
                "name": "Gebäude AW (Geodäsie / Elektro)",
                "category": "Labor",
                "desc": "Hauptstandort des Fachbereichs Geodäsie. Beinhaltet Photogrammetrie-Labore, GIS-Pools und VR-Geodaten-Labore.",
                "degree": "Geoinformatik"
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [7.2710, 51.4474],
                    [7.2728, 51.4474],
                    [7.2728, 51.4465],
                    [7.2710, 51.4465],
                    [7.2710, 51.4474]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "Mensa",
                "name": "Mensa & Campus Center",
                "category": "Infrastruktur",
                "desc": "Zentrale Mensa der Hochschule Bochum und Treffpunkt für Studierende.",
                "degree": "Allgemein"
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [7.2732, 51.4470],
                    [7.2745, 51.4470],
                    [7.2745, 51.4462],
                    [7.2732, 51.4462],
                    [7.2732, 51.4470]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "Testfeld",
                "name": "Geodätisches Kalibrier-Testfeld",
                "category": "Geodäsie",
                "desc": "Präzisions-Pfeilerfeld zur Kalibrierung von elektrooptischen Entfernungsmessern und GNSS-Empfängern.",
                "degree": "Geodäsie / Vermessung"
            },
            "geometry": {
                "type": "Polygon",
                "coordinates": [[
                    [7.2690, 51.4468],
                    [7.2704, 51.4468],
                    [7.2704, 51.4460],
                    [7.2690, 51.4460],
                    [7.2690, 51.4468]
                ]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "GeoSensor",
                "name": "Umwelt-Sensorstation West",
                "category": "Geodäsie",
                "desc": "Kontinuierliche Erfassung von Mikroklima, Feinstaub und Niederschlag für das Umweltinformatik-Praktikum.",
                "degree": "Umweltinformatik"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [7.2698, 51.4472]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "id": "Bibliothek",
                "name": "Hochschulbibliothek & Lernzentrum",
                "category": "Infrastruktur",
                "desc": "Zugang zu Fachliteratur, Geodaten-Datenbanken und ruhigen Arbeitsplätzen.",
                "degree": "Allgemein"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [7.2722, 51.4461]
            }
        }
    ]
};

// Stützpunkte für die dynamische Aktivitäts-Heatmap [Lat, Lng, Intensität]
const heatmapPoints = [
    [51.4470, 7.2720, 0.8],
    [51.4472, 7.2718, 0.9],
    [51.4468, 7.2725, 0.7],
    [51.4465, 7.2735, 1.0],
    [51.4463, 7.2738, 0.9],
    [51.4467, 7.2712, 0.6],
    [51.4475, 7.2715, 0.5],
    [51.4460, 7.2720, 0.4]
];
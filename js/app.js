/**
 * js/app.js
 * Hauptlogik für Karteninitialisierung, Layer-Steuerung, Campus-Marker,
 * GeoJSON-Filterung sowie Sidebar- & Modal-Interaktionen.
 */

let map;
let baseLayers = {};
let overlayLayers = {};
let geojsonLayer;
let heatmapLayer;
let overpassLayer;
let meteoLayer;
let nrwKatasterLayer;
let layerControl;

// Initialisierung nach vollständigem Laden des DOM
window.onload = function() {
    initMap();
    initSidebarToggle();
    updateCategoryCounts();
};

/**
 * Initialisiert die Leaflet-Karte mit Basiskarten, Controls und Fachdaten-Layern
 */
function initMap() {
    map = L.map('map', {
        center: [CAMPUS_COORDS.bochum.lat, CAMPUS_COORDS.bochum.lng],
        zoom: CAMPUS_COORDS.bochum.zoom,
        zoomControl: true
    });

    // 1. API-Key-freie Basemaps definieren
    const osmStandard = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    const osmDe = L.tileLayer('https://{s}.tile.openstreetmap.de/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });

    const openTopoMap = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        maxZoom: 17,
        attribution: 'Kartendaten: &copy; OpenStreetMap, SRTM | Darstellung: &copy; OpenTopoMap'
    });

    const esriSat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 18,
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics'
    });

    const esriGray = L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16,
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
    });

    osmStandard.addTo(map);

    baseLayers = {
        "OpenStreetMap Standard": osmStandard,
        "OpenStreetMap (DE-Style)": osmDe,
        "OpenTopoMap (Gelände)": openTopoMap,
        "ESRI Satellit / Luftbild": esriSat,
        "ESRI Hellgrau Canvas": esriGray
    };

    // 2. Metrische Maßstabsleiste (L.control.scale)
    L.control.scale({
        metric: true,
        imperial: false,
        position: 'bottomright'
    }).addTo(map);

    // 3. Clientseitige GeoJSON-Overlays laden
    loadGeoJsonOverlays();

    // 4. Heatmap-Layer vorbereiten
    heatmapLayer = L.heatLayer(heatmapPoints, {
        radius: 25,
        blur: 15,
        maxZoom: 17,
        gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
    });

    // 5. Open-Source API Layer (Lazy Loading beim Aktivieren)
    overpassLayer = L.layerGroup();
    meteoLayer = L.layerGroup();
    nrwKatasterLayer = L.tileLayer.wms('https://www.wms.nrw.de/geobasis/wms_nw_alkis', {
        layers: 'adv_alkis_tatsaechliche_nutzung,adv_alkis_gebaeude,adv_alkis_flurstuecke',
        format: 'image/png',
        transparent: true,
        attribution: '&copy; Geobasis NRW (dl-de/by-2-0)'
    });

    map.on('overlayadd', function(e) {
        if (e.layer === overpassLayer) {
            fetchOverpassSurveyPoints();
        } else if (e.layer === meteoLayer) {
            fetchOpenMeteoCampusData();
        }
    });

    // 6. Layer Control (L.control.layers)
    overlayLayers = {
        "Campus Gebäude & Objekte": geojsonLayer,
        "Aktivitäts-Heatmap": heatmapLayer,
        "OSM Overpass: Vermessungspunkte": overpassLayer,
        "Open-Meteo: Live Umweltdaten": meteoLayer,
        "GEOBASIS.NRW: Kataster (WMS)": nrwKatasterLayer
    };

    layerControl = L.control.layers(baseLayers, overlayLayers, { position: 'topright' }).addTo(map);

    // 7. Haupt-Marker für alle drei Hochschulstandorte setzen
    addCampusMarkers();

    // 8. Klick-Event für das Distanz-Messwerkzeug verknüpfen
    map.on('click', handleMapClickForMeasurement);
}

/**
 * Setzt die Standort-Pins für Bochum, Gesundheitscampus und Velbert/Heiligenhaus
 */
function addCampusMarkers() {
    Object.keys(CAMPUS_COORDS).forEach(key => {
        const c = CAMPUS_COORDS[key];
        const campusIcon = L.divIcon({
            className: 'campus-pin',
            html: `<div class="w-8 h-8 rounded-full bg-hbo-darkblue text-white border-2 border-hbo-green shadow-lg flex items-center justify-center">
                    <i class="fa-solid fa-graduation-cap text-xs"></i>
                   </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        L.marker([c.lat, c.lng], { icon: campusIcon })
            .addTo(map)
            .bindPopup(`
                <div class="text-xs space-y-1">
                    <span class="bg-hbo-green text-hbo-darkblue font-bold px-1.5 py-0.5 rounded text-xxs">Hochschule Bochum</span>
                    <h4 class="font-bold text-slate-800 text-sm mt-1">${c.title}</h4>
                    <p class="text-slate-500">Koordinaten: ${c.lat.toFixed(4)}° N, ${c.lng.toFixed(4)}° E</p>
                </div>
            `);
    });
}

/**
 * Lädt und stylt den GeoJSON-Campuslayer
 */
function loadGeoJsonOverlays() {
    geojsonLayer = L.geoJSON(campusGeoData, {
        style: function(feature) {
            switch(feature.properties.category) {
                case 'Labor': return { color: '#2563eb', weight: 2, fillColor: '#3b82f6', fillOpacity: 0.35 };
                case 'Infrastruktur': return { color: '#059669', weight: 2, fillColor: '#10b981', fillOpacity: 0.35 };
                case 'Geodäsie': return { color: '#d97706', weight: 2, fillColor: '#f59e0b', fillOpacity: 0.35 };
                default: return { color: '#64748b', weight: 1, fillColor: '#94a3b8', fillOpacity: 0.2 };
            }
        },
        pointToLayer: function(feature, latlng) {
            if (feature.properties.id === 'GeoSensor') {
                return L.circleMarker(latlng, {
                    radius: 8,
                    fillColor: '#10b981',
                    color: '#ffffff',
                    weight: 2,
                    opacity: 1,
                    fillOpacity: 0.9
                });
            }
            return L.marker(latlng);
        },
        onEachFeature: function(feature, layer) {
            if (feature.properties) {
                const p = feature.properties;
                const badgeClass = p.category === 'Labor'
                    ? 'bg-blue-600'
                    : p.category === 'Infrastruktur'
                        ? 'bg-emerald-600'
                        : 'bg-amber-600';

                const popupContent = `
                    <div class="space-y-1 text-xs">
                        <span class="inline-block px-2 py-0.5 rounded text-xxs font-bold text-white ${badgeClass}">
                            ${p.category}
                        </span>
                        <h4 class="font-bold text-slate-800 text-sm mt-1">${p.name}</h4>
                        <p class="text-slate-600 leading-tight">${p.desc}</p>
                        ${p.degree ? `<div class="mt-2 pt-1 border-t border-slate-100 text-xxs text-slate-500">Relevanz: <strong>${p.degree}</strong></div>` : ''}
                    </div>
                `;
                layer.bindPopup(popupContent);
            }
        }
    }).addTo(map);
}

/**
 * Schaltet externe Open-Source-API-Layer über die Sidebar um
 */
function toggleExternalLayer(type) {
    let targetLayer;
    if (type === 'overpass') targetLayer = overpassLayer;
    if (type === 'meteo') targetLayer = meteoLayer;
    if (type === 'nrw') targetLayer = nrwKatasterLayer;

    if (!targetLayer) return;

    if (map.hasLayer(targetLayer)) {
        map.removeLayer(targetLayer);
    } else {
        map.addLayer(targetLayer);
    }
}

/**
 * Sanfter Kameraflug (flyTo) zu einem der drei Hochschulstandorte
 */
function flyToCampus(campusKey) {
    const c = CAMPUS_COORDS[campusKey];
    if (c) {
        map.flyTo([c.lat, c.lng], c.zoom, { duration: 1.5 });
        document.getElementById('quick-location-select').value = campusKey;
    }
}

/**
 * Fokussiert ein bestimmtes Campus-Gebäude aus den Studiengangs-Karten heraus
 */
function highlightBuilding(id) {
    flyToCampus('bochum');
    geojsonLayer.eachLayer(layer => {
        if (layer.feature && layer.feature.properties.id === id) {
            setTimeout(() => {
                layer.openPopup();
                if (layer.getBounds) {
                    map.fitBounds(layer.getBounds(), { padding: [50, 50] });
                }
            }, 800);
        }
    });
}

/**
 * Filtert die GeoJSON-Campusobjekte nach Nutzungskategorie
 */
function filterCampusObjects(category) {
    geojsonLayer.clearLayers();
    if (category === 'all') {
        geojsonLayer.addData(campusGeoData);
    } else {
        const filtered = {
            type: "FeatureCollection",
            features: campusGeoData.features.filter(f => f.properties.category === category)
        };
        geojsonLayer.addData(filtered);
    }
}

/**
 * Aktualisiert die Zähler in den Filter-Buttons
 */
function updateCategoryCounts() {
    const feats = campusGeoData.features;
    document.getElementById('cnt-all').innerText = feats.length;
    document.getElementById('cnt-lab').innerText = feats.filter(f => f.properties.category === 'Labor').length;
    document.getElementById('cnt-infra').innerText = feats.filter(f => f.properties.category === 'Infrastruktur').length;
    document.getElementById('cnt-geo').innerText = feats.filter(f => f.properties.category === 'Geodäsie').length;
}

/**
 * UI-Steuerung: Tabs, Akkordeons, Mobile-Sidebar & Doku-Modal
 */
function switchTab(tabId) {
    ['info', 'tools', 'layers'].forEach(t => {
        const content = document.getElementById(`tab-content-${t}`);
        const btn = document.getElementById(`tab-btn-${t}`);
        if (t === tabId) {
            content.classList.remove('hidden');
            btn.classList.add('bg-white', 'text-hbo-blue', 'shadow-sm');
            btn.classList.remove('hover:bg-white/60');
        } else {
            content.classList.add('hidden');
            btn.classList.remove('bg-white', 'text-hbo-blue', 'shadow-sm');
            btn.classList.add('hover:bg-white/60');
        }
    });
}

function toggleAccordion(id) {
    const el = document.getElementById(id);
    const arrow = document.getElementById(`${id}-arrow`);
    if (el.classList.contains('hidden')) {
        el.classList.remove('hidden');
        if (arrow) arrow.classList.add('rotate-180');
    } else {
        el.classList.add('hidden');
        if (arrow) arrow.classList.remove('rotate-180');
    }
}

function initSidebarToggle() {
    const btn = document.getElementById('toggle-sidebar-btn');
    const sidebar = document.getElementById('sidebar');
    btn.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
    });
}

function toggleDocModal() {
    const modal = document.getElementById('doc-modal');
    modal.classList.toggle('hidden');
}
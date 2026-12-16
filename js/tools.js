/**
 * js/tools.js
 * Implementiert die clientseitigen räumlichen Werkzeuge:
 * Isochronen-Simulation, Routing, interaktives Distanz-Messwerkzeug, Heatmap & Geolocation.
 */

let isochroneLayers = [];
let routingLayer = null;
let measureActive = false;
let measurePoints = [];
let measureLine = null;
let measureMarkers = [];

/**
 * Erreichbarkeits-Isochronen (5, 10 und 15 Minuten Fuß- oder Radweg)
 */
function toggleIsochrones() {
    const mode = document.getElementById('isochrone-mode').value;
    const btn = document.getElementById('isochrone-btn');

    if (isochroneLayers.length > 0) {
        isochroneLayers.forEach(l => map.removeLayer(l));
        isochroneLayers = [];
        btn.innerHTML = '<i class="fa-solid fa-circle-nodes"></i><span>Isochronen berechnen / einblenden</span>';
        btn.classList.replace('bg-slate-600', 'bg-emerald-600');
        return;
    }

    const center = [CAMPUS_COORDS.bochum.lat, CAMPUS_COORDS.bochum.lng];
    const factor = mode === 'bike' ? 2.5 : 1.0;

    const r15 = L.circle(center, { radius: 1200 * factor, color: '#059669', fillColor: '#10b981', fillOpacity: 0.1, weight: 1.5 }).addTo(map);
    const r10 = L.circle(center, { radius: 800 * factor, color: '#3b82f6', fillColor: '#60a5fa', fillOpacity: 0.15, weight: 1.5 }).addTo(map);
    const r5  = L.circle(center, { radius: 400 * factor, color: '#d97706', fillColor: '#fbbf24', fillOpacity: 0.2, weight: 1.5 }).addTo(map);

    r15.bindTooltip(`15 Min. ${mode === 'bike' ? 'Fahrrad' : 'Fußweg'}`);
    r10.bindTooltip(`10 Min. ${mode === 'bike' ? 'Fahrrad' : 'Fußweg'}`);
    r5.bindTooltip(`5 Min. ${mode === 'bike' ? 'Fahrrad' : 'Fußweg'}`);

    isochroneLayers.push(r15, r10, r5);
    map.fitBounds(r15.getBounds(), { padding: [20, 20] });

    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i><span>Isochronen ausblenden</span>';
    btn.classList.replace('bg-emerald-600', 'bg-slate-600');
}

/**
 * Campus-Routing Simulator (Bochum Hbf ↔ Zentralcampus Bochum)
 */
function toggleRoutingRoute() {
    const btn = document.getElementById('routing-btn');
    const info = document.getElementById('routing-info');

    if (routingLayer) {
        map.removeLayer(routingLayer);
        routingLayer = null;
        info.classList.add('hidden');
        btn.innerHTML = '<i class="fa-solid fa-diamond-turn-right"></i><span>Route Bochum Hbf ↔ Campus</span>';
        btn.classList.replace('bg-slate-600', 'bg-amber-600');
        return;
    }

    const routeCoords = [
        [51.4783, 7.2211], // Bochum Hbf
        [51.4680, 7.2350],
        [51.4580, 7.2550],
        [51.4472, 7.2713]  // Zentralcampus Bochum
    ];

    routingLayer = L.polyline(routeCoords, {
        color: '#d97706',
        weight: 5,
        opacity: 0.8,
        dashArray: '8, 8'
    }).addTo(map);

    map.fitBounds(routingLayer.getBounds(), { padding: [40, 40] });
    info.classList.remove('hidden');

    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i><span>Route ausblenden</span>';
    btn.classList.replace('bg-amber-600', 'bg-slate-600');
}

/**
 * Interaktives Distanz-Messwerkzeug aktivieren/deaktivieren
 */
function toggleMeasureMode() {
    measureActive = !measureActive;
    const btn = document.getElementById('measure-btn');
    const resultDiv = document.getElementById('measure-result');

    if (measureActive) {
        btn.innerHTML = '<i class="fa-solid fa-stop"></i><span>Messung beenden</span>';
        btn.classList.replace('bg-indigo-600', 'bg-red-600');
        resultDiv.classList.remove('hidden');
        map.getContainer().style.cursor = 'crosshair';
    } else {
        btn.innerHTML = '<i class="fa-solid fa-ruler"></i><span>Messung starten</span>';
        btn.classList.replace('bg-red-600', 'bg-indigo-600');
        map.getContainer().style.cursor = '';
    }
}

/**
 * Kartenklick-Handler für Streckenmessung
 */
function handleMapClickForMeasurement(e) {
    if (!measureActive) return;

    measurePoints.push(e.latlng);
    const marker = L.circleMarker(e.latlng, {
        radius: 5,
        color: '#4f46e5',
        fillColor: '#ffffff',
        fillOpacity: 1,
        weight: 2
    }).addTo(map);
    measureMarkers.push(marker);

    if (measureLine) {
        map.removeLayer(measureLine);
    }

    if (measurePoints.length > 1) {
        measureLine = L.polyline(measurePoints, {
            color: '#4f46e5',
            weight: 3,
            dashArray: '5, 5'
        }).addTo(map);

        let totalDist = 0;
        for (let i = 0; i < measurePoints.length - 1; i++) {
            totalDist += measurePoints[i].distanceTo(measurePoints[i + 1]);
        }

        const formatted = totalDist >= 1000
            ? `${(totalDist / 1000).toFixed(2)} km`
            : `${totalDist.toFixed(2)} m`;
        document.getElementById('measure-result').innerText = `Gemessene Distanz: ${formatted}`;
    }
}

/**
 * Setzt alle Messpunkte und Linien zurück
 */
function clearMeasure() {
    measurePoints = [];
    if (measureLine) {
        map.removeLayer(measureLine);
        measureLine = null;
    }
    measureMarkers.forEach(m => map.removeLayer(m));
    measureMarkers = [];
    document.getElementById('measure-result').innerText = 'Gemessene Distanz: 0.00 m';
}

/**
 * Heatmap-Layer ein- oder ausblenden
 */
function toggleHeatmap(enabled) {
    if (enabled) {
        heatmapLayer.addTo(map);
    } else {
        map.removeLayer(heatmapLayer);
    }
}

/**
 * Browser Geolocation API zur Bestimmung der eigenen Position
 */
function locateUser() {
    if (!navigator.geolocation) {
        L.popup()
            .setLatLng(map.getCenter())
            .setContent('<div class="text-xs text-red-600">Geolokalisierung wird von Ihrem Browser nicht unterstützt.</div>')
            .openOn(map);
        return;
    }
    navigator.geolocation.getCurrentPosition(
        pos => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            map.flyTo([lat, lng], 16);
            L.circleMarker([lat, lng], {
                radius: 8,
                fillColor: '#3b82f6',
                color: '#ffffff',
                weight: 3,
                fillOpacity: 1
            }).addTo(map).bindPopup("<b>Ihr aktueller Standort</b>").openPopup();
        },
        () => {
            L.popup()
                .setLatLng(map.getCenter())
                .setContent('<div class="text-xs text-red-600">Standort konnte nicht ermittelt werden.</div>')
                .openOn(map);
        }
    );
}
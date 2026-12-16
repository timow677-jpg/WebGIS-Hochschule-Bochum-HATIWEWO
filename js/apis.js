/**
 * js/apis.js
 * Bindet offene, API-Key-freie Web-Schnittstellen für Geodäsie,
 * Umweltinformatik und Geoinformatik an.
 */

/**
 * 1. Nominatim Geocoding API (OpenStreetMap)
 * Ermöglicht die freie Adress- und Ortssuche.
 */
function performGeocoding() {
    const input = document.getElementById('search-input').value;
    const resDiv = document.getElementById('search-results');

    if (!input.trim()) return;

    resDiv.innerHTML = '<span class="text-slate-400 p-2 block">Suche läuft...</span>';
    resDiv.classList.remove('hidden');

    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(input)}`)
        .then(res => res.json())
        .then(data => {
            resDiv.innerHTML = '';
            if (data.length === 0) {
                resDiv.innerHTML = '<span class="text-slate-500 p-2 block">Keine Ergebnisse gefunden.</span>';
                return;
            }
            data.slice(0, 4).forEach(item => {
                const btn = document.createElement('button');
                btn.className = 'w-full text-left p-1.5 hover:bg-slate-100 rounded text-slate-700 truncate block transition border-b border-slate-100 last:border-none';
                btn.innerText = item.display_name;
                btn.onclick = () => {
                    const lat = parseFloat(item.lat);
                    const lon = parseFloat(item.lon);
                    map.flyTo([lat, lon], 16);
                    L.marker([lat, lon]).addTo(map).bindPopup(`<b>Gesucht:</b><br>${item.display_name}`).openPopup();
                    resDiv.classList.add('hidden');
                };
                resDiv.appendChild(btn);
            });
        })
        .catch(() => {
            resDiv.innerHTML = '<span class="text-red-500 p-2 block">Fehler bei der Geosuche.</span>';
        });
}

/**
 * 2. OpenStreetMap Overpass API
 * Lädt live geodätische Vermessungspunkte (survey_point) & ÖPNV-Haltestellen im Umfeld.
 */
function fetchOverpassSurveyPoints() {
    overpassLayer.clearLayers();
    const center = map.getCenter();
    const radius = 2500;

    const query = `
        [out:json][timeout:15];
        (
          node["man_made"="survey_point"](around:${radius},${center.lat},${center.lng});
          node["highway"="bus_stop"](around:1000,${center.lat},${center.lng});
        );
        out body;
    `;

    const loadingPopup = L.popup()
        .setLatLng(center)
        .setContent('<div class="text-xs"><i class="fa-solid fa-spinner fa-spin text-purple-600 mr-1"></i> Lade Live-Daten von OSM Overpass API...</div>')
        .openOn(map);

    fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: 'data=' + encodeURIComponent(query)
    })
    .then(res => res.json())
    .then(data => {
        map.closePopup(loadingPopup);
        if (!data.elements || data.elements.length === 0) {
            L.popup()
                .setLatLng(center)
                .setContent('<div class="text-xs text-slate-600">Keine OSM-Vermessungspunkte im direkten Umkreis gefunden. Zoome heraus oder wechsle den Standort.</div>')
                .openOn(map);
            return;
        }

        data.elements.forEach(el => {
            const isSurvey = el.tags && el.tags.man_made === 'survey_point';
            const marker = L.circleMarker([el.lat, el.lon], {
                radius: isSurvey ? 7 : 5,
                fillColor: isSurvey ? '#9333ea' : '#f97316',
                color: '#ffffff',
                weight: 2,
                fillOpacity: 0.9
            });

            const title = isSurvey
                ? (el.tags.name || el.tags.ref || 'Geodätischer Festpunkt (OSM)')
                : (el.tags.name || 'ÖPNV Haltestelle');

            const details = isSurvey
                ? `Höhe/Ele: ${el.tags.ele || 'k.A.'} m | Typ: ${el.tags.survey_point || 'Trigonometrischer / Höhenpunkt'}`
                : `Linien: ${el.tags.route_ref || 'Bus / U-Bahn'}`;

            marker.bindPopup(`
                <div class="text-xs space-y-1">
                    <span class="inline-block px-1.5 py-0.5 rounded text-xxs font-bold text-white ${isSurvey ? 'bg-purple-600' : 'bg-orange-500'}">
                        OSM Overpass API
                    </span>
                    <h4 class="font-bold text-slate-800 mt-1">${title}</h4>
                    <p class="text-slate-600">${details}</p>
                    <p class="text-xxs text-slate-400">OSM Node ID: ${el.id}</p>
                </div>
            `);
            overpassLayer.addLayer(marker);
        });
    })
    .catch(() => {
        map.closePopup(loadingPopup);
        L.popup()
            .setLatLng(center)
            .setContent('<div class="text-xs text-red-600">Overpass API aktuell ausgelastet. Bitte kurz warten und erneut aktivieren.</div>')
            .openOn(map);
    });
}

/**
 * 3. Open-Meteo Weather & Air Quality API
 * Ruft aktuelle Mikroklima- und Feinstaubwerte für alle drei Hochschulstandorte ab.
 */
function fetchOpenMeteoCampusData() {
    meteoLayer.clearLayers();

    Object.keys(CAMPUS_COORDS).forEach(key => {
        const campus = CAMPUS_COORDS[key];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${campus.lat}&longitude=${campus.lng}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure`;
        const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${campus.lat}&longitude=${campus.lng}&current=pm10,pm2_5,european_aqi`;

        Promise.all([
            fetch(weatherUrl).then(r => r.json()),
            fetch(airUrl).then(r => r.json())
        ])
        .then(([weatherData, airData]) => {
            const w = weatherData.current;
            const a = airData.current;

            const badgeIcon = L.divIcon({
                className: 'custom-meteo-icon',
                html: `<div class="bg-cyan-600 text-white text-xxs font-bold px-2 py-1 rounded-full shadow-md border-2 border-white whitespace-nowrap flex items-center space-x-1">
                        <i class="fa-solid fa-temperature-half"></i>
                        <span>${w.temperature_2m}°C | AQI ${a.european_aqi}</span>
                       </div>`,
                iconSize: [110, 26],
                iconAnchor: [55, -10]
            });

            const marker = L.marker([campus.lat, campus.lng], { icon: badgeIcon });
            marker.bindPopup(`
                <div class="text-xs space-y-1.5 min-w-[200px]">
                    <span class="inline-block px-1.5 py-0.5 rounded text-xxs font-bold text-white bg-cyan-600">
                        Open-Meteo Live API
                    </span>
                    <h4 class="font-bold text-slate-800 text-sm">${campus.title}</h4>
                    <div class="grid grid-cols-2 gap-1 bg-slate-50 p-2 rounded border border-slate-200 text-slate-700">
                        <div><strong>Temp:</strong> ${w.temperature_2m} °C</div>
                        <div><strong>Feuchte:</strong> ${w.relative_humidity_2m} %</div>
                        <div><strong>Wind:</strong> ${w.wind_speed_10m} km/h</div>
                        <div><strong>Druck:</strong> ${w.surface_pressure} hPa</div>
                        <div><strong>PM10:</strong> ${a.pm10} µg/m³</div>
                        <div><strong>PM2.5:</strong> ${a.pm2_5} µg/m³</div>
                    </div>
                    <p class="text-xxs text-slate-400">Relevanz: Umweltinformatik & Sensorik</p>
                </div>
            `);
            meteoLayer.addLayer(marker);
        })
        .catch(err => console.error('Open-Meteo Fehler:', err));
    });
}
/* Bunter Kartenstil. Daten: OpenStreetMap über OpenFreeMap (OpenMapTiles-Aufbau), alle Straßen und Orte sind echt. */
window.KARTENSTIL = (() => {
  const breite = (...p) => ['interpolate', ['exponential', 1.5], ['zoom'], ...p], ist = (...k) => ['match', ['get', 'class'], k, true, false], L = (id, src, type, paint, x) => Object.assign({ id, source: 'o', 'source-layer': src, type, paint }, x);
  const name = ['coalesce', ['get', 'name:latin'], ['get', 'name']], fett = ['Noto Sans Bold'], normal = ['Noto Sans Regular'], kein = ['match', ['get', 'brunnel'], ['tunnel'], false, true];
  const rund = { 'line-cap': 'round', 'line-join': 'round' };
  const strasse = (id, f, farbe, rand, w, min) => [
    L(id + '-rand', 'transportation', 'line', { 'line-color': rand, 'line-width': breite(...w.map((v, i) => i % 2 ? v * 1.35 + 1.2 : v)) }, { filter: ['all', f, kein], layout: rund, minzoom: min }),
    L(id, 'transportation', 'line', { 'line-color': farbe, 'line-width': breite(...w) }, { filter: ['all', f, kein], layout: rund, minzoom: min })];
  const N = strasse('neben', ist('minor', 'service', 'tertiary'), '#8f96ea', '#3b3f94', [12, .4, 14, 2, 16, 6, 18, 18], 12), S = strasse('mittel', ist('secondary'), '#c3b0ff', '#5a45ad', [10, .7, 14, 3.6, 16, 9, 18, 24], 10), P = strasse('haupt', ist('primary', 'trunk'), '#ffc65c', '#a35a2b', [8, .8, 12, 2.4, 14, 5, 16, 11, 18, 28], 7), A = strasse('auto', ist('motorway'), '#ff6fc0', '#8f1f7a', [6, .8, 10, 2.2, 13, 4.6, 16, 13, 18, 30], 5);
  return { version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', sources: { o: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Daten von <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' } }, layers: [
    { id: 'grund', type: 'background', paint: { 'background-color': '#343a8c' } },
    L('wohnen', 'landuse', 'fill', { 'fill-color': '#3e449b' }, { filter: ist('residential', 'suburb', 'neighbourhood') }),
    L('gewerbe', 'landuse', 'fill', { 'fill-color': '#5343a6' }, { filter: ist('commercial', 'retail', 'industrial', 'school', 'hospital', 'university', 'stadium') }),
    L('wald', 'landcover', 'fill', { 'fill-color': ['match', ['get', 'class'], 'wood', '#1f8a78', 'wetland', '#25808f', 'sand', '#e6c27a', '#2ba283'], 'fill-opacity': .85 }),
    L('park', 'park', 'fill', { 'fill-color': '#2fb088', 'fill-opacity': .45 }),
    L('freizeit', 'landuse', 'fill', { 'fill-color': '#9a45c9', 'fill-opacity': .75 }, { filter: ist('theme_park', 'zoo') }),
    L('freizeit-rand', 'landuse', 'line', { 'line-color': '#ff8fd6', 'line-width': breite(10, 1, 16, 4) }, { filter: ist('theme_park', 'zoo') }),
    L('wasser', 'water', 'fill', { 'fill-color': '#22b8ee' }),
    L('wasser-rand', 'water', 'line', { 'line-color': '#9beaff', 'line-width': 1 }, { minzoom: 11 }),
    L('bach', 'waterway', 'line', { 'line-color': '#22b8ee', 'line-width': breite(10, .6, 16, 5) }),
    L('flughafen', 'aeroway', 'line', { 'line-color': '#b9bfff', 'line-width': breite(11, 1, 15, 12) }, { minzoom: 11 }),
    L('fussweg', 'transportation', 'line', { 'line-color': '#ffd9f3', 'line-width': breite(14, .8, 18, 5), 'line-opacity': .8 }, { filter: ist('path', 'pedestrian'), minzoom: 14, layout: rund }),
    N[0], S[0], P[0], A[0], N[1], S[1], P[1], A[1],
    L('bahn', 'transportation', 'line', { 'line-color': '#7dff8a', 'line-width': breite(12, 1, 17, 4), 'line-dasharray': [2, 1.4] }, { filter: ist('rail', 'transit'), minzoom: 12 }),
    L('haus', 'building', 'fill-extrusion', { 'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 5], 0, '#8f7dff', 15, '#c77dff', 40, '#ff8ad1', 90, '#ffc27a'], 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 5], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .88 }, { minzoom: 14, filter: ['!', ['has', 'hide_3d']] }),
    L('t-weg', 'transportation_name', 'symbol', { 'text-color': '#fff', 'text-halo-color': '#2a2c70', 'text-halo-width': 1.6 }, { minzoom: 13, layout: { 'symbol-placement': 'line', 'text-field': name, 'text-font': normal, 'text-size': breite(13, 11, 17, 15) } }),
    L('t-auto', 'transportation_name', 'symbol', { 'text-color': '#fff', 'text-halo-color': '#8f1f7a', 'text-halo-width': 2.4 }, { minzoom: 9, filter: ['all', ist('motorway', 'trunk'), ['has', 'ref']], layout: { 'symbol-placement': 'line', 'text-field': ['get', 'ref'], 'text-font': fett, 'text-size': 12, 'text-rotation-alignment': 'viewport', 'symbol-spacing': 320 } }),
    L('t-wasser', 'water_name', 'symbol', { 'text-color': '#053f63', 'text-halo-color': '#9beaff', 'text-halo-width': 1.2 }, { minzoom: 11, layout: { 'text-field': name, 'text-font': normal, 'text-size': 12, 'text-max-width': 7 } }),
    L('t-poi', 'poi', 'symbol', { 'text-color': '#ffe9a8', 'text-halo-color': '#2a2c70', 'text-halo-width': 1.6 }, { minzoom: 14.5, filter: ['<=', ['get', 'rank'], 25], layout: { 'text-field': name, 'text-font': normal, 'text-size': 12, 'text-max-width': 8, 'text-padding': 8 } }),
    L('t-ort', 'place', 'symbol', { 'text-color': '#fff', 'text-halo-color': '#2a2c70', 'text-halo-width': 2 }, { filter: ['match', ['get', 'class'], ['city', 'town', 'village', 'suburb', 'state', 'country'], true, false], layout: { 'text-field': name, 'text-font': fett, 'text-max-width': 8, 'text-size': ['interpolate', ['linear'], ['zoom'], 5, ['match', ['get', 'class'], 'city', 13, 11], 13, ['match', ['get', 'class'], 'city', 22, 'town', 17, 13]] } })
  ] };
})();

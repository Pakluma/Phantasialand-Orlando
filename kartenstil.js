/* Comic-Kartenstil. Daten: OpenStreetMap über OpenFreeMap (OpenMapTiles-Aufbau), alle Straßen und Orte sind echt. */
window.KARTENSTIL = (() => {
  const T = '#1b2150'; /* Tusche */
  const breite = (...p) => ['interpolate', ['exponential', 1.5], ['zoom'], ...p], ist = (...k) => ['match', ['get', 'class'], k, true, false], L = (id, src, type, paint, x) => Object.assign({ id, source: 'o', 'source-layer': src, type, paint }, x);
  const name = ['coalesce', ['get', 'name:latin'], ['get', 'name']], fett = ['Noto Sans Bold'], kein = ['match', ['get', 'brunnel'], ['tunnel'], false, true], flaeche = ['==', ['geometry-type'], 'Polygon'];
  const rund = { 'line-cap': 'round', 'line-join': 'round' };
  const strasse = (id, f, farbe, rand, w, min, dick) => [
    L(id + '-rand', 'transportation', 'line', { 'line-color': rand, 'line-width': breite(...w.map((v, i) => i % 2 ? v + (w[i - 1] < 12 ? .55 : 1) * dick : v)) }, { filter: ['all', f, kein], layout: rund, minzoom: min }),
    L(id, 'transportation', 'line', { 'line-color': farbe, 'line-width': breite(...w) }, { filter: ['all', f, kein], layout: rund, minzoom: min })];
  const N = strasse('neben', ist('minor', 'service', 'tertiary'), '#fffdf2', ['interpolate', ['linear'], ['zoom'], 12.5, '#c9b98a', 15, T], [12, .6, 14, 2.4, 16, 7, 18, 20], 12, 2), S = strasse('mittel', ist('secondary'), '#fff3b8', T, [10, 1, 12, 2, 14, 4.4, 16, 10, 18, 26], 10, 2.6), P = strasse('haupt', ist('primary', 'trunk'), '#ffd23f', T, [8, 1, 10, 1.8, 12, 3, 14, 6, 16, 13, 18, 30], 7, 3), A = strasse('auto', ist('motorway'), '#ff7a3d', T, [6, 1, 10, 2.8, 13, 5.6, 16, 15, 18, 32], 5, 3.4);
  const rand = (id, src, w, x) => L(id, src, 'line', { 'line-color': T, 'line-width': breite(...w) }, Object.assign({ layout: rund }, x));
  const schrift = (farbe, hof, w) => ({ 'text-color': farbe, 'text-halo-color': hof, 'text-halo-width': w });
  return { version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', light: { anchor: 'viewport', color: '#fff', intensity: .35, position: [1.3, 210, 35] }, sources: { o: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/">OpenMapTiles</a> Daten von <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' } }, layers: [
    { id: 'grund', type: 'background', paint: { 'background-color': '#b9e67c' } },
    L('wohnen', 'landuse', 'fill', { 'fill-color': '#ffe9b0' }, { filter: ist('residential', 'suburb', 'neighbourhood') }),
    L('gewerbe', 'landuse', 'fill', { 'fill-color': '#ffd0a6' }, { filter: ist('commercial', 'retail', 'industrial', 'school', 'hospital', 'university', 'stadium') }),
    L('wald', 'landcover', 'fill', { 'fill-color': ['match', ['get', 'class'], 'wood', '#6fcb63', 'wetland', '#83d6a4', 'sand', '#ffe08a', '#a3df6b'] }),
    L('park', 'park', 'fill', { 'fill-color': '#8fdb6a', 'fill-opacity': .7 }),
    L('baeume', 'landcover', 'fill', { 'fill-pattern': 'comic-baeume' }, { filter: ist('wood', 'wetland'), minzoom: 11 }),
    L('freizeit', 'landuse', 'fill', { 'fill-color': '#ffb0dc' }, { filter: ist('theme_park', 'zoo') }),
    L('freizeit-punkte', 'landuse', 'fill', { 'fill-pattern': 'comic-punkte' }, { filter: ist('theme_park', 'zoo') }),
    L('wasser', 'water', 'fill', { 'fill-color': '#35c4f3' }),
    L('wellen', 'water', 'fill', { 'fill-pattern': 'comic-wellen' }, { minzoom: 10 }),
    L('bach', 'waterway', 'line', { 'line-color': '#35c4f3', 'line-width': breite(10, .8, 16, 6) }, { layout: rund }),
    rand('wasser-rand', 'water', [9, .6, 12, 1.6, 16, 3.4], { minzoom: 9 }),
    rand('freizeit-rand', 'landuse', [10, 1.4, 14, 2.6, 17, 4.5], { filter: ist('theme_park', 'zoo') }),
    L('flugfeld', 'aeroway', 'fill', { 'fill-color': '#d5d3f2' }, { filter: flaeche, minzoom: 10 }),
    rand('landebahn-rand', 'aeroway', [10, 2, 13, 6, 16, 26], { filter: ['all', ['!', flaeche], ist('runway')], minzoom: 10 }),
    L('landebahn', 'aeroway', 'line', { 'line-color': ['match', ['get', 'class'], 'runway', '#8d92c4', '#b4b6de'], 'line-width': breite(10, 1, 13, ['match', ['get', 'class'], 'runway', 4, 1.6], 16, ['match', ['get', 'class'], 'runway', 21, 8]) }, { filter: ['!', flaeche], minzoom: 10 }),
    L('fussweg', 'transportation', 'line', { 'line-color': '#b86a3c', 'line-width': breite(14, 1, 18, 5), 'line-dasharray': [1.6, 1.4] }, { filter: ist('path', 'pedestrian'), minzoom: 14 }),
    N[0], S[0], P[0], A[0], N[1], S[1], P[1], A[1],
    L('bahn', 'transportation', 'line', { 'line-color': T, 'line-width': breite(12, 1.4, 17, 5), 'line-dasharray': [1.4, .9] }, { filter: ist('rail', 'transit'), minzoom: 12 }),
    rand('haus-rand', 'building', [14, 1, 18, 4], { minzoom: 14 }),
    L('haus', 'building', 'fill-extrusion', { 'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 5], 0, '#fff0c9', 12, '#ffc06b', 30, '#ff8d6b', 70, '#c58bff'], 'fill-extrusion-height': ['coalesce', ['get', 'render_height'], 5], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .95 }, { minzoom: 14, filter: ['!', ['has', 'hide_3d']] }),
    L('t-weg', 'transportation_name', 'symbol', schrift(T, '#fffdf2', 2), { minzoom: 13, layout: { 'symbol-placement': 'line', 'text-field': name, 'text-font': fett, 'text-size': breite(13, 10.5, 17, 15) } }),
    L('t-auto', 'transportation_name', 'symbol', schrift('#fff', T, 3), { minzoom: 9, filter: ['all', ist('motorway', 'trunk'), ['has', 'ref']], layout: { 'symbol-placement': 'line', 'text-field': ['get', 'ref'], 'text-font': fett, 'text-size': 12, 'text-rotation-alignment': 'viewport', 'symbol-spacing': 320 } }),
    L('t-wasser', 'water_name', 'symbol', schrift('#0b3f77', '#c8f1ff', 2), { minzoom: 11, layout: { 'text-field': name, 'text-font': fett, 'text-size': 12, 'text-max-width': 7 } }),
    L('t-poi', 'poi', 'symbol', schrift('#8a1f6a', '#fff', 2), { minzoom: 14.5, filter: ['<=', ['get', 'rank'], 25], layout: { 'text-field': name, 'text-font': fett, 'text-size': 12, 'text-max-width': 8, 'text-padding': 8 } }),
    L('t-ort', 'place', 'symbol', schrift(T, '#fff', 2.6), { filter: ist('city', 'town', 'village', 'suburb', 'state', 'country'), layout: { 'text-field': name, 'text-font': fett, 'text-transform': 'uppercase', 'text-letter-spacing': .06, 'text-max-width': 8, 'text-size': ['interpolate', ['linear'], ['zoom'], 5, ['match', ['get', 'class'], 'city', 13, 10], 13, ['match', ['get', 'class'], 'city', 22, 'town', 17, 13]] } })
  ] };
})();
/* Gezeichnete Muster (Bäume, Wellen, Rasterpunkte) entstehen erst auf dem Gerät */
window.KARTENBILDER = karte => karte.on('styleimagemissing', e => {
  if (!/^comic-/.test(e.id) || karte.hasImage(e.id)) return;
  const g = e.id === 'comic-punkte' ? 32 : 256, c = document.createElement('canvas'); c.width = c.height = g; const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round';
  if (e.id === 'comic-punkte') { x.fillStyle = '#ff7cc4'; [[8, 8], [24, 24]].forEach(p => { x.beginPath(); x.arc(p[0], p[1], 4, 0, 7); x.fill(); }); }
  if (e.id === 'comic-wellen') { x.strokeStyle = '#d6f6ff'; x.lineWidth = 5; [[40, 50], [160, 100], [60, 165], [180, 220]].forEach(p => { x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[0] + 11, p[1] - 15, p[0] + 22, p[1]); x.quadraticCurveTo(p[0] + 33, p[1] + 13, p[0] + 44, p[1]); x.stroke(); }); }
  if (e.id === 'comic-baeume') [[50, 62, 1], [178, 40, .8], [118, 140, 1.1], [215, 160, .9], [45, 212, .85], [165, 226, .8]].forEach(p => {
    const [a, b, s] = p; x.strokeStyle = '#1b2150'; x.lineWidth = 5; x.beginPath(); x.moveTo(a, b + 8 * s); x.lineTo(a, b + 25 * s); x.stroke();
    x.beginPath(); [[-11, 2], [11, 2], [0, -11]].forEach(q => { x.moveTo(a + q[0] * s + 12 * s, b + q[1] * s); x.arc(a + q[0] * s, b + q[1] * s, 12 * s, 0, 7); }); x.stroke(); x.fillStyle = '#2f9e4f'; x.fill();
    x.fillStyle = '#7fe07a'; x.beginPath(); x.arc(a - 5 * s, b - 10 * s, 4 * s, 0, 7); x.fill(); });
  karte.addImage(e.id, x.getImageData(0, 0, g, g), { pixelRatio: 2 });
});

/* Zeigt nur die Personen, die das in ihrer App eingeschaltet haben. Der Schlüssel steht hinter dem # und wird nicht an GitHub übertragen. */
(function () {
'use strict';
const API = 'https://aggtxbjswziaxzhsntxp.supabase.co/rest/v1/rpc/gast', KEY = 'sb_publishable_K_dlWZtBnlazurVtLUnN1Q__jABpkxv';
const $ = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), farbe = f => /^#[0-9a-f]{6}$/i.test(f) ? f : '#888888';
const PARKS = [['Magic Kingdom', 28.4177, -81.5812], ['EPCOT', 28.3747, -81.5494], ['Hollywood Studios', 28.3575, -81.5583], ['Animal Kingdom', 28.3583, -81.5904], ['Universal Studios Florida', 28.4750, -81.4665], ['Islands of Adventure', 28.4722, -81.4702], ['Epic Universe', 28.4414, -81.4487], ['Volcano Bay', 28.4623, -81.4707], ['Typhoon Lagoon', 28.3655, -81.5270], ['Blizzard Beach', 28.3519, -81.5747]];
const karte = L.map('karte', { zoomControl: false }).fitBounds([[28.335, -81.60], [28.485, -81.43]], { paddingTopLeft: [10, 80], paddingBottomRight: [10, 150] });
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende' }).addTo(karte); karte.attributionControl.setPrefix('');
const parks = L.layerGroup().addTo(karte), leute = L.layerGroup().addTo(karte);
function zeichneParks() { parks.clearLayers(); const z = karte.getZoom(); PARKS.forEach(p => L.marker([p[1], p[2]], { interactive: false, icon: L.divIcon({ className: '', iconSize: [96, 44], iconAnchor: [48, 8], html: `<div class="park"><i></i>${z >= 13 ? p[0] : ''}</div>` }) }).addTo(parks)); }
karte.on('zoomend', zeichneParks); zeichneParks();
const vor = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 2 ? 'jetzt' : m < 60 ? `vor ${m} Min` : `vor ${Math.round(m / 60)} Std`; };
let erst = true, folge = 0, da = [], uhr = 0;
const kurz = p => da.some(x => x.id !== p.id && x.name[0] === p.name[0]) ? p.name.slice(0, 2) : p.name[0];
function zeige() {
  leute.clearLayers(); const mit = da.filter(p => p.lat != null);
  mit.forEach(p => L.marker([p.lat, p.lng], { title: p.name, opacity: Date.now() - new Date(p.zeit) > 9e5 ? .6 : 1, icon: L.divIcon({ className: '', iconSize: [42, 42], iconAnchor: [21, 48], html: `<div class="pin" style="background:${farbe(p.farbe)}"><span>${esc(kurz(p))}</span></div>` }) }).on('click', () => hin(p.id)).addTo(leute));
  $('unten').hidden = !da.length;
  $('unten').innerHTML = `<div class="leute">${da.map(p => `<button data-id="${p.id}"><span class="punkt" style="background:${farbe(p.farbe)}${p.lat == null ? ';opacity:.4' : ''}">${esc(kurz(p))}</span>${esc(p.name)}<small>${p.lat == null ? 'gerade aus' : vor(p.zeit)}</small></button>`).join('')}</div>`;
  const f = mit.find(p => p.id === folge); if (f) karte.panTo([f.lat, f.lng]);
  if (erst && mit.length) { erst = false; karte.fitBounds(mit.map(p => [p.lat, p.lng]), { maxZoom: 15, paddingTopLeft: [50, 130], paddingBottomRight: [50, 170] }); }
}
function hin(id) { const p = da.find(x => x.id === id); if (!p || p.lat == null) return; folge = id; karte.setView([p.lat, p.lng], Math.max(16, karte.getZoom())); }
karte.on('dragstart', () => folge = 0);
$('unten').addEventListener('click', e => { const b = e.target.closest('button'); if (b) hin(+b.dataset.id); });
function ende(t) { clearInterval(uhr); uhr = 0; da = []; zeige(); $('info').textContent = t; }
async function lade() {
  const s = location.hash.slice(1); if (!/^[a-f0-9]{32}$/.test(s)) { ende('Dieser Link ist unvollständig. Bitte lass ihn dir noch einmal schicken.'); return; }
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p_link: s }) }); if (!r.ok) throw new Error(r.status);
    const j = await r.json(); if (j.zu) { ende('Dieser Link ist abgelaufen oder wurde beendet.'); return; }
    da = j.personen; zeige(); $('info').textContent = da.some(p => p.lat != null) ? 'Aktualisiert sich von selbst' : 'Gerade teilt niemand den Standort';
  } catch (e) { $('info').textContent = 'Keine Verbindung, neuer Versuch gleich'; }
}
function los() { clearInterval(uhr); uhr = setInterval(() => { if (!document.hidden) lade(); }, 15000); lade(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && uhr) lade(); }); window.addEventListener('hashchange', () => { erst = true; los(); });
los();
})();

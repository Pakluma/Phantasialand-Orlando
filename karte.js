/* Zeigt nur die Personen, die das in ihrer App eingeschaltet haben. Der Schlüssel steht hinter dem # und wird nicht an GitHub übertragen. */
(function () {
'use strict';
const API = 'https://aggtxbjswziaxzhsntxp.supabase.co/rest/v1/rpc/gast', KEY = 'sb_publishable_K_dlWZtBnlazurVtLUnN1Q__jABpkxv';
const $ = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), farbe = f => /^#[0-9a-f]{6}$/i.test(f) ? f : '#888888';
const PARKS = { mk: ['Magic Kingdom', '#4f8cff', 28.4177, -81.5812], ep: ['EPCOT', '#b06bff', 28.3747, -81.5494], hs: ['Hollywood Studios', '#ff5a6e', 28.3575, -81.5583], ak: ['Animal Kingdom', '#35c26b', 28.3583, -81.5904], usf: ['Universal Studios Florida', '#ff9a3d', 28.4750, -81.4665], ioa: ['Islands of Adventure', '#18c5b5', 28.4722, -81.4702], eu: ['Epic Universe', '#7a5cff', 28.4414, -81.4487], vb: ['Volcano Bay', '#ff6a3d', 28.4623, -81.4707], tl: ['Typhoon Lagoon', '#1fb6ff', 28.3655, -81.5270], bb: ['Blizzard Beach', '#58d0ff', 28.3519, -81.5747] };
let karte;
try { karte = new maplibregl.Map({ container: 'karte', style: KARTENSTIL, bounds: [[-81.61, 28.335], [-81.29, 28.487]], fitBoundsOptions: { padding: { top: 100, bottom: 160, left: 40, right: innerWidth >= 900 ? 420 : 62 } }, attributionControl: false, maxZoom: 19, maxPitch: 60 }); }
catch (e) { $('info').textContent = 'Dein Browser kann die Karte leider nicht anzeigen.'; return; }
KARTENBILDER(karte); karte.addControl(new maplibregl.AttributionControl({ compact: false, customAttribution: 'Fotos: <a href="fotos.html">Wikimedia Commons</a>' }), 'bottom-right'); karte.touchZoomRotate.disableRotation();
const parks = [], leute = [], leere = l => { l.forEach(m => m.remove()); l.length = 0; };
function setze(liste, html, lat, lng, anker, ebene, klick) { const e = document.createElement('div'); e.innerHTML = html; e.style.zIndex = ebene; e.style.cursor = 'pointer'; e.addEventListener('click', klick); liste.push(new maplibregl.Marker({ element: e, anchor: anker }).setLngLat([lng, lat]).addTo(karte)); }
const blick = (lat, lng, z) => karte.easeTo({ center: [lng, lat], zoom: z, pitch: z >= 15 ? 45 : 0, duration: 900 });
const FLUG = '<svg viewBox="0 0 24 24"><path d="M20.56 3.91C21.15 4.5 21.15 5.45 20.56 6.03L16.67 9.92L18.79 19.11L17.38 20.53L13.5 13.1L9.6 17L9.96 19.47L8.89 20.53L7.13 17.35L3.94 15.58L5 14.5L7.5 14.87L11.37 11L3.94 7.09L5.36 5.68L14.55 7.8L18.44 3.91C19 3.33 20 3.33 20.56 3.91Z"/></svg>', HAUS = '<svg viewBox="0 0 24 24"><path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/></svg>';
function zeichneParks() { leere(parks); setze(parks, `<div class="flug"><span>${FLUG}</span><b>Flughafen MCO</b></div>`, 28.4312, -81.3081, 'center', 2, () => blick(28.4312, -81.3081, 13)); const z = karte.getZoom(), g = z < 10.6 ? 34 : z < 12.5 ? 46 : 62; if (z < 15) Object.keys(PARKS).forEach(k => { const p = PARKS[k]; setze(parks, `<div class="park"><span style="width:${g}px;height:${g}px;border-color:${p[1]};background-image:url('${fotoUrl(FOTOS[k][0]).replace(/'/g, '%27')}')"></span>${z >= 11.6 ? `<b style="background:${p[1]}">${p[0]}</b>` : ''}</div>`, p[2], p[3], 'center', 1, () => blick(p[2], p[3], 15.6)); }); }
karte.on('zoomend', zeichneParks); zeichneParks();
const vor = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 2 ? 'jetzt' : m < 60 ? `vor ${m} Min` : `vor ${Math.round(m / 60)} Std`; };
let erst = true, folge = 0, da = [], uhr = 0;
const kurz = p => da.some(x => x.id !== p.id && x.name[0] === p.name[0]) ? p.name.slice(0, 2) : p.name[0];
function zeige() {
  leere(leute); const mit = da.filter(p => p.lat != null);
  mit.forEach(p => setze(leute, `<div style="padding-bottom:7px${Date.now() - new Date(p.zeit) > 9e5 ? ';opacity:.6' : ''}"><div class="pin" style="background:${farbe(p.farbe)}"><span>${esc(kurz(p))}</span></div></div>`, p.lat, p.lng, 'bottom', 9, () => hin(p.id)));
  $('unten').hidden = !da.length;
  $('unten').innerHTML = `<div class="leute">${da.map(p => `<button data-id="${p.id}"><span class="punkt" style="background:${farbe(p.farbe)}${p.lat == null ? ';opacity:.4' : ''}">${esc(kurz(p))}</span>${esc(p.name)}<small>${p.lat == null ? 'gerade aus' : vor(p.zeit)}</small></button>`).join('')}</div>`;
  const f = mit.find(p => p.id === folge); if (f) karte.panTo([f.lng, f.lat]);
  if (erst && mit.length) { erst = false; const b = new maplibregl.LngLatBounds(); mit.forEach(p => b.extend([p.lng, p.lat])); karte.fitBounds(b, { maxZoom: 14.6, padding: { top: 140, bottom: 180, left: 60, right: 60 } }); }
}
function hin(id) { const p = da.find(x => x.id === id); if (!p || p.lat == null) return; folge = id; blick(p.lat, p.lng, Math.max(15.6, karte.getZoom())); }
karte.on('dragstart', () => folge = 0);
$('unten').addEventListener('click', e => { const b = e.target.closest('button'); if (b) hin(+b.dataset.id); });
/* Wochenplan: kommt bei jeder Abfrage frisch vom Server */
let planText = '';
const tagZahl = s => { const [j, m, t] = s.split('-').map(Number); return Date.UTC(j, m - 1, t) / 864e5; };
function zeigePlan(j) {
  const neu = JSON.stringify([j.start, j.tage, j.plan, new Date().toDateString()]); if (neu === planText) return; planText = neu;
  const s = /^\d{4}-\d\d-\d\d$/.test(j.start || '') ? tagZahl(j.start) : 0, n = Math.max(1, Math.min(60, +j.tage || 14)), heute = s ? tagZahl(new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })) - s + 1 : 0, plan = j.plan || [];
  const datum = i => s ? new Date((s + i - 1) * 864e5).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) : 'Tag ' + i;
  $('stand').textContent = !s ? 'Der Reisebeginn steht noch nicht fest' : heute < 1 ? (1 - heute === 1 ? 'Morgen geht es los' : `Noch ${1 - heute} Tage bis zur Reise`) : heute > n ? 'Die Reise ist vorbei' : `Heute ist Tag ${heute} von ${n}`;
  let h = '';
  for (let i = 1; i <= n; i++) { const e = plan.filter(p => p.tag === i);
    h += `<li class="${i === heute ? 'heute' : heute > 0 && i < heute ? 'alt' : ''}"><h3>${i === heute ? 'Heute, ' : i === heute + 1 && heute > 0 ? 'Morgen, ' : ''}${datum(i)}</h3>${e.map(p => { const f = PARKS[p.art] && FOTOS[p.art] && FOTOS[p.art][0];
      return `<div class="ziel${f || p.art === 'villa' ? ' bunt' : ''}${p.art === 'villa' ? ' haus' : ''}"${f ? ` style="background-image:linear-gradient(20deg,${PARKS[p.art][1]}d9,${PARKS[p.art][1]}40 45%,transparent 70%),linear-gradient(0deg,#070b1fb3,transparent 70%),url('${fotoUrl(f).replace(/'/g, '%27')}')"` : ''}>${p.art === 'villa' ? HAUS : ''}<b>${esc(p.titel)}</b>${p.zeit ? `<small>${esc(p.zeit)} Uhr</small>` : ''}</div>`; }).join('') || '<div class="offen">Noch offen</div>'}</li>`; }
  $('tage').innerHTML = h; const t = $('tage').querySelector('.heute'); if (t) $('tage').scrollTop = t.offsetTop - 8;
}
const planAuf = an => { $('plan').classList.toggle('an', an); $('planknopf').setAttribute('aria-expanded', an); const t = an && $('tage').querySelector('.heute'); if (t) $('tage').scrollTop = t.offsetTop - 8; };
$('planknopf').addEventListener('click', () => planAuf(true)); $('planzu').addEventListener('click', () => planAuf(false));
function ende(t) { document.body.classList.remove('gueltig'); clearInterval(uhr); uhr = 0; da = []; zeige(); $('info').textContent = t; }
async function lade() {
  const s = location.hash.slice(1); if (!/^[a-f0-9]{32}$/.test(s)) { ende('Dieser Link ist unvollständig. Bitte lass ihn dir noch einmal schicken.'); return; }
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p_link: s }) }); if (!r.ok) throw new Error(r.status);
    const j = await r.json(); if (j.zu) { ende('Dieser Link ist abgelaufen oder wurde beendet.'); return; }
    da = j.personen; zeige(); document.body.classList.add('gueltig'); zeigePlan(j); $('info').textContent = da.some(p => p.lat != null) ? 'Live aus Orlando' : 'Gerade ist niemand zu sehen';
  } catch (e) { $('info').textContent = 'Keine Verbindung, neuer Versuch gleich'; }
}
function los() { clearInterval(uhr); uhr = setInterval(() => { if (!document.hidden) lade(); }, 15000); lade(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && uhr) lade(); }); window.addEventListener('hashchange', () => { erst = true; los(); });
los();
})();

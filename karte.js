/* Zeigt nur die Personen, die das in ihrer App eingeschaltet haben. Der Schlüssel steht hinter dem # und wird nicht an GitHub übertragen. */
(function () {
'use strict';
const API = 'https://aggtxbjswziaxzhsntxp.supabase.co/rest/v1/rpc/gast', KEY = 'sb_publishable_K_dlWZtBnlazurVtLUnN1Q__jABpkxv';
const $ = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), farbe = f => /^#[0-9a-f]{6}$/i.test(f) ? f : '#888888';
const PARKS = { mk: ['Magic Kingdom', '#4f8cff', 28.4177, -81.5812], ep: ['EPCOT', '#b06bff', 28.3747, -81.5494], hs: ['Hollywood Studios', '#ff5a6e', 28.3575, -81.5583], ak: ['Animal Kingdom', '#35c26b', 28.3583, -81.5904], usf: ['Universal Studios Florida', '#ff9a3d', 28.4750, -81.4665], ioa: ['Islands of Adventure', '#18c5b5', 28.4722, -81.4702], eu: ['Epic Universe', '#7a5cff', 28.4414, -81.4487], vb: ['Volcano Bay', '#ff6a3d', 28.4623, -81.4707], tl: ['Typhoon Lagoon', '#1fb6ff', 28.3655, -81.5270], bb: ['Blizzard Beach', '#58d0ff', 28.3519, -81.5747], sw: ['SeaWorld', '#12b3e8', 28.4102, -81.4615], bg: ['Busch Gardens', '#f2b632', 28.0364, -82.4224] };
let karte = null, finger = 0;
function flacheKarte() {
  if (karte) { karte.resize(); return true; }
  try { karte = new maplibregl.Map({ container: 'karte', style: KARTENSTIL, bounds: [[-81.63, 28.25], [-81.29, 28.487]], fitBoundsOptions: { padding: { top: 150, bottom: 240, left: 62, right: leiste() + 40 } }, attributionControl: false, maxZoom: 19, maxPitch: 60 }); }
  catch (e) { $('info').textContent = 'Dein Browser kann die Karte leider nicht anzeigen.'; return false; }
  KARTENBILDER(karte); karte.addControl(new maplibregl.AttributionControl({ compact: false, customAttribution: 'Fotos: <a href="fotos.html">Wikimedia Commons</a>' }), 'bottom-right'); karte.touchZoomRotate.disableRotation(); karte.touchPitch.disable(); karte.dragRotate.disable();
  ['touchstart', 'touchend', 'touchcancel'].forEach(n => $('karte').addEventListener(n, e => { finger = e.touches.length; }, { capture: true, passive: true }));
  karte.on('zoomend', zeichneParks); karte.on('dragstart', () => folge = 0); zeichneParks(); return true;
}
const leiste = () => $('plan').offsetWidth || 0;
const parks = [], leute = [], leere = l => { l.forEach(m => m.remove()); l.length = 0; };
function setze(liste, html, lat, lng, anker, ebene, klick) { const e = document.createElement('div'); e.innerHTML = html; e.style.zIndex = ebene; e.style.cursor = 'pointer'; e.addEventListener('click', klick); liste.push(new maplibregl.Marker({ element: e, anchor: anker }).setLngLat([lng, lat]).addTo(karte)); }
const blick = (lat, lng, z) => karte.easeTo({ center: [lng, lat], zoom: z, pitch: z >= 15 ? 45 : 0, duration: 900 });
const FLUG = '<svg viewBox="0 0 24 24"><path d="M20.56 3.91C21.15 4.5 21.15 5.45 20.56 6.03L16.67 9.92L18.79 19.11L17.38 20.53L13.5 13.1L9.6 17L9.96 19.47L8.89 20.53L7.13 17.35L3.94 15.58L5 14.5L7.5 14.87L11.37 11L3.94 7.09L5.36 5.68L14.55 7.8L18.44 3.91C19 3.33 20 3.33 20.56 3.91Z"/></svg>', HAUS = '<svg viewBox="0 0 24 24"><path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/></svg>';
function zeichneParks() { if (!karte) return; if (finger) { setTimeout(zeichneParks, 300); return; } leere(parks); setze(parks, `<div class="flug"><span>${FLUG}</span><b>Flughafen MCO</b></div>`, 28.4312, -81.3081, 'center', 2, () => blick(28.4312, -81.3081, 13)); if (villa) setze(parks, `<div class="flug haus"><span>${HAUS}</span><b>Unsere Villa<small>ungefähre Lage</small></b></div>`, villa[0], villa[1], 'center', 3, () => blick(villa[0], villa[1], 12)); const z = karte.getZoom(), g = z < 10.6 ? 34 : z < 12.5 ? 46 : 62; if (z < 15) Object.keys(PARKS).forEach(k => { const p = PARKS[k]; setze(parks, `<div class="park"><span style="width:${g}px;height:${g}px;border-color:${p[1]};background-image:url('${fotoUrl(FOTOS[k][0]).replace(/'/g, '%27')}')"></span>${z >= 11.6 ? `<b style="background:${p[1]}">${p[0]}</b>` : ''}</div>`, p[2], p[3], 'center', 1, () => blick(p[2], p[3], 15.6)); }); }
const vor = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 2 ? 'jetzt' : m < 60 ? `vor ${m} Min` : `vor ${Math.round(m / 60)} Std`; };
/* Mini-Planet: Startansicht */
let planetAn = true, villa = null;
const planetLeute = () => { if (window.GLOBUS) GLOBUS.leute(da.filter(p => p.lat != null).map(p => ({ id: p.id, name: p.name, kz: kurz(p), farbe: farbe(p.farbe), lat: p.lat, lng: p.lng, alt: Date.now() - new Date(p.zeit) > 9e5 }))); };
const geladen = new Promise((ja, nein) => { const e = document.createElement('script'); e.src = 'lib/globus.js'; e.onload = ja; e.onerror = nein; document.head.append(e); });
async function planet() {
  $('globus').hidden = false; $('wechsel').innerHTML = KARTE + 'Karte';
  try {
    await geladen; if (!planetAn) return; const l = Object.keys(PARKS).map(k => ({ k, n: PARKS[k][0], f: PARKS[k][1], lat: PARKS[k][2], lng: PARKS[k][3] })); l.push({ k: 'mco', n: 'Flughafen MCO', f: '#bfefff', lat: 28.4312, lng: -81.3081 }); if (villa) l.push({ k: 'villa', n: 'Unsere Villa', f: '#ffdf96', lat: villa[0], lng: villa[1] });
    GLOBUS.auf($('globus'), { orte: l, leute: [], rand: () => [90, leiste() + 6, $('unten').hidden ? 90 : $('unten').offsetHeight + 90, 6] }, (art, k) => { if (art === 'person') hin(k); else { flachAn(); if (karte) { erst = false; const p = k === 'villa' ? [0, 0, villa[0], villa[1]] : PARKS[k] || [0, 0, 28.4312, -81.3081]; blick(p[2], p[3], k === 'villa' ? 12 : k === 'mco' ? 13 : 15.2); } } }); planetLeute();
  } catch (e) { if (planetAn) flachAn(); }
}
function flachAn() { planetAn = false; if (window.GLOBUS) GLOBUS.zu(); $('globus').hidden = true; $('globus').querySelectorAll('.gbild,.gschilder').forEach(e => e.remove()); $('wechsel').innerHTML = PLANET + 'Planet'; if (flacheKarte()) zeige(); }
const KARTE = '<svg viewBox="0 0 24 24"><path d="M15,19L9,16.89V5L15,7.11M20.5,3C20.44,3 20.39,3 20.34,3L15,5.1L9,3L3.36,4.9C3.15,4.97 3,5.15 3,5.38V20.5A0.5,0.5 0 0,0 3.5,21C3.55,21 3.61,21 3.66,20.97L9,18.9L15,21L20.64,19.1C20.85,19 21,18.85 21,18.62V3.5A0.5,0.5 0 0,0 20.5,3Z"/></svg>', PLANET = '<svg viewBox="0 0 24 24"><path d="M17.9,17.39C17.64,16.59 16.89,16 16,16H15V13A1,1 0 0,0 14,12H8V10H10A1,1 0 0,0 11,9V7H13A2,2 0 0,0 15,5V4.59C17.93,5.77 20,8.64 20,12C20,14.08 19.2,15.97 17.9,17.39M11,19.93C7.05,19.44 4,16.08 4,12C4,11.38 4.08,10.78 4.21,10.21L9,15V16A2,2 0 0,0 11,18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/></svg>';
$('wechsel').addEventListener('click', () => { if (planetAn) flachAn(); else { planetAn = true; planet(); } });
let erst = true, folge = 0, da = [], uhr = 0;
const kurz = p => da.some(x => x.id !== p.id && x.name[0] === p.name[0]) ? p.name.slice(0, 2) : p.name[0];
function zeige() {
  const mit = da.filter(p => p.lat != null); planetLeute();
  if (karte && !finger) { leere(leute); mit.forEach(p => setze(leute, `<div style="padding-bottom:7px${Date.now() - new Date(p.zeit) > 9e5 ? ';opacity:.6' : ''}"><div class="pin" style="background:${farbe(p.farbe)}"><span>${esc(kurz(p))}</span></div></div>`, p.lat, p.lng, 'bottom', 9, () => hin(p.id))); }
  $('unten').hidden = !da.length;
  $('unten').innerHTML = `<div class="leute">${da.map(p => `<button data-id="${p.id}"><span class="punkt" style="background:${farbe(p.farbe)}${p.lat == null ? ';opacity:.4' : ''}">${esc(kurz(p))}</span>${esc(p.name)}<small>${p.lat == null ? 'gerade aus' : vor(p.zeit)}</small></button>`).join('')}</div>`;
  const f = mit.find(p => p.id === folge); if (f && karte && !finger) karte.panTo([f.lng, f.lat]);
  if (karte && erst && mit.length) { erst = false; const b = new maplibregl.LngLatBounds(); mit.forEach(p => b.extend([p.lng, p.lat])); if (villa && mit.every(p => Math.abs(p.lat - villa[0]) < 1.5 && Math.abs(p.lng - villa[1]) < 1.5)) b.extend([villa[1], villa[0]]); karte.fitBounds(b, { maxZoom: 14.6, padding: { top: 160, bottom: $('unten').offsetHeight + 110, left: 66, right: leiste() + 50 } }); }
}
function hin(id) { const p = da.find(x => x.id === id); if (!p || p.lat == null) return; if (planetAn) flachAn(); if (!karte) return; erst = false; folge = id; blick(p.lat, p.lng, Math.max(15.6, karte.getZoom())); }
$('unten').addEventListener('click', e => { const b = e.target.closest('button'); if (b) hin(+b.dataset.id); });
/* Wochenplan: kommt bei jeder Abfrage frisch vom Server */
let planText = '';
const tagZahl = s => { const [j, m, t] = s.split('-').map(Number); return Date.UTC(j, m - 1, t) / 864e5; };
function zeigePlan(j) {
  const neu = JSON.stringify([j.start, j.tage, j.plan, new Date().toDateString()]); if (neu === planText) return; planText = neu;
  const s = /^\d{4}-\d\d-\d\d$/.test(j.start || '') ? tagZahl(j.start) : 0, n = Math.max(1, Math.min(60, +j.tage || 14)), heute = s ? tagZahl(new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' })) - s + 1 : 0, plan = j.plan || [];
  const kurzTag = i => s ? new Date((s + i - 1) * 864e5).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: 'UTC' }) : 'Tag ' + i;
  const datum = i => s ? new Date((s + i - 1) * 864e5).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) : 'Tag ' + i;
  $('stand').textContent = !s ? 'Der Reisebeginn steht noch nicht fest' : heute < 1 ? (1 - heute === 1 ? 'Morgen geht es los' : `Noch ${1 - heute} Tage bis zur Reise`) : heute > n ? 'Die Reise ist vorbei' : `Heute ist Tag ${heute} von ${n}`;
  let h = '';
  for (let i = 1; i <= n; i++) { const e = plan.filter(p => p.tag === i);
    h += `<li class="${i === heute ? 'heute' : heute > 0 && i < heute ? 'alt' : ''}"><h3><span class="lang">${i === heute ? 'Heute, ' : i === heute + 1 && heute > 0 ? 'Morgen, ' : i === heute - 1 ? 'Gestern, ' : ''}${datum(i)}</span><span class="kurz">${i === heute ? '<em>Heute</em>' : i === heute + 1 && heute > 0 ? '<em>Morgen</em>' : i === heute - 1 && heute > 1 ? '<em>Gestern</em>' : ''}${kurzTag(i)}</span></h3>${e.map(p => { const f = PARKS[p.art] && FOTOS[p.art] && FOTOS[p.art][0];
      return `<div class="ziel${f || p.art === 'villa' ? ' bunt' : ''}${p.art === 'villa' ? ' haus' : ''}"${f ? ` style="background-image:linear-gradient(20deg,${PARKS[p.art][1]}d9,${PARKS[p.art][1]}40 45%,transparent 70%),linear-gradient(0deg,#070b1fb3,transparent 70%),url('${fotoUrl(f).replace(/'/g, '%27')}')"` : ''}>${p.art === 'villa' ? HAUS : ''}<b>${esc(p.titel)}</b>${p.zeit ? `<small>${esc(p.zeit)} Uhr</small>` : ''}</div>`; }).join('') || '<div class="offen">Noch offen</div>'}</li>`; }
  $('tage').innerHTML = h; zuHeute();
}
/* Heute steht oben, gestern schaut noch heraus */
function zuHeute() { const t = $('tage').querySelector('.heute'); if (t) $('tage').scrollTop = Math.max(0, t.offsetTop - ((t.previousElementSibling || {}).offsetHeight || 0) - 14); }
$('plan').addEventListener('click', () => { if (innerWidth >= 900) return; $('plan').classList.toggle('an'); zuHeute(); });
function ende(t) { document.body.classList.remove('gueltig'); clearInterval(uhr); uhr = 0; da = []; zeige(); $('info').textContent = t; }
async function lade() {
  const s = location.hash.slice(1); if (!/^[a-f0-9]{32}$/.test(s)) { ende('Dieser Link ist unvollständig. Bitte lass ihn dir noch einmal schicken.'); return; }
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ p_link: s }) }); if (!r.ok) throw new Error(r.status);
    const j = await r.json(); if (j.zu) { ende('Dieser Link ist abgelaufen oder wurde beendet.'); return; }
    const neu = JSON.stringify(j.villa) !== JSON.stringify(villa), ersteMal = !document.body.classList.contains('gueltig'); villa = j.villa || null; da = j.personen; document.body.classList.add('gueltig'); zeigePlan(j); if (neu) zeichneParks(); zeige(); if (planetAn && (neu || ersteMal || !window.GLOBUS || !GLOBUS.offen())) planet(); $('info').textContent = da.some(p => p.lat != null) ? 'Live aus Orlando' : 'Gerade ist niemand zu sehen';
  } catch (e) { $('info').textContent = 'Keine Verbindung, neuer Versuch gleich'; }
}
function los() { clearInterval(uhr); uhr = setInterval(() => { if (!document.hidden) lade(); }, 15000); lade(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden && uhr) lade(); }); window.addEventListener('hashchange', () => { erst = true; los(); });
los();
})();

// ═══════════════════════════════════════════════════════════════════
//  DIBUJO DE «LA TABLA DE SIMULACIENCIA» (SVG)
//  Los mismos objetos del boceto aprobado, con sus coordenadas: casillas
//  como teselas de vidrio, pastillas de grupo y periodo, tarjetas con
//  sombra de tinta, sellos, flechas, átomos con coronas difusas.
//  Todo se dibuja de frente (una sola perspectiva).
// ═══════════════════════════════════════════════════════════════════
'use strict';

// ── Colores del tema activo (Pizarra = el boceto) ──
const PALETAS = {
    pizarra: { bg1: '#0b2236', bg2: '#154a70', panel: '#15395a', line: '#2d6996', card: '#10304d', cardEdge: '#2b5f88', hund: '#0e2b45',
        ink: '#071a2b', cyan: '#00c8ff', txt: '#eef7ff', mut: '#b5d3ec', mut2: '#a9c6de', cam: '#ffd84a', camBg: '#3a3410', camTxt: '#f3ead0',
        exc: '#ffb35c', base: '#0f2b46', sym: '#ffffff', zc: 'rgba(238,247,255,.85)', pastBg: '#123553', pastEdge: '#3b77a6', pastTxt: '#cfe6f8',
        claro: '#e4f0fa', claro2: '#d4e7f6', esc: '#fff3c4', brillo: .22, sombra: .55, fondo: 'oscuro', tileA: .42 },
    dia: { bg1: '#e7f0f8', bg2: '#f4f9fd', panel: '#f7fbff', line: '#a9c6de', card: '#ffffff', cardEdge: '#a9c6de', hund: '#d3e2ef',
        ink: '#13304a', cyan: '#0369a1', txt: '#13304a', mut: '#3f5f7a', mut2: '#3f5f7a', cam: '#8a5a00', camBg: '#fff4c2', camTxt: '#4a3500',
        exc: '#a34a00', base: '#ffffff', sym: '#0b2236', zc: 'rgba(19,48,74,.85)', pastBg: '#ffffff', pastEdge: '#7ea6c6', pastTxt: '#13304a',
        claro: '#1d3c57', claro2: '#2c4b66', esc: '#8a5a00', brillo: .5, sombra: .18, fondo: 'claro', tileA: .42 },
    marca: { bg1: '#f1f5f9', bg2: '#f8fafc', panel: '#ffffff', line: '#cbd5e1', card: '#ffffff', cardEdge: '#cbd5e1', hund: '#e2e8f0',
        ink: '#0f172a', cyan: '#0369a1', txt: '#1e293b', mut: '#5a687c', mut2: '#5a687c', cam: '#6d28d9', camBg: '#f3e8ff', camTxt: '#3b0764',
        exc: '#b45309', base: '#ffffff', sym: '#0f172a', zc: 'rgba(30,41,59,.85)', pastBg: '#ffffff', pastEdge: '#94a3b8', pastTxt: '#1e293b',
        claro: '#1e293b', claro2: '#334155', esc: '#6d28d9', brillo: .45, sombra: .12, fondo: 'claro', tileA: .40 },
    contraste: { bg1: '#000000', bg2: '#000000', panel: '#000000', line: '#ffff00', card: '#000000', cardEdge: '#ffff00', hund: '#222222',
        ink: '#000000', cyan: '#00ffff', txt: '#ffffff', mut: '#ffffff', mut2: '#ffffff', cam: '#ffff00', camBg: '#000000', camTxt: '#ffffff',
        exc: '#ffaa00', base: '#000000', sym: '#ffffff', zc: '#ffffff', pastBg: '#000000', pastEdge: '#ffffff', pastTxt: '#ffffff',
        claro: '#ffffff', claro2: '#ffffff', esc: '#ffff00', brillo: 0, sombra: 0, fondo: 'oscuro', tileA: .22 },
};
let C = PALETAS.pizarra;
function fijarPaleta() { C = PALETAS[temaActual()] || PALETAS.pizarra; }
const NIV = { 1: '#f4f1de', 2: '#ffd166', 3: '#3ddc97', 4: '#4cc9f0', 5: '#b79cff', 6: '#ff7ac0', 7: '#ff8a5c' };   // colores de nivel de Configuración
const NIV_CLARO = { 1: '#7a6f3a', 2: '#9a6a00', 3: '#0a7a4c', 4: '#0b6f96', 5: '#5b3fc4', 6: '#b0306f', 7: '#b4441c' };
const BL = { s: '#ff8f9a', p: '#ffb35c', d: '#79b6ff', f: '#5fd49a' };                                         // colores de bloque de Configuración
const BL_CLARO = { s: '#c4324a', p: '#b35a00', d: '#1d5fb8', f: '#14804a' };
const nivCol = (n) => C.fondo === 'claro' ? NIV_CLARO[n] : NIV[n];
const blCol = (b) => C.fondo === 'claro' ? BL_CLARO[b] : BL[b];

// ── Utilidades ──
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function hexA(h, a) { if (h[0] !== '#') return h; const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
// Oscurece un color (para bordes y textos sobre fondo claro)
function oscuro(h, k = 0.45) { const n = parseInt(h.slice(1), 16); const f = (v) => Math.round(v * k).toString(16).padStart(2, '0'); return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255); }
const colTema = (h) => C.fondo === 'claro' ? oscuro(h, 0.55) : h;            // borde o texto de un color de familia en el tema activo
const fmt = (x, d = 1) => (x == null ? '—' : (Math.round(x * 10 ** d) / 10 ** d).toLocaleString(...(i18n.lang === 'en' ? ['en-GB', { maximumFractionDigits: d, useGrouping: false }] : ['es-ES', { maximumFractionDigits: d }])));
const fmtT = (x) => (x == null ? '—' : Math.round(x).toLocaleString(...(i18n.lang === 'en' ? ['en-GB', { useGrouping: false }] : ['es-ES'])).replace('-', '−'));
// Ancho aproximado de un texto (sin HTML) en la letra de la escena
const T_w = (t, fs) => String(t).replace(/<[^>]+>/g, '').length * fs * 0.53;
const T_wSys = (t, fs) => String(t).replace(/<[^>]+>/g, '').length * fs * 0.5;
// Texto: o = { fs, c, w, a, sys, tr, ls, op, it }
function T(x, y, s, o = {}) {
    return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${o.fs || 16}" fill="${o.c || C.txt}" font-weight="${o.w || 500}" text-anchor="${o.a || 'start'}"` +
        `${o.sys ? ' class="sys"' : ''}${o.tr ? ` transform="${o.tr}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}${o.it ? ' font-style="italic"' : ''}>${s}</text>`;
}
// Parte un texto en líneas de un ancho máximo (aproximado)
function partir(txt, w, fs, sys = true) {
    const pal = String(txt).split(' '); const L = []; let l = '';
    const ancho = sys ? T_wSys : T_w;
    pal.forEach(p => { const t = l ? l + ' ' + p : p; if (ancho(t, fs) > w && l) { L.push(l); l = p; } else l = t; });
    if (l) L.push(l);
    return L;
}
const sup = (s) => `<tspan dy="-8" font-size="68%">${s}</tspan><tspan dy="8"> </tspan>`;
const pill = (x, y, w, h, fill, stroke, sw = 2.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
function card(x, y, w, h, r = 22, fill = C.card, edge = C.cardEdge) {
    return (C.sombra ? `<rect x="${x + 5}" y="${y + 7}" width="${w}" height="${h}" rx="${r}" fill="${C.ink}" opacity="${C.sombra + .05}"/>` : '') +
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${edge}" stroke-width="${C.fondo === 'oscuro' && C.sombra === 0 ? 2.5 : 1.6}"/>`;
}
// Botón del lienzo (tocable): data-accion lo maneja escena.js
function boton(x, y, w, h, txt, col, act, fs = 16, accion = '', etiqueta = '') {
    const a = accion ? ` data-accion="${accion}" role="button" tabindex="0" aria-label="${esc(etiqueta || String(txt).replace(/<[^>]+>/g, ''))}"` : '';
    return `<g class="btn-lienzo"${a}>` + (C.sombra ? `<rect x="${x}" y="${y + 3}" width="${w}" height="${h}" rx="${h / 2}" fill="${C.ink}" opacity="${C.fondo === 'claro' ? .25 : 1}"/>` : '') +
        pill(x, y, w, h, act ? C.camBg : C.panel, act ? C.cam : C.line, 1.5) + T(x + w / 2, y + h / 2 + fs * 0.36, txt, { fs, w: 600, a: 'middle', c: col || C.txt }) + `</g>`;
}
function sello(x, y, t, subt, rot = -5, cls = 'sello-lienzo') {
    const w = Math.max(T_w(t, 23) * 1.02 + 40, T_wSys(subt, 15) + 40), h = 82;
    return `<g class="${cls}" style="transform-origin:${x + w / 2}px ${y + h / 2}px"><g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" rx="10" fill="${C.ink}" opacity=".4"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff6d6" stroke="#a5281b" stroke-width="3.5"/><rect x="${x + 5}" y="${y + 5}" width="${w - 10}" height="${h - 10}" rx="7" fill="none" stroke="#a5281b" stroke-width="1.2"/>` +
        T(x + w / 2, y + 38, t, { fs: 23, w: 700, a: 'middle', c: '#a5281b', ls: 1.2 }) + T(x + w / 2, y + 63, subt, { fs: 15, w: 600, a: 'middle', c: '#a5281b', sys: true }) + `</g></g>`;
}
function flecha(x1, y1, x2, y2, col, w = 2.6, hd = 11) {
    const a = Math.atan2(y2 - y1, x2 - x1); const p = (t) => `${(x2 - hd * Math.cos(a + t)).toFixed(1)},${(y2 - hd * Math.sin(a + t)).toFixed(1)}`;
    const xe = x2 - hd * .7 * Math.cos(a), ye = y2 - hd * .7 * Math.sin(a);
    return (C.fondo === 'oscuro' ? `<path d="M${x1} ${y1}L${xe} ${ye}" stroke="${C.ink}" stroke-width="${w + 3.5}" stroke-linecap="round"/>` : '') +
        `<path d="M${x1} ${y1}L${xe} ${ye}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${col}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>`;
}
function interruptor(x, y, lab, on, accion) {
    const c = on ? C.cyan : C.hund;
    return `<g class="btn-lienzo" data-accion="${accion}" role="switch" aria-checked="${on}" tabindex="0" aria-label="${esc(lab)}"><rect x="${x - 4}" y="${y}" width="${T_wSys(lab, 15) + 66}" height="40" fill="transparent"/>` +
        `<rect x="${x}" y="${y + 8}" width="46" height="24" rx="12" fill="${c}" stroke="${on ? C.ink : C.line}" stroke-width="${on ? 2 : 1.5}"/><circle cx="${on ? x + 34 : x + 12}" cy="${y + 20}" r="9" fill="${on ? '#fff' : '#8fb3d1'}" stroke="${C.ink}" stroke-width="2"/>` +
        T(x + 56, y + 26, lab, { fs: 15, w: 600, c: on ? C.txt : C.mut, sys: true }) + `</g>`;
}

function defs() {
    return `<defs>
 <radialGradient id="fondo" cx=".5" cy=".28" r=".95"><stop offset="0" stop-color="${C.bg2}"/><stop offset="1" stop-color="${C.bg1}"/></radialGradient>
 <linearGradient id="brilloV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${C.brillo}"/><stop offset=".45" stop-color="#fff" stop-opacity="${C.brillo / 5}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <radialGradient id="nucleo" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffd7cf"/><stop offset=".5" stop-color="#ff8f7f"/><stop offset="1" stop-color="#b9483a"/></radialGradient>
 <radialGradient id="neutron" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#d6e2ec"/><stop offset="1" stop-color="#8ea3b5"/></radialGradient>
 <radialGradient id="eBola" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e6f4ff"/><stop offset=".45" stop-color="#6cb8ff"/><stop offset="1" stop-color="#2a6fb0"/></radialGradient>
 <linearGradient id="termo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6cb8ff"/><stop offset=".5" stop-color="#ffd166"/><stop offset="1" stop-color="#ff6b4a"/></linearGradient>
 <linearGradient id="tiempo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9a36b"/><stop offset="1" stop-color="#00c8ff"/></linearGradient>
 <filter id="suave" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5"/></filter>
 <filter id="difu" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>`;
}

// ── Átomo en corte plano: capas internas como disco, último nivel como corona difusa con k electrones ──
// (coronas difusas, no órbitas: acuerdo de la mesa)
function atomo(x, y, n, R, k, o = {}) {
    const col = nivCol(n);
    let s = `<circle cx="${x}" cy="${y}" r="${R + 10}" fill="${hexA(NIV[n], .10)}"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${col}" stroke-width="10" opacity=".28" filter="url(#suave)"/><circle cx="${x}" cy="${y}" r="${R}" fill="none" stroke="${col}" stroke-width="3" opacity=".38"/>`;
    if (n > 1) s += `<circle cx="${x}" cy="${y}" r="${R * 0.58}" fill="${C.fondo === 'claro' ? '#c9dceb' : '#1b4a72'}" stroke="#5f97c4" stroke-width="1.5"/>`;
    s += `<circle cx="${x}" cy="${y}" r="${Math.min(5.5, R * .3)}" fill="url(#nucleo)" stroke="${C.ink}" stroke-width="1.2"/>`;
    const re = o.re || (k <= 2 ? 8.5 : Math.max(3.6, Math.min(7, Math.PI * R / k * 0.62)));
    for (let i = 0; i < k; i++) {
        const a = -Math.PI * 0.25 + (k === 1 ? 0 : i * 2 * Math.PI / k);
        s += `<circle cx="${(x + R * Math.cos(a)).toFixed(1)}" cy="${(y + R * Math.sin(a)).toFixed(1)}" r="${re}" fill="url(#eBola)" stroke="${C.ink}" stroke-width="${re > 6 ? 1.8 : 1.2}"/>`;
    }
    return s;
}
// Núcleo de Z protones (bolitas en espiral)
function nucleoBolas(x, y, z, r = 5.4, max = 24) {
    let s = ''; const n = Math.min(z, max);
    for (let i = 0; i < n; i++) { const a = i * 2.4, rr = 3 + Math.sqrt(i) * r * .93; s += `<circle cx="${(x + rr * Math.cos(a)).toFixed(1)}" cy="${(y + rr * Math.sin(a)).toFixed(1)}" r="${r}" fill="url(#nucleo)" stroke="${C.ink}" stroke-width="1"/>`; }
    return s;
}

// ── Iconos de «En la vida diaria» (26 × 26, trazo de tinta, de frente) ──
const ICONOS = {
    cohete: (c) => `<path d="M13 2c5 4 6 10 4 16h-8c-2-6-1-12 4-16z" fill="${c}" stroke="#071a2b" stroke-width="1.4"/><circle cx="13" cy="10" r="2.4" fill="#eef7ff" stroke="#071a2b" stroke-width="1"/><path d="M9 18l-3 4 4-1M17 18l3 4-4-1" fill="${c}" stroke="#071a2b" stroke-width="1.2"/><path d="M11 20l2 5 2-5z" fill="#ffb35c"/>`,
    globo: (c) => `<ellipse cx="13" cy="10" rx="7.5" ry="8.5" fill="${c}" stroke="#071a2b" stroke-width="1.4"/><path d="M11 18.5h4l-2 2z" fill="${c}" stroke="#071a2b" stroke-width="1"/><path d="M13 20.5c-2 2 2 3 0 5.5" fill="none" stroke="#eef7ff" stroke-width="1.2"/><ellipse cx="10.5" cy="7" rx="2" ry="3" fill="#fff" opacity=".45"/>`,
    bateria: (c) => `<rect x="5" y="6" width="16" height="18" rx="3" fill="#2a3b4c" stroke="#071a2b" stroke-width="1.4"/><rect x="10" y="3" width="6" height="3.5" rx="1" fill="#8fb3d1" stroke="#071a2b" stroke-width="1"/><rect x="7.5" y="13" width="11" height="8.5" rx="1.5" fill="${c}"/><path d="M14 8.5l-3 5h3l-2 4" fill="none" stroke="#fff" stroke-width="1.4"/>`,
    avion: (c) => `<path d="M13 2.5c1.4 0 2 1.4 2 3v5l9 5v2.5l-9-2.6v5l3 2.2v2l-5-1.3-5 1.3v-2l3-2.2v-5l-9 2.6v-2.5l9-5v-5c0-1.6.6-3 2-3z" fill="${c}" stroke="#071a2b" stroke-width="1.2" stroke-linejoin="round"/>`,
    vidrio: (c) => `<path d="M6 5h14l-2 18H8z" fill="${hexA(c, .45)}" stroke="#071a2b" stroke-width="1.4"/><path d="M8.5 7.5l1.4 12" stroke="#fff" stroke-width="1.6" opacity=".7"/><path d="M7 11h12" stroke="${c}" stroke-width="1.2"/>`,
    lapiz: (c) => `<path d="M5 21l3-9 10-9 4 4-10 9z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><path d="M5 21l3-9 4 4z" fill="#f6d9a8" stroke="#071a2b" stroke-width="1.1"/><path d="M5 21l1.2-3.6 2.4 2.4z" fill="#2a3b4c"/>`,
    aire: (c) => `<path d="M3 9h13a3.5 3.5 0 1 0-3.5-3.5M3 14h18a3.5 3.5 0 1 1-3.5 3.5M3 19h9" fill="none" stroke="#071a2b" stroke-width="4" stroke-linecap="round"/><path d="M3 9h13a3.5 3.5 0 1 0-3.5-3.5M3 14h18a3.5 3.5 0 1 1-3.5 3.5M3 19h9" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`,
    diente: (c) => `<path d="M6 5c3-2 5 0 7 0s4-2 7 0c2 2 1 6-.5 9-1 3-1 9-3.5 9-2 0-1.5-6-3-6s-1 6-3 6c-2.5 0-2.5-6-3.5-9C4.9 11 4 7 6 5z" fill="#fbfbf5" stroke="#071a2b" stroke-width="1.3"/><path d="M9 8c1-1 2-1 3 0" stroke="${c}" stroke-width="1.6" fill="none"/>`,
    luz: (c) => `<path d="M13 2.5a7.5 7.5 0 0 0-4.2 13.7c.8.6 1.2 1.5 1.2 2.4h6c0-.9.4-1.8 1.2-2.4A7.5 7.5 0 0 0 13 2.5z" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><rect x="10" y="18.6" width="6" height="4.4" rx="1" fill="#8fb3d1" stroke="#071a2b" stroke-width="1"/><path d="M11 13c0-3 4-3 4 0" fill="none" stroke="#fff" stroke-width="1.2"/>`,
    sal: (c) => `<path d="M8 9h10l-1 14H9z" fill="#eef3f8" stroke="#071a2b" stroke-width="1.3"/><path d="M8 9c0-4 10-4 10 0" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><circle cx="11.5" cy="6.4" r=".9" fill="#071a2b"/><circle cx="14.5" cy="6.4" r=".9" fill="#071a2b"/><rect x="10" y="14" width="2" height="2" fill="#b9c6d2"/><rect x="14" y="17" width="2" height="2" fill="#b9c6d2"/>`,
    fuegos: (c) => `<g stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M13 12V3M13 12l6.4-6.4M13 12h9M13 12l6.4 6.4M13 12v9M13 12l-6.4 6.4M13 12H4M13 12L6.6 5.6"/></g><circle cx="13" cy="12" r="2.6" fill="#fff" stroke="#071a2b" stroke-width="1"/>`,
    lata: (c) => `<rect x="7" y="4" width="12" height="19" rx="2.5" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><ellipse cx="13" cy="4.6" rx="6" ry="1.6" fill="#d6e2ec" stroke="#071a2b" stroke-width="1"/><rect x="7" y="10" width="12" height="6" fill="#eef3f8" opacity=".8"/><path d="M9 6v15" stroke="#fff" stroke-width="1.3" opacity=".6"/>`,
    chip: (c) => `<g stroke="#8fb3d1" stroke-width="1.6"><path d="M9 3v4M13 3v4M17 3v4M9 19v4M13 19v4M17 19v4M3 9h4M3 13h4M3 17h4M19 9h4M19 13h4M19 17h4"/></g><rect x="6.5" y="6.5" width="13" height="13" rx="2" fill="#2a3b4c" stroke="#071a2b" stroke-width="1.3"/><rect x="9.5" y="9.5" width="7" height="7" rx="1" fill="${c}"/>`,
    cerilla: (c) => `<path d="M7 22L19 7" stroke="#f6d9a8" stroke-width="3" stroke-linecap="round"/><path d="M7 22L19 7" stroke="#071a2b" stroke-width="1" stroke-linecap="round" opacity=".5"/><ellipse cx="19.5" cy="6.5" rx="2.8" ry="3.4" fill="#c0392b" stroke="#071a2b" stroke-width="1.1" transform="rotate(38 19.5 6.5)"/><path d="M20 3.5c2-2 3 1 1.6 2.4" fill="none" stroke="${c}" stroke-width="1.4"/>`,
    fabrica: (c) => `<path d="M3 23V12l5 3v-3l5 3v-3l5 3V5h4v18z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><rect x="6" y="18" width="3" height="3" fill="#071a2b" opacity=".5"/><rect x="12" y="18" width="3" height="3" fill="#071a2b" opacity=".5"/>`,
    gota: (c) => `<path d="M13 3c4 6 7 9.5 7 13a7 7 0 0 1-14 0c0-3.5 3-7 7-13z" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><path d="M9.5 16a3.5 3.5 0 0 0 3 3.4" fill="none" stroke="#fff" stroke-width="1.5"/>`,
    planta: (c) => `<path d="M13 23V11" stroke="#2f8f4e" stroke-width="2"/><path d="M13 13c-6 0-8-4-8-8 5 0 8 3 8 8zM13 16c5 0 8-3 8-8-5 0-8 3-8 8z" fill="${c}" stroke="#071a2b" stroke-width="1.2"/><path d="M7 23h12" stroke="#8a5a2b" stroke-width="2.4" stroke-linecap="round"/>`,
    hueso: (c) => `<path d="M7.5 18.5l11-11" stroke="#071a2b" stroke-width="6.4" stroke-linecap="round"/><path d="M7.5 18.5l11-11" stroke="#fbfbf0" stroke-width="4" stroke-linecap="round"/><g fill="#fbfbf0" stroke="#071a2b" stroke-width="1.2"><circle cx="5.2" cy="17.4" r="2.6"/><circle cx="8.6" cy="20.8" r="2.6"/><circle cx="17.4" cy="5.2" r="2.6"/><circle cx="20.8" cy="8.6" r="2.6"/></g>`,
    herramienta: (c) => `<path d="M17 3a5 5 0 0 0-4.6 6.8L4 18.2 7.8 22l8.4-8.4A5 5 0 0 0 23 9l-3 3-3.3-.7L16 8l3-3c-.6-.3-1.3-.5-2-.5z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/>`,
    viga: (c) => `<path d="M3 5h20v3.5h-8v9h8V21H3v-3.5h8v-9H3z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/>`,
    moneda: (c) => `<circle cx="13" cy="13" r="9.5" fill="${c}" stroke="#071a2b" stroke-width="1.4"/><circle cx="13" cy="13" r="6.6" fill="none" stroke="#fff" stroke-width="1.2" opacity=".7"/><text x="13" y="17" font-size="10" font-weight="700" text-anchor="middle" fill="#071a2b">1</text>`,
    cable: (c) => `<path d="M3 19c6 0 6-12 12-12h4" fill="none" stroke="#071a2b" stroke-width="5" stroke-linecap="round"/><path d="M3 19c6 0 6-12 12-12h4" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/><rect x="18" y="4.4" width="5" height="5.2" rx="1" fill="#e0a060" stroke="#071a2b" stroke-width="1"/>`,
    reloj: (c) => `<circle cx="13" cy="13" r="9.5" fill="#eef3f8" stroke="#071a2b" stroke-width="1.4"/><circle cx="13" cy="13" r="9.5" fill="none" stroke="${c}" stroke-width="2.4"/><path d="M13 7v6l4 2.6" fill="none" stroke="#071a2b" stroke-width="1.8" stroke-linecap="round"/>`,
    iman: (c) => `<path d="M5 4h5v9a3 3 0 0 0 6 0V4h5v9a8 8 0 0 1-16 0z" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><rect x="5" y="4" width="5" height="4" fill="#eef3f8" stroke="#071a2b" stroke-width="1"/><rect x="16" y="4" width="5" height="4" fill="#eef3f8" stroke="#071a2b" stroke-width="1"/>`,
    medicina: (c) => `<rect x="4" y="4" width="18" height="18" rx="5" fill="#eef3f8" stroke="#071a2b" stroke-width="1.3"/><path d="M10.5 7.5h5v3h3v5h-3v3h-5v-3h-3v-5h3z" fill="${c}" stroke="#071a2b" stroke-width="1"/>`,
    coche: (c) => `<path d="M3 17v-4l3-5h12l4 5h1v4z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><path d="M8 9.5h4v3H6.4zM14 9.5h3l2 3h-5z" fill="#cfe6f8"/><circle cx="8" cy="18" r="2.6" fill="#2a3b4c" stroke="#071a2b" stroke-width="1"/><circle cx="18" cy="18" r="2.6" fill="#2a3b4c" stroke="#071a2b" stroke-width="1"/>`,
    joya: (c) => `<path d="M4 10l4-5h10l4 5-9 12z" fill="${c}" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><path d="M4 10h18M8 5l2 5 3 12M18 5l-2 5-3 12M10 10l3-5 3 5" fill="none" stroke="#071a2b" stroke-width=".9" opacity=".6"/>`,
    pantalla: (c) => `<rect x="7" y="2.5" width="12" height="21" rx="2.6" fill="#2a3b4c" stroke="#071a2b" stroke-width="1.3"/><rect x="8.6" y="5" width="8.8" height="15" rx="1" fill="${c}"/><circle cx="13" cy="21.8" r=".9" fill="#8fb3d1"/>`,
    placa: (c) => `<path d="M3 20l4-12h16l-4 12z" fill="#2a4f8a" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><path d="M5 14h16M9 8l-2.7 12M14 8l-2 12M19 8l-1.3 12" stroke="#8fb3d1" stroke-width=".9"/><circle cx="21" cy="5" r="3" fill="${c}" stroke="#071a2b" stroke-width="1"/>`,
    nuclear: (c) => `<circle cx="13" cy="13" r="10" fill="#ffd84a" stroke="#071a2b" stroke-width="1.3"/><circle cx="13" cy="13" r="2" fill="#071a2b"/><path d="M13 13l-4.3-7.5a8.6 8.6 0 0 1 8.6 0zM13 13h8.6a8.6 8.6 0 0 1-4.3 7.5zM13 13l-4.3 7.5A8.6 8.6 0 0 1 4.4 13z" fill="#071a2b"/>`,
    termometro: (c) => `<rect x="10.5" y="2.5" width="5" height="15" rx="2.5" fill="#eef3f8" stroke="#071a2b" stroke-width="1.3"/><circle cx="13" cy="19.5" r="4" fill="${c}" stroke="#071a2b" stroke-width="1.3"/><rect x="12" y="8" width="2" height="10" fill="${c}"/>`,
    humo: (c) => `<circle cx="13" cy="15" r="8" fill="#eef3f8" stroke="#071a2b" stroke-width="1.3"/><circle cx="13" cy="15" r="3" fill="${c}" stroke="#071a2b" stroke-width="1"/><path d="M8 5c1-2 3-2 4 0s3 2 4 0" fill="none" stroke="#8fb3d1" stroke-width="1.6"/>`,
    lab: (c) => `<path d="M10 3h6M11 3v7L5 21a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L15 10V3" fill="#eef3f8" stroke="#071a2b" stroke-width="1.3" stroke-linejoin="round"/><path d="M7.4 17h11.2l2.4 4.2a1 1 0 0 1-.9 1.3H5.9a1 1 0 0 1-.9-1.3z" fill="${c}"/>`,
};
const ICONO_COL = { cohete: '#ff8a7a', globo: '#ff7ac0', bateria: '#3ddc97', avion: '#9ec2c8', vidrio: '#7fdcff', lapiz: '#ffd166', aire: '#7fdcff', diente: '#7fdcff',
    luz: '#ffd84a', sal: '#c9d6e2', fuegos: '#ff8a7a', lata: '#c9d6e2', chip: '#3ddc97', cerilla: '#ffb35c', fabrica: '#b79cff', gota: '#4cc9f0', planta: '#3ddc97',
    hueso: '#ffd166', herramienta: '#9ec2c8', viga: '#ff8a5c', moneda: '#ffd166', cable: '#ff8a5c', reloj: '#4cc9f0', iman: '#ff8a7a', medicina: '#ff8a7a',
    coche: '#79b6ff', joya: '#ffd84a', pantalla: '#4cc9f0', placa: '#ffd84a', nuclear: '#ffd84a', termometro: '#ff6b4a', humo: '#ff8a7a', lab: '#b79cff' };
const icono = (nom, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${(ICONOS[nom] || ICONOS.lab)(ICONO_COL[nom] || '#b79cff')}</g>`;

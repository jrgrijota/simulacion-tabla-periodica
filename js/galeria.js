// ═══════════════════════════════════════════════════════════════════
//  OTRAS TABLAS: galería en dos estantes y cada tabla ampliada a toda la
//  escena (⤢ para abrir; ✕ o Esc para cerrar, como las gráficas).
//  Menos interactivas: al tocar una casilla solo se ve el nombre.
// ═══════════════════════════════════════════════════════════════════
'use strict';
const OTRAS = [
    ['larga', i18n.t("Tabla larga"), i18n.t("32 columnas: el bloque f en su sitio")], ['isotopos', i18n.t("Tabla de los isótopos"), i18n.t("estables e inestables")], ['origen', i18n.t("El origen de los elementos"), i18n.t("Big Bang, estrellas, supernovas…")],
    ['triadas', i18n.t("Tríadas"), 'Döbereiner, 1829'], ['tornillo', i18n.t("Tornillo telúrico"), 'Chancourtois, 1862'], ['octavas', i18n.t("Octavas"), 'Newlands, 1865'],
    ['m1869', i18n.t("Tabla de 1869"), i18n.t("Mendeléyev")], ['meyer', i18n.t("Curva de volúmenes"), 'Meyer, 1870'], ['moseley', i18n.t("Por número atómico"), 'Moseley, 1913'],
];
const VIDA = [[i18n.t('estable'), '#f6f1e3'], [i18n.t("más de un año"), '#9a6ff0'], [i18n.t("días a meses"), '#4c7fe0'], [i18n.t("minutos a horas"), '#27b3c9'], [i18n.t('segundos'), '#7fd88a'], [i18n.t("menos de 1 s"), '#f4d35e']];
const ORIGEN = { bb: [i18n.t("Big Bang"), '#ffd166'], rc: [i18n.t("Rayos cósmicos"), '#ff7ac0'], pe: [i18n.t("Estrellas pequeñas que mueren"), '#5fd49a'], ma: [i18n.t("Estrellas grandes que explotan"), '#79b6ff'],
    eb: [i18n.t("Enanas blancas que explotan"), '#c9a3ff'], en: [i18n.t("Estrellas de neutrones que chocan"), '#ff8a5c'], hu: [i18n.t("Fabricados en laboratorio"), '#9fb3c4'], nd: [i18n.t("Salen del uranio y el torio"), '#55697c'] };
// Cómo se forman los elementos de cada origen (al tocar su línea de la leyenda)
const ORIGEN_EXPL = {
    bb: [i18n.t("En los tres primeros minutos del universo"), i18n.t("Todo estaba tan caliente que protones y neutrones se unieron: salieron el hidrógeno, el helio y un poco de litio. No dio tiempo a más, porque el universo se enfrió enseguida.")],
    rc: [i18n.t("Choques de partículas que cruzan el espacio"), i18n.t("Los rayos cósmicos son núcleos que viajan casi a la velocidad de la luz. Al chocar con átomos de carbono, nitrógeno u oxígeno los rompen en trozos: así nacen casi todo el berilio y el boro.")],
    pe: [i18n.t("Estrellas como el Sol, al final de su vida"), i18n.t("Se hinchan (gigantes rojas) y dentro los núcleos atrapan neutrones uno a uno, muy despacio. Así se forma la mitad de los elementos más pesados que el hierro, como el bario o el plomo. Después lanzan sus capas al espacio.")],
    ma: [i18n.t("Estrellas de más de 8 soles que explotan"), i18n.t("En su centro unen núcleos ligeros en otros más pesados: carbono, oxígeno, neón, magnesio, silicio, azufre, calcio… hasta el hierro. Al final el centro se hunde, la estrella explota (supernova) y lo esparce todo.")],
    eb: [i18n.t("Enanas blancas que explotan enteras"), i18n.t("Una enana blanca es lo que queda de una estrella pequeña. Si roba materia a una estrella vecina, explota de golpe y fabrica sobre todo hierro, níquel, cromo y manganeso.")],
    en: [i18n.t("Choque de dos estrellas de neutrones"), i18n.t("Sobran tantísimos neutrones que los núcleos los atrapan muy deprisa: así nacen el oro, el platino, el yodo o el uranio. Se observó por primera vez en 2017.")],
    hu: [i18n.t("Sin átomos que duren miles de millones de años"), i18n.t("Las estrellas también los forman (el tecnecio se ha visto en gigantes rojas, y el choque de estrellas de neutrones forma plutonio y más), pero se deshacen. En la Tierra solo hay trazas del tecnecio, el prometio, el neptunio y el plutonio; los que usamos, los fabricamos en reactores y aceleradores.")],
    nd: [i18n.t("Se formaron en estrellas, pero ya no queda nada de entonces"), i18n.t("Se deshacen deprisa. Los pocos átomos que hay en la Tierra salen ahora mismo de la desintegración del uranio y del torio, que sí duran miles de millones de años.")],
};

// ── Miniaturas ──
function miniTabla(x, y, cw, colorDe) {
    let s = ''; const gap = cw * .14;
    for (let Z = 1; Z <= 118; Z++) { const [p, g] = pos(Z); const yy = p <= 7 ? y + (p - 1) * cw : y + 7 * cw + cw * .4 + (p - 9) * cw; s += `<rect x="${(x + (g - 1) * cw).toFixed(1)}" y="${yy.toFixed(1)}" width="${(cw - gap).toFixed(1)}" height="${(cw - gap).toFixed(1)}" rx="${(cw * .18).toFixed(1)}" fill="${colorDe(Z)}"/>`; }
    return s;
}
function posLarga(Z) { if (Z <= 56 || (Z >= 87 && Z <= 88)) { const [p, g] = pos(Z); return [p, g <= 2 ? g : g + 14]; } if (Z <= 86) return [6, Z - 55 + 1]; return [7, Z - 87 + 1]; }
function larga(x, y, cw) { let s = ''; for (let Z = 1; Z <= 118; Z++) { const [p, c] = posLarga(Z); s += `<rect x="${(x + (c - 1) * cw).toFixed(1)}" y="${(y + (p - 1) * cw).toFixed(1)}" width="${(cw * .84).toFixed(1)}" height="${(cw * .84).toFixed(1)}" rx="${(cw * .18).toFixed(1)}" fill="${BL[bloqueDe(Z)]}" opacity=".92"/>`; } return s; }
function claseNuc(Z, N) { const f = ISOTOPOS[Z - 1]; if (!f || !f[1]) return -1; const i = N - f[0]; if (i < 0 || i >= f[1].length) return -1; const c = f[1][i]; return c === '.' ? -1 : +c; }
function carta(x, y, s_, opts = {}) {
    let s = '';
    for (let Z = 1; Z <= 118; Z++) { const f = ISOTOPOS[Z - 1]; if (!f[1]) continue; for (let i = 0; i < f[1].length; i++) { const c = f[1][i]; if (c === '.') continue; const N = f[0] + i; s += `<rect x="${(x + N * s_).toFixed(1)}" y="${(y - Z * s_).toFixed(1)}" width="${(s_ * .92).toFixed(2)}" height="${(s_ * .92).toFixed(2)}" fill="${VIDA[+c][1]}"/>`; } }
    return s;
}
function miniOrigen(x, y, cw) { return miniTabla(x, y, cw, (Z) => ORIGEN[EL[Z - 1].o.slice().sort((a, b) => b[1] - a[1])[0][0]][1]); }
function miniTriada(x, y, w, h) {
    const c = x + w / 2; let s = `<path d="M${c} ${y + 22}V${y + h - 14}M${c - 34} ${y + h - 12}H${c + 34}" stroke="#8fb3d1" stroke-width="3" stroke-linecap="round"/><path d="M${c - 74} ${y + 30}H${c + 74}" stroke="#cfe0ee" stroke-width="3.5" stroke-linecap="round"/><circle cx="${c}" cy="${y + 28}" r="5" fill="${C.cam}"/>`;
    [[-62, 'Li', '6,9'], [62, 'K', '39,1']].forEach(([d, sy, m]) => { s += `<path d="M${c + d} ${y + 30}l-16 26h32z" fill="none" stroke="#8fb3d1" stroke-width="1.6"/><rect x="${c + d - 20}" y="${y + 56}" width="40" height="8" rx="4" fill="#8fb3d1"/>` + T(c + d, y + 86, sy, { fs: 20, w: 700, a: 'middle', c: colTema('#ff8a7a') }) + T(c + d, y + 102, m, { fs: 13, a: 'middle', c: C.mut, sys: true }); });
    return s + T(c, y + 70, 'Na', { fs: 22, w: 700, a: 'middle', c: colTema('#ff8a7a') }) + T(c, y + 86, '23,0', { fs: 13, a: 'middle', c: C.cam, sys: true });
}
function miniTornillo(x, y, w, h) {
    const c = x + w / 2, r = 38, t = y + 16, b = y + h - 14;
    let s = `<ellipse cx="${c}" cy="${b}" rx="${r}" ry="9" fill="#173d5e" stroke="#5f97c4" stroke-width="1.4"/><rect x="${c - r}" y="${t}" width="${2 * r}" height="${b - t}" fill="#173d5e"/><ellipse cx="${c}" cy="${t}" rx="${r}" ry="9" fill="#1f4c73" stroke="#5f97c4" stroke-width="1.4"/><path d="M${c - r} ${t}V${b}M${c + r} ${t}V${b}" stroke="#5f97c4" stroke-width="1.4"/>`;
    let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2 * 3, yy = t + 8 + i / 120 * (b - t - 16), xx = c + r * Math.sin(a); d += (i ? 'L' : 'M') + xx.toFixed(1) + ' ' + yy.toFixed(1); }
    s += `<path d="${d}" fill="none" stroke="#ffd166" stroke-width="2"/><path d="M${c + 14} ${t + 6}V${b - 4}" stroke="#ff8a7a" stroke-width="2" stroke-dasharray="3 4"/>`;
    [0, 1, 2].forEach(i => s += `<circle cx="${c + 14}" cy="${t + 19 + i * ((b - t - 26) / 2.6)}" r="4.5" fill="#ff8a7a" stroke="${C.ink}" stroke-width="1.2"/>`);
    return s;
}
function miniOctavas(x, y, w, h) {
    let s = ''; const kw = (w - 8) / 8; const ss = ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Na'], notas = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si', 'do'];
    ss.forEach((sy, i) => { const kx = x + 4 + i * kw, on = i === 0 || i === 7; s += `<rect x="${kx}" y="${y + 14}" width="${kw - 3}" height="${h - 26}" rx="5" fill="${on ? '#fff2cf' : '#eef3f8'}" stroke="${C.ink}" stroke-width="1.5"/>` + T(kx + kw / 2 - 1.5, y + h - 44, sy, { fs: 13.5, w: 700, a: 'middle', c: on ? '#b33a2a' : '#24323f' }) + T(kx + kw / 2 - 1.5, y + h - 22, notas[i], { fs: 11.5, a: 'middle', c: '#5b6f80', sys: true }); });
    [1, 2, 4, 5, 6].forEach(i => s += `<rect x="${x + 4 + i * kw - 7}" y="${y + 14}" width="11" height="${(h - 26) * .42}" rx="2" fill="#1c2a36"/>`);
    return s;
}
function miniMende(x, y, w, h) {
    let s = `<g transform="rotate(-2 ${x + w / 2} ${y + h / 2})"><rect x="${x + 8}" y="${y + 6}" width="${w - 16}" height="${h - 44}" rx="3" fill="#efe3c6" stroke="#b9a57e" stroke-width="1.2"/>`;
    [['K=39', 'Ca=40', '?=45', 'Ti=50'], [i18n.t("Cu=63,4"), i18n.t("Zn=65,2"), '?=68', '?=70']].forEach((f, i) => f.forEach((t, j) => { const hue = t[0] === '?'; s += T(x + 20 + i * 80, y + 30 + j * 24, t, { fs: hue ? 17 : 15, w: hue ? 700 : 500, c: hue ? '#a5281b' : '#3a2c20', sys: true, it: true }); }));
    return s + `</g><rect x="${x + 8}" y="${y + h - 30}" width="${w - 16}" height="28" rx="14" fill="${C.camBg}" stroke="${C.cam}" stroke-width="1.5"/>` + T(x + w / 2, y + h - 11, i18n.t("Pronto: el reto"), { fs: 15, w: 600, a: 'middle', c: C.cam, sys: true });
}
function puntosMeyer() { const p = []; for (let Z = 1; Z <= 83; Z++) { const e = EL[Z - 1]; if (!e.den || e.den < .3 || [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 43, 61].includes(Z)) continue; p.push([+e.m, e.m / e.den, Z]); } return p; }
function miniMeyer(x, y, w, h) {
    const L = x + 10, R = x + w - 6, B = y + h - 14, Tp = y + 12; let s = `<path d="M${L} ${Tp}V${B}H${R}" fill="none" stroke="#8fb3d1" stroke-width="1.5"/>`;
    const p = puntosMeyer(), mx = 210, my = 75; let d = '';
    p.forEach(([m, v], i) => d += (i ? 'L' : 'M') + (L + m / mx * (R - L)).toFixed(1) + ' ' + (B - Math.min(v, my) / my * (B - Tp)).toFixed(1));
    s += `<path d="${d}" fill="none" stroke="#ffd166" stroke-width="2.2" stroke-linejoin="round"/>`;
    [11, 19, 37, 55].forEach(z => { const q = p.find(a => a[2] === z); if (q) s += `<circle cx="${(L + q[0] / mx * (R - L)).toFixed(1)}" cy="${(B - Math.min(q[1], my) / my * (B - Tp)).toFixed(1)}" r="4" fill="#ff8a7a"/>`; });
    return s;
}
function miniMoseley(x, y, w, h) {
    const L = x + 14, R = x + w - 8, B = y + h - 14, Tp = y + 12; let s = `<path d="M${L} ${Tp}V${B}H${R}" fill="none" stroke="#8fb3d1" stroke-width="1.5"/>`;
    for (let i = 0; i < 14; i++) { const a = i / 13, xx = L + 8 + a * (R - L - 16), yy = B - 8 - a * (B - Tp - 16); s += `<circle cx="${xx}" cy="${yy}" r="3.6" fill="#6cb8ff"/>`; }
    return s + `<path d="M${L + 8} ${B - 8}L${R - 8} ${Tp + 8}" stroke="#6cb8ff" stroke-width="1.4" opacity=".5"/>` + T(R - 6, B - 6, 'Z', { fs: 14, w: 700, a: 'end', c: C.mut }) + T(L + 6, Tp + 12, '√f', { fs: 14, w: 700, c: C.mut });
}
function marco(x, y, w, h, clave, tit, sub, dib, o = {}) {
    let s = `<g class="btn-lienzo marco" data-accion="otras:${clave}" role="button" tabindex="0" aria-label="${esc(tit)}: ${esc(sub)}. Ampliar">` + card(x, y, w, h, 16, C.card, o.edge || C.cardEdge);
    s += `<rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 74}" rx="10" fill="#0b2236"/>` + dib;
    const fsT = Math.max(14, Math.min(18, 18 * (w - 26) / T_w(tit, 18)));
    let sb = sub; if (T_wSys(sb, 14.5) > w - 26) { while (sb.includes(' ') && T_wSys(sb + '…', 14.5) > w - 26) sb = sb.slice(0, sb.lastIndexOf(' ')); sb = sb.replace(/[,:;]$/, '') + '…'; }
    s += T(x + 14, y + h - 38, tit, { fs: fsT, w: 700 }) + T(x + 14, y + h - 15, sb, { fs: 14.5, c: C.mut, sys: true });
    s += `<rect x="${x + w - 42}" y="${y + 16}" width="28" height="28" rx="8" fill="#eef5fb" stroke="#24323f" stroke-width="1.5"/>` + T(x + w - 28, y + 36, '⤢', { fs: 16, w: 700, a: 'middle', c: '#24323f' });
    return s + `</g>`;
}
function galeria() {
    let s = ''; const W = 1330;
    s += T(36, 40, i18n.t("Otras tablas"), { fs: 28, w: 700 }) + T(Math.max(206, 50 + T_w(i18n.t('Otras tablas'), 28)), 40, i18n.t("Los mismos elementos, ordenados de otra manera. Toca una para verla en grande."), { fs: 17, c: C.mut, sys: true });
    const y1 = 66, hh = 244, cw = 250;
    s += T(36, y1 + 24, i18n.t("OTRAS FORMAS Y OTROS DATOS"), { fs: 15, w: 700, c: C.cyan, ls: 1.5 });
    const d1 = [(x, y) => larga(x + 13, y + 50, 7) + T(x + 13, y + 124, 's', { fs: 15, w: 700, c: BL.s }) + T(x + 80, y + 124, 'f', { fs: 15, w: 700, c: BL.f }) + T(x + 150, y + 124, 'd', { fs: 15, w: 700, c: BL.d }) + T(x + 205, y + 124, 'p', { fs: 15, w: 700, c: BL.p }),
        (x, y) => carta(x + 36, y + 140, 1.0) + T(x + 22, y + 40, 'Z', { fs: 15, w: 700, c: '#b5d3ec' }) + T(x + 200, y + 138, 'N', { fs: 15, w: 700, c: '#b5d3ec' }),
        (x, y) => miniOrigen(x + 28, y + 22, 10.6)];
    OTRAS.slice(0, 3).forEach(([k, t, sb], i) => { const x = 36 + i * (cw + 18); s += marco(x, y1 + 38, cw, hh - 38, k, t, sb, d1[i](x, y1 + 38)); });
    const tx = 36 + 3 * (cw + 18) + 10; s += `<rect x="${tx}" y="${y1 + 40}" width="${W - tx - 36}" height="${hh - 42}" rx="16" fill="none" stroke="${C.cardEdge}" stroke-width="1.5" stroke-dasharray="5 6"/>`;
    [i18n.t("Cada una enseña algo que"), i18n.t("la tabla habitual esconde."), i18n.t("La tabla larga: al abrirla,"), i18n.t("sus casillas viajan a su sitio.")].forEach((l, i) => s += T(tx + 22, y1 + 84 + i * 30, l, { fs: 19, c: C.claro2 }));
    const y2 = y1 + hh + 18, w2 = 196, h2 = 300;
    s += T(36, y2 + 24, i18n.t("HISTORIA: CÓMO SE LLEGÓ A ESTA TABLA"), { fs: 15, w: 700, c: C.cam, ls: 1.5 }) + T(420, y2 + 24, i18n.t('1.º Bachillerato'), { fs: 15, c: C.mut, sys: true });
    s += `<path d="M48 ${y2 + 50}H${W - 48}" stroke="${C.pastEdge}" stroke-width="2"/>`;
    const d2 = [miniTriada, miniTornillo, miniOctavas, miniMende, miniMeyer, miniMoseley];
    OTRAS.slice(3).forEach(([k, t, sb], i) => { const x = 36 + i * (w2 + 14.8); s += `<circle cx="${x + w2 / 2}" cy="${y2 + 50}" r="6" fill="${C.cam}" stroke="${C.ink}" stroke-width="2"/>`; s += marco(x, y2 + 64, w2, h2 - 64, k, t, sb, d2[i](x + 10, y2 + 74, w2 - 20, h2 - 148), { edge: i === 3 ? C.cam : undefined }); });
    return s;
}
// Galería en el móvil: una columna de miniaturas
function galeriaMovil() {
    let s = T(18, 30, i18n.t("Otras tablas"), { fs: 22, w: 700 }) + T(18, 54, i18n.t("Toca una para verla en grande"), { fs: 14, c: C.mut, sys: true });
    const fns = { larga: (x, y) => larga(x + 10, y + 30, 4.6), isotopos: (x, y) => carta(x + 30, y + 120, .62), origen: (x, y) => miniOrigen(x + 10, y + 14, 6.6),
        triadas: (x, y) => miniTriada(x - 2, y + 6, 160, 120), tornillo: (x, y) => miniTornillo(x - 2, y + 6, 160, 120), octavas: (x, y) => miniOctavas(x + 2, y + 6, 150, 116),
        m1869: (x, y) => miniMende(x - 2, y + 2, 160, 130), meyer: (x, y) => miniMeyer(x + 4, y + 6, 150, 118), moseley: (x, y) => miniMoseley(x + 4, y + 6, 150, 118) };
    OTRAS.forEach(([k, t, sb], i) => { const x = 10 + (i % 2) * 180, y = 70 + Math.floor(i / 2) * 220; s += marco(x, y, 170, 206, k, t, sb, fns[k](x + 4, y + 8)); });
    return s;
}

// ── Ampliadas ──
function cabeceraAmpliada(tit, sub, L, W = 1330, ancho = 0) {
    let s = card(10, 6, W - 20, 668, 22, C.card, C.pastEdge);
    s += T(40, 52, tit, { fs: 30, w: 700 }) + T(52 + T_w(tit, 30), 52, sub, { fs: 17, c: C.mut, sys: true });
    s += boton(W - 74, 22, 44, 44, '✕', C.txt, false, 20, 'cerrar', i18n.t("Cerrar la tabla ampliada")) + T(W - 86, 51, i18n.t("Esc"), { fs: 15, a: 'end', c: C.mut, sys: true });
    if (!ancho) L.forEach(([a, b], i) => s += `<circle cx="46" cy="${96 + i * 28}" r="4.5" fill="${C.cam}"/>` + T(58, 102 + i * 28, `<tspan font-weight="700">${a}</tspan> ${b}`, { fs: 17.5, c: C.claro, sys: true }));
    else { let y = 102; L.forEach(([a, b]) => { s += `<circle cx="46" cy="${y - 6}" r="4.5" fill="${C.cam}"/>`; partir(`${a} ${b}`, ancho, 17.5).forEach((l, j) => { s += T(58, y, j === 0 && l.startsWith(a) ? `<tspan font-weight="700">${esc(a)}</tspan>${esc(l.slice(a.length))}` : esc(l), { fs: 17.5, c: C.claro, sys: true }); y += 23; }); y += 5; }); }
    return s;
}
function rotuloToque(S, y = 650, x = 40) { return S.toqueOtra ? T(x, y, `<tspan font-weight="700" fill="${C.cam}">${esc(S.toqueOtra)}</tspan>`, { fs: 18, sys: true }) : T(x, y, i18n.t("Toca una casilla para ver su nombre."), { fs: 15, c: C.mut, sys: true }); }

const AMPLIADA = {};
AMPLIADA.larga = (S) => {
    let s = cabeceraAmpliada(i18n.t("La tabla larga"), i18n.t("el bloque f en su sitio: 32 columnas"), [[i18n.t("Los lantánidos y los actínidos"), i18n.t("van entre el grupo 2 y el 3.")], [i18n.t("Así no hace falta"), i18n.t("sacarlos abajo, pero no cabe en una pantalla.")], [i18n.t("Los bloques se leen"), i18n.t("de izquierda a derecha: s, f, d, p.")]]);
    const x0 = 46, y0 = 230, cw = 38.6;
    [['s', 1, 2], ['f', 3, 16], ['d', 17, 26], ['p', 27, 32]].forEach(([b, a, z]) => s += `<rect x="${x0 + (a - 1) * cw}" y="${y0 - 34}" width="${(z - a + 1) * cw - 5}" height="24" rx="8" fill="${hexA(BL[b], .3)}" stroke="${blCol(b)}" stroke-width="1.5"/>` + T(x0 + (a - 1 + (z - a + 1) / 2) * cw - 2, y0 - 16, i18n.t("bloque {0}", { 0: b }), { fs: 15, w: 700, a: 'middle', c: blCol(b) }));
    for (let Z = 1; Z <= 118; Z++) {
        const [p, c] = posLarga(Z), x = x0 + (c - 1) * cw, y = y0 + (p - 1) * (cw + 2), [f0, g0] = pos(Z);
        const desde = S.viajeT ? `style="--dx:${(cx(g0) * .58 + 20 - x).toFixed(0)}px;--dy:${(cy(f0) * .6 + 120 - y).toFixed(0)}px"` : '';
        s += `<g class="cas-mini${S.viajeT ? ' viaja' : ''}" ${desde} data-nombre="${Z} · ${esc(Nombre(Z))}" role="button" tabindex="-1" aria-label="${esc(Nombre(Z))}"><rect x="${x}" y="${y}" width="${cw - 4}" height="${cw - 4}" rx="7" fill="${hexA(BL[bloqueDe(Z)], .38)}" stroke="${blCol(bloqueDe(Z))}" stroke-width="1.4"/>` +
            T(x + (cw - 4) / 2, y + 26, EL[Z - 1].s, { fs: 16, w: 700, a: 'middle', c: C.sym }) + `</g>`;
    }
    return s + rotuloToque(S, 560);
};
AMPLIADA.isotopos = (S) => {
    let s = cabeceraAmpliada(i18n.t("La tabla de los isótopos"), i18n.t("cada casilla, un núcleo; cada fila, un elemento con todos sus isótopos"),
        [[i18n.t("Los estables (en blanco)"), i18n.t("forman una franja estrecha.")], [i18n.t("Los núcleos grandes"), i18n.t("necesitan más neutrones que protones.")], [i18n.t("Fuera del valle, el núcleo se deshace:"), i18n.t("cuanto más lejos, antes.")], [i18n.t("Después del plomo,"), i18n.t("ninguno es estable.")]]);
    s += T(40, 232, i18n.t("Cuánto dura:"), { fs: 15, w: 600, c: C.mut, sys: true });
    VIDA.forEach(([t, c], i) => { const x = 140 + (i % 3) * 160, y = 232 + Math.floor(i / 3) * 26; s += `<rect x="${x}" y="${y - 13}" width="17" height="17" rx="4" fill="${c}" stroke="${C.ink}" stroke-width="1"/>` + T(x + 24, y + 1, t, { fs: 15, c: C.claro2, sys: true }); });
    const gx = 96, gy = 612, sc = 2.62;
    s += `<rect x="${gx - 4}" y="${gy - 120 * sc}" width="${180 * sc}" height="${122 * sc}" fill="${C.fondo === 'claro' ? '#0d2a44' : 'transparent'}" rx="6"/>`;
    s += carta(gx, gy, sc);
    s += `<path d="M${gx - 8} ${gy - 121 * sc}V${gy + 6}H${gx + 180 * sc}" fill="none" stroke="#8fb3d1" stroke-width="1.6"/>`;
    [0, 20, 40, 60, 80, 100, 118].forEach(z => s += `<path d="M${gx - 14} ${gy - z * sc + 1.3}h6" stroke="#8fb3d1" stroke-width="1.5"/>` + T(gx - 18, gy - z * sc + 6, z, { fs: 15, a: 'end', c: C.mut2, sys: true }));
    [0, 40, 80, 120, 160].forEach(n => s += `<path d="M${gx + n * sc + 1.3} ${gy + 6}v6" stroke="#8fb3d1" stroke-width="1.5"/>` + T(gx + n * sc + 1.3, gy + 28, n, { fs: 15, a: 'middle', c: C.mut2, sys: true }));
    s += T(gx - 4, gy - 121 * sc - 12, i18n.t('protones (Z) ↑'), { fs: 15, w: 600, c: C.mut }) + T(gx + 180 * sc, gy + 50, i18n.t('neutrones (N) →'), { fs: 15, w: 600, a: 'end', c: C.mut });
    // Pb
    s += `<path d="M${gx} ${gy - 82.5 * sc}H${gx + 176 * sc}" stroke="#ff8a7a" stroke-width="1.6" stroke-dasharray="5 4"/>` + T(gx + 8, gy - 82.5 * sc - 8, i18n.t("Pb (82): el último con estables"), { fs: 15, w: 700, c: '#ff8a7a' });
    // valle (centro de los estables del cesio)
    const nCs = establesMedio(55); s += T(gx + 14, gy - 64 * sc, i18n.t("el valle de"), { fs: 18, w: 700, c: '#f6f1e3' }) + T(gx + 14, gy - 64 * sc + 22, i18n.t("la estabilidad"), { fs: 18, w: 700, c: '#f6f1e3' }) + flecha(gx + 136, gy - 64 * sc + 16, gx + nCs * sc - 8, gy - 55 * sc + 2, '#f6f1e3', 2.2, 9);
    [[43, 'Tc (43)', gx + 86 * sc, gy - 24 * sc], [61, 'Pm (61)', gx + 128 * sc, gy - 44 * sc]].forEach(([z, t, lx, ly]) => { const n = establesMedio(z); s += T(lx, ly, t, { fs: 15, w: 700, c: '#7fdcff' }) + T(lx, ly + 19, i18n.t("ninguno estable"), { fs: 15, c: '#7fdcff', sys: true }) + flecha(lx - 4, ly - 8, gx + n * sc + 5, gy - z * sc + 3, '#7fdcff', 2, 8); });
    // fila del elemento que viene de la ficha
    if (S.filaIso) { const z = S.filaIso; s += `<rect x="${gx - 6}" y="${gy - z * sc - 1.5}" width="${178 * sc}" height="${sc + 3}" fill="none" stroke="${C.cam}" stroke-width="2.2"/>` + T(gx + 178 * sc + 6, gy - z * sc + 5, `← ${EL[z - 1].s}`, { fs: 16, w: 700, c: C.cam }); }
    // recuadro de la ampliación
    s += `<rect x="${gx - 3}" y="${gy - 9 * sc}" width="${11 * sc + 3}" height="${8 * sc + 3}" fill="none" stroke="${C.cam}" stroke-width="2.4"/>`;
    // ampliación Z 1-8, N 0-10, con datos de NUBASE 2020
    const zx = 704, zy = 566, zs = 52;
    s += T(zx - 30, zy - 8 * zs - 22, i18n.t("Ampliado: el rincón de abajo a la izquierda (recuadro amarillo)"), { fs: 15, w: 600, c: C.cam, sys: true });
    for (let Z = 1; Z <= 8; Z++) {
        s += T(zx - 12, zy - (Z - 1) * zs - zs / 2 + 6, EL[Z - 1].s, { fs: 19, w: 700, a: 'end', c: Z === 6 || Z === S.filaIso ? C.cam : C.txt });
        for (let N = 0; N <= 10; N++) {
            const c = claseNuc(Z, N); if (c < 0) continue;
            const t = SEMIVIDA[Z + '-' + N], x = zx + N * zs, y = zy - Z * zs, est = c === 0, A = Z + N;
            if (!est && t < 1e-3) continue;   // solo los que duran más de una milésima de segundo
            const sel = S.nucSel === Z + '-' + N;
            s += `<g class="nuc" data-nuc="${Z}-${N}" role="button" tabindex="-1" aria-label="${nomIso(Z, A)}"><rect x="${x + 2}" y="${y + 4}" width="${zs - 5}" height="${zs - 5}" rx="6" fill="${C.ink}" opacity=".5"/><rect x="${x}" y="${y}" width="${zs - 5}" height="${zs - 5}" rx="6" fill="${VIDA[c][1]}" stroke="${sel ? C.cam : C.ink}" stroke-width="${sel ? 3 : 1.4}"/>`;
            const ls = est ? [supNum(A) + EL[Z - 1].s] : etiquetaVida(t);
            ls.forEach((l, i) => s += T(x + (zs - 5) / 2, y + (ls.length > 1 ? 20 + i * 16 : est ? 31 : 30), l, { fs: est ? 18 : T_wSys(l, 15) > zs - 11 ? 12.5 : ls.length > 1 ? 14 : 15, w: 700, a: 'middle', c: '#0b1b2a', sys: !est }));
            s += `</g>`;
        }
    }
    s += `<rect x="${zx + 3 * zs - 6}" y="${zy - 6 * zs - 5}" width="${8 * zs + 5}" height="${zs + 5}" rx="10" fill="none" stroke="${C.cam}" stroke-width="2.6"/>`;
    for (let N = 0; N <= 10; N++) s += T(zx + N * zs + (zs - 5) / 2, zy + 20, N, { fs: 15, a: 'middle', c: C.mut2, sys: true });
    s += T(zx + 11 * zs - 5, zy + 44, i18n.t('neutrones →'), { fs: 15, w: 600, a: 'end', c: C.mut });
    // nota: la del núcleo tocado o la del carbono-14
    const nx = zx - 30, ny = zy + 34; const [zz, nn] = (S.nucSel || '6-8').split('-').map(Number);
    s += `<rect x="${nx}" y="${ny}" width="38" height="38" rx="6" fill="${VIDA[Math.max(0, claseNuc(zz, nn))][1]}" stroke="${C.cam}" stroke-width="2.4"/>` + T(nx + 19, ny + 25, supNum(zz + nn) + EL[zz - 1].s, { fs: 15, w: 700, a: 'middle', c: '#0b1b2a' });
    const nota = notaNucleo(zz, nn); s += T(nx + 50, ny + 16, nota[0], { fs: 16, w: 700, c: C.cam }) + T(nx + 50, ny + 36, nota[1], { fs: 15, c: C.claro, sys: true });
    return s;
};
function establesMedio(Z) { const f = ISOTOPOS[Z - 1]; let a = [], b = []; for (let i = 0; i < f[1].length; i++) { if (f[1][i] === '0') a.push(f[0] + i); if (f[1][i] === '1') b.push(f[0] + i); } const l = a.length ? a : b; return l.length ? (l[0] + l[l.length - 1]) / 2 : f[0] + f[1].length / 2; }
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'; const supNum = (n) => String(n).split('').map(d => SUP[+d]).join('');
function durTxt(t) {
    const A = 3.15576e7;
    if (t >= A * 1e9) return [fmt(t / A / 1e9, 1) + i18n.t(' mil'), i18n.t('millones de años')];
    if (t >= A * 1e6) return [fmt(t / A / 1e6, 1) + ' M', i18n.t('años')];
    if (t >= A) return [Math.round(t / A).toLocaleString(i18n.lang === 'en' ? 'en-GB' : 'es-ES'), i18n.t('años')];
    if (t >= 86400) return [fmt(t / 86400, 0), i18n.t('días')];
    if (t >= 3600) return [fmt(t / 3600, 1), i18n.t('horas')];
    if (t >= 60) return [fmt(t / 60, 0), 'min', 1];
    if (t >= 1) return [fmt(t, 1) + ' s', ''];
    return [fmt(t * 1000, 0) + ' ms', ''];
}
function etiquetaVida(t) { const [a, b] = durTxt(t); return b ? [a, b] : [a]; }
function vidaLarga(t) {
    if (t < 1) return i18n.t("{0} milésimas de segundo", { 0: fmt(t * 1000, 0) });
    const [a, b, m] = durTxt(t); return m ? i18n.t('{0} minutos', { 0: a }) : `${a} ${b}`.trim();
}
function notaNucleo(Z, N) {
    const c = claseNuc(Z, N), A = Z + N, nom = nomIso(Z, A);
    if (Z === 6 && N === 8) return [i18n.t("El carbono-14 pierde la mitad cada 5700 años:"), i18n.t("por eso sirve para datar restos antiguos")];
    if (c === 0) return [i18n.t('{0}: estable', { 0: nom[0].toUpperCase() + nom.slice(1) }), i18n.t("{0} protones y {1} neutrones; no se deshace", { 0: Z, 1: N })];
    const t = SEMIVIDA[Z + '-' + N];
    return [i18n.t("{0}: la mitad se deshace en {1}", { 0: nom[0].toUpperCase() + nom.slice(1), 1: vidaLarga(t) }), i18n.t("{0} protones y {1} neutrones", { 0: Z, 1: N })];
}
AMPLIADA.origen = (S) => {
    let s = cabeceraAmpliada(i18n.t("El origen de los elementos"), i18n.t("de dónde vienen los átomos de la Tierra y del sistema solar"),
        [[i18n.t("El hidrógeno y casi todo el helio"), i18n.t("vienen del Big Bang.")], [i18n.t("El resto se fabricó en estrellas:"), i18n.t("al vivir, al morir y al chocar.")], [i18n.t("Tu calcio y tu hierro"), i18n.t("salieron de estrellas que explotaron.")]], 1330, 440);
    const x0 = 520, y0 = 92, cw = 42;
    for (let Z = 1; Z <= 118; Z++) {
        const [p, g] = pos(Z), x = x0 + (g - 1) * cw, y = p <= 7 ? y0 + (p - 1) * cw : y0 + 7 * cw + 10 + (p - 9) * cw; let acc = 0;
        const tiene = !S.origenSel || EL[Z - 1].o.some(([k]) => k === S.origenSel);
        s += `<g class="cas-mini" opacity="${tiene ? 1 : .22}" data-nombre="${Z} · ${esc(Nombre(Z))}: ${esc(EL[Z - 1].o.map(([k, v]) => ORIGEN[k][0].toLowerCase() + (v < 100 ? ` (${v} %)` : '')).join(', '))}" role="button" tabindex="-1" aria-label="${esc(Nombre(Z))}">`;
        s += `<clipPath id="cl${Z}"><rect x="${x}" y="${y}" width="${cw - 4}" height="${cw - 4}" rx="6"/></clipPath><g clip-path="url(#cl${Z})">`;
        EL[Z - 1].o.forEach(([k, v]) => { const w = (cw - 4) * v / 100; s += `<rect x="${(x + acc).toFixed(1)}" y="${y}" width="${(w + .3).toFixed(1)}" height="${cw - 4}" fill="${ORIGEN[k][1]}"/>`; acc += w; });
        s += `</g><rect x="${x}" y="${y}" width="${cw - 4}" height="${cw - 4}" rx="6" fill="none" stroke="${C.ink}" stroke-width="1.2"/>` + T(x + (cw - 4) / 2, y + 25, EL[Z - 1].s, { fs: 15, w: 700, a: 'middle', c: '#0b1b2a' }) + `</g>`;
    }
    s += T(40, 262, i18n.t("Toca uno para saber cómo se forman:"), { fs: 15, w: 600, c: C.mut, sys: true });
    Object.entries(ORIGEN).forEach(([k, [t, c]], i) => {
        const y = 278 + i * 33, on = S.origenSel === k;
        s += `<g class="btn-lienzo" data-accion="origen:${k}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${esc(i18n.t('{0}: cómo se forman', { 0: t }))}"><rect x="32" y="${y - 3}" width="420" height="30" rx="9" fill="${on ? hexA(c, .22) : 'transparent'}" stroke="${on ? colTema(c) : 'transparent'}" stroke-width="1.6"/>` +
            `<rect x="40" y="${y}" width="24" height="24" rx="6" fill="${c}" stroke="${C.ink}" stroke-width="1.2"/>` + T(74, y + 18, t, { fs: 17, w: on ? 700 : 500, c: C.claro, sys: true }) + T(440, y + 18, on ? '✕' : '›', { fs: 17, a: 'end', c: C.mut, sys: true }) + `</g>`;
    });
    s += T(40, 570, i18n.t("Cada casilla se reparte según de dónde vienen sus átomos."), { fs: 15, c: C.mut, sys: true }) + T(40, 590, i18n.t("Datos de Jennifer Johnson (2019); repartos aproximados."), { fs: 15, c: C.mut, sys: true }) + T(40, 610, i18n.t("El origen de algunos elementos aún se estudia."), { fs: 15, c: C.mut, sys: true });
    // explicación del origen tocado, debajo de la tabla
    const ex = 520, ey = 500, ew = 1276 - 520;
    if (S.origenSel) {
        const [tt, tx] = ORIGEN_EXPL[S.origenSel], c = ORIGEN[S.origenSel][1], ls = partir(tx, ew - 40, 17);
        s += `<rect x="${ex}" y="${ey}" width="${ew}" height="${54 + ls.length * 23}" rx="16" fill="${hexA(c, .12)}" stroke="${colTema(c)}" stroke-width="2"/>` + `<rect x="${ex + 18}" y="${ey + 16}" width="18" height="18" rx="5" fill="${c}" stroke="${C.ink}" stroke-width="1"/>` +
            T(ex + 46, ey + 31, tt, { fs: 19, w: 700 }) + ls.map((l, i) => T(ex + 20, ey + 58 + i * 23, l, { fs: 17, c: C.claro, sys: true })).join('');
    } else s += T(ex, ey + 26, i18n.t("Toca un origen de la lista para saber cómo se forman esos elementos."), { fs: 17, c: C.mut, sys: true });
    return s + rotuloToque(S, 640, 40);
};
AMPLIADA.triadas = (S) => {
    let s = cabeceraAmpliada(i18n.t("Las tríadas de Döbereiner"), '1829', [[i18n.t("Agrupó elementos parecidos"), i18n.t("de tres en tres.")], [i18n.t("La masa del de en medio"), i18n.t("es casi la media de los otros dos.")], [i18n.t("Fue la primera pista"), i18n.t("de que había un orden escondido.")]]);
    const tri = [[3, 11, 19], [20, 38, 56], [17, 35, 53], [16, 34, 52]];
    tri.forEach((t, i) => {
        const x = 60 + (i % 2) * 620, y = 240 + Math.floor(i / 2) * 210, ms = t.map(z => +EL[z - 1].m), med = (ms[0] + ms[2]) / 2;
        s += card(x, y, 580, 180, 18, C.base, C.cardEdge);
        t.forEach((z, j) => { const xx = x + 70 + j * 150; s += `<rect x="${xx - 46}" y="${y + 22}" width="92" height="80" rx="12" fill="${hexA(FAM[fam(z)][1], .35)}" stroke="${colTema(FAM[fam(z)][1])}" stroke-width="2"/>` + T(xx, y + 66, EL[z - 1].s, { fs: 30, w: 700, a: 'middle', c: C.sym }) + T(xx, y + 92, fmt(ms[j], 1), { fs: 16, a: 'middle', c: C.claro2, sys: true }); });
        s += T(x + 24, y + 140, `(${fmt(ms[0], 1)} + ${fmt(ms[2], 1)}) / 2 = <tspan font-weight="700" fill="${C.cam}">${fmt(med, 1)}</tspan>`, { fs: 20, c: C.claro, sys: true }) + T(x + 24, y + 166, i18n.t("y el {0} pesa {1}", { 0: elNombre(t[1]), 1: fmt(ms[1], 1) }), { fs: 17, c: C.mut, sys: true });
    });
    return s + T(40, 660, i18n.t("Masas de hoy; las de 1829 eran casi iguales."), { fs: 15, c: C.mut, sys: true });
};
AMPLIADA.tornillo = (S) => {
    let s = cabeceraAmpliada(i18n.t("El tornillo telúrico de Chancourtois"), '1862', [[i18n.t("Enrolló los elementos en un cilindro,"), i18n.t("16 unidades de masa por vuelta.")], [i18n.t("Los parecidos"), i18n.t("caían uno encima de otro.")], [i18n.t("Lo publicó sin el dibujo"), i18n.t("y casi nadie lo entendió.")]]);
    // cilindro desenrollado: x = masa mod 16, y = vuelta
    const x0 = 140, y0 = 250, cw = 60, rh = 70, els = [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 19, 20, 22, 24, 25, 26];
    for (let v = 0; v < 4; v++) { s += `<rect x="${x0}" y="${y0 + v * rh}" width="${16 * cw}" height="${rh - 6}" rx="10" fill="${C.base}" stroke="${C.cardEdge}" stroke-width="1.2"/>` + T(x0 - 14, y0 + v * rh + 38, i18n.t('vuelta {0}', { 0: v + 1 }), { fs: 15, a: 'end', c: C.mut, sys: true }); }
    for (let i = 0; i <= 16; i += 4) s += T(x0 + i * cw, y0 - 10, i, { fs: 15, a: 'middle', c: C.mut2, sys: true });
    const col = { 3: '#ff8a7a', 11: '#ff8a7a', 19: '#ff8a7a', 8: '#ffe27a', 16: '#ffe27a', 6: '#5fd49a', 14: '#5fd49a', 4: '#ffc46b', 12: '#ffc46b', 20: '#ffc46b' };
    const P = {};
    els.forEach(z => { const m = Math.round(+EL[z - 1].m), v = Math.floor(m / 16), u = m % 16, x = x0 + u * cw + cw / 2, y = y0 + v * rh + 32; P[z] = [x, y]; const c = col[z] || '#9ec2c8'; s += `<circle cx="${x}" cy="${y}" r="22" fill="${hexA(c, .45)}" stroke="${colTema(c)}" stroke-width="2"/>` + T(x, y + 7, EL[z - 1].s, { fs: 19, w: 700, a: 'middle', c: C.sym }); });
    [[3, 11, 19], [8, 16], [6, 14], [4, 12, 20]].forEach((g) => { for (let i = 1; i < g.length; i++) s += `<path d="M${P[g[i - 1]][0]} ${P[g[i - 1]][1] + 22}L${P[g[i]][0]} ${P[g[i]][1] - 22}" stroke="${C.cam}" stroke-width="2.4" stroke-dasharray="5 4"/>`; });
    return s + T(140, 560, i18n.t("Li, Na y K (7, 23, 39) caen en la misma línea: cada uno, 16 más que el anterior. También O y S, C y Si."), { fs: 17, c: C.claro, sys: true }) + T(140, 586, i18n.t("Masas redondeadas, como en 1862."), { fs: 15, c: C.mut, sys: true });
};
AMPLIADA.octavas = (S) => {
    let s = cabeceraAmpliada(i18n.t("Las octavas de Newlands"), '1865', [[i18n.t("Ordenados por masa,"), i18n.t("cada ocho se repetían las propiedades,")], [i18n.t("como las notas de la escala:"), i18n.t("do, re, mi… do.")], [i18n.t("Funcionaba hasta el calcio;"), i18n.t("después fallaba y se rieron de él.")], [i18n.t("En 1887 la Royal Society"), i18n.t("le dio su medalla Davy.")]]);
    const filas = [['H', 'Li', 'Be', 'B', 'C', 'N', 'O'], ['F', 'Na', 'Mg', 'Al', 'Si', 'P', 'S'], ['Cl', 'K', 'Ca', 'Cr', 'Ti', 'Mn', 'Fe']];
    const notas = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'], x0 = 340, y0 = 250, kw = 100;
    notas.forEach((n, i) => s += T(x0 + i * kw + kw / 2, y0, n, { fs: 20, w: 700, a: 'middle', c: C.cam }));
    filas.forEach((f, j) => f.forEach((sy, i) => {
        const z = EL.findIndex(e => e.s === sy) + 1, mal = j === 2 && i >= 3; const c = mal ? '#ff6b5a' : FAM[fam(z)][1];
        s += `<rect x="${x0 + i * kw + 6}" y="${y0 + 20 + j * 92}" width="${kw - 12}" height="80" rx="12" fill="${hexA(c, .35)}" stroke="${colTema(c)}" stroke-width="${mal ? 3 : 2}"${mal ? ' stroke-dasharray="6 4"' : ''}/>` + T(x0 + i * kw + kw / 2, y0 + 70 + j * 92, sy, { fs: 30, w: 700, a: 'middle', c: C.sym });
    }));
    s += T(x0, y0 + 316, i18n.t("Li, Na, K: bien (la misma columna, «re»). Cr bajo Al, Fe bajo O y S: mal."), { fs: 17, c: C.claro, sys: true });
    return s + T(x0, y0 + 342, i18n.t("Los gases nobles aún no se conocían; con ellos, la «octava» tendría 9 notas."), { fs: 15, c: C.mut, sys: true });
};
AMPLIADA.m1869 = (S) => {
    let s = cabeceraAmpliada(i18n.t("La tabla de Mendeléyev, 1869"), i18n.t("«Ensayo de un sistema de los elementos»"), [[i18n.t("Ordenó 63 elementos por masa"), i18n.t("y por parecido.")], [i18n.t("Dejó huecos con «?»"), i18n.t("para elementos que faltaban.")], [i18n.t("Meyer llegó a una tabla parecida"), i18n.t("casi a la vez (1870).")]]);
    const filas = [['', '', 'Ti=50', 'Zr=90', '?=180'], ['', '', 'V=51', 'Nb=94', 'Ta=182'], ['', '', 'Cr=52', 'Mo=96', 'W=186'], ['', '', 'Mn=55', i18n.t("Rh=104,4"), i18n.t("Pt=197,4")], ['', '', 'Fe=56', i18n.t("Ru=104,4"), 'Ir=198'],
        ['', '', 'Ni=Co=59', i18n.t("Pd=106,6"), 'Os=199'], ['H=1', '', i18n.t("Cu=63,4"), 'Ag=108', 'Hg=200'], ['', i18n.t("Be=9,4"), 'Mg=24', i18n.t("Zn=65,2"), 'Cd=112'], ['', 'B=11', i18n.t("Al=27,4"), '?=68', 'Ur=116', 'Au=197?'],
        ['', 'C=12', 'Si=28', '?=70', 'Sn=118'], ['', 'N=14', 'P=31', 'As=75', 'Sb=122', 'Bi=210?'], ['', 'O=16', 'S=32', i18n.t("Se=79,4"), 'Te=128?'], ['', 'F=19', i18n.t("Cl=35,5"), 'Br=80', 'J=127'],
        ['Li=7', 'Na=23', 'K=39', i18n.t("Rb=85,4"), 'Cs=133', 'Tl=204'], ['', '', 'Ca=40', i18n.t("Sr=87,6"), 'Ba=137', 'Pb=207'], ['', '', '?=45', 'Ce=92'], ['', '', '?Er=56', 'La=94'], ['', '', '?Yt=60', 'Di=95'], ['', '', i18n.t("?In=75,6"), 'Th=118?']];
    const x0 = 560, y0 = 90, rh = 28.6, cw = 118;
    s += `<g transform="rotate(-1 900 380)"><rect x="${x0 - 20}" y="${y0 - 6}" width="${6 * cw + 30}" height="${filas.length * rh + 24}" rx="4" fill="#efe3c6" stroke="#b9a57e" stroke-width="1.4"/>`;
    filas.forEach((f, j) => f.forEach((t, i) => { if (!t) return; const hue = t[0] === '?' && !t.startsWith('?Er') && !t.startsWith('?Yt') && !t.startsWith('?In'); s += T(x0 + i * cw, y0 + 22 + j * rh, t, { fs: hue ? 19 : 17, w: hue ? 700 : 500, c: hue ? '#a5281b' : '#3a2c20', sys: true, it: true }); }));
    s += `</g>`;
    s += T(40, 300, i18n.t("Los huecos ?=45, ?=68 y ?=70 eran el"), { fs: 17, c: C.claro, sys: true }) + T(40, 324, i18n.t("escandio (1879), el galio (1875) y el"), { fs: 17, c: C.claro, sys: true }) + T(40, 348, i18n.t('germanio (1886).'), { fs: 17, c: C.claro, sys: true });
    s += T(40, 390, i18n.t("Las masas son las de 1869; algunas"), { fs: 15, c: C.mut, sys: true }) + T(40, 410, i18n.t("estaban mal y él lo sabía («?»)."), { fs: 15, c: C.mut, sys: true });
    s += T(40, 460, i18n.t("J es el yodo (Jod en alemán), Di el"), { fs: 15, c: C.mut, sys: true }) + T(40, 480, i18n.t("«didimio», mezcla de Pr y Nd."), { fs: 15, c: C.mut, sys: true });
    return s + `<rect x="40" y="540" width="440" height="56" rx="16" fill="${C.camBg}" stroke="${C.cam}" stroke-width="2"/>` + T(60, 575, i18n.t("Pronto: el reto de Mendeléyev, para jugarlo antes."), { fs: 17, w: 600, c: C.cam, sys: true });
};
AMPLIADA.meyer = (S) => {
    let s = cabeceraAmpliada(i18n.t("La curva de volúmenes de Meyer"), '1870', [[i18n.t("Dividió la masa de cada elemento"), i18n.t("entre su densidad: el volumen atómico.")], [i18n.t("La curva sube y baja con picos:"), i18n.t("en los picos, los alcalinos.")], [i18n.t("Lo publicó casi a la vez que Mendeléyev:"), i18n.t("los dos llegaron a la periodicidad.")]]);
    const L = 120, R = 1260, B = 610, Tp = 230, mx = 210, my = 75, p = puntosMeyer();
    s += `<path d="M${L} ${Tp}V${B}H${R}" fill="none" stroke="#8fb3d1" stroke-width="1.6"/>`;
    [0, 25, 50, 75].forEach(v => s += T(L - 10, B - v / my * (B - Tp) + 5, v, { fs: 15, a: 'end', c: C.mut2, sys: true }));
    [0, 50, 100, 150, 200].forEach(m => s += T(L + m / mx * (R - L), B + 24, m, { fs: 15, a: 'middle', c: C.mut2, sys: true }));
    s += T(L, Tp - 14, i18n.t("volumen atómico (cm³/mol)"), { fs: 15, w: 600, c: C.mut }) + T(R, B + 48, i18n.t("masa atómica →"), { fs: 15, w: 600, a: 'end', c: C.mut });
    let d = ''; p.forEach(([m, v], i) => d += (i ? 'L' : 'M') + (L + m / mx * (R - L)).toFixed(1) + ' ' + (B - Math.min(v, my) / my * (B - Tp)).toFixed(1));
    s += `<path d="${d}" fill="none" stroke="#ffd166" stroke-width="3" stroke-linejoin="round"/>`;
    p.forEach(([m, v, z]) => { const x = L + m / mx * (R - L), y = B - Math.min(v, my) / my * (B - Tp), alc = [3, 11, 19, 37, 55].includes(z); s += `<circle class="cas-mini" data-nombre="${z} · ${esc(Nombre(z))}: ${fmt(v, 1)} cm³/mol" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${alc ? 7 : 4}" fill="${alc ? '#ff8a7a' : '#ffd166'}" stroke="${C.ink}" stroke-width="1"/>` + (alc ? T(x + 10, y + 5, EL[z - 1].s, { fs: 17, w: 700, c: '#ff8a7a' }) : ''); });
    return s + T(L + 250, Tp - 14, i18n.t("Datos de hoy; sin los gases."), { fs: 15, c: C.mut, sys: true }) + rotuloToque(S, Tp - 14, 760);
};
AMPLIADA.moseley = (S) => {
    let s = cabeceraAmpliada(i18n.t("Moseley ordena por número atómico"), '1913', [[i18n.t("Midió los rayos X de cada elemento:"), i18n.t("su frecuencia sube en escalones iguales.")], [i18n.t("El escalón es el número atómico,"), i18n.t("los protones del núcleo, no la masa.")], [i18n.t("Encontró los huecos 43, 61, 72 y 75,"), i18n.t("y murió en la guerra en 1915, con 27 años.")]]);
    const L = 140, R = 1240, B = 610, Tp = 220, z0 = 12, z1 = 80, fmax = Math.sqrt(2.47e15) * (z1 - 1);
    s += `<path d="M${L} ${Tp}V${B}H${R}" fill="none" stroke="#8fb3d1" stroke-width="1.6"/>`;
    for (let z = 20; z <= 80; z += 10) s += T(L + (z - z0) / (z1 - z0) * (R - L), B + 24, z, { fs: 15, a: 'middle', c: C.mut2, sys: true });
    s += T(L, Tp - 14, i18n.t("√ frecuencia de sus rayos X"), { fs: 15, w: 600, c: C.mut }) + T(R, B + 48, i18n.t("número atómico (Z) →"), { fs: 15, w: 600, a: 'end', c: C.mut });
    const medidos = [13, 14, 17, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 39, 40, 41, 42, 44, 45, 46, 47, 49, 50, 51, 52, 53, 55, 56, 57, 58, 59, 60, 62, 63, 64, 65, 66, 67, 68, 70, 73, 74, 76, 77, 78, 79];
    for (let z = 13; z <= 79; z++) {
        const x = L + (z - z0) / (z1 - z0) * (R - L), y = B - Math.sqrt(2.47e15) * (z - 1) / fmax * (B - Tp - 20);
        if ([43, 61, 72, 75].includes(z)) { s += `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${C.cam}" stroke-width="2.4" stroke-dasharray="4 3"/>` + T(x, y - 16, z, { fs: 15, w: 700, a: 'middle', c: C.cam, sys: true }); continue; }
        if (!medidos.includes(z)) continue;
        s += `<circle class="cas-mini" data-nombre="${z} · ${esc(Nombre(z))}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#6cb8ff" stroke="${C.ink}" stroke-width="1.2"/>`;
    }
    const xC = L + (27 - z0) / (z1 - z0) * (R - L), yC = B - Math.sqrt(2.47e15) * 26 / fmax * (B - Tp - 20);
    s += T(xC + 14, yC + 44, i18n.t("Co (58,9) antes que Ni (58,7):"), { fs: 16, w: 700, c: C.cam }) + T(xC + 14, yC + 64, i18n.t("por número atómico, no por masa"), { fs: 15, c: C.claro, sys: true });
    return s + T(L + 20, B - 20, i18n.t("Ley de Moseley: √f crece en línea recta con Z."), { fs: 15, c: C.mut, sys: true }) + rotuloToque(S, Tp - 14, 760);
};

// ═══════════════════════════════════════════════════════════════════
//  VISTAS: Familias, Estado, Descubrimiento y En la vida diaria.
//  Mismo esquema en todas: la casilla cambia de aspecto y la tarjeta del
//  hueco (filas 1-3, columnas 3-12) explica. El símbolo queda siempre en el
//  mismo sitio para que se vea que es la misma tabla.
// ═══════════════════════════════════════════════════════════════════
'use strict';

// ═════════ ESTADO ═════════
const EST = { s: [i18n.t("Sólido"), '#c9d6e2'], l: [i18n.t("Líquido"), '#6cb8ff'], g: [i18n.t("Gas"), '#ffd166'], x: [i18n.t("Sin medir"), '#6f879b'] };
const EST_CLARO = { s: '#5d7a93', l: '#1f6fc0', g: '#b07800', x: '#7d8c99' };
const estCol = (e) => C.fondo === 'claro' ? EST_CLARO[e] : EST[e][1];
function estadoEn(Z, t) {
    const e = EL[Z - 1];
    if (SINMEDIR.includes(Z)) return 'x';
    if (e.f == null && e.e != null) return t >= e.e ? 'g' : (e.sub ? 's' : 'l');     // helio: líquido hasta el cero; C y As subliman
    if (e.f == null) return 's';
    if (t < e.f) return 's';
    if (e.e == null) return 'x';                                   // se sabe a qué temperatura funde, pero no a cuál hierve
    if (t >= e.e) return 'g';
    return 'l';
}
// Partículas de Cambios de estado dentro de la casilla
function particulas(x, y, e, col, CS = G.CS) {
    let s = ''; const bx = x + 8 * CS / 63, by = y + 28 * CS / 63, w = CS - 16 * CS / 63, h = CS - 32 * CS / 63, r = 3.3 * CS / 63;
    const tinta = C.fondo === 'claro' ? '#13304a' : C.ink;
    if (e === 's') { s += `<g class="p-s">`; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s += `<circle cx="${(bx + 4 + i * (w - 8) / 4).toFixed(1)}" cy="${(by + 4 + j * (h - 8) / 2 + 3 * CS / 63).toFixed(1)}" r="${r}" fill="${col}" stroke="${tinta}" stroke-width=".9"/>`; s += `</g>`; }
    // Líquido y gas: partículas que se mueven libres (las mueve moverParticulas, en escena.js)
    if (e === 'l' || e === 'g') {
        const sup = e === 'l' ? by + h * .42 : by;              // el líquido ocupa el fondo
        if (e === 'l') s += `<path d="M${bx - 2} ${sup}h${w + 4}V${by + h + 4}H${bx - 2}Z" fill="${hexA(col, .2)}"/>`;
        const n = e === 'l' ? 10 : 5, caja = [bx, sup, w, by + h + 2 - sup, r].map(v => v.toFixed(1)).join(',');
        s += `<g class="p-mov" data-e="${e}" data-caja="${caja}" data-k="${Math.round(x)},${Math.round(y)},${e}">`;
        for (let i = 0; i < n; i++) {
            // posición de partida repartida (luego se mueven)
            const cxp = bx + r + ((i * 37) % 97) / 97 * (w - 2 * r), cyp = sup + r + ((i * 53) % 89) / 89 * (by + h + 2 - sup - 2 * r);
            s += `<circle cx="${cxp.toFixed(1)}" cy="${cyp.toFixed(1)}" r="${r}" fill="${col}" stroke="${tinta}" stroke-width=".9"/>`;
        }
        s += `</g>`;
    }
    return s;
}
function particulasMini(x, y, e) {
    const c = estCol(e); let s = '';
    if (e === 's') for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += `<circle cx="${x + 7 + i * 7}" cy="${y + 9 + j * 8}" r="2.6" fill="${c}"/>`;
    if (e === 'l') [[6, 19], [12, 20], [18, 19], [24, 20], [9, 13], [16, 14], [22, 13]].forEach(([a, b]) => s += `<circle cx="${x + a}" cy="${y + b}" r="2.6" fill="${c}"/>`);
    if (e === 'g') [[7, 8], [20, 7], [14, 15], [23, 20], [6, 20]].forEach(([a, b]) => s += `<circle cx="${x + a}" cy="${y + b}" r="2.6" fill="${c}"/>`);
    return s;
}
// Escala del termómetro (comprimida, la del boceto)
const T_MIN = -273, T_MAX = 6000, EXP_T = .42;
const fracT = (t) => Math.pow((t + 273.15) / (T_MAX + 273.15), EXP_T);
const tDeFrac = (f) => Math.pow(Math.max(0, Math.min(1, f)), 1 / EXP_T) * (T_MAX + 273.15) - 273.15;
function casillaEstado(Z, S, extra = {}) {
    const e = estadoEn(Z, S.T), col = e === 'x' ? '#5a7186' : estCol(e);
    return casilla(Z, Object.assign({ col, fondo: e === 'l' ? .34 : e === 'g' ? .20 : e === 'x' ? .10 : .16, sw: e === 'l' ? 3 : 1.6, simY: 25, simFs: 22, sinZ: true,
        simC: e === 'x' ? '#9fb3c4' : C.sym, etiqueta: `${Nombre(Z)}: ${EST[e][0].toLowerCase()}`,
        dentro: e === 'x' ? ((x, y, CS) => `<path d="M${x + 10} ${y + CS - 10}L${x + CS - 10} ${y + 32 * CS / 63}" stroke="#5a7186" stroke-width="1.4"/>`) : ((x, y, CS) => particulas(x, y, e, col, CS)),
    }, extra));
}
function recuento(t) { const r = { g: 0, l: 0, s: 0, x: 0 }; for (let z = 1; z <= 118; z++) r[estadoEn(z, t)]++; return r; }
function tarjetaTermometro(S) {
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 210 } : ZONA.hueco(); let s = card(r.x, r.y, r.w, r.h, 20, C.card, C.pastEdge);
    const tTxt = `${fmtT(S.T)} °C`;
    s += T(r.x + 24, r.y + 40, i18n.t("Estado a <tspan fill=\"{0}\">{1}</tspan> y 1 atm", { 0: C.cam, 1: tTxt }), { fs: G.movil ? 21 : 26, w: 700 });
    s += T(r.x + r.w - 24, r.y + (G.movil ? 64 : 40), i18n.t("escala comprimida"), { fs: 15, a: 'end', c: C.mut, sys: true });
    const tx = r.x + 64, tw = r.w - 110, ty = r.y + (G.movil ? 86 : 86); const k = (t) => tx + fracT(t) * tw;
    S.desliz = { tipo: 'T', x: tx, w: tw, y: ty };
    s += `<g class="desliz" data-slider="T" role="slider" tabindex="0" aria-label="${i18n.t('Temperatura')}" aria-valuemin="-273" aria-valuemax="6000" aria-valuenow="${Math.round(S.T)}" aria-valuetext="${tTxt}">`;
    s += `<rect x="${tx - 40}" y="${ty - 18}" width="${tw + 60}" height="48" fill="transparent"/>`;
    s += `<circle cx="${tx - 22}" cy="${ty + 6}" r="17" fill="#6cb8ff" stroke="${C.ink}" stroke-width="2.4"/><rect x="${tx - 12}" y="${ty}" width="${tw + 12}" height="12" rx="6" fill="${C.hund}" stroke="${C.line}" stroke-width="1.5"/>`;
    s += `<rect x="${tx - 12}" y="${ty + 2}" width="${Math.max(0, k(S.T) - tx + 12)}" height="8" rx="4" fill="url(#termo)"/>`;
    (G.movil ? [[-273, '−273'], [0, '0'], [1000, '1000'], [6000, '6000 °C']] : [[-273, '−273'], [0, '0'], [1000, '1000'], [3000, '3000'], [6000, '6000 °C']]).forEach(([t, l]) => s += `<path d="M${k(t)} ${ty + 16}v7" stroke="#8fb3d1" stroke-width="1.6"/>` + T(k(t), ty + 40, l, { fs: 15, a: t === 6000 ? 'end' : 'middle', c: C.mut2, sys: true }));
    s += `<circle cx="${k(S.T)}" cy="${ty + 6}" r="14" fill="${C.cyan}" stroke="${C.ink}" stroke-width="3"/><circle cx="${k(S.T) - 4}" cy="${ty + 2}" r="3.6" fill="#fff" opacity=".6"/></g>`;
    const ay = r.y + r.h - 50; let bx = r.x + 24; const at = G.movil ? [['25 °C', 25], ['37 °C', 37], ['100 °C', 100], ['1538 °C', 1538]] : [['25 °C', 25], [i18n.t("37 °C · el cuerpo"), 37], ['100 °C', 100], [i18n.t("1538 °C · funde el hierro"), 1538]];
    at.forEach(([l, t]) => { const bw = T_w(l, 15) + 34; s += boton(bx, ay, bw, 36, l, Math.abs(S.T - t) < .5 ? C.cam : C.txt, Math.abs(S.T - t) < .5, 15, 'T:' + t, i18n.t('Poner {0}', { 0: l.replace('·', ',') })); bx += bw + 12; });
    return s;
}
function recuadroRecuento(S) {
    const rx = G.movil ? 0 : cx(13), ry = G.movil ? 0 : G.Y0 + 4, rc = recuento(S.T);
    let t = G.movil ? '' : card(rx - 2, ry - 6, 5 * G.P - 6, G.P - 6, 16, C.base, C.cardEdge);
    [['g', rc.g], ['l', rc.l], ['s', rc.s], ['x', rc.x]].forEach(([e, n], i) => { const bx = rx + 14 + i * 82; t += `<circle cx="${bx + 8}" cy="${ry + 20}" r="7" fill="${estCol(e)}" stroke="${C.ink}" stroke-width="1.4"/>` + T(bx + 21, ry + 27, n, { fs: 20, w: 700 }) + T(bx, ry + 48, EST[e][0].toLowerCase(), { fs: 14.5, c: C.mut, sys: true }); });
    return `<g class="recuento">${t}</g>`;
}
function leyendaEstado() {
    const lx = G.X0 - 38, ly = cy(9) + 4; let s = '';
    ['s', 'l', 'g', 'x'].forEach((e, i) => { const yy = ly + i * 32; s += `<rect x="${lx}" y="${yy}" width="28" height="26" rx="6" fill="${C.base}" stroke="${estCol(e)}" stroke-width="1.4"/>` + (e === 'x' ? '' : particulasMini(lx, yy, e)) + T(lx + 36, yy + 19, EST[e][0], { fs: 15, w: 600, c: C.mut, sys: true }); });
    return s;
}

// ═════════ DESCUBRIMIENTO ═════════
const ANIO_MIN = 1600, ANIO_MAX = 2010;
const ERAS = [[i18n.t('Antigüedad'), '#c9a36b', (a) => a == null || a < 1600], ['1600-1799', '#ffb35c', (a) => a < 1800], ['1800-1868', '#ffd166', (a) => a < 1869],
    ['1869-1939', '#3ddc97', (a) => a < 1940], [i18n.t("desde 1940 (artificiales)"), '#79b6ff', () => true]];
const eraDe = (a) => ERAS.findIndex(e => e[2](a));
const conocido = (Z, anio) => { const a = EL[Z - 1].a; return a == null || a <= anio; };
// Huecos que Mendeléyev dejó: 1869 (eka-boro, eka-aluminio, eka-silicio) y 1871 (eka-manganeso)
const prediccion = (Z) => ({ 21: 1869, 31: 1869, 32: 1869, 43: 1871 })[Z];
const EKA = { 21: i18n.t('eka-boro'), 31: i18n.t('eka-aluminio'), 32: i18n.t('eka-silicio'), 43: i18n.t('eka-manganeso') };
// Bandera del país (fronteras de hoy) donde se descubrió o aisló cada elemento
const PAIS_DE = [['París y Londres', ['fr', 'gb']], ['Uppsala y Leeds', ['se', 'gb']], ['Estocolmo y Berlín', ['se', 'de']], ['EE. UU. y Rusia', ['us', 'ru']], ['Rusia y EE. UU.', ['ru', 'us']],
    ['Londres', ['gb']], ['Edimburgo', ['gb']], ['Cornualles', ['gb']], ['Estocolmo', ['se']], ['Uppsala', ['se']], ['Falun', ['se']], ['París', ['fr']], ['Montpellier', ['fr']],
    ['Copenhague', ['dk']], ['Hamburgo', ['de']], ['Berlín', ['de']], ['Freiberg', ['de']], ['Colonia', ['de']], ['Heidelberg', ['de']], ['Gotinga', ['de']], ['Karlsruhe', ['de']], ['Darmstadt', ['de']],
    ['Turku', ['fi']], ['Palermo', ['it']], ['Kazán', ['ru']], ['Dubna', ['ru']], ['Sibiu', ['ro']], ['Viena', ['at']], ['Oak Ridge', ['us']], ['Berkeley', ['us']], ['Chicago', ['us']], ['EE. UU.', ['us']],
    ['Ginebra', ['ch']], ['Montreal', ['ca']], ['RIKEN', ['jp']], ['Bergara', ['es']], ['Sudamérica', ['es']]];
const PAIS_N = { gb: i18n.t("Reino Unido"), se: i18n.t("Suecia"), fr: i18n.t("Francia"), dk: i18n.t("Dinamarca"), de: i18n.t("Alemania"), fi: i18n.t("Finlandia"), it: i18n.t("Italia"), ru: i18n.t("Rusia"), ro: i18n.t("Rumanía"), at: i18n.t("Austria"), us: i18n.t("Estados Unidos"), ch: i18n.t("Suiza"), ca: i18n.t("Canadá"), jp: i18n.t("Japón"), es: i18n.t("España") };
function paisesDe(Z) { const d = EL[Z - 1].d || ''; const p = PAIS_DE.find(([k]) => d.startsWith(k)); return p ? p[1] : []; }
function bandera(c, x, y, w, h) {
    const r = (xx, yy, ww, hh, f) => `<rect x="${x + xx * w}" y="${y + yy * h}" width="${ww * w}" height="${hh * h}" fill="${f}"/>`;
    const v3 = (a, b, d) => r(0, 0, 1 / 3, 1, a) + r(1 / 3, 0, 1 / 3, 1, b) + r(2 / 3, 0, 1 / 3 + .001, 1, d);
    const h3 = (a, b, d) => r(0, 0, 1, 1 / 3, a) + r(0, 1 / 3, 1, 1 / 3, b) + r(0, 2 / 3, 1, 1 / 3 + .001, d);
    const nord = (bg, cr) => r(0, 0, 1, 1, bg) + r(.3, 0, .16, 1, cr) + r(0, .4, 1, .2, cr);
    // banda diagonal dentro del rectángulo: a = medio ancho
    const L = (inv, c, a) => { const P = [[0, 0], [a, 0], [1, 1 - a * 2], [1, 1], [1 - a, 1], [0, a * 2]].map(([u, v]) => `${x + u * w},${y + (inv ? 1 - v : v) * h}`).join(' '); return `<polygon points="${P}" fill="${c}"/>`; };
    let s = '';
    switch (c) {
        case 'es': s = r(0, 0, 1, 1, '#c60b1e') + r(0, .25, 1, .5, '#ffc400'); break;
        case 'fr': s = v3('#2251c4', '#ffffff', '#e0283a'); break;
        case 'it': s = v3('#159447', '#ffffff', '#d42d38'); break;
        case 'ro': s = v3('#1d3f9e', '#fcd116', '#ce1126'); break;
        case 'de': s = h3('#1b1b1b', '#dd0000', '#ffce00'); break;
        case 'ru': s = h3('#ffffff', '#1c4fc4', '#d52b1e'); break;
        case 'at': s = h3('#ed2939', '#ffffff', '#ed2939'); break;
        case 'se': s = nord('#2a6ebb', '#fecc02'); break;
        case 'dk': s = nord('#d0103a', '#ffffff'); break;
        case 'fi': s = nord('#ffffff', '#1a4fa0'); break;
        case 'ch': s = r(0, 0, 1, 1, '#e3262f') + r(.42, .18, .16, .64, '#fff') + r(.3, .4, .4, .2, '#fff'); break;
        case 'jp': s = r(0, 0, 1, 1, '#ffffff') + `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="${h * .3}" fill="#c8102e"/>`; break;
        case 'ca': s = v3('#e3262f', '#ffffff', '#e3262f') + `<path d="M${x + w / 2} ${y + h * .2}l${h * .25} ${h * .32}l${-h * .1} 0l0 ${h * .26}l${-h * .3} 0l0 ${-h * .26}l${-h * .1} 0z" fill="#e3262f"/>`; break;
        case 'us': for (let i = 0; i < 7; i++) s += r(0, i / 7, 1, 1 / 7 + .001, i % 2 ? '#ffffff' : '#c8283e'); s += r(0, 0, .45, 4 / 7, '#2a3f8f'); break;
        case 'gb': s = r(0, 0, 1, 1, '#1f3f8f') + L(0, '#fff', .12) + L(1, '#fff', .12) + L(0, '#d0103a', .04) + L(1, '#d0103a', .04) + r(.42, 0, .16, 1, '#fff') + r(0, .34, 1, .32, '#fff') + r(.455, 0, .09, 1, '#d0103a') + r(0, .41, 1, .18, '#d0103a'); break;
    }
    return `<g>${s}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.ink}" stroke-width=".9" opacity=".7"/></g>`;
}
function banderas(Z, x, y, CS) {
    const ps = paisesDe(Z); if (!ps.length) return '';
    const k = CS / 63, w = 17 * k, h = 11.5 * k, gap = 3 * k, tot = ps.length * w + (ps.length - 1) * gap;
    return ps.map((c, i) => bandera(c, x + CS / 2 - tot / 2 + i * (w + gap), y + CS - h - 4 * k, w, h)).join('');
}
function casillaDesc(Z, S, extra = {}) {
    const e = EL[Z - 1], a = S.anio, ok = conocido(Z, a), pr = prediccion(Z);
    const delRio = Z === 23 && a >= 1801 && a < 1830;
    if (!ok && pr && a >= pr) {
        return casilla(Z, Object.assign({ col: C.cam, fondo: .08, dash: true, sinZ: true, simY: 30, simFs: 30, simC: C.cam, etiqueta: i18n.t("Hueco: Mendeléyev predijo el {0}", { 0: EKA[Z] }),
            dentro: () => '', sinTexto: true, extra: (x, y, CS) => T(x + CS / 2, y + CS * .58, '?', { fs: G.movil ? 20 : 32, w: 700, a: 'middle', c: C.cam }) + (G.movil ? '' : T(x + CS / 2, y + CS - 6, 'eka-' + { 21: 'B', 31: 'Al', 32: 'Si', 43: 'Mn' }[Z], { fs: 14, w: 700, a: 'middle', c: C.cam, sys: true })) }, extra));
    }
    if (!ok) return casilla(Z, Object.assign({ col: delRio ? '#ffb35c' : '#5a7186', fondo: delRio ? .10 : .03, dash: true, sw: 1.2, sinZ: true, simC: hexA(C.mut, .35), etiqueta: i18n.t("{0}: aún sin descubrir", { 0: Nombre(Z) }),
        extra: delRio ? ((x, y, CS) => T(x + CS / 2, y + CS - 6, i18n.t("del Río"), { fs: G.movil ? 9 : 12, w: 700, a: 'middle', c: C.exc, sys: true })) : null }, extra));
    const era = ERAS[eraDe(e.a)][1];
    return casilla(Z, Object.assign({ col: era, fondo: Math.abs((e.a ?? 0) - a) <= 3 && e.a != null ? .62 : .30, txtZ: e.a == null ? i18n.t('ant.') : e.a, zc: C.claro2, etiqueta: `${Nombre(Z)}: ${e.a == null ? i18n.t("conocido desde la Antigüedad") : e.a}`,
        sw: 1.8, simY: 42,
        extra: (x, y, CS) => banderas(Z, x, y, CS) }, extra));
}
const HITOS = [[1600, i18n.t("Antes de 1600 solo se conocían unos pocos metales, el carbono, el azufre y el arsénico.")],
    [1669, i18n.t("1669: Brand obtiene fósforo de la orina. Es el primer descubridor del que sabemos el nombre.")],
    [1789, i18n.t("1789: Lavoisier publica la primera lista de elementos químicos (33, con la luz y el calor).")],
    [1807, i18n.t("1807-1808: Davy aísla sodio, potasio, calcio y otros con la pila eléctrica.")],
    [1860, i18n.t("1860: Bunsen y Kirchhoff descubren el cesio y el rubidio mirando su espectro.")],
    [1869, i18n.t("1869: Mendeléyev ordena 63 elementos (con el flúor, aún sin aislar) y deja huecos para los que faltan.")],
    [1875, i18n.t("1875-1886: aparecen el galio, el escandio y el germanio, con las propiedades que predijo.")],
    [1894, i18n.t("1894-1898: Ramsay descubre los gases nobles, una columna entera que nadie esperaba.")],
    [1913, i18n.t("1913: Moseley mide el número atómico y quedan claros los huecos que faltan.")],
    [1937, i18n.t("1937: el tecnecio, primer elemento hecho por el ser humano.")],
    [1940, i18n.t("Desde 1940: los elementos más pesados se fabrican en laboratorio, a veces de átomo en átomo.")],
    [2010, i18n.t("2010: con el teneso se completa la séptima fila.")]];
function tarjetaAnios(S) {
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 250 } : ZONA.hueco(); let s = card(r.x, r.y, r.w, r.h, 20, C.card, C.pastEdge);
    const n = EL.filter((e, i) => conocido(i + 1, S.anio)).length;
    s += T(r.x + 24, r.y + 40, i18n.t("Hasta <tspan fill=\"{0}\">{1}</tspan>: {2} elementos", { 0: C.cam, 1: S.anio <= ANIO_MIN ? i18n.t("la Antigüedad") : S.anio, 2: n }), { fs: G.movil ? 21 : 26, w: 700 });
    const tx = r.x + 30, tw = r.w - 60, ty = r.y + (G.movil ? 64 : 58); const k = (a) => tx + (a - ANIO_MIN) / (ANIO_MAX - ANIO_MIN) * tw;
    S.desliz = { tipo: 'anio', x: tx, w: tw, y: ty };
    s += `<g class="desliz" data-slider="anio" role="slider" tabindex="0" aria-label="${i18n.t('Año')}" aria-valuemin="${ANIO_MIN}" aria-valuemax="${ANIO_MAX}" aria-valuenow="${S.anio}"><rect x="${tx - 20}" y="${ty - 18}" width="${tw + 40}" height="46" fill="transparent"/>`;
    s += `<rect x="${tx}" y="${ty}" width="${tw}" height="12" rx="6" fill="${C.hund}" stroke="${C.line}" stroke-width="1.5"/><rect x="${tx}" y="${ty + 2}" width="${k(S.anio) - tx}" height="8" rx="4" fill="url(#tiempo)"/>`;
    (G.movil ? [1600, 1800, 2000] : [1600, 1700, 1800, 1900, 2000]).forEach(a => s += `<path d="M${k(a)} ${ty + 16}v7" stroke="#8fb3d1" stroke-width="1.6"/>` + T(k(a), ty + (G.movil ? 40 : 36), a, { fs: 15, a: 'middle', c: C.mut2, sys: true }));
    s += `<circle cx="${k(S.anio)}" cy="${ty + 6}" r="14" fill="${C.cyan}" stroke="${C.ink}" stroke-width="3"/></g>`;
    const hito = HITOS.slice().reverse().find(h => S.anio >= h[0]) || HITOS[0];
    partir(hito[1], r.w - 48, G.movil ? 16 : 16).slice(0, G.movil ? 3 : 2).forEach((l, i) => s += T(r.x + 24, ty + (G.movil ? 64 : 59) + i * (G.movil ? 20 : 20), l, { fs: 16, c: C.claro, sys: true }));
    const ay = r.y + r.h - (G.movil ? 50 : 46); let bx = r.x + 24, fsA = 15;
    const at = G.movil ? [['1600', 1600], ['1869', 1869], ['1913', 1913], [i18n.t("Hoy"), 2010]] : [[i18n.t('Antigüedad'), 1600], ['1789 · Lavoisier', 1789], [i18n.t("1869 · Mendeléyev"), 1869], ['1913 · Moseley', 1913], [i18n.t("Hoy"), 2010]];
    const anchoA = (f) => at.reduce((t, [l]) => t + T_w(l, f) + 36, -10); while (anchoA(fsA) > r.w - 48 && fsA > 13) fsA -= .5;
    at.forEach(([l, a]) => { const bw = T_w(l, fsA) + 26; s += boton(bx, ay, bw, 36, l, S.anio === a ? C.cam : C.txt, S.anio === a, fsA, 'anio:' + a, i18n.t('Ir a {0}', { 0: l.replace('·', ',') })); bx += bw + 10; });
    return s;
}
function leyendaDesc() {
    const lx = G.X0 - 38, ly = cy(9) - 10; let s = '';
    ERAS.forEach(([t, c], i) => { const yy = ly + i * 24; s += `<rect x="${lx}" y="${yy}" width="16" height="16" rx="4" fill="${hexA(c, .5)}" stroke="${colTema(c)}" stroke-width="1.4"/>` + T(lx + 22, yy + 13, (i === 4 ? i18n.t('desde 1940') : t), { fs: 15, c: C.mut, sys: true }); });
    const yy = ly + 5 * 24 + 4; s += bandera('se', lx - 2, yy + 3, 17, 11.5) + bandera('fr', lx + 18, yy + 3, 17, 11.5) + T(lx + 40, yy + 13, i18n.t("país donde"), { fs: 15, c: C.mut, sys: true }) + T(lx + 40, yy + 31, i18n.t("se descubrió"), { fs: 15, c: C.mut, sys: true });
    return s;
}

// ═════════ EN LA VIDA DIARIA ═════════
const PARTE_COL = { pantalla: '#4cc9f0', bateria: '#3ddc97', chips: '#ffd166', 'imanes y vibración': '#ff8a7a', carcasa: '#c9d6e2' };
const RIESGO = [[i18n.t("alto (7,6 o más)"), '#ff6b5a', (r) => r >= 7.6], [i18n.t("medio (5,5 a 7,5)"), '#ffb35c', (r) => r >= 5.5], [i18n.t("bajo (menos de 5,5)"), '#3ddc97', (r) => r != null], [i18n.t("sin dato"), '#6f879b', () => true]];
const riesgoDe = (Z) => RIESGO.findIndex(x => x[2](EL[Z - 1].r));
function parteMovil(Z) { const p = Object.entries(MOVIL).find(([k, v]) => v.includes(Z)); return p ? p[0] : null; }
function casillaDiaria(Z, S, extra = {}) {
    const e = EL[Z - 1];
    if (S.modoD === 'movil') {
        const p = parteMovil(Z);
        return casilla(Z, Object.assign({ col: p ? PARTE_COL[p] : '#5a7186', fondo: p ? (S.parte && S.parte !== p ? .12 : .45) : .05, dim: p ? (S.parte && S.parte !== p ? .45 : null) : .35, sw: p ? 2.4 : 1.2, etiqueta: `${Nombre(Z)}${p ? ': ' + i18n.t(p) : ''}` }, extra));
    }
    if (S.modoD === 'riesgo') {
        const i = riesgoDe(Z), c = RIESGO[i][1];
        return casilla(Z, Object.assign({ col: c, fondo: i === 3 ? .06 : .40, txtZ: e.r ? fmt(e.r, 1) : '', zc: C.claro2, etiqueta: i18n.t('{0}: riesgo {1}', { 0: Nombre(Z), 1: RIESGO[i][0] }) }, extra));
    }
    const col = Z >= 99 ? '#5a7186' : ICONO_COL[e.i];
    return casilla(Z, Object.assign({ col, fondo: .18, sinZ: true, simY: 23, simFs: 21, etiqueta: `${Nombre(Z)}: ${i18n.t(e.u)}`,
        dentro: (x, y, CS) => icono(e.i, x + CS / 2 - 13 * CS / 63 * 1.05, y + 27 * CS / 63, 1.05 * CS / 63) }, extra));
}
function tarjetaDiaria(S) {
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 230 } : ZONA.hueco(); let s = card(r.x, r.y, r.w, r.h, 20, C.card, C.pastEdge);
    if (S.modoD === 'movil') {
        s += T(r.x + 24, r.y + 40, i18n.t("¿Qué hay dentro de un móvil?"), { fs: G.movil ? 20 : 26, w: 700 });
        // móvil dibujado en piezas
        const mx = r.x + r.w - (G.movil ? 90 : 120), my = r.y + 20;
        if (!G.movil) {
            s += `<rect x="${mx}" y="${my}" width="86" height="160" rx="16" fill="#2a3b4c" stroke="${C.ink}" stroke-width="2"/><rect x="${mx + 7}" y="${my + 14}" width="72" height="126" rx="6" fill="${hexA(PARTE_COL.pantalla, .55)}" stroke="${PARTE_COL.pantalla}" stroke-width="1.6"/>`;
            s += `<rect x="${mx + 16}" y="${my + 60}" width="54" height="66" rx="6" fill="${hexA(PARTE_COL.bateria, .7)}" stroke="${C.ink}" stroke-width="1.2"/><rect x="${mx + 16}" y="${my + 24}" width="30" height="28" rx="3" fill="${hexA(PARTE_COL.chips, .8)}" stroke="${C.ink}" stroke-width="1.2"/><circle cx="${mx + 60}" cy="${my + 36}" r="9" fill="${hexA(PARTE_COL['imanes y vibración'], .8)}" stroke="${C.ink}" stroke-width="1.2"/>`;
        }
        let bx = r.x + 24, by = r.y + 64;
        Object.keys(MOVIL).forEach((p) => {
            const tp = i18n.t(p), t = `${tp[0].toUpperCase() + tp.slice(1)} · ${MOVIL[p].length}`, bw = T_w(t, 15) + 40;
            if (bx + bw > r.x + r.w - (G.movil ? 20 : 150)) { bx = r.x + 24; by += 46; }
            s += `<g class="btn-lienzo" data-accion="parte:${p}" role="button" tabindex="0" aria-pressed="${S.parte === p}" aria-label="${esc(tp)}">` + pill(bx, by, bw, 36, S.parte === p ? hexA(PARTE_COL[p], .5) : C.panel, colTema(PARTE_COL[p]), S.parte === p ? 2.5 : 1.5) + `<circle cx="${bx + 16}" cy="${by + 18}" r="6" fill="${PARTE_COL[p]}" stroke="${C.ink}" stroke-width="1"/>` + T(bx + 28, by + 23, t, { fs: 15, w: 600, sys: true }) + `</g>`;
            bx += bw + 10;
        });
        s += T(r.x + 24, r.y + r.h - 20, i18n.t("Unos 30 elementos en cada móvil; muchos se reciclan muy poco."), { fs: 15, c: C.mut, sys: true });
        return s;
    }
    if (S.modoD === 'riesgo') {
        s += T(r.x + 24, r.y + 40, i18n.t("¿Se pueden acabar?"), { fs: G.movil ? 21 : 26, w: 700 });
        let yy = r.y + 74; RIESGO.forEach(([t, c], i) => { const xx = r.x + 24 + (i % 2) * (G.movil ? 170 : 220), y2 = yy + Math.floor(i / 2) * 28; s += `<rect x="${xx}" y="${y2 - 14}" width="18" height="18" rx="4" fill="${hexA(c, .55)}" stroke="${colTema(c)}" stroke-width="1.4"/>` + T(xx + 26, y2, t, { fs: 15, c: C.claro, sys: true }); });
        const L = [i18n.t("Riesgo de suministro, de 1 a 10: depende de cuánto hay, de cuántos países lo sacan y de si se recicla o se puede sustituir."),
            i18n.t("Estaño, tantalio, wolframio y oro son «minerales de conflicto».")];
        let ty = r.y + 140; L.forEach(l => partir(l, r.w - 48, 15.5).forEach((t) => { if (ty < r.y + r.h - 8) s += T(r.x + 24, ty, t, { fs: 15.5, c: C.mut, sys: true }); ty += 19; }));
        return s;
    }
    s += T(r.x + 24, r.y + 40, i18n.t("¿Para qué sirve cada elemento?"), { fs: G.movil ? 20 : 26, w: 700 });
    const L = [i18n.t("Cada casilla dibuja un uso de todos los días."), i18n.t("Toca una para leerlo. Los más pesados solo existen en el laboratorio: se han hecho unos pocos átomos.")];
    let ty = r.y + 76; L.forEach(l => partir(l, G.movil ? r.w - 48 : 420, 17).forEach((t) => { s += T(r.x + 24, ty, t, { fs: 17, c: C.claro, sys: true }); ty += 23; }));
    if (!G.movil) [['luz', 'bombillas'], ['bateria', i18n.t("baterías")], ['medicina', 'medicina'], ['chip', 'chips'], ['joya', 'joyas']].forEach(([ic, t], i) => { const xx = r.x + 452 + (i % 3) * 78, yy = r.y + 58 + Math.floor(i / 3) * 66; s += icono(ic, xx, yy, 1.5) + T(xx + 20, yy + 58, i18n.t(t), { fs: 15, a: 'middle', c: C.mut, sys: true }); });
    return s;
}

// ═════════ FAMILIAS: leyenda en el hueco cuando no hay nada tocado ═════════
function tarjetaFamilias(S) {
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 250 } : ZONA.hueco(); let s = card(r.x, r.y, r.w, r.h, 20, C.card, C.pastEdge);
    if (S.bloques) {
        s += T(r.x + 24, r.y + 40, i18n.t("Bloques: qué orbital se está llenando"), { fs: G.movil ? 19 : 24, w: 700 });
        ['s', 'p', 'd', 'f'].forEach((b, i) => { const xx = r.x + 24 + i * (G.movil ? 82 : 110); s += `<g class="btn-lienzo" data-accion="bloques-expl" role="button" tabindex="0" aria-label="${i18n.t('Bloque {0}', { 0: b })}"><rect x="${xx}" y="${r.y + 64}" width="${G.movil ? 70 : 92}" height="56" rx="12" fill="${hexA(BL[b], .35)}" stroke="${blCol(b)}" stroke-width="2"/>` + T(xx + (G.movil ? 35 : 46), r.y + 102, b, { fs: 30, w: 700, a: 'middle', c: blCol(b) }) + `</g>`; });
        s += T(r.x + 24, r.y + r.h - 22, i18n.t("Toca una letra para saber qué es un bloque."), { fs: 16, c: C.mut, sys: true });
        return s;
    }
    s += T(r.x + 24, r.y + 40, i18n.t("Familias de elementos"), { fs: G.movil ? 21 : 26, w: 700 }) + (G.movil ? '' : T(r.x + 300, r.y + 40, i18n.t("toca un número de grupo o de periodo"), { fs: 16, c: C.mut, sys: true }));
    const ks = ['alc', 'alt', 'tra', 'otm', 'lan', 'act', 'sem', 'nom', 'hal', 'gn'];
    ks.forEach((k, i) => { const col = G.movil ? 2 : 3, xx = r.x + 24 + (i % col) * (G.movil ? 176 : 220), yy = r.y + 70 + Math.floor(i / col) * (G.movil ? 30 : 32);
        s += `<rect x="${xx}" y="${yy - 15}" width="20" height="20" rx="5" fill="${hexA(FAM[k][1], .5)}" stroke="${colTema(FAM[k][1])}" stroke-width="1.6"/>` + T(xx + 28, yy, G.movil && k === "tra" ? i18n.t("Transición") : FAM[k][0], { fs: 16, c: C.claro, sys: true }); });
    return s;
}
function leyendaEscalera() {
    const lx = G.X0 - 38, ly = cy(9) + 10;
    return `<g class="btn-lienzo" data-accion="escalera" role="button" tabindex="0" aria-label="${i18n.t('Qué separa la escalera')}"><rect x="${lx - 4}" y="${ly}" width="130" height="110" fill="transparent"/><path d="M${lx} ${ly + 8}h22v22h22" fill="none" stroke="${C.esc}" stroke-width="3.6" stroke-linejoin="round"/>` +
        T(lx, ly + 58, i18n.t("frontera entre"), { fs: 15, c: C.mut, sys: true }) + T(lx, ly + 78, i18n.t('metales y'), { fs: 15, c: C.mut, sys: true }) + T(lx, ly + 98, i18n.t("no metales"), { fs: 15, c: C.mut, sys: true }) + `</g>`;
}

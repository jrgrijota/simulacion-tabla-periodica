// ═══════════════════════════════════════════════════════════════════
//  ESCENA DE «LA TABLA DE SIMULACIENCIA» (plantilla común v1.1)
//  Común: js/escena-comun.js y js/retos-comun.js (temas, encaje, paneles,
//  retos, enlace para clase, teclado). Aquí: estado, dibujo y toques.
//  Se dibuja en SVG (no en p5): 118 casillas tocables y nítidas en la
//  pantalla de clase, y cada casilla es un botón para el teclado.
// ═══════════════════════════════════════════════════════════════════
'use strict';
const $ = (id) => document.getElementById(id);
let CV_W = 1330, CV_H = 680, ESC_MOVIL = null;

const VISTAS = ['familias', 'estado', 'descubrimiento', 'diaria', 'otras'];
const S = {
    vista: 'familias', sel: null,      // sel: {t:'grupo',g} {t:'periodo',p} {t:'el',z,dato} {t:'bloques'} {t:'escalera'} {t:'lan'}
    bloques: false, metales: true, T: 37, anio: 1869, modoD: 'usos', parte: null,
    ampliada: null, filaIso: null, nucSel: null, toqueOtra: '', viajeT: 0,
    mitad: 0, foco: 1, late: true, giro: false, desliz: null, sello: null, calentando: false, recorriendo: false,
};
const svgEl = () => $('lienzo');

// ── Composición: escritorio o móvil ──
function calcularEscena() {
    const movil = esMovil(), cambia = movil !== ESC_MOVIL; ESC_MOVIL = movil;
    if (!movil) { G = Object.assign({ movil: false, g0: 1, g1: 18 }, GD); CV_W = 1330; CV_H = 680; }
    else { G = { movil: true, P: 38, CS: 35, X0: 34, Y0: 36, gapF: 8, g0: S.mitad ? 10 : 1, g1: S.mitad ? 18 : 9 }; CV_W = 370; }
    return cambia;
}

// ── Dibujo ──
function casillaVista(Z) {
    const s = S.sel, [f, g] = pos(Z);
    const giro = S.giro ? Math.round(((g - G.g0) + (f > 7 ? f - 3 : f)) * 300 / 24) : null;
    const elSel = s && s.t === 'el' && s.z === Z;
    let dim = null;
    if (s && s.t === 'grupo') dim = g === s.g && f <= 7 ? null : (s.g >= 3 && s.g <= 12 && g >= 3 && g <= 12 && f >= 4 && f <= 7 ? .62 : .28);
    else if (s && s.t === 'periodo') dim = f === s.p || (s.p === 6 && f === 9) || (s.p === 7 && f === 10) ? null : .28;
    else if (s && s.t === 'el') dim = elSel ? null : (S.vista === 'familias' ? .28 : .45);
    else if (s && s.t === 'lan') dim = f > 7 ? null : .3;
    const o = { giro, sel: elSel };
    if (dim != null) o.dim = dim;
    if (S.vista === 'estado') return casillaEstado(Z, S, o);
    if (S.vista === 'descubrimiento') return casillaDesc(Z, S, o);
    if (S.vista === 'diaria') return casillaDiaria(Z, S, o);
    // Familias (o bloques)
    const en = s && ((s.t === 'grupo' && g === s.g && f <= 7) || (s.t === 'periodo' && f === s.p) || elSel);
    if (S.bloques) o.col = BL[bloqueDe(Z)];
    else if (Z === 1 && s && s.t === 'grupo' && s.g === 1) o.col = '#ffe27a';
    o.sw = en ? 2.6 : 1.8; o.fondo = en ? (Z === 1 && s.t === 'grupo' ? .18 : .42) : C.tileA;
    o.etiqueta = i18n.t("{0}, número atómico {1}", { 0: Nombre(Z), 1: Z });
    return casilla(Z, o);
}
function dibujarTabla() {
    let s = '';
    for (let Z = 1; Z <= 118; Z++) s += casillaVista(Z);
    const dimF = S.sel && S.sel.t !== 'lan' ? .28 : null, pS = S.sel && S.sel.t === 'periodo' ? S.sel.p : 0;
    s += huecoF(6, '57–71', pS === 6 ? null : dimF) + huecoF(7, '89–103', pS === 7 ? null : dimF);
    if (S.vista === 'familias' && S.metales && !S.bloques) s += escalera(!!S.sel);
    // marcas de lo tocado
    const sel = S.sel;
    if (sel && sel.t === 'grupo' && visible(sel.g)) {
        const col = colTema(GRUPOS[sel.g] ? (sel.g === 1 ? FAM.alc[1] : sel.g === 2 ? FAM.alt[1] : FAM[fam(zEn(3, sel.g))][1]) : FAM.tra[1]);
        const f0 = sel.g === 1 || sel.g === 18 ? 1 : sel.g <= 2 || sel.g >= 13 ? 2 : 4;
        s += `<rect x="${cx(sel.g) - 6}" y="${cy(f0) - 6}" width="${G.CS + 12}" height="${(8 - f0) * G.P + 6 - (G.P - G.CS)}" rx="14" fill="none" stroke="${col}" stroke-width="3"/>`;
        if (sel.g >= 3 && sel.g <= 12) s += `<rect x="${cx(Math.max(3, G.g0)) - 10}" y="${cy(4) - 10}" width="${(Math.min(12, G.g1) - Math.max(3, G.g0) + 1) * G.P + 14}" height="${4 * G.P + 14 - (G.P - G.CS)}" rx="18" fill="none" stroke="${colTema(FAM.tra[1])}" stroke-width="2" stroke-dasharray="7 6" opacity=".8"/>`;
        if (sel.g === 1) s += `<rect x="${cx(1) - 6}" y="${cy(1) - 6}" width="${G.CS + 12}" height="${G.P + 2}" rx="14" fill="none" stroke="${C.exc}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
    }
    if (sel && sel.t === 'periodo') {
        const fr = (f) => `<rect x="${G.X0 - 4}" y="${cy(f) - 5}" width="${(G.g1 - G.g0 + 1) * G.P - 1}" height="${G.CS + 10}" rx="12" fill="none" stroke="${colTema('#7fb2e6')}" stroke-width="2.6"/>`;
        s += fr(sel.p);
        if (sel.p >= 6) { const f = sel.p === 6 ? 9 : 10, x0 = cx(Math.max(3, G.g0)), x1 = cx(Math.min(17, G.g1)) + G.CS; if (x1 > x0) s += `<rect x="${x0 - 5}" y="${cy(f) - 5}" width="${x1 - x0 + 10}" height="${G.CS + 10}" rx="12" fill="none" stroke="${colTema('#7fb2e6')}" stroke-width="2" stroke-dasharray="6 5"/>`; }
        if (sel.p === 5 && visible(10)) s += `<circle cx="${cx(10) + G.CS - 9}" cy="${cy(5) + 9}" r="${G.movil ? 4 : 6}" fill="${C.exc}" stroke="${C.ink}" stroke-width="1.4"/>`;
    }
    if (sel && sel.t === 'el') {
        const [f, g] = pos(sel.z);
        if (visible(g)) s += `<rect x="${cx(g) - 6}" y="${cy(f) - 6}" width="${G.CS + 12}" height="${G.CS + 12}" rx="14" fill="none" stroke="${C.cam}" stroke-width="3"/>`;
        if (f <= 7) s += `<rect x="${G.X0 - 4}" y="${cy(f) - 3}" width="${(G.g1 - G.g0 + 1) * G.P}" height="${G.CS + 6}" rx="12" fill="none" stroke="${colTema('#7fb2e6')}" stroke-width="1.6" stroke-dasharray="5 5" opacity=".7"/>`;
    }
    const gSel = sel && sel.t === 'grupo' ? sel.g : sel && sel.t === 'el' ? grupoDe(sel.z) : 0;
    const pSel = sel && sel.t === 'periodo' ? sel.p : sel && sel.t === 'el' ? periodoDe(sel.z) : 0;
    s += pastillas(gSel, pSel, S.late && S.vista === 'familias' && !sel);
    return s;
}
// La tarjeta de lo tocado (o la de la vista si no hay nada tocado)
function dibujarTarjeta() {
    const s = S.sel;
    if (s) {
        if (s.t === 'grupo') return explicacionGrupo(s.g);
        if (s.t === 'periodo') return explicacionPeriodo(s.p);
        if (s.t === 'el') return ficha(s.z, s.dato, S.vista);
        if (s.t === 'bloques') return explicacionSimple('bloques');
        if (s.t === 'escalera') return explicacionSimple('escalera');
        if (s.t === 'lan') return explicacionSimple('lan');
    }
    if (S.vista === 'estado') return tarjetaTermometro(S);
    if (S.vista === 'descubrimiento') return tarjetaAnios(S);
    if (S.vista === 'diaria') return tarjetaDiaria(S);
    return tarjetaFamilias(S);
}
function dibujarExtras(sinSello) {
    let s = '';
    if (G.movil) return s;
    if (S.vista === 'familias' && !S.bloques && S.metales) s += leyendaEscalera();
    if (S.vista === 'familias' && S.bloques) ['s', 'p', 'd', 'f'].forEach((b, i) => s += `<g class="btn-lienzo" data-accion="bloques-expl" role="button" tabindex="0" aria-label="${i18n.t('Bloque {0}', { 0: b })}"><rect x="${G.X0 - 38 + (i % 2) * 64}" y="${cy(9) + Math.floor(i / 2) * 64}" width="56" height="56" rx="12" fill="${hexA(BL[b], .35)}" stroke="${blCol(b)}" stroke-width="2"/>` + T(G.X0 - 10 + (i % 2) * 64, cy(9) + 38 + Math.floor(i / 2) * 64, b, { fs: 28, w: 700, a: 'middle', c: blCol(b) }) + `</g>`);
    if (S.vista === 'estado') {
        s += leyendaEstado() + recuadroRecuento(S);
        if (S.sello && !sinSello) s += sello(cx(5) + 16, cy(4) + 8, i18n.t("¡A 37 °C YA SON LÍQUIDOS!"), i18n.t("el galio (30 °C) y el cesio (28 °C)"), -4, 'sello-lienzo sello-vivo') +
            `<g class="sello-vivo">${flecha(cx(5) + 378, cy(4) + 34, cx(13) - 8, cy(4) + 30, C.cam, 2.6, 11)}${flecha(cx(5) + 30, cy(5) + 28, cx(1) + G.CS + 6, cy(6) + 16, C.cam, 2.6, 11)}</g>`;
    }
    if (S.vista === 'descubrimiento') s += leyendaDesc();
    if (S.vista === 'diaria' && S.modoD === 'riesgo') {
        const lx = G.X0 - 38, ly = cy(9) + 4; s += T(lx, ly + 10, i18n.t("Riesgo de"), { fs: 15, w: 600, c: C.mut, sys: true }) + T(lx, ly + 30, i18n.t('suministro'), { fs: 15, w: 600, c: C.mut, sys: true }) + T(lx, ly + 54, i18n.t("Fuente: BGS"), { fs: 15, c: C.mut, sys: true }) + T(lx, ly + 74, i18n.t('y RSC'), { fs: 15, c: C.mut, sys: true });
    }
    return s;
}
// ── Partículas de líquidos y gases (teoría cinética): se mueven libres, chocan entre sí y con las paredes.
// Gas: por toda la caja, deprisa. Líquido: en el fondo, más despacio y muy juntas. La rapidez crece con √T.
const PART = new Map(); let partLista = [], partRAF = 0, partT0 = 0;
function prepararParticulas(sv) {
    partLista = [];
    sv.querySelectorAll('g.p-mov').forEach(g => {
        const [x, y, w, h, r] = g.dataset.caja.split(',').map(Number), e = g.dataset.e, cs = [...g.querySelectorAll('circle')];
        let st = PART.get(g.dataset.k);
        if (!st || st.p.length !== cs.length) {
            st = { p: cs.map(c => { const a = Math.random() * 6.283; return { x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), vx: Math.cos(a), vy: Math.sin(a) }; }) };
            PART.set(g.dataset.k, st);
        }
        partLista.push({ e, x, y, w, h, r, cs, p: st.p });
    });
    if (PART.size > 600) PART.clear();
    pintarParticulas();
    if (partLista.length && !MOV_REDUCIDO && !partRAF) { partT0 = 0; partRAF = requestAnimationFrame(moverParticulas); }
}
function pintarParticulas() { partLista.forEach(b => b.p.forEach((q, i) => { b.cs[i].setAttribute('cx', q.x.toFixed(1)); b.cs[i].setAttribute('cy', q.y.toFixed(1)); })); }
function moverParticulas(t) {
    partRAF = 0; if (!partLista.length || document.hidden) { if (partLista.length) partRAF = requestAnimationFrame(moverParticulas); return; }
    if (partT0 && t - partT0 < 30) { partRAF = requestAnimationFrame(moverParticulas); return; }   // unas 30 veces por segundo
    const dt = Math.min(.06, partT0 ? (t - partT0) / 1000 : .033); partT0 = t;
    const k = Math.sqrt(Math.max(20, S.T + 273.15) / 300);
    partLista.forEach(b => {
        const v0 = (b.e === 'g' ? 34 : 9) * k * b.r / 3.3, P = b.p, d = 2 * b.r;
        P.forEach(q => {
            const m = Math.hypot(q.vx, q.vy) || 1; q.vx = q.vx / m * v0; q.vy = q.vy / m * v0;
            if (b.e === 'l') { q.vx += (Math.random() - .5) * v0 * .6; q.vy += (Math.random() - .5) * v0 * .6 + v0 * .08; }  // empujones y un poco de peso
            q.x += q.vx * dt; q.y += q.vy * dt;
            if (q.x < b.x + b.r) { q.x = b.x + b.r; q.vx = Math.abs(q.vx); } else if (q.x > b.x + b.w - b.r) { q.x = b.x + b.w - b.r; q.vx = -Math.abs(q.vx); }
            if (q.y < b.y + b.r) { q.y = b.y + b.r; q.vy = Math.abs(q.vy); } else if (q.y > b.y + b.h - b.r) { q.y = b.y + b.h - b.r; q.vy = -Math.abs(q.vy); }
        });
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
            const a = P[i], c = P[j], dx = c.x - a.x, dy = c.y - a.y, dd = Math.hypot(dx, dy);
            if (dd > 0 && dd < d) {
                const nx = dx / dd, ny = dy / dd, sep = (d - dd) / 2; a.x -= nx * sep; a.y -= ny * sep; c.x += nx * sep; c.y += ny * sep;
                const vr = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
                if (vr < 0) { a.vx += vr * nx; a.vy += vr * ny; c.vx -= vr * nx; c.vy -= vr * ny; }   // choque elástico, masas iguales
            }
        }
    });
    pintarParticulas();
    partRAF = requestAnimationFrame(moverParticulas);
}
// Al mover la temperatura solo cambian unas pocas casillas: se rehacen esas, el termómetro y el recuento,
// no el lienzo entero (mucho más ligero en ordenadores lentos).
function renderT() {
    const sv = svgEl();
    if (S.vista !== 'estado' || S.sel || !S._est || !sv || !sv.querySelector('#capa-tarjeta')) return render();
    const act = document.activeElement, conSlider = act && act.dataset && act.dataset.slider;
    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (let Z = 1; Z <= 118; Z++) {
        const e = estadoEn(Z, S.T); if (e === S._est[Z - 1]) continue;
        S._est[Z - 1] = e; const viejo = sv.querySelector(`.cas[data-z="${Z}"]`); if (!viejo) continue;
        tmp.innerHTML = casillaVista(Z); if (tmp.firstElementChild) viejo.replaceWith(tmp.firstElementChild);
    }
    sv.querySelector('#capa-tarjeta').innerHTML = dibujarTarjeta();
    const ex = sv.querySelector('#capa-extras'); if (ex) ex.innerHTML = dibujarExtras(true);
    if (!S.sello) sv.querySelectorAll('.sello-vivo').forEach(n => n.remove());
    if (S.sello && !sv.querySelector('.sello-vivo')) sv.querySelector('#capa-tarjeta').insertAdjacentHTML('afterend', `<g>${dibujarExtras().slice(dibujarExtras(true).length)}</g>`);
    rovingFoco(); prepararParticulas(sv);
    if (conSlider) { const n = sv.querySelector(`[data-slider="${conSlider}"]`); if (n) n.focus({ preventScroll: true }); }
}
function render() {
    fijarPaleta();
    const sv = svgEl(); if (!sv) return;
    const act = document.activeElement, focoClave = act && sv.contains(act) ? (act.dataset.z ? 'z:' + act.dataset.z : act.dataset.accion ? 'a:' + act.dataset.accion : act.dataset.slider ? 's:' + act.dataset.slider : act.dataset.nuc ? 'n:' + act.dataset.nuc : '') : '';
    let s = defs(), alto = CV_H;
    if (S.vista === 'otras') {
        if (S.ampliada) { s += `<g class="ampliada">${AMPLIADA[S.ampliada](S)}</g>`; alto = 680; CV_W = 1330; }
        else if (G.movil) { s += galeriaMovil(); alto = 70 + 5 * 220; }
        else { s += galeria(); alto = 680; }
    } else if (!G.movil) {
        s += dibujarTabla() + `<g id="capa-extras">${dibujarExtras()}</g><g id="capa-tarjeta">${dibujarTarjeta()}</g>`; alto = 680;
    } else {
        const yT = cy(10) + G.CS + 14;
        s += dibujarTabla();
        const tarjeta = `<g id="capa-tarjeta">${dibujarTarjeta()}</g>`;
        const hT = alturaTarjetaMovil();
        s += `<g class="hoja" transform="translate(0 ${yT})">${tarjeta}</g>`;
        alto = yT + hT + 8;
    }
    if (S.ampliada && G.movil) { sv.setAttribute('viewBox', '0 0 1330 680'); CV_H = 680; }
    else { sv.setAttribute('viewBox', `0 0 ${G.movil && !S.ampliada ? 370 : 1330} ${alto}`); CV_H = alto; }
    sv.innerHTML = s;
    S.giro = false;
    S._est = S.vista === 'estado' ? EL.map((e, i) => estadoEn(i + 1, S.T)) : null;
    prepararParticulas(sv);
    encajar();
    if (focoClave) {
        const [k, v] = [focoClave.slice(0, 1), focoClave.slice(2)];
        const el = k === 'z' ? sv.querySelector(`[data-z="${v}"]`) : k === 'a' ? sv.querySelector(`[data-accion="${CSS.escape(v)}"]`) : k === 's' ? sv.querySelector(`[data-slider="${v}"]`) : sv.querySelector(`[data-nuc="${v}"]`);
        if (el) el.focus({ preventScroll: true });
    }
    rovingFoco();
    actualizarUI();
}
function alturaTarjetaMovil() {
    const s = S.sel; if (!s) return { estado: 210, descubrimiento: 250, diaria: 230, familias: 250 }[S.vista] || 250;
    return { grupo: GRUPOS[s.g] ? 640 : 600, periodo: 600, el: 712, bloques: 470, escalera: 470, lan: 470 }[s.t] || 400;
}
function encajar() {
    const sv = svgEl(); const ancho = S.ampliada && G.movil ? 1330 : CV_W;
    encajarEscena(sv, ancho, CV_H, G.movil && !S.ampliada);
    sv.style.width = '100%'; sv.style.height = 'auto';
    colocarSello();
}
// Una sola casilla con tabindex=0 (el resto con -1): las flechas se mueven por la tabla
function rovingFoco() {
    const sv = svgEl(); const todas = sv.querySelectorAll('.cas, .cas-mini, .nuc');
    if (!todas.length) return;
    let el = sv.querySelector(`.cas[data-z="${S.foco}"]`) || todas[0];
    todas.forEach(c => c.setAttribute('tabindex', c === el ? '0' : '-1'));
}

// ── Acciones ──
function tocar(accion) {
    const [k, v] = accion.split(/:(.*)/s);
    switch (k) {
        case 'grupo': { const g = +v; S.late = false; S.sel = S.sel && S.sel.t === 'grupo' && S.sel.g === g ? null : { t: 'grupo', g }; if (S.sel) { RETOS_ESCENA.marcar('grupo'); anunciar({ tag: 'g' + g, txt: GRUPOS[g] ? GRUPOS[g].t : TRANSICION.t }); } break; }
        case 'periodo': { const p = +v; S.late = false; S.sel = S.sel && S.sel.t === 'periodo' && S.sel.p === p ? null : { t: 'periodo', p }; if (S.sel) { RETOS_ESCENA.marcar('periodo'); anunciar({ tag: 'p' + p, txt: PERIODOS(p).t }); } break; }
        case 'dato': if (S.sel && S.sel.t === 'el') S.sel.dato = v; break;
        case 'cerrar': if (S.ampliada) { S.ampliada = null; S.filaIso = null; S.toqueOtra = ''; S.origenSel = null; } else S.sel = null; break;
        case 'escalera': S.sel = S.sel && S.sel.t === 'escalera' ? null : { t: 'escalera' }; break;
        case 'lan': S.sel = S.sel && S.sel.t === 'lan' ? null : { t: 'lan' }; break;
        case 'bloques-expl': S.sel = { t: 'bloques' }; break;
        case 'T': fijarT(+v); break;
        case 'anio': fijarAnio(+v); break;
        case 'parte': S.parte = S.parte === v ? null : v; break;
        case 'origen': S.origenSel = S.origenSel === v ? null : v; break;
        case 'otras': { const [clave, z] = v.split(':'); cambiarVista('otras', true); S.ampliada = clave; S.filaIso = z ? +z : null; S.nucSel = z && +z <= 8 ? z + '-' + (neutronesComunes(+z)) : null; S.toqueOtra = ''; S.viajeT = clave === 'larga' && !MOV_REDUCIDO ? 1 : 0; break; }
        case 'ir': window.open(URL_SIM + v, '_blank', 'noopener'); return;
        case 'nada': return;
    }
    render();
    if (S.viajeT) requestAnimationFrame(() => requestAnimationFrame(() => { svgEl().querySelectorAll('.viaja').forEach(g => g.classList.add('llega')); S.viajeT = 0; }));
}
function tocarCasilla(Z) {
    S.foco = Z; S.late = false;
    if (S.sel && S.sel.t === 'el' && S.sel.z === Z) { S.sel = null; render(); return; }
    const def = { familias: (Z === 1 || Z === 2) ? 'hhe' : 'z', estado: 'estado', descubrimiento: 'desc', diaria: 'uso' }[S.vista] || 'z';
    S.sel = { t: 'el', z: Z, dato: def };
    if (S.vista === 'descubrimiento' && prediccion(Z) && !conocido(Z, S.anio) && S.anio >= prediccion(Z)) { RETOS_ESCENA.hueco(Z); S.sel.dato = 'desc'; }
    if (G.movil) { const [, g] = pos(Z); }
    anunciar({ tag: 'z' + Z + Date.now(), txt: `${Nombre(Z)}, ${Z}` });
    render();
}
function cambiarVista(v, sinRender) {
    if (!VISTAS.includes(v)) return;
    const cambia = v !== S.vista; S.vista = v; S.ampliada = null; S.toqueOtra = ''; S.origenSel = null;
    if (S.sel && S.sel.t !== 'el') S.sel = null;
    if (S.sel && S.sel.t === 'el') S.sel.dato = { familias: 'z', estado: 'estado', descubrimiento: 'desc', diaria: 'uso' }[v] || 'z';
    pararAnimaciones();
    if (cambia && !MOV_REDUCIDO) S.giro = true;
    if (!sinRender) render();
}
function fijarT(t) {
    const antes = S.T; S.T = Math.max(T_MIN, Math.min(T_MAX, Math.round(t)));
    const ga = (x) => estadoEn(31, x) === 'l' && estadoEn(55, x) === 'l';
    if (ga(S.T) && !ga(antes) && !S.calentando) { S.sello = { t0: performance.now() }; clearTimeout(S._tSello); S._tSello = setTimeout(() => { S.sello = null; if (S.vista === 'estado') render(); }, 3200); }
    if (S.sello && !ga(S.T)) S.sello = null;   // el sello solo mientras galio y cesio sigan líquidos
    if (estadoEn(35, S.T) === 'g' && estadoEn(80, S.T) === 'l') RETOS_ESCENA.marcar('bromo');
}
function fijarAnio(a) { S.anio = Math.max(ANIO_MIN, Math.min(ANIO_MAX, Math.round(a))); }

// Calentar despacio (Estado) y recorrer la historia (Descubrimiento)
let rafAnim = 0;
function pararAnimaciones() { cancelAnimationFrame(rafAnim); S.calentando = false; S.recorriendo = false; }
function animarDesliz(tipo) {
    if (S.calentando || S.recorriendo) { pararAnimaciones(); render(); return; }
    S.sel = null;
    const t0 = performance.now(), dur = tipo === 'T' ? 24000 : 20000;
    let f0 = tipo === 'T' ? fracT(S.T) : (S.anio - ANIO_MIN) / (ANIO_MAX - ANIO_MIN); if (f0 > .97) f0 = 0;
    if (tipo === 'T') S.calentando = true; else S.recorriendo = true;
    let ult = 0;
    const paso = (ahora) => {
        const f = Math.min(1, f0 + (ahora - t0) / dur);
        if (tipo === 'T') fijarT(tDeFrac(f)); else fijarAnio(ANIO_MIN + f * (ANIO_MAX - ANIO_MIN));
        if (ahora - ult > 110 || f >= 1) { ult = ahora; tipo === 'T' ? renderT() : render(); }
        if (f < 1 && (S.calentando || S.recorriendo)) rafAnim = requestAnimationFrame(paso); else { pararAnimaciones(); render(); }
    };
    rafAnim = requestAnimationFrame(paso);
}

// ── Eventos del lienzo ──
function puntoLienzo(e) { const sv = svgEl(), r = sv.getBoundingClientRect(), vb = sv.viewBox.baseVal; return [(e.clientX - r.left) / r.width * vb.width, (e.clientY - r.top) / r.height * vb.height]; }
function moverDesliz(e) {
    const d = S.desliz; if (!d) return;
    let [x] = puntoLienzo(e);
    if (G.movil && !S.ampliada) { /* la hoja está desplazada en vertical, no en horizontal */ }
    const f = (x - d.x) / d.w;
    if (d.tipo === 'T') fijarT(tDeFrac(f)); else fijarAnio(ANIO_MIN + f * (ANIO_MAX - ANIO_MIN));
}
let arrastrando = false, rafArr = 0;
function iniciarEventos() {
    const sv = svgEl();
    sv.addEventListener('click', (e) => {
        const a = e.target.closest('[data-accion]'); if (a) { tocar(a.dataset.accion); return; }
        const c = e.target.closest('.cas'); if (c) { tocarCasilla(+c.dataset.z); return; }
        const m = e.target.closest('.cas-mini'); if (m) { S.toqueOtra = m.dataset.nombre; render(); return; }
        const n = e.target.closest('.nuc'); if (n) { S.nucSel = n.dataset.nuc; render(); return; }
        if (!e.target.closest('[data-slider]') && S.sel && !e.target.closest('.tarjeta-expl')) { S.sel = null; render(); }
    });
    sv.addEventListener('pointerdown', (e) => {
        const d = e.target.closest('[data-slider]'); if (!d) return;
        pararAnimaciones(); arrastrando = true; sv.setPointerCapture(e.pointerId); moverDesliz(e); render(); e.preventDefault();
    });
    sv.addEventListener('pointermove', (e) => { if (!arrastrando) return; moverDesliz(e); cancelAnimationFrame(rafArr); rafArr = requestAnimationFrame(S.vista === 'estado' ? renderT : render); });
    const fin = () => { if (arrastrando) { arrastrando = false; render(); } };
    sv.addEventListener('pointerup', fin); sv.addEventListener('pointercancel', fin);
    sv.addEventListener('keydown', (e) => {
        const t = e.target;
        if (t.dataset.slider) {
            const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!d) return; e.preventDefault();
            if (t.dataset.slider === 'T') { fijarT(tDeFrac(fracT(S.T) + d * .01)); renderT(); } else { fijarAnio(S.anio + d); render(); } return;
        }
        if ((e.key === 'Enter' || e.key === ' ') && (t.dataset.accion || t.dataset.z || t.classList.contains('cas-mini') || t.dataset.nuc)) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); return; }
        if (t.classList.contains('cas')) {
            const mov = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key]; if (!mov) return; e.preventDefault();
            let [f, g] = pos(+t.dataset.z);
            for (let i = 0; i < 18; i++) { f += mov[0]; g += mov[1]; if (f === 8) f += mov[0]; if (f < 1 || f > 10 || g < G.g0 || g > G.g1) return; const z = zEn(f, g); if (z) { S.foco = z; rovingFoco(); svgEl().querySelector(`.cas[data-z="${z}"]`).focus(); return; } }
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || focoEscribe(e)) return;
        if (document.querySelector('.panel-flotante:not([hidden]), #panel-retos:not([hidden])')) return;
        if (S.ampliada) { tocar('cerrar'); } else if (S.sel) { S.sel = null; render(); }
    });
}

// ── Cabecera y fila de contexto (HTML) ──
const FRASES = {
    familias: [i18n.t("Tocad un número de grupo o de periodo, o una casilla: la explicación sale en grande"), i18n.t("la tabla apaga lo demás y resalta lo que se explica")],
    estado: [i18n.t("Moved el termómetro: cada casilla dibuja sus partículas como sólido, líquido o gas"), i18n.t("a 1 atm; los elementos más pesados nunca se han podido medir")],
    descubrimiento: [i18n.t("Moved el año: aparecen los elementos según se descubrieron"), i18n.t("en 1869, los huecos de Mendeléyev; abajo, la bandera del país donde se descubrió")],
    diaria: [i18n.t("Cada casilla dibuja un uso de todos los días; tocad una para leerlo"), i18n.t("cambiad a «Dentro de un móvil» o a «Riesgo de suministro»")],
    otras: [i18n.t("Nueve maneras de ordenar los mismos elementos: cada una enseña algo que la tabla habitual esconde"), i18n.t("menos interactivas: al tocar una casilla solo se ve el nombre del elemento")],
};
function actualizarUI() {
    document.querySelectorAll('.vistas .carril-btn').forEach(b => { const on = b.dataset.vista === S.vista; b.setAttribute('aria-selected', String(on)); b.classList.toggle('active', on); });
    const fr = S.vista === 'otras' && S.ampliada === 'isotopos' ? [i18n.t("La tabla de los isótopos: los estables forman una franja estrecha, el «valle de la estabilidad»"), i18n.t("tocad una casilla de la ampliación para ver el núcleo y cuánto dura")] : FRASES[S.vista];
    const girar = G.movil && S.ampliada && innerHeight > innerWidth;
    $('frase').innerHTML = `<strong>${girar ? i18n.t("Girad el móvil para ver esta tabla más grande") : fr[0]}</strong><em>${fr[1]}</em>`;
    const ac = $('acciones'); let h = '';
    if (S.vista === 'familias') h = `<button type="button" class="boton-suelto interruptor" data-ui="bloques" aria-pressed="${S.bloques}"><span class="perilla" aria-hidden="true"></span>${i18n.t('Bloques s, p, d, f')}</button><button type="button" class="boton-suelto interruptor" data-ui="metales" aria-pressed="${S.metales}"><span class="perilla" aria-hidden="true"></span>${i18n.t('Metales y no metales')}</button>`;
    if (S.vista === 'estado') h = `<button type="button" class="boton-suelto boton-accion${S.calentando ? ' activo' : ''}" data-ui="calentar">${S.calentando ? i18n.t('❚❚ Parar') : i18n.t('▶ Calentar despacio')}</button>`;
    if (S.vista === 'descubrimiento') h = `<button type="button" class="boton-suelto boton-accion${S.recorriendo ? ' activo' : ''}" data-ui="historia">${S.recorriendo ? i18n.t('❚❚ Parar') : i18n.t('▶ Recorrer la historia')}</button>`;
    if (S.vista === 'diaria') h = `<div class="carril modo-d" role="radiogroup" aria-label="${i18n.t('Qué ver')}">${[['usos', i18n.t('Usos')], ['movil', i18n.t('Dentro de un móvil')], ['riesgo', i18n.t('Riesgo de suministro')]].map(([k, t]) => `<button type="button" class="carril-btn" role="radio" data-ui="modo:${k}" aria-checked="${S.modoD === k}">${t}</button>`).join('')}</div>`;
    if (S.vista === 'otras' && S.ampliada === 'isotopos') h = `<button type="button" class="boton-suelto boton-accion" data-ui="carbono">${i18n.t('Ir al carbono')}</button>`;
    if (G.movil && S.vista !== 'otras') h += `<div class="carril mitades" role="radiogroup" aria-label="${i18n.t('Mitad de la tabla')}"><button type="button" class="carril-btn" role="radio" data-ui="mitad:0" aria-checked="${!S.mitad}">${i18n.t('Grupos 1–9')}</button><button type="button" class="carril-btn" role="radio" data-ui="mitad:1" aria-checked="${!!S.mitad}">10–18</button></div>`;
    h += `<button type="button" class="boton-suelto boton-redondo solo-movil-b" data-reenvia="btn-ayuda" aria-label="${i18n.t('Ayuda')}">?</button><button type="button" class="boton-suelto boton-redondo solo-movil-b boton-retos" data-reenvia="btn-retos" aria-label="${i18n.t('Retos')}"><span aria-hidden="true">★</span></button>`;
    if (ac.dataset.firma !== h) { const foco = document.activeElement && ac.contains(document.activeElement) ? document.activeElement.dataset.ui : null; ac.innerHTML = h; ac.dataset.firma = h; if (foco) { const b = ac.querySelector(`[data-ui="${foco}"]`); if (b) b.focus(); } }
}
function iniciarUI() {
    document.querySelectorAll('.vistas .carril-btn').forEach(b => b.addEventListener('click', () => cambiarVista(b.dataset.vista)));
    $('acciones').addEventListener('click', (e) => {
        const b = e.target.closest('[data-ui],[data-reenvia]'); if (!b) return;
        if (b.dataset.reenvia) { $(b.dataset.reenvia).click(); return; }
        const [k, v] = b.dataset.ui.split(':');
        if (k === 'bloques') { S.bloques = !S.bloques; S.sel = S.bloques ? { t: 'bloques' } : null; S.giro = !MOV_REDUCIDO; }
        if (k === 'metales') { S.metales = !S.metales; if (S.metales) S.sel = { t: 'escalera' }; else if (S.sel && S.sel.t === 'escalera') S.sel = null; }
        if (k === 'calentar') { animarDesliz('T'); return; }
        if (k === 'historia') { animarDesliz('anio'); return; }
        if (k === 'modo') { S.modoD = v; S.parte = null; S.giro = !MOV_REDUCIDO; if (S.sel && S.sel.t === 'el') S.sel.dato = 'uso'; }
        if (k === 'carbono') { S.nucSel = '6-8'; S.filaIso = 6; }
        if (k === 'mitad') { S.mitad = +v; calcularEscena(); }
        render();
    });
    // ⛶ pantalla completa (la misma casilla que en Ajustes)
    $('btn-pantalla').addEventListener('click', () => { const c = $('check-pantalla'); c.checked = !c.checked; c.dispatchEvent(new Event('change')); });
    $('check-pantalla').addEventListener('change', (e) => {
        try { if (e.target.checked && !document.fullscreenElement) document.documentElement.requestFullscreen(); else if (!e.target.checked && document.fullscreenElement) document.exitFullscreen(); } catch (err) { /* sin pantalla completa */ }
    });
    document.addEventListener('fullscreenchange', () => { $('check-pantalla').checked = !!document.fullscreenElement; setTimeout(() => { encajar(); }, 60); });
    // Los temas cambian colores del dibujo: se redibuja
    new MutationObserver(() => render()).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

// ── Sello simulaciencia.es girado en vertical a la derecha (como las demás escenas) ──
function colocarSello() {
    const a = document.querySelector('.sc-sello'), esc_ = $('escena');
    if (!a || !esc_) return;
    const panel = a.offsetParent || esc_.parentElement;
    const re = esc_.getBoundingClientRect(), rp = panel.getBoundingClientRect();
    const libre = rp.right - re.right, alto = a.offsetHeight || 22, largo = a.offsetWidth || 130;
    if (!esMovil() && libre >= alto + 12) {
        a.classList.add('sc-vertical');
        const x = re.right - rp.left + Math.min(libre / 2, 8 + alto / 2), y = re.top - rp.top + re.height * 0.62;
        Object.assign(a.style, { left: (x - largo / 2) + 'px', top: (y - alto / 2) + 'px', right: 'auto', bottom: 'auto', transform: 'rotate(-90deg)' });
    } else { a.classList.remove('sc-vertical'); ['left', 'top', 'right', 'bottom', 'transform'].forEach(k => { a.style[k] = ''; }); }
}

// ── Enlace para clase y dirección ──
function parametrosClase(p) {
    if (S.vista !== 'familias') p.set('vista', S.vista);
    const s = S.sel;
    if (s && s.t === 'grupo') p.set('grupo', s.g);
    if (s && s.t === 'periodo') p.set('periodo', s.p);
    if (s && s.t === 'el') { p.set('z', s.z); if (s.dato !== { familias: 'z', estado: 'estado', descubrimiento: 'desc', diaria: 'uso' }[S.vista]) p.set('dato', s.dato); }
    if (s && ['bloques', 'escalera', 'lan'].includes(s.t)) p.set('explica', s.t);
    if (S.bloques) p.set('bloques', '1');
    if (!S.metales) p.set('metales', '0');
    if (S.vista === 'estado') p.set('t', S.T);
    if (S.vista === 'descubrimiento') p.set('anio', S.anio);
    if (S.vista === 'diaria' && S.modoD !== 'usos') p.set('modo', S.modoD);
    if (S.ampliada) p.set('tabla', S.ampliada);
    if (S.filaIso) p.set('fila', S.filaIso);
}
function notaClase(partes) {
    const nv = { familias: i18n.t("Familias"), estado: i18n.t("Estado"), descubrimiento: i18n.t("Descubrimiento"), diaria: i18n.t("En la vida diaria"), otras: i18n.t("Otras tablas") }[S.vista];
    partes.push(i18n.t("la vista {0}", { 0: nv }));
    const s = S.sel;
    if (s && s.t === 'grupo') partes.push(i18n.t("con el grupo {0} explicado", { 0: s.g }));
    if (s && s.t === 'periodo') partes.push(i18n.t("con el periodo {0} explicado", { 0: s.p }));
    if (s && s.t === 'el') partes.push(i18n.t("con la ficha del {0}", { 0: nombre(s.z) }));
    if (S.vista === 'estado') partes.push(i18n.t('a {0} °C', { 0: fmtT(S.T) }));
    if (S.vista === 'descubrimiento') partes.push(i18n.t('en {0}', { 0: S.anio }));
    if (S.ampliada) partes.push(i18n.t("con «{0}» ampliada", { 0: OTRAS.find(o => o[0] === S.ampliada)[1] }));
}
function leerDireccion() {
    const si = (v) => ['1', 'si', 'sí', 'true'].includes(v);
    const zDe = (v) => { const n = parseInt(v, 10); if (n >= 1 && n <= 118) return n; const i = EL.findIndex(e => e.s.toLowerCase() === v || e.n[0] === v || e.n[LI] === v); return i >= 0 ? i + 1 : null; };
    aplicarParametrosUrl({
        tema: (v) => { const k = { simulaciencia: 'marca', marca: 'marca', claro: 'light', oscuro: 'dark', contraste: 'contrast' }[v]; const b = k && document.querySelector(`.theme-opt[data-theme="${k}"]`); if (b) b.click(); },
        vista: (v) => { const k = { familias: 'familias', estado: 'estado', descubrimiento: 'descubrimiento', diaria: 'diaria', 'vida-diaria': 'diaria', vida: 'diaria', otras: 'otras', 'otras-tablas': 'otras' }[v]; if (k) S.vista = k; },
        bloques: (v) => { S.bloques = si(v); },
        metales: (v) => { S.metales = si(v); },
        t: (v) => { const n = parseFloat(v.replace(',', '.')); if (isFinite(n)) S.T = Math.max(T_MIN, Math.min(T_MAX, n)); },
        anio: (v) => { const n = parseInt(v, 10); if (isFinite(n)) fijarAnio(n); },
        modo: (v) => { if (['usos', 'movil', 'riesgo'].includes(v)) S.modoD = v; },
        grupo: (v) => { const g = parseInt(v, 10); if (g >= 1 && g <= 18) S.sel = { t: 'grupo', g }; },
        periodo: (v) => { const p = parseInt(v, 10); if (p >= 1 && p <= 7) S.sel = { t: 'periodo', p }; },
        z: (v) => { const z = zDe(v); if (z) { S.sel = { t: 'el', z, dato: { familias: (z <= 2 ? 'hhe' : 'z'), estado: 'estado', descubrimiento: 'desc', diaria: 'uso' }[S.vista] || 'z' }; S.foco = z; } },
        elemento: (v) => { const z = zDe(v); if (z) { S.sel = { t: 'el', z, dato: 'z' }; S.foco = z; } },
        dato: (v) => { if (S.sel && S.sel.t === 'el' && ['z', 'masa', 'simbolo', 'niveles', 'estado', 'desc', 'uso', 'hhe'].includes(v)) S.sel.dato = v; },
        explica: (v) => { if (['bloques', 'escalera', 'lan'].includes(v)) S.sel = { t: v }; },
        tabla: (v) => { if (OTRAS.some(o => o[0] === v)) { S.vista = 'otras'; S.ampliada = v; } },
        fila: (v) => { const z = zDe(v); if (z) { S.filaIso = z; if (z <= 8) S.nucSel = z + '-' + neutronesComunes(z); } },
        retos: (v) => { if (si(v)) setTimeout(abrirRetos, 300); },
    });
    if (S.sel && S.sel.t === 'el' && G.movil) { S.mitad = pos(S.sel.z)[1] >= 10 ? 1 : 0; calcularEscena(); }
    if (S.sel && S.sel.t === 'grupo' && G.movil) { S.mitad = S.sel.g >= 10 ? 1 : 0; calcularEscena(); }
}

// ── Arranque ──
function iniciar() {
    actualizarTema({}); fijarPaleta();
    calcularEscena();
    iniciarSelectorTema();
    iniciarPopover('btn-ayuda', 'panel-ayuda');
    iniciarUI();
    iniciarEventos();
    iniciarEnlaceClase({ ruta: 'tabla-periodica', parametros: parametrosClase, nota: notaClase });
    ayudaTeclado('panel-ayuda', [i18n.t("Flechas: moverse por la tabla; Intro: abrir la casilla")]);
    leerDireccion();
    if (S.vista === 'estado') { const ga = estadoEn(31, S.T) === 'l' && estadoEn(55, S.T) === 'l'; if (ga && !new URLSearchParams(location.search).has('t')) { S.sello = { t0: 0 }; S._tSello = setTimeout(() => { S.sello = null; render(); }, 3200); } }
    S.giro = false;
    render();
    let ultMovil = esMovil();
    window.addEventListener('resize', () => { if (calcularEscena() || esMovil() !== ultMovil) { ultMovil = esMovil(); render(); } else { encajar(); actualizarUI(); } });
    if (window.ResizeObserver) new ResizeObserver(() => colocarSello()).observe($('escena'));
    setTimeout(colocarSello, 60);
}
document.addEventListener('DOMContentLoaded', iniciar);

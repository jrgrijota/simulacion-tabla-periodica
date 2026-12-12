// ═══════════════════════════════════════════════════════════════════
//  LA TABLA: geometría, casillas, pastillas y las explicaciones que se
//  abren al tocar (grupo, periodo, ficha de un elemento y sus datos).
//  Regla de la tarjeta (mesa): nunca tapa lo que explica ni las pastillas.
// ═══════════════════════════════════════════════════════════════════
'use strict';

// Geometría del lienzo de escritorio (1330 × 680), la del boceto
const GD = { P: 68, CS: 63, X0: 79, Y0: 42, gapF: 14 };
// Geometría activa (cambia en el móvil y con la mitad visible)
let G = Object.assign({ movil: false, g0: 1, g1: 18 }, GD);
const cx = (g) => G.X0 + (g - G.g0) * G.P;
const cy = (f) => f <= 7 ? G.Y0 + (f - 1) * G.P : G.Y0 + 7 * G.P + G.gapF + (f - 9) * G.P;
const visible = (g) => g >= G.g0 && g <= G.g1;

// ── Casilla: tesela de vidrio ──
// o = { col, dim, sw, fondo, dentro(x,y,cs), sinZ, simY, simFs, simC, zc, dash, extra, etiqueta, txtZ }
function casilla(Z, o = {}) {
    const [f, g] = pos(Z); if (!visible(g)) return '';
    const x = cx(g), y = cy(f), CS = G.CS, k = CS / 63, col = o.col || FAM[fam(Z)][1];
    const borde = C.fondo === 'claro' ? oscuro(col, .62) : col;
    const giro = o.giro != null ? ` gira" style="animation-delay:${o.giro}ms` : '';
    let s = `<g class="cas${o.sel ? ' sel' : ''}${giro}" data-z="${Z}" role="button" tabindex="-1" aria-label="${esc(o.etiqueta || Nombre(Z))}"${o.dim ? ` opacity="${o.dim}"` : ''}>`;
    if (C.sombra) s += `<rect x="${x + 2}" y="${y + 4}" width="${CS}" height="${CS}" rx="${9 * k}" fill="${C.ink}" opacity="${C.sombra}"/>`;
    s += `<rect x="${x}" y="${y}" width="${CS}" height="${CS}" rx="${9 * k}" fill="${C.base}"/>`;
    s += `<rect x="${x}" y="${y}" width="${CS}" height="${CS}" rx="${9 * k}" fill="${hexA(col, o.fondo ?? C.tileA)}" stroke="${borde}" stroke-width="${o.sw || 1.8}"${(o.dash || Z >= 104) ? ' stroke-dasharray="5 3"' : ''}/>`;
    if (C.brillo) s += `<rect x="${x + 3}" y="${y + 3}" width="${CS - 6}" height="${CS * 0.45}" rx="${7 * k}" fill="url(#brilloV)"/>`;
    if (o.dentro) s += o.dentro(x, y, CS);
    if (!o.sinTexto) {
        if (!o.sinZ) s += T(x + 6 * k, y + 17 * k, o.txtZ ?? Z, { fs: G.movil ? 11 : 15, w: 600, c: o.zc || C.zc, sys: true });
        s += T(x + CS / 2, y + (o.simY || 48) * k, EL[Z - 1].s, { fs: (o.simFs || 28) * (G.movil ? 0.62 : 1), w: 700, a: 'middle', c: o.simC || C.sym });
    }
    if (o.extra) s += o.extra(x, y, CS);
    return s + `</g>`;
}
function huecoF(f, txt, dim) {
    const g = 3; if (!visible(g)) return '';
    const x = cx(g), y = cy(f), CS = G.CS, col = colTema(FAM[f === 6 ? 'lan' : 'act'][1]);
    return `<g class="btn-lienzo hueco-f" data-accion="lan" role="button" tabindex="0" aria-label="${f === 6 ? i18n.t('Lantánidos, del 57 al 71') : i18n.t('Actínidos, del 89 al 103')}"${dim ? ` opacity="${dim}"` : ''}><rect x="${x}" y="${y}" width="${CS}" height="${CS}" rx="9" fill="${hexA(col, .06)}" stroke="${col}" stroke-width="1.8" stroke-dasharray="4 4"/>` +
        T(x + CS / 2, y + CS * .6, txt, { fs: G.movil ? 11 : 15, w: 600, a: 'middle', c: col, sys: true }) + `</g>`;
}
// Pastillas tocables de grupo (arriba) y de periodo (izquierda)
function pastillas(gSel, pSel, late) {
    let s = ''; const CS = G.CS, h = G.movil ? 20 : 25, w = G.movil ? 20 : 27, fs = G.movil ? 13 : 16;
    for (let g = G.g0; g <= G.g1; g++) {
        const x = cx(g), on = g === gSel;
        s += `<g class="btn-lienzo pastilla${late && !on ? ' late' : ''}" data-accion="grupo:${g}" role="button" tabindex="0" aria-label="${i18n.t('Grupo {0}', { 0: g })}" aria-pressed="${on}"><rect x="${x}" y="${G.Y0 - h - 9}" width="${CS}" height="${h + 9}" fill="transparent"/><rect x="${x + 3}" y="${G.Y0 - h - 7}" width="${CS - 6}" height="${h}" rx="${h / 2}" fill="${on ? C.cam : C.pastBg}" stroke="${on ? C.ink : C.pastEdge}" stroke-width="${on ? 2 : 1.4}"/>` +
            T(x + CS / 2, G.Y0 - 7 - h / 2 + fs * .36, g, { fs, w: 700, a: 'middle', c: on ? (C.fondo === 'claro' ? '#fff' : C.ink) : C.pastTxt }) + `</g>`;
    }
    for (let p = 1; p <= 7; p++) {
        const y = cy(p), on = p === pSel;
        s += `<g class="btn-lienzo pastilla${late && !on ? ' late' : ''}" data-accion="periodo:${p}" role="button" tabindex="0" aria-label="${i18n.t('Periodo {0}', { 0: p })}" aria-pressed="${on}"><rect x="${G.X0 - w - 9}" y="${y}" width="${w + 9}" height="${CS}" fill="transparent"/><rect x="${G.X0 - w - 9}" y="${y + 3}" width="${w}" height="${CS - 6}" rx="${w / 2}" fill="${on ? C.cam : C.pastBg}" stroke="${on ? C.ink : C.pastEdge}" stroke-width="${on ? 2 : 1.4}"/>` +
            T(G.X0 - 9 - w / 2, y + CS / 2 + fs * .36, p, { fs, w: 700, a: 'middle', c: on ? (C.fondo === 'claro' ? '#fff' : C.ink) : C.pastTxt }) + `</g>`;
    }
    return s;
}
// Escalera entre metales y no metales (tocable)
function escalera(dim) {
    const pts = [[12, 1], [12, 2], [13, 2], [13, 4], [14, 4], [14, 5], [16, 5], [16, 7]].map(([c, r]) => `${G.X0 + (c - G.g0 + 1) * G.P - 2.5},${G.Y0 + r * G.P - 2.5}`).join(' ');
    const col = C.esc;
    return `<g class="btn-lienzo" data-accion="escalera" role="button" tabindex="0" aria-label="${i18n.t('Frontera entre metales y no metales')}"><polyline points="${pts}" fill="none" stroke="transparent" stroke-width="18"/>` +
        (C.fondo === 'oscuro' ? `<polyline points="${pts}" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round" opacity="${dim ? .3 : .8}"/>` : '') +
        `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="3.6" stroke-linejoin="round" opacity="${dim ? .35 : 1}"/></g>`;
}

// ── Sitio de las tarjetas (regla de la mesa) ──
const ZONA = {
    grande: () => ({ x: cx(3) + 3, y: G.Y0 - 4, w: 10 * G.P - 11, h: 5 * G.P + 4 }),       // columnas 3-12, filas 1-5
    hueco: () => ({ x: cx(3) + 3, y: G.Y0 - 4, w: 10 * G.P - 11, h: 3 * G.P - 6 }),            // el hueco de arriba (filas 1-3)
    ancha: () => ({ x: cx(1) - 4, y: G.Y0 - 4, w: 17 * G.P + G.CS + 8, h: 3 * G.P - 4 }),     // filas 1-3, de lado a lado
    abajo: () => ({ x: cx(1) - 4, y: cy(4) - 6, w: 18 * G.P - 2, h: 4 * G.P + 2 }),            // filas 4-7
};
function zonaFicha(Z) {
    const [f, g] = pos(Z), w = 9 * GD.P + GD.CS + 8, h = 5 * GD.P + 4;
    if (f >= 6) return { x: cx(3) + 3, y: GD.Y0 - 4, w: 10 * GD.P - 11, h };                                    // filas 6-10: arriba
    if (g <= 8) return { x: 1330 - w - 28, y: GD.Y0 - 4, w, h };                                 // a la derecha
    if (g >= 11) return { x: cx(1) - 4, y: GD.Y0 - 4, w, h };                                    // a la izquierda
    if (f === 4) return { x: cx(1) - 4, y: cy(5) - 6, w, h };                                    // Co, Ni: debajo
    return { x: cx(1) - 4, y: cy(6) - 6, w, h: 680 - (cy(6) - 6) - 6, compacta: true };            // Rh, Pd: debajo, compacta
}

// ── Tarjeta de explicación: título-pregunta, dibujo, frases, excepción y puerta ──
function tarjetaExplica(r, col, tit, cuerpo) {
    let s = `<g class="tarjeta-expl">`;
    if (C.fondo === 'oscuro' && C.sombra) s += `<rect x="${r.x - 14}" y="${r.y - 14}" width="${r.w + 28}" height="${r.h + 28}" rx="30" fill="${col}" opacity=".10" filter="url(#difu)"/>`;
    s += card(r.x, r.y, r.w, r.h, 22, C.card, colTema(col));
    s += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="transparent" data-accion="nada"/>`;
    const fsT = G.movil ? 19 : (T_w(tit, 26) > r.w - 110 ? 22 : 26);
    const tl = G.movil ? partir(tit, r.w - 70, fsT, false) : [tit];
    tl.forEach((l, i) => s += T(r.x + 22, r.y + 38 + i * (fsT + 4), l, { fs: fsT, w: 700 }));
    const ly = r.y + 38 + (tl.length - 1) * (fsT + 4) + 14;
    s += `<rect x="${r.x + 22}" y="${ly}" width="${r.w - 44}" height="1.6" fill="${colTema(col)}" opacity=".55"/>`;
    s += boton(r.x + r.w - 52, r.y + 12, 36, 36, '✕', C.txt, false, 17, 'cerrar', i18n.t("Cerrar la explicación"));
    return s + cuerpo(ly + 10) + `</g>`;
}
// Frases con viñeta: la primera parte en negrita y debajo el resto. Cada frase ocupa lo que necesita
// (como mínimo «paso»); frases.fin guarda dónde acaba la última, para colocar debajo la puerta.
function frases(x, y, w, L, col, fs1 = 19, fs2 = 18.5, paso = 52) {
    let s = '', yy = y; const lh = Math.round(fs2 * 1.15);
    L.forEach(([a, b]) => {
        const la = partir(a, w - 24, fs1, false), lb = partir(b, w - 24, fs2);
        s += `<circle cx="${x + 6}" cy="${yy - 7}" r="5" fill="${colTema(col)}"/>`;
        la.forEach((l, j) => s += T(x + 20, yy + j * (fs1 + 3), l, { fs: fs1, w: 600 }));
        const y2 = yy + (la.length - 1) * (fs1 + 3) + (paso ? 24 : 21);
        lb.forEach((l, j) => s += T(x + 20, y2 + j * lh, l, { fs: fs2, c: C.claro, sys: true }));
        const sep = paso ? 30 : 25; yy = Math.max(yy + paso, y2 + (lb.length - 1) * lh + sep);
    });
    frases.fin = yy - (paso ? 30 : 25) + 12;
    return s;
}
function recuadroExc(x, y, w, html) {
    // Empieza por la respuesta (mesa): la parte en negrita y, si no cabe, el resto en una segunda línea
    const m = html.match(/^(<tspan[^>]*>[^<]*<\/tspan>)\s*(.*)$/); const neg = m ? m[1].replace(/fill="EXC"/g, `fill="${C.exc}"`) : '', resto = m ? m[2] : html;
    const ancho1 = w - 28 - T_wSys(neg.replace(/<[^>]+>/g, ''), 16) - 8;
    const pal = resto.split(' '); let l1 = ''; while (pal.length && T_wSys(l1 + ' ' + pal[0], 16) < ancho1) l1 += (l1 ? ' ' : '') + pal.shift();
    const l2 = pal.join(' '), h = l2 ? 58 : 40, y0 = l2 ? y - 22 : y - 6;
    return `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="12" fill="${hexA(C.exc, .12)}" stroke="${C.exc}" stroke-width="1.6"/>` + T(x + 14, y0 + 26, `${neg} ${l1}`, { fs: 16, w: 500, sys: true }) + (l2 ? T(x + 14, y0 + 47, l2, { fs: 16, w: 500, sys: true }) : '');
}
const puertaAcc = (ruta) => ruta[0] === '#' ? ruta.slice(1).replace('=', ':') : 'ir:' + ruta;

// Átomos de un grupo a escala relativa (Clementi), filas 2 a 6
function atomosGrupo(g, x0, y0, paso, rmax, k) {
    let s = ''; const zs = [2, 3, 4, 5, 6].map(p => zEn(p, g));
    const rr = zs.map(z => RADIO[z - 1] || 0), mx = Math.max(...rr);
    zs.forEach((z, i) => {
        const R = Math.max(10, rmax * rr[i] / mx), xx = x0 + i * paso, n = i + 2;
        s += atomo(xx, y0, n, R, g === 18 && false ? 2 : k);
        s += T(xx, y0 + rmax + 34, EL[z - 1].s, { fs: 22, w: 700, a: 'middle' });
        const conf = g <= 2 ? `${n}s${sup(g)}` : `${n}s${sup(2)}${n}p${sup(k - 2)}`;
        s += T(xx, y0 + rmax + 56, conf, { fs: g <= 2 ? 17 : 15, w: 600, a: 'middle', c: nivCol(n) });
    });
    return s;
}

// ── Grupo tocado ──
// Sello honesto de cuánto se parecen los elementos del grupo
const SELLO_G = { mucho: [i18n.t("SE PARECEN MUCHO"), '#3ddc97'], algo: [i18n.t("SE PARECEN ALGO"), '#ffc46b'], poco: [i18n.t("SE PARECEN POCO"), '#ff8a7a'] };
function selloGrupo(x, y, clave) {
    const [t, c] = SELLO_G[clave], w = T_w(t, 15) + 30;
    return `<rect x="${x}" y="${y}" width="${w}" height="30" rx="8" fill="${hexA(c, .16)}" stroke="${colTema(c)}" stroke-width="2.2" transform="rotate(-2 ${x + w / 2} ${y + 15})"/>` + T(x + w / 2, y + 21, t, { fs: 15, w: 700, a: 'middle', c: colTema(c), ls: .8 });
}
// La prueba de lo común: la misma fórmula en todo el grupo
function filaFormulas(x, y, w, d, col, fs = 17) {
    const regla = d.form.includes('He') ? i18n.t("{0} → átomos sueltos, casi sin compuestos:", { 0: d.ne }) : i18n.t("{0} → la misma fórmula:", { 0: d.ne });
    let s = ''; const lr = partir(regla, w, 15.5); lr.forEach((l, i) => s += T(x, y + i * 19, l, { fs: 15.5, c: C.mut, sys: true })); y += (lr.length - 1) * 19;
    s += `<rect x="${x - 2}" y="${y + 10}" width="${w}" height="38" rx="10" fill="${hexA(col, .16)}" stroke="${colTema(col)}" stroke-width="1.6"/>`;
    const f = T_wSys(d.form, fs) > w - 24 ? fs - 2 : fs;
    filaFormulas.fin = y + 48;
    return s + T(x + w / 2 - 2, y + 35, d.form, { fs: f, w: 700, a: 'middle', sys: true });
}
function explicacionGrupo(g) {
    const d = GRUPOS[g];
    if (!d) return explicacionTransicion(g);
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 620 } : ZONA.grande(); const col = g <= 2 ? (g === 1 ? FAM.alc[1] : FAM.alt[1]) : FAM[fam(zEn(3, g))][1];
    return tarjetaExplica(r, col, d.t, (y) => {
        let s = '';
        if (!G.movil) {
            const base = y + 72; s += atomosGrupo(g, r.x + 52, base, 66, 29, d.k);
            s += flecha(r.x + 26, y + 176, r.x + 350, y + 176, colTema(col), 2.4, 10) + T(r.x + 188, y + 199, i18n.t("al bajar, una capa más {0}", { 0: d.baja }), { fs: 16, a: 'middle', c: C.mut, sys: true });
            const tx = r.x + 372, tw = r.w - 372 - 20;
            s += selloGrupo(tx, y + 6, d.sello);
            const lt = partir(d.tit, tw, 18.5).slice(0, 3); lt.forEach((l, i) => s += T(tx, y + 64 + i * 23, l, { fs: 18.5, w: 600, sys: true }));
            s += filaFormulas(tx, y + 64 + lt.length * 23 + 8, tw, d, col);
            const ey = r.y + r.h - 46;
            if (d.exc) s += recuadroExc(r.x + 20, ey, r.w - 232, d.exc);
            else if (d.fr) s += T(r.x + 22, ey + 20, d.fr, { fs: 16, c: C.mut, sys: true });
            if (d.puerta) s += boton(r.x + r.w - 196, ey - 6, 176, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        } else {
            s += atomosGrupoMovil(g, y, d.k);
            s += T(185, y + 138, i18n.t("al bajar, una capa más {0}", { 0: d.baja }), { fs: 15, a: 'middle', c: C.mut, sys: true });
            s += selloGrupo(18, y + 158, d.sello);
            let yy = y + 222; partir(d.tit, 334, 17).forEach((l) => { s += T(18, yy, l, { fs: 17, w: 600, sys: true }); yy += 22; });
            s += filaFormulas(18, yy + 14, 334, d, col, 16); yy = filaFormulas.fin + 26;
            if (d.exc) { const le = partir(d.exc.replace(/<[^>]+>/g, ''), r.w - 40, 15); le.forEach((l, i) => s += T(r.x + 20, yy + i * 19, l, { fs: 15, c: C.exc, sys: true })); yy += le.length * 19 + 8; }
            if (d.puerta) s += boton(r.x + 18, yy, 200, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        }
        return s;
    });
}
// Grupos 3 a 12: se parecen todos, de lado y de arriba abajo. Tarjeta a lo ancho sobre las filas 1-3
function explicacionTransicion(g) {
    const d = TRANSICION, e = GRUPOS_D[g], col = FAM.tra[1];
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 600 } : ZONA.ancha();
    let s = tarjetaExplica(r, col, d.t, (y) => {
        let s = '';
        // dos vecinos: Fe y Co; cambia la penúltima capa, la última sigue con 2
        const dib = (x0, yA, R, paso) => [26, 27].map((z, i) => {
            const xx = x0 + i * paso, nv = EL[z - 1].nv;
            return atomoNiveles(xx, yA, z, R, true) + T(xx, yA + R + 26, EL[z - 1].s, { fs: 20, w: 700, a: 'middle' }) +
                T(xx, yA + R + 46, nv.map((n, j) => j === 2 ? `<tspan fill="${C.cam}" font-weight="700">${n}</tspan>` : n).join(', '), { fs: 15, w: 600, a: 'middle', c: C.mut, sys: true });
        }).join('') + flecha(x0 + R + 8, yA, x0 + paso - R - 8, yA, colTema(col), 2.2, 9);
        if (!G.movil) {
            s += dib(r.x + 80, y + 44, 40, 170);
            const mx = r.x + 340, mw = 440;
            let yy = y + 22; partir(d.porque, mw, 16.5).forEach(l => { s += T(mx, yy, l, { fs: 16.5, c: C.claro, sys: true }); yy += 21; });
            const lc = partir(e.col, mw - 24, 16);
            s += `<rect x="${mx - 4}" y="${yy - 2}" width="${mw + 8}" height="${lc.length * 20 + 16}" rx="10" fill="${hexA(col, .16)}" stroke="${colTema(col)}" stroke-width="1.6"/>`;
            lc.forEach((l, i) => s += T(mx + 8, yy + 20 + i * 20, l, { fs: 16, w: i === 0 ? 600 : 500, sys: true }));
            const rx = r.x + 820; s += T(rx, y + 16, i18n.t("Lo que tienen en común:"), { fs: 16, w: 700, c: colTema(col), sys: true });
            d.comun.forEach((t, i) => s += `<circle cx="${rx + 5}" cy="${y + 34 + i * 21}" r="4" fill="${colTema(col)}"/>` + T(rx + 16, y + 39 + i * 21, t, { fs: 16, c: C.claro, sys: true }));
            s += boton(r.x + r.w - 280, r.y + 12, 210, 36, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        } else {
            s += dib(95, y + 64, 40, 180);
            let yy = y + 186; partir(d.porque, 334, 16).forEach(l => { s += T(18, yy, l, { fs: 16, c: C.claro, sys: true }); yy += 20; });
            yy += 14; s += T(18, yy, i18n.t("Lo que tienen en común:"), { fs: 16, w: 700, c: colTema(col), sys: true }); yy += 6;
            d.comun.forEach((t) => { yy += 21; s += `<circle cx="23" cy="${yy - 5}" r="4" fill="${colTema(col)}"/>` + T(34, yy, t, { fs: 15.5, c: C.claro, sys: true }); });
            yy += 18; const lc = partir(e.col, 310, 15.5);
            s += `<rect x="16" y="${yy}" width="338" height="${lc.length * 20 + 16}" rx="10" fill="${hexA(col, .16)}" stroke="${colTema(col)}" stroke-width="1.6"/>`;
            lc.forEach((l, i) => s += T(28, yy + 22 + i * 20, l, { fs: 15.5, w: i === 0 ? 600 : 500, sys: true }));
            yy += lc.length * 20 + 30; s += boton(18, yy, 200, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        }
        return s;
    });
    return s;
}
function atomosGrupoMovil(g, y, k) {
    let s = ''; const zs = [2, 3, 4, 5, 6].map(p => zEn(p, g)), rr = zs.map(z => RADIO[z - 1]), mx = Math.max(...rr);
    zs.forEach((z, i) => { const R = Math.max(9, 26 * rr[i] / mx), xx = 40 + i * 72; s += atomo(xx, y + 54, i + 2, R, k, { re: 4 }) + T(xx, y + 112, EL[z - 1].s, { fs: 18, w: 700, a: 'middle' }); });
    return s;
}

// ── Periodo tocado: periodos 1-3, tarjeta sobre las filas 4-7; periodos 4-7, a lo ancho sobre las filas 1-3 ──
// Cuerpo de tarjeta baja: dibujo a la izquierda, frases partidas a su ancho y puerta (abajo a la izquierda o a la derecha)
function cuerpoLateral(r, y, L, puerta, dib, puertaDer) {
    let s = dib; const tx = r.x + 216, tw = r.x + r.w - 22 - tx, fondo = r.y + r.h - 16;
    let fs = 16.5, lh = 22; const trozos = (f) => L.map(([a, b]) => partir(`${a} ${b}`, puertaDer ? tw - 10 : tw, f, true));
    let ls = trozos(fs); const alto = (k, h) => ls.reduce((t, x) => t + x.length * h, 0) + (ls.length - 1) * k;
    if (y + 22 + alto(6, lh) - lh > fondo) { fs = 15.5; lh = 19; ls = trozos(fs); }
    let yy = y + 22;
    ls.forEach((x, i) => {
        const a = L[i][0];
        x.forEach((l, j) => { const t = j === 0 && l.startsWith(a) ? `<tspan font-weight="700" fill="${C.txt}">${esc(a)}</tspan>${esc(l.slice(a.length))}` : esc(l); s += T(tx, yy, t, { fs, c: C.claro, sys: true }); yy += lh; });
        yy += 6;
    });
    if (puerta) {
        const w = T_w(puerta[0], 15) + 34;
        s += puertaDer ? boton(r.x + r.w - w - 20, r.y + r.h - 52, w, 38, puerta[0], C.cyan, false, 15, puertaAcc(puerta[1]))
            : boton(r.x + 20, r.y + r.h - 52, Math.min(w, 190), 38, puerta[0], C.cyan, false, w > 190 ? 14 : 15, puertaAcc(puerta[1]));
    }
    return s;
}
function explicacionPeriodo(p) {
    const d = PERIODOS(p), col = '#7fb2e6', cP = colTema(col);
    const ab = ZONA.abajo(), an = ZONA.ancha(), yb = (f) => cy(f) - 6;
    const r = G.movil ? { x: 0, y: 0, w: 370, h: p <= 3 ? 560 : p <= 5 ? 600 : 700 } : p <= 3 ? { x: ab.x, y: ab.y, w: ab.w, h: 236 }
        : p <= 5 ? { x: an.x, y: yb(p + 1), w: an.w, h: Math.min(300, 674 - yb(p + 1)) } : { x: an.x, y: an.y, w: an.w, h: 5 * G.P - 4 };
    const nums = (z, iR) => capasMoeller(z).map((n, i) => i === iR ? `<tspan font-weight="800" fill="${nivCol(i + 1)}">${n}</tspan>` : n).join(', ');
    // tramos de los periodos 4-7: [Z, capa que crece (índice), rótulo, bloque]
    const tramos = () => { const t = [[zEn(p, 1), -1, i18n.t("crece la de fuera"), 's'], [zEn(p, 12), -2, i18n.t("crece una de dentro"), 'd'], [zEn(p, 18), -1, i18n.t("crece otra vez la de fuera"), 'p']];
        if (p >= 6) t.push([p === 6 ? 70 : 102, -3, i18n.t("crece otra capa, aún más de dentro"), 'f']); return t.map(([z, k, l, b]) => [z, capasMoeller(z).length + k, l, b]); };
    return tarjetaExplica(r, col, d.t, (y) => {
        let s = '';
        if (G.movil) {
            s += T(18, y + 30, d.resp, { fs: T_w(d.resp, 21) > 334 ? 19 : 21, w: 700, c: cP });
            let yy = y + 58; s += T(18, yy, d.l2, { fs: 16, c: C.claro, sys: true }); yy += 24;
            if (d.l3) partir(d.l3, 334, 16).forEach(l => { s += T(18, yy, l, { fs: 16, c: C.claro, sys: true }); yy += 21; });
            if (d.exc) { s += T(18, yy, d.exc, { fs: 15, c: C.exc, sys: true }); yy += 22; }
            yy += 14;
            if (p <= 3) {
                const zs = []; for (let g = 1; g <= 18; g++) { const z = zEn(p, g); if (z) zs.push(z); }
                zs.forEach((z, i) => { const xx = 50 + (i % 4) * 90, ya = yy + 32 + Math.floor(i / 4) * 112, n = capasMoeller(z).length;
                    s += atomoCapas(xx, ya, z, 28, n - 1) + T(xx, ya + 50, EL[z - 1].s, { fs: 17, w: 700, a: 'middle' }) + T(xx, ya + 70, nums(z, n - 1), { fs: 16, a: 'middle', c: C.claro, sys: true }); });
                yy += 32 + Math.ceil(zs.length / 4) * 112 - 20;
            } else {
                tramos().forEach(([z, iR, l, b]) => { const ya = yy + 34, ls = partir(l + (S.bloques ? ` · bloque ${b}` : ''), 250, 16);
                    s += atomoCapas(44, ya, z, 30, iR) + T(92, ya - 12, `${EL[z - 1].s} · ${nums(z, iR)}`, { fs: 16, w: 600, sys: true });
                    ls.forEach((t, j) => s += T(92, ya + 10 + j * 20, t, { fs: 16, c: nivCol(iR + 1), w: 600, sys: true }));
                    s += T(92, ya + 10 + ls.length * 20, b === 'f' ? i18n.t("fila de abajo ({0})", { 0: p === 6 ? '57–71' : '89–103' }) : i18n.t('grupos {0}', { 0: { s: '1-2', d: '3-12', p: '13-18' }[b] }), { fs: 15, c: C.mut, sys: true });
                    yy += 64 + ls.length * 20; });
                yy -= 10;
            }
            s += T(352, yy + 8, i18n.t("Dibujo no a escala"), { fs: 15, a: 'end', c: C.mut, sys: true });
            s += boton(18, Math.max(yy + 26, r.h - 58), 220, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
            return s;
        }
        const puerta = boton(r.x + r.w - 72 - 222, r.y + 10, 222, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        if (p <= 3) {
            // cada átomo debajo de su casilla; el texto, en el hueco del centro
            for (let g = 1; g <= 18; g++) { const z = zEn(p, g); if (!z) continue; const xx = cx(g) + G.CS / 2, n = capasMoeller(z).length;
                s += atomoCapas(xx, y + 44, z, 28, n - 1) + T(xx, y + 100, EL[z - 1].s, { fs: 19, w: 700, a: 'middle' }) + T(xx, y + 122, nums(z, n - 1), { fs: 16, a: 'middle', c: C.claro, sys: true }); }
            const tx = p === 1 ? cx(2) + 10 : cx(3) + 14, tw = (p === 1 ? cx(17) + G.CS : cx(12) + G.CS) - tx;
            s += T(tx, y + 40, d.resp, { fs: T_w(d.resp, 28) > tw ? 24 : 28, w: 700, c: cP });
            s += T(tx, y + 76, d.l2, { fs: 19, c: C.claro, sys: true });
            s += T(tx, y + 150, i18n.t("Dibujo no a escala"), { fs: 16, c: C.mut, sys: true });
        } else {
            // texto arriba, a lo ancho; debajo, un átomo sobre cada tramo (y el de la fila de abajo en 6-7)
            const tx = r.x + 22, tw = r.w - 44;
            s += T(tx, y + 30, d.resp, { fs: 26, w: 700, c: cP });
            s += T(tx, y + 60, d.l2, { fs: 18, c: C.claro, sys: true });
            partir(d.l3, tw, 18).slice(0, 1).forEach(l => s += T(tx, y + 88, l, { fs: 18, c: C.claro, sys: true }));
            if (d.exc) s += T(r.x + r.w - 22, y + 60, d.exc, { fs: 16, a: 'end', c: C.exc, sys: true });
            s += T(r.x + r.w - 22, y + 30, i18n.t("Dibujo no a escala"), { fs: 15, a: 'end', c: C.mut, sys: true });
            const ay = y + 126, tr = tramos();
            const pos = { s: [r.x + 22 + 32, 'start'], d: [p >= 6 ? cx(6) + 30 : (cx(3) + cx(12) + G.CS) / 2, 'middle'], f: [cx(10) + 50, 'middle'], p: [(cx(13) + cx(18) + G.CS) / 2, 'middle'] };
            tr.forEach(([z, iR, l, b]) => {
                const [xx, al] = pos[b], lx = al === 'start' ? r.x + 22 : xx;
                s += atomoCapas(xx, ay, z, b === 'f' ? 24 : 28, iR);
                const et = [[EL[z - 1].s + ' · ' + nums(z, iR), C.txt, 700], ...partir(l, 230, 16).map(t => [t, nivCol(iR + 1), 600]),
                    [b === 'f' ? i18n.t("en la fila de abajo ({0})", { 0: p === 6 ? '57–71' : '89–103' }) : i18n.t('grupos {0}', { 0: { s: '1-2', d: '3-12', p: '13-18' }[b] }) + (S.bloques ? i18n.t(' · bloque {0}', { 0: b }) : ''), C.mut, 500]];
                if (b === 'f' && S.bloques) et[et.length - 1][0] += i18n.t(' · bloque {0}', { 0: 'f' });
                et.forEach(([t, c, w], i) => s += T(lx, ay + 46 + i * 19, t, { fs: 16, w, a: al, c, sys: i > 0 }));
            });
        }
        return s + puerta;
    });
}
const f6 = (p) => p === 6 ? 6 : 7;   // fila del hueco 57–71 / 89–103
// Átomo de Moeller con sus capas como coronas; la que crece, resaltada y con su número
function atomoCapas(x, y, z, R, iR) {
    const cp = capasMoeller(z), n = cp.length; let s = '';
    for (let i = n; i >= 1; i--) {
        const r = R * (0.25 + 0.75 * i / n), c = nivCol(i), on = i - 1 === iR;
        s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${hexA(NIV[i], on ? .14 : .04)}" stroke="${c}" stroke-width="${on ? 7 : 5}" stroke-opacity="${on ? .35 : .12}" filter="url(#suave)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${on ? 2.6 : 1.4}" opacity="${on ? 1 : .35}"/>`;
    }
    return s + `<circle cx="${x}" cy="${y}" r="${Math.max(3, R * .1)}" fill="url(#nucleo)" stroke="${C.ink}" stroke-width="1"/>`;
}
// Átomo con todos sus niveles como coronas difusas (corte plano)
function atomoNiveles(x, y, z, R, sinNum) {
    const nv = EL[z - 1].nv, n = nv.length; let s = '';
    for (let i = n; i >= 1; i--) {
        const r = R * (0.25 + 0.75 * i / n), c = nivCol(i);
        s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${hexA(NIV[i], .07)}" stroke="${c}" stroke-width="7" stroke-opacity=".25" filter="url(#suave)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2" opacity=".5"/>`;
        if (!sinNum) s += T(x + r * .72 + 2, y - r * .72 + 4, nv[i - 1], { fs: 13, w: 700, a: 'middle', c, sys: true });
    }
    return s + `<circle cx="${x}" cy="${y}" r="5" fill="url(#nucleo)" stroke="${C.ink}" stroke-width="1.2"/>`;
}

// Bloques y escalera: tarjeta en el hueco; lantánidos: a lo ancho sobre las filas 1-3
function explicacionSimple(clave) {
    const d = EXPL[clave], col = clave === 'bloques' ? '#79b6ff' : clave === 'lan' ? '#c9a3ff' : '#fff3c4';
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 470 } : clave === 'lan' ? ZONA.ancha() : ZONA.hueco();
    return tarjetaExplica(r, col, d.t, (y) => {
        let s = '';
        if (!G.movil) {
            let dib = '';
            if (clave === 'bloques') ['s', 'p', 'd', 'f'].forEach((b, i) => dib += `<rect x="${r.x + 22 + i * 46}" y="${y + 12}" width="40" height="40" rx="9" fill="${hexA(BL[b], .35)}" stroke="${blCol(b)}" stroke-width="2"/>` + T(r.x + 42 + i * 46, y + 41, b, { fs: 24, w: 700, a: 'middle', c: blCol(b) }));
            else if (clave === 'escalera') dib = `<path d="M${r.x + 40} ${y + 8}h34v24h34v24h34" fill="none" stroke="${C.esc}" stroke-width="4" stroke-linejoin="round"/>` + T(r.x + 26, y + 64, i18n.t('metales'), { fs: 15, w: 600, c: colTema('#7fb2e6'), sys: true }) + T(r.x + 104, y + 20, i18n.t("no metales"), { fs: 15, w: 600, c: colTema('#e0b800'), sys: true });
            else dib = `<rect x="${r.x + 24}" y="${y + 8}" width="150" height="24" rx="6" fill="${hexA(FAM.lan[1], .4)}" stroke="${colTema(FAM.lan[1])}" stroke-width="1.6"/><rect x="${r.x + 24}" y="${y + 38}" width="150" height="24" rx="6" fill="${hexA(FAM.act[1], .4)}" stroke="${colTema(FAM.act[1])}" stroke-width="1.6"/>` + T(r.x + 99, y + 26, '57–71', { fs: 15, w: 700, a: 'middle', sys: true }) + T(r.x + 99, y + 56, '89–103', { fs: 15, w: 700, a: 'middle', sys: true }) + T(r.x + 24, y + 84, i18n.t('15 + 15 casillas'), { fs: 15, c: C.mut, sys: true });
            s += cuerpoLateral(r, y, d.L, d.puerta, dib, clave === 'lan');
        } else {
            s += frases(18, y + 30, 334, d.L, col, 17, 16, 50);
            if (d.puerta) s += boton(18, frases.fin + 6, 200, 40, d.puerta[0], C.cyan, false, 15, puertaAcc(d.puerta[1]));
        }
        return s;
    });
}

// ── La ficha de un elemento ──
// dato: z · masa · simbolo · niveles · estado · desc · uso · hhe
function textoEstado(Z, T0 = 25, sinHervir) {
    const e = EL[Z - 1];
    if (SINMEDIR.includes(Z)) return Z >= 100 ? i18n.t("Nunca se ha podido medir: solo se han hecho unos pocos átomos.") : i18n.t("Nunca se ha visto una muestra que se pueda fundir: se deshace demasiado deprisa.");
    const est = { s: i18n.t("Sólido"), l: i18n.t("Líquido"), g: i18n.t("Gas") }[estadoEn(Z, T0)];
    if (Z === 2) return i18n.t("{0} a {1} °C · no se solidifica a 1 atm ni en el cero absoluto · hierve a {2} °C", { 0: est, 1: T0, 2: fmtT(e.e) });
    if (e.sub) return i18n.t("{0} a {1} °C · a 1 atm no funde: pasa a gas a {2} °C (sublima)", { 0: est, 1: T0, 2: fmtT(e.e) });
    return i18n.t('{0} a {1} °C · funde a {2} °C', { 0: est, 1: T0, 2: fmtT(e.f) }) + (e.e != null && !sinHervir ? i18n.t(' y hierve a {0} °C', { 0: fmtT(e.e) }) : '');
}
function textoDesc(Z) {
    const e = EL[Z - 1];
    if (e.a == null) return i18n.t("Conocido desde la Antigüedad");
    return i18n.t(Z >= 93 ? 'Obtenido en {0} por {1}, en {2}' : 'Descubierto o aislado en {0} por {1}, en {2}', { 0: e.a, 1: i18n.t(e.q), 2: i18n.t(e.d) });
}
function textoDescCorto(Z) { const e = EL[Z - 1]; return e.a == null ? i18n.t("Conocido desde la Antigüedad") : i18n.t(Z >= 93 ? 'Obtenido en {0} · {1}' : 'Descubierto en {0} · {1}', { 0: e.a, 1: i18n.t(e.q) }); }
function explicacionDato(Z, dato) {
    const e = EL[Z - 1], s = e.s;
    switch (dato) {
        case 'masa': {
            const radio = typeof e.m === 'string';
            return { t: radio ? i18n.t("¿Qué es {0}? No tiene isótopos estables", { 0: e.m }) : i18n.t("¿Qué es {0}? La masa media de sus átomos", { 0: masaTxt(Z) }), dib: 'iso',
                L: radio ? [i18n.t("Es el número másico de su isótopo más duradero."), i18n.t("Sus átomos se deshacen con el tiempo (es radiactivo).")] :
                    [(e.iso && e.iso.length > 1) ? i18n.t("Sus átomos no pesan igual: tiene {0} isótopos naturales.", { 0: e.iso.length }) : i18n.t("Casi todos sus átomos son del mismo isótopo."), i18n.t("Es la media según lo abundante que es cada uno, en u."), i18n.t("Una u es más o menos la masa de un protón.")] };
        }
        case 'simbolo': return { t: i18n.t("¿Por qué «{0}»?", { 0: s }), dib: 'sim', L: [textoSimbolo(Z), i18n.t("El símbolo es igual en todos los idiomas:"), i18n.t('en inglés, {0}; en euskera, {1}.', { 0: e.n[LI === 1 ? 0 : 1], 1: e.n[LI === 3 ? 0 : 3] })] };
        case 'niveles': { const cp = capasMoeller(Z), n = cp.length; return { t: i18n.t("¿Por qué está en el periodo {0}?", { 0: n }), dib: 'niv', L: [i18n.t(n === 1 ? 'Tiene electrones en {0} capa.' : 'Tiene electrones en {0} capas.', { 0: n }), i18n.t("El periodo es la última capa con electrones.")] }; }
        case 'estado': {
            const tE = textoEstado(Z, 25, true).split(' · '), L = [tE.length > 1 ? `${tE[0]}; ${tE[1]}.` : tE[0]];
            if (tE.length > 1 && (Z === 2 || e.sub)) { L[0] = tE[0] + '.'; L.push(tE[1][0].toUpperCase() + tE[1].slice(1) + '.'); }
            if (Z === 55) L.push(i18n.t("Nunca se coge con la mano: arde con la humedad de la piel."));
            else if (Z === 31) L.push(i18n.t("Funde con el calor de la mano (30 °C)."));
            else if (Z === 80) L.push(i18n.t("El único metal líquido a 25 °C."));
            return { t: i18n.t("¿Sólido, líquido o gas?"), dib: 'est', L };
        }
        case 'desc': return { t: e.a == null ? i18n.t("¿Quién lo descubrió? Nadie sabe") : i18n.t(e.a < 1500 ? '¿Quién lo descubrió? Hacia {0}' : '¿Quién lo descubrió? {0}', { 0: e.a }), dib: 'desc', L: [e.a == null ? i18n.t("Se usaba mucho antes de saber que era un elemento.") : i18n.t('{0}, en {1}.', { 0: i18n.t(e.q), 1: i18n.t(e.d) }), ...(e.nd ? [i18n.t(e.nd)] : [])] };
        case 'uso': {
            const parte = Object.entries(MOVIL).find(([k, v]) => v.includes(Z));
            const L = [];
            if (parte) L.push(i18n.t("En tu móvil: {0}.", { 0: i18n.t(parte[0]) }));
            if (e.r) L.push(i18n.t("Riesgo de suministro: {0} de 10 ({1}).", { 0: fmt(e.r, 1), 1: e.r >= 7.6 ? i18n.t('alto') : e.r >= 5.5 ? i18n.t('medio') : i18n.t('bajo') }));
            L.unshift(i18n.t('Se usa en {0}.', { 0: i18n.t(e.u) }));
            if (L.length === 3 && T_wSys(L[0], 16) > 360) L.shift();
            return { t: i18n.t("¿Para qué sirve?"), dib: 'uso', L };
        }
        case 'hhe': return { t: Z === 1 ? i18n.t("¿Por qué en el grupo 1?") : i18n.t("¿Por qué en el grupo 18?"), dib: 'z', L: Z === 1 ? [i18n.t("Por su electrón, 1s¹, no por sus propiedades:"), i18n.t("es un gas, no un metal."), i18n.t("Algunas tablas lo ponen aparte, en el centro.")] : [i18n.t("Tiene 2 electrones (1s²), como el grupo 2,"), i18n.t("pero su capa está llena, como la de los"), i18n.t("gases nobles: casi no reacciona.")] };
        default: return { t: '', neg: i18n.t("Su número atómico es {0},", { 0: Z }), dib: '', L: [i18n.t(Z === 1 ? 'Su número atómico es {0}, es decir, tiene {0} protón en el núcleo. Si tuviera otro número, sería otro elemento y estaría en otra posición de la tabla periódica.' : 'Su número atómico es {0}, es decir, tiene {0} protones en el núcleo. Si tuviera otro número, sería otro elemento y estaría en otra posición de la tabla periódica.', { 0: Z })] };
    }
}
function ficha(Z, dato, vista) {
    const e = EL[Z - 1], [f, g] = pos(Z), col = FAM[fam(Z)][1], colB = colTema(col);
    const r = G.movil ? { x: 0, y: 0, w: 370, h: 690 } : zonaFicha(Z), cmp = !!r.compacta;
    let s = `<g class="tarjeta-expl ficha">` + card(r.x, r.y, r.w, r.h, 22, C.card, colB) + `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="transparent" data-accion="nada"/>`;
    s += boton(r.x + r.w - 52, r.y + 12, 36, 36, '✕', C.txt, false, 17, 'cerrar', i18n.t("Cerrar la ficha"));
    // casilla gigante
    const bs = cmp ? 132 : G.movil ? 128 : 172, bx = r.x + 24, by = r.y + 24, k = bs / 172;
    s += (C.sombra ? `<rect x="${bx + 4}" y="${by + 6}" width="${bs}" height="${bs}" rx="20" fill="${C.ink}" opacity="${C.sombra + .05}"/>` : '') + `<rect x="${bx}" y="${by}" width="${bs}" height="${bs}" rx="20" fill="${C.base}"/><rect x="${bx}" y="${by}" width="${bs}" height="${bs}" rx="20" fill="${hexA(col, .36)}" stroke="${colB}" stroke-width="2.5"/>` + (C.brillo ? `<rect x="${bx + 6}" y="${by + 6}" width="${bs - 12}" height="${bs * .42}" rx="16" fill="url(#brilloV)"/>` : '');
    const on = (d) => d === dato;
    s += `<g class="btn-lienzo dato" data-accion="dato:z" role="button" tabindex="0" aria-label="${i18n.t('¿Qué es el número atómico {0}?', { 0: Z })}">` + (on('z') ? `<circle cx="${bx + 42 * k}" cy="${by + 29 * k}" r="${33 * k}" fill="none" stroke="${C.cam}" stroke-width="2" opacity=".5"/>` : '') +
        `<rect x="${bx + 10 * k}" y="${by + 10 * k}" width="${64 * k}" height="${38 * k}" rx="${19 * k}" fill="${on('z') ? C.cam : C.panel}" stroke="${on('z') ? C.ink : C.line}" stroke-width="2"/>` + T(bx + 42 * k, by + 37 * k, Z, { fs: 24 * Math.max(k, .8), w: 700, a: 'middle', c: on('z') ? (C.fondo === 'claro' ? '#fff' : C.ink) : C.txt }) + `</g>`;
    s += `<g class="btn-lienzo dato" data-accion="dato:simbolo" role="button" tabindex="0" aria-label="${i18n.t('¿Por qué el símbolo {0}?', { 0: e.s })}">` + (on('simbolo') ? `<rect x="${bx + bs / 2 - 56 * k}" y="${by + 52 * k}" width="${112 * k}" height="${80 * k}" rx="14" fill="none" stroke="${C.cam}" stroke-width="2.4"/>` : '') + T(bx + bs / 2, by + 118 * k, e.s, { fs: 76 * k, w: 700, a: 'middle', c: C.sym }) + `</g>`;
    s += `<g class="btn-lienzo dato" data-accion="dato:masa" role="button" tabindex="0" aria-label="${i18n.t('¿Qué es la masa {0}?', { 0: masaTxt(Z) })}">` + (on('masa') ? `<rect x="${bx + 20}" y="${by + 136 * k}" width="${bs - 40}" height="${30 * k}" rx="10" fill="none" stroke="${C.cam}" stroke-width="2.2"/>` : '') + T(bx + bs / 2, by + 156 * k, masaTxt(Z), { fs: 20 * Math.max(k, .85), w: 600, a: 'middle', c: C.claro2, sys: true }) + `</g>`;
    // debajo de la casilla: periodo, grupo y familia
    const yInf = by + bs + (cmp ? 26 : 30);
    s += T(bx, yInf, f > 7 ? `periodo ${f - 3} · ${f === 9 ? i18n.t("lantánido") : i18n.t("actínido")}` : i18n.t("periodo {0} · grupo {1}", { 0: f, 1: g }), { fs: 16, w: 600, c: colTema('#7fb2e6'), sys: true });
    if (!cmp) s += T(bx, yInf + 22, FAM[fam(Z)][0].toLowerCase(), { fs: 16, w: 700, c: colB, sys: true });
    // nombre y otros idiomas
    const tx = G.movil ? bx + bs + 20 : bx + bs + 28, rw = r.x + r.w - 22 - tx;
    const fsN = T_w(e.n[LI], 38) > rw - 50 ? 30 : 38;
    s += T(tx, r.y + (G.movil ? 52 : cmp ? 50 : 56), e.n[LI], { fs: G.movil ? 26 : fsN, w: 700 });
    const otros = e.n.filter((x, i) => i !== LI).join(' · ');
    partir(otros, (G.movil ? 370 - tx - 18 : rw - 50), 15).slice(0, G.movil ? 4 : cmp ? 0 : 1).forEach((l, i) => s += T(tx, r.y + (G.movil ? 76 : cmp ? 72 : 80) + i * 18, l, { fs: 15, c: C.mut, sys: true }));
    // explicación del dato tocado
    const x2 = G.movil ? 18 : tx, w2 = G.movil ? 334 : rw, ey = G.movil ? by + bs + 70 : r.y + (cmp ? 66 : 94), ex = explicacionDato(Z, dato);
    const conDib = !!ex.dib, xT = x2 + (conDib ? 92 : 16), anchoTxt = w2 - (conDib ? 92 : 16) - 16, lineas = []; ex.L.forEach(l => partir(l, anchoTxt, 16).forEach(t => lineas.push(t)));
    const sinT = !ex.t, lineasV = lineas.slice(0, G.movil ? 6 : sinT ? 4 : cmp ? 2 : 3), lh = cmp ? 19 : 20, cab = sinT ? -6 : (cmp ? 40 : 42);
    const eh = sinT ? 22 + lineasV.length * lh : G.movil ? Math.max(conDib ? 100 : 30, cab + 2 + lineasV.length * 20) : (sinT ? 22 + lineasV.length * lh : Math.max(conDib ? (cmp ? 84 : 92) : 0, cab + lineasV.length * lh));
    const tt = sinT ? [''] : partir(ex.t, w2 - 32, G.movil ? 18 : 19, false), tt2 = G.movil && tt.length > 1 ? 22 : 0;
    s += `<rect x="${x2}" y="${ey}" width="${w2}" height="${eh + tt2}" rx="16" fill="${C.camBg}" stroke="${C.cam}" stroke-width="2"/>`;
    if (tt2) tt.slice(0, 2).forEach((l, i) => s += T(x2 + 16, ey + 28 + i * 22, l, { fs: 18, w: 700, c: C.cam }));
    else if (!sinT) s += T(x2 + 16, ey + 28, tt[0] + (tt.length > 1 ? '…' : ''), { fs: T_w(ex.t, 19) > w2 - 32 ? 17 : 19, w: 700, c: C.cam });
    if (conDib) s += dibujoDato(Z, ex.dib, x2 + 46, ey + 66 + tt2);
    lineasV.forEach((l, i) => { const neg = i === 0 && ex.neg && l.startsWith(ex.neg) ? ex.neg : ''; s += T(xT, ey + tt2 + (sinT ? 28 : cmp ? 50 : 52) + i * lh, (neg ? `<tspan font-weight="700" fill="${C.cam}">${esc(neg)}</tspan>` : '') + esc(l.slice(neg.length)), { fs: 16, c: C.camTxt, sys: true }); });
    // flecha desde lo tocado (en el escritorio)
    if (!G.movil) {
        const desde = { z: [bx + 76 * k, by + 30 * k], simbolo: [bx + bs / 2 + 40 * k, by + 90 * k], masa: [bx + bs - 18, by + 150 * k] }[dato];
        if (desde && desde[0] < x2) s += flecha(desde[0], desde[1], x2 - 4, ey + 26, C.cam, 2.4, 10);
    }
    // sus electrones: uno por capa, con su nombre, y la configuración
    const cp = capasMoeller(Z), nC = cp.length, gap = 4, chW = Math.min(66, (w2 - (nC - 1) * gap) / nC), chH = cmp ? 42 : 46, chY = ey + eh + tt2 + 10;
    s += `<g class="btn-lienzo dato" data-accion="dato:niveles" role="button" tabindex="0" aria-label="${i18n.t('Electrones en cada capa: {0}', { 0: cp.map((n, i) => i18n.t('capa {0}, {1}', { 0: i + 1, 1: n })).join('; ') })}">`;
    if (on('niveles')) s += `<rect x="${x2 - 5}" y="${chY - 5}" width="${nC * (chW + gap) - gap + 10}" height="${chH + 10}" rx="12" fill="none" stroke="${C.cam}" stroke-width="2.2"/>`;
    cp.forEach((n, i) => {
        const xx = x2 + i * (chW + gap), c = nivCol(i + 1);
        s += `<rect x="${xx}" y="${chY}" width="${chW}" height="${chH}" rx="9" fill="${hexA(NIV[i + 1], .16)}" stroke="${c}" stroke-width="1.6"/>` +
            T(xx + chW / 2, chY + 17, i18n.t('capa {0}', { 0: i + 1 }), { fs: 15, w: 600, a: 'middle', c, sys: true }) + T(xx + chW / 2, chY + chH - 8, `${n} e⁻`, { fs: chW < 60 ? 17 : 19, w: 700, a: 'middle', c: C.txt, sys: true });
    });
    s += `</g>`;
    const cfY = chY + chH + 22, real = confReal(Z), pre = Z >= 104 ? i18n.t(' (prevista)') : '';
    if (cmp && real) s += T(x2, cfY, `<tspan fill="${colTema('#7fb2e6')}" font-weight="700">${i18n.t('Configuración:')}</tspan> ${confTxt(confMoeller(Z), Z, 10, 17)}<tspan fill="${C.exc}" font-size="15">${i18n.t(' · excepción, átomo real: {0}', { 0: confTxt(real, Z, 10, 15) })}</tspan>`, { fs: 17, c: C.claro, sys: true });
    else {
        s += T(x2, cfY, `<tspan fill="${colTema('#7fb2e6')}" font-weight="700">${i18n.t('Configuración:')}</tspan> ${confTxt(confMoeller(Z), Z, w2 - 130 - T_wSys(pre, 15), 17)}${pre}`, { fs: 17, c: C.claro, sys: true });
        if (real) s += T(x2, cfY + 20, i18n.t("excepción · átomo real: {0}", { 0: confTxt(real, Z, w2 - 190, 15) }), { fs: 15, c: C.exc, sys: true });
    }
    let dy = cfY + (real && !cmp ? 28 : 12);
    // puertas
    const py = G.movil ? Math.max(dy + 8, r.y + r.h - 108) : Math.max(dy, r.y + r.h - 48); let px = x2;
    const P = [];
    P.push([i18n.t('Ver su configuración ↗'), 'configuracion-electronica/?z=' + Z, i18n.t('configuración ↗')]);
    if (Z <= 36 || Z === 79 || Z === 92) P.push([i18n.t('Ver su átomo real ↗'), 'atomo-real/?p=' + Z + '&n=' + neutronesComunes(Z), i18n.t('átomo real ↗')]);
    if ([1, 2, 11, 10].includes(Z)) P.push([i18n.t('Ver su espectro ↗'), 'espectros/?elemento=' + { 1: 'hidrogeno', 2: 'helio', 11: 'sodio', 10: 'neon' }[Z], i18n.t('espectro ↗')]);
    P.push([i18n.t('Ver sus isótopos'), '#otras=isotopos:' + Z, i18n.t('isótopos')]);
    const fsP = 15;
    P.forEach(([t, u, tc], i) => {
        const w = T_w(t, fsP) + 34;
        if (G.movil && px + w > 352) { px = x2; }
        const yy = G.movil ? py + Math.floor(i / 2) * 50 : py;
        if (!G.movil && px + w > r.x + r.w - 18) return;
        s += boton(G.movil ? (i % 2 ? 190 : 18) : px, yy, G.movil ? 162 : w, 40, G.movil ? tc : t, C.cyan, false, fsP, u[0] === '#' ? 'otras:' + u.slice(8) : 'ir:' + u);
        px += w + 10;
    });
    return s + `</g>`;
}
function neutronesComunes(Z) { const iso = EL[Z - 1].iso; if (iso && iso.length) { const m = iso.slice().sort((a, b) => b[1] - a[1])[0]; return m[0] - Z; } const m = EL[Z - 1].m; return Math.round(parseFloat(String(m).replace(/[\[\]]/g, ''))) - Z; }
// Dibujos pequeños de la explicación del dato
function dibujoDato(Z, tipo, x, y) {
    const e = EL[Z - 1];
    if (tipo === 'z') return nucleoBolas(x, y, Z, Z > 60 ? 4.6 : 5.4, 24) + (Z > 24 ? T(x, y + 36, `${Z}`, { fs: 13, w: 700, a: 'middle', c: C.cam, sys: true }) : '');
    if (tipo === 'iso') {
        if (!e.iso || typeof e.m === 'string') return `<circle cx="${x}" cy="${y - 4}" r="18" fill="url(#nucleo)" stroke="${C.ink}" stroke-width="1.4"/>` + T(x, y + 1, '☢', { fs: 18, a: 'middle', c: C.ink });
        let s = '', yy = y - 26; const tot = 60; let acc = 0;
        e.iso.slice().sort((a, b) => b[1] - a[1]).slice(0, 4).forEach(([A, p], i) => { const h = Math.max(4, tot * p / 100); s += `<rect x="${x - 30}" y="${yy + acc}" width="28" height="${h}" fill="${['#ffd166', '#79b6ff', '#ff8a7a', '#3ddc97'][i]}" stroke="${C.ink}" stroke-width="1"/>` + (h > 12 ? T(x + 4, yy + acc + h / 2 + 5, `${A}`, { fs: 13, w: 700, c: C.cam, sys: true }) : ''); acc += h; });
        return s;
    }
    if (tipo === 'sim') return T(x, y + 10, e.s, { fs: 40, w: 700, a: 'middle', c: C.cam });
    if (tipo === 'niv') return atomoNiveles(x, y - 2, Z, 30);
    if (tipo === 'est') { const st = estadoEn(Z, 25); return `<rect x="${x - 28}" y="${y - 28}" width="56" height="52" rx="10" fill="${C.base}" stroke="${estCol(st)}" stroke-width="2"/>` + particulas(x - 28 - 4, y - 28 - 28 + 8, st === 'x' ? 's' : st, estCol(st), 56); }
    if (tipo === 'desc') return `<circle cx="${x}" cy="${y - 4}" r="24" fill="${hexA(C.cam, .15)}" stroke="${C.cam}" stroke-width="2"/>` + T(x, y + 2, e.a == null ? '∞' : e.a, { fs: e.a == null ? 24 : 15, w: 700, a: 'middle', c: C.cam, sys: true });
    if (tipo === 'uso') return icono(e.i, x - 26, y - 30, 2);
    return '';
}

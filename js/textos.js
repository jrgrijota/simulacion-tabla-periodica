// ═══════════════════════════════════════════════════════════════════
//  TEXTOS DE «EXPLICAR AL TOCAR»
//  Cada explicación empieza por la pregunta y deja la respuesta a la vista:
//  título-pregunta, cuatro frases (la primera parte en negrita) y, si hace
//  falta, una excepción y una puerta a la escena que lo explica a fondo.
//  Revisados por la profesora y la experta en didáctica de la mesa.
// ═══════════════════════════════════════════════════════════════════
'use strict';
const URL_SIM = 'https://simulaciencia.es/simulaciones/';

// Familias (vista Familias) y sus colores (los del boceto)
const FAM = {
    // un tono bien distinto para cada familia (rojo, naranja, azul, gris, violeta, magenta, turquesa, amarillo, verde lima, cian)
    alc: ['Alcalinos', '#ff6b6b'], alt: ['Alcalinotérreos', '#ff9f43'], tra: ['Metales de transición', '#5b8cff'], otm: ['Otros metales', '#b4bcc6'],
    lan: ['Lantánidos', '#a97cff'], act: ['Actínidos', '#f06bd0'], sem: ['Semimetales', '#25d0b0'], nom: ['No metales', '#ffe14d'], hal: ['Halógenos', '#86d94f'], gn: ['Gases nobles', '#55dcff'],
};
function fam(Z) {
    if ([3, 11, 19, 37, 55, 87].includes(Z)) return 'alc'; if ([4, 12, 20, 38, 56, 88].includes(Z)) return 'alt';
    if ([2, 10, 18, 36, 54, 86, 118].includes(Z)) return 'gn'; if ([9, 17, 35, 53, 85, 117].includes(Z)) return 'hal';
    if ([5, 14, 32, 33, 51, 52].includes(Z)) return 'sem'; if ([1, 6, 7, 8, 15, 16, 34].includes(Z)) return 'nom';
    if (Z >= 57 && Z <= 71) return 'lan'; if (Z >= 89 && Z <= 103) return 'act';
    if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(Z)) return 'otm'; return 'tra';
}
// Posición IUPAC: [fila, grupo]; lantánidos y actínidos en las filas 9 y 10 (columnas 3 a 17)
function pos(Z) {
    if (Z === 1) return [1, 1]; if (Z === 2) return [1, 18];
    if (Z <= 18) { const p = Z <= 10 ? 2 : 3, i = Z - (p === 2 ? 3 : 11); return [p, i < 2 ? i + 1 : i + 11]; }
    if (Z <= 54) { const p = Z <= 36 ? 4 : 5, i = Z - (p === 4 ? 19 : 37); return [p, i + 1]; }
    const p = Z <= 86 ? 6 : 7, a = p === 6 ? 55 : 87, i = Z - a; if (i < 2) return [p, i + 1]; if (i <= 16) return [p + 3, i - 2 + 3]; return [p, i - 14 + 1];
}
const periodoDe = (Z) => { const f = pos(Z)[0]; return f > 7 ? f - 3 : f; };
const grupoDe = (Z) => { const [f, g] = pos(Z); return f > 7 ? null : g; };
const bloqueDe = (Z) => { const [f, g] = pos(Z); if (f > 7) return 'f'; if (Z === 2 || g <= 2) return 's'; if (g <= 12) return 'd'; return 'p'; };
const zEn = (f, g) => { for (let z = 1; z <= 118; z++) { const [a, b] = pos(z); if (a === f && b === g) return z; } return null; };
const nombre = (Z) => EL[Z - 1].n[0];
const Nombre = (Z) => nombre(Z)[0].toUpperCase() + nombre(Z).slice(1);
const masaTxt = (Z) => { const m = EL[Z - 1].m; return typeof m === 'string' ? m : fmt(m, m < 100 ? 3 : 2); };
const RADIO = [53,31,167,112,87,67,56,48,42,38,190,145,118,111,98,88,79,71,243,194,184,176,171,166,161,156,152,149,145,142,136,125,114,103,94,88,
 265,219,212,206,198,190,183,178,173,169,165,161,156,145,133,123,115,108,298,253,226,210,247,206,205,238,231,233,225,228,226,226,222,222,217,
 208,200,193,188,185,180,177,174,171,156,154,143,135,127,120];   // Clementi et al. (1967), pm, hasta el radón

// ── Grupos ──
// sello: cuánto se parecen; tit: titular de propiedades; ne + form: la misma fórmula en todo el grupo (la prueba)
const GRUPOS = {
    1: { sello: 'mucho', tit: 'Metales blandos que reaccionan violentamente con el agua', ne: '1 electrón en la última capa', form: 'LiCl · NaCl · KCl · RbCl · CsCl', baja: 'y más reactivos', nom: 'alcalinos', t: 'Grupo 1 · ¿Qué tienen en común los alcalinos?', k: 1,
        L: [['Un solo electrón', 'en la última capa'], ['Lo pierden fácil:', 'forman iones 1+'], ['Metales blandos:', 'se cortan con cuchillo'], ['Reaccionan con el agua,', 'más cuanto más abajo']],
        exc: '<tspan font-weight="700" fill="EXC">H, la excepción:</tspan> está aquí por su electrón, 1s¹, no por sus propiedades: es un gas, no un metal',
        fr: 'El francio casi no se ha podido estudiar: se deshace en minutos.', puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=11'] },
    2: { sello: 'mucho', tit: 'Metales reactivos (menos que los del grupo 1) que forman rocas y huesos: caliza, yeso', ne: '2 electrones en la última capa', form: 'BeO · MgO · CaO · SrO · BaO', baja: 'y más reactivos', nom: 'alcalinotérreos', t: 'Grupo 2 · ¿Qué tienen en común los alcalinotérreos?', k: 2,
        L: [['Dos electrones', 'en la última capa'], ['Los pierden:', 'forman iones 2+'], ['Metales reactivos,', 'pero menos que los del grupo 1'], ['Están en rocas y huesos:', 'calcio, magnesio']],
        exc: '<tspan font-weight="700" fill="EXC">¿Y el helio?</tspan> También tiene dos electrones, 1s², pero su capa está llena: va al grupo 18',
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=12'] },
    13: { sello: 'poco', tit: 'De no metal a metal: el boro no es metal; aluminio, galio, indio y talio, sí', ne: '3 electrones en la última capa', form: 'B₂O₃ · Al₂O₃ · Ga₂O₃ · In₂O₃', baja: 'y más metálicos', nom: 'del boro', t: 'Grupo 13 · ¿Qué tienen en común?', k: 3,
        L: [['Tres electrones', 'en la última capa (s² p¹)'], ['Tienden a perderlos:', 'el aluminio forma Al³⁺'], ['De semimetal a metal:', 'el boro arriba, metales debajo'], ['El galio funde a 30 °C:', 'se derrite en la mano']],
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=13'] },
    14: { sello: 'poco', tit: 'De no metal a metal: carbono no metal, silicio y germanio semimetales, estaño y plomo metales', ne: '4 electrones en la última capa', form: 'CO₂ · SiO₂ · GeO₂ · SnO₂ · PbO₂', baja: 'y más metálicos', nom: 'del carbono', t: 'Grupo 14 · ¿Qué tienen en común?', k: 4,
        L: [['Cuatro electrones', 'en la última capa (s² p²)'], ['Forman cuatro enlaces:', 'C en la vida; Si en las rocas'], ['Cambian mucho al bajar:', 'de no metal (C) a metal (Pb)'], ['Es el grupo', 'que menos se parece entre sí']],
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=6'] },
    15: { sello: 'poco', tit: 'De gas a metal: el nitrógeno es un gas, el fósforo un sólido y el bismuto un metal', ne: '5 electrones en la última capa', form: 'NH₃ · PH₃ · AsH₃ · SbH₃', baja: 'y más metálicos', nom: 'del nitrógeno', t: 'Grupo 15 · ¿Qué tienen en común?', k: 5,
        L: [['Cinco electrones', 'en la última capa (s² p³)'], ['Forman tres enlaces:', 'NH₃, PH₃'], ['De gas a metal:', 'N gas, P sólido, Bi metal'], ['Nitrógeno y fósforo', 'están en el ADN y en los abonos']],
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=7'] },
    16: { sello: 'algo', tit: 'Con los metales forman óxidos y sulfuros: casi todos los minerales', ne: '6 electrones en la última capa', form: 'H₂O · H₂S · H₂Se · H₂Te', baja: 'y más metálicos', nom: 'del oxígeno (anfígenos)', t: 'Grupo 16 · ¿Qué tienen en común?', k: 6,
        L: [['Seis electrones', 'en la última capa (s² p⁴)'], ['Ganan dos:', 'forman iones 2−, como O²⁻'], ['Oxígeno y azufre,', 'no metales; el polonio, metal'], ['Forman muchos minerales:', 'óxidos y sulfuros']],
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=8'] },
    17: { sello: 'mucho', tit: 'No metales muy reactivos y tóxicos: con los metales forman sales', ne: '7 electrones en la última capa', form: 'NaF · NaCl · NaBr · NaI', baja: 'y menos reactivos', nom: 'halógenos', t: 'Grupo 17 · ¿Qué tienen en común los halógenos?', k: 7,
        L: [['Siete electrones:', 'les falta uno para llenarla'], ['Lo ganan fácil:', 'forman iones 1−, como el Cl⁻'], ['Muy reactivos,', 'más cuanto más arriba'], ['Con los alcalinos', 'forman sales, como NaCl']],
        exc: '<tspan font-weight="700" fill="EXC">Gas, líquido y sólido:</tspan> flúor y cloro son gases, el bromo líquido y el yodo sólido',
        fr: 'El astato casi no se ha podido estudiar: nunca se ha visto una muestra.', puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=17'] },
    18: { sello: 'mucho', tit: 'Gases que casi no reaccionan con nada; brillan en los letreros luminosos', ne: 'Última capa llena (8; el helio, 2)', form: 'He · Ne · Ar · Kr · Xe', baja: 'y más pesados', nom: 'gases nobles', t: 'Grupo 18 · ¿Qué tienen en común los gases nobles?', k: 8,
        L: [['La última capa llena:', '8 electrones (el helio, 2)'], ['Casi no reaccionan:', 'no ganan ni pierden electrones'], ['Gases de átomos sueltos,', 'sin formar moléculas'], ['Brillan con la corriente:', 'letreros de neón']],
        exc: '<tspan font-weight="700" fill="EXC">Casi:</tspan> desde 1962 se conocen compuestos del xenón, como el XeF₂',
        puerta: ['Ver su configuración ↗', 'configuracion-electronica/?z=10'] },
};
// Grupos 3 a 12: tarjeta compacta en el hueco, con una propiedad medida como barras
const GRUPOS_D = {
    3: { col: 'Grupo 3: escandio, itrio, lutecio y laurencio (así los coloca la IUPAC).', t: 'Grupo 3 · Sc, Y, Lu, Lr', L: ['Primer grupo de transición: empiezan a llenarse los orbitales d.', 'La IUPAC coloca aquí el lutecio y el laurencio; en otras tablas verás lantano y actinio.'], prop: 'den' },
    4: { col: 'Grupo 4: titanio, circonio y hafnio, duros y sin corrosión: prótesis y aviones.', t: 'Grupo 4 · Ti, Zr, Hf, Rf', L: ['Metales duros que resisten la corrosión: prótesis, aviones.', 'Circonio y hafnio se parecen tanto que costó un siglo separarlos.'], prop: 'f' },
    5: { col: 'Grupo 5: vanadio, niobio y tantalio, que endurecen el acero.', t: 'Grupo 5 · V, Nb, Ta, Db', L: ['Endurecen el acero. Niobio y tantalio son casi gemelos.', 'El vanadio lo halló primero el español Andrés Manuel del Río.'], prop: 'f' },
    6: { col: 'Grupo 6: cromo, molibdeno y wolframio; el wolframio funde más alto que ningún metal.', t: 'Grupo 6 · Cr, Mo, W, Sg', L: ['Funden a temperaturas altísimas: el wolframio, más que ningún metal.', 'Se usan para hacer aceros duros y filamentos.'], prop: 'f' },
    7: { col: 'Grupo 7: manganeso, tecnecio y renio; el tecnecio fue el primer elemento artificial.', t: 'Grupo 7 · Mn, Tc, Re, Bh', L: ['El tecnecio no tiene ningún isótopo estable: fue el primer elemento artificial.', 'El renio fue el último elemento estable en descubrirse (1925).'], prop: 'f' },
    8: { col: 'Grupo 8: hierro, rutenio y osmio; el osmio es el elemento más denso.', t: 'Grupo 8 · Fe, Ru, Os, Hs', L: ['El hierro es el metal más usado. El osmio es el elemento más denso.', 'Al bajar, la densidad se dispara.'], prop: 'den' },
    9: { col: 'Grupo 9: cobalto, rodio e iridio: catalizadores y aleaciones duras.', t: 'Grupo 9 · Co, Rh, Ir, Mt', L: ['Catalizadores y aleaciones duras. El iridio es de los que mejor resisten la corrosión.', 'Una capa de iridio marca el impacto que acabó con los dinosaurios.'], prop: 'den' },
    10: { col: 'Grupo 10: níquel, paladio y platino, que limpian los gases del coche.', t: 'Grupo 10 · Ni, Pd, Pt, Ds', L: ['Catalizadores: limpian los gases del coche.', 'El paladio absorbe hasta 900 veces su volumen de hidrógeno.'], prop: 'f' },
    11: { col: 'Grupo 11: cobre, plata y oro, poco reactivos: monedas y joyas.', t: 'Grupo 11 · Cu, Ag, Au, Rg', L: ['Los metales de las monedas. Son los mejores conductores de la electricidad.', 'Un solo electrón en la capa externa (s¹), como los alcalinos, pero mucho menos reactivos.'], prop: 'cond' },
    12: { col: 'Grupo 12: cinc, cadmio y mercurio, siempre como iones 2+; el mercurio es líquido.', t: 'Grupo 12 · Zn, Cd, Hg, Cn', L: ['Capa d llena: funden bajo para ser metales de transición.', 'El mercurio es el único metal líquido a 25 °C.'], prop: 'f' },
};
const TRANSICION = {
    t: 'Grupos 3 a 12 · ¿Por qué se parecen todos?',
    porque: 'El electrón nuevo entra en la penúltima capa (orbitales d); la última se queda casi igual, con 2. Por eso se parecen de lado y de arriba abajo.',
    comun: ['duros, brillantes y buenos conductores', 'funden a temperaturas altas', 'pierden 2, 3 o más electrones (Fe²⁺, Fe³⁺)', 'forman compuestos de colores', 'muchos son catalizadores'],
    puerta: ['Ver cómo se llenan ↗', 'configuracion-electronica/?z=26'],
};
const COND = { 29: 59.6, 47: 63.0, 79: 45.2 };   // conductividad eléctrica (MS/m), CRC
const PROP_D = { f: ['funde a', '°C'], den: ['densidad', 'g/cm³'], cond: ['conduce', 'MS/m'] };

// ── Periodos ──
const N_PER = [2, 8, 8, 18, 18, 32, 32];
// Tarjeta del periodo (debate de la mesa, 2026-12-07): una sola idea, «mismo número de capas»;
// capas con el diagrama de Moeller y verbo «crece» (nunca «se llena»: la capa 4 del Kr admite 32).
const PERIODOS = (p) => ({
    t: `Periodo ${p} · ¿Qué tienen en común?`,
    resp: p === 1 ? 'H y He tienen 1 capa con electrones' : `Todos tienen ${p} capas con electrones`,
    l2: 'Cada casilla: 1 protón y 1 electrón más',
    l3: p <= 3 ? '' : p <= 5 ? 'Es más larga que la 2 y la 3: en el centro crece una capa de dentro' : 'Es más larga que la 4 y la 5: en 14 casillas de la fila de abajo crece otra capa, aún más de dentro',
    exc: p === 5 ? 'excepción · átomo real: Pd 2, 8, 18, 18' : p === 7 ? 'átomo real: sin medir (Cn, Og)' : '',
    puerta: ['Ver cómo se llenan ↗', 'configuracion-electronica/?z=' + [2, 10, 18, 36, 54, 86, 118][p - 1]],
});


// ── Configuración electrónica (igual que la escena Configuración electrónica) ──
// En grande, la del diagrama de Moeller (la que se explica en clase); si el átomo
// real es distinto (NIST), se avisa en pequeño como excepción.
const ORDEN_SUB = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAP_SUB = { s: 2, p: 6, d: 10, f: 14 };
const EXC_CONF = { 24: { '4s': 1, '3d': 5 }, 29: { '4s': 1, '3d': 10 }, 41: { '5s': 1, '4d': 4 }, 42: { '5s': 1, '4d': 5 }, 44: { '5s': 1, '4d': 7 }, 45: { '5s': 1, '4d': 8 },
    46: { '5s': 0, '4d': 10 }, 47: { '5s': 1, '4d': 10 }, 57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 }, 64: { '4f': 7, '5d': 1 }, 78: { '6s': 1, '5d': 9 }, 79: { '6s': 1, '5d': 10 },
    89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 }, 91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '6d': 0, '7p': 1 } };
function confMoeller(Z) { const c = []; let q = Z; for (const sb of ORDEN_SUB) { if (q <= 0) break; const n = Math.min(q, CAP_SUB[sb[1]]); c.push([sb, n]); q -= n; } return c; }
function confReal(Z) { const ex = EXC_CONF[Z]; if (!ex) return null; const m = Object.fromEntries(confMoeller(Z)); Object.entries(ex).forEach(([sb, n]) => { m[sb] = n; }); return ORDEN_SUB.filter(sb => m[sb]).map(sb => [sb, m[sb]]); }
function capasMoeller(Z) { const c = []; confMoeller(Z).forEach(([sb, n]) => { const k = +sb[0]; c[k - 1] = (c[k - 1] || 0) + n; }); return Array.from(c, x => x || 0); }
const supC = (n) => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
// Texto de la configuración; abreviada con el gas noble si no cabe en «ancho» (a fs)
function confTxt(conf, Z, ancho, fs) {
    const t = conf.map(([sb, n]) => sb + supC(n)).join(' ');
    if (T_wSys(t, fs) <= ancho) return t;
    const gn = [86, 54, 36, 18, 10, 2].find(g => g < Z), sGn = EL[gn - 1].s, cg = confMoeller(gn).length;
    return `[${sGn}] ` + conf.slice(cg).map(([sb, n]) => sb + supC(n)).join(' ');
}

// ── Datos de la ficha ──
const SIMB_GENERAL = 'Una o dos letras de su nombre en latín, en griego o en el idioma de quien lo descubrió.';
function textoSimbolo(Z) { const e = EL[Z - 1]; return e.so ? `Viene de ${e.so}.` : SIMB_GENERAL; }

// ── Otras explicaciones ──
const EXPL = {
    bloques: { t: '¿Qué son los bloques s, p, d y f?', L: [['El último electrón', 'entra en un orbital s, p, d o f'], ['Bloque s:', 'grupos 1 y 2 (y el helio)'], ['Bloque d:', 'los metales de transición'], ['Bloque f:', 'lantánidos y actínidos, abajo']], puerta: ['Ver los orbitales ↗', 'configuracion-electronica/?z=26'] },
    escalera: { t: '¿Qué separa la escalera?', L: [['A la izquierda, metales:', 'brillan, conducen, se doblan'], ['A la derecha, no metales:', 'casi no conducen; muchos son gases'], ['Pegados a ella, semimetales:', 'el silicio de los chips'], ['Tres de cada cuatro', 'elementos son metales']] },
    lan: { t: '¿Por qué van abajo los lantánidos y los actínidos?', L: [['Por espacio:', 'irían entre el grupo 2 y el 3'], ['Con ellos dentro', 'la tabla tendría 32 columnas'], ['Se parecen mucho entre sí:', 'se va llenando una capa interior (f)'], ['Los actínidos', 'son todos radiactivos']], puerta: ['Ver la tabla larga ↗', '#otras=larga'] },
    He: '<tspan font-weight="700" fill="EXC">¿Por qué en el grupo 18?</tspan> Tiene 2 electrones, pero su capa está llena, como la de los gases nobles',
    H: '<tspan font-weight="700" fill="EXC">¿Por qué en el grupo 1?</tspan> Por su electrón, 1s¹, no por sus propiedades: es un gas, no un metal',
};

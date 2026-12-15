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
    alc: [i18n.t("Alcalinos"), '#ff6b6b'], alt: [i18n.t("Alcalinotérreos"), '#ff9f43'], tra: [i18n.t("Metales de transición"), '#5b8cff'], otm: [i18n.t("Otros metales"), '#b4bcc6'],
    lan: [i18n.t("Lantánidos"), '#a97cff'], act: [i18n.t("Actínidos"), '#f06bd0'], sem: [i18n.t("Semimetales"), '#25d0b0'], nom: [i18n.t("No metales"), '#ffe14d'], hal: [i18n.t("Halógenos"), '#86d94f'], gn: [i18n.t("Gases nobles"), '#55dcff'],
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
// Português: datos.js trae 5 idiomas; el nombre en pt se añade aquí como sexto (n[5]).
if (i18n.lang === 'pt') 'hidrogênio hélio lítio berílio boro carbono nitrogênio oxigênio flúor neônio sódio magnésio alumínio silício fósforo enxofre cloro argônio potássio cálcio escândio titânio vanádio cromo manganês ferro cobalto níquel cobre zinco gálio germânio arsênio selênio bromo criptônio rubídio estrôncio ítrio zircônio nióbio molibdênio tecnécio rutênio ródio paládio prata cádmio índio estanho antimônio telúrio iodo xenônio césio bário lantânio cério praseodímio neodímio promécio samário európio gadolínio térbio disprósio hólmio érbio túlio itérbio lutécio háfnio tântalo tungstênio rênio ósmio irídio platina ouro mercúrio tálio chumbo bismuto polônio astato radônio frâncio rádio actínio tório protactínio urânio netúnio plutônio amerício cúrio berquélio califórnio einstênio férmio mendelévio nobélio laurêncio rutherfórdio dúbnio seabórgio bóhrio hássio meitnério darmstádio roentgênio copernício nihônio fleróvio moscóvio livermório tenesso oganessônio'.split(' ').forEach((n, i) => { EL[i].n[5] = n; });
const LI = { es: 0, en: 1, ca: 2, va: 2, eu: 3, gl: 4, pt: 5 }[i18n.lang] || 0; const nombre = (Z) => EL[Z - 1].n[LI]; const elNombre = (Z) => { const n = nombre(Z); return i18n.lang === 'ca' ? (/^[aeiouàèéíòóúh]/i.test(n) ? 'l\u2019' + n : 'el ' + n) : n; }; const nomIso = (Z, A) => { let n = nombre(Z); if (i18n.lang === 'eu') n = n.replace(/a$/, '').replace(/rr$/, 'r'); return n + '-' + A; };
const Nombre = (Z) => nombre(Z)[0].toUpperCase() + nombre(Z).slice(1);
const masaTxt = (Z) => { const m = EL[Z - 1].m; return typeof m === 'string' ? m : fmt(m, m < 100 ? 3 : 2); };
const RADIO = [53,31,167,112,87,67,56,48,42,38,190,145,118,111,98,88,79,71,243,194,184,176,171,166,161,156,152,149,145,142,136,125,114,103,94,88,
 265,219,212,206,198,190,183,178,173,169,165,161,156,145,133,123,115,108,298,253,226,210,247,206,205,238,231,233,225,228,226,226,222,222,217,
 208,200,193,188,185,180,177,174,171,156,154,143,135,127,120];   // Clementi et al. (1967), pm, hasta el radón

// ── Grupos ──
// sello: cuánto se parecen; tit: titular de propiedades; ne + form: la misma fórmula en todo el grupo (la prueba)
const GRUPOS = {
    1: { sello: 'mucho', tit: i18n.t("Metales blandos que reaccionan violentamente con el agua"), ne: i18n.t("1 electrón en la última capa"), form: i18n.t("LiCl · NaCl · KCl · RbCl · CsCl"), baja: i18n.t("y más reactivos"), nom: 'alcalinos', t: i18n.t("Grupo 1 · ¿Qué tienen en común los alcalinos?"), k: 1,
        L: [[i18n.t("Un solo electrón"), i18n.t("en la última capa")], [i18n.t("Lo pierden fácil:"), i18n.t("forman iones 1+")], [i18n.t("Metales blandos:"), i18n.t("se cortan con cuchillo")], [i18n.t("Reaccionan con el agua,"), i18n.t("más cuanto más abajo")]],
        exc: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">H, la excepción:</tspan> está aquí por su electrón, 1s¹, no por sus propiedades: es un gas, no un metal"),
        fr: i18n.t("El francio casi no se ha podido estudiar: se deshace en minutos."), puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=11'] },
    2: { sello: 'mucho', tit: i18n.t("Metales reactivos (menos que los del grupo 1) que forman rocas y huesos: caliza, yeso"), ne: i18n.t("2 electrones en la última capa"), form: i18n.t("BeO · MgO · CaO · SrO · BaO"), baja: i18n.t("y más reactivos"), nom: i18n.t("alcalinotérreos"), t: i18n.t("Grupo 2 · ¿Qué tienen en común los alcalinotérreos?"), k: 2,
        L: [[i18n.t("Dos electrones"), i18n.t("en la última capa")], [i18n.t("Los pierden:"), i18n.t("forman iones 2+")], [i18n.t("Metales reactivos,"), i18n.t("pero menos que los del grupo 1")], [i18n.t("Están en rocas y huesos:"), i18n.t("calcio, magnesio")]],
        exc: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">¿Y el helio?</tspan> También tiene dos electrones, 1s², pero su capa está llena: va al grupo 18"),
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=12'] },
    13: { sello: 'poco', tit: i18n.t("De no metal a metal: el boro no es metal; aluminio, galio, indio y talio, sí"), ne: i18n.t("3 electrones en la última capa"), form: i18n.t("B₂O₃ · Al₂O₃ · Ga₂O₃ · In₂O₃"), baja: i18n.t("y más metálicos"), nom: i18n.t("del boro"), t: i18n.t("Grupo 13 · ¿Qué tienen en común?"), k: 3,
        L: [[i18n.t("Tres electrones"), i18n.t("en la última capa (s² p¹)")], [i18n.t("Tienden a perderlos:"), i18n.t("el aluminio forma Al³⁺")], [i18n.t("De semimetal a metal:"), i18n.t("el boro arriba, metales debajo")], [i18n.t("El galio funde a 30 °C:"), i18n.t("se derrite en la mano")]],
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=13'] },
    14: { sello: 'poco', tit: i18n.t("De no metal a metal: carbono no metal, silicio y germanio semimetales, estaño y plomo metales"), ne: i18n.t("4 electrones en la última capa"), form: i18n.t("CO₂ · SiO₂ · GeO₂ · SnO₂ · PbO₂"), baja: i18n.t("y más metálicos"), nom: i18n.t("del carbono"), t: i18n.t("Grupo 14 · ¿Qué tienen en común?"), k: 4,
        L: [[i18n.t("Cuatro electrones"), i18n.t("en la última capa (s² p²)")], [i18n.t("Forman cuatro enlaces:"), i18n.t("C en la vida; Si en las rocas")], [i18n.t("Cambian mucho al bajar:"), i18n.t("de no metal (C) a metal (Pb)")], [i18n.t("Es el grupo"), i18n.t("que menos se parece entre sí")]],
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=6'] },
    15: { sello: 'poco', tit: i18n.t("De gas a metal: el nitrógeno es un gas, el fósforo un sólido y el bismuto un metal"), ne: i18n.t("5 electrones en la última capa"), form: i18n.t("NH₃ · PH₃ · AsH₃ · SbH₃"), baja: i18n.t("y más metálicos"), nom: i18n.t("del nitrógeno"), t: i18n.t("Grupo 15 · ¿Qué tienen en común?"), k: 5,
        L: [[i18n.t("Cinco electrones"), i18n.t("en la última capa (s² p³)")], [i18n.t("Forman tres enlaces:"), i18n.t("NH₃, PH₃")], [i18n.t("De gas a metal:"), i18n.t("N gas, P sólido, Bi metal")], [i18n.t("Nitrógeno y fósforo"), i18n.t("están en el ADN y en los abonos")]],
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=7'] },
    16: { sello: 'algo', tit: i18n.t("Con los metales forman óxidos y sulfuros: casi todos los minerales"), ne: i18n.t("6 electrones en la última capa"), form: i18n.t("H₂O · H₂S · H₂Se · H₂Te"), baja: i18n.t("y más metálicos"), nom: i18n.t("del oxígeno (anfígenos)"), t: i18n.t("Grupo 16 · ¿Qué tienen en común?"), k: 6,
        L: [[i18n.t("Seis electrones"), i18n.t("en la última capa (s² p⁴)")], [i18n.t("Ganan dos:"), i18n.t("forman iones 2−, como O²⁻")], [i18n.t("Oxígeno y azufre,"), i18n.t("no metales; el polonio, metal")], [i18n.t("Forman muchos minerales:"), i18n.t("óxidos y sulfuros")]],
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=8'] },
    17: { sello: 'mucho', tit: i18n.t("No metales muy reactivos y tóxicos: con los metales forman sales"), ne: i18n.t("7 electrones en la última capa"), form: i18n.t("NaF · NaCl · NaBr · NaI"), baja: i18n.t("y menos reactivos"), nom: i18n.t("halógenos"), t: i18n.t("Grupo 17 · ¿Qué tienen en común los halógenos?"), k: 7,
        L: [[i18n.t("Siete electrones:"), i18n.t("les falta uno para llenarla")], [i18n.t("Lo ganan fácil:"), i18n.t("forman iones 1−, como el Cl⁻")], [i18n.t("Muy reactivos,"), i18n.t("más cuanto más arriba")], [i18n.t("Con los alcalinos"), i18n.t("forman sales, como NaCl")]],
        exc: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">Gas, líquido y sólido:</tspan> flúor y cloro son gases, el bromo líquido y el yodo sólido"),
        fr: i18n.t("El astato casi no se ha podido estudiar: nunca se ha visto una muestra."), puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=17'] },
    18: { sello: 'mucho', tit: i18n.t("Gases que casi no reaccionan con nada; brillan en los letreros luminosos"), ne: i18n.t("Última capa llena (8; el helio, 2)"), form: i18n.t("He · Ne · Ar · Kr · Xe"), baja: i18n.t("y más pesados"), nom: i18n.t("gases nobles"), t: i18n.t("Grupo 18 · ¿Qué tienen en común los gases nobles?"), k: 8,
        L: [[i18n.t("La última capa llena:"), i18n.t("8 electrones (el helio, 2)")], [i18n.t("Casi no reaccionan:"), i18n.t("no ganan ni pierden electrones")], [i18n.t("Gases de átomos sueltos,"), i18n.t("sin formar moléculas")], [i18n.t("Brillan con la corriente:"), i18n.t("letreros de neón")]],
        exc: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">Casi:</tspan> desde 1962 se conocen compuestos del xenón, como el XeF₂"),
        puerta: [i18n.t("Ver su configuración ↗"), 'configuracion-electronica/?z=10'] },
};
// Grupos 3 a 12: tarjeta compacta en el hueco, con una propiedad medida como barras
const GRUPOS_D = {
    3: { col: i18n.t("Grupo 3: escandio, itrio, lutecio y laurencio (así los coloca la IUPAC)."), t: i18n.t("Grupo 3 · Sc, Y, Lu, Lr"), L: [i18n.t("Primer grupo de transición: empiezan a llenarse los orbitales d."), i18n.t("La IUPAC coloca aquí el lutecio y el laurencio; en otras tablas verás lantano y actinio.")], prop: 'den' },
    4: { col: i18n.t("Grupo 4: titanio, circonio y hafnio, duros y sin corrosión: prótesis y aviones."), t: i18n.t("Grupo 4 · Ti, Zr, Hf, Rf"), L: [i18n.t("Metales duros que resisten la corrosión: prótesis, aviones."), i18n.t("Circonio y hafnio se parecen tanto que costó un siglo separarlos.")], prop: 'f' },
    5: { col: i18n.t("Grupo 5: vanadio, niobio y tantalio, que endurecen el acero."), t: i18n.t("Grupo 5 · V, Nb, Ta, Db"), L: [i18n.t("Endurecen el acero. Niobio y tantalio son casi gemelos."), i18n.t("El vanadio lo halló primero el español Andrés Manuel del Río.")], prop: 'f' },
    6: { col: i18n.t("Grupo 6: cromo, molibdeno y wolframio; el wolframio funde más alto que ningún metal."), t: i18n.t("Grupo 6 · Cr, Mo, W, Sg"), L: [i18n.t("Funden a temperaturas altísimas: el wolframio, más que ningún metal."), i18n.t("Se usan para hacer aceros duros y filamentos.")], prop: 'f' },
    7: { col: i18n.t("Grupo 7: manganeso, tecnecio y renio; el tecnecio fue el primer elemento artificial."), t: i18n.t("Grupo 7 · Mn, Tc, Re, Bh"), L: [i18n.t("El tecnecio no tiene ningún isótopo estable: fue el primer elemento artificial."), i18n.t("El renio fue el último elemento estable en descubrirse (1925).")], prop: 'f' },
    8: { col: i18n.t("Grupo 8: hierro, rutenio y osmio; el osmio es el elemento más denso."), t: i18n.t("Grupo 8 · Fe, Ru, Os, Hs"), L: [i18n.t("El hierro es el metal más usado. El osmio es el elemento más denso."), i18n.t("Al bajar, la densidad se dispara.")], prop: 'den' },
    9: { col: i18n.t("Grupo 9: cobalto, rodio e iridio: catalizadores y aleaciones duras."), t: i18n.t("Grupo 9 · Co, Rh, Ir, Mt"), L: [i18n.t("Catalizadores y aleaciones duras. El iridio es de los que mejor resisten la corrosión."), i18n.t("Una capa de iridio marca el impacto que acabó con los dinosaurios.")], prop: 'den' },
    10: { col: i18n.t("Grupo 10: níquel, paladio y platino, que limpian los gases del coche."), t: i18n.t("Grupo 10 · Ni, Pd, Pt, Ds"), L: [i18n.t("Catalizadores: limpian los gases del coche."), i18n.t("El paladio absorbe hasta 900 veces su volumen de hidrógeno.")], prop: 'f' },
    11: { col: i18n.t("Grupo 11: cobre, plata y oro, poco reactivos: monedas y joyas."), t: i18n.t("Grupo 11 · Cu, Ag, Au, Rg"), L: [i18n.t("Los metales de las monedas. Son los mejores conductores de la electricidad."), i18n.t("Un solo electrón en la capa externa (s¹), como los alcalinos, pero mucho menos reactivos.")], prop: 'cond' },
    12: { col: i18n.t("Grupo 12: cinc, cadmio y mercurio, siempre como iones 2+; el mercurio es líquido."), t: i18n.t("Grupo 12 · Zn, Cd, Hg, Cn"), L: [i18n.t("Capa d llena: funden bajo para ser metales de transición."), i18n.t("El mercurio es el único metal líquido a 25 °C.")], prop: 'f' },
};
const TRANSICION = {
    t: i18n.t("Grupos 3 a 12 · ¿Por qué se parecen todos?"),
    porque: i18n.t("El electrón nuevo entra en la penúltima capa (orbitales d); la última se queda casi igual, con 2. Por eso se parecen de lado y de arriba abajo."),
    comun: [i18n.t("duros, brillantes y buenos conductores"), i18n.t("funden a temperaturas altas"), i18n.t("pierden 2, 3 o más electrones (Fe²⁺, Fe³⁺)"), i18n.t("forman compuestos de colores"), i18n.t("muchos son catalizadores")],
    puerta: [i18n.t("Ver cómo se llenan ↗"), 'configuracion-electronica/?z=26'],
};
const COND = { 29: 59.6, 47: 63.0, 79: 45.2 };   // conductividad eléctrica (MS/m), CRC
const PROP_D = { f: ['funde a', '°C'], den: ['densidad', 'g/cm³'], cond: ['conduce', 'MS/m'] };

// ── Periodos ──
const N_PER = [2, 8, 8, 18, 18, 32, 32];
// Tarjeta del periodo (debate de la mesa, 2026-12-07): una sola idea, «mismo número de capas»;
// capas con el diagrama de Moeller y verbo «crece» (nunca «se llena»: la capa 4 del Kr admite 32).
const PERIODOS = (p) => ({
    t: i18n.t("Periodo {0} · ¿Qué tienen en común?", { 0: p }),
    resp: p === 1 ? i18n.t("H y He tienen 1 capa con electrones") : i18n.t("Todos tienen {0} capas con electrones", { 0: p }),
    l2: i18n.t("Cada casilla: 1 protón y 1 electrón más"),
    l3: p <= 3 ? '' : p <= 5 ? i18n.t("Es más larga que la 2 y la 3: en el centro crece una capa de dentro") : i18n.t("Es más larga que la 4 y la 5: en 14 casillas de la fila de abajo crece otra capa, aún más de dentro"),
    exc: p === 5 ? i18n.t("excepción · átomo real: Pd 2, 8, 18, 18") : p === 7 ? i18n.t("átomo real: sin medir (Cn, Og)") : '',
    puerta: [i18n.t("Ver cómo se llenan ↗"), 'configuracion-electronica/?z=' + [2, 10, 18, 36, 54, 86, 118][p - 1]],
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
const SIMB_GENERAL = i18n.t("Una o dos letras de su nombre en latín, en griego o en el idioma de quien lo descubrió.");
function textoSimbolo(Z) { const e = EL[Z - 1]; return e.so ? i18n.t("Viene de {0}.", { 0: i18n.t(e.so) }) : SIMB_GENERAL; }

// ── Otras explicaciones ──
const EXPL = {
    bloques: { t: i18n.t("¿Qué son los bloques s, p, d y f?"), L: [[i18n.t("El último electrón"), i18n.t("entra en un orbital s, p, d o f")], [i18n.t("Bloque s:"), i18n.t("grupos 1 y 2 (y el helio)")], [i18n.t("Bloque d:"), i18n.t("los metales de transición")], [i18n.t("Bloque f:"), i18n.t("lantánidos y actínidos, abajo")]], puerta: [i18n.t("Ver los orbitales ↗"), 'configuracion-electronica/?z=26'] },
    escalera: { t: i18n.t("¿Qué separa la escalera?"), L: [[i18n.t("A la izquierda, metales:"), i18n.t("brillan, conducen, se doblan")], [i18n.t("A la derecha, no metales:"), i18n.t("casi no conducen; muchos son gases")], [i18n.t("Pegados a ella, semimetales:"), i18n.t("el silicio de los chips")], [i18n.t("Tres de cada cuatro"), i18n.t("elementos son metales")]] },
    lan: { t: i18n.t("¿Por qué van abajo los lantánidos y los actínidos?"), L: [[i18n.t("Por espacio:"), i18n.t("irían entre el grupo 2 y el 3")], [i18n.t("Con ellos dentro"), i18n.t("la tabla tendría 32 columnas")], [i18n.t("Se parecen mucho entre sí:"), i18n.t("se va llenando una capa interior (f)")], [i18n.t("Los actínidos"), i18n.t("son todos radiactivos")]], puerta: [i18n.t("Ver la tabla larga ↗"), '#otras=larga'] },
    He: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">¿Por qué en el grupo 18?</tspan> Tiene 2 electrones, pero su capa está llena, como la de los gases nobles"),
    H: i18n.t("<tspan font-weight=\"700\" fill=\"EXC\">¿Por qué en el grupo 1?</tspan> Por su electrón, 1s¹, no por sus propiedades: es un gas, no un metal"),
};

// RETOS de «La tabla de SimulaCiencia» (como mucho tres, rápidos). Lo común está en js/retos-comun.js.
// Sin álbum. Las condiciones que los cumplen se marcan desde js/escena.js.
const RETOS_ESCENA = crearRetos({
    clave: 'simulaciencia-tabla-periodica-retos',
    retos: [
        { id: 'gp', txt: i18n.t("Abre la explicación de un grupo y la de un periodo."), n: 2, pista: i18n.t("Toca los números de arriba (grupos) y los de la izquierda (periodos).") },
        { id: 'bromo', txt: i18n.t("Encuentra una temperatura a la que el bromo ya es gas y el mercurio sigue líquido."), pista: i18n.t("En Estado, mueve el termómetro despacio por encima de 0 °C.") },
        { id: 'huecos', txt: i18n.t("Viaja a 1869 y toca los tres huecos que dejó Mendeléyev."), n: 3, pista: i18n.t("En Descubrimiento, pulsa «1869 · Mendeléyev» y busca los «?».") },
    ],
    progreso: (r, d) => r.id === 'gp' ? ((d.hechos.grupo ? 1 : 0) + (d.hechos.periodo ? 1 : 0)) / 2 : r.id === 'huecos' ? Math.min(3, ['h21', 'h31', 'h32'].filter(k => d.hechos[k]).length) / 3 : (d.hechos[r.id] ? 1 : 0),
});
RETOS_ESCENA.marcar = (id) => RETOS_ESCENA.hecho(id);
RETOS_ESCENA.hueco = (z) => { if ([21, 31, 32].includes(z)) RETOS_ESCENA.hecho('h' + z); };

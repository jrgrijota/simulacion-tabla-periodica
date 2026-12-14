# La tabla de SimulaCiencia

Tabla periódica interactiva de [SimulaCiencia](https://simulaciencia.es) para 2.º ESO a 2.º Bachillerato, pensada para proyectar en clase: se toca un grupo, un periodo o cualquier casilla y la tabla explica por qué es así.

Vistas: **Familias** (con bloques s, p, d, f y la escalera de metales y no metales), **Estado** a cualquier temperatura (1 atm), **Descubrimiento** (año a año, con los huecos de Mendeléyev), **En la vida diaria** (usos, el móvil por dentro y riesgo de suministro) y **Otras tablas** (tabla larga, isótopos, origen de los elementos y seis tablas históricas).

Datos: masas atómicas IUPAC; puntos de fusión y ebullición del CRC Handbook (2016); isótopos de NUBASE 2020 (Kondev et al., 2021); riesgo de suministro del BGS recogido por la RSC; tomados de la base de datos del paquete `mendeleev` 1.4 (licencia MIT) con los scripts de `gen/`: `python3 gen/iso.py elements.db > gen/iso.js` y `python3 gen/datos.py elements.db > js/datos.js; cat gen/iso.js >> js/datos.js` (`elements.db` viene dentro del paquete `mendeleev`). Origen de los elementos según Jennifer Johnson (2019), aproximado. Radios de Clementi y Raimondi (1967) para los dibujos de átomos.

Abrir `index.html` en un navegador. Parámetros: `?vista=familias|estado|descubrimiento|diaria|otras&grupo=1&periodo=3&z=74&dato=z|masa|simbolo|niveles|estado|desc|uso&t=37&anio=1869&modo=usos|movil|riesgo&bloques=1&metales=0&tabla=larga|isotopos|origen|triadas|tornillo|octavas|m1869|meyer|moseley&fila=6&tema=claro`.

Código: licencia en `LICENSE`. Contenidos: `LICENSE-CONTENT.md`.

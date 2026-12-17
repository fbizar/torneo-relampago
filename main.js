// Importaciones
const { nombresEquipos, partidos, goleadores } = require("./datos");
const { describirPartido, validarPartido, barraDeGoles } = require("./src/resultados");
const { crearTabla, registrarPartido } = require("./src/equipos");
const { ordenarTabla, formatearTabla, nombresInvictos, totalGoles, goleadorDelTorneo, goleadoresDeEquipo } = require("./src/reportes");

console.log("=== TORNEO RELÁMPAGO DEL BARRIO ===");
console.log("");
console.log("--- Partidos ---");

// Tabla
const tabla = crearTabla(nombresEquipos);
let validos = 0, descartados = 0;

// Partidos
for (const partido of partidos) {
    try {
        validarPartido(partido);
        registrarPartido(tabla,partido);
        console.log(describirPartido(partido));
        validos++;
    } catch (error) {
        console.error(`Partido descartado: ${error.message}`);
        descartados++;
    }
}

console.log("");
console.log(`Partidos válidos: ${validos} | Descartados: ${descartados}`);
console.log("");

// Tabla posiciones
console.log("--- Tabla de posiciones ---");
const ordenada = ordenarTabla(tabla);
for (const fila of formatearTabla(ordenada)) {
    console.log(fila);
}

// Goles a favor
console.log("");
console.log("--- Goles a favor ---");
for (const equipo of ordenada) {
    console.log(`${equipo.nombre}: ${barraDeGoles(equipo.gf)} ${equipo.gf}`);
}

// Resumen
console.log("");
console.log("--- Resumen ---");

const equipoCampeon = ordenada[0];
const goldeadorTorneo = goleadorDelTorneo(goleadores);
const totalDeGoles = totalGoles(tabla);
const promedioGoles = (totalDeGoles / validos).toFixed(2);

console.log("Campeón:",equipoCampeon.nombre);
console.log("Invictos:",nombresInvictos(tabla).join(", "));
console.log("Total de goles:",totalGoles(tabla));
console.log("Promedio de goles por partido:",promedioGoles);
console.log("Goleador:",`${goldeadorTorneo.nombre} (${goldeadorTorneo.equipo}) con ${goldeadorTorneo.goles} goles`);
console.log("Goleadores del campeón:",goleadoresDeEquipo(goleadores,equipoCampeon.nombre).join(", "));
const { crearEquipo, crearTabla, buscarEquipo, registrarPartido } = require("../src/equipos");

console.log("--- crearEquipo ---");
console.log(JSON.stringify(crearEquipo("Tigres")));

console.log("--- crearTabla ---");
const tabla = crearTabla(["Tigres", "Leones", "Pumas"]);
console.log(tabla.length);
console.log(tabla[2].nombre);

console.log("--- buscarEquipo ---");
console.log(buscarEquipo(tabla, "Leones").nombre);
console.log(buscarEquipo(tabla, "Águilas"));

console.log("--- registrarPartido ---");
registrarPartido(tabla, { local: "Tigres", visitante: "Leones", golesLocal: 3, golesVisitante: 1 });
registrarPartido(tabla, { local: "Pumas", visitante: "Tigres", golesLocal: 2, golesVisitante: 2 });
registrarPartido(tabla, { local: "Leones", visitante: "Pumas", golesLocal: 0, golesVisitante: 1 });
for (const nombre of ["Tigres", "Leones", "Pumas"]) {
  const e = buscarEquipo(tabla, nombre);
  console.log(`${e.nombre}: PJ ${e.pj} G ${e.pg} E ${e.pe} P ${e.pp} GF ${e.gf} GC ${e.gc} DG ${e.dg} PTS ${e.pts}`);
}
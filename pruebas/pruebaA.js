const { tipoResultado, describirPartido, validarPartido, barraDeGoles } = require("../src/resultados");

console.log("--- tipoResultado ---");
console.log(tipoResultado(2, 0));
console.log(tipoResultado(1, 3));
console.log(tipoResultado(2, 2));

console.log("--- describirPartido ---");
console.log(describirPartido({ local: "Tigres", visitante: "Leones", golesLocal: 2, golesVisitante: 0 }));
console.log(describirPartido({ local: "Tigres", visitante: "Leones", golesLocal: 1, golesVisitante: 4 }));
console.log(describirPartido({ local: "Tigres", visitante: "Leones", golesLocal: 3, golesVisitante: 3 }));

console.log("--- validarPartido ---");
const pruebasValidacion = [
  { local: "Tigres", visitante: "Leones", golesLocal: 2, golesVisitante: 1 },
  { local: "Tigres", visitante: "Tigres", golesLocal: 1, golesVisitante: 0 },
  { local: "Tigres", visitante: "Leones", golesLocal: "2", golesVisitante: 1 },
  { local: "Tigres", visitante: "Leones", golesLocal: 0, golesVisitante: -3 },
];
for (const partido of pruebasValidacion) {
  try {
    validarPartido(partido);
    console.log("Válido");
  } catch (error) {
    console.log(`Inválido: ${error.message}`);
  }
}

console.log("--- barraDeGoles ---");
console.log(`[${barraDeGoles(5)}]`);
console.log(`[${barraDeGoles(1)}]`);
console.log(`[${barraDeGoles(0)}]`);
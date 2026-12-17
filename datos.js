const nombresEquipos = ["Los Halcones", "Rayo Azul", "Deportivo Barrio", "Furia Roja"];

const partidos = [
  { local: "Los Halcones", visitante: "Rayo Azul", golesLocal: 3, golesVisitante: 1 },
  { local: "Deportivo Barrio", visitante: "Furia Roja", golesLocal: 2, golesVisitante: 2 },
  { local: "Rayo Azul", visitante: "Furia Roja", golesLocal: 0, golesVisitante: 0 },
  { local: "Los Halcones", visitante: "Deportivo Barrio", golesLocal: 1, golesVisitante: 1 },
  { local: "Furia Roja", visitante: "Los Halcones", golesLocal: 2, golesVisitante: -1 },
  { local: "Deportivo Barrio", visitante: "Rayo Azul", golesLocal: 4, golesVisitante: 2 },
  { local: "Rayo Azul", visitante: "Rayo Azul", golesLocal: 2, golesVisitante: 0 },
  { local: "Furia Roja", visitante: "Los Halcones", golesLocal: 1, golesVisitante: 3 },
  { local: "Deportivo Barrio", visitante: "Los Halcones", golesLocal: 2.5, golesVisitante: 1 },
];

const goleadores = [
  { nombre: "Sara Restrepo", equipo: "Los Halcones", goles: 4 },
  { nombre: "Mateo Gil", equipo: "Deportivo Barrio", goles: 3 },
  { nombre: "Kevin Mosquera", equipo: "Deportivo Barrio", goles: 4 },
  { nombre: "Valentina Ruiz", equipo: "Furia Roja", goles: 2 },
  { nombre: "Juan Pablo Arango", equipo: "Rayo Azul", goles: 2 },
];

module.exports = { nombresEquipos, partidos, goleadores };
const { nombresEquipos, partidos, goleadores } = require("../datos.js");

const tablaBase = nombresEquipos.map((nombreEquipo) => ({
  nombre: nombreEquipo,
  pj: 0,
  pg: 0,
  pe: 0,
  pp: 0,
  gf: 0,
  gc: 0,
  dg: 0,
  pts: 0
}));

const partidosDeEquipo = (nombreEquipo) =>
  partidos.filter(
    (partido) =>
      partido.local === nombreEquipo || partido.visitante === nombreEquipo
  );

// Parte 2 organizar el resultado de los partidos


const calcularEstadisticasEquipo = (nombreEquipo) => {
  const partidosEquipo = partidosDeEquipo(nombreEquipo);

  // me traigo todos los partidos
  // dame los resultados sean de locales o visitante 

 const resumen = partidosEquipo.reduce(
    (acumulador, partido) => {
      const esLocal = partido.local === nombreEquipo;
      const golesFavor = esLocal ? partido.golesLocal : partido.golesVisitante;
      const golesContra = esLocal ? partido.golesVisitante : partido.golesLocal;



  // Dale un punto a cada resultado (goles a favor y en contra)
  // numero de goles a favor y en contra, si a favor es mayor dale 1
  // empato? si es igual de goles dale 0
  // Si pierde es menos que goles en contra dale 0
  // si gana dale 3 puntos, de resto dale 0
     const gano = golesFavor > golesContra ? 1 : 0;
      const empato = golesFavor === golesContra ? 1 : 0;
      const perdio = golesFavor < golesContra ? 1 : 0;
      const puntosPartido = gano ? 3 : empato ? 1 : 0;

      return {
        pj: acumulador.pj + 1,
        pg: acumulador.pg + gano,
        pe: acumulador.pe + empato,
        pp: acumulador.pp + perdio,
        gf: acumulador.gf + golesFavor,
        gc: acumulador.gc + golesContra,
        pts: acumulador.pts + puntosPartido
      };
    },
    { pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, pts: 0 }
  );

  return {
    nombre: nombreEquipo,
    ...resumen,
    dg: resumen.gf - resumen.gc
  };
};

//siguiente parte tabla: 

const tablaSinOrdenar = nombresEquipos.map((nombreEquipo) =>
  calcularEstadisticasEquipo(nombreEquipo)
);

const ordenarTabla = (tabla) =>
  [...tabla].sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return a.nombre.localeCompare(b.nombre);
  });

const formatearFila = (equipo, posicion) => {
  const dgFormateada = equipo.dg > 0 ? `+${equipo.dg}` : `${equipo.dg}`;
  return `${posicion}. ${equipo.nombre} | PJ ${equipo.pj} | G ${equipo.pg} | E ${equipo.pe} | P ${equipo.pp} | DG ${dgFormateada} | PTS ${equipo.pts}`;
};

const formatearTabla = (tablaOrdenada) =>
  tablaOrdenada.map((equipo, indice) => formatearFila(equipo, indice + 1));



const nombresInvictos = (tabla) =>
  tabla
    .filter((equipo) => equipo.pp === 0)
    .map((equipo) => equipo.nombre);

const totalGoles = (tabla) =>
  tabla.reduce((acumulador, equipo) => acumulador + equipo.gf, 0);

const goleadorDelTorneo = (goleadores) =>
  [...goleadores].sort((a, b) => {
    if (b.goles !== a.goles) return b.goles - a.goles;
    return a.nombre.localeCompare(b.nombre);
  })[0];

  const goleadoresDeEquipo = (goleadores, equipo) =>
  goleadores
    .filter((goleador) => goleador.equipo === equipo)
    .map((goleador) => goleador.nombre);


module.exports = {
  tablaBase,
  partidosDeEquipo,
  calcularEstadisticasEquipo,
  tablaSinOrdenar,
  ordenarTabla,
  formatearFila,
  formatearTabla,
  nombresInvictos,
  totalGoles,
  goleadorDelTorneo,
  goleadoresDeEquipo
};
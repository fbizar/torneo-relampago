function crearEquipo(nombre) {
    return { nombre, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, dg: 0, pts: 0 }
}

function crearTabla(nombres) {
    const tabla = [];
    for (const nombre of nombres) {
        tabla.push(crearEquipo(nombre));
    }
    return tabla;
}

function buscarEquipo(tabla, nombre) {
    const nombreEquipo = nombre.trim().toLowerCase();
    for (let i = 0; i < tabla.length; i++) {
        const equipo = tabla[i];
       if (equipo.nombre.trim().toLowerCase() === nombreEquipo)
            return equipo;
    }

    return null;
}

function actualizarPuntos(equipo) {
    equipo.pts = equipo.pg * 3 + equipo.pe;
    equipo.dg = equipo.gf - equipo.gc;
}

function registrarPartido(tabla, partido) {
    const local = buscarEquipo(tabla,partido.local);
    const visitante = buscarEquipo(tabla,partido.visitante);

    //Suma 1 pj en ambos
    local.pj++;
    visitante.pj++;

    //Suma goles: local y visitante
    const golesLocal = partido.golesLocal;
    const golesVisitante = partido.golesVisitante;
    
    local.gf += golesLocal;
    local.gc += golesVisitante;

    visitante.gf += golesVisitante;
    visitante.gc += golesLocal;

    //Resultado
    if (golesLocal === golesVisitante){
        local.pe++;
        visitante.pe++;
    } else if(golesLocal > golesVisitante){
        local.pg++;
        visitante.pp++;
    } else {
        visitante.pg++;
        local.pp++;
    }

    //Actualizar puntos
    actualizarPuntos(local);
    actualizarPuntos(visitante);
}

module.exports = { crearEquipo, crearTabla, buscarEquipo, actualizarPuntos, registrarPartido };
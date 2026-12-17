const { nombresEquipos, partidos, goleadores } = require("../datos");

function tipoResultado(golesLocal, golesVisitante) {
    if (golesLocal > golesVisitante) {
        return "Local";
    }
    if (golesVisitante > golesLocal){
        return "visitante";
    }
    if(golesLocal === golesVisitante){
        return "empate";
    }
    
}

function describirPartido(partido){
    if(tipoResultado(partido.golesLocal,partido.golesVisitante) === "empate"){
        return `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante} → empate`
    }else{
        return `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante} → gano ${tipoResultado(partido.golesLocal,partido.golesVisitante)}`;
    }
}

function validarPartido(partido){
    const esEnteroPositivo = (n) => Number.isInteger(n) && n >= 0;
    if(partido.local === partido.visitante){
        throw new Error( `Un equipo no puede jugar contra sí mismo (${partido.local})`);

    }

    if(!esEnteroPositivo(partido.golesLocal) || !esEnteroPositivo(partido.golesVisitante)){
        throw new Error("Los goles deben ser números enteros y no pueden ser negativos");
    }

    return true;
}

function barraDeGoles(goles){
    let gol = "";
    for (let i = 0; i < goles; i++){
        gol += "●";
    }
    return gol;
}

module.exports = { tipoResultado, describirPartido, validarPartido, barraDeGoles };

/* console.log(tipoResultado(partidos[0].golesLocal,partidos[0].golesVisitante));

console.log(describirPartido(partidos[0]));

console.log(validarPartido(partidos[4]));

console.log(barraDeGoles(3)); */

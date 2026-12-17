# torneo-relampago
Registro de partidos del torneo relámpago de microfútbol con 4 equipos

- **Célula:** Poseidón
- **Clan**: Ubuntu

## Miembros
- Felipe Bedoya Pizarro — Líder
- Julian Guanume Zapata
- Manuel Ignacio Rodríguez Sabino

## Partes que hizo cada miembro
### Julian - 1. Resultados
Se implementaron funciones para procesar, validar y representar los resultados de los partidos de fútbol.

Funcionalidades implementadas

- tipoResultado(): determina si el equipo local ganó, el visitante ganó o si el partido terminó en empate, comparando los goles de ambos equipos.

- describirPartido(): genera una descripción textual del resultado del partido, indicando los equipos, sus goles y el resultado final.

- validarPartido(): valida que un equipo no juegue contra sí mismo y que los goles sean números enteros no negativos. En caso de incumplir estas condiciones, lanza un error.

- barraDeGoles(): genera una representación visual de los goles mediante círculos (●), utilizando un ciclo for.

Consideraciones técnicas:

- Se utilizó una función auxiliar (esEnteroPositivo) para validar los goles.
- Se implementaron estructuras condicionales para determinar los resultados.
- Se utilizó interpolación de cadenas (template literals) para construir las descripciones.
- Se exportaron las cuatro funciones mediante module.exports para permitir su reutilización en otros módulos.

### Felipe - 2. Equipos
Hice la parte de los Equipos conformado por los siguientes archivos:

1. `src/equipos.js`
2. `pruebas/pruebaB.js`

El primer archivo consistió más que todo en crear 5 funciones que abarca desde el registro de equipos en tablas con sus estadísticas hasta actualizar dichas estadisticas con cada partido.

Funcionalidades implementadas:

- **crearEquipo(nombres)**: Retorna un objeto con el nombre del equipo y estadisticas (pj, pg, pe, pp, gf, gc, dg, pts) en 0.
- **crearTabla(nombres)**: Itera el array nombres que entra como parámetro y retorna un array de objetos usando la función anterior.
- **buscarEquipo(tabla, nombre)**: Retorna el objeto del equipo con el nombre que se busca o null si no se encuentra.
- **actualizarPuntos(equipo)**: No retorna nada, solo actualiza 2 estadisticas: pts (puntos) y dg (diferencias de goles)
- **registrarPartido(tabla, partido)**: Recibe la tabla de equipos y un objeto partido que contiene el equipo local y visitante, y los goles que marcó cada uno; y acualiza sus estadisticas.

El segundo archivo prueba cada una de las 5 funciones creadas para comprobar si arrojan el resultado esperado.

### Manuel - 3. Reportes
Primero se hizo el git clone para traer el proyecto a la computadora y se trabajó por partes sobre la rama feature/reportes, separando la lógica principal en src/reportes.js y las validaciones en pruebas/pruebaC.js.

En unos puntos se colocó console.table aunque no lo soliciten, pero es para dejar todo con mejor orden visual y hacer la lectura más fácil en consola.

Trabajo por partes en src/reportes.js

° Base inicial y partidos por equipo: Se arma tablaBase con cada equipo en cero (pj, pg, pe, pp, gf, gc, dg, pts en 0) y partidosDeEquipo(nombreEquipo) filtra los partidos donde el equipo jugó como local o visitante. En src/reportes.js queda la base limpia para que cualquier cálculo posterior parta desde los mismos datos de datos.js.

° Parte 2 organizar el resultado de los partidos: Se dejó esa nota para ubicar rápido dónde se agrupan los resultados de cada equipo. Dentro de calcularEstadisticasEquipo(nombreEquipo) se pusieron comentarios como:

// me traigo todos los partidos, // dame los resultados sean de lo... y // Dale un punto a cada resultado (goles a favor y en contra) (junto con las reglas de goles a favor/en contra y puntos) para recordar cómo se calcula gano, empato, perdio, puntosPartido y dg.
°Siguiente parte de tabla (//siguiente parte tabla:): Se dejó esta marca antes de tablaSinOrdenar para separar el cálculo de estadísticas de la ordenación y el formato. Ahí van tablaSinOrdenar, ordenarTabla (copiando el arreglo con [...tabla] para no mutar el original, ordenando por puntos, diferencia de gol, goles a favor y nombre), formatearFila y formatearTabla.

°Invictos, totales y goleadores: Al final de src/reportes.js se agregaron nombresInvictos, totalGoles, goleadorDelTorneo y goleadoresDeEquipo, y se exportaron todos juntos en module.exports para poder llamarlos desde las pruebas.

===========================

pruebas/pruebaC.js

° Nota de la IA para traer todos los partidos: En pruebas/pruebaC.js se dejó el comentario:

// se le pidio ayuda a la IA para hacer que traiga todos los patidos y no se tengan que poner nombre por nombre y realizó un JSON
const todosLosPartidosPorEquipo = nombresEquipos.map((nombreEquipo) => ({
equipo: nombreEquipo,
partidos: partidosDeEquipo(nombreEquipo)
}));

Esto se hizo para evitar llamar partidosDeEquipo a mano por cada equipo y poder revisar todo agrupado con JSON.stringify(todosLosPartidosPorEquipo, null, 2), mientras que en src/reportes.js se mantuvo partidosDeEquipo(nombreEquipo) tal como pide el reto para no mezclar utilidades de depuración dentro del módulo principal.

° Separadores y datos reales vs. datos de prueba: Se usaron comentarios como // Esto es lo solicitado por el reto, // Para ver el resultado de UN solo equipo:, // Para ver la tabla completa calculada con todos los equipos ya calculados (sin ordenar..., // Trae los resultados reales desde reportes y //Trae los resultados reales desde datos.js para distinguir cada bloque.

console.log("================================");
console.log("=== Datos usados de pruebas ===");
console.log("================================");

Debajo de eso van las pruebas con tablaDePrueba y goleadoresDePrueba (incluyendo la comprobación de que la tabla original no cambia), usando console.table (aunque no lo soliciten, para dejar todo con mejor orden visual) y console.log al ejecutar node pruebas/pruebaC.js

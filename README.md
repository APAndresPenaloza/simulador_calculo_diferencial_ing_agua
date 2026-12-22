# Simulador de cálculo diferencial para Ingeniería del Agua

Laboratorio web interactivo en 3D. Cada módulo tiene controles, escena 3D, resultados, procedimiento con los números puestos, gráficas y retos con corrección. Incluye un derivador que explica cada regla y un simulacro de examen con nota sobre 5,0.

**Abrir el simulador:** https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/ (después de activar GitHub Pages)

## Módulos

| Seguimiento | Unidad | Módulo | Idea central |
|---|---|---|---|
| 1 | 1 | Transformar una función | Con cuatro números se mueve, estira o voltea cualquier gráfica: lo de afuera cambia y; lo de adentro cambia x. |
| 1 | 2 | Límite en un punto | El límite dice a qué valor se acerca la función, no cuánto vale en el punto: ahí puede haber un hueco. |
| 1 | 2 | Asíntotas y límites al infinito | Lejos del origen solo mandan los términos de mayor grado; cerca de un cero del denominador, la función se dispara. |
| 1 | 2 | Continuidad en un empalme | Dos tramos forman una función continua si llegan a la misma altura; para que además sea derivable, deben llegar con la misma inclinación. |
| 2 | 3 | De la secante a la tangente | La derivada es la pendiente a la que llega la recta secante cuando sus dos puntos se juntan. |
| 2 | 3 | Derivar paso a paso | Escribe tu función. Toda derivada se arma con pocas reglas: se empieza por la última operación que harías al evaluar. |
| 2 | 4 | Regla de la cadena | En una función dentro de otra, las rapideces se multiplican, como en ruedas conectadas. |
| 2 | 4 | Derivación implícita | Aunque no se pueda despejar y, se deriva toda la ecuación tratando a y como una función de x. |
| 3 | 5 | Razones de cambio relacionadas | Dos cantidades unidas por una ecuación cambian juntas: se deriva la ecuación respecto al tiempo y se despeja la rapidez que falta. |
| 3 | 5 | Aproximación lineal y diferenciales | Cerca de un punto conocido, la recta tangente sirve como calculadora: dy se parece a Δy si dx es pequeño. |
| 3 | 5 | Regla de L’Hôpital | Cuando el numerador y el denominador llegan a cero a la vez, gana el que llega más rápido: se comparan sus derivadas. |
| 3 | 6 | Máximos, mínimos y concavidad | La primera derivada dice si la función sube o baja; la segunda dice hacia dónde se curva. |
| 3 | 6 | Optimización | Para encontrar lo mejor: escribe lo que quieres optimizar con una sola variable, deriva, iguala a cero y comprueba. |
| 3 | 6 | Método de Newton | Para resolver f(x) = 0 cuando no se puede despejar: baja por la tangente hasta el eje, vuelve a la curva y repite. |

La distribución por unidades es una propuesta. Para cambiarla, edita `grupo`, `unidad` y `orden` al comienzo de cada archivo de `js/modulos/`.

## Usarlo

Abre `index.html` con doble clic: no necesita instalación, servidor ni conexión.

Para publicarlo: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.

Un enlace puede abrir un módulo con valores: `index.html#razones;c=cono;Q=20;h=1.5`.

## De dónde salen los números

El motor (`js/calculo.js`) lee la función, la deriva con reglas exactas y arma los pasos. La página *Verificación* lo compara cada vez con valores calculados por fuera: SymPy, ejercicios clásicos y cuentas a mano. Para correr todas las pruebas: `node --test pruebas/motor.test.js`.

## Archivos

| Archivo | Contenido |
|---|---|
| `js/proyecto.js` | Título, curso, autores |
| `js/calculo.js` | Motor de cálculo simbólico |
| `js/modulos/` | Un archivo por módulo |
| `js/simulacro.js` | Simulacro de examen |
| `js/verificacion.js` | Valores de referencia |
| `js/pizarra.js`, `js/escena3d.js`, `js/graficas.js`, `js/app.js` | Pizarra y vista 3D, gráficas y página |
| `lib/` | Three.js y tipografías, con sus licencias |

## Autor

Andrés Peñaloza

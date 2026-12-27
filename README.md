# Simulador de cálculo diferencial para Ingeniería del Agua

Laboratorio web interactivo en 3D. Cada módulo tiene controles, escena 3D, resultados, procedimiento con los números puestos, gráficas y retos con corrección. Incluye un derivador que explica cada regla, una calculadora de límites con L'Hôpital paso a paso, el estudio completo de cualquier función y un simulacro de examen por seguimientos con nota sobre 5,0.

**Cuaderno:** escribes tu procedimiento con un editor de ecuaciones y cada línea se revisa: si es correcta, y si no, qué error la explica.

- *Problemas con texto:* 31 problemas de optimización, razones de cambio y modelos matemáticos, casi todos del agua, con datos distintos cada vez. Revisa el planteamiento (restricción, función objetivo, relación entre las cantidades), la derivada, el punto crítico, la justificación y la respuesta con sus unidades.
- *Ejercicios:* derivar, calcular límites, resolver ecuaciones, hallar extremos y tangentes, derivar de forma implícita y simplificar. Se puede escribir el ejercicio de un taller propio.

Los retos y el simulacro tienen nivel básico y nivel de examen.

**Abrir el simulador:** https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/ (después de activar GitHub Pages)

## Módulos

Los módulos siguen las unidades del programa de Cálculo Diferencial Aplicado (41090209). Cada seguimiento evalúa dos unidades: el 1, las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las unidades 5 y 6. Es la misma división del [examen por seguimientos](https://apandrespenaloza.github.io/simuladores-segundo-semestre/?materia=calculo), que además tiene preguntas de teoría.

| Seguimiento | Unidad | Módulo | Idea central |
|---|---|---|---|
| 1 | 1 | Desigualdades, intervalos y valor absoluto | Una desigualdad no da un número: da un tramo de la recta con todos los valores que cumplen. Así se fijan los rangos de operación de temperatura, nivel o presión. |
| 1 | 2 | Transformar una función | Con cuatro números se mueve, estira o voltea cualquier gráfica: lo de afuera cambia y; lo de adentro cambia x. |
| 2 | 3 | Límite en un punto | El límite dice a qué valor se acerca la función, no cuánto vale en el punto: ahí puede haber un hueco. |
| 2 | 3 | Asíntotas y límites al infinito | Lejos del origen solo mandan los términos de mayor grado; cerca de un cero del denominador, la función se dispara. |
| 2 | 3 | Continuidad en un empalme | Dos tramos forman una función continua si llegan a la misma altura; para que además sea derivable, deben llegar con la misma inclinación. |
| 2 | 3 | Límite de la función que escribas | Reconoce la forma indeterminada, llévala a 0/0 o ∞/∞ y deriva arriba y abajo hasta que deje de serlo. |
| 2 | 4 | De la secante a la tangente | La derivada es la pendiente a la que llega la recta secante cuando sus dos puntos se juntan. |
| 2 | 4 | Derivar paso a paso | Escribe tu función. Toda derivada se arma con pocas reglas: se empieza por la última operación que harías al evaluar. |
| 2 | 4 | Regla de la cadena | En una función dentro de otra, las rapideces se multiplican, como en ruedas conectadas. |
| 3 | 5 | Derivación implícita | Aunque no se pueda despejar y, se deriva toda la ecuación tratando a y como una función de x. |
| 3 | 5 | Razones de cambio relacionadas | Dos cantidades unidas por una ecuación cambian juntas: se deriva la ecuación respecto al tiempo y se despeja la rapidez que falta. |
| 3 | 6 | Máximos, mínimos y concavidad | La primera derivada dice si la función sube o baja; la segunda dice hacia dónde se curva. |
| 3 | 6 | Estudio completo de una función | Con el dominio, los límites y las dos primeras derivadas se dibuja cualquier función sin tabla de valores. |
| 3 | 6 | Optimización | Para encontrar lo mejor: escribe lo que quieres optimizar con una sola variable, deriva, iguala a cero y comprueba. |
| 3 | 6 | Canal trapezoidal de máxima eficiencia | Con la misma excavación, el canal que lleva más agua es el que moja menos pared: se minimiza el perímetro mojado. |
| 3 | 6 | Tubería parcialmente llena | Un alcantarillado circular lleva más agua cuando no está lleno del todo: el máximo aparece al 94 % de la altura. |
| 3 | 6 | Oxígeno crítico en un río | Después de un vertimiento, el oxígeno baja, toca un mínimo y se recupera: ese mínimo está donde la derivada del déficit vale cero. |

### Temas complementarios (fuera del programa)

Siguen disponibles en el simulador, pero no salen en el simulacro de cada seguimiento. El simulacro tiene una opción aparte para practicarlos.

| Módulo | Idea central |
|---|---|
| Secciones cónicas: los cortes del cono | Circunferencia, elipse, parábola e hipérbola son la misma idea: un cono doble cortado por un plano. Solo cambia la inclinación. |
| Circunferencia, parábola, elipse e hipérbola | Cada cónica se define por distancias: a un centro, a un foco y una recta, o a dos focos. De ahí salen su ecuación y todos sus elementos. |
| Ecuación general de segundo grado | Cualquier cónica cabe en Ax² + Bxy + Cy² + Dx + Ey + F = 0. El signo de B² − 4AC dice cuál es, aunque esté girada. |
| Definición formal de límite | Probar un límite es un reto: te dan una tolerancia ε para la altura y debes encontrar una distancia δ que la garantice. |
| Regla de L’Hôpital | Cuando el numerador y el denominador llegan a cero a la vez, gana el que llega más rápido: se comparan sus derivadas. |
| Aproximación lineal y diferenciales | Cerca de un punto conocido, la recta tangente sirve como calculadora: dy se parece a Δy si dx es pequeño. |
| Polinomios de Taylor | La tangente copia la altura y la pendiente. Taylor copia también la curvatura y las derivadas siguientes: así una calculadora obtiene sen x o eˣ. |
| Bolzano, Rolle y valor medio | Un teorema solo promete algo si se cumplen sus hipótesis: primero se revisan y después se busca c. |
| Método de Newton | Para resolver f(x) = 0 cuando no se puede despejar: baja por la tangente hasta el eje, vuelve a la curva y repite. |

Para cambiar la distribución, edita `grupo`, `unidad` y `orden` al comienzo de cada archivo de `js/modulos/` (`grupo: 'comp'` marca un tema complementario), y los nombres de las unidades en `js/simulacro.js`.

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
| `js/analisis.js` | Límites, raíces, asíntotas, extremos y Taylor |
| `js/conicas.js` | Elementos y clasificación de las cónicas |
| `js/revisor.js` | Lee las ecuaciones, juzga cada línea y reconoce el error |
| `js/planteo.js`, `js/problemas.js` | Revisa el planteamiento de problemas con texto; los problemas, sus errores típicos y sus dibujos |
| `js/cuaderno.js` | Página del cuaderno, editor y ejercicios |
| `js/tex.js` | Fórmulas en notación matemática |
| `js/avanzados.js` | Problemas de nivel de examen, con comprobación |
| `js/modulos/` | Un archivo por módulo |
| `js/simulacro.js` | Simulacro de examen |
| `js/verificacion.js` | Valores de referencia |
| `js/pizarra.js`, `js/escena3d.js`, `js/graficas.js`, `js/app.js` | Pizarra y vista 3D, gráficas y página |
| `lib/` | Three.js, MathLive (editor de ecuaciones) y tipografías, con sus licencias |

## Autor

Andrés Peñaloza

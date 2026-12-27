# Simulador de cálculo diferencial para Ingeniería del Agua

Laboratorio web interactivo en 3D, de nivel universitario. Cada módulo tiene controles, escena 3D, resultados, procedimiento con los números puestos, gráficas, fundamento teórico, supuestos del modelo, preguntas de análisis con respuesta, referencias en APA 7 y retos con corrección en tres niveles. Incluye un derivador que explica cada regla, una calculadora de límites indeterminados paso a paso, el estudio completo de cualquier función, el ajuste de modelos a datos propios y un simulacro de examen por seguimientos con nota sobre 5,0.

**Cuaderno:** escribes tu procedimiento con un editor de ecuaciones y cada línea se revisa: si es correcta, y si no, qué error la explica.

- *Problemas con texto:* 31 problemas de optimización, razones de cambio y modelos matemáticos, casi todos del agua, con datos distintos cada vez. Revisa el planteamiento (restricción, función objetivo, relación entre las cantidades), la derivada, el punto crítico, la justificación y la respuesta con sus unidades.
- *Ejercicios:* derivar, calcular límites, resolver ecuaciones, hallar extremos y tangentes, derivar de forma implícita y simplificar. Se puede escribir el ejercicio de un taller propio.

**Retos y simulacro:** nivel básico (una definición o fórmula directa), intermedio (de taller) y avanzado (de parcial). Los números cambian en cada intento y la respuesta se explica.

**Abrir el simulador:** https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/ (después de activar GitHub Pages)

## Módulos

Los módulos siguen las unidades del programa de Cálculo Diferencial Aplicado (41090209). Cada seguimiento evalúa dos unidades: el 1, las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las unidades 5 y 6. Es la misma división del [examen por seguimientos](https://apandrespenaloza.github.io/simuladores-segundo-semestre/?materia=calculo), que además tiene preguntas de teoría.

| Seguimiento | Unidad | Módulo | Idea central |
|---|---|---|---|
| 1 | 1 | Desigualdades, intervalos y valor absoluto | La solución de una desigualdad es un conjunto de números que se expresa como un intervalo o una unión de intervalos. Así se especifican los rangos de operación de temperatura, nivel o presión. |
| 1 | 2 | Transformación de funciones | Los parámetros de y = a·g(b(x − h)) + k trasladan, dilatan y reflejan la gráfica de una función base. Los externos (a, k) actúan sobre la imagen; los internos (b, h), sobre la variable. |
| 1 | 2 | Función compuesta y función inversa | Componer es aplicar una función al resultado de otra, y el orden importa. La inversa deshace la función: existe solo si a cada valor de y le corresponde un único valor de x. |
| 1 | 2 | Modelos matemáticos a partir de datos | Un modelo resume un conjunto de mediciones en una función. El método de mínimos cuadrados da los parámetros que hacen mínima la suma de los cuadrados de los residuos. |
| 2 | 3 | Límite en un punto | El límite es el valor al que tienden las imágenes cuando x se aproxima a un punto. No depende de cuánto vale la función en ese punto ni de si está definida ahí. |
| 2 | 3 | Asíntotas y límites al infinito | Cuando \|x\| crece, un cociente de polinomios se comporta como el cociente de sus términos de mayor grado. Cerca de un cero del denominador que no se cancela, la función no está acotada. |
| 2 | 3 | Continuidad y derivabilidad de una función a trozos | Una función a trozos es continua en el empalme si los límites laterales coinciden con su valor, y es derivable si además coinciden las derivadas laterales. |
| 2 | 3 | Formas indeterminadas: límite de cualquier función | Se identifica la forma indeterminada, se transforma a 0/0 o ∞/∞ si hace falta y se aplica la regla de L’Hôpital hasta que el límite se obtenga por sustitución. |
| 2 | 4 | La derivada: de la secante a la tangente | La derivada es el límite del cociente incremental: la pendiente a la que tienden las rectas secantes cuando h tiende a 0. |
| 2 | 4 | Reglas de derivación paso a paso | Las funciones elementales se derivan combinando unas pocas reglas. Se empieza por la última operación que se haría al evaluar: suma, producto, cociente o composición. |
| 2 | 4 | Regla de la cadena | La derivada de una función compuesta es el producto de las derivadas de sus componentes, cada una evaluada en su argumento. El tren de engranajes lo representa: las relaciones de transmisión se multiplican. |
| 3 | 5 | Derivación implícita | Una ecuación F(x, y) = 0 define localmente a y como función de x aunque no se pueda despejar. Al derivar los dos lados con la regla de la cadena se obtiene dy/dx. |
| 3 | 5 | Razones de cambio relacionadas | Si dos magnitudes están ligadas por una ecuación y ambas dependen del tiempo, sus rapideces también lo están: se deriva la ecuación respecto a t y se despeja la que falta. |
| 3 | 5 | Derivadas de orden superior: velocidad y aceleración | La primera derivada de la posición es la velocidad y la segunda, la aceleración. Comparar sus signos indica si el movimiento se hace más rápido o más lento. |
| 3 | 6 | Máximos, mínimos y concavidad | El signo de la primera derivada determina dónde la función crece o decrece; el de la segunda, su concavidad. Con los dos se localizan y clasifican los extremos. |
| 3 | 6 | Estudio completo de una función | El dominio, los límites y los signos de f′ y f″ determinan la forma de la gráfica: asíntotas, monotonía, extremos y concavidad. |
| 3 | 6 | Optimización | Optimizar es expresar la magnitud de interés como función de una sola variable, hallar sus puntos críticos en el dominio factible y comprobar cuál da el máximo o el mínimo. |
| 3 | 6 | Canal trapezoidal: sección hidráulica óptima | Para un área mojada, una pendiente y un coeficiente n fijos, la ecuación de Manning da el caudal máximo cuando el perímetro mojado es mínimo: es la sección hidráulica óptima. |
| 3 | 6 | Tubería parcialmente llena: caudal máximo | En una tubería circular con flujo a superficie libre, el caudal de Manning no es máximo a sección llena: el máximo ocurre con y/D ≈ 0,94, porque cerca del llenado el perímetro mojado crece más rápido que el área. |
| 3 | 6 | Oxígeno crítico en un río | Aguas abajo de un vertimiento, el déficit de oxígeno crece mientras el consumo supera a la reaireación y luego disminuye. El punto crítico ocurre donde dD/dt = 0. |

### Temas complementarios (fuera del programa)

Siguen disponibles en el simulador, pero no salen en el simulacro de cada seguimiento. El simulacro tiene una opción aparte para practicarlos.

| Módulo | Idea central |
|---|---|
| Secciones cónicas: los cortes del cono | Circunferencia, elipse, parábola e hipérbola son secciones planas de un mismo cono doble: el tipo de curva depende solo del ángulo del plano frente al de la generatriz. |
| Circunferencia, parábola, elipse e hipérbola | Cada cónica es un lugar geométrico definido por distancias a un centro, a un foco y su directriz o a dos focos. De esa condición salen la ecuación canónica y todos los elementos. |
| Ecuación general de segundo grado | Toda cónica satisface una ecuación Ax² + Bxy + Cy² + Dx + Ey + F = 0. El signo del discriminante B² − 4AC determina su tipo, aunque los ejes estén girados. |
| Definición formal de límite | La definición formal convierte «se aproxima» en un enunciado comprobable: para cada tolerancia ε en la imagen existe una distancia δ en el dominio que la garantiza. |
| Regla de L’Hôpital | Si el numerador y el denominador tienden a la vez a cero o a infinito, el límite del cociente es igual al del cociente de sus derivadas, siempre que este exista. |
| Aproximación lineal y diferenciales | Cerca de un punto conocido la función se puede sustituir por su recta tangente: la diferencial dy aproxima el incremento Δy con un error de segundo orden en dx. |
| Polinomios de Taylor | El polinomio de Taylor de grado n coincide con la función y con sus primeras n derivadas en el centro. Cerca de él aproxima la función con un error que se puede acotar. |
| Bolzano, Rolle y valor medio | Un teorema garantiza su conclusión solo si se cumplen sus hipótesis. Primero se comprueban la continuidad y la derivabilidad; después se busca el valor c. |
| Método de Newton | El método de Newton aproxima una raíz de f(x) = 0: en cada paso reemplaza la función por su recta tangente y toma el corte de esa recta con el eje x. |

Para cambiar la distribución, edita `grupo`, `unidad` y `orden` al comienzo de cada archivo de `js/modulos/` (`grupo: 'comp'` marca un tema complementario), y los nombres de las unidades en `js/simulacro.js`.

## Usarlo

Abre `index.html` con doble clic: no necesita instalación, servidor ni conexión.

Para publicarlo: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.

Un enlace puede abrir un módulo con valores: `index.html#razones;c=cono;Q=20;h=1.5`.

## De dónde salen los números

El motor (`js/calculo.js`) lee la función, la deriva con reglas exactas y arma los pasos. La página *Verificación* lo compara cada vez con valores calculados por fuera: SymPy, NumPy, datos publicados, ejercicios clásicos y cuentas a mano. Las pruebas recalculan casi todas las respuestas de los retos por otro camino. La página *Referencias* reúne la bibliografía y los módulos que usan cada fuente.

Los datos de tanques, ríos, redes y municipios son ejemplos inventados. Los límites de diseño del alcantarillado sanitario son los de la Resolución 0330 de 2017 (RAS), consultada en diciembre de 2026. Para correr todas las pruebas: `node --test pruebas/motor.test.js`.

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
| `js/avanzados.js`, `js/intermedios.js` | Retos avanzados; retos básicos e intermedios, con comprobación |
| `js/teoria/` | Fundamento teórico, supuestos, preguntas y fuentes de cada módulo |
| `js/biblio.js` | Bibliografía en APA 7 |
| `js/modulos/` | Un archivo por módulo |
| `js/simulacro.js` | Simulacro de examen |
| `js/verificacion.js` | Valores de referencia |
| `js/pizarra.js`, `js/escena3d.js`, `js/graficas.js`, `js/app.js` | Pizarra y vista 3D, gráficas y página |
| `lib/` | Three.js, MathLive (editor de ecuaciones) y tipografías, con sus licencias |

## Autor

Andrés Peñaloza

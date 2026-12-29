# Simulador de cálculo diferencial para Ingeniería del Agua

Laboratorio web interactivo en 3D, en español y de nivel universitario. <!-- cuentas -->47 módulos con teoría y fuentes, 235 preguntas explicadas, 47 problemas resueltos, 425 clases de retos con números al azar, 24 experimentos con tus datos, 31 problemas con texto que se revisan línea por línea y 123 comprobaciones contra valores externos.<!-- /cuentas -->

**Abrir el simulador:** https://apandrespenaloza.github.io/simulador_calculo_diferencial_ing_agua/

## Qué tiene cada módulo

- **Simular:** escena 3D, controles, casos de ejemplo, resultados, revisión de criterios, gráficas y el procedimiento completo con tus números puestos.
- **Teoría:** fundamento con sus ecuaciones, supuestos y límites del modelo, y referencias en APA 7.
- **Practicar:** un problema resuelto que se destapa paso a paso, retos con números al azar en tres niveles (básico, intermedio de taller y avanzado de parcial), preguntas de teoría con explicación y preguntas de análisis con respuesta.
- **Experimento**, en la mitad de los módulos: guía con materiales caseros, procedimiento y una hoja que calcula con tus propias mediciones. Se imprime con espacio para el nombre y los datos.

## Herramientas

- **Cuaderno:** escribes tu procedimiento con un editor de ecuaciones y cada línea se revisa: si es correcta, y si no, qué error la explica.
  - *Problemas con texto:* optimización, razones de cambio y modelos matemáticos, casi todos del agua, con datos distintos cada vez. Revisa el planteamiento (restricción, función objetivo, relación entre las cantidades), la derivada, el punto crítico, la justificación y la respuesta con sus unidades.
  - *Ejercicios:* derivar, calcular límites, resolver ecuaciones, hallar extremos y tangentes, derivar de forma implícita y simplificar. Se puede escribir el ejercicio de un taller propio.
- **Simulacro de examen** por seguimientos, con preguntas de teoría y problemas, tiempo, nota sobre 5,0 y solución. Con un código, todo el que lo escriba recibe el mismo examen.
- **Calculadoras** con los pasos: derivadas, límites, tangente y normal, ecuaciones, inecuaciones, valor absoluto, derivación implícita, Newton, Taylor, ajuste de datos, diferenciales, tanques y unidades.
- **Tablas** de derivadas con su demostración breve y su gráfica, límites notables, álgebra, trigonometría y geometría de tanques.
- **Formulario**, **glosario**, **referencias** y buscador (tecla `/`).
- **Recorridos:** varios temas en orden para responder una sola pregunta, como diseñar una conducción o seguir un contaminante. Para agregar el de una clase, escribe una línea en `js/recorridos.js`.
- Avance por módulo guardado en el navegador, tema claro y oscuro, pantalla completa para exponer, descarga de imagen y CSV, enlace con los valores e informe para imprimir.

## Módulos

Los módulos siguen las unidades del programa de Cálculo Diferencial Aplicado (41090209). Cada seguimiento evalúa dos unidades: el 1, las unidades 1 y 2; el 2, las unidades 3 y 4; el 3, las unidades 5 y 6. Es la misma división del [examen por seguimientos](https://apandrespenaloza.github.io/simuladores-segundo-semestre/?materia=calculo).

<!-- programa -->
| Seguimiento | Unidad | Módulo | Idea central |
|---|---|---|---|
| 1 | 1 | Números reales e intervalos | Un intervalo reúne todos los números reales entre dos extremos. Cuando varias condiciones deben cumplirse a la vez se toma la intersección; cuando basta una, la unión. |
| 1 | 1 | Desigualdades, intervalos y valor absoluto | La solución de una desigualdad es un conjunto de números que se expresa como un intervalo o una unión de intervalos. Así se especifican los rangos de operación de temperatura, nivel o presión. |
| 1 | 1 | Inecuaciones polinómicas y racionales | Con todo a un lado y la expresión factorizada, el signo solo puede cambiar en los ceros del numerador y del denominador. Esos puntos parten la recta y basta estudiar el signo en cada tramo. |
| 1 | 2 | Dominio y rango de una función | El dominio es el conjunto de valores de x para los que la función existe. Cada operación que no siempre se puede hacer impone una condición, y el dominio es la intersección de todas. |
| 1 | 2 | Función lineal y función cuadrática | La función lineal tiene razón de cambio constante: su pendiente. La cuadrática cambia a un ritmo que varía de forma uniforme, y su vértice es el valor máximo o mínimo. |
| 1 | 2 | Transformación de funciones | Los parámetros de y = a·g(b(x − h)) + k trasladan, dilatan y reflejan la gráfica de una función base. Los externos (a, k) actúan sobre la imagen; los internos (b, h), sobre la variable. |
| 1 | 2 | Función compuesta y función inversa | Componer es aplicar una función al resultado de otra, y el orden importa. La inversa deshace la función: existe solo si a cada valor de y le corresponde un único valor de x. |
| 1 | 2 | Función exponencial y función logarítmica | Una magnitud es exponencial cuando en tiempos iguales cambia en la misma proporción. El logaritmo es su inversa: responde en cuánto tiempo se llega a un valor. |
| 1 | 2 | Funciones trigonométricas y fenómenos periódicos | El seno y el coseno describen lo que se repite: la marea, el consumo del día, una onda. Bastan cuatro números: valor medio, amplitud, periodo y desfase. |
| 1 | 2 | Modelos matemáticos a partir de datos | Un modelo resume un conjunto de mediciones en una función. El método de mínimos cuadrados da los parámetros que hacen mínima la suma de los cuadrados de los residuos. |
| 2 | 3 | Límite en un punto | El límite es el valor al que tienden las imágenes cuando x se aproxima a un punto. No depende de cuánto vale la función en ese punto ni de si está definida ahí. |
| 2 | 3 | Asíntotas y límites al infinito | Cuando \|x\| crece, un cociente de polinomios se comporta como el cociente de sus términos de mayor grado. Cerca de un cero del denominador que no se cancela, la función no está acotada. |
| 2 | 3 | Continuidad y derivabilidad de una función a trozos | Una función a trozos es continua en el empalme si los límites laterales coinciden con su valor, y es derivable si además coinciden las derivadas laterales. |
| 2 | 3 | Formas indeterminadas: límite de cualquier función | Se identifica la forma indeterminada, se transforma a 0/0 o ∞/∞ si hace falta y se aplica la regla de L’Hôpital hasta que el límite se obtenga por sustitución. |
| 2 | 4 | La derivada: de la secante a la tangente | La derivada es el límite del cociente incremental: la pendiente a la que tienden las rectas secantes cuando h tiende a 0. |
| 2 | 4 | Recta tangente y recta normal | Vista de cerca, la gráfica de una función derivable se confunde con una recta. Esa recta es la tangente, su pendiente es la derivada y la normal es su perpendicular. |
| 2 | 4 | Reglas de derivación paso a paso | Las funciones elementales se derivan combinando unas pocas reglas. Se empieza por la última operación que se haría al evaluar: suma, producto, cociente o composición. |
| 2 | 4 | Regla de la cadena | La derivada de una función compuesta es el producto de las derivadas de sus componentes, cada una evaluada en su argumento. El tren de engranajes lo representa: las relaciones de transmisión se multiplican. |
| 2 | 4 | Las gráficas de una función y de sus derivadas | La altura de la gráfica de f′ es la pendiente de f, y la de f″, la pendiente de f′. Con el signo de las derivadas se sabe dónde sube la función y hacia dónde se curva. |
| 3 | 5 | Derivación implícita | Una ecuación F(x, y) = 0 define localmente a y como función de x aunque no se pueda despejar. Al derivar los dos lados con la regla de la cadena se obtiene dy/dx. |
| 3 | 5 | Derivación logarítmica | El logaritmo convierte un producto en una suma y un exponente en un factor. Al derivar ln y aparece y′/y, el cambio relativo, que es la suma de los aportes de cada factor. |
| 3 | 5 | Razones de cambio relacionadas | Si dos magnitudes están ligadas por una ecuación y ambas dependen del tiempo, sus rapideces también lo están: se deriva la ecuación respecto a t y se despeja la que falta. |
| 3 | 5 | Derivadas de orden superior: velocidad y aceleración | La primera derivada de la posición es la velocidad y la segunda, la aceleración. Comparar sus signos indica si el movimiento se hace más rápido o más lento. |
| 3 | 6 | Máximos, mínimos y concavidad | El signo de la primera derivada determina dónde la función crece o decrece; el de la segunda, su concavidad. Con los dos se localizan y clasifican los extremos. |
| 3 | 6 | Estudio completo de una función | El dominio, los límites y los signos de f′ y f″ determinan la forma de la gráfica: asíntotas, monotonía, extremos y concavidad. |
| 3 | 6 | Optimización | Optimizar es expresar la magnitud de interés como función de una sola variable, hallar sus puntos críticos en el dominio factible y comprobar cuál da el máximo o el mínimo. |
| 3 | 6 | Canal trapezoidal: sección hidráulica óptima | Para un área mojada, una pendiente y un coeficiente n fijos, la ecuación de Manning da el caudal máximo cuando el perímetro mojado es mínimo: es la sección hidráulica óptima. |
<!-- /programa -->

### Cálculo en el agua

Aplicaciones de ingeniería. La unidad indica qué tema del curso usan.

<!-- agua -->
| Unidad | Módulo | Idea central |
|---|---|---|
| 6 | Tubería parcialmente llena: caudal máximo | En una tubería circular con flujo a superficie libre, el caudal de Manning no es máximo a sección llena: el máximo ocurre con y/D ≈ 0,94, porque cerca del llenado el perímetro mojado crece más rápido que el área. |
| 6 | Oxígeno crítico en un río | Aguas abajo de un vertimiento, el déficit de oxígeno crece mientras el consumo supera a la reaireación y luego disminuye. El punto crítico ocurre donde dD/dt = 0. |
| 4 | Vertedero de aforo: derivada y error de medición | Un vertedero convierte una altura en un caudal. La derivada dice cuánto cambia el caudal por cada centímetro, y con ella se estima el error del aforo. |
| 4 | Infiltración: lámina acumulada y su derivada | La lámina de agua que ha entrado al suelo es una función del tiempo, y su derivada es la capacidad de infiltración. En el modelo de Horton esa capacidad decae hasta un valor constante. |
| 3 | Tanque de mezcla: una concentración que se estabiliza | En un tanque bien mezclado la concentración tiende a la de la entrada. La diferencia entre las dos decae de forma exponencial, con el tiempo de residencia V/Q como escala. |
| 5 | Vaciado de un tanque por un orificio | La velocidad de salida depende de la raíz del nivel. Por eso el nivel no baja a ritmo constante: cae rápido al comienzo y cada vez más despacio. |
| 6 | Hidrograma de crecida: máximo e inflexiones | El caudal de una crecida sube, alcanza un máximo y baja. Su derivada dice a qué ritmo cambia, y las inflexiones señalan cuándo sube y cuándo baja más rápido. |
| 6 | Crecimiento logístico y demanda de agua | Una población crece casi exponencialmente al comienzo y se frena al acercarse a su límite. La inflexión señala cuándo crece más rápido y, por tanto, cuándo aumenta más rápido la demanda de agua. |
| 6 | Diámetro económico de una línea de bombeo | Un tubo grande cuesta más y uno pequeño gasta más energía. La suma de los dos costos tiene un mínimo, y la derivada lo encuentra. |
| 6 | Energía específica y profundidad crítica | Con un caudal fijo, el agua de un canal puede pasar profunda y lenta o poco profunda y rápida. Entre los dos regímenes hay una profundidad crítica, donde la energía es mínima. |
| 6 | Tanque de regulación: volumen máximo y mínimo del día | Al tanque entra un caudal constante y sale el que consume la población. Su derivada es la diferencia entre los dos, y el volumen es máximo o mínimo cuando son iguales. |
<!-- /agua -->

### Temas complementarios (fuera del programa)

No salen en el simulacro de cada seguimiento. El simulacro tiene una opción aparte para practicarlos.

<!-- comp -->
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
<!-- /comp -->

Para cambiar la distribución, edita `grupo`, `unidad` y `orden` al comienzo de cada archivo de `js/modulos/` (`grupo: 'agua'` marca una aplicación y `grupo: 'comp'`, un tema complementario).

## Usarlo

Ábrelo en la dirección de arriba: también se puede instalar en el celular y usar sin conexión. Una copia descargada funciona con doble clic en `index.html`, sin instalación ni servidor.

La página se publica sola con cada cambio en la rama `main` (Settings → Pages → Deploy from a branch, `main`, `/ (root)`).

Un enlace puede abrir un módulo con valores o en una pestaña: `index.html#razones;c=cono;Q=20;h=1.5`, `index.html#cadena;vista=practicar`.

## De dónde salen los números

El motor (`js/calculo.js`) lee la función, la deriva con reglas exactas y arma los pasos. La página *Verificación* lo compara cada vez con valores calculados por fuera: SymPy, NumPy, datos publicados, ejercicios clásicos y cuentas a mano. Las pruebas recalculan casi todas las respuestas de los retos por otro camino. La página *Referencias* reúne la bibliografía y los módulos que usan cada fuente.

Los datos de tanques, ríos, redes y municipios son ejemplos inventados, y los que vienen escritos en las hojas de los experimentos son un ejemplo que se reemplaza por las mediciones propias. Los límites de diseño del alcantarillado sanitario, las dotaciones y el volumen mínimo de los tanques son los de la Resolución 0330 de 2017 (RAS), consultada en diciembre de 2026.

Para correr todas las pruebas: `npm test`.

## Archivos

| Archivo | Contenido |
|---|---|
| `js/proyecto.js` | Título, curso, autores |
| `js/calculo.js` | Motor de cálculo simbólico |
| `js/analisis.js` | Límites, raíces, asíntotas, extremos, Taylor e intervalos |
| `js/conicas.js` | Elementos y clasificación de las cónicas |
| `js/revisor.js` | Lee las ecuaciones, juzga cada línea y reconoce el error |
| `js/planteo.js`, `js/problemas.js` | Revisa el planteamiento de problemas con texto; los problemas, sus errores típicos y sus dibujos |
| `js/cuaderno.js` | Página del cuaderno, editor y ejercicios |
| `js/modulos/` | Un archivo por módulo: controles, cálculo, escena, gráficas y comprobaciones |
| `js/teoria/` | Fundamento teórico, supuestos, preguntas de análisis y fuentes |
| `js/estudio/` | Preguntas de teoría, problemas resueltos, experimentos y palabras del buscador |
| `js/avanzados.js`, `js/intermedios.js` | Retos avanzados; retos básicos e intermedios, con comprobación |
| `js/paginas.js`, `js/recorridos.js`, `js/glosario.js`, `js/biblio.js` | Portada, calculadoras, tablas y formulario; recorridos; glosario; bibliografía en APA 7 |
| `js/simulacro.js` | Simulacro de examen |
| `js/verificacion.js` | Valores de referencia |
| `js/tex.js`, `js/graficas.js`, `js/pizarra.js`, `js/escena3d.js`, `js/estudio.js`, `js/app.js` | Fórmulas, gráficas, pizarra y vista 3D, pestañas de práctica y página |
| `sw.js`, `app.webmanifest` | Copia para usar sin conexión e instalación en el celular |
| `lib/` | Three.js, MathLive (editor de ecuaciones) y tipografías, con sus licencias |

## Cómo se desarrolla

Con [Spec Kit](https://github.com/github/spec-kit): primero se escribe qué debe hacer, después cómo, y solo entonces se cambia el código.

| Dónde | Qué hay |
|---|---|
| [`.specify/memory/constitution.md`](.specify/memory/constitution.md) | Las reglas que todo cambio respeta |
| [`specs/001-simulador-calculo/`](specs/001-simulador-calculo/spec.md) | Qué hace el simulador (`spec.md`), cómo está hecho (`plan.md`) y qué se comprobó (`tasks.md`) |
| `pruebas/` | Al menos una prueba por cada requisito `FR-xxx` |

`npm test` corre todas las pruebas, también en un navegador si Playwright está instalado. Deben pasar antes de subir un cambio a `main`.

## Autor

Andrés Mauricio Peñaloza Fernández. 2026-2. Institución Universitaria de Santa Marta (USM)

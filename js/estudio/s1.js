/* Seguimiento 1: preguntas de teoría, problemas resueltos y experimentos de las unidades 1 y 2.
   quiz: [pregunta, [correcta, tres distractores], explicación]. resuelto: { q, pasos: [título, texto, ecuación], r }. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('desigualdades', {
    quiz: [
      [R`Al dividir los dos lados de $-3x>12$ entre $-3$, ¿qué se obtiene?`, [R`$x<-4$`, R`$x>-4$`, R`$x<4$`, R`$x>4$`], R`Dividir o multiplicar por un número negativo invierte el sentido de la desigualdad.`],
      [R`¿Qué conjunto describe $|x-5|\le 2$?`, [R`Los números que distan de 5 a lo sumo 2: $[3;7]$`, R`Los números que distan de 2 a lo sumo 5: $[-3;7]$`, R`Los números que distan de 5 al menos 2: $(-\infty;3]\cup[7;+\infty)$`, R`Los números que distan de 0 a lo sumo 7: $[-7;7]$`], R`$|x-c|$ es la distancia entre $x$ y $c$. Pedir que sea menor o igual que 2 da un intervalo centrado en 5.`],
      [R`¿Por qué no se puede multiplicar $\frac{x+1}{x-4}\ge 0$ por $x-4$ sin más?`, ['Porque el signo de x − 4 depende de x y puede invertir la desigualdad', 'Porque x − 4 siempre es negativo en las inecuaciones racionales', 'Porque el denominador nunca puede multiplicarse en una fracción', 'Porque la fracción debe derivarse antes de despejar la variable'], R`Se resuelve con una tabla de signos: los puntos críticos son el cero del numerador y el del denominador, y este último se excluye.`],
      [R`¿Cuál es la solución de $x^2<9$?`, [R`$(-3;3)$`, R`$x<3$`, R`$x<\pm 3$`, R`$(-\infty;-3)\cup(3;+\infty)$`], R`$x^2<9$ equivale a $|x|<3$. Tomar la raíz sin el valor absoluto pierde la condición $x>-3$.`],
      [R`Un sensor de cloro mide $1{,}2\pm 0{,}15$ mg/L. ¿Qué expresión describe los valores posibles?`, [R`$|C-1{,}2|\le 0{,}15$`, R`$|C-0{,}15|\le 1{,}2$`, R`$|C+1{,}2|\le 0{,}15$`, R`$|C|\le 1{,}35$`], R`El valor central va restado dentro de las barras y la tolerancia, al otro lado: $1{,}05\le C\le 1{,}35$.`],
    ],
    resuelto: {
      q: 'Un tanque tiene 2 m³ de agua y recibe 0,3 m³ por minuto. La operación exige que el volumen esté entre 8 m³ y 12,5 m³. ¿En qué intervalo de tiempo se cumple? Escríbelo también con valor absoluto.',
      pasos: [['Plantear el volumen', 'El volumen inicial más lo que entra en t minutos.', R`V(t)=2+0{,}3t`], ['Escribir la condición', 'Es una desigualdad doble: las dos partes se cumplen a la vez.', R`8\le 2+0{,}3t\le 12{,}5`], ['Restar 2 en las tres partes', '', R`6\le 0{,}3t\le 10{,}5`], ['Dividir entre 0,3', 'Es positivo, así que el sentido no cambia.', R`20\le t\le 35`], ['Pasar a valor absoluto', 'El centro del intervalo es 27,5 y su semiancho, 7,5.', R`|t-27{,}5|\le 7{,}5`]],
      r: 'El volumen está en el rango entre los minutos 20 y 35.',
    },
    practica: {
      titulo: 'Tolerancia de una medida: ¿cuánto llena de verdad un vaso?', objetivo: 'Medir varias veces el mismo volumen, expresar el resultado como un intervalo y decidir si dos recipientes son iguales dentro de la tolerancia.',
      materiales: ['Un vaso con una marca de llenado', 'Jarra graduada, jeringa grande o balanza de cocina', 'Agua y un paño'],
      pasos: ['Llena el vaso hasta la marca y pasa el agua a la jarra graduada o pésala. Con balanza, 1 g de agua equivale a 1 mL.', 'Repite por lo menos seis veces, siempre llenando de nuevo hasta la marca.', 'Escribe cada medida en la tabla.', R`Compara el intervalo que resulta con el volumen que anuncia el fabricante: ¿cumple $|V-V_0|\le r$?`],
      calculo: { titulo: 'Tus medidas', tabla: { cols: [['Medida', 'mL']], filas: [[248], [251], [246], [250], [253], [247]], min: 3 }, campos: [['v', 'Volumen anunciado', 'mL', 250]],
        f({ d, v }) { const x = d.map((q) => q[0]), a = Math.min(...x), b = Math.max(...x), c = (a + b) / 2, r = (b - a) / 2, m = x.reduce((s, y) => s + y, 0) / x.length, N = CALC.motor.N; return [['Intervalo de las medidas', `[${N(a)}; ${N(b)}]`, 'mL'], ['Con valor absoluto', `|V − ${N(c)}| ≤ ${N(r)}`, 'mL'], ['Promedio', m, 'mL', { cifras: 4 }], ['Tolerancia relativa', (r / c) * 100, '%', { cifras: 3 }], ['Volumen anunciado', v >= a && v <= b ? 'está dentro del intervalo' : 'queda fuera del intervalo', '']]; } },
      analisis: ['¿De qué depende el ancho del intervalo: del vaso, de la jarra o de quien mide?', 'Si se exigiera una tolerancia de 1 mL, ¿qué habría que cambiar en el procedimiento?'], errores: ['Leer el nivel desde arriba y no a la altura de los ojos.', 'Dejar agua en el vaso al pasarla a la jarra.'],
    },
  });

  pon('funciones', {
    quiz: [
      [R`¿Hacia dónde se mueve la gráfica de $y=f(x-3)$ respecto a la de $y=f(x)$?`, ['3 unidades a la derecha', '3 unidades a la izquierda', '3 unidades hacia abajo', '3 unidades hacia arriba'], R`Para obtener la misma imagen hace falta un $x$ tres unidades mayor.`],
      [R`¿Qué efecto tiene el signo menos en $y=-f(x)$?`, ['Refleja la gráfica respecto al eje x', 'Refleja la gráfica respecto al eje y', 'Refleja la gráfica respecto al origen', 'Traslada la gráfica hacia abajo'], R`Cambia el signo de todas las imágenes. La reflexión respecto al eje $y$ es $y=f(-x)$.`],
      [R`La gráfica de $y=f(2x)$, comparada con la de $y=f(x)$, está`, ['comprimida horizontalmente a la mitad', 'dilatada horizontalmente al doble', 'dilatada verticalmente al doble', 'comprimida verticalmente a la mitad'], R`Cada valor de la función se alcanza con la mitad del $x$ original.`],
      [R`¿Cuál es el rango de $y=-2(x-1)^2+5$?`, [R`$(-\infty;5]$`, R`$[5;+\infty)$`, R`$(-\infty;1]$`, 'Todos los números reales'], R`La parábola abre hacia abajo y su vértice es $(1;5)$: 5 es el valor máximo.`],
      [R`¿Qué transformaciones llevan de $y=\sqrt{x}$ a $y=\sqrt{x+4}-2$?`, ['4 a la izquierda y 2 hacia abajo', '4 a la derecha y 2 hacia abajo', '4 a la izquierda y 2 hacia arriba', '4 hacia arriba y 2 a la izquierda'], R`El número que acompaña a $x$ mueve en sentido contrario a su signo; el que va por fuera mueve en el sentido de su signo.`],
    ],
    resuelto: {
      q: R`El caudal que consume una población se modela con $Q(t)=40+12\,\operatorname{sen}\!\left(\frac{\pi}{12}(t-6)\right)$, en L/s, con $t$ en horas desde la medianoche. Halla el periodo, los caudales máximo y mínimo y la hora de cada uno.`,
      pasos: [['Leer los parámetros', 'La función base es el seno: 12 es la amplitud, 40 el desplazamiento vertical y 6 el horizontal.', R`y=a\,\operatorname{sen}(b(t-h))+k`], ['Periodo', '', R`T=\frac{2\pi}{b}=\frac{2\pi}{\pi/12}=24\ \text{h}`], ['Caudal máximo', 'El seno llega a 1.', R`Q_{\text{máx}}=40+12=52\ \text{L/s}`], ['Hora del máximo', 'El seno vale 1 cuando su argumento es un cuarto de vuelta.', R`\frac{\pi}{12}(t-6)=\frac{\pi}{2}\ \Rightarrow\ t=12\ \text{h}`], ['Caudal mínimo', 'El seno vale −1 medio periodo después, a las 24 h, que es la medianoche.', R`Q_{\text{mín}}=40-12=28\ \text{L/s}`]],
      r: 'El consumo oscila entre 28 L/s a medianoche y 52 L/s a mediodía, con periodo de 24 horas.',
    },
  });

  pon('compuesta', {
    quiz: [
      [R`Si $f(x)=x^2$ y $g(x)=x+3$, ¿cuánto es $(f\circ g)(x)$?`, [R`$(x+3)^2$`, R`$x^2+3$`, R`$x^2(x+3)$`, R`$x^2+9$`], R`Primero actúa $g$ y después $f$: $f(g(x))=f(x+3)=(x+3)^2$. En el otro orden se obtiene $x^2+3$.`],
      [R`¿Cuál es el dominio de $\sqrt{4-x^2}$, vista como $f(g(x))$ con $f(u)=\sqrt{u}$?`, [R`$[-2;2]$`, R`$(-\infty;4]$`, R`$[0;2]$`, R`$[0;+\infty)$`], R`La función interna debe entregar valores que la externa admita: $4-x^2\ge 0$.`],
      ['¿Qué condición garantiza que una función tenga inversa?', ['Que cada imagen provenga de un solo valor de x', 'Que cada valor de x tenga una sola imagen', 'Que su gráfica pase por el origen', 'Que su dominio sea todos los reales'], 'La función debe ser inyectiva: ninguna recta horizontal corta su gráfica más de una vez. Tener una sola imagen por cada x solo dice que es función.'],
      [R`Si $f(3)=7$ y $f$ es invertible, ¿qué se sabe de $f^{-1}$?`, [R`$f^{-1}(7)=3$`, R`$f^{-1}(3)=7$`, R`$f^{-1}(3)=\frac{1}{7}$`, R`$f^{-1}(7)=\frac{1}{3}$`], R`La inversa intercambia los papeles de entrada y salida. No es el recíproco: $f^{-1}(x)\ne\frac{1}{f(x)}$.`],
      [R`La gráfica de $f^{-1}$ se obtiene de la de $f$ con una reflexión respecto`, [R`a la recta $y=x$`, 'al eje x', 'al eje y', 'al origen'], R`Cada punto $(a;b)$ de $f$ pasa a $(b;a)$, que es su simétrico respecto a $y=x$.`],
    ],
    resuelto: {
      q: R`El radio de una mancha de aceite sobre un embalse crece como $r(t)=2\sqrt{t}$ metros, con $t$ en horas. Expresa el área en función del tiempo y halla cuándo cubre 100 m².`,
      pasos: [['Función externa', 'El área depende del radio.', R`A(r)=\pi r^2`], ['Componer', 'Se reemplaza el radio por su expresión en t.', R`A(r(t))=\pi\left(2\sqrt{t}\right)^2=4\pi t`], ['Función inversa', 'Para saber el tiempo a partir del área se despeja t.', R`t(A)=\frac{A}{4\pi}`], ['Evaluar en 100 m²', '', R`t(100)=\frac{100}{4\pi}\approx 7{,}96\ \text{h}`]],
      r: 'La mancha cubre 100 m² a las 7,96 horas. Como A crece en proporción a t, el área aumenta siempre a la misma razón: 4π ≈ 12,57 m² por hora.',
    },
  });

  pon('modelos', {
    quiz: [
      ['¿Qué minimiza el método de mínimos cuadrados?', ['La suma de los cuadrados de los residuos', 'La suma de los residuos', 'La distancia al primer dato', 'El número de parámetros del modelo'], 'Un residuo es el valor medido menos el del modelo. Al elevarlos al cuadrado, los positivos y los negativos no se cancelan.'],
      [R`En $C=C_0e^{-kt}$, ¿qué gráfica da una recta?`, [R`$\ln C$ contra $t$`, R`$C$ contra $\ln t$`, R`$C$ contra $t^2$`, R`$\frac{1}{C}$ contra $\ln t$`], R`Al tomar logaritmos, $\ln C=\ln C_0-kt$: la pendiente es $-k$.`],
      ['Un ajuste lineal da R² = 0,97, pero los residuos forman una U. ¿Qué indica?', ['Que falta curvatura: el modelo lineal no describe la forma de los datos', 'Que el modelo es correcto, porque R² está cerca de 1', 'Que los datos tienen errores de medición muy grandes', 'Que hay que quitar los datos de los extremos'], 'Si el modelo es adecuado, los residuos no tienen patrón. R² solo mide cuánta variación explica, no si la forma es la correcta.'],
      ['¿Qué es extrapolar?', ['Usar el modelo fuera del rango de los datos', 'Usar el modelo entre dos datos medidos', 'Ajustar un modelo con más parámetros', 'Eliminar los datos que no se ajustan'], 'Fuera del rango no hay mediciones que respalden la forma del modelo, así que el error puede ser grande.'],
      [R`En un aforo, $Q=1{,}8\,h^{2{,}5}$. Si el nivel se duplica, el caudal se multiplica por`, [R`$2^{2{,}5}\approx 5{,}66$`, '2', '2,5', '5'], R`$\frac{Q(2h)}{Q(h)}=2^{2{,}5}$. El factor 1,8 se cancela.`],
    ],
    resuelto: {
      q: 'El cloro residual de un tanque baja de 2,0 mg/L a 1,2 mg/L en 4 horas. Con un modelo exponencial, ¿cuándo llega a 0,3 mg/L y a qué razón cambia al comienzo?',
      pasos: [['Modelo', 'En tiempos iguales se pierde la misma fracción.', R`C(t)=2\,e^{-kt}`], ['Constante k', 'Se usa el dato de las 4 horas.', R`1{,}2=2\,e^{-4k}\ \Rightarrow\ k=\frac{\ln(2/1{,}2)}{4}\approx 0{,}1277\ \text{h}^{-1}`], ['Tiempo para 0,3 mg/L', '', R`t=\frac{\ln(2/0{,}3)}{0{,}1277}\approx 14{,}9\ \text{h}`], ['Razón de cambio', 'La derivada del modelo es proporcional a la concentración.', R`C^{\prime}(t)=-k\,C(t)\ \Rightarrow\ C^{\prime}(0)=-0{,}1277\cdot 2\approx -0{,}255\ \text{mg/(L·h)}`]],
      r: 'Llega a 0,3 mg/L a las 14,9 horas. Al comienzo disminuye 0,255 mg/L por hora.',
    },
    practica: {
      titulo: 'Enfriamiento del agua: de los datos al modelo', objetivo: 'Medir cómo se enfría un vaso de agua, ajustar un modelo exponencial a la diferencia con la temperatura ambiente y calcular a qué razón se enfría en cada momento.',
      materiales: ['Un vaso o taza con agua caliente', 'Termómetro de cocina o sensor', 'Reloj o cronómetro', 'Termómetro ambiente'], cuidado: ['Usa agua a menos de 60 °C: más caliente puede quemar.', 'Pon el vaso en una superficie firme, lejos del borde.'],
      pasos: ['Anota la temperatura del ambiente y escríbela en la casilla.', 'Mide la temperatura del agua en el instante cero y después cada 5 minutos, durante 40 minutos. Agita con suavidad antes de cada lectura.', 'Escribe los datos en la tabla. La hoja ajusta un modelo exponencial a la diferencia entre el agua y el ambiente.', 'Compara la razón de cambio al comienzo y al final.'],
      calculo: { titulo: 'Tus datos', campos: [['Ta', 'Temperatura del ambiente', '°C', 28]], tabla: { cols: [['Tiempo', 'min'], ['Temperatura', '°C']], filas: [[0, 58], [5, 53.6], [10, 49.9], [15, 46.7], [20, 44.1], [25, 41.7], [30, 39.8], [40, 36.7]], min: 4 },
        f({ d, Ta }) { const P = d.map(([t, T]) => [t, T - Ta]); if (P.some((q) => q[1] <= 0)) throw new Error('Todas las temperaturas deben ser mayores que la del ambiente.'); const u = CALC.ajuste.ajusta('exp', P), [A, m] = u.c, N = CALC.motor.N, t1 = d[d.length - 1][0]; return [['Modelo', `T = ${N(Ta)} + ${N(A)}·<i>e</i><sup>${N(m)}<i>t</i></sup>`, '°C'], ['R² del ajuste', N(u.R2, 5), ''], ['Razón al comienzo', N(u.d(d[0][0])), '°C/min'], ['Razón al final', N(u.d(t1)), '°C/min'], ['Tiempo para que la diferencia baje a la mitad', N(Math.log(2) / -m), 'min']]; },
        grafica({ d, Ta }) { const u = CALC.ajuste.ajusta('exp', d.map(([t, T]) => [t, T - Ta])), a = d[0][0], b = d[d.length - 1][0], pt = [...Array(81)].map((_, i) => { const t = a + ((b - a) * i) / 80; return [t, Ta + u.f(t)]; }), y = d.map((q) => q[1]); return { titulo: 'Temperatura medida y modelo', ejeX: { et: 'Tiempo, min', min: a, max: b }, ejeY: { et: 'Temperatura, °C', min: Math.min(Ta, ...y) - 1, max: Math.max(...y) + 2 }, series: [{ nombre: 'Modelo', color: 1, puntos: pt }], puntos: d.map(([x, v]) => ({ x, y: v, fijo: true })), refs: [{ y: Ta, et: 'ambiente' }] }; } },
      analisis: ['¿Por qué la razón de enfriamiento disminuye aunque el agua siga perdiendo calor?', R`¿A qué valor tiende $T(t)$ cuando $t\to\infty$? Escríbelo como un límite.`, 'Repite con el vaso tapado: ¿qué parámetro del modelo cambia?'], errores: ['Leer antes de que el termómetro se estabilice.', 'Ajustar la exponencial a T y no a la diferencia con el ambiente.'], fuentes: ['openstax'],
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

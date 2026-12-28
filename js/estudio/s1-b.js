/* Preguntas, problemas resueltos y experimentos de reales, inecuaciones, dominio y funciones elementales. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('reales', {
    quiz: [
      [R`¿Cuál de estos números es irracional?`, [R`$\sqrt{5}$`, R`$\sqrt{16}$`, R`$0{,}333\ldots$`, R`$-\frac{7}{4}$`], R`$\sqrt{16}=4$, $0{,}333\ldots=\frac13$ y $-\frac74$ son racionales. $\sqrt5$ no se puede escribir como cociente de enteros.`],
      [R`¿Cuál es el resultado de $[1;6)\cap(4;9]$?`, [R`$(4;6)$`, R`$[4;6]$`, R`$[1;9]$`, R`$(4;6]$`], R`4 no pertenece al segundo intervalo y 6 no pertenece al primero: los dos extremos quedan excluidos.`],
      [R`Una bomba funciona si el nivel es menor que 1 m o mayor que 5 m. ¿Qué conjunto lo describe?`, [R`$(-\infty;1)\cup(5;+\infty)$`, R`$(-\infty;1)\cap(5;+\infty)$`, R`$(1;5)$`, R`$[1;5]$`], 'La palabra «o» indica una unión. La intersección de los dos tramos es vacía.'],
      [R`¿Por qué no se escribe $[2;+\infty]$?`, ['Porque +∞ no es un número real y no puede pertenecer al intervalo', 'Porque el intervalo debe tener los dos extremos iguales', 'Porque 2 no pertenece al intervalo', 'Porque el infinito siempre se escribe primero'], 'El símbolo indica que el intervalo no tiene cota superior.'],
      [R`Dos medidores dan $2{,}4\pm0{,}1$ y $2{,}7\pm0{,}1$ mg/L. ¿Son compatibles?`, ['No: los intervalos [2,3; 2,5] y [2,6; 2,8] no se cortan', 'Sí: la diferencia es menor que 0,5', 'Sí: los dos tienen la misma incertidumbre', 'No se puede saber sin conocer el valor verdadero'], R`La diferencia, $0{,}3$, es mayor que la suma de las incertidumbres, $0{,}2$.`],
    ],
    resuelto: {
      q: 'La coagulación de un agua funciona bien con pH entre 6,5 y 8,0, y la desinfección, con un pH de a lo sumo 7,5. Para proteger la tubería se pide además un pH mayor que 7,0. ¿Qué rango cumple las tres condiciones? Los límites son ilustrativos.',
      pasos: [['Escribir cada condición como intervalo', '', [R`A=[6{,}5;\,8{,}0]`, R`B=(-\infty;\,7{,}5]`, R`C=(7{,}0;\,+\infty)`]], ['Decidir la operación', 'Las tres condiciones deben cumplirse a la vez: es una intersección.', R`A\cap B\cap C`], ['Cortar las dos primeras', '', R`A\cap B=[6{,}5;\,7{,}5]`], ['Cortar con la tercera', '7,0 no pertenece a C, así que el extremo izquierdo queda abierto.', R`[6{,}5;\,7{,}5]\cap(7{,}0;\,+\infty)=(7{,}0;\,7{,}5]`]],
      r: 'Sirve un pH mayor que 7,0 y de hasta 7,5.',
    },
  });

  pon('inecuaciones', {
    quiz: [
      [R`¿Cuáles son los puntos críticos de $\frac{x^2-9}{x+1}\ge0$?`, [R`$-3$, $-1$ y $3$`, R`$-3$ y $3$`, R`$-1$`, R`$-9$, $-1$ y $9$`], 'Se toman los ceros del numerador y los del denominador.'],
      [R`¿Cuál es la solución de $(x-1)^2(x-4)\le0$?`, [R`$(-\infty;4]$`, R`$[1;4]$`, R`$(-\infty;1]\cup[4;+\infty)$`, R`$[4;+\infty)$`], R`$(x-1)^2$ nunca es negativo: el signo lo decide $x-4$. En $x=1$ el producto vale 0 y también cumple.`],
      [R`¿Qué error hay en pasar de $\frac{5}{x-2}\ge1$ a $5\ge x-2$?`, [R`Se multiplicó por $x-2$ sin saber su signo`, 'Se debía restar 1 en los dos lados', 'Se perdió el valor absoluto', 'No hay ningún error'], R`Si $x<2$ la desigualdad se invierte. La solución correcta es $(2;7]$ y no $(-\infty;7]$.`],
      [R`¿Qué signo tiene $x^2+x+5$?`, ['Positivo para todo x', 'Negativo entre sus dos raíces', 'Cambia de signo en x = −5', 'Depende del valor de x'], R`Su discriminante es $1-20<0$ y el coeficiente principal es positivo.`],
      [R`En una tabla de signos, ¿qué indica un factor $(x-3)^3$?`, ['Que el signo cambia al pasar por 3', 'Que el signo no cambia al pasar por 3', 'Que 3 no pertenece a la solución', 'Que hay tres puntos críticos'], 'El exponente impar conserva el cambio de signo. El exponente par lo elimina.'],
    ],
    resuelto: {
      q: R`La concentración de un trazador en un río es $C(t)=\frac{8t}{t^2+4}$ mg/L, con $t$ en horas. ¿Durante cuánto tiempo es de al menos 1,6 mg/L?`,
      pasos: [['Plantear la inecuación', '', R`\frac{8t}{t^2+4}\ge1{,}6`], ['Pasar todo a un lado', '', R`\frac{8t-1{,}6t^2-6{,}4}{t^2+4}\ge0`], ['Factorizar', 'Se saca −1,6 como factor común.', R`\frac{-1{,}6\,(t-1)(t-4)}{t^2+4}\ge0`], ['Estudiar el signo', R`$t^2+4$ siempre es positivo. Con el coeficiente negativo, la fracción es positiva donde $(t-1)(t-4)$ es negativo.`, R`1\le t\le4`]],
      r: 'Durante 3 horas, entre t = 1 h y t = 4 h.',
    },
  });

  pon('dominio', {
    quiz: [
      [R`¿Cuál es el dominio de $f(x)=\frac{1}{\sqrt{x-4}}$?`, [R`$(4;+\infty)$`, R`$[4;+\infty)$`, R`$\mathbb{R}-\{4\}$`, R`$(-\infty;4)$`], 'El radicando debe ser no negativo y, como está en el denominador, tampoco puede ser cero.'],
      [R`¿Cuál es el rango de $f(x)=e^{x}+2$?`, [R`$(2;+\infty)$`, R`$[2;+\infty)$`, R`$(0;+\infty)$`, 'Todos los reales'], R`$e^x$ toma todos los valores positivos, pero no el cero: $f$ se acerca a 2 sin alcanzarlo.`],
      [R`¿Qué función tiene como dominio todos los reales?`, [R`$\sqrt[3]{x-1}$`, R`$\sqrt{x-1}$`, R`$\ln(x-1)$`, R`$\frac{1}{x-1}$`], 'Una raíz de índice impar existe para cualquier radicando.'],
      [R`¿Cuál es el dominio de $\sqrt{x}+\sqrt{3-x}$?`, [R`$[0;3]$`, R`$[0;+\infty)$`, R`$(-\infty;3]$`, R`$(0;3)$`], R`Se necesitan $x\ge0$ y $x\le3$ a la vez.`],
      [R`El volumen de agua en un tanque de 5 m de alto es $V(h)=12h$. ¿Cuál es su dominio físico?`, [R`$[0;5]$`, 'Todos los reales', R`$[0;+\infty)$`, R`$[0;60]$`], R`El nivel está entre 0 y la altura del tanque. $[0;60]$ es el rango, en m³.`],
    ],
    resuelto: {
      q: R`Halla el dominio de $f(x)=\frac{\sqrt{6-x}}{\ln x}$.`,
      pasos: [['Raíz cuadrada', 'El radicando no puede ser negativo.', R`6-x\ge0\ \Rightarrow\ x\le6`], ['Logaritmo', 'Su argumento debe ser positivo.', R`x>0`], ['Denominador', 'No puede valer cero.', R`\ln x\neq0\ \Rightarrow\ x\neq1`], ['Intersección', 'Las tres condiciones se cumplen a la vez.', R`(-\infty;6]\cap(0;+\infty)\cap\left(\mathbb{R}-\{1\}\right)`]],
      r: R`$D=(0;1)\cup(1;6]$.`,
    },
  });

  pon('cuadratica', {
    quiz: [
      [R`Una tubería cobra un cargo fijo de 9 y 2,4 por cada m³. ¿Qué representa la pendiente?`, ['El costo de un metro cúbico adicional', 'El costo total', 'El cargo fijo', 'El consumo del mes'], 'La pendiente es la razón de cambio del costo respecto al consumo.'],
      [R`¿Cuál es el vértice de $f(x)=x^2-6x+5$?`, [R`$(3;-4)$`, R`$(-3;32)$`, R`$(6;5)$`, R`$(3;5)$`], R`$h=-\frac{-6}{2}=3$ y $f(3)=9-18+5=-4$.`],
      [R`Una función cuadrática con $a<0$ y discriminante negativo`, ['es negativa para todo x', 'es positiva para todo x', 'tiene dos raíces reales', 'tiene un mínimo'], 'Abre hacia abajo y no corta el eje x: toda la gráfica queda por debajo.'],
      ['Desde el suelo, un chorro con 30° alcanza 12 m. ¿Con qué otro ángulo alcanza lo mismo, a igual velocidad?', ['60°', '45°', '75°', '90°'], R`El alcance depende de $\sen2\theta$, y $\sen60^\circ=\sen120^\circ$.`],
      [R`En una tabla con $x=0,1,2,3$, los valores de $y$ son $1,4,9,16$. ¿Qué tipo de función es?`, ['Cuadrática: las segundas diferencias son constantes', 'Lineal: las diferencias son constantes', 'Exponencial: los cocientes son constantes', 'Ninguna de las anteriores'], R`Las primeras diferencias son 3, 5, 7 y las segundas, 2 y 2. Es $y=(x+1)^2$.`],
    ],
    resuelto: {
      q: R`Una boquilla a 1,5 m del suelo lanza agua a 10 m/s con un ángulo de 40° sobre la horizontal. Halla la altura máxima y el alcance. Usa $g=9{,}81$ m/s².`,
      pasos: [['Ecuación de la trayectoria', '', R`y=1{,}5+x\tan40^\circ-\frac{9{,}81\,x^2}{2\cdot10^2\cos^2 40^\circ}=1{,}5+0{,}8391x-0{,}08359x^2`], ['Abscisa del vértice', '', R`h=-\frac{b}{2a}=\frac{0{,}8391}{2\cdot0{,}08359}\approx5{,}02\ \text{m}`], ['Altura máxima', '', R`k=c-\frac{b^2}{4a}=1{,}5+\frac{0{,}8391^2}{4\cdot0{,}08359}\approx3{,}61\ \text{m}`], ['Alcance', 'Es la raíz positiva.', R`x=\frac{0{,}8391+\sqrt{0{,}8391^2+4\cdot0{,}08359\cdot1{,}5}}{2\cdot0{,}08359}\approx11{,}6\ \text{m}`]],
      r: 'Sube hasta 3,61 m, a 5,02 m de la boquilla, y cae a 11,6 m.',
    },
    practica: {
      titulo: 'La parábola de un chorro de agua', objetivo: 'Fotografiar un chorro, medir puntos de su trayectoria, ajustar una función cuadrática y calcular con ella la velocidad de salida.',
      materiales: ['Una manguera con caudal constante', 'Pared o tablero con cuadrícula, o una regla larga como referencia', 'Celular para tomar la foto', 'Un lugar que se pueda mojar'], cuidado: ['Mantén el agua lejos de tomas y extensiones eléctricas.', 'Recoge el agua en un balde para volver a usarla.'],
      pasos: ['Fija la manguera para que el chorro salga siempre igual, con cierto ángulo hacia arriba.', 'Toma la foto de frente, a la altura del chorro y desde lejos, para que la perspectiva no deforme las medidas.', 'Con la cuadrícula, mide al menos seis puntos del chorro. El origen está en la boquilla: x es la distancia horizontal y y, la altura.', 'Escribe los puntos. La hoja ajusta la parábola y calcula el ángulo y la velocidad de salida.', 'Repite con otra abertura de la llave y compara las velocidades.'],
      calculo: { titulo: 'Tus puntos', tabla: { cols: [['Distancia x', 'm'], ['Altura y', 'm']], filas: [[0, 0], [0.2, 0.21], [0.4, 0.34], [0.6, 0.4], [0.8, 0.37], [1, 0.27], [1.2, 0.1]], min: 4 }, formula: R`y=ax^2+bx+c\qquad \tan\theta=b\qquad v=\sqrt{\frac{-g\,(1+b^2)}{2a}}`,
        f({ d }) { const u = CALC.ajuste.ajusta('cua', d), [a, b, c] = u.c, N = CALC.motor.N; if (u.mal) throw new Error(u.mal); if (!(a < 0)) throw new Error('Con estos puntos la parábola abre hacia arriba. Revisa las alturas.'); return [['Parábola ajustada', `<i>y</i> = ${N(a)}<i>x</i>² ${b < 0 ? '−' : '+'} ${N(Math.abs(b))}<i>x</i> ${c < 0 ? '−' : '+'} ${N(Math.abs(c), 3)}`, ''], ['R² del ajuste', N(u.R2, 5), ''], ['Altura máxima', N(c - (b * b) / (4 * a)), 'm', { nota: `a ${N(-b / (2 * a))} m de la boquilla` }], ['Ángulo de salida', N((Math.atan(b) * 180) / Math.PI, 3), '°'], ['Velocidad de salida', N(Math.sqrt((-9.81 * (1 + b * b)) / (2 * a)), 3), 'm/s']]; },
        grafica({ d }) { const u = CALC.ajuste.ajusta('cua', d), x = d.map((q) => q[0]), y = d.map((q) => q[1]), a = Math.min(...x), b = Math.max(...x); return { titulo: 'Puntos medidos y parábola', ejeX: { et: 'Distancia, m', min: a, max: b }, ejeY: { et: 'Altura, m', min: Math.min(0, ...y), max: Math.max(...y) * 1.15 }, series: [{ nombre: 'Ajuste', color: 1, puntos: Array.from({ length: 81 }, (_, i) => { const t = a + ((b - a) * i) / 80; return [t, u.f(t)]; }) }], puntos: d.map(([p, q]) => ({ x: p, y: q, fijo: true })) }; } },
      analisis: ['¿Los puntos más alejados quedan por debajo de la parábola? Explica qué hace el aire.', 'Con el diámetro de la boquilla y la velocidad, calcula el caudal y compáralo con el que mides llenando un balde.'], errores: ['Tomar la foto en diagonal.', 'Medir la altura desde el suelo y no desde la boquilla.'], fuentes: ['precalculo', 'mott'],
    },
  });

  pon('exponencial', {
    quiz: [
      ['Una cantidad pierde 10 % cada día. Después de 10 días queda', ['cerca del 35 %', 'nada', 'el 10 %', 'el 90 %'], R`$0{,}9^{10}\approx0{,}349$: cada pérdida se calcula sobre lo que queda.`],
      [R`¿Qué representa $\ln2/k$ en un decaimiento $y_0e^{-kt}$?`, ['El tiempo en que la cantidad se reduce a la mitad', 'El tiempo en que la cantidad se agota', 'La cantidad que queda en t = 1', 'La razón de cambio inicial'], 'No depende del valor inicial.'],
      [R`¿A qué es igual $\ln\frac{a^3}{b}$, con $a$ y $b$ positivos?`, [R`$3\ln a-\ln b$`, R`$\frac{3\ln a}{\ln b}$`, R`$\ln(3a)-\ln b$`, R`$(\ln a)^3-\ln b$`], 'El cociente se convierte en resta y el exponente pasa a multiplicar.'],
      [R`Al graficar $\ln y$ contra $t$ se obtiene una recta de pendiente $-0{,}2$. ¿Qué modelo sigue $y$?`, [R`$y=y_0e^{-0{,}2t}$`, R`$y=y_0-0{,}2t$`, R`$y=y_0t^{-0{,}2}$`, R`$y=-0{,}2e^{t}$`], R`$\ln y=\ln y_0-0{,}2t$ equivale a $y=y_0e^{-0{,}2t}$.`],
      ['¿Qué función crece más rápido cuando x tiende a infinito?', [R`$1{,}01^{x}$`, R`$x^{100}$`, R`$1000x^2$`, R`$\ln x$`], 'Toda exponencial de base mayor que 1 supera a la larga a cualquier potencia.'],
    ],
    resuelto: {
      q: 'La DBO de un agua residual baja de 20 mg/L a 11 mg/L en 3 días. Con un decaimiento de primer orden, halla la constante k, la semivida y el tiempo para llegar a 5 mg/L.',
      pasos: [['Modelo', '', R`L(t)=20\,e^{-kt}`], ['Usar el dato', '', R`11=20\,e^{-3k}\ \Rightarrow\ e^{-3k}=0{,}55`], ['Aplicar logaritmo', '', R`k=-\frac{\ln0{,}55}{3}\approx0{,}1993\ \text{d}^{-1}`], ['Semivida', '', R`T=\frac{\ln2}{0{,}1993}\approx3{,}48\ \text{d}`], ['Tiempo para 5 mg/L', 'Es la cuarta parte: deben pasar dos semividas.', R`t=\frac{\ln(20/5)}{0{,}1993}\approx6{,}96\ \text{d}`]],
      r: 'k = 0,199 por día, semivida de 3,48 días y 6,96 días para llegar a 5 mg/L.',
    },
    practica: {
      titulo: 'Decaimiento con dados', objetivo: 'Simular un decaimiento al azar, medir su semivida y comprobar que la constante sale de la probabilidad de cada paso.',
      materiales: ['Entre 40 y 100 dados iguales (o papeles numerados del 1 al 6 en una bolsa)', 'Una caja con tapa', 'Papel y lápiz'],
      pasos: ['Cuenta los dados: ese es el valor en la tirada 0.', 'Ponlos en la caja, agita y destapa. Retira todos los que muestren un 6 y anota cuántos quedan.', 'Repite con los que quedan hasta que haya menos de cinco.', 'Escribe los datos. La hoja ajusta una exponencial y la compara con la teoría.'],
      calculo: { titulo: 'Tus tiradas', campos: [['c', 'Caras que se retiran', '', 1, [['1', 'Una de seis'], ['2', 'Dos de seis'], ['3', 'Tres de seis (como una moneda)']]]], tabla: { cols: [['Tirada', ''], ['Dados que quedan', '']], filas: [[0, 60], [1, 51], [2, 42], [3, 36], [4, 29], [5, 25], [6, 20], [7, 17], [8, 14], [10, 10]], min: 4 }, formula: R`N(n)=N_0\left(1-\frac{c}{6}\right)^{n}=N_0\,e^{-kn}\qquad k=-\ln\left(1-\frac{c}{6}\right)`,
        f({ d, c }) { if (d.some((q) => q[1] <= 0)) throw new Error('Quita las filas con cero dados: el logaritmo de cero no existe.'); const u = CALC.ajuste.ajusta('exp', d); if (u.mal) throw new Error(u.mal); const N = CALC.motor.N, k = -u.c[1], kt = -Math.log(1 - Number(c) / 6); return [['Constante k medida', N(k), 'por tirada'], ['Constante k teórica', N(kt), 'por tirada', { nota: `Diferencia: ${N(100 * Math.abs(k / kt - 1), 2)} %` }], ['Semivida medida', N(Math.LN2 / k, 3), 'tiradas'], ['Semivida teórica', N(Math.LN2 / kt, 3), 'tiradas'], ['R² del ajuste', N(u.R2, 5), '']]; },
        grafica({ d, c }) { const n0 = d[0][1], q = 1 - Number(c) / 6, b = Math.max(...d.map((x) => x[0])); return { titulo: 'Dados que quedan', ejeX: { et: 'Tirada', min: 0, max: b }, ejeY: { et: 'Dados', min: 0, max: Math.max(...d.map((x) => x[1])) * 1.08 }, series: [{ nombre: 'Teoría', color: 1, puntos: Array.from({ length: 81 }, (_, i) => { const t = (b * i) / 80; return [t, n0 * q ** t]; }) }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: ['¿Por qué los datos se apartan más de la curva cuando quedan pocos dados?', '¿Qué cambia si se retiran los que muestran 5 o 6? Predícelo antes de repetir.', 'Un átomo radiactivo tampoco «recuerda» cuánto lleva: ¿en qué se parece a un dado?'], errores: ['Volver a meter los dados que ya se retiraron.', 'Ajustar con la fila de cero dados.'], fuentes: ['precalculo'],
    },
  });

  pon('trigonometrica', {
    quiz: [
      [R`¿Cuál es el periodo de $y=3\cos\left(\frac{\pi t}{6}\right)$?`, ['12', '6', '3', R`$\frac{\pi}{6}$`], R`$T=\frac{2\pi}{\pi/6}=12$.`],
      ['El nivel de un puerto varía entre 0,4 m y 2,8 m. ¿Cuáles son el valor medio y la amplitud?', ['1,6 m y 1,2 m', '1,6 m y 2,4 m', '1,2 m y 1,6 m', '2,8 m y 0,4 m'], 'El valor medio es la semisuma y la amplitud, la mitad de la diferencia.'],
      [R`¿Cuántas soluciones tiene $\sen x=0{,}3$ en $[0;2\pi]$?`, ['Dos', 'Una', 'Ninguna', 'Infinitas'], R`Una en el primer cuadrante, $x\approx0{,}305$, y otra en el segundo, $\pi-0{,}305$.`],
      ['¿En qué momento es mayor la rapidez con que cambia una senoidal?', ['Al pasar por el valor medio', 'En el máximo', 'En el mínimo', 'Es la misma en todo momento'], 'En los extremos la tangente es horizontal y la razón de cambio es cero.'],
      [R`¿Cuál es la amplitud de $y=3\sen t+4\cos t$?`, ['5', '7', '1', '12'], R`$\sqrt{3^2+4^2}=5$. Las dos ondas no llegan a su máximo al mismo tiempo.`],
    ],
    resuelto: {
      q: 'En un puerto la bajamar es de 0,5 m y la pleamar, de 2,7 m, con 12,4 horas entre pleamares. La última pleamar fue a las 3:00. ¿Cuánto tiempo de cada ciclo hay al menos 2 m de agua?',
      pasos: [['Valor medio y amplitud', '', R`D=\frac{2{,}7+0{,}5}{2}=1{,}6\qquad A=\frac{2{,}7-0{,}5}{2}=1{,}1`], ['Frecuencia angular', '', R`\omega=\frac{2\pi}{12{,}4}\approx0{,}5067\ \text{rad/h}`], ['Modelo', 'El máximo ocurre en t = 3.', R`h(t)=1{,}6+1{,}1\cos\left(0{,}5067\,(t-3)\right)`], ['Igualar a 2 m', '', R`\cos\left(0{,}5067\,(t-3)\right)=\frac{0{,}4}{1{,}1}\approx0{,}3636`], ['Resolver', 'Hay un cruce antes de la pleamar y otro después.', R`t-3=\pm\frac{\arccos0{,}3636}{0{,}5067}\approx\pm2{,}37\ \text{h}`]],
      r: 'Hay al menos 2 m durante 4,73 horas: desde las 0:38 hasta las 5:22.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

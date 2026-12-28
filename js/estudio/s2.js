/* Seguimiento 2: preguntas de teoría, problemas resueltos y experimentos de las unidades 3 y 4. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('limites', {
    quiz: [
      [R`¿Qué afirma $\lim_{x\to 2}f(x)=5$?`, ['Que f(x) se acerca a 5 cuando x se acerca a 2, sin importar cuánto vale f(2)', 'Que f(2) = 5', 'Que f(x) vale 5 en todos los puntos cercanos a 2', 'Que f(x) nunca llega a valer 5'], 'El límite describe los valores cercanos al punto. La función puede no estar definida en 2 o valer otra cosa.'],
      ['¿Cuándo existe el límite de una función en un punto?', ['Cuando los dos límites laterales existen y son iguales', 'Cuando la función está definida en el punto', 'Cuando la función es creciente cerca del punto', 'Cuando alguno de los límites laterales existe'], 'Si los laterales difieren, la función no se aproxima a un único valor.'],
      [R`Al sustituir en $\frac{x^2-9}{x-3}$ con $x=3$ resulta $\frac{0}{0}$. ¿Qué significa?`, ['Que la forma es indeterminada y hay que transformar la expresión', 'Que el límite no existe', 'Que el límite vale 0', 'Que el límite vale 1'], R`Se factoriza: $\frac{(x-3)(x+3)}{x-3}=x+3$, que tiende a 6.`],
      [R`¿Cuánto vale $\lim_{x\to 0}\frac{\operatorname{sen}(5x)}{x}$?`, ['5', '1', '0', R`$\frac{1}{5}$`], R`Con $u=5x$, la expresión es $5\cdot\frac{\operatorname{sen}u}{u}$ y el cociente tiende a 1.`],
      [R`¿Qué técnica conviene para $\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}$?`, ['Multiplicar por el conjugado', 'Dividir entre la mayor potencia de x', 'Factorizar una diferencia de cubos', 'Usar el límite notable del seno'], R`El conjugado elimina la raíz del numerador: queda $\frac{1}{\sqrt{x+9}+3}$, que tiende a $\frac{1}{6}$.`],
    ],
    resuelto: {
      q: R`Calcula $\lim_{x\to 16}\frac{x^2-256}{\sqrt{x}-4}$.`,
      pasos: [['Sustituir', 'Da 0/0: es una forma indeterminada.', R`\frac{16^2-256}{\sqrt{16}-4}=\frac{0}{0}`], ['Factorizar el numerador', '', R`x^2-256=(x-16)(x+16)`], ['Usar el conjugado', R`$x-16$ también es una diferencia de cuadrados en $\sqrt{x}$.`, R`x-16=(\sqrt{x}-4)(\sqrt{x}+4)`], ['Simplificar', 'El factor que anulaba el denominador se cancela.', R`\frac{(\sqrt{x}-4)(\sqrt{x}+4)(x+16)}{\sqrt{x}-4}=(\sqrt{x}+4)(x+16)`], ['Volver a sustituir', '', R`(4+4)(16+16)=256`]],
      r: 'El límite es 256.',
    },
  });

  pon('asintotas', {
    quiz: [
      [R`¿Cuánto vale $\lim_{x\to\infty}\frac{6x^2-5x}{2x^2+1}$?`, ['3', '0', R`$+\infty$`, '−5'], 'Con grados iguales, el límite es el cociente de los coeficientes principales: 6/2.'],
      ['Si el grado del numerador es menor que el del denominador, la función racional tiende en el infinito a', ['0', '1', '+∞', 'el cociente de los coeficientes principales'], 'El denominador crece más rápido, así que el cociente se acerca a cero.'],
      [R`¿Qué ocurre en $x=2$ con $f(x)=\frac{x^2-4}{x-2}$?`, ['Hay una discontinuidad evitable, no una asíntota', 'Hay una asíntota vertical', 'Hay una asíntota horizontal', 'La función vale 0'], R`El factor $x-2$ se cancela y la función coincide con $x+2$ salvo en ese punto.`],
      ['¿Cuándo tiene una función racional asíntota oblicua?', ['Cuando el grado del numerador supera en 1 al del denominador', 'Cuando los dos grados son iguales', 'Cuando el grado del denominador supera en 1 al del numerador', 'Cuando el denominador no tiene ceros'], 'Al dividir queda una recta más un residuo que tiende a cero.'],
      ['¿Puede la gráfica cortar su asíntota horizontal?', ['Sí: la asíntota describe el comportamiento cuando |x| crece, no en puntos concretos', 'No: por definición nunca la toca', 'Solo si la función es polinómica', 'Solo si la asíntota es el eje x'], R`Por ejemplo, $\frac{\operatorname{sen}x}{x}$ corta infinitas veces su asíntota $y=0$.`],
    ],
    resuelto: {
      q: R`Un tanque muy grande tiene 400 L de agua dulce y recibe 20 L/min de salmuera de 30 g/L, sin salida. La concentración es $C(t)=\frac{600t}{400+20t}=\frac{30t}{t+20}$ g/L, con $t$ en minutos. ¿A qué valor se acerca y en cuánto tiempo alcanza el 90 % de él?`,
      pasos: [['Límite cuando t crece', 'Se divide el numerador y el denominador entre t.', R`\lim_{t\to\infty}\frac{30t}{t+20}=\lim_{t\to\infty}\frac{30}{1+\frac{20}{t}}=30\ \text{g/L}`], ['Interpretar', 'La recta C = 30 es una asíntota horizontal: la mezcla se acerca a la concentración de entrada sin superarla.', ''], ['Plantear el 90 %', '', R`\frac{30t}{t+20}=27`], ['Despejar', '', R`30t=27t+540\ \Rightarrow\ t=180\ \text{min}`]],
      r: 'Se acerca a 30 g/L y llega a 27 g/L a los 180 minutos, cuando el tanque ya tiene 4.000 L.',
    },
  });

  pon('continuidad', {
    quiz: [
      [R`¿Qué condiciones debe cumplir $f$ para ser continua en $x=a$?`, [R`Que $f(a)$ exista, que el límite exista y que sean iguales`, R`Que $f(a)$ exista`, 'Que los límites laterales existan', R`Que $f$ sea derivable en puntos cercanos a $a$`], R`Las tres condiciones se resumen en $\lim_{x\to a}f(x)=f(a)$.`],
      ['Los límites laterales son finitos y distintos. La discontinuidad es', ['de salto', 'evitable', 'infinita', 'esencial'], 'La gráfica pasa de una altura a otra. No se puede arreglar redefiniendo la función en un solo punto.'],
      ['¿Qué relación hay entre derivabilidad y continuidad?', ['Si es derivable en un punto, es continua en ese punto', 'Si es continua en un punto, es derivable en ese punto', 'Son propiedades equivalentes', 'Son propiedades independientes'], R`El recíproco es falso: $|x|$ es continua en 0 y no es derivable ahí.`],
      [R`$f(x)=\frac{x^2-1}{x-1}$ si $x\ne 1$. ¿Qué valor de $f(1)$ la hace continua?`, ['2', '1', '0', 'Ninguno: la discontinuidad no es evitable'], R`$\lim_{x\to 1}\frac{x^2-1}{x-1}=\lim_{x\to 1}(x+1)=2$.`],
      ['¿Dónde puede fallar la continuidad de una función definida a trozos con polinomios?', ['En los puntos donde cambia de fórmula', 'En los ceros de cada polinomio', 'En los extremos del dominio', 'En cualquier punto'], 'Cada polinomio es continuo en todo su tramo, así que solo hay que comparar los laterales en los empalmes.'],
    ],
    resuelto: {
      q: 'Una empresa cobra $2.000 por m³ hasta 15 m³ y $3.200 por cada m³ adicional. Escribe el valor de la factura, en miles de pesos, comprueba que es continua en 15 m³ y di si es derivable ahí.',
      pasos: [['Función a trozos', 'Desde 15 m³ se pagan los 30 miles anteriores y lo adicional.', R`C(x)=\begin{cases}2x & x\le 15\\ 30+3{,}2(x-15) & x>15\end{cases}`], ['Límites laterales', 'Los dos tramos llegan a la misma altura.', R`\lim_{x\to 15^-}2x=30\qquad \lim_{x\to 15^+}\left[30+3{,}2(x-15)\right]=30`], ['Continuidad', R`$C(15)=30$, igual al límite: es continua.`, ''], ['Derivadas laterales', 'Las pendientes de los dos tramos son distintas.', R`C^{\prime}_-(15)=2\qquad C^{\prime}_+(15)=3{,}2`]],
      r: 'Es continua pero no derivable en 15 m³: la gráfica tiene un punto anguloso, donde el costo de un metro cúbico más pasa de $2.000 a $3.200.',
    },
  });

  pon('limlibre', {
    quiz: [
      ['¿Cuáles son formas indeterminadas?', [R`$\frac{0}{0},\ \frac{\infty}{\infty},\ 0\cdot\infty,\ \infty-\infty$`, R`$\frac{0}{5},\ \frac{5}{\infty},\ 5\cdot\infty$`, R`$\frac{5}{0},\ \infty+\infty,\ 0^{5}$`, R`$\frac{0}{\infty},\ \infty\cdot\infty,\ 1^{5}$`], R`También lo son $1^{\infty}$, $0^0$ y $\infty^0$. Las otras tienen un resultado determinado: por ejemplo, $\frac{5}{\infty}$ tiende a 0.`],
      ['¿Qué exige la regla de L’Hôpital antes de derivar?', [R`Que la forma sea $\frac{0}{0}$ o $\frac{\infty}{\infty}$`, 'Que el denominador sea un polinomio', 'Que las dos funciones sean continuas en todos los reales', 'Que el límite sea finito'], R`Si la forma no es una de esas dos, la regla da resultados falsos: $\lim_{x\to 0}\frac{x+1}{x+2}=\frac{1}{2}$, no 1.`],
      [R`¿Cómo se prepara $\lim_{x\to 0^+}x\ln x$ para aplicar L’Hôpital?`, [R`Como $\frac{\ln x}{1/x}$`, R`Como $\ln(x^x)$ y se deriva el producto`, R`Como $\frac{x}{\ln x}$`, 'Se deriva cada factor por separado'], R`Un producto $0\cdot\infty$ se escribe como cociente. Queda $\frac{1/x}{-1/x^2}=-x$, que tiende a 0.`],
      [R`¿Cuánto vale $\lim_{x\to\infty}\left(1+\frac{3}{x}\right)^{x}$?`, [R`$e^{3}$`, '1', R`$+\infty$`, '3'], R`Es de la forma $1^{\infty}$. Con logaritmos, $x\ln\left(1+\frac{3}{x}\right)$ tiende a 3.`],
      [R`Al aplicar L’Hôpital a $\frac{N(x)}{D(x)}$ se calcula el límite de`, [R`$\frac{N^{\prime}(x)}{D^{\prime}(x)}$`, R`$\left(\frac{N}{D}\right)^{\prime}(x)$`, R`$\frac{N^{\prime}D-ND^{\prime}}{D^2}$`, R`$N^{\prime}(x)\,D^{\prime}(x)$`], 'El numerador y el denominador se derivan por separado; no se usa la regla del cociente.'],
    ],
    resuelto: {
      q: R`Calcula $\lim_{x\to 0}\frac{e^{2x}-1-2x}{x^2}$.`,
      pasos: [['Forma', 'El numerador y el denominador tienden a 0.', R`\frac{e^0-1-0}{0}=\frac{0}{0}`], ['Primera derivación', 'Se derivan por separado. Sigue siendo 0/0.', R`\lim_{x\to 0}\frac{2e^{2x}-2}{2x}=\frac{0}{0}`], ['Segunda derivación', 'Ahora el denominador es constante.', R`\lim_{x\to 0}\frac{4e^{2x}}{2}`], ['Sustituir', '', R`\frac{4\cdot 1}{2}=2`]],
      r: 'El límite es 2. Concuerda con el desarrollo de e²ˣ, cuyo término cuadrático es 2x².',
    },
  });

  pon('derivada', {
    quiz: [
      [R`El cociente $\frac{f(a+h)-f(a)}{h}$ es la pendiente de`, ['la recta secante por dos puntos de la curva', 'la recta tangente en a', 'la recta normal en a', 'la curva en todos sus puntos'], R`La tangente aparece al tomar el límite cuando $h\to 0$.`],
      [R`$V(t)$ es el volumen de un tanque en m³ y $t$ está en minutos. ¿En qué unidades está $V^{\prime}(t)$?`, ['m³/min', 'm³', 'min/m³', 'm³·min'], 'La derivada tiene las unidades de la función divididas entre las de la variable. Aquí es el caudal neto.'],
      [R`Si $V^{\prime}(10)=-4$, en el minuto 10 el tanque`, ['pierde agua a razón de 4 unidades por minuto', 'tiene −4 unidades de agua', 'ha perdido 4 unidades desde el comienzo', 'se vació hace 4 minutos'], 'El signo negativo indica que el volumen disminuye en ese instante; no dice cuánta agua queda.'],
      ['¿En cuál caso NO existe la derivada en un punto donde la función es continua?', ['Cuando la gráfica tiene un punto anguloso', 'Cuando la tangente es horizontal', 'Cuando la función vale cero', 'Cuando la función es creciente'], 'En un punto anguloso las pendientes laterales difieren. Con tangente horizontal la derivada existe y vale 0.'],
      [R`¿Qué diferencia hay entre $\frac{V(5)-V(0)}{5}$ y $V^{\prime}(5)$?`, ['La primera es una razón promedio en un intervalo; la segunda, la razón en un instante', 'Ninguna: son dos notaciones para lo mismo', 'La primera es la tangente y la segunda, la secante', 'La primera siempre es mayor'], 'Coinciden solo si el cambio es uniforme, es decir, si la función es lineal.'],
    ],
    resuelto: {
      q: R`El volumen de una represa pequeña es $V(t)=50+6t-0{,}25t^2$, en miles de m³, con $t$ en días. Halla $V^{\prime}(t)$ con la definición e interpreta $V^{\prime}(4)$.`,
      pasos: [['Incremento', '', R`V(t+h)-V(t)=6h-0{,}25\left(2th+h^2\right)`], ['Cociente incremental', 'Se divide entre h, que no es cero.', R`\frac{V(t+h)-V(t)}{h}=6-0{,}5t-0{,}25h`], ['Límite', '', R`V^{\prime}(t)=\lim_{h\to 0}\left(6-0{,}5t-0{,}25h\right)=6-0{,}5t`], ['Evaluar', '', R`V^{\prime}(4)=6-0{,}5\cdot 4=4`]],
      r: 'Al cuarto día la represa gana 4 mil m³ por día. Deja de ganar agua cuando V′(t) = 0, el día 12.',
    },
    practica: {
      titulo: 'Llenar una botella: razón promedio y razón instantánea', objetivo: 'Medir el nivel del agua mientras se llena una botella de forma irregular con caudal constante, y estimar la derivada con secantes cada vez más cortas.',
      materiales: ['Una botella transparente que no sea cilíndrica', 'Regla o cinta métrica pegada a la botella', 'Llave de agua con caudal fijo', 'Un celular para grabar en video'],
      pasos: ['Pega la regla en vertical, con el cero en el fondo.', 'Abre la llave poco y no la muevas. Graba en video el llenado completo.', 'En el video, anota el nivel cada 2 segundos.', 'Escribe los datos. La hoja calcula la razón promedio de cada tramo y estima la derivada en cada instante con una diferencia centrada.', 'Ubica en la botella dónde sube más rápido y dónde más lento.'],
      calculo: { titulo: 'Tus datos', tabla: { cols: [['Tiempo', 's'], ['Nivel', 'cm']], filas: [[0, 0], [2, 1.1], [4, 2.3], [6, 3.6], [8, 5.1], [10, 7], [12, 9.6], [14, 13.1], [16, 17]], min: 4 },
        f({ d }) { const N = CALC.motor.N, n = d.length, c = d.slice(1, -1).map((_, i) => [d[i + 1][0], (d[i + 2][1] - d[i][1]) / (d[i + 2][0] - d[i][0])]); if (d.some((q, i) => i && q[0] <= d[i - 1][0])) throw new Error('Los tiempos deben ir en orden creciente.'); const a = c.reduce((s, q) => (q[1] > s[1] ? q : s)), b = c.reduce((s, q) => (q[1] < s[1] ? q : s)); return [['Razón promedio de todo el llenado', N((d[n - 1][1] - d[0][1]) / (d[n - 1][0] - d[0][0])), 'cm/s'], ['Mayor razón estimada', N(a[1]), 'cm/s', { nota: `en t = ${N(a[0])} s: ahí la botella es más angosta` }], ['Menor razón estimada', N(b[1]), 'cm/s', { nota: `en t = ${N(b[0])} s: ahí la botella es más ancha` }]].concat(c.map((q) => [`h′(${N(q[0])}) estimada`, N(q[1]), 'cm/s'])); },
        grafica({ d }) { return { titulo: 'Nivel medido', ejeX: { et: 'Tiempo, s', min: d[0][0], max: d[d.length - 1][0] }, ejeY: { et: 'Nivel, cm', min: Math.min(0, ...d.map((q) => q[1])), max: Math.max(...d.map((q) => q[1])) * 1.08 }, series: [{ nombre: 'h(t)', color: 1, puntos: d }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: ['Con caudal constante, ¿por qué el nivel no sube a velocidad constante?', R`El caudal es $Q=A(h)\,h^{\prime}(t)$. Con tus razones, ¿cuántas veces más ancha es la botella en su parte más ancha que en la más angosta?`, '¿Qué pasaría con la estimación si midieras cada 0,5 segundos con una regla en centímetros?'], errores: ['Mover la llave durante el llenado.', 'Usar tramos muy cortos: el error de lectura pesa más que el cambio de nivel.'], fuentes: ['stewart'],
    },
  });

  pon('reglas', {
    quiz: [
      [R`¿Cuál es la derivada de $f(x)=x^3\operatorname{sen}x$?`, [R`$3x^2\operatorname{sen}x+x^3\cos x$`, R`$3x^2\cos x$`, R`$3x^2\operatorname{sen}x-x^3\cos x$`, R`$x^3\cos x$`], R`Regla del producto: $u^{\prime}v+uv^{\prime}$. La derivada de un producto no es el producto de las derivadas.`],
      [R`¿Cuál es la derivada de $\frac{x}{x^2+1}$?`, [R`$\frac{1-x^2}{(x^2+1)^2}$`, R`$\frac{1}{2x}$`, R`$\frac{x^2-1}{(x^2+1)^2}$`, R`$\frac{1+3x^2}{(x^2+1)^2}$`], R`Regla del cociente: $\frac{1\cdot(x^2+1)-x\cdot 2x}{(x^2+1)^2}$.`],
      [R`¿Cuál es la derivada de $\frac{4}{x^3}$?`, [R`$-\frac{12}{x^4}$`, R`$\frac{4}{3x^2}$`, R`$-\frac{12}{x^2}$`, R`$\frac{12}{x^4}$`], R`Se escribe $4x^{-3}$. Al bajar el exponente en 1, −3 pasa a −4.`],
      [R`¿Qué regla se aplica primero en $f(x)=(2x+1)^4\,e^{x}$?`, ['La del producto, porque la última operación al evaluar es multiplicar', 'La de la cadena, porque hay un paréntesis elevado', 'La de la potencia, porque el exponente es 4', 'La de la exponencial, porque su derivada es ella misma'], 'Se empieza por la última operación que se haría al evaluar. La cadena se usa después, dentro de uno de los factores.'],
      [R`¿Cuál es la derivada de $\ln(x)+\ln(5)$?`, [R`$\frac{1}{x}$`, R`$\frac{1}{x}+\frac{1}{5}$`, R`$\frac{1}{x+5}$`, R`$\frac{5}{x}$`], R`$\ln 5$ es una constante, así que su derivada es 0.`],
    ],
    resuelto: {
      q: R`La concentración de un trazador en un punto de un río es $C(t)=\frac{5t}{t^2+4}$ mg/L, con $t$ en horas. Halla $C^{\prime}(t)$, su valor en la primera hora y el instante en que la concentración deja de aumentar.`,
      pasos: [['Regla del cociente', '', R`C^{\prime}(t)=\frac{5(t^2+4)-5t\cdot 2t}{(t^2+4)^2}`], ['Simplificar', '', R`C^{\prime}(t)=\frac{20-5t^2}{(t^2+4)^2}=\frac{5(2-t)(2+t)}{(t^2+4)^2}`], ['En t = 1', '', R`C^{\prime}(1)=\frac{15}{25}=0{,}6\ \text{mg/(L·h)}`], ['Cuando se anula', 'El denominador siempre es positivo: solo cuenta el numerador, y t no puede ser negativo.', R`C^{\prime}(t)=0\ \Rightarrow\ t=2\ \text{h}`]],
      r: 'A la primera hora aumenta 0,6 mg/L por hora. Llega a su máximo a las 2 horas, con C(2) = 1,25 mg/L.',
    },
  });

  pon('cadena', {
    quiz: [
      [R`¿Cuál es la derivada de $(3x^2+1)^5$?`, [R`$30x(3x^2+1)^4$`, R`$5(3x^2+1)^4$`, R`$5(6x)^4$`, R`$30x(3x^2+1)^5$`], R`$5(3x^2+1)^4\cdot 6x$: derivada de la externa evaluada en la interna, por la derivada de la interna.`],
      [R`¿Cuál es la derivada de $\cos(4x)$?`, [R`$-4\operatorname{sen}(4x)$`, R`$-\operatorname{sen}(4x)$`, R`$4\operatorname{sen}(4x)$`, R`$-\operatorname{sen}(4)$`], R`Falta con frecuencia el factor 4, que es la derivada de la función interna.`],
      [R`¿Cuál es la derivada de $e^{-0{,}2t}$ respecto a $t$?`, [R`$-0{,}2\,e^{-0{,}2t}$`, R`$e^{-0{,}2t}$`, R`$-0{,}2t\,e^{-0{,}2t-1}$`, R`$-0{,}2\,e^{-0{,}2}$`], 'La exponencial se conserva y se multiplica por la derivada del exponente. No se usa la regla de la potencia.'],
      [R`Si $y=f(u)$ y $u=g(x)$, con $\frac{dy}{du}=3$ y $\frac{du}{dx}=-2$, ¿cuánto vale $\frac{dy}{dx}$?`, ['−6', '1', '−1,5', '5'], 'Las razones de cambio encadenadas se multiplican: 3 · (−2).'],
      [R`En $f(x)=\sqrt{1+\operatorname{sen}x}$, ¿cuál es la función interna?`, [R`$1+\operatorname{sen}x$`, R`$\operatorname{sen}x$`, R`$\sqrt{x}$`, R`$1+x$`], R`La última operación es la raíz, y se aplica a $1+\operatorname{sen}x$. La derivada es $\frac{\cos x}{2\sqrt{1+\operatorname{sen}x}}$.`],
    ],
    resuelto: {
      q: R`El agua sale por un orificio con velocidad $v=\sqrt{2gh}$. El nivel de un tanque baja como $h(t)=4-0{,}05t$ metros, con $t$ en segundos. ¿A qué razón cambia la velocidad de salida a los 30 s? Usa $g=9{,}8$ m/s².`,
      pasos: [['Identificar la composición', 'v depende de h y h depende de t.', R`\frac{dv}{dt}=\frac{dv}{dh}\cdot\frac{dh}{dt}`], ['Derivada externa', R`Con $2g=19{,}6$.`, R`\frac{dv}{dh}=\frac{19{,}6}{2\sqrt{19{,}6h}}=\frac{9{,}8}{v}`], ['Derivada interna', '', R`\frac{dh}{dt}=-0{,}05\ \text{m/s}`], ['Valores a los 30 s', '', R`h=4-1{,}5=2{,}5\ \text{m}\qquad v=\sqrt{19{,}6\cdot 2{,}5}=7\ \text{m/s}`], ['Multiplicar', '', R`\frac{dv}{dt}=\frac{9{,}8}{7}\cdot(-0{,}05)=-0{,}07\ \text{m/s}^2`]],
      r: 'La velocidad de salida es 7 m/s y disminuye 0,07 m/s cada segundo.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Temas complementarios: preguntas de teoría, problemas resueltos y experimentos. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('cono', {
    quiz: [
      ['Un plano paralelo a una generatriz del cono, que no pasa por el vértice, corta el cono en', ['una parábola', 'una elipse', 'una hipérbola', 'una circunferencia'], R`Es la única inclinación que da excentricidad 1.`],
      ['¿Qué valores de excentricidad corresponden a una elipse que no es circunferencia?', [R`$0<e<1$`, R`$e=1$`, R`$e>1$`, R`$e<0$`], R`$e=0$ es la circunferencia, $e=1$ la parábola y $e>1$ la hipérbola.`],
      ['El plano corta las dos hojas del cono y no pasa por el vértice. La sección es', ['una hipérbola', 'una elipse', 'dos rectas', 'dos parábolas'], 'Cada rama está en una hoja. Las dos rectas aparecen solo si el plano pasa por el vértice.'],
      ['¿Qué sección resulta al cortar una tubería cilíndrica con un plano inclinado 40° respecto a su sección recta?', ['Una elipse', 'Una circunferencia', 'Una parábola', 'Una hipérbola'], R`Sus semiejes son $\frac{R}{\cos 40^\circ}$ y $R$. La excentricidad es $\operatorname{sen}40^\circ\approx 0{,}643$.`],
      ['El plano pasa por el vértice y está menos inclinado que las generatrices. La intersección es', ['un punto', 'una recta', 'dos rectas', 'una circunferencia'], 'Es el caso degenerado de la elipse.'],
    ],
    resuelto: {
      q: R`Un cono tiene semiángulo $\alpha=30^\circ$. Un plano forma $45^\circ$ con la horizontal y no pasa por el vértice. ¿Qué curva resulta y cuál es su excentricidad?`,
      pasos: [['Inclinación de la generatriz', 'Respecto a la horizontal.', R`90^\circ-\alpha=60^\circ`], ['Comparar', 'El plano está menos inclinado que la generatriz: corta todas las generatrices de una hoja.', R`45^\circ<60^\circ\ \Rightarrow\ \text{elipse}`], ['Excentricidad', '', R`e=\frac{\operatorname{sen}\beta}{\cos\alpha}=\frac{\operatorname{sen}45^\circ}{\cos 30^\circ}\approx 0{,}816`]],
      r: 'Es una elipse de excentricidad 0,816. Con β = 60° sería una parábola.',
    },
  });

  pon('elementos', {
    quiz: [
      [R`En $\frac{x^2}{25}+\frac{y^2}{9}=1$, ¿cuál es la distancia del centro a cada foco?`, ['4', '5', '3', R`$\sqrt{34}$`], R`$c=\sqrt{a^2-b^2}=\sqrt{25-9}=4$. La suma $a^2+b^2$ se usa en la hipérbola.`],
      [R`¿Cuáles son las asíntotas de $\frac{x^2}{16}-\frac{y^2}{9}=1$?`, [R`$y=\pm\frac{3}{4}x$`, R`$y=\pm\frac{4}{3}x$`, R`$y=\pm\frac{9}{16}x$`, R`$y=\pm\frac{5}{4}x$`], R`$y=\pm\frac{b}{a}x$ con $a=4$ y $b=3$.`],
      [R`¿Dónde está el foco de $x^2=12y$?`, [R`$(0;3)$`, R`$(3;0)$`, R`$(0;12)$`, R`$(0;-3)$`], R`$4p=12$, así que $p=3$. Abre hacia arriba y su directriz es $y=-3$.`],
      ['¿Qué propiedad define a los puntos de una hipérbola?', ['La diferencia de sus distancias a dos puntos fijos es constante, en valor absoluto', 'La suma de sus distancias a dos puntos fijos es constante', 'Equidistan de un punto y de una recta', 'Están a la misma distancia de un punto fijo'], 'La suma constante define la elipse; la equidistancia a un punto y una recta, la parábola.'],
      ['¿Por qué un reflector parabólico concentra los rayos paralelos a su eje?', ['Porque la tangente forma ángulos iguales con el rayo que llega y con el segmento al foco', 'Porque todos sus puntos están a la misma distancia del foco', 'Porque su excentricidad es cero', 'Porque la directriz pasa por el foco'], 'La ley de reflexión envía cada rayo al foco.'],
    ],
    resuelto: {
      q: 'La sección de un túnel de conducción es la mitad superior de una elipse de 10 m de ancho en la base y 3 m de altura. Halla la distancia de los focos al centro, la excentricidad y la altura libre a 3 m del eje.',
      pasos: [['Semiejes', '', R`a=5\ \text{m}\qquad b=3\ \text{m}`], ['Ecuación', 'Con el origen en el centro de la base.', R`\frac{x^2}{25}+\frac{y^2}{9}=1`], ['Focos', '', R`c=\sqrt{25-9}=4\ \text{m}`], ['Excentricidad', '', R`e=\frac{4}{5}=0{,}8`], ['Altura en x = 3', '', R`y=3\sqrt{1-\frac{9}{25}}=2{,}4\ \text{m}`]],
      r: 'Los focos están a 4 m del centro, e = 0,8 y la altura libre a 3 m del eje es 2,4 m.',
    },
    practica: {
      titulo: 'Trazar una elipse con dos clavos y una cuerda', objetivo: 'Dibujar una elipse con el método del jardinero, medir puntos de la curva y comprobar que la suma de distancias a los focos es constante.',
      materiales: ['Cartón y una hoja grande', 'Dos chinches o tachuelas', 'Cuerda que no estire', 'Lápiz y regla'], cuidado: ['Pon cartón grueso debajo para que las chinches no atraviesen la mesa.'],
      pasos: ['Clava las dos chinches separadas unos 16 cm. Serán los focos.', 'Une los extremos de la cuerda para que quede un lazo, pásalo alrededor de las chinches y tensa con el lápiz.', 'Recorre toda la curva con la cuerda siempre tensa.', 'Marca cinco puntos o más y mide su distancia a cada foco.', 'Mide también los dos ejes de la elipse y compara.'],
      calculo: { titulo: 'Tus datos', campos: [['f', 'Distancia entre los focos', 'cm', 16]], tabla: { cols: [['Distancia a F₁', 'cm'], ['Distancia a F₂', 'cm']], filas: [[2.1, 17.9], [6, 14.1], [9.9, 10], [13.4, 6.7], [17.8, 2.2]], min: 3 }, formula: R`d_1+d_2=2a\qquad b=\sqrt{a^2-c^2}\qquad e=\frac{c}{a}`,
        f({ d, f }) { const s = d.map((q) => q[0] + q[1]), m = s.reduce((a, b) => a + b, 0) / s.length, a = m / 2, c = f / 2, N = CALC.motor.N; if (!(a > c && c > 0)) throw new Error('La suma de distancias debe ser mayor que la separación de los focos.'); return [['Suma de distancias, promedio', N(m), 'cm'], ['Mayor diferencia con el promedio', N(Math.max(...s.map((x) => Math.abs(x - m)))), 'cm', { nota: `${N((100 * Math.max(...s.map((x) => Math.abs(x - m)))) / m, 2)} %` }], ['Eje mayor, 2a', N(2 * a), 'cm'], ['Eje menor, 2b', N(2 * Math.sqrt(a * a - c * c)), 'cm'], ['Excentricidad', N(c / a, 3), '']]; } },
      analisis: ['¿Qué ocurre con la forma si acercas las chinches sin cambiar la cuerda?', '¿Con qué separación resultaría una circunferencia?'], errores: ['Una cuerda elástica: la suma deja de ser constante.', 'Inclinar el lápiz al trazar.'], fuentes: ['lehmann'],
    },
  });

  pon('general', {
    quiz: [
      [R`¿Qué tipo de cónica es $x^2+4xy+y^2-6=0$?`, ['Hipérbola', 'Elipse', 'Parábola', 'Circunferencia'], R`$B^2-4AC=16-4=12>0$.`],
      [R`¿Qué indica el término $xy$ en la ecuación?`, ['Que los ejes de la curva están girados respecto a los ejes coordenados', 'Que el centro no está en el origen', 'Que la curva es una hipérbola', 'Que la curva es degenerada'], R`El centro se desplaza con los términos $Dx$ y $Ey$.`],
      [R`¿Qué representa $x^2+y^2-4x+6y+13=0$?`, ['Un punto', 'Una circunferencia de radio 13', 'El conjunto vacío', 'Una circunferencia de radio 1'], R`Al completar cuadrados, $(x-2)^2+(y+3)^2=0$: solo el punto $(2;-3)$.`],
      [R`Para completar el cuadrado en $4x^2-16x$, primero se`, ['saca 4 como factor común', 'suma 64', 'divide 16 entre 2', 'suma 16'], R`$4(x^2-4x)=4(x-2)^2-16$. El coeficiente de $x^2$ dentro del paréntesis debe ser 1.`],
      ['¿Cuáles cantidades no cambian al girar los ejes?', [R`$A+C$ y $B^2-4AC$`, R`$A$ y $C$`, R`$D$ y $E$`, R`$B$ y $F$`], R`$F$ tampoco cambia al girar, pero $B$ sí: el giro se escoge para que valga 0.`],
    ],
    resuelto: {
      q: R`Identifica la cónica $4x^2+9y^2-16x+18y-11=0$ y halla su centro, sus semiejes y sus focos.`,
      pasos: [['Clasificar', 'Negativo y con A ≠ C.', R`B^2-4AC=0-4\cdot 4\cdot 9=-144\ \Rightarrow\ \text{elipse}`], ['Agrupar y sacar factor común', '', R`4(x^2-4x)+9(y^2+2y)=11`], ['Completar cuadrados', 'Lo que se suma dentro de cada paréntesis se multiplica por su factor.', R`4(x-2)^2+9(y+1)^2=11+16+9=36`], ['Forma canónica', '', R`\frac{(x-2)^2}{9}+\frac{(y+1)^2}{4}=1`], ['Focos', 'El eje mayor es horizontal.', R`c=\sqrt{9-4}=\sqrt{5}\qquad F=\left(2\pm\sqrt{5};\,-1\right)`]],
      r: 'Elipse de centro (2; −1), semiejes 3 y 2, y focos en (4,236; −1) y (−0,236; −1).',
    },
  });

  pon('epsilon', {
    quiz: [
      [R`En la definición de límite, ¿qué se escoge primero?`, [R`$\varepsilon$, y después $\delta$ en función de él`, R`$\delta$, y después $\varepsilon$ en función de él`, 'Los dos a la vez', R`El valor de $f(a)$`], R`Para todo $\varepsilon$ existe un $\delta$: $\delta$ depende de $\varepsilon$, no al revés.`],
      [R`¿Por qué se escribe $0<|x-a|$?`, ['Para que el valor de la función en a no intervenga', 'Para que x sea positivo', R`Para que $\delta$ sea menor que 1`, 'Para que la función sea continua'], R`El límite describe los puntos cercanos a $a$, sin incluirlo.`],
      [R`Para $f(x)=3x+1$ en $a=2$, ¿qué $\delta$ sirve si $\varepsilon=0{,}06$?`, ['0,02', '0,06', '0,18', '0,03'], R`$|f(x)-7|=3|x-2|<\varepsilon$ exige $|x-2|<\frac{\varepsilon}{3}=0{,}02$. Cualquiera menor también sirve; los otros tres son mayores.`],
      [R`Si $\delta=0{,}1$ sirve para cierto $\varepsilon$, entonces $\delta=0{,}05$`, ['también sirve', 'no sirve', R`solo sirve para un $\varepsilon$ menor`, 'solo sirve si la función es lineal'], 'Un entorno más pequeño está contenido en el anterior.'],
      [R`¿Qué significa que $\lim_{x\to a}f(x)\ne L$?`, [R`Que hay un $\varepsilon$ para el que ningún $\delta$ funciona`, R`Que para todo $\varepsilon$ ningún $\delta$ funciona`, R`Que $f(a)\ne L$`, R`Que hay un $\delta$ para el que ningún $\varepsilon$ funciona`], 'Es la negación de la definición: el «para todo» se convierte en «existe» y al revés.'],
    ],
    resuelto: {
      q: R`Demuestra con la definición que $\lim_{x\to 3}(4x-5)=7$ y halla $\delta$ para $\varepsilon=0{,}02$.`,
      pasos: [['Análisis', 'Se parte de lo que se quiere y se busca el factor |x − 3|.', R`|(4x-5)-7|=|4x-12|=4\,|x-3|`], ['Elegir δ', '', R`4\,|x-3|<\varepsilon\ \iff\ |x-3|<\frac{\varepsilon}{4}\ \Rightarrow\ \delta=\frac{\varepsilon}{4}`], ['Demostración', R`Sea $\varepsilon>0$ y $\delta=\frac{\varepsilon}{4}$. Si $0<|x-3|<\delta$, entonces:`, R`|(4x-5)-7|=4\,|x-3|<4\cdot\frac{\varepsilon}{4}=\varepsilon`], ['Con el valor dado', '', R`\delta=\frac{0{,}02}{4}=0{,}005`]],
      r: 'Con ε = 0,02 basta δ = 0,005: si x está entre 2,995 y 3,005, la función está entre 6,98 y 7,02.',
    },
  });

  pon('lhopital', {
    quiz: [
      ['¿A cuál de estos límites se le puede aplicar la regla directamente?', [R`$\lim_{x\to 0}\frac{e^x-1}{\operatorname{sen}x}$`, R`$\lim_{x\to 0}\frac{\cos x}{x}$`, R`$\lim_{x\to 1}\frac{x^2+1}{x+1}$`, R`$\lim_{x\to 0^+}x\ln x$`], R`El primero es $\frac{0}{0}$ y vale 1. El segundo es $\frac{1}{0}$, el tercero no es indeterminado y el cuarto es un producto que primero se escribe como cociente.`],
      [R`¿Cuánto vale $\lim_{x\to 0}\frac{1-\cos(4x)}{x^2}$?`, ['8', '4', '2', '16'], R`Dos aplicaciones: $\frac{4\operatorname{sen}4x}{2x}\to\frac{16\cos 4x}{2}\to 8$.`],
      [R`¿Cuánto vale $\lim_{x\to\infty}\frac{\ln x}{x}$?`, ['0', '1', R`$+\infty$`, 'No existe'], R`Con la regla, $\frac{1/x}{1}\to 0$: el logaritmo crece más despacio que cualquier potencia positiva de $x$.`],
      ['El límite del cociente de las derivadas no existe (ni es infinito). ¿Qué se concluye del límite original?', ['Nada: hay que usar otro método', 'Que tampoco existe', 'Que vale 0', 'Que es infinito'], R`$\lim_{x\to\infty}\frac{x+\operatorname{sen}x}{x}=1$, aunque $1+\cos x$ no tiene límite.`],
      [R`¿Cuál infinitésimo equivale a $1-\cos u$ cuando $u\to 0$?`, [R`$\frac{u^2}{2}$`, R`$u$`, R`$u^2$`, R`$\frac{u}{2}$`], R`Sale del desarrollo $\cos u=1-\frac{u^2}{2}+\cdots$`],
    ],
    resuelto: {
      q: R`Calcula $\lim_{x\to 0}\frac{x-\operatorname{sen}x}{x^3}$.`,
      pasos: [['Forma', '', R`\frac{0-0}{0}=\frac{0}{0}`], ['Primera aplicación', 'Sigue siendo 0/0.', R`\lim_{x\to 0}\frac{1-\cos x}{3x^2}`], ['Segunda aplicación', 'Sigue siendo 0/0.', R`\lim_{x\to 0}\frac{\operatorname{sen}x}{6x}`], ['Límite notable', '', R`\frac{1}{6}\lim_{x\to 0}\frac{\operatorname{sen}x}{x}=\frac{1}{6}`]],
      r: R`El límite es $\frac{1}{6}$. Reemplazar $\operatorname{sen}x$ por $x$ desde el comienzo daría 0, que es falso: en una resta no se puede usar solo el primer término.`,
    },
  });

  pon('diferenciales', {
    quiz: [
      [R`¿Qué diferencia hay entre $dy$ y $\Delta y$?`, [R`$dy$ se mide sobre la recta tangente y $\Delta y$, sobre la curva`, R`$dy$ se mide sobre la curva y $\Delta y$, sobre la tangente`, 'Ninguna, si la función es continua', R`$dy$ es siempre menor que $\Delta y$`], R`Coinciden para cualquier $dx$ solo si la función es lineal.`],
      [R`¿Cuál es la linealización de $\sqrt{x}$ en $a=9$?`, [R`$3+\frac{1}{6}(x-9)$`, R`$3+\frac{1}{3}(x-9)$`, R`$9+\frac{1}{6}(x-3)$`, R`$3+6(x-9)$`], R`$f(9)=3$ y $f^{\prime}(9)=\frac{1}{2\sqrt{9}}=\frac{1}{6}$.`],
      ['El radio de una esfera se mide con 1 % de error. ¿Qué error aproximado tiene su volumen?', ['3 %', '1 %', '2 %', '0,33 %'], R`$V=\frac{4}{3}\pi r^3$: el error relativo se multiplica por el exponente.`],
      [R`Si $f$ es cóncava hacia arriba, la aproximación con la recta tangente`, ['da un valor menor que el real', 'da un valor mayor que el real', 'es exacta', 'depende del signo de dx'], 'La curva queda por encima de sus tangentes.'],
      [R`Al reducir $dx$ a la mitad, el error de la aproximación lineal`, ['se reduce cerca de cuatro veces', 'se reduce a la mitad', 'no cambia', 'se reduce cerca de ocho veces'], R`El error es proporcional a $(dx)^2$, cuando $f^{\prime\prime}\ne 0$.`],
    ],
    resuelto: {
      q: R`El caudal de un vertedero triangular de 90° es $Q=1{,}37\,h^{5/2}$, con $h$ en metros y $Q$ en m³/s. Se lee $h=0{,}30\pm 0{,}005$ m. Halla el caudal y su error.`,
      pasos: [['Caudal', '', R`Q=1{,}37\,(0{,}30)^{5/2}\approx 0{,}0675\ \text{m}^3\text{/s}`], ['Diferencial', '', R`dQ=1{,}37\cdot\frac{5}{2}\,h^{3/2}\,dh`], ['Reemplazar', '', R`dQ=3{,}425\,(0{,}30)^{3/2}(0{,}005)\approx 0{,}0028\ \text{m}^3\text{/s}`], ['Error relativo', 'También sale directo: el exponente por el error relativo de h.', R`\frac{dQ}{Q}=\frac{5}{2}\cdot\frac{0{,}005}{0{,}30}\approx 4{,}17\,\%`]],
      r: 'Q = 67,5 ± 2,8 L/s. Un error de 1,7 % en el nivel produce uno de 4,2 % en el caudal.',
    },
  });

  pon('taylor', {
    quiz: [
      [R`¿Qué comparten $f$ y su polinomio de Taylor de grado 2 en $a$?`, [R`El valor, la primera y la segunda derivada en $a$`, R`Solo el valor en $a$`, 'Los ceros', 'El dominio'], 'Cada grado agrega la coincidencia de una derivada más.'],
      [R`¿Cuál es el polinomio de Maclaurin de grado 3 de $\operatorname{sen}x$?`, [R`$x-\frac{x^3}{6}$`, R`$x-\frac{x^3}{3}$`, R`$1-\frac{x^2}{2}$`, R`$x+\frac{x^3}{6}$`], R`El coeficiente de $x^3$ es $\frac{f^{\prime\prime\prime}(0)}{3!}=-\frac{1}{6}$.`],
      [R`¿De qué depende la cota del error de Lagrange para el grado $n$?`, [R`De la derivada de orden $n+1$ y de $|x-a|^{n+1}$`, R`De la derivada de orden $n$ y de $|x-a|^n$`, R`Solo de $n$`, R`Del valor de $f(a)$`], R`$|R_n|\le\frac{M}{(n+1)!}|x-a|^{n+1}$, con $M$ una cota de la derivada siguiente.`],
      [R`El polinomio de grado 1 de $f$ en $a$ es`, ['la recta tangente', 'la recta secante', 'la recta normal', 'una constante'], R`$f(a)+f^{\prime}(a)(x-a)$.`],
      [R`La serie de $\ln(1+x)$ en 0 converge para $-1<x\le 1$. ¿Qué pasa si se usa en $x=2$ con más términos?`, ['La aproximación empeora', 'La aproximación mejora', 'El error se mantiene constante', 'El polinomio deja de estar definido'], 'Fuera del intervalo de convergencia los términos crecen.'],
    ],
    resuelto: {
      q: R`En un reactor la fracción de contaminante que queda es $e^{-kt}$. Con $kt=0{,}2$, aproxima ese valor con el polinomio de grado 2 y acota el error.`,
      pasos: [['Polinomio de grado 2 en 0', '', R`e^x\approx 1+x+\frac{x^2}{2}`], ['Evaluar en −0,2', '', R`e^{-0{,}2}\approx 1-0{,}2+0{,}02=0{,}82`], ['Cota del error', R`Entre −0,2 y 0 la tercera derivada, $e^x$, no pasa de 1.`, R`|R_2|\le\frac{1}{3!}(0{,}2)^3\approx 0{,}00133`], ['Comparar con el valor exacto', '', R`e^{-0{,}2}=0{,}81873\qquad |0{,}82-0{,}81873|=0{,}00127`]],
      r: 'Queda el 82 %, con un error menor que 0,14 puntos porcentuales. El error real está dentro de la cota.',
    },
  });

  pon('teoremas', {
    quiz: [
      ['El teorema del valor medio necesita que la función sea', ['continua en [a, b] y derivable en (a, b)', 'derivable en a y en b', 'continua en (a, b)', 'creciente en [a, b]'], 'Si falla alguna, el punto puede no existir: |x| en [−1; 1] no tiene ninguno.'],
      ['¿Qué dice el teorema del valor medio en términos de movimiento?', ['Que en algún instante la velocidad instantánea es igual a la media', 'Que la velocidad media es el promedio de las velocidades extremas', 'Que la velocidad es constante en algún tramo', 'Que en algún instante la velocidad es cero'], 'Lo último es el teorema de Rolle, que pide además que las posiciones extremas sean iguales.'],
      [R`$f$ es continua en $[1;4]$, $f(1)=-2$ y $f(4)=3$. ¿Qué garantiza el teorema del valor intermedio?`, ['Que hay al menos un cero en (1; 4)', 'Que hay exactamente un cero en (1; 4)', 'Que f es creciente', 'Que hay un punto con derivada cero'], 'Garantiza existencia, no unicidad. Para que sea único hace falta, por ejemplo, que la función sea estrictamente monótona.'],
      ['¿Qué asegura el teorema de Weierstrass?', ['Que una función continua en un intervalo cerrado alcanza su máximo y su mínimo', 'Que toda función derivable tiene un máximo', 'Que una función continua en un intervalo abierto alcanza su máximo', 'Que los extremos están en puntos de derivada cero'], R`En un intervalo abierto puede fallar: $\frac{1}{x}$ en $(0;1)$ no tiene máximo.`],
      [R`Si $f^{\prime}(x)=0$ en todo un intervalo, entonces`, [R`$f$ es constante en él`, R`$f$ vale 0 en él`, R`$f$ es lineal con pendiente positiva`, R`$f$ tiene un máximo en él`], 'Es una consecuencia del teorema del valor medio.'],
    ],
    resuelto: {
      q: 'Un macromedidor registra que en 30 minutos pasaron 90 m³ por una tubería de conducción. La capacidad máxima de la válvula es 48 L/s. ¿Se excedió en algún momento?',
      pasos: [['Función', R`$V(t)$ es el volumen acumulado. Es continua y derivable, y $V^{\prime}(t)$ es el caudal.`, ''], ['Caudal medio', '', R`\frac{V(1800)-V(0)}{1800}=\frac{90}{1800}=0{,}05\ \text{m}^3\text{/s}=50\ \text{L/s}`], ['Teorema del valor medio', 'Existe un instante c en que el caudal es igual al medio.', R`V^{\prime}(c)=50\ \text{L/s}>48\ \text{L/s}`]],
      r: 'Sí: en al menos un instante el caudal fue 50 L/s. El teorema asegura que ese instante existe, pero no dice cuál es.',
    },
  });

  pon('newton', {
    quiz: [
      ['¿Qué es cada nueva aproximación del método de Newton?', ['El corte con el eje x de la recta tangente en la aproximación anterior', 'El punto medio del intervalo que contiene la raíz', 'El corte de la gráfica con el eje y', 'El punto donde la derivada es cero'], 'El punto medio corresponde al método de bisección.'],
      [R`Para $f(x)=x^2-2$ y $x_0=1$, ¿cuánto vale $x_1$?`, ['1,5', '1,4142', '0,5', '2'], R`$x_1=1-\frac{1-2}{2}=1{,}5$. La raíz es 1,4142.`],
      ['¿En qué caso falla el método en un paso?', ['Cuando la derivada en la aproximación es cero', 'Cuando la función es negativa en la aproximación', 'Cuando la raíz es irracional', 'Cuando la aproximación es menor que la raíz'], 'La tangente es horizontal y no corta el eje x.'],
      ['Cerca de una raíz simple, con cada paso el número de cifras correctas', ['aproximadamente se duplica', 'aumenta en una', 'no cambia', 'aumenta en dos'], 'La convergencia es cuadrática: el nuevo error es proporcional al cuadrado del anterior.'],
      ['¿Qué criterio práctico se usa para detener las iteraciones?', ['Que dos aproximaciones seguidas difieran menos que la tolerancia', 'Que la derivada sea menor que la tolerancia', 'Que se hayan hecho diez pasos', 'Que la función cambie de signo'], R`También se revisa que $|f(x_n)|$ sea pequeña.`],
    ],
    resuelto: {
      q: R`Por un canal rectangular circulan 2 m²/s por metro de ancho con una energía específica de 2 m. La profundidad cumple $y^3-2y^2+0{,}2039=0$. Halla la profundidad del flujo subcrítico con el método de Newton, desde $y_0=2$.`,
      pasos: [['Función y derivada', '', R`f(y)=y^3-2y^2+0{,}2039\qquad f^{\prime}(y)=3y^2-4y`], ['Fórmula', '', R`y_{n+1}=y_n-\frac{f(y_n)}{f^{\prime}(y_n)}`], ['Primer paso', '', R`y_1=2-\frac{0{,}2039}{4}\approx 1{,}9490`], ['Segundo paso', '', R`y_2\approx 1{,}9462`], ['Tercer paso', 'Ya no cambia en la cuarta cifra decimal.', R`y_3\approx 1{,}9462`]],
      r: 'La profundidad es 1,946 m. Es mayor que la crítica, 0,742 m, así que el flujo es subcrítico.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

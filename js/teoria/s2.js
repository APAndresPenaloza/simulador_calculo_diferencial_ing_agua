/* Fundamento teórico del seguimiento 2 (unidades 3 y 4). El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.limites = {
    teoria: [
      { t: 'Noción de límite', p: R`Se escribe $\lim_{x\to a}f(x)=L$ cuando los valores de $f(x)$ se pueden acercar a $L$ tanto como se quiera tomando $x$ suficientemente cerca de $a$, con $x\neq a$. El valor $f(a)$ no interviene: puede ser distinto de $L$ o no existir.` },
      { t: 'Límites laterales', p: R`Si $x$ se aproxima solo por valores menores que $a$, o solo por valores mayores, se obtienen los límites laterales. El límite existe si y solo si los dos existen y son iguales.`, ec: R`\lim_{x\to a}f(x)=L\ \iff\ \lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L` },
      { t: 'Leyes de los límites', p: R`Si existen los límites de $f$ y $g$, el límite de una suma, un producto o un cociente es la suma, el producto o el cociente de los límites, este último con denominador distinto de cero. Por eso los polinomios y las funciones racionales se evalúan por sustitución directa en su dominio.`, ec: R`\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{\lim_{x\to a}f(x)}{\lim_{x\to a}g(x)},\qquad \lim_{x\to a}g(x)\neq0` },
      { t: 'La forma indeterminada 0/0', p: R`Si el numerador y el denominador se anulan en $a$, la ley del cociente no se aplica. Se busca una función igual a la original para $x\neq a$ que sí admita la sustitución, factorizando, racionalizando con el conjugado o con un límite notable.`, ec: R`\lim_{x\to a}\frac{x^2-a^2}{x-a}=\lim_{x\to a}(x+a)=2a` },
      { t: 'Límites trigonométricos notables', p: R`El teorema de compresión aplicado a $\cos x<\frac{\sen x}{x}<1$, válida para $0<|x|<\pi/2$, da el primero. El segundo se obtiene al multiplicar numerador y denominador por $1+\cos x$.`, ec: R`\lim_{x\to0}\frac{\sen x}{x}=1,\qquad \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12` },
      { t: 'Límites infinitos', p: R`Escribir que el límite es $+\infty$ significa que $f(x)$ supera cualquier cota cuando $x$ se acerca a $a$. El límite no existe como número real, y la recta $x=a$ es una asíntota vertical.`, ec: R`\lim_{x\to a}\frac{1}{(x-a)^2}=+\infty` },
    ],
    supuestos: [
      R`Los ángulos están en radianes. En grados, el cociente $\frac{\sen x}{x}$ tiende a $\frac{\pi}{180}$ y no a 1.`,
      'Los valores calculados a una distancia finita del punto sugieren el límite, pero no lo demuestran. La demostración es el procedimiento algebraico.',
      'A distancias muy pequeñas, la resta de números casi iguales pierde cifras en el computador; por eso el control llega hasta 0,001.',
    ],
    preguntas: [
      [R`¿Puede existir $\lim_{x\to a}f(x)$ si $f(a)$ no está definida? ¿Y si $f(a)$ tiene otro valor?`, R`Sí en los dos casos, porque el límite depende de los valores de $f$ cerca de $a$ y no en $a$. Por ejemplo, $\frac{x^2-4}{x-2}$ tiende a 4 en 2 aunque no está definida ahí.`],
      [R`¿Por qué una tabla de $\sen(\pi/x)$ en $x=0{,}1$, $0{,}01$ y $0{,}001$ sugiere un límite falso en 0?`, R`En esos puntos $\pi/x$ es un múltiplo entero de $\pi$ y la tabla siempre da 0. Pero cerca de 0 la función toma todos los valores entre −1 y 1: el límite no existe.`],
      [R`Si $f$ y $g$ tienden a 0, ¿qué se puede decir del límite de $f/g$?`, R`Nada sin más información. En 0, $\frac{x^2}{x}$ tiende a 0, $\frac{x}{x}$ a 1, $\frac{x}{x^3}$ a $+\infty$ y $\frac{|x|}{x}$ no tiene límite.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };

  T.asintotas = {
    teoria: [
      { t: 'Límites al infinito y asíntota horizontal', p: R`Si $f(x)$ se acerca a $L$ tanto como se quiera cuando $x$ es suficientemente grande, la recta $y=L$ es una asíntota horizontal. Una función puede tener hasta dos, una por cada lado.`, ec: R`\lim_{x\to\pm\infty}\frac{1}{x^{n}}=0\qquad (n=1,2,3,\ldots)` },
      { t: 'Cociente de polinomios', p: R`Se dividen numerador y denominador entre la mayor potencia de $x$ del denominador. En el límite solo cuentan los términos de mayor grado.`, ec: R`\lim_{x\to+\infty}\frac{a_nx^n+\cdots}{b_mx^m+\cdots}=\begin{cases}0 & \text{si } n<m\\ a_n/b_m & \text{si } n=m\\ \pm\infty & \text{si } n>m\end{cases}` },
      { t: 'Asíntota oblicua', p: R`Si el grado del numerador supera en uno al del denominador, la división da una recta más un residuo que tiende a cero. Esa recta es la asíntota oblicua.`, ec: [R`f(x)=mx+n+\frac{r(x)}{q(x)},\qquad \frac{r(x)}{q(x)}\to0`, R`m=\lim_{x\to\infty}\frac{f(x)}{x},\qquad n=\lim_{x\to\infty}\big(f(x)-mx\big)`] },
      { t: 'Asíntota vertical o discontinuidad evitable', p: R`Un cero $a$ del denominador produce una asíntota vertical si lo sigue anulando después de simplificar. Si el factor $x-a$ se cancela por completo, el límite en $a$ es finito y la discontinuidad es evitable.`, ec: R`\lim_{x\to a}\frac{(x-a)\,p(x)}{(x-a)\,q(x)}=\frac{p(a)}{q(a)},\qquad q(a)\neq0` },
      { t: 'Saturación', p: R`En un modelo de ingeniería la asíntota horizontal suele representar un valor límite. En la ecuación de Monod, la velocidad de crecimiento de los microorganismos se aproxima a $\mu_{m}$ cuando la concentración $S$ del sustrato es muy grande.`, ec: R`\mu(S)=\mu_{m}\,\frac{S}{K_S+S},\qquad \lim_{S\to\infty}\mu(S)=\mu_{m}`, d: R`$K_S$ es la concentración con la que se alcanza la mitad de $\mu_{m}$.` },
    ],
    supuestos: [
      'El módulo analiza cocientes de polinomios de grado 2 o menor. Otras funciones se pueden escribir en los módulos de formas indeterminadas y de estudio completo.',
      'La gráfica cubre de −10 a 10. El comportamiento al infinito se obtiene de los coeficientes, no del dibujo.',
    ],
    preguntas: [
      ['¿Puede la gráfica de una función cortar su asíntota horizontal?', R`Sí. La asíntota describe el comportamiento cuando $x\to\pm\infty$. La función $\frac{x}{x^2+1}$ tiene la asíntota $y=0$ y la corta en $x=0$.`],
      ['¿Puede una función racional tener a la vez una asíntota horizontal y una oblicua?', R`No: el cociente de los términos de mayor grado es el mismo en los dos extremos. Con raíces sí es posible: $\sqrt{x^2+1}+x$ tiende a 0 en $-\infty$ y se aproxima a la recta $y=2x$ en $+\infty$.`],
      [R`¿Por qué $\frac{\sqrt{4x^2+1}}{x}$ tiene límites distintos en $+\infty$ y en $-\infty$?`, R`Porque $\sqrt{4x^2}=2|x|$. Para $x<0$ se tiene $|x|=-x$ y el cociente tiende a −2; para $x>0$ tiende a 2.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax', 'chapra'],
  };

  T.continuidad = {
    teoria: [
      { t: 'Continuidad en un punto', p: R`Una función es continua en $c$ si se cumplen tres condiciones: $f(c)$ existe, el límite en $c$ existe y los dos valores coinciden.`, ec: R`\lim_{x\to c}f(x)=f(c)` },
      { t: 'Tipos de discontinuidad', p: R`Es evitable si el límite existe pero no coincide con $f(c)$, o $f(c)$ no está definida. Es de salto si los límites laterales son finitos y distintos, e infinita si alguno no está acotado. Si un límite lateral no existe porque la función oscila, la discontinuidad es esencial.`, ec: R`\text{salto}=\lim_{x\to c^+}f(x)-\lim_{x\to c^-}f(x)` },
      { t: 'Operaciones entre funciones continuas', p: R`Las sumas, los productos, los cocientes con denominador distinto de cero y las composiciones de funciones continuas son continuos. Por eso las funciones elementales son continuas en su dominio, y en una función a trozos solo hay que revisar los puntos donde cambia la fórmula.`, ec: R`\lim_{x\to c}f\big(g(x)\big)=f\Big(\lim_{x\to c}g(x)\Big)`, d: R`Si $f$ es continua en el límite de $g$.` },
      { t: 'Derivable implica continua', p: R`Si $f$ es derivable en $c$, la diferencia $f(x)-f(c)$ es el producto de un cociente con límite finito por un factor que tiende a cero. El recíproco es falso: en un punto anguloso las derivadas laterales existen y son distintas.`, ec: R`f(x)-f(c)=\frac{f(x)-f(c)}{x-c}\,(x-c)\ \longrightarrow\ f'(c)\cdot0=0` },
      { t: 'Teorema del valor intermedio', p: R`Una función continua en $[a;\,b]$ toma todos los valores comprendidos entre $f(a)$ y $f(b)$. Si el nivel de un tanque pasa de forma continua de 1 m a 3 m, en algún instante fue 2 m.`, ec: R`f(a)<k<f(b)\ \Rightarrow\ \text{existe } c\in(a;\,b)\ \text{ con } f(c)=k` },
    ],
    supuestos: [
      R`El módulo usa la parábola $x^2+a$ a la izquierda de $c$ y la recta $kx+d$ a la derecha. Las dos son derivables en toda la recta, así que el único punto por revisar es el empalme.`,
      R`Comparar las derivadas de los dos tramos solo es válido si la función ya es continua en $c$.`,
    ],
    preguntas: [
      [R`Si $f'(x)$ tiende a 2 por los dos lados de $c$, ¿$f$ es derivable en $c$?`, R`Solo si además es continua. La función igual a $2x$ si $x<0$ y a $2x+1$ si $x\ge0$ tiene pendiente 2 en los dos lados y no es derivable en 0, porque tiene un salto.`],
      ['¿El valor de una factura de agua con precios por bloques es una función continua del consumo? ¿Es derivable?', 'Es continua si cada precio se cobra solo por los metros cúbicos que caen en su bloque. No es derivable en los límites de los bloques, donde cambia el precio por metro cúbico.'],
      [R`¿Qué discontinuidades tiene la función parte entera $\lfloor x\rfloor$?`, 'Una en cada número entero, todas de salto y de magnitud 1.'],
    ],
    fuentes: ['stewart', 'larson', 'spivak'],
  };

  T.limlibre = {
    teoria: [
      { t: 'Las siete formas indeterminadas', p: R`Una forma es indeterminada cuando conocer los límites de las partes no basta para conocer el del conjunto. En cambio, $\frac{1}{\infty}$ y $0^{+\infty}$ no lo son: las dos llevan a cero.`, ec: R`\frac00,\quad \frac{\infty}{\infty},\quad 0\cdot\infty,\quad \infty-\infty,\quad 0^0,\quad 1^{\infty},\quad \infty^0` },
      { t: 'Regla de L’Hôpital', p: R`Sean $f$ y $g$ derivables cerca de $a$, con $g'(x)\neq0$ para $x\neq a$. Si $f/g$ es de la forma $0/0$ o $\infty/\infty$, entonces:`, ec: R`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`, d: R`Siempre que el límite de la derecha exista o sea infinito. También vale para límites laterales y para $x\to\pm\infty$.` },
      { t: 'Productos y diferencias', p: R`Un producto $0\cdot\infty$ se escribe como cociente pasando un factor al denominador como su recíproco. Una diferencia $\infty-\infty$ se reúne en una sola fracción o se racionaliza.`, ec: [R`f\cdot g=\frac{f}{1/g}`, R`\sqrt{x^2+bx}-x=\frac{bx}{\sqrt{x^2+bx}+x}\ \longrightarrow\ \frac b2\qquad (x\to+\infty)`] },
      { t: 'Potencias indeterminadas', p: R`Las formas $0^0$, $1^{\infty}$ e $\infty^0$ se llevan a la exponencial. Como $e^u$ es continua, basta con hallar el límite del exponente, que es de la forma $0\cdot\infty$.`, ec: [R`\lim f^{\,g}=e^{\,\lim\,(g\,\ln f)}`, R`\lim_{x\to\infty}\left(1+\frac kx\right)^{mx}=e^{km}`] },
      { t: 'Órdenes de crecimiento', p: R`Cuando $x\to+\infty$, toda potencia de exponente positivo crece más rápido que el logaritmo, y la exponencial crece más rápido que cualquier potencia.`, ec: R`\lim_{x\to\infty}\frac{\ln x}{x^p}=0,\qquad \lim_{x\to\infty}\frac{x^p}{e^x}=0\qquad (p>0)` },
    ],
    supuestos: [
      'El módulo comprueba la forma en cada paso antes de derivar. Si no llega a una expresión que se pueda evaluar, estima el límite con valores cercanos y lo indica en la revisión.',
      'Que el cociente de las derivadas no tenga límite no implica que el original tampoco lo tenga: la regla da una condición suficiente.',
      'En un extremo del dominio el límite se toma solo por el lado donde la función existe.',
    ],
    preguntas: [
      [R`¿Qué ocurre al aplicar la regla a $\lim_{x\to\infty}\frac{x+\sen x}{x}$?`, R`El cociente de las derivadas es $1+\cos x$, que no tiene límite, y la regla no permite concluir. Al dividir entre $x$ se ve que el límite existe y es 1.`],
      [R`¿Por qué $1^{\infty}$ es indeterminada si 1 elevado a cualquier número es 1?`, R`Porque la base no es 1, sino que tiende a 1. Cuando $x\to\infty$, $\left(1+\frac1x\right)^{x}$ tiende a $e$, $\left(1+\frac1x\right)^{x^2}$ a infinito y $\left(1+\frac1{x^2}\right)^{x}$ a 1.`],
      [R`En $\lim_{x\to0^+}x\ln x$, ¿conviene escribir $\frac{\ln x}{1/x}$ o $\frac{x}{1/\ln x}$?`, R`La primera: al derivar queda $\frac{1/x}{-1/x^2}=-x$, que tiende a 0. La segunda produce expresiones cada vez más complicadas.`],
    ],
    fuentes: ['stewart', 'thomas', 'openstax'],
  };

  T.derivada = {
    teoria: [
      { t: 'Razón de cambio media', p: R`El cociente incremental de $f$ entre $x_0$ y $x_0+h$ es la pendiente de la recta secante que pasa por esos dos puntos de la gráfica.`, ec: R`m_{\text{sec}}=\frac{f(x_0+h)-f(x_0)}{h}` },
      { t: 'Definición de derivada', p: R`Si el cociente incremental tiene límite finito cuando $h\to0$, ese límite es la derivada de $f$ en $x_0$, es decir, su razón de cambio instantánea.`, ec: R`f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}` },
      { t: 'Cálculo con la definición', p: R`Para $f(x)=x^2$ el cociente se simplifica antes de tomar el límite. El factor $h$ se puede cancelar porque $h\neq0$ mientras se hace el álgebra.`, ec: R`\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h\ \longrightarrow\ 2x` },
      { t: 'Recta tangente y recta normal', p: R`La tangente pasa por el punto con pendiente $f'(x_0)$. La normal es perpendicular a ella, y su pendiente es $-1/f'(x_0)$ si la derivada no es cero.`, ec: R`y=f(x_0)+f'(x_0)\,(x-x_0)` },
      { t: 'Puntos donde no hay derivada', p: R`La derivada no existe donde la función es discontinua, en un punto anguloso, en una cúspide ni donde la tangente es vertical.`, ec: R`f'_-(x_0)\neq f'_+(x_0)\ \Rightarrow\ f'(x_0)\ \text{no existe}` },
      { t: 'Unidades e interpretación', p: R`La derivada tiene las unidades de $f$ divididas entre las de $x$. Si $V(t)$ es el volumen de agua de un tanque en m³ y $t$ está en segundos, $V'(t)$ es el caudal neto en m³/s.`, ec: R`\frac{dV}{dt}=Q_{\text{entra}}-Q_{\text{sale}}` },
    ],
    supuestos: [
      R`Si $f''(x_0)\neq0$, el error de la secante es casi proporcional a $h$: al reducir $h$ diez veces, el error se reduce cerca de diez veces.`,
      R`Un computador pierde exactitud si $h$ es extremadamente pequeño, por la resta de números casi iguales. El control llega hasta 0,001.`,
    ],
    preguntas: [
      [R`Si se usa la secante entre $x_0-h$ y $x_0+h$, ¿cómo cambia el error?`, R`Pasa a ser proporcional a $h^2$, porque los términos con $f''$ se cancelan. Por eso las diferencias centradas se prefieren para derivar datos medidos.`],
      [R`¿Tiene tangente $y=\sqrt[3]{x}$ en el origen? ¿Tiene derivada?`, R`Tiene tangente, que es vertical, pero no derivada: el cociente incremental es $h^{-2/3}$ y tiende a infinito.`],
      ['Un medidor da el volumen acumulado cada minuto. ¿Qué se obtiene al dividir la diferencia entre dos lecturas por 60 s?', 'El caudal medio en ese minuto, que es la pendiente de una secante. El caudal instantáneo es el límite cuando el intervalo tiende a cero.'],
    ],
    fuentes: ['stewart', 'larson', 'openstax', 'chapracanale'],
  };

  T.reglas = {
    teoria: [
      { t: 'Linealidad y potencias', p: R`La derivada de una combinación lineal es la combinación lineal de las derivadas. La regla de la potencia vale para cualquier exponente real donde la función esté definida y sea derivable.`, ec: R`(\alpha f+\beta g)'=\alpha f'+\beta g',\qquad (x^r)'=r\,x^{r-1}` },
      { t: 'Producto y cociente', p: R`Se deducen de la definición, sumando y restando un mismo término en el cociente incremental.`, ec: R`(f\,g)'=f'g+f\,g',\qquad \left(\frac fg\right)'=\frac{f'g-f\,g'}{g^2}` },
      { t: 'Exponenciales y logaritmos', p: R`El número $e$ es la base para la que la función exponencial es igual a su derivada. En otra base aparece el factor $\ln a$.`, ec: [R`(e^x)'=e^x,\qquad (a^x)'=a^x\ln a`, R`(\ln x)'=\frac1x,\qquad (\log_a x)'=\frac{1}{x\ln a}`] },
      { t: 'Funciones trigonométricas', p: R`Las derivadas del seno y el coseno salen de los dos límites notables; las demás, de la regla del cociente y de la derivada de la inversa. Los ángulos van en radianes.`, ec: [R`(\sen x)'=\cos x,\qquad (\cos x)'=-\sen x`, R`(\tan x)'=\sec^2x,\qquad (\arctan x)'=\frac{1}{1+x^2}`] },
      { t: 'Derivación logarítmica', p: R`Conviene cuando hay muchos factores o cuando la variable está en la base y en el exponente. Se toma logaritmo en los dos lados y se deriva de forma implícita.`, ec: R`y=f^{\,g}\ \Rightarrow\ \frac{y'}{y}=g'\ln f+g\,\frac{f'}{f}`, d: R`Con $f(x)>0$.` },
    ],
    supuestos: [
      'La derivada que muestra el módulo es exacta: la calcula un motor simbólico, no una diferencia numérica.',
      'Tu resultado puede verse distinto y ser equivalente. El cuaderno compara las expresiones por su valor, no por su forma.',
      'Las raíces de índice par y los logaritmos se toman en los números reales.',
    ],
    preguntas: [
      [R`¿Por qué no se puede derivar $x^x$ con la regla de la potencia ni con la de la exponencial?`, R`La primera exige exponente constante y la segunda, base constante. En $x^x$ varían los dos. Por derivación logarítmica, $(x^x)'=x^x(\ln x+1)$.`],
      [R`Si $f$ es un polinomio de grado $n$, ¿cuál es su derivada de orden $n+1$?`, R`Es cero. Cada derivada reduce el grado en uno, y la de orden $n$ es la constante $n!\,a_n$.`],
      [R`¿Qué regla conviene para derivar $\frac{x^2+3x}{\sqrt x}$?`, R`Primero se divide: $x^{3/2}+3x^{1/2}$ se deriva con la regla de la potencia, sin usar la del cociente.`],
    ],
    fuentes: ['stewart', 'larson', 'thomas'],
  };

  T.cadena = {
    teoria: [
      { t: 'Regla de la cadena', p: R`Si $g$ es derivable en $x$ y $f$ lo es en $g(x)$, la función compuesta es derivable en $x$, y su derivada es el producto de las dos con $f'$ evaluada en la función interna.`, ec: [R`(f\circ g)'(x)=f'\big(g(x)\big)\cdot g'(x)`, R`\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}`] },
      { t: 'Por qué se multiplican', p: R`Un incremento $\Delta x$ produce $\Delta u\approx g'(x)\,\Delta x$, y este produce $\Delta y\approx f'(u)\,\Delta u$. Al encadenar las dos aproximaciones lineales, los factores se multiplican.`, ec: R`\Delta y\approx f'(u)\,\Delta u\approx f'(u)\,g'(x)\,\Delta x` },
      { t: 'Forma general de las reglas básicas', p: R`Con $u=g(x)$, cada regla elemental lleva el factor adicional $u'$.`, ec: [R`(u^r)'=r\,u^{r-1}\,u',\qquad (e^u)'=e^u\,u'`, R`(\ln u)'=\frac{u'}{u},\qquad (\sen u)'=u'\cos u`] },
      { t: 'Composición de tres funciones', p: R`Se deriva desde la función más externa hasta la más interna, y aparece un factor por cada una.`, ec: R`\big(f(g(h(x)))\big)'=f'\big(g(h(x))\big)\cdot g'\big(h(x)\big)\cdot h'(x)` },
      { t: 'Encadenar razones de cambio', p: R`Si la conductividad eléctrica $\kappa$ de un agua depende de la temperatura $T$, y esta cambia con el tiempo, la rapidez con que varía la conductividad es el producto de las dos derivadas.`, ec: R`\frac{d\kappa}{dt}=\frac{d\kappa}{dT}\cdot\frac{dT}{dt}` },
    ],
    supuestos: [
      R`Los engranajes representan las dos derivadas como relaciones de transmisión en un solo punto. En la función real esas derivadas cambian con $x$.`,
      'Si el valor de la función interna no pertenece al dominio de la externa, la compuesta no está definida en ese punto y el módulo lo indica.',
    ],
    preguntas: [
      [R`Si $g'(x_0)=0$, ¿qué se puede afirmar de $(f\circ g)'(x_0)$?`, R`Es cero, siempre que $f$ sea derivable en $g(x_0)$. Si no lo es, la regla no se aplica: $\sqrt{x^2}=|x|$ no es derivable en 0, aunque la derivada de $x^2$ sí es cero ahí.`],
      [R`La derivada de $\ln(5x)$ es $1/x$, igual que la de $\ln x$. ¿Por qué?`, R`Porque $\ln(5x)=\ln5+\ln x$, y las dos funciones difieren en una constante. Con la regla de la cadena, $\frac{5}{5x}=\frac1x$.`],
      ['¿Cómo se obtiene la derivada de la función inversa con la regla de la cadena?', R`Al derivar $f\big(f^{-1}(x)\big)=x$ queda $f'\big(f^{-1}(x)\big)\cdot(f^{-1})'(x)=1$. Donde $f'$ no se anula, $(f^{-1})'(x)=\frac{1}{f'(f^{-1}(x))}$.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

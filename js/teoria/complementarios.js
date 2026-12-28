/* Fundamento teórico de los temas complementarios. El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.cono = {
    teoria: [
      { t: 'Sección de un cono por un plano', p: R`Un cono recto de dos hojas y eje vertical se corta con un plano que forma un ángulo $\beta$ con la horizontal. El semiángulo $\alpha$ es el que forma la generatriz con el eje.`, ec: R`e=\frac{\sen\beta}{\cos\alpha}`, d: R`$e$ es la excentricidad de la curva que resulta.` },
      { t: 'Clasificación', p: R`Se compara la inclinación del plano con la de la generatriz, que forma un ángulo de $90^\circ-\alpha$ con la horizontal.`, ec: [R`\beta<90^\circ-\alpha:\ \text{ elipse } (e<1)`, R`\beta=90^\circ-\alpha:\ \text{ parábola } (e=1)`, R`\beta>90^\circ-\alpha:\ \text{ hipérbola } (e>1)`], d: R`La circunferencia es el caso particular $\beta=0$, con $e=0$.` },
      { t: 'Foco y directriz', p: R`Una cónica no circular es el conjunto de los puntos $P$ cuya distancia a un foco $F$ es $e$ veces su distancia a una recta $\ell$, la directriz. Las esferas de Dandelin, tangentes al cono y al plano, tocan el plano en los focos.`, ec: R`d(P,\,F)=e\cdot d(P,\,\ell)` },
      { t: 'Cónicas degeneradas', p: 'Si el plano pasa por el vértice, la sección es un punto cuando el plano está menos inclinado que la generatriz, una recta cuando la contiene y dos rectas que se cortan cuando está más inclinado.' },
      { t: 'Corte oblicuo de una tubería', p: R`Un plano inclinado $\beta$ respecto a la sección recta corta un cilindro de radio $R$ en una elipse. Es la forma de la boca de un empalme en bisel.`, ec: R`a=\frac{R}{\cos\beta},\qquad b=R,\qquad e=\sen\beta` },
    ],
    supuestos: [
      'El cono es recto y su eje es vertical.',
      'La escena muestra un cono finito. Las ramas de la parábola y de la hipérbola continúan sin límite.',
    ],
    preguntas: [
      ['¿Por qué la parábola aparece para un solo ángulo?', R`Porque exige que el plano sea paralelo a una generatriz, $\beta=90^\circ-\alpha$. Con cualquier inclinación menor resulta una elipse y con cualquiera mayor, una hipérbola.`],
      ['Una lámpara de eje vertical proyecta un cono de luz. ¿Qué curva dibuja sobre una pared vertical?', R`Una hipérbola: la pared es un plano paralelo al eje, $\beta=90^\circ$, y $e=\frac{1}{\cos\alpha}>1$.`],
    ],
    fuentes: ['lehmann', 'precalculo'],
  };

  T.elementos = {
    teoria: [
      { t: 'Circunferencia', p: R`Conjunto de los puntos que están a distancia $r$ del centro $(h;\,k)$.`, ec: R`(x-h)^2+(y-k)^2=r^2` },
      { t: 'Parábola', p: R`Conjunto de los puntos que equidistan del foco y de la directriz. $|p|$ es la distancia del vértice al foco, y el lado recto mide $|4p|$.`, ec: [R`(x-h)^2=4p\,(y-k)`, R`F=(h;\ k+p),\qquad \text{directriz: } y=k-p`] },
      { t: 'Elipse', p: R`Conjunto de los puntos cuya suma de distancias a los dos focos es $2a$. Con el eje mayor horizontal:`, ec: [R`\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1`, R`c^2=a^2-b^2,\qquad e=\frac ca<1`] },
      { t: 'Hipérbola', p: R`Conjunto de los puntos cuya diferencia de distancias a los dos focos es $2a$, en valor absoluto. Con el eje transverso horizontal:`, ec: [R`\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,\qquad c^2=a^2+b^2`, R`\text{asíntotas: } y-k=\pm\frac ba\,(x-h)`] },
      { t: 'Recta tangente', p: R`Se obtiene por derivación implícita. En una elipse o una hipérbola centrada en el origen, la tangente en el punto $(x_0;\,y_0)$ de la curva es:`, ec: R`\frac{x^2}{a^2}\pm\frac{y^2}{b^2}=1\ \Rightarrow\ \frac{x_0\,x}{a^2}\pm\frac{y_0\,y}{b^2}=1` },
      { t: 'Propiedad de reflexión', p: 'En la parábola, todo rayo paralelo al eje se refleja hacia el foco. En la elipse, el que sale de un foco se refleja hacia el otro. En la primera se basan las antenas parabólicas y los concentradores solares.' },
    ],
    supuestos: [
      'Los ejes de la curva son paralelos a los ejes coordenados. Las cónicas giradas están en el módulo de la ecuación general.',
      R`En el control de la elipse, $a$ es el semieje horizontal y $b$, el vertical. Si $b>a$, el eje mayor es vertical y los focos están sobre él.`,
    ],
    preguntas: [
      [R`¿Qué ocurre con la elipse cuando $c$ tiende a 0? ¿Y cuando $c$ tiende a $a$?`, R`Con $c\to0$ los focos se unen en el centro y la curva tiende a una circunferencia. Con $c\to a$ se tiene $b\to0$ y la elipse se aplana hacia el segmento que une los focos.`],
      ['¿Dónde se ubica el receptor de una antena parabólica de 3 m de diámetro y 0,45 m de profundidad?', R`En el foco: $1{,}5^2=4p\cdot0{,}45$ da $p=1{,}25$ m desde el vértice.`],
      ['¿Dos hipérbolas distintas pueden tener las mismas asíntotas?', R`Sí, porque las asíntotas solo fijan el cociente $b/a$. $x^2-y^2=1$ y $x^2-y^2=4$ tienen las dos rectas $y=\pm x$.`],
    ],
    fuentes: ['lehmann', 'precalculo'],
  };

  T.general = {
    teoria: [
      { t: 'Ecuación general y discriminante', p: R`El signo del discriminante clasifica la curva: negativo, tipo elíptico; cero, parabólico; positivo, hiperbólico. Cada tipo incluye sus casos degenerados.`, ec: [R`Ax^2+Bxy+Cy^2+Dx+Ey+F=0`, R`\Delta=B^2-4AC`] },
      { t: 'Rotación de los ejes', p: R`Al girar los ejes el ángulo $\theta$ desaparece el término $xy$. Las cantidades $A+C$ y $B^2-4AC$ no cambian con el giro: son invariantes.`, ec: [R`x=u\cos\theta-v\sen\theta,\qquad y=u\sen\theta+v\cos\theta`, R`\cot2\theta=\frac{A-C}{B}`] },
      { t: 'Completar cuadrados', p: R`Sin término $xy$, se agrupan los términos de cada variable y se completan cuadrados. Así se obtienen el centro o el vértice y los semiejes.`, ec: R`Ax^2+Dx=A\left(x+\frac{D}{2A}\right)^2-\frac{D^2}{4A}` },
      { t: 'Centro de la curva', p: R`Si $B^2-4AC\neq0$, la curva tiene centro, que es la solución del sistema formado por las dos derivadas parciales igualadas a cero.`, ec: R`2Ax+By+D=0,\qquad Bx+2Cy+E=0` },
      { t: 'Casos degenerados', p: R`Si el determinante de la matriz de la cónica es cero, la ecuación representa un punto, una recta, dos rectas o ningún punto real. Si no es cero la cónica es propia, aunque puede no tener puntos reales, como $x^2+y^2+1=0$.`, ec: R`\det\begin{pmatrix}A & B/2 & D/2\\ B/2 & C & E/2\\ D/2 & E/2 & F\end{pmatrix}=0` },
    ],
    supuestos: [
      R`Los coeficientes son exactos. Cerca de la frontera $B^2-4AC=0$, un cambio pequeño en un coeficiente cambia el tipo de curva.`,
      R`Al menos uno de los coeficientes $A$, $B$ y $C$ es distinto de cero. Si no, la ecuación es de primer grado.`,
    ],
    preguntas: [
      [R`¿Qué curva es $xy=1$?`, R`$B^2-4AC=1$ es positivo: una hipérbola. Al girar los ejes 45° queda $\frac{u^2}{2}-\frac{v^2}{2}=1$.`],
      [R`¿Por qué $A=C$ no basta para que la curva sea una circunferencia?`, R`Además se necesita $B=0$. Por ejemplo, $x^2+xy+y^2=3$ es una elipse girada 45°.`],
      ['¿Para qué sirven los invariantes?', R`Para hallar los coeficientes después del giro sin calcular el ángulo: $A'+C'=A+C$ y $4A'C'=4AC-B^2$.`],
    ],
    fuentes: ['lehmann', 'precalculo'],
  };

  T.epsilon = {
    teoria: [
      { t: 'Definición', p: R`El límite de $f$ en $a$ es $L$ si para todo $\varepsilon>0$ existe un $\delta>0$ que garantiza la tolerancia. La condición $0<|x-a|$ excluye el punto: el límite no depende de $f(a)$.`, ec: R`0<|x-a|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon` },
      { t: 'Función lineal', p: R`$\delta$ es proporcional a $\varepsilon$ e inversamente proporcional a la pendiente.`, ec: R`|(mx+b)-(ma+b)|=|m|\,|x-a|<\varepsilon\ \iff\ |x-a|<\frac{\varepsilon}{|m|}`, d: R`Con $m\neq0$.` },
      { t: 'Función cuadrática', p: R`En $|x^2-a^2|=|x-a|\,|x+a|$ el segundo factor depende de $x$. Se exige primero $\delta\le1$, con lo que $|x+a|<2|a|+1$, y después se controla el primero.`, ec: R`\delta=\min\left\{1;\ \frac{\varepsilon}{2|a|+1}\right\}` },
      { t: 'El mayor δ posible', p: R`Si $f$ es creciente cerca de $a$, el mayor $\delta$ es la distancia de $a$ al más cercano de los puntos donde $f$ vale $L-\varepsilon$ y $L+\varepsilon$. La demostración no lo necesita: basta con uno que sirva.`, ec: R`\delta_{\text{máx}}=\min\{a-x_1;\ x_2-a\},\qquad f(x_1)=L-\varepsilon,\ f(x_2)=L+\varepsilon` },
      { t: 'Tolerancias de medición', p: R`La misma relación traduce una tolerancia en el resultado en una tolerancia en la medida: para conocer el caudal de un vertedero con error menor que $\varepsilon$, el nivel se debe medir con error menor que $\delta$.`, ec: R`|h-h_0|<\delta\ \Rightarrow\ |Q(h)-Q(h_0)|<\varepsilon` },
    ],
    supuestos: [
      R`El módulo calcula el mayor $\delta$ válido y lo compara con el propuesto.`,
      R`Comprobar un valor de $\varepsilon$ no demuestra el límite. La demostración debe dar una expresión de $\delta$ que sirva para todos.`,
    ],
    preguntas: [
      ['¿Qué significa que la definición no se cumpla?', R`Que existe un $\varepsilon>0$ para el que ningún $\delta$ sirve: siempre hay algún $x$ con $0<|x-a|<\delta$ y $|f(x)-L|\ge\varepsilon$.`],
      [R`Si un $\delta$ sirve para $\varepsilon=0{,}1$, ¿sirve para $\varepsilon=0{,}01$? ¿Y al revés?`, 'No necesariamente: una tolerancia menor exige en general una distancia menor. Al revés sí: el que sirve para 0,01 sirve también para 0,1.'],
      [R`¿Por qué en $f(x)=\frac1x$ el valor de $\delta$ disminuye cuando $a$ se acerca a 0?`, R`Porque la pendiente crece. El mayor valor es $\delta=\frac{a^2\varepsilon}{1+a\varepsilon}$, que para $a$ pequeño es casi $a^2\varepsilon$.`],
    ],
    fuentes: ['spivak', 'stewart', 'openstax'],
  };

  T.lhopital = {
    teoria: [
      { t: 'Enunciado', p: R`Sean $f$ y $g$ derivables cerca de $a$, con $g'(x)\neq0$ para $x\neq a$. Si las dos tienden a 0, o las dos a infinito, y existe el límite de la derecha, entonces:`, ec: R`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}` },
      { t: 'Idea de la demostración', p: R`Si $f(a)=g(a)=0$ y $g'(a)\neq0$, el cociente se escribe con dos cocientes incrementales, que tienden a las derivadas. El caso general usa el teorema del valor medio de Cauchy.`, ec: R`\frac{f(x)}{g(x)}=\frac{\dfrac{f(x)-f(a)}{x-a}}{\dfrac{g(x)-g(a)}{x-a}}\ \longrightarrow\ \frac{f'(a)}{g'(a)}` },
      { t: 'Aplicación repetida', p: 'Si el cociente de las derivadas sigue siendo indeterminado, la regla se aplica otra vez, comprobando la forma en cada paso.', ec: R`\lim_{x\to0}\frac{1-\cos ax}{b\,x^2}=\lim_{x\to0}\frac{a\,\sen ax}{2b\,x}=\lim_{x\to0}\frac{a^2\cos ax}{2b}=\frac{a^2}{2b}` },
      { t: 'Infinitésimos equivalentes', p: R`Cerca de 0, un factor se puede reemplazar por el primer término de su desarrollo de Taylor. No se puede hacer en una suma cuyos términos principales se cancelan, como $\tan x-\sen x$.`, ec: [R`\sen u\sim u,\qquad \tan u\sim u,\qquad 1-\cos u\sim\frac{u^2}{2}`, R`e^u-1\sim u,\qquad \ln(1+u)\sim u`] },
    ],
    supuestos: [
      R`Aplicada a una forma que no es indeterminada, la regla da un resultado falso: $\lim_{x\to0}\frac{x+1}{x+2}=\frac12$, pero el cociente de las derivadas es 1.`,
      'Si el límite del cociente de las derivadas no existe, la regla no dice nada del límite original.',
    ],
    preguntas: [
      [R`¿Por qué es circular demostrar $\lim_{x\to0}\frac{\sen x}{x}=1$ con L’Hôpital?`, R`Porque la derivada de $\sen x$ se obtiene precisamente con ese límite. El resultado es correcto, pero no queda demostrado.`],
      [R`¿Qué ocurre al aplicar la regla a $\lim_{x\to\infty}\frac{\sqrt{x^2+1}}{x}$?`, R`El cociente de las derivadas es $\frac{x}{\sqrt{x^2+1}}$, el recíproco del original, y el proceso se repite sin fin. Al dividir entre $x$ se obtiene 1.`],
      [R`Compara $x^{10}$ y $e^x$ cuando $x\to\infty$.`, R`Tras diez aplicaciones queda $\frac{10!}{e^x}$, que tiende a 0: la exponencial supera a cualquier potencia.`],
    ],
    fuentes: ['stewart', 'thomas', 'spivak'],
  };

  T.diferenciales = {
    teoria: [
      { t: 'Linealización', p: R`Es la recta tangente vista como función. Entre todas las rectas que pasan por el punto, es la única cuyo error tiende a cero más rápido que $x-a$.`, ec: R`f(x)\approx L(x)=f(a)+f'(a)\,(x-a)` },
      { t: 'Diferencial', p: R`$dx$ es un incremento cualquiera de la variable; $dy$, el incremento que le corresponde sobre la recta tangente, y $\Delta y$, el de la función.`, ec: R`dy=f'(x)\,dx,\qquad \Delta y=f(x+dx)-f(x)` },
      { t: 'Error de la aproximación', p: R`Si $f$ tiene segunda derivada, el error es de segundo orden: al reducir $dx$ a la mitad, se reduce cerca de cuatro veces. Su signo es el de $f''$.`, ec: R`\Delta y-dy=\frac{f''(\xi)}{2}\,(dx)^2`, d: R`$\xi$ es un valor comprendido entre $x$ y $x+dx$.` },
      { t: 'Propagación de errores', p: R`En una potencia, el error relativo de la medida se multiplica por el exponente. En una tubería llena, la ecuación de Manning da $Q$ proporcional a $D^{8/3}$: un error de 1 % en el diámetro produce uno de 2,7 % en el caudal.`, ec: R`y=k\,x^n\ \Rightarrow\ \frac{dy}{y}=n\,\frac{dx}{x}` },
    ],
    supuestos: [
      R`La aproximación es local. Con $dx$ grande deja de ser útil, y el módulo muestra el error exacto para comprobarlo.`,
      'La propagación con diferenciales da el error máximo aproximado cuando el de la medida es pequeño. No es un análisis estadístico.',
    ],
    preguntas: [
      [R`¿La recta tangente en $a=4$ sobrestima o subestima $\sqrt5$?`, R`Sobrestima: $\sqrt x$ es cóncava hacia abajo y su gráfica queda por debajo de la tangente. La aproximación da 2,25 y el valor es 2,2361.`],
      ['¿Con qué error máximo se debe medir la altura del agua en un vertedero triangular para conocer el caudal con 2 % de error?', R`Como $Q$ es proporcional a $h^{5/2}$, $\frac{dQ}{Q}=\frac52\cdot\frac{dh}{h}$. La altura se debe medir con un error de 0,8 %.`],
      [R`¿Desde qué punto conviene aproximar $\sqrt[3]{9}$, desde $a=1$ o desde $a=8$?`, R`Desde $a=8$, porque el error crece con $(dx)^2$. Se obtiene $2+\frac{1}{12}\approx2{,}0833$, y el valor es 2,0801.`],
    ],
    fuentes: ['stewart', 'larson', 'chow'],
  };

  T.taylor = {
    teoria: [
      { t: 'Polinomio de Taylor', p: R`Es el único polinomio de grado menor o igual que $n$ que tiene en $a$ el mismo valor y las mismas derivadas que $f$ hasta el orden $n$. Con $a=0$ se llama polinomio de Maclaurin.`, ec: R`P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}\,(x-a)^k` },
      { t: 'Resto de Lagrange', p: R`El error depende de la derivada siguiente. Si $K$ es una cota de $|f^{(n+1)}|$ entre $a$ y $x$:`, ec: [R`f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x-a)^{n+1}`, R`|f(x)-P_n(x)|\le\frac{K\,|x-a|^{n+1}}{(n+1)!}`] },
      { t: 'Desarrollos usuales', p: R`Alrededor de $a=0$:`, ec: [R`e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots`, R`\sen x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots`, R`\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots`, R`\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots\qquad(-1<x\le1)`] },
      { t: 'Convergencia', p: R`Las series de $e^x$, $\sen x$ y $\cos x$ convergen a la función en toda la recta. Otras solo lo hacen cerca del centro, aunque la función no tenga ningún problema visible más lejos.`, ec: R`\frac{1}{1+x^2}=1-x^2+x^4-x^6+\cdots\qquad(|x|<1)` },
      { t: 'Aplicación: derivación numérica', p: R`Al truncar el desarrollo se obtienen las fórmulas con las que se derivan datos medidos, junto con el orden de su error.`, ec: R`f'(x)=\frac{f(x+h)-f(x-h)}{2h}-\frac{h^2}{6}\,f'''(\xi)` },
    ],
    supuestos: [
      R`Las derivadas se calculan de forma exacta con el motor simbólico. La constante $K$ de la cota se obtiene buscando el máximo de $|f^{(n+1)}|$ con valores numéricos del intervalo.`,
      R`La función debe tener derivadas hasta el orden $n+1$ en todo el intervalo entre $a$ y $x$.`,
    ],
    preguntas: [
      [R`¿Qué grado garantiza $e$ con error menor que $10^{-6}$?`, R`Con $K=3$ y $x=1$ se busca $\frac{3}{(n+1)!}<10^{-6}$. Se cumple desde $n=9$, porque $\frac{3}{10!}\approx8{,}3\times10^{-7}$.`],
      [R`¿Por qué el desarrollo de $\cos x$ en 0 solo tiene potencias pares?`, R`Porque $\cos x$ es una función par: todas sus derivadas de orden impar valen 0 en el origen.`],
      ['¿Qué aporta el término de segundo grado respecto a la recta tangente?', R`Reproduce la curvatura. El error pasa de ser proporcional a $(x-a)^2$ a serlo a $(x-a)^3$.`],
    ],
    fuentes: ['stewart', 'burden', 'chapracanale', 'spivak'],
  };

  T.teoremas = {
    teoria: [
      { t: 'Teorema de Bolzano', p: R`Si $f$ es continua en $[a;\,b]$ y toma valores de signo contrario en los extremos, tiene al menos una raíz en el interior. Es la base del método de bisección, que reduce el intervalo a la mitad en cada paso.`, ec: R`f(a)\cdot f(b)<0\ \Rightarrow\ \text{existe } c\in(a;\,b)\ \text{ con } f(c)=0` },
      { t: 'Teorema de Rolle', p: R`Si $f$ es continua en $[a;\,b]$, derivable en $(a;\,b)$ y toma el mismo valor en los extremos, su derivada se anula en algún punto interior.`, ec: R`f(a)=f(b)\ \Rightarrow\ \text{existe } c\in(a;\,b)\ \text{ con } f'(c)=0` },
      { t: 'Teorema del valor medio', p: 'Con las mismas hipótesis de continuidad y derivabilidad, en algún punto interior la razón de cambio instantánea es igual a la media. Se demuestra aplicando el teorema de Rolle a la diferencia entre la función y la recta secante.', ec: R`f'(c)=\frac{f(b)-f(a)}{b-a}` },
      { t: 'Consecuencias', p: R`Si $f'=0$ en un intervalo, $f$ es constante; si $f'=g'$, las funciones difieren en una constante; si $f'>0$, $f$ es creciente. Además, una cota de la derivada acota el incremento.`, ec: R`|f'(x)|\le K\ \Rightarrow\ |f(b)-f(a)|\le K\,|b-a|` },
      { t: 'Número de raíces', p: R`Entre dos raíces de una función derivable hay al menos un cero de la derivada. Por eso, si $f'$ no se anula, $f$ tiene a lo sumo una raíz real.`, ec: R`f(x)=x^3+x-1,\quad f'(x)=3x^2+1>0\ \Rightarrow\ \text{una sola raíz}` },
    ],
    supuestos: [
      'La continuidad y la derivabilidad se comprueban buscando en la expresión los puntos problemáticos del intervalo.',
      R`Los valores $c$ se localizan numéricamente. Dos muy próximos pueden aparecer como uno solo.`,
    ],
    preguntas: [
      ['Un vehículo recorrió 12 km en 8 minutos en una vía con límite de 80 km/h. ¿Se puede asegurar que excedió el límite?', 'Sí. La velocidad media fue 90 km/h y, por el teorema del valor medio, en algún instante la velocidad fue exactamente esa.'],
      [R`¿Se puede aplicar el teorema de Rolle a $|x|$ en $[-1;\,1]$?`, R`No. Toma el mismo valor en los extremos, pero no es derivable en 0, y su derivada nunca es cero.`],
      [R`$f(-1)=-1$ y $f(1)=1$ para $f(x)=\frac1x$. ¿Hay una raíz en $[-1;\,1]$?`, 'No. El teorema de Bolzano no se aplica porque la función no es continua en 0.'],
    ],
    fuentes: ['stewart', 'spivak', 'burden'],
  };

  T.newton = {
    teoria: [
      { t: 'Deducción', p: R`La función se reemplaza por su recta tangente en $x_n$, y el corte de esa recta con el eje $x$ es la aproximación siguiente.`, ec: [R`0=f(x_n)+f'(x_n)\,(x_{n+1}-x_n)`, R`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`] },
      { t: 'Convergencia cuadrática', p: R`Cerca de una raíz simple $r$, el error de cada paso es proporcional al cuadrado del anterior: el número de cifras correctas casi se duplica.`, ec: R`|x_{n+1}-r|\approx\left|\frac{f''(r)}{2f'(r)}\right|\,|x_n-r|^2` },
      { t: 'Criterio de parada', p: R`Se detiene el cálculo cuando el cambio relativo es menor que la tolerancia y $|f(x_{n+1})|$ es pequeño. Conviene fijar además un número máximo de pasos.`, ec: R`\frac{|x_{n+1}-x_n|}{|x_{n+1}|}<\text{tolerancia}` },
      { t: 'Cuándo falla', p: R`Puede divergir u oscilar si $f'(x_n)$ es casi cero o si el valor inicial está lejos de la raíz. En una raíz múltiple converge más despacio.`, ec: R`f(x)=x^3-2x+2,\ \ x_0=0:\qquad 0\to1\to0\to1\to\cdots` },
      { t: 'Aplicación: factor de fricción', p: R`Con $x=1/\sqrt f$, la ecuación de Colebrook y White toma una forma que el método resuelve en pocos pasos.`, ec: R`x+2\log_{10}\left(\frac{\varepsilon/D}{3{,}7}+\frac{2{,}51\,x}{Re}\right)=0` },
    ],
    supuestos: [
      'La derivada es exacta, calculada por el motor simbólico.',
      'Que la sucesión se estabilice no garantiza que haya llegado a la raíz buscada: si hay varias, depende del valor inicial.',
    ],
    preguntas: [
      [R`¿Qué fórmula resulta al aplicar el método a $x^2-a=0$?`, R`$x_{n+1}=\frac12\left(x_n+\frac{a}{x_n}\right)$, conocida como método babilónico o de Herón para la raíz cuadrada.`],
      ['¿Cuántos pasos necesita la bisección para reducir el error diez mil millones de veces?', R`34, porque en cada uno lo reduce a la mitad y $2^{34}\approx1{,}7\times10^{10}$. Newton necesita unos pocos si parte cerca de una raíz simple.`],
      ['¿Cómo se halla con este método la profundidad normal de un canal?', R`Se busca la raíz de $F(y)=\frac1n\,A(y)\,R(y)^{2/3}\sqrt S-Q$, cuya derivada se calcula con las reglas del producto y de la cadena.`],
    ],
    fuentes: ['burden', 'chapracanale', 'colebrook', 'stewart'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

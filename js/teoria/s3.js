/* Fundamento teórico del seguimiento 3 (unidades 5 y 6). El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.implicita = {
    teoria: [
      { t: 'Funciones definidas implícitamente', p: R`Una ecuación $F(x,\,y)=0$ puede describir una curva que no es la gráfica de una sola función. Si $F$ tiene derivadas parciales continuas y $F_y\neq0$ en un punto de la curva, cerca de él la curva sí es la gráfica de una función derivable $y(x)$. Es el teorema de la función implícita.`, ec: R`F\big(x,\,y(x)\big)=0` },
      { t: 'Procedimiento', p: R`Se derivan los dos lados respecto a $x$ tratando a $y$ como función de $x$, se reúnen los términos con $y'$ y se despeja.`, ec: [R`\frac{d}{dx}\,y^n=n\,y^{n-1}\,y',\qquad \frac{d}{dx}(x\,y)=y+x\,y'`, R`y'=-\frac{F_x}{F_y}`], d: R`$F_x$ y $F_y$ son las derivadas de $F$ respecto a una variable dejando fija la otra.` },
      { t: 'Tangentes horizontales y verticales', p: R`La tangente es horizontal donde se anula el numerador de $y'$ y vertical donde se anula el denominador. Si se anulan los dos, el punto es singular y la curva puede cortarse a sí misma, como la hoja de Descartes en el origen.`, ec: [R`F_x=0,\ F_y\neq0:\ \text{ horizontal}`, R`F_y=0,\ F_x\neq0:\ \text{ vertical}`] },
      { t: 'Segunda derivada', p: R`Se deriva otra vez y se sustituye $y'$. En la circunferencia $x^2+y^2=a^2$:`, ec: R`y'=-\frac xy,\qquad y''=-\frac{y-x\,y'}{y^2}=-\frac{a^2}{y^3}` },
      { t: 'Ecuaciones que no se pueden despejar', p: R`En hidráulica, la ecuación de Colebrook y White da el factor de fricción $f$ de una tubería en forma implícita. La derivación implícita permite saber cómo cambia $f$ con el número de Reynolds sin despejarlo.`, ec: R`\frac{1}{\sqrt f}=-2\log_{10}\left(\frac{\varepsilon/D}{3{,}7}+\frac{2{,}51}{Re\,\sqrt f}\right)`, d: R`$\varepsilon/D$ es la rugosidad relativa y $Re$, el número de Reynolds.` },
    ],
    supuestos: [
      R`Los parámetros $a$ y $b$ son positivos. La posición sobre la curva se controla con un parámetro, que en la elipse y la hipérbola no es el ángulo polar del punto.`,
      R`Donde la tangente es vertical la derivada $dy/dx$ no existe, aunque la curva sí tenga tangente.`,
    ],
    preguntas: [
      ['Demuestra con la derivada implícita que en una circunferencia la tangente es perpendicular al radio.', R`Con centro en el origen, la pendiente del radio es $\frac yx$ y la de la tangente, $-\frac xy$. Su producto es −1.`],
      [R`Al derivar $x^2+y^2=-1$ se obtiene $y'=-x/y$. ¿Qué significa ese resultado?`, 'Nada: ningún punto real cumple la ecuación, así que no hay curva ni función que derivar. La fórmula solo tiene sentido en puntos de la curva.'],
      [R`¿En qué punto, distinto del origen, es horizontal la tangente de $x^3+y^3=3axy$?`, R`La derivada es $y'=\frac{ay-x^2}{y^2-ax}$. Con $ay=x^2$ y la ecuación de la curva se obtiene $x=\sqrt[3]{2}\,a$, $y=\sqrt[3]{4}\,a$.`],
    ],
    fuentes: ['stewart', 'larson', 'thomas', 'colebrook'],
  };

  T.razones = {
    teoria: [
      { t: 'Magnitudes ligadas que dependen del tiempo', p: R`Si $F(x,\,y)=0$ y tanto $x$ como $y$ son funciones de $t$, al derivar respecto a $t$ resulta una relación lineal entre las dos rapideces.`, ec: R`F_x\,\frac{dx}{dt}+F_y\,\frac{dy}{dt}=0` },
      { t: 'Método', p: 'Se identifican las magnitudes y sus unidades, se escribe la ecuación que las relaciona en todo instante, se eliminan las variables sobrantes con la geometría y se deriva respecto al tiempo. Los valores del instante se sustituyen al final.' },
      { t: 'Tanque de sección variable', p: R`Por conservación del volumen, el caudal neto es igual al área de la superficie libre por la rapidez del nivel. Vale para un tanque de cualquier forma.`, ec: [R`Q=\frac{dV}{dt}=A(h)\,\frac{dh}{dt}`, R`A(h)=\pi\left(\frac RH\right)^2h^2\qquad\text{(cono)}`] },
      { t: 'Escalera apoyada en una pared', p: R`La longitud constante liga las dos distancias. La rapidez del extremo superior es la del pie multiplicada por $x/y$, cociente que crece sin cota cuando la escalera se acerca a la horizontal.`, ec: R`x^2+y^2=L^2\ \Rightarrow\ \frac{dy}{dt}=-\frac xy\,\frac{dx}{dt}` },
      { t: 'Esfera', p: R`El denominador es el área de la superficie: el volumen que entra se reparte sobre ella.`, ec: R`V=\frac43\pi r^3\ \Rightarrow\ \frac{dr}{dt}=\frac{1}{4\pi r^2}\,\frac{dV}{dt}` },
    ],
    supuestos: [
      'El agua es incompresible, su superficie es horizontal y el tanque no tiene salidas ni pérdidas.',
      'La escalera desliza sin separarse de la pared. Con el pie a velocidad constante el modelo predice una rapidez infinita al llegar al suelo, señal de que esa hipótesis deja de ser válida antes.',
      'El globo es esférico y el aire entra a presión y temperatura constantes, de modo que su caudal es el aumento de volumen.',
    ],
    preguntas: [
      ['¿Qué forma debe tener un tanque para que, con caudal constante, el nivel suba a ritmo constante?', R`Sección horizontal constante, como un cilindro o un prisma vertical: $\frac{dh}{dt}=\frac{Q}{A(h)}$ es constante solo si $A$ no depende de $h$.`],
      ['Un tanque cónico con la punta abajo se llena a caudal constante. ¿Cuánto tarda la mitad superior de la altura frente a la inferior?', R`Siete veces más. El volumen es proporcional a $h^3$, así que la mitad inferior es $\frac18$ del total y la superior, $\frac78$.`],
      [R`En el cono, ¿por qué es un error derivar $V=\frac\pi3r^2h$ solo respecto a $h$?`, R`Porque $r$ también cambia con el tiempo. Se elimina antes con $r=\frac RH\,h$, o se aplica la regla del producto con $\frac{dr}{dt}$.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };

  T.superior = {
    teoria: [
      { t: 'Derivadas sucesivas', p: R`La derivada de $f'$ es la segunda derivada $f''$, y así sucesivamente. Cada una mide la razón de cambio de la anterior, y sus unidades se dividen otra vez entre las de la variable.`, ec: R`f''(x)=\frac{d^2y}{dx^2},\qquad f^{(n)}(x)=\frac{d^{\,n}y}{dx^{n}}` },
      { t: 'Posición, velocidad y aceleración', p: R`Si $s(t)$ es la posición de un objeto que se mueve sobre una recta, su velocidad es la primera derivada y su aceleración, la segunda.`, ec: R`v(t)=s'(t),\qquad a(t)=v'(t)=s''(t)` },
      { t: 'Cuándo aumenta la rapidez', p: R`La rapidez es el valor absoluto de la velocidad. Aumenta cuando $v$ y $a$ tienen el mismo signo y disminuye cuando tienen signos contrarios.`, ec: R`\frac{d\,|v|}{dt}=\frac{v}{|v|}\,a\qquad (v\neq0)` },
      { t: 'Desplazamiento y distancia recorrida', p: R`El desplazamiento es la diferencia entre la posición final y la inicial. Para hallar la distancia recorrida se separa el movimiento en los instantes $t_i$ en que la velocidad cambia de signo y se suman los valores absolutos.`, ec: R`d=\sum_i\,|s(t_{i+1})-s(t_i)|\ \ge\ |s(t_f)-s(t_0)|` },
      { t: 'Fórmulas de orden n', p: 'Al derivar varias veces aparecen patrones que se demuestran por inducción.', ec: [R`\left(e^{ax}\right)^{(n)}=a^n\,e^{ax}`, R`(\sen ax)^{(n)}=a^n\,\sen\left(ax+\frac{n\pi}{2}\right)`, R`\left(\frac{1}{x+a}\right)^{(n)}=\frac{(-1)^n\,n!}{(x+a)^{n+1}}`] },
      { t: 'Oscilación amortiguada', p: R`La función $z(t)=A\,e^{-kt}\cos\omega t$ describe un nivel que oscila y se atenúa. Cumple una ecuación diferencial en la que intervienen sus dos primeras derivadas.`, ec: R`z''+2k\,z'+(k^2+\omega^2)\,z=0` },
    ],
    supuestos: [
      R`En el lanzamiento vertical no se considera la resistencia del aire, y $g=9{,}8$ m/s². El movimiento termina cuando el objeto llega al suelo.`,
      'El nivel del tanque y la oscilación son funciones ilustrativas. En un sistema hidráulico real la fricción no es proporcional a la velocidad y el decaimiento no es exactamente exponencial.',
      'Las flechas de la escena indican el sentido y, de forma aproximada, la magnitud de cada derivada. Sus longitudes no se comparan entre sí.',
    ],
    preguntas: [
      ['¿Puede ser cero la velocidad sin que lo sea la aceleración?', R`Sí. En el punto más alto de un lanzamiento vertical la velocidad es cero y la aceleración sigue siendo −9,8 m/s².`],
      [R`Un objeto tiene $v=-3$ m/s y $a=-2$ m/s². ¿Está frenando?`, 'No. Se mueve en sentido negativo y su rapidez aumenta, porque la velocidad y la aceleración tienen el mismo signo.'],
      ['¿Qué informa la segunda derivada del nivel de un tanque de sección constante?', R`Si el caudal neto está aumentando o disminuyendo: como $Q=A\,h'$, resulta $h''=\frac1A\cdot\frac{dQ}{dt}$.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };

  T.extremos = {
    teoria: [
      { t: 'Extremos y puntos críticos', p: R`Una función continua en un intervalo cerrado y acotado alcanza un máximo y un mínimo absolutos (teorema de Weierstrass). Si un extremo está en el interior y la función es derivable ahí, su derivada es cero (teorema de Fermat).`, ec: R`c\ \text{ es crítico si }\ f'(c)=0\ \text{ o }\ f'(c)\ \text{no existe}` },
      { t: 'Criterio de la primera derivada', p: R`La función es creciente donde $f'>0$ y decreciente donde $f'<0$. Si en $c$ la derivada pasa de positiva a negativa hay un máximo relativo; si pasa de negativa a positiva, un mínimo; si no cambia de signo, no hay extremo.` },
      { t: 'Criterio de la segunda derivada', p: R`La gráfica es cóncava hacia arriba donde $f''>0$ y hacia abajo donde $f''<0$. En un punto con $f'(c)=0$:`, ec: [R`f''(c)<0:\ \text{ máximo relativo}`, R`f''(c)>0:\ \text{ mínimo relativo}`], d: R`Si $f''(c)=0$ el criterio no permite concluir y se usa el de la primera derivada.` },
      { t: 'Método del intervalo cerrado', p: R`Los extremos absolutos de una función continua en $[p;\,q]$ se hallan evaluándola en los puntos críticos interiores y en los dos extremos del intervalo, y comparando los resultados.`, ec: R`\max f=\text{mayor de }\ \{f(p),\ f(q),\ f(c_1),\ \ldots,\ f(c_k)\}` },
      { t: 'Polinomio de tercer grado', p: R`En $ax^3+bx^2+cx+d$ la derivada es cuadrática. Hay dos puntos críticos, uno o ninguno según el signo de $b^2-3ac$, y el punto de inflexión está en la mitad de los dos críticos.`, ec: R`x=\frac{-b\pm\sqrt{b^2-3ac}}{3a},\qquad x_{\text{inf}}=-\frac{b}{3a}` },
    ],
    supuestos: [
      'La función es un polinomio de grado 3 o menor, derivable en toda la recta. Sus puntos críticos son solo los ceros de la derivada.',
      'Los extremos absolutos dependen del intervalo escogido: fuera de él la función puede tomar valores mayores o menores.',
    ],
    preguntas: [
      ['¿Puede una función continua en un intervalo abierto no tener máximo?', R`Sí. $f(x)=x$ en $(0;\,1)$ se acerca a 1 sin alcanzarlo. El teorema de Weierstrass exige un intervalo cerrado y acotado.`],
      [R`En $f(x)=x^4$ se tiene $f''(0)=0$. ¿Qué criterio decide?`, R`El de la primera derivada: $4x^3$ pasa de negativa a positiva en 0, así que hay un mínimo.`],
      ['¿Un máximo relativo puede ser menor que un mínimo relativo?', R`Sí, porque son nociones locales. En $x+\frac1x$ el máximo relativo vale −2 y el mínimo relativo, 2.`],
    ],
    fuentes: ['stewart', 'larson', 'spivak'],
  };

  T.estudio = {
    teoria: [
      { t: 'Orden del análisis', p: R`Lo usual es determinar el dominio, los cortes con los ejes, las simetrías, las asíntotas, el signo de $f'$ y el signo de $f''$, y al final trazar la gráfica. Cada paso debe ser compatible con los anteriores: una contradicción revela un error de cálculo.` },
      { t: 'Asíntotas', p: R`Las verticales están en los puntos donde la función no está acotada. La horizontal o la oblicua describe el comportamiento al infinito y se busca por separado en $+\infty$ y en $-\infty$.`, ec: R`m=\lim_{x\to\pm\infty}\frac{f(x)}{x},\qquad n=\lim_{x\to\pm\infty}\big(f(x)-m\,x\big)` },
      { t: 'Puntos críticos sin derivada', p: R`También son críticos los puntos del dominio donde $f'$ no existe. En una cúspide puede haber un extremo sin tangente horizontal, como el mínimo de $x^{2/3}$ en 0.`, ec: R`f(x)=x^{2/3}\ \Rightarrow\ f'(x)=\frac{2}{3\sqrt[3]{x}}` },
      { t: 'Punto de inflexión', p: R`Es un punto donde la función es continua y la concavidad cambia. Si $f''$ existe ahí, debe valer cero, pero esa condición no basta: el signo de $f''$ tiene que ser distinto a los dos lados.`, ec: R`f''(c)=0\ \text{ y cambio de signo de } f''\ \Rightarrow\ \text{inflexión en } c` },
      { t: 'Ejemplo: la función gaussiana', p: R`Describe la distribución de un trazador que se dispersa en un río. Sus inflexiones están a una desviación estándar $\sigma$ del centro, y eso permite medir $\sigma$ sobre la gráfica.`, ec: R`f(x)=e^{-x^2/(2\sigma^2)},\qquad f''(x)=0\ \iff\ x=\pm\sigma` },
    ],
    supuestos: [
      'Las derivadas son exactas, pero los puntos notables se buscan numéricamente dentro de la ventana. Los que están fuera no aparecen.',
      'Dos puntos notables muy próximos pueden aparecer como uno solo. Al reducir la ventana aumenta la resolución.',
    ],
    preguntas: [
      ['¿Puede cambiar la concavidad sin que haya punto de inflexión?', R`Sí, si el cambio ocurre en un valor que no pertenece al dominio. En $\frac1x$ la concavidad cambia al pasar por 0, donde hay una asíntota vertical.`],
      [R`¿Qué relación hay entre los extremos relativos de $f'$ y las inflexiones de $f$?`, R`En general son los mismos valores de $x$: donde $f'$ deja de crecer y empieza a decrecer, o al revés, $f''$ cambia de signo.`],
      ['Una función derivable en toda la recta tiene un único punto crítico, que es un mínimo relativo. ¿Es también el mínimo absoluto?', 'Sí. Si en otro punto tomara un valor menor, entre los dos habría un máximo relativo, que sería un segundo punto crítico.'],
    ],
    fuentes: ['stewart', 'larson', 'openstax', 'chapra'],
  };

  T.optimizacion = {
    teoria: [
      { t: 'Planteamiento', p: 'Un problema de optimización tiene una función objetivo, una restricción y un dominio factible. La restricción se usa para eliminar variables hasta que el objetivo dependa de una sola, y el dominio sale de las condiciones físicas, como que las longitudes sean positivas.' },
      { t: 'Condiciones de óptimo', p: R`En el interior del dominio, $f'(x)=0$ es una condición necesaria si $f$ es derivable. Para asegurar que el óptimo es absoluto se usa el signo de $f''$ en todo el intervalo, el cambio de signo de $f'$ o la comparación con los extremos.`, ec: R`f'(x^*)=0\ \text{ y }\ f''(x)>0\ \text{ en todo el intervalo}\ \Rightarrow\ \text{mínimo absoluto}` },
      { t: 'Caja sin tapa', p: R`El volumen se anula sin corte y cuando el corte es la mitad del lado menor, así que el máximo está en el interior. De las dos raíces de $V'(x)=0$ solo una pertenece al dominio.`, ec: [R`V(x)=x\,(A-2x)(B-2x)`, R`x^*=\frac{A+B-\sqrt{A^2-AB+B^2}}{6}`] },
      { t: 'Tanque cilíndrico con tapa', p: 'Con el volumen fijo, el área de lámina es mínima cuando la altura es igual al diámetro.', ec: [R`S(r)=2\pi r^2+\frac{2V}{r}`, R`r^*=\sqrt[3]{\frac{V}{2\pi}},\qquad h^*=2\,r^*`] },
      { t: 'Canal rectangular doblado de una lámina', p: R`Con ancho de lámina $W$, el área de la sección es máxima cuando el fondo mide el doble que cada pared.`, ec: R`A(y)=y\,(W-2y),\qquad y^*=\frac W4,\qquad b^*=\frac W2` },
      { t: 'Sensibilidad cerca del óptimo', p: R`Como $f'(x^*)=0$, una desviación pequeña $\delta$ cambia el objetivo solo en segundo orden. Por eso se puede redondear a medidas comerciales sin perder mucho.`, ec: R`f(x^*+\delta)-f(x^*)\approx\frac12\,f''(x^*)\,\delta^2` },
    ],
    supuestos: [
      'La lámina se aprovecha sin desperdicio y no se descuentan soldaduras, traslapes ni pestañas.',
      'El costo es proporcional al área. Si el fondo, la pared y la tapa tienen precios distintos, el óptimo cambia; el cuaderno tiene un problema con ese caso.',
      'El canal se compara por su área y no por su caudal. Para el caudal interviene el perímetro mojado, que se estudia en el módulo de sección hidráulica óptima.',
    ],
    preguntas: [
      [R`¿Por qué no basta con resolver $f'(x)=0$?`, 'Porque la solución puede ser un mínimo cuando se busca un máximo, un punto sin extremo o un valor fuera del dominio factible. Además, el óptimo puede estar en la frontera del dominio.'],
      ['Las latas comerciales rara vez tienen la altura igual al diámetro. ¿Qué supuestos fallan?', 'El modelo no considera el desperdicio al cortar las tapas, el costo de las uniones, los espesores distintos ni los criterios de uso y transporte.'],
      ['Si el radio del tanque es 10 % mayor que el óptimo, ¿cuánto aumenta el área de lámina?', R`Con $r=1{,}1\,r^*$, el cociente es $\frac{1{,}1^2+2/1{,}1}{3}\approx1{,}0094$: menos de 1 % más.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };

  T.canal = {
    teoria: [
      { t: 'Ecuación de Manning', p: R`En flujo uniforme, el caudal de un canal abierto depende del área mojada, del radio hidráulico, de la pendiente y de la rugosidad. Con $A$, $S$ y $n$ fijos, $Q$ solo depende del perímetro mojado $P$, y es máximo cuando $P$ es mínimo.`, ec: R`Q=\frac1n\,A\,R^{2/3}\sqrt S,\qquad R=\frac AP`, d: R`En unidades del Sistema Internacional. $S$ es la pendiente del fondo, igual a la de la línea de energía en flujo uniforme.` },
      { t: 'Geometría de la sección', p: R`El talud $z$ es la distancia horizontal por cada unidad vertical. La superficie libre no forma parte del perímetro mojado, porque ahí no hay pared que frene el flujo.`, ec: R`A=b\,y+z\,y^2,\qquad P=b+2y\sqrt{1+z^2}` },
      { t: 'Óptimo con el talud fijo', p: R`Se despeja $b$ del área, se sustituye en $P$ y se deriva respecto a $y$. En la sección óptima el radio hidráulico es la mitad de la profundidad.`, ec: [R`P(y)=\frac Ay-z\,y+2y\sqrt{1+z^2}`, R`y^*=\sqrt{\frac{A}{2\sqrt{1+z^2}-z}},\qquad R^*=\frac{y^*}{2}`] },
      { t: 'Óptimo al escoger también el talud', p: R`Al anular la derivada respecto a $z$ se obtienen paredes a 60° de la horizontal. La sección es la mitad de un hexágono regular.`, ec: R`\frac{\partial P}{\partial z}=-y+\frac{2\,y\,z}{\sqrt{1+z^2}}=0\ \Rightarrow\ z=\frac{1}{\sqrt3}` },
      { t: 'Comparación entre secciones óptimas', p: R`Para la misma área, el semicírculo tiene el menor perímetro mojado. Le siguen el medio hexágono y el rectángulo.`, ec: [R`P_{\text{semicírculo}}\approx2{,}507\sqrt A`, R`P_{\text{hexágono}}\approx2{,}632\sqrt A,\qquad P_{\text{rectángulo}}\approx2{,}828\sqrt A`] },
    ],
    supuestos: [
      R`Flujo uniforme y permanente, con $n$ constante en todo el perímetro mojado y a cualquier profundidad.`,
      R`Los valores de $n$ son los usuales para cada material. El real depende del acabado, la vegetación y el mantenimiento.`,
      'No se incluyen el borde libre, la infiltración, la estabilidad del talud ni los límites de velocidad por erosión o sedimentación.',
    ],
    preguntas: [
      ['¿Por qué en la sección rectangular óptima el ancho es el doble de la profundidad?', R`Con $z=0$ resulta $y^*=\sqrt{A/2}$ y $b=\frac{A}{y^*}=2y^*$. Es la mitad de un cuadrado, que es el rectángulo de menor perímetro para un área dada.`],
      ['Si se duplica el área conservando la forma, ¿cuánto aumenta el caudal?', R`$R$ es proporcional a $\sqrt A$, así que $Q$ es proporcional a $A^{4/3}$: aumenta $2^{4/3}\approx2{,}52$ veces.`],
      [R`Si $n$ resulta 10 % mayor que el supuesto, ¿qué pasa con el caudal?`, R`$Q$ es inversamente proporcional a $n$: baja a $\frac{1}{1{,}1}\approx0{,}91$ del calculado, cerca de 9 % menos.`],
    ],
    fuentes: ['chow', 'manning', 'stewart'],
  };

  T.tuberia = {
    teoria: [
      { t: 'Geometría de la sección circular', p: R`La profundidad $y$ se expresa con el ángulo central $\theta$ que abarca el arco mojado. El área mojada es la de un sector circular menos la de un triángulo.`, ec: [R`\frac yD=\frac12\left(1-\cos\frac\theta2\right)`, R`A=\frac{D^2}{8}\,(\theta-\sen\theta),\qquad P=\frac{D\,\theta}{2}`] },
      { t: 'Caudal en función del ángulo', p: R`Al sustituir en la ecuación de Manning, el diámetro, la pendiente y $n$ quedan como un factor constante. Por eso la condición de máximo no depende de ellos.`, ec: R`Q(\theta)=\ \text{constante}\cdot\frac{(\theta-\sen\theta)^{5/3}}{\theta^{2/3}}` },
      { t: 'Caudal máximo', p: 'Derivar e igualar a cero conduce a una ecuación trascendente, que no se puede despejar. Se resuelve con un método numérico, como el de Newton.', ec: [R`3\theta-5\theta\cos\theta+2\sen\theta=0`, R`\theta\approx5{,}278\ \text{rad},\qquad \frac yD\approx0{,}938`] },
      { t: 'Velocidad máxima', p: 'La velocidad es máxima donde lo es el radio hidráulico, a una profundidad menor que la de caudal máximo.', ec: R`\frac{d}{d\theta}\left(\frac{\theta-\sen\theta}{\theta}\right)=0\ \Rightarrow\ \tan\theta=\theta,\qquad \frac yD\approx0{,}813` },
      { t: 'Criterios de diseño en Colombia', p: 'La Resolución 0330 de 2017 (RAS) fija para el alcantarillado sanitario una profundidad máxima del 85 % del diámetro interno (artículo 143), un esfuerzo cortante mínimo de 1,0 Pa para la autolimpieza (artículo 141) y una velocidad máxima general de 5 m/s (artículo 142). El máximo hidráulico, al 94 %, no es entonces un punto de diseño.', ec: R`\tau=\gamma\,R\,S\ge1{,}0\ \text{Pa}` },
    ],
    supuestos: [
      R`Flujo uniforme con $n$ constante. En la práctica $n$ varía con la profundidad y las posiciones de los máximos cambian un poco.`,
      'Cerca del llenado el flujo es inestable: una perturbación pequeña puede hacer que la tubería trabaje a presión.',
      R`El esfuerzo cortante es el valor medio en el perímetro mojado, con $\gamma=9\,810$ N/m³.`,
    ],
    preguntas: [
      ['¿Por qué dos profundidades distintas dan el caudal de tubo lleno?', R`Porque $Q$ crece hasta $y/D\approx0{,}94$ y después baja hasta el valor de tubo lleno. Ese mismo caudal ya se había alcanzado en $y/D\approx0{,}82$.`],
      ['¿En qué porcentaje superan los máximos a los valores de tubo lleno?', 'El caudal máximo, en 7,6 %; la velocidad máxima, en 14,0 %. Los dos porcentajes son iguales para cualquier diámetro y pendiente.'],
      [R`Si se duplica el diámetro con el mismo $y/D$, ¿cuánto aumenta el caudal?`, R`$Q$ es proporcional a $D^{8/3}$: aumenta $2^{8/3}\approx6{,}35$ veces.`],
    ],
    fuentes: ['chow', 'manning', 'ras', 'chapracanale'],
  };

  T.oxigeno = {
    teoria: [
      { t: 'Modelo de Streeter y Phelps', p: R`El déficit $D$ es la diferencia entre el oxígeno de saturación y el real. Aumenta por la oxidación de la materia orgánica $L$ y disminuye por la reaireación, que es proporcional al propio déficit.`, ec: R`\frac{dD}{dt}=k_1L-k_2D,\qquad L=L_0\,e^{-k_1t}`, d: R`$L$ es la DBO última que falta por ejercer, $k_1$ la constante de desoxigenación y $k_2$ la de reaireación.` },
      { t: 'Solución', p: R`Si $k_1=k_2$ la expresión da $0/0$. El límite, que se halla con la regla de L’Hôpital, es $D(t)=(k\,L_0\,t+D_0)\,e^{-kt}$.`, ec: R`D(t)=\frac{k_1L_0}{k_2-k_1}\left(e^{-k_1t}-e^{-k_2t}\right)+D_0\,e^{-k_2t}` },
      { t: 'Punto crítico', p: R`El oxígeno es mínimo donde $\frac{dD}{dt}=0$, es decir, donde el consumo es igual a la reaireación.`, ec: [R`t_c=\frac{1}{k_2-k_1}\ln\left[\frac{k_2}{k_1}\left(1-\frac{D_0\,(k_2-k_1)}{k_1L_0}\right)\right]`, R`D_c=\frac{k_1}{k_2}\,L_0\,e^{-k_1t_c}`] },
      { t: 'Del tiempo a la distancia', p: R`En un río con velocidad media $u$, el tiempo de viaje equivale a una distancia aguas abajo del vertimiento.`, ec: R`x_c=u\,t_c` },
      { t: 'Mínimo en el sitio del vertimiento', p: R`Si el déficit inicial es grande, la reaireación predomina desde el comienzo y el déficit solo disminuye. El valor más alto es entonces $D_0$.`, ec: R`k_2D_0\ge k_1L_0\ \Rightarrow\ \frac{dD}{dt}\le0\ \text{ desde } t=0` },
    ],
    supuestos: [
      'Flujo en pistón, sin dispersión longitudinal, con caudal, velocidad y temperatura constantes.',
      'Hay un solo vertimiento puntual y la mezcla en la sección es completa. No se consideran fotosíntesis, respiración, nitrificación ni demanda del sedimento.',
      'El modelo puede dar oxígeno negativo. En ese caso el agua queda sin oxígeno y la ecuación deja de ser válida.',
      'Los valores de las constantes son ejemplos. En un río real se miden o se estiman, y se corrigen por temperatura.',
    ],
    preguntas: [
      [R`¿Qué efecto tiene un aumento de $k_2$ sobre el punto crítico?`, 'El déficit crítico disminuye y ocurre antes. Por eso una corriente rápida y poco profunda, que se airea mejor, se recupera en menos distancia.'],
      [R`Si $D_0=0$ y la carga $L_0$ se reduce a la mitad, ¿qué pasa con el déficit crítico?`, R`También se reduce a la mitad: con $D_0=0$, $t_c$ no depende de $L_0$ y $D_c$ es proporcional a ella.`],
      ['¿Por qué hay que medir el oxígeno en varios puntos aguas abajo?', R`Porque el mínimo aparece a la distancia $u\,t_c$, que puede ser de decenas de kilómetros. Junto a la descarga el oxígeno todavía es alto.`],
    ],
    fuentes: ['streeter', 'chapra'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

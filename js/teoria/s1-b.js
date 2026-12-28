/* Fundamento teórico de los demás módulos del seguimiento 1: reales, inecuaciones, dominio y funciones elementales. El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.reales = {
    teoria: [
      { t: 'Conjuntos numéricos', p: R`Los racionales son cocientes de enteros y su expansión decimal termina o se repite. Los irracionales, como $\sqrt2$ y $\pi$, tienen infinitas cifras que no se repiten. Los reales son la unión de los dos y llenan la recta sin huecos.`, ec: R`\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}` },
      { t: 'Intervalos', p: R`Un intervalo contiene todos los reales entre dos extremos. El corchete incluye el extremo y el paréntesis lo excluye.`, ec: [R`[a;\,b]=\{x\in\mathbb{R}:\ a\le x\le b\}`, R`(a;\,+\infty)=\{x\in\mathbb{R}:\ x>a\}`] },
      { t: 'Operaciones entre conjuntos', p: R`La intersección reúne lo común; la unión, todo; la diferencia quita de $A$ lo que está en $B$, y el complemento deja lo que falta para completar $\mathbb{R}$.`, ec: [R`A\cap B=\{x:\ x\in A\ \text{ y }\ x\in B\}`, R`A\cup B=\{x:\ x\in A\ \text{ o }\ x\in B\}`, R`A-B=\{x:\ x\in A\ \text{ y }\ x\notin B\}`] },
      { t: 'Condiciones que se cumplen a la vez', p: R`Un sistema de desigualdades se resuelve en la recta numérica: se dibuja la solución de cada una y se toma el tramo que comparten todas. Si no hay tramo común, el sistema no tiene solución.`, ec: R`x\ge a\ \text{ y }\ x<b\ \iff\ x\in[a;\,+\infty)\cap(-\infty;\,b)=[a;\,b)` },
      { t: 'Una medida es un intervalo', p: R`Una lectura $x_0$ con incertidumbre $e$ representa el intervalo $[x_0-e;\,x_0+e]$. Dos medidas son compatibles si sus intervalos se cortan.`, ec: R`[x_1-e_1;\,x_1+e_1]\cap[x_2-e_2;\,x_2+e_2]\neq\varnothing\ \iff\ |x_1-x_2|\le e_1+e_2` },
    ],
    supuestos: ['Los extremos de los intervalos son exactos y se escogen con pasos de 0,5.', 'La recta muestra un tramo finito. Un conjunto no acotado continúa fuera de la ventana.', 'Los rangos de temperatura y los horarios son ejemplos inventados.'],
    preguntas: [
      [R`¿En qué se diferencian $[2;\,5]$ y $\{2,3,4,5\}$?`, R`El intervalo contiene infinitos números, como $2{,}5$, $\sqrt7$ y $\pi$. El segundo conjunto solo tiene cuatro elementos.`],
      ['¿La suma de dos números irracionales es siempre irracional?', R`No. $\sqrt2$ y $3-\sqrt2$ son irracionales y suman 3.`],
      [R`¿Qué número es $0{,}999\ldots$?`, R`Es 1. Si $x=0{,}999\ldots$, entonces $10x-x=9$ y $x=1$: son dos expansiones decimales del mismo número.`],
    ],
    fuentes: ['precalculo', 'spivak'],
  };

  T.inecuaciones = {
    teoria: [
      { t: 'Comparar con cero', p: R`La desigualdad $f(x)\le g(x)$ equivale a $f(x)-g(x)\le0$. Así el problema se reduce a estudiar el signo de una sola expresión.`, ec: R`f(x)\le g(x)\ \iff\ f(x)-g(x)\le 0` },
      { t: 'Factores y raíces racionales', p: R`El signo de un producto se obtiene de los signos de sus factores. Si un polinomio con coeficientes enteros tiene una raíz racional $\frac pq$ en su mínima expresión, $p$ divide al término independiente y $q$, al coeficiente principal.`, ec: R`a_nx^n+\cdots+a_1x+a_0=0,\quad x=\tfrac pq\ \Rightarrow\ p\mid a_0,\ \ q\mid a_n` },
      { t: 'Por qué basta un valor de prueba', p: R`Un cociente de polinomios es continuo donde existe. Por el teorema del valor intermedio no puede cambiar de signo sin pasar por cero, así que entre dos puntos críticos consecutivos conserva el signo.` },
      { t: 'Multiplicidad', p: R`Al pasar por una raíz el signo cambia si su multiplicidad es impar y no cambia si es par.`, ec: R`(x-r)^m:\quad m\ \text{impar: cambia},\qquad m\ \text{par: no cambia}` },
      { t: 'Factores cuadráticos sin raíces', p: R`Si el discriminante de $ax^2+bx+c$ es negativo, el factor tiene en toda la recta el signo de $a$ y no aporta puntos críticos.`, ec: R`b^2-4ac<0\ \Rightarrow\ \text{signo constante}` },
      { t: 'No se multiplica en cruz', p: R`Multiplicar por una expresión de signo desconocido puede invertir la desigualdad en una parte de la recta y no en otra. Se pasa todo a un lado y se reúne en una fracción.`, ec: R`\frac{3}{x-1}\ge1\ \iff\ \frac{3-(x-1)}{x-1}\ge0\ \iff\ \frac{4-x}{x-1}\ge0` },
    ],
    supuestos: ['Los dos lados son polinomios o cocientes de polinomios con coeficientes decimales o fraccionarios.', R`Las raíces racionales se hallan de forma exacta. Las irracionales se calculan con métodos numéricos en $[-60;\,60]$.`],
    preguntas: [
      [R`¿Por qué $x=q$ nunca es solución de $\frac{x-p}{x-q}\le0$, aunque el signo sea $\le$?`, 'Porque ahí la fracción no existe. El igual solo agrega los ceros del numerador.'],
      [R`Resuelve $(x-2)^2\le0$ y $(x-2)^2>0$.`, R`La primera solo se cumple en $x=2$. La segunda se cumple en todos los demás reales: $\mathbb{R}-\{2\}$.`],
      [R`¿Es lo mismo resolver $\frac{A}{B}\ge0$ que $A\cdot B\ge0$?`, R`Casi: $\frac AB$ y $AB$ tienen el mismo signo cuando $B\neq0$, pero en la primera se deben excluir los ceros de $B$.`],
    ],
    fuentes: ['precalculo', 'stewart', 'spivak'],
  };

  T.dominio = {
    teoria: [
      { t: 'Dominio y rango', p: R`El dominio natural de una función es el mayor conjunto de números reales para los que su fórmula tiene sentido. El rango es el conjunto de las imágenes.`, ec: R`R_f=\{f(x):\ x\in D_f\}` },
      { t: 'Operaciones que imponen condiciones', p: R`Se busca cada operación que no siempre se puede hacer y se escribe su condición.`, ec: [R`\frac{1}{u}:\ u\neq0,\qquad \sqrt[2n]{u}:\ u\ge0`, R`\ln u:\ u>0,\qquad \arcsen u:\ -1\le u\le1`] },
      { t: 'El dominio es una intersección', p: R`La función existe donde se cumplen todas las condiciones a la vez. En una suma o un producto se cortan los dominios, y en un cociente además se quitan los ceros del denominador.`, ec: R`D_{f/g}=\left(D_f\cap D_g\right)-\{x:\ g(x)=0\}` },
      { t: 'Cómo se halla el rango', p: R`Si $f$ es continua en un intervalo, su imagen es otro intervalo, por el teorema del valor intermedio. Bastan los valores extremos y los límites en los bordes. Otra vía es despejar $x$ y ver para qué valores de $y$ hay solución.`, ec: R`y=\frac{1}{x^2+1}\ \Rightarrow\ x^2=\frac{1-y}{y}\ge0\ \Rightarrow\ 0<y\le1` },
      { t: 'Dominio físico', p: R`En un modelo, el dominio también depende de lo que la variable representa: un nivel no es negativo ni mayor que la altura del tanque, aunque la fórmula lo permita.`, ec: R`V(h)=\pi r^2h,\qquad 0\le h\le H` },
    ],
    supuestos: [R`Las raíces y los puntos de ruptura se buscan en $[-60;\,60]$.`, R`El rango se obtiene con límites y extremos, no con álgebra. Con funciones periódicas se estudia el tramo $[-10;\,10]$.`, 'Las condiciones se toman de la expresión original, antes de simplificar.'],
    preguntas: [
      [R`¿Por qué $\sqrt[3]{x}$ existe para todo real y $\sqrt x$ no?`, R`Porque todo real es el cubo de algún real, pero ningún real negativo es un cuadrado.`],
      [R`¿$f(x)=\frac{x^2-4}{x-2}$ y $g(x)=x+2$ son la misma función?`, R`No: $g$ existe en $x=2$ y $f$ no. Coinciden en los demás puntos.`],
      [R`¿Cuál es el dominio de $\ln(x^2)$? ¿Y el de $2\ln x$?`, R`El primero es $\mathbb{R}-\{0\}$ y el segundo, $(0;\,+\infty)$. La igualdad $\ln(x^2)=2\ln x$ solo vale para $x>0$.`],
    ],
    fuentes: ['precalculo', 'stewart', 'larson'],
  };

  T.cuadratica = {
    teoria: [
      { t: 'Función lineal', p: R`Es la única función con razón de cambio constante. La pendiente $m$ tiene las unidades de $y$ divididas entre las de $x$, y $b$ es el valor en $x=0$.`, ec: R`f(x)=mx+b,\qquad m=\frac{f(x_2)-f(x_1)}{x_2-x_1}` },
      { t: 'Forma canónica y vértice', p: R`Al completar el cuadrado, la función cuadrática queda como una constante más un término que no cambia de signo. Por eso el vértice $(h;\,k)$ es el mínimo si $a>0$ y el máximo si $a<0$.`, ec: [R`ax^2+bx+c=a(x-h)^2+k`, R`h=-\frac{b}{2a},\qquad k=c-\frac{b^2}{4a}`] },
      { t: 'Raíces y discriminante', p: R`Las raíces son simétricas respecto al eje $x=h$. Su suma y su producto se leen en los coeficientes.`, ec: [R`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, R`x_1+x_2=-\frac ba,\qquad x_1x_2=\frac ca`] },
      { t: 'Cómo reconocerla en una tabla', p: R`Con valores de $x$ igualmente espaciados, una función lineal tiene primeras diferencias constantes y una cuadrática, segundas diferencias constantes.`, ec: R`\Delta^2 y=2a\,(\Delta x)^2` },
      { t: 'El chorro es una parábola', p: R`Sin resistencia del aire, el agua avanza con velocidad horizontal constante y cae con aceleración $g$. Al eliminar el tiempo queda una función cuadrática de la distancia.`, ec: [R`x=v\cos\theta\;t,\qquad y=h_0+v\sen\theta\;t-\frac g2t^2`, R`y=h_0+x\tan\theta-\frac{g\,x^2}{2v^2\cos^2\theta}`] },
      { t: 'Alcance', p: R`Si el chorro sale y cae a la misma altura, el alcance depende del seno del doble del ángulo: es máximo con $45^\circ$, y dos ángulos complementarios dan el mismo alcance.`, ec: R`L=\frac{v^2\sen2\theta}{g}` },
    ],
    supuestos: [R`El chorro se trata como una partícula, con $g=9{,}81$ m/s² y sin resistencia del aire ni dispersión. Un chorro real alcanza menos.`, 'El suelo es horizontal y el agua sale con velocidad constante.', 'La tarifa del ejemplo lineal es inventada.'],
    preguntas: [
      ['Con la boquilla elevada, ¿el ángulo de mayor alcance sigue siendo 45°?', R`No. Es menor que $45^\circ$, porque el agua dispone de más tiempo de caída y conviene más velocidad horizontal.`],
      [R`¿Qué relación hay entre el vértice y la derivada?`, R`En el vértice $f^{\prime}(x)=2ax+b=0$: la tangente es horizontal. De ahí sale $h=-\frac{b}{2a}$.`],
      ['¿Una función cuadrática puede tener inversa?', R`En todo $\mathbb{R}$ no, porque toma cada valor dos veces. Sí la tiene si se restringe a uno de los lados del vértice.`],
    ],
    fuentes: ['precalculo', 'stewart', 'mott'],
  };

  T.exponencial = {
    teoria: [
      { t: 'Función exponencial', p: R`En tiempos iguales se multiplica por el mismo factor. Con $k>0$ crece y con $k<0$ decae hacia cero sin llegar a él.`, ec: R`y(t)=y_0\,e^{kt}=y_0\,a^{t},\qquad a=e^{k}`, d: R`El cambio porcentual en cada unidad de tiempo es $100(e^k-1)$, que se parece a $100k$ solo si $k$ es pequeño.` },
      { t: 'El número e', p: R`Es el límite de $\left(1+\frac1n\right)^n$. Su exponencial es la única función, salvo un factor constante, que es igual a su derivada. Por eso $y^{\prime}=ky$ describe todo lo que cambia en proporción a lo que hay.`, ec: R`e=\lim_{n\to\infty}\left(1+\frac1n\right)^n\approx2{,}71828` },
      { t: 'Logaritmo', p: R`Es la inversa de la exponencial. Convierte productos en sumas y potencias en productos.`, ec: [R`y=\ln x\ \iff\ x=e^{y}`, R`\ln(ab)=\ln a+\ln b,\qquad \ln a^{r}=r\ln a`], d: R`Con $a$ y $b$ positivos. El cambio de base es $\log_b x=\frac{\ln x}{\ln b}$.` },
      { t: 'Semivida y duplicación', p: 'El tiempo en que la cantidad se reduce a la mitad, o se duplica, no depende de cuánto había al comienzo.', ec: R`T=\frac{\ln2}{|k|}\approx\frac{0{,}693}{|k|}` },
      { t: 'Escala logarítmica', p: R`El logaritmo de una exponencial es una recta. Al graficar $\ln y$ contra $t$, la pendiente es $k$: es la forma habitual de reconocer un proceso exponencial y de medir su constante.`, ec: R`\ln y=\ln y_0+k\,t` },
      { t: 'Procesos de primer orden en el agua', p: R`La oxidación de la materia orgánica y el consumo de cloro se modelan con una razón proporcional a la concentración.`, ec: R`\frac{dL}{dt}=-k_dL\ \Rightarrow\ L(t)=L_0\,e^{-k_dt}` },
    ],
    supuestos: [R`La constante $k$ no cambia durante el proceso. En la realidad depende de la temperatura y, en el cloro, también de las paredes de la tubería.`, 'Un crecimiento exponencial solo es válido por un tiempo: los recursos lo limitan. El módulo del crecimiento logístico incluye ese límite.', 'Los valores iniciales y las constantes de los ejemplos son ilustrativos.'],
    preguntas: [
      [R`Una población crece 2 % al año. ¿Se duplica en 50 años?`, R`Antes: en $\frac{\ln2}{\ln1{,}02}\approx35$ años, porque cada aumento se calcula sobre una población mayor.`],
      ['¿Cuántas semividas pasan hasta que queda menos del 1 %?', R`Siete, porque $\left(\frac12\right)^7\approx0{,}0078$. Con seis queda 1,6 %.`],
      [R`¿Por qué $\ln(a+b)$ no es $\ln a+\ln b$?`, R`Porque $\ln a+\ln b=\ln(ab)$. Con $a=b=1$: $\ln2\approx0{,}693$, pero $\ln1+\ln1=0$.`],
    ],
    fuentes: ['stewart', 'precalculo', 'rossman', 'chapra'],
  };

  T.trigonometrica = {
    teoria: [
      { t: 'Radianes y circunferencia unitaria', p: R`Un ángulo en radianes es la longitud del arco que abarca en una circunferencia de radio 1. El punto que corresponde al ángulo $\theta$ tiene coordenadas $(\cos\theta;\,\sen\theta)$.`, ec: [R`180^\circ=\pi\ \text{rad}`, R`\sen^2\theta+\cos^2\theta=1`] },
      { t: 'Modelo senoidal', p: R`$D$ es el valor medio, $A$ la amplitud, $T$ el periodo y $t_0$ un instante en que ocurre el máximo.`, ec: [R`y(t)=D+A\cos\left(\omega(t-t_0)\right),\qquad \omega=\frac{2\pi}{T}`, R`D=\frac{y_{\text{máx}}+y_{\text{mín}}}{2},\qquad A=\frac{y_{\text{máx}}-y_{\text{mín}}}{2}`] },
      { t: 'Ecuaciones trigonométricas', p: R`$\cos u=q$ tiene solución si $|q|\le1$. La calculadora da una sola, $\arccos q$; las demás salen por simetría y periodicidad.`, ec: R`\cos u=q\ \iff\ u=\pm\arccos q+2\pi n,\qquad n\in\mathbb{Z}` },
      { t: 'Tiempo por encima de un nivel', p: R`En cada periodo la curva está sobre el nivel $n$ durante el tiempo que separa sus dos cruces.`, ec: R`\Delta t=\frac{T}{\pi}\arccos\left(\frac{n-D}{A}\right)`, d: R`Con $|n-D|\le A$.` },
      { t: 'Razón de cambio', p: R`Es mayor al pasar por el valor medio y es cero en los máximos y los mínimos.`, ec: R`y^{\prime}(t)=-A\,\omega\sen\left(\omega(t-t_0)\right),\qquad |y^{\prime}|_{\text{máx}}=A\,\omega` },
      { t: 'Suma de senoidales del mismo periodo', p: 'El resultado es otra senoidal del mismo periodo. Sus amplitudes no se suman directamente, porque los máximos no coinciden.', ec: R`a\sen\omega t+b\cos\omega t=\sqrt{a^2+b^2}\;\sen(\omega t+\varphi)` },
    ],
    supuestos: ['Hay un solo componente periódico, con amplitud y periodo constantes.', 'Una marea real es la suma de varios componentes. Donde hay dos pleamares por día lunar, el tiempo entre una y otra es de unas 12 horas y 25 minutos.', 'Los niveles, los caudales y las temperaturas de los ejemplos son inventados.'],
    preguntas: [
      ['¿Por qué en cálculo se usan radianes y no grados?', R`Porque solo en radianes $\lim_{x\to0}\frac{\sen x}{x}=1$, y la derivada de $\sen x$ es $\cos x$ sin factores adicionales. En grados aparecería $\frac{\pi}{180}$.`],
      [R`¿Qué cambia si se escribe el modelo con seno en lugar de coseno?`, R`Solo el desfase: $\cos u=\sen\left(u+\frac\pi2\right)$. La amplitud y el periodo son los mismos.`],
      ['¿A qué hora sube más rápido la marea?', 'A mitad de camino entre la bajamar y la pleamar, cuando el nivel pasa por su valor medio.'],
    ],
    fuentes: ['precalculo', 'stewart', 'noaa'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

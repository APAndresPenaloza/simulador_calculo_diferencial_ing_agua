/* Fundamento teórico de tangente y normal, gráficas de las derivadas y derivación logarítmica. El formato está explicado en s1.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {}), R = CALC.crudo;

  T.tangente = {
    teoria: [
      { t: 'Recta tangente', p: R`Si $f$ es derivable en $a$, la tangente es la recta que pasa por $(a;\,f(a))$ con pendiente $f^{\prime}(a)$. Es la posición límite de las secantes que pasan por ese punto.`, ec: R`y=f(a)+f^{\prime}(a)\,(x-a)` },
      { t: 'Recta normal', p: R`Es la perpendicular a la tangente en el punto de contacto. El producto de las pendientes de dos rectas perpendiculares es $-1$.`, ec: R`y=f(a)-\frac{1}{f^{\prime}(a)}\,(x-a),\qquad f^{\prime}(a)\neq0`, d: R`Si $f^{\prime}(a)=0$, la tangente es horizontal y la normal es la recta vertical $x=a$.` },
      { t: 'Linealidad local', p: R`La separación entre la curva y la tangente disminuye más rápido que la distancia al punto. Por eso, al acercarse, la gráfica se confunde con la recta.`, ec: R`\lim_{x\to a}\frac{f(x)-\left[f(a)+f^{\prime}(a)(x-a)\right]}{x-a}=0` },
      { t: 'Cuándo no hay tangente', p: 'En un punto anguloso las pendientes laterales son distintas. En una discontinuidad ni siquiera hay continuidad, que es necesaria para derivar. Si el cociente incremental crece sin límite, la curva es continua pero su tangente es vertical y la derivada no existe.', ec: R`f(x)=\sqrt[3]{x}:\quad \lim_{h\to0}\frac{\sqrt[3]{h}}{h}=+\infty` },
      { t: 'Ángulo entre dos curvas', p: R`Es el ángulo que forman sus tangentes en el punto de corte. Si las pendientes son $m_1$ y $m_2$:`, ec: R`\tan\varphi=\left|\frac{m_2-m_1}{1+m_1m_2}\right|` },
    ],
    supuestos: ['En la escena los dos ejes tienen la misma escala. En la gráfica de abajo la escala vertical se ajusta sola, y por eso el ángulo recto no se dibuja en ella.', R`La derivabilidad se comprueba comparando las pendientes laterales con un incremento de $10^{-6}$.`],
    preguntas: [
      [R`¿La tangente a $y=x^3$ en el origen atraviesa la curva?`, R`Sí. La tangente es $y=0$, y la curva pasa de estar por debajo a estar por encima: el origen es un punto de inflexión.`],
      [R`¿Qué recta es tangente a $y=3x+2$ en cualquier punto?`, 'La misma recta. Para una función lineal, la linealización es exacta.'],
      ['¿Dónde se usa la normal en ingeniería?', 'En óptica, los ángulos de incidencia y reflexión se miden respecto a ella. En hidráulica, la presión del agua sobre una pared curva actúa en la dirección de la normal en cada punto.'],
    ],
    fuentes: ['stewart', 'thomas', 'larson'],
  };

  T.graficas = {
    teoria: [
      { t: 'La derivada como función', p: R`Al hacer corresponder a cada $x$ la pendiente de $f$ en ese punto se obtiene otra función, $f^{\prime}$. La altura de su gráfica es una pendiente, y sus unidades son las de $f$ entre las de $x$.`, ec: R`f^{\prime}(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}` },
      { t: 'Signo de la primera derivada', p: R`Es una consecuencia del teorema del valor medio: si $f^{\prime}$ es positiva en un intervalo, $f$ es creciente en él, y si es negativa, decreciente.`, ec: [R`f^{\prime}>0\ \Rightarrow\ f\ \text{ crece}`, R`f^{\prime}<0\ \Rightarrow\ f\ \text{ decrece}`] },
      { t: 'Signo de la segunda derivada', p: R`$f^{\prime\prime}$ es la pendiente de $f^{\prime}$. Si es positiva, las pendientes de $f$ aumentan y la gráfica es cóncava hacia arriba.`, ec: [R`f^{\prime\prime}>0\ \Rightarrow\ f\ \text{ cóncava hacia arriba}`, R`f^{\prime\prime}<0\ \Rightarrow\ f\ \text{ cóncava hacia abajo}`] },
      { t: 'Correspondencias', p: R`Un extremo relativo de $f$ en un punto derivable es un cero de $f^{\prime}$. Una inflexión de $f$ es un extremo de $f^{\prime}$ y un cambio de signo de $f^{\prime\prime}$. Un punto anguloso de $f$ es un salto de $f^{\prime}$.` },
      { t: 'Crecer cada vez más despacio', p: R`El signo de $f^{\prime}$ dice si la cantidad aumenta o disminuye, y su comparación con el de $f^{\prime\prime}$, si lo hace cada vez más rápido (signos iguales) o más despacio (signos contrarios). El nivel de un tanque que se acerca a su equilibrio tiene $h^{\prime}>0$ y $h^{\prime\prime}<0$.` },
    ],
    supuestos: ['Los ceros y los cambios de signo se buscan solo dentro de la ventana.', 'Las derivadas se calculan con reglas exactas y la búsqueda de sus ceros es numérica.'],
    preguntas: [
      [R`Si la gráfica de $f$ se sube 5 unidades, ¿cómo cambia la de $f^{\prime}$?`, R`No cambia: sumar una constante no modifica las pendientes. Por eso conocer $f^{\prime}$ determina a $f$ salvo una constante.`],
      [R`¿Cómo es la gráfica de $f^{\prime}$ si $f$ es una parábola? ¿Y si es una recta?`, 'Una recta en el primer caso y una recta horizontal en el segundo.'],
      [R`$f^{\prime}(2)=0$. ¿Tiene $f$ un extremo en 2?`, R`No necesariamente. Hace falta que $f^{\prime}$ cambie de signo: $f(x)=(x-2)^3$ cumple $f^{\prime}(2)=0$ y crece siempre.`],
    ],
    fuentes: ['stewart', 'larson', 'openstax'],
  };

  T.logaritmica = {
    teoria: [
      { t: 'El método', p: R`Se toma logaritmo natural en los dos lados, se simplifica con sus propiedades, se deriva de forma implícita y se multiplica por $y$.`, ec: R`\ln y=\ln f(x)\ \Rightarrow\ \frac{y^{\prime}}{y}=\frac{d}{dx}\ln f(x)\ \Rightarrow\ y^{\prime}=y\cdot\frac{d}{dx}\ln f(x)` },
      { t: 'Producto de potencias', p: 'Los productos se convierten en sumas y los exponentes, en factores. Evita usar varias veces las reglas del producto y del cociente.', ec: R`y=\frac{u^a\,v^b}{w^c}\ \Rightarrow\ \frac{y^{\prime}}{y}=a\,\frac{u^{\prime}}{u}+b\,\frac{v^{\prime}}{v}-c\,\frac{w^{\prime}}{w}` },
      { t: 'Base y exponente variables', p: R`En $u^v$ no se aplican la regla de la potencia, que supone el exponente constante, ni la de la exponencial, que supone la base constante. El resultado es la suma de las dos.`, ec: [R`y=u^{v}\ \Rightarrow\ y^{\prime}=u^{v}\left(v^{\prime}\ln u+v\,\frac{u^{\prime}}{u}\right)`, R`\frac{d}{dx}\,x^{x}=x^{x}\,(1+\ln x)`], d: R`Con $u>0$.` },
      { t: 'Razón de cambio relativa', p: R`$\frac{y^{\prime}}{y}$ es el cambio por unidad de $y$. Multiplicada por 100 da un porcentaje por unidad de $x$. En una exponencial es constante e igual a $k$.`, ec: R`y=y_0e^{kt}\ \Rightarrow\ \frac{y^{\prime}}{y}=k` },
      { t: 'Sensibilidad de una fórmula', p: R`En una fórmula con forma de producto de potencias, los exponentes dicen cuánto influye cada variable: 1 % de cambio en $u$ produce cerca de $a$ % de cambio en $y$. En la ecuación de Manning para un tubo lleno $Q$ es proporcional a $D^{8/3}$.`, ec: R`\frac{dy}{y}=a\,\frac{du}{u}+b\,\frac{dv}{v}-c\,\frac{dw}{w}` },
    ],
    supuestos: [R`Se trabaja donde los factores son positivos, para que el logaritmo exista. La fórmula de $y^{\prime}/y$ también vale con factores negativos si se usa $\ln|u|$.`, 'Los exponentes que se parecen a una fracción sencilla, como 1,6667, se leen como esa fracción.'],
    preguntas: [
      [R`¿Por qué $\left(e^{x}\right)^{\prime}=e^x$ es un caso particular de $\left(u^v\right)^{\prime}$?`, R`Con $u=e$ y $v=x$: $v^{\prime}\ln u=1$ y $u^{\prime}=0$. Queda $y^{\prime}=e^x$.`],
      ['El ancho de una sección aumenta 1 % y su profundidad disminuye 1 %. ¿Cambia el área de un rectángulo?', R`En primera aproximación no: $1-1=0$. El valor exacto es $1{,}01\cdot0{,}99=0{,}9999$, una disminución de 0,01 %.`],
      [R`¿Cuál es el valor mínimo de $x^x$ para $x>0$?`, R`$1+\ln x=0$ da $x=\frac1e$, y el mínimo es $e^{-1/e}\approx0{,}692$.`],
    ],
    fuentes: ['stewart', 'larson', 'thomas'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

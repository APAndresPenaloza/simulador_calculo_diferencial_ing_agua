/* Preguntas y problemas resueltos de tangente y normal, gráficas de las derivadas y derivación logarítmica. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('tangente', {
    quiz: [
      [R`¿Cuál es la recta tangente a $y=x^2$ en $x=3$?`, [R`$y=6x-9$`, R`$y=6x+9$`, R`$y=2x+3$`, R`$y=9x-18$`], R`La pendiente es $2\cdot3=6$ y pasa por $(3;9)$: $y=9+6(x-3)$.`],
      ['¿Qué relación hay entre las pendientes de la tangente y de la normal, si ninguna es cero?', ['Su producto es −1', 'Su suma es cero', 'Son iguales y de signo contrario', 'Son recíprocas y del mismo signo'], 'Son dos rectas perpendiculares.'],
      [R`En el punto $x=0$, la función $f(x)=|x|$`, ['es continua y no tiene recta tangente', 'tiene como tangente el eje x', 'tiene tangente vertical', 'no es continua'], R`Las pendientes laterales son $-1$ y $1$.`],
      ['Si se amplía mucho la gráfica alrededor de un punto donde la función es derivable, se ve', ['prácticamente una recta', 'una parábola', 'un punto anguloso', 'la misma curva con la misma forma'], 'Es la linealidad local, que es lo que expresa la derivada.'],
      [R`La tangente a una curva en $(2;5)$ es $y=3x-1$. ¿Cuánto vale $f^{\prime}(2)$?`, ['3', '5', '−1', '2'], 'La derivada en el punto es la pendiente de la tangente.'],
    ],
    resuelto: {
      q: R`El perfil de un talud sigue la curva $y=3e^{-0{,}4x}$, en metros. Halla la recta tangente y la recta normal en $x=1{,}5$ m, y la inclinación del talud en ese punto.`,
      pasos: [['Altura en el punto', '', R`y(1{,}5)=3e^{-0{,}6}\approx1{,}646\ \text{m}`], ['Derivar', '', R`y^{\prime}=-1{,}2\,e^{-0{,}4x}`], ['Pendiente', '', R`y^{\prime}(1{,}5)=-1{,}2\,e^{-0{,}6}\approx-0{,}6586`], ['Recta tangente', '', R`y=1{,}646-0{,}6586\,(x-1{,}5)=-0{,}6586x+2{,}634`], ['Recta normal', 'Su pendiente es el recíproco con el signo cambiado.', R`y=1{,}646+1{,}518\,(x-1{,}5)=1{,}518x-0{,}631`], ['Inclinación', '', R`\arctan(0{,}6586)\approx33{,}4^\circ`]],
      r: 'La tangente es y = −0,659x + 2,634, la normal es y = 1,518x − 0,631 y el talud tiene 33,4° de inclinación.',
    },
  });

  pon('graficas', {
    quiz: [
      [R`La gráfica de $f^{\prime}$ está por debajo del eje $x$ en $(1;4)$. ¿Qué se sabe de $f$ en ese intervalo?`, ['Es decreciente', 'Es negativa', 'Es cóncava hacia abajo', 'Tiene un mínimo'], R`$f^{\prime}<0$ indica que $f$ decrece. El signo de $f$ no se puede deducir.`],
      [R`$f^{\prime}$ tiene un máximo relativo en $x=2$. ¿Qué tiene $f$ en $x=2$?`, ['Un punto de inflexión', 'Un máximo relativo', 'Un cero', 'Una tangente horizontal'], R`La pendiente de $f$ deja de aumentar y empieza a disminuir: cambia la concavidad.`],
      [R`¿Cuál es la gráfica de la derivada de $f(x)=|x|$?`, [R`Dos semirrectas horizontales, a alturas $-1$ y $1$, sin valor en 0`, 'Una recta de pendiente 1', 'Una parábola', 'La misma gráfica'], R`La derivada vale $-1$ a la izquierda y $1$ a la derecha.`],
      ['El caudal de un río aumenta cada vez más rápido. ¿Qué signos tienen Q′ y Q″?', ['Los dos positivos', 'Los dos negativos', 'Q′ positiva y Q″ negativa', 'Q′ negativa y Q″ positiva'], R`Aumenta: $Q^{\prime}>0$. La razón también aumenta: $Q^{\prime\prime}>0$.`],
      [R`Dos funciones tienen la misma derivada en un intervalo. Entonces`, ['difieren en una constante', 'son iguales', 'se cortan en un punto', 'una es el doble de la otra'], 'Es una consecuencia del teorema del valor medio.'],
    ],
    resuelto: {
      q: R`Con las gráficas de sus derivadas, describe $f(x)=\frac{x^3}{3}-x^2-3x$.`,
      pasos: [['Primera derivada', '', R`f^{\prime}(x)=x^2-2x-3=(x+1)(x-3)`], ['Signo de f′', R`Es una parábola que abre hacia arriba, con ceros en $-1$ y $3$.`, R`f^{\prime}>0\ \text{ en }(-\infty;-1)\cup(3;+\infty),\qquad f^{\prime}<0\ \text{ en }(-1;3)`], ['Extremos', '', R`f(-1)=\tfrac53\ \text{(máximo)}\qquad f(3)=-9\ \text{(mínimo)}`], ['Segunda derivada', '', R`f^{\prime\prime}(x)=2x-2`], ['Inflexión', R`$f^{\prime\prime}$ cambia de negativa a positiva en 1, donde $f^{\prime}$ tiene su mínimo.`, R`f(1)=-\tfrac{11}{3}`]],
      r: R`Crece hasta $\left(-1;\frac53\right)$, decrece hasta $(3;-9)$ y vuelve a crecer. Es cóncava hacia abajo antes de $x=1$ y hacia arriba después.`,
    },
  });

  pon('logaritmica', {
    quiz: [
      [R`¿Cuál es la derivada de $x^{x}$?`, [R`$x^{x}(1+\ln x)$`, R`$x\cdot x^{x-1}$`, R`$x^{x}\ln x$`, R`$(1+\ln x)$`], R`$\ln y=x\ln x$ y $\frac{y^{\prime}}{y}=\ln x+1$.`],
      ['¿Para cuál función conviene la derivación logarítmica?', [R`$\frac{x^3\sqrt{x+1}}{(x^2+4)^5}$`, R`$x^3+\sqrt{x+1}-x^2$`, R`$\operatorname{sen}(x^2)$`, R`$5x^4-3x+1$`], 'El logaritmo simplifica productos, cocientes y potencias, pero no sumas.'],
      [R`Si $y=u^2v^3$, ¿a qué es igual $\frac{y^{\prime}}{y}$?`, [R`$\frac{2u^{\prime}}{u}+\frac{3v^{\prime}}{v}$`, R`$2u^{\prime}+3v^{\prime}$`, R`$\frac{u^{\prime}}{2u}+\frac{v^{\prime}}{3v}$`, R`$6u^{\prime}v^{\prime}$`], 'Cada exponente multiplica el cambio relativo de su base.'],
      [R`El caudal de un tubo lleno es proporcional a $D^{8/3}$. Si el diámetro aumenta 3 %, el caudal aumenta cerca de`, ['8 %', '3 %', '2,7 %', '24 %'], R`$\frac83\cdot3\,\%=8\,\%$.`],
      [R`¿Qué paso falta si se responde que la derivada de $x^x$ es $1+\ln x$?`, [R`Multiplicar por $y=x^x$`, 'Dividir entre x', 'Tomar logaritmo otra vez', 'Sumar una constante'], R`$1+\ln x$ es $\frac{y^{\prime}}{y}$, no $y^{\prime}$.`],
    ],
    resuelto: {
      q: R`Deriva $y=\frac{x^2\sqrt{x+1}}{(x^2+4)^3}$ y calcula $y^{\prime}(1)$.`,
      pasos: [['Tomar logaritmo', '', R`\ln y=2\ln x+\tfrac12\ln(x+1)-3\ln(x^2+4)`], ['Derivar', '', R`\frac{y^{\prime}}{y}=\frac{2}{x}+\frac{1}{2(x+1)}-\frac{6x}{x^2+4}`], ['Despejar', '', R`y^{\prime}=\frac{x^2\sqrt{x+1}}{(x^2+4)^3}\left(\frac{2}{x}+\frac{1}{2(x+1)}-\frac{6x}{x^2+4}\right)`], ['Evaluar en 1', '', R`y(1)=\frac{\sqrt2}{125}\approx0{,}01131\qquad \frac{y^{\prime}(1)}{y(1)}=2+0{,}25-1{,}2=1{,}05`], ['Multiplicar', '', R`y^{\prime}(1)=0{,}01131\cdot1{,}05\approx0{,}01188`]],
      r: 'y′(1) ≈ 0,0119: en ese punto la función crece 105 % por unidad de x.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

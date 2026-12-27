/* Fundamento teórico del seguimiento 1 (unidades 1 y 2). Las fórmulas van en LaTeX entre $…$ y las muestra js/tex.js.
   Cada módulo: teoria [{ t título, p texto, ec fórmula o lista, d aclaración }], supuestos, preguntas [[pregunta, respuesta]] y fuentes (claves de js/biblio.js). */
(function (G) {
  'use strict';
  const CALC = G.CALC, T = (CALC.TEORIA = CALC.TEORIA || {});
  /** Texto con LaTeX sin duplicar las barras; \sen se escribe como operador. */
  const R = (CALC.crudo = (s, ...v) => String.raw(s, ...v).replace(/\\sen(?![a-zA-Z])/g, '\\operatorname{sen}'));

  T.desigualdades = {
    teoria: [
      { t: 'Orden en los números reales', p: R`La relación $<$ es compatible con las operaciones de $\mathbb{R}$: sumar una misma cantidad conserva la desigualdad, multiplicar por un número positivo también, y multiplicar por uno negativo la invierte.`, ec: [R`a<b\ \Rightarrow\ a+c<b+c`, R`a<b,\ c<0\ \Rightarrow\ ac>bc`] },
      { t: 'Intervalos y conjunto solución', p: R`Resolver una desigualdad es describir el conjunto de todos los reales que la cumplen. Un extremo incluido se escribe con corchete y uno excluido, con paréntesis. El infinito no es un número real, por eso siempre lleva paréntesis.`, ec: R`[a;\,b)=\{x\in\mathbb{R}:\ a\le x<b\}` },
      { t: 'Valor absoluto como distancia', p: R`$|x-c|$ es la distancia entre $x$ y $c$ en la recta. Exigir que no pase de $r$ da un intervalo centrado en $c$; exigir que sea al menos $r$ da dos semirrectas.`, ec: [R`|x-c|\le r\ \iff\ c-r\le x\le c+r`, R`|x-c|\ge r\ \iff\ x\le c-r\ \text{ o }\ x\ge c+r`], d: R`Con $r>0$. La desigualdad triangular, $|a+b|\le|a|+|b|$, permite acotar errores que se suman.` },
      { t: 'Signo de polinomios y cocientes', p: R`Un polinomio es continuo y solo puede cambiar de signo en una raíz; un cociente de polinomios, en una raíz del numerador o del denominador. Se ordenan esos puntos críticos, se determina el signo en cada intervalo con un valor de prueba y se eligen los intervalos que cumplen.`, ec: R`\frac{x-p}{x-q}\le 0\ \iff\ p\le x<q \qquad (p<q)`, d: R`El extremo $q$ se excluye porque anula el denominador.` },
      { t: 'Especificaciones y tolerancias', p: R`Una especificación como $26\pm3$ °C es la desigualdad $|T-26|\le3$. Si la variable que se controla es otra, la especificación se traslada resolviendo la desigualdad respecto a ella: el rango de presiones admisibles en un punto fija el rango de niveles del tanque.`, ec: R`P_{1}\le\rho g h\le P_{2}\ \iff\ \frac{P_{1}}{\rho g}\le h\le\frac{P_{2}}{\rho g}` },
    ],
    supuestos: [
      'Las expresiones del módulo son lineales, cuadráticas factorizadas o cocientes de factores lineales, con coeficientes exactos.',
      'Los contextos (temperatura, nivel, presión, trazador) son ejemplos con valores inventados, no especificaciones de un sistema real.',
      'La gráfica muestra un tramo finito: cuando la solución es una semirrecta, continúa fuera de la ventana.',
    ],
    preguntas: [
      [R`¿Por qué no es válido multiplicar los dos lados de $\frac{x+2}{x-1}\ge4$ por $x-1$?`, R`Porque el signo de $x-1$ depende de $x$: para $x<1$ la desigualdad se invertiría. Se pasa todo a un lado y se estudia el signo del cociente. La solución es $(1;\,2]$.`],
      [R`¿Qué condición debe cumplir $r$ para que $|x-c|<r$ tenga solución? ¿Y para $|x-c|>r$?`, R`La primera exige $r>0$; si no, el conjunto es vacío, porque una distancia no es negativa. La segunda tiene solución para cualquier $r$, y si $r<0$ la cumplen todos los reales.`],
      ['Un sensor de nivel tiene un error de ±2 cm y el nivel debe estar entre 1,50 m y 3,00 m. ¿Qué lecturas garantizan el cumplimiento?', 'Las que están entre 1,52 m y 2,98 m. El error del sensor reduce por los dos lados el rango de lecturas seguras.'],
    ],
    fuentes: ['precalculo', 'stewart', 'spivak'],
  };

  T.funciones = {
    teoria: [
      { t: 'Función, dominio y rango', p: R`Una función $f:D\to\mathbb{R}$ asigna a cada $x\in D$ un único número $f(x)$. Si solo se da la fórmula, el dominio es el mayor conjunto de reales donde tiene sentido: se excluyen los ceros de un denominador, los radicandos negativos de raíces de índice par y los argumentos no positivos de un logaritmo.`, ec: R`\operatorname{Ran}f=\{f(x):\ x\in D\}` },
      { t: 'Transformaciones de la gráfica', p: R`Si $(u;\,v)$ está en la gráfica de $g$, el punto que le corresponde en la de $f$ tiene abscisa $h+u/b$ y ordenada $k+av$. Por eso los cambios internos actúan en sentido contrario al que sugiere su signo.`, ec: [R`f(x)=a\,g\big(b(x-h)\big)+k`, R`(u;\,v)\ \longmapsto\ \left(h+\frac{u}{b};\ k+a\,v\right)`], d: R`En vertical, $|a|>1$ dilata y $|a|<1$ comprime; en horizontal, $|b|>1$ comprime y $|b|<1$ dilata. Un signo negativo refleja.` },
      { t: 'Dominio y rango de la transformada', p: R`Los parámetros internos cambian el dominio y los externos, el rango. Si el rango de $g$ es $[m;\,M]$:`, ec: R`\operatorname{Ran}f=\begin{cases}[am+k;\ aM+k] & \text{si } a>0\\ [aM+k;\ am+k] & \text{si } a<0\end{cases}` },
      { t: 'Simetría', p: R`Una función es par si su gráfica es simétrica respecto al eje $y$, e impar si lo es respecto al origen. $x^2$, $|x|$ y $\cos x$ son pares; $x^3$, $1/x$ y $\sen x$ son impares.`, ec: R`f(-x)=f(x)\ \text{ (par)},\qquad f(-x)=-f(x)\ \text{ (impar)}` },
      { t: 'Función sinusoidal', p: R`Al transformar $\sen x$, $|a|$ es la amplitud, $k$ la línea media y $b$ fija el periodo. Así se modelan fenómenos periódicos, como el nivel del agua en un estuario por efecto de la marea.`, ec: R`f(x)=a\,\sen\big(b(x-h)\big)+k,\qquad T=\frac{2\pi}{|b|}` },
    ],
    supuestos: [
      R`Las transformaciones se aplican en el orden de la fórmula: primero $b$ y $h$ en horizontal, y después $a$ y $k$ en vertical. En otro orden la gráfica puede ser distinta.`,
      'La gráfica se muestra entre −7 y 7; el dominio y el rango que se informan son los de la función completa.',
      R`Con $a=0$ o $b=0$ la función sería constante, y el módulo no lo admite.`,
    ],
    preguntas: [
      [R`¿Tienen la misma gráfica $2x^2$ y $(\sqrt2\,x)^2$? ¿Qué muestra eso sobre $a$ y $b$?`, R`Sí, porque $(\sqrt2\,x)^2=2x^2$. En las funciones potencia una compresión horizontal equivale a una dilatación vertical, así que la gráfica no determina $a$ y $b$ de forma única.`],
      [R`¿Qué transformaciones llevan de $\sqrt x$ a $\sqrt{2x-6}$?`, R`Se reescribe como $\sqrt{2(x-3)}$: compresión horizontal de factor 1/2 y traslación de 3 hacia la derecha. Si se traslada primero, la traslación debe ser de 6.`],
      ['¿Una función distinta de cero puede ser par e impar a la vez?', R`No. Si $f(-x)=f(x)$ y también $f(-x)=-f(x)$, entonces $2f(x)=0$ para todo $x$, y la función es la constante cero.`],
    ],
    fuentes: ['precalculo', 'stewart', 'larson'],
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* Seguimiento 3: preguntas de teoría, problemas resueltos y experimentos de las unidades 5 y 6. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('implicita', {
    quiz: [
      [R`Al derivar $y^3$ respecto a $x$, con $y$ función de $x$, se obtiene`, [R`$3y^2\,y^{\prime}$`, R`$3y^2$`, R`$3x^2\,y^{\prime}$`, R`$3(y^{\prime})^2$`], R`Es la regla de la cadena: la función interna es $y(x)$ y su derivada es $y^{\prime}$.`],
      [R`¿Cuál es la derivada de $xy$ respecto a $x$?`, [R`$y+x\,y^{\prime}$`, R`$y^{\prime}$`, R`$x\,y^{\prime}$`, R`$1+y^{\prime}$`], R`Es un producto de dos funciones de $x$.`],
      [R`Para $x^2+y^2=25$, ¿cuánto vale $y^{\prime}$ en $(3;4)$?`, [R`$-\frac{3}{4}$`, R`$\frac{3}{4}$`, R`$-\frac{4}{3}$`, R`$\frac{4}{3}$`], R`$2x+2yy^{\prime}=0$ da $y^{\prime}=-\frac{x}{y}$. La tangente es perpendicular al radio, cuya pendiente es $\frac{4}{3}$.`],
      ['¿Cuándo tiene tangente vertical una curva dada en forma implícita?', [R`Cuando se anula el factor que multiplica a $y^{\prime}$ y no el otro término`, R`Cuando $y^{\prime}=0$`, 'Cuando la curva corta el eje x', R`Cuando $x=0$`], R`Si $F_x+F_y\,y^{\prime}=0$, la pendiente $-\frac{F_x}{F_y}$ no existe cuando $F_y=0$ y $F_x\ne 0$.`],
      ['¿Qué ventaja tiene la derivación implícita?', ['Permite hallar la pendiente sin despejar y', 'Da una derivada que no depende de y', 'Evita usar la regla de la cadena', 'Solo sirve cuando y se puede despejar'], 'Muchas curvas no se pueden escribir como una sola función de x. A cambio, la derivada suele depender de x y de y.'],
    ],
    resuelto: {
      q: R`La sección de un ducto es la elipse $\frac{x^2}{9}+\frac{y^2}{4}=1$, en metros. Halla la recta tangente a la pared en el punto $(1{,}8;1{,}6)$.`,
      pasos: [['Comprobar el punto', '', R`\frac{1{,}8^2}{9}+\frac{1{,}6^2}{4}=0{,}36+0{,}64=1`], ['Derivar los dos lados', 'El término con y lleva y′.', R`\frac{2x}{9}+\frac{2y}{4}\,y^{\prime}=0`], ['Despejar', '', R`y^{\prime}=-\frac{4x}{9y}`], ['Pendiente en el punto', '', R`y^{\prime}=-\frac{4\cdot 1{,}8}{9\cdot 1{,}6}=-0{,}5`], ['Recta', '', R`y-1{,}6=-0{,}5(x-1{,}8)\ \Rightarrow\ y=-0{,}5x+2{,}5`]],
      r: 'La tangente es y = −0,5x + 2,5.',
    },
  });

  pon('razones', {
    quiz: [
      ['¿En qué momento se reemplazan los valores del instante?', ['Después de derivar la relación respecto al tiempo', 'Antes de derivar, para simplificar', 'Al dibujar la figura', 'Es indiferente: el resultado no cambia'], 'Si se reemplazan antes, las cantidades que cambian se tratan como constantes y su derivada se anula.'],
      [R`Un cilindro vertical de radio fijo $r$ se llena. ¿Qué relación hay entre $\frac{dV}{dt}$ y $\frac{dh}{dt}$?`, [R`$\frac{dV}{dt}=\pi r^2\frac{dh}{dt}$`, R`$\frac{dV}{dt}=2\pi r h\frac{dh}{dt}$`, R`$\frac{dV}{dt}=\pi r^2h$`, R`$\frac{dV}{dt}=2\pi r\frac{dh}{dt}$`], R`$V=\pi r^2h$ y $r$ no cambia. El factor es el área del espejo de agua.`],
      ['Un cono con la punta hacia abajo se llena con caudal constante. La velocidad del nivel', ['disminuye a medida que sube', 'es constante', 'aumenta a medida que sube', 'depende solo de la altura del cono'], R`$\frac{dh}{dt}=\frac{Q}{A(h)}$ y el espejo de agua es cada vez más grande.`],
      [R`En un cono de radio $R$ y altura $H$, ¿qué relación permite dejar el volumen en función del nivel?`, [R`$\frac{r}{h}=\frac{R}{H}$`, R`$r^2+h^2=R^2+H^2$`, R`$r\,h=R\,H$`, R`$r+h=R+H$`], 'Los triángulos del agua y del cono son semejantes.'],
      [R`Una escalera de 5 m resbala. Cuando el pie está a 3 m de la pared y se aleja a 0,4 m/s, ¿a qué velocidad baja el extremo superior?`, ['0,3 m/s', '0,4 m/s', '0,53 m/s', '0,24 m/s'], R`$x\,x^{\prime}+y\,y^{\prime}=0$ con $y=4$: $y^{\prime}=-\frac{3\cdot 0{,}4}{4}=-0{,}3$ m/s.`],
    ],
    resuelto: {
      q: 'A un tanque cónico con la punta hacia abajo, de 1,5 m de radio en la boca y 3 m de altura, entran 12 L/s. ¿A qué velocidad sube el nivel cuando el agua tiene 1,2 m de profundidad?',
      pasos: [['Relación entre las cantidades', '', R`V=\frac{\pi}{3}r^2h`], ['Dejar una sola variable', 'Por semejanza, r/h = 1,5/3.', R`r=\frac{h}{2}\ \Rightarrow\ V=\frac{\pi}{12}h^3`], ['Derivar respecto al tiempo', '', R`\frac{dV}{dt}=\frac{\pi}{4}h^2\,\frac{dh}{dt}`], ['Reemplazar los valores del instante', 'El caudal pasa a metros cúbicos por segundo.', R`0{,}012=\frac{\pi}{4}(1{,}2)^2\,\frac{dh}{dt}`], ['Despejar', '', R`\frac{dh}{dt}=\frac{4\cdot 0{,}012}{\pi\cdot 1{,}44}\approx 0{,}0106\ \text{m/s}`]],
      r: 'El nivel sube 1,06 cm por segundo.',
    },
    practica: {
      titulo: 'Un cono que se llena: ¿se cumple dh/dt = Q/A(h)?', objetivo: 'Llenar un recipiente cónico con caudal constante, medir el nivel y comparar la velocidad medida con la que predice la derivada.',
      materiales: ['Un embudo grande con la punta sellada, o un cono de acetato', 'Regla', 'Cronómetro', 'Vaso graduado y llave con caudal bajo'],
      pasos: ['Mide el diámetro de la boca y la altura del cono, en centímetros.', 'Mide el caudal: cuánto tarda en llenarse un volumen conocido.', 'Llena el cono y anota el nivel cada pocos segundos.', 'Escribe los datos. La hoja calcula el nivel que predice el modelo y lo compara con el medido.'],
      calculo: { titulo: 'Tus datos', campos: [['D', 'Diámetro de la boca', 'cm', 16], ['H', 'Altura del cono', 'cm', 14], ['Q', 'Caudal', 'mL/s', 12]], tabla: { cols: [['Tiempo', 's'], ['Nivel', 'cm']], filas: [[5, 5.6], [10, 7.1], [20, 8.7], [30, 10.2], [40, 11.1], [50, 12.1], [60, 12.7]], min: 3 }, formula: R`V=\frac{\pi}{3}\left(\frac{D}{2H}\right)^{2}h^3=Q\,t\ \Rightarrow\ h(t)=\sqrt[3]{\frac{12\,H^2Q\,t}{\pi D^2}}`,
        f({ d, D, H, Q }) { if (!(D > 0 && H > 0 && Q > 0)) throw new Error('El diámetro, la altura y el caudal deben ser mayores que cero.'); const N = CALC.motor.N, h = (t) => Math.cbrt((12 * H * H * Q * t) / (Math.PI * D * D)), A = (y) => Math.PI * ((D * y) / (2 * H)) ** 2, e = d.map(([t, y]) => Math.abs(y - h(t))), m = d[Math.floor(d.length / 2)]; return [['Tiempo de llenado previsto', N((Math.PI * D * D * H) / (12 * Q)), 's'], ['Mayor diferencia entre medido y previsto', N(Math.max(...e)), 'cm'], [`Velocidad del nivel en h = ${N(m[1])} cm`, N(Q / A(m[1])), 'cm/s', { nota: 'dh/dt = Q ÷ A(h)' }], [`Área del espejo en h = ${N(m[1])} cm`, N(A(m[1])), 'cm²']]; },
        grafica({ d, D, H, Q }) { const h = (t) => Math.cbrt((12 * H * H * Q * t) / (Math.PI * D * D)), b = Math.max(...d.map((q) => q[0])), pt = [...Array(81)].map((_, i) => [(b * i) / 80, Math.min(H, h((b * i) / 80))]); return { titulo: 'Nivel medido y previsto', ejeX: { et: 'Tiempo, s', min: 0, max: b }, ejeY: { et: 'Nivel, cm', min: 0, max: Math.max(H, ...d.map((q) => q[1])) }, series: [{ nombre: 'Previsto', color: 1, puntos: pt }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: ['¿Dónde es mayor la diferencia: al comienzo o al final? Propón una causa.', R`Demuestra que $\frac{dV}{dh}$ es el área del espejo de agua, para cualquier recipiente.`], errores: ['Medir el nivel por la pared inclinada y no en vertical.', 'Abrir más la llave a mitad del llenado.'], fuentes: ['stewart'],
    },
  });

  pon('superior', {
    quiz: [
      [R`Si $s(t)$ es la posición, ¿qué representa $s^{\prime\prime}(t)$?`, ['La aceleración', 'La velocidad', 'La distancia recorrida', 'La rapidez promedio'], 'Es la razón de cambio de la velocidad.'],
      ['Un cuerpo aumenta su rapidez cuando', ['la velocidad y la aceleración tienen el mismo signo', 'la aceleración es positiva', 'la velocidad es positiva', 'la aceleración es distinta de cero'], 'Con velocidad negativa y aceleración negativa la rapidez, que es |v|, también aumenta.'],
      [R`Si $v(t)=t^2-4t+3$, ¿cuándo cambia de sentido el movimiento?`, ['En t = 1 y t = 3', 'En t = 2', 'Solo en t = 3', 'Nunca'], R`$v=(t-1)(t-3)$ cambia de signo en los dos ceros. En $t=2$ se anula la aceleración, no la velocidad.`],
      ['El nivel de un río sube cada vez más despacio. ¿Qué signos tienen sus derivadas?', [R`$h^{\prime}>0$ y $h^{\prime\prime}<0$`, R`$h^{\prime}<0$ y $h^{\prime\prime}>0$`, R`$h^{\prime}>0$ y $h^{\prime\prime}>0$`, R`$h^{\prime}<0$ y $h^{\prime\prime}<0$`], 'Sube, así que la primera derivada es positiva; y esa razón disminuye, así que la segunda es negativa.'],
      [R`¿Cuál es la tercera derivada de $x^4$?`, [R`$24x$`, R`$12x^2$`, R`$4x$`, '24'], R`$4x^3$, $12x^2$, $24x$.`],
    ],
    resuelto: {
      q: R`El nivel de un tanque respecto a su marca de operación es $h(t)=t^3-6t^2+9t$ centímetros, con $t$ en horas y $0\le t\le 4$. Halla cuándo cambia de sentido, el desplazamiento y la distancia total recorrida por el nivel.`,
      pasos: [['Velocidad', '', R`h^{\prime}(t)=3t^2-12t+9=3(t-1)(t-3)`], ['Cambios de sentido', 'La velocidad cambia de signo en sus ceros.', R`t=1\ \text{h}\qquad t=3\ \text{h}`], ['Posiciones', '', R`h(0)=0\qquad h(1)=4\qquad h(3)=0\qquad h(4)=4`], ['Desplazamiento', 'Solo cuentan los extremos.', R`h(4)-h(0)=4\ \text{cm}`], ['Distancia', 'Se suman los tramos: sube 4, baja 4 y sube 4.', R`|4-0|+|0-4|+|4-0|=12\ \text{cm}`]],
      r: 'El nivel cambia de sentido a la hora 1 y a la hora 3. Se desplaza 4 cm y recorre 12 cm.',
    },
  });

  pon('extremos', {
    quiz: [
      ['¿Qué es un punto crítico?', ['Un punto del dominio donde la derivada es cero o no existe', 'Un punto donde la función vale cero', 'Un punto donde hay un máximo o un mínimo', 'Un punto donde la segunda derivada es cero'], 'Todo extremo relativo interior está en un punto crítico, pero no todo punto crítico es un extremo.'],
      [R`En $x=c$ se tiene $f^{\prime}(c)=0$ y $f^{\prime\prime}(c)=5$. Entonces hay`, ['un mínimo relativo', 'un máximo relativo', 'un punto de inflexión', 'no se puede decidir'], 'Segunda derivada positiva: la gráfica es cóncava hacia arriba cerca de c.'],
      [R`$f(x)=x^3$ cumple $f^{\prime}(0)=0$. ¿Qué hay en 0?`, ['Una inflexión con tangente horizontal, sin extremo', 'Un mínimo relativo', 'Un máximo relativo', 'Una discontinuidad'], R`$f^{\prime}(x)=3x^2$ es positiva a los dos lados: la función crece antes y después.`],
      ['Para hallar los extremos absolutos de una función continua en [a, b] se comparan', ['los valores en los puntos críticos interiores y en los extremos a y b', 'solo los valores en los puntos críticos', 'solo los valores en a y en b', 'los valores de la derivada en los puntos críticos'], 'El teorema de Weierstrass asegura que existen; pueden estar en la frontera.'],
      ['¿Qué ocurre en un punto de inflexión?', ['Cambia la concavidad de la gráfica', 'La derivada cambia de signo', 'La función cambia de signo', 'La tangente es siempre horizontal'], R`No basta que $f^{\prime\prime}(c)=0$: debe cambiar de signo. En $x^4$, $f^{\prime\prime}(0)=0$ y no hay inflexión.`],
    ],
    resuelto: {
      q: R`El nivel de un embalse durante cinco días es $h(t)=t^3-6t^2+9t+10$ metros, con $t$ en días. Halla los niveles máximo y mínimo.`,
      pasos: [['Derivar', '', R`h^{\prime}(t)=3t^2-12t+9=3(t-1)(t-3)`], ['Puntos críticos', 'Los dos están en el intervalo.', R`t=1\qquad t=3`], ['Evaluar en críticos y extremos', '', R`h(0)=10\qquad h(1)=14\qquad h(3)=10\qquad h(5)=30`], ['Comparar', 'El máximo relativo de t = 1 no es el mayor valor: el absoluto está en la frontera.', '']],
      r: 'El nivel máximo es 30 m, el día 5. El mínimo es 10 m, al comienzo y el día 3.',
    },
  });

  pon('estudio', {
    quiz: [
      ['¿Cuál es el primer paso al estudiar una función?', ['Determinar su dominio', 'Hallar sus máximos', 'Calcular la segunda derivada', 'Evaluar en cero'], 'El dominio dice dónde buscar cortes, asíntotas y puntos críticos.'],
      [R`Si $f^{\prime}<0$ y $f^{\prime\prime}>0$ en un intervalo, la gráfica`, ['decrece cada vez más despacio', 'decrece cada vez más rápido', 'crece cada vez más despacio', 'crece cada vez más rápido'], 'La pendiente es negativa y aumenta, es decir, se acerca a cero.'],
      [R`$f(x)=\frac{x^2}{x-1}$ tiene como asíntota oblicua`, [R`$y=x+1$`, R`$y=x$`, R`$y=x-1$`, 'ninguna'], R`Al dividir, $\frac{x^2}{x-1}=x+1+\frac{1}{x-1}$, y el último término tiende a 0.`],
      [R`¿Qué simetría tiene $f(x)=x^4-3x^2$?`, ['Es par: simétrica respecto al eje y', 'Es impar: simétrica respecto al origen', 'Es simétrica respecto al eje x', 'No tiene simetría'], R`$f(-x)=f(x)$, porque solo tiene potencias pares.`],
      [R`En un candidato a inflexión, $f^{\prime\prime}$ vale cero. ¿Qué falta comprobar?`, [R`Que $f^{\prime\prime}$ cambie de signo`, R`Que $f^{\prime}$ también valga cero`, R`Que $f$ valga cero`, R`Que $f^{\prime\prime\prime}$ no exista`], 'Sin cambio de signo la concavidad es la misma a los dos lados.'],
    ],
    resuelto: {
      q: R`Estudia $f(x)=\frac{x^2}{x-1}$: dominio, asíntotas, extremos y concavidad.`,
      pasos: [['Dominio y cortes', 'No está definida en 1. Corta los ejes solo en el origen.', R`D=\mathbb{R}\setminus\{1\}`], ['Asíntotas', 'Vertical en x = 1. Al dividir se obtiene la oblicua.', R`f(x)=x+1+\frac{1}{x-1}\ \Rightarrow\ y=x+1`], ['Primera derivada', '', R`f^{\prime}(x)=\frac{x(x-2)}{(x-1)^2}`], ['Extremos', 'La derivada pasa de positiva a negativa en 0 y de negativa a positiva en 2.', R`f(0)=0\ \text{(máximo)}\qquad f(2)=4\ \text{(mínimo)}`], ['Segunda derivada', 'Nunca se anula: no hay inflexión.', R`f^{\prime\prime}(x)=\frac{2}{(x-1)^3}`]],
      r: 'Tiene un máximo relativo en (0; 0) y un mínimo relativo en (2; 4). Es cóncava hacia abajo si x < 1 y hacia arriba si x > 1. El mínimo relativo es mayor que el máximo relativo: están en ramas distintas.',
    },
  });

  pon('optimizacion', {
    quiz: [
      ['¿Qué es la función objetivo?', ['La cantidad que se quiere hacer máxima o mínima', 'La ecuación que relaciona las variables', 'La derivada igualada a cero', 'El dominio de la variable'], 'La ecuación que relaciona las variables es la restricción, y sirve para dejar la función objetivo con una sola.'],
      ['¿Para qué se usa la restricción?', ['Para escribir la función objetivo con una sola variable', 'Para comprobar si el punto crítico es un máximo', 'Para hallar las unidades de la respuesta', 'Para calcular la segunda derivada'], 'Con dos variables no se puede derivar como en este curso. Se despeja una y se reemplaza.'],
      [R`Con $\frac{dA}{dx}=0$ se obtiene $x=5$. ¿Qué falta para afirmar que hay un mínimo?`, ['Comprobar el signo de la segunda derivada o comparar con la frontera', 'Nada: la derivada nula siempre es un mínimo', 'Que x sea positivo', 'Que A(5) sea positivo'], 'Una derivada nula también aparece en máximos y en inflexiones.'],
      ['Un tanque cilíndrico cerrado gasta la menor cantidad de lámina, para un volumen fijo, cuando', ['la altura es igual al diámetro', 'la altura es igual al radio', 'la altura es el doble del diámetro', 'el radio es el doble de la altura'], R`De $S^{\prime}(r)=4\pi r-\frac{2V}{r^2}=0$ sale $V=2\pi r^3$, y entonces $h=2r$.`],
      ['¿Por qué se revisa el dominio de la variable?', ['Porque un punto crítico puede no tener sentido físico o el óptimo puede estar en la frontera', 'Porque la derivada solo existe para valores positivos', 'Porque la restricción siempre es una desigualdad', 'Porque la función objetivo debe ser continua en todos los reales'], 'Por ejemplo, al recortar esquinas de una lámina el corte no puede superar la mitad del lado menor.'],
    ],
    resuelto: {
      q: 'Se construirá un tanque sin tapa, de base cuadrada, para 32 m³. ¿Qué dimensiones gastan la menor cantidad de lámina?',
      pasos: [['Restricción', 'Lado de la base x, altura h.', R`x^2h=32\ \Rightarrow\ h=\frac{32}{x^2}`], ['Función objetivo', 'La base y cuatro paredes.', R`S=x^2+4xh=x^2+\frac{128}{x}`], ['Derivar e igualar a cero', '', R`S^{\prime}(x)=2x-\frac{128}{x^2}=0\ \Rightarrow\ x^3=64\ \Rightarrow\ x=4`], ['Comprobar', 'Es positiva para todo x > 0: el mínimo es absoluto.', R`S^{\prime\prime}(x)=2+\frac{256}{x^3}>0`], ['Dimensiones', '', R`h=\frac{32}{16}=2\qquad S=16+32=48`]],
      r: 'Base de 4 m por 4 m y altura de 2 m, con 48 m² de lámina. Sin tapa, la altura óptima es la mitad del lado.',
    },
    practica: {
      titulo: 'La bandeja de mayor volumen con una hoja', objetivo: 'Construir bandejas con distintos cortes en las esquinas de una hoja, medir su volumen y comparar el mejor corte con el que da la derivada.',
      materiales: ['Varias hojas iguales de cartulina', 'Regla, lápiz, tijeras y cinta', 'Arroz, lentejas o arena seca', 'Vaso medidor'], cuidado: ['Usa las tijeras sobre la mesa y lejos de los dedos.'],
      pasos: ['Mide el largo y el ancho de la hoja, en centímetros.', 'Corta cuadrados iguales en las cuatro esquinas, dobla los bordes y pega: queda una bandeja sin tapa.', 'Llénala a ras con arroz y mide el volumen con el vaso.', 'Repite con otros cortes: por ejemplo 2, 3, 4, 5 y 6 cm.', 'Escribe los datos y compara con la curva teórica.'],
      calculo: { titulo: 'Tus datos', campos: [['L', 'Largo de la hoja', 'cm', 27.9], ['B', 'Ancho de la hoja', 'cm', 21.6]], tabla: { cols: [['Corte', 'cm'], ['Volumen', 'mL']], filas: [[2, 820], [3, 1010], [4, 1060], [5, 1020], [6, 880]], min: 3 }, formula: R`V(x)=x(L-2x)(B-2x)\qquad V^{\prime}(x)=12x^2-4(L+B)x+LB=0`,
        f({ d, L, B }) { if (!(L > 0 && B > 0)) throw new Error('El largo y el ancho deben ser mayores que cero.'); const N = CALC.motor.N, V = (x) => x * (L - 2 * x) * (B - 2 * x), x = (L + B - Math.sqrt(L * L - L * B + B * B)) / 6, m = d.reduce((s, q) => (q[1] > s[1] ? q : s)); return [['Corte óptimo según la derivada', N(x), 'cm'], ['Volumen máximo teórico', N(V(x)), 'cm³'], ['Tu mejor corte', N(m[0]), 'cm'], ['Tu mayor volumen', N(m[1]), 'mL', { nota: `${N((100 * m[1]) / V(x), 3)} % del máximo teórico` }]]; },
        grafica({ d, L, B }) { const V = (x) => x * (L - 2 * x) * (B - 2 * x), b = Math.min(L, B) / 2, pt = [...Array(81)].map((_, i) => [(b * i) / 80, V((b * i) / 80)]), x = (L + B - Math.sqrt(L * L - L * B + B * B)) / 6; return { titulo: 'Volumen según el corte', ejeX: { et: 'Corte, cm', min: 0, max: b }, ejeY: { et: 'Volumen, cm³', min: 0, max: Math.max(V(x), ...d.map((q) => q[1])) * 1.1 }, series: [{ nombre: 'Teórico', color: 1, puntos: pt }], puntos: [...d.map(([a, c]) => ({ x: a, y: c, fijo: true })), { x, y: V(x) }] }; } },
      analisis: ['Cerca del óptimo, un error de 2 mm en el corte casi no cambia el volumen. ¿Por qué? Relaciónalo con la derivada.', 'La otra solución de la ecuación cuadrática no sirve. ¿Qué significa en la hoja?'], errores: ['Llenar con copete en lugar de enrasar.', 'Cortar cuadrados de distinto tamaño.'], fuentes: ['stewart'],
    },
  });

  pon('canal', {
    quiz: [
      ['¿Qué es el perímetro mojado?', ['La longitud de la pared y el fondo en contacto con el agua', 'La longitud total del borde de la sección, incluida la superficie libre', 'El ancho de la superficie libre', 'El área de la sección ocupada por el agua'], 'La superficie libre no cuenta, porque ahí el agua casi no encuentra fricción.'],
      ['Con área, pendiente y rugosidad fijas, el caudal de Manning es máximo cuando', ['el perímetro mojado es mínimo', 'el perímetro mojado es máximo', 'el ancho del fondo es máximo', 'la profundidad es máxima'], R`$Q=\frac{1}{n}A\left(\frac{A}{P}\right)^{2/3}S^{1/2}$: con $A$ fija, $Q$ crece cuando $P$ disminuye.`],
      ['En un canal rectangular, la sección óptima cumple', ['que el ancho es el doble de la profundidad', 'que el ancho es igual a la profundidad', 'que la profundidad es el doble del ancho', 'que el ancho es tres veces la profundidad'], R`De $P(y)=\frac{A}{y}+2y$ sale $A=2y^2$ y, como $A=by$, $b=2y$.`],
      ['De todos los trapecios, el de mayor eficiencia hidráulica es', ['medio hexágono regular, con paredes a 60°', 'el de paredes verticales', 'el de paredes a 45°', 'medio cuadrado'], R`Corresponde a un talud $z=\frac{1}{\sqrt{3}}\approx 0{,}577$.`],
      ['¿Por qué un canal real puede no construirse con la sección óptima?', ['Porque la estabilidad del talud, la excavación y la velocidad admisible también cuentan', 'Porque la sección óptima lleva menos caudal', 'Porque la ecuación de Manning no vale para canales', 'Porque el perímetro mojado mínimo aumenta la fricción'], 'El óptimo hidráulico es una referencia; el diseño combina varios criterios.'],
    ],
    resuelto: {
      q: 'Un canal rectangular de concreto (n = 0,015) debe tener 4,5 m² de área mojada, con pendiente 0,001. Halla la sección de menor perímetro mojado y su caudal.',
      pasos: [['Restricción', '', R`b\,y=4{,}5\ \Rightarrow\ b=\frac{4{,}5}{y}`], ['Función objetivo', '', R`P(y)=\frac{4{,}5}{y}+2y`], ['Derivar', '', R`P^{\prime}(y)=-\frac{4{,}5}{y^2}+2=0\ \Rightarrow\ y=1{,}5\ \text{m}`], ['Comprobar', 'Es un mínimo.', R`P^{\prime\prime}(y)=\frac{9}{y^3}>0`], ['Dimensiones y radio hidráulico', '', R`b=3\ \text{m}\qquad P=6\ \text{m}\qquad R_h=\frac{4{,}5}{6}=0{,}75\ \text{m}`], ['Caudal con Manning', '', R`Q=\frac{1}{0{,}015}(4{,}5)(0{,}75)^{2/3}\sqrt{0{,}001}\approx 7{,}83\ \text{m}^3\text{/s}`]],
      r: 'Ancho de 3 m, profundidad de 1,5 m y caudal de 7,83 m³/s.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

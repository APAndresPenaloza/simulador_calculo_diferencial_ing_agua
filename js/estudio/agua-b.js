/* Preguntas, problemas resueltos y experimentos de los módulos de cálculo en el agua. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; }, N = (x, c) => CALC.motor.N(x, c), serie = (f, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => [(b * i) / n, f((b * i) / n)]);
  /** Recta de mínimos cuadrados: pendiente, ordenada y R². */
  const recta = (d) => { const n = d.length, mx = d.reduce((s, q) => s + q[0], 0) / n, my = d.reduce((s, q) => s + q[1], 0) / n, sx = d.reduce((s, q) => s + (q[0] - mx) ** 2, 0), sy = d.reduce((s, q) => s + (q[1] - my) ** 2, 0), xy = d.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0); if (!sx) throw new Error('Los datos de la primera columna deben ser distintos.'); const m = xy / sx; return { m, b: my - m * mx, r2: sy ? (xy * xy) / (sx * sy) : 1 }; };

  pon('mezcla', {
    quiz: [
      ['En un tanque de mezcla completa, la concentración tiende a', ['la concentración del agua que entra', 'el promedio entre la inicial y la de entrada', 'cero', 'la concentración inicial'], R`La derivada se anula solo cuando $C=C_e$.`],
      ['¿Qué representa V/Q?', ['El tiempo de residencia', 'La razón de cambio de la concentración', 'La masa que entra por hora', 'El tiempo exacto para renovar toda el agua'], 'Es el volumen entre el caudal: la escala de tiempo del proceso.'],
      [R`Si $C^{\prime}=0{,}2\,(30-C)$ y $C(0)=10$, la concentración`, ['aumenta cada vez más despacio hasta 30', 'aumenta cada vez más rápido', 'disminuye hasta 10', 'aumenta 4 mg/L cada hora, siempre'], 'La diferencia 30 − C disminuye, y con ella la razón de cambio.'],
      ['Después de un tiempo de residencia, ¿qué porcentaje del cambio total se ha recorrido?', ['63 %', '100 %', '50 %', '37 %'], R`$1-e^{-1}\approx0{,}632$.`],
      ['En un tanque entra agua con un contaminante que además se degrada. La concentración de equilibrio es', ['menor que la de entrada', 'igual a la de entrada', 'mayor que la de entrada', 'cero'], R`$C_{\infty}=\frac{QC_e}{Q+kV}<C_e$.`],
    ],
    resuelto: {
      q: R`Un tanque de 60 m³ contiene agua con 100 mg/L de sales. Entran 5 L/s de otra fuente con 400 mg/L y sale el mismo caudal. ¿Cuándo llega a 300 mg/L y a qué razón aumenta en ese momento?`,
      pasos: [['Balance de masa', '5 L/s son 18 m³/h.', R`C^{\prime}=\frac{18}{60}\,(400-C)=0{,}3\,(400-C)`], ['Solución', '', R`C(t)=400-300\,e^{-0{,}3t}`], ['Comprobarla', 'Se deriva y se compara con el balance.', R`C^{\prime}(t)=90\,e^{-0{,}3t}=0{,}3\,(400-C)`], ['Hallar el tiempo', '', R`400-300e^{-0{,}3t}=300\ \Rightarrow\ t=\frac{\ln3}{0{,}3}\approx3{,}66\ \text{h}`], ['Razón de cambio en ese momento', '', R`C^{\prime}=0{,}3\,(400-300)=30\ \text{mg/(L·h)}`]],
      r: 'Llega a 300 mg/L a las 3,66 h, y en ese momento aumenta 30 mg/L por hora. Con el tiempo tiende a 400 mg/L.',
    },
    practica: {
      titulo: 'Lavar un vaso por renovación', objetivo: 'Diluir un colorante sacando y reponiendo siempre el mismo volumen, y comprobar que la concentración decae de forma exponencial.',
      materiales: ['Un vaso medidor de 500 mL', 'Una jeringa o un vaso de 100 mL', 'Colorante de alimentos o sal', 'Un conductímetro, o una tira de vasos iguales para comparar el color'],
      pasos: ['Prepara 500 mL de agua con sal o colorante: es la concentración del 100 %.', 'Saca 100 mL de la mezcla y repón 100 mL de agua limpia. Mezcla bien.', 'Mide la conductividad o compara el color, y anota el porcentaje respecto al inicial.', 'Repite varias veces y escribe los datos.'],
      calculo: { titulo: 'Tus datos', campos: [['V', 'Volumen del vaso', 'mL', 500], ['q', 'Volumen que se cambia cada vez', 'mL', 100]], tabla: { cols: [['Cambios', ''], ['Concentración', '%']], filas: [[0, 100], [1, 81], [2, 63], [3, 52], [4, 40], [5, 34], [6, 25], [8, 17]], min: 4 }, formula: R`\frac{C_n}{C_0}=\left(1-\frac{q}{V}\right)^{n}\qquad \ln\frac{C_n}{C_0}=n\,\ln\left(1-\frac qV\right)`,
        f({ d, V, q }) { if (!(V > 0 && q > 0 && q < V)) throw new Error('El volumen que se cambia debe ser mayor que cero y menor que el del vaso.'); const p = d.filter((x) => x[1] > 0); if (p.length < 3) throw new Error('Hacen falta al menos tres concentraciones mayores que cero.'); const a = recta(p.map(([n, c]) => [n, Math.log(c / 100)])), k = 1 - q / V; return [['Queda en cada cambio, según la teoría', N(100 * k), '%'], ['Queda en cada cambio, según tus datos', N(100 * Math.exp(a.m)), '%'], ['Ajuste de la recta de los logaritmos, R²', N(a.r2, 4), ''], ['Cambios para bajar a 5 %', N(Math.log(0.05) / a.m, 3), '', { nota: 'Con la recta ajustada a tus datos' }]]; },
        grafica({ d, V, q }) { const b = Math.max(...d.map((x) => x[0]), 1), k = 1 - q / V; return { titulo: 'Concentración medida y prevista', ejeX: { et: 'Cambios', min: 0, max: b }, ejeY: { et: 'Concentración, %', min: 0, max: Math.max(100, ...d.map((x) => x[1])) * 1.05 }, series: [{ nombre: 'Prevista', color: 1, puntos: serie((n) => 100 * k ** n, b) }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: [R`Si se cambia un volumen cada vez menor, muchas veces, ¿a qué función tiende $\left(1-\frac qV\right)^n$?`, 'Para bajar a 5 %, calcula cuánta agua limpia se gasta con cambios de 100 mL y con cambios de 250 mL. ¿Cuál gasta menos y por qué?'], errores: ['No mezclar antes de sacar la muestra.', 'Usar agua de reposición que ya tiene sales.'], fuentes: ['stewart'],
    },
  });

  pon('vaciado', {
    quiz: [
      ['Un tanque de paredes verticales se vacía por un orificio en el fondo. El nivel', ['baja cada vez más despacio', 'baja a velocidad constante', 'baja cada vez más rápido', 'baja de forma exponencial y nunca llega a cero'], R`$h^{\prime}=-k\sqrt h$: al bajar el nivel, disminuye la rapidez. Llega a cero en un tiempo finito.`],
      ['¿Qué función del nivel varía de forma lineal con el tiempo?', [R`$\sqrt h$`, R`$h$`, R`$h^2$`, R`$\ln h$`], R`$\frac{d}{dt}\sqrt h=-\frac k2$, que es constante.`],
      ['Con el caudal inicial constante, el tanque se vaciaría en 10 minutos. ¿Cuánto tarda en realidad?', ['20 minutos', '10 minutos', '15 minutos', '40 minutos'], 'El caudal disminuye de forma lineal con el tiempo, y su media es la mitad del inicial.'],
      ['A la mitad del tiempo de vaciado, el nivel es', ['la cuarta parte del inicial', 'la mitad del inicial', 'las tres cuartas partes del inicial', 'la octava parte del inicial'], R`$\left(1-\frac12\right)^2=\frac14$.`],
      ['El nivel sobre el orificio se hace 4 veces mayor. La velocidad del chorro', ['se duplica', 'se multiplica por 4', 'se multiplica por 16', 'no cambia'], R`$v=\sqrt{2gh}$ es proporcional a la raíz del nivel.`],
    ],
    resuelto: {
      q: R`Un tanque cilíndrico de 1,2 m de diámetro tiene 2 m de agua y se vacía por un orificio de 4 cm en el fondo, con $C_d=0{,}61$. ¿En cuánto tiempo se vacía y a qué velocidad baja el nivel cuando quedan 50 cm?`,
      pasos: [['Constante del tanque', '', R`k=C_d\left(\frac{d}{D}\right)^2\sqrt{2g}=0{,}61\left(\frac{0{,}04}{1{,}2}\right)^2\cdot4{,}429\approx0{,}003002`], ['Derivar la raíz del nivel', '', R`\frac{d}{dt}\sqrt h=-\frac k2=-0{,}001501`], ['Nivel en función del tiempo', '', R`\sqrt h=\sqrt2-0{,}001501\,t`], ['Tiempo de vaciado', '', R`T=\frac{\sqrt2}{0{,}001501}\approx942\ \text{s}=15{,}7\ \text{min}`], ['Velocidad con 50 cm', '', R`h^{\prime}=-0{,}003002\sqrt{0{,}5}\approx-0{,}00212\ \text{m/s}`]],
      r: 'Se vacía en 15,7 minutos. Con 50 cm el nivel baja 2,12 mm por segundo, y eso ocurre a los 7,85 min, la mitad del tiempo total.',
    },
    practica: {
      titulo: 'La raíz del nivel es una recta', objetivo: 'Vaciar una botella por un orificio, medir el nivel en el tiempo y comprobar que su raíz cuadrada baja a razón constante.',
      materiales: ['Una botella plástica de paredes rectas, cortada por arriba', 'Un clavo o una puntilla para abrir un orificio cerca del fondo', 'Regla o cinta métrica pegada a la botella', 'Cronómetro o la cámara del celular', 'Un recipiente para recoger el agua'], cuidado: ['Calienta el clavo solo con ayuda de otra persona y sujétalo con un alicate.'],
      pasos: ['Mide el diámetro interior de la botella y el del orificio.', 'Llena la botella con el orificio tapado y anota el nivel sobre el centro del orificio.', 'Destápalo y graba en video, para leer el nivel cada 10 segundos.', 'Escribe los datos. La hoja calcula la raíz del nivel y ajusta una recta.'],
      calculo: { titulo: 'Tus datos', campos: [['D', 'Diámetro de la botella', 'cm', 9], ['d0', 'Diámetro del orificio', 'mm', 5]], tabla: { cols: [['Tiempo', 's'], ['Nivel', 'cm']], filas: [[0, 20], [10, 16.5], [20, 13.2], [30, 10.5], [40, 7.8], [50, 5.7], [60, 3.8], [70, 2.5], [80, 1.3]], min: 4 }, formula: R`\sqrt h=\sqrt{h_0}-\frac k2\,t\qquad C_d=\frac{k}{\sqrt{2g}}\left(\frac Dd\right)^2`,
        f({ d, D, d0 }) { if (!(D > 0 && d0 > 0)) throw new Error('Los diámetros deben ser mayores que cero.'); if (d.some((x) => x[1] < 0)) throw new Error('El nivel no puede ser negativo.'); const a = recta(d.map(([t, h]) => [t, Math.sqrt(h / 100)])); if (a.m >= 0) throw new Error('El nivel debe bajar con el tiempo.'); const k = -2 * a.m, Cd = (k / Math.sqrt(19.62)) * (D / (d0 / 10)) ** 2; return [['Coeficiente de descarga', N(Cd), '', { nota: 'En un orificio de pared delgada es cercano a 0,61' }], ['Tiempo de vaciado previsto', N(-a.b / a.m), 's'], ['Ajuste de la recta, R²', N(a.r2, 4), '', { nota: 'Cerca de 1: la raíz del nivel es lineal' }], ['Velocidad inicial del nivel', N(-100 * k * a.b), 'cm/s']]; },
        grafica({ d }) { const a = recta(d.map(([t, h]) => [t, Math.sqrt(h / 100)])), T = Math.max(-a.b / a.m, ...d.map((q) => q[0])); return { titulo: 'Nivel medido y curva ajustada', ejeX: { et: 'Tiempo, s', min: 0, max: T }, ejeY: { et: 'Nivel, cm', min: 0, max: Math.max(...d.map((q) => q[1])) * 1.08 }, series: [{ nombre: 'Ajuste', color: 1, puntos: serie((t) => 100 * Math.max(0, a.b + a.m * t) ** 2, T) }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: [R`Compara el tiempo previsto con el que tardaría si la velocidad inicial se mantuviera. ¿Cuál es la relación?`, 'Repite con otro orificio. ¿Cambia el coeficiente de descarga?'], errores: ['Medir el nivel desde el fondo y no desde el centro del orificio.', 'Dejar tapada la boca de la botella: el aire debe entrar libremente.'], fuentes: ['mott', 'stewart'],
    },
  });

  pon('hidrograma', {
    quiz: [
      ['En el pico de una crecida, la derivada del caudal es', ['cero', 'máxima', 'mínima', 'igual al caudal máximo'], 'La tangente es horizontal en un máximo derivable.'],
      ['¿Cuándo sube más rápido el caudal?', ['En la primera inflexión, antes del pico', 'En el pico', 'En la segunda inflexión, después del pico', 'Al comienzo de la lluvia'], R`Es donde $Q^{\prime}$ es máxima, y ahí $Q^{\prime\prime}=0$.`],
      [R`Si $Q(t)=30\,t\,e^{-t/5}$, el máximo ocurre en`, [R`$t=5$`, R`$t=30$`, R`$t=1$`, R`$t=6$`], R`$Q^{\prime}=30e^{-t/5}\left(1-\frac t5\right)$.`],
      ['Durante la recesión, después de la segunda inflexión, el caudal', ['disminuye cada vez más despacio', 'disminuye cada vez más rápido', 'aumenta', 'es constante'], R`$Q^{\prime}<0$ y $Q^{\prime\prime}>0$.`],
      ['Dos crecidas tienen el mismo pico, pero una tarda la mitad en alcanzarlo. En ella, la rapidez máxima de ascenso es', ['el doble', 'la mitad', 'la misma', 'cuatro veces mayor'], R`$Q^{\prime}$ es inversamente proporcional a $t_p$.`],
    ],
    resuelto: {
      q: R`El caudal de una quebrada durante una crecida es $Q(t)=12+30\,t^2e^{-t}$ m³/s, con $t$ en horas. Halla el caudal máximo y el momento en que sube más rápido.`,
      pasos: [['Derivar', 'Regla del producto.', R`Q^{\prime}(t)=30\,(2t-t^2)\,e^{-t}`], ['Punto crítico', '', R`t(2-t)=0\ \Rightarrow\ t=2\ \text{h}`], ['Caudal máximo', R`$Q^{\prime}$ pasa de positiva a negativa.`, R`Q(2)=12+120e^{-2}\approx28{,}2\ \text{m}^3/\text{s}`], ['Segunda derivada', '', R`Q^{\prime\prime}(t)=30\,(t^2-4t+2)\,e^{-t}`], ['Inflexiones', '', R`t=2\pm\sqrt2:\quad 0{,}586\ \text{h}\ \text{ y }\ 3{,}41\ \text{h}`], ['Mayor ascenso', '', R`Q^{\prime}(0{,}586)\approx13{,}8\ \text{m}^3/\text{s por hora}`]],
      r: 'El pico es de 28,2 m³/s a las 2 h. El caudal sube más rápido a los 35 minutos: 13,8 m³/s por hora.',
    },
  });

  pon('logistica', {
    quiz: [
      ['En el modelo logístico, la población crece más rápido cuando', ['es la mitad de la población límite', 'es igual a la población límite', 'es muy pequeña', 'es el doble de la inicial'], R`$P^{\prime}=rP\left(1-\frac PK\right)$ es una parábola de $P$ con vértice en $\frac K2$.`],
      [R`¿A qué tiende $P(t)=\frac{50.000}{1+4e^{-0{,}05t}}$ cuando $t\to\infty$?`, ['50.000', '10.000', '12.500', 'infinito'], R`$e^{-0{,}05t}\to0$ y el denominador tiende a 1. El valor 10.000 es la población inicial.`],
      ['Después de la inflexión, la población', ['sigue creciendo, cada año menos', 'empieza a disminuir', 'crece cada año más', 'es constante'], R`$P^{\prime}>0$ y $P^{\prime\prime}<0$.`],
      ['Una población de 20.000 habitantes consume 130 L por habitante al día. El caudal medio es de', ['30,1 L/s', '2.600 L/s', '108 L/s', '1,8 L/s'], R`$\frac{20.000\cdot130}{86.400}\approx30{,}1$.`],
      [R`Si $P$ es mucho menor que $K$, el crecimiento logístico se parece al`, ['exponencial', 'lineal', 'cuadrático', 'logarítmico'], R`$1-\frac PK\approx1$ y queda $P^{\prime}\approx rP$.`],
    ],
    resuelto: {
      q: R`Un municipio de 12.000 habitantes crece de forma logística con $K=60.000$ y $r=5\,\%$ por año. Cada habitante consume 130 L al día y el acueducto entrega 70 L/s. ¿Cuándo crece más rápido y cuándo se agota la capacidad?`,
      pasos: [['Constante B', '', R`B=\frac{60.000-12.000}{12.000}=4`], ['Inflexión', '', R`4e^{-0{,}05t}=1\ \Rightarrow\ t=\frac{\ln4}{0{,}05}\approx27{,}7\ \text{años}`], ['Crecimiento máximo', '', R`P^{\prime}=\frac{rK}{4}=\frac{0{,}05\cdot60.000}{4}=750\ \text{hab/año}`], ['Población que se puede abastecer', '', R`P=\frac{70\cdot86.400}{130}\approx46.523\ \text{hab}`], ['Tiempo para llegar a ella', '', R`t=\frac{1}{0{,}05}\ln\frac{4\cdot46.523}{60.000-46.523}\approx52{,}5\ \text{años}`]],
      r: 'Crece más rápido a los 27,7 años, con 750 habitantes por año. La capacidad se agota a los 52,5 años, sin contar pérdidas ni consumos máximos.',
    },
  });

  pon('diametro', {
    quiz: [
      ['¿Por qué existe un diámetro económico?', ['Porque un costo aumenta con el diámetro y el otro disminuye', 'Porque los dos costos aumentan con el diámetro', 'Porque el caudal depende del diámetro', 'Porque la velocidad debe ser de 1 m/s'], 'La suma de una función creciente y otra decreciente puede tener un mínimo interior.'],
      ['En el óptimo,', ['las razones de cambio de los dos costos se compensan', 'los dos costos son iguales', 'el costo de la energía es cero', 'la velocidad es la máxima posible'], R`$C^{\prime}=C_1^{\prime}+C_2^{\prime}=0$.`],
      ['La pérdida por fricción es proporcional a 1/D⁵. Si el diámetro se reduce a la mitad, la pérdida', ['se multiplica por 32', 'se duplica', 'se multiplica por 10', 'se multiplica por 5'], R`La pérdida queda multiplicada por $2^5=32$.`],
      [R`Si $C^{\prime}(D)<0$ para el diámetro que se prueba, conviene`, ['aumentar el diámetro', 'reducir el diámetro', 'dejarlo igual', 'reducir el caudal'], 'El costo todavía disminuye al aumentar D.'],
      ['Cerca del mínimo, un error pequeño en el diámetro', ['casi no cambia el costo', 'cambia el costo en la misma proporción', 'duplica el costo', 'cambia el costo cinco veces más'], 'La derivada es cero, y el cambio del costo depende del cuadrado del error.'],
    ],
    resuelto: {
      q: R`El costo anual por metro de una conducción es $C(D)=200.000\,D^{1{,}5}+\frac{5}{D^5}$ pesos, con $D$ en metros. Halla el diámetro económico y decide entre los comerciales de 200 y 250 mm.`,
      pasos: [['Derivar', '', R`C^{\prime}(D)=300.000\,D^{0{,}5}-\frac{25}{D^6}`], ['Igualar a cero', '', R`D^{6{,}5}=\frac{25}{300.000}\ \Rightarrow\ D\approx0{,}236\ \text{m}`], ['Es un mínimo', '', R`C^{\prime\prime}(D)=\frac{150.000}{\sqrt D}+\frac{150}{D^7}>0`], ['Costo mínimo', '', R`C(0{,}236)\approx29.760`], ['Comparar los comerciales', '', R`C(0{,}20)\approx33.514\qquad C(0{,}25)=30.120`]],
      r: 'El diámetro económico es 236 mm. Conviene el de 250 mm, que cuesta solo 1,2 % más que el óptimo; el de 200 mm cuesta 12,6 % más.',
    },
  });

  pon('vertedero', {
    quiz: [
      [R`En un vertedero triangular, $Q=kh^{5/2}$. ¿Cuánto vale $\frac{dQ}{dh}$?`, [R`$\frac{5}{2}\,\frac Qh$`, R`$\frac{2}{5}\,\frac Qh$`, R`$\frac{Q}{h}$`, R`$\frac52\,Q\,h$`], R`$\frac52kh^{3/2}=\frac52\,\frac{kh^{5/2}}{h}$.`],
      ['La carga se lee con un error de 2 %. En un vertedero rectangular, el error del caudal es cercano a', ['3 %', '2 %', '5 %', '1,3 %'], R`$\frac{dQ}{Q}=\frac32\cdot2\,\%$.`],
      ['¿Por qué se prefiere una V para caudales pequeños?', ['Porque produce una carga mayor y se lee con menos error relativo', 'Porque el caudal no depende de la carga', 'Porque su exponente es menor', 'Porque no necesita calibración'], 'El exponente mayor se compensa con una carga mucho más alta.'],
      ['¿Dónde se mide la carga?', ['Aguas arriba, lejos de la caída', 'Sobre la cresta, donde el agua cae', 'Aguas abajo del vertedero', 'En el punto más bajo de la lámina'], 'Cerca de la cresta el agua ya se aceleró y su nivel bajó.'],
      [R`Al graficar $\ln Q$ contra $\ln h$ con datos de un vertedero, la pendiente es`, ['el exponente de la carga', 'el coeficiente de descarga', 'el ancho de la cresta', 'el error de medición'], R`$\ln Q=\ln k+n\ln h$.`],
    ],
    resuelto: {
      q: R`En un vertedero triangular de 90° con $C_d=0{,}58$ se lee una carga de 15 cm con un error de $\pm3$ mm. Halla el caudal y su error.`,
      pasos: [['Fórmula con los datos', R`$\tan45^\circ=1$.`, R`Q=\frac{8}{15}\cdot0{,}58\cdot\sqrt{19{,}62}\;h^{5/2}=1{,}370\,h^{5/2}`], ['Caudal', '', R`Q=1{,}370\cdot0{,}15^{2{,}5}\approx0{,}01194\ \text{m}^3/\text{s}`], ['Derivada', '', R`\frac{dQ}{dh}=2{,}5\cdot\frac{11{,}94}{15}\approx1{,}99\ \text{L/s por cm}`], ['Diferencial', '', R`dQ=1{,}99\cdot0{,}3\approx0{,}60\ \text{L/s}`], ['Error relativo', '', R`\frac{dQ}{Q}=2{,}5\cdot\frac{0{,}3}{15}=5\,\%`]],
      r: 'El caudal es de 11,9 ± 0,6 L/s: un error de 2 % en la carga produce 5 % en el caudal.',
    },
    practica: {
      titulo: 'Calibrar un vertedero en V', objetivo: 'Medir el caudal de un vertedero casero con varias cargas y hallar el exponente con logaritmos.',
      materiales: ['Un balde o una caja plástica con un corte en V de 90° cerca del borde', 'Manguera con caudal regulable', 'Regla pegada por dentro, lejos del corte', 'Recipiente de volumen conocido y cronómetro'], cuidado: ['Corta el plástico con una herramienta apropiada y lima el borde.'],
      pasos: ['Marca en la regla el nivel del vértice de la V: es la carga cero.', 'Abre la manguera y espera a que el nivel se estabilice.', 'Lee la carga y mide el caudal con el recipiente y el cronómetro.', 'Repite con al menos cinco caudales y escribe los datos.'],
      calculo: { titulo: 'Tus datos', tabla: { cols: [['Carga', 'cm'], ['Caudal', 'L/s']], filas: [[2, 0.082], [2.6, 0.155], [3.1, 0.241], [3.7, 0.378], [4.4, 0.57], [5, 0.79]], min: 4 }, formula: R`\ln Q=\ln k+n\,\ln h`,
        f({ d }) { if (d.some((q) => !(q[0] > 0 && q[1] > 0))) throw new Error('La carga y el caudal deben ser mayores que cero.'); const a = recta(d.map(([h, q]) => [Math.log(h / 100), Math.log(q / 1000)])), h = d[d.length - 1][0], Q = 1000 * Math.exp(a.b + a.m * Math.log(h / 100)), Cd = Math.exp(a.b + (a.m - 2.5) * Math.log(d.reduce((s, q) => s + q[0], 0) / d.length / 100)) / ((8 / 15) * Math.sqrt(19.62)); return [['Exponente n', N(a.m), '', { nota: 'La teoría da 2,5' }], ['Coeficiente de descarga, si la V es de 90°', N(Cd), '', { nota: 'Usual: entre 0,57 y 0,62' }], ['Ajuste de la recta, R²', N(a.r2, 4), ''], [`dQ/dh con ${N(h)} cm`, N((a.m * Q) / h), 'L/s por cm']]; },
        grafica({ d }) { const a = recta(d.map(([h, q]) => [Math.log(h / 100), Math.log(q / 1000)])), b = Math.max(...d.map((q) => q[0])) * 1.1; return { titulo: 'Caudal medido y curva ajustada', ejeX: { et: 'Carga, cm', min: 0, max: b }, ejeY: { et: 'Caudal, L/s', min: 0, max: Math.max(...d.map((q) => q[1])) * 1.3 }, series: [{ nombre: 'Ajuste', color: 1, puntos: serie((h) => (h > 0 ? 1000 * Math.exp(a.b + a.m * Math.log(h / 100)) : 0), b) }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      analisis: ['Calcula el error relativo del caudal para la carga menor y para la mayor, con un error de lectura de 1 mm.', '¿Qué pasa con el exponente si la carga cero está mal marcada?'], errores: ['Leer el nivel cerca de la V, donde ya baja.', 'Medir antes de que el nivel se estabilice.'], fuentes: ['bos', 'mott'],
    },
  });

  pon('infiltracion', {
    quiz: [
      [R`Si $F(t)$ es la lámina infiltrada en mm, ¿qué es $F^{\prime}(t)$?`, ['La capacidad de infiltración, en mm/h', 'La lluvia acumulada, en mm', 'La humedad del suelo, en porcentaje', 'La escorrentía, en mm'], 'Es la razón de cambio de la lámina respecto al tiempo.'],
      [R`En el modelo de Horton, $f^{\prime}(t)$ es`, ['negativa: la capacidad disminuye', 'positiva: la capacidad aumenta', 'cero siempre', 'positiva al comienzo y negativa después'], R`$f^{\prime}=-k(f_0-f_c)e^{-kt}<0$.`],
      [R`¿Qué forma tiene la gráfica de $F(t)$?`, ['Creciente y cóncava hacia abajo', 'Creciente y cóncava hacia arriba', 'Decreciente y cóncava hacia arriba', 'Una recta horizontal'], R`$F^{\prime}>0$ y $F^{\prime\prime}<0$.`],
      ['¿Cuándo hay escorrentía?', ['Cuando la intensidad de la lluvia supera la capacidad de infiltración', 'Cuando la capacidad supera la lluvia', 'Siempre que llueve', 'Solo cuando la capacidad es cero'], 'El exceso corre por la superficie.'],
      [R`La capacidad es $f(t)=12+78e^{-2t}$ mm/h. Después de muchas horas se infiltran`, ['12 mm cada hora', '90 mm cada hora', '78 mm cada hora', '0 mm cada hora'], R`$\lim_{t\to\infty}f(t)=12$.`],
    ],
    resuelto: {
      q: R`Un suelo tiene capacidad de infiltración $f(t)=15+75e^{-3t}$ mm/h, con $t$ en horas. Cae una lluvia de 45 mm/h. ¿Cuándo empieza la escorrentía y qué lámina puede infiltrarse en la primera hora?`,
      pasos: [['Igualar capacidad y lluvia', '', R`15+75e^{-3t}=45\ \Rightarrow\ e^{-3t}=0{,}4`], ['Despejar el tiempo', '', R`t=\frac{-\ln0{,}4}{3}\approx0{,}305\ \text{h}=18{,}3\ \text{min}`], ['Lámina acumulada', R`Una función cuya derivada es $f$ y que vale 0 en $t=0$.`, R`F(t)=15t+25\left(1-e^{-3t}\right)`], ['Comprobarla', '', R`F^{\prime}(t)=15+75e^{-3t}`], ['Evaluar en 1 h', '', R`F(1)=15+25\left(1-e^{-3}\right)\approx38{,}8\ \text{mm}`]],
      r: 'La capacidad iguala a la lluvia a los 18,3 minutos. En la primera hora el suelo puede recibir hasta 38,8 mm si hay agua suficiente en la superficie.',
    },
    practica: {
      titulo: 'Un infiltrómetro con una lata', objetivo: 'Medir la lámina infiltrada en un suelo, estimar la capacidad con cocientes incrementales y ajustar el modelo de Horton.',
      materiales: ['Una lata grande o un tubo de PVC sin tapa ni fondo', 'Regla pegada por dentro', 'Agua y cronómetro', 'Una tabla y un martillo para hincar la lata'], cuidado: ['Lima los bordes de la lata antes de usarla.'],
      pasos: ['Hinca la lata unos 5 cm en el suelo, sin inclinarla.', 'Vierte agua y anota el nivel inicial.', 'Lee cuánto ha bajado el nivel: primero cada minuto y después cada 5 o 10 minutos.', 'Si el nivel baja mucho, agrega agua y sigue sumando lo que se ha infiltrado.', 'Escribe la lámina acumulada en cada tiempo.'],
      calculo: { titulo: 'Tus datos', tabla: { cols: [['Tiempo', 'min'], ['Lámina acumulada', 'mm']], filas: [[0, 0], [5, 7], [10, 13], [20, 23], [30, 30.5], [45, 39.5], [60, 46], [90, 55.5], [120, 62.5], [150, 69]], min: 5 }, formula: R`f\approx\frac{\Delta F}{\Delta t}\qquad F(t)\approx f_c\,t+\frac{f_0-f_c}{k}\left(1-e^{-kt}\right)`,
        f({ d }) { const q = d.slice().sort((a, b) => a[0] - b[0]); for (let i = 1; i < q.length; i++) if (!(q[i][0] > q[i - 1][0]) || q[i][1] < q[i - 1][1]) throw new Error('Los tiempos deben ser distintos y la lámina acumulada no puede disminuir.'); const v = (a, b) => (60 * (b[1] - a[1])) / (b[0] - a[0]), n = q.length, a = E.infiltracion.practica.ajuste(q); return [['Capacidad al comienzo, ΔF/Δt', N(v(q[0], q[1])), 'mm/h'], ['Capacidad al final, ΔF/Δt', N(v(q[n - 2], q[n - 1])), 'mm/h'], ['Modelo de Horton: f₀', N(a.f0), 'mm/h'], ['Modelo de Horton: capacidad final', N(a.fc), 'mm/h'], ['Modelo de Horton: k', N(a.k), '1/h'], ['Mayor diferencia con los datos', N(a.e), 'mm']]; },
        grafica({ d }) { const a = E.infiltracion.practica.ajuste(d.slice().sort((x, y) => x[0] - y[0])), b = Math.max(...d.map((q) => q[0])); return { titulo: 'Lámina medida y modelo de Horton', ejeX: { et: 'Tiempo, min', min: 0, max: b }, ejeY: { et: 'Lámina, mm', min: 0, max: Math.max(...d.map((q) => q[1])) * 1.1 }, series: [{ nombre: 'Horton', color: 1, puntos: serie((t) => a.F(t / 60), b) }], puntos: d.map(([x, y]) => ({ x, y, fijo: true })) }; } },
      /** Mínimos cuadrados: para cada k, F = fc·t + c·(1 − e^(−kt)) es lineal en fc y c; se recorre k. */
      ajuste(q) { const P = q.map(([t, F]) => [t / 60, F]), prueba = (k) => { let a = 0, b = 0, c = 0, u = 0, w = 0; for (const [t, F] of P) { const g = 1 - Math.exp(-k * t); a += t * t; b += t * g; c += g * g; u += t * F; w += g * F; } const D = a * c - b * b; if (Math.abs(D) < 1e-14) return null; const fc = (u * c - w * b) / D, B = (a * w - b * u) / D, f = (t) => fc * t + B * (1 - Math.exp(-k * t)); return { k, fc, f0: fc + B * k, F: f, s: P.reduce((s, [t, F]) => s + (F - f(t)) ** 2, 0), e: Math.max(...P.map(([t, F]) => Math.abs(F - f(t)))) }; }; let m = null; for (let j = 0; j <= 400; j++) { const r = prueba(0.1 * 300 ** (j / 400)); if (r && r.fc >= 0 && (!m || r.s < m.s)) m = r; } if (!m) throw new Error('Con estos datos no se puede ajustar el modelo de Horton. Agrega mediciones hasta que la capacidad se estabilice.'); return m; },
      analisis: ['¿Por qué se mide con más frecuencia al comienzo?', 'Repite el ensayo en suelo húmedo. ¿Qué parámetro cambia más?'], errores: ['Inclinar la lata al hincarla: el agua escapa por los lados.', 'Terminar antes de que la capacidad se estabilice.'], fuentes: ['horton', 'chowmm'],
    },
  });

  pon('energia', {
    quiz: [
      ['En la profundidad crítica, la energía específica es', ['mínima', 'máxima', 'cero', 'igual a la profundidad'], R`$E^{\prime}(y_c)=0$ y $E^{\prime\prime}>0$.`],
      [R`La derivada $\frac{dE}{dy}=1-\mathrm{Fr}^2$ es negativa cuando el flujo es`, ['supercrítico', 'subcrítico', 'crítico', 'uniforme'], R`$1-\mathrm{Fr}^2<0$ equivale a $\mathrm{Fr}>1$: flujo rápido y poco profundo.`],
      ['Con la misma energía específica, un caudal puede pasar con', ['dos profundidades', 'una sola profundidad, siempre', 'tres profundidades reales positivas', 'cualquier profundidad'], 'Una es subcrítica y la otra, supercrítica. Se llaman alternas.'],
      [R`Si $y_c=0{,}8$ m, la energía mínima es`, ['1,2 m', '0,8 m', '1,6 m', '0,4 m'], R`$E_{\text{mín}}=\frac32y_c$.`],
      ['El caudal por metro de ancho se multiplica por 8. La profundidad crítica', ['se multiplica por 4', 'se multiplica por 8', 'se multiplica por 2', 'se multiplica por 64'], R`$y_c$ es proporcional a $q^{2/3}$, y $8^{2/3}=4$.`],
    ],
    resuelto: {
      q: R`Por un canal rectangular de 4 m de ancho circulan 12 m³/s con 1,5 m de profundidad. Halla la profundidad crítica, el régimen y la profundidad alterna.`,
      pasos: [['Caudal por unidad de ancho', '', R`q=\frac{12}{4}=3\ \text{m}^2/\text{s}`], ['Profundidad crítica', '', R`y_c=\sqrt[3]{\frac{3^2}{9{,}81}}\approx0{,}972\ \text{m}`], ['Energía específica', '', R`E=1{,}5+\frac{3^2}{2\cdot9{,}81\cdot1{,}5^2}=1{,}5+0{,}204=1{,}704\ \text{m}`], ['Derivada y régimen', '', R`E^{\prime}(1{,}5)=1-\frac{9}{9{,}81\cdot1{,}5^3}\approx0{,}728>0`], ['Profundidad alterna', '', R`y_2=\frac{0{,}204+\sqrt{0{,}204^2+4\cdot0{,}204\cdot1{,}5}}{2}\approx0{,}664\ \text{m}`]],
      r: 'La profundidad crítica es 0,972 m y el flujo es subcrítico, con Fr = 0,52. La misma energía se tiene con 0,664 m de profundidad.',
    },
  });

  pon('regulacion', {
    quiz: [
      ['El volumen de un tanque es máximo cuando', ['la entrada iguala al consumo, que viene aumentando', 'el consumo es máximo', 'la entrada es máxima', 'el consumo es mínimo'], R`$V^{\prime}=Q_e-Q_s$ pasa de positiva a negativa.`],
      ['A la hora de mayor consumo, el nivel del tanque', ['baja con la mayor rapidez del día', 'es el mínimo del día', 'es el máximo del día', 'no cambia'], R`$V^{\prime}$ es mínima, es decir, la más negativa.`],
      ['Entran 50 m³/h y salen 65 m³/h. En dos horas el volumen', ['disminuye 30 m³', 'aumenta 30 m³', 'disminuye 15 m³', 'disminuye 130 m³'], R`$V^{\prime}=-15$ m³/h.`],
      ['Si el consumo fuera constante e igual a la entrada, el volumen de regulación sería', ['cero', 'un tercio del consumo diario', 'el consumo de un día', 'infinito'], R`$V^{\prime}=0$ todo el día.`],
      ['La variación del consumo se duplica y su media no cambia. El volumen de regulación', ['se duplica', 'no cambia', 'se multiplica por 4', 'se reduce a la mitad'], R`$\frac{24\,a\,Q_m}{\pi}$ es proporcional a $a$.`],
    ],
    resuelto: {
      q: R`A un tanque entran 72 m³/h constantes. El consumo es $q(t)=72+36\cos\frac{\pi t}{12}$ m³/h, con $t$ en horas desde la hora de mayor consumo. ¿Cuándo es mínimo el volumen y cuánto debe regular el tanque?`,
      pasos: [['Razón de cambio', '', R`V^{\prime}(t)=72-q(t)=-36\cos\frac{\pi t}{12}`], ['Puntos críticos', '', R`\cos\frac{\pi t}{12}=0\ \Rightarrow\ t=6\ \text{h}\ \text{ y }\ t=18\ \text{h}`], ['Clasificarlos', R`En $t=6$, $V^{\prime}$ pasa de negativa a positiva: mínimo. En $t=18$ hay un máximo.`, ''], ['Volumen', R`Una función cuya derivada es $V^{\prime}$.`, R`V(t)=V_0-\frac{432}{\pi}\operatorname{sen}\frac{\pi t}{12}`], ['Diferencia entre extremos', '', R`V(18)-V(6)=\frac{864}{\pi}\approx275\ \text{m}^3`]],
      r: 'El volumen es mínimo 6 h después del mayor consumo. El tanque debe regular 275 m³, el 15,9 % de los 1.728 m³ que se consumen al día. Un tercio de ese volumen, 576 m³, es mayor, y según la Resolución 0330 de 2017 es el que define el diseño.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

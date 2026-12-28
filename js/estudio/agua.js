/* Cálculo en el agua: preguntas de teoría, problemas resueltos y experimentos. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), R = CALC.crudo, pon = (id, o) => { E[id] = { ...E[id], ...o }; };

  pon('tuberia', {
    quiz: [
      ['¿Por qué el caudal máximo de una tubería circular a superficie libre no se da a tubo lleno?', ['Porque cerca del llenado el perímetro mojado crece más rápido que el área', 'Porque el área mojada disminuye cerca del llenado', 'Porque la pendiente cambia con el llenado', 'Porque la rugosidad aumenta con el nivel'], 'El área crece siempre, pero el ancho de la superficie tiende a cero y cada centímetro de nivel agrega mucha pared y poca área.'],
      ['¿Con qué llenado se obtiene el caudal máximo según Manning?', [R`$\frac{y}{D}\approx 0{,}94$`, R`$\frac{y}{D}=1$`, R`$\frac{y}{D}\approx 0{,}81$`, R`$\frac{y}{D}=0{,}5$`], '0,81 es el llenado de velocidad máxima.'],
      ['¿Cuánto vale el radio hidráulico de una tubería circular llena?', [R`$\frac{D}{4}$`, R`$\frac{D}{2}$`, R`$D$`, R`$\frac{D}{8}$`], R`$\frac{\pi D^2/4}{\pi D}=\frac{D}{4}$. A tubo medio lleno vale lo mismo.`],
      [R`¿Por qué la condición $g^{\prime}(\theta)=0$ se resuelve con un método numérico?`, [R`Porque $\theta$ aparece dentro y fuera de las funciones trigonométricas`, 'Porque la función no es derivable', 'Porque tiene infinitas soluciones en el dominio', 'Porque la derivada no existe a tubo lleno'], R`$3\theta-5\theta\cos\theta+2\operatorname{sen}\theta=0$ no se puede despejar.`],
      [R`Si el diámetro aumenta 10 % con la misma pendiente y rugosidad, el caudal a tubo lleno aumenta cerca de`, ['29 %', '10 %', '21 %', '27 %'], R`$Q\propto D^{8/3}$ y $1{,}1^{8/3}\approx 1{,}289$. La aproximación lineal, $\frac{8}{3}\cdot 10\,\%$, da 26,7 %.`],
    ],
    resuelto: {
      q: R`Una tubería de alcantarillado pluvial tiene 0,40 m de diámetro, pendiente 0,005 y $n=0{,}013$. Halla el caudal a tubo lleno y el caudal máximo a superficie libre.`,
      pasos: [['A tubo lleno', '', R`Q_0=\frac{1}{n}\cdot\frac{\pi D^2}{4}\left(\frac{D}{4}\right)^{2/3}\sqrt{S}\approx 0{,}1473\ \text{m}^3\text{/s}`], ['En función del ángulo', '', R`A=\frac{D^2}{8}(\theta-\operatorname{sen}\theta)\qquad P=\frac{D\theta}{2}`], ['Condición de máximo', 'Q es proporcional a A^(5/3)/P^(2/3).', R`3\theta-5\theta\cos\theta+2\operatorname{sen}\theta=0`], ['Solución numérica', 'Por el método de Newton.', R`\theta\approx 5{,}278\ \text{rad}=302{,}4^\circ\qquad \frac{y}{D}\approx 0{,}938`], ['Relación entre caudales', '', R`\frac{Q_{\text{máx}}}{Q_0}=\frac{(\theta-\operatorname{sen}\theta)^{5/3}}{2\pi\,\theta^{2/3}}\approx 1{,}076`]],
      r: 'A tubo lleno conduce 147 L/s. El máximo es 158 L/s, con 37,5 cm de profundidad.',
    },
  });

  pon('oxigeno', {
    quiz: [
      ['¿Qué dos procesos compiten en la curva de oxígeno de un río?', ['El consumo por la materia orgánica y la reaireación desde la atmósfera', 'La sedimentación y la evaporación', 'La fotosíntesis y la infiltración', 'La dilución y la desinfección'], 'El modelo de Streeter y Phelps solo considera esos dos.'],
      ['En el punto crítico', ['la razón de consumo y la de reaireación son iguales', 'el consumo de oxígeno se detiene', 'el déficit es cero', 'la DBO se agota'], R`Por eso $\frac{dD}{dt}=0$.`],
      ['¿Qué signo tiene la derivada del déficit antes del punto crítico?', ['Positivo: el déficit aumenta', 'Negativo: el déficit disminuye', 'Cero', 'Alterna de signo'], 'El oxígeno disuelto disminuye mientras el déficit crece.'],
      ['¿Qué efecto tiene aumentar la constante de reaireación, por ejemplo con un tramo rápido y poco profundo?', ['El déficit máximo es menor y ocurre antes', 'El déficit máximo es mayor y ocurre antes', 'El déficit máximo es menor y ocurre después', 'No cambia el déficit máximo'], R`En la fórmula del tiempo crítico y en $D_c=\frac{k_d}{k_a}L_0e^{-k_dt_c}$, un $k_a$ mayor reduce los dos.`],
      [R`¿A qué valor tiende $D(t)$ cuando $t\to\infty$?`, ['A 0: el río recupera la saturación', 'Al déficit inicial', 'Al déficit crítico', R`A $+\infty$`], 'Las dos exponenciales tienden a cero.'],
    ],
    resuelto: {
      q: R`Aguas abajo de una descarga, un río tiene $L_0=20$ mg/L de DBO última y un déficit inicial de 1 mg/L. Con $k_d=0{,}3$ y $k_a=0{,}6$ por día, halla el momento y el valor del déficit máximo.`,
      pasos: [['Modelo', 'Con los datos, el coeficiente es 0,3·20/(0,6 − 0,3) = 20.', R`D(t)=20\left(e^{-0{,}3t}-e^{-0{,}6t}\right)+e^{-0{,}6t}=20e^{-0{,}3t}-19e^{-0{,}6t}`], ['Derivar', '', R`D^{\prime}(t)=-6e^{-0{,}3t}+11{,}4e^{-0{,}6t}`], ['Igualar a cero', 'Se divide entre la exponencial más pequeña.', R`e^{0{,}3t}=\frac{11{,}4}{6}=1{,}9`], ['Despejar', '', R`t_c=\frac{\ln 1{,}9}{0{,}3}\approx 2{,}14\ \text{días}`], ['Déficit crítico', '', R`D_c=\frac{k_d}{k_a}L_0e^{-k_dt_c}=0{,}5\cdot 20\cdot\frac{1}{1{,}9}\approx 5{,}26\ \text{mg/L}`]],
      r: 'El déficit máximo es 5,26 mg/L a los 2,14 días. Con una velocidad de 0,2 m/s, eso ocurre unos 37 km aguas abajo.',
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);

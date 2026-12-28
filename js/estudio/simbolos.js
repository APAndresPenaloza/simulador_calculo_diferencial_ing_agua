/* Símbolo de cada módulo en el mapa del curso y palabras para el buscador. */
(function (G) {
  'use strict';
  const CALC = G.CALC, E = (CALC.ESTUDIO = CALC.ESTUDIO || {}), i = (s) => `<i>${s}</i>`;
  const S = {
    reales: ['ℝ', 'intervalos unión intersección complemento diferencia conjuntos numéricos racionales irracionales recta numérica'], inecuaciones: ['+ −', 'desigualdad cuadrática racional tabla de signos cementerio factores puntos críticos polinomio'], dominio: [i('D') + '<sub>f</sub>', 'rango imagen restricciones raíz logaritmo denominador existe'],
    cuadratica: [i('x') + '²', 'parábola vértice raíces discriminante lineal pendiente chorro alcance forma canónica fórmula general'], exponencial: [i('e') + '<sup>' + i('x') + '</sup>', 'logaritmo semivida duplicación crecimiento decaimiento ln DBO cloro bacterias'], trigonometrica: ['sen', 'coseno seno periodo amplitud desfase marea onda radianes ciclo'],
    desigualdades: ['|' + i('x') + '|', 'inecuaciones intervalos tolerancia rango valor absoluto recta numérica'], funciones: [i('f') + '(' + i('x') + ')', 'traslación reflexión dilatación gráfica parábola'], compuesta: [i('f') + '∘' + i('g'), 'inversa composición dominio logaritmo exponencial'], modelos: [i('R') + '²', 'regresión mínimos cuadrados ajuste exponencial lineal datos'],
    limites: ['lím', 'laterales factorizar conjugado seno entre x hueco'], asintotas: ['∞', 'vertical horizontal oblicua racional'], continuidad: ['lím = ' + i('f'), 'trozos salto evitable empalme tarifa'], limlibre: ['0/0', 'indeterminada L’Hôpital hospital'],
    derivada: ['Δ/' + i('h'), 'secante tangente cociente incremental pendiente razón de cambio'], reglas: [i('f') + '′', 'producto cociente potencia derivar calculadora'], cadena: [i('f') + '′' + i('g') + '′', 'compuesta función interna externa'],
    implicita: [i('y') + '′', 'curva despejar dy/dx elipse'], razones: [i('d') + '/' + i('dt'), 'tasas relacionadas cono escalera globo nivel caudal llenado vaciado'], superior: [i('f') + '″', 'posición velocidad aceleración segunda derivada'],
    extremos: ['máx', 'mínimos críticos concavidad inflexión segunda derivada criterio'], estudio: [i('f') + ', ' + i('f') + '″', 'gráfica trazado asíntotas dominio monotonía'], optimizacion: ['mín', 'caja tanque lámina volumen costo área'], canal: [i('R') + '<sub>h</sub>', 'trapezoidal perímetro mojado Manning sección eficiente'],
    tuberia: [i('y') + '/' + i('D'), 'alcantarillado Manning llenado parcial caudal máximo circular'], oxigeno: ['OD', 'Streeter Phelps DBO déficit río vertimiento'],
    cono: ['α', 'cónicas circunferencia elipse parábola hipérbola corte'], elementos: ['2' + i('a'), 'foco vértice directriz excentricidad'], general: ['Δ', 'rotación discriminante segundo grado'], epsilon: ['ε, δ', 'definición formal límite tolerancia'], lhopital: [i('N') + '′/' + i('D') + '′', 'hospital indeterminada'], diferenciales: [i('dy'), 'aproximación lineal error propagación'], taylor: ['Σ', 'polinomio serie aproximación'], teoremas: [i('c'), 'Bolzano Rolle Lagrange valor intermedio valor medio'], newton: [i('x') + '<sub>n</sub>', 'raíces iteración método numérico'],
  };
  for (const k in S) E[k] = { ...E[k], sim: S[k][0], claves: S[k][1] };
})(typeof window !== 'undefined' ? window : globalThis);

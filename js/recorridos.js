/* Recorridos: módulos en orden para responder una pregunta concreta. La portada muestra los que tienen al menos tres módulos;
   al entrar por uno, «Anterior» y «Siguiente» siguen su orden (#razones;recorrido=tanque).
   Para el recorrido de una clase, agrega una línea: [id, nombre, de qué trata, módulos]. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {});
  const L = (CALC.RECORRIDOS = [
    ['derivar', 'Del límite a la derivada', 'Qué es un límite, por qué hace falta y cómo se llega a las reglas para derivar.', ['limites', 'continuidad', 'derivada', 'reglas', 'cadena', 'logaritmica']],
    ['graficar', 'Graficar sin tabla de valores', 'Qué se mira en una función y en qué orden: dominio, asíntotas, crecimiento y concavidad.', ['dominio', 'asintotas', 'graficas', 'extremos', 'estudio']],
    ['tanque', 'Un tanque que se llena y se vacía', 'Del nivel que se mide al caudal que entra o sale, y del caudal al tiempo de vaciado.', ['derivada', 'razones', 'vaciado', 'mezcla', 'regulacion']],
    ['canal', 'Diseñar una conducción', 'Con qué forma y qué diámetro se conduce más agua al menor costo.', ['cuadratica', 'optimizacion', 'canal', 'tuberia', 'diametro', 'energia']],
    ['crecida', 'Una crecida en el río', 'De la lluvia al caudal: cuándo llega el máximo y cuándo empieza a bajar más despacio.', ['infiltracion', 'superior', 'hidrograma', 'regulacion']],
    ['contaminante', 'Un contaminante en el agua', 'Cómo decae, cómo se mezcla y cuándo le falta más oxígeno al río.', ['exponencial', 'mezcla', 'asintotas', 'oxigeno']],
    ['datos', 'De los datos al modelo', 'Ajustar una función a unas mediciones y leer en ella la razón de cambio y su error.', ['modelos', 'exponencial', 'logistica', 'vertedero', 'diferenciales']],
  ]);
  /** El recorrido con los módulos que existen: { id, t, d, l }, o null si no existe o quedan menos de tres. */
  CALC.recorrido = (id) => { const x = L.find((r) => r[0] === id), l = x ? x[3].map((i) => CALC.MODULOS.find((m) => m.id === i)).filter(Boolean) : []; return l.length >= 3 ? { id, t: x[1], d: x[2], l } : null; };
  CALC.recorridos = () => L.map((x) => CALC.recorrido(x[0])).filter(Boolean);
})(typeof window !== 'undefined' ? window : globalThis);

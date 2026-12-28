/* Comprobaciones contra valores que no salen de este código. Las derivadas de referencia se calcularon con SymPy 1.x. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), Q = CALC.motor, d = (f, x) => () => Q.val(Q.der(Q.leer(f)), x);
  CALC.CASOS = [
    { grupo: 'motor', que: 'Derivada de x^2*sen(x) en x = 2', calc: d('x^2*sen(x)', 2), ref: 1.97260236, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de (x^2+1)/(x-3) en x = 5', calc: d('(x^2+1)/(x-3)', 5), ref: -1.5, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de e^(-x^2) en x = 0,5', calc: d('e^(-x^2)', 0.5), ref: -0.778800783, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de ln(x)/x en x = 2', calc: d('ln(x)/x', 2), ref: 0.0767132049, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de raiz(x^2+1) en x = 3', calc: d('raiz(x^2+1)', 3), ref: 0.948683298, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de sen(x)^2 en x = 1', calc: d('sen(x)^2', 1), ref: 0.909297427, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de x^x en x = 2', calc: d('x^x', 2), ref: 6.77258872, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de arctan(2x) en x = 1', calc: d('arctan(2x)', 1), ref: 0.4, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de tan(x) en x = 1', calc: d('tan(x)', 1), ref: 3.42551882, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de (2x-1)^5 en x = 1,5', calc: d('(2x-1)^5', 1.5), ref: 160, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de 2^x en x = 3', calc: d('2^x', 3), ref: 5.54517744, tol: 1e-6, fuente: 'SymPy' },
    { grupo: 'motor', que: 'Derivada de arcsen(x/2) en x = 1', calc: d('arcsen(x/2)', 1), ref: 0.577350269, tol: 1e-6, fuente: 'SymPy' },
  ];
  // Tabla de derivadas en x = 0,7, con SymPy
  for (const [f, ref] of [['x^3', 1.47], ['raiz(x)', 0.5976143046672], ['1/x', -2.040816326531], ['e^x', 2.01375270747], ['2^x', 1.126020916875], ['ln(x)', 1.428571428571], ['log(x)', 0.6204206884332], ['sen(x)', 0.7648421872845], ['cos(x)', -0.6442176872377], ['tan(x)', 1.709449715863], ['cot(x)', -2.409543167952], ['sec(x)', 1.101257742402], ['csc(x)', -1.842920266932], ['arcsen(x)', 1.400280084028], ['arccos(x)', -1.400280084028], ['arctan(x)', 0.6711409395973]]) CALC.CASOS.push({ grupo: 'tabla', que: `Derivada de ${f} en x = 0,7`, calc: d(f, 0.7), ref, tol: 1e-9, fuente: 'SymPy' });
  CALC.verificar = () => CALC.CASOS.map((c) => { let v; try { v = c.calc(); } catch (e) { v = NaN; } return { ...c, v, ok: Math.abs(v - c.ref) <= (c.tol || 0) + 1e-12 }; });
})(typeof window !== 'undefined' ? window : globalThis);

/* U3. Función racional: asíntotas, huecos y límites al infinito. */
(function () {
  const { motor: M } = CALC, { N, frac, recta } = M;
  const pol = (a, b, c) => { const t = [[a, '<i>x</i>²'], [b, '<i>x</i>'], [c, '']].filter((q) => q[0]); return t.map(([k, x], i) => (i ? (k < 0 ? ' − ' : ' + ') : k < 0 ? '−' : '') + (Math.abs(k) === 1 && x ? '' : N(Math.abs(k))) + x).join('') || '0'; };
  const raices = (a, b, c) => { if (a) { const d = b * b - 4 * a * c; if (d < 0) return []; if (d === 0) return [[-b / (2 * a), 2]]; const s = Math.sqrt(d); return [[(-b - s) / (2 * a), 1], [(-b + s) / (2 * a), 1]].sort((p, q) => p[0] - q[0]); } return b ? [[-c / b, 1]] : []; };
  const gr = (a, b) => (a ? 2 : b ? 1 : 0), S = (v) => (v === Infinity ? '+∞' : v === -Infinity ? '−∞' : N(v));
  function analiza(p) {
    const { a, b, c, d, e, g } = p; if (!d && !e && !g) throw new Error('El denominador no puede ser cero: cambia alguno de sus coeficientes.'); if (!a && !b && !c) throw new Error('Con el numerador en cero la función vale 0 siempre. Cambia algún coeficiente.');
    const Nx = (x) => a * x * x + b * x + c, D = (x) => d * x * x + e * x + g, f = (x) => { const q = D(x); return Math.abs(q) < 1e-12 ? NaN : Nx(x) / q; }, rn = raices(a, b, c), V = [], H = [];
    for (const [r, m] of raices(d, e, g)) { const z = rn.find((q) => Math.abs(q[0] - r) < 1e-9), k = z ? z[1] : 0; if (k >= m) H.push([r, k > m ? 0 : m === 2 ? a / d : (2 * a * r + b) / (2 * d * r + e)]); else { const ep = 1e-5; V.push([r, f(r - ep) > 0 ? Infinity : -Infinity, f(r + ep) > 0 ? Infinity : -Infinity]); } }
    const n = gr(a, b), m = gr(d, e), ln = [c, b, a][n], ld = [g, e, d][m], q = ln / ld; let L, obl = null;
    if (n < m) L = [0, 0]; else if (n === m) L = [q, q]; else L = (n - m) % 2 ? [q > 0 ? -Infinity : Infinity, q > 0 ? Infinity : -Infinity] : [q > 0 ? Infinity : -Infinity, q > 0 ? Infinity : -Infinity];
    if (n === 2 && m === 1) { const k = a / e; obl = [k, (b - k * g) / e]; }
    const hor = n <= m ? L[0] : null; return { f, V, H, n, m, ln, ld, L, obl, hor, ex: frac(pol(a, b, c), pol(d, e, g)), num: pol(a, b, c), den: pol(d, e, g) };
  }
  const co = (id, et, ini) => ({ id, et, min: -6, max: 6, paso: 1, ini });

  CALC.modulo({
    id: 'asintotas', grupo: 's2', unidad: 'U3', orden: 3, corto: 'Asíntotas e infinito', titulo: 'Asíntotas y límites al infinito',
    idea: 'Cuando |x| crece, un cociente de polinomios se comporta como el cociente de sus términos de mayor grado. Cerca de un cero del denominador que no se cancela, la función no está acotada.',
    controles: [co('a', 'Numerador: coeficiente de x²', 2), co('b', 'Numerador: coeficiente de x', 0), co('c', 'Numerador: término independiente', -3), co('d', 'Denominador: coeficiente de x²', 1), co('e', 'Denominador: coeficiente de x', 0), co('g', 'Denominador: término independiente', -4)],
    escenarios: [['Dos verticales y una horizontal', { a: 2, b: 0, c: -3, d: 1, e: 0, g: -4 }], ['Discontinuidad evitable', { a: 1, b: 0, c: -4, d: 0, e: 1, g: -2 }], ['Asíntota oblicua', { a: 1, b: 0, c: 1, d: 0, e: 1, g: -1 }], ['Horizontal en y = 0', { a: 0, b: 3, c: 0, d: 1, e: 0, g: 1 }], ['Evitable e infinita', { a: 0, b: 1, c: -2, d: 1, e: 0, g: -4 }]],
    calcular: analiza,
    resultados: (r) => [['Cuando x tiende a +∞', S(r.L[1]), '', { principal: 1 }], ['Cuando x tiende a −∞', S(r.L[0]), '', { principal: 1 }], ['Asíntotas verticales', r.V.length ? r.V.map((v) => `x = ${N(v[0])}`).join(' y ') : 'ninguna'], ['Asíntota horizontal', r.hor === null ? 'ninguna' : `y = ${N(r.hor)}`], ['Asíntota oblicua', r.obl ? `y = ${recta(...r.obl)}` : 'ninguna'], ['Discontinuidades evitables', r.H.length ? r.H.map((h) => `(${N(h[0])}; ${N(h[1])})`).join(' y ') : 'ninguna']],
    viendo: (r) => (r.V.length ? `Cada plano rosado marca una asíntota vertical: en x = ${N(r.V[0][0])} la función tiende a ${S(r.V[0][1])} por la izquierda y a ${S(r.V[0][2])} por la derecha.` : r.H.length ? 'El denominador se anula, pero el factor se cancela con el numerador: es una discontinuidad evitable y no una asíntota.' : 'El denominador no se anula en ningún real: la función es continua en toda la recta.') + (r.hor !== null ? ` Cuando x tiende a ±∞, la función tiende a ${N(r.hor)}.` : r.obl ? ' Cuando x tiende a ±∞, la curva se aproxima a la asíntota oblicua.' : ' Cuando x tiende a ±∞, la función no está acotada.'),
    ojo: 'No todo cero del denominador produce una asíntota. Si el mismo factor está en el numerador con igual o mayor multiplicidad, se cancela y la discontinuidad es evitable.',
    modelo: (r) => [{ t: 'La función', f: `<i>f</i>(<i>x</i>) = ${r.ex}` }, { t: 'Al infinito: comparar grados', f: 'Grado menor en el numerador: 0. Grados iguales: cociente de los coeficientes principales. Grado mayor en el numerador: ±∞.', s: `Grado ${r.n} en el numerador y ${r.m} en el denominador${r.n === r.m ? `: ${N(r.ln)} ÷ ${M.par(r.ld)} = <b>${N(r.hor)}</b>` : r.n < r.m ? ': el límite es <b>0</b>' : `: <b>${S(r.L[1])}</b> hacia la derecha`}` }, { t: 'Discontinuidades: ceros del denominador', f: `${r.den} = 0`, s: r.V.length + r.H.length ? [...r.V.map((v) => `<i>x</i> = ${N(v[0])}: <b>asíntota</b>`), ...r.H.map((h) => `<i>x</i> = ${N(h[0])}: el factor se cancela, <b>hueco</b>`)].join('; ') : 'No tiene solución real: <b>no hay asíntotas verticales</b>' }, ...(r.obl ? [{ t: 'Oblicua: dividir los polinomios', f: '<i>f</i>(<i>x</i>) = <i>mx</i> + <i>n</i> + residuo ÷ divisor', s: `<i>y</i> = <b>${recta(...r.obl)}</b>` }] : [])],
    grafica(r) { const pt = M.muestra(r.f, -10, 10, 320, [...r.V, ...r.H].map((v) => v[0])), [a, b] = M.ventana(pt, [r.hor ?? NaN, ...r.H.map((h) => h[1])], 14); return { titulo: r.V.length ? `Discontinuidad infinita en ${r.V.map((v) => `x = ${N(v[0])}`).join(' y ')}` : r.H.length ? 'Discontinuidad evitable, sin asíntota vertical' : 'No tiene asíntotas verticales', ejeX: { et: 'x', min: -10, max: 10 }, ejeY: { et: 'f(x)', min: a, max: b }, series: [{ nombre: 'f(x)', color: 1, puntos: pt }, ...(r.obl ? [{ nombre: 'Asíntota oblicua', corto: 'oblicua', color: 2, guion: true, puntos: [[-10, r.obl[1] - 10 * r.obl[0]], [10, r.obl[1] + 10 * r.obl[0]]] }] : [])], refs: [...r.V.map((v) => ({ x: v[0], et: `x = ${N(v[0])}` })), ...(r.hor !== null ? [{ y: r.hor, et: `y = ${N(r.hor)}` }] : [])], puntos: r.H.map((h) => ({ x: h[0], y: h[1], hueco: true, et: 'evitable' })) }; },
    reto(z) {
      const t = z.ent(1, 5), a = z.ent(2, 9), b = z.ent(2, 9), c = z.ent(1, 9), d = z.ent(1, 6);
      if (t === 1) return { q: `Calcula el límite de (${a}x² − ${c}x) ÷ (${b}x² + ${d}) cuando x tiende a infinito.`, r: a / b, e: `Los grados son iguales: ${a} ÷ ${b} = ${N(a / b)}.` };
      if (t === 2) return { q: `Calcula el límite de (${a}x + ${c}) ÷ (${b}x² + ${d}) cuando x tiende a infinito.`, r: 0, tol: 0, abs: 0.001, e: 'El grado de abajo es mayor, entonces el cociente se acerca a 0.' };
      if (t === 3) return { q: `¿En qué valor de x tiene su asíntota vertical f(x) = (x + ${c}) ÷ (${a}x − ${a * b + 1})?`, r: (a * b + 1) / a, e: `${a}x − ${a * b + 1} = 0 da x = ${N((a * b + 1) / a)}, y el numerador ahí no es cero.` };
      if (t === 4) return { q: `f(x) = (x² − ${a * a}) ÷ (x² − ${a}x) tiene un hueco en x = ${a}. ¿A qué altura está?`, r: 2, tol: 0, abs: 0.01, e: `(x − ${a})(x + ${a}) ÷ (x(x − ${a})) = (x + ${a}) ÷ x. En x = ${a} da ${2 * a} ÷ ${a} = 2.` };
      return { q: `Calcula el límite de √(${a * a}x² + ${c}) ÷ (${b}x) cuando x tiende a más infinito.`, r: a / b, e: `Para x grande y positivo, la raíz se comporta como ${a}x. El límite es ${a} ÷ ${b} = ${N(a / b)}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); o.pared = [0, 1].map(() => { const m = T.caja(0.05, 1, 0.9, T.C.tan, { op: 0.5, emis: 0.5 }); g.add(m); return m; }); return o; },
      actualizar(o, r) {
        const T = CALC.tres, pt = M.muestra(r.f, -10, 10, 340, [...r.V, ...r.H].map((v) => v[0])), [a, b] = M.ventana(pt, [r.hor ?? NaN, ...r.H.map((h) => h[1])], 12); o.empieza([-10, 10, a, b]); o.curva('f', pt, T.C.f);
        o.pared.forEach((m, i) => { const v = r.V[i]; m.visible = !!v && Math.abs(v[0]) < 10; if (v) { m.scale.y = o.h; m.position.set(o.X(v[0]), o.h / 2, 0); if (m.visible) o.letra('v' + i, o.X(v[0]), o.h + 0.05, `x = ${N(v[0])}`, { alto: 0.34, fondo: 'rgba(30,20,62,.78)' }); } });
        if (r.hor !== null) { o.segm('h', -10, r.hor, 10, r.hor, T.C.g, 0.025, 0); o.texto('th', 8.4, r.hor, `y = ${N(r.hor)}`, { dy: 0.3 }); } if (r.obl) o.recta('o', 0, Math.max(a, Math.min(b, r.obl[1])), r.obl[0], T.C.g, { L: 12, r: 0.025, z: 0 });
        r.H.forEach((h, i) => { o.hueco('u' + i, h[0], h[1], T.C.ok, 0.18); o.texto('w' + i, h[0], h[1], 'evitable'); }); o.b = o.punto('b', 0, 0, T.C.tan, 0.14); o.r = r; o.termina();
      },
      animar(o, t) { const x = -10 + ((t * 2) % 20), y = o.r.f(x); o.b.visible = Number.isFinite(y) && o.dentro(x, y); if (o.b.visible) o.b.position.set(o.X(x), o.Y(y), 0.36); } },
    casos: [{ que: 'Horizontal de (2x² − 3) ÷ (x² − 4)', calc: () => analiza({ a: 2, b: 0, c: -3, d: 1, e: 0, g: -4 }).hor, ref: 2, tol: 0, fuente: 'Cociente de coeficientes' }, { que: 'Oblicua de (x² + 1) ÷ (x − 1): corte', calc: () => analiza({ a: 1, b: 0, c: 1, d: 0, e: 1, g: -1 }).obl[1], ref: 1, tol: 0, fuente: 'División a mano: x + 1' }, { que: 'Hueco de (x² − 4) ÷ (x − 2): altura', calc: () => analiza({ a: 1, b: 0, c: -4, d: 0, e: 1, g: -2 }).H[0][1], ref: 4, tol: 1e-9, fuente: 'Factorización a mano' }],
  });
})();

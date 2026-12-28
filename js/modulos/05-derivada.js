/* U4. La derivada como límite de la pendiente secante. */
(function () {
  const { motor: M } = CALC, { N, par, sg, recta, frac } = M;
  const Q = { x2: ['x²', 'x^2'], x3: ['x³', 'x^3'], raiz: ['√x', 'raiz(x)'], inv: ['1/x', '1/x'], sen: ['sen x', 'sen(x)'], exp: ['eˣ', 'e^x'], ln: ['ln x', 'ln(x)'] };
  for (const k in Q) { const a = M.leer(Q[k][1]), d = M.der(a); Q[k] = { t: Q[k][0], a, d, f: (x) => M.val(a, x), g: (x) => M.val(d, x), h: M.html(a), hd: M.html(d) }; }
  const pos = ['raiz', 'ln', 'inv'];
  CALC.modulo({
    id: 'derivada', grupo: 's2', unidad: 'U4', orden: 5, corto: 'Definición de derivada', titulo: 'La derivada: de la secante a la tangente',
    idea: 'La derivada es el límite del cociente incremental: la pendiente a la que tienden las rectas secantes cuando h tiende a 0.',
    controles: [{ id: 'f', et: 'Función', tipo: 'lista', ini: 'x2', ops: Object.entries(Q).map(([k, v]) => [k, v.t]), al: (p) => (pos.includes(p.f) && p.x0 < 0.5 ? { x0: 1 } : {}) }, { id: 'x0', et: 'Punto x₀', min: -2, max: 3, paso: 0.1, ini: 1 }, { id: 'h', et: 'Separación h', min: 0.001, max: 2, log: true, ini: 1.2, ayuda: 'Al reducirla, la secante tiende a la tangente.' }, { id: 'lado', et: 'Lado en que se toma h', tipo: 'lista', ini: 'der', ops: [['der', 'A la derecha'], ['izq', 'A la izquierda']] }],
    escenarios: [['Parábola, h grande', { f: 'x2', x0: 1, h: 1.2, lado: 'der' }], ['Parábola, h pequeño', { f: 'x2', x0: 1, h: 0.01, lado: 'der' }], ['Seno en 0', { f: 'sen', x0: 0, h: 1.5, lado: 'der' }], ['Pendiente negativa', { f: 'inv', x0: 1, h: 1, lado: 'der' }], ['Exponencial', { f: 'exp', x0: 0, h: 1, lado: 'der' }]],
    calcular(p) {
      const q = Q[p.f], h = p.lado === 'der' ? p.h : -p.h, x1 = p.x0 + h;
      if (pos.includes(p.f)) { if (p.f === 'inv' ? p.x0 === 0 : p.x0 <= 0) throw new Error(`En x₀ = ${N(p.x0)} esta función no tiene derivada: escoge un x₀ ${p.f === 'inv' ? 'distinto de cero' : 'positivo'}.`); if (p.f === 'raiz' ? x1 < 0 : p.f === 'ln' ? x1 <= 0 : x1 * p.x0 <= 0) throw new Error('El segundo punto cae fuera del tramo donde existe la función: usa un h más pequeño.'); }
      const y0 = q.f(p.x0), y1 = q.f(x1), sec = (y1 - y0) / h, m = q.g(p.x0); return { q, h, x1, y0, y1, sec, m, b: y0 - m * p.x0, err: sec - m };
    },
    resultados: (r) => [['Pendiente de la secante', N(r.sec, 5), '', { principal: 1 }], ['Derivada (tangente)', N(r.m, 5), '', { principal: 1 }], ['Diferencia', N(r.err, 3)], ['Recta tangente', `y = ${recta(r.m, r.b)}`], ['Función derivada', r.q.hd]],
    revision: (r) => [{ ok: Math.abs(r.err) < 0.0101, t: Math.abs(r.err) < 0.0101 ? 'La pendiente de la secante se aparta 0,01 o menos de la derivada.' : `La pendiente de la secante todavía se aparta ${N(Math.abs(r.err), 3)} de la derivada: acerca los puntos.` }, { ok: null, t: r.m > 1e-9 ? 'Derivada positiva: la función crece en ese punto.' : r.m < -1e-9 ? 'Derivada negativa: la función decrece en ese punto.' : 'Derivada cero: la tangente es horizontal.' }],
    viendo: (r, p) => `La recta celeste es la secante por los dos puntos y la rosada, la tangente. Con h = ${N(p.h, 3)} sus pendientes ${Math.abs(r.err) < 0.01 ? 'difieren en menos de 0,01' : `difieren en ${N(Math.abs(r.err), 3)}`}. El punto blanco recorre los valores intermedios de h.`,
    ojo: 'No se puede sustituir h = 0 en el cociente incremental, porque resulta 0/0. Primero se simplifica y después se toma el límite.',
    modelo: (r, p) => [{ t: 'Definición', f: `<i>f</i>′(<i>x</i>₀) = lím<sub><i>h</i>→0</sub> ${frac('<i>f</i>(<i>x</i>₀ + <i>h</i>) − <i>f</i>(<i>x</i>₀)', '<i>h</i>')}` }, { t: 'Con el h escogido', f: `<i>f</i>(<i>x</i>) = ${r.q.h}`, s: `${frac(`${N(r.y1, 5)} − ${par(r.y0, 5)}`, N(r.h, 3))} = <b>${N(r.sec, 5)}</b>` }, { t: 'En el límite', f: `<i>f</i>′(<i>x</i>) = ${r.q.hd}`, s: `<i>f</i>′(${N(p.x0)}) = <b>${N(r.m, 5)}</b>` }, { t: 'Recta tangente', f: '<i>y</i> = <i>f</i>(<i>x</i>₀) + <i>f</i>′(<i>x</i>₀)·(<i>x</i> − <i>x</i>₀)', s: `<i>y</i> = ${N(r.y0)}${sg(r.m)}·(<i>x</i> − ${par(p.x0)}) = <b>${recta(r.m, r.b)}</b>` }],
    grafica(r, p) { const s = r.h > 0 ? 1 : -1, pt = [], t = []; for (let i = 0; i <= 60; i++) { const h = 0.001 + (2 * i) / 60, x = p.x0 + s * h, y = r.q.f(x); if (!Number.isFinite(y) || (pos.includes(p.f) && x * p.x0 <= 0)) break; pt.push([h, (y - r.y0) / (s * h)]); } t.push([0, r.m], [2, r.m]); return { titulo: `Cuando h tiende a 0, la pendiente tiende a ${N(r.m)}`, ejeX: { et: 'h', min: 0, max: 2 }, ejeY: { et: 'pendiente', min: Math.min(0, r.m, ...pt.map((q) => q[1])) * 1.15 - 0.1, max: Math.max(0, r.m, ...pt.map((q) => q[1])) * 1.15 + 0.1 }, series: [{ nombre: 'Pendiente de la secante', corto: 'secante', color: 1, puntos: pt }, { nombre: 'Derivada', color: 2, guion: true, puntos: t }], puntos: [{ x: p.h, y: r.sec, et: N(r.sec) }] }; },
    reto(z) {
      const t = z.ent(1, 5), a = z.ent(2, 6), b = z.ent(1, 7), x = z.ent(1, 4);
      if (t === 1) return { q: `Halla la pendiente de la recta tangente a f(x) = ${a}x² − ${b}x en x = ${x}.`, r: 2 * a * x - b, tol: 0, abs: 0.01, e: `f′(x) = ${2 * a}x − ${b}, y f′(${x}) = ${2 * a * x - b}.` };
      if (t === 2) return { q: `Para f(x) = x², calcula la pendiente de la secante entre x = ${x} y x = ${x} + 0,1.`, r: 2 * x + 0.1, tol: 0.004, e: `((${N(x + 0.1)})² − ${x * x}) ÷ 0,1 = ${N(2 * x + 0.1)}. La tangente tiene pendiente ${2 * x}.` };
      if (t === 3) return { q: `La recta tangente a f(x) = x² + ${b} en x = ${a} corta el eje y. ¿A qué altura?`, r: b - a * a, tol: 0, abs: 0.01, e: `f(${a}) = ${a * a + b} y f′(${a}) = ${2 * a}. En x = 0: ${a * a + b} − ${2 * a}·${a} = ${N(b - a * a)}.` };
      if (t === 4) return { q: `Un objeto está en s(t) = ${a}t² + ${b}t metros, con t en segundos. ¿Cuál es su velocidad en t = ${x} s?`, r: 2 * a * x + b, un: 'm/s', tol: 0, abs: 0.01, e: `s′(t) = ${2 * a}t + ${b}, y s′(${x}) = ${2 * a * x + b} m/s.` };
      return { q: `¿En qué valor de x la tangente a f(x) = x² − ${2 * a}x + ${b} es horizontal?`, r: a, tol: 0, abs: 0.01, e: `f′(x) = 2x − ${2 * a} = 0, entonces x = ${a}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) { const T = CALC.tres, A = pos.includes(p.f) && p.x0 > 0 ? 0 : p.x0 - 3, B = Math.max(p.x0, r.x1) + 1.4, pt = M.muestra(r.q.f, A, B, 200, p.f === 'inv' ? [0] : []), [a, b] = M.ventana(pt, [r.y0, r.y1, Math.max(r.y0, r.y1) + 0.6], 9); o.empieza([A, B, a, b]); o.curva('f', pt, T.C.f); o.recta('s', (p.x0 + r.x1) / 2, (r.y0 + r.y1) / 2, r.sec, T.C.g, { L: 7, r: 0.032, z: 0.42 }); o.recta('t', p.x0, r.y0, r.m, T.C.tan, { L: 5, r: 0.045 }); o.punto('q', r.x1, r.y1, T.C.g, 0.13, 0.42); o.punto('p', p.x0, r.y0, T.C.tan, 0.16, 0.42); o.texto('l', p.x0, r.y0, `m = ${N(r.m, 3)}`, { dx: r.m > 0 ? 0.75 : -0.75, dy: -0.35 }); o.b = o.punto('b', r.x1, r.y1, '#FFFFFF', 0.09, 0.45); o.r = r; o.x0 = p.x0; o.termina(); },
      animar(o, t) { const u = Math.min(1, ((t % 4) / 4) * 1.3), x = o.x0 + o.r.h * (1 - u), y = o.r.q.f(x); o.b.visible = o.dentro(x, y); o.b.position.set(o.X(x), o.Y(y), 0.45); } },
    casos: [{ que: 'Secante de x² entre 1 y 1,001', calc: () => (1.001 ** 2 - 1) / 0.001, ref: 2.001, tol: 1e-9, fuente: 'A mano: 2x + h' }],
  });
})();

/* Complementario (fuera del programa). Aproximación lineal y diferenciales. */
(function () {
  const { motor: M } = CALC, { N, par, sg, recta } = M;
  const Q = { raiz: ['√x', 'raiz(x)'], cub: ['∛x', 'cbrt(x)'], inv: ['1/x', '1/x'], ln: ['ln x', 'ln(x)'], x2: ['x²', 'x^2'], x3: ['x³', 'x^3'], exp: ['eˣ', 'e^x'], sen: ['sen x', 'sen(x)'] };
  for (const k in Q) { const a = M.leer(Q[k][1]), d = M.der(a); Q[k] = { t: Q[k][0], f: (x) => M.val(a, x), g: (x) => M.val(d, x), h: M.html(a), hd: M.html(d) }; }
  CALC.modulo({
    id: 'diferenciales', grupo: 'comp', unidad: '', orden: 40.6, corto: 'Diferenciales', titulo: 'Aproximación lineal y diferenciales',
    idea: 'Cerca de un punto conocido la función se puede sustituir por su recta tangente: la diferencial dy aproxima el incremento Δy con un error de segundo orden en dx.',
    controles: [{ id: 'f', et: 'Función', tipo: 'lista', ini: 'raiz', ops: Object.entries(Q).map(([k, v]) => [k, v.t]) }, { id: 'a', et: 'a: punto conocido', min: 1, max: 9, paso: 0.5, ini: 4 }, { id: 'dx', et: 'dx: incremento de x', min: -0.9, max: 2, paso: 0.05, ini: 1 }],
    escenarios: [['√5 desde √4', { f: 'raiz', a: 4, dx: 1 }], ['√4,1 desde √4', { f: 'raiz', a: 4, dx: 0.1 }], ['ln 1,2', { f: 'ln', a: 1, dx: 0.2 }], ['2,05 al cubo', { f: 'x3', a: 2, dx: 0.05 }], ['dx grande', { f: 'x3', a: 1, dx: 2 }]],
    calcular(p) { const q = Q[p.f], y = q.f(p.a), m = q.g(p.a), dy = m * p.dx, Y = q.f(p.a + p.dx), D = Y - y, L = y + dy, er = Y - L, rel = Math.abs(Y) > 1e-9 ? Math.abs(er / Y) * 100 : null; return { q, y, m, dy, Y, D, L, er, rel, x: p.a + p.dx }; },
    resultados: (r) => [['Aproximación con la tangente', N(r.L, 6), '', { principal: 1 }], ['Valor real', N(r.Y, 6)], ['dy, incremento de la tangente', N(r.dy, 5)], ['Δy, incremento de la función', N(r.D, 5)], ['Error', r.rel === null ? N(r.er, 3) : `${N(r.rel, 3)} %`]],
    revision: (r) => (r.rel === null ? [] : [{ ok: r.rel < 1, t: r.rel < 1 ? 'El error de la aproximación es menor que 1 %.' : `El error de la aproximación es de ${N(r.rel, 3)} %: el incremento es grande para usar la recta.` }]),
    viendo: (r) => `Desde el punto de tangencia se avanza dx. La función llega a ${N(r.Y)} y la recta tangente, a ${N(r.L)}. El segmento naranja es el error de la aproximación${Math.abs(r.er) < 1e-9 ? ', que aquí es cero' : ''}.`,
    ojo: 'dy y Δy no son iguales: Δy es el incremento de la función y dy, el de la recta tangente. Solo se aproximan cuando dx es pequeño.',
    modelo: (r, p) => [{ t: 'Linealización', f: '<i>L</i>(<i>x</i>) = <i>f</i>(<i>a</i>) + <i>f</i>′(<i>a</i>)·(<i>x</i> − <i>a</i>)', s: `<i>L</i>(<i>x</i>) = <b>${recta(r.m, r.y - r.m * p.a)}</b>` }, { t: 'Diferencial', f: '<i>dy</i> = <i>f</i>′(<i>x</i>)·<i>dx</i>', s: `<i>f</i>′(<i>x</i>) = ${r.q.hd}; <i>dy</i> = ${N(r.m, 5)} × ${par(p.dx)} = <b>${N(r.dy, 5)}</b>` }, { t: 'Aproximar', f: '<i>f</i>(<i>a</i> + <i>dx</i>) ≈ <i>f</i>(<i>a</i>) + <i>dy</i>', s: `<i>f</i>(${N(r.x)}) ≈ ${N(r.y, 5)}${sg(r.dy, 5)} = <b>${N(r.L, 6)}</b>` }],
    grafica(r, p) { const pt = [], n = 80, A = Math.max(-0.9, -p.a + 0.05); for (let i = 0; i <= n; i++) { const d = A + ((2 - A) * i) / n; pt.push([d, Math.abs(r.q.f(p.a + d) - r.y - r.m * d)]); } const mx = Math.max(...pt.map((q) => q[1]), 1e-9); return { titulo: 'El error es de segundo orden en dx', ejeX: { et: 'dx', min: A, max: 2 }, ejeY: { et: '|Δy − dy|', min: 0, max: mx * 1.1 }, series: [{ nombre: 'Error', color: 3, area: true, puntos: pt }], puntos: [{ x: p.dx, y: Math.abs(r.er), et: N(Math.abs(r.er), 3) }] }; },
    reto(z) {
      const t = z.ent(1, 4), n = z.ent(3, 10), d = z.ent(1, 3);
      if (t === 1) return { q: `Aproxima √${n * n + d} con la recta tangente en ${n * n}. Escribe al menos cuatro cifras.`, r: n + d / (2 * n), tol: 0.0002, e: `√${n * n} = ${n} y f′ = 1 ÷ (2·${n}). Entonces ${n} + ${d} ÷ ${2 * n} = ${N(n + d / (2 * n), 5)}.` };
      if (t === 2) return { q: `El lado de un tanque cúbico mide ${n} m con un error de ${d} cm. ¿Cuál es el error aproximado de su volumen, en m³?`, r: (3 * n * n * d) / 100, un: 'm³', e: `dV = 3L²·dL = 3·${n * n}·${N(d / 100)} = ${N((3 * n * n * d) / 100)} m³.` };
      if (t === 3) return { q: `El radio de una tubería se mide con un error de ${d} %. ¿Qué porcentaje de error aproximado tiene el área de su sección?`, r: 2 * d, un: '%', tol: 0, abs: 0.05, e: `A = πr², dA/A = 2·dr/r = 2·${d} % = ${2 * d} %.` };
      return { q: `Si y = x³ − ${n}x, ¿cuánto vale dy cuando x = ${d + 1} y dx = 0,1?`, r: (3 * (d + 1) ** 2 - n) * 0.1, tol: 0.02, abs: 0.002, e: `dy = (3x² − ${n})·dx = (${3 * (d + 1) ** 2} − ${n})·0,1 = ${N((3 * (d + 1) ** 2 - n) * 0.1)}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) { const T = CALC.tres, e = Math.max(0.35, Math.abs(p.dx) * 0.6), A = Math.max(0.02, Math.min(p.a, r.x) - e), B = Math.max(p.a, r.x) + e, pt = M.muestra(r.q.f, A, B, 160), ys = [...pt.map((q) => q[1]), r.L], a0 = Math.min(...ys), b0 = Math.max(...ys), d = (b0 - a0) * 0.16, a = a0 - d, b = b0 + d; o.empieza([A, B, a, b]); o.curva('f', pt, T.C.f); o.recta('t', p.a, r.y, r.m, T.C.tan, { L: 12, r: 0.035 }); o.punto('p', p.a, r.y, T.C.tan); o.segm('dx', p.a, r.y, r.x, r.y, T.C.g, 0.035); o.segm('dy', r.x, r.y, r.x, r.L, T.C.g, 0.035); if (Math.abs(o.Y(r.L) - o.Y(r.Y)) > 0.02) o.segm('er', r.x, r.L, r.x, r.Y, T.C.mal, 0.07); o.punto('q', r.x, r.Y, T.C.f, 0.12); o.punto('l', r.x, r.L, T.C.tan, 0.1); if (p.dx) { o.texto('ldx', (p.a + r.x) / 2, r.y, 'dx', { dy: r.dy >= 0 ? -0.28 : 0.28, alto: 0.32, color: T.C.g }); o.texto('ldy', r.x, (r.y + r.L) / 2, 'dy', { dx: p.dx > 0 ? 0.4 : -0.4, dy: 0, alto: 0.32, color: T.C.g }); } o.termina(); } },
    casos: [{ que: '√4,1 con la tangente en 4', calc: () => 2 + 0.25 * 0.1, ref: 2.025, tol: 1e-12, fuente: 'A mano; el valor real es 2,02485' }],
  });
})();

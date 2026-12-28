/* U2. Modelos matemáticos: ajuste de funciones a datos por mínimos cuadrados. */
(function () {
  const { motor: M, formato: F } = CALC, { N, sg, frac } = M, x_ = '<i>x</i>', suma = (l, f) => l.reduce((a, q) => a + f(q), 0);
  // Datos ilustrativos, con la dispersión de una medición. No corresponden a un sitio real.
  const D = {
    tan: { t: 'Llenado de un tanque', x: ['Tiempo', 'min'], y: ['Volumen', 'm³'], m: 'lin', x0: '45', P: [[0, 5], [10, 11.1], [20, 16.8], [30, 23.2], [40, 28.9], [50, 35.1], [60, 40.8]] },
    bom: { t: 'Curva de una bomba', x: ['Caudal', 'L/s'], y: ['Altura de bombeo', 'm'], m: 'cua', x0: '18', P: [[0, 42], [5, 41.2], [10, 38.9], [15, 35.1], [20, 29.6], [25, 22.4], [30, 13.9]] },
    clo: { t: 'Cloro residual en un tanque', x: ['Tiempo', 'h'], y: ['Cloro', 'mg/L'], m: 'exp', x0: '10', P: [[0, 2], [2, 1.55], [4, 1.25], [6, 0.96], [8, 0.78], [12, 0.46], [16, 0.3], [24, 0.11]] },
    pob: { t: 'Población de un municipio', x: ['Tiempo', 'años'], y: ['Población', 'miles'], m: 'exp', x0: '30', P: [[0, 12.1], [5, 13.9], [10, 15.8], [15, 18.3], [20, 20.9], [25, 23.8]] },
    per: { t: 'Perfil de velocidad en un río', x: ['Altura sobre el fondo', 'm'], y: ['Velocidad', 'm/s'], m: 'log', x0: '0,6', P: [[0.05, 0.46], [0.1, 0.57], [0.2, 0.69], [0.4, 0.8], [0.8, 0.92], [1.2, 0.98], [1.6, 1.03]] },
    afo: { t: 'Aforo: nivel y caudal', x: ['Nivel', 'm'], y: ['Caudal', 'm³/s'], m: 'pot', x0: '1,6', P: [[0.4, 1.6], [0.6, 2.9], [0.8, 4.6], [1, 6.5], [1.4, 10.9], [1.8, 16.2], [2.2, 22.1]] },
    pro: { t: 'Mis datos', x: ['x', ''], y: ['y', ''], m: 'lin', x0: '3' },
  };
  const MOD = { lin: ['Lineal: y = mx + b', 'lineal'], cua: ['Cuadrático: y = ax² + bx + c', 'cuadrático'], exp: ['Exponencial: y = A·e^(kx)', 'exponencial'], log: ['Logarítmico: y = a + b·ln x', 'logarítmico'], pot: ['Potencial: y = A·xⁿ', 'potencial'] };
  function lee(t) {
    const P = String(t).split(/[;\n]+/).map((s) => s.trim()).filter(Boolean).map((s) => s.split(/[\s:]+/).map((v) => F.leer(v)));
    if (P.some((q) => q.length !== 2 || !q.every(Number.isFinite))) throw new Error('Escribe pares «x y» separados por punto y coma, por ejemplo: 1 2,1; 2 3,9; 3 6,2.');
    if (new Set(P.map((q) => q[0])).size < 3) throw new Error('Hacen falta datos con al menos tres valores distintos de x.');
    if (new Set(P.map((q) => q[1])).size < 2) throw new Error('Todos los valores de y son iguales: no hay variación que explicar.');
    return P.sort((a, b) => a[0] - b[0]);
  }
  /** Recta de mínimos cuadrados v = m·u + b, con las sumas para mostrarlas. */
  const recta = (Q) => { const n = Q.length, Su = suma(Q, (q) => q[0]), Sv = suma(Q, (q) => q[1]), Suv = suma(Q, (q) => q[0] * q[1]), Suu = suma(Q, (q) => q[0] ** 2), m = (n * Suv - Su * Sv) / (n * Suu - Su * Su); return { n, Su, Sv, Suv, Suu, m, b: (Sv - m * Su) / n }; };
  /** Parábola de mínimos cuadrados; se centra x para no perder cifras. */
  function parabola(P) {
    const n = P.length, h = suma(P, (q) => q[0]) / n, S = (k) => suma(P, (q) => (q[0] - h) ** k), R = (k) => suma(P, (q) => (q[0] - h) ** k * q[1]), A = [[S(4), S(3), S(2), R(2)], [S(3), S(2), S(1), R(1)], [S(2), S(1), n, R(0)]];
    for (let i = 0; i < 3; i++) { let k = i; for (let j = i + 1; j < 3; j++) if (Math.abs(A[j][i]) > Math.abs(A[k][i])) k = j; [A[i], A[k]] = [A[k], A[i]]; for (let j = 0; j < 3; j++) if (j !== i) { const f = A[j][i] / A[i][i]; for (let c = i; c < 4; c++) A[j][c] -= f * A[i][c]; } }
    const [a, b, c] = A.map((f, i) => f[3] / f[i]); return [a, b - 2 * a * h, c - b * h + a * h * h];
  }
  const r2 = (v) => N(v, v > 0.9999 && v < 1 - 1e-12 ? 6 : 4), pot = (e) => `<sup>${e}</sup>`, uno = (v) => (Math.abs(v) < 1e-9 ? '' : sg(v));
  function ajusta(k, P) {
    if ((k === 'log' || k === 'pot') && P.some((q) => q[0] <= 0)) return { mal: `El modelo ${MOD[k][1]} necesita x mayor que cero en todos los datos.` };
    if ((k === 'exp' || k === 'pot') && P.some((q) => q[1] <= 0)) return { mal: `El modelo ${MOD[k][1]} necesita y mayor que cero en todos los datos.` };
    let o; const u = k === 'log' || k === 'pot' ? Math.log : (z) => z, v = k === 'exp' || k === 'pot' ? Math.log : (z) => z;
    if (k === 'cua') { const [a, b, c] = parabola(P); o = { c: [a, b, c], np: 3, f: (x) => (a * x + b) * x + c, d: (x) => 2 * a * x + b, h: `${N(a)}${x_}²${uno(b) && `${uno(b)}${x_}`}${uno(c)}`, hd: `${N(2 * a)}${x_}${uno(b)}` }; } else {
      const r = recta(P.map((q) => [u(q[0]), v(q[1])])), { m, b } = r, A = Math.exp(b);
      o = { r, np: 2, ...{
        lin: { c: [m, b], f: (x) => m * x + b, d: () => m, h: M.recta(m, b), hd: N(m) },
        exp: { c: [A, m], f: (x) => A * Math.exp(m * x), d: (x) => A * m * Math.exp(m * x), h: `${N(A)}·<i>e</i>${pot(`${N(m)}${x_}`)}`, hd: `${N(A * m)}·<i>e</i>${pot(`${N(m)}${x_}`)}` },
        log: { c: [b, m], f: (x) => b + m * Math.log(x), d: (x) => m / x, h: `${N(b)}${sg(m)}·ln ${x_}`, hd: frac(N(m), x_) },
        pot: { c: [A, m], f: (x) => A * x ** m, d: (x) => A * m * x ** (m - 1), h: `${N(A)}·${x_}${pot(N(m))}`, hd: `${N(A * m)}·${x_}${pot(N(m - 1))}` },
      }[k] };
    }
    const n = P.length, ym = suma(P, (q) => q[1]) / n; o.res = P.map(([x, y]) => [x, y - o.f(x)]); o.sse = suma(o.res, (q) => q[1] ** 2); o.sst = suma(P, (q) => (q[1] - ym) ** 2); o.R2 = 1 - o.sse / o.sst; o.s = n > o.np ? Math.sqrt(o.sse / (n - o.np)) : null; return o;
  }
  CALC.ajuste = { ajusta, lee, MOD }; // también lo usan las calculadoras y los experimentos
  const raz = (d) => (d.y[1] && d.x[1] ? `${d.y[1]} por ${{ años: 'año' }[d.x[1]] || d.x[1]}` : d.y[1]);
  const marco = (r, p) => { const a = Math.min(r.a, r.x0), b = Math.max(r.b, r.x0), e = (b - a) * 0.07, A = p.m === 'log' || p.m === 'pot' ? Math.max(a * 0.5, a - e) : a >= 0 ? Math.max(0, a - e) : a - e, B = b + e, pt = M.muestra(r.f, A, B, 160), y = [...r.P.map((q) => q[1]), r.y0, ...pt.map((q) => q[1]).filter((v) => v !== null)], c = Math.min(...y), d = Math.max(...y), k = (d - c) * 0.1; return { A, B, pt, c: c >= 0 && c - k < 0 ? 0 : c - k, d: d + k }; };
  // Referencias externas: conjunto I de Anscombe (1973) y ajustes hechos con NumPy.
  const ANS = [[10, 8.04], [8, 6.95], [13, 7.58], [9, 8.81], [11, 8.33], [14, 9.96], [6, 7.24], [4, 4.26], [12, 10.84], [7, 4.82], [5, 5.68]], REF = [-0.031619047619, -0.120351382259];
  CALC.modulo({
    id: 'modelos', grupo: 's1', unidad: 'U2', orden: 1.4, corto: 'Modelos a partir de datos', titulo: 'Modelos matemáticos a partir de datos',
    idea: 'Un modelo resume un conjunto de mediciones en una función. El método de mínimos cuadrados da los parámetros que hacen mínima la suma de los cuadrados de los residuos.',
    controles: [
      { id: 'd', et: 'Datos', tipo: 'lista', ini: 'clo', ops: Object.entries(D).map(([k, v]) => [k, v.t]), al: (p) => ({ m: D[p.d].m, x0: D[p.d].x0 }) }, { id: 'tx', et: 'Pares x y', tipo: 'texto', ini: '1 2,1; 2 3,9; 3 6,2; 4 7,8; 5 10,1', ayuda: 'Un espacio entre x e y, y punto y coma entre pares. Presiona Enter para calcular.', si: (p) => p.d === 'pro' },
      { id: 'm', et: 'Modelo', tipo: 'lista', ini: 'exp', ops: Object.entries(MOD).map(([k, v]) => [k, v[0]]) }, { id: 'x0', et: 'Valor de x para predecir', tipo: 'texto', ini: '10', ayuda: 'Fuera del rango de los datos es una extrapolación.' },
    ],
    escenarios: [['Tanque: lineal', { d: 'tan', m: 'lin', x0: '45' }], ['Bomba: cuadrático', { d: 'bom', m: 'cua', x0: '18' }], ['Cloro: exponencial', { d: 'clo', m: 'exp', x0: '10' }], ['Cloro con una recta', { d: 'clo', m: 'lin', x0: '22' }], ['Río: logarítmico', { d: 'per', m: 'log', x0: '0,6' }], ['Aforo: potencial', { d: 'afo', m: 'pot', x0: '1,6' }]],
    calcular(p) {
      const d = D[p.d], P = p.d === 'pro' ? lee(p.tx) : d.P, u = ajusta(p.m, P); if (u.mal) throw new Error(u.mal);
      const x0 = F.leer(p.x0); if (!Number.isFinite(x0)) throw new Error('Escribe un número en el valor de x para predecir.'); if ((p.m === 'log' || p.m === 'pot') && x0 <= 0) throw new Error('Con este modelo, el valor de x para predecir debe ser mayor que cero.');
      const y0 = u.f(x0), v0 = u.d(x0); if (![y0, v0].every((v) => Number.isFinite(v) && Math.abs(v) < 1e12)) throw new Error('Ese valor de x está demasiado lejos de los datos: el modelo da un número sin sentido.');
      const todos = Object.keys(MOD).map((k) => [k, ajusta(k, P)]), mejor = todos.filter((q) => !q[1].mal).reduce((s, q) => (q[1].R2 > s[1].R2 + 1e-9 ? q : s)), sig = u.res.map((q) => Math.sign(Math.abs(q[1]) < 1e-9 * Math.sqrt(u.sst) ? 0 : q[1])).filter(Boolean);
      return { ...u, D: d, P, a: P[0][0], b: P[P.length - 1][0], x0, y0, v0, todos, mejor, cambios: sig.filter((s, i) => i && s !== sig[i - 1]).length };
    },
    resultados(r, p) {
      const [ux, uy] = [r.D.x[1], r.D.y[1]], [c0, c1] = r.c, ex = { lin: ['Valor del modelo en x = 0', N(r.f(0)), uy], cua: ['Vértice de la parábola', `(${N(-c1 / (2 * c0))}; ${N(r.f(-c1 / (2 * c0)))})`], exp: [c1 > 0 ? 'Tiempo de duplicación' : 'Tiempo para reducirse a la mitad', N(Math.LN2 / Math.abs(c1)), ux, { nota: 'Es ln 2 ÷ |k|' }], log: ['Aumento de y al duplicar x', N(c1 * Math.LN2), uy, { nota: 'Es b·ln 2' }], pot: ['Factor de y al duplicar x', N(2 ** c1), '', { nota: 'Es 2 elevado a n' }] }[p.m];
      return [['Modelo ajustado', `<i>y</i> = ${r.h}`, '', { principal: 1 }], ['R²', r2(r.R2), '', { principal: 1 }], [`Predicción en x = ${N(r.x0)}`, N(r.y0), uy], [`Razón de cambio en x = ${N(r.x0)}`, N(r.v0), raz(r.D), { nota: 'Es la derivada del modelo' }], ['Error típico de los residuos', r.s === null ? 'no aplica' : N(r.s, 3), r.s === null ? '' : uy], ex];
    },
    revision: (r) => [{ ok: r.R2 >= 0.95, t: r.R2 > 0 ? `El modelo explica el ${N(100 * r.R2, r.R2 > 0.9999 && r.R2 < 1 - 1e-12 ? 6 : 4)} % de la variación de los datos.` : 'El modelo describe los datos peor que su promedio: R² es negativo.', f: 'Se marca como suficiente desde 95 %, que es un criterio práctico y no una norma' }, { ok: r.x0 >= r.a && r.x0 <= r.b, t: r.x0 >= r.a && r.x0 <= r.b ? 'La predicción está dentro del rango de los datos.' : 'La predicción está fuera del rango de los datos: es una extrapolación.' }, { ok: null, t: `Los residuos cambian de signo ${r.cambios} ${r.cambios === 1 ? 'vez' : 'veces'} en ${r.P.length} datos.`, f: 'Si cambian pocas veces, queda un patrón que el modelo no describe' }],
    viendo: (r, p) => `Las esferas son los datos y la curva, el modelo ${MOD[p.m][1]}. Los segmentos naranjas son los residuos.${p.m === 'exp' || p.m === 'pot' ? ' El ajuste se hace sobre ln y, y los residuos se muestran en las unidades originales.' : ''}${r.mejor[0] !== p.m && r.mejor[1].R2 - r.R2 > 0.002 ? ` El modelo ${MOD[r.mejor[0]][1]} se ajusta mejor: R² = ${r2(r.mejor[1].R2)}.` : ''}`,
    ojo: 'Un R² alto no prueba que el modelo sea el adecuado. Hay que revisar los residuos y el sentido físico, y no usar la ecuación lejos del rango de los datos.',
    panel: { html: (r, p) => `<h2>Comparación de modelos</h2><table><thead><tr><th>Modelo</th><th>R<sup>2</sup></th><th><span class="oculto">Usar</span></th></tr></thead><tbody>${r.todos.map(([k, u]) => `<tr><td>${MOD[k][1][0].toUpperCase() + MOD[k][1].slice(1)}</td><td>${u.mal ? 'no aplica' : r2(u.R2)}</td><td>${u.mal ? '' : `<button type="button" class="btn-pan mini" data-p="m" data-v="${k}" aria-pressed="${k === p.m}">${k === p.m ? 'En uso' : 'Usar'}</button>`}</td></tr>`).join('')}</tbody></table>`, al: (k, v) => ({ m: v }) },
    modelo(r, p) {
      const q = r.r, n = r.P.length, i = (s) => `<i>${s}</i>`, U = p.m === 'log' || p.m === 'pot' ? 'ln <i>x</i>' : '<i>x</i>', V = p.m === 'exp' || p.m === 'pot' ? 'ln <i>y</i>' : '<i>y</i>', Uq = U.startsWith('ln') ? `(${U})²` : `${U}²`, o = [];
      if (p.m === 'cua') { const S = (a, b) => N(suma(r.P, (z) => z[0] ** a * (b ? z[1] : 1)), 6); o.push({ t: 'Ecuaciones normales', f: `Σ${i('x')}⁴·${i('a')} + Σ${i('x')}³·${i('b')} + Σ${i('x')}²·${i('c')} = Σ${i('x')}²${i('y')}, y dos más con un grado menos en cada una`, s: `${S(4)}${i('a')} + ${S(3)}${i('b')} + ${S(2)}${i('c')} = ${S(2, 1)}; ${S(3)}${i('a')} + ${S(2)}${i('b')} + ${S(1)}${i('c')} = ${S(1, 1)}; ${S(2)}${i('a')} + ${S(1)}${i('b')} + ${n}${i('c')} = ${S(0, 1)}` }, { t: 'Solución del sistema', f: `${i('a')} = ${N(r.c[0], 5)}; ${i('b')} = ${N(r.c[1], 5)}; ${i('c')} = ${N(r.c[2], 5)}` }); } else {
        if (p.m !== 'lin') o.push({ t: 'Convertir en una recta', f: { exp: `ln ${i('y')} = ln ${i('A')} + ${i('k')}·${i('x')}`, log: `${i('y')} = ${i('a')} + ${i('b')}·ln ${i('x')}`, pot: `ln ${i('y')} = ln ${i('A')} + ${i('n')}·ln ${i('x')}` }[p.m], s: `Se ajusta una recta con ${U} en el eje horizontal y ${V} en el vertical` });
        const m = { lin: 'm', exp: 'k', log: 'b', pot: 'n' }[p.m], pr = (a, b) => `Σ${a}·${b}`;
        o.push({ t: 'Sumas', f: `${i('N')} = ${n}; Σ${U} = ${N(q.Su, 5)}; Σ${V} = ${N(q.Sv, 5)}; ${pr(U, V)} = ${N(q.Suv, 5)}; Σ${Uq} = ${N(q.Suu, 5)}` }, { t: 'Pendiente de la recta', f: `${i(m)} = ${frac(`${i('N')}·${pr(U, V)} − Σ${U}·Σ${V}`, `${i('N')}·Σ${Uq} − (Σ${U})²`)}`, s: `${i(m)} = <b>${N(q.m, 5)}</b>` },
          { t: 'Término independiente', f: `${frac(`Σ${V} − ${i(m)}·Σ${U}`, i('N'))} = ${N(q.b, 5)}`, s: p.m === 'exp' || p.m === 'pot' ? `${i('A')} = ${i('e')}${pot(N(q.b, 5))} = <b>${N(r.c[0], 5)}</b>` : `${i(p.m === 'lin' ? 'b' : 'a')} = <b>${N(q.b, 5)}</b>` });
      }
      o.push({ t: 'Coeficiente de determinación', f: `${i('R')}² = 1 − ${frac('Σ(<i>y</i> − <i>y</i><sub>modelo</sub>)²', 'Σ(<i>y</i> − <i>y</i><sub>promedio</sub>)²')}`, s: `1 − ${N(r.sse, 4)} ÷ ${N(r.sst, 4)} = <b>${r2(r.R2)}</b>` }, { t: 'Razón de cambio del modelo', f: `${i('y')}′ = ${r.hd}`, s: `En ${N(r.x0)}: ${i('y')}′ = <b>${N(r.v0)}</b>` }); return o;
    },
    grafica(r, p) {
      const k = marco(r, p), ej = { et: r.D.x[0], un: r.D.x[1], min: k.A, max: k.B }, e = Math.max(...r.res.map((q) => Math.abs(q[1])), 1e-9) * 1.25;
      return [{ titulo: `Modelo ${MOD[p.m][1]}: R² = ${r2(r.R2)}`, ejeX: ej, ejeY: { et: r.D.y[0], un: r.D.y[1], min: k.c, max: k.d }, bandas: r.x0 < r.a || r.x0 > r.b ? [{ x0: r.a, x1: r.b, tono: 'gris', et: 'rango de los datos' }] : [], series: [{ nombre: `Modelo ${MOD[p.m][1]}`, corto: 'modelo', color: 1, puntos: k.pt }], puntos: [...r.P.map(([x, y]) => ({ x, y, fijo: true })), { x: r.x0, y: r.y0, et: `${N(r.y0)} ${r.D.y[1]}`.trim() }] },
        { titulo: 'Residuos: valor medido menos valor del modelo', ejeX: ej, ejeY: { et: 'residuo', un: r.D.y[1], min: -e, max: e }, series: [{ nombre: 'Sin error', corto: 'cero', color: 3, guion: true, puntos: [[k.A, 0], [k.B, 0]] }], puntos: r.res.map(([x, y]) => ({ x, y, fijo: true })) }];
    },
    retos: {
      bas: [
        (z) => { const a = z.ent(2, 20), q = z.de([0.4, 0.5, 0.6, 0.8, 1.2]), t = z.paso(10, 60, 10), b = a + q * t; return { q: `El volumen de un tanque pasa de ${a} a ${N(b)} m³ en ${t} minutos, con caudal constante. ¿Cuál es la pendiente del modelo lineal V(t), en m³/min?`, r: q, un: 'm³/min', e: `m = (${N(b)} − ${a}) ÷ ${t} = ${N(q)} m³/min: es el caudal.`, ck: () => recta([[0, a], [t, b]]).m }; },
        (z) => { const a = z.paso(30, 60, 5), b = z.de([0.02, 0.03, 0.04]), Q = z.paso(10, 25, 5), r = a - b * Q * Q; return { q: `La curva de una bomba es H(Q) = ${a} − ${N(b)}Q², con H en metros y Q en L/s. ¿Qué altura entrega con ${Q} L/s?`, r, un: 'm', e: `H(${Q}) = ${a} − ${N(b)}·${Q * Q} = ${N(r)} m.`, ck: () => M.val(M.leer(`${a}-${b}*x^2`), Q) }; },
        (z) => { const P0 = z.paso(10, 40, 5), k = z.de([0.01, 0.02, 0.03]), t = z.paso(5, 30, 5), r = P0 * Math.exp(k * t); return { q: `La población de un municipio sigue P(t) = ${P0}·e<sup>${N(k)}t</sup>, en miles de habitantes y con t en años. ¿Cuántos miles de habitantes tendrá en t = ${t}?`, r, un: 'miles', e: `P(${t}) = ${P0}·e<sup>${N(k * t)}</sup> = ${N(r)} miles.`, ck: () => M.val(M.leer(`${P0}*e^(${k}*x)`), t) }; },
      ],
      int: [
        (z) => { const C0 = z.paso(1.5, 3, 0.25), t = z.ent(4, 12), C1 = z.paso(0.4, 1.2, 0.1), r = Math.log(C0 / C1) / t; return { q: `El cloro de un tanque baja de ${N(C0)} a ${N(C1)} mg/L en ${t} horas, con decaimiento exponencial C = C₀·e<sup>−kt</sup>. ¿Cuánto vale k, en 1/h?`, r, un: '1/h', e: `k = ln(${N(C0)}/${N(C1)}) ÷ ${t} = ${N(r)} 1/h.`, ck: () => CALC.analisis.raices((k) => C0 * Math.exp(-k * t) - C1, 0.0001, 2)[0] }; },
        (z) => { const p = z.de([1.2, 1.5, 2, 2.5, 3, 4]), r = Math.LN2 / Math.log(1 + p / 100); return { q: `Una población crece ${N(p)} % cada año. ¿En cuántos años se duplica?`, r, un: 'años', e: `(1 + ${N(p / 100)})<sup>t</sup> = 2, entonces t = ln 2 ÷ ln ${N(1 + p / 100, 5)} = ${N(r)} años.`, ck: () => CALC.analisis.raices((t) => (1 + p / 100) ** t - 2, 1, 80)[0] }; },
        (z) => { const y1 = z.de([0.1, 0.2]), f = z.de([2, 4, 5, 8]), u1 = z.paso(0.4, 0.7, 0.05), du = z.paso(0.1, 0.4, 0.05), y2 = y1 * f, r = du / Math.log(f); return { q: `En un río la velocidad sigue u = a + b·ln y. A ${N(y1)} m del fondo es ${N(u1)} m/s, y a ${N(y2)} m es ${N(u1 + du)} m/s. ¿Cuánto vale b, en m/s?`, r, un: 'm/s', e: `Al restar: ${N(du)} = b·ln(${N(y2)}/${N(y1)}) = b·ln ${f}. b = ${N(r)} m/s.`, ck: () => recta([[Math.log(y1), u1], [Math.log(y2), u1 + du]]).m }; },
        (z) => { const n = z.de([1.5, 2.5]), C = z.de([1.2, 1.4, 1.8]), h = z.de([0.1, 0.15, 0.2]), a = 1000 * C * h ** n, b = 1000 * C * (2 * h) ** n, Q1 = Number(a.toPrecision(5)), Q2 = Number(b.toPrecision(5)), r = Math.log(Q2 / Q1) / Math.LN2; return { q: `El caudal de un vertedero sigue Q = C·hⁿ. Con h = ${N(h)} m se miden ${N(Q1, 5)} L/s y con h = ${N(2 * h)} m, ${N(Q2, 5)} L/s. ¿Cuánto vale n?`.replace('hⁿ', 'h<sup>n</sup>'), r, tol: 0.01, e: `Q₂/Q₁ = 2<sup>n</sup>, entonces n = ln(${N(Q2 / Q1, 5)}) ÷ ln 2 = ${N(r)}.`, ck: () => n, ct: 2e-3 }; },
      ],
      av: [
        (z) => { const a = z.paso(40, 60, 5), b = z.de([0.02, 0.03, 0.04]), h = z.ent(8, 20), c = z.de([0.01, 0.015, 0.02]), r = Math.sqrt((a - h) / (b + c)); return { q: `Una bomba entrega H = ${a} − ${N(b)}Q² y el sistema exige H = ${h} + ${N(c)}Q² (m, con Q en L/s). ¿Cuál es el caudal del punto de operación, en L/s?`, r, un: 'L/s', e: `Las dos curvas se cortan donde ${a - h} = ${N(b + c)}Q²: Q = ${N(r)} L/s, con H = ${N(h + c * r * r)} m.`, ck: () => CALC.analisis.raices((Q) => a - b * Q * Q - h - c * Q * Q, 0.1, 100)[0] }; },
        (z) => { const Y = [z.ent(1, 4), z.ent(3, 7), z.ent(5, 9), z.ent(8, 14)], q = recta(Y.map((y, x) => [x, y])), sse = (m) => { const b = suma(Y, (y) => y) / 4 - m * 1.5; return Y.reduce((s, y, x) => s + (y - m * x - b) ** 2, 0); }; return { q: `Halla por mínimos cuadrados la pendiente de la recta que mejor se ajusta a los puntos (0; ${Y[0]}), (1; ${Y[1]}), (2; ${Y[2]}) y (3; ${Y[3]}).`, r: q.m, tol: 0.01, e: `N = 4, Σx = 6, Σy = ${q.Sv}, Σxy = ${q.Suv}, Σx² = 14. m = (4·${q.Suv} − 6·${q.Sv}) ÷ (4·14 − 36) = ${N(q.m)}.`, ck: () => { let l = -20, h = 20; for (let i = 0; i < 200; i++) { const p = l + (h - l) / 3, w = h - (h - l) / 3; if (sse(p) > sse(w)) l = p; else h = w; } return (l + h) / 2; } }; },
        (z) => { const A = z.paso(10, 25, 5), B = A + z.paso(5, 20, 5), a = z.de([2.5, 3, 3.5]), b = z.de([0.8, 1, 1.5]), r = Math.log(B / A) / Math.log((1 + a / 100) / (1 + b / 100)); return { q: `Un municipio tiene ${A} mil habitantes y crece ${N(a)} % al año; otro tiene ${B} mil y crece ${N(b)} % al año. ¿En cuántos años tendrán la misma población?`, r, un: 'años', e: `${A}·${N(1 + a / 100, 5)}<sup>t</sup> = ${B}·${N(1 + b / 100, 5)}<sup>t</sup>. t = ln(${N(B / A)}) ÷ ln(${N((1 + a / 100) / (1 + b / 100), 5)}) = ${N(r)} años.`, ck: () => CALC.analisis.raices((t) => A * (1 + a / 100) ** t - B * (1 + b / 100) ** t, 0.1, 200)[0] }; },
      ],
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) { const T = CALC.tres, k = marco(r, p); o.empieza([k.A, k.B, k.c, k.d], [r.D.x[1] || 'x', r.D.y[1] || 'y']); o.curva('f', k.pt, T.C.f); r.P.forEach(([x, y], i) => { o.segm('r' + i, x, y, x, r.f(x), T.C.mal, 0.045, 0.4); o.punto('p' + i, x, y, T.C.g, 0.13, 0.4); }); o.punto('q', r.x0, r.y0, T.C.tan, 0.15, 0.42); o.texto('t', r.x0, r.y0, `${N(r.y0, 3)} ${r.D.y[1]}`.trim(), { dy: 0.5 }); o.termina(); } },
    casos: [{ que: 'Mínimos cuadrados, conjunto I de Anscombe: pendiente', calc: () => ajusta('lin', ANS).c[0], ref: 0.5, tol: 0.0005, fuente: 'Anscombe (1973): y = 3 + 0,5x' }, { que: 'Mínimos cuadrados, conjunto I de Anscombe: R²', calc: () => ajusta('lin', ANS).R2, ref: 0.667, tol: 0.0006, fuente: 'Anscombe (1973)' }, { que: 'Parábola de la curva de la bomba: coeficiente de Q²', calc: () => ajusta('cua', D.bom.P).c[0], ref: REF[0], tol: 1e-9, fuente: 'NumPy, polyfit de grado 2' }, { que: 'Cloro: constante k del modelo exponencial', calc: () => ajusta('exp', D.clo.P).c[1], ref: REF[1], tol: 1e-9, fuente: 'NumPy, polyfit sobre ln C' }],
  });
})();

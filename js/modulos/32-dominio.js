/* U2. Dominio y rango de una función escrita: cada restricción se resuelve aparte y el dominio es la intersección. */
(function () {
  const { motor: M, analisis: A } = CALC, { N } = M, x_ = '<i>x</i>', I = Infinity, fin = Number.isFinite, V = 60;
  const lee = (t) => M.leer(t), y2 = (l) => l.reduce((u, v) => u && v, true), junta = (L) => (L.length ? A.opera(L, (...q) => y2(q)) : [[-I, I, false, false]]);
  /** Recorre la función y anota lo que cada parte exige: [tipo, expresión, relación con 0, exponente]. */
  function exige(a, o = []) {
    const pon = (k, u, rel) => { if (A.tiene(u) && !o.some((q) => q.k === k && JSON.stringify(q.u) === JSON.stringify(u))) o.push({ k, u, rel }); };
    if (a.t === '^') {
      if (A.tiene(a.e)) { if (A.tiene(a.b)) pon('base', a.b, 'gt'); exige(a.b, o); exige(a.e, o); return o; }
      if (a.e.t === 'n') { const par = a.e.q % 2 === 0; if (par && a.e.p < 0) pon('raizden', a.b, 'gt'); else if (par) pon('raiz', a.b, 'ge'); else if (a.e.p < 0) pon('den', a.b, 'ne'); } exige(a.b, o); return o;
    }
    if (a.t === 'f') { if (a.n === 'ln' || a.n === 'log') pon('log', a.a, 'gt'); if (a.n === 'tan' || a.n === 'sec') pon('cos', M.fn('cos', a.a), 'ne'); if (a.n === 'cot' || a.n === 'csc') pon('sen', M.fn('sen', a.a), 'ne'); if (a.n === 'arcsen' || a.n === 'arccos') pon('arco', M.mas(M.n(1), M.por(M.n(-1), M.pot(a.a, M.n(2)))), 'ge'); exige(a.a, o); return o; }
    if (a.a) (Array.isArray(a.a) ? a.a : [a.a]).forEach((b) => exige(b, o)); return o;
  }
  const PORQUE = { den: 'Denominador distinto de cero', raiz: 'Radicando de índice par no negativo', raizden: 'Raíz de índice par en el denominador: radicando positivo', log: 'Argumento del logaritmo positivo', cos: 'Tangente o secante: el coseno no puede ser cero', sen: 'Cotangente o cosecante: el seno no puede ser cero', arco: 'Argumento de arcsen o arccos entre −1 y 1', base: 'Base positiva, porque el exponente es variable' }, SG = { ne: '≠', ge: '≥', gt: '&gt;' };
  /** Rango: imagen de cada tramo del dominio, con sus extremos relativos y los límites en los bordes. */
  function rango(a, D, tri) {
    const f = (x) => M.val(a, x), L = [], W = tri ? 10 : V, es = A.estudio(a, -W, W); let duda = false;
    for (const [p, q, i, j] of D) {
      const v = [], uno = (x, si, s) => { if (si && fin(f(x))) { v.push([f(x), true]); return; } const l = A.limite(a, x), c = fin(x) ? f(x + s * 1e-7 * Math.max(1, Math.abs(x))) : 0, y = Math.abs(c) > 1e5 ? Math.sign(c) * I : fin(x) ? (s > 0 ? l.der : l.izq) : l.L; if (y === null || y === undefined) { duda = true; return; } v.push([y, false]); };
      if (p === q) { L.push([[f(p), f(p), true, true]]); continue; } uno(p, i, 1); uno(q, j, -1); es.cr.forEach((c) => { if (c.x > p && c.x < q && [-0.05, 0.05].some((h) => !(Math.abs(f(c.x + h) - c.y) < 1e-12))) v.push([c.y, true]); }); for (let k = 1; k < 160; k++) { const l = Math.max(p, -W), h = Math.min(q, W), x = l + ((h - l) * k) / 160, y = f(x); if (fin(y)) v.push([y, 0]); }
      if (!v.length) continue; const lo = Math.min(...v.map((z) => z[0])), hi = Math.max(...v.map((z) => z[0])), en = (y) => { const c = (z) => Math.abs(z[0] - y) < 1e-9 * Math.max(1, Math.abs(y)); return v.some((z) => z[1] === true && c(z)) || v.filter((z) => z[1] === 0).every(c) || !v.some((z) => z[1] === false && c(z)); }; L.push([[red(lo), red(hi), fin(lo) && en(lo), fin(hi) && en(hi)]]);
    }
    return L.length && !duda ? A.opera(L, (...q) => q.some(Boolean)) : [];
  }
  const red = (x) => (fin(x) ? A.limpio(A.redondo(x)) : x);
  const EX = { tol: 0, abs: 0.01 }, mide = (f, a = -30, b = 40, d = 1e-3) => { let s = 0; for (let x = a + d / 2; x < b; x += d) if (f(x)) s += d; return s; };
  /** Texto del dominio; con infinitas restricciones, los puntos excluidos que se ven. */
  const texD = (D, tri) => { if (!tri) return A.conjunto(D); const h = D.slice(1).map((t, i) => (t[0] === D[i][1] && !t[2] && !D[i][3] ? t[0] : null)); return D[0][0] <= -10 && D[D.length - 1][1] >= 10 && h.length && h.every((x) => x !== null) ? `ℝ − {…; ${h.map((x) => N(x)).join('; ')}; …}` : `${A.conjunto(D)}, entre −10 y 10`; };
  CALC.dominio = { exige, rango, junta, texD };
  CALC.modulo({
    id: 'dominio', grupo: 's1', unidad: 'U2', orden: 0.8, corto: 'Dominio y rango', titulo: 'Dominio y rango de una función',
    idea: 'El dominio es el conjunto de valores de x para los que la función existe. Cada operación que no siempre se puede hacer impone una condición, y el dominio es la intersección de todas.',
    controles: [{ id: 'f', et: 'f(x) =', tipo: 'texto', ini: 'raiz(x + 3)/(x - 1)', ayuda: 'Por ejemplo: ln(4 - x^2), raiz(x^2 - 9), 1/(x^2 + 1). Presiona Enter para calcular.' }, { id: 'x', et: 'x', min: -10, max: 10, paso: 0.1, ini: 3 }],
    escenarios: [['Raíz y denominador', { f: 'raiz(x + 3)/(x - 1)', x: 3 }], ['Logaritmo de un polinomio', { f: 'ln(9 - x^2)', x: 1 }], ['Raíz con dos tramos', { f: 'raiz(x^2 - 4)', x: 3 }], ['Tres condiciones a la vez', { f: 'raiz(6 - x)/ln(x)', x: 3 }], ['Sin restricciones', { f: '5/(x^2 + 1)', x: 1 }], ['Dominio físico de un vertedero: h ≥ 0', { f: '1,37*x^(5/2)', x: 1.5 }]],
    calcular(p) {
      const a = lee(p.f); if (!A.tiene(a)) throw new Error('Escribe una función que dependa de x.'); const R = exige(a).map((q) => ({ ...q, S: A.signos(q.u, q.rel, V).o.map((t) => t.slice()) })), tri = JSON.stringify(a).match(/"(sen|cos|tan|sec|csc|cot)"/), D0 = junta(R.map((q) => q.S)), D = tri && R.length ? A.opera([D0, [[-10, 10, true, true]]], (u, v) => u && v) : D0;
      if (!D.length) throw new Error('Ningún número real cumple todas las condiciones: la función no existe en los reales.'); const f = (x) => M.val(a, x), rg = rango(a, tri ? A.opera([D, [[-10, 10, true, true]]], (u, v) => u && v) : D, tri), y = f(p.x), rt = A.rotos(a, -12, 12), en = A.dentro(D, p.x);
      const fi = D.flatMap((t) => [t[0], t[1]]).filter(fin), lo = Math.max(-12, Math.min(p.x - 1, ...(fi.length ? [Math.min(...fi) - 2] : [-5]), ...(D[0][0] === -I ? [-6] : []))), hi = Math.min(12, Math.max(p.x + 1, ...(fi.length ? [Math.max(...fi) + 2] : [5]), ...(D[D.length - 1][1] === I ? [6] : []))), pt = M.muestra(f, lo, hi, 340, rt), [c, d] = M.ventana(pt, [0, fin(y) ? y : NaN], 10);
      return { a, f, R, D, rg, y: en && fin(y) ? y : null, en, tri: !!(tri && R.length), per: !!tri, v: [lo, hi, c, d], pt, f0: A.dentro(D, 0) && fin(f(0)) ? f(0) : null, ce: A.raices(f, lo, hi).filter((x) => A.dentro(D, x)) };
    },
    resultados: (r, p) => [['Dominio', texD(r.D, r.tri), '', { principal: 1 }], ['Rango', r.rg.length ? A.conjunto(r.rg) : 'no se pudo determinar', '', { principal: 1, nota: 'Calculado con límites y extremos' }], [`f(${N(p.x)})`, r.y === null ? 'no existe' : N(r.y)], ['Corte con el eje y', r.f0 === null ? 'no tiene' : `(0; ${N(r.f0)})`], ['Cortes con el eje x a la vista', r.ce.length ? r.ce.map((x) => N(x)).join('; ') : 'no tiene']],
    revision: (r, p) => [{ ok: r.en, t: `${x_} = ${N(p.x)} ${r.en ? 'pertenece' : 'no pertenece'} al dominio.` }, ...r.R.map((q) => { const y = M.val(q.u, p.x), si = A.dentro(q.S, p.x); return { ok: si, t: `${M.html(q.u)} ${SG[q.rel]} 0: ${fin(y) ? `con ${x_} = ${N(p.x)} vale ${N(y)}` : 'no existe en ese valor'}.` }; }), ...(r.per ? [{ ok: null, t: 'La función es periódica o tiene infinitas restricciones: se muestra lo que ocurre entre −10 y 10.' }] : [])],
    viendo: (r) => `La barra verde sobre el eje x es el dominio y la celeste sobre el eje y, el rango. El punto recorre el dominio y proyecta su imagen sobre el eje y: ningún valor de fuera de la barra verde tiene imagen.`,
    ojo: 'El dominio se busca en la expresión original. Al simplificar (x² − 4)/(x − 2) queda x + 2, que existe en 2, pero la función original no. Además, un problema físico suele reducir más el dominio.',
    modelo(r) {
      const o = [{ t: 'Función', f: `f(${x_}) = ${M.html(r.a)}` }]; if (!r.R.length) o.push({ t: 'Restricciones', f: 'No hay denominadores que se anulen, raíces de índice par ni logaritmos: no hay condiciones.' }); r.R.forEach((q) => o.push({ t: PORQUE[q.k], f: `${M.html(q.u)} ${SG[q.rel]} 0`, s: `Se cumple en <b>${A.conjunto(r.tri ? A.opera([q.S, [[-10, 10, true, true]]], (u, v) => u && v) : q.S)}</b>` }));
      o.push({ t: r.R.length > 1 ? 'Dominio: intersección de las condiciones' : 'Dominio', f: `D = <b>${texD(r.D, r.tri)}</b>` }, { t: 'Rango', f: r.rg.length ? `R = <b>${A.conjunto(r.rg)}</b>` : 'No se pudo determinar con límites.', s: 'Sale de los valores extremos y de los límites en los bordes del dominio.' }); return o;
    },
    grafica(r, p) { const [a, b, c, d] = r.v; return { titulo: `Dominio: ${texD(r.D, r.tri)}`, ejeX: { et: 'x', min: a, max: b }, ejeY: { et: 'f(x)', min: c, max: d }, series: [{ nombre: 'f(x)', color: 1, puntos: r.pt.some((q) => q[1] !== null) ? r.pt : [[a, 0]] }], bandas: r.D.filter((t) => t[1] > t[0]).map((t) => ({ x0: Math.max(a, t[0]), x1: Math.min(b, t[1]), tono: 'ok', et: 'dominio' })).filter((t) => t.x1 > t.x0), puntos: r.y !== null && r.y >= c && r.y <= d ? [{ x: p.x, y: r.y, et: `(${N(p.x)}; ${N(r.y)})` }] : [] }; },
    retos: {
      bas: [
        (z) => { const a = z.ent(1, 12); return { q: `¿Cuál es el menor valor de x en el dominio de f(x) = √(x − ${a})?`, r: a, ...EX, e: `x − ${a} ≥ 0, es decir, x ≥ ${a}.`, ck: () => { let x = -5; while (!fin(Math.sqrt(x - a))) x += 0.5; return x; } }; },
        (z) => { const a = z.ent(2, 9), b = z.ent(1, 9); return { q: `¿Qué número no pertenece al dominio de f(x) = ${b} ÷ (x − ${a})?`, r: a, ...EX, e: `El denominador se anula en x = ${a}.`, ck: () => A.raices((x) => x - a, -20.3, 20.1)[0] }; },
        (z) => { const a = z.ent(2, 9); return { q: `¿Cuánto mide el intervalo que es el dominio de f(x) = √(${a * a} − x²)?`, r: 2 * a, ...EX, e: `x² ≤ ${a * a} equivale a −${a} ≤ x ≤ ${a}: mide ${2 * a}.`, ck: () => mide((x) => fin(Math.sqrt(a * a - x * x))), ct: 1e-3 }; },
      ],
      int: [
        (z) => { const a = z.ent(1, 6), b = a + z.ent(3, 8); return { q: `¿Cuántos enteros pertenecen al dominio de f(x) = √(x − ${a}) + √(${b} − x)?`, r: b - a + 1, ...EX, e: `x ≥ ${a} y x ≤ ${b}: el dominio es [${a}; ${b}], con ${b - a + 1} enteros.`, ck: () => { let n = 0; for (let k = -40; k <= 40; k++) if (fin(Math.sqrt(k - a) + Math.sqrt(b - k))) n++; return n; } }; },
        (z) => { const a = z.ent(2, 9), c = z.ent(1, 6); return { q: `¿Cuál es el mayor valor del rango de f(x) = ${a} ÷ (x² + ${c})?`, r: a / c, e: `El denominador es mínimo en x = 0, donde vale ${c}: el máximo es ${a}/${c} = ${N(a / c)}. El rango es (0; ${N(a / c)}].`, ck: () => { let m = 0; for (let x = -20; x <= 20; x += 0.01) m = Math.max(m, a / (x * x + c)); return m; }, ct: 1e-3 }; },
        (z) => { const a = z.ent(1, 5), b = a + z.ent(3, 9); return { q: `¿Cuánto mide el dominio de f(x) = ln((x − ${a})(${b} − x))?`, r: b - a, ...EX, e: `(x − ${a})(${b} − x) &gt; 0 entre ${a} y ${b}. El intervalo (${a}; ${b}) mide ${b - a}.`, ck: () => mide((x) => fin(Math.log((x - a) * (b - x)))), ct: 1e-3 }; },
        (z) => { const h = z.ent(1, 5), k = z.ent(-6, 6), a = z.ent(1, 4); return { q: `¿Cuál es el menor valor del rango de f(x) = ${a === 1 ? '' : a}(x − ${h})² ${k < 0 ? '−' : '+'} ${Math.abs(k)}?`, r: k, ...EX, e: `El cuadrado es cero en x = ${h} y positivo en los demás puntos: el rango es [${N(k)}; +∞).`, ck: () => { let m = I; for (let x = -20; x <= 20; x += 0.25) m = Math.min(m, a * (x - h) ** 2 + k); return m; } }; },
      ],
      av: [
        (z) => { const a = z.ent(1, 4), b = a + z.ent(2, 4), c = b + z.ent(2, 6); return { q: `¿Cuántos enteros pertenecen al dominio de f(x) = √(${c} − x) ÷ (√(x − ${a})·(x − ${b}))?`, r: c - a - 1, ...EX, e: `x ≤ ${c}, x &gt; ${a} y x ≠ ${b}. Quedan los enteros de ${a + 1} a ${c}, sin ${b}: ${c - a - 1}.`, ck: () => { let n = 0; for (let k = -40; k <= 40; k++) if (fin(Math.sqrt(c - k) / (Math.sqrt(k - a) * (k - b)))) n++; return n; } }; },
        (z) => { const a = z.ent(2, 6), r = a / 2; return { q: `El rango de f(x) = ${2 * a}x ÷ (x² + 4) es un intervalo cerrado [−M; M]. ¿Cuánto vale M?`, r, e: `y = ${2 * a}x/(x² + 4) equivale a yx² − ${2 * a}x + 4y = 0, que tiene solución real si ${4 * a * a} − 16y² ≥ 0: |y| ≤ ${N(r)}.`, ck: () => { let m = 0; for (let x = 0; x <= 40; x += 0.01) m = Math.max(m, (2 * a * x) / (x * x + 4)); return m; }, ct: 1e-3 }; },
        (z) => { const k = z.ent(1, 4), r = Math.exp(k); return { q: `¿Cuál es el menor valor de x en el dominio de f(x) = √(ln(x) − ${k})?`, r, e: `ln x ≥ ${k} equivale a x ≥ e${k === 1 ? '' : `<sup>${k}</sup>`} = ${N(r)}.`, ck: () => A.raices((x) => Math.log(x) - k, 0.5, 90)[0] }; },
        (z) => { const D = z.de([2, 3, 4, 5]), H = z.ent(3, 9), V1 = (Math.PI * D * D * H) / 4; return { q: `Un tanque cilíndrico tiene ${D} m de diámetro y ${H} m de altura. El nivel es h(V) = V ÷ A. ¿Cuál es el extremo derecho del dominio físico de h, en m³?`, r: V1, un: 'm³', e: `V va de 0 al volumen del tanque: π·${D}²/4·${H} = ${N(V1)} m³.`, ck: () => A.raices((v) => v / (Math.PI * (D / 2) ** 2) - H, 0, 400)[0] }; },
      ],
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) {
        const T = CALC.tres, [a, b, c, d] = r.v, ex = Math.max(c, Math.min(d, 0)), ey = Math.max(a, Math.min(b, 0)); o.empieza(r.v); o.curva('f', r.pt, T.C.f); const ext = (k, x, y, si, col) => { if (o.dentro(x, y)) (si ? o.punto : o.hueco)(k + si, x, y, col, 0.12, 0.42); };
        r.D.forEach(([u, v, i, j], n) => { const x0 = Math.max(a, u), x1 = Math.min(b, v); if (x1 - x0 > 1e-9) o.segm('d' + n, x0, ex, x1, ex, T.C.ok, 0.06, 0.4); if (fin(u)) ext('di' + n, u, ex, i, T.C.ok); if (fin(v) && v !== u) ext('dj' + n, v, ex, j, T.C.ok); }); r.rg.forEach(([u, v, i, j], n) => { const y0 = Math.max(c, u), y1 = Math.min(d, v); if (y1 - y0 > 1e-9) o.segm('r' + n, ey, y0, ey, y1, T.C.g, 0.06, 0.4); if (fin(u)) ext('ri' + n, ey, u, i, T.C.g); if (fin(v) && v !== u) ext('rj' + n, ey, v, j, T.C.g); });
        o.texto('td', Math.min(b, Math.max(a, r.D[r.D.length - 1][1] === I ? b : r.D[r.D.length - 1][1])), ex, 'dominio', { color: T.C.ok, alto: 0.3, dy: -0.34 }); o.texto('tr', ey, Math.min(d, r.rg.length ? r.rg[r.rg.length - 1][1] : d), 'rango', { color: T.C.g, alto: 0.3, dx: 0.62, dy: 0.05 });
        o.m = o.punto('m', a, c, T.C.tan, 0.13, 0.42); o.sx = o.segm('sx', a, c, a, d, T.C.tan, 0.018, 0.42); o.sy = o.segm('sy', a, c, b, c, T.C.tan, 0.018, 0.42); o.r = r; o.ex = ex; o.ey = ey; if (r.y !== null) { o.punto('q', p.x, r.y, '#FFFFFF', 0.1, 0.44); } else o.hueco('n', p.x, ex, T.C.mal, 0.14, 0.5); o.termina();
      },
      animar(o, t) {
        const r = o.r, [a, b] = r.v, ts = r.D.map(([u, v]) => [Math.max(a, u), Math.min(b, v)]).filter(([u, v]) => v > u), L = ts.reduce((s, [u, v]) => s + v - u, 0); if (!L) { o.m.visible = o.sx.visible = o.sy.visible = false; return; } let k = (0.5 - 0.5 * Math.cos(t * 0.45)) * L, x = a; for (const [u, v] of ts) { if (k <= v - u) { x = u + k; break; } k -= v - u; x = v; }
        const y = r.f(x), si = fin(y) && o.dentro(x, y); o.m.visible = o.sx.visible = o.sy.visible = si; if (!si) return; const X = o.X(x), Y = o.Y(y), X0 = o.X(o.ey), Y0 = o.Y(o.ex); o.m.position.set(X, Y, 0.42); o.sx.position.set(X, (Y + Y0) / 2, 0.42); o.sx.scale.set(0.018, Math.max(0.001, Math.abs(Y - Y0)), 0.018); o.sx.quaternion.identity(); o.sy.position.set((X + X0) / 2, Y, 0.42); o.sy.scale.set(0.018, Math.max(0.001, Math.abs(X - X0)), 0.018); o.sy.rotation.set(0, 0, Math.PI / 2);
      } },
    casos: [
      { que: 'Longitud del dominio de √(6 − x) ÷ ln x sin el 1', calc: () => { const r = CALC.MODULOS.find((q) => q.id === 'dominio').calcular({ f: 'raiz(6-x)/ln(x)', x: 3 }); return A.largo(r.D); }, ref: 6, tol: 1e-9, fuente: 'A mano: (0; 1) ∪ (1; 6]' },
      { que: 'Extremo superior del rango de ln(9 − x²)', calc: () => { const r = CALC.MODULOS.find((q) => q.id === 'dominio').calcular({ f: 'ln(9-x^2)', x: 1 }); return r.rg[0][1]; }, ref: 2.1972245773, tol: 1e-6, fuente: 'A mano: ln 9, en x = 0' },
    ],
  });
})();

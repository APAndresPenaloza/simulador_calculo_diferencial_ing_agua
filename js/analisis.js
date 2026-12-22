/* Análisis de una función escrita: raíces, puntos donde se rompe, límites (con L'Hôpital simbólico), asíntotas, extremos y Taylor.
   Las raíces y los límites al infinito se buscan con cuentas numéricas; las derivadas son exactas. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), M = CALC.motor, { val, der } = M;
  const fin = Number.isFinite;
  const limpio = (x) => { const e = Math.round(x * 1e6) / 1e6; return Math.abs(x - e) < 2e-9 * Math.max(1, Math.abs(x)) ? e || 0 : x; };
  /** Ceros de f en [A, B]: cambios de signo y toques sin cruzar. */
  function raices(f, A, B, n = 1600) {
    const o = [], d = (B - A) / n, pon = (x) => { x = limpio(x); if (x >= A - 1e-9 && x <= B + 1e-9 && !o.some((q) => Math.abs(q - x) < d * 0.6)) o.push(x); }; let x2 = null, y2 = null, x1 = null, y1 = null;
    for (let i = 0; i <= n; i++) {
      const x = A + d * i, y = f(x);
      if (fin(y)) {
        if (y === 0 || Math.abs(y) < 1e-13) pon(x);
        else if (y1 !== null && y1 * y < 0) { let a = x1, b = x, fa = y1; for (let k = 0; k < 90; k++) { const c = (a + b) / 2, fc = f(c); if (!fin(fc)) break; if (fc === 0) { a = b = c; break; } if (fa * fc < 0) b = c; else { a = c; fa = fc; } } const c = (a + b) / 2, v = Math.abs(f(c)); if (v <= 1e-6 * Math.max(1, Math.min(Math.abs(y1), Math.abs(y))) || v < 1e-9) pon(c); }
        else if (y2 !== null && Math.abs(y1) <= Math.abs(y2) && Math.abs(y1) <= Math.abs(y) && y1 * y2 > 0) { let a = x2, b = x; for (let k = 0; k < 120; k++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (Math.abs(f(p)) < Math.abs(f(q))) b = q; else a = p; } const c = (a + b) / 2, r = limpio(Math.round(c * 1e4) / 1e4), u = Math.abs(f(r)) <= Math.abs(f(c)) ? r : c; if (Math.abs(f(u)) < 1e-9) pon(u); }
      }
      if (fin(y)) { x2 = x1; y2 = y1; x1 = x; y1 = y; } else { x2 = y2 = x1 = y1 = null; }
    }
    return o.sort((a, b) => a - b);
  }
  /** Expresiones que, al valer cero, rompen la función: denominadores y argumentos de ln; para tan y sec, el coseno. */
  function criticas(a, o = []) {
    if (a.t === '^') { if (a.e.t === 'n' && a.e.p < 0) o.push(a.b); criticas(a.b, o); criticas(a.e, o); } else if (a.t === 'f') { if (a.n === 'ln' || a.n === 'log') o.push(a.a); if (a.n === 'tan' || a.n === 'sec') o.push({ t: 'f', n: 'cos', a: a.a }); if (a.n === 'csc' || a.n === 'cot') o.push({ t: 'f', n: 'sen', a: a.a }); criticas(a.a, o); } else if (a.t === '+' || a.t === '*') a.a.forEach((b) => criticas(b, o)); return o;
  }
  const rotos = (a, A, B) => { const o = []; criticas(a).forEach((g) => raices((x) => val(g, x), A, B).forEach((x) => { if (!o.some((q) => Math.abs(q - x) < 1e-7)) o.push(x); })); return o.sort((x, y) => x - y); };

  // ------------------------------------------------------------ Límites
  const partes = (a) => { const f = a.t === '*' ? a.a : [a], N = [], D = []; f.forEach((z) => { if (z.t === '^' && z.e.t === 'n' && z.e.p < 0) D.push(z); else if (z.t === '^' && !tiene(z.b) && z.e.t === '*' && z.e.a[0].t === 'n' && z.e.a[0].p < 0) D.push({ t: '^', b: M.pot(z.b, M.por({ t: 'n', p: -1, q: 1 }, z.e)), e: { t: 'n', p: -1, q: 1 } }); else N.push(z); }); const jun = (l, s) => l.map((z) => (s ? (z.e.p === -1 && z.e.q === 1 ? z.b : { t: '^', b: z.b, e: { t: 'n', p: -z.e.p, q: z.e.q } }) : z)); const pr = (l) => (l.length === 1 ? l[0] : l.length ? { t: '*', a: l } : { t: 'n', p: 1, q: 1 }); return [pr(jun(N)), D.length ? pr(jun(D, 1)) : null]; };
  /** Límite numérico: g(k) son valores cada vez más cerca. Devuelve número, ±Infinity o null si no se puede concluir. */
  function tendencia(v) {
    const L = []; for (const y of v) { if (y === Infinity || y === -Infinity) { const u = L.slice(-3); return u.length === 3 && u.every((q) => Math.sign(q) === Math.sign(y) && Math.abs(q) > 1e3) ? y : null; } if (Number.isNaN(y)) break; L.push(y); }
    if (L.length < 9) return null; const d = L.slice(1).map((y, i) => y - L[i]), a = d.map(Math.abs); let m = null;
    for (let i = 3; i < a.length; i++) { if (m && a[i] > 1e3 * m.w && a[i] > 1e-7 * Math.max(1, Math.abs(m.y))) break; const w = Math.max(a[i], a[i - 1], a[i - 2]); if (!m || w < m.w) m = { w, y: L[i + 1], i }; }
    const u = L.slice(-7), du = a.slice(-7), s = Math.sign(d[d.length - 1]);
    if (m.w < 2e-6 * Math.max(1, Math.abs(m.y))) return Math.abs(m.y) < 1e-6 && m.w < 1e-6 ? (Math.abs(m.y) < 1e-7 ? 0 : m.y) : m.y;
    if (d.slice(-7).every((q) => Math.sign(q) === s) && du.slice(1).every((q, i) => q >= 0.985 * du[i]) && Math.sign(u[6]) === s) return s * Infinity; return null;
  }
  const tiene = (a) => a.t === 'x' || (a.a ? (Array.isArray(a.a) ? a.a.some(tiene) : tiene(a.a)) : a.t === '^' ? tiene(a.b) || tiene(a.e) : false);
  const redondo = (x) => { if (x === null || !fin(x)) return x; for (const k of [1, 2, 3, 4, 5, 6, 8, 9, 10, 12]) { const r = Math.round(x * k) / k; if (Math.abs(r - x) < 3e-6 * Math.max(1, Math.abs(x))) return r || 0; } return x; };
  const lado = (f, c, s) => { if (fin(c)) return tendencia(Array.from({ length: 45 }, (_, k) => f(c + s * 0.27 * 2 ** -k))); return tendencia(Array.from({ length: 40 }, (_, k) => f(s * 1.37 * 2 ** (k + 1)))); };
  /** limite(árbol, c): { izq, der, L, via, pasos }. Con c = ±Infinity usa un solo lado. */
  function limite(a, c) {
    const f = (x) => val(a, x), pasos = [], inf = !fin(c), s = c === -Infinity ? -1 : 1; let [N, D] = partes(a), via = 'num', L, prep = null;
    if (!inf) { const y = f(c), cerca = [f(c - 1e-6), f(c + 1e-6)]; if (fin(y) && cerca.every((q) => fin(q) && Math.abs(q - y) < 1e-3 * Math.max(1, Math.abs(y))) && !rotos(a, c - 1e-3, c + 1e-3).length) return { izq: y, der: y, L: y, via: 'directa', pasos }; }
    // Preparar la forma: u^w se pasa a e^(w·ln u); una suma de fracciones se reúne; un producto 0·∞ se escribe como cociente.
    if (a.t === '^' && tiene(a.b) && tiene(a.e)) { const w = M.por(a.e, M.fn('ln', a.b)), l = limite(w, c); if (l.L !== null && l.L !== undefined && !Number.isNaN(l.L)) { const y = l.L === -Infinity ? 0 : Math.exp(l.L), q = (z) => (z === undefined ? undefined : y); return { izq: q(l.izq), der: q(l.der), L: y, via: l.via, pasos: l.pasos, prep: { t: 'exp', a: w, L: l.L, p: l.prep } }; } }
    if (!D && a.t === '+') { const ps = a.a.map(partes); if (ps.some((q) => q[1] && tiene(q[1]))) { const den = ps.map((q) => q[1]).filter(Boolean); D = M.por(...den); N = M.mas(...ps.map((q) => M.por(q[0], ...den.filter((z) => z !== q[1])))); prep = { t: 'suma', N, D }; } }
    if (!D && a.t === '*') { const g = a.a.find((z) => z.t === 'f' && ['ln', 'log', 'arctan', 'sen', 'tan'].includes(z.n)), o = a.a.filter((z) => z !== g && tiene(z)); if (g && o.length) { N = M.por(...a.a.filter((z) => z === g || !tiene(z))); D = M.pot(M.por(...o), { t: 'n', p: -1, q: 1 }); prep = { t: 'prod', N, D }; } }
    const chico = (q) => Math.abs(q) < 1e-9, forma = (A, B) => { if (!inf) { return [A, B].map((z) => { const y = val(z, c); return Number.isNaN(y) ? (lado((x) => val(z, x), c, 1) ?? lado((x) => val(z, x), c, -1)) : y; }); } return [lado((x) => val(A, x), c, s), lado((x) => val(B, x), c, s)]; };
    if (D) for (let i = 0; i < 6; i++) {
      const [p, q] = forma(N, D), cero = p !== null && q !== null && chico(p) && chico(q), infs = p !== null && q !== null && Math.abs(p) === Infinity && Math.abs(q) === Infinity;
      if (cero || infs) { const n1 = der(N), d1 = der(D); if (JSON.stringify(n1).length + JSON.stringify(d1).length > 9000) break; pasos.push({ forma: cero ? '0/0' : '∞/∞', N, D, n1, d1 }); let u = CALC.motor.divide(n1, d1); [N, D] = partes(u); if (!D) { const z = inf ? lado((x) => val(N, x), c, s) : val(N, c); if (z !== null && !Number.isNaN(z)) { L = z; via = 'lhopital'; } break; } continue; }
      if (p !== null && q !== null && fin(p) && fin(q) && !chico(q)) { L = p / q; via = pasos.length ? 'lhopital' : 'cociente'; } else if (inf && p !== null && fin(p) && q !== null && Math.abs(q) === Infinity) { L = 0; via = pasos.length ? 'lhopital' : 'cociente'; } break;
    }
    if (inf) { if ([1e3, 1e4, 1e5].every((x) => Number.isNaN(f(s * x)))) return { izq: undefined, der: undefined, L: undefined, via: 'num', pasos: [] }; const y = lado(f, c, s); if (via === 'num' || (y !== null && Math.abs(y - L) > 1e-4 * Math.max(1, Math.abs(L)))) { L = redondo(y); if (via !== 'num') { via = 'num'; pasos.length = 0; } } return { izq: L, der: L, L, via, pasos, prep: via === 'num' ? null : prep }; }
    let i = lado(f, c, -1), d = lado(f, c, 1); const hayI = [1e-3, 1e-5].some((h) => !Number.isNaN(f(c - h))), hayD = [1e-3, 1e-5].some((h) => !Number.isNaN(f(c + h)));
    if (via !== 'num') { const ok = (y, q) => y === null || Math.abs(y - L) < 1e-3 * Math.max(1, Math.abs(L)) || [0.02, 0.01].every((h) => Math.abs(f(c + q * h) - L) <= 0.6 * Math.abs(f(c + 2 * q * h) - L) + 1e-6); if (ok(i, -1) && ok(d, 1)) { i = hayI ? L : undefined; d = hayD ? L : undefined; } else { via = 'num'; pasos.length = 0; } }
    i = !hayI ? undefined : redondo(i); d = !hayD ? undefined : redondo(d); const T = i === undefined ? d : d === undefined ? i : i === null || d === null ? null : i === d || Math.abs(i - d) < 1e-5 * Math.max(1, Math.abs(i)) ? i : undefined;
    return { izq: i, der: d, L: T, via, pasos, prep: via === 'num' ? null : prep }; // undefined: no existe (o la función no existe de ese lado); null: no se pudo concluir
  }
  /** Estudio completo en la ventana [A, B]. */
  function estudio(a, A, B) {
    const d = der(a), d2 = der(d), f = (x) => val(a, x), g = (x) => val(d, x), g2 = (x) => val(d2, x), rt = rotos(a, A, B), av = [], hu = [];
    rt.forEach((x) => { const l = limite(a, x); if ([l.izq, l.der].some((q) => q === Infinity || q === -Infinity)) av.push({ x, i: l.izq, d: l.der }); else if (fin(l.L) && !fin(f(x))) hu.push({ x, y: l.L }); });
    const cerca = (x) => rt.some((q) => Math.abs(q - x) < 1e-5), e = (B - A) * 1e-4;
    const cr = raices(g, A, B).filter((x) => !cerca(x) && fin(f(x))).map((x) => ({ x, y: f(x), k: 0 }));
    rotos(d, A, B).filter((x) => !cerca(x) && fin(f(x))).forEach((x) => { if (!cr.some((q) => Math.abs(q.x - x) < 1e-6)) cr.push({ x, y: f(x), k: 1 }); });
    cr.sort((p, q) => p.x - q.x).forEach((q) => { const i = g(q.x - e), j = g(q.x + e); q.t = !fin(i) || !fin(j) ? 'borde' : i > 0 && j < 0 ? 'máximo' : i < 0 && j > 0 ? 'mínimo' : 'ninguno'; });
    const infl = [...raices(g2, A, B), ...rotos(d2, A, B)].filter((x) => !cerca(x) && fin(f(x)) && g2(x - e) * g2(x + e) < 0).sort((p, q) => p - q).filter((x, i, l) => !i || x - l[i - 1] > 1e-6).map((x) => ({ x, y: f(x) }));
    const ce = raices(f, A, B).filter((x) => !cerca(x)), hor = [-Infinity, Infinity].map((c) => limite(a, c).L), obl = hor.map((h, i) => { if (h !== Infinity && h !== -Infinity) return null; const c = i ? Infinity : -Infinity, m = limite(M.divide(a, { t: 'x' }), c).L; if (!fin(m) || Math.abs(m) < 1e-9) return null; const b = redondo(lado((x) => f(x) - m * x, c, i ? 1 : -1)); return fin(b) ? [m, b] : null; });
    const cor = [A, ...[...rt, ...cr.map((q) => q.x)].filter((x) => x > A && x < B), B].sort((p, q) => p - q), tr = (h, l) => { const o = []; for (let i = 1; i < l.length; i++) { const m = (l[i - 1] + l[i]) / 2, y = h(m); if (l[i] - l[i - 1] < 1e-9 || !fin(y)) continue; o.push({ a: l[i - 1], b: l[i], s: Math.abs(y) < 1e-12 ? 0 : Math.sign(y) }); } return o; };
    const cc = [A, ...[...rt, ...infl.map((q) => q.x), ...cr.filter((q) => q.k).map((q) => q.x)].filter((x) => x > A && x < B), B].sort((p, q) => p - q);
    return { d, d2, f, g, g2, rt, av, hu, cr, infl, ce, hor, obl, mon: tr(g, cor), con: tr(g2, cc) };
  }
  /** Coeficientes de Taylor f⁽ᵏ⁾(a)/k! hasta n + 1. */
  function taylor(a, c, n) { const D = [a], o = []; let k = a, fa = 1; for (let i = 0; i <= n + 1; i++) { if (i) { k = der(k); fa *= i; if (JSON.stringify(k).length > 60000) throw new Error('Las derivadas de esta función se vuelven muy largas: baja el grado del polinomio.'); D.push(k); } const y = val(k, c); if (!fin(y)) throw new Error(`En a = ${M.N(c)} no existe la derivada de orden ${i}. Cambia el centro.`); o.push({ d: y, c: y / fa }); } return { o, D }; }
  CALC.analisis = { tiene, partes, raices, rotos, limite, estudio, taylor, limpio, redondo };
})(typeof window !== 'undefined' ? window : globalThis);

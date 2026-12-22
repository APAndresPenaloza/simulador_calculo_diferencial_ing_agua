/* Secciones cónicas: elementos, puntos, tangentes y clasificación de la ecuación general.
   Forma común q = { t, x0, y0, th, a, b, p }: centro (o vértice de la parábola) y giro th. En los ejes propios (U, V):
   cir y eli: U²/a² + V²/b² = 1, con a ≥ b · hip: U²/a² − V²/b² = 1 · par: V² = 4pU. */
(function (G) {
  'use strict';
  const CALC = G.CALC, { motor: M } = CALC, { N, par } = M, NOM = { cir: 'circunferencia', eli: 'elipse', hip: 'hipérbola', par: 'parábola' };
  const aXY = (q, [u, v]) => [q.x0 + u * Math.cos(q.th) - v * Math.sin(q.th), q.y0 + u * Math.sin(q.th) + v * Math.cos(q.th)].map((x) => (Math.abs(x) < 1e-12 ? 0 : x));
  /** Recta que pasa por P con dirección d: { x } si es vertical; si no, { m, b }. */
  const recta = (P, d) => (Math.abs(d[0]) < 1e-9 * Math.hypot(...d) ? { x: P[0] } : { m: d[1] / d[0], b: P[1] - (d[1] / d[0]) * P[0] });
  const giro = (q, [u, v]) => [u * Math.cos(q.th) - v * Math.sin(q.th), u * Math.sin(q.th) + v * Math.cos(q.th)];
  const textoRecta = (r) => (r.x !== undefined ? `x = ${N(r.x)}` : `y = ${M.recta(r.m, r.b)}`), punto = ([x, y]) => `(${N(x)}; ${N(y)})`;
  function elementos(q) {
    const X = (p) => aXY(q, p), R = (p, d) => recta(X(p), giro(q, d));
    if (q.t === 'par') return { e: 1, c: Math.abs(q.p), vert: [X([0, 0])], foc: [X([q.p, 0])], dir: [R([-q.p, 0], [0, 1])], asi: [], eje: R([0, 0], [1, 0]), lr: 4 * Math.abs(q.p) };
    if (q.t === 'cir') return { e: 0, c: 0, vert: [], foc: [X([0, 0])], dir: [], asi: [], lr: 2 * q.a };
    const h = q.t === 'hip', c = Math.sqrt(h ? q.a ** 2 + q.b ** 2 : q.a ** 2 - q.b ** 2), e = c / q.a;
    return { e, c, vert: [X([q.a, 0]), X([-q.a, 0])], cov: h ? [] : [X([0, q.b]), X([0, -q.b])], foc: [X([c, 0]), X([-c, 0])], dir: c > 1e-9 ? [R([q.a / e, 0], [0, 1]), R([-q.a / e, 0], [0, 1])] : [], asi: h ? [R([0, 0], [q.a, q.b]), R([0, 0], [q.a, -q.b])] : [], eje: R([0, 0], [1, 0]), lr: (2 * q.b ** 2) / q.a };
  }
  /** Punto de la curva para g de 0 a 360 y su derivada dy/dx (null si la tangente es vertical). */
  function en(q, g) {
    const w = (g * Math.PI) / 180; let u, v, du, dv;
    if (q.t === 'par') { v = (4 * q.p * (g - 180)) / 90; u = (v * v) / (4 * q.p); du = v / (2 * q.p); dv = 1; } else if (q.t === 'hip') { const s = g < 180 ? 1 : -1, z = (g - (s > 0 ? 90 : 270)) / 50; u = s * q.a * Math.cosh(z); v = q.b * Math.sinh(z); du = s * q.a * Math.sinh(z); dv = q.b * Math.cosh(z); } else { u = q.a * Math.cos(w); v = q.b * Math.sin(w); du = -q.a * Math.sin(w); dv = q.b * Math.cos(w); }
    const [x, y] = aXY(q, [u, v]), d = giro(q, [du, dv]), r = recta([x, y], d); return { x, y, u, v, m: r.m === undefined ? null : Math.abs(r.m) < 1e-12 ? 0 : r.m, tg: r };
  }
  /** Marco cuadrado que deja ver la figura con todos sus elementos. */
  function marco(q) { const E = elementos(q), P = [...E.foc, ...E.vert, [q.x0, q.y0]]; if (q.t === 'eli' || q.t === 'cir') P.push(...Array.from({ length: 36 }, (_, i) => [en(q, i * 10).x, en(q, i * 10).y])); if (q.t === 'par') P.push(...[aXY(q, [2.6 * q.p, 3.2 * q.p]), aXY(q, [2.6 * q.p, -3.2 * q.p]), aXY(q, [-q.p, 0])]); if (q.t === 'hip') P.push(...[1, -1].flatMap((s) => [1, -1].map((r) => aXY(q, [s * (E.c + 0.7 * q.a), r * q.b * 1.5])))); const x = P.map((p) => p[0]), y = P.map((p) => p[1]), cx = (Math.min(...x) + Math.max(...x)) / 2, cy = (Math.min(...y) + Math.max(...y)) / 2; return { cx, cy, r: Math.max(Math.max(...x) - cx, (Math.max(...y) - cy) * 1.8, 1) * 1.15 }; }
  /** Puntos de la curva dentro de un radio L alrededor del centro; null separa las ramas. */
  function puntos(q, L) {
    const o = [], n = 200, add = (l) => { if (o.length) o.push([o[o.length - 1][0], null]); o.push(...l.map((p) => aXY(q, p))); };
    if (q.t === 'par') { const V = Math.sqrt(4 * Math.abs(q.p) * L), l = []; for (let i = 0; i <= n; i++) { const v = -V + (2 * V * i) / n; l.push([(v * v) / (4 * q.p), v]); } add(l); } else if (q.t === 'hip') { const W = Math.acosh(Math.max(1.05, L / q.a)); [1, -1].forEach((s) => { const l = []; for (let i = 0; i <= n; i++) { const w = -W + (2 * W * i) / n; l.push([s * q.a * Math.cosh(w), q.b * Math.sinh(w)]); } add(l); }); } else { const l = []; for (let i = 0; i <= n; i++) { const w = (2 * Math.PI * i) / n; l.push([q.a * Math.cos(w), q.b * Math.sin(w)]); } add(l); } return o;
  }
  /** Tramo de una recta que cruza el marco. */
  const tramo = (r, k, z = 1) => (r.x !== undefined ? [[r.x, k.cy - k.r * z], [r.x + 1e-7, k.cy + k.r * z]] : [[k.cx - k.r * z, r.m * (k.cx - k.r * z) + r.b], [k.cx + k.r * z, r.m * (k.cx + k.r * z) + r.b]]);
  /** Coeficientes [A, B, C, D, E, F] de la ecuación general de q. */
  function general(q) { const c = Math.cos(q.th), s = Math.sin(q.th); let l, m, n, f; if (q.t === 'par') { l = 0; m = 1; n = -4 * q.p; f = 0; } else { l = 1 / q.a ** 2; m = (q.t === 'hip' ? -1 : 1) / q.b ** 2; n = 0; f = -1; } const A = l * c * c + m * s * s, B = 2 * c * s * (l - m), C = l * s * s + m * c * c, D = n * c, E = n * s, { x0: x, y0: y } = q; return [A, B, C, D - 2 * A * x - B * y, E - 2 * C * y - B * x, A * x * x + B * x * y + C * y * y - D * x - E * y + f]; }
  /** Clasifica Ax² + Bxy + Cy² + Dx + Ey + F = 0 y la lleva a su forma propia. q es null en los casos degenerados; rectas las trae cuando las hay. */
  function clasifica([A, B, C, D, E, F]) {
    const cero = (x, k = 1) => Math.abs(x) < 1e-9 * Math.max(1, k), k = Math.max(Math.abs(A), Math.abs(B), Math.abs(C)); if (k < 1e-12) return { nom: 'no es de segundo grado', q: null, disc: 0 };
    const disc = B * B - 4 * A * C, tipo = cero(disc, k * k) ? 'parabólico' : disc < 0 ? 'elíptico' : 'hiperbólico'; let th = Math.abs(B) < 1e-12 ? 0 : 0.5 * Math.atan2(B, A - C);
    const rot = (t) => { const c = Math.cos(t), s = Math.sin(t); return { a: A * c * c + B * c * s + C * s * s, c: A * s * s - B * c * s + C * c * c, d: D * c + E * s, e: -D * s + E * c }; }; let r = rot(th); const sal = (nom, q, x = {}) => ({ nom, q, disc, tipo, th, r, ...x });
    if (tipo === 'parabólico') { if (Math.abs(r.c) < Math.abs(r.a)) { th += Math.PI / 2; r = rot(th); } const v0 = -r.e / (2 * r.c), K = (r.e * r.e) / (4 * r.c) - F; if (cero(r.d, Math.abs(D) + Math.abs(E))) { const w = K / r.c; if (w < -1e-9) return sal('conjunto vacío', null); const f = { x0: 0, y0: 0, th }, l = [...new Set([Math.sqrt(Math.max(0, w)), -Math.sqrt(Math.max(0, w))].map((x) => Number((v0 + x).toPrecision(12))))]; return sal(l.length > 1 ? 'dos rectas paralelas' : 'una recta doble', null, { rectas: l.map((v) => recta(aXY(f, [0, v]), giro(f, [1, 0]))) }); } const u0 = K / r.d, [x0, y0] = aXY({ x0: 0, y0: 0, th }, [u0, v0]); return sal('parábola', { t: 'par', x0, y0, th, p: -r.d / r.c / 4 }); }
    const u0 = -r.d / (2 * r.a), v0 = -r.e / (2 * r.c), K = (r.d * r.d) / (4 * r.a) + (r.e * r.e) / (4 * r.c) - F, [x0, y0] = aXY({ x0: 0, y0: 0, th }, [u0, v0]), esc = Math.abs(F) + Math.abs(K) + 1;
    if (tipo === 'elíptico') { if (cero(K, esc)) return sal('un solo punto', null, { punto: [x0, y0] }); const a2 = K / r.a, b2 = K / r.c; if (a2 < 0) return sal('conjunto vacío', null); if (Math.abs(a2 - b2) < 1e-9 * a2) return sal('circunferencia', { t: 'cir', x0, y0, th: 0, a: Math.sqrt(a2), b: Math.sqrt(a2) }); return a2 > b2 ? sal('elipse', { t: 'eli', x0, y0, th, a: Math.sqrt(a2), b: Math.sqrt(b2) }) : sal('elipse', { t: 'eli', x0, y0, th: th + Math.PI / 2, a: Math.sqrt(b2), b: Math.sqrt(a2) }); }
    if (cero(K, esc)) { const f = { x0, y0, th }, w = Math.sqrt(-r.a / r.c); return sal('dos rectas que se cruzan', null, { rectas: [1, -1].map((s) => recta([x0, y0], giro(f, [1, s * w]))), punto: [x0, y0] }); }
    const a2 = K / r.a, b2 = K / r.c; return a2 > 0 ? sal('hipérbola', { t: 'hip', x0, y0, th, a: Math.sqrt(a2), b: Math.sqrt(-b2) }) : sal('hipérbola', { t: 'hip', x0, y0, th: th + Math.PI / 2, a: Math.sqrt(b2), b: Math.sqrt(-a2) });
  }
  CALC.conicas = { NOM, elementos, en, marco, puntos, tramo, general, clasifica, aXY, giro, recta, textoRecta, punto, par };
})(typeof window !== 'undefined' ? window : globalThis);

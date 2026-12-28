/* U4. Derivador paso a paso: la persona escribe la función. */
(function () {
  const { motor: M } = CALC, { N, par, sg, recta } = M;
  const EJ = [['Polinomio', '3x^4 - 5x^2 + 7x - 2', 1], ['Producto', 'x^2*sen(x)', 2], ['Cociente', '(x^2+1)/(x-3)', 1], ['Raíz con cadena', 'raiz(x^2+1)', 1.5], ['Exponencial', 'x*e^(-x)', 0.5], ['Logaritmo', 'ln(x^2+3x)', 1], ['Seno al cuadrado', 'sen^2(3x)', 0.5]];
  CALC.modulo({
    id: 'reglas', grupo: 's2', unidad: 'U4', orden: 6, corto: 'Reglas de derivación', titulo: 'Reglas de derivación paso a paso',
    idea: 'Las funciones elementales se derivan combinando unas pocas reglas. Se empieza por la última operación que se haría al evaluar: suma, producto, cociente o composición.',
    controles: [{ id: 'ec', et: 'f(x) =', tipo: 'texto', ini: 'x^2*sen(x)', ayuda: 'Ejemplos: 3x^2 - 5, raiz(x+1), e^(2x), ln(x), sen^2(x), (x+1)/(x-2). Presiona Enter para derivar.' }, { id: 'x0', et: 'Punto de tangencia', min: -5, max: 5, paso: 0.1, ini: 2 }],
    escenarios: EJ.map(([t, ec, x0]) => [t, { ec, x0 }]),
    calcular(p) {
      const a = M.leer(p.ec), d = M.der(a), d2 = M.der(d), f = (x) => M.val(a, x), g = (x) => M.val(d, x), y = f(p.x0), m = g(p.x0), ok = Number.isFinite(y) && Number.isFinite(m) && Math.abs(y) < 1e9 && Math.abs(m) < 1e9;
      const h = 1e-4 * Math.max(1, Math.abs(p.x0)), nu = ok ? (f(p.x0 + h) - f(p.x0 - h)) / (2 * h) : NaN; return { a, d, d2, f, g, y, m, ok, hay: Number.isFinite(y), m2: M.val(d2, p.x0), nu, b: y - m * p.x0, pasos: M.pasos(a), ha: M.html(a), hd: M.html(d), h2: M.html(d2) };
    },
    resultados: (r, p) => [['f′(x)', r.hd, '', { principal: 1 }], [`f(${N(p.x0)})`, r.hay ? N(r.y, 5) : 'no existe'], [`f′(${N(p.x0)})`, r.ok ? N(r.m, 5) : 'no existe'], ['Recta tangente', r.ok ? `y = ${recta(r.m, r.b)}` : 'no hay'], [`f″(${N(p.x0)})`, r.ok && Number.isFinite(r.m2) ? N(r.m2, 5) : 'no existe']],
    revision: (r, p) => (r.ok && Number.isFinite(r.nu) ? [{ ok: Math.abs(r.nu - r.m) < 1e-3 * Math.max(1, Math.abs(r.m)), t: 'La derivada exacta coincide con la pendiente medida sobre la gráfica.', f: `Medida: ${N(r.nu, 5)}` }] : [{ ok: null, t: `En x = ${N(p.x0)} no hay tangente: mueve el punto.` }]),
    viendo: (r, p) => (r.ok ? `En x = ${N(p.x0)} la recta tangente tiene pendiente ${N(r.m)}: la función ${r.m > 1e-9 ? 'es creciente' : r.m < -1e-9 ? 'es decreciente' : 'tiene tangente horizontal'} en ese punto. La curva celeste es la derivada: su altura en cada x es la pendiente de la curva amarilla.` : `En x = ${N(p.x0)} la función no está definida o no es derivable. Escoge otro punto de tangencia.`),
    ojo: 'La derivada de un producto no es el producto de las derivadas: (x·x)′ = 2x, mientras que 1·1 = 1.',
    modelo: (r, p) => [{ t: 'Función', f: `<i>f</i>(<i>x</i>) = ${r.ha}` }, ...(r.pasos.length ? r.pasos.slice(0, 9) : [{ t: 'Función sin reglas que aplicar', f: r.d.t === 'n' && r.d.p === 0 ? 'La derivada de una constante es <b>0</b>' : 'La derivada de <i>x</i> es <b>1</b>' }]), ...(r.h2.length < 700 ? [{ t: 'Segunda derivada', f: `<i>f</i>″(<i>x</i>) = ${r.h2}` }] : []), { t: 'Resultado', f: `<i>f</i>′(<i>x</i>) = <b>${r.hd}</b>`, s: r.ok ? `En ${N(p.x0)}: <i>y</i> = ${N(r.y)}${sg(r.m)}·(<i>x</i> − ${par(p.x0)})` : '' }],
    grafica(r, p) { const w = medio(r.f, p.x0), A = p.x0 - w, B = p.x0 + w, pt = corta(M.muestra(r.f, A, B, 400)), pd = corta(M.muestra(r.g, A, B, 400)), [a, b] = alto(pt, pd, r, w, 12); const hay = (l) => (l.some((q) => q[1] !== null) ? l : [[A, 0]]); return { titulo: r.ok ? `Pendiente ${N(r.m)} en x = ${N(p.x0)}` : `Sin tangente en x = ${N(p.x0)}`, ejeX: { et: 'x', min: A, max: B }, ejeY: { et: 'y', min: a, max: b }, series: [{ nombre: 'f(x)', color: 1, puntos: hay(pt) }, { nombre: 'f′(x)', color: 2, guion: true, puntos: hay(pd) }], puntos: r.ok ? [{ x: p.x0, y: r.y, et: `f = ${N(r.y)}` }] : [] }; },
    reto(z) {
      const t = z.ent(1, 7), a = z.ent(2, 6), b = z.ent(1, 6), c = z.ent(1, 3);
      if (t === 1) return { q: `Si f(x) = ${a}x³ − ${b}x² + 4x, ¿cuánto vale f′(${c})?`, r: 3 * a * c * c - 2 * b * c + 4, tol: 0, abs: 0.01, e: `f′(x) = ${3 * a}x² − ${2 * b}x + 4, y en ${c} da ${N(3 * a * c * c - 2 * b * c + 4)}.` };
      if (t === 2) return { q: `Si f(x) = (x² + ${a})(${b}x − 1), ¿cuánto vale f′(${c})?`, r: 2 * c * (b * c - 1) + (c * c + a) * b, tol: 0, abs: 0.01, e: `Producto: 2x(${b}x − 1) + (x² + ${a})·${b}. En ${c}: ${N(2 * c * (b * c - 1))} + ${N((c * c + a) * b)} = ${N(2 * c * (b * c - 1) + (c * c + a) * b)}.` };
      if (t === 3) { const r = (a * (c + b) - a * c) / (c + b) ** 2; return { q: `Si f(x) = ${a}x ÷ (x + ${b}), ¿cuánto vale f′(${c})?`, r, tol: 0.02, e: `Cociente: (${a}(x + ${b}) − ${a}x) ÷ (x + ${b})² = ${a * b} ÷ (x + ${b})². En ${c}: ${a * b} ÷ ${(c + b) ** 2} = ${N(r)}.` }; }
      if (t === 4) return { q: `Si f(x) = x²·eˣ, ¿cuánto vale f′(${c})?`, r: (2 * c + c * c) * Math.exp(c), tol: 0.02, e: `Producto: 2x·eˣ + x²·eˣ = eˣ(2x + x²). En ${c}: ${N(2 * c + c * c)}·e^${c} = ${N((2 * c + c * c) * Math.exp(c))}.`.replace(`e^${c}`, `e<sup>${c}</sup>`) };
      if (t === 5) return { q: `Si f(x) = ${a}√x + ${b}/x, ¿cuánto vale f′(4)?`, r: a / 4 - b / 16, tol: 0.02, abs: 0.002, e: `f′(x) = ${a} ÷ (2√x) − ${b} ÷ x². En 4: ${N(a / 4)} − ${N(b / 16)} = ${N(a / 4 - b / 16)}.` };
      if (t === 6) return { q: `Si f(x) = ${a}·sen x + ${b}·cos x, ¿cuánto vale f′(0)?`, r: a, tol: 0, abs: 0.01, e: `f′(x) = ${a}·cos x − ${b}·sen x. En 0: ${a}·1 − ${b}·0 = ${a}.` };
      return { q: `Si f(x) = x⁴ − ${a}x³, ¿cuánto vale la segunda derivada en x = ${c}?`, r: 12 * c * c - 6 * a * c, tol: 0, abs: 0.01, e: `f″(x) = 12x² − ${6 * a}x. En ${c} da ${N(12 * c * c - 6 * a * c)}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) { const T = CALC.tres, w = medio(r.f, p.x0), A = p.x0 - w, B = p.x0 + w, pt = corta(M.muestra(r.f, A, B, 400)), pd = corta(M.muestra(r.g, A, B, 400)), [a, b] = alto(pt, pd, r, w, 10); o.empieza([A, B, a, b]); o.curva('d', pd, T.C.g, { fondo: 0.25, gr: 0.028, z: -0.22 }); o.curva('f', pt, T.C.f); if (r.ok) { o.recta('t', p.x0, r.y, r.m, T.C.tan, { L: 4 }); o.punto('p', p.x0, r.y, T.C.tan); o.texto('l', p.x0, r.y, `m = ${N(r.m, 3)}`, { dx: r.m > 0 ? -0.8 : 0.8 }); } o.termina(); } },
    casos: [],
  });
  /** Medio ancho de la ventana: 5, o menos si la función oscila tanto que la gráfica se vería como una franja. */
  function medio(f, x0) { let n = 0, s = 0, y = f(x0 - 5); for (let i = 1; i <= 1000; i++) { const v = f(x0 - 5 + i / 100), d = Math.sign(v - y); if (d && s && d !== s) n++; if (d) s = d; y = v; } return n > 8 ? Math.max(0.05, Number(((5 * 6) / n).toPrecision(2))) : 5; }
  /** Alto de la ventana: el de la función; si oscila, también el de su derivada. */
  function alto(pt, pd, r, w, tope) { const v = M.ventana(pt.some((q) => q[1] !== null) ? pt : [[0, 0]], [r.ok ? r.y : NaN], tope); if (w === 5 || !pd.some((q) => q[1] !== null)) return v; const u = M.ventana(pd, [], tope); return u[1] - u[0] <= 9 * (v[1] - v[0]) ? [Math.min(u[0], v[0]), Math.max(u[1], v[1])] : v; }
  /** Corta la curva donde salta de un lado al otro de una asíntota. */
  function corta(l) { const o = []; l.forEach((q, i) => { const a = l[i - 1], z = l[i - 2]; if (a && z && q[1] !== null && a[1] !== null && z[1] !== null) { const d = Math.abs(q[1] - a[1]), e = Math.abs(a[1] - z[1]); if (d > 1 && d > 6 * e && q[1] * a[1] < 0) o.push([(q[0] + a[0]) / 2, null]); } o.push(q); }); return o; }
})();

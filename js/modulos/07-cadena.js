/* U4. Regla de la cadena con ruedas conectadas. */
(function () {
  const { motor: M } = CALC, { N, par, sg } = M;
  const FU = { u2: ['u²', (u) => u * u, (u) => 2 * u, '2<i>u</i>', '<i>u</i>²'], u3: ['u³', (u) => u ** 3, (u) => 3 * u * u, '3<i>u</i>²', '<i>u</i>³'], raiz: ['√u', (u) => (u < 0 ? NaN : Math.sqrt(u)), (u) => 1 / (2 * Math.sqrt(u)), M.frac(1, '2√<i>u</i>'), '√<i>u</i>'], sen: ['sen u', Math.sin, Math.cos, 'cos <i>u</i>', 'sen <i>u</i>'], exp: ['eᵘ', Math.exp, Math.exp, '<i>e</i><sup><i>u</i></sup>', '<i>e</i><sup><i>u</i></sup>'], ln: ['ln u', (u) => (u > 0 ? Math.log(u) : NaN), (u) => 1 / u, M.frac(1, '<i>u</i>'), 'ln <i>u</i>'] };
  const IN = { lin: ['a·x + b', (x, p) => p.a * x + p.b, (x, p) => p.a, (p) => `${N(p.a)}<i>x</i>${sg(p.b)}`, (p) => N(p.a)], cua: ['a·x² + b', (x, p) => p.a * x * x + p.b, (x, p) => 2 * p.a * x, (p) => `${N(p.a)}<i>x</i>²${sg(p.b)}`, (p) => `${N(2 * p.a)}<i>x</i>`], sen: ['a·sen x + b', (x, p) => p.a * Math.sin(x) + p.b, (x, p) => p.a * Math.cos(x), (p) => `${N(p.a)} sen <i>x</i>${sg(p.b)}`, (p) => `${N(p.a)} cos <i>x</i>`] };
  CALC.modulo({
    id: 'cadena', grupo: 's2', unidad: 'U4', orden: 7, corto: 'Regla de la cadena', titulo: 'Regla de la cadena',
    idea: 'La derivada de una función compuesta es el producto de las derivadas de sus componentes, cada una evaluada en su argumento. El tren de engranajes lo representa: las relaciones de transmisión se multiplican.',
    controles: [{ id: 'ext', et: 'Función externa, y =', tipo: 'lista', ini: 'u2', ops: Object.entries(FU).map(([k, v]) => [k, v[0]]) }, { id: 'int', et: 'Función interna, u =', tipo: 'lista', ini: 'lin', ops: Object.entries(IN).map(([k, v]) => [k, v[0]]) }, { id: 'a', et: 'a', min: -3, max: 3, paso: 0.5, ini: 2 }, { id: 'b', et: 'b', min: -4, max: 6, paso: 0.5, ini: -1 }, { id: 'x0', et: 'x', min: -2, max: 2, paso: 0.1, ini: 1 }],
    escenarios: [['(2x − 1)²', { ext: 'u2', int: 'lin', a: 2, b: -1, x0: 1 }], ['√(x² + 4)', { ext: 'raiz', int: 'cua', a: 1, b: 4, x0: 1.5 }], ['Seno de x²', { ext: 'sen', int: 'cua', a: 1, b: 0, x0: 1.2 }], ['e elevado a −x', { ext: 'exp', int: 'lin', a: -1, b: 0, x0: 0.5 }], ['ln(2x + 3)', { ext: 'ln', int: 'lin', a: 2, b: 3, x0: 0 }]],
    calcular(p) { const [, F, dF, tF, hF] = FU[p.ext], [, g, dg, hg, tg] = IN[p.int], u = g(p.x0, p); if ((p.ext === 'raiz' || p.ext === 'ln') && u <= 1e-9) throw new Error(`Aquí u = ${N(u)} y ${p.ext === 'ln' ? 'el logaritmo' : 'la derivada de la raíz'} necesita u positivo. Sube b o cambia x.`); const du = dg(p.x0, p), dy = dF(u), y = F(u); return { u, du, dy, y, m: du * dy, tF, hF, hg: hg(p), tg: tg(p), f: (x) => F(g(x, p)) }; },
    resultados: (r) => [['dy/dx', N(r.m, 5), '', { principal: 1 }], ['du/dx, derivada de la función interna', N(r.du, 5)], ['dy/du, derivada de la función externa', N(r.dy, 5)], ['u', N(r.u, 5)], ['y', N(r.y, 5)]],
    viendo: (r) => `Por cada vuelta de x, u da ${N(r.du, 3)}, y por cada vuelta de u, y da ${N(r.dy, 3)}. El producto de las dos relaciones, ${N(r.m, 3)}, es dy/dx.${r.du < 0 || r.dy < 0 ? ' El signo negativo indica giro en sentido contrario.' : ''} La animación limita la velocidad de los engranajes muy rápidos para que el giro sea visible.`,
    ojo: 'El error más frecuente es omitir la derivada de la función interna: la derivada de (2x − 1)² no es 2(2x − 1), sino 2(2x − 1)·2.',
    modelo: (r, p) => [{ t: 'Separar las dos funciones', f: `<i>y</i> = ${r.hF}, con <i>u</i> = ${r.hg}` }, { t: 'Regla de la cadena', f: `${M.frac('<i>dy</i>', '<i>dx</i>')} = ${M.frac('<i>dy</i>', '<i>du</i>')}·${M.frac('<i>du</i>', '<i>dx</i>')}`, s: `${M.frac('<i>dy</i>', '<i>dx</i>')} = ${r.tF}·(${r.tg})` }, { t: `En x = ${N(p.x0)}`, f: `<i>u</i> = ${N(r.u, 5)}`, s: `${N(r.dy, 5)} × ${par(r.du, 5)} = <b>${N(r.m, 5)}</b>` }],
    grafica(r, p) { const A = p.x0 - 2, B = p.x0 + 2, pt = M.muestra(r.f, A, B, 240), [a, b] = M.ventana(pt, [r.y], 10), t = [[A, r.y - 2 * r.m], [B, r.y + 2 * r.m]]; return { titulo: `La tangente de la función compuesta tiene pendiente ${N(r.m)}`, ejeX: { et: 'x', min: A, max: B }, ejeY: { et: 'y', min: a, max: b }, series: [{ nombre: 'Función compuesta', corto: 'y', color: 1, puntos: pt }, { nombre: 'Tangente', color: 2, guion: true, puntos: t }], puntos: [{ x: p.x0, y: r.y, et: N(r.y) }] }; },
    reto(z) {
      const t = z.ent(1, 6), a = z.ent(2, 5), b = z.ent(1, 5), n = z.ent(3, 5);
      if (t === 1) return { q: `Si f(x) = (${a}x − ${2 * a - 1})<sup>${n}</sup>, ¿cuánto vale f′(2)?`, r: n * a, tol: 0, abs: 0.01, e: `f′(x) = ${n}·(${a}x − ${2 * a - 1})<sup>${n - 1}</sup>·${a}. En x = 2 la función interna vale 1, y queda ${n}·${a} = ${n * a}.` };
      if (t === 2) return { q: `Si f(x) = √(x² + ${2 * b + 1}), ¿cuánto vale f′(${b})?`, r: b / (b + 1), e: `f′(x) = x ÷ √(x² + ${2 * b + 1}). En ${b}: ${b} ÷ √${(b + 1) ** 2} = ${b} ÷ ${b + 1} = ${N(b / (b + 1))}.` };
      if (t === 3) return { q: `Si f(x) = sen(${a}x) + ${b}x, ¿cuánto vale f′(0)?`, r: a + b, tol: 0, abs: 0.01, e: `f′(x) = ${a}·cos(${a}x) + ${b}. En 0: ${a} + ${b} = ${a + b}.` };
      if (t === 4) return { q: `Si f(x) = ln(${a}x + ${b}), ¿cuánto vale f′(1)?`, r: a / (a + b), e: `f′(x) = ${a} ÷ (${a}x + ${b}). En 1: ${a} ÷ ${a + b} = ${N(a / (a + b))}.` };
      if (t === 5) return { q: `Si f(x) = ${b}·e<sup>${a}x</sup>, ¿cuánto vale f′(0)?`, r: a * b, tol: 0, abs: 0.01, e: `f′(x) = ${b}·${a}·e<sup>${a}x</sup>. En 0: ${a * b}·1 = ${a * b}.` };
      return { q: `Si y = u³ y en cierto punto u = ${b} y du/dx = ${a}, ¿cuánto vale dy/dx?`, r: 3 * b * b * a, tol: 0, abs: 0.01, e: `dy/dx = 3u²·du/dx = 3·${b * b}·${a} = ${3 * b * b * a}.` };
    },
    escena: { cam: { az: 0.3, pol: 1.3, dist: 8.2, x: 0.5, y: 1.42, ancho: 6.9 },
      crear(T, g) {
        const o = { r: [] }; const s = T.sombra(4); s.position.y = -0.05; g.add(s);
        [['x', T.C.gris, 0.85, -2.55], ['u', T.C.g, 1.05, 0], ['y', T.C.f, 0.95, 2.6]].forEach(([n, c, R, x], i) => {
          const k = new THREE.Group(); k.position.set(x, 1.75, 0); const d = T.cilindro(R, R, 0.28, c, { rug: 0.45 }); d.rotation.x = Math.PI / 2; k.add(d); for (let j = 0; j < 16; j++) { const q = (j * Math.PI) / 8, w = T.caja(0.17, 0.15, 0.28, c, { rug: 0.45 }); w.position.set(Math.cos(q) * (R + 0.05), Math.sin(q) * (R + 0.05), 0); w.rotation.z = q; k.add(w); }
          k.add(T.barra([0, 0, 0.2], [0, R * 0.86, 0.2], 0.06, T.C.tan, { emis: 0.5 })); const e = T.esfera(0.13, '#FFFFFF'); e.position.z = 0.2; k.add(e); g.add(k); const pie = T.caja(0.16, 1.7, 0.16, '#5A4A95'); pie.position.set(x, 0.85, -0.35); g.add(pie);
          const l = T.etiqueta(n, { alto: 0.5 }); l.position.set(x, 3.25, 0); const v = T.etiqueta('', { alto: 0.36, fondo: 'rgba(30,20,62,.78)' }); v.position.set(x, 0.12, 0.7); g.add(l, v); o.r.push({ k, v, w: 1 });
          if (i) { const f = T.etiqueta('', { alto: 0.36, color: '#FFC94D' }); f.position.set(x - 1.3, 3.25, 0); g.add(f); o['f' + i] = f; g.add(T.flecha([x - 1.52, 2.88, 0], [x - 1.08, 2.88, 0], T.C.f, 0.035)); }
        }); return o;
      },
      actualizar(o, r) { const w = [1, r.du, r.m], k = Math.min(1, 6 / Math.max(1, ...w.map(Math.abs))); o.r.forEach((q, i) => { q.w = w[i] * k; q.v.texto(`${N(w[i], 3)} ${Math.abs(w[i]) === 1 ? 'vuelta' : 'vueltas'}`); }); o.f1.texto(`× ${N(r.du, 3)}`); o.f2.texto(`× ${N(r.dy, 3)}`); },
      animar(o, t, dt) { o.r.forEach((q) => { q.k.rotation.z -= q.w * dt; }); } },
    casos: [{ que: 'Derivada de √(x² + 9) en x = 4', calc: () => FU.raiz[2](25) * IN.cua[2](4, { a: 1, b: 9 }), ref: 0.8, tol: 1e-12, fuente: 'A mano: 4 ÷ 5' }],
  });
})();

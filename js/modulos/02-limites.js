/* U3. Límite en un punto: acercarse por los dos lados. */
(function () {
  const { motor: M, formato: F } = CALC, { N, frac } = M;
  const L = {
    hueco: { t: 'Discontinuidad evitable: (x² − a²) ÷ (x − a)', c: (p) => p.a, f: (x, p) => x + p.a, i: (p) => 2 * p.a, d: (p) => 2 * p.a, h: (p) => frac(`<i>x</i>² − ${N(p.a * p.a)}`, `<i>x</i> − ${N(p.a)}`), via: (p) => `${frac(`(<i>x</i> − ${N(p.a)})(<i>x</i> + ${N(p.a)})`, `<i>x</i> − ${N(p.a)}`)} = <i>x</i> + ${N(p.a)} → <b>${N(2 * p.a)}</b>`, m: 'Factorizar y simplificar' },
    raiz: { t: 'Con raíz: (√(x + a) − √a) ÷ x', c: () => 0, f: (x, p) => (x + p.a < 0 ? NaN : 1 / (Math.sqrt(x + p.a) + Math.sqrt(p.a))), i: (p) => 1 / (2 * Math.sqrt(p.a)), d: (p) => 1 / (2 * Math.sqrt(p.a)), h: (p) => frac(`√(<i>x</i> + ${N(p.a)}) − √${N(p.a)}`, '<i>x</i>'), via: (p) => `${frac(1, `√(<i>x</i> + ${N(p.a)}) + √${N(p.a)}`)} → ${frac(1, `2√${N(p.a)}`)} = <b>${N(1 / (2 * Math.sqrt(p.a)))}</b>`, m: 'Multiplicar por el conjugado' },
    seno: { t: 'Trigonométrico: sen(kx) ÷ x', c: () => 0, f: (x, p) => Math.sin(p.k * x) / x, i: (p) => p.k, d: (p) => p.k, h: (p) => frac(`sen(${N(p.k)}<i>x</i>)`, '<i>x</i>'), via: (p) => `${N(p.k)}·${frac(`sen(${N(p.k)}<i>x</i>)`, `${N(p.k)}<i>x</i>`)} → ${N(p.k)}·1 = <b>${N(p.k)}</b>`, m: 'Límite notable del seno' },
    cos: { t: 'Trigonométrico: (1 − cos(kx)) ÷ x²', c: () => 0, f: (x, p) => (2 * Math.sin((p.k * x) / 2) ** 2) / (x * x), i: (p) => (p.k * p.k) / 2, d: (p) => (p.k * p.k) / 2, h: (p) => frac(`1 − cos(${N(p.k)}<i>x</i>)`, '<i>x</i>²'), via: (p) => `${frac(`${N(p.k * p.k)}`, 2)} = <b>${N((p.k * p.k) / 2)}</b>`, m: 'Usar 1 − cos u = 2·sen²(u/2)' },
    salto: { t: 'De salto: |x − a| ÷ (x − a)', c: (p) => p.a, f: (x, p) => Math.sign(x - p.a), i: () => -1, d: () => 1, h: (p) => frac(`|<i>x</i> − ${N(p.a)}|`, `<i>x</i> − ${N(p.a)}`), via: () => 'Por la izquierda da −1 y por la derecha da 1: <b>no existe</b>', m: 'Comparar los límites laterales' },
    inf: { t: 'Infinito: 1 ÷ (x − a)²', c: (p) => p.a, f: (x, p) => 1 / (x - p.a) ** 2, i: () => Infinity, d: () => Infinity, h: (p) => frac(1, `(<i>x</i> − ${N(p.a)})²`), via: () => 'El denominador se acerca a 0 siempre positivo: <b>+∞</b>', m: 'Revisar el signo del denominador' },
    inv: { t: 'Infinito con signos distintos: 1 ÷ (x − a)', c: (p) => p.a, f: (x, p) => 1 / (x - p.a), i: () => -Infinity, d: () => Infinity, h: (p) => frac(1, `<i>x</i> − ${N(p.a)}`), via: () => 'Por la izquierda −∞ y por la derecha +∞: <b>no existe</b>', m: 'Comparar los límites laterales' },
  };
  const conA = ['hueco', 'raiz', 'salto', 'inf', 'inv'], S = (v) => (v === Infinity ? '+∞' : v === -Infinity ? '−∞' : N(v, 6));

  CALC.modulo({
    id: 'limites', grupo: 's2', unidad: 'U3', orden: 2, corto: 'Límites', titulo: 'Límite en un punto',
    idea: 'El límite es el valor al que tienden las imágenes cuando x se aproxima a un punto. No depende de cuánto vale la función en ese punto ni de si está definida ahí.',
    controles: [
      { id: 'c', et: 'Función', tipo: 'lista', ini: 'hueco', ops: Object.entries(L).map(([k, v]) => [k, v.t]) },
      { id: 'a', et: 'a', min: 1, max: 6, paso: 1, ini: 2, si: (p) => conA.includes(p.c) }, { id: 'k', et: 'k', min: 1, max: 6, paso: 1, ini: 3, si: (p) => !conA.includes(p.c) },
      { id: 'd', et: 'Distancia al punto', min: 0.001, max: 1, log: true, ini: 0.5, ayuda: 'Redúcela y observa a qué valor tienden los dos lados.' },
    ],
    escenarios: [['Discontinuidad evitable', { c: 'hueco', a: 2, d: 0.5 }], ['Raíz y conjugado', { c: 'raiz', a: 4, d: 0.5 }], ['Seno entre x', { c: 'seno', k: 3, d: 0.3 }], ['Salto: no existe', { c: 'salto', a: 2, d: 0.5 }], ['Infinito', { c: 'inf', a: 2, d: 0.5 }]],
    calcular(p) { const q = L[p.c], x = q.c(p), f = (t) => q.f(t, p), i = q.i(p), d = q.d(p), ex = i === d; return { q, x, f, i, d, ex, lim: ex ? i : null, fi: f(x - p.d), fd: f(x + p.d) }; },
    resultados: (r, p) => [['Límite', r.ex ? S(r.lim) : 'no existe', '', { principal: 1 }], ['Por la izquierda', S(r.i), '', { nota: `En x = ${N(r.x - p.d, 5)} la función vale ${N(r.fi, 6)}` }], ['Por la derecha', S(r.d), '', { nota: `En x = ${N(r.x + p.d, 5)} la función vale ${N(r.fd, 6)}` }], ['Valor en el punto', p.c === 'raiz' || p.c === 'hueco' || p.c === 'seno' || p.c === 'cos' ? '0/0, no definido' : 'no definido']],
    revision: (r) => [{ ok: r.ex, t: r.ex ? 'Los dos límites laterales son iguales.' : 'Los límites laterales no son el mismo número.' }, { ok: Number.isFinite(r.i) && Number.isFinite(r.d), t: Number.isFinite(r.i) && Number.isFinite(r.d) ? 'Los dos límites laterales son finitos.' : 'Al menos un límite lateral no es finito.' }],
    viendo: (r, p) => (r.ex && Number.isFinite(r.lim) ? `Los dos puntos se aproximan por lados distintos y sus alturas tienden al mismo valor, ${N(r.lim)}. El aro marca que la función no está definida ahí, y aun así el límite existe.` : r.ex ? 'Por los dos lados las imágenes crecen sin cota. Se escribe +∞, que no es un número: describe un comportamiento no acotado.' : `Los límites laterales son distintos: ${S(r.i)} por la izquierda y ${S(r.d)} por la derecha. Por eso el límite no existe.`),
    ojo: '0/0 no significa «no existe» ni «vale 0»: es una forma indeterminada. Antes de sustituir hay que factorizar, racionalizar con el conjugado o usar un límite notable.',
    modelo: (r, p) => [{ t: 'Límite que se calcula', f: `lím<sub><i>x</i>→${N(r.x)}</sub> ${r.q.h(p)}`, s: p.c in { hueco: 1, raiz: 1, seno: 1, cos: 1 } ? 'Al sustituir da 0/0: es una forma indeterminada.' : 'Al sustituir, el denominador da 0.' }, { t: r.q.m, f: r.q.via(p) }, { t: 'Criterio', f: 'El límite es <i>L</i> si lím<sub><i>x</i>→<i>c</i>⁻</sub> <i>f</i> = lím<sub><i>x</i>→<i>c</i>⁺</sub> <i>f</i> = <i>L</i>', s: `Izquierda ${S(r.i)}, derecha ${S(r.d)}: <b>${r.ex ? 'son iguales' : 'son distintos'}</b>${r.ex && !Number.isFinite(r.lim) ? ', pero no finitos: el límite no existe como número real' : ''}` }],
    panel: { html: (r) => `<h2>Tabla de acercamiento</h2><table><thead><tr><th>Distancia</th><th>Izquierda</th><th>Derecha</th></tr></thead><tbody>${[0.1, 0.01, 0.001, 0.0001].map((d) => `<tr><td>${String(d).replace('.', ',')}</td><td>${N(r.f(r.x - d), 6)}</td><td>${N(r.f(r.x + d), 6)}</td></tr>`).join('')}</tbody></table>`, al: () => null },
    grafica(r, p) { const A = r.x - 3, B = r.x + 3, pt = M.muestra(r.f, A, B, 220, [r.x]), fin = Number.isFinite(r.i) && Number.isFinite(r.d), [a, b] = fin ? M.ventana(pt, [r.i, r.d], 8) : r.i < 0 ? [-8, 8] : [-0.5, 10]; return { titulo: r.ex ? (fin ? `Los dos límites laterales son ${N(r.lim)}` : 'La función no está acotada por ningún lado') : 'Los límites laterales son distintos', ejeX: { et: 'x', min: A, max: B }, ejeY: { et: 'f(x)', min: a, max: b }, series: [{ nombre: 'f(x)', color: 1, puntos: pt }], refs: [{ x: r.x, et: `x = ${N(r.x)}`, alto: 0.95 }], puntos: [...(fin ? (r.ex ? [r.i] : [r.i, r.d]) : []).map((y) => ({ x: r.x, y, hueco: true })), { x: r.x - p.d, y: r.fi, fijo: true }, { x: r.x + p.d, y: r.fd, fijo: true }].filter((q) => q.y <= b && q.y >= a) }; },
    reto(z) {
      const t = z.ent(1, 6), a = z.ent(2, 7), b = z.ent(1, 6), k = z.ent(2, 9);
      if (t === 1) return { q: `Calcula el límite de (x² − ${a * a}) ÷ (x − ${a}) cuando x tiende a ${a}.`, r: 2 * a, tol: 0, abs: 0.01, e: `(x − ${a})(x + ${a}) ÷ (x − ${a}) = x + ${a}, que tiende a ${2 * a}.` };
      if (t === 2) return { q: `Calcula el límite de (√(x + ${a * a}) − ${a}) ÷ x cuando x tiende a 0.`, r: 1 / (2 * a), tol: 0.02, e: `Con el conjugado queda 1 ÷ (√(x + ${a * a}) + ${a}), que tiende a 1 ÷ ${2 * a} = ${N(1 / (2 * a))}.` };
      if (t === 3) return { q: `Calcula el límite de sen(${k}x) ÷ (${a}x) cuando x tiende a 0.`, r: k / a, tol: 0.02, e: `sen(u) ÷ u tiende a 1, así que el límite es ${k} ÷ ${a} = ${N(k / a)}.` };
      if (t === 4) return { q: `Calcula el límite de (x²${a === b ? '' : ` ${a > b ? '+' : '−'} ${Math.abs(a - b) === 1 ? '' : Math.abs(a - b)}x`} − ${a * b}) ÷ (x − ${b}) cuando x tiende a ${b}.`, r: a + b, tol: 0, abs: 0.01, e: `El numerador es (x − ${b})(x + ${a}). Se simplifica y queda x + ${a}, que tiende a ${a + b}.` };
      if (t === 5) return { q: `Calcula el límite de (1 − cos(${k}x)) ÷ x² cuando x tiende a 0.`, r: (k * k) / 2, tol: 0.02, e: `(1 − cos u) ÷ u² tiende a 1/2; con u = ${k}x queda ${k * k} ÷ 2 = ${N((k * k) / 2)}.` };
      return { q: `Calcula el límite de (x³ − ${a ** 3}) ÷ (x − ${a}) cuando x tiende a ${a}.`, r: 3 * a * a, tol: 0, abs: 0.01, e: `x³ − ${a ** 3} = (x − ${a})(x² + ${a}x + ${a * a}). El límite es ${a * a} + ${a * a} + ${a * a} = ${3 * a * a}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) {
        const T = CALC.tres, A = r.x - 3, B = r.x + 3, pt = M.muestra(r.f, A, B, 240, [r.x]), fin = Number.isFinite(r.i) && Number.isFinite(r.d), [a, b] = fin ? M.ventana(pt, [r.i, r.d], 7) : r.i < 0 ? [-8, 8] : [-0.5, 10];
        o.empieza([A, B, a, b]); o.curva('f', pt, T.C.f); if (fin) { o.hueco('h1', r.x, r.i, T.C.tan, 0.17); if (!r.ex) o.hueco('h2', r.x, r.d, T.C.tan, 0.17); o.texto('t', r.x, r.d, r.ex ? `límite ${N(r.lim)}` : `derecha ${N(r.d)}`, { dy: 0.5 }); if (!r.ex) o.texto('t2', r.x, r.i, `izquierda ${N(r.i)}`, { dy: -0.45 }); }
        o.segm('v', r.x, a, r.x, b, T.C.gris, 0.012, -0.3); o.i = o.punto('i', r.x - p.d, r.fi, T.C.g); o.d = o.punto('d', r.x + p.d, r.fd, T.C.ok); o.r = r; o.dist = p.d; o.termina();
      },
      animar(o, t) { const r = o.r, u = (t % 4) / 4, k = o.dist * (1 - Math.min(1, u * 1.35)) + 0.0008; for (const [q, s] of [[o.i, -1], [o.d, 1]]) { const x = r.x + s * k, y = r.f(x); q.visible = Number.isFinite(y) && o.dentro(x, y); q.position.set(o.X(x), o.Y(y), 0.36); } } },
    casos: [{ que: 'sen(3x) ÷ x muy cerca de 0', calc: () => L.seno.f(1e-5, { k: 3 }), ref: 3, tol: 1e-6, fuente: 'Límite notable' }, { que: '(√(x + 4) − 2) ÷ x cerca de 0', calc: () => L.raiz.f(1e-7, { a: 4 }), ref: 0.25, tol: 1e-6, fuente: 'Conjugado, a mano' }],
  });
})();

/* U2. Transformaciones de una función base. */
(function () {
  const { motor: M, formato: F } = CALC, { num } = F, { N, par, sg } = M;
  const B = {
    x2: { t: 'x²', f: (u) => u * u, h: (u) => `${u}²`, min: 0 }, x3: { t: 'x³', f: (u) => u ** 3, h: (u) => `${u}³` }, abs: { t: '|x|', f: Math.abs, h: (u) => `|${u.replace(/^\((.*)\)$/, '$1')}|`, min: 0 },
    raiz: { t: '√x', f: (u) => (u >= -1e-12 ? Math.sqrt(Math.max(0, u)) : NaN), h: (u) => `√${u}`, min: 0, dom: 'raiz' }, inv: { t: '1/x', f: (u) => (Math.abs(u) < 1e-12 ? NaN : 1 / u), h: (u) => M.frac(1, u.replace(/^\((.*)\)$/, '$1')), dom: 'inv' },
    sen: { t: 'sen x', f: Math.sin, h: (u) => `sen${u}` }, exp: { t: 'eˣ', f: Math.exp, h: (u) => `<i>e</i><sup>${u.replace(/^\((.*)\)$/, '$1')}</sup>`, min: 0, abierto: true }, ln: { t: 'ln x', f: (u) => (u > 0 ? Math.log(u) : NaN), h: (u) => `ln${u}`, dom: 'ln' },
  };
  const dentro = (b, h) => { const c = b === 1 ? '' : b === -1 ? '−' : N(b), x = h === 0 ? '<i>x</i>' : `<i>x</i>${sg(-h)}`; return c && h !== 0 ? `(${c}(${x}))` : `(${c}${x})`; };
  const escribe = (g, a, b, h, k) => { const c = a === 1 ? '' : a === -1 ? '−' : N(a) + (g === 'inv' || g === 'exp' ? '·' : ''); return `${c}${B[g].h(dentro(b, h))}${k ? sg(k) : ''}`; };

  CALC.modulo({
    id: 'funciones', grupo: 's1', unidad: 'U2', orden: 1, corto: 'Transformación de funciones', titulo: 'Transformación de funciones',
    idea: 'Los parámetros de y = a·g(b(x − h)) + k trasladan, dilatan y reflejan la gráfica de una función base. Los externos (a, k) actúan sobre la imagen; los internos (b, h), sobre la variable.',
    controles: [
      { id: 'g', et: 'Función base', tipo: 'lista', ini: 'x2', ops: Object.entries(B).map(([k, v]) => [k, v.t]) },
      { id: 'a', et: 'a: dilatación vertical', min: -3, max: 3, paso: 0.5, ini: -1 }, { id: 'b', et: 'b: compresión horizontal', min: -3, max: 3, paso: 0.5, ini: 1 },
      { id: 'h', et: 'h: traslación horizontal', min: -4, max: 4, paso: 0.5, ini: 1 }, { id: 'k', et: 'k: traslación vertical', min: -4, max: 4, paso: 0.5, ini: 3 }, { id: 'x0', et: 'x para evaluar', min: -6, max: 6, paso: 0.5, ini: 2 },
    ],
    escenarios: [['Parábola que abre hacia abajo', { g: 'x2', a: -1, b: 1, h: 1, k: 3, x0: 2 }], ['Raíz reflejada', { g: 'raiz', a: 2, b: -1, h: 3, k: -1, x0: -1 }], ['Hipérbola trasladada', { g: 'inv', a: 2, b: 1, h: 2, k: 1, x0: 4 }], ['Función sinusoidal', { g: 'sen', a: 2, b: 2, h: 0, k: 1, x0: 1 }], ['Logaritmo', { g: 'ln', a: 1, b: 1, h: -2, k: 0, x0: 1 }]],
    calcular(p) {
      const g = B[p.g]; if (p.a === 0 || p.b === 0) throw new Error(`Con ${p.a === 0 ? 'a' : 'b'} = 0 la función deja de depender de x. Escoge otro valor.`);
      const f = (x) => p.a * g.f(p.b * (x - p.h)) + p.k, izq = p.b < 0;
      const dom = !g.dom ? 'todos los reales' : g.dom === 'inv' ? `x ≠ ${N(p.h)}` : `x ${izq ? (g.dom === 'ln' ? '<' : '≤') : g.dom === 'ln' ? '>' : '≥'} ${N(p.h)}`;
      const ran = p.g === 'sen' ? `de ${N(p.k - Math.abs(p.a))} a ${N(p.k + Math.abs(p.a))}` : p.g === 'inv' ? `y ≠ ${N(p.k)}` : g.min === undefined ? 'todos los reales' : `y ${p.a > 0 ? (g.abierto ? '>' : '≥') : g.abierto ? '<' : '≤'} ${N(p.k)}`;
      const y = f(p.x0), y0 = f(0); return { f, g, dom, ran, y: Number.isFinite(y) ? y : null, y0: Number.isFinite(y0) ? y0 : null, ex: escribe(p.g, p.a, p.b, p.h, p.k) };
    },
    resultados: (r, p) => [[`f(${N(p.x0)})`, r.y === null ? 'no existe' : N(r.y), '', { principal: 1 }], ['Dominio', r.dom], ['Rango', r.ran], ['Corte con el eje y', r.y0 === null ? 'no corta' : N(r.y0), '', { nota: 'Es f(0)' }]],
    revision: (r, p) => [{ ok: null, t: p.a < 0 ? 'a &lt; 0: hay reflexión respecto al eje x.' : 'a &gt; 0: no hay reflexión vertical.' }, { ok: null, t: p.b < 0 ? 'b &lt; 0: hay reflexión horizontal.' : 'b &gt; 0: no hay reflexión horizontal.' }],
    viendo: (r, p) => { const u = [], n = (v) => N(Math.abs(v)); if (p.a < 0) u.push('reflexión respecto al eje x'); if (p.b < 0) u.push('reflexión horizontal'); if (Math.abs(p.a) !== 1) u.push(`${Math.abs(p.a) > 1 ? 'dilatación' : 'compresión'} vertical de factor ${n(p.a)}`); if (Math.abs(p.b) !== 1) u.push(`${Math.abs(p.b) > 1 ? 'compresión' : 'dilatación'} horizontal de factor ${N(1 / Math.abs(p.b))}`); if (p.h) u.push(`traslación de ${n(p.h)} hacia la ${p.h > 0 ? 'derecha' : 'izquierda'}`); if (p.k) u.push(`traslación de ${n(p.k)} hacia ${p.k > 0 ? 'arriba' : 'abajo'}`); return `La curva celeste es la función base y la amarilla, la transformada${u.length ? ': ' + u.join(', ').replace(/, ([^,]*)$/, ' y $1') : ', que aquí coinciden'}.${r.y === null ? ` En x = ${N(p.x0)} no hay imagen porque ese valor está fuera del dominio.` : ''}`; },
    ojo: 'En f(x − 3) la gráfica se traslada a la derecha, no a la izquierda: se necesita un valor de x tres unidades mayor para obtener la misma imagen.',
    modelo: (r, p) => [{ t: 'Forma general', f: '<i>f</i>(<i>x</i>) = <i>a</i>·<i>g</i>(<i>b</i>(<i>x</i> − <i>h</i>)) + <i>k</i>', s: `<i>f</i>(<i>x</i>) = <b>${r.ex}</b>` }, { t: 'Evaluar', f: 'Primero el argumento, <i>u</i> = <i>b</i>(<i>x</i> − <i>h</i>)', s: `<i>u</i> = ${N(p.b)}·(${N(p.x0)} − ${par(p.h)}) = ${N(p.b * (p.x0 - p.h))}${r.y === null ? '; <b>no está en el dominio</b>' : `; <i>f</i> = ${N(p.a)}·${par(r.g.f(p.b * (p.x0 - p.h)))}${sg(p.k)} = <b>${N(r.y)}</b>`}` }],
    grafica(r, p) { const c = r.g.dom ? [p.h] : [], pt = M.muestra(r.f, -7, 7, 200, c), pb = M.muestra(r.g.f, -7, 7, 200, r.g.dom ? [0] : []), [a, b] = M.ventana(pt, [p.k, r.y ?? NaN], 8); return { titulo: r.dom === 'todos los reales' ? `Rango: ${r.ran}` : `Dominio: ${r.dom}`, ejeX: { et: 'x', min: -7, max: 7 }, ejeY: { et: 'y', min: a, max: b }, series: [{ nombre: 'Función transformada', corto: 'f', color: 1, puntos: pt }, { nombre: 'Función base', corto: 'base', color: 3, guion: true, puntos: pb }], puntos: r.y === null ? [] : [{ x: p.x0, y: r.y, et: `f(${N(p.x0)}) = ${N(r.y)}` }] }; },
    reto(z) {
      const t = z.ent(1, 9), a = z.ent(2, 5), b = z.ent(1, 9), c = z.ent(-3, 4);
      if (t === 1) return { q: `¿Cuál es la coordenada y del vértice de f(x) = x² − ${2 * a}x + ${b}?`, r: b - a * a, tol: 0, abs: 0.01, e: `Completando el cuadrado: f(x) = (x − ${a})² ${b - a * a < 0 ? '−' : '+'} ${Math.abs(b - a * a)}. El vértice está en x = ${a}, y = ${num(b - a * a, 0)}.` };
      if (t === 2) return { q: `¿Desde qué valor de x está definida f(x) = √(${a}x − ${a * b})?`, r: b, tol: 0, abs: 0.01, e: `El radicando no puede ser negativo: ${a}x − ${a * b} ≥ 0, entonces x ≥ ${b}.` };
      if (t === 3) return { q: `Si f(x) = x² + ${b} y g(x) = ${a}x − 1, ¿cuánto vale f(g(${c}))?`, r: (a * c - 1) ** 2 + b, tol: 0, abs: 0.01, e: `g(${N(c)}) = ${N(a * c - 1)} y f(${N(a * c - 1)}) = ${par(a * c - 1)}² + ${b} = ${num((a * c - 1) ** 2 + b, 0)}.` };
      if (t === 4) return { q: `Si f(x) = ${a}x + ${b}, ¿cuánto vale f⁻¹(${a * c + b})?`, r: c, tol: 0, abs: 0.01, e: `Se resuelve ${a}x + ${b} = ${N(a * c + b)}: x = ${N(c)}.` };
      if (t === 6) { const V0 = z.paso(2, 10, 0.5), Q = z.paso(1, 4, 0.5), V = V0 + Q * z.ent(3, 12), r = (V - V0) / Q; return { q: `Un tanque tiene ${N(V0)} m³ de agua y recibe ${N(Q)} m³/h. Con el modelo lineal V(t) = ${N(V0)} + ${N(Q)}t, ¿en cuántas horas tendrá ${N(V)} m³?`, r, un: 'h', tol: 0, abs: 0.01, e: `${N(V0)} + ${N(Q)}t = ${N(V)} ⇒ t = (${N(V)} − ${N(V0)}) ÷ ${N(Q)} = ${N(r)} h.` }; }
      if (t === 7) { const t1 = z.ent(5, 9), t2 = t1 + z.ent(2, 6), Q1 = z.paso(0.5, 4, 0.1), Q2 = z.paso(0.5, 4, 0.1), r = (Q2 - Q1) / (t2 - t1); return { q: `El caudal de un río fue ${N(Q1)} m³/s a las ${t1} h y ${N(Q2)} m³/s a las ${t2} h. Si varió linealmente, ¿cuál es la pendiente del modelo, en m³/s por hora?`, r, un: 'm³/s por hora', tol: 0.01, abs: 0.001, e: `m = (${N(Q2)} − ${N(Q1)}) ÷ (${t2} − ${t1}) = ${N(r)} m³/s por hora.${r < 0 ? ' Es negativa: el caudal baja.' : ''}` }; }
      if (t === 8) { const C0 = z.paso(1.5, 3, 0.1), k = z.de([0.1, 0.15, 0.2, 0.25, 0.3]), h = z.ent(2, 10), r = C0 * Math.exp(-k * h); return { q: `El cloro residual en un tanque decae como C(t) = ${N(C0)}·<i>e</i><sup>−${N(k)}t</sup> (mg/L, t en horas). ¿Qué concentración hay a las ${h} h?`, r, un: 'mg/L', tol: 0.01, e: `C(${h}) = ${N(C0)}·<i>e</i><sup>−${N(k * h)}</sup> = ${N(r)} mg/L. Es un modelo exponencial: en cada hora queda la misma fracción del cloro.` }; }
      if (t === 9) { const m = z.paso(1.2, 9.6, 0.1), n = z.ent(4, 9), r = n - Math.log10(m); return { q: `El pH se define como pH = −log[H⁺]. Si en una muestra [H⁺] = ${N(m)} × 10<sup>−${n}</sup> mol/L, ¿cuál es el pH?`, r, tol: 0.005, e: `pH = −log(${N(m)} × 10<sup>−${n}</sup>) = ${n} − log ${N(m)} = ${N(r)}. El logaritmo convierte una potencia de 10 en un número pequeño y fácil de comparar.` }; }
      return { q: `¿Qué valor de x no pertenece al dominio de f(x) = (x + ${b}) ÷ (${a}x + ${a * b + a})?`, r: -(b + 1), tol: 0, abs: 0.01, e: `El denominador no puede ser cero: ${a}x + ${a * b + a} = 0 da x = ${N(-(b + 1))}.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) { const T = CALC.tres, pt = M.muestra(r.f, -7, 7, 220, r.g.dom ? [p.h] : []), [a, b] = M.ventana(pt, [p.k, r.y ?? NaN], 7); o.empieza([-7, 7, a, b]); o.curva('b', M.muestra(r.g.f, -7, 7, 200, r.g.dom ? [0] : []), T.C.g, { fondo: 0.3, gr: 0.03, z: -0.2 }); o.curva('f', pt, T.C.f); if (r.y !== null) { o.segm('g', p.x0, Math.max(a, Math.min(b, 0)), p.x0, r.y, T.C.gris, 0.018); o.punto('p', p.x0, r.y, T.C.tan); o.texto('t', p.x0, r.y, `f(${N(p.x0)}) = ${N(r.y)}`); } o.termina(); } },
    casos: [{ que: '−(x − 1)² + 3 en x = 2', calc: () => -1 * B.x2.f(1) + 3, ref: 2, tol: 0, fuente: 'Cuenta a mano' }],
  });
})();

/* U1. Desigualdades, intervalos y valor absoluto: rangos de operación de una variable del agua. */
(function () {
  const { motor: M } = CALC, { N, par, sg } = M;
  const REL = { le: '≤', lt: '<', ge: '≥', gt: '>' }, GIRO = { le: 'ge', lt: 'gt', ge: 'le', gt: 'lt' };
  const tramo = (a, b, ca, cb) => ({ a, b, ca: !!ca && Number.isFinite(a), cb: !!cb && Number.isFinite(b) });
  const TODO = [tramo(-Infinity, Infinity)], fin = (v) => (v === Infinity ? '∞' : v === -Infinity ? '−∞' : N(v, 6));
  const cmp = (u, rel, v) => (rel === 'le' ? u <= v + 1e-12 : rel === 'lt' ? u < v - 1e-12 : rel === 'ge' ? u >= v - 1e-12 : u > v + 1e-12);
  const coef = (a) => (a === 1 ? '' : a === -1 ? '−' : N(a));
  const lineal = (a, b) => `${coef(a)}<i>x</i>${b ? sg(b) : ''}`;
  /** Escribe el conjunto en notación de intervalo. */
  const notacion = (S) => (!S.length ? '∅ (ningún número cumple)' : S.length === 1 && S[0].a === -Infinity && S[0].b === Infinity ? 'ℝ (todos los reales)' : S.map((t) => (t.a === t.b ? `{${N(t.a, 6)}}` : `${t.ca ? '[' : '('}${fin(t.a)}; ${fin(t.b)}${t.cb ? ']' : ')'}`)).join(' ∪ '));
  const largo = (S) => S.reduce((s, t) => s + (t.b - t.a), 0);
  const enteros = (S) => { if (S.some((t) => !Number.isFinite(t.a) || !Number.isFinite(t.b))) return null; let n = 0; for (const t of S) for (let k = Math.ceil(t.a - 1e-9); k <= Math.floor(t.b + 1e-9); k++) if ((k > t.a + 1e-9 || (t.ca && Math.abs(k - t.a) < 1e-9)) && (k < t.b - 1e-9 || (t.cb && Math.abs(k - t.b) < 1e-9))) n++; return n; };

  /** Resuelve la desigualdad: conjunto solución, puntos críticos, lado izquierdo y lado derecho. */
  const resolver = (p) => {
    if (p.c === 'lineal' || p.c === 'doble') {
      if (p.a === 0) throw new Error('Con a = 0 la expresión no depende de x. Escoge otro valor de a.');
      const f = (x) => p.a * x + p.b;
      if (p.c === 'lineal') {
        const x0 = (p.k - p.b) / p.a, rel = p.a < 0 ? GIRO[p.rel] : p.rel;
        const S = [rel === 'le' || rel === 'lt' ? tramo(-Infinity, x0, false, rel === 'le') : tramo(x0, Infinity, rel === 'ge', false)];
        return { S, crit: [x0], f, rhs: [p.k], rel, cumple: (x) => cmp(f(x), p.rel, p.k), expr: `${lineal(p.a, p.b)} ${REL[p.rel]} ${N(p.k)}` };
      }
      const u = (p.k1 - p.b) / p.a, v = (p.k2 - p.b) / p.a, lo = Math.min(u, v), hi = Math.max(u, v);
      return { S: p.k1 > p.k2 ? [] : [tramo(lo, hi, true, true)], crit: [lo, hi], f, rhs: [p.k1, p.k2], rel: 'le', cumple: (x) => f(x) >= p.k1 - 1e-12 && f(x) <= p.k2 + 1e-12, expr: `${N(p.k1)} ≤ ${lineal(p.a, p.b)} ≤ ${N(p.k2)}` };
    }
    if (p.c === 'abs') {
      const c = p.cc, r = p.r, f = (x) => Math.abs(x - c);
      const S = p.rel === 'le' ? [tramo(c - r, c + r, true, true)] : p.rel === 'lt' ? (r === 0 ? [] : [tramo(c - r, c + r, false, false)]) : p.rel === 'ge' && r === 0 ? TODO : [tramo(-Infinity, c - r, false, p.rel === 'ge'), tramo(c + r, Infinity, p.rel === 'ge', false)];
      return { S, crit: r === 0 ? [c] : [c - r, c + r], f, rhs: [r], rel: p.rel, cumple: (x) => cmp(f(x), p.rel, r), expr: `|<i>x</i>${c ? sg(-c) : ''}| ${REL[p.rel]} ${N(r)}` };
    }
    const lo = Math.min(p.p, p.q), hi = Math.max(p.p, p.q);
    if (p.c === 'cuad') {
      const f = (x) => (x - p.p) * (x - p.q), uno = lo === hi;
      const S = p.rel === 'le' ? [tramo(lo, hi, true, true)] : p.rel === 'lt' ? (uno ? [] : [tramo(lo, hi, false, false)]) : p.rel === 'ge' && uno ? TODO : [tramo(-Infinity, lo, false, p.rel === 'ge'), tramo(hi, Infinity, p.rel === 'ge', false)];
      return { S, crit: uno ? [lo] : [lo, hi], f, rhs: [0], rel: p.rel, cumple: (x) => cmp(f(x), p.rel, 0), expr: `(<i>x</i>${p.p ? sg(-p.p) : ''})(<i>x</i>${p.q ? sg(-p.q) : ''}) ${REL[p.rel]} 0` };
    }
    const f = (x) => (Math.abs(x - p.q) < 1e-12 ? NaN : (x - p.p) / (x - p.q)), expr = `(<i>x</i>${p.p ? sg(-p.p) : ''}) ÷ (<i>x</i>${p.q ? sg(-p.q) : ''}) ${REL[p.rel]} 0`, cumple = (x) => Math.abs(x - p.q) > 1e-12 && cmp(f(x), p.rel, 0);
    if (lo === hi) return { S: p.rel === 'ge' || p.rel === 'gt' ? [tramo(-Infinity, lo), tramo(lo, Infinity)] : [], crit: [lo], f, rhs: [0], rel: p.rel, cumple, expr };
    const S = p.rel === 'le' || p.rel === 'lt' ? [tramo(lo, hi, p.rel === 'le' && lo === p.p, p.rel === 'le' && hi === p.p)] : [tramo(-Infinity, lo, false, p.rel === 'ge' && lo === p.p), tramo(hi, Infinity, p.rel === 'ge' && hi === p.p, false)];
    return { S, crit: [lo, hi], f, rhs: [0], rel: p.rel, cumple, expr };
  };
  CALC.desigualdad = { resolver, notacion, largo, enteros };

  const pasos = (p, r) => {
    const sol = `Solución: <b>${notacion(r.S)}</b>`;
    if (p.c === 'lineal') return [{ t: 'Desigualdad', f: r.expr }, { t: 'Restar b en los dos lados', f: `${coef(p.a)}<i>x</i> ${REL[p.rel]} ${N(p.k)}${sg(-p.b)} = ${N(p.k - p.b)}` }, { t: p.a < 0 ? 'Dividir entre a, que es negativo: la desigualdad se invierte' : 'Dividir entre a, que es positivo: la desigualdad se conserva', f: `<i>x</i> ${REL[r.rel]} ${N(p.k - p.b)} ÷ ${par(p.a)} = ${N(r.crit[0], 6)}`, s: sol }];
    if (p.c === 'doble') return [{ t: 'Desigualdad doble', f: r.expr, s: 'Cada operación se aplica a las tres partes.' }, { t: 'Restar b en las tres partes', f: `${N(p.k1 - p.b)} ≤ ${coef(p.a)}<i>x</i> ≤ ${N(p.k2 - p.b)}` }, { t: p.a < 0 ? 'Dividir entre a, que es negativo: se invierten las dos desigualdades' : 'Dividir entre a', f: `${N(r.crit[0], 6)} ≤ <i>x</i> ≤ ${N(r.crit[1], 6)}`, s: p.k1 > p.k2 ? 'El límite inferior es mayor que el superior: <b>ningún valor cumple</b>.' : sol }];
    if (p.c === 'abs') {
      const c = p.cc, q = p.r;
      return p.rel === 'le' || p.rel === 'lt'
        ? [{ t: 'Distancia a c menor que r', f: r.expr, s: `|<i>x</i> − c| es la distancia entre <i>x</i> y ${N(c)}.` }, { t: 'Quitar el valor absoluto', f: `${q ? '−' + N(q) : '0'} ${REL[p.rel]} <i>x</i>${c ? sg(-c) : ''} ${REL[p.rel]} ${N(q)}` }, { t: 'Sumar c en las tres partes', f: `${N(c - q)} ${REL[p.rel]} <i>x</i> ${REL[p.rel]} ${N(c + q)}`, s: sol }]
        : [{ t: 'Distancia a c mayor que r', f: r.expr, s: `|<i>x</i> − c| es la distancia entre <i>x</i> y ${N(c)}.` }, { t: 'Dos casos: a la izquierda o a la derecha de c', f: `<i>x</i>${c ? sg(-c) : ''} ${REL[GIRO[p.rel]]} ${q ? '−' + N(q) : '0'}  o  <i>x</i>${c ? sg(-c) : ''} ${REL[p.rel]} ${N(q)}` }, { t: 'Despejar cada caso', f: `<i>x</i> ${REL[GIRO[p.rel]]} ${N(c - q)}  o  <i>x</i> ${REL[p.rel]} ${N(c + q)}`, s: sol }];
    }
    if (p.c === 'cuad') return [{ t: 'Desigualdad', f: r.expr }, { t: 'Raíces', f: `<i>x</i> = ${N(Math.min(p.p, p.q))} y <i>x</i> = ${N(Math.max(p.p, p.q))}`, s: 'Son los únicos puntos donde el producto puede cambiar de signo.' }, { t: 'Signo del producto', f: 'La parábola abre hacia arriba: es negativa entre las raíces y positiva afuera.', s: sol }];
    return [{ t: 'Desigualdad', f: r.expr }, { t: 'Puntos críticos', f: `Cero del numerador: <i>x</i> = ${N(p.p)}. Cero del denominador: <i>x</i> = ${N(p.q)}.`, s: `<i>x</i> = ${N(p.q)} nunca entra: ahí la fracción no existe.` }, { t: 'Signo de la fracción', f: p.p === p.q ? `La fracción vale 1 para todo <i>x</i> ≠ ${N(p.q)}.` : `Entre ${N(Math.min(p.p, p.q))} y ${N(Math.max(p.p, p.q))} numerador y denominador tienen signos contrarios: la fracción es negativa. Afuera es positiva.`, s: sol }];
  };

  CALC.modulo({
    id: 'desigualdades', grupo: 's1', unidad: 'U1', orden: 0.5, corto: 'Desigualdades y valor absoluto', titulo: 'Desigualdades, intervalos y valor absoluto',
    idea: 'La solución de una desigualdad es un conjunto de números que se expresa como un intervalo o una unión de intervalos. Así se especifican los rangos de operación de temperatura, nivel o presión.',
    controles: [
      { id: 'c', et: 'Tipo', tipo: 'lista', ini: 'abs', ops: [['lineal', 'Lineal: ax + b comparado con k'], ['doble', 'Doble: k₁ ≤ ax + b ≤ k₂'], ['abs', 'Valor absoluto: |x − c| comparado con r'], ['cuad', 'Cuadrática: (x − p)(x − q) comparada con 0'], ['rac', 'Fracción: (x − p) ÷ (x − q) comparada con 0']] },
      { id: 'rel', et: 'Relación', tipo: 'lista', ini: 'le', ops: [['le', '≤ menor o igual'], ['lt', '< menor'], ['ge', '≥ mayor o igual'], ['gt', '> mayor']], si: (p) => p.c !== 'doble' },
      { id: 'a', et: 'a', min: -5, max: 5, paso: 0.1, ini: 0.5, si: (p) => p.c === 'lineal' || p.c === 'doble' },
      { id: 'b', et: 'b', min: -30, max: 30, paso: 0.1, ini: 1.6, si: (p) => p.c === 'lineal' || p.c === 'doble' },
      { id: 'k', et: 'k', min: -30, max: 30, paso: 0.1, ini: 4.5, si: (p) => p.c === 'lineal' },
      { id: 'k1', et: 'k₁: límite inferior', min: -50, max: 100, paso: 0.1, ini: 33.4, si: (p) => p.c === 'doble' },
      { id: 'k2', et: 'k₂: límite superior', min: -50, max: 100, paso: 0.1, ini: 61, si: (p) => p.c === 'doble' },
      { id: 'cc', et: 'c: valor ideal', min: -20, max: 40, paso: 0.5, ini: 26, si: (p) => p.c === 'abs' },
      { id: 'r', et: 'r: tolerancia', min: 0, max: 10, paso: 0.5, ini: 3, si: (p) => p.c === 'abs' },
      { id: 'p', et: 'p', min: -10, max: 10, paso: 1, ini: 3, si: (p) => p.c === 'cuad' || p.c === 'rac' },
      { id: 'q', et: 'q', min: -10, max: 10, paso: 1, ini: 9, si: (p) => p.c === 'cuad' || p.c === 'rac' },
    ],
    escenarios: [
      ['Temperatura de un proceso: |T − 26| ≤ 3', { c: 'abs', cc: 26, r: 3, rel: 'le' }],
      ['Nivel de un tanque: 1,6 + 0,5t ≤ 4,5', { c: 'lineal', a: 0.5, b: 1.6, k: 4.5, rel: 'le' }],
      ['Signo negativo: 7 − 4x > 11', { c: 'lineal', a: -4, b: 7, k: 11, rel: 'gt' }],
      ['Presión en la red: 33,4 ≤ 25 + 1,2h ≤ 61', { c: 'doble', a: 1.2, b: 25, k1: 33.4, k2: 61 }],
      ['Concentración de un trazador: (t − 3)(t − 9) ≤ 0', { c: 'cuad', p: 3, q: 9, rel: 'le' }],
      ['Fracción: x ÷ (x − 8) ≤ 0', { c: 'rac', p: 0, q: 8, rel: 'le' }],
    ],
    calcular(p) {
      const r = resolver(p), xs = r.crit.filter(Number.isFinite), lo = Math.min(...xs), hi = Math.max(...xs), d = Math.max(hi - lo, 2), A = lo - 0.6 * d - 1, B = hi + 0.6 * d + 1;
      const pts = M.muestra(r.f, A, B, 240, p.c === 'rac' ? [p.q] : []), [y0, y1] = M.ventana(pts, r.rhs, 8);
      const cr = [...new Set(xs.map((x) => Number(x.toPrecision(12))))].sort((u, v) => u - v), prueba = [];
      cr.forEach((c, i) => { prueba.push({ tramo: i ? `de ${N(cr[i - 1], 4)} a ${N(c, 4)}` : `menor que ${N(c, 4)}`, x: i ? (cr[i - 1] + c) / 2 : c - 1 }); prueba.push({ tramo: `x = ${N(c, 4)}`, x: c }); });
      prueba.push({ tramo: `mayor que ${N(cr[cr.length - 1], 4)}`, x: cr[cr.length - 1] + 1 });
      const ext = []; r.S.forEach((t) => [[t.a, t.ca], [t.b, t.cb]].forEach(([x, cerrado]) => { if (Number.isFinite(x) && Number.isFinite(r.f(x))) ext.push({ x, y: r.f(x), cerrado }); }));
      return { ...r, txt: notacion(r.S), largo: r.S.length ? largo(r.S) : 0, enteros: enteros(r.S), vx: [A, B], vy: [y0, y1], pts, ext, tabla: prueba.map((q) => ({ ...q, y: r.f(q.x), ok: r.cumple(q.x) })), critTxt: cr.map((x) => N(x, 6)).join('; ') };
    },
    resultados: (r) => [['Solución', r.txt, '', { principal: 1 }], ['Puntos críticos', r.critTxt], ['Longitud del conjunto', r.largo === Infinity ? 'no acotado' : N(r.largo, 6)], ['Enteros que cumplen', r.enteros === null ? 'infinitos' : String(r.enteros)]],
    revision: (r, p) => [
      p.c === 'lineal' || p.c === 'doble' ? { ok: null, t: p.a < 0 ? 'a es negativo: al dividir entre a se invirtió el sentido de la desigualdad.' : 'a es positivo: al dividir entre a el sentido no cambia.' } : p.c === 'abs' ? { ok: null, t: '|x − c| es una distancia: nunca es negativa.' } : p.c === 'rac' ? { ok: null, t: `x = ${N(p.q)} anula el denominador: nunca entra en la solución, aunque haya un igual.` } : { ok: null, t: 'Las raíces son los únicos puntos donde el producto puede cambiar de signo.' },
      { ok: r.S.length > 0, t: r.S.length ? 'Hay valores que cumplen la condición.' : 'Ningún valor cumple: el conjunto solución es vacío.' },
    ],
    viendo: (r) => `El punto móvil recorre la gráfica del lado izquierdo: verde donde se cumple la desigualdad y rojo donde no. Los tramos verdes sobre el eje x forman el conjunto solución: ${r.txt}.`,
    ojo: 'Al multiplicar o dividir por un número negativo la desigualdad se invierte. En un cociente, el valor que anula el denominador nunca pertenece a la solución.',
    modelo: (r, p) => pasos(p, r),
    panel: { html: (r) => `<h2>Prueba por tramos</h2><table><thead><tr><th>Tramo</th><th>x de prueba</th><th>Lado izquierdo</th><th>¿Cumple?</th></tr></thead><tbody>${r.tabla.map((f) => `<tr><td>${f.tramo}</td><td>${N(f.x, 4)}</td><td>${Number.isFinite(f.y) ? N(f.y, 4) : 'no existe'}</td><td>${f.ok ? 'sí' : 'no'}</td></tr>`).join('')}</tbody></table>`, al: () => null },
    grafica(r) {
      const [A, B] = r.vx, [a, b] = r.vy;
      return { titulo: `Solución: ${r.txt}`, ejeX: { et: 'x', min: A, max: B }, ejeY: { et: 'lado izquierdo', min: a, max: b }, series: [{ nombre: 'Lado izquierdo', corto: 'f', color: 1, puntos: r.pts }],
        refs: r.rhs.map((v) => ({ y: v, et: `y = ${N(v)}` })), bandas: r.S.filter((t) => t.b > t.a).map((t) => ({ x0: Math.max(A, t.a), x1: Math.min(B, t.b), tono: 'ok', et: 'cumple' })),
        puntos: r.ext.filter((e) => e.y >= a && e.y <= b).map((e) => (e.cerrado ? { x: e.x, y: e.y, fijo: true } : { x: e.x, y: e.y, hueco: true })) };
    },
    reto(z) {
      const t = z.ent(1, 8), a = z.ent(2, 7), b = z.ent(1, 9);
      if (t === 1) { const h0 = z.paso(0.5, 2, 0.1), v = z.paso(0.2, 0.9, 0.1), H = z.paso(3, 6, 0.5), r = (H - h0) / v; return { q: `El nivel de un tanque sube según h(t) = ${N(h0)} + ${N(v)}t (m, t en horas). Si el nivel no puede superar ${N(H)} m, ¿hasta qué tiempo máximo puede llenarse?`, r, un: 'h', tol: 0.01, e: `${N(h0)} + ${N(v)}t ≤ ${N(H)} ⇒ t ≤ (${N(H)} − ${N(h0)}) ÷ ${N(v)} = ${N(r)} h.` }; }
      if (t === 2) { const c = z.ent(18, 30), q = z.ent(2, 5), arriba = z.ent(0, 1); return { q: `La temperatura de un proceso de tratamiento debe cumplir |T − ${c}| ≤ ${q} (°C). ¿Cuál es la temperatura ${arriba ? 'máxima' : 'mínima'} permitida?`, r: arriba ? c + q : c - q, un: '°C', tol: 0, abs: 0.01, e: `|T − ${c}| ≤ ${q} ⇔ ${c - q} ≤ T ≤ ${c + q}. La ${arriba ? 'máxima' : 'mínima'} es ${arriba ? c + q : c - q} °C.` }; }
      if (t === 3) { const c = z.ent(1, 9); return { q: `¿Cuál es la longitud del intervalo solución de |${a}x − ${b}| < ${c}?`, r: (2 * c) / a, tol: 0.01, e: `−${c} < ${a}x − ${b} < ${c} ⇒ ${N((b - c) / a)} < x < ${N((b + c) / a)}. La longitud es 2·${c} ÷ ${a} = ${N((2 * c) / a)}.` }; }
      if (t === 4) { const p = z.ent(1, 4), q = p + z.ent(3, 8); return { q: `La concentración de un trazador en un punto del río es C(t) = −t² + ${p + q}t (mg/L), con t en horas. ¿Durante cuántas horas se cumple C(t) ≥ ${p * q}?`, r: q - p, un: 'h', tol: 0, abs: 0.01, e: `−t² + ${p + q}t ≥ ${p * q} ⇔ t² − ${p + q}t + ${p * q} ≤ 0 ⇔ (t − ${p})(t − ${q}) ≤ 0, que se cumple entre t = ${p} y t = ${q}: ${q - p} horas.` }; }
      if (t === 5) { const P0 = z.ent(15, 30), m = z.paso(0.8, 1.6, 0.2), h1 = z.ent(3, 8), h2 = h1 + z.ent(8, 20), arriba = z.ent(0, 1), L = P0 + m * h1, U = P0 + m * h2; return { q: `La presión en un punto de la red es P = ${P0} + ${N(m)}·h (kPa), donde h es la altura del agua en el tanque (m). Si P debe estar entre ${N(L)} y ${N(U)} kPa, ¿cuál es la altura ${arriba ? 'máxima' : 'mínima'} del agua?`, r: arriba ? h2 : h1, un: 'm', tol: 0, abs: 0.01, e: `${N(L)} ≤ ${P0} + ${N(m)}h ≤ ${N(U)} ⇒ ${N(L - P0)} ≤ ${N(m)}h ≤ ${N(U - P0)} ⇒ ${h1} ≤ h ≤ ${h2} m.` }; }
      if (t === 6) { const n = z.ent(3, 9); return { q: `¿Cuántos números enteros cumplen x ÷ (x − ${n}) ≤ 0?`, r: n, tol: 0, abs: 0.01, e: `Los puntos críticos son 0 (cero del numerador, sí entra) y ${n} (anula el denominador, no entra). La fracción es negativa entre ellos: [0; ${n}), con los enteros 0, 1, …, ${n - 1}: son ${n}.` }; }
      if (t === 7) return { q: `Resuelve ${b} − ${a}x > ${b + 2 * a}. La solución es x < c. ¿Cuánto vale c?`, r: -2, tol: 0, abs: 0.01, e: `−${a}x > ${2 * a}. Al dividir entre −${a} la desigualdad se invierte: x < ${2 * a} ÷ (−${a}) = −2.` };
      const F1 = z.ent(40, 60), F2 = F1 + z.ent(20, 45), C2 = (5 * (F2 - 32)) / 9; return { q: `El agua de un proceso debe mantenerse entre ${F1} °F y ${F2} °F. Con C = 5(F − 32)/9, ¿cuál es el límite superior del rango en °C?`, r: C2, un: '°C', tol: 0.01, e: `C crece con F, así que el límite superior es 5(${F2} − 32) ÷ 9 = ${N(C2)} °C.` };
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r) {
        const T = CALC.tres, [A, B] = r.vx, [a, b] = r.vy, y0 = Math.max(a, Math.min(b, 0));
        o.empieza([A, B, a, b]); o.curva('f', r.pts, T.C.f);
        r.rhs.forEach((v, i) => { if (v >= a && v <= b) o.segm('k' + i, A, v, B, v, T.C.gris, 0.018, -0.2); });
        r.S.forEach((t, i) => { const x0 = Math.max(A, t.a), x1 = Math.min(B, t.b); if (x1 - x0 > 1e-9) o.segm('s' + i, x0, y0, x1, y0, T.C.ok, 0.07, 0.42); else if (t.a === t.b) o.punto('s' + i, t.a, y0, T.C.ok, 0.12); });
        r.ext.forEach((e, i) => (e.cerrado ? o.punto('e' + i, e.x, e.y, T.C.tan, 0.13) : o.hueco('e' + i, e.x, e.y, T.C.tan, 0.13)));
        o.m = o.punto('m', A, r.f(A), T.C.g, 0.14); o.r = r; o.termina();
      },
      animar(o, t) {
        const T = CALC.tres, r = o.r, [A, B] = r.vx, x = A + (B - A) * ((t % 8) / 8), y = r.f(x), c = T.col(r.cumple(x) ? T.C.ok : T.C.mal);
        o.m.visible = Number.isFinite(y) && o.dentro(x, y); o.m.position.set(o.X(x), o.Y(y), 0.42); o.m.material.color.copy(c); o.m.material.emissive.copy(c);
      } },
    casos: [
      { que: '|T − 26| ≤ 3: temperatura máxima', calc: () => resolver({ c: 'abs', cc: 26, r: 3, rel: 'le' }).S[0].b, ref: 29, tol: 1e-9, fuente: 'Cuenta a mano' },
      { que: '7 − 4x > 11: la solución es x < −1', calc: () => resolver({ c: 'lineal', a: -4, b: 7, k: 11, rel: 'gt' }).S[0].b, ref: -1, tol: 1e-9, fuente: 'Cuenta a mano' },
      { que: '33,4 ≤ 25 + 1,2h ≤ 61: altura máxima', calc: () => resolver({ c: 'doble', a: 1.2, b: 25, k1: 33.4, k2: 61 }).S[0].b, ref: 30, tol: 1e-9, fuente: 'Cuenta a mano' },
      { que: '(t − 3)(t − 9) ≤ 0: horas que dura', calc: () => largo(resolver({ c: 'cuad', p: 3, q: 9, rel: 'le' }).S), ref: 6, tol: 1e-9, fuente: 'Cuenta a mano' },
      { que: 'x ÷ (x − 8) ≤ 0: enteros que cumplen', calc: () => enteros(resolver({ c: 'rac', p: 0, q: 8, rel: 'le' }).S), ref: 8, tol: 0, fuente: 'Conteo: 0, 1, …, 7' },
    ],
  });
})();

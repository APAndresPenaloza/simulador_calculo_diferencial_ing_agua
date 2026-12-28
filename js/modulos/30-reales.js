/* U1. Números reales e intervalos: unión, intersección, diferencia y complemento. */
(function () {
  const { motor: M, analisis: A } = CALC, { N } = M, x_ = '<i>x</i>', I = Infinity;
  const TIPO = [['cc', '[a; b] cerrado'], ['aa', '(a; b) abierto'], ['ca', '[a; b) semiabierto'], ['ac', '(a; b] semiabierto'], ['mc', '(−∞; b]'], ['ma', '(−∞; b)'], ['cm', '[a; +∞)'], ['am', '(a; +∞)']];
  const conj = (t, a, b, q) => {
    if (t[0] === 'm') return [[-I, b, false, t[1] === 'c']]; if (t[1] === 'm') return [[a, I, t[0] === 'c', false]];
    if (a > b || (a === b && t !== 'cc')) throw new Error(`En el conjunto ${q} el extremo izquierdo debe ser menor que el derecho.`); return [[a, b, t[0] === 'c', t[1] === 'c']];
  };
  const OP = { int: ['Intersección: A ∩ B', 'A ∩ B', (a, b) => a && b, 'los números que están en los dos conjuntos', 'y'], uni: ['Unión: A ∪ B', 'A ∪ B', (a, b) => a || b, 'los números que están en al menos uno de los dos', 'o'], dif: ['Diferencia: A − B', 'A − B', (a, b) => a && !b, 'los números de A que no están en B', 'y no'], com: ['Complemento de A', 'ℝ − A', (a) => !a, 'los números reales que no están en A', 'no'] };
  /** La condición que describe un intervalo: 2 ≤ x < 5. */
  const cond = ([a, b, i, j]) => (a === b ? `${x_} = ${N(a)}` : a === -I && b === I ? `${x_} ∈ ℝ` : a === -I ? `${x_} ${j ? '≤' : '&lt;'} ${N(b)}` : b === I ? `${x_} ${i ? '≥' : '&gt;'} ${N(a)}` : `${N(a)} ${i ? '≤' : '&lt;'} ${x_} ${j ? '≤' : '&lt;'} ${N(b)}`), conds = (S) => (S.length ? S.map(cond).join(' o ') : 'ningún número cumple');
  const enteros = (S) => { if (S.some((t) => t[0] === -I || t[1] === I)) return null; let n = 0; S.forEach(([a, b]) => { for (let k = Math.ceil(a); k <= Math.floor(b); k++) if (A.dentro(S, k)) n++; }); return n; };
  const EX = { tol: 0, abs: 0.01 }, sup = (t) => `<sup>${t}</sup>`;
  CALC.modulo({
    id: 'reales', grupo: 's1', unidad: 'U1', orden: 0.3, corto: 'Reales e intervalos', titulo: 'Números reales e intervalos',
    idea: 'Un intervalo reúne todos los números reales entre dos extremos. Cuando varias condiciones deben cumplirse a la vez se toma la intersección; cuando basta una, la unión.',
    controles: [
      { id: 'op', et: 'Operación', tipo: 'lista', ini: 'int', ops: Object.entries(OP).map(([k, v]) => [k, v[0]]) },
      { id: 'ta', et: 'Conjunto A', tipo: 'lista', ini: 'cc', ops: TIPO }, { id: 'a1', et: 'A: extremo a', min: -30, max: 60, paso: 0.5, ini: 18, si: (p) => p.ta[0] !== 'm' }, { id: 'a2', et: 'A: extremo b', min: -30, max: 60, paso: 0.5, ini: 28, si: (p) => p.ta[1] !== 'm' },
      { id: 'tb', et: 'Conjunto B', tipo: 'lista', ini: 'ca', ops: TIPO, si: (p) => p.op !== 'com' }, { id: 'b1', et: 'B: extremo a', min: -30, max: 60, paso: 0.5, ini: 24, si: (p) => p.op !== 'com' && p.tb[0] !== 'm' }, { id: 'b2', et: 'B: extremo b', min: -30, max: 60, paso: 0.5, ini: 34, si: (p) => p.op !== 'com' && p.tb[1] !== 'm' },
      { id: 'x', et: 'Número para probar', min: -30, max: 60, paso: 0.5, ini: 26 },
    ],
    escenarios: [['Temperatura que sirve a dos procesos', { op: 'int', ta: 'cc', a1: 18, a2: 28, tb: 'ca', b1: 24, b2: 34, x: 26 }], ['Horas de bombeo en dos turnos', { op: 'uni', ta: 'ca', a1: 0, a2: 6, tb: 'ca', b1: 22, b2: 24, x: 23 }], ['Fuera del rango de operación', { op: 'com', ta: 'cc', a1: 12, a2: 20, x: 9 }], ['Operar sin la franja prohibida', { op: 'dif', ta: 'cc', a1: 0, a2: 24, tb: 'aa', b1: 9, b2: 12, x: 9 }], ['Se tocan en un solo punto', { op: 'int', ta: 'cc', a1: -4, a2: 3, tb: 'cm', b1: 3, x: 3 }], ['Sin elementos comunes', { op: 'int', ta: 'ma', a2: 2, tb: 'am', b1: 5, x: 3 }]],
    calcular(p) {
      const a = conj(p.ta, p.a1, p.a2, 'A'), b = p.op === 'com' ? [] : conj(p.tb, p.b1, p.b2, 'B'), O = OP[p.op], S = A.opera(p.op === 'com' ? [a] : [a, b], O[2]), ps = [...new Set([...a, ...b].flatMap((t) => [t[0], t[1]]).filter(Number.isFinite))].sort((u, v) => u - v);
      const lo = Math.min(ps[0], p.x), hi = Math.max(ps[ps.length - 1], p.x), m = Math.max(2, 0.22 * (hi - lo)); return { a, b, S, O, ps, v: [lo - m, hi + m], enA: A.dentro(a, p.x), enB: A.dentro(b, p.x), en: A.dentro(S, p.x), L: A.largo(S), n: enteros(S) };
    },
    resultados: (r, p) => [[r.O[1], A.conjunto(r.S), '', { principal: 1 }], ['A', A.conjunto(r.a)], ...(p.op === 'com' ? [] : [['B', A.conjunto(r.b)]]), ['Como desigualdad', conds(r.S)], ['Longitud total', r.L === I ? 'no acotada' : N(r.L)], ['Enteros que contiene', r.n === null ? 'infinitos' : String(r.n)]],
    revision: (r, p) => [{ ok: r.en, t: `${N(p.x)} ${r.en ? 'pertenece' : 'no pertenece'} a ${r.O[1]}: ${r.enA ? 'está' : 'no está'} en A${p.op === 'com' ? '' : ` y ${r.enB ? 'está' : 'no está'} en B`}.` }, { ok: null, t: !r.S.length ? 'El resultado es el conjunto vacío, ∅.' : r.S.length > 1 ? 'El resultado tiene partes separadas: se escribe como unión de intervalos.' : r.S[0][0] === r.S[0][1] ? 'El resultado tiene un solo elemento y se escribe entre llaves.' : 'El resultado es un solo intervalo.' }],
    viendo: (r, p) => `Las dos primeras rectas muestran ${p.op === 'com' ? 'el conjunto A' : 'los conjuntos A y B'}, y la de abajo, ${r.O[3]}: ${A.conjunto(r.S)}. Un punto lleno indica que el extremo pertenece al conjunto y uno hueco, que no.`,
    ojo: 'Con +∞ y −∞ se usa siempre paréntesis: no son números, así que no pueden pertenecer al conjunto. Y «o» corresponde a la unión, mientras que «y» corresponde a la intersección.',
    modelo(r, p) {
      const o = [{ t: 'Conjunto A', f: `A = ${A.conjunto(r.a)}`, s: conds(r.a) }]; if (p.op !== 'com') o.push({ t: 'Conjunto B', f: `B = ${A.conjunto(r.b)}`, s: conds(r.b) });
      const tr = [-I, ...r.ps, I], fila = tr.slice(1).map((q, i) => { const l = tr[i], m = l === -I ? q - 1 : q === I ? l + 1 : (l + q) / 2; return `${A.conjunto([[l, q, false, false]])}: ${A.dentro(r.S, m) ? 'sí' : 'no'}`; });
      o.push({ t: 'Definición', f: `${r.O[1]} = {${x_} ∈ ℝ : ${p.op === 'com' ? `${x_} ∉ A` : p.op === 'dif' ? `${x_} ∈ A y ${x_} ∉ B` : `${x_} ∈ A ${r.O[4]} ${x_} ∈ B`}}` }, { t: 'Los extremos parten la recta en tramos', f: fila.join('; '), s: r.ps.map((x) => `${N(x)}: ${A.dentro(r.S, x) ? 'entra' : 'no entra'}`).join('; ') }, { t: 'Reunir los tramos que cumplen', f: `${r.O[1]} = <b>${A.conjunto(r.S)}</b>`, s: conds(r.S) }); return o;
    },
    retos: {
      bas: [
        (z) => { const a = z.ent(-9, 3), b = a + z.ent(4, 14); return { q: `¿Cuántos números enteros pertenecen al intervalo (${N(a)}; ${N(b)}]?`, r: b - a, ...EX, e: `Van de ${N(a + 1)} a ${N(b)}, porque ${N(a)} no entra: son ${b - a}.`, ck: () => { let n = 0; for (let k = -40; k < 40; k++) if (k > a && k <= b) n++; return n; } }; },
        (z) => { const a = z.ent(1, 12), b = a + z.ent(6, 12), c = a + z.ent(2, 5), d = b + z.ent(1, 8); return { q: `¿Cuál es la longitud de [${a}; ${b}] ∩ [${c}; ${d}]?`, r: b - c, ...EX, e: `Los números comunes van de ${c} a ${b}: la longitud es ${b} − ${c} = ${b - c}.`, ck: () => { let s = 0; for (let x = 0.0005; x < 50; x += 0.001) if (x >= a && x <= b && x >= c && x <= d) s += 0.001; return s; }, ct: 1e-3 }; },
        (z) => { const a = z.ent(-8, -1), b = z.ent(1, 9); return { q: `¿Cuál es el menor número entero que NO pertenece a (−∞; ${b}] y es mayor que ${N(a)}?`, r: b + 1, ...EX, e: `El conjunto incluye a ${b} y a todos los menores. El primer entero que queda fuera es ${b + 1}.`, ck: () => { let k = a + 1; while (k <= b) k++; return k; } }; },
      ],
      int: [
        (z) => { const a = z.ent(0, 5), b = a + z.ent(3, 7), c = b + z.ent(2, 5), d = c + z.ent(2, 7); return { q: `Una bomba trabaja en los periodos [${a}; ${b}) ∪ [${c}; ${d}), en horas. ¿Cuántas horas al día está detenida?`, r: 24 - (b - a) - (d - c), un: 'h', ...EX, e: `Trabaja ${b - a} + ${d - c} = ${b - a + d - c} h. El complemento en [0; 24) mide ${24 - (b - a) - (d - c)} h.`, ck: () => { let s = 0; for (let x = 0.0005; x < 24; x += 0.001) if (!((x >= a && x < b) || (x >= c && x < d))) s += 0.001; return s; }, ct: 1e-3 }; },
        (z) => { const a = z.ent(4, 10), b = a + z.ent(12, 20), c = a + z.ent(2, 5), d = b - z.ent(2, 5); return { q: `Si A = [${a}; ${b}] y B = (${c}; ${d}), ¿cuántos enteros tiene A − B?`, r: c - a + 1 + (b - d + 1), ...EX, e: `A − B = [${a}; ${c}] ∪ [${d}; ${b}], con los extremos ${c} y ${d} incluidos porque no están en B. Tiene ${c - a + 1} + ${b - d + 1} = ${c - a + 1 + (b - d + 1)} enteros.`, ck: () => { let n = 0; for (let k = 0; k < 60; k++) if (k >= a && k <= b && !(k > c && k < d)) n++; return n; } }; },
        (z) => { const v = z.paso(1.2, 9.8, 0.2), e = z.de([0.05, 0.1, 0.15, 0.2]), k = z.de([1, 2]); return { q: `Dos medidores dan ${N(v)} ± ${N(e)} y ${N(v + k * e)} ± ${N(e)}. ¿Cuánto mide el intervalo de valores compatibles con los dos?`, r: 2 * e - k * e, tol: 0, abs: 0.002, e: `[${N(v - e)}; ${N(v + e)}] ∩ [${N(v + k * e - e)}; ${N(v + k * e + e)}] = ${k === 2 ? `{${N(v + e)}}, un solo punto` : `[${N(v)}; ${N(v + e)}]`}: mide ${N(2 * e - k * e)}.`, ck: () => Math.max(0, Math.min(v + e, v + k * e + e) - Math.max(v - e, v + k * e - e)) }; },
      ],
      av: [
        (z) => { const a = z.ent(1, 4), b = a + z.ent(3, 6), n = z.ent(2, 4); return { q: `Sean A = {x : |x − ${b}| ≤ ${b - a}} y B = {x : x² ≥ ${(a + n) ** 2}}. ¿Cuánto mide A ∩ B?`, r: 2 * b - a - (a + n), ...EX, e: `A = [${a}; ${2 * b - a}] y B = (−∞; −${a + n}] ∪ [${a + n}; +∞). La intersección es [${a + n}; ${2 * b - a}] y mide ${2 * b - 2 * a - n}.`, ck: () => { let s = 0; for (let x = -30 + 0.0005; x < 40; x += 0.001) if (Math.abs(x - b) <= b - a && x * x >= (a + n) ** 2) s += 0.001; return s; }, ct: 1e-3 }; },
        (z) => { const k = z.ent(3, 9), a = z.ent(1, 5); return { q: `¿Cuál es el mayor valor de c para el que [${a}; ${a + k}] ∩ [c; +∞) no es vacío?`, r: a + k, ...EX, e: `Con c = ${a + k} queda un solo elemento, {${a + k}}, porque los dos extremos están incluidos. Con c mayor, la intersección es vacía.`, ck: () => { let c = 0; while (A.opera([[[a, a + k, true, true]], [[c + 0.5, I, true, false]]], (u, v) => u && v).length) c += 0.5; return c; } }; },
        (z) => { const L = z.paso(20, 60, 5), W = z.paso(10, 30, 5), e = z.de([0.1, 0.2, 0.5]), r = 2 * e * (L + W); return { q: `Un tanque rectangular mide ${L} ± ${N(e)} m de largo y ${W} ± ${N(e)} m de ancho. ¿Qué ancho tiene el intervalo de valores posibles del área, en m²?`, r, un: 'm²', tol: 0.005, e: `El área va de (${N(L - e)})(${N(W - e)}) a (${N(L + e)})(${N(W + e)}). La diferencia es 2·${N(e)}·(${L} + ${W}) = ${N(r)} m².`, ck: () => (L + e) * (W + e) - (L - e) * (W - e) }; },
      ],
    },
    escena: { cam: CALC.tres.CAM,
      crear(T, g) { const o = T.pizarra(); g.add(o.g); return o; },
      actualizar(o, r, p) {
        const T = CALC.tres, [a, b] = r.v, com = p.op === 'com', Y = com ? [2.9, null, 1.3] : [3.35, 2.25, 0.95]; o.empieza([a, b, 0, 4], ['x', ''], { ejeY: false });
        const f = (k, y, S, c, t, g2) => { o.fila(k, y, S, c, g2); o.letra('t' + k, -o.w / 2 + 0.55, o.Y(y) + 0.36, t, { alto: 0.36, color: c, fondo: 'rgba(30,20,62,.78)' }); }; f('A', Y[0], r.a, T.C.f, 'A'); if (!com) f('B', Y[1], r.b, T.C.g, 'B'); f('R', Y[2], r.S, T.C.ok, r.O[1], 0.105);
        r.ps.forEach((x, i) => o.segm('v' + i, x, 0, x, Y[0], T.C.gris, 0.01, 0.05)); if (!r.S.length) o.letra('nada', 0, o.Y(Y[2]) + 0.38, 'ningún número', { alto: 0.3, color: T.C.mal });
        o.segm('px', p.x, 0, p.x, 3.85, r.en ? T.C.tan : T.C.mal, 0.022, 0.32); [[Y[0], r.enA], [Y[1], r.enB], [Y[2], r.en]].forEach(([y, si], i) => { if (y !== null) (si ? o.punto : o.hueco)('q' + i + si, p.x, y, si ? T.C.tan : T.C.mal, 0.12, 0.42); }); o.texto('tx', p.x, 4, N(p.x), { dy: 0.05, alto: 0.32 }); o.termina();
      } },
    casos: [
      { que: 'Longitud de [18; 28] ∩ [24; 34)', calc: () => A.largo(A.opera([[[18, 28, true, true]], [[24, 34, true, false]]], (a, b) => a && b)), ref: 4, tol: 1e-12, fuente: 'A mano: [24; 28]' },
      { que: 'Enteros de [0; 24] − (9; 12)', calc: () => enteros(A.opera([[[0, 24, true, true]], [[9, 12, false, false]]], (a, b) => a && !b)), ref: 23, tol: 0, fuente: 'Conteo: faltan 10 y 11' },
    ],
  });
})();

/* Planteo: revisa cómo se plantea y se resuelve un problema con texto.
   Un problema dice qué letras usa y cómo se relacionan. Una línea es correcta si se cumple en todos los estados posibles del problema, o en el
   punto óptimo o el instante que se pide. Los errores típicos son «mundos» alternativos: si la línea se cumple en uno de ellos, ese es el error.
   Los problemas están en js/problemas.js. No usa la página. */
(function (G) {
  'use strict';
  const CALC = G.CALC, R = CALC.revisor, U = R.util, { motor: M, analisis: A } = CALC, { ENV, X } = M, { parte, cambia, letras, letra, falla, OK, MAL, NOTA } = U, N = M.N;
  const S0 = (CALC.planteo = { PROB: {} });

  // ------------------------------------------------------------ Lectura
  /** Une cada subíndice a su letra: C _ { 0 } pasa a ser C_0. */
  function funde(T) {
    const o = []; for (let i = 0; i < T.length; i++) { if (T[i] === '\\theta') o.push('θ'); else if (/^[a-zA-Z]$/.test(T[i]) && T[i + 1] === '_') { let j = i + 2, s = ''; if (T[j] === '{') { j++; while (T[j] !== '}' && T[j] !== undefined) s += T[j++]; } else s = T[j]; o.push(`${T[i]}_${s}`); i = j; } else o.push(T[i]); }
    return o;
  }
  const limpiaTexto = (s) => String(s).replace(/\\(?:text|textrm|mathrm)\{\s*(?:k?m|[cm]m|m?g|L|s|min|h|días?|años?|rad)\s*(?:[\^/²³\d][^}]*)?\}(?:\^\{?[23]\}?)?/g, ' ').replace(/\\(?:degree|circ)(?![a-zA-Z])/g, ' ');
  const leeS = (s, sim) => U.arbol(funde(R.trozos(s)), { sim }).a;
  /** Derivada parcial respecto a una letra. */
  const par = (a, s) => cambia(M.der(cambia(a, (z) => (z.t === 'c' && z.s === s ? X : null))), (z) => (z.t === 'x' ? letra(s) : null));

  // ------------------------------------------------------------ Mundos: el problema con unas relaciones dadas
  function mundo(P, alt = {}) {
    const def = { ...P.def, ...(alt.def || {}) }, crudo = {}, ast = {}, pc = {}, u0 = P.libre[0], W = { P, alt, dato: { ...P.dato, ...(alt.dato || {}) } };
    for (const s in def) crudo[s] = leeS(def[s], P.sim0);
    const exp = (s) => ast[s] || (ast[s] = crudo[s] ? cambia(crudo[s], (z) => (z.t === 'c' && crudo[z.s] ? exp(z.s) : null)) : letra(s)); Object.keys(P.sim).forEach(exp);
    const cd = (s, u, k) => { const q = `${s}|${u}|${k}`; return pc[q] || (pc[q] = k ? par(cd(s, u, k - 1), u) : ast[s]); }, cp = (s, q) => pc[`${s}·${q}`] || (pc[`${s}·${q}`] = par(crudo[s], q)), v0 = (a) => M.val(a, 0);
    W.ast = ast; W.crudo = crudo; W.cd = cd; W.cte = (s) => !letras(ast[s]).size; W.exactas = Object.keys(ast).filter(W.cte).map((s) => Math.abs(v0(ast[s]))).filter((v) => v > 0);
    W.en = (L) => { Object.assign(ENV, L); for (const s in ast) if (!(s in L)) ENV[s] = v0(ast[s]); };
    /** Rapidez de cada letra a partir de la de las libres; las de «cte» se toman como quietas (error típico). */
    W.tasas = (B, esc) => { const o = { ...B }, e = {}; for (const s in B) e[s] = Math.abs(B[s]); const ta = (s) => { if (s in o) return o[s]; o[s] = 0; e[s] = 0; if (!crudo[s] || (alt.cte || []).includes(s)) return 0; let v = 0, w = 0; for (const q of letras(crudo[s])) { const c = v0(cp(s, q)); v += c * ta(q); w += Math.abs(c) * (e[q] || 0); } e[s] = w; return (o[s] = v); }; for (const s in P.sim) ta(s); if (alt.tasa) for (const s in alt.tasa) o[s] = alt.tasa[s](o, ENV); return esc ? e : o; };
    W.d = (s, w, k, B) => {
      if (w === 't' && P.tipo === 'raz') return k === 1 ? W.tasas(B)[s] : NaN; const u = P.libre.includes(w) ? w : u0; if (!ast[w]) return NaN;
      if (alt.cte && k === 1) { const o = W.tasas({ [u]: 1 }); return o[s] / o[w]; } const a1 = v0(cd(s, u, 1)), b1 = v0(cd(w, u, 1)); if (k === 1) return a1 / b1; if (k > 2) return NaN; return (v0(cd(s, u, 2)) * b1 - a1 * v0(cd(w, u, 2))) / b1 ** 3;
    };
    W.esc = (s, w, k, B) => { if (w === 't' && P.tipo === 'raz') return W.tasas(B, true)[s]; const u = P.libre.includes(w) ? w : u0; if (!ast[w] || k > 2) return 0; return escala(cd(s, u, k)) / Math.max(1e-12, Math.abs(v0(cd(w, u, 1))) ** k); };
    /** Valor de la letra libre con el que s vale v. */
    W.halla = (s, v, B = P.bus) => { if (s === u0) return v; const f = (x) => { ENV[u0] = x; return v0(ast[s]) - v; }, r = A.raices(f, B[0], B[1], 3000); return r.length ? r[0] : NaN; };
    W.ev = (e) => { const g = { ...ENV }, x = W.halla(e.w, e.v); let z = NaN, c = 0; if (Number.isFinite(x)) { W.en({ [u0]: x }); z = e.k ? W.d(e.s, e.w, e.k) : ENV[e.s]; c = e.k ? W.esc(e.s, e.w, e.k) : Math.abs(z); } Object.assign(ENV, g); return [z, c]; };
    return W;
  }
  let ESC = {};
  const escala = (a) => { switch (a.t) { case '+': return a.a.reduce((s, z) => s + escala(z), 0); case '*': return a.a.reduce((s, z) => s * escala(z), 1); case 'c': return a.s in ESC ? ESC[a.s] : Math.abs(M.val(a, 0)); case '^': { const v = Math.abs(M.val(a, 0)); return a.e.t === 'n' && a.e.p < 0 ? v : Math.max(v, escala(a.b) ** M.val(a.e, 0) || 0); } default: return Math.abs(M.val(a, 0)); } };
  const frc = (i, k) => ((i + 1) * k + 0.137) % 1;
  /** gen: cualquier estado. dat: cualquiera, con la rapidez que da el problema. esp: el óptimo, el instante o el valor pedido. esp2: soluciones que no sirven. */
  function estados(W) {
    if (W.st) return W.st; const { P } = W, o = { gen: [], dat: [], esp: [], esp2: [] }, u = P.libre[0], b = P.ran;
    for (let i = 0; i < 8; i++) { const L = {}, B = {}; P.libre.forEach((q, j) => { const [x0, x1] = b[q]; L[q] = x0 + (x1 - x0) * frc(i, 0.618034 + 0.13 * j); B[q] = (0.4 + 1.3 * frc(i, 0.754878 + 0.11 * j)) * (i % 3 === 1 ? -1 : 1); }); o.gen.push({ L, B }); }
    if (P.tipo === 'raz') { const ds = Object.keys(W.dato), con = (L) => { if (P.libre.every((q) => ds.includes(q))) return { L, B: Object.fromEntries(P.libre.map((q) => [q, W.dato[q]])) }; W.en(L); const t = W.tasas({ [u]: 1 })[ds[0]]; return { L, B: { [u]: W.dato[ds[0]] / t } }; }; o.dat = o.gen.map((s) => con(s.L)); o.esp = [con(P.esp)]; }
    else if (P.tipo === 'opt') { if (!W.alt.cte) { const f = (x) => { ENV[u] = x; return M.val(W.cd(P.obj, u, 1), 0); }, g = (x) => { ENV[u] = x; return M.val(W.cd(P.obj, u, 2), 0); }, r = A.raices(f, P.bus[0], P.bus[1], 5000).filter((x) => Number.isFinite(g(x))), den = r.filter((x) => x > P.dom[0] && x < P.dom[1]), buen = den.filter((x) => (P.sen === 'min' ? g(x) > 0 : g(x) < 0)), c = buen.length ? buen[0] : den[0]; if (c !== undefined) o.esp = [{ L: { [u]: c } }]; o.esp2 = r.filter((x) => x !== c).map((x) => ({ L: { [u]: x } })); } }
    else o.esp = P.esp.map((e) => (e.halla ? W.halla(e.halla[0], e.halla[1]) : e[u])).filter(Number.isFinite).map((x) => ({ L: { [u]: x } }));
    return (W.st = o);
  }

  // ------------------------------------------------------------ De una línea a igualdades con letras y derivadas
  const REL = { '=': '=', '\\approx': '≈', '<': '<', '\\lt': '<', '>': '>', '\\gt': '>', '\\le': '≤', '\\leq': '≤', '\\leqslant': '≤', '\\ge': '≥', '\\geq': '≥', '\\geqslant': '≥' };
  function traduce(T, S, w0) {
    const { P } = S, o = [], z = { der: [], ev: [], pend: false, dec: false }, es = (k) => k !== undefined && k in P.sim, cierra = (j) => { let d = 0; for (let k = j; k < T.length; k++) { if (['(', '[', '{'].includes(T[k])) d++; if ([')', ']', '}'].includes(T[k])) { d--; if (!d) return k; } } return -1; };
    const nomD = (s, w, k) => { const q = `∂${s}|${w}|${k}`; S.sim[q] = letra(q); if (!z.der.some((e) => e.q === q)) z.der.push({ s, w, k, q }); return q; }, nomE = (s, w, k, v) => { const q = `@${s}|${w}|${k}|${v}`; S.sim[q] = letra(q); z.ev.push({ s, w, k, v, q }); return q; };
    const arg = (j) => { if (T[j] !== '(') return null; const e = cierra(j); if (e < 0) return null; const c = T.slice(j + 1, e); if (c.length === 1 && (es(c[0]) || c[0] === 't')) return { e, w: c[0] }; if (!c.length || c.some((k) => es(k) || (/^[a-zA-Zθ]/.test(k) && k !== 'e'))) return null; const v = M.val(U.arbol(c, {}).a, 0); if (Number.isFinite(v) && c.some((k) => k.includes('.'))) z.dec = true; return Number.isFinite(v) ? { e, v } : null; };
    const grupo = (j) => (T[j] === '{' ? [T.slice(j + 1, cierra(j)), cierra(j) + 1] : [[T[j]], j + 1]), junto = (g) => g.filter((k) => k !== '{' && k !== '}').join('');
    for (let i = 0; i < T.length; i++) {
      const k = T[i];
      if (k === '\\frac') {
        const [a, j1] = grupo(i + 1), [b, j2] = grupo(j1), m = junto(a).match(/^d(?:\^(\d))?(.*)$/), q = junto(b).match(/^d([^\d^].*?)(?:\^(\d))?$/);
        if (m && q && (q[1] === 't' || es(q[1])) && (!m[2] || es(m[2]))) {
          const n1 = Number(m[1] || 1), w = q[1]; if (m[2]) { o.push(nomD(m[2], w, n1)); const c = arg(j2); i = c && c.w === w ? c.e : j2 - 1; continue; }
          if (T[j2] !== '(' && T[j2] !== '[') falla(`Pon entre paréntesis lo que vas a derivar: d/d${w}( … ).`); const e = cierra(j2); if (e < 0) falla('Falta cerrar un paréntesis.'); if (n1 > 1) falla('Escribe la segunda derivada como A″ o con d²A/dr².');
          const d = traduce(T.slice(j2 + 1, e), S, w0), t = U.arbol(d.T, { sim: S.sim }).a; let r = M.n(0); for (const l of letras(t)) if (es(l)) r = M.mas(r, M.por(par(t, l), l === w ? M.n(1) : letra(nomD(l, w, 1)))); const nm = `§${S.k++}`; S.sim[nm] = r; o.push(nm); z.pend = true; d.der.forEach((x) => z.der.push(x)); i = e; continue;
        }
      }
      if (k === 'd' && es(T[i + 1]) && T[i + 2] === '/' && T[i + 3] === 'd' && (T[i + 4] === 't' || es(T[i + 4]))) { o.push(nomD(T[i + 1], T[i + 4], 1)); i += 4; continue; }
      if (k === '\\dot') { const [a, j] = grupo(i + 1); if (a.length === 1 && es(a[0])) { o.push(nomD(a[0], 't', 1)); i = j - 1; continue; } }
      if (es(k)) {
        let j = i + 1, p = 0; while (T[j] === "'") { p++; j++; }
        if (p) { const a = arg(j); if (a && a.w && a.w !== k) { o.push(nomD(k, a.w, p)); i = a.e; } else if (a && a.v !== undefined && P.tipo !== 'raz') { o.push(nomE(k, w0, p, a.v)); i = a.e; } else { o.push(nomD(k, w0, p)); i = j - 1; } continue; }
        const a = arg(i + 1), solo = i === 0 && a && a.e === T.length - 1, ob = k === P.obj;
        if (a && a.w && a.w !== k && ((a.w === 't' && P.tipo === 'raz') || ob || solo)) { o.push(k); i = a.e; continue; }
        if (a && a.v !== undefined && P.tipo !== 'raz' && (ob || solo) && !S.W.cte(k)) { o.push(nomE(k, w0, 0, a.v)); i = a.e; continue; }
      }
      o.push(k);
    }
    return { ...z, T: o };
  }
  /** Una igualdad o cadena de igualdades: { l: [{a, dec, nd}], op, vars, obj, der, ev, raro }. */
  function pieza(T, S) {
    const { P } = S, seg = parte(T, Object.keys(REL)), v0 = new Set(T.filter((k) => k in P.sim && !S.W.cte(k) && k !== P.obj)), w0 = P.tipo === 'raz' ? 't' : P.tipo === 'opt' && v0.size === 1 ? [...v0][0] : P.libre[0];
    const Z = { l: [], op: seg.slice(1).map((g) => REL[g.sep]), der: [], ev: [], pend: false }, vr = {};
    // Decimales que pueden venir de un redondeo: todos menos los datos del enunciado, también en otra unidad, y las constantes exactas. con(j) es la pieza con el decimal j movido una unidad de su última cifra
    Z.dud = T.map((k, j) => j).filter((j) => /\.\d/.test(T[j]) && !esDato(P, Number(T[j])) && !S.W.exactas.some((v) => Math.abs(v - Number(T[j])) < 1e-9 * v)); Z.con = (j) => vr[j] || (vr[j] = pieza(T.map((k, i) => (i === j ? U.unaMas(k) : k)), S));
    for (const g of seg) { const t = traduce(g, S, w0), a = U.arbol(t.T, { sim: S.sim }), lt = g.filter((k) => k !== '{' && k !== '}'), num = lt.length <= 2 && /^[\d.]+$/.test(lt[lt.length - 1] || '') && (lt.length === 1 || lt[0] === '-'); Z.der.push(...t.der); Z.ev.push(...t.ev); Z.pend = Z.pend || t.pend; Z.l.push({ a: a.a, dec: a.dec || t.dec, nd: num ? (lt[lt.length - 1].split('.')[1] || '').length : null, T: lt }); }
    const L = new Set(); Z.l.forEach((x) => letras(x.a).forEach((k) => L.add(k))); Z.L = L; Z.raro = [...L].filter((k) => !(k in P.sim) && !/^[∂@]/.test(k)); return Z;
  }

  /** ¿El número es un dato del enunciado, su mitad o su doble, o el mismo dato en otra unidad? */
  const VEZ = [1, 2, 4, 10, 100, 1000, 1e4, 1e6], TIEMPO = [60, 3600, 0.06, 0.6, 3.6], esDato = (P, v) => Object.entries(P.d).some(([c, x]) => typeof x === 'number' && x && [...VEZ, ...(/^[QqESvG]$/.test(c) ? TIEMPO : [])].some((k) => Math.abs(v - x * k) < 1e-9 * Math.abs(v) || Math.abs(v - x / k) < 1e-9 * Math.abs(v)));

  // ------------------------------------------------------------ ¿Se cumple?
  const pon = (W, st, Z) => { ESC = {}; W.en(st.L); for (const d of Z.der) { ENV[d.q] = W.d(d.s, d.w, d.k, st.B); ESC[d.q] = W.esc(d.s, d.w, d.k, st.B); } for (const e of Z.ev) { const [v, c] = W.ev(e); ENV[e.q] = v; ESC[e.q] = c; } };
  const quita = (W, Z) => { for (const s in W.ast) delete ENV[s]; for (const d of [...Z.der, ...Z.ev]) delete ENV[d.q]; ESC = {}; };
  const cifras = (x) => { const m = String(x.T[x.T.length - 1]).replace('.', '').replace(/^0+/, ''); return m.length; };
  /** Cuánto puede cambiar la diferencia entre los lados i e i + 1 por una unidad en la última cifra de cada decimal dudoso. */
  function margen(W, st, Z, i) { const F = (Q) => { pon(W, st, Q); const v = M.val(Q.l[i].a, 0) - M.val(Q.l[i + 1].a, 0); quita(W, Q); return v; }, f0 = F(Z); return Z.dud.reduce((t, j) => { const v = Math.abs(F(Z.con(j)) - f0); return t + (Number.isFinite(v) ? v : 0); }, 0); }
  /** Compara dos lados en unos estados: 'si', 'red' (con redondeo), 'no' o 'nose'. */
  function prueba(W, sts, Z, i) {
    const { P } = W;
    const x = Z.l[i], y = Z.l[i + 1], op = Z.op[i], dec = x.dec || y.dec || op === '≈'; let ok = 0, red = false, mal = null;
    for (const st of sts) {
      pon(W, st, Z); const p = M.val(x.a, 0), q = M.val(y.a, 0); if (!Number.isFinite(p) || !Number.isFinite(q)) continue; const e = Math.max(escala(x.a), escala(y.a)), d = Math.abs(p - q), k = y.nd !== null ? y : x.nd !== null ? x : null, otro = k === y ? x : y, suelta = k && otro.a.t === 'c'; // suelta: una letra o un valor igual a un número
      if (op !== '=' && op !== '≈') { const s = p - q, c = Math.abs(s) <= 1e-9 * e; if (op === '<' ? s < 0 && !c : op === '>' ? s > 0 && !c : op === '≤' ? s < 0 || c : s > 0 || c) ok++; else { mal = { st, p, q }; break; } continue; }
      if (d <= 1e-7 * e + 1e-13) { ok++; continue; } let vale = k && (cifras(k) >= 2 || op === '≈') && d <= 0.51 * 10 ** -k.nd && (k.nd > 0 || d <= 0.02 * e) && (suelta || !letras(otro.a).size || !Object.values(P.d).includes(Number(k.T[k.T.length - 1]))) || (dec && suelta && otro.a.s[0] !== '@' && d <= 0.012 * e);
      if (!vale && dec && d <= 0.05 * e) { const m = margen(W, st, Z, i); vale = d <= 0.55 * m && d <= 0.03 * e; pon(W, st, Z); if (!vale) { mal = { st, p, q, cerca: d <= 0.55 * m ? 'grueso' : d <= 0.012 * e && d <= 1.1 * m ? 'casi' : '' }; break; } } if (vale) { ok++; red = true; } else { mal = { st, p, q }; break; }
    }
    quita(W, Z); return mal ? { r: 'no', mal } : ok ? { r: red ? 'red' : 'si' } : { r: 'nose' };
  }
  /** ¿Es cierta para cualquier valor de las letras? Entonces no dice nada del problema: es una transformación. */
  function identidad(Z, i) {
    const x = Z.l[i], y = Z.l[i + 1], Ls = new Set([...letras(x.a), ...letras(y.a)]); ESC = {}; let ok = 0; if (Z.op[i] !== '=' && Z.op[i] !== '≈') return false;
    for (let j = 0; j < 6; j++) { let c = 0; for (const l of Ls) ENV[l] = 0.6 + 2.1 * frc(j, 0.414214 + 0.107 * c++); const p = M.val(x.a, 0), q = M.val(y.a, 0); if (!Number.isFinite(p) || !Number.isFinite(q)) continue; if (Math.abs(p - q) > (x.dec || y.dec ? 0.004 : 1e-8) * Math.max(escala(x.a), escala(y.a))) { for (const l of Ls) delete ENV[l]; return false; } ok++; }
    for (const l of Ls) delete ENV[l]; return ok > 0;
  }
  /** Nivel en el que se cumple la igualdad i: num, iden, gen, dat, esp, esp2 o null. */
  function nivel(W, Z, i) {
    const L2 = [...letras(Z.l[i].a), ...letras(Z.l[i + 1].a)]; if (!L2.length) { const r = prueba(W, [{ L: Object.fromEntries(W.P.libre.map((q) => [q, 1])), B: {} }], Z, i); return r.r === 'no' ? { n: null, ...r, cuenta: true } : { n: 'num', ...r }; }
    if (identidad(Z, i)) return { n: 'iden', r: 'si' }; const E = estados(W), { P } = W, va = [...new Set(L2)].filter((k) => k in P.sim && !W.cte(k) && k !== P.obj).length, de = L2.some((k) => /^[∂@]/.test(k)), ob = L2.includes(P.obj); let pri = null;
    // Una fórmula (derivada, función objetivo o modelo) tiene que cumplirse siempre, no solo en un punto
    const formula = va && ((P.tipo !== 'raz' && de) || (P.tipo === 'mod' && ob)); let cerca = '';
    for (const k of ['gen', 'dat', 'esp', 'esp2']) { if (!E[k].length || (formula && k !== 'gen') || (k === 'esp2' && (va !== 1 || de || ob))) continue; const l = k === 'esp' || k === 'esp2' ? E[k] : null; if (l) { for (let j = l.length - 1; j >= 0; j--) { const r = prueba(W, [l[j]], Z, i); if (r.r === 'si' || r.r === 'red') return { n: k, j, ...r, ult: j === l.length - 1 }; if (!pri) pri = r; cerca = cerca || (r.mal && r.mal.cerca); } } else { const r = prueba(W, E[k], Z, i); if (r.r === 'si' || r.r === 'red') return { n: k, ...r }; if (!pri || (pri.r === 'nose' && r.r === 'no')) pri = r; cerca = cerca || (r.mal && r.mal.cerca); } }
    return { n: null, ...pri, cerca };
  }

  // ------------------------------------------------------------ Qué significa una línea correcta
  const REDO = ' El redondeo está bien; mientras puedas, deja fracciones y raíces exactas.';
  const enH = (s) => (s === 'θ' ? 'θ' : `<i>${s.replace(/_(.+)$/, '<sub>$1</sub>')}</i>`), dH = (s, w) => M.frac(`<i>d</i>${enH(s)}`, `<i>d</i>${enH(w)}`), lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l[l.length - 1]}`);
  const es0 = (a) => a.t === 'n' && a.p === 0;
  function significado(S, Z, ns) {
    const { P, W } = S, et = new Set(), o = []; let fin = false, aviso = false, aisl = false;
    ns.forEach((q, i) => {
      const x = Z.l[i], y = Z.l[i + 1], Ls = new Set([...letras(x.a), ...letras(y.a)]), der = Z.der.filter((d) => Ls.has(d.q)), ev = Z.ev.filter((d) => Ls.has(d.q)), V = [...Ls].filter((k) => k in P.sim && !W.cte(k) && k !== P.obj), ob = Ls.has(P.obj), k2 = [...der, ...ev].some((d) => d.k === 2), k1 = der.filter((d) => d.k === 1), des = ['=', '≈'].includes(Z.op[i]);
      const uno = (a, b) => a.a.t === 'c' && a.a.s in P.sim && [...letras(b.a)].every((k) => k in P.sim && W.cte(k)), sola = uno(x, y) ? x.a.s : uno(y, x) ? y.a.s : null, dsola = x.a.t === 'c' && x.a.s[0] === '∂' && [...letras(y.a)].every((k) => k in P.sim && W.cte(k)) ? Z.der.find((d) => d.q === x.a.s) : null; if (sola || dsola) aisl = true;
      const d2 = [...Z.der, ...Z.ev].some((d) => d.k === 2); if (P.tipo === 'opt' && !des && d2 && q.n !== 'esp2') { if (![x, y].some((z) => es0(z.a))) { aviso = true; return o.push([9, 'Es cierto, pero el criterio compara la segunda derivada con 0. Escribe si es mayor o menor que 0.']); } et.add('just'); return o.push([9, `Correcta: con ese signo, el punto crítico es un ${P.sen === 'min' ? 'mínimo' : 'máximo'}.`]); }
      if (q.n === 'num') return o.push([0, 'La cuenta está bien.']); if (q.n === 'iden') { if (Z.pend && P.tipo !== 'raz' && P.obj) { const w = V[0] || P.libre[0]; let ig = true; for (const st of estados(W).gen.slice(0, 4)) { pon(W, st, Z); const a = M.val(y.a, 0), b = W.d(P.obj, w, 1, st.B); if (Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) ig = false; } quita(W, Z); if (ig) { ['restr', 'obj', 'una', 'der'].forEach((e) => et.add(e)); return o.push([7, 'Correcta: esa es la derivada. Ahora iguálala a cero.']); } } return o.push([1, 'Correcta: es la misma expresión, escrita de otra forma.']); }
      if (P.tipo === 'opt') {
        if (q.n === 'esp2') { aviso = true; return o.push([5, `Es solución de ${dH(P.obj, V[0] || P.libre[0])} = 0, pero no sirve: ${P.fuera}`]); }
        if (!des) return o.push([1, 'Correcta.']);
        if (k2) { if (ev.length || q.n === 'esp') { et.add('just'); return o.push([8, `Correcta. Como es ${P.sen === 'min' ? 'positiva, el punto crítico es un mínimo' : 'negativa, el punto crítico es un máximo'}.`]); } return o.push([7, 'Correcta: es la segunda derivada. Evalúala en el punto crítico y mira su signo.']); }
        if (k1.length) { if (q.n === 'esp') return o.push([5, 'Correcta: en el punto óptimo la derivada vale cero.']); et.add('der'); if (k1.some((d) => d.s === P.obj)) ['restr', 'obj', 'una'].forEach((e) => et.add(e)); return o.push([7, Z.pend ? 'Bien planteada. Falta derivar lo que quedó indicado.' : k1.some((d) => d.s === P.obj) ? 'Correcta: esa es la derivada. Ahora iguálala a cero.' : 'Correcta.']); }
        if (ev.length) return o.push([4, 'Correcta: el valor está bien calculado.']);
        if (q.n === 'gen') {
          if (ob && V.length === 1) { ['restr', 'obj', 'una'].forEach((e) => et.add(e)); S.forma = { v: V[0], a: x.a.t === 'c' && x.a.s === P.obj ? y.a : null }; return o.push([6, `Correcta: ${enH(P.obj)} quedó en función de una sola variable, ${enH(V[0])}. Ya puedes derivar.`]); }
          if (ob && V.length > 1) { et.add('obj'); return o.push([5, `Correcta: es la función que hay que ${P.sen === 'min' ? 'minimizar' : 'maximizar'}. Tiene ${V.length} variables: usa la restricción para dejar una sola.`]); }
          if (V.length > 1) { et.add('restr'); return o.push([5, x.a.t === 'c' && V.includes(x.a.s) ? `Correcta: despejaste ${enH(x.a.s)}. Reemplázala en la función objetivo.` : 'Correcta: es la restricción que une las variables.']); } return o.push([2, V.length ? 'Correcta.' : 'Correcta: es un dato del problema.']);
        }
        if (ob) return o.push([5, V.length ? 'Correcta, pero solo en el punto óptimo.' : `Correcta: es el valor ${P.sen === 'min' ? 'mínimo' : 'máximo'} de ${enH(P.obj)}.`]); if (sola) { et.add('crit'); return o.push([6, `Correcta: ese es el valor de ${enH(sola)} en el punto óptimo.${et.has('just') || S.et.has('just') ? '' : ` Falta comprobar que es un ${P.sen === 'min' ? 'mínimo' : 'máximo'}.`}`]); }
        return o.push([4, V.length > 1 ? 'Correcta, pero solo en el punto óptimo: ahí se cumple esa relación.' : `Correcta: equivale a igualar la derivada a cero. Sigue despejando ${enH(V[0])}.`]);
      }
      if (P.tipo === 'raz') {
        const pd = P.pide[0]; if (!des) return o.push([1, 'Correcta.']);
        if (der.length) {
          if (dsola && dsola.s === pd.s && q.n !== 'gen') { et.add('sust'); fin = true; return o.push([9, 'Correcta: esa es la rapidez que se pide. Escribe abajo la respuesta con sus unidades.']); }
          if (dsola && q.n === 'dat') return o.push([4, `Correcta: es el dato ${dH(dsola.s, 't')}, en las unidades del problema.`]); if (q.n === 'gen') { et.add('rel'); et.add('der'); return o.push([7, Z.pend ? 'Bien planteada. Falta derivar lo que quedó indicado.' : 'Correcta: la relación ya está derivada respecto al tiempo. Reemplaza los valores del instante.']); }
          if (q.n === 'dat') { ['rel', 'der', 'sust'].forEach((e) => et.add(e)); return o.push([7, 'Correcta: ya reemplazaste la rapidez conocida.']); } et.add('sust'); if (V.length === 0 && der.length === 1) et.add('der'); return o.push([6, `Correcta en el instante que se pide. Despeja ${dH(pd.s, 't')}.`]);
        }
        if (q.n === 'gen') { if (V.length > 1) { et.add('rel'); return o.push([5, V.length > 2 ? (P.libre.length > 1 ? `Correcta. Las ${V.length === 3 ? 'tres' : V.length} cantidades cambian con el tiempo: deriva todas.` : `Correcta. Tiene ${V.length} cantidades que cambian: ${P.reduce || 'busca otra relación para dejar solo dos.'}`) : P.reduce && !V.some((k) => k in W.dato) ? 'Correcta. Reemplázala en la otra relación para que queden solo dos cantidades.' : 'Correcta: es una relación que vale en todo momento, así que se puede derivar.']); } return o.push([2, V.length ? 'Correcta.' : 'Correcta: es un dato del problema.']); }
        if (V.length > 1) { aviso = true; return o.push([5, 'Cuidado: esa igualdad solo vale en el instante pedido. No la derives, porque tratarías como fija una cantidad que cambia.']); } return o.push([3, 'Correcto: es el valor en ese instante.']);
      }
      const pd = P.pide[0]; if (!des) return o.push([1, 'Correcta.']);
      if (der.length) { et.add('mod'); if (pd.d) et.add('der'); if (pd.d && dsola && dsola.s === pd.s) { fin = true; return o.push([9, 'Correcta: esa es la rapidez que se pide. Escribe abajo la respuesta con sus unidades.']); } return o.push([7, Z.pend ? 'Bien planteada. Falta derivar lo que quedó indicado.' : 'Correcta: es la derivada del modelo.']); }
      if (ev.length) { et.add(pd.d && ev.some((e) => e.k) ? 'der' : 'cond'); if (pd.d && ev.some((e) => e.k === 1)) { et.add('mod'); fin = true; } return o.push([6, 'Correcta: el valor está bien calculado.']); }
      const T2 = ob ? [...V, P.obj] : V; if (q.n === 'gen') { if (T2.length > 1) { et.add('mod'); return o.push([6, 'Correcta: es el modelo del problema.']); } if (!T2.length && sola && !P.datos.includes(sola)) { et.add('cte'); return o.push([5, `Correcta: ese es el valor de ${enH(sola)}.`]); } if (!T2.length) return o.push([4, Ls.size > 1 || !sola ? 'Correcta: con el dato conocido solo falta despejar la constante.' : 'Correcta: es un dato del problema.']); return o.push([2, 'Correcta.']); }
      if (sola === pd.s && !pd.d) { if (!q.ult) return o.push([3, 'Correcta: es un dato del problema.']); et.add('cond'); fin = true; return o.push([9, 'Correcta: es el valor que se pide. Escribe abajo la respuesta con sus unidades.']); }
      if (q.ult && !sola) et.add('cond'); return o.push([4, sola ? 'Correcta: es un valor del problema.' : q.ult ? `Correcta: es la condición que se pide. Despeja ${enH(pd.s)}.` : 'Correcta: es el modelo en el dato conocido.']);
    });
    o.sort((a, b) => b[0] - a[0]); const red = ns.some((q, i) => q.r === 'red' && Z.op[i] === '=') && !aisl && !ns.some((q) => q.r === 'si'); return { t: o[0][1] + (red && !fin && o[0][0] < 9 ? REDO : ''), et, fin, aviso };
  }

  // ------------------------------------------------------------ Qué error explica una línea incorrecta
  const seCumple = (W, Z, siempre) => { let g = false; for (let i = 0; i < Z.op.length; i++) { const q = nivel(W, Z, i); if (!q.n || (siempre && q.n === 'esp') || q.n === 'esp2') return null; if (!['num', 'iden'].includes(q.n)) g = true; } return g; };
  function diagnostica(S, Z, ns) {
    const { P, W } = S, i = ns.findIndex((q) => !q.n), q = ns[i], x = Z.l[i], y = Z.l[i + 1], des = ['=', '≈'].includes(Z.op[i]); if (q.r === 'nose') return NOTA('No pude comprobar esta línea. Revisa cómo está escrita.');
    if (q.cerca) return NOTA(q.cerca === 'casi' ? 'Casi: un decimal no está bien redondeado. Repite la cuenta con más cifras.' : 'El redondeo es demasiado grueso para comprobar esta línea. Deja la fracción o escribe más decimales.');
    if (q.cuenta) return MAL(des ? `Esa cuenta no da: el lado izquierdo vale ${N(q.mal.p, 5)} y el derecho ${N(q.mal.q, 5)}.` : 'Esa desigualdad no es cierta.');
    if (des && [[x, y], [y, x]].some(([a, b]) => a.a.t === 'c' && a.a.s[0] !== '@' && !letras(b.a).size) && estados(W).esp.some((st) => { pon(W, st, Z); const a = M.val(x.a, 0), b = M.val(y.a, 0); quita(W, Z); return Math.abs(a - b) <= 0.012 * Math.max(Math.abs(a), Math.abs(b)); })) return NOTA('Está muy cerca del valor correcto, pero redondeaste antes de tiempo. Repite la cuenta con más decimales.');
    const Ls = new Set([...letras(x.a), ...letras(y.a)]), der = Z.der.filter((d) => Ls.has(d.q)), V = [...Ls].filter((k) => k in P.sim && !W.cte(k)), dif = [...Z.L].filter((k) => /^[∂@]/.test(k) || (k in P.sim && !W.cte(k))).length;
    const enMundo = (j) => { const m = P.mut[j]; m.W = m.W || mundo(P, m); try { return seCumple(m.W, Z, dif > 1); } catch (e) { return null; } }, orden = P.mut.map((_, j) => j).sort((a, b) => (der.length ? (P.mut[b].cte ? 1 : 0) - (P.mut[a].cte ? 1 : 0) : 0) || a - b);
    for (const j of orden) if (S.mv[j] && S.mv[j] !== S.nl && enMundo(j)) return MAL(`Este paso está bien hecho, pero arrastra el error de la línea ${S.mv[j]}.`, { arr: true });
    // Derivada de una función de una variable: se busca el error de derivación
    const di = der.length === 1 && x.a.t === 'c' && x.a.s === der[0].q ? [der[0], y] : der.length === 1 && y.a.t === 'c' && y.a.s === der[0].q ? [der[0], x] : null;
    const alDerivar = () => { if (!di || di[0].w === 't' && P.tipo === 'raz' || V.length > 1) return null; const [d, l] = di, w = d.w, en = (a) => cambia(a, (z) => (z.t === 'c' && z.s === w ? X : z.t === 'c' && z.s in P.sim && W.cte(z.s) ? W.ast[z.s] : null)); let f = S.forma && S.forma.v === w && S.forma.a && d.s === P.obj ? S.forma.a : P.libre.includes(w) ? W.ast[d.s] : null; if (!f) return null; try { f = en(f); let g = f; for (let k = 1; k < d.k; k++) g = M.der(g); const m = U.queFalla(g, en(l.a), M.der(g)); return m ? m.replace(/<i>x<\/i>/g, enH(w)).replace(/ x(?=[\s.<,]|$)/g, ` ${enH(w)}`) : null; } catch (e) { return null; } };
    if (S.forma && di) { const m = alDerivar(); if (m) return MAL(m); }
    for (const j of orden) if (enMundo(j)) { S.mv[j] = S.nl; return MAL(P.mut[j].t); }
    if (!des) return MAL([...Z.der, ...Z.ev].some((d) => d.k === 2) ? 'El signo de la segunda derivada no es ese. Vuelve a evaluarla en el punto crítico.' : 'Esa desigualdad no se cumple en este problema.');
    // Falta el factor de la regla de la cadena respecto al tiempo
    if (P.tipo === 'raz') { const E = estados(W); for (const v of Object.keys(P.sim).filter((k) => !W.cte(k))) { const sts = E.gen.map((s) => { W.en(s.L); const t = W.tasas(Object.fromEntries(P.libre.map((k, j) => [k, j ? s.B[k] : 1]))); return P.libre.length === 1 && t[v] ? { L: s.L, B: { [P.libre[0]]: 1 / t[v] } } : P.libre.includes(v) ? { L: s.L, B: { ...s.B, [v]: 1 } } : null; }).filter(Boolean); const r = sts.length ? prueba(W, sts, Z, i) : { r: 'no' }; if (r.r === 'si' && !Z.der.some((d) => d.s === v && Ls.has(d.q))) return MAL(`Falta multiplicar por ${dH(v, 't')}: ${enH(v)} también cambia con el tiempo (regla de la cadena).`); } }
    const mD = alDerivar(); if (mD) return MAL(mD);
    // La derivada de lo que no cambia es cero
    if (P.tipo === 'raz' && der.length) for (const [a, b] of [[x, y], [y, x]]) if (![...letras(a.a)].some((k) => !(k in P.sim) || !W.cte(k)) && Math.abs(M.val(a.a, 0)) > 1e-9 && letras(b.a).size) { const r = prueba(W, estados(W).gen, { ...Z, l: [b, { ...a, a: M.n(0) }], op: ['='] }, 0); if (r.r === 'si') return MAL('La derivada de una constante es cero: ese lado de la igualdad debe quedar en 0.'); }
    const sola = x.a.t === 'c' && !letras(y.a).size ? x.a.s : null;
    if (sola && P.tipo === 'opt' && sola in P.sim && sola !== P.obj && !W.cte(sola)) { const v = M.val(y.a, 0), u = W.halla(sola, v); if (Number.isFinite(u) && P.libre[0] === sola) { W.en({ [sola]: u }); const g = M.val(W.cd(P.obj, sola, 1), 0); quita(W, Z); return MAL(`Ese valor no anula la derivada: con ${enH(sola)} = ${N(v, 4)}, ${dH(P.obj, sola)} vale ${N(g, 4)}. Resuelve otra vez la ecuación.`); } return MAL(`Ese valor de ${enH(sola)} no corresponde al punto óptimo. Reemplaza el valor de ${enH(P.libre[0])} en la restricción.`); }
    if (sola && /^∂/.test(sola) && P.tipo === 'raz') { const dt = Z.der.find((d) => d.q === sola); if (dt && dt.s in W.dato && dt.s !== P.pide[0].s) return MAL(`Ese no es el dato de ${dH(dt.s, 't')}. Revisa el valor, el signo y las unidades del enunciado.`); }
    if (sola && /^∂/.test(sola)) { const v = M.val(y.a, 0), Z2 = { ...Z, l: [{ ...x }, { ...y, a: M.n(-Math.round(v * 1e9), 1e9) }], op: ['='] }, r = nivel(W, Z2, 0); if (r.n) return MAL(`El número está bien, pero el signo no: ${P.signo || 'revisa si esa cantidad aumenta o disminuye.'}`); return MAL(S.pre && S.pre.e === 'ok' ? 'Ese resultado no sale de la línea anterior. Revisa la cuenta al despejar.' : 'Esa rapidez no es. Revisa los datos y las unidades que reemplazaste.'); }
    if (P.tipo !== 'raz' && x.a.t === 'c' && x.a.s === P.obj && V.length) { const w = V.find((k) => k !== P.obj) || P.libre[0]; let ig = 0; for (const st of estados(W).gen) { pon(W, st, Z); const a = W.d(P.obj, w, 1, st.B), b = M.val(y.a, 0); ig += Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a)) ? 1 : -99; } quita(W, Z); if (ig > 0) return MAL(`Eso no es ${enH(P.obj)}: es su derivada. A la izquierda va ${dH(P.obj, w)} o ${enH(P.obj)}′(${enH(w)}).`); }
    const e1 = q.mal; if (!e1) return MAL('Esa igualdad no se cumple en este problema.');
    if (S.pre && S.pre.e === 'ok' && V.length <= 1 && !der.length && P.tipo !== 'raz') return MAL('La línea anterior estaba bien, así que el error está en este paso. Revisa cómo pasaste los términos.');
    W.en(e1.st.L); const vs = Object.keys(P.sim).filter((k) => !W.cte(k) && Ls.has(k)).map((k) => `${enH(k)} = ${N(ENV[k], 4)}`); quita(W, Z);
    return MAL(`No se cumple en este problema.${vs.length ? ` Por ejemplo, cuando ${lista(vs)}, el lado izquierdo de tu línea da ${N(e1.p, 4)} y el derecho ${N(e1.q, 4)}.` : ''}`);
  }

  // ------------------------------------------------------------ Una línea completa
  const ETAPAS = {
    opt: [['restr', 'Restricción'], ['obj', 'Función objetivo'], ['una', 'Una sola variable'], ['der', 'Derivada'], ['crit', 'Punto crítico'], ['just', 'Máximo o mínimo'], ['resp', 'Respuesta con unidades']],
    raz: [['rel', 'Relación entre las cantidades'], ['der', 'Derivada respecto al tiempo'], ['sust', 'Valores del instante'], ['resp', 'Respuesta con unidades']],
    mod: [['mod', 'Modelo'], ['cte', 'Constantes'], ['cond', 'Condición que se pide'], ['resp', 'Respuesta con unidades']],
  };
  function linea(S, s) {
    S.nl++; const { P, W } = S, sal = [], frases = limpiaTexto(s).split(/\\(?:Rightarrow|implies|Longrightarrow|therefore|to|rightarrow)(?![a-zA-Z])/).filter((q) => q.trim());
    for (const f of frases) {
      const T = funde(R.trozos(f)); let gr = parte(T, ['\\lor', '\\land', ',', ';']).filter((g) => g.length); const pm = T.findIndex((k) => k === '\\pm' || k === '\\mp'); if (pm >= 0) gr = ['+', '-'].map((c) => T.map((k) => (k === '\\pm' || k === '\\mp' ? c : k)));
      if (gr.length > 1 && gr.slice(1).every((g) => g.every((k) => /^[-\d.]+$/.test(k)))) { const c = parte(gr[0], ['=', '\\approx']); gr = [gr[0], ...gr.slice(1).map((g) => [...c[0], '=', ...g])]; } // x = 2, 5
      const parc = [];
      for (const g of gr) {
        const Z = pieza(g, S); if (Z.l.length < 2) { if (Z.raro.length) return raras(S, Z.raro); parc.push(NOTA(`Escribe la igualdad completa, por ejemplo ${enH(P.obj || P.pide[0].s)} = …`)); continue; }
        if (Z.raro.length) { const c = Z.l[0].T; if (Z.l.length === 2 && c.length === 1 && Z.raro.length === 1 && Z.raro[0] === c[0] && /^[a-zA-Z]$/.test(c[0]) && !parecida(P, c[0])) { S.sim[c[0]] = Z.l[1].a; parc.push(NOTA(`Anotado: ${enH(c[0])} = ${letras(Z.l[1].a).size ? M.html(Z.l[1].a) : N(M.val(Z.l[1].a, 0), 6)}.`)); continue; } return raras(S, Z.raro); }
        const ns = Z.op.map((_, i) => nivel(W, Z, i)); if (ns.some((q) => !q.n)) { parc.push(diagnostica(S, Z, ns)); continue; } const r = significado(S, Z, ns); parc.push({ ...(r.aviso ? NOTA(r.t) : OK(r.t)), et: r.et, fin: r.fin, desc: ns.some((q) => q.n === 'esp2'), v: Z.l[0].a.t === 'c' ? Z.l[0].a.s : '' });
      }
      // Varias soluciones de una misma ecuación: basta que esté la que sirve y que las demás también anulen la derivada
      if (gr.length > 1 && parc.some((q) => q.desc) && parc.every((q) => (q.e === 'ok' || q.desc) && q.v && q.v === parc[0].v)) { const b = parc.find((q) => q.e === 'ok'); if (b) { sal.push({ ...b, t: `Correcta: son las soluciones de ${dH(P.obj, P.libre[0])} = 0. ${P.fuera ? `Solo sirve una: ${P.fuera}` : ''}` }); continue; } }
      if (pm >= 0 && parc.some((q) => q.e === 'ok') && parc.some((q) => q.e !== 'ok')) { sal.push(parc.find((q) => q.e === 'ok')); continue; } sal.push(...parc);
    }
    if (!sal.length) return NOTA('Escribe una igualdad.'); const mal = sal.find((q) => q.e === 'mal'); if (mal) return mal; sal.forEach((q) => q.e === 'ok' && (q.et || []).forEach((e) => S.et.add(e))); const b = sal.filter((q) => q.e === 'ok'); return b.length ? { ...b[b.length - 1], fin: b.some((q) => q.fin) } : sal[0];
  }
  const parecida = (P, k) => Object.keys(P.sim).find((s) => s.toLowerCase() === k.toLowerCase());
  const raras = (S, l) => { const { P } = S, k = l[0], par2 = parecida(P, k); if (['m', 's', 'L'].includes(k)) return NOTA('Escribe las ecuaciones sin unidades. Las unidades van en la respuesta final.'); if (k === 'd') return NOTA(`Escribe las derivadas como ${dH(P.obj || P.pide[0].s, P.tipo === 'raz' ? 't' : P.libre[0])} o con una prima, ${enH(P.obj || P.pide[0].s)}′.`); return NOTA(`En este problema no se usa la letra ${enH(k)}. ${par2 ? `¿Querías escribir ${enH(par2)}?` : `Las letras son ${lista(Object.keys(P.sim).filter((s) => !P.oculta.includes(s)).map((s) => enH(s)))}.`}`); };

  // ------------------------------------------------------------ Unidades y respuesta final
  const UN = { m: ['L', 1], cm: ['L', 0.01], mm: ['L', 0.001], km: ['L', 1000], 'm²': ['A', 1], 'cm²': ['A', 1e-4], ha: ['A', 1e4], 'm³': ['V', 1], L: ['V', 1e-3], 'cm³': ['V', 1e-6], 'mm³': ['V', 1e-9], 'm/s': ['v', 1], 'cm/s': ['v', 0.01], 'mm/s': ['v', 0.001], 'm/min': ['v', 1 / 60], 'cm/min': ['v', 0.01 / 60], 'm/h': ['v', 1 / 3600], 's': ['t', 1], min: ['t', 60], h: ['t', 3600], 'días': ['t', 86400], 'años': ['t', 31557600], 'm³/s': ['Q', 1], 'L/s': ['Q', 1e-3], 'm³/min': ['Q', 1 / 60], 'L/min': ['Q', 1e-3 / 60], 'm²/min': ['s', 1 / 60], 'm²/s': ['s', 1], 'm²/h': ['s', 1 / 3600], 'mg/L': ['c', 1], 'g/L': ['c', 1000], '°C': ['T', 1], '°C/min': ['u', 1], '°C/h': ['u', 1 / 60], 'miles de $': ['$', 1000], $: ['$', 1], 'usuarios': ['n', 1], 'rad': ['g', 1], '°': ['g', Math.PI / 180], 'kPa': ['p', 1], 'mm³/s': ['Q', 1e-9], 'm³/s²': ['a', 1], 'L/s²': ['a', 1e-3], 'm³/s por min': ['a', 1 / 60], 'm³/s por h': ['a', 1 / 3600], '1/h': ['k', 1 / 3600], 'veces': ['x', 1] };
  const OPC = { L: ['m', 'cm', 'mm', 'm²', 'm³'], A: ['m²', 'cm²', 'm', 'm³'], V: ['m³', 'L', 'cm³', 'm²'], v: ['m/s', 'cm/s', 'mm/s', 'm/min', 'cm/min', 'm'], t: ['h', 'min', 's', 'días', 'años'], Q: ['m³/s', 'L/s', 'm³/min', 'L/min', 'm³'], s: ['m²/s', 'm²/min', 'm²/h', 'm/min', 'm²'], c: ['mg/L', 'g/L'], u: ['°C/min', '°C/h', '°C'], $: ['miles de $', '$', 'usuarios'], g: ['rad', '°'], a: ['m³/s por h', 'm³/s por min', 'm³/s²', 'm³/s'], n: ['usuarios', '$'], x: ['veces'] };
  const RAZON = [['', 'Escoge la razón'], ['d1', 'La primera derivada vale cero'], ['pos', 'La segunda derivada es positiva en ese punto'], ['neg', 'La segunda derivada es negativa en ese punto'], ['menmas', 'La primera derivada pasa de negativa a positiva'], ['masmen', 'La primera derivada pasa de positiva a negativa']];
  /** Valor exacto de cada cantidad pedida, en su unidad base. */
  function pedidas(S) { const { P, W } = S, E = estados(W), st = E.esp[E.esp.length - 1]; return P.pide.map((p) => { W.en(st.L); const v = p.d ? W.d(p.s, p.w || (P.tipo === 'raz' ? 't' : P.libre[0]), 1, st.B) : ENV[p.s]; for (const s in W.ast) delete ENV[s]; return { ...p, v }; }); }
  function respuesta(S, r) {
    const { P } = S, o = {}; let bien = true;
    pedidas(S).forEach((p, i) => { const q = (r.v || [])[i] || {}, v = CALC.respuesta(q.t || ''); if (!v.length && !q.u) { o[i] = null; bien = false; return; } if (!v.length) { o[i] = { ok: false, t: 'Falta el número.' }; bien = false; return; } if (!q.u) { o[i] = { ok: false, t: 'Falta la unidad.' }; bien = false; return; } const a = UN[p.un], b = UN[q.u], dim = b && a[0] === b[0], bueno = (x, y, k = 0.015) => Math.abs(x - y) <= k * Math.abs(y) + 1e-9, enU = dim ? (p.v * a[1]) / b[1] : NaN;
      if (dim && v.some((x) => bueno(x, enU))) { o[i] = { ok: true, t: 'Correcta.' }; return; } bien = false; if (!dim) { o[i] = { ok: false, t: `Esa unidad no mide ${p.mag}.` }; return; } if (v.some((x) => bueno(-x, enU))) { o[i] = { ok: false, t: 'Revisa el signo.' }; return; }
      const otra = Object.keys(UN).find((k) => UN[k][0] === a[0] && OPC[a[0]].includes(k) && v.some((x) => bueno(x, (p.v * a[1]) / UN[k][1], 0.006))); o[i] = { ok: false, t: otra ? `El número corresponde a ${otra}, no a ${q.u}.` : 'Ese valor no es. Revisa las cuentas desde el último paso correcto.' }; });
    if (P.tipo === 'opt') { const c = r.c || '', z = r.z || '', si = P.sen === 'min' ? ['pos', 'menmas'] : ['neg', 'masmen']; if (!c && !z) { o.just = null; bien = false; } else if (c !== P.sen) { o.just = { ok: false, t: c ? `No es un ${c === 'min' ? 'mínimo' : 'máximo'}: el problema pide ${P.busca}.` : 'Escoge si es un máximo o un mínimo.' }; bien = false; } else if (si.includes(z)) o.just = { ok: true, t: 'Correcta: esa razón lo demuestra.' }; else { bien = false; o.just = { ok: false, t: z === 'd1' ? 'Eso solo dice que es un punto crítico; puede ser máximo, mínimo o ninguno. Falta mirar el signo.' : z ? `Con esa razón sería un ${P.sen === 'min' ? 'máximo' : 'mínimo'}. Revisa el signo.` : 'Falta la razón.' }; } if (o.just && o.just.ok) S.et.add('just'); }
    if (P.pide.every((_, i) => o[i] && o[i].ok)) S.et.add('resp'); return { o, bien };
  }

  // ------------------------------------------------------------ Armar un problema con unos datos
  function arma(id, d) {
    const B = S0.PROB[id], c = (f, v) => (typeof f === 'function' ? f(d) : f === undefined ? v : f), sim = c(B.sim), P = { ...B, d, sim, def: c(B.def), dato: c(B.dato, {}), esp: c(B.esp), pide: c(B.pide), dom: c(B.dom, [0, Infinity]), bus: c(B.bus, [0.01, 50]), oculta: c(B.oculta, []), datos: c(B.datos, []), fuera: c(B.fuera, ''), reduce: c(B.reduce, ''), signo: c(B.signo, ''), enun: c(B.enun), libre: [].concat(B.libre) };
    P.sim0 = Object.fromEntries(Object.keys(sim).map((s) => [s, letra(s)])); const r = c(B.ran); P.ran = Array.isArray(r) ? { [P.libre[0]]: r } : r; P.mut = [...c(B.mut, [])];
    const W = mundo(P); const dep = Object.keys(P.def).filter((s) => !W.cte(s) && s !== P.obj && (P.tipo === 'opt' ? letras(W.crudo[P.obj]).has(s) : P.tipo === 'raz' && Object.keys(P.def).some((q) => letras(W.crudo[q]).has(s)))); // errores que valen para todos
    if (P.tipo !== 'mod') dep.forEach((s) => P.mut.push({ cte: [s], t: P.tipo === 'opt' ? `Derivaste como si ${enH(s)} fuera constante, pero depende de ${enH(P.libre[0])}. Antes de derivar deja ${enH(P.obj)} con una sola variable.` : `Derivaste como si ${enH(s)} fuera constante, pero también cambia con el tiempo.` }));
    return { P, W, et: new Set(), mv: {}, nl: 0, k: 0, sim: { ...P.sim0 }, forma: null, pre: null, inicia() { this.et = new Set(); this.mv = {}; this.nl = 0; this.k = 0; this.sim = { x: letra('x'), y: letra('y'), ...P.sim0 }; this.forma = null; this.pre = null; return this; } };
  }
  const memo = {};
  /** Prepara un problema; guarda el último para no rehacer sus mundos en cada tecla. */
  const prepara = (en) => { if (!S0.PROB[en.id]) falla('Ese problema ya no existe. Pide otro.'); const k = JSON.stringify([en.id, en.d]); if (memo.k !== k) { memo.k = k; memo.S = arma(en.id, en.d); } return { ...memo.S }.inicia(); };
  const etapas = (P) => P.et || ETAPAS[P.tipo];
  const tipo = (nom, t) => ({ nom, planteo: t, campos: [], prepara, linea(P_, S, pre, T, s) { S.pre = pre; const r = linea(S, s); return r; }, pistas: (S) => S.P.sol(S.P.d).map(([e, t2, x]) => `<b>${(etapas(S.P).find((q) => q[0] === e) || ['', ''])[1]}.</b> ${t2}${x ? ` $$${x}$$` : ''}`) });
  R.TIPOS.opt = tipo('Optimización', 'opt'); R.TIPOS.raz = tipo('Razones de cambio', 'raz'); R.TIPOS.mod = tipo('Modelos matemáticos', 'mod');
  /** Datos de un problema al azar de ese tipo y nivel. */
  const nuevo = (t, niv, z, no) => { let l = Object.entries(S0.PROB).filter(([, p]) => p.tipo === t && p.niv === niv).map(([k]) => k); if (l.length > 1) l = l.filter((k) => k !== no); if (!l.length) l = Object.entries(S0.PROB).filter(([, p]) => p.tipo === t).map(([k]) => k); const id = z.de(l); let d; for (let i = 0; i < 40; i++) { d = S0.PROB[id].azar(z); if (!Object.entries(d).some(([k, x]) => x === 1 || (k === 'D' && x === 2))) break; } return { id, d }; }; // con un dato igual a 1 no se distingue h² de h³
  Object.assign(S0, { arma, mundo, estados, pedidas, respuesta, etapas, nuevo, prepara, UN, OPC, RAZON, enH, dH });
})(typeof window !== 'undefined' ? window : globalThis);

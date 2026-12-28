/* Motor de cálculo: lee una función escrita, la evalúa, la deriva con reglas exactas y explica cada paso. Sin acceso a la página.
   Nodos: {t:'n',p,q} número racional · {t:'x'} · {t:'c',s} e o π · {t:'+',a} · {t:'*',a} · {t:'^',b,e} · {t:'f',n,a} función. Una división es un factor con exponente negativo. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), { util } = CALC.formato;
  // ------------------------------------------------------------ Nodos y simplificación
  const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const n = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } if (Number.isInteger(p) && Number.isInteger(q) && Math.abs(p) < 1e13 && q < 1e13) { const d = mcd(p, q); return { t: 'n', p: p / d, q: q / d }; } return { t: 'n', p: p / q, q: 1 }; };
  const X = { t: 'x' }, E = { t: 'c', s: 'e' }, PI = { t: 'c', s: 'π' }, UNO = n(1), CERO = n(0);
  const v = (a) => a.p / a.q, es = (a, k) => a.t === 'n' && v(a) === k, clave = (a) => JSON.stringify(a);
  const tieneX = (a) => a.t === 'x' || (a.a ? (Array.isArray(a.a) ? a.a.some(tieneX) : tieneX(a.a)) : a.t === '^' ? tieneX(a.b) || tieneX(a.e) : false);
  const nm = (a, b) => n(a.p * b.p, a.q * b.q), ns = (a, b) => n(a.p * b.q + b.p * a.q, a.q * b.q);
  function mas(...l) {
    const m = new Map(); let k = CERO;
    const pon = (a) => { if (a.t === '+') return a.a.forEach(pon); if (a.t === 'n') { k = ns(k, a); return; } let c = UNO, r = a; if (a.t === '*' && a.a[0].t === 'n') { c = a.a[0]; r = a.a.length === 2 ? a.a[1] : { t: '*', a: a.a.slice(1) }; } const q = clave(r), z = m.get(q); m.set(q, { c: z ? ns(z.c, c) : c, r }); };
    l.forEach(pon); const o = [...m.values()].filter((z) => z.c.p !== 0).map((z) => por(z.c, z.r)); if (k.p !== 0) o.push(k);
    return o.length === 0 ? CERO : o.length === 1 ? o[0] : { t: '+', a: o };
  }
  function por(...l) {
    const m = new Map(); let k = UNO;
    const pon = (a) => { if (a.t === '*') return a.a.forEach(pon); if (a.t === 'n') { k = nm(k, a); return; } const [b, e] = a.t === '^' ? [a.b, a.e] : [a, UNO], q = clave(b), z = m.get(q); m.set(q, { b, e: z ? mas(z.e, e) : e }); };
    l.forEach(pon); if (k.p === 0) return CERO;
    const o = []; for (const z of m.values()) { const p = pot(z.b, z.e); if (p.t === 'n') k = nm(k, p); else if (p.t === '*') p.a.forEach((f) => (f.t === 'n' ? (k = nm(k, f)) : o.push(f))); else o.push(p); }
    if (!o.length) return k; if (!es(k, 1)) o.unshift(k); return o.length === 1 ? o[0] : { t: '*', a: o };
  }
  function pot(b, e) {
    if (es(e, 0)) return UNO; if (es(e, 1) || es(b, 1)) return b;
    const ent = e.t === 'n' && e.q === 1;
    if (b.t === 'n' && ent && b.p !== 0 && Math.abs(e.p) <= 12) return e.p > 0 ? n(b.p ** e.p, b.q ** e.p) : n(b.q ** -e.p, b.p ** -e.p);
    if (b.t === 'n' && e.t === 'n' && b.p > 0) { const r = (z) => { const y = Math.round(z ** (1 / e.q)); return y ** e.q === z ? y : 0; }, a = r(b.p), d = r(b.q); if (a && d) return pot(n(a, d), n(e.p)); }
    if (ent && b.t === '^') return pot(b.b, por(b.e, e));
    if (ent && b.t === '*') return por(...b.a.map((f) => pot(f, e)));
    return { t: '^', b, e };
  }
  const neg = (a) => por(n(-1), a), entre = (a, b) => por(a, pot(b, n(-1)));
  function fn(k, a) {
    if (k === 'exp') return pot(E, a); if (k === '√') return pot(a, n(1, 2)); if (k === '∛') return pot(a, n(1, 3));
    if (k === 'ln') { if (es(a, 1)) return CERO; if (a.t === 'c' && a.s === 'e') return UNO; if (a.t === '^' && a.b.t === 'c' && a.b.s === 'e') return a.e; }
    if (es(a, 0) && ['sen', 'tan', 'arcsen', 'arctan'].includes(k)) return CERO; if (es(a, 0) && (k === 'cos' || k === 'sec')) return UNO;
    return { t: 'f', n: k, a };
  }
  // ------------------------------------------------------------ Lectura de lo que escribe la persona
  const NOMBRES = { arcsen: 'arcsen', arcsin: 'arcsen', asin: 'arcsen', arccos: 'arccos', acos: 'arccos', arctan: 'arctan', atan: 'arctan', sen: 'sen', sin: 'sen', cos: 'cos', tan: 'tan', tg: 'tan', sec: 'sec', csc: 'csc', cot: 'cot', ln: 'ln', log: 'log', exp: 'exp', raiz: '√', sqrt: '√', '√': '√', cbrt: '∛', '∛': '∛', abs: 'abs' };
  const PIEZA = new RegExp(`^(?:(\\d+\\.?\\d*|\\.\\d+)|(${Object.keys(NOMBRES).join('|')})|(pi|π|e|x)|([-+*/^()|]))`, 'i');
  function leer(txt) {
    let s = String(txt).slice(0, 200).trim().replace(/^\s*(f\s*\(\s*x\s*\)|y)\s*=/i, '').replace(/(\d),(\d)/g, '$1.$2').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷|:/g, '/').replace(/\[|\{/g, '(').replace(/\]|\}/g, ')').replace(/raíz/gi, 'raiz').replace(/\*\*/g, '^')
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, (m) => `^(${[...m].map((c) => (c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))).join('')})`);
    const T = []; s = s.replace(/\s+/g, '');
    if (!s) throw new Error('Escribe una función de x, por ejemplo x^2*sen(x).');
    while (s) { const m = s.match(PIEZA); if (!m) throw new Error(/^[a-z]/i.test(s) ? `No reconozco «${s.slice(0, 6)}». Usa x como variable y funciones como sen, cos, tan, ln, e^ y raiz.` : `No esperaba el símbolo «${s[0]}».`); T.push(m[1] ? { k: 'n', v: m[1] } : m[2] ? { k: 'f', v: NOMBRES[m[2].toLowerCase()] } : m[3] ? { k: 'v', v: m[3].toLowerCase() } : { k: m[4] }); s = s.slice(m[0].length); }
    let i = 0, enAbs = 0; const ve = () => (T[i] || {}).k, come = (k) => { if (ve() !== k) throw new Error(k === ')' ? 'Falta cerrar un paréntesis.' : k === '|' ? 'Falta cerrar el valor absoluto con |.' : 'La función está incompleta.'); i++; };
    const suma = () => { let a = term(); while (ve() === '+' || ve() === '-') { const o = T[i++].k, b = term(); a = mas(a, o === '-' ? neg(b) : b); } return a; };
    const term = () => { let a = signo(); for (;;) { const k = ve(); if (k === '*') { i++; a = por(a, signo()); } else if (k === '/') { i++; const b = signo(); if (es(b, 0)) throw new Error('Hay una división entre cero.'); a = entre(a, b); } else if (k === 'n' || k === 'f' || k === 'v' || k === '(' || (k === '|' && !enAbs)) a = por(a, pote()); else return a; } };
    const signo = () => { if (ve() === '-') { i++; return neg(signo()); } if (ve() === '+') { i++; return signo(); } return pote(); };
    const pote = () => { const b = atomo(); if (ve() === '^') { i++; return pot(b, signo()); } return b; };
    const atomo = () => {
      const t = T[i++]; if (!t) throw new Error('La función está incompleta.');
      if (t.k === 'n') { const d = (t.v.split('.')[1] || '').length; return n(Math.round(Number(t.v) * 10 ** d), 10 ** d); }
      if (t.k === 'v') return t.v === 'x' ? X : t.v === 'e' ? E : PI;
      if (t.k === '(') { const g = enAbs; enAbs = 0; const a = suma(); come(')'); enAbs = g; return a; }
      if (t.k === '|') { enAbs++; const a = suma(); enAbs--; come('|'); return fn('abs', a); }
      if (t.k === 'f') { let e = null; if (ve() === '^') { i++; e = atomo(); } const a = ve() === '(' ? atomo() : pote(), r = fn(t.v, a); return e ? pot(r, e) : r; }
      throw new Error('La función está incompleta o le sobra un signo.');
    };
    const r = suma(); if (i < T.length) throw new Error(T[i].k === ')' ? 'Sobra un paréntesis que cierra.' : 'Revisa cómo está escrita la función.'); return r;
  }
  // ------------------------------------------------------------ Evaluación
  const F1 = { sen: Math.sin, cos: Math.cos, tan: Math.tan, sec: (z) => 1 / Math.cos(z), csc: (z) => 1 / Math.sin(z), cot: (z) => 1 / Math.tan(z), arcsen: Math.asin, arccos: Math.acos, arctan: Math.atan, ln: (z) => (z > 0 ? Math.log(z) : NaN), log: (z) => (z > 0 ? Math.log10(z) : NaN), abs: Math.abs };
  const ENV = {}; // valores de otras letras (y, y′, parámetros); los pone el revisor
  function val(a, x) {
    switch (a.t) {
      case 'n': return v(a); case 'x': return x; case 'c': return a.s === 'e' ? Math.E : a.s === 'π' ? Math.PI : a.s in ENV ? ENV[a.s] : NaN;
      case '+': return a.a.reduce((s, b) => s + val(b, x), 0); case '*': return a.a.reduce((s, b) => s * val(b, x), 1);
      case 'f': return F1[a.n](val(a.a, x));
      default: { const b = val(a.b, x), e = val(a.e, x); if (b < 0 && a.e.t === 'n' && a.e.q % 2 === 1 && a.e.q > 1) return (a.e.p % 2 ? -1 : 1) * Math.pow(-b, e); return Math.pow(b, e); }
    }
  }
  // ------------------------------------------------------------ Polinomios: para dejar limpios los numeradores
  function poli(a) {
    if (a.t === 'n') return [a]; if (a.t === 'x') return [CERO, UNO];
    const M = (p, q) => { const r = Array(p.length + q.length - 1).fill(CERO); p.forEach((c, i) => q.forEach((d, j) => { r[i + j] = ns(r[i + j], nm(c, d)); })); return r; };
    if (a.t === '+') { const l = a.a.map(poli); if (l.some((z) => !z)) return null; const r = Array(Math.max(...l.map((z) => z.length))).fill(CERO); l.forEach((z) => z.forEach((c, i) => { r[i] = ns(r[i], c); })); return r; }
    if (a.t === '*') { const l = a.a.map(poli); return l.some((z) => !z) ? null : l.reduce(M); }
    if (a.t === '^' && a.e.t === 'n' && a.e.q === 1 && a.e.p > 0 && a.e.p <= 6) { const b = poli(a.b); if (!b) return null; let r = b; for (let i = 1; i < a.e.p; i++) r = M(r, b); return r.length > 10 ? null : r; }
    return null;
  }
  const limpia = (a) => { const p = a.t === '+' || a.t === '*' ? poli(a) : null; return p ? mas(...p.map((c, i) => por(c, pot(X, n(i)))).reverse()) : a; };
  const partes = (a) => { const f = a.t === '*' ? a.a : [a], N = [], D = []; f.forEach((z) => { if (z.t === '^' && z.e.t === 'n' && z.e.p < 0) D.push(pot(z.b, n(-z.e.p, z.e.q))); else N.push(z); }); return [N.length ? por(...N) : UNO, D.length ? por(...D) : null]; };
  // ------------------------------------------------------------ Derivada
  const TAB = {
    sen: (u) => fn('cos', u), cos: (u) => neg(fn('sen', u)), tan: (u) => pot(fn('sec', u), n(2)), sec: (u) => por(fn('sec', u), fn('tan', u)), csc: (u) => por(n(-1), fn('csc', u), fn('cot', u)), cot: (u) => neg(pot(fn('csc', u), n(2))),
    arcsen: (u) => pot(mas(UNO, neg(pot(u, n(2)))), n(-1, 2)), arccos: (u) => neg(pot(mas(UNO, neg(pot(u, n(2)))), n(-1, 2))), arctan: (u) => pot(mas(pot(u, n(2)), UNO), n(-1)), ln: (u) => pot(u, n(-1)), log: (u) => pot(por(u, fn('ln', n(10))), n(-1)), abs: (u) => entre(fn('abs', u), u),
  };
  function der(a) {
    if (!tieneX(a)) return CERO;
    switch (a.t) {
      case 'x': return UNO;
      case '+': return mas(...a.a.map(der));
      case 'f': return por(der(a.a), TAB[a.n](a.a));
      case '^': return !tieneX(a.e) ? por(a.e, pot(a.b, mas(a.e, n(-1))), der(a.b)) : !tieneX(a.b) ? por(der(a.e), a, fn('ln', a.b)) : por(a, mas(por(der(a.e), fn('ln', a.b)), por(a.e, der(a.b), pot(a.b, n(-1)))));
      default: {
        const c = a.a.filter((z) => !tieneX(z)), f = a.a.filter(tieneX); if (c.length) return por(...c, der(por(...f)));
        const [N, D] = partes(a); if (D && tieneX(N) && tieneX(D)) { const [b, k] = D.t === '^' && D.e.t === 'n' ? [D.b, D.e] : [D, UNO]; return por(limpia(mas(por(der(N), b), neg(por(k, N, der(b))))), pot(b, neg(mas(k, UNO)))); } // N·b⁻ᵏ: así no quedan factores repetidos
        return mas(...f.map((z, i) => por(der(z), ...f.filter((_, j) => j !== i))));
      }
    }
  }
  // ------------------------------------------------------------ Escritura en HTML
  const nh = (a) => (a.q === 1 ? util(a.p, 6) : a.q > 999 ? util(v(a), 5) : null), frac = (a, b) => `<span class="frac"><span data-n>${a}</span><span data-d>${b}</span></span>`;
  /** Paréntesis altos, para encerrar fracciones. */
  const pg = (x) => `<span class="jun"><span class="pg">(</span>${x}<span class="pg">)</span></span>`;
  /** html(nodo): fórmula lista para mostrar. */
  function html(a, niv = 0) { // niv: 0 suelto, 1 factor de un producto, 2 base de una potencia
    const pr = (s, si) => (si ? `(${s})` : s);
    switch (a.t) {
      case 'n': { const s = nh(a) || (a.p < 0 ? '−' : '') + frac(Math.abs(a.p), a.q); return pr(s, (niv === 2 && (a.p < 0 || a.q !== 1)) || (niv === 1 && a.p < 0)); }
      case 'x': return '<i>x</i>'; case 'c': return a.s === 'π' ? 'π' : a.s === '∞' ? '∞' : `<i>${a.s}</i>`;
      case '+': { const ng = (z) => (z.t === 'n' ? z.p < 0 : z.t === '*' && z.a[0].t === 'n' && z.a[0].p < 0), i0 = ng(a.a[0]) ? a.a.findIndex((z) => !ng(z)) : 0, l = i0 > 0 ? [a.a[i0], ...a.a.filter((_, i) => i !== i0)] : a.a; return pr(l.map((z, i) => { const g = ng(z); return i ? (g ? ` − ${html(neg(z), neg(z).t === '+' ? 1 : 0)}` : ` + ${html(z)}`) : html(z); }).join(''), niv > 0); }
      case 'f': return a.n === 'abs' ? `|${html(a.a)}|` : `${a.n}(${html(a.a)})`;
      case '^': {
        if (a.e.t === 'n' && a.e.p < 0) return pr(frac(1, html(pot(a.b, n(-a.e.p, a.e.q)))), niv === 2);
        if (a.e.t === 'n' && a.e.p === 1 && a.e.q === 2) return a.b.t === 'x' ? '√<i>x</i>' : `√(${html(a.b)})`; if (a.e.t === 'n' && a.e.p === 1 && a.e.q === 3) return `∛(${html(a.b)})`;
        const e = a.e.t === 'n' && a.e.q !== 1 ? `${a.e.p}/${a.e.q}` : html(a.e); if (a.b.t === 'f' && a.b.n !== 'abs' && a.e.t === 'n') return `${a.b.n}<sup>${e}</sup>(${html(a.b.a)})`; return `${html(a.b, 2)}<sup>${e}</sup>`;
      }
      default: {
        let c = a.a[0].t === 'n' ? a.a[0] : UNO; const r = a.a.filter((z) => z.t !== 'n'), s = c.p < 0 ? '−' : ''; c = n(Math.abs(c.p), c.q); const [N, D] = partes(por(...r)), gr = (z) => (z.t === '*' ? z.a : [z]);
        const prod = (k, z) => { const l = es(z, 1) ? [] : gr(z).filter((y) => y.t !== 'n').sort((y, w) => peso(y) - peso(w)); let o = k === 1 && l.length ? '' : util(k, 6); l.forEach((y, i) => { const h = html(y, l.length > 1 || k !== 1 ? 1 : 0); o += (i || (k !== 1 && /^(\d|<span)/.test(h)) ? '·' : k !== 1 && y.t === 'f' ? ' ' : '') + h; }); return o; };
        const dec = c.q > 999, k1 = dec ? v(c) : c.p, k2 = dec ? 1 : c.q; if (D || k2 !== 1) return pr(s + frac(prod(k1, N), prod(k2, D || UNO)), niv === 2 || (niv && s)); return pr(s + prod(k1, N), niv === 2 || (niv && s));
      }
    }
  }
  const peso = (z) => (z.t === 'c' ? 0 : z.t === 'x' || (z.t === '^' && z.b.t === 'x') ? 1 : z.t === '+' || (z.t === '^' && z.b.t === '+') ? 2 : z.t === '^' && z.b.t === 'c' ? 3 : 4);
  // ------------------------------------------------------------ Explicación paso a paso
  const FT = { sen: ['sen <i>u</i>', 'cos <i>u</i>'], cos: ['cos <i>u</i>', '−sen <i>u</i>'], tan: ['tan <i>u</i>', 'sec² <i>u</i>'], sec: ['sec <i>u</i>', 'sec <i>u</i>·tan <i>u</i>'], csc: ['csc <i>u</i>', '−csc <i>u</i>·cot <i>u</i>'], cot: ['cot <i>u</i>', '−csc² <i>u</i>'], arcsen: ['arcsen <i>u</i>', frac(1, '√(1 − <i>u</i>²)')], arccos: ['arccos <i>u</i>', '−' + frac(1, '√(1 − <i>u</i>²)')], arctan: ['arctan <i>u</i>', frac(1, '1 + <i>u</i>²')], ln: ['ln <i>u</i>', frac(1, '<i>u</i>')], log: ['log <i>u</i>', frac(1, '<i>u</i>·ln 10')], abs: ['|<i>u</i>|', frac('|<i>u</i>|', '<i>u</i>')] };
  function pasos(a) {
    const L = [], visto = new Set();
    const pon = (t, f, z) => { const s = `[${html(z)}]′ = <b>${html(der(z))}</b>`; if (!visto.has(s)) { visto.add(s); L.push({ t, f, s }); } };
    const va = (z) => {
      if (!tieneX(z) || z.t === 'x') return;
      if (z.t === '+') { pon('Regla de la suma', '(<i>u</i> + <i>w</i>)′ = <i>u</i>′ + <i>w</i>′', z); z.a.forEach(va); return; }
      if (z.t === 'f') { const c = z.a.t !== 'x', [p, q] = FT[z.n]; pon(c ? `Regla de la cadena con ${z.n === 'abs' ? 'el valor absoluto' : z.n}` : `Derivada de ${z.n === 'abs' ? 'valor absoluto' : z.n}`, `(${p})′ = ${q}·<i>u</i>′`, z); if (c) va(z.a); return; }
      if (z.t === '^') {
        if (!tieneX(z.e)) { const c = z.b.t !== 'x'; pon(c ? 'Cadena con la regla de la potencia' : 'Regla de la potencia', c ? '(<i>u</i><sup><i>n</i></sup>)′ = <i>n</i>·<i>u</i><sup><i>n</i>−1</sup>·<i>u</i>′' : '(<i>x</i><sup><i>n</i></sup>)′ = <i>n</i>·<i>x</i><sup><i>n</i>−1</sup>', z); if (c) va(z.b); }
        else if (!tieneX(z.b)) { const e = z.b.t === 'c' && z.b.s === 'e'; pon('Derivada de la exponencial', e ? '(<i>e</i><sup><i>u</i></sup>)′ = <i>e</i><sup><i>u</i></sup>·<i>u</i>′' : '(<i>a</i><sup><i>u</i></sup>)′ = <i>a</i><sup><i>u</i></sup>·ln <i>a</i>·<i>u</i>′', z); va(z.e); }
        else { pon('Derivación logarítmica', '(<i>u</i><sup><i>w</i></sup>)′ = <i>u</i><sup><i>w</i></sup>·(<i>w</i>·ln <i>u</i>)′', z); va(por(z.e, fn('ln', z.b))); } return;
      }
      const f = z.a.filter(tieneX), r = por(...f); if (f.length < z.a.length) { if (r.t !== 'x' && !(r.t === '^' && r.b.t === 'x')) pon('Constante que multiplica', '(<i>c</i>·<i>u</i>)′ = <i>c</i>·<i>u</i>′', z); else { pon('Regla de la potencia', '(<i>c</i>·<i>x</i><sup><i>n</i></sup>)′ = <i>c</i>·<i>n</i>·<i>x</i><sup><i>n</i>−1</sup>', z); return; } va(r); return; }
      const [N, D] = partes(z); if (D && tieneX(N)) { pon('Regla del cociente', `(${frac('<i>u</i>', '<i>w</i>')})′ = ${frac('<i>u</i>′·<i>w</i> − <i>u</i>·<i>w</i>′', '<i>w</i>²')}`, z); va(N); va(D); return; }
      pon('Regla del producto', '(<i>u</i>·<i>w</i>)′ = <i>u</i>′·<i>w</i> + <i>u</i>·<i>w</i>′', z); f.forEach(va);
    };
    va(a); return L;
  }
  // ------------------------------------------------------------ Ayudas numéricas para los módulos
  /** Puntos de una curva; en cada corte (salto o asíntota) se interrumpe con un null. */
  function muestra(f, a, b, N = 180, cortes = []) {
    const o = [], c = cortes.filter((z) => z > a && z < b).sort((p, q) => p - q), lim = [a, ...c, b], ep = (b - a) * 1e-6;
    for (let k = 0; k < lim.length - 1; k++) { const p = lim[k] + (k ? ep : 0), q = lim[k + 1] - (k < lim.length - 2 ? ep : 0), M = Math.max(12, Math.round((N * (q - p)) / (b - a))); if (k) o.push([lim[k], null]); for (let i = 0; i <= M; i++) { const x = p + ((q - p) * i) / M, y = f(x); o.push([x, Number.isFinite(y) ? y : null]); } }
    return o;
  }
  /** Ventana vertical que deja ver la curva sin que una asíntota la aplaste. */
  function ventana(pts, extra = [], tope = 12) {
    const y = pts.map((p) => p[1]).filter((z) => z !== null).sort((a, b) => a - b), e = extra.filter(Number.isFinite); if (!y.length) return [-1, 1];
    let a = y[Math.floor(y.length * 0.02)], b = y[Math.ceil((y.length - 1) * 0.98)]; const m = y[Math.floor(y.length / 2)]; a = Math.max(a, m - tope); b = Math.min(b, m + tope); a = Math.min(a, 0, ...e); b = Math.max(b, 0, ...e); const d = (b - a || 1) * 0.12; return [a - d, b + d];
  }
  const N = (x, c = 4) => util(Math.abs(x) < 1e-9 ? 0 : x, c), par = (x, c) => (x < 0 && Math.abs(x) >= 1e-9 ? `(${N(x, c)})` : N(x, c));
  /** « + 3» o « − 3», para armar expresiones. */
  const sg = (x, c) => (x < 0 ? ` − ${N(-x, c)}` : ` + ${N(x, c)}`);
  const recta = (m, b) => { const a = Math.abs(m) < 1e-9 ? '' : `${Math.abs(m - 1) < 1e-9 ? '' : Math.abs(m + 1) < 1e-9 ? '−' : N(m)}<i>x</i>`; return a ? a + (Math.abs(b) < 1e-9 ? '' : sg(b)) : N(b); };
  CALC.motor = { ENV, TAB, poli, limpia, partes, n, X, E, PI, divide: entre, por, mas, pot, fn, leer, val, der, html, pasos, muestra, ventana, N, par, sg, recta, frac, pg };
})(typeof window !== 'undefined' ? window : globalThis);

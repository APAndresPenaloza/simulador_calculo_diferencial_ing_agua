/* Cuaderno: la persona escribe su procedimiento con un editor de ecuaciones (MathLive) y cada línea se revisa con js/revisor.js. */
(function (G) {
  'use strict';
  const CALC = G.CALC, R = CALC.revisor, { motor: M, formato: F } = CALC, { esc, rico } = F, t = (s) => R.tex(M.leer(s));
  // ------------------------------------------------------------ Ejercicios
  const EJ = {
    derivar: {
      bas: (z) => { const a = z.ent(2, 6), b = z.ent(1, 9), k = z.ent(2, 5); return { f: z.de([`${a}x^3-${b}x^2+${k}x-${b}`, `x^${k}+${a}/x`, `${a}*raiz(x)-${b}x`, `${a}*sen(x)+${b}*cos(x)`, `${a}*e^x-${b}*ln(x)`]) }; },
      int: (z) => { const a = z.ent(2, 5), b = z.ent(1, 6), k = z.ent(2, 5); return { f: z.de([`x^${k}*sen(x)`, `(${a}x-${b})^${k + 1}`, `(x^2+${b})/(x+${a})`, `x*e^(${a}x)`, `ln(x^2+${b})`, `raiz(x^2+${b})`, `sen(${a}x)*x`, `cos(x^${k})`]) }; },
      av: (z) => { const a = z.ent(2, 5), b = z.ent(1, 5); return z.de([{ f: `x^2*e^(-${a}x)*sen(x)` }, { f: `ln((x^2+${b})/(x+${a}))` }, { f: `sen(${a}x)^3` }, { f: `raiz(x)/(x^2+${b})` }, { f: `e^(sen(${a}x))` }, { f: 'x^x' }, { f: `arctan(${a}x)/x` }, { f: `x*ln(${a}x)`, orden: 2 }, { f: `(x^2+${b})*raiz(${a}x+1)` }]); },
    },
    limite: {
      bas: (z) => { const a = z.ent(2, 7), b = z.ent(1, 6); return z.de([{ f: `(x^2-${a * a})/(x-${a})`, c: String(a) }, { f: `(x^2+${a - b < 0 ? `(${a - b})` : a - b}x-${a * b})/(x-${b})`, c: String(b) }, { f: `(${a}x^2-${b})/(x^2+${b}x)`, c: '\\infty' }, { f: `(${a}x+${b})/(x^2+1)`, c: '\\infty' }]); },
      int: (z) => { const a = z.ent(2, 6), k = z.ent(2, 6); return z.de([{ f: `(raiz(x+${a * a})-${a})/x`, c: '0' }, { f: `sen(${k}x)/(${a}x)`, c: '0' }, { f: `(1-cos(${k}x))/x^2`, c: '0' }, { f: `(x^3-${a ** 3})/(x-${a})`, c: String(a) }, { f: `(e^(${k}x)-1)/x`, c: '0' }]); },
      av: (z) => { const k = z.ent(2, 5); return z.de([{ f: `raiz(x^2+${2 * k}x)-x`, c: '\\infty' }, { f: '(x-sen(x))/x^3', c: '0' }, { f: `(1+${k}/x)^x`, c: '\\infty' }, { f: '1/ln(x)-1/(x-1)', c: '1' }, { f: `(tan(${k}x)-${k}x)/x^3`, c: '0' }, { f: 'x*ln(x)', c: '0' }]); },
    },
    ecuacion: {
      bas: (z) => { const a = z.ent(1, 6), b = z.ent(1, 6); return { eq: [`x^2${a - b === 0 ? '' : a > b ? `+${a - b}x` : `-${b - a}x`}`, String(a * b)] }; },
      int: (z) => { const a = z.ent(2, 5), b = z.ent(1, 4); return { eq: z.de([[`x^3`, `${a * a}x`], [`${3 * a}x^2-${6 * a * b}x`, '0'], [`1/x+1/(x+${a})`, '1'], [`raiz(x+${b * b + b})`, 'x']]) }; },
      av: (z) => { const a = z.ent(2, 4); return { eq: z.de([[`(${a}x-x^2)*e^(-x)`, '0'], [`x^4-${a * a + 1}x^2+${a * a}`, '0'], [`2x*ln(x)+x`, '0'], [`(x^2-2x-${a * a - 1})/(x-1)^2`, '0']]) }; },
    },
    estudio: {
      bas: (z) => { const a = z.ent(1, 4), b = z.ent(1, 6); return { f: z.de([`x^2-${2 * a}x+${b}`, `x^3-${3 * a * a}x`]) }; },
      int: (z) => { const a = z.ent(1, 3), b = z.ent(1, 5); return { f: z.de([`x^3-${3 * a}x^2+${b}`, `x^4-${2 * a * a}x^2`, `x+${a * a}/x`]) }; },
      av: (z) => { const a = z.ent(1, 3); return { f: z.de([`x^2*e^(-x)`, `ln(x)/x`, `x/(x^2+${a * a})`, `(x^2+${a * a + 2 * a})/(x-1)`, `x*e^(-x^2/2)`]) }; },
    },
    implicita: {
      bas: (z) => { const r = z.ent(3, 7); return { eq: z.de([['x^2+y^2', `${r * r}`], ['x*y', `${r}`], ['y^2', `${4 * r}x`]]) }; },
      int: (z) => { const a = z.ent(2, 4), b = z.ent(5, 9); return { eq: z.de([['x^2+x*y+y^2', `${b}`], [`x^2/${a * a}+y^2/${b}`, '1'], [`y^3+${a}y`, 'x^2'], ['x^2*y+y', `${b}`]]) }; },
      av: (z) => { const a = z.ent(2, 4); return { eq: z.de([['x^3+y^3', `${3 * a}x*y`], [`x^2*y^3+y`, `x+${a}`], [`e^y+x*y`, `${a + 2}`], ['sen(y)+x^2', 'y']]) }; },
    },
    igual: {
      bas: (z) => { const a = z.ent(2, 6); return { f: z.de([`(x+${a})^2`, `(x-${a})(x+${a})`, `${a}(x-2)-3(x+1)`]) }; },
      int: (z) => { const a = z.ent(2, 6); return { f: z.de([`(x^2-${a * a})/(x-${a})`, `1/x+1/(x+${a})`, `(x+${a})^3`]) }; },
      av: (z) => { const a = z.ent(2, 5); return { f: z.de([`(sen(x)+cos(x))^2`, `(raiz(x+${a})-raiz(${a}))/x`, `ln(x^2*e^(${a}x))`]) }; },
    },
  };
  const lt = (s) => (/y/.test(s) ? txt(s) : t(s));
  /** Texto sencillo con y a LaTeX, solo para los enunciados de arriba. */
  const txt = (s) => s.replace(/e\^y/g, 'e^{y}').replace(/sen\(y\)/g, '\\operatorname{sen}(y)').replace(/([a-z\d^]+)\/(\d+)/g, '\\frac{$1}{$2}').replace(/\*/g, '');
  const arma = (tipo, q) => (q.eq ? { f: `${lt(q.eq[0])}=${lt(q.eq[1])}` } : { f: t(q.f), ...(q.c ? { c: q.c } : {}), ...(q.orden ? { orden: q.orden } : {}) });
  // ------------------------------------------------------------ Del módulo abierto al cuaderno
  const DES = {
    reglas: (p) => ['derivar', { f: p.ec }], derivada: (p) => ['derivar', { f: { x2: 'x^2', x3: 'x^3', raiz: 'raiz(x)', inv: '1/x', sen: 'sen(x)', exp: 'e^x', ln: 'ln(x)' }[p.f] }], limlibre: (p) => ['limite', { f: p.ec, c: /inf|∞|oo/.test(p.c) ? (/^\s*-/.test(p.c) ? '-\\infty' : '\\infty') : t(p.c) }],
    cadena: (p) => { const u = { lin: `(${p.a}*x+(${p.b}))`, cua: `(${p.a}*x^2+(${p.b}))`, sen: `(${p.a}*sen(x)+(${p.b}))` }[p.int]; return ['derivar', { f: { u2: `${u}^2`, u3: `${u}^3`, raiz: `raiz${u}`, sen: `sen${u}`, exp: `e^${u}`, ln: `ln${u}` }[p.ext] }]; },
    limites: (p) => ['limite', { hueco: { f: `(x^2-${p.a ** 2})/(x-${p.a})`, c: `${p.a}` }, raiz: { f: `(raiz(x+${p.a})-raiz(${p.a}))/x`, c: '0' }, seno: { f: `sen(${p.k}x)/x`, c: '0' }, cos: { f: `(1-cos(${p.k}x))/x^2`, c: '0' }, salto: { f: `|x-${p.a}|/(x-${p.a})`, c: `${p.a}` }, inf: { f: `1/(x-${p.a})^2`, c: `${p.a}` }, inv: { f: `1/(x-${p.a})`, c: `${p.a}` } }[p.c]],
    lhopital: (p) => ['limite', { f: { sen: `sen(${p.a}x)/(${p.b}x)`, exp: `(e^(${p.a}x)-1)/(${p.b}x)`, ln: `ln(1+${p.a}x)/(${p.b}x)`, cos: `(1-cos(${p.a}x))/(${p.b}x^2)` }[p.c], c: '0' }], asintotas: (p) => ['limite', { f: `(${p.a}*x^2+(${p.b})*x+(${p.c}))/(${p.d}*x^2+(${p.e})*x+(${p.g}))`, c: '\\infty' }],
    extremos: (p) => ['estudio', { f: `${p.a}*x^3+(${p.b})*x^2+(${p.c})*x+(${p.d})` }], estudio: (p) => ['estudio', { f: p.ec }], teoremas: (p) => ['estudio', { f: p.ec }], newton: (p) => ['ecuacion', { eq: [p.ec, '0'] }], taylor: (p) => ['derivar', { f: p.ec }],
    implicita: (p) => ['implicita', { tex: { cir: `x^2+y^2=${p.a ** 2}`, par: `y^2=${4 * p.a}x`, eli: `\\frac{x^2}{${p.a ** 2}}+\\frac{y^2}{${p.b ** 2}}=1`, hip: `\\frac{x^2}{${p.a ** 2}}-\\frac{y^2}{${p.b ** 2}}=1`, fol: `x^3+y^3=${3 * p.a}xy` }[p.c] }], general: (p) => ['implicita', { tex: `${p.A}x^2+(${p.B})xy+(${p.C})y^2+(${p.D})x+(${p.E})y+(${p.F})=0` }],
  };
  const TEC = [['a⁄b', '\\frac{#@}{#?}', 'Fracción'], ['xⁿ', '#@^{#?}', 'Potencia'], ['√', '\\sqrt{#0}', 'Raíz cuadrada'], ['ⁿ√', '\\sqrt[#?]{#0}', 'Raíz de otro índice'], ['( )', '\\left(#0\\right)', 'Paréntesis'], ['|x|', '\\left|#0\\right|', 'Valor absoluto'], ['=', '=', 'Igual'], ['·', '\\cdot ', 'Por'], ['x', 'x', 'x'], ['y', 'y', 'y'], ['sen', '\\operatorname{sen}\\left(#0\\right)', 'Seno'], ['cos', '\\cos\\left(#0\\right)', 'Coseno'], ['tan', '\\tan\\left(#0\\right)', 'Tangente'], ['ln', '\\ln\\left(#0\\right)', 'Logaritmo natural'], ['eˣ', 'e^{#?}', 'Exponencial'], ['π', '\\pi ', 'Pi'], ['f′(x)', "f'\\left(x\\right)", 'f prima de x'], ['f″(x)', "f''\\left(x\\right)", 'f segunda de x'], ['y′', "y'", 'y prima'], ['d/dx', '\\frac{d}{dx}\\left(#0\\right)', 'Derivada de'], ['lím', '\\lim_{x\\to #?}', 'Límite'], ['∞', '\\infty ', 'Infinito'], ['±', '\\pm ', 'Más o menos'], ['no existe', '\\text{no existe}', 'No existe']];
  // Teclado para el celular: ahí el editor no abre el del teléfono.
  const NUM = ['7', '8', '9', '+', '(', ['⌫', 'borra', 'Borrar'], '4', '5', '6', ['−', '-', 'Menos'], ')', ['←', 'izq', 'Mover a la izquierda'], '1', '2', '3', ['·', '*', 'Por'], '=', ['→', 'der', 'Mover a la derecha'], '0', ',', 'x', ['a⁄b', '/', 'Fracción'], ['xⁿ', '^', 'Potencia'], ['↵', 'entra', 'Siguiente línea']].map((k) => (Array.isArray(k) ? k : [k, k, k]));
  const S = (CALC.cuaderno = { EJ, arma, DES }); if (typeof document === 'undefined') return;

  // ------------------------------------------------------------ Página
  let dibuja = false, abajo = false, pend = null; // dibuja: se están cambiando los campos, y sus avisos no cuentan; abajo: hay un clic en curso
  const luego = (f) => { if (abajo) pend = f; else f(); }; // el mensaje mueve los botones: se espera a que termine el clic
  let el = null, z = null, foco = null, hay = null, d = { tipo: 'derivar', nivel: 'int', en: {}, l: [''], p: 0 }; const CL = 'calc-cuaderno' + location.pathname.replace(/index\.html$/, '');
  try { const g = JSON.parse(localStorage.getItem(CL)); if (g && R.TIPOS[g.tipo] && Array.isArray(g.l)) d = { ...d, ...g }; } catch (e) { /* sin almacenamiento */ }
  const guarda = () => { try { localStorage.setItem(CL, JSON.stringify(d)); } catch (e) { /* sin almacenamiento */ } }, $ = (q) => el.querySelector(q);
  function prepara() { hay = !!(G.MathLive && G.customElements && customElements.get('math-field')); if (!hay) return; const C = G.MathfieldElement || G.MathLive.MathfieldElement; C.fontsDirectory = null; C.soundsDirectory = null; C.decimalSeparator = ','; try { C.locale = 'es'; } catch (e) { /* se queda en inglés */ } }
  const campo = (id, et, v) => (hay ? `<math-field id="${id}" aria-label="${esc(et)}"></math-field>` : `<input type="text" id="${id}" aria-label="${esc(et)}" value="${esc(v)}" autocapitalize="off" spellcheck="false">`);
  function arregla(m, v) {
    if (!hay) { m.addEventListener('focus', () => { foco = m; }); return; } m.mathVirtualKeyboardPolicy = 'manual'; m.smartFence = true; m.smartSuperscript = true; m.menuItems = []; m.inlineShortcuts = { ...m.inlineShortcuts, sen: '\\operatorname{sen}', arcsen: '\\operatorname{arcsen}', tg: '\\tan', raiz: '\\sqrt{#?}', inf: '\\infty', lim: '\\lim_{x\\to #?}', '+-': '\\pm', dx: 'dx', dy: 'dy', "f'": "f'", "y'": "y'" };
    m.value = v || ''; m.addEventListener('focusin', () => { foco = m; $('.cu-tec').classList.add('act'); if (G.matchMedia('(hover: none) and (pointer: coarse)').matches) setTimeout(() => m.scrollIntoView({ block: 'center' }), 60); }); m.addEventListener('focusout', () => setTimeout(() => { const t = $('.cu-tec'); if (t && !(document.activeElement && document.activeElement.tagName === 'MATH-FIELD')) t.classList.remove('act'); }, 60));
  }
  const val = (m) => m.value;
  S.abrir = (nodo, azar) => { el = nodo; z = azar; if (hay === null) prepara(); if (!d.en.f) nuevo(); else pinta(); };
  /** Abre el cuaderno con lo que hay en un módulo. */
  S.desde = (id, p) => { const [tipo, q] = DES[id](p); d = { ...d, tipo, en: q.tex ? { f: q.tex } : arma(tipo, q), l: [''], p: 0 }; guarda(); };
  function nuevo() { d.en = arma(d.tipo, EJ[d.tipo][d.nivel](z)); d.l = ['']; d.p = 0; guarda(); pinta(); }
  function pinta() {
    const T = R.TIPOS[d.tipo], sel = (id, l, v) => `<select id="${id}">${l.map(([k, n]) => `<option value="${k}"${k === String(v) ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
    dibuja = true; el.innerHTML = `<h1>Cuaderno: revisa tu procedimiento</h1><p>Escribe tus pasos como en el cuaderno, uno por línea, y presiona Enter. Cada línea se compara con la matemática exacta: te digo si está bien y, si no, qué error parece ser.</p>
      <div class="cu-barra"><label>Qué vas a hacer${sel('cu-t', Object.entries(R.TIPOS).map(([k, v]) => [k, v.nom]), d.tipo)}</label><label>Nivel${sel('cu-v', [['bas', 'Básico'], ['int', 'Intermedio'], ['av', 'De examen']], d.nivel)}</label><button type="button" class="btn sec" data-a="nuevo">Ponme otro ejercicio</button></div>
      <section class="cu-en"><h2>Enunciado</h2><div class="${T.campos.length > 1 || T.extra ? 'dos' : ''}">${T.campos.map(([k, et]) => `<div class="cu-campo"><span>${esc(et)}</span>${campo('cu-e-' + k, et, d.en[k])}</div>`).join('')}${T.extra ? `<div class="cu-campo"><span>Cuántas veces</span>${sel('cu-o', [['1', 'Primera derivada'], ['2', 'Segunda derivada'], ['3', 'Tercera derivada']], d.en.orden || 1)}</div>` : ''}</div><p style="margin:0;color:var(--tinta2)">Puedes cambiarlo por el ejercicio de tu taller.</p></section>
      <div class="cu-tec" role="toolbar" aria-label="Símbolos"><div class="cu-sim">${TEC.map(([n, , a], i) => `<button type="button" data-k="${i}" aria-label="${a}" title="${a}">${n}</button>`).join('')}</div>${hay ? `<div class="cu-num">${NUM.map(([n, v, a]) => `<button type="button" data-t="${v}" aria-label="${a}">${n}</button>`).join('')}</div>` : ''}</div>
      <section style="display:grid;gap:14px"><h2>Tu procedimiento</h2><ol class="cu-l"></ol><div class="cu-ac"><button type="button" class="btn" data-a="revisar">Revisar todo</button><button type="button" class="btn sec" data-a="linea">Agregar línea</button><button type="button" class="btn sec" data-a="pista">Dame una pista</button><button type="button" class="btn sec" data-a="borrar">Borrar mis pasos</button></div><div class="cu-fin" role="status"></div><ol class="cu-p"></ol></section>`; dibuja = false;
    T.campos.forEach(([k]) => { const m = $('#cu-e-' + k); arregla(m, d.en[k]); m.addEventListener('change', () => { if (dibuja || $('#cu-e-' + k) !== m || val(m) === d.en[k]) return; d.en[k] = val(m); d.p = 0; guarda(); luego(() => { pistas(); revisa(); }); }); }); lineas(); pistas(); revisa();
  }
  function lineas(foc) {
    const ol = $('.cu-l'); dibuja = true; ol.innerHTML = d.l.map((v, i) => `<li data-i="${i}"><span class="cu-n">${i + 1}</span>${campo('cu-l-' + i, `Línea ${i + 1}`, v)}<button type="button" class="cu-x" data-a="quitar" aria-label="Quitar la línea ${i + 1}">×</button><p class="cu-m" role="status"></p></li>`).join(''); dibuja = false;
    d.l.forEach((v, i) => { const m = $('#cu-l-' + i); arregla(m, v); const vivo = () => !dibuja && $('#cu-l-' + i) === m; // una línea ya reemplazada no debe escribir
      m.addEventListener('input', () => { if (!vivo() || val(m) === d.l[i]) return; d.l[i] = val(m); guarda(); estado(i, null); $('.cu-fin').textContent = ''; }); m.addEventListener('change', () => { if (!vivo()) return; d.l[i] = val(m); guarda(); luego(revisa); }); m.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); e.stopPropagation(); entra(i); }, true); });
    if (foc !== undefined) { const m = $('#cu-l-' + foc); if (m) m.focus(); }
  }
  /** Enter: revisa y pasa a la línea siguiente. */
  function entra(i) { const m = $('#cu-l-' + i); d.l[i] = val(m); guarda(); if (i === d.l.length - 1) { if (!d.l[i].trim()) return; const r = revisa(); if (r && r.fin) return; d.l.push(''); lineas(i + 1); revisa(); } else $('#cu-l-' + (i + 1)).focus(); }
  function tecla(k) { const m = foco && el.contains(foco) ? foco : $('#cu-l-' + (d.l.length - 1)); if (!m) return; m.focus(); if (k === 'entra') { const i = m.id.match(/^cu-l-(\d+)$/); if (i) entra(Number(i[1])); else { m.dispatchEvent(new Event('change', { bubbles: true })); $('#cu-l-0').focus(); } return; } m.executeCommand(k === 'borra' ? 'deleteBackward' : k === 'izq' ? 'moveToPreviousChar' : k === 'der' ? 'moveToNextChar' : ['typedText', k, { focus: true, simulateKeystroke: true }]); m.dispatchEvent(new Event('input', { bubbles: true })); }
  const ICO = { ok: 'M4 10.5l4 4 8-9', mal: 'M5 5l10 10M15 5L5 15' };
  function estado(i, r) { const li = el.querySelectorAll('.cu-l > li')[i]; if (!li) return; const e = r ? r.e : 'vacia'; li.className = e; li.querySelector('.cu-n').innerHTML = ICO[e] ? `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${ICO[e]}"/></svg>` : i + 1; const m = li.querySelector('.cu-m'), t2 = r ? rico(r.t) : ''; if (m.innerHTML !== t2) m.innerHTML = t2; }
  function revisa() {
    if (!d.en.f || !String(d.en.f).trim()) { $('.cu-fin').textContent = 'Escribe primero el enunciado.'; return null; } const r = R.revisar(d.tipo, d.en, d.l), f = $('.cu-fin'); if (r.error) { f.textContent = r.error; d.l.forEach((_, i) => estado(i, null)); return r; }
    r.res.forEach((q, i) => estado(i, q)); const n = r.res.filter((q) => q.e === 'ok' || q.e === 'mal').length, b = r.res.filter((q) => q.e === 'ok').length, k = r.res.findIndex((q) => q.e === 'mal'); f.textContent = !n ? '' : k >= 0 && r.fin ? `Llegaste al resultado, pero la línea ${k + 1} tiene un error: corrígela para que el procedimiento quede completo.` : k >= 0 ? `${b} de ${n} líneas correctas. El primer error está en la línea ${k + 1}: corrígela y sigue desde ahí.` : r.fin ? `Terminaste: ${n === 1 ? 'la línea está correcta' : `las ${n} líneas están correctas`} y llegaste al resultado.` : `Vas bien: ${n === 1 ? 'la línea está correcta' : `las ${n} líneas están correctas`}. ${d.tipo === 'estudio' || d.tipo === 'igual' ? 'Sigue hasta donde lo necesites.' : 'Todavía falta llegar al resultado.'}`; return r;
  }
  function pistas() { const l = d.p ? R.pistas(d.tipo, d.en) : []; $('.cu-p').innerHTML = l.slice(0, d.p).map((x) => `<li>${rico(x)}</li>`).join(''); }
  function mete(k) { const m = foco && el.contains(foco) ? foco : $('#cu-l-' + (d.l.length - 1)); if (!m) return; m.focus(); if (hay) { m.insert(TEC[k][1], { focus: true, selectionMode: 'placeholder', format: 'latex' }); m.dispatchEvent(new Event('input', { bubbles: true })); } }
  S.eventos = (nodo) => {
    nodo.addEventListener('pointerdown', () => { abajo = true; }, true); for (const k of ['pointerup', 'pointercancel']) G.addEventListener(k, () => setTimeout(() => { abajo = false; const f = pend; pend = null; if (f && el && !el.hidden) f(); }, 40), true);
    for (const k of ['pointerdown', 'mousedown']) nodo.addEventListener(k, (e) => { if (e.target.closest('.cu-tec')) e.preventDefault(); });
    nodo.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) return mete(Number(b.dataset.k)); if (b.dataset.t) return tecla(b.dataset.t); const a = b.dataset.a; if (a === 'nuevo') nuevo(); if (a === 'revisar') revisa(); if (a === 'linea') { d.l.push(''); lineas(d.l.length - 1); revisa(); } if (a === 'borrar') { d.l = ['']; d.p = 0; guarda(); lineas(0); pistas(); revisa(); } if (a === 'quitar') { d.l.splice(Number(b.closest('li').dataset.i), 1); if (!d.l.length) d.l = ['']; guarda(); lineas(); revisa(); } if (a === 'pista') { const n = R.pistas(d.tipo, d.en).length; d.p = Math.min(n, d.p + 1); guarda(); pistas(); if (!n) $('.cu-fin').textContent = 'Revisa primero el enunciado.'; } });
    nodo.addEventListener('change', (e) => { const i = e.target.id; if (i === 'cu-t') { d.tipo = e.target.value; nuevo(); $('#cu-t').focus(); } if (i === 'cu-v') { d.nivel = e.target.value; nuevo(); $('#cu-v').focus(); } if (i === 'cu-o') { d.en.orden = Number(e.target.value); d.p = 0; guarda(); pistas(); revisa(); } });
  };
})(typeof window !== 'undefined' ? window : globalThis);

/* Fórmulas en notación matemática: pasa LaTeX a HTML con MathLive (lib/mathlive), y sirve para textos con $fórmulas$ intercaladas. */
(function (G) {
  'use strict';
  const CALC = G.CALC, F = CALC.formato, memo = new Map();
  /** tex('\\frac{a}{b}', true): fórmula lista para mostrar; true la pone en su propio renglón. */
  CALC.tex = (s, bloque) => {
    const k = (bloque ? 'b' : 'i') + s; if (memo.has(k)) return memo.get(k); let h;
    if (G.MathLive && G.MathLive.convertLatexToMarkup) { let m = ''; try { m = G.MathLive.convertLatexToMathMl(s); } catch (e) { m = ''; } h = `<span class="tx${bloque ? ' tx-b' : ''}"><span aria-hidden="true">${G.MathLive.convertLatexToMarkup(s, { defaultMode: bloque ? 'math' : 'inline-math' })}</span>${m ? `<span class="oculto"><math>${m}</math></span>` : ''}</span>`; } else h = `<code>${F.esc(s)}</code>`;
    memo.set(k, h); return h;
  };
  /** Texto con fórmulas: $…$ en la línea y $$…$$ en su propio renglón. Lo demás pasa por rico(). */
  CALC.conTex = (t) => String(t ?? '').split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).map((q) => (q.startsWith('$$') ? CALC.tex(q.slice(2, -2), true) : q.startsWith('$') && q.length > 2 ? CALC.tex(q.slice(1, -1)) : F.rico(q))).join('');
})(typeof window !== 'undefined' ? window : globalThis);

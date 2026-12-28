/* Fórmulas en notación matemática: pasa LaTeX a HTML con MathLive (lib/mathlive), y sirve para textos con $fórmulas$ intercaladas. */
(function (G) {
  'use strict';
  const CALC = G.CALC, F = CALC.formato, memo = new Map();
  /** Plantilla para escribir LaTeX sin duplicar las barras: CALC.crudo`\\frac{1}{x}`. Admite \\sen y \\arcsen. */
  CALC.crudo = (s, ...v) => String.raw(s, ...v).replace(/\\(sen|arcsen)(?![a-zA-Z])/g, '\\operatorname{$1}');
  /** tex('\\frac{a}{b}', true): fórmula lista para mostrar; true la pone en su propio renglón. */
  CALC.tex = (s, bloque) => {
    const k = (bloque ? 'b' : 'i') + s; if (memo.has(k)) return memo.get(k); let h;
    if (G.MathLive && G.MathLive.convertLatexToMarkup) { let m = ''; try { m = G.MathLive.convertLatexToMathMl(s); } catch (e) { m = ''; } h = `<span class="tx${bloque ? ' tx-b' : /\\[dt]?frac/.test(s) ? ' tx-f' : ''}"><span aria-hidden="true">${G.MathLive.convertLatexToMarkup(s, { defaultMode: bloque ? 'math' : 'inline-math' })}</span>${m ? `<span class="oculto"><math>${m}</math></span>` : ''}</span>`; } else h = `<code>${F.esc(s)}</code>`;
    memo.set(k, h); return h;
  };
  /** Parte una fórmula larga donde hay \qquad o antes de una flecha, fuera de llaves y de \left…\right, para que pueda pasar al renglón siguiente en una pantalla angosta. */
  const partes = (s) => {
    const o = ['']; let n = 0;
    for (const t of s.match(/\\left\b|\\right\b|\\begin\{\w+\}|\\end\{\w+\}|\\[a-zA-Z]+|\\.|[^\\]/g) || []) {
      if (t === '{' || t === '\\left' || t.startsWith('\\begin')) n++; else if (t === '}' || t === '\\right' || t.startsWith('\\end')) n--;
      if (!n && t === '\\qquad') o.push(''); else if (!n && /^\\(Rightarrow|iff|longrightarrow|longmapsto)$/.test(t) && o[o.length - 1].replace(/\\ |\s/g, '')) o.push(t); else o[o.length - 1] += t;
    }
    return o.filter((x) => x.replace(/\\ |\s/g, ''));
  };
  CALC.texLargo = (s) => partes(s).map((x) => `<span class="tz">${CALC.tex(x, true)}</span>`).join('');
  /** Texto con fórmulas: $…$ en la línea y $$…$$ en su propio renglón. Lo demás pasa por rico(). */
  CALC.conTex = (t) => {
    const q = String(t ?? '').split(/(\$\$[^$]+\$\$|\$[^$]+\$)/); let h = '';
    for (let i = 0; i < q.length; i++) {
      if (i % 2 === 0) { h += F.rico(q[i]); continue; }
      if (q[i].startsWith('$$')) { h += CALC.tex(q[i].slice(2, -2), true); continue; }
      const m = /^[.,;:?!)»]+/.exec(q[i + 1] || ''), a = /[(«¿]$/.exec(q[i - 1] || ''); if (m) q[i + 1] = q[i + 1].slice(m[0].length); if (a) h = h.slice(0, -1); // el signo que sigue no se separa de la fórmula
      h += m || a ? `<span class="nb">${a ? a[0] : ''}${CALC.tex(q[i].slice(1, -1))}${m ? m[0] : ''}</span>` : CALC.tex(q[i].slice(1, -1));
    }
    return h;
  };
})(typeof window !== 'undefined' ? window : globalThis);

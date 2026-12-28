/* Estudio: problema resuelto paso a paso, preguntas de teoría con explicación, preguntas de análisis con respuesta, experimento con hoja de cálculo y avance.
   El contenido está en js/estudio/*.js: CALC.ESTUDIO[id] = { sim, claves, quiz, resuelto, practica }. Los textos admiten $fórmulas$ en LaTeX. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), F = CALC.formato, { rico, esc, util } = F, E = (CALC.estudio = {}), X = (t) => CALC.conTex(t);
  let app = null;

  // ---------------------------------------------------------------- Avance: v visto, t teoría abierta, r reto resuelto, q mejor fracción de aciertos en las preguntas
  const PESO = { v: 0.15, t: 0.2, r: 0.35, q: 0.3 };
  const datos = () => { const g = CALC.app.guardado; return (g.av = g.av || {}); };
  E.marca = (id, k, x = 1) => { const a = datos(), o = (a[id] = a[id] || {}); if (!(o[k] >= x)) { o[k] = x; CALC.app.escribir(); } };
  E.avance = (id) => { const m = CALC.MODULOS.find((x) => x.id === id), o = m && datos()[id]; if (!o) return 0; const ks = Object.keys(PESO).filter((k) => k === 'v' || (k === 't' && (CALC.fun(m).teoria || []).length) || (k === 'r' && CALC.nivelesDe(m).length) || (k === 'q' && CALC.est(m).quiz)), s = ks.reduce((a, k) => a + PESO[k], 0); return Math.round((ks.reduce((a, k) => a + PESO[k] * (o[k] || 0), 0) / s) * 100) / 100; };
  E.global = () => { const l = CALC.MODULOS; return l.reduce((a, m) => a + E.avance(m.id), 0) / Math.max(1, l.length); };
  E.borrar = () => { CALC.app.guardado.av = {}; CALC.app.escribir(); };

  const resolver = (x) => (typeof x === 'function' ? x() : x);
  E.modulo = (m, el, a) => { app = a; const e = CALC.est(m); quiz(m, e.quiz, el.quiz); resuelto(e.resuelto, el.resuelto); preguntas(CALC.fun(m).preguntas, el.preguntas); practica(m, e.practica, el.practica); propio(m, el.propio); };

  // ---------------------------------------------------------------- Preguntas de teoría: la primera opción escrita es la correcta; en la página salen barajadas
  function quiz(m, Q, el) {
    if (!Q) { el.innerHTML = ''; return; }
    const z = CALC.azar(), l = z.barajar(Q).map(([q, ops, e]) => ({ q, e, ops: z.barajar(ops.map((t, i) => [t, i === 0])) })); let bien = 0, hechas = 0;
    const cuenta = () => (hechas ? `${bien} de ${hechas} correctas${hechas < l.length ? `, faltan ${l.length - hechas}` : ''}.` : `${l.length} preguntas. Elige una opción y lee la explicación.`);
    el.innerHTML = `<h2>Preguntas de teoría</h2><p class="cuenta" role="status">${cuenta()}</p><ol class="qz">${l.map((x, i) => `<li data-i="${i}"><p class="enun">${X(x.q)}</p><div class="ops">${x.ops.map(([t], j) => `<button type="button" data-j="${j}"><span>${X(t)}</span></button>`).join('')}</div><div class="exp" role="status"></div></li>`).join('')}</ol><p class="acc"><button type="button" class="btn sec" data-otra>Volver a empezar</button></p>`;
    el.onclick = (ev) => {
      if (ev.target.closest('[data-otra]')) { quiz(m, Q, el); return; }
      const b = ev.target.closest('[data-j]'); if (!b) return; const li = b.closest('li'), x = l[li.dataset.i], ok = x.ops[b.dataset.j][1]; hechas++; bien += ok;
      li.querySelectorAll('[data-j]').forEach((c) => { c.disabled = true; if (x.ops[c.dataset.j][1]) c.classList.add('si'); }); if (!ok) b.classList.add('no');
      const e = li.querySelector('.exp'); e.classList.toggle('mal', !ok); e.innerHTML = `<b>${ok ? 'Correcto.' : 'No es esa.'}</b> ${X(x.e)}`; el.querySelector('.cuenta').textContent = cuenta();
      if (hechas === l.length) { E.marca(m.id, 'q', bien / l.length); app.avances(); }
    };
  }

  // ---------------------------------------------------------------- Problema resuelto: primero se intenta, luego se destapa cada paso
  function resuelto(R, el) {
    const x = resolver(R); if (!x) { el.innerHTML = ''; return; } let n = 0;
    const paso = ([t, p, ec]) => `<li><h3>${X(t)}</h3>${p ? `<p>${X(p)}</p>` : ''}${ec ? [].concat(ec).map((y) => `<div class="gen">${CALC.texLargo(y)}</div>`).join('') : ''}</li>`;
    const pinta = () => {
      const fin = n >= x.pasos.length; el.innerHTML = `<h2>Problema resuelto</h2><p>${X(x.q)}</p><ol class="pasos-r">${x.pasos.slice(0, n).map(paso).join('')}</ol>${fin ? `<p class="respuesta">${X(x.r)}</p>` : ''}<p class="acc">${fin ? '<button type="button" class="btn sec" data-r="0">Ocultar la solución</button>' : `<button type="button" class="btn" data-r="1">${n ? 'Siguiente paso' : 'Ver el primer paso'}</button><button type="button" class="btn sec" data-r="9">Ver toda la solución</button>`}</p>`;
    };
    el.onclick = (e) => { const b = e.target.closest('[data-r]'); if (!b) return; n = b.dataset.r === '0' ? 0 : b.dataset.r === '9' ? x.pasos.length : n + 1; pinta(); const f = el.querySelector('[data-r]'); if (f) f.focus({ preventScroll: true }); }; pinta();
  }

  function preguntas(l = [], el) {
    el.innerHTML = l.length ? `<h2>Preguntas de análisis</h2><p class="cuenta">Respóndelas en tu cuaderno y después compara.</p><ol class="abiertas">${l.map((x) => `<li><details><summary><span>${X(x[0])}</span></summary>${[].concat(x[1]).map((y) => `<p>${X(y)}</p>`).join('')}</details></li>`).join('')}</ol>` : '';
  }
  /** Entrada al cuaderno con los datos de los controles. */
  function propio(m, el) {
    el.innerHTML = CALC.cuaderno.DES[m.id] ? '<h2>Tu procedimiento, revisado</h2><p>Escribe cada paso con el editor de ecuaciones. Se revisa línea por línea y, si hay un error, se dice cuál parece ser.</p><button type="button" class="btn" data-a="cuaderno">Abrir este ejercicio en el cuaderno</button>' : '';
  }

  // ---------------------------------------------------------------- Experimento con su hoja de cálculo
  E.campos = (campos, v, pre) => campos.map(([id, et, un, ini, ops]) => `<div class="campo"><label for="${pre}-${id}">${rico(et)}</label><div class="fila">${Array.isArray(ops) ? `<select id="${pre}-${id}" data-k="${id}">${ops.map(([k, t]) => `<option value="${esc(k)}"${String(v[id]) === String(k) ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>` : `<input type="text" inputmode="decimal" id="${pre}-${id}" data-k="${id}" value="${esc(v[id])}">`}${un ? `<span>${rico(un)}</span>` : ''}</div></div>`).join('');
  /** Lee los campos: número o lista; si uno no se entiende, lanza un error con su nombre. */
  E.leer = (campos, v) => Object.fromEntries(campos.map(([id, et, , , ops]) => { if (Array.isArray(ops)) return [id, ops.find((o) => String(o[0]) === String(v[id]))[0]]; const n = CALC.respuesta(String(v[id] ?? ''))[0]; if (!Number.isFinite(n)) throw new Error(`Escribe un número en «${F.plano(et)}».`); return [id, n]; }));
  E.lista = (rs) => `<dl>${rs.map(([e, v, u, o]) => `<div><dt>${rico(e)}${o && o.nota ? `<small>${rico(o.nota)}</small>` : ''}</dt><dd>${app ? app.valor(v, o) : typeof v === 'string' ? rico(v) : rico(util(v))} <span>${rico(u || '')}</span></dd></div>`).join('')}</dl>`;
  E.app = (a) => { app = a; };
  const coma = (x) => (typeof x === 'number' ? String(x).replace('.', ',') : x);
  /** Filas completas de la tabla de mediciones, como números. */
  E.filas = (T, t) => { const o = []; t.forEach((f, i) => { const c = f.map((x) => String(x ?? '').trim()); if (c.every((x) => !x)) return; const n = c.map((x) => F.leer(x)); if (n.some((x) => !Number.isFinite(x))) throw new Error(`Falta un número en la fila ${i + 1} de tus datos.`); o.push(n); }); if (o.length < (T.min || 2)) throw new Error(`Escribe al menos ${T.min || 2} filas de datos.`); return o; };
  function practica(m, Pr, el) {
    const g = resolver(Pr); if (!g) { el.innerHTML = ''; return; }
    const lista = (t, l) => (l && l.length ? `<section><h3>${t}</h3><ul class="lista">${l.map((x) => `<li>${X(x)}</li>`).join('')}</ul></section>` : ''), c = g.calculo, T = c && c.tabla, B = CALC.BIBLIO, guardado = CALC.app.guardado, previo = (guardado.lab || {})[m.id] || {};
    const v = c ? { ...Object.fromEntries((c.campos || []).map((x) => [x[0], coma(x[3])])), ...previo } : {}, ejemplo = () => T.filas.map((f) => f.map(coma)); if (T && !Array.isArray(v._t)) v._t = ejemplo();
    const cuerpo = () => v._t.map((f, i) => `<tr>${T.cols.map((q, j) => `<td><input type="text" inputmode="decimal" data-f="${i}" data-j="${j}" value="${esc(f[j] ?? '')}" aria-label="${esc(F.plano(q[0]))}, fila ${i + 1}"></td>`).join('')}</tr>`).join('');
    el.innerHTML = `<h2>${X(g.titulo)}</h2><div class="guia"><p class="todo">${X(g.objetivo)}</p>
      <section><h3>Procedimiento</h3><ol class="pasos-r">${g.pasos.map((p) => `<li><p>${X(p)}</p></li>`).join('')}</ol></section>
      <div class="lado">${lista('Materiales', g.materiales)}${g.cuidado ? `<section class="aviso-s"><h3>Cuidado</h3><ul class="lista">${g.cuidado.map((x) => `<li>${X(x)}</li>`).join('')}</ul></section>` : ''}</div>
      ${c ? `<section class="todo"><h3>${X(c.titulo || 'Analiza tus datos')}</h3>${T || c.campos ? '<p class="cuenta">Los valores escritos son un ejemplo: cámbialos por los tuyos.</p>' : ''}<form autocomplete="off">${c.campos ? `<div class="campos">${E.campos(c.campos, v, 'lab')}</div>` : ''}${T ? `<div class="tabla medidas"><table><thead><tr>${T.cols.map((q) => `<th>${rico(q[0])}${q[1] ? `, ${rico(q[1])}` : ''}</th>`).join('')}</tr></thead><tbody>${cuerpo()}</tbody></table></div><p class="acc"><button type="button" class="btn sec" data-t="mas">Agregar fila</button><button type="button" class="btn sec" data-t="nada">Vaciar la tabla</button><button type="button" class="btn sec" data-t="ej">Volver al ejemplo</button></p>` : ''}</form><div class="salida" aria-live="polite"></div></section>` : ''}
      ${lista('Análisis', g.analisis)}${lista('Errores frecuentes', g.errores)}
      <p class="todo acc"><button type="button" class="btn sec" data-imprimir>Imprimir la guía</button></p>${g.fuentes ? `<div class="fuente todo"><ul class="refs">${CALC.refs(g.fuentes)}</ul></div>` : ''}</div>`;
    const guarda = () => { guardado.lab = { ...guardado.lab, [m.id]: { ...v } }; app.escribir(); };
    const pinta = () => {
      const s = el.querySelector('.salida'); if (!s) return; try {
        const x = E.leer(c.campos || [], v); if (T) x.d = E.filas(T, v._t); const rs = c.f(x), gr = c.grafica && c.grafica(x);
        s.innerHTML = (c.formula ? `<div class="gen">${CALC.texLargo(c.formula)}</div>` : '') + E.lista(rs) + (gr ? `<figure><figcaption>${rico(gr.titulo)}</figcaption><div class="gr"></div></figure>` : ''); if (gr) CALC.grafica(s.querySelector('.gr'), gr);
      } catch (e) { s.innerHTML = `<p class="error">${rico(e.message)}</p>`; }
    };
    const f = el.querySelector('form'); if (f) {
      f.onsubmit = (e) => e.preventDefault(); f.oninput = (e) => { const d = e.target.dataset; if (d.k) v[d.k] = e.target.value; else if (d.f) { v._t = v._t.map((q) => [...q]); v._t[d.f][d.j] = e.target.value; } guarda(); pinta(); };
      f.onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b) return; if (b.dataset.t === 'mas') v._t = v._t.concat([T.cols.map(() => '')]); if (b.dataset.t === 'nada') v._t = v._t.map(() => T.cols.map(() => '')); if (b.dataset.t === 'ej') v._t = ejemplo(); el.querySelector('tbody').innerHTML = cuerpo(); if (b.dataset.t !== 'ej') { const n = b.dataset.t === 'mas' ? v._t.length - 1 : 0, i = el.querySelector(`[data-f="${n}"]`); if (i) i.focus(); } guarda(); pinta(); };
    }
    const b = el.querySelector('[data-imprimir]'); b.hidden = app.embebido; b.onclick = () => G.print(); pinta(); E.redibuja = pinta;
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* Simulacro: arma un examen con los retos de los módulos, mide el tiempo, califica sobre 5,0 y muestra la solución de cada pregunta. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), F = CALC.formato, { rico, esc, num, util } = F, S = (CALC.simulacro = {});
  const UN = { U1: 'Números reales y desigualdades', U2: 'Funciones y modelos matemáticos', U3: 'Límites y continuidad', U4: 'La derivada y reglas de derivación', U5: 'Derivación implícita y razones de cambio', U6: 'Aplicaciones de la derivada (máximos y mínimos)', C: 'Temas complementarios' };
  const SEG = [['s1', 'Seguimiento 1 (unidades 1 y 2)'], ['s2', 'Seguimiento 2 (unidades 3 y 4)'], ['s3', 'Seguimiento 3 (unidades 5 y 6)'], ['todo', 'Todo el curso'], ['comp', 'Temas complementarios (fuera del programa)']];
  const unidad = (m) => m.unidad || 'C';
  S.UNIDADES = UN; let ex = null, cont = null, z = null, reloj = 0;
  /** Reparte las preguntas entre los módulos del seguimiento sin repetir enunciado. */
  S.armar = (seg, n, azar, nivel = 'av') => {
    const mix = nivel === 'mix', ms = CALC.MODULOS.filter((m) => CALC.nivelesDe(m).some((k) => mix || k === nivel) && (seg === 'todo' ? m.grupo !== 'comp' : m.grupo === seg)), o = [], ya = new Set(), orden = ms.map((m) => [m, azar.ent(0, 1e6)]).sort((a, b) => a[1] - b[1]).map((q) => q[0]);
    for (let i = 0; o.length < n && i < n * 40; i++) { const m = orden[o.length % orden.length], q = CALC.retoDe(m, mix ? azar.de(CALC.nivelesDe(m)) : nivel, azar), k = q.q.replace(/[\d.,−-]+/g, '#'); if (ya.has(q.q) || (ya.has(k) && i < n * 20)) continue; ya.add(q.q); ya.add(k); o.push({ ...q, m }); }
    return o.sort((a, b) => a.m.orden - b.m.orden);
  };
  S.vale = (x, t) => CALC.respuesta(t).some((v) => Math.abs(v - x.r) <= Math.max(x.abs || 0, (x.tol ?? 0.02) * Math.abs(x.r)) + 1e-9);
  S.abrir = (el, azar) => { cont = el; z = azar; if (ex) return; inicio(); };
  function inicio() {
    clearInterval(reloj); ex = null;
    cont.innerHTML = `<h1>Simulacro de examen</h1><p>Las preguntas salen al azar y con números distintos cada vez. Responde con un número o una expresión como 3/4, raiz(2) o 2pi; se acepta una diferencia pequeña por redondeo. La nota es sobre 5,0.</p>${(CALC.PROYECTO || {}).examen ? `<p>Cada seguimiento cubre las mismas unidades del programa que el <a href="${CALC.PROYECTO.examen}" target="_blank" rel="noopener" style="color:var(--pri)">examen por seguimientos</a>, que además tiene preguntas de teoría.</p>` : ''}<form><div class="sm-op"><label>Qué evaluar<select id="sm-seg">${SEG.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label><label>Nivel<select id="sm-v"><option value="av">Avanzado (de parcial)</option><option value="int">Intermedio (de taller)</option><option value="bas">Básico</option><option value="mix">Los tres mezclados</option></select></label><label>Preguntas<select id="sm-n"><option>5</option><option selected>10</option><option>15</option></select></label><label>Tiempo<select id="sm-t"><option value="0">Sin límite</option><option value="30">30 minutos</option><option value="60" selected>60 minutos</option><option value="90">90 minutos</option></select></label></div><p style="margin-top:20px"><button class="btn">Empezar</button></p></form>`;
    cont.querySelector('form').onsubmit = (e) => { e.preventDefault(); const seg = cont.querySelector('#sm-seg').value; ex = { seg, l: S.armar(seg, Number(cont.querySelector('#sm-n').value), z, cont.querySelector('#sm-v').value), t0: Date.now(), lim: Number(cont.querySelector('#sm-t').value) * 60 }; examen(); };
  }
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function examen() {
    cont.innerHTML = `<h1>${esc(SEG.find((s) => s[0] === ex.seg)[1])}</h1><div class="sm-barra"><span id="sm-h">0 de ${ex.l.length} respondidas</span><span id="sm-r"></span></div><form autocomplete="off"><ol class="sm-l">${ex.l.map((x, i) => `<li><small>Pregunta ${i + 1}, ${x.m.unidad ? 'unidad ' + x.m.unidad.slice(1) : 'tema complementario'}</small><p>${rico(x.q)}</p><div class="resp"><label class="oculto" for="sm-${i}">Respuesta ${i + 1}</label><input type="text" id="sm-${i}" placeholder="Tu respuesta"><span>${rico(x.un || '')}</span></div></li>`).join('')}</ol><p style="margin-top:22px"><button class="btn">Terminar y calificar</button></p></form>`;
    const f = cont.querySelector('form'), caja = (i) => cont.querySelector('#sm-' + i); f.oninput = () => { cont.querySelector('#sm-h').textContent = `${ex.l.filter((_, i) => caja(i).value.trim()).length} de ${ex.l.length} respondidas`; };
    const fin = () => { clearInterval(reloj); ex.l.forEach((x, i) => { x.t = caja(i).value.trim(); x.ok = S.vale(x, x.t); }); ex.dur = (Date.now() - ex.t0) / 1000; nota(); };
    f.onsubmit = (e) => { e.preventDefault(); fin(); };
    const tic = () => { const s = (Date.now() - ex.t0) / 1000; cont.querySelector('#sm-r').textContent = ex.lim ? `Quedan ${mmss(Math.max(0, ex.lim - s))}` : mmss(s); if (ex.lim && s >= ex.lim) fin(); }; clearInterval(reloj); reloj = setInterval(tic, 1000); tic(); G.scrollTo(0, 0);
  }
  function nota() {
    const n = ex.l.length, b = ex.l.filter((x) => x.ok).length, us = [...new Set(ex.l.map((x) => unidad(x.m)))], fallo = [...new Map(ex.l.filter((x) => !x.ok).map((x) => [x.m.id, x.m])).values()];
    cont.innerHTML = `<h1>${b === n ? 'Todas correctas' : `${b} de ${n} correctas`}</h1><p class="sm-nota" style="color:var(--tinta)">${num((5 * b) / n, 1)}</p><p>Tiempo: ${mmss(ex.dur)}.${fallo.length ? ' Para repasar: ' + fallo.map((m) => `<a href="#${m.id}" style="color:var(--pri)">${rico(m.corto)}</a>`).join(', ') + '.' : ''}</p><div class="sm-un">${us.map((u) => { const l = ex.l.filter((x) => unidad(x.m) === u), k = l.filter((x) => x.ok).length; return `<div><span>${UN[u]}</span><i style="--k:${(100 * k) / l.length}%"></i><b>${k} de ${l.length}</b></div>`; }).join('')}</div><ol class="sm-l">${ex.l.map((x, i) => `<li><small>Pregunta ${i + 1}</small><p>${rico(x.q)}</p><p class="${x.ok ? 'bien' : 'mal'}"><b>${x.ok ? 'Correcta.' : x.t ? `Escribiste ${esc(x.t)}.` : 'Sin responder.'} Respuesta: ${rico(util(x.r, CALC.cifras(x)))} ${rico(x.un || '')}</b></p><p>${rico(x.e)}</p></li>`).join('')}</ol><p><button type="button" class="btn" id="sm-otro">Otro simulacro</button></p>`;
    cont.querySelector('#sm-otro').onclick = () => { inicio(); G.scrollTo(0, 0); }; G.scrollTo(0, 0);
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* Página del simulador: navegación, buscador, módulos con sus pestañas, controles, resultados, gráficas, retos e informe.
   Un módulo se agrega con CALC.modulo({...}) en js/modulos y su etiqueta <script> en index.html. Su teoría va en js/teoria y sus preguntas, problema resuelto y experimento en js/estudio. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), F = CALC.formato, { rico, esc, util, num } = F;
  CALC.MODULOS = [];
  // «1x» se escribe «x» en los enunciados que salen al azar.
  const sin1 = (t) => String(t).replace(/(?<![\d.,])1(?=[xytuv](?![a-z])|√)/g, '').replace(/(?<![\d.,])1·(?=cos|sen|e[ˣ<])/g, '');
  CALC.cifras = (x) => (x.tol && x.tol < 0.002 ? 6 : 4); // tantas como pide la tolerancia
  CALC.respuesta = (t) => { const l = F.lecturas(t); if (l.length) return l; const v = CALC.revisor.valor(t); return Number.isFinite(v) ? [v] : []; }; // acepta 3/4, raiz(2), 2pi
  CALC.pulir = (x) => ({ ...x, q: sin1(x.q), e: sin1(x.e) });
  /** Teoría, preguntas, problema resuelto, experimento y símbolo de un módulo. */
  CALC.fun = (m) => (CALC.TEORIA || {})[m.id] || {}; CALC.est = (m) => (CALC.ESTUDIO || {})[m.id] || {};
  CALC.modulo = (m) => { if (m.reto) { const f = m.reto; m.reto = (z) => CALC.pulir(f(z)); } CALC.MODULOS = CALC.MODULOS.filter((x) => x.id !== m.id).concat([m]); (m.casos || []).forEach((c) => CALC.CASOS.push({ grupo: 'modulo', ...c })); };
  /** Azar para retos, preguntas y exámenes. Con semilla, siempre da la misma serie. */
  CALC.azar = (semilla) => {
    let s = semilla === undefined ? 0 : (Number(semilla) * 2654435761) | 0; const r = semilla === undefined ? Math.random : () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    return { r, ent: (a, b) => Math.floor(a + r() * (b - a + 1)), paso: (a, b, k) => Number((a + k * Math.floor(r() * (Math.round((b - a) / k) + 1))).toFixed(6)), de: (l) => l[Math.floor(r() * l.length)], barajar: (l) => l.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]) };
  };
  if (typeof document === 'undefined') return; // en node solo se registran los módulos
  const $ = (id) => document.getElementById(id), CLAVE = 'calc-lab-2' + location.pathname.replace(/index\.html$/, ''); // aparte por página: dos laboratorios en el mismo sitio no se mezclan
  const GRUPOS = [['s1', 'Seguimiento 1', 'Unidades 1 y 2'], ['s2', 'Seguimiento 2', 'Unidades 3 y 4'], ['s3', 'Seguimiento 3', 'Unidades 5 y 6'], ['agua', 'Cálculo en el agua', 'Aplicaciones de ingeniería'], ['comp', 'Complementarios', 'Fuera del programa']];
  const seg = (m) => m.grupo;
  const embebido = (() => { try { return G.self !== G.top; } catch (e) { return true; } })();
  let M = null, p = {}, r = null, hay3d = false, pend = 0, guardado = {}, spec = [], retoAct = null, vista = 'simular';
  try { guardado = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { /* sin almacenamiento */ }
  const escribir = () => { try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); } catch (e) { /* sin almacenamiento */ } };
  const guardar = () => { if (M) { guardado.id = M.id; guardado.p = { ...guardado.p, [M.id]: p }; } escribir(); };
  const ini = (m) => Object.fromEntries(m.controles.map((c) => [c.id, c.ini]));
  const limpio = (m, q) => { const o = ini(m); for (const c of m.controles) if (q && q[c.id] !== undefined) { const v = q[c.id]; if (c.tipo === 'lista') { if (c.ops.some((x) => String(x[0]) === String(v))) o[c.id] = c.ops.find((x) => String(x[0]) === String(v))[0]; } else if (c.tipo === 'texto') o[c.id] = String(v).slice(0, 200); else if (c.tipo === 'si') o[c.id] = v === true || v === 'true' || v === '1'; else { const n = Number(v); if (isFinite(n)) o[c.id] = Math.min(c.max, Math.max(c.min, n)); } } for (const k in q || {}) if (!(k in o) && m.extra && k in m.extra) o[k] = q[k]; return { ...(m.extra || {}), ...o }; };
  const unidadDe = (m) => (m.grupo === 'comp' ? 'Tema complementario, fuera del programa' : m.grupo === 'agua' ? `Aplicación al agua${m.unidad ? `, usa la unidad ${m.unidad.slice(1)}` : ''}` : `Unidad ${m.unidad.slice(1)}`), X = (t) => CALC.conTex(t);

  // ---------------------------------------------------------------- Arranque y navegación
  const PAGS = () => (CALC.paginas && CALC.paginas.LISTA) || [];
  CALC.abrir = () => {
    const P = CALC.PROYECTO || {}; CALC.MODULOS.sort((a, b) => a.orden - b.orden);
    $('marca').textContent = $('marca-movil').textContent = P.titulo; $('curso').textContent = [P.curso, P.institucion].filter(Boolean).join(', '); tema(guardado.tema);
    const grupos = GRUPOS.map(([g, t, s]) => [g, t, s, CALC.MODULOS.filter((m) => seg(m) === g)]).filter((x) => x[3].length);
    $('lista').innerHTML = `<ul class="extra"><li><a href="#inicio" data-id="inicio">Inicio</a></li></ul>` + grupos.map(([g, t, s, ms]) => `<details data-g="${g}"${grupos.length < 3 ? ' open' : ''}><summary><b>${t}</b><span>${s}</span></summary><ul>${ms.map((m) => `<li><a href="#${m.id}" data-id="${m.id}"><span>${m.unidad && m.grupo !== 'agua' ? m.unidad : ''}</span>${rico(m.corto)}<i class="hecho" aria-hidden="true"></i></a></li>`).join('')}</ul></details>`).join('') + `<h2>Herramientas</h2><ul class="extra">${[['cuaderno', 'Cuaderno: revisar mis pasos'], ['simulacro', 'Simulacro de examen']].concat(PAGS().filter((x) => x[0] !== 'inicio').map((x) => [x[0], x[1]])).map(([id, t]) => `<li><a href="#${id}" data-id="${id}">${t}</a></li>`).join('')}${P.examen ? `<li><a href="${esc(P.examen)}" target="_blank" rel="noopener">Examen por seguimientos ↗</a></li>` : ''}</ul><p class="tema"><button type="button" id="tema"></button></p>`;
    $('saltar').onclick = (e) => { e.preventDefault(); $('ficha').focus(); }; $('tema').onclick = () => { const l = ['', 'light', 'dark'], n = l[(l.indexOf(guardado.tema || '') + 1) % 3]; guardado.tema = n; escribir(); tema(n); }; tema(guardado.tema);
    hay3d = CALC.tres.iniciar($('escena')); $('sin3d').hidden = hay3d;
    const cam = { mas: () => CALC.tres.acercar(0.85), menos: () => CALC.tres.acercar(1.18), centro: CALC.tres.centrar, pleno, foto };
    document.querySelectorAll('[data-cam]').forEach((b) => { if (b.dataset.cam === 'foto' && embebido) b.hidden = true; b.onclick = () => cam[b.dataset.cam](); });
    $('menu').onclick = () => menu(!document.body.classList.contains('con-menu')); $('riel').addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (document.body.classList.contains('pleno')) pleno(); else menu(false); } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT|MATH-FIELD)$/.test(document.activeElement.tagName)) { e.preventDefault(); menu(true); $('busca').focus(); } });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) document.body.classList.remove('pleno'); CALC.tres.medir(); });
    eventos(); CALC.cuaderno.eventos($('hoja-cuaderno')); buscador(); pie(P); G.addEventListener('hashchange', ruta); G.addEventListener('beforeprint', imprimible); ruta();
    if ('serviceWorker' in navigator && location.protocol === 'https:' && !embebido && P.enlace) navigator.serviceWorker.register('sw.js').catch(() => { /* sin copia para usar sin conexión */ });
  };
  const tema = (t) => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; if ($('tema')) $('tema').textContent = `Tema: ${{ light: 'claro', dark: 'oscuro' }[t] || 'el del equipo'}`; };
  const menu = (v) => { document.body.classList.toggle('con-menu', v); $('menu').setAttribute('aria-expanded', v); $('menu').textContent = v ? 'Cerrar' : 'Menú'; };
  const hash = () => { let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { /* dirección mal escrita */ } const [id, ...kv] = h.split(';'); return [id, kv.length ? Object.fromEntries(kv.map((x) => { const i = x.indexOf('='); return i < 0 ? [x, '1'] : [x.slice(0, i), x.slice(i + 1)]; })) : null]; };
  function ruta() {
    const [id, q] = hash(), P = CALC.PROYECTO || {}, m = CALC.MODULOS.find((x) => x.id === id);
    if (m) return mostrar(m, q); if (id === 'simulacro') return simulacro(); if (id === 'cuaderno') return cuaderno();
    if (CALC.paginas && CALC.paginas[id] && PAGS().some((x) => x[0] === id)) return pagina(id, q);
    const uno = CALC.MODULOS.find((x) => x.id === P.inicio) || (CALC.MODULOS.length < 4 && CALC.MODULOS[0]); if (uno) return mostrar(uno, q); return pagina('inicio', q);
  }
  /** Marca la página abierta en el menú: deja desplegado solo su grupo y la pone a la vista. */
  const marcar = (id) => {
    let A = null; document.querySelectorAll('#lista a').forEach((a) => { if (a.dataset.id === id) { a.setAttribute('aria-current', 'page'); A = a; } else a.removeAttribute('aria-current'); }); avances(); if (!A) return;
    const d = A.closest('details'), todos = [...document.querySelectorAll('#lista details')]; if (d) todos.forEach((x) => { if (x === d) x.open = true; else if (todos.length > 2) x.open = false; });
    const r = $('riel'), a = A.getBoundingClientRect(), c = r.getBoundingClientRect(); if (r.scrollHeight > r.clientHeight && (a.top < c.top + 8 || a.bottom > c.bottom - 8)) r.scrollTop += a.top - c.top - r.clientHeight / 2;
  };
  const avances = () => { if (CALC.estudio) document.querySelectorAll('#lista a[data-id] .hecho').forEach((i) => { const k = CALC.estudio.avance(i.parentNode.dataset.id); i.style.setProperty('--k', k * 100 + '%'); i.hidden = !k; }); };
  const solo = (id) => { [['modulo'], ['pagina'], ['examen'], ['cuaderno', 'hoja-cuaderno']].forEach(([x, e = x]) => { $(e).hidden = x !== id; }); document.body.dataset.pag = id; if (document.body.classList.contains('pleno')) pleno(); };
  const titulo = (t) => { const b = (CALC.PROYECTO || {}).titulo; document.title = t ? `${F.plano(t)} | ${b}` : b; };
  // El lienzo 3D es uno solo: pasa de la portada al módulo y vuelve.
  const llevar3d = (donde) => { const e = $('escena'); if (e.parentNode !== donde) { donde.prepend(e); CALC.tres.medir(); } };
  function pagina(id, q) {
    marcar(id); solo('pagina'); M = null; const v = $('pagina'); llevar3d($('vista')); v.className = 'pag-' + id; titulo(id === 'inicio' ? '' : (PAGS().find((x) => x[0] === id) || [])[1]); CALC.paginas[id](v, q || {}, app); G.scrollTo(0, 0);
  }
  function simulacro() { marcar('simulacro'); solo('examen'); M = null; titulo('Simulacro de examen'); CALC.simulacro.abrir($('examen')); G.scrollTo(0, 0); }

  function cuaderno() { marcar('cuaderno'); solo('cuaderno'); M = null; titulo('Cuaderno: revisa tu procedimiento'); CALC.cuaderno.abrir($('hoja-cuaderno'), CALC.azar()); G.scrollTo(0, 0); }

  // ---------------------------------------------------------------- Buscador
  const normal = (t) => F.plano(String(t)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const sinTex = (t) => String(t).replace(/\$([^$]+)\$/g, (_, x) => x.replace(/\\operatorname\{(\w+)\}/g, '$1').replace(/\\(?:frac|sqrt|left|right|text)|[\\{}]/g, ' ').replace(/\s+/g, ' ').trim());
  let IDX = null;
  const indice = () => IDX || (IDX = CALC.MODULOS.flatMap((m) => [{ t: m.titulo, s: `Módulo, ${m.grupo === 'comp' ? 'complementario' : m.grupo === 'agua' ? 'aplicación al agua' : 'unidad ' + m.unidad.slice(1)}`, h: `#${m.id}`, k: normal(`${m.corto} ${m.titulo} ${m.idea} ${CALC.est(m).claves || ''}`), w: 3 }, ...(CALC.fun(m).teoria || []).map((x) => ({ t: sinTex(x.t), s: `Teoría de ${F.plano(m.corto)}`, h: `#${m.id};vista=teoria`, k: normal(sinTex(x.t)), w: 1.4 }))])
    .concat((CALC.GLOSARIO || []).map(([t, d]) => ({ t, s: 'Glosario', h: `#glosario;t=${encodeURIComponent(t)}`, k: normal(t), w: 1.6 })), PAGS().map(([id, t, d]) => ({ t, s: 'Herramienta', h: `#${id}`, k: normal(`${t} ${d || ''}`), w: 2 })), (CALC.recorridos ? CALC.recorridos() : []).map((x) => ({ t: x.t, s: `Recorrido de ${x.l.length} temas`, h: `#${x.l[0].id};recorrido=${x.id}`, k: normal(`recorrido ${x.t} ${x.d}`), w: 2 })), [{ t: 'Simulacro de examen', s: 'Herramienta', h: '#simulacro', k: 'simulacro examen seguimiento parcial quiz nota', w: 2 }, { t: 'Cuaderno: revisar mis pasos', s: 'Herramienta', h: '#cuaderno', k: 'cuaderno editor ecuaciones revisar procedimiento pasos corregir taller ejercicio', w: 2 }]));
  function hallar(q) {
    const ps = normal(q).split(/\s+/).filter(Boolean); if (!ps.length) return [];
    return indice().map((x) => { const t = normal(x.t); let n = 0; for (const w of ps) { const i = x.k.indexOf(w); if (i < 0 && !t.includes(w)) return null; n += t.startsWith(w) ? 4 : new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(t) ? 3 : t.includes(w) ? 1.5 : 1; } return { x, n: n * x.w }; }).filter(Boolean).sort((a, b) => b.n - a.n).slice(0, 9).map((o) => o.x);
  }
  CALC.hallar = hallar;
  function buscador() {
    const i = $('busca'), h = $('hallado'); const pinta = () => { const l = hallar(i.value); h.hidden = !i.value.trim(); $('lista').hidden = !h.hidden; h.innerHTML = l.length ? l.map((x) => `<a href="${x.h}">${rico(x.t)}<small>${esc(x.s)}</small></a>`).join('') : '<p>Sin resultados. Prueba con otra palabra: cadena, límite, tangente, optimización, Manning…</p>'; };
    i.oninput = pinta; i.onkeydown = (e) => { if (e.key === 'Enter') { const a = h.querySelector('a'); if (a) a.click(); } else if (e.key === 'ArrowDown') { const a = h.querySelector('a'); if (a) { e.preventDefault(); a.focus(); } } else if (e.key === 'Escape') { i.value = ''; pinta(); } };
    h.onkeydown = (e) => { const a = document.activeElement, n = e.key === 'ArrowDown' ? a.nextElementSibling : e.key === 'ArrowUp' ? a.previousElementSibling || i : null; if (n) { e.preventDefault(); n.focus(); } }; h.onclick = (e) => { if (e.target.closest('a')) { i.value = ''; pinta(); } };
  }

  // ---------------------------------------------------------------- Módulo y pestañas
  const PEST = [['simular', 'Simular', () => true], ['teoria', 'Teoría', (m) => (CALC.fun(m).teoria || []).length], ['practicar', 'Practicar', (m) => CALC.nivelesDe(m).length || CALC.est(m).quiz], ['lab', 'Experimento', (m) => CALC.est(m).practica]];
  function mostrar(m, q) {
    const otro = M !== m; M = m; p = limpio(m, q || (guardado.p || {})[m.id]); marcar(m.id); solo('modulo'); llevar3d($('vista')); titulo(m.titulo); document.body.classList.toggle('sin-escena', !hay3d || !m.escena);
    const rec = q && q.recorrido && CALC.recorrido ? CALC.recorrido(q.recorrido) : null, enRec = rec && rec.l.includes(m), l = enRec ? rec.l : CALC.MODULOS.filter((x) => seg(x) === seg(m)), i = l.indexOf(m), dir = (x) => `#${x.id}${enRec ? ';recorrido=' + rec.id : ''}`;
    $('unidad').textContent = enRec ? `${rec.t}, paso ${i + 1} de ${l.length}` : unidadDe(m); $('titulo').innerHTML = rico(m.titulo); $('idea').innerHTML = rico(m.idea);
    $('casos').innerHTML = (m.escenarios || []).map(([n], i) => `<button type="button" data-caso="${i}">${rico(n)}</button>`).join('');
    $('ojo').innerHTML = m.ojo ? `<h2>Error común</h2><p>${rico(m.ojo)}</p>` : ''; retoAct = null; $('reto').innerHTML = ''; fundamento(m);
    if (CALC.estudio) CALC.estudio.modulo(m, { quiz: $('quiz'), resuelto: $('resuelto'), preguntas: $('preguntas'), practica: $('practica'), propio: $('propio') }, app);
    const ir = (x, t, c) => (x ? `<a href="${dir(x)}" class="${c}" title="${esc(F.plano(x.corto))}" aria-label="${t}: ${esc(F.plano(x.corto))}">${c === 'ant' ? '‹' : '›'}</a>` : `<span class="${c}" aria-hidden="true"></span>`);
    $('pestanas').innerHTML = `<div role="tablist" aria-label="Partes del módulo">${PEST.filter((x) => x[2](m)).map(([v, t]) => `<button type="button" role="tab" id="t-${v}" data-vista="${v}" aria-controls="v-${v}">${t}</button>`).join('')}</div><div class="saltos">${ir(l[i - 1], 'Módulo anterior', 'ant')}${ir(l[i + 1], 'Módulo siguiente', 'sig')}</div>`;
    $('sigue').innerHTML = [[l[i - 1], 'Anterior'], [l[i + 1], 'Siguiente']].map(([x, t]) => (x ? `<a href="${dir(x)}"><small>${t}</small>${rico(x.corto)}</a>` : enRec && t === 'Siguiente' ? '<a href="#inicio"><small>Fin del recorrido</small>Volver al inicio</a>' : '<span></span>')).join('');
    ver3(q && q.vista && PEST.some((x) => x[0] === q.vista && x[2](m)) ? q.vista : 'simular'); pintarControles(); calcular(true); if (CALC.nivelesDe(m).length) nuevoReto(); if (CALC.estudio) { CALC.estudio.marca(m.id, 'v'); avances(); }
    if (otro) { G.scrollTo(0, 0); $('ficha').scrollTop = 0; }
  }
  function ver3(v, subir) {
    vista = v; $('modulo').dataset.vista = v; document.querySelectorAll('#pestanas [data-vista]').forEach((b) => { const s = b.dataset.vista === v; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
    if (v === 'teoria' && CALC.estudio) { CALC.estudio.marca(M.id, 't'); avances(); } if (v === 'simular') CALC.tres.medir(); if (subir) { const y = $('modulo').getBoundingClientRect().top + G.scrollY; if (G.scrollY > y) G.scrollTo(0, y); }
  }

  // ---------------------------------------------------------------- Controles
  const aPos = (c, v) => (c.log ? (Math.log(v / c.min) / Math.log(c.max / c.min)) * 1000 : v), dePos = (c, v) => (c.log ? Number((c.min * (c.max / c.min) ** (v / 1000)).toPrecision(3)) : v);
  const dec = (c) => (c.log ? null : Math.max(0, (String(c.paso || 1).split('.')[1] || '').length)), ver = (c, v) => (c.log ? util(v) : num(v, dec(c)));
  function pintarControles() {
    $('controles').innerHTML = M.controles.filter((c) => !c.si || c.si(p)).map((c) => {
      const id = 'c-' + c.id, et = `<label for="${id}">${rico(c.et)}</label>`, ay = c.ayuda ? `<small>${rico(c.ayuda)}</small>` : '';
      if (c.tipo === 'lista') return `<div class="ctl">${et}<select id="${id}" data-c="${c.id}">${c.ops.map(([v, t]) => `<option value="${esc(v)}"${v === p[c.id] ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>${ay}</div>`;
      if (c.tipo === 'texto') return `<div class="ctl">${et}<input type="text" id="${id}" data-c="${c.id}" value="${esc(p[c.id])}" spellcheck="false" autocapitalize="off">${ay}</div>`;
      if (c.tipo === 'si') return `<div class="ctl si"><input type="checkbox" id="${id}" data-c="${c.id}"${p[c.id] ? ' checked' : ''}><label for="${id}">${rico(c.et)}</label>${ay}</div>`;
      const a = c.log ? 'min="0" max="1000" step="1"' : `min="${c.min}" max="${c.max}" step="${c.paso || 1}"`;
      return `<div class="ctl num">${et}<span class="valor"><input type="text" inputmode="decimal" id="${id}" data-n="${c.id}" value="${ver(c, p[c.id])}"><span>${rico(c.un || '')}</span></span><input type="range" aria-label="${esc(F.plano(c.et))}" data-r="${c.id}" ${a} value="${aPos(c, p[c.id])}" style="--k:${pct(c)}%">${ay}</div>`;
    }).join('');
  }
  const pct = (c) => { const v = aPos(c, p[c.id]); return c.log ? v / 10 : ((v - c.min) / (c.max - c.min)) * 100; };
  function reflejar() { for (const c of M.controles) { if (c.tipo === 'lista') { const l = document.querySelector(`select[data-c="${c.id}"]`); if (l && l.value !== String(p[c.id])) l.value = p[c.id]; continue; } const n = document.querySelector(`[data-n="${c.id}"]`), s = document.querySelector(`[data-r="${c.id}"]`); if (n && document.activeElement !== n) n.value = ver(c, p[c.id]); if (s) { s.value = aPos(c, p[c.id]); s.style.setProperty('--k', pct(c) + '%'); s.setAttribute('aria-valuetext', `${ver(c, p[c.id])} ${F.plano(c.un || '')}`); } } }
  function eventos() {
    const f = $('controles'), ctl = (id) => M.controles.find((c) => c.id === id); f.onsubmit = (e) => e.preventDefault();
    f.addEventListener('input', (e) => {
      const d = e.target.dataset; if (d.r) { const c = ctl(d.r); p[d.r] = dePos(c, Number(e.target.value)); }
      else if (d.n) { const c = ctl(d.n), v = F.leer(e.target.value, c); if (!isFinite(v)) return; p[d.n] = Math.min(c.max, Math.max(c.min, v)); }
      else return; cambio();
    });
    f.addEventListener('change', (e) => {
      const d = e.target.dataset; if (d.n) { reflejarUno(d.n); return; } if (!d.c) return; const c = ctl(d.c);
      p[d.c] = c.tipo === 'si' ? e.target.checked : c.tipo === 'lista' ? c.ops.find((x) => String(x[0]) === e.target.value)[0] : e.target.value; if (c.al) Object.assign(p, c.al(p) || {}); pintarControles(); calcular(true); const n = $('c-' + d.c); if (n) n.focus();
    });
    const reflejarUno = (id) => { const n = document.querySelector(`[data-n="${id}"]`); n.value = ver(ctl(id), p[id]); };
    $('pestanas').addEventListener('click', (e) => { const b = e.target.closest('[data-vista]'); if (b) ver3(b.dataset.vista, true); });
    $('pestanas').addEventListener('keydown', (e) => { const l = [...document.querySelectorAll('#pestanas [data-vista]')], i = l.indexOf(document.activeElement); if (i < 0) return; const n = { ArrowRight: l[(i + 1) % l.length], ArrowLeft: l[(i - 1 + l.length) % l.length], Home: l[0], End: l[l.length - 1] }[e.key]; if (n) { e.preventDefault(); ver3(n.dataset.vista); n.focus(); } });
    $('casos').onclick = $('hud').onclick = (e) => { const b = e.target.closest('[data-caso]'); if (!b) return; p = limpio(M, { ...ini(M), ...M.escenarios[b.dataset.caso][1] }); pintarControles(); calcular(true); };
    $('panel').addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b || !M.panel) return; const k = b.dataset.p, v = b.dataset.v, n = M.panel.al(k, v, p, r); if (n) Object.assign(p, n); calcular(); const x = document.querySelector(`#panel [data-p="${k}"][data-v="${v}"]`); if (x) x.focus(); });
    $('panel').addEventListener('change', (e) => { const i = e.target.closest('input[data-p], select[data-p]'); if (!i || !M.panel) return; const k = i.dataset.p, n = M.panel.al(k, i.value, p, r); if (n) Object.assign(p, n); calcular(); });
    $('acciones').onclick = (e) => { const b = e.target.closest('button'); if (b) ({ copiar, enlace, csv, imprimir: () => G.print(), reiniciar: () => { p = limpio(M, null); pintarControles(); calcular(true); } }[b.dataset.a])(); };
    $('reto').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.nivel) { guardado.nivel = b.dataset.nivel; guardar(); nuevoReto(); const x = document.querySelector(`#reto [data-nivel="${b.dataset.nivel}"]`); if (x) x.focus(); return; } if (b.dataset.a === 'otro') nuevoReto(); else if (b.dataset.a === 'ver') calificar(); });
    for (const x of ['modelo', 'propio']) $(x).addEventListener('click', (e) => { if (e.target.closest('[data-a="cuaderno"]')) { CALC.cuaderno.desde(M.id, p); location.hash = 'cuaderno'; } });
    $('reto').addEventListener('submit', (e) => { e.preventDefault(); calificar(); });
  }
  const cambio = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; if (M) calcular(); }); };

  // ---------------------------------------------------------------- Cálculo y salida
  const valor = (v, o = {}) => (typeof v === 'string' ? rico(v) : o.d !== undefined ? num(v, o.d) : rico(util(v, o.cifras)));
  const lecturas = (l) => l.map(([e, v, u, o]) => `<p><span>${rico(e)}</span><b>${valor(v, o)}</b> ${rico(u || '')}</p>`).join('');
  function calcular(nuevo) {
    try { r = M.calcular(p); $('error').hidden = true; } catch (e) { $('error').textContent = e.message; $('error').hidden = false; if (!r || nuevo) { r = null; } return; }
    reflejar(); $('panel').innerHTML = M.panel ? M.panel.html(r, p) : '';
    const rs = M.resultados(r, p), pr = rs.filter((x) => (x[3] || {}).principal), ot = rs.filter((x) => !(x[3] || {}).principal);
    $('resultados').innerHTML = `<h2>Resultados</h2>` + (pr.length ? `<div class="lecturas">${lecturas(pr)}</div>` : '') + (ot.length ? `<dl>${ot.map(([e, v, u, o]) => `<div><dt>${rico(e)}${o && o.nota ? `<small>${rico(o.nota)}</small>` : ''}</dt><dd>${valor(v, o)} <span>${rico(u || '')}</span></dd></div>`).join('')}</dl>` : ''); $('hud').innerHTML = `<h2>${rico(M.titulo)}</h2><div class="lecturas">${lecturas(pr.length ? pr : rs.slice(0, 2))}</div><div class="casos">${$('casos').innerHTML}</div>`;
    const rv = M.revision ? M.revision(r, p) : [];
    $('revision').innerHTML = rv.length ? `<h2>Revisión</h2><ul class="rev">${rv.map((x) => `<li class="${x.ok === null ? 'nd' : x.ok ? 'ok' : 'mal'}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${x.ok === null ? 'M5 10h10' : x.ok ? 'M4 10.5l4 4 8-9' : 'M5 5l10 10M15 5L5 15'}"/></svg><span><b class="oculto">${x.ok === null ? 'Dato' : x.ok ? 'Cumple' : 'No cumple'}: </b>${rico(x.t)}${x.f ? `<small>${rico(x.f)}</small>` : ''}</span></li>`).join('')}</ul>` : '';
    $('viendo').innerHTML = rico(M.viendo(r, p));
    $('modelo').innerHTML = `<h2>Procedimiento</h2>${CALC.cuaderno.DES[M.id] ? '<div><button type="button" class="btn sec" data-a="cuaderno">Hacerlo yo y revisar mis pasos</button></div>' : ''}` + M.modelo(r, p).map((x) => `<div class="ec"><h3>${rico(x.t)}</h3><div class="gen">${flecha(rico(x.f))}</div>${x.s ? `<div class="sus">${flecha(rico(x.s))}</div>` : ''}</div>`).join('');
    const g = M.grafica ? [].concat(M.grafica(r, p)).filter(Boolean) : []; spec = g;
    if ($('zona-graficas').children.length !== g.length) $('zona-graficas').innerHTML = g.map(() => '<figure><figcaption></figcaption><div class="gr"></div><details><summary>Ver datos</summary><div class="tabla"></div></details></figure>').join('');
    g.forEach((s, i) => { const f = $('zona-graficas').children[i]; f.querySelector('figcaption').innerHTML = rico(s.titulo); CALC.grafica(f.querySelector('.gr'), s); const d = f.querySelector('details'); const t = () => { if (d.open) d.querySelector('.tabla').innerHTML = tabla(CALC.grafica.tabla(spec[i])); }; d.ontoggle = t; t(); });
    if (hay3d && M.escena) { if (nuevo) CALC.tres.mostrar(M.id, M.escena, r, p); else CALC.tres.actualizar(r, p); }
    if (!$('acciones').children.length) $('acciones').innerHTML = [['copiar', 'Copiar resultados'], ...(embebido ? [] : [['enlace', 'Copiar enlace con estos valores'], ['csv', 'Descargar CSV'], ['imprimir', 'Imprimir informe']]), ['reiniciar', 'Restablecer']].map(([a, t]) => `<button type="button" data-a="${a}">${t}</button>`).join('');
    guardar();
  }
  const flecha = (t) => t.replace(/[→⇌←]/g, (c) => `<span class="fl">${c}</span>`);
  const tabla = (t) => `<table><thead><tr>${t[0].map((c) => `<th>${rico(c)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map((f) => `<tr>${f.map((c) => `<td>${typeof c === 'number' ? rico(util(c)) : c === null ? '—' : rico(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

  // ---------------------------------------------------------------- Fundamento teórico, supuestos y fuentes
  const BIB = () => CALC.BIBLIO || {}, porAutor = (l) => [...l].sort((a, b) => F.plano(BIB()[a]).localeCompare(F.plano(BIB()[b]), 'es'));
  CALC.refs = (l) => porAutor(l.filter((k) => BIB()[k])).map((k) => `<li>${rico(BIB()[k])}</li>`).join('');
  function fundamento(m) {
    const { teoria: t = [], supuestos: s = [], fuentes = [] } = CALC.fun(m), f = CALC.refs(fuentes);
    $('teoria').innerHTML = t.length ? `<h2>Fundamento teórico</h2>${t.length > 3 ? `<ol class="indice">${t.map((x, i) => `<li><a href="#tema-${i}" data-tema="${i}">${X(x.t)}</a></li>`).join('')}</ol>` : ''}<div class="cuerpo">${t.map((x, i) => `<section class="tema" id="tema-${i}"><h3>${X(x.t)}</h3>${[].concat(x.p).map((y) => `<p>${X(y)}</p>`).join('')}${x.ec ? [].concat(x.ec).map((e) => `<div class="gen">${CALC.texLargo(e)}</div>`).join('') : ''}${x.d ? `<p class="donde">${X(x.d)}</p>` : ''}</section>`).join('')}</div>` : '';
    $('teoria').onclick = (e) => { const a = e.target.closest('[data-tema]'); if (a) { e.preventDefault(); $('tema-' + a.dataset.tema).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } };
    $('supuestos').innerHTML = s.length ? `<h2>Supuestos y límites del modelo</h2><ul class="lista">${s.map((x) => `<li>${X(x)}</li>`).join('')}</ul>` : '';
    $('fuentes').innerHTML = f ? `<h2>Referencias</h2><ul class="refs">${f}</ul>` : '';
  }

  // ---------------------------------------------------------------- Retos
  function nuevoReto() {
    const L = CALC.nivelesDe(M), nv = L.includes(guardado.nivel) ? guardado.nivel : L.includes('int') ? 'int' : L[L.length - 1]; retoAct = CALC.retoDe(M, nv, CALC.azar());
    $('reto').innerHTML = `<h2>Reto con números al azar</h2>${L.length > 1 ? `<div class="niveles" role="group" aria-label="Nivel del reto">${L.map((k) => `<button type="button" data-nivel="${k}" aria-pressed="${k === nv}">${CALC.NIVELES[k]}</button>`).join('')}</div>` : ''}<p>${rico(retoAct.q)}</p><form class="resp"><label class="oculto" for="resp">Tu respuesta</label><input type="text" id="resp" placeholder="Tu respuesta" autocomplete="off" autocapitalize="off" spellcheck="false"><span>${rico(retoAct.un || '')}</span><button type="submit" class="btn" data-a="ver">Comprobar</button><button type="button" class="btn sec" data-a="otro">Otro reto</button></form><div id="veredicto" role="status"></div>`;
  }
  function calificar() {
    const v = CALC.respuesta($('resp').value), x = retoAct; if (!v.length) { $('veredicto').innerHTML = '<p>Escribe un número o una expresión: 0,25; 3/4; raiz(2); 2pi.</p>'; return; }
    const ok = v.some((n) => Math.abs(n - x.r) <= Math.max(x.abs || 0, (x.tol ?? 0.02) * Math.abs(x.r)) + 1e-9); if (ok && CALC.estudio) { CALC.estudio.marca(M.id, 'r'); avances(); }
    $('veredicto').innerHTML = `<p class="${ok ? 'bien' : 'mal'}"><b>${ok ? 'Correcto.' : `No coincide. La respuesta es ${rico(util(x.r, CALC.cifras(x)))} ${rico(x.un || '')}.`}</b></p><p>${rico(x.e)}</p>`;
  }

  // ---------------------------------------------------------------- Copiar, CSV, enlace, imagen, pantalla completa e informe
  const aviso = (t) => { const a = $('aviso'); a.textContent = t; a.hidden = false; clearTimeout(a._t); a._t = setTimeout(() => { a.hidden = true; }, 2600); };
  const filas = () => { const o = [[F.plano(M.titulo)], ['Entradas']]; M.controles.filter((c) => !c.si || c.si(p)).forEach((c) => o.push([F.plano(c.et), c.tipo === 'lista' ? c.ops.find((x) => x[0] === p[c.id])[1] : c.tipo === 'si' ? (p[c.id] ? 'sí' : 'no') : c.tipo === 'texto' ? p[c.id] : ver(c, p[c.id]), F.plano(c.un || '')])); o.push(['Resultados']); M.resultados(r, p).forEach(([e, v, u, k]) => o.push([F.plano(e), F.plano(typeof v === 'string' ? v : (k || {}).d !== undefined ? num(v, k.d) : util(v)), F.plano(u || '')])); spec.forEach((s) => { o.push([F.plano(s.titulo)]); CALC.grafica.tabla(s).forEach((f) => o.push(f.map((c) => (typeof c === 'number' ? String(Number(c.toPrecision(6))).replace('.', ',') : F.plano(c ?? ''))))); }); return o; };
  const alPortapapeles = (t, ok) => { const alt = () => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); let b = false; try { b = document.execCommand('copy'); } catch (e) { b = false; } a.remove(); aviso(b ? ok : 'El navegador no dejó copiar.'); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => aviso(ok), alt); else alt(); };
  const copiar = () => alPortapapeles(filas().map((f) => f.join('\t')).join('\n'), 'Copiado: pégalo en una hoja de cálculo.');
  const enlaceDe = () => location.href.split('#')[0] + '#' + M.id + (vista !== 'simular' ? `;vista=${vista}` : '') + M.controles.filter((c) => !c.si || c.si(p)).map((c) => `;${c.id}=${encodeURIComponent(p[c.id])}`).join('');
  const enlace = () => alPortapapeles(enlaceDe(), 'Enlace copiado: abre el módulo con estos valores.');
  const bajar = (url, nombre) => { const a = document.createElement('a'); a.href = url; a.download = nombre; a.click(); };
  function csv() { const t = '\ufeff' + filas().map((f) => f.map((c) => (/[;"\n]/.test(c) ? `"${String(c).replace(/"/g, '""')}"` : c)).join(';')).join('\r\n'), u = URL.createObjectURL(new Blob([t], { type: 'text/csv' })); bajar(u, `${M.id}.csv`); setTimeout(() => URL.revokeObjectURL(u), 2000); }
  function foto() { const i = CALC.tres.capturar(); if (i) { bajar(i, `${M ? M.id : 'calculo'}.png`); aviso('Imagen de la escena guardada.'); } }
  // Pantalla completa para exponer: escena, título y resultados principales. Donde el navegador no la permite, ocupa toda la ventana.
  function pleno() {
    const v = !document.body.classList.contains('pleno'); document.body.classList.toggle('pleno', v); const e = document.documentElement;
    if (v && e.requestFullscreen) e.requestFullscreen().catch(() => { /* queda en la ventana */ }); else if (!v && document.fullscreenElement) document.exitFullscreen(); setTimeout(CALC.tres.medir, 60);
  }
  /** Copia en #informe lo que se va a imprimir. */
  function imprimible() {
    const i = $('informe'); if (!$('modulo').hidden) armarInforme(); else i.innerHTML = !$('examen').hidden ? CALC.simulacro.imprimible() : !$('hoja-cuaderno').hidden ? CALC.cuaderno.imprimible() : $('pagina').innerHTML;
    // El recorte de cada gráfica se busca por su id: la copia necesita el suyo, porque el original queda oculto.
    i.querySelectorAll('clipPath').forEach((c) => { const a = c.id; c.id = a + 'i'; i.querySelectorAll(`[clip-path="url(#${a})"]`).forEach((x) => x.setAttribute('clip-path', `url(#${a}i)`)); });
  }
  /** La misma gráfica dibujada para el papel, con un ancho fijo: así no depende del tamaño de la pantalla. */
  const enPapel = (spec, w, alto) => { const t = document.createElement('div'); t.style.cssText = `position:absolute;left:-9999px;top:0;width:${w}px`; document.body.appendChild(t); CALC.grafica(t, { ...spec, alto }); const h = t.innerHTML; t.remove(); return h; };
  function armarInforme() {
    if (!M || !r) return; const P = CALC.PROYECTO, img = hay3d && M.escena ? CALC.tres.capturar() : null, g = [...document.querySelectorAll('#zona-graficas figure')].map((f) => `<figure><figcaption>${f.querySelector('figcaption').innerHTML}</figcaption><div class="gr">${enPapel(f.querySelector('.gr')._spec, 590, 250)}</div></figure>`).join('');
    const cab = `<h1>${rico(M.titulo)}</h1><p>${esc([P.titulo, P.curso, P.institucion, (P.autores || []).join(', '), new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join('. '))}.${P.enlace ? ` ${esc(P.enlace)}#${M.id}` : ''}</p>`;
    if (vista === 'lab' && CALC.est(M).practica) {
      // innerHTML copia los valores iniciales de las casillas, no lo que la persona escribió.
      $('practica').querySelectorAll('input').forEach((i) => i.setAttribute('value', i.value)); $('practica').querySelectorAll('option').forEach((o) => o.toggleAttribute('selected', o.selected));
      $('informe').innerHTML = `${cab}<p class="firma"><span>Nombre:</span><span>Grupo:</span><span>Fecha:</span></p>${$('practica').innerHTML}`;
      const o = $('practica').querySelectorAll('.gr'); $('informe').querySelectorAll('.guia .gr').forEach((x, k) => { if (o[k] && o[k]._spec) x.innerHTML = enPapel(o[k]._spec, 460, 190); }); return;
    }
    $('informe').innerHTML = `${cab}${img ? `<img src="${img}" alt="Escena 3D">` : ''}<p>${$('viendo').innerHTML}</p><h2>Entradas</h2><table>${M.controles.filter((c) => !c.si || c.si(p)).map((c) => `<tr><td>${rico(c.et)}</td><td>${c.tipo === 'lista' ? esc(c.ops.find((x) => x[0] === p[c.id])[1]) : c.tipo === 'si' ? (p[c.id] ? 'sí' : 'no') : c.tipo === 'texto' ? esc(p[c.id]) : ver(c, p[c.id])} ${rico(c.un || '')}</td></tr>`).join('')}</table>${$('resultados').innerHTML}${$('revision').innerHTML}${$('modelo').innerHTML}${g}${$('teoria').innerHTML.replace(/<ol class="indice">.*?<\/ol>/s, '')}${$('supuestos').innerHTML}${$('fuentes').innerHTML}`;
  }
  function pie(P) {
    const a = (P.autores || []).join(', '), d = (P.docentes || []).join(', ');
    $('pie').innerHTML = [[a && `${P.autores.length > 1 ? 'Autores' : 'Autor'}: ${esc(a)}.`, d && `${P.docentes.length > 1 ? 'Docentes' : 'Docente'}: ${esc(d)}.`, (a || d) && P.periodo && esc(P.periodo) + '.'].filter(Boolean).join(' '), 'Herramienta de estudio: los modelos son simplificados y no reemplazan un diseño ni un aforo.'].filter(Boolean).map((x) => `<p>${x}</p>`).join('');
  }
  const app = (CALC.app = { $, guardado, escribir, seg, GRUPOS, embebido, valor, flecha, tabla, aviso, X, copiar: alPortapapeles, avances, unidadDe, normal, llevar3d, hay3d: () => hay3d });
  // Acceso para pruebas y documentación.
  CALC.lab = { estado: () => ({ id: M && M.id, p: { ...p }, r, vista }), poner: (q) => { p = limpio(M, { ...p, ...q }); pintarControles(); calcular(true); }, ir: (id) => { location.hash = id; }, ver: (v) => ver3(v), tres: () => hay3d && !!(M && M.escena), informe: armarInforme };
})(typeof window !== 'undefined' ? window : globalThis);

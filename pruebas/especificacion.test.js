// node --test pruebas/especificacion.test.js   ·   Que el laboratorio cumpla su especificación (specs/) y que los documentos digan lo mismo que el código.
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const RAIZ = path.join(__dirname, '..'), leer = (f) => fs.readFileSync(path.join(RAIZ, f), 'utf8'), hay = (f) => fs.existsSync(path.join(RAIZ, f));
const SPECS = fs.readdirSync(path.join(RAIZ, 'specs')).sort(), DOCS = SPECS.flatMap((d) => ['spec', 'plan', 'tasks'].map((x) => `specs/${d}/${x}.md`));
const PRUEBAS = fs.readdirSync(__dirname).filter((f) => f.includes('.test.')).map((f) => path.relative(RAIZ, path.join(__dirname, f)));

test('cada requisito tiene una prueba que lo nombra', () => {
  const ids = SPECS.flatMap((d) => [...leer(`specs/${d}/spec.md`).matchAll(/^- \*\*(FR-\d{3})\*\*/gm)].map((m) => m[1]));
  const citados = new Set(PRUEBAS.flatMap((f) => [...leer(f).matchAll(/\btest\(\s*(['"`])(.*?)\1/g)]).flatMap((m) => m[2].match(/FR-\d{3}/g) || []));
  assert.ok(ids.length, 'no hay requisitos'); assert.equal(new Set(ids).size, ids.length, 'hay números repetidos');
  assert.deepEqual(ids.filter((id) => !citados.has(id)), [], 'requisitos sin prueba'); assert.deepEqual([...citados].filter((id) => !ids.includes(id)), [], 'pruebas de requisitos que no existen');
});
test('la constitución, las especificaciones, los planes y las tareas están completos', () => {
  for (const f of ['.specify/memory/constitution.md', ...DOCS]) assert.doesNotMatch(leer(f), /\[[A-Z][A-Z0-9_ #]{3,}\]|NEEDS CLARIFICATION|ACTION REQUIRED/, f);
});
test('los archivos que nombran los documentos existen', () => {
  for (const f of ['CLAUDE.md', '.specify/memory/constitution.md', ...DOCS]) for (const [, x] of leer(f).matchAll(/`((?:\.?[A-Za-z_][\w-]*\/)+[\w.-]*|[\w-]+\.(?:js|mjs|html|json|md|css|py))`/g)) assert.ok(hay(x), `${f} nombra ${x}, que no existe`);
});

// ---------------------------------------------------------------- Requisitos que ya comprueba motor.test.js
const motor = leer('pruebas/motor.test.js');
/** La cuenta la hace motor.test.js; aquí se vigila que esa prueba siga existiendo. */
const enMotor = (...nombres) => () => { for (const n of nombres) assert.ok(motor.includes(`test('${n}'`) || motor.includes(`test(\`${n}\``), `motor.test.js ya no tiene «${n}»`); };
test('FR-001: cada módulo presenta su idea, su error común y controles que empiezan en un valor permitido', enMotor('módulo ${m.id}: contrato'));
test('FR-002: cada caso de ejemplo da resultados, ecuaciones y gráficas completos', enMotor('módulo ${m.id}: casos de ejemplo'));
test('FR-003: con cualquier combinación hay resultado o una explicación', enMotor('módulo ${m.id}: 400 combinaciones al azar y los extremos'));
test('FR-006: se entienden coma, punto, miles y notación científica', enMotor('se entienden las formas de escribir un número'));
test('FR-007: cada reto acepta la respuesta que muestra', enMotor('módulo ${m.id}: retos', 'retos en tres niveles: todos los módulos los tienen y la respuesta coincide con otra cuenta'));
test('FR-008: la teoría, las preguntas y los problemas resueltos están completos', enMotor('cada módulo tiene fundamento, supuestos, preguntas con respuesta y fuentes que existen', 'preguntas de teoría: cinco por módulo, cuatro opciones distintas y explicación', 'problemas resueltos: enunciado, pasos y respuesta'));
test('FR-010: el simulacro no repite y reconoce la respuesta correcta', enMotor('simulacro: arma, califica y no repite'));
test('FR-012: calculadoras y glosario responden', enMotor('calculadoras: cada una responde con sus valores iniciales y con sus ejemplos', 'glosario: sin repetidos, con definición y con un módulo que existe'));
test('FR-020: derivadas, límites y avisos del lector de funciones', enMotor('derivada exacta frente a derivada numérica', 'límites de referencia', 'el lector de funciones avisa con claridad'));
test('FR-021: retos en tres niveles con otra cuenta', enMotor('retos en tres niveles: todos los módulos los tienen y la respuesta coincide con otra cuenta'));
test('FR-022: el cuaderno juzga cada línea y nombra el error', enMotor('el revisor juzga bien cada línea y nombra el error', 'problemas con texto: reconoce líneas correctas y errores típicos'));
test('FR-023: los problemas con texto se aceptan y coinciden con otro método', enMotor('problemas con texto: la solución por etapas se acepta completa', 'problemas con texto: la respuesta coincide con otro método'));
test('FR-024: del módulo al cuaderno con los mismos datos', enMotor('del módulo al cuaderno', 'cada módulo con cuaderno abre un enunciado que se puede leer', 'los módulos abren su problema en el cuaderno con los mismos datos'));
test('FR-025: los ejercicios se leen y las expresiones no cambian', enMotor('ejercicios del cuaderno: se leen, y la solución del motor se acepta', 'de texto a LaTeX y de vuelta: la expresión no cambia'));
test('FR-026: la hoja de cada experimento calcula y avisa', enMotor('experimentos: la hoja calcula con los datos del ejemplo y avisa si faltan'));
test('FR-027: las cónicas se clasifican bien aunque estén giradas', enMotor('cónicas: clasificar deshace general() y los puntos cumplen la ecuación'));
test('FR-028: ninguna dirección baja la página al abrirla', enMotor('ninguna dirección coincide con el id de un elemento: el navegador bajaría la página al abrirla'));

// ---------------------------------------------------------------- El laboratorio, cargado como lo carga la página
const index = leer('index.html'), SCRIPTS = [...index.matchAll(/<script src="(js\/[^"?]+)/g)].map((m) => m[1]);
globalThis.window = globalThis; SCRIPTS.filter((f) => !/graficas/.test(f)).forEach((f) => require(path.join(RAIZ, f)));
const LAB = globalThis.CALC, valor = (x) => (typeof x === 'function' ? x() : x), estudio = (m) => ({ ...LAB.fun(m), ...LAB.est(m) });
const archivos = (d, ext) => fs.readdirSync(path.join(RAIZ, d), { recursive: true }).map((f) => path.posix.join(d, String(f).replace(/\\/g, '/'))).filter((f) => f.endsWith(ext)).sort();
const FUENTES = archivos('css', '.css').flatMap((f) => [...leer(f).matchAll(/url\(\s*['"]?([^'")]+)/g)].map((m) => m[1]).filter((u) => !/^(data:|#)/.test(u)).map((u) => [f, path.posix.join(path.posix.dirname(f), u)]));

test('FR-004: cada cálculo de referencia coincide y dice de dónde sale', () => { const l = LAB.verificar(); assert.ok(l.length > 50, String(l.length)); for (const c of l) assert.ok(c.ok && String(c.fuente || '').length > 3, `${c.que}: ${c.fuente}`); });
test('FR-008: cada módulo trae teoría, supuestos, problema resuelto, preguntas y fuentes', () => {
  for (const m of LAB.MODULOS) { const e = estudio(m); for (const k of ['teoria', 'supuestos', 'quiz', 'preguntas', 'fuentes']) assert.ok((e[k] || []).length, `${m.id}: sin ${k}`); assert.ok(valor(e.resuelto), `${m.id}: sin problema resuelto`); }
});
test('FR-013: abre desde una copia descargada y no pide nada a otros sitios', () => {
  const l = [...index.matchAll(/<(?:script|link|img|iframe|source)\b[^>]*?\b(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:')); assert.ok(l.length > 20);
  for (const u of l) { assert.doesNotMatch(u, /^(?:[a-z]+:)?\/\//i, `index.html pide ${u}`); assert.ok(hay(u.replace(/\?.*/, '')), `falta ${u}`); }
  for (const [f, u] of FUENTES) { assert.doesNotMatch(u, /^[a-z]+:/i, `${f} pide ${u}`); assert.ok(hay(u), `${f}: falta ${u}`); }
});
test('FR-014: después de la primera visita, publicado, abre sin conexión', async () => {
  // Un navegador de mentira: la red sale de esta carpeta y la copia es un Map. Se instala con red y luego se corta.
  const base = 'https://ejemplo.github.io/laboratorio/', copia = new Map(), oye = {}; let red = true;
  const url = (q) => new URL(typeof q === 'string' ? q : q.url, base).href, sinV = (u) => u.replace(/\?.*$/, '');
  const pedir = async (q) => { if (!red) throw new TypeError('sin conexión'); const f = decodeURIComponent(new URL(url(q)).pathname.replace('/laboratorio/', '')) || 'index.html'; return hay(f) ? new Response(fs.readFileSync(path.join(RAIZ, f))) : new Response('', { status: 404 }); };
  const caja = {
    put: async (q, r) => { copia.set(url(q), r); }, add: async (q) => { const r = await pedir(q); if (!r.ok) throw new Error(url(q)); copia.set(url(q), r); }, delete: async (q) => copia.delete(url(q)),
    match: async (q, o) => { const u = url(q), k = [...copia.keys()].find((x) => (o && o.ignoreSearch ? sinV(x) === sinV(u) : x === u)); return k && copia.get(k).clone(); },
    keys: async (q) => [...copia.keys()].filter((x) => sinV(x) === sinV(url(q))).map((x) => ({ url: x })),
  };
  const yo = { addEventListener: (t, f) => { oye[t] = f; }, skipWaiting() {}, clients: { claim: async () => {} } };
  require('node:vm').runInNewContext(leer('sw.js'), { self: yo, caches: { open: async () => caja }, fetch: pedir, URL, Response, location: new URL(base) });
  const espera = []; oye.install({ waitUntil: (p) => espera.push(p) }); await Promise.all(espera); red = false;
  for (const u of ['./', 'index.html', 'app.webmanifest', ...[...index.matchAll(/(?:src|href)="((?:js|css|lib)\/[^"]+)"/g)].map((m) => m[1]), ...FUENTES.map((x) => x[1])]) {
    let r; oye.fetch({ request: { url: url(u), method: 'GET', mode: 'no-cors' }, respondWith: (p) => { r = p; }, waitUntil() {} }); r = await r; assert.ok(r && r.ok, `sin conexión falta ${u}`);
  }
});
test('FR-015: lo que hace el estudiante no sale de su navegador', () => {
  for (const f of SCRIPTS) assert.doesNotMatch(leer(f), /\bfetch\s*\(|\bimportScripts\s*\(|XMLHttpRequest|sendBeacon|new WebSocket|EventSource|document\.cookie/, f);
  assert.doesNotMatch(index, /<form[^>]*\baction=/i);
});
test('FR-016: si el equipo no puede con el 3D, lo dice y sigue calculando', () => {
  const antes = globalThis.THREE; globalThis.THREE = { WebGLRenderer: class { constructor() { throw new Error('sin WebGL'); } } };
  try { assert.equal(LAB.tres.iniciar({}), false); } finally { globalThis.THREE = antes; }
  assert.match(index, /id="sin3d"[^>]*>[^<]*Los cálculos, las gráficas y los retos funcionan igual/);
});
test('FR-018: todos los archivos salen con la versión que corresponde a su contenido', () => {
  const v = new Set([...index.matchAll(/(?:src|href)="(?:js|css|lib)\/[^"?]+\.(?:js|css)(\?v=\w+)?"/g)].map((m) => m[1])); assert.equal(v.size, 1, 'hay versiones mezcladas');
  assert.deepEqual([...v], [`?v=${require('./version.js').version()}`], 'falta renovar la versión: node pruebas/version.js');
});
test('FR-019: el README dice las cantidades que hay de verdad', () => {
  const M = LAB.MODULOS, suma = (f) => M.reduce((a, m) => a + f(m), 0), con = (k) => suma((m) => (estudio(m)[k] ? 1 : 0));
  assert.deepEqual(leer('README.md').match(/<!-- cuentas -->(.*?)<!-- \/cuentas -->/s)[1].match(/\d+/g).map(Number), [M.length, suma((m) => estudio(m).quiz.length), con('resuelto'), suma((m) => ['bas', 'int', 'av'].reduce((a, n) => a + LAB.retosDe(m, n).length, 0)), con('practica'), Object.keys(LAB.planteo.PROB).length, LAB.verificar().length]);
});
test('FR-009: el simulacro de cada seguimiento solo pregunta temas de sus dos unidades', () => {
  for (const [s, u] of [['s1', ['U1', 'U2']], ['s2', ['U3', 'U4']], ['s3', ['U5', 'U6']]]) { for (const m of LAB.MODULOS.filter((x) => x.grupo === s)) assert.ok(u.includes(m.unidad), `${m.id} es ${m.unidad} y está en ${s}`); for (let c = 1; c <= 20; c++) for (const x of LAB.simulacro.armar(s, 10, LAB.azar(c), 'mix', 'mix')) assert.equal(x.m.grupo, s, x.q); }
});
test('FR-011: el mismo código da el mismo examen', () => { const q = (c) => LAB.simulacro.armar('s2', 10, LAB.azar(c), 'mix', 'mix').map((x) => x.q).join('|'); assert.equal(q(2026), q(2026)); assert.notEqual(q(2026), q(2027)); });

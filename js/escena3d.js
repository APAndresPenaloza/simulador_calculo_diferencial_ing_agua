/* Escena 3D: un solo lienzo con luz de estudio y sombras, piezas listas para armar y cámara que se gira con el dedo, el ratón o el teclado.
   Los módulos usan CALC.tres (aquí, T). Si no hay WebGL, iniciar() devuelve false y el resto de la página sigue funcionando. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), T = (CALC.tres = {});
  let ren, esc, cam, cont, luz, mesa, act = null, visible = true, quieto = false, ult = 0, reloj = 0, pedido = 0, sucio = true, lentos = 0;
  const letreros = [];
  const orb = { az: 0.6, pol: 1.15, dist: 9, x: 0, y: 0, min: 2.6, max: 34, tocado: false, va: 0, vp: 0, mano: false };
  const suave = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const col = (c) => new THREE.Color(c).convertSRGBToLinear();
  const PI = Math.PI;

  // ------------------------------------------------------------ Arranque, luz y cámara
  T.iniciar = (el) => {
    cont = el;
    if (!G.THREE) return false;
    try { ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return false; }
    ren.setPixelRatio(Math.min(2, G.devicePixelRatio || 1)); ren.outputEncoding = THREE.sRGBEncoding;
    // Curva propia: comprime solo las luces altas y conserva el tono, para que el color de cada curva sea el mismo que en las gráficas.
    THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\([^}]*\}/, 'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float m = max( color.r, max( color.g, color.b ) ); float f = m < 0.52 ? m : 0.52 + 0.46 * ( 1.0 - exp( - ( m - 0.52 ) / 0.46 ) ); return color * ( f / max( m, 0.0001 ) ); }');
    ren.toneMapping = THREE.CustomToneMapping; ren.toneMappingExposure = 0.92;
    ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
    const cv = ren.domElement; cv.tabIndex = 0; cv.setAttribute('role', 'img'); el.prepend(cv);
    esc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(34, 1, 0.1, 120); esc.fog = new THREE.Fog(col('#3a2b70'), 8, 30);
    esc.add(new THREE.HemisphereLight(0xf0ecff, 0x2c2152, 0.34));
    luz = new THREE.DirectionalLight(0xfff4e6, 1.5); luz.position.set(4.6, 10, 6.2); luz.castShadow = true; luz.shadow.mapSize.set(1024, 1024); luz.shadow.radius = 4; luz.shadow.bias = -0.0012; luz.shadow.normalBias = 0.06;
    Object.assign(luz.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 }); esc.add(luz);
    const contra = new THREE.DirectionalLight(0xa9defa, 0.75); contra.position.set(-6, 4, -7); esc.add(contra);
    ambiente(); mesa = bancada(); esc.add(mesa); controles(cv);
    new ResizeObserver(medir).observe(el); medir();
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; pedir(); }, { threshold: 0.02 }).observe(el);
    document.addEventListener('visibilitychange', pedir);
    // Los letreros se dibujan en un lienzo: cuando llegan las letras de la página, se dibujan otra vez.
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 64px Archivo'), document.fonts.load('600 64px Primas', '′')]).then(() => { letreros.forEach((s) => { const t = s.userData.t; s.userData.t = null; s.texto(t); }); sucio = true; pedir(); }).catch(() => {});
    return true;
  };
  // Reflejos de estudio: cuarto oscuro con un difusor en el techo y dos tiras verticales, que dibujan las líneas de brillo del vidrio.
  function ambiente() {
    try {
      const s = new THREE.Scene(), g = new THREE.BoxGeometry(1, 1, 1), m = (c, i) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide });
      const pared = new THREE.Mesh(g, m('#786d9a', 0.42)); pared.scale.set(20, 13, 20); s.add(pared);
      [[0, 6.3, 0, 8, 0.1, 5, 5.2, '#ffffff'], [-9.8, 0.8, 3, 0.1, 8, 1.6, 6.5, '#f3fbff'], [-9.8, 0.8, 6.4, 0.1, 8, 0.5, 4, '#f3fbff'], [8.2, 1.2, 9.8, 1.8, 8, 0.1, 4.6, '#fff6e8'], [9.8, 0.5, -5, 0.1, 6, 2.4, 1.6, '#dcd6fb'], [0, -6.4, 0, 14, 0.1, 14, 0.1, '#241a45']].forEach(([x, y, z, a, b, c, i, k]) => { const v = new THREE.Mesh(g, m(k, i)); v.position.set(x, y, z); v.scale.set(a, b, c); s.add(v); });
      const p = new THREE.PMREMGenerator(ren); esc.environment = p.fromScene(s, 0.02).texture; p.dispose();
    } catch (e) { /* sin reflejos */ }
  }
  // Mesón: un disco que recibe las sombras y se pierde en el fondo. Aparece solo si la escena apoya algo en y = 0.
  function bancada() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 20, 128, 128, 126); g.addColorStop(0, '#fff'); g.addColorStop(0.22, '#cfcfcf'); g.addColorStop(0.48, '#6a6a6a'); g.addColorStop(0.75, '#1f1f1f'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const m = new THREE.Mesh(new THREE.CircleGeometry(1, 72), new THREE.MeshStandardMaterial({ color: col('#3d2f73'), roughness: 0.62, metalness: 0, transparent: true, opacity: 0.85, alphaMap: new THREE.CanvasTexture(c), depthWrite: false, envMapIntensity: 0.32, fog: false }));
    m.rotation.x = -PI / 2; m.receiveShadow = true; m.renderOrder = -6; m.visible = false; return m;
  }
  function medir() { const w = cont.clientWidth, h = cont.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); sucio = true; if (quieto) dibujar(); else pedir(); }
  T.medir = () => { if (ren) medir(); };
  T.interno = () => ({ ren, esc, cam, luz, mesa, orb });
  const polar = (v) => Math.max(0.2, Math.min(1.72, v));
  function controles(cv) {
    const p = new Map(); let d0 = 0, tm = 0;
    cv.addEventListener('pointerdown', (e) => { p.set(e.pointerId, [e.clientX, e.clientY]); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* puntero ya liberado */ } orb.tocado = true; orb.mano = true; orb.va = orb.vp = 0; tm = e.timeStamp; if (p.size === 2) { const [a, b] = [...p.values()]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    cv.addEventListener('pointermove', (e) => {
      const q = p.get(e.pointerId); if (!q) return;
      const dx = e.clientX - q[0], dy = e.clientY - q[1], dt = Math.max(8, e.timeStamp - tm); tm = e.timeStamp; p.set(e.pointerId, [e.clientX, e.clientY]);
      if (p.size === 2) { const [a, b] = [...p.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d0) T.acercar(d0 / d); d0 = d; }
      else { orb.az -= dx * 0.008; orb.pol = polar(orb.pol - dy * 0.006); orb.va = -(dx * 8) / dt; orb.vp = -(dy * 6) / dt; }
      sucio = true; pedir();
    });
    const fin = (e) => { p.delete(e.pointerId); d0 = 0; if (!p.size) { orb.mano = false; if (e.timeStamp - tm > 60 || !suave()) orb.va = orb.vp = 0; pedir(); } }; cv.addEventListener('pointerup', fin); cv.addEventListener('pointercancel', fin);
    cv.addEventListener('wheel', (e) => { if (!e.ctrlKey && document.activeElement !== cv) return; e.preventDefault(); T.acercar(Math.exp(e.deltaY * 0.001)); }, { passive: false });
    cv.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1] }[e.key]; if (k) { orb.az += k[0]; orb.pol = polar(orb.pol + k[1]); } else if (e.key === '+') T.acercar(0.9); else if (e.key === '-') T.acercar(1.1); else return; e.preventDefault(); orb.tocado = true; sucio = true; pedir(); });
  }
  T.acercar = (k) => { orb.dist = Math.max(orb.min, Math.min(orb.max, orb.dist * k)); sucio = true; pedir(); };
  T.centrar = () => { if (act) Object.assign(orb, { az: 0.6, pol: 1.15, dist: 9, x: 0, y: 0 }, act.cam, { tocado: false, va: 0, vp: 0 }); sucio = true; pedir(); };

  // ------------------------------------------------------------ Ciclo de dibujo
  function pedir() { if (ren && !quieto && !pedido && visible && !document.hidden) { ult = 0; pedido = requestAnimationFrame(paso); } }
  function paso(ms) {
    pedido = 0; if (quieto || !visible || document.hidden) return;
    const real = ult ? (ms - ult) / 1000 : 0.016, dt = Math.min(0.05, real); if (ult) rinde(real); ult = ms;
    const s = suave(), mueve = s && act && act.animar, gira = s && act && act.cam.gira && !orb.tocado; if (mueve) { reloj += dt; act.animar(act.o, reloj, dt); }
    if (gira) orb.az += act.cam.gira * dt;
    const inercia = !orb.mano && Math.abs(orb.va) + Math.abs(orb.vp) > 0.02; if (inercia) { orb.az += orb.va * dt; orb.pol = polar(orb.pol + orb.vp * dt); const k = Math.exp(-dt * 4.5); orb.va *= k; orb.vp *= k; }
    if (mueve || gira || inercia || sucio) dibujar();
    if (mueve || gira || inercia) pedido = requestAnimationFrame(paso);
  }
  // En equipos lentos baja primero la resolución y luego las sombras, en lugar de dejar la escena a saltos.
  function rinde(dt) {
    lentos = dt > 0.042 && dt < 0.5 ? lentos + 1 : Math.max(0, lentos - 0.5); if (lentos < 45) return; lentos = 0; const pr = ren.getPixelRatio();
    if (pr > 1) { ren.setPixelRatio(Math.max(1, pr * 0.7)); medir(); } else if (luz.castShadow) luz.castShadow = false;
  }
  function dibujar() {
    sucio = false; if (!act) return;
    // En pantallas angostas la cámara se aleja lo necesario para que quepa el ancho de la escena (cam.ancho).
    const c = act.cam, cabe = c.ancho ? (c.ancho * 1.06) / (2 * Math.tan((cam.fov * PI) / 360) * cam.aspect) / (c.dist || 9) : cam.aspect < 1 ? 1 / Math.max(0.55, cam.aspect) : 1, r = orb.dist * Math.max(1, cabe), s = Math.sin(orb.pol);
    cam.position.set(orb.x + r * s * Math.sin(orb.az), orb.y + r * Math.cos(orb.pol), r * s * Math.cos(orb.az)); cam.lookAt(orb.x, orb.y, 0); esc.fog.near = r * 1.02; esc.fog.far = r * 2.5; ren.render(esc, cam);
  }
  const guardadas = new Map();
  // Lo opaco da sombra; lo transparente no, porque un vidrio con sombra negra se ve falso.
  const sombrear = (g) => g.traverse((m) => { if (m.isMesh && m.castShadow === false && !m.userData.sinSombra && m.material && !m.material.transparent && m.material.isMeshStandardMaterial) { m.castShadow = true; m.receiveShadow = !m.isInstancedMesh; } });
  /** Muestra la escena de un módulo; la crea la primera vez. def: { cam: { az, pol, dist, x, y, ancho, gira }, mesa, crear(T, g, r, p) → o, actualizar(o, r, p), animar(o, t, dt) }. */
  T.mostrar = (id, def, r, p) => {
    if (!ren) return;
    if (act) act.g.visible = false;
    let a = guardadas.get(id);
    if (!a) {
      const g = new THREE.Group(); esc.add(g); apoyos = 0; piso = null; a = { g, def, cam: def.cam || {}, o: def.crear(T, g, r, p) || {} }; a.animar = def.animar && ((o, t, dt) => def.animar(o, t, dt));
      a.mesa = def.mesa === undefined ? (apoyos ? 7.5 : 0) : def.mesa === true ? 7.5 : Number(def.mesa) || 0; a.piso = def.piso ?? piso ?? -0.012; guardadas.set(id, a);
    }
    a.g.visible = true; act = a; mesa.visible = a.mesa > 0; mesa.scale.setScalar(a.mesa || 1); mesa.position.y = a.piso; if (def.actualizar) def.actualizar(a.o, r, p); sombrear(a.g); T.centrar();
  };
  let apoyos = 0, piso = null; // cuántas piezas con base se crearon en la escena actual y a qué altura está el piso
  T.apoyo = (y) => { apoyos++; piso = y; };
  T.actualizar = (r, p) => { if (act && act.def.actualizar) { act.def.actualizar(act.o, r, p); sombrear(act.g); } if (act && !suave() && act.animar) act.animar(act.o, reloj, 0.3); sucio = true; pedir(); };
  T.quieto = (q) => { quieto = q; if (!q) pedir(); };
  /** Avanza y dibuja n cuadros a mano: sirve para pruebas, capturas e informes. */
  T.cuadro = (n = 1, dt = 0.033) => { if (!ren || !act) return; for (let i = 0; i < n; i++) { reloj += dt; if (act.animar) act.animar(act.o, reloj, dt); } dibujar(); };
  /** PNG de la escena con su fondo. */
  T.capturar = () => {
    if (!ren || !act) return null; dibujar(); const s = ren.domElement, c = document.createElement('canvas'); c.width = s.width; c.height = s.height; const x = c.getContext('2d'), g = x.createRadialGradient(c.width / 2, c.height * 0.4, 0, c.width / 2, c.height * 0.4, c.width * 0.62);
    g.addColorStop(0, '#4d3c8c'); g.addColorStop(1, '#2a1f4f'); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); x.drawImage(s, 0, 0); return c.toDataURL('image/png');
  };

  // ------------------------------------------------------------ Materiales
  const mats = new Map(), geos = new Map();
  const geo = (k, f) => { if (!geos.has(k)) geos.set(k, f()); return geos.get(k); };
  T.col = col; T.geo = geo;
  // Tres acabados sobre el material estándar: vidrio (borde opaco, centro casi invisible), líquido (más color donde la luz recorre más agua) y sólido con un filo de luz.
  const NV = 'float nv = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);\n', FIN = 'float br = max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b);\nfloat alfa = clamp(base + br * 0.85, 0.0, 0.97);\ngl_FragColor = vec4((totalDiffuse * base + totalEmissiveRadiance * base + totalSpecular * 0.9) / max(alfa, 0.001), alfa);';
  const ACABADO = {
    vidrio: NV + 'float base = clamp(diffuseColor.a * mix(0.34, 4.4, pow(1.0 - nv, 2.3)), 0.0, 0.8);\n' + FIN,
    burbuja: NV + 'float base = clamp(diffuseColor.a * mix(0.10, 1.5, pow(1.0 - nv, 1.7)), 0.0, 0.95);\n' + FIN,
    liquido: NV + 'float base = 1.0 - pow(max(0.0, 1.0 - diffuseColor.a), 0.42 + 1.05 * nv);\n' + FIN,
    solido: NV + 'outgoingLight += vec3(0.17, 0.13, 0.28) * pow(1.0 - nv, 3.2);\n#include <output_fragment>',
  };
  const REFLEJO = { vidrio: 1, burbuja: 1, liquido: 0.5, solido: 0.55, mate: 0.5 };
  T.acabado = (m, tipo) => { m.envMapIntensity = REFLEJO[tipo] ?? 0.6; if (!ACABADO[tipo]) return m; m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <output_fragment>', ACABADO[tipo]); }; m.customProgramCacheKey = () => 'q3-' + tipo; m.userData.acabado = tipo; return m; };
  /** Material; con { op } menor que 1 es transparente. propio: true para poder cambiarle el color sin afectar a otros. acabado: 'vidrio' | 'liquido' | 'burbuja' | 'solido' | 'mate'. */
  T.mat = (color, { op = 1, rug = 0.38, met = 0, emis = 0, propio = false, lado, acabado } = {}) => {
    const ac = acabado || (op >= 0.95 ? 'solido' : rug <= 0.15 && op < 0.3 ? 'vidrio' : rug <= 0.15 ? 'liquido' : 'mate'), k = [color, op, rug, met, emis, lado, ac].join(); if (!propio && mats.has(k)) return mats.get(k);
    const m = new THREE.MeshStandardMaterial({ color: col(color), roughness: rug, metalness: met, transparent: op < 1, opacity: op, depthWrite: op >= 0.95, side: lado === 2 ? THREE.DoubleSide : THREE.FrontSide });
    if (emis) { m.emissive = col(color); m.emissiveIntensity = emis; } T.acabado(m, ac); if (!propio) mats.set(k, m); return m;
  };
  const poner = (m, x, y, z) => { m.position.set(x, y, z); return m; };
  const malla = (g, m) => new THREE.Mesh(g, m), v2 = (l) => l.map(([x, y]) => new THREE.Vector2(x, y));
  const textura = (w, h, pinta) => { const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 8; return t; };

  // ------------------------------------------------------------ Piezas simples
  /** n copias de una pieza en una sola llamada de dibujo: gotas, hierba, piedras, casas. pon(i, x, y, z, escala, giroX, giroY, giroZ) ubica una y tono(i, color) la pinta; con escala 0 no se ve. */
  T.copias = (geom, mat, n) => {
    const m = new THREE.InstancedMesh(geom, mat, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(); m.frustumCulled = false;
    m.pon = (i, x, y, z, k = 1, rx = 0, ry = 0, rz = 0) => { if (typeof k === 'number') s.setScalar(Math.max(k, 1e-5)); else s.set(k[0], k[1], k[2]); m.setMatrixAt(i, M.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), s)); m.instanceMatrix.needsUpdate = true; return m; };
    m.tono = (i, c) => { m.setColorAt(i, typeof c === 'string' ? col(c) : c); m.instanceColor.needsUpdate = true; return m; }; for (let i = 0; i < n; i++) m.pon(i, 0, 0, 0, 0); return m;
  };
  /** Partículas esféricas de radio r y rayas de lluvia, con T.copias. */
  T.gotas = (n, r, color, o) => { const m = T.copias(geo('gota', () => new THREE.SphereGeometry(1, 14, 10)), T.mat(color, o), n), pon = m.pon; m.pon = (i, x, y, z, k = 1) => pon(i, x, y, z, r * k); return m; };
  T.lluvia = (n) => { const m = T.copias(geo('raya', () => new THREE.CylinderGeometry(0.014, 0.014, 0.2, 6)), T.mat('#BFE9FA', { emis: 0.4 }), n); m.userData.sinSombra = true; return m; };
  T.esfera = (r, color, o) => { const m = malla(r < 0.1 ? geo('esf-c', () => new THREE.SphereGeometry(1, 20, 14)) : geo('esf', () => new THREE.SphereGeometry(1, 40, 28)), T.mat(color, o)); m.scale.setScalar(r); return m; };
  T.cilindro = (r1, r2, h, color, o = {}) => malla(geo(`cil${r1},${r2},${h},${o.abierto}`, () => new THREE.CylinderGeometry(r1, r2, h, 56, 1, !!o.abierto)), T.mat(color, o));
  T.caja = (w, h, d, color, o) => malla(geo(`caj${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), T.mat(color, o));
  /** Caja con las aristas verticales redondeadas: equipos, bases y tapas. */
  T.placa = (w, h, d, color, o = {}) => {
    const rr = Math.min(o.radio ?? 0.1, w / 2.1, d / 2.1), m = malla(geo(`pla${w},${h},${d},${rr}`, () => { const b = Math.min(0.03, h * 0.2), s = new THREE.Shape(), x = w / 2 - b, y = d / 2 - b; s.moveTo(-x + rr, -y); s.lineTo(x - rr, -y); s.quadraticCurveTo(x, -y, x, -y + rr); s.lineTo(x, y - rr); s.quadraticCurveTo(x, y, x - rr, y); s.lineTo(-x + rr, y); s.quadraticCurveTo(-x, y, -x, y - rr); s.lineTo(-x, -y + rr); s.quadraticCurveTo(-x, -y, -x + rr, -y); const g = new THREE.ExtrudeGeometry(s, { depth: h - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 8 }); g.translate(0, 0, b - h / 2); g.rotateX(-PI / 2); return g; }), T.mat(color, o)); return m;
  };
  T.aro = (r, gr, color, o) => malla(geo(`aro${r},${gr}`, () => new THREE.TorusGeometry(r, gr, 12, 96)), T.mat(color, o));
  /** Barra entre dos puntos [x,y,z]. */
  T.barra = (a, b, r, color, o) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), m = malla(geo('uni', () => new THREE.CylinderGeometry(1, 1, 1, 24)), T.mat(color, o)); m.scale.set(r, d.length(), r); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
  /** Tubo que pasa por varios puntos: mangueras, cables y tuberías. */
  /** Vuelve a tender una barra que ya existe entre otros dos puntos. */
  T.une = (m, a, b, r) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), L = Math.max(1e-4, d.length()); m.scale.set(r, L, r); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
  T.tubo = (pts, r, color, o = {}) => malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), !!o.cerrado, 'catmullrom', o.tension ?? 0.35), o.pasos || 72, r, 14, !!o.cerrado), T.mat(color, o));
  T.flecha = (a, b, color, r = 0.04) => { const g = new THREE.Group(), A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), n = d.clone().normalize(), c = A.clone().addScaledVector(n, Math.max(0.01, L - r * 5)); g.add(T.barra(a, c.toArray(), r, color, { emis: 0.25 })); const k = malla(geo('cono', () => new THREE.ConeGeometry(1, 1, 24)), T.mat(color, { emis: 0.25 })); k.scale.set(r * 2.6, r * 5, r * 2.6); k.position.copy(c).addScaledVector(n, r * 2.5); k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); g.add(k); return g; };
  /** Sombra de contacto: además de oscurecer el apoyo, avisa que la escena tiene piso. */
  /** Número entre 0 y 1 que depende solo de k: reparte gotas y partículas sin que formen filas. */
  T.azar = (k, s = 0) => { const x = Math.sin(k * 12.9898 + s * 78.233 + 1.7) * 43758.5453; return x - Math.floor(x); };
  T.sombra = (r) => { apoyos++; const t = geo('sombra', () => textura(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(8,2,26,.66)'); g.addColorStop(0.55, 'rgba(8,2,26,.3)'); g.addColorStop(1, 'rgba(8,2,26,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })); const m = malla(geo('plano', () => new THREE.PlaneGeometry(2, 2)), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false })); m.rotation.x = -PI / 2; m.scale.setScalar(r); m.renderOrder = -4; return m; };
  /** Letrero que siempre mira a la cámara; entiende x₀ y x². Con .texto(t) cambia. fondo: color de la placa, o true para la placa oscura. */
  T.etiqueta = (t, { alto = 0.34, color = '#FFFFFF', fondo = '' } = {}) => {
    const c = document.createElement('canvas'), x = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.encoding = THREE.sRGBEncoding; tx.minFilter = THREE.LinearFilter; if (fondo === true) fondo = 'rgba(30,20,62,.8)';
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })); s.renderOrder = 9;
    s.texto = (txt) => {
      if (s.userData.t === txt) return s; s.userData.t = txt;
      const P = 64, pz = trozos(txt); let w = 0; pz.forEach((q) => { x.font = fuente(P * q[1]); q[3] = x.measureText(q[0]).width; w += q[3]; });
      c.width = Math.ceil(w + 44); c.height = P * 1.5; if (fondo) { x.fillStyle = fondo; x.beginPath(); if (x.roundRect) x.roundRect(0, 4, c.width, c.height - 8, 20); else x.rect(0, 0, c.width, c.height); x.fill(); }
      else { x.shadowColor = 'rgba(16,9,38,.9)'; x.shadowBlur = 9; }
      x.fillStyle = color; x.textBaseline = 'middle'; let X = 22; pz.forEach((q) => { x.font = fuente(P * q[1]); x.fillText(q[0], X, c.height / 2 + 3 + P * q[2]); X += q[3]; });
      tx.dispose(); tx.needsUpdate = true; s.scale.set((alto * c.width) / c.height, alto, 1); return s;
    };
    letreros.push(s); return s.texto(t);
  };
  const fuente = (px, peso = 600) => `${peso} ${px}px Primas, Archivo, "Segoe UI", system-ui, sans-serif`;
  const trozos = (txt) => [...String(txt).matchAll(/([₀-₉]+)|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([^₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)/g)].map((m) => (m[1] ? [[...m[1]].map((q) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(q)).join(''), 0.66, 0.2] : m[2] ? [[...m[2]].map((q) => (q === '⁺' ? '+' : q === '⁻' ? '−' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(q))).join(''), 0.66, -0.34] : [m[3], 1, 0]));

  // ------------------------------------------------------------ Vidrio y agua
  const VID = { op: 0.17, rug: 0.05, lado: 2, acabado: 'vidrio' }, BOR = { op: 0.75, rug: 0.08, acabado: 'liquido' };
  const vidrio = () => T.mat('#DDF3F7', VID);
  const liquidoMat = (color, op) => T.mat(color, { op, rug: 0.08, propio: true, acabado: 'liquido' });
  /** Escala pintada sobre una pared cilíndrica: marcas y números blancos. */
  function escala(r0, r1, y0, y1, { max, un = 'mL', n, sub = 5, ang = 0.62, az = 0.12, bajar = false, tam = 1 }) {
    // Divide la escala en pasos redondos (1, 2, 2,5 o 5 por una potencia de diez) y rotula con los decimales que hagan falta.
    if (max && !n) n = [5, 4, 6, 3, 8].find((q) => { const p = max / q, m = p / 10 ** Math.floor(Math.log10(p) + 1e-9); return [1, 2, 2.5, 5].some((x) => Math.abs(m - x) < 1e-6); }) || 5; n = n || 5; const dec = max ? Math.max(0, -Math.floor(Math.log10(max / n) + 1e-9) + (/^25/.test(String(max / n).replace(/^[0.]+/, '').replace('.', '')) ? 1 : 0)) : 0;
    const ex = max && un ? 0.09 : 0, H = 1024, alto = (y1 - y0) * (1 + ex), W = Math.max(96, Math.round((H * ang * (r0 + r1)) / 2 / alto)), h0 = (H * ex) / (1 + ex);
    const t = textura(W, H, (x) => {
      x.strokeStyle = x.fillStyle = 'rgba(244,252,253,.94)'; x.lineWidth = 11 * tam; const N = n * sub;
      for (let i = 0; i <= N; i++) { const y = H - 14 - ((H - 28 - h0) * i) / N, g = i % sub === 0; x.beginPath(); x.moveTo(W * 0.04, y); x.lineTo(W * (g ? 0.42 : 0.24), y); x.stroke(); if (g && max && (bajar ? true : i)) { const v = bajar ? max * (1 - i / N) : (max * i) / N, txt = CALC.formato.num(v, dec); let p = Math.min(W * 0.34, ((H / n) * 0.42)) * tam; x.font = fuente(p); while (x.measureText(txt).width > W * 0.5 && p > 9) { p *= 0.93; x.font = fuente(p); } x.textBaseline = 'middle'; x.fillText(txt, W * 0.47, Math.max(p * 0.5, Math.min(H - p * 0.5, y))); } }
      if (max && un) { const p = Math.min(W * 0.3, 60) * tam; x.font = fuente(p); x.textBaseline = 'middle'; x.fillText(un, W * 0.47, h0 * 0.36); }
    });
    const m = malla(new THREE.CylinderGeometry(r1 * 1.006, r0 * 1.006, alto, 20, 1, true, az - ang / 2, ang), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.92 })); m.position.y = y0 + alto / 2; m.renderOrder = 5; m.userData.sinSombra = true; return m;
  }
  // Borde con pico para verter, en el ángulo a.
  const pico = (r, a, k = 0.15) => (t) => { let d = t - a; d = Math.atan2(Math.sin(d), Math.cos(d)); return r + k * Math.exp(-((d / 0.2) ** 2)); };
  const anillo = (f, y, g) => malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([...Array(72)].map((_, i) => { const t = (i / 72) * 2 * PI, r = f(t); return new THREE.Vector3(r * Math.sin(t), y, r * Math.cos(t)); }), true), 144, g, 8, true), T.mat('#EAF8FA', BOR));
  const superficie = (m, r) => { const s = malla(geo('disco', () => new THREE.CircleGeometry(1, 56)), m); s.rotation.x = -PI / 2; s.scale.setScalar(r); s.renderOrder = 3; return s; };
  /** Probeta graduada; .volumen(v) y .nivel(0..1). */
  T.probeta = ({ r = 0.42, h = 3, max = 100, un = 'mL', color = '#7CC9E4', op = 0.45 } = {}) => {
    const g = new THREE.Group(), f = pico(r * 1.05, -2.2, r * 0.22), b = malla(geo(`hex${r}`, () => new THREE.CylinderGeometry(r * 1.75, r * 1.85, 0.14, 6)), T.mat('#DDF3F7', { op: 0.3, rug: 0.06, acabado: 'vidrio' })); b.position.y = 0.07; const p = T.cilindro(r, r, h, '#DDF3F7', { ...VID, abierto: true }); p.position.y = h / 2 + 0.14; p.renderOrder = 4; b.renderOrder = 4; g.add(T.sombra(r * 2.6), b, p, anillo(f, h + 0.14, 0.02), escala(r, r, 0.2, 0.2 + h * 0.86, { max, un, sub: 5, ang: 1.5, az: 0.35 }));
    const m = liquidoMat(color, op), q = malla(geo('unia', () => new THREE.CylinderGeometry(1, 1, 1, 48, 1, true)), m), s = superficie(m, r * 0.95), me = malla(geo('aro1', () => new THREE.TorusGeometry(1, 0.016, 10, 80)), T.mat('#F1FBFD', { op: 0.6, rug: 0.05, acabado: 'liquido' })); me.rotation.x = PI / 2; me.scale.setScalar(r * 0.95); q.renderOrder = 2; g.add(q, s, me);
    const o = { g, r, mat: m, alto: 0, y: (v) => 0.2 + (h * 0.86 * v) / max, volumen(v) { const y = o.y(v), a = Math.max(0.001, y - 0.15); o.alto = y; q.scale.set(r * 0.95, a, r * 0.95); q.position.y = 0.15 + a / 2; s.position.y = me.position.y = y; q.visible = s.visible = me.visible = v > 0.01; return o; }, nivel: (k) => o.volumen(k * max), tinte(c, p2) { m.color.copy(col(c)); if (p2 !== undefined) m.opacity = p2; return o; } };
    return o.volumen(max * 0.6);
  };
  /** Tanque rectangular de vidrio con agua; .nivel(0..1). */
  T.tanque = ([w, h, d], { agua = true, nivel = 0.85, color = '#7CC9E4', op = 0.36, arista = 0.022 } = {}) => {
    const g = new THREE.Group(), v = T.caja(w, h, d, '#DDF3F7', { op: 0.12, rug: 0.05, lado: 2, acabado: 'vidrio' }); v.position.y = h / 2 + 0.01; v.renderOrder = 6; g.add(v); const E = { op: 0.62, rug: 0.08, acabado: 'liquido' }, X = w / 2, Z = d / 2; [[-X, -Z], [X, -Z], [X, Z], [-X, Z]].forEach(([x, z], i, l) => { const [a, b] = l[(i + 1) % 4]; g.add(T.barra([x, 0, z], [x, h, z], arista, '#D9F1F6', E), T.barra([x, 0, z], [a, 0, b], arista, '#D9F1F6', E), T.barra([x, h, z], [a, h, b], arista, '#D9F1F6', E)); });
    const m = liquidoMat(color, op), q = malla(new THREE.BoxGeometry(w - 0.05, 1, d - 0.05), m), s = malla(new THREE.PlaneGeometry(w - 0.05, d - 0.05), T.mat('#E4F7FB', { op: 0.3, rug: 0.05, acabado: 'liquido' })); s.rotation.x = -PI / 2; q.renderOrder = 2; s.renderOrder = 3; if (agua) g.add(q, s);
    const o = { g, vidrio: v, mat: m, w, h, d, alto: 0, nivel(k) { o.alto = Math.max(0.001, h * k); q.scale.y = o.alto; q.position.y = o.alto / 2 + 0.012; s.position.y = o.alto + 0.014; return o; }, tinte(c, p) { m.color.copy(col(c)); if (p !== undefined) m.opacity = p; return o; } }; return o.nivel(nivel);
  };
  T.vidrio = vidrio; T.liquido = liquidoMat;
})(typeof window !== 'undefined' ? window : globalThis);

/* Pizarra 3D: ejes, cuadrícula, curvas en forma de pista, puntos, rectas y letreros. La usan casi todas las escenas.
   const o = T.pizarra(); g.add(o.g); en actualizar: o.empieza([x0, x1, y0, y1]); o.curva('f', puntos, color); …; o.termina(); lo que no se nombra se esconde. */
(function (G) {
  'use strict';
  const CALC = (G.CALC = G.CALC || {}), T = CALC.tres, { util } = CALC.formato;
  T.C = { f: '#FFC94D', g: '#5CC8F2', tan: '#FF5C9E', ok: '#7BE0A8', mal: '#FF8A6B', gris: '#B9AEDD', eje: '#E8E2FA' };
  /** Tablero de esquinas redondeadas: recibe la sombra de las curvas. */
  const tablero = (W, H) => {
    const s = new THREE.Shape(), x = W / 2, y = H / 2, q = 0.16; s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.quadraticCurveTo(x, -y, x, -y + q); s.lineTo(x, y - q); s.quadraticCurveTo(x, y, x - q, y); s.lineTo(-x + q, y); s.quadraticCurveTo(-x, y, -x, y - q); s.lineTo(-x, -y + q); s.quadraticCurveTo(-x, -y, -x + q, -y);
    return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 8 }), T.mat('#36296B', { rug: 0.6, acabado: 'mate' }));
  };
  /** Dónde se ve un punto desde la cámara inicial: [x, y, aumento]. */
  const pantalla = ({ x, y, z }) => { const { az, pol, dist: d, x: x0, y: y0 } = T.CAM, s = Math.sin(pol), c = Math.cos(pol), a = Math.sin(az), b = Math.cos(az), p = x - x0 - d * s * a, q = y - y0 - d * c, r = z - d * s * b, k = -d / (p * s * a + q * c + r * s * b); return [(p * b - r * a) * k, (q * s - (p * a + r * b) * c) * k, k]; };
  T.pizarra = ({ w = 7, h = 4.2 } = {}) => {
    const g = new THREE.Group(), P = new Map(); let us = new Set(), v = [-1, 1, -1, 1];
    const X = (x) => ((x - v[0]) / (v[1] - v[0]) - 0.5) * w, Y = (y) => ((y - v[2]) / (v[3] - v[2])) * h;
    g.add(tablero(w + 0.5, h + 0.5)); g.children[0].position.set(0, h / 2, -0.62); T.apoyo(-0.36);
    const pieza = (k, crear) => { let m = P.get(k); if (!m) { m = crear(); P.set(k, m); g.add(m); } us.add(k); m.visible = true; return m; };
    const V3 = (a) => new THREE.Vector3(...a), arriba = new THREE.Vector3(0, 1, 0);
    const barra = (k, a, b, color, r) => { const m = pieza(k, () => { const q = new THREE.Mesh(T.geo('trazo', () => new THREE.CylinderGeometry(1, 1, 1, 14)), T.mat(color, { emis: 0.35, propio: true })); q.userData.sinSombra = r < 0.024; return q; }), A = V3(a), B = V3(b), d = B.clone().sub(A), L = d.length(); if (L < 1e-6) { m.visible = false; return m; } m.scale.set(r, L, r); m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(arriba, d.normalize()); m.material.color.copy(T.col(color)); m.material.emissive.copy(T.col(color)); return m; };
    const paso = (d) => { const r = d / 5, p = 10 ** Math.floor(Math.log10(r)), k = r / p; return p * (k < 1.5 ? 1 : k < 3.5 ? 2 : k < 7.5 ? 5 : 10); };
    const o = { g, w, h, X, Y, P: (x, y, z = 0) => [X(x), Y(y), z], ve: () => v,
      /** Prepara la ventana [x0, x1, y0, y1]. Con { ejeY: false } solo hay eje x, abajo: para rectas numéricas y tablas de signos. */
      empieza(q, ej = ['x', 'y'], { ejeY = true } = {}) {
        v = q.slice(); us = new Set(); const px = paso(v[1] - v[0]), py = paso(((v[3] - v[2]) * 5) / Math.max(2, Math.min(5, Math.round(h / 0.8)))), ex = ejeY ? Math.max(v[2], Math.min(v[3], 0)) : v[2], ey = Math.max(v[0], Math.min(v[1], 0)); let i = 0;
        for (let x = Math.ceil(v[0] / px - 1e-9) * px; x <= v[1] + 1e-9; x += px) { const c = Math.abs(x) < px / 1e6 ? 0 : x; barra('vx' + i, [X(c), 0, -0.48], [X(c), h, -0.48], '#7B6BB8', 0.008); if (c !== 0) o.letra('nx' + i, X(c), Math.max(0.14, Y(ex) - 0.17), util(Number(c.toPrecision(8)), 4), { alto: 0.25, z: -0.3 }); i++; }
        i = 0; if (ejeY) for (let y = Math.ceil(v[2] / py - 1e-9) * py; y <= v[3] + 1e-9; y += py) { const c = Math.abs(y) < py / 1e6 ? 0 : y; barra('hy' + i, [-w / 2, Y(c), -0.48], [w / 2, Y(c), -0.48], '#7B6BB8', 0.008); if (c !== 0) o.letra('ny' + i, Math.max(-w / 2 + 0.22, X(ey) - 0.27), Y(c), util(Number(c.toPrecision(8)), 4), { alto: 0.25, z: -0.3 }); i++; }
        barra('ex', [-w / 2, Y(ex), -0.42], [w / 2, Y(ex), -0.42], T.C.eje, 0.022); if (ejeY) barra('ey', [X(ey), 0, -0.42], [X(ey), h, -0.42], T.C.eje, 0.022);
        o.letra('lx', w / 2 + 0.05, Y(ex) + 0.24, ej[0], { alto: 0.32, z: -0.3 }); if (ejeY) o.letra('ly', X(ey) + 0.24, h + 0.06, ej[1], { alto: 0.32, z: -0.3 }); return o;
      },
      /** Esconde lo que no se nombró y evita textos encimados, vistos desde la cámara inicial: un letrero tapa a los números del eje que quedan debajo, y la letra del eje y pasa al otro lado. */
      termina() {
        for (const [k, m] of P) if (!us.has(k)) m.visible = false;
        const caja = ({ position: q, scale: s }) => { const [a, b, k] = pantalla(q); return [a, b, (s.x / 2) * k, (s.y / 2) * k]; }, choca = (m, l) => { const a = caja(m); return l.some((b) => Math.abs(a[0] - b[0]) < 0.82 * (a[2] + b[2]) && Math.abs(a[1] - b[1]) < 0.75 * (a[3] + b[3])); };
        const S = [...P].filter(([, m]) => m.visible && m.isSprite), fijo = /^(n[xy]\d+|l[xy])$/, letreros = S.filter(([k]) => !fijo.test(k)).map(([, m]) => caja(m)), ly = P.get('ly'), lx = P.get('lx');
        if (ly && ly.visible && choca(ly, letreros)) { ly.position.x -= 0.5; ly.visible = !choca(ly, letreros); } const ejes = [lx, ly].filter((m) => m && m.visible).map(caja);
        S.forEach(([k, m]) => { if (/^n[xy]\d+$/.test(k)) m.visible = !choca(m, letreros) && !choca(m, ejes); }); return o;
      },
      /** Curva como pista con ancho en z; se recorta a la ventana y se interrumpe donde el punto es null. */
      curva(k, pts, color, { fondo: d = 0.62, gr = 0.045, z = 0 } = {}) {
        const m = pieza(k, () => { const q = new THREE.Mesh(new THREE.BufferGeometry(), T.mat(color, { rug: 0.42, emis: 0.22, propio: true, lado: 2 })); q.frustumCulled = false; return q; });
        const seg = [], y0 = v[2], y1 = v[3];
        for (let i = 1; i < pts.length; i++) { let [a, b] = pts[i - 1], [c, e] = pts[i]; if (b === null || e === null) continue; if (Math.min(a, c) > v[1] + 1e-9 || Math.max(a, c) < v[0] - 1e-9) continue; if (a !== c) { const en = (x) => b + ((e - b) * (x - a)) / (c - a), A = Math.max(v[0], Math.min(v[1], a)), C = Math.max(v[0], Math.min(v[1], c)), B2 = en(A), E2 = en(C); [a, b, c, e] = [A, B2, C, E2]; } if ((b < y0 && e < y0) || (b > y1 && e > y1)) continue; if (Math.abs(e - b) > 40 * (y1 - y0)) continue; const cor = (L) => { const t = (L - b) / (e - b); return a + (c - a) * t; }; let p = [a, b], q = [c, e]; if (b < y0) p = [cor(y0), y0]; else if (b > y1) p = [cor(y1), y1]; if (e < y0) q = [cor(y0), y0]; else if (e > y1) q = [cor(y1), y1]; seg.push([X(p[0]), Y(p[1]), X(q[0]), Y(q[1])]); }
        const Pn = [], Nn = []; const nor = seg.map((s) => { const a = s[2] - s[0], b = s[3] - s[1], L = Math.hypot(a, b) || 1; return [-b / L, a / L]; });
        const une = (i, j) => { if (j < 0 || j >= seg.length) return nor[i]; const pega = j < i ? Math.hypot(seg[j][2] - seg[i][0], seg[j][3] - seg[i][1]) : Math.hypot(seg[i][2] - seg[j][0], seg[i][3] - seg[j][1]); if (pega > 1e-4 || nor[i][0] * nor[j][0] + nor[i][1] * nor[j][1] < 0.6) return nor[i]; const a = nor[i][0] + nor[j][0], b = nor[i][1] + nor[j][1], L = Math.hypot(a, b) || 1; return [a / L, b / L]; };
        const Q = (a, b, c, e, n1, n2) => { Pn.push(...a, ...b, ...c, ...a, ...c, ...e); Nn.push(...n1, ...n2, ...n2, ...n1, ...n2, ...n1); };
        seg.forEach((s, i) => { const A = une(i, i - 1), B = une(i, i + 1), f = z + d / 2, r = z - d / 2, a1 = [s[0] + A[0] * gr, s[1] + A[1] * gr], a2 = [s[0] - A[0] * gr, s[1] - A[1] * gr], b1 = [s[2] + B[0] * gr, s[3] + B[1] * gr], b2 = [s[2] - B[0] * gr, s[3] - B[1] * gr];
          Q([...a1, f], [...b1, f], [...b1, r], [...a1, r], [...A, 0], [...B, 0]); Q([...a2, r], [...b2, r], [...b2, f], [...a2, f], [-A[0], -A[1], 0], [-B[0], -B[1], 0]); Q([...a2, f], [...b2, f], [...b1, f], [...a1, f], [0, 0, 1], [0, 0, 1]); Q([...a1, r], [...b1, r], [...b2, r], [...a2, r], [0, 0, -1], [0, 0, -1]); });
        m.geometry.dispose(); m.geometry = new THREE.BufferGeometry(); m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(Pn, 3)); m.geometry.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); m.visible = seg.length > 0; m.material.color.copy(T.col(color)); m.material.emissive.copy(T.col(color)); return m;
      },
      /** Sólido bajo una curva, desde y = base: volumen acumulado, agua, etc. Los puntos van de izquierda a derecha. */
      area(k, pts, color, { base = 0, fondo: d = 0.5, op = 0.5, z = 0 } = {}) {
        const m = pieza(k, () => { const q = new THREE.Mesh(new THREE.BufferGeometry(), T.mat(color, { op, rug: 0.12, lado: 2, propio: true, acabado: 'liquido' })); q.frustumCulled = false; q.renderOrder = 1; return q; }), lim = (y) => Math.max(v[2], Math.min(v[3], y)), l = pts.filter(([x, y]) => y !== null && x >= v[0] - 1e-9 && x <= v[1] + 1e-9).map(([x, y]) => [X(x), Y(lim(y))]), b = Y(lim(base)), f = z + d / 2, r = z - d / 2, Pn = [], Nn = [];
        const Q = (a, c, e, g2, n) => { Pn.push(...a, ...c, ...e, ...a, ...e, ...g2); for (let i = 0; i < 6; i++) Nn.push(...n); };
        for (let i = 1; i < l.length; i++) { const [a, c] = l[i - 1], [e, h2] = l[i], L = Math.hypot(e - a, h2 - c) || 1; Q([a, b, f], [e, b, f], [e, h2, f], [a, c, f], [0, 0, 1]); Q([a, c, f], [e, h2, f], [e, h2, r], [a, c, r], [-(h2 - c) / L, (e - a) / L, 0]); }
        if (l.length > 1) { const [a, c] = l[0], [e, h2] = l[l.length - 1]; Q([a, b, r], [a, b, f], [a, c, f], [a, c, r], [-1, 0, 0]); Q([e, b, f], [e, b, r], [e, h2, r], [e, h2, f], [1, 0, 0]); }
        m.geometry.dispose(); m.geometry = new THREE.BufferGeometry(); m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(Pn, 3)); m.geometry.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); m.visible = l.length > 1; m.material.color.copy(T.col(color)); return m;
      },
      dentro: (x, y) => x >= v[0] - 1e-9 && x <= v[1] + 1e-9 && y >= v[2] - 1e-9 && y <= v[3] + 1e-9,
      punto(k, x, y, color, r = 0.15, z = 0.36) { const m = pieza(k, () => new THREE.Mesh(T.geo('punto', () => new THREE.SphereGeometry(1, 28, 18)), T.mat(color, { emis: 0.3, rug: 0.3, propio: true }))); m.scale.setScalar(r); m.visible = Number.isFinite(y) && o.dentro(x, y); m.position.set(X(x), Y(y), z); m.material.color.copy(T.col(color)); m.material.emissive.copy(T.col(color)); return m; },
      hueco(k, x, y, color, r = 0.15, z = 0.36) { const m = pieza(k, () => new THREE.Mesh(new THREE.TorusGeometry(1, 0.28, 14, 48), T.mat(color, { emis: 0.45, propio: true }))); m.scale.setScalar(r); m.visible = Number.isFinite(y) && o.dentro(x, y); m.position.set(X(x), Y(y), z); return m; },
      segm: (k, x0, y0, x1, y1, color, r = 0.035, z = 0.36) => barra(k, [X(x0), Y(y0), z], [X(x1), Y(y1), z], color, r),
      /** Recta numérica a la altura y con los intervalos de S: extremo lleno si está incluido y hueco si no. */
      fila(k, y, S, color, r = 0.075) {
        o.segm(k + 'l', v[0], y, v[1], y, T.C.gris, 0.018, 0.12); S.forEach(([a, b, i, j], n) => {
          const x0 = Math.max(v[0], a), x1 = Math.min(v[1], b), fin = (x, si, l) => { if (x >= v[0] - 1e-9 && x <= v[1] + 1e-9) (si ? o.punto : o.hueco)(k + l + n + si, x, y, color, si ? r * 2.1 : r * 2, 0.2); };
          if (x1 - x0 > 1e-9) o.segm(k + 's' + n, x0, y, x1, y, color, r, 0.2); fin(a, i, 'a'); if (b !== a) fin(b, j, 'b');
        }); return o;
      },
      /** Recta por (x, y) con pendiente m, de largo L en pantalla y recortada a la pizarra. */
      recta(k, x, y, m, color, { L = 3.2, r = 0.04, z = 0.36 } = {}) { const kx = w / (v[1] - v[0]), ky = h / (v[3] - v[2]), a = Number.isFinite(m) ? kx : 0, b = Number.isFinite(m) ? m * ky : 1, n = Math.hypot(a, b), ux = a / n, uy = b / n, cx = X(x), cy = Y(y); const lim = (s) => { let t = L / 2; if (ux * s > 1e-9) t = Math.min(t, (w / 2 - cx) / (ux * s)); if (ux * s < -1e-9) t = Math.min(t, (-w / 2 - cx) / (ux * s)); if (uy * s > 1e-9) t = Math.min(t, (h - cy) / (uy * s)); if (uy * s < -1e-9) t = Math.min(t, -cy / (uy * s)); return Math.max(0, t); }; const p = lim(1), q = lim(-1); const e = barra(k, [cx - ux * q, cy - uy * q, z], [cx + ux * p, cy + uy * p, z], color, r); if (!o.dentro(x, y)) e.visible = false; return e; },
      letra(k, wx, wy, t, { alto = 0.36, color = '#FFFFFF', z = 0.5, fondo: f = '' } = {}) { const m = pieza(k, () => T.etiqueta(t, { alto, color, fondo: f })); m.texto(t); m.position.set(wx, wy, z); return m; },
      texto(k, x, y, t, op = {}) { const m = o.letra(k, Math.max(-w / 2 + 0.5, Math.min(w / 2 - 0.5, X(x) + (op.dx || 0))), Math.max(0.2, Math.min(h - 0.1, Y(y) + (op.dy ?? 0.36))), t, { fondo: 'rgba(30,20,62,.78)', ...op }); return m; },
    };
    return o;
  };
  T.CAM = { az: 0.36, pol: 1.32, dist: 9.3, x: 0.55, y: 1.98, ancho: 7.35 };
})(typeof window !== 'undefined' ? window : globalThis);

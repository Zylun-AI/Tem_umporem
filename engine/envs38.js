// Cenário "outback": Vila Opala no deserto da Austrália (longo "recomeçar no Outback"). Chão vermelho em y = OUT_H(x,z).
//  - MORRO das casas cavadas (dugouts, como em Coober Pedy): paredão em z≈−9 (topo plano y=8 de z −12 a −40). Fachadas brancas com porta
//    em arco e janelinha em OUT_DOORS (x, z=−9, porta pra +z); canos de ventilação saindo do topo do morro. {lamp} acende portas/janelas.
//  - Praça na origem com fogueira em OUT_FIRE (−3,·,6) {fire}. Pilha de LENHA em OUT_WOOD (9,·,5) (a cobra se esconde ali).
//    Caixa d'água + moinho de vento (poço) em OUT_TANK (−22,·,8). Painéis solares x 20..38, z −4..10. Hortas com tela de sombra x −38..−28, z 4..14.
//  - PISTA de terra ao longo de x em z = OUT_STRIP (34), x −160..160, largura 14; biruta em (−8,·,24). {lights 0..1} = luzinhas da pista (final).
//  - Veículos {trucks: [[x, z, ry, tipo('jeep'|'train'|'ute'), cor?], ...]} (frente pra +z local), {beams 0..1} faróis ligados (cones de luz).
//  - Aviãozinho {plane: true | {x, y, z, ry, rx, rz, spin, lights}} (frente pra +z local, assento do piloto em local (0, 0.95, 0.55)),
//    parado por padrão em OUT_PARK (−30,·,26). `OUT_SEAT(pl)` devolve a posição do piloto no mundo.
//  - Cangurus {roos: [[x, z, ry, hop, s], ...]} (frente +z). Filhote {joey: {x, y, z, ry, s, hop, bag}} (bag = só cabeça saindo de uma bolsinha de pano).
//  - Cobra marrom {snake: {x, z, ry, s, strike 0..1}}.
//  - Céu {tod: day|dawn|dusk|night|hot|gray}, {stars}, {milky} (Via Láctea), {haze} calor tremendo no horizonte, Uluru longe em +z (OUT_ULURU).
//  - INTERIOR (casa cavada da família do Kauã) em OUT_IN (300,0,0): sala de pedra caiada x ±3,4, z ±3 (câmera |x|<3, z<2,6), teto em arco ~3 m.
//    Cama em (2,·,−1,6) ao longo de x (travesseiro em +x), rádio da Escola do Ar na mesinha (−2,4,·,−2,2), mesa em (−0,5,·,0,6). {lamp} luz.
import * as T from 'three';
export const OUT_DOORS = [-26, -15, -4, 7, 18];
export const OUT_FIRE = [-3, 0, 6];
export const OUT_WOOD = [9, 0, 5];
export const OUT_TANK = [-22, 0, 8];
export const OUT_STRIP = 34;
export const OUT_PARK = [-30, 0, 26];
export const OUT_ULURU = [900, 0, 4200];
export const OUT_IN = [300, 0, 0];
export const OUT_H = (x, z) => (z < -10 && z > -42 && Math.abs(x) < 50) ? 8 : 0;
export const OUT_SEAT = (pl) => { const ry = pl.ry || 0, c = Math.cos(ry), s = Math.sin(ry); const lx = 0, lz = 0.55; return [pl.x + lx * c + lz * s, (pl.y || 0) + 0.95, pl.z - lx * s + lz * c]; };
export function outbackEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('outback', (g) => {
    const R = rng(3838), PI = Math.PI; const skyM = sky(g, 2600); g.userData.H = OUT_H;
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const sph = (p, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 12, 9), mm(c)); m.position.set(x, y, z); m.scale.set(sx, sy, sz); p.add(m); return m; };
    // ===== chão vermelho =====
    const dirtT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#c0582c'; x.fillRect(0, 0, w, h); const r2 = rng(9); for (let i = 0; i < 1400; i++) { const a = r2(); x.fillStyle = a < 0.5 ? 'rgba(150,60,30,.5)' : a < 0.8 ? 'rgba(220,120,70,.45)' : 'rgba(110,50,25,.5)'; x.fillRect(r2() * w, r2() * h, 2 + r2() * 3, 2 + r2() * 3); } }); dirtT.wrapS = dirtT.wrapT = T.RepeatWrapping; dirtT.repeat.set(60, 60);
    const landG = new T.PlaneGeometry(900, 900, 180, 180); landG.rotateX(-PI / 2); { const a = landG.attributes.position; const cols = new Float32Array(a.count * 3);
      for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, 0); const r2 = Math.sin(x * 0.13) * Math.cos(z * 0.11); const c = [1 + r2 * 0.06, 1 + r2 * 0.04, 1]; cols.set(c, i * 3); }
      landG.setAttribute('color', new T.BufferAttribute(cols, 3)); landG.computeVertexNormals(); }
    const landM = new T.MeshLambertMaterial({ map: dirtT, vertexColors: true }); g.add(new T.Mesh(landG, landM));
    const farG = new T.PlaneGeometry(6000, 6000); farG.rotateX(-PI / 2); const farL = new T.Mesh(farG, new T.MeshLambertMaterial({ color: 0xb8582e })); farL.position.y = -0.3; g.add(farL);
    // morro das casas (caixa com paredão em z=−10) + pista clara
    const rockT = cvs(512, 128, (x, w, h) => { const cs = ['#b8562e', '#d88a52', '#a8482a', '#e0a070', '#9a4026', '#c86a3a']; for (let i = 0; i < 6; i++) { x.fillStyle = cs[i]; x.fillRect(0, i * h / 6, w, h / 6 + 1); } const r2 = rng(4); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(80,30,10,${r2() * 0.25})`; x.fillRect(r2() * w, r2() * h, 3 + r2() * 6, 2); } });
    rockT.wrapS = T.RepeatWrapping; rockT.repeat.set(6, 1); const topT = dirtT.clone(); topT.needsUpdate = true; topT.repeat.set(8, 3);
    const hill = new T.Mesh(new T.BoxGeometry(100, 8, 32), [new T.MeshLambertMaterial({ map: rockT }), new T.MeshLambertMaterial({ map: rockT }), new T.MeshLambertMaterial({ map: topT }), lam(0x8a3a1a), new T.MeshLambertMaterial({ map: rockT }), new T.MeshLambertMaterial({ map: rockT })]); hill.position.set(0, 4, -26); g.add(hill);
    for (const [x, z, r] of [[-38, -30, 9], [30, -34, 11], [0, -40, 7]]) { const m = sph(g, r, 0xb8562e, x, 8, z, 1.4, 0.35, 1); }
    for (const sx of [-1, 1]) { const ramp = new T.Mesh(new T.BoxGeometry(20, 8, 32), lam(0xb0542c)); ramp.position.set(sx * 56, 0, -26); ramp.rotation.z = sx * 0.6; g.add(ramp); }
    const stripT = dirtT.clone(); stripT.needsUpdate = true; stripT.repeat.set(40, 2); const strip = new T.Mesh(new T.PlaneGeometry(320, 14), new T.MeshLambertMaterial({ map: stripT, color: 0xf0c8a8 })); strip.rotation.x = -PI / 2; strip.position.set(0, 0.02, OUT_STRIP); g.add(strip);
    // ===== moitas de spinifex e arbustos (instanciados) =====
    { const N = 900, geo = new T.SphereGeometry(0.5, 7, 5); geo.scale(1, 0.55, 1); const im = new T.InstancedMesh(geo, lam(0xb8a84a), N); const M = new T.Matrix4(), q = new T.Quaternion(), S = new T.Vector3(), P = new T.Vector3(); const col = new T.Color(); let k = 0;
      for (let i = 0; i < 4000 && k < N; i++) { const x = (R() - 0.5) * 420, z = (R() - 0.5) * 420; if (Math.abs(z - OUT_STRIP) < 9 && Math.abs(x) < 165) continue; if (Math.hypot(x, z - 4) < 18) continue; if (x > 18 && x < 40 && z > -6 && z < 12) continue; if (z < -8 && z > -44 && Math.abs(x) < 70) continue;
        const s = 0.5 + R() * 1.1; P.set(x, OUT_H(x, z) + 0.1, z); S.set(s, s, s); M.compose(P, q, S); im.setMatrixAt(k, M); col.setHSL(0.13 + R() * 0.05, 0.45, 0.42 + R() * 0.12); im.setColorAt(k, col); k++; }
      im.count = k; g.add(im); }
    const trees = []; for (const [x, z] of [[-44, 16], [44, 20], [60, 2], [-62, 4], [-70, 70], [80, 64], [10, 80]]) { const tg = new T.Group(); tg.position.set(x, OUT_H(x, z), z); cyl(tg, 0.15, 0.25, 3.4, 0x6a4a34, 0, 1.7, 0, 7); for (let j = 0; j < 4; j++) { const f = sph(tg, 1.3, 0x5a7a4a, Math.sin(j * 2) * 0.9, 3.4 + j * 0.35, Math.cos(j * 2) * 0.9, 1.2, 0.6, 1.2); } g.add(tg); trees.push(tg); }
    // ===== Uluru lá longe =====
    { const ug = new T.Group(); ug.position.set(...OUT_ULURU); const geo = new T.SphereGeometry(1, 40, 20, 0, PI * 2, 0, PI / 2); const a = geo.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i); a.setY(i, Math.pow(y, 0.45)); } geo.computeVertexNormals();
      const u = new T.Mesh(geo, new T.MeshLambertMaterial({ color: 0xc8502a, fog: false })); u.scale.set(1800, 348, 1200); ug.add(u); ug.rotation.y = 0.4; g.add(ug); g.userData.uluru = u; }
    // ===== fachadas das casas cavadas =====
    const winM = basic(0x2a1a10); const doors = [];
    OUT_DOORS.forEach((x, i) => { const fg = new T.Group(); fg.position.set(x, 0, -9.75); g.add(fg);
      box(fg, 5.2, 3.6, 0.5, 0xf2e8d8, 0, 1.8, -0.22); const arch = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 0.52, 16, 1, false, 0, PI), lam(0xf2e8d8)); arch.rotation.set(PI / 2, 0, PI / 2); arch.position.set(0, 2.2, -0.3);
      const door = box(fg, 1.4, 2.2, 0.08, 0x7a4a26, 0, 1.1, 0.08); const top = new T.Mesh(new T.CircleGeometry(0.7, 16, 0, PI), winM); top.position.set(0, 2.2, 0.06); fg.add(top);
      const w = box(fg, 0.9, 0.8, 0.06, 0x2a1a10, 1.7, 1.9, 0.06); w.material = winM; box(fg, 1.1, 0.12, 0.2, 0xd8c8b0, 1.7, 1.45, 0.06);
      box(fg, 5.6, 0.25, 0.8, [0x2e6fb5, 0x2a9d8f, 0xd62828, 0xe8a020, 0x6a4ab5][i % 5], 0, 3.55, 0.1); doors.push(door);
      cyl(g, 0.22, 0.22, 2.2, 0xe8e0d0, x + 1.2, 9.0, -14, 10); cyl(g, 0.3, 0.3, 0.2, 0x8a8a8a, x + 1.2, 10.1, -14, 10); box(g, 1.2, 0.6, 0.6, [0x2e6fb5, 0x2a9d8f, 0xd62828, 0xe8a020, 0x6a4ab5][i % 5], x - 1.8, 0.3, -8.4); });
    // ===== praça, fogueira, lenha =====
    const fireG = new T.Group(); fireG.position.set(OUT_FIRE[0], 0, OUT_FIRE[2]); g.add(fireG); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; sph(fireG, 0.28, 0x7a6a5a, Math.cos(a) * 0.9, 0.12, Math.sin(a) * 0.9, 1, 0.6, 1); }
    for (let i = 0; i < 4; i++) cyl(fireG, 0.08, 0.08, 1.2, 0x4a2a16, 0, 0.15, 0, 6, [PI / 2, i * 0.8, 0]); const flames = []; for (let i = 0; i < 5; i++) { const f = new T.Mesh(new T.ConeGeometry(0.3 - i * 0.03, 0.9, 7), basic(i % 2 ? 0xffb020 : 0xff6a10, { transparent: true, opacity: 0.9 })); f.position.set(Math.sin(i * 2.3) * 0.2, 0.5, Math.cos(i * 2.3) * 0.2); fireG.add(f); flames.push(f); }
    const fireL = new T.PointLight(0xff9a40, 0, 18, 1.4); fireL.position.set(0, 1.2, 0); fireG.add(fireL);
    for (const [x, z] of [[-6.5, 4.5], [0.5, 4.5], [-3, 9.4]]) box(g, 2.4, 0.4, 0.5, 0x8a5a32, x, 0.4, z, [0, x === -3 ? 0 : PI / 2 * 0, 0]);
    const wood = new T.Group(); wood.position.set(OUT_WOOD[0], 0, OUT_WOOD[2]); g.add(wood); for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) cyl(wood, 0.14, 0.14, 2.2, [0x7a5034, 0x8a6040, 0x6a4028][(i + r) % 3], -0.75 + i * 0.3 + r * 0.15, 0.15 + r * 0.26, 0, 8, [0, 0, PI / 2]); cyl(wood, 0.14, 0.14, 2.0, 0x7a5034, 0.9, 0.12, 0.7, 8, [0, 0.6, PI / 2]);
    box(wood, 1.6, 0.06, 1.0, 0x9aa0a6, -1.4, 0.05, 0.6, [0, 0.4, 0.15]);
    // ===== caixa d'água + moinho =====
    const tank = new T.Group(); tank.position.set(OUT_TANK[0], 0, OUT_TANK[2]); g.add(tank); const ribT = cvs(128, 64, (x, w, h) => { for (let i = 0; i < w; i += 8) { x.fillStyle = i % 16 ? '#a8b0b4' : '#c8d0d4'; x.fillRect(i, 0, 8, h); } }); ribT.wrapS = T.RepeatWrapping; ribT.repeat.set(8, 1);
    cyl(tank, 2.2, 2.2, 3.0, new T.MeshLambertMaterial({ map: ribT }), 0, 1.5, 0, 24); cyl(tank, 2.3, 0.2, 0.5, 0x9aa0a4, 0, 3.25, 0, 24);
    const mill = new T.Group(); mill.position.set(5, 0, -1); tank.add(mill); for (const [a, b] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const l = cyl(mill, 0.05, 0.05, 9.4, 0x8a8e92, a * 0.55, 4.6, b * 0.55, 6); l.rotation.set(-b * 0.08, 0, a * 0.08); }
    const rotor = new T.Group(); rotor.position.set(0, 9.3, 0.4); mill.add(rotor); for (let i = 0; i < 14; i++) { const bl = box(rotor, 0.25, 1.4, 0.03, 0xd8dcdf, 0, 0.95, 0, [0, 0.4, 0]); const piv = new T.Group(); piv.rotation.z = i / 14 * PI * 2; piv.add(bl); rotor.add(piv); } box(mill, 0.2, 0.2, 2.2, 0x8a8e92, 0, 9.3, -0.8); box(mill, 0.05, 1.2, 1.0, 0xd62828, 0, 9.3, -1.9);
    // ===== painéis solares =====
    const panM = new T.MeshLambertMaterial({ color: 0x1d3f8a }); const panM2 = basic(0x9fc0ff); for (let r = 0; r < 5; r++) for (let k = 0; k < 6; k++) { const pg = new T.Group(); pg.position.set(21 + k * 3.2, 0, -3 + r * 3); const pn = new T.Group(); pn.position.y = 1.1; pn.rotation.x = -0.5; box(pn, 2.8, 0.06, 1.6, panM, 0, 0, 0); for (let j = 1; j < 4; j++) box(pn, 0.02, 0.07, 1.6, 0x8aa8e0, -1.4 + j * 0.7, 0, 0); pg.add(pn); box(pg, 0.1, 1.1, 0.1, 0x777c83, 0, 0.55, 0); g.add(pg); }
    // ===== hortas com tela =====
    for (let i = 0; i < 3; i++) { const x = -36 + i * 4; box(g, 3, 0.3, 7, 0x6a3a20, x, 0.15, 9); for (let j = 0; j < 10; j++) sph(g, 0.35, 0x3a9a3a, x + (j % 2 ? 0.6 : -0.6), 0.45, 6 + j * 0.65, 1, 0.8, 1); }
    { const sh = new T.Mesh(new T.PlaneGeometry(13, 8.5), new T.MeshLambertMaterial({ color: 0x2a6a4a, transparent: true, opacity: 0.55, side: T.DoubleSide, depthWrite: false })); sh.rotation.x = -PI / 2; sh.position.set(-32, 2.6, 9); g.add(sh); for (const [a, b] of [[-38.3, 4.9], [-25.7, 4.9], [-38.3, 13.1], [-25.7, 13.1]]) cyl(g, 0.06, 0.06, 2.6, 0x666, a, 1.3, b, 6); }
    // ===== pista e biruta =====
    const lightsS = []; for (let i = 0; i < 44; i++) { const x = -150 + (i % 22) * 14.3, z = OUT_STRIP + (i < 22 ? -7.4 : 7.4); const m = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), basic(0x444444)); m.position.set(x, 0.25, z); g.add(m); lightsS.push(m); box(g, 0.6, 0.2, 0.2, 0xf2f2f2, x + 7, 0.1, z); }
    const sock = new T.Group(); sock.position.set(-8, 0, 24); g.add(sock); cyl(sock, 0.06, 0.06, 5, 0xdddddd, 0, 2.5, 0, 6); const sk = new T.Group(); sk.position.set(0, 4.9, 0); sock.add(sk); for (let i = 0; i < 4; i++) { const s = cyl(sk, 0.35 - i * 0.06, 0.3 - i * 0.06, 0.5, i % 2 ? 0xffffff : 0xff6a10, 0, 0, 0.3 + i * 0.5, 10, [PI / 2, 0, 0]); }
    // ===== veículos =====
    const beamT = cvs(64, 256, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,240,190,.75)'); q.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const poolT = cvs(128, 256, (x, w, h) => { const q = x.createRadialGradient(64, 40, 4, 64, 110, 130); q.addColorStop(0, 'rgba(255,236,170,.95)'); q.addColorStop(0.5, 'rgba(255,220,140,.35)'); q.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const mkBeam = () => { const geo = new T.ConeGeometry(2.6, 24, 16, 1, true); geo.translate(0, -12, 0); geo.rotateX(-PI / 2); const m = new T.Mesh(geo, new T.MeshBasicMaterial({ map: beamT, transparent: true, opacity: 0.45, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); return m; };
    const wheel = (p, x, y, z, r = 0.42) => { const w = cyl(p, r, r, 0.3, 0x1a1a1a, x, y, z, 12, [0, 0, PI / 2]); return w; };
    const mkVeh = (kind, cor) => { const v = new T.Group(); const L = []; if (kind === 'jeep' || kind === 'ute') { box(v, 1.9, 0.8, 4.2, cor, 0, 0.9, 0); box(v, 1.8, 0.75, 1.8, cor, 0, 1.65, kind === 'ute' ? 0.4 : -0.2); box(v, 1.7, 0.6, 0.06, 0x9fd4ff, 0, 1.7, kind === 'ute' ? 1.31 : 0.71); box(v, 2.0, 0.25, 0.25, 0x333333, 0, 0.7, 2.15); for (const [a, b] of [[-0.9, 1.4], [0.9, 1.4], [-0.9, -1.4], [0.9, -1.4]]) wheel(v, a, 0.42, b); for (const a of [-0.6, 0.6]) L.push(box(v, 0.35, 0.22, 0.06, 0xfff4c2, a, 1.0, 2.12)); }
      else { box(v, 2.5, 2.4, 2.6, cor, 0, 1.9, 4.8); box(v, 2.3, 0.8, 0.06, 0x9fd4ff, 0, 2.5, 6.12); box(v, 2.5, 0.9, 2.0, cor, 0, 1.2, 6.6); box(v, 2.7, 0.5, 0.4, 0xc8c8c8, 0, 0.9, 7.7); cyl(v, 0.15, 0.15, 2.6, 0xc8c8c8, 1.15, 3.6, 3.7, 8); for (const b of [4.2, 6.4]) { wheel(v, -1.1, 0.5, b, 0.5); wheel(v, 1.1, 0.5, b, 0.5); } for (const a of [-0.8, 0.8]) L.push(box(v, 0.4, 0.3, 0.06, 0xfff4c2, a, 1.3, 7.62));
        for (let k = 0; k < 3; k++) { const z = 0.5 - k * 9.6; box(v, 2.5, 2.6, 8.8, [0xe8e0d0, 0xc8c0b0, 0xe8e0d0][k], 0, 2.4, z - 3.2); box(v, 2.4, 0.3, 9.0, 0x3a3a3a, 0, 0.9, z - 3.2); for (const b of [z - 5.8, z - 6.9]) { wheel(v, -1.1, 0.5, b, 0.5); wheel(v, 1.1, 0.5, b, 0.5); } } }
      const beams = L.map(l => { const b = mkBeam(); b.position.copy(l.position); b.position.z += 0.05; v.add(b); return b; });
      const pool = new T.Mesh(new T.PlaneGeometry(12, 30), new T.MeshBasicMaterial({ map: poolT, transparent: true, opacity: 0.8, depthWrite: false, blending: T.AdditiveBlending, fog: false })); pool.rotation.x = -PI / 2; pool.position.set(0, 0.06, (kind === 'train' ? 7.7 : 2.2) + 14); v.add(pool); beams.push(pool);
      v.userData = { L, beams }; g.add(v); return v; };
    const veh = { jeep: [], ute: [], train: [] }; const CORS = [0xd8c8a0, 0x2e6fb5, 0xd62828, 0x3a6a3a, 0xe8a020, 0x8a8a8a, 0xf2f2f2, 0x6a3a2a];
    for (let i = 0; i < 8; i++) { veh.jeep.push(mkVeh('jeep', CORS[i])); veh.ute.push(mkVeh('ute', CORS[(i + 3) % 8])); } veh.train.push(mkVeh('train', 0xd62828)); veh.train.push(mkVeh('train', 0x2e6fb5));
    // ===== aviãozinho (asa alta) =====
    const plane = new T.Group(); g.add(plane); { const W = 0xf4f4f4, Rr = 0xd62828; box(plane, 1.3, 1.3, 4.2, W, 0, 1.25, 0.6); box(plane, 1.1, 0.9, 3.0, W, 0, 1.3, -2.8); box(plane, 0.6, 0.5, 2.0, W, 0, 1.45, -5.0); box(plane, 1.32, 0.18, 6.0, Rr, 0, 1.0, -0.8);
      const cab = box(plane, 1.32, 0.7, 1.4, 0x9fd4ff, 0, 1.75, 1.3); cab.material = new T.MeshLambertMaterial({ color: 0x9fd4ff, transparent: true, opacity: 0.35 }); box(plane, 1.1, 0.5, 0.06, 0x9fd4ff, 0, 1.75, 2.05, [-0.5, 0, 0]);
      box(plane, 11, 0.16, 1.6, W, 0, 2.0, 0.9); for (const a of [-5.4, 5.4]) box(plane, 0.35, 0.18, 1.62, Rr, a, 2.0, 0.9); for (const a of [-1, 1]) { const s = box(plane, 0.08, 1.4, 0.08, 0xbbbbbb, a * 1.7, 1.45, 0.9); s.rotation.z = a * 0.9; }
      box(plane, 3.4, 0.1, 1.0, W, 0, 1.55, -5.6); box(plane, 0.1, 1.5, 1.1, Rr, 0, 2.3, -5.6); cyl(plane, 0.25, 0.4, 0.5, 0x888888, 0, 1.25, 2.95, 12, [PI / 2, 0, 0]);
      const prop = new T.Group(); prop.position.set(0, 1.25, 3.25); plane.add(prop); box(prop, 0.12, 2.0, 0.06, 0x222222, 0, 0, 0); plane.userData.prop = prop; const disc = new T.Mesh(new T.CircleGeometry(1.0, 20), new T.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.2, depthWrite: false, side: T.DoubleSide })); disc.position.set(0, 1.25, 3.27); plane.add(disc); plane.userData.disc = disc;
      for (const a of [-1, 1]) { cyl(plane, 0.04, 0.04, 0.9, 0x555555, a * 0.9, 0.45, 0.9, 6, [0, 0, a * 0.5]); wheel(plane, a * 1.1, 0.3, 0.9, 0.3); } wheel(plane, 0, 0.3, 2.4, 0.25); cyl(plane, 0.03, 0.03, 0.6, 0x555555, 0, 0.6, 2.4, 6);
      const nl = box(plane, 0.4, 0.18, 0.06, 0xfff4c2, 0, 1.0, 2.75); const lb = mkBeam(); lb.position.set(0, 1.0, 2.8); lb.rotation.x = 0.12; lb.scale.set(1.2, 1.2, 1.6); plane.add(lb); plane.userData.lb = lb; plane.userData.nl = nl;
      const nav = [[-5.6, 0xff2020], [5.6, 0x20ff40]].map(([x, c]) => { const m = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), basic(c)); m.position.set(x, 2.0, 0.9); plane.add(m); return m; }); plane.userData.nav = nav; }
    // ===== cangurus =====
    const roo = (fur) => { const q = new T.Group(); const M = lam(fur); const body = sph(q, 0.42, M, 0, 0.95, 0, 0.75, 1.0, 0.85); body.rotation.x = 0.35; sph(q, 0.3, M, 0, 0.6, -0.15, 1.0, 0.8, 1.2);
      const head = new T.Group(); head.position.set(0, 1.5, 0.22); q.add(head); sph(head, 0.17, M, 0, 0, 0, 0.9, 0.9, 1.3); sph(head, 0.09, M, 0, -0.03, 0.2, 0.9, 0.8, 1.2); sph(head, 0.03, 0x111111, 0, 0.0, 0.3);
      for (const a of [-1, 1]) { const e = new T.Mesh(new T.ConeGeometry(0.06, 0.24, 6), M); e.position.set(a * 0.08, 0.2, -0.04); e.rotation.z = -a * 0.2; head.add(e); sph(head, 0.03, 0x111111, a * 0.09, 0.05, 0.12); }
      const tail = new T.Mesh(new T.ConeGeometry(0.12, 1.2, 8), M); tail.position.set(0, 0.35, -0.7); tail.rotation.x = -1.25; q.add(tail);
      const legs = []; for (const a of [-1, 1]) { const lg = new T.Group(); lg.position.set(a * 0.18, 0.62, -0.1); q.add(lg); const th = sph(lg, 0.16, M, 0, -0.15, 0.08, 0.8, 1.3, 1.1); const ft = box(lg, 0.1, 0.07, 0.55, fur, 0, -0.55, 0.15); legs.push(lg); const arm = new T.Mesh(new T.CapsuleGeometry(0.04, 0.22, 3, 6), M); arm.position.set(a * 0.14, 1.05, 0.3); arm.rotation.x = -0.8; q.add(arm); }
      q.userData = { head, legs, tail }; g.add(q); return q; };
    const roos = []; for (let i = 0; i < 12; i++) roos.push(roo(i % 3 ? 0xc0683a : 0xa8582e)); const joey = roo(0xd8885a);
    const bag = new T.Group(); g.add(bag); { const bm = lam(0xc8b090); const b = cyl(bag, 0.24, 0.2, 0.36, bm, 0, 0, 0, 12); const st = box(bag, 0.05, 0.9, 0.03, 0xa89070, 0.1, 0.4, -0.12); st.rotation.z = -0.5; }
    // ===== cobra =====
    const snake = new T.Group(); g.add(snake); const seg = []; { const M = lam(0x8a6038); for (let i = 0; i < 18; i++) { const s = sph(snake, 0.07 - i * 0.0025, M, 0, 0.06, 0, 1, 0.8, 1.6); seg.push(s); } sph(seg[0], 0.05, M, 0, 0.0, 0.07, 1.2, 0.7, 1.4); }
    // ===== céu noturno =====
    const stp = new Float32Array(2400 * 3); for (let i = 0; i < 2400; i++) { const a = R() * PI * 2, e = 0.05 + R() * 1.45; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2400; stp[i * 3 + 1] = Math.sin(e) * 2400; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2400; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const milkT = cvs(1024, 256, (x, w, h) => { const r2 = rng(77); for (let i = 0; i < w; i++) { const k = 0.6 + 0.4 * Math.sin(i * 0.011) * Math.sin(i * 0.023 + 1); const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(160,170,255,0)'); q.addColorStop(0.5, `rgba(235,225,255,${0.6 * k})`); q.addColorStop(1, 'rgba(160,170,255,0)'); x.fillStyle = q; x.fillRect(i, 0, 1, h); }
      for (let i = 0; i < 3000; i++) { const yy = h / 2 + (r2() - 0.5) * h * 0.7 * r2(); x.fillStyle = `rgba(255,255,255,${0.3 + r2() * 0.6})`; x.fillRect(r2() * w, yy, 1.5, 1.5); } x.fillStyle = 'rgba(40,20,40,.45)'; for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(r2() * w, h / 2 + (r2() - 0.5) * 30, 20 + r2() * 40, 6 + r2() * 8, 0, 0, PI * 2); x.fill(); } });
    const milky = new T.Mesh(new T.PlaneGeometry(4200, 900), new T.MeshBasicMaterial({ map: milkT, transparent: true, depthWrite: false, fog: false, side: T.DoubleSide })); milky.position.set(0, 1300, -700); milky.rotation.set(0.55, 0, 0.5); g.add(milky);
    // ===== interior da casa cavada =====
    const inG = new T.Group(); inG.position.set(...OUT_IN); g.add(inG); { const stT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#efe2cc'; x.fillRect(0, 0, w, h); const r2 = rng(3); for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(150,110,70,${0.12 + r2() * 0.15})`; x.lineWidth = 2; x.beginPath(); const a = r2() * w, b = r2() * h; x.moveTo(a, b); x.lineTo(a + 14 + r2() * 20, b + (r2() - 0.5) * 6); x.stroke(); } }); stT.wrapS = stT.wrapT = T.RepeatWrapping; stT.repeat.set(3, 2);
      const sM = new T.MeshLambertMaterial({ map: stT, side: T.DoubleSide }); const fl = new T.Mesh(new T.PlaneGeometry(7, 6.4), lam(0xb8784a)); fl.rotation.x = -PI / 2; fl.position.y = 0.01; inG.add(fl);
      const vault = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 6.4, 24, 1, true, -PI / 2, PI), sM); vault.rotation.x = PI / 2; vault.rotation.z = 0; vault.scale.set(1, 1, 0.45); vault.rotation.set(PI / 2, 0, 0); vault.position.set(0, 1.6, 0); inG.add(vault);
      const back = new T.Mesh(new T.PlaneGeometry(7.2, 4.4), sM); back.position.set(0, 2.2, -3.2); inG.add(back); for (const x of [-3.4, 3.4]) { const w = new T.Mesh(new T.PlaneGeometry(6.4, 2.6), sM); w.rotation.y = PI / 2; w.position.set(x, 1.3, 0); inG.add(w); }
      box(inG, 2.3, 0.45, 1.1, 0x7a4a26, 2.0, 0.22, -1.6); box(inG, 2.2, 0.16, 1.0, 0xe8e0f0, 2.0, 0.52, -1.6); box(inG, 0.5, 0.14, 0.7, 0xffffff, 2.85, 0.66, -1.6); box(inG, 1.4, 0.06, 1.02, 0x2e6fb5, 1.7, 0.62, -1.6);
      box(inG, 1.2, 0.08, 0.6, 0x7a4a26, -2.4, 0.8, -2.3); for (const a of [-0.5, 0.5]) for (const b of [-0.25, 0.25]) box(inG, 0.06, 0.8, 0.06, 0x5a3a1c, -2.4 + a, 0.4, -2.3 + b); box(inG, 0.7, 0.4, 0.35, 0x3a3a3a, -2.4, 1.04, -2.35); cyl(inG, 0.015, 0.015, 0.8, 0x999999, -2.15, 1.6, -2.4, 4); for (let i = 0; i < 3; i++) cyl(inG, 0.05, 0.05, 0.04, [0xd62828, 0xffd21f, 0x3ddc6a][i], -2.6 + i * 0.15, 1.1, -2.17, 8, [PI / 2, 0, 0]);
      box(inG, 1.6, 0.08, 0.9, 0x8a5a32, -0.5, 0.75, 0.6); for (const a of [-0.7, 0.7]) for (const b of [-0.35, 0.35]) box(inG, 0.06, 0.75, 0.06, 0x5a3a1c, -0.5 + a, 0.37, 0.6 + b); cyl(inG, 0.1, 0.08, 0.2, 0xd8d0c0, -0.3, 0.88, 0.5, 10);
      box(inG, 0.6, 1.6, 0.3, 0x6a4a2a, -3.1, 0.8, 0.8); for (let i = 0; i < 6; i++) box(inG, 0.12, 0.3, 0.2, [0xd62828, 0x2e6fb5, 0xffd21f][i % 3], -3.0, 0.4 + (i % 3) * 0.5, 0.5 + Math.floor(i / 3) * 0.5); }
    const lampIn = new T.PointLight(0xffd8a0, 9, 11, 1.2); lampIn.position.set(0, 2.6, 0); inG.add(lampIn); const bulbIn = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), basic(0xffe8b0)); bulbIn.position.set(0, 2.85, 0); inG.add(bulbIn);
    const doorL = []; OUT_DOORS.forEach((x) => { const l = new T.PointLight(0xffb060, 0, 7, 1.5); l.position.set(x, 1.6, -7.8); g.add(l); doorL.push(l); });
    const placeVeh = (list, cfg) => { list.forEach(v => v.visible = false); return cfg; };
    return { bg: 0xd8b890, fog: [0xe8c8a0, 300, 2400], hemi: [0xfff4e0, 0xa85a30, 1.0], sun: [0xfff0d8, 1.05, [60, 90, 50]], far: 7000,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', hot = tod === 'hot', gr = tod === 'gray';
        const top = ni ? 0x02040e : du ? 0x2a2a6a : da ? 0x4a5a9a : gr ? 0x8a8a8a : hot ? 0x5a9ae0 : 0x2f78d8, hor = ni ? 0x0a1028 : du ? 0xff8a4a : da ? 0xffb88a : gr ? 0xb0aaa0 : hot ? 0xf0dcb8 : 0xbcd8f0;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x0a1028, 300, 3000] : gr ? [0xb0aaa0, 40, 400] : [hor, 500, 5000];
        this.hemi = ni ? [0x7a8ac8, 0x4a3038, 0.75] : du ? [0xffc0a0, 0x8a4a3a, 0.85] : da ? [0xffd0b0, 0x9a6a5a, 0.9] : gr ? [0xd0ccc4, 0x7a6a5a, 0.85] : [0xfff4e0, 0xa85a30, 1.0];
        this.sun = ni ? [0xa0b4ff, 0.45, [-30, 60, 40]] : du ? [0xff8a40, 0.9, [-150, 25, 60]] : da ? [0xffb070, 0.85, [150, 20, 80]] : gr ? [0xddd8d0, 0.35, [40, 80, 30]] : [0xfff0d8, hot ? 1.2 : 1.05, [60, 90, 50]];
        stars.visible = ni || !!p.stars; milky.visible = (ni && p.milky !== false) || !!p.milky;
        g.userData.uluru.material.color.set(ni ? 0x3a1a18 : du ? 0xd8482a : 0xc8502a);
        const lp = p.lamp ?? (ni || du ? 1 : 0); winM.color.set(lp > 0.05 ? 0xffc870 : 0x2a1a10); doorL.forEach(l => l.intensity = lp > 0.05 ? 6 : 0);
        const fi = p.fire ?? (ni || du ? 1 : 0); flames.forEach((f, i) => { f.visible = fi > 0.05; f.scale.set(fi, fi * (0.8 + 0.3 * Math.sin(t * 9 + i * 2)), fi); }); fireL.intensity = fi * (12 + Math.sin(t * 11) * 2);
        rotor.rotation.z = t * 1.6; sk.rotation.y = 0.6 + Math.sin(t * 0.8) * 0.2; sk.rotation.x = Math.sin(t * 2.3) * 0.08;
        const lg = p.lights || 0; lightsS.forEach((m, i) => m.material.color.set(lg > 0.05 && (i % 22) / 22 < lg + 0.01 ? 0xffd060 : 0x444444));
        // veículos
        const used = { jeep: 0, ute: 0, train: 0 }; Object.values(veh).flat().forEach(v => v.visible = false); const bm = p.beams || 0;
        (p.trucks || []).forEach(([x, z, ry, kind = 'jeep', cor]) => { const v = veh[kind][used[kind]++]; if (!v) return; v.visible = true; v.position.set(x, OUT_H(x, z), z); v.rotation.y = ry || 0; v.userData.L.forEach(l => l.material.color.set(bm > 0.05 ? 0xffffe0 : 0x8a8a70)); v.userData.beams.forEach((b, k) => { b.visible = bm > 0.02; b.material.opacity = (k === v.userData.beams.length - 1 ? 0.85 : 0.42) * bm; }); });
        // avião
        const pl = p.plane; plane.visible = !!pl; if (pl) { const q = pl === true ? { x: OUT_PARK[0], y: 0, z: OUT_PARK[2], ry: 0.9 } : pl; plane.position.set(q.x, (q.y || 0) + (q.y ? 0 : OUT_H(q.x, q.z)), q.z); plane.rotation.set(q.rx || 0, q.ry || 0, q.rz || 0, 'YXZ'); plane.userData.prop.rotation.z = t * 40 * (q.spin || 0); plane.userData.disc.visible = (q.spin || 0) > 0.5; plane.userData.prop.visible = (q.spin || 0) <= 0.5 || Math.sin(t * 60) > 0.6;
          const li = q.lights ? 1 : 0; plane.userData.lb.visible = li > 0; plane.userData.nl.material.color.set(li ? 0xffffe0 : 0xaaaaaa); plane.userData.nav.forEach((m, i) => m.visible = li > 0 || ni); }
        // cangurus
        const RL = p.roos || []; roos.forEach((q, i) => { const r = RL[i]; q.visible = !!r; if (!r) return; const [x, z, ry, hop, s = 1] = r; const ph = t * 5 + i * 1.7; const hy = hop ? Math.abs(Math.sin(ph)) * 0.9 * hop : 0; q.position.set(x, OUT_H(x, z) + hy * s, z); q.rotation.y = ry || 0; q.scale.setScalar(s); q.rotation.x = hop ? -0.25 : 0;
          q.userData.legs.forEach(l => l.rotation.x = hop ? (Math.sin(ph) > 0 ? -0.9 : 0.4) : 0); q.userData.head.rotation.x = hop ? 0.2 : Math.sin(t * 0.7 + i) * 0.15; q.userData.head.rotation.y = hop ? 0 : Math.sin(t * 0.5 + i * 3) * 0.4; });
        const J = p.joey; joey.visible = !!J; bag.visible = !!(J && J.bag); if (J) { const s = J.s ?? 0.38; const ph = t * 6; const hy = J.hop ? Math.abs(Math.sin(ph)) * 0.35 * J.hop : 0; joey.scale.setScalar(s); joey.rotation.set(J.hop ? -0.25 : 0, J.ry || 0, 0);
          if (J.bag) { bag.position.set(J.x, J.y, J.z); bag.rotation.y = J.ry || 0; joey.position.set(J.x, J.y - 0.8 * s, J.z); joey.userData.legs.forEach(l => l.visible = false); joey.userData.tail.visible = false; }
          else { joey.position.set(J.x, (J.y ?? OUT_H(J.x, J.z)) + hy, J.z); joey.userData.legs.forEach(l => { l.visible = true; l.rotation.x = J.hop ? (Math.sin(ph) > 0 ? -0.9 : 0.4) : 0; }); joey.userData.tail.visible = true; }
          joey.userData.head.rotation.x = J.look ?? Math.sin(t * 0.9) * 0.15; joey.userData.head.rotation.y = Math.sin(t * 0.6) * 0.3; }
        // cobra
        const S = p.snake; snake.visible = !!S; if (S) { const s = S.s ?? 1; snake.position.set(S.x, OUT_H(S.x, S.z), S.z); snake.rotation.y = S.ry || 0; snake.scale.setScalar(s); const st = S.strike || 0;
          seg.forEach((m, i) => { const z = -i * 0.11; const wav = Math.sin(t * 4 - i * 0.7) * 0.12 * (1 - st * 0.5); const rise = i < 6 ? st * (6 - i) * 0.06 : 0; m.position.set(wav, 0.06 + rise, z + (i < 6 ? st * 0.25 : 0)); }); }
        lampIn.intensity = (p.lampIn ?? 1) * 9; bulbIn.material.color.set((p.lampIn ?? 1) > 0.1 ? 0xffe8b0 : 0x333333);
      } };
  });
}

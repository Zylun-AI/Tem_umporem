// Cenário "europa": Vila Cristal em Europa, lua de Júpiter (longo "recomeçar numa lua de gelo"). Três zonas (p.zone):
//  - 'surf' (padrão): planície de gelo em y=0 com riscos marrons (lineae) e cristas; céu preto com estrelas; JÚPITER enorme e parado em −z
//    (centro ~(260, 190, −1500)), Sol pequeno em +x, Io (pontinho amarelo). Vila = cúpulas de entrada meio enterradas em EUR_DOMES
//    (porta pra +z), torre do POÇO em EUR_TOWER (0,·,−22) com guincho e cabo; reator com radiadores em (−34,·,−30); rover {x,z,ry,lights}.
//    {crack 0..1 = rachadura escura abrindo da torre pra +x, steam 0..1 = vapor saindo da torre, power, alarm, more (mais cúpulas), earth (pontinho azul), glass (cúpula de vidro EUR_GLASS com piso y=0,3)}.
//  - 'tunel': túnel/salão dentro do gelo em EUR_TUN (x=300). Abóbada de gelo ao longo de z (z −28..10, largura 9, altura 4,2), piso y=0.
//    Hortas com luz de LED nos lados (x=±3, z −24..−6), praça com mesas em z 0..8, porta redonda do POÇO no fundo (z=−28,  frente pra +z).
//    Aquário do axolote em {axo:[x,y,z]} (relativo a EUR_TUN; padrão [1.6, 0, 3]). {power, alarm, plant 0..1, party (bandeirinhas), shake, hoses (mangueiras juntas no chão)}.
//  - 'poco': corte do tubo do elevador em EUR_POCO (x=600). Parede de gelo ao fundo em z=−2,2 com camadas; tubo meio aberto pra câmera (raio 1,7, centro x=600,z=0).
//    Elevador (cápsula raio 1,25, altura 3, frente de vidro em +z) com piso em y = p.cap (padrão −3,3). Pressão do gelo em y=0: {squeeze 0..1} (dois calombos entram no tubo),
//    {melt 0..1} (calombos derretem), {hose 0..1} mangueira quente descendo pela direita até y = 14 − 14*hose, {steam 0..1} vapor na cápsula, {fog 0..1} vidro embaçado,
//    {crack 0..1} rachadura na parede, {km} número na placa da parede, {move} = deslocamento das marcas (sensação de subir), {lamp} luz da cápsula.
import * as T from 'three';
export const EUR_DOMES = [[-12, 6], [0, 9], [12, 6], [-22, -6], [22, -6]];
export const EUR_TOWER = [0, 0, -22];
export const EUR_GLASS = [-16, 0, 14];
export const EUR_TUN = [300, 0, 0];
export const EUR_POCO = [600, 0, 0];
export function europaEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('europa', (g) => {
    const R = rng(3737), PI = Math.PI; const skyM = sky(g, 2400); skyM.userData.set(0x000000, 0x05070c);
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = (c, o = {}) => new T.MeshBasicMaterial({ color: c, ...o });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 14, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const label = (txt, w, h, bg, fg, font) => cvs(w, h, (x) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = txt.split('\n'); L.forEach((s, i) => x.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * h / (L.length + 0.4))); });
    const SURF = new T.Group(), TUN = new T.Group(), POCO = new T.Group(); g.add(SURF, TUN, POCO);
    // ================= SUPERFÍCIE =================
    { const n = 1800, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const u = R() * 2 - 1, th = R() * PI * 2, r = 2000; const s = Math.sqrt(1 - u * u); a.set([Math.cos(th) * s * r, Math.abs(u) * r * 0.95 + 20, Math.sin(th) * s * r], i * 3); }
      const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.BufferAttribute(a, 3)); SURF.add(new T.Points(ge, new T.PointsMaterial({ color: 0xffffff, size: 2.0, sizeAttenuation: false, fog: false }))); }
    // Júpiter (iluminado de +x)
    const jt = cvs(1024, 512, (x, w, h) => { const bands = ['#e9dcc4', '#c9a27a', '#efe4d0', '#b98a62', '#f2e8d6', '#d4b08a', '#a87650', '#eadfca', '#c49a72', '#e6d6bc', '#b48660', '#efe2cc'];
      const r2 = rng(5); let y = 0; while (y < h) { const bh = 14 + r2() * 40; x.fillStyle = bands[(r2() * bands.length) | 0]; x.fillRect(0, y, w, bh + 1); y += bh; }
      for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r2() < .5 ? 255 : 120},${r2() < .5 ? 230 : 90},${r2() < .5 ? 200 : 60},.12)`; const yy = r2() * h; x.fillRect(r2() * w, yy, 20 + r2() * 90, 2 + r2() * 4); }
      x.fillStyle = '#c0583a'; x.beginPath(); x.ellipse(w * 0.62, h * 0.66, 46, 24, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(240,170,140,.7)'; x.beginPath(); x.ellipse(w * 0.62, h * 0.66, 30, 14, 0, 0, 7); x.fill(); });
    const jup = new T.Mesh(new T.SphereGeometry(165, 48, 32), new T.MeshLambertMaterial({ map: jt, emissive: 0x1a1208, fog: false })); jup.position.set(260, 190, -1500); jup.rotation.set(0.05, -0.6, 0.06); SURF.add(jup);
    const jL = new T.DirectionalLight(0xfff4e0, 1.6); jL.position.set(1400, 200, -800); jL.target = jup; SURF.add(jL, jL.target);
    const sunM = basic(0xffffff, { fog: false }); const sun = new T.Mesh(new T.SphereGeometry(4, 12, 10), sunM); sun.position.set(1700, 260, 300); SURF.add(sun);
    const halo = new T.Sprite(new T.SpriteMaterial({ map: cvs(128, 128, (x, w, h) => { const q = x.createRadialGradient(64, 64, 2, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,240,1)'); q.addColorStop(0.2, 'rgba(255,240,200,.4)'); q.addColorStop(1, 'rgba(255,230,180,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); halo.scale.set(80, 80, 1); halo.position.copy(sun.position); SURF.add(halo);
    const io = new T.Mesh(new T.SphereGeometry(9, 14, 10), basic(0xf2d36a, { fog: false })); io.position.set(-420, 260, -1600); SURF.add(io);
    const earth = new T.Mesh(new T.SphereGeometry(1.6, 8, 6), basic(0x7cc4ff, { fog: false })); earth.position.set(1690, 290, 340); SURF.add(earth);
    // chão de gelo com lineae
    const gt = cvs(1024, 1024, (x, w, h) => { x.fillStyle = '#dfe6ea'; x.fillRect(0, 0, w, h); const r2 = rng(17);
      for (let i = 0; i < 3000; i++) { const v = 200 + r2() * 50 | 0; x.fillStyle = `rgba(${v - 10},${v},${v + 8},.35)`; const s = 2 + r2() * 8; x.fillRect(r2() * w, r2() * h, s, s); }
      for (let i = 0; i < 26; i++) { const x0 = r2() * w, y0 = r2() * h, a = r2() * PI, L = 300 + r2() * 900, wd = 3 + r2() * 9; x.strokeStyle = `rgba(${150 + r2() * 30},${90 + r2() * 20},${60},.55)`; x.lineWidth = wd;
        x.beginPath(); for (let k = 0; k <= 30; k++) { const t = k / 30; const xx = x0 + Math.cos(a) * L * t + Math.sin(t * 9 + i) * 10, yy = y0 + Math.sin(a) * L * t + Math.cos(t * 7 + i) * 10; k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke();
        x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 1.5; x.stroke(); }
      for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(170,110,80,.18)'; x.beginPath(); x.ellipse(r2() * w, r2() * h, 60 + r2() * 120, 40 + r2() * 80, r2() * 3, 0, 7); x.fill(); } });
    gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.set(14, 14);
    const ground = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.MeshLambertMaterial({ map: gt })); ground.rotation.x = -PI / 2; SURF.add(ground);
    // cristas duplas e blocos (terreno caótico) longe da vila
    const ridgeM = lam(0xd6dde2), ridgeB = lam(0xb89a84);
    for (let i = 0; i < 14; i++) { const a = R() * PI, d = 70 + R() * 500, cx = Math.cos(R() * 7) * d, cz = -Math.abs(Math.sin(R() * 7) * d) - 40, L = 200 + R() * 600; for (const o of [-3, 3]) { const m = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, L, 6, 1, false), ridgeM); m.rotation.set(0, a, PI / 2); m.position.set(cx + Math.sin(a) * o, 0.4, cz + Math.cos(a) * o); m.scale.set(1, 1, 0.45); SURF.add(m); } const v = box(SURF, L, 0.1, 3.4, ridgeB, cx, 0.06, cz, [0, -a, 0]); }
    for (let i = 0; i < 120; i++) { const x = (R() - 0.5) * 800, z = -60 - R() * 500; const m = new T.Mesh(new T.BoxGeometry(2 + R() * 9, 1 + R() * 4, 2 + R() * 9), lam(R() < 0.5 ? 0xcfd8de : 0xe8edf0)); m.position.set(x, 0.5, z); m.rotation.set(R() * 0.3, R() * 3, R() * 0.3); SURF.add(m); }
    for (let i = 0; i < 200; i++) { const x = (R() - 0.5) * 300, z = (R() - 0.5) * 300; if (Math.hypot(x, z + 5) < 32) continue; const m = new T.Mesh(new T.DodecahedronGeometry(0.2 + R() * 0.7, 0), lam(0xe4eaee)); m.position.set(x, 0.1, z); m.scale.y = 0.5; SURF.add(m); }
    // cúpulas de entrada (meio enterradas)
    const domeM = lam(0xeef2f5), winM = basic(0xffd27a), redM = basic(0x501010);
    const mkDome = (x, z, s = 1) => { const d = new T.Group(); d.position.set(x, 0, z); d.scale.setScalar(s); SURF.add(d);
      const h = new T.Mesh(new T.SphereGeometry(3.2, 24, 12, 0, PI * 2, 0, PI / 2), domeM); h.scale.y = 0.62; d.add(h);
      const ring = new T.Mesh(new T.TorusGeometry(3.2, 0.18, 6, 32), lam(0x9aa4ac)); ring.rotation.x = PI / 2; ring.position.y = 0.05; d.add(ring);
      box(d, 1.4, 1.6, 1.2, 0xc9d1d8, 0, 0.8, 3.0); box(d, 1.0, 1.25, 0.06, 0x3a4048, 0, 0.7, 3.62); const w = box(d, 0.7, 0.18, 0.04, winM, 0, 1.45, 3.64); box(d, 0.18, 0.18, 0.06, redM, 0.6, 1.75, 3.62);
      for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + 0.4; const ww = box(d, 0.6, 0.25, 0.08, winM, Math.cos(a) * 2.95, 0.75, Math.sin(a) * 2.95); ww.lookAt(Math.cos(a) * 10, 0.75, Math.sin(a) * 10); }
      return d; };
    EUR_DOMES.forEach(([x, z]) => mkDome(x, z));
    const more = new T.Group(); SURF.add(more); for (const [x, z] of [[-36, 10], [36, 10], [-30, 28], [30, 28], [0, 30]]) { const d = mkDome(x, z, 0.9); SURF.remove(d); more.add(d); }
    // cúpula de vidro (mirante)
    const glassG = new T.Group(); glassG.position.set(...EUR_GLASS); SURF.add(glassG);
    { const gd = new T.Mesh(new T.SphereGeometry(3, 24, 12, 0, PI * 2, 0, PI / 2), new T.MeshPhongMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.18, shininess: 120, specular: 0xffffff, depthWrite: false, side: T.DoubleSide })); glassG.add(gd);
      const fl = new T.Mesh(new T.CylinderGeometry(3, 3, 0.3, 24), lam(0x8a949c)); fl.position.y = 0.15; glassG.add(fl); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; const rb = new T.Mesh(new T.TorusGeometry(3, 0.04, 4, 24, PI), lam(0x9aa4ac)); rb.rotation.set(0, a, 0); glassG.add(rb); } }
    // torre do poço
    const tower = new T.Group(); tower.position.set(...EUR_TOWER); SURF.add(tower); const steel = lam(0x8a929a), orng = lam(0xe8a020);
    { const H = 16; for (const [x, z] of [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]]) { const leg = cyl(tower, 0.16, 0.22, H, steel, x * 0.75, H / 2, z * 0.75, 6); leg.rotation.set(-z * 0.012, 0, x * 0.012); }
      for (let k = 1; k < 8; k++) { const y = k * 2; const s = 3.9 - k * 0.12; for (const r of [0, PI / 2]) { const b = box(tower, s, 0.12, 0.12, steel, 0, y, 0, [0, r, 0]); b.position.set(r ? s / 2 : 0, y, r ? 0 : s / 2); const b2 = b.clone(); b2.position.set(r ? -s / 2 : 0, y, r ? 0 : -s / 2); tower.add(b2); } }
      box(tower, 4, 0.4, 4, orng, 0, H, 0); cyl(tower, 0.9, 0.9, 1.4, 0x55595e, 0, H + 0.9, 0, 16, [0, 0, PI / 2]);
      cyl(tower, 0.03, 0.03, H, 0x222222, 0, H / 2, 0, 4);
      cyl(tower, 3.4, 3.6, 1.2, 0xbac3ca, 0, 0.6, 0, 24); cyl(tower, 1.6, 1.6, 1.25, 0x2a2e34, 0, 0.62, 0, 24);
      const sg = new T.Mesh(new T.PlaneGeometry(3.2, 0.8), new T.MeshBasicMaterial({ map: label('POÇO · 20 KM', 512, 128, '#e8a020', '#2b2d42', '900 64px Inter, sans-serif') })); sg.position.set(0, 3.2, 1.95); tower.add(sg);
      box(tower, 0.1, 1, 0.1, steel, 0, 2.7, 1.95); }
    const beacon = new T.Mesh(new T.SphereGeometry(0.35, 10, 8), basic(0xff4040)); beacon.position.set(EUR_TOWER[0], 17.8, EUR_TOWER[2]); SURF.add(beacon);
    // vapor da torre
    const steamT = cvs(128, 128, (x, w, h) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const steamS = []; for (let i = 0; i < 14; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: steamT, transparent: true, depthWrite: false, opacity: 0 })); SURF.add(s); steamS.push(s); }
    // reator + radiadores
    { const rg = new T.Group(); rg.position.set(-34, 0, -30); SURF.add(rg); cyl(rg, 2.2, 2.6, 4, 0xc9d1d8, 0, 2, 0, 18); box(rg, 1.2, 0.5, 1.2, 0xe8a020, 0, 4.2, 0);
      for (let i = 0; i < 5; i++) box(rg, 0.08, 3.2, 4, 0x3a4250, 3.4 + i * 0.7, 2.2, 0);
      const sg = new T.Mesh(new T.PlaneGeometry(2.4, 0.6), new T.MeshBasicMaterial({ map: label('REATOR', 256, 64, '#2b2d42', '#ffd23f', '900 44px Inter, sans-serif') })); sg.position.set(0, 2.6, 2.4); rg.add(sg); }
    // antenas
    for (const [x, z] of [[26, -16], [-8, -40]]) { cyl(SURF, 0.12, 0.16, 9, steel, x, 4.5, z, 6); const dsh = new T.Mesh(new T.SphereGeometry(1.8, 16, 8, 0, PI * 2, 0, PI / 3), lam(0xeeeeee)); dsh.position.set(x, 9.4, z); dsh.rotation.set(-0.9, 0.6, 0); SURF.add(dsh); }
    // rachadura (abre da torre pra +x)
    const crackM = new T.MeshBasicMaterial({ color: 0x101a24 }); const crack = new T.Mesh(new T.PlaneGeometry(1, 1), crackM); crack.rotation.x = -PI / 2; crack.position.y = 0.04; SURF.add(crack);
    const crackE = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: 0x6fb6ff, transparent: true, opacity: 0.5, depthWrite: false })); crackE.rotation.x = -PI / 2; crackE.position.y = 0.03; SURF.add(crackE);
    // rover
    const rover = new T.Group(); SURF.add(rover); box(rover, 3.4, 0.9, 2.0, 0xe8e2d6, 0, 1.0, 0); box(rover, 1.6, 0.8, 1.8, basic(0x9fd4ff), 0.4, 1.8, 0); box(rover, 1.7, 0.1, 1.9, 0xe8a020, 0.4, 2.25, 0);
    for (const x of [-1.2, 1.2]) for (const z of [-1.1, 1.1]) cyl(rover, 0.48, 0.48, 0.35, 0x1a1a1a, x, 0.48, z, 14, [PI / 2, 0, 0]);
    const rL = new T.SpotLight(0xfff2d0, 0, 50, 0.6, 0.5, 1); rL.position.set(1.8, 1.2, 0); rL.target.position.set(10, 0, 0); rover.add(rL, rL.target);
    const vilaL = new T.PointLight(0xffd8a0, 18, 30, 1.3); vilaL.position.set(0, 5, 10); SURF.add(vilaL);

    // ================= TÚNEL (dentro do gelo) =================
    TUN.position.set(...EUR_TUN);
    const iceT = cvs(512, 512, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#bfe4f5'); q.addColorStop(1, '#8fc6e4'); x.fillStyle = q; x.fillRect(0, 0, w, h); const r2 = rng(31);
      for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(255,255,255,${0.15 + r2() * 0.25})`; x.lineWidth = 1 + r2() * 3; x.beginPath(); const y0 = r2() * h; x.moveTo(0, y0); for (let k = 1; k <= 16; k++) x.lineTo(k * w / 16, y0 + Math.sin(k + i) * 8 + (r2() - 0.5) * 10); x.stroke(); }
      for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${r2() * 0.35})`; x.fillRect(r2() * w, r2() * h, 2 + r2() * 4, 2 + r2() * 4); } });
    iceT.wrapS = iceT.wrapT = T.RepeatWrapping; iceT.repeat.set(4, 2);
    const iceM = new T.MeshLambertMaterial({ map: iceT, emissive: 0x14303e, side: T.BackSide });
    { const vg = new T.CylinderGeometry(4.6, 4.6, 40, 32, 1, true, PI / 2, PI); const v = new T.Mesh(vg, iceM); v.scale.set(1, 1, 0.92); v.position.set(0, 0, -9); v.rotation.set(PI / 2, 0, 0); TUN.add(v);
      const end = new T.Mesh(new T.CircleGeometry(4.6, 32, 0, PI), new T.MeshLambertMaterial({ map: iceT, emissive: 0x14303e })); end.position.set(0, 0, -28.9); TUN.add(end);
      const end2 = end.clone(); end2.position.z = 10.9; end2.rotation.y = PI; TUN.add(end2); }
    const floorT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#5e6a74'; x.fillRect(0, 0, w, h); x.strokeStyle = '#47525b'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(w, i * 32); x.stroke(); } });
    floorT.wrapS = floorT.wrapT = T.RepeatWrapping; floorT.repeat.set(4, 18); const fl = new T.Mesh(new T.PlaneGeometry(9.4, 40), new T.MeshLambertMaterial({ map: floorT })); fl.rotation.x = -PI / 2; fl.position.set(0, 0.01, -9); TUN.add(fl);
    // hortas
    const ledM = basic(0xff8ae6), plants = [], bedM = lam(0x6b4a33), leafM = lam(0x3fae4a);
    for (const sx of [-1, 1]) for (let k = 0; k < 4; k++) { const z = -23 + k * 4.6; box(TUN, 1.6, 0.6, 3.8, bedM, sx * 3.1, 0.3, z); box(TUN, 0.22, 0.06, 3.6, ledM, sx * 3.1, 1.9, z); for (const zz of [z - 1.7, z + 1.7]) box(TUN, 0.05, 1.3, 0.05, 0x8a929a, sx * 3.1, 1.25, zz);
      const pl = new T.PointLight(0xff7ae0, 4, 6, 1.5); pl.position.set(sx * 3.1, 1.7, z); TUN.add(pl); plants.push({ pl });
      for (let i = 0; i < 12; i++) { const m = new T.Mesh(new T.SphereGeometry(0.22, 7, 5), leafM); m.position.set(sx * 3.1 + ((i % 3) - 1) * 0.45, 0.75, z - 1.6 + Math.floor(i / 3) * 1.05); TUN.add(m); plants.push({ m }); } }
    // praça: mesas e lâmpadas
    for (const [x, z] of [[-2, 2], [2, 6], [-2, 7]]) { cyl(TUN, 0.8, 0.8, 0.08, 0xd9c7a8, x, 0.75, z, 18); cyl(TUN, 0.08, 0.08, 0.75, 0x55595e, x, 0.37, z, 6); for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2; cyl(TUN, 0.25, 0.25, 0.45, 0x8a6a4a, x + Math.cos(a) * 1.15, 0.22, z + Math.sin(a) * 1.15, 10); } }
    const lamps = []; for (let z = -26; z <= 9; z += 5) { const b = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), basic(0xffe2a8)); b.position.set(0, 4.05, z); TUN.add(b); const L = new T.PointLight(0xffd6a0, 6, 10, 1.4); L.position.set(0, 3.7, z); TUN.add(L); lamps.push({ b, L }); }
    // bandeirinhas (festa)
    const party = new T.Group(); TUN.add(party); { const cs = [0xff595e, 0xffca3a, 0x8ac926, 0x1982c4, 0x6a4c93]; for (let k = 0; k < 3; k++) for (let i = 0; i < 18; i++) { const x = -4 + i * 0.47, z = 1 + k * 3; const f = new T.Mesh(new T.ConeGeometry(0.14, 0.3, 3), lam(cs[(i + k) % 5])); f.rotation.x = PI; f.position.set(x, 3.6 - Math.sin(i / 17 * PI) * 0.5, z); party.add(f); } }
    // porta redonda do poço
    { const d = new T.Group(); d.position.set(0, 0, -28.7); TUN.add(d); const ring = new T.Mesh(new T.TorusGeometry(1.5, 0.22, 10, 32), lam(0x8a929a)); ring.position.y = 1.6; d.add(ring); const dd = new T.Mesh(new T.CircleGeometry(1.45, 32), lam(0x4a525a)); dd.position.set(0, 1.6, 0.02); d.add(dd);
      for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; box(d, 0.12, 0.6, 0.06, 0xe8a020, Math.cos(a) * 1.1, 1.6 + Math.sin(a) * 1.1, 0.05, [0, 0, a]); }
      const sg = new T.Mesh(new T.PlaneGeometry(2.6, 0.75), new T.MeshBasicMaterial({ map: label('NA MARÉ GRANDE,\nNINGUÉM DESCE', 512, 148, '#ffd23f', '#2b2d42', '900 50px Inter, sans-serif') })); sg.position.set(0, 3.55, 0.05); d.add(sg); TUN.userData.sign = sg;
      const sg2 = new T.Mesh(new T.PlaneGeometry(2.6, 0.75), new T.MeshBasicMaterial({ map: label('O GELO AVISA.\nESCUTA ELE.', 512, 148, '#7dff9a', '#1b3a26', '900 54px Inter, sans-serif') })); sg2.position.set(0, 3.55, 0.06); d.add(sg2); TUN.userData.sign2 = sg2;
      const al = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), basic(0x501010)); al.position.set(1.9, 2.9, 0.1); d.add(al); TUN.userData.al = al; }
    // aquário do axolote
    const axo = new T.Group(); TUN.add(axo); { cyl(axo, 0.35, 0.35, 0.75, 0x6a4a33, 0, 0.37, 0, 12); const tank = new T.Mesh(new T.BoxGeometry(0.9, 0.55, 0.5), new T.MeshPhongMaterial({ color: 0x9fe0ff, transparent: true, opacity: 0.28, shininess: 100, depthWrite: false })); tank.position.y = 1.03; axo.add(tank); const ed = new T.LineSegments(new T.EdgesGeometry(tank.geometry), new T.LineBasicMaterial({ color: 0xe8f8ff })); ed.position.y = 1.03; axo.add(ed); const wt = new T.Mesh(new T.BoxGeometry(0.86, 0.42, 0.46), new T.MeshBasicMaterial({ color: 0x4fb8e8, transparent: true, opacity: 0.25, depthWrite: false })); wt.position.y = 0.99; axo.add(wt);
      const body = new T.Group(); body.position.set(0, 0.9, 0); body.scale.setScalar(0.65); axo.add(body); const pink = lam(0xf7a8c4); const b = new T.Mesh(new T.CapsuleGeometry(0.06, 0.22, 4, 8), pink); b.rotation.z = PI / 2; body.add(b); const hd = new T.Mesh(new T.SphereGeometry(0.075, 10, 8), pink); hd.position.x = 0.16; hd.scale.set(1, 0.8, 1.15); body.add(hd);
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const gl = new T.Mesh(new T.ConeGeometry(0.018, 0.09, 4), lam(0xff5c8a)); gl.position.set(0.15, 0.05 - i * 0.03, s * 0.08); gl.rotation.set(s * 0.9, 0, 0.4 - i * 0.4); body.add(gl); }
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.012, 6, 4), basic(0x111111)); e.position.set(0.22, 0.02, s * 0.04); body.add(e); }
      const tail = new T.Mesh(new T.ConeGeometry(0.04, 0.16, 4), pink); tail.rotation.z = PI / 2; tail.position.x = -0.22; body.add(tail);
      const gr = new T.Mesh(new T.BoxGeometry(0.88, 0.05, 0.48), lam(0xd8c8a0)); gr.position.y = 0.78; axo.add(gr); axo.userData.body = body; }
    // mangueiras juntas
    const hoses = new T.Group(); TUN.add(hoses); { const hm = lam(0x2e8b57); for (let i = 0; i < 5; i++) { const curve = new T.CatmullRomCurve3([new T.Vector3(-3 + i * 0.3, 0.08, 6), new T.Vector3(-1.5 + i * 0.25, 0.08, -6), new T.Vector3(-0.6 + i * 0.15, 0.08, -20), new T.Vector3(-0.3 + i * 0.1, 0.4, -28.4)]); const tb = new T.Mesh(new T.TubeGeometry(curve, 40, 0.06, 6), i % 2 ? hm : lam(0xe8a020)); hoses.add(tb); } }
    const tunHemi = new T.PointLight(0xbfe6ff, 10, 40, 1); tunHemi.position.set(0, 3, -9); TUN.add(tunHemi);

    // ================= POÇO (corte) =================
    POCO.position.set(...EUR_POCO);
    const wallT = cvs(512, 1024, (x, w, h) => { x.fillStyle = '#7fb3cf'; x.fillRect(0, 0, w, h); const r2 = rng(41); for (let y = 0; y < h; y += 6 + r2() * 26) { x.fillStyle = `rgba(${200 + r2() * 55},${230 + r2() * 25},255,${0.08 + r2() * 0.2})`; x.fillRect(0, y, w, 2 + r2() * 10); }
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(255,255,255,${r2() * 0.4})`; const s = 1 + r2() * 3; x.beginPath(); x.arc(r2() * w, r2() * h, s, 0, 7); x.fill(); } });
    wallT.wrapS = wallT.wrapT = T.RepeatWrapping; wallT.repeat.set(2, 3);
    const wallM = new T.MeshLambertMaterial({ map: wallT, emissive: 0x0c2230 }); const wall = new T.Mesh(new T.PlaneGeometry(40, 90), wallM); wall.position.set(0, 0, -2.2); POCO.add(wall);
    const sideM = new T.MeshLambertMaterial({ map: wallT, emissive: 0x0a1c28 }); for (const s of [-1, 1]) { const sw = new T.Mesh(new T.BoxGeometry(18, 90, 4.4), sideM); sw.position.set(s * (1.75 + 9), 0, 0); POCO.add(sw); }
    // tubo (metade de trás) + trilhos
    const tubeM = new T.MeshPhongMaterial({ color: 0xa8b4bc, shininess: 40, side: T.BackSide }); const tube = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, 90, 28, 1, true, PI / 2, PI), tubeM); POCO.add(tube);
    for (const s of [-1, 1]) cyl(POCO, 0.06, 0.06, 90, 0x55595e, s * 1.2, 0, -1.2, 6);
    const rings = []; for (let i = 0; i < 18; i++) { const r = new T.Mesh(new T.TorusGeometry(1.74, 0.06, 4, 24, PI), lam(0x6a747c)); r.rotation.set(PI / 2, 0, PI); POCO.add(r); rings.push(r); }
    // marcas de km
    const kmCv = document.createElement('canvas'); kmCv.width = 256; kmCv.height = 96; const kmX = kmCv.getContext('2d'); const kmT = new T.CanvasTexture(kmCv); kmT.colorSpace = T.SRGBColorSpace;
    const kmP = new T.Mesh(new T.PlaneGeometry(1.4, 0.52), new T.MeshBasicMaterial({ map: kmT })); kmP.position.set(-2.6, 1.0, -2.15); POCO.add(kmP); let kmLast = null;
    // calombos de gelo (pressão)
    const bulM = new T.MeshLambertMaterial({ color: 0xcfeefc, emissive: 0x1a3a4a, transparent: true, opacity: 0.92 }); const bul = []; for (const s of [-1, 1]) { const b = new T.Mesh(new T.SphereGeometry(1.4, 20, 14), bulM); b.scale.set(1, 1.5, 1.1); POCO.add(b); bul.push({ b, s }); }
    // rachadura
    const crk = new T.Group(); POCO.add(crk); { const pts = []; let x = -6, y = 9; for (let i = 0; i < 14; i++) { pts.push([x, y]); x += 0.9 + Math.sin(i * 2.1) * 0.3; y -= 1.2 + Math.cos(i * 1.7) * 0.5; } for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; const L = Math.hypot(x2 - x1, y2 - y1); const m = new T.Mesh(new T.PlaneGeometry(L, 0.14), basic(0x0b1c28)); m.position.set((x1 + x2) / 2, (y1 + y2) / 2, -2.15); m.rotation.z = Math.atan2(y2 - y1, x2 - x1); m.userData.i = i; crk.add(m); } }
    // cápsula
    const cap = new T.Group(); POCO.add(cap); const capM = lam(0xe8e2d6);
    { const back = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 3, 24, 1, true, 0.5, PI * 2 - 1.0), new T.MeshLambertMaterial({ color: 0xe8e2d6, side: T.DoubleSide })); back.position.y = 1.5; cap.add(back);
      const fl = cyl(cap, 1.25, 1.25, 0.14, 0x55595e, 0, 0.0, 0, 24); const top = cyl(cap, 1.25, 1.25, 0.18, capM, 0, 3.05, 0, 24); box(cap, 2.0, 0.22, 0.4, orng, 0, 3.2, 0);
      cyl(cap, 0.25, 0.25, 0.5, 0x55595e, 0, 3.45, 0, 10); const glass = new T.Mesh(new T.CylinderGeometry(1.26, 1.26, 2.7, 24, 1, true, -0.5, 1.0), new T.MeshPhongMaterial({ color: 0xcfefff, transparent: true, opacity: 0.12, shininess: 120, specular: 0xffffff, depthWrite: false })); glass.position.y = 1.5; cap.add(glass); cap.userData.glass = glass;
      for (const a of [-0.5, 0.5]) { const p = box(cap, 0.12, 2.9, 0.12, capM, Math.sin(a) * 1.25, 1.5, Math.cos(a) * 1.25); }
      const bench = box(cap, 1.6, 0.1, 0.5, 0x3d5a80, 0, 0.5, -0.75); box(cap, 1.6, 0.4, 0.1, 0x3d5a80, 0, 0.3, -0.5);
      const cl = new T.PointLight(0xfff0d0, 6, 6, 1.3); cl.position.set(0, 2.7, 0.2); cap.add(cl); cap.userData.L = cl; const bulb = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), basic(0xfff0d0)); bulb.position.set(0, 2.9, 0); cap.add(bulb); cap.userData.bulb = bulb;
      const fogM = new T.Mesh(new T.CylinderGeometry(1.27, 1.27, 2.7, 24, 1, true, -0.5, 1.0), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); fogM.position.y = 1.5; cap.add(fogM); cap.userData.fog = fogM; }
    const cable = cyl(POCO, 0.03, 0.03, 1, 0x222222, 0, 0, 0, 4);
    // mangueira quente + vapor
    const hose = cyl(POCO, 0.09, 0.09, 1, 0xe8a020, 1.35, 0, -0.6, 8); const nozzle = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), basic(0xffb060)); POCO.add(nozzle);
    const pst = []; for (let i = 0; i < 26; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: steamT, transparent: true, depthWrite: false, opacity: 0 })); POCO.add(s); pst.push(s); }
    const pocoL = new T.PointLight(0x9fd8ff, 8, 30, 1.2); pocoL.position.set(0, 4, 4); POCO.add(pocoL); const hotL = new T.PointLight(0xffa060, 0, 8, 1.5); POCO.add(hotL);

    return { bg: 0x000000, fog: null, hemi: [0xa8c0e0, 0x4a5868, 0.9], sun: [0xfff2e0, 0.9, [300, 120, -200]], far: 4200,
      apply(p, t) {
        const zone = p.zone || 'surf'; SURF.visible = zone === 'surf'; TUN.visible = zone === 'tunel'; POCO.visible = zone === 'poco';
        const pw = p.power ?? 1, al = p.alarm || 0;
        if (zone === 'surf') { this.hemi = [0xa8c0e0, 0x4a5868, 0.85]; this.sun = [0xfff2e0, 1.0, [300, 120, -200]]; this.bg = 0x000000;
          winM.color.set(pw > 0.5 ? 0xffd27a : 0x2a2e38); vilaL.intensity = 18 * pw; more.visible = !!p.more; glassG.visible = p.glass !== false; earth.visible = p.earth !== false;
          beacon.material.color.set((al > 0 ? Math.sin(t * 10) > 0 : Math.sin(t * 3) > 0.6) ? 0xff3030 : 0x501010);
          const ck = p.crack || 0; crack.visible = crackE.visible = ck > 0.01; const L = 6 + ck * 60; crack.scale.set(L, 0.25 + ck * 0.9, 1); crack.position.set(EUR_TOWER[0] + 2 + L / 2, 0.05, EUR_TOWER[2] + 1); crack.rotation.z = -0.15; crackE.scale.set(L + 2, 0.8 + ck * 2.2, 1); crackE.position.copy(crack.position); crackE.position.y = 0.035; crackE.rotation.z = -0.15;
          const sm = p.steam || 0; steamS.forEach((s, i) => { const k = ((t * 0.35 + i / steamS.length) % 1); s.position.set(EUR_TOWER[0] + Math.sin(i * 3.1) * (1 + k * 3), 1 + k * 14, EUR_TOWER[2] + Math.cos(i * 2.3) * (1 + k * 3)); const sc = 2 + k * 7; s.scale.set(sc, sc, 1); s.material.opacity = sm * 0.55 * (1 - k); s.visible = sm > 0.01; });
          const rv = p.rover; rover.visible = !!rv; if (rv) { rover.position.set(rv.x, 0, rv.z); rover.rotation.y = rv.ry || 0; rL.intensity = rv.lights ? 40 : 0; }
        } else if (zone === 'tunel') { this.hemi = [0xbfe6ff, 0x3a4a58, 0.75]; this.sun = [0xbfe6ff, 0.25, [0, 20, 10]]; this.bg = 0x0a1a24;
          const pl = p.plant ?? 1; plants.forEach(o => { if (o.m) { o.m.visible = pl > 0.02; o.m.scale.setScalar(0.3 + pl * 0.9); } if (o.pl) o.pl.intensity = 4 * pw; }); ledM.color.set(pw > 0.5 ? 0xff5ad8 : 0x3a2a38);
          lamps.forEach((o, i) => { const fl = (p.flick && Math.sin(t * 23 + i * 5) > 0.3) ? 0.2 : 1; o.L.intensity = 6 * pw * fl; o.b.material.color.set(pw * fl > 0.5 ? 0xffe2a8 : 0x3a3a3a); });
          tunHemi.intensity = 10 * (0.4 + 0.6 * pw); party.visible = !!p.party; hoses.visible = !!p.hoses;
          TUN.userData.al.material.color.set(al > 0 && Math.sin(t * 10) > 0 ? 0xff2020 : 0x501010); TUN.userData.sign2.visible = !!p.sign2;
          const ax = p.axo === false ? null : (p.axo || [1.6, 0, 3]); axo.visible = !!ax; if (ax) { axo.position.set(ax[0], ax[1], ax[2]); axo.rotation.y = ax[3] || 0; const b = axo.userData.body; b.position.x = Math.sin(t * 0.5) * 0.18; b.rotation.y = Math.cos(t * 0.5) > 0 ? 0 : PI; b.position.y = 0.9 + Math.sin(t * 1.3) * 0.04; }
        } else { this.hemi = [0x9fd8ff, 0x23384a, 0.7]; this.sun = [0xbfe6ff, 0.35, [5, 20, 15]]; this.bg = 0x061018;
          const cy = p.cap ?? -3.3; cap.position.set(0, cy, 0); const sq = (p.squeeze || 0) * (1 - (p.melt || 0));
          bul.forEach(({ b, s }) => { b.position.set(s * (1.75 + 1.2 - sq * 1.6), 1.6, 0); b.visible = sq > 0.01; b.scale.set(0.86, 1.5, 1.0); });
          cable.position.set(0, (cy + 3.6 + 45) / 2, 0); cable.scale.y = Math.max(0.1, 45 - (cy + 3.6));
          const mv = p.move || 0; rings.forEach((r, i) => { r.position.y = ((i * 5 - mv) % 90 + 90) % 90 - 45; });
          const km = p.km ?? 12; if (km !== kmLast) { kmLast = km; kmX.fillStyle = '#e8a020'; kmX.fillRect(0, 0, 256, 96); kmX.fillStyle = '#2b2d42'; kmX.font = '900 60px Inter, sans-serif'; kmX.textAlign = 'center'; kmX.fillText('KM ' + km, 128, 70); kmT.needsUpdate = true; }
          kmP.position.y = 1 - mv;
          const ck = p.crack || 0; crk.children.forEach(m => m.visible = m.userData.i < ck * 13);
          const hs = p.hose || 0; const hy = 45 - hs * (45 - (1.6)); hose.visible = nozzle.visible = hs > 0.01; hose.position.set(1.35, (45 + hy) / 2, -0.6); hose.scale.y = Math.max(0.1, 45 - hy); nozzle.position.set(1.35, hy, -0.6);
          const stm = p.steam || 0; hotL.intensity = stm * 10; hotL.position.set(0, 1, 0.5);
          pst.forEach((s, i) => { const k = ((t * 0.5 + i / pst.length) % 1); s.position.set(Math.sin(i * 2.7) * 1.4, 1.5 - 2.5 + k * 5 + Math.sin(i) * 0.5, Math.cos(i * 1.9) * 0.6 - 0.3); const sc = 0.8 + k * 1.6; s.scale.set(sc, sc, 1); s.material.opacity = stm * 0.6 * Math.sin(k * PI); s.visible = stm > 0.01; });
          cap.userData.fog.material.opacity = (p.fog || 0) * 0.55; const lp = p.lamp ?? 1; cap.userData.L.intensity = 6 * lp; cap.userData.bulb.material.color.set(lp > 0.5 ? 0xfff0d0 : 0x444444); pocoL.intensity = 8 * pw;
        }
      } };
  });
}

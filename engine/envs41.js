// Cenário "artico": Vila Deriva em cima do gelo do mar, perto do Polo Norte (longo "recomeçar no gelo do Polo Norte").
//  - GELO: placa plana com topo em y=0 (2 m de espessura, água escura embaixo em y=−0,45). A RACHADURA corre de oeste a leste em z = ART_CZ(x) (~z 5..11 perto da vila).
//    p.crack {line 0..1 (risco escuro no gelo), w metros (a parte SUL, z > ART_CZ, anda +w em z e abre água preta)}. Tudo que está no lado sul (casas ART_SOUTH,
//    canil ART_KENNEL) anda junto: no shots.js some w ao z de quem está no sul. Com w>0 a borda da placa mostra a espessura do gelo (azul-claro).
//  - VILA: casas de madeira em ESQUIS (dá pra arrastar) em ART_NORTH (porta virada pra praça na origem) e ART_SOUTH; canil (casinha) em ART_KENNEL.
//    Postes com luz na praça; placa em ART_SIGN (p.sign 'LINHA|LINHA', frente pra +z); mastro com bandeira do "POLO" (p.pole [x,z]).
//  - NAVIO Sabiá preso no gelo em ART_SHIP (−34,·,−32), comprido em x (proa pra +x), casco vermelho, casario branco na popa, guindaste. p.shipLights.
//  - CRISTAS DE PRESSÃO (blocos de gelo empilhados) em z≈−60 e x≈60. Buracos de pesca p.holes [[x,z]].
//  - BICHOS: urso-polar p.bear {x,z,ry,walk,s,sniff,stand,look}; filhote de husky p.dog {x,z,y?,ry,walk,run,bark,howl,wag,s,light (coleira com luzinha),glow (tamanho do brilho)}.
//  - Trenós p.sleds [[x,z,ry]] (até 4, no gelo); p.bridge {x,z,ry,len} = trenó comprido deitado atravessando a rachadura (y=0,12).
//    Sinalizadores p.flares [[x,y,z]] (luz vermelha). p.more = figurantes não, só casas extras ao fundo.
//  - Clima: p.tod 'day'|'midnight' (sol da meia-noite, dourado e baixo)|'dusk'|'polar' (noite polar)|'storm'|'gray'; p.snowfall, p.wind, p.snowAt [x,z],
//    p.aurora 0..1, p.stars, p.lamp (janelas e postes), p.moon.
import * as T from 'three';
export const ART_CZ = (x) => 8 + 2.2 * Math.sin(x * 0.12) + 1.0 * Math.sin(x * 0.37 + 1.3);
export const ART_NORTH = [[-11, -3], [-4, -9], [5, -8], [12, -2], [-17, -13], [10, -17], [-2, -19]];
export const ART_SOUTH = [[-9, 18], [4, 19]];
export const ART_KENNEL = [15, 15];
export const ART_SHIP = [-34, -32];
export const ART_SIGN = [3, 2.5];
export function articoEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('artico', (g) => {
    const R = rng(4141), PI = Math.PI, skyM = sky(g, 2600);
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    // ===== água =====
    const water = new T.Mesh(new T.PlaneGeometry(3000, 3000), new T.MeshPhongMaterial({ color: 0x0a1a26, shininess: 80, specular: 0x446688 })); water.rotation.x = -PI / 2; water.position.y = -0.45; g.add(water);
    // ===== placas de gelo (norte e sul da rachadura) =====
    const snowT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); const r2 = rng(9); for (let i = 0; i < 900; i++) { const v = 0.88 + r2() * 0.12; x.fillStyle = `rgba(${215 * v | 0},${228 * v | 0},${245 * v | 0},.55)`; x.beginPath(); x.ellipse(r2() * w, r2() * h, 2 + r2() * 14, 1 + r2() * 3, 0, 0, 6.3); x.fill(); } });
    snowT.wrapS = snowT.wrapT = T.RepeatWrapping; snowT.repeat.set(0.03, 0.03);
    const topM = new T.MeshLambertMaterial({ map: snowT, color: 0xf4f8fc }), sideM = new T.MeshLambertMaterial({ color: 0x8fc4dc });
    const slab = (south) => { const s = new T.Shape(); const L = 700, N = 160; const pts = []; for (let i = 0; i <= N; i++) { const x = -L + i / N * 2 * L; pts.push([x, ART_CZ(x)]); }
      if (!south) { s.moveTo(-L, 700); pts.forEach(([x, z]) => s.lineTo(x, -z)); s.lineTo(L, 700); } else { s.moveTo(-L, -700); pts.forEach(([x, z]) => s.lineTo(x, -z)); s.lineTo(L, -700); }
      // shape em (x, −z); extrusão vira espessura
      const geo = new T.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false, curveSegments: 1, steps: 1 }); geo.rotateX(-PI / 2); geo.translate(0, -2, 0);
      // UV do topo em coordenadas do mundo
      const uv = geo.attributes.uv, pos = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i), pos.getZ(i));
      const m = new T.Mesh(geo, [topM, sideM]); const q = new T.Group(); q.add(m); g.add(q); return q; };
    const north = slab(false), south = slab(true);
    // risco da rachadura
    const lineM = new T.MeshBasicMaterial({ color: 0x1a2a38, transparent: true, opacity: 0 }); { const N = 120, pos = [], idx = []; for (let i = 0; i <= N; i++) { const x = -120 + i / N * 240, z = ART_CZ(x); pos.push(x, 0.03, z - 0.22 - 0.1 * Math.sin(x * 2.1), x, 0.03, z + 0.22 + 0.1 * Math.sin(x * 1.7)); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
      const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); lg.setIndex(idx); const lm = new T.Mesh(lg, lineM); g.add(lm); }
    // pedacinhos de gelo boiando na água aberta
    const bits = []; for (let i = 0; i < 40; i++) { const m = box(g, 0.4 + R() * 0.8, 0.2, 0.4 + R() * 0.7, 0xe8f2f8, 0, -0.38, 0, [0, R() * 3, 0]); m.userData.u = [-40 + R() * 80, R()]; m.visible = false; bits.push(m); }
    // ===== cristas de pressão =====
    const iceM = new T.MeshLambertMaterial({ color: 0xdff0fa, flatShading: true });
    const ridge = (x0, z0, x1, z1, n, hh) => { for (let i = 0; i < n; i++) { const u = i / n; const x = lerp(x0, x1, u) + (R() - 0.5) * 3, z = lerp(z0, z1, u) + (R() - 0.5) * 3; const s = 0.8 + R() * 1.8 * hh; const m = new T.Mesh(new T.BoxGeometry(s * 1.6, s * 0.5, s), iceM); m.position.set(x, s * 0.2 + R() * hh, z); m.rotation.set((R() - 0.5) * 1.4, R() * 3, (R() - 0.5) * 1.4); north.add(m); } };
    ridge(-160, -62, 160, -58, 170, 1.6); ridge(60, -50, 90, 160, 60, 1.0); ridge(-200, -140, 200, -150, 90, 2.2);
    for (let i = 0; i < 70; i++) { const x = -200 + R() * 400, z = -200 + R() * 400; if (Math.hypot(x, z) < 45) continue; const m = new T.Mesh(new T.SphereGeometry(1 + R() * 3, 8, 5, 0, PI * 2, 0, PI / 2), topM); m.scale.set(1.6, 0.25, 1); m.position.set(x, 0, z); m.rotation.y = R() * 3; (z > ART_CZ(x) ? south : north).add(m); }
    // ===== casas em esquis =====
    const woodT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, i * 16 + 8); x.lineTo(w, i * 16 + 8); x.stroke(); } });
    const cols = [0xc8402a, 0xf2b705, 0x2e6fb5, 0x2a9d8f, 0xe76f51, 0x8e6cf0, 0xd62828];
    const winM = new T.MeshBasicMaterial({ color: 0xffd27a }), winOff = new T.MeshBasicMaterial({ color: 0x2a3a4a });
    const lamps = [];
    const mkHouse = (i) => { const h = new T.Group(); const wm = new T.MeshLambertMaterial({ map: woodT, color: cols[i % cols.length] });
      for (const s of [-1, 1]) { box(h, 0.18, 0.18, 5.2, 0x5a3a1c, s * 1.5, 0.09, 0); box(h, 0.18, 0.18, 0.6, 0x5a3a1c, s * 1.5, 0.22, 2.75, [-0.5, 0, 0]); }    // esquis
      for (const z of [-1.8, 0, 1.8]) for (const s of [-1, 1]) box(h, 0.12, 0.35, 0.12, 0x3a2a1a, s * 1.5, 0.35, z);
      box(h, 3.6, 2.4, 4.4, wm, 0, 1.7, 0); const roof = new T.Mesh(new T.CylinderGeometry(0.01, 2.75, 1.5, 4, 1), lam(0xf4f8fc)); roof.rotation.y = PI / 4; roof.scale.set(1, 1, 1.22); roof.position.y = 3.65; h.add(roof);
      box(h, 0.9, 1.7, 0.08, 0x3a2414, 0, 1.35, 2.22); box(h, 1.6, 0.12, 1.0, 0x8a6a44, 0, 0.5, 2.7);
      const w1 = box(h, 0.8, 0.7, 0.06, winOff, 1.1, 2.0, 2.22), w2 = box(h, 0.06, 0.7, 0.9, winOff, 1.83, 2.0, 0), w3 = box(h, 0.06, 0.7, 0.9, winOff, -1.83, 2.0, 0); lamps.push(w1, w2, w3);
      cyl(h, 0.12, 0.12, 0.9, 0x555555, -1.0, 4.0, -1.0, 8); h.userData.chim = [-1.0, 4.5, -1.0]; return h; };
    const houses = [];
    ART_NORTH.forEach(([x, z], i) => { const h = mkHouse(i); h.position.set(x, 0, z); h.rotation.y = Math.atan2(-x, -z); north.add(h); houses.push(h); });
    ART_SOUTH.forEach(([x, z], i) => { const h = mkHouse(i + 3); h.position.set(x, 0, z); h.rotation.y = Math.atan2(-x, -z) + 0.3; south.add(h); houses.push(h); });
    const more = []; for (const [x, z] of [[-26, -4], [24, -10], [-28, 6], [26, 2], [-8, -30], [18, -28]]) { const h = mkHouse(more.length + 1); h.position.set(x, 0, z); h.rotation.y = Math.atan2(-x, -z); north.add(h); more.push(h); }
    // canil (casinha do husky), porta pra −z (pra vila)
    { const k = new T.Group(); k.position.set(ART_KENNEL[0], 0, ART_KENNEL[1]); k.rotation.y = PI + 0.4; south.add(k); const km = new T.MeshLambertMaterial({ map: woodT, color: 0xc8402a });
      box(k, 1.4, 1.0, 1.6, km, 0, 0.55, 0); const rf = new T.Mesh(new T.CylinderGeometry(0.01, 1.15, 0.6, 4, 1), lam(0xf4f8fc)); rf.rotation.y = PI / 4; rf.scale.set(1, 1, 1.15); rf.position.y = 1.35; k.add(rf);
      box(k, 0.6, 0.6, 0.06, 0x14100c, 0, 0.4, 0.8); box(k, 0.5, 0.05, 0.5, 0x8a6a44, 0.9, 0.05, 0.7); }
    // postes da praça
    const poleL = []; for (const [x, z] of [[-6, 3], [7, 3], [-7, -5], [8, -5]]) { cyl(north, 0.08, 0.1, 4.2, 0x3a3a44, x, 2.1, z, 6); const hd = box(north, 0.5, 0.25, 0.5, 0x777766, x, 4.3, z); poleL.push(hd); lamps.push(hd); }
    // placa
    const signC = document.createElement('canvas'); signC.width = 512; signC.height = 256; const signX = signC.getContext('2d'); const signTex = new T.CanvasTexture(signC); signTex.colorSpace = T.SRGBColorSpace;
    const sign = new T.Group(); sign.position.set(ART_SIGN[0], 0, ART_SIGN[1]); north.add(sign); for (const s of [-1, 1]) cyl(sign, 0.07, 0.07, 2.4, 0x5a3a1c, s * 1.1, 1.2, 0, 6);
    box(sign, 2.7, 1.4, 0.06, 0x5a3a1c, 0, 1.9, -0.04); const signP = new T.Mesh(new T.PlaneGeometry(2.6, 1.3), new T.MeshLambertMaterial({ map: signTex })); signP.position.set(0, 1.9, 0.0); sign.add(signP);
    let signTxt = null; const drawSign = (txt) => { if (txt === signTxt) return; signTxt = txt; signX.fillStyle = '#f2e6c8'; signX.fillRect(0, 0, 512, 256); signX.fillStyle = '#1d3557'; signX.textAlign = 'center'; const L = String(txt || '').split('|'); const fs = L.length > 2 ? 32 : 38, sp = L.length > 2 ? 48 : 58; signX.font = `900 ${fs}px Inter, sans-serif`; L.forEach((l, i) => signX.fillText(l, 256, 128 - (L.length - 1) * sp / 2 + i * sp + 12)); signTex.needsUpdate = true; };
    // mastro do "polo" (listrado)
    const pole = new T.Group(); g.add(pole); { const stT = cvs(32, 256, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#d62828'; x.fillRect(0, i * 32, w, 32); } }); const m = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 3.2, 12), new T.MeshLambertMaterial({ map: stT })); m.position.y = 1.6; pole.add(m);
      const b = new T.Mesh(new T.SphereGeometry(0.25, 12, 8), lam(0xf2c200)); b.position.y = 3.35; pole.add(b); const fl = new T.Mesh(new T.PlaneGeometry(1.2, 0.75), new T.MeshLambertMaterial({ color: 0x2a9d2a, side: T.DoubleSide })); fl.position.set(0.62, 2.8, 0); pole.add(fl); pole.userData.fl = fl; }
    // buracos de pesca
    const holes = []; for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.CircleGeometry(0.5, 16), basic(0x0a1a26)); m.rotation.x = -PI / 2; m.visible = false; g.add(m); const r = new T.Mesh(new T.TorusGeometry(0.55, 0.12, 6, 18), lam(0xeaf4fa)); r.rotation.x = -PI / 2; m.add(r); r.rotation.x = 0; holes.push(m); }
    // ===== navio Sabiá =====
    const ship = new T.Group(); ship.position.set(ART_SHIP[0], -1.2, ART_SHIP[1]); north.add(ship); const shipLamps = [];
    { const hullM = lam(0xb8201a); box(ship, 40, 6, 9, hullM, 0, 2.6, 0); const bow = new T.Mesh(new T.CylinderGeometry(4.5, 4.5, 6, 3, 1), hullM); bow.rotation.y = -PI / 2; bow.scale.set(1.2, 1, 1); bow.position.set(21, 2.6, 0); ship.add(bow);
      box(ship, 40.5, 0.5, 9.2, 0xf2f2f2, 0, 5.8, 0); box(ship, 40.6, 0.4, 9.3, 0x1a1a1a, 0, 0.3, 0);
      box(ship, 11, 6, 8, 0xf2f2f2, -12, 9, 0); box(ship, 8, 2.6, 8.6, 0xf2f2f2, -12, 13.2, 0); box(ship, 8.2, 0.9, 8.8, 0x24344a, -12, 13.6, 0);
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const w = box(ship, 1.0, 0.8, 0.06, winOff, -16 + i * 1.6, 8.8, s * 4.03); shipLamps.push(w); }
      cyl(ship, 0.25, 0.3, 12, 0xf2c200, -6, 14, 0, 8); box(ship, 0.3, 0.3, 14, 0xf2c200, 2, 17, 0, [0, PI / 2, -0.35]); cyl(ship, 0.3, 0.35, 14, 0xe8e8e8, -14, 20, 0, 8);
      const top = box(ship, 0.6, 0.6, 0.6, 0xffe9a8, -14, 27.2, 0, null); shipLamps.push(top);
      box(ship, 2.2, 2.0, 2.2, 0x2e6fb5, 8, 7.0, 2.2); box(ship, 2.2, 2.0, 2.2, 0xf2b705, 11, 7.0, -2.0); box(ship, 2.2, 2.0, 2.2, 0x2a9d8f, 14, 7.0, 2.0);
      const nC = cvs(256, 64, (x, w, h) => { x.fillStyle = '#b8201a'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 44px Inter, sans-serif'; x.textAlign = 'center'; x.fillText('SABIÁ', 128, 48); });
      const nm = new T.Mesh(new T.PlaneGeometry(6, 1.5), new T.MeshBasicMaterial({ map: nC })); nm.position.set(14, 4.2, 4.52); ship.add(nm);
      // gelo amontoado em volta do casco
      for (let i = 0; i < 40; i++) { const x = -22 + R() * 46, s = R() < 0.5 ? 1 : -1; const m = new T.Mesh(new T.BoxGeometry(1 + R() * 2, 0.6 + R(), 1 + R() * 1.5), iceM); m.position.set(x, 1.4 + R() * 0.6, s * (4.8 + R() * 1.5)); m.rotation.set(R(), R() * 3, R()); ship.add(m); } }
    // ===== trenós =====
    const mkSled = (len = 4) => { const q = new T.Group(); for (const s of [-1, 1]) { box(q, 0.1, 0.18, len, 0x5a3a1c, s * 0.55, 0.09, 0); box(q, 0.1, 0.1, 0.5, 0x5a3a1c, s * 0.55, 0.22, len / 2 + 0.15, [-0.6, 0, 0]); }
      for (let i = 0; i < Math.round(len / 0.35); i++) box(q, 1.3, 0.06, 0.2, 0xb8864a, 0, 0.24, -len / 2 + 0.2 + i * 0.35); q.visible = false; g.add(q); return q; };
    const sleds = [mkSled(), mkSled(), mkSled(), mkSled()]; const bridge = mkSled(6);
    // ===== sinalizadores =====
    const flares = []; for (let i = 0; i < 4; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xff3a2a, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.visible = false; g.add(s); const L = new T.PointLight(0xff4a30, 0, 30, 1.3); g.add(L); flares.push([s, L]); }
    // ===== urso-polar =====
    const bear = new T.Group(); g.add(bear); const bM = lam(0xf2ead2), bD = lam(0x222222);
    const bBody = new T.Group(); bear.add(bBody); { const b = new T.Mesh(new T.SphereGeometry(1, 16, 12), bM); b.scale.set(0.75, 0.7, 1.35); b.position.y = 1.05; bBody.add(b); const rump = new T.Mesh(new T.SphereGeometry(0.75, 12, 10), bM); rump.position.set(0, 1.15, -0.85); bBody.add(rump); }
    const bHead = new T.Group(); bHead.position.set(0, 1.25, 1.35); bBody.add(bHead); { const n = new T.Mesh(new T.CylinderGeometry(0.38, 0.5, 0.7, 12), bM); n.rotation.x = PI / 2 - 0.3; n.position.z = -0.2; bHead.add(n); const h = new T.Mesh(new T.SphereGeometry(0.36, 12, 10), bM); h.scale.set(1, 0.9, 1.2); h.position.set(0, 0.05, 0.2); bHead.add(h);
      const mz = new T.Mesh(new T.CylinderGeometry(0.14, 0.2, 0.36, 10), bM); mz.rotation.x = PI / 2; mz.position.set(0, -0.05, 0.55); bHead.add(mz); const no = new T.Mesh(new T.SphereGeometry(0.07, 8, 6), bD); no.position.set(0, 0.0, 0.74); bHead.add(no);
      for (const s of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), bD); e.position.set(s * 0.16, 0.15, 0.45); bHead.add(e); const ea = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), bM); ea.position.set(s * 0.26, 0.32, 0.12); bHead.add(ea); } }
    const bLegs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = new T.Group(); lg.position.set(sx * 0.42, 0.9, sz * 0.75); bBody.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.2, 0.18, 0.9, 10), bM); m.position.y = -0.45; lg.add(m); const paw = new T.Mesh(new T.SphereGeometry(0.22, 8, 6), bM); paw.scale.set(1, 0.5, 1.3); paw.position.set(0, -0.88, 0.06); lg.add(paw); bLegs.push(lg); }
    // ===== filhote de husky =====
    const dog = new T.Group(); g.add(dog); const dG = lam(0x6a7078), dW = lam(0xf6f2ea); box(dog, 0.34, 0.3, 0.6, dG, 0, 0.42, 0); box(dog, 0.35, 0.16, 0.5, dW, 0, 0.32, 0.03);
    const dHead = new T.Group(); dHead.position.set(0, 0.64, 0.34); dog.add(dHead); box(dHead, 0.3, 0.28, 0.28, dG, 0, 0, 0); box(dHead, 0.26, 0.14, 0.05, dW, 0, -0.02, 0.14); box(dHead, 0.16, 0.13, 0.16, dW, 0, -0.07, 0.2); box(dHead, 0.07, 0.05, 0.04, 0x111111, 0, -0.03, 0.29);
    for (const s of [-1, 1]) { box(dHead, 0.08, 0.14, 0.05, dG, s * 0.1, 0.2, -0.02, [0, 0, s * -0.2]); const e = new T.Mesh(new T.SphereGeometry(0.03, 8, 6), basic(0x3a8ad0)); e.position.set(s * 0.07, 0.05, 0.145); dHead.add(e); }
    const dMouth = box(dHead, 0.1, 0.04, 0.08, 0x8a2a2a, 0, -0.14, 0.2);
    const dCol = box(dog, 0.36, 0.07, 0.1, 0x2a6ad0, 0, 0.56, 0.3); const dLed = new T.Mesh(new T.SphereGeometry(0.05, 8, 6), basic(0x9ff0ff)); dLed.position.set(0, 0.52, 0.37); dog.add(dLed);
    const dGlow = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0x7fe0ff, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); dGlow.position.set(0, 0.52, 0.4); dog.add(dGlow);
    const dTail = new T.Group(); dTail.position.set(0, 0.55, -0.3); dog.add(dTail); box(dTail, 0.08, 0.08, 0.3, dG, 0, 0.1, -0.08, [-0.9, 0, 0]);
    const dLegs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const lg = new T.Group(); lg.position.set(sx * 0.1, 0.3, sz * 0.21); dog.add(lg); box(lg, 0.09, 0.3, 0.09, dW, 0, -0.15, 0); dLegs.push(lg); }
    // ===== céu: sol baixo, lua, aurora, estrelas, neve, fumaça =====
    const sunS = new T.Sprite(new T.SpriteMaterial({ map: puffT, color: 0xfff2c0, transparent: true, depthWrite: false, fog: false })); g.add(sunS);
    const moon = new T.Mesh(new T.SphereGeometry(30, 16, 12), new T.MeshBasicMaterial({ color: 0xf0f0e8, fog: false })); moon.position.set(500, 420, -1600); g.add(moon);
    const au = cvs(256, 128, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(120,60,200,0)'); q.addColorStop(0.35, 'rgba(90,255,160,.7)'); q.addColorStop(0.8, 'rgba(40,255,140,.25)'); q.addColorStop(1, 'rgba(40,255,140,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    const aur = []; for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.PlaneGeometry(900, 220, 60, 1), new T.MeshBasicMaterial({ map: au, transparent: true, opacity: 0.6, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); m.position.set(-200 + i * 140, 240 + i * 30, -700 - i * 60); g.add(m); aur.push(m); }
    const stp = new Float32Array(1600 * 3); for (let i = 0; i < 1600; i++) { const a = R() * PI * 2, e = 0.05 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 2000; stp[i * 3 + 1] = Math.sin(e) * 2000; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 2000; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const NS = 2600, sp = new Float32Array(NS * 3), ss = []; for (let i = 0; i < NS; i++) ss.push([(R() - 0.5) * 120, R() * 40, (R() - 0.5) * 120, R()]);
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const snowP = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0.9 })); snowP.frustumCulled = false; g.add(snowP);
    const drift = []; for (let i = 0; i < 40; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.35, color: 0xf4f8ff })); s.visible = false; g.add(s); drift.push([s, R(), R()]); }
    const smoke = []; for (let i = 0; i < 24; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.35 })); s.visible = false; g.add(s); smoke.push(s); }
    const glowL = new T.PointLight(0xffc070, 0, 40, 1.3); glowL.position.set(0, 6, -4); g.add(glowL);
    return { bg: 0xdce8f2, fog: [0xdce8f2, 200, 1500], hemi: [0xeef4ff, 0x9aaabb, 1.0], sun: [0xfff0dc, 0.8, [120, 40, -200]], far: 3200,
      apply(p, t) {
        const tod = p.tod || 'day'; const po = tod === 'polar', mi = tod === 'midnight', du = tod === 'dusk', st = tod === 'storm', gr = tod === 'gray';
        const top = po ? 0x040a1c : mi ? 0x4a6aa8 : du ? 0x2e3a78 : st ? 0x7a8592 : gr ? 0x8a96a4 : 0x5a8ed0, hor = po ? 0x12203a : mi ? 0xffe2c4 : du ? 0xf0a0a0 : st ? 0xb4bec8 : gr ? 0xcdd4dc : 0xe4eef6;
        skyM.userData.set(top, hor); this.bg = hor; const sf = p.snowfall ?? (st ? 1 : 0);
        this.fog = po ? (sf ? [0x1a2846, 40, 300] : [0x12203a, 160, 1400]) : st ? [0xb4bec8, 25, 220] : [hor, 220, 1600];
        this.hemi = gr ? [0xdde2e8, 0x8a94a0, 0.95] : po ? [0x6a80b8, 0x2a3a5a, 0.75] : mi ? [0xfff0e0, 0xa0b0c8, 1.0] : du ? [0xffc8c0, 0x7a7a9a, 0.85] : st ? [0xd4dae2, 0x8a94a0, 0.9] : [0xeef4ff, 0x9aaabb, 1.0];
        this.sun = gr ? [0xe8ecf0, 0.5, [40, 80, 60]] : po ? [0x8aa4ff, 0.3, [-60, 80, 40]] : mi ? [0xffb070, 0.9, [160, 18, -200]] : du ? [0xff9a80, 0.6, [-160, 20, -180]] : st ? [0xe0e6ee, 0.35, [40, 80, 60]] : [0xfff4e0, 0.85, [120, 40, -200]];
        sunS.visible = tod === 'day' || mi || du; sunS.position.set(mi ? 900 : du ? -900 : 700, mi ? 60 : du ? 40 : 240, -1500); sunS.scale.setScalar(mi ? 260 : 200); sunS.material.color.set(mi ? 0xffb860 : du ? 0xff9a7a : 0xfff6d8);
        moon.visible = po && p.moon !== false;
        // rachadura
        const C = p.crack || {}; const w = C.w || 0; south.position.z = w; lineM.opacity = Math.min(1, (C.line || 0)) * 0.9 * (w > 0.05 ? 0 : 1);
        bits.forEach((m, i) => { const [x, r] = m.userData.u; m.visible = w > 0.6; const z = ART_CZ(x) + w * (0.2 + r * 0.6); m.position.set(x + Math.sin(t * 0.3 + i) * 0.2, -0.36 + Math.sin(t * 1.3 + i) * 0.03, z); });
        // vila
        const lp = p.lamp ?? (po || du || st ? 1 : 0); lamps.forEach(m => m.material = lp > 0.05 ? winM : winOff); poleL.forEach(m => m.material = lp > 0.05 ? winM : lam(0x777766));
        shipLamps.forEach(m => m.material = (p.shipLights ?? lp) > 0.05 ? winM : winOff); glowL.intensity = lp > 0.05 && po ? 14 : 0;
        more.forEach(h => h.visible = !!p.more);
        drawSign(p.sign || 'VILA DERIVA|POPULAÇÃO: 200'); sign.visible = p.sign !== false;
        const PL = p.pole; pole.visible = !!PL; if (PL) { pole.position.set(PL[0], 0, PL[1]); pole.userData.fl.rotation.y = Math.sin(t * 2) * 0.3; }
        const HO = p.holes || []; holes.forEach((m, i) => { const H = HO[i]; m.visible = !!H; if (H) m.position.set(H[0], 0.02, H[1]); });
        const SL = p.sleds || []; sleds.forEach((q, i) => { const S = SL[i]; q.visible = !!S; if (S) { q.position.set(S[0], 0.0, S[1]); q.rotation.set(0, S[2] || 0, 0); } });
        const BR = p.bridge; bridge.visible = !!BR; if (BR) { bridge.position.set(BR.x, BR.y ?? 0.05, BR.z); bridge.rotation.set(0, BR.ry || 0, 0); }
        const FL = p.flares || []; flares.forEach(([s, L], i) => { const F = FL[i]; s.visible = !!F; L.intensity = F ? 20 + Math.sin(t * 23 + i) * 5 : 0; if (F) { s.position.set(...F); L.position.set(...F); s.scale.setScalar(2.2 + Math.sin(t * 19 + i) * 0.4); } });
        // urso
        const B = p.bear; bear.visible = !!B; if (B) { bear.scale.setScalar(B.s ?? 1); bear.position.set(B.x, 0, B.z); bear.rotation.y = B.ry || 0; const sp2 = B.walk ? 4 : 0;
          bLegs.forEach((lg, k) => lg.rotation.x = sp2 ? Math.sin(t * sp2 + (k === 0 || k === 3 ? 0 : PI)) * 0.45 : 0); bBody.position.y = sp2 ? Math.abs(Math.sin(t * sp2)) * 0.04 : 0;
          bHead.rotation.x = B.sniff ? -0.35 + Math.sin(t * 6) * 0.08 : Math.sin(t * 0.8) * 0.06; bHead.rotation.y = B.look ?? Math.sin(t * 0.6) * 0.2;
          bBody.rotation.x = B.stand ? -1.1 : 0; if (B.stand) bBody.position.y = 0.9; }
        // cachorro
        const D = p.dog; dog.visible = !!D; if (D) { dog.scale.setScalar(D.s ?? 1); dog.position.set(D.x, D.y ?? 0, D.z); dog.rotation.y = D.ry || 0; const sp2 = D.run ? 18 : D.walk ? 10 : 0;
          dLegs.forEach((lg, k) => lg.rotation.x = sp2 ? Math.sin(t * sp2 + (k % 2) * PI) * 0.7 : 0); dTail.rotation.y = Math.sin(t * (D.wag ? 14 : 4)) * 0.5; dMouth.position.y = D.bark ? -0.14 - Math.abs(Math.sin(t * 12)) * 0.05 : -0.14;
          dHead.rotation.x = D.bark ? -0.2 : D.howl ? -0.9 : Math.sin(t * 2) * 0.05; dLed.visible = dCol.visible = !!D.light; dGlow.visible = !!D.light; dGlow.scale.setScalar((D.glow ?? 0.55) * (0.9 + 0.1 * Math.sin(t * 6))); }
        // céu
        const av = p.aurora || 0; aur.forEach((m, i) => { m.visible = av > 0; if (!m.visible) return; const a = m.geometry.attributes.position; for (let k = 0; k < a.count; k++) { const x = a.getX(k); a.setZ(k, Math.sin(x * 0.012 + t * 0.4 + i) * 40); } a.needsUpdate = true; m.material.opacity = av * (0.5 + 0.2 * Math.sin(t * 0.8 + i)); });
        stars.visible = po || !!p.stars;
        snowP.visible = sf > 0.01; snowP.material.opacity = 0.9 * Math.min(1, sf * 1.3); const wd = p.wind ?? (st ? 1 : 0.15);
        if (sf > 0.01) { for (let i = 0; i < NS; i++) { const s = ss[i]; const y = ((s[1] - t * (2.0 + wd * 2) - s[3] * 30) % 40 + 40) % 40; sp[i * 3] = s[0] + Math.sin(t * 0.8 + s[3] * 9) * 0.8 + (40 - y) * (0.1 + wd * 0.7); sp[i * 3 + 1] = y; sp[i * 3 + 2] = s[2]; } sg.attributes.position.needsUpdate = true; const a2 = p.snowAt || [0, 0]; snowP.position.set(a2[0] - wd * 14, 0, a2[1]); }
        drift.forEach(([s, r1, r2], i) => { s.visible = wd > 0.5; if (!s.visible) return; const a2 = p.snowAt || [0, 0]; const x = ((r1 * 120 + t * 12 * wd) % 120) - 60; s.position.set(a2[0] + x, 0.5 + r2 * 1.2, a2[1] - 40 + r2 * 80); s.scale.set(6 + r1 * 6, 1.2 + r2, 1); s.material.opacity = 0.3 * wd; });
        const sm = p.smoke ?? (po || du ? 1 : 0); smoke.forEach((s, i) => { const h = houses[i % houses.length]; s.visible = sm > 0 && i < houses.length * 3; if (!s.visible) return; const k = ((t * 0.25 + i * 0.37) % 1); const v = new T.Vector3(...h.userData.chim); h.localToWorld(v); s.position.set(v.x + k * 2 * (1 + wd), v.y + k * 3, v.z); s.scale.setScalar(0.6 + k * 1.6); s.material.opacity = 0.35 * (1 - k) * sm; s.material.color.set(po ? 0x8a94aa : 0xdddddd); });
      } };
  });
}
function lerp(a, b, t) { return a + (b - a) * t; }

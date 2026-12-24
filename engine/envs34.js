// Cenário "gelo": Vila Marfim na estepe dos mamutes, Era do Gelo (longo "recomeçar na Era do Gelo"). Chão plano y=0.
//  - VILA MARFIM em volta da fogueira ERA_FIRE (0,0): cabanas de osso de mamute em ERA_HUTS [x,z] (domo de couro r≈2,6, crânios na base,
//    presas em arco na porta; porta = virada pro centro). p.fire 0..1 (fogueira; 0 = brasa apagada), p.lamp (fumaça/luz das cabanas),
//    p.torches [[x,z],...] tochas acesas em postes. TAMBOR DE OSSO (xilofone de ossos) em ERA_DRUM; varal de peles ERA_RACK.
//    p.hutsN = quantas cabanas (padrão todas; 0 = vila ainda não construída). p.bones = esqueleto de mamute caído em ERA_BONES (ossos pra catar).
//  - INTERIOR de cabana em ERA_IN (300,0,0): parede de couro r=3,2 (câmera r<2,8, y<2,6), costelas de osso, peles no chão, fogo no meio (p.fire).
//  - MAMUTES: p.mam = {x, z, r (raio, padrão 14), n 0..1 (até 24), ry, walk, eat, s}. Ombro ≈ 3 m.
//  - LEÃO-DAS-CAVERNAS: p.lion = {x, z, ry, walk, s, crouch 0..1, roar 0..1, eyes (olhos brilhando)}.
//  - LOBINHO (Tapioca): p.wolf = {x, z, ry, walk, s (padrão 0,5 = filhote), howl 0..1 (cabeça pra cima), sleep}. p.eyes = nº de pares de olhos no escuro (lobos) em volta.
//  - GELEIRA (muralha de gelo) no horizonte em z≈−420. p.snow 0..1 (1 = inverno branco; 0 = verão: estepe dourada com flores), p.snowfall, p.wind, p.stars, p.aurora.
//    p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'gray'.
import * as T from 'three';
export const ERA_HUTS = [[-11.8, -2.1], [-8.5, -8.5], [-2.1, -11.8], [5.1, -10.9], [10.4, -6], [12, 1.0]];
export const ERA_FIRE = [0, 0];
export const ERA_DRUM = [-5, 5];
export const ERA_RACK = [6.5, 5.5];
export const ERA_BONES = [-28, 26];
export const ERA_IN = [300, 0, 0];
export function eraEnvs({ cvs, mkEnv, rng, sky, lam }) {
  mkEnv('gelo', (g) => {
    const R = rng(3434), PI = Math.PI, skyM = sky(g, 2200); g.userData.H = () => 0; const dm = new T.Object3D();
    const mm = c => (c && c.isMaterial) ? c : lam(c); const basic = c => new T.MeshBasicMaterial({ color: c });
    const box = (p, w, h, d, c, x, y, z, r) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    const cyl = (p, a, b, h, c, x, y, z, s = 12, r) => { const m = new T.Mesh(new T.CylinderGeometry(a, b, h, s), mm(c)); m.position.set(x, y, z); if (r) m.rotation.set(...r); p.add(m); return m; };
    // chão
    const groundM = new T.MeshLambertMaterial({ color: 0xeef2f8 }); const ground = new T.Mesh(new T.PlaneGeometry(3000, 3000), groundM); ground.rotation.x = -PI / 2; g.add(ground);
    // capim da estepe (instanciado)
    const NG = 2600, grassI = new T.InstancedMesh(new T.ConeGeometry(0.18, 0.7, 4), lam(0xc8a850), NG); const gpos = [];
    for (let i = 0; i < NG; i++) { let x, z; do { x = (R() - 0.5) * 220; z = (R() - 0.5) * 220; } while (Math.hypot(x, z) < 15); gpos.push([x, z]); dm.position.set(x, 0.3, z); dm.rotation.set(0, R() * 6, (R() - 0.5) * 0.3); dm.scale.setScalar(0.6 + R() * 0.9); dm.updateMatrix(); grassI.setMatrixAt(i, dm.matrix); } g.add(grassI);
    const NF = 500, flowI = new T.InstancedMesh(new T.SphereGeometry(0.12, 6, 4), basic(0xf0e060), NF); for (let i = 0; i < NF; i++) { const [x, z] = gpos[i * 5]; dm.position.set(x + 0.3, 0.6, z); dm.rotation.set(0, 0, 0); dm.scale.setScalar(1); dm.updateMatrix(); flowI.setMatrixAt(i, dm.matrix); flowI.setColorAt(i, new T.Color([0xf0e060, 0xe878c8, 0xffffff, 0x9a80e8][i % 4])); } g.add(flowI);
    // geleira no horizonte + morros
    const iceT = cvs(2048, 320, (x, w, h) => { const r2 = rng(41); const top = []; let y = 60; for (let i = 0; i <= 64; i++) { y = Math.max(20, Math.min(130, y + (r2() - 0.5) * 50)); top.push([i / 64 * w, y]); }
      const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#ffffff'); q.addColorStop(0.5, '#e2eef8'); q.addColorStop(1, '#b8d0e6'); x.fillStyle = q; x.beginPath(); x.moveTo(0, h); top.forEach(([a, b]) => x.lineTo(a, b)); x.lineTo(w, h); x.closePath(); x.fill();
      x.save(); x.clip(); for (let i = 0; i < 260; i++) { const xx = r2() * w; x.strokeStyle = `rgba(${120 + r2() * 60},${160 + r2() * 50},${210 + r2() * 40},${0.25 + r2() * 0.3})`; x.lineWidth = 2 + r2() * 8; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx + (r2() - 0.5) * 30, h); x.stroke(); } x.restore(); });
    for (let i = 0; i < 6; i++) { const m = new T.Mesh(new T.PlaneGeometry(520, 110), new T.MeshLambertMaterial({ map: iceT, transparent: true, alphaTest: 0.3 })); const a = (i - 2.5) * 0.28; m.position.set(Math.sin(a) * 520, 52, -Math.cos(a) * 520 + 80); m.rotation.y = -a; g.add(m); }
    for (let i = 0; i < 18; i++) { const a = PI * 0.15 + i / 17 * PI * 0.7 + PI; const r = 600 + R() * 200; const h = 40 + R() * 50; const m = new T.Mesh(new T.ConeGeometry(120 + R() * 60, h, 7), lam(0xdfe6ee)); m.position.set(Math.cos(a + PI) * r * (R() < 0.5 ? 1 : -1), h / 2, Math.abs(Math.sin(a)) * r + 100); g.add(m); }
    // ===== cabanas de osso =====
    const hideT = cvs(256, 256, (x, w, h) => { x.fillStyle = '#8a6440'; x.fillRect(0, 0, w, h); const r2 = rng(9); for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${90 + r2() * 60},${60 + r2() * 40},${30 + r2() * 20},.6)`; x.fillRect(r2() * w, r2() * h, 30 + r2() * 60, 20 + r2() * 40); } x.strokeStyle = '#5a3a20'; x.lineWidth = 3; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(r2() * w, r2() * h); x.lineTo(r2() * w, r2() * h); x.stroke(); } });
    const hideM = new T.MeshLambertMaterial({ map: hideT }), boneM = lam(0xe8dcc0), boneD = lam(0xcbbd9c), darkM = basic(0x1a120c);
    const mkHut = () => { const h = new T.Group(); const d = new T.Mesh(new T.SphereGeometry(2.6, 20, 10, 0, PI * 2, 0, PI / 2), hideM); d.scale.y = 0.95; h.add(d);
      const door = new T.Mesh(new T.CircleGeometry(0.75, 16, 0, PI), darkM); door.position.set(0, 0.0, 2.58); door.scale.y = 1.9; h.add(door);
      for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; if (Math.abs(Math.sin(a / 2)) < 0.2) continue; const s = new T.Mesh(new T.SphereGeometry(0.42, 10, 8), i % 2 ? boneM : boneD); s.scale.set(1, 0.75, 0.85); s.position.set(Math.sin(a) * 2.6, 0.32, Math.cos(a) * 2.6); h.add(s); const j = box(h, 0.18, 0.9, 0.5, boneD, Math.sin(a) * 2.75, 0.75, Math.cos(a) * 2.75, [0, a, 0.2]); }
      for (const s of [0.95, 1.3]) { const t = new T.Mesh(new T.TorusGeometry(s, 0.08, 6, 16, PI), boneM); t.position.set(0, 0.05, 2.62 - (s - 0.95) * 0.4); h.add(t); }
      for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2 + 0.6; const t = new T.Mesh(new T.TorusGeometry(1.2, 0.07, 6, 14, PI * 0.6), boneM); t.position.set(Math.sin(a) * 1.0, 1.8, Math.cos(a) * 1.0); t.rotation.set(0, a + PI / 2, PI * 0.2); h.add(t); }
      h.userData.top = new T.Vector3(0, 2.6, 0); return h; };
    const huts = ERA_HUTS.map(([x, z]) => { const h = mkHut(); h.position.set(x, 0, z); h.rotation.y = Math.atan2(-x, -z); g.add(h); return h; });
    // fogueira central
    const mkFire = (p, x, z, s = 1) => { const f = new T.Group(); f.position.set(x, 0, z); f.scale.setScalar(s); p.add(f); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; const st = new T.Mesh(new T.DodecahedronGeometry(0.22), lam(0x6a6a6a)); st.position.set(Math.cos(a) * 0.8, 0.12, Math.sin(a) * 0.8); f.add(st); }
      for (let i = 0; i < 3; i++) box(f, 0.14, 0.14, 1.2, boneD, 0, 0.18, 0, [0, i * 1.05, 0]); const flames = []; for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.ConeGeometry(0.32 - i * 0.05, 1.1 - i * 0.12, 7), new T.MeshBasicMaterial({ color: [0xffa020, 0xff6a10, 0xffd040, 0xff8a20][i], transparent: true, opacity: 0.9 })); m.position.set((i - 1.5) * 0.12, 0.6, ((i * 7) % 3 - 1) * 0.1); f.add(m); flames.push(m); }
      const ember = new T.Mesh(new T.CircleGeometry(0.5, 12), basic(0xc83a10)); ember.rotation.x = -PI / 2; ember.position.y = 0.06; f.add(ember); const L = new T.PointLight(0xff9a40, 0, 22 * s, 1.3); L.position.y = 1.2; f.add(L); return { f, flames, L, ember }; };
    const fire = mkFire(g, ...ERA_FIRE);
    // tochas
    const torches = []; for (let i = 0; i < 8; i++) { const q = new T.Group(); g.add(q); cyl(q, 0.05, 0.06, 2.0, 0x5a3a1c, 0, 1.0, 0); const fl = new T.Mesh(new T.ConeGeometry(0.16, 0.5, 6), new T.MeshBasicMaterial({ color: 0xffa030 })); fl.position.y = 2.2; q.add(fl); const L = new T.PointLight(0xff9a40, 4, 9, 1.4); L.position.y = 2.3; q.add(L); q.userData = { fl, L }; q.visible = false; torches.push(q); }
    // tambor de ossos (xilofone)
    const drum = new T.Group(); drum.position.set(ERA_DRUM[0], 0, ERA_DRUM[1]); drum.rotation.y = 0.5; g.add(drum); for (const s of [-1, 1]) box(drum, 0.16, 0.7, 0.16, boneD, s * 0.9, 0.35, 0); for (let i = 0; i < 6; i++) { const b = box(drum, 0.2, 0.08, 0.9 - i * 0.08, i % 2 ? boneM : lam(0xc84a2a), -0.75 + i * 0.3, 0.74, 0); }
    { const sk = new T.Mesh(new T.SphereGeometry(0.5, 12, 10), boneM); sk.scale.set(1, 0.8, 0.9); sk.position.set(1.6, 0.4, 0.2); drum.add(sk); }
    // varal de peles
    const rack = new T.Group(); { const q = rack; q.position.set(ERA_RACK[0], 0, ERA_RACK[1]); q.rotation.y = -0.6; g.add(q); for (const s of [-1, 1]) cyl(q, 0.05, 0.06, 2.2, 0x5a3a1c, s * 1.4, 1.1, 0); cyl(q, 0.04, 0.04, 3.0, 0x5a3a1c, 0, 2.1, 0, 8, [0, 0, PI / 2]); for (let i = 0; i < 3; i++) box(q, 0.75, 1.3, 0.05, [0x8a6440, 0xb0a08a, 0x5a4030][i], -0.9 + i * 0.9, 1.4, 0, [0, 0, (i - 1) * 0.05]); }
    // esqueleto de mamute caído (ossos pra catar)
    const bones = new T.Group(); bones.position.set(ERA_BONES[0], 0, ERA_BONES[1]); g.add(bones); { const sk = new T.Mesh(new T.SphereGeometry(0.8, 12, 10), boneM); sk.scale.set(1, 0.8, 1.1); sk.position.set(0, 0.5, 2.4); bones.add(sk); box(bones, 0.35, 0.3, 4.2, boneD, 0, 0.4, -0.3);
      for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const r = new T.Mesh(new T.TorusGeometry(0.9, 0.06, 5, 10, PI * 0.55), boneM); r.position.set(s * 0.1, 0.3, 1.2 - i * 0.45); r.rotation.set(0, s * PI / 2, PI * 0.5 - s * 0.2); bones.add(r); }
      for (const s of [-1, 1]) { const t = new T.Mesh(new T.TorusGeometry(1.1, 0.1, 6, 14, PI * 0.7), boneM); t.position.set(s * 0.5, 0.15, 3.4); t.rotation.set(-PI / 2, 0, s > 0 ? 0 : PI * 0.3); bones.add(t); } for (let i = 0; i < 4; i++) box(bones, 0.22, 0.22, 1.6, boneD, -1.6 + i * 1.1, 0.12, -2.6 - (i % 2) * 0.8, [0, i, 0]); }
    // ===== interior da cabana (ERA_IN) =====
    const inG = new T.Group(); inG.position.set(...ERA_IN); g.add(inG);
    { const inHide = new T.MeshLambertMaterial({ map: hideT, side: T.BackSide }); const w = new T.Mesh(new T.SphereGeometry(3.2, 24, 12, 0, PI * 2, 0, PI / 2), inHide); w.scale.y = 1.0; inG.add(w);
      const fl = new T.Mesh(new T.CircleGeometry(3.25, 24), lam(0x6a5038)); fl.rotation.x = -PI / 2; fl.position.y = 0.01; inG.add(fl);
      for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.CircleGeometry(0.9, 12), lam([0x9a7a5a, 0xb8a890, 0x7a5a3a, 0xc8b8a0][i])); m.rotation.x = -PI / 2; m.position.set(Math.cos(i * 1.6 + 0.5) * 2.0, 0.02, Math.sin(i * 1.6 + 0.5) * 2.0); m.scale.set(1.2, 0.8, 1); inG.add(m); }
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; const r = new T.Mesh(new T.TorusGeometry(3.0, 0.06, 5, 16, PI * 0.42), boneM); r.position.set(0, 0, 0); r.rotation.set(0, a, PI * 0.08); inG.add(r); }
      const door = new T.Mesh(new T.CircleGeometry(0.75, 16, 0, PI), basic(0x0a0e1c)); door.position.set(0, 0, 3.15); door.rotation.y = PI; door.scale.y = 1.9; inG.add(door); }
    const fireIn = mkFire(inG, 0, 0, 0.7); const lampIn = new T.PointLight(0xffb060, 6, 9, 1.2); lampIn.position.set(0, 2.2, 0); inG.add(lampIn);
    // ===== mamutes (instanciados, por partes) =====
    const NM = 24, furM = lam(0x5a3a22), furD = lam(0x4a2e1a); const mkI = (geo, m, n) => { const I = new T.InstancedMesh(geo, m, n); I.frustumCulled = false; g.add(I); return I; };
    const bodyG = new T.SphereGeometry(1, 14, 10), headG = new T.SphereGeometry(1, 12, 10);
    const trunkG = (() => { const q = new T.CylinderGeometry(0.12, 0.28, 2.2, 8); q.translate(0, -1.1, 0); return q; })(), tuskG = new T.TorusGeometry(1.0, 0.08, 6, 12, PI * 0.85), legG = (() => { const q = new T.BoxGeometry(0.55, 1.7, 0.6); q.translate(0, -0.85, 0); return q; })();
    const mBody = mkI(bodyG, furM, NM), mHead = mkI(headG, furD, NM), mTrunk = mkI(trunkG, furD, NM), mTusk = mkI(tuskG, boneM, NM * 2), mLeg = mkI(legG, furD, NM * 4);
    const mParts = [mBody, mHead, mTrunk, mTusk, mLeg]; const mb = []; for (let i = 0; i < NM; i++) { let ux, uz; do { ux = R() * 2 - 1; uz = R() * 2 - 1; } while (ux * ux + uz * uz > 1); mb.push([ux, uz, R(), R()]); }
    const base = new T.Matrix4(), loc = new T.Matrix4(), out = new T.Matrix4(); const L = (px, py, pz, rx, ry, rz, sx, sy, sz) => { dm.position.set(px, py, pz); dm.rotation.set(rx, ry, rz); dm.scale.set(sx, sy ?? sx, sz ?? sx); dm.updateMatrix(); return dm.matrix; };
    // ===== leão-das-cavernas =====
    const lion = new T.Group(); g.add(lion); const lionM = lam(0xc8a878), lionD = lam(0xa88a5c);
    { const b = new T.Mesh(new T.CapsuleGeometry(0.38, 1.3, 4, 10), lionM); b.rotation.x = PI / 2; b.position.y = 1.0; lion.add(b); const hd = new T.Group(); hd.position.set(0, 1.25, 1.05); lion.add(hd); lion.userData.head = hd;
      const sk = new T.Mesh(new T.SphereGeometry(0.34, 12, 10), lionM); sk.scale.set(1, 0.9, 1.05); hd.add(sk); const ch = new T.Mesh(new T.SphereGeometry(0.48, 12, 10), lionM); ch.position.set(0, 1.05, 0.6); lion.add(ch); const hp = new T.Mesh(new T.SphereGeometry(0.42, 12, 10), lionM); hp.position.set(0, 1.0, -0.65); lion.add(hp); const bl2 = new T.Mesh(new T.CapsuleGeometry(0.3, 1.2, 4, 10), lionD); bl2.rotation.x = PI / 2; bl2.position.y = 0.82; lion.add(bl2); const mz = box(hd, 0.3, 0.22, 0.25, lionD, 0, -0.08, 0.35); box(hd, 0.08, 0.06, 0.05, 0x2a1a10, 0, 0.0, 0.48); const jaw = box(hd, 0.26, 0.08, 0.22, lionD, 0, -0.24, 0.3); lion.userData.jaw = jaw;
      for (const s of [-1, 1]) { box(hd, 0.12, 0.14, 0.06, lionD, s * 0.18, 0.28, -0.05); const e = new T.Mesh(new T.SphereGeometry(0.045, 6, 4), basic(0x1a1408)); e.position.set(s * 0.13, 0.08, 0.28); hd.add(e); (lion.userData.eyes ||= []).push(e); }
      lion.userData.legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const q = new T.Group(); q.position.set(sx * 0.22, 0.95, sz * 0.6); lion.add(q); const l = new T.Mesh(new T.CylinderGeometry(0.13, 0.11, 0.95, 8), lionM); l.position.y = -0.47; q.add(l); lion.userData.legs.push(q); }
      const tail = cyl(lion, 0.04, 0.05, 1.1, lionM, 0, 0.9, -1.25, 6, [-0.9, 0, 0]); const tf = new T.Mesh(new T.SphereGeometry(0.09, 6, 4), lam(0x5a3a1a)); tf.position.set(0, 0.45, -1.68); lion.add(tf); }
    // ===== lobinho =====
    const mkWolf = () => { const w = new T.Group(); const fur = lam(0x9a9a9a), lt = lam(0xd8d8d0), blk = lam(0x1a1410);
      const body = new T.Mesh(new T.CapsuleGeometry(0.24, 0.7, 4, 8), fur); body.rotation.x = PI / 2; body.position.y = 0.75; w.add(body); const bel = new T.Mesh(new T.CapsuleGeometry(0.18, 0.5, 4, 8), lt); bel.rotation.x = PI / 2; bel.position.y = 0.66; w.add(bel);
      const hd = new T.Group(); hd.position.set(0, 1.0, 0.55); w.add(hd); w.userData.head = hd; const sk = new T.Mesh(new T.SphereGeometry(0.22, 10, 8), fur); hd.add(sk); const sn = new T.Mesh(new T.ConeGeometry(0.11, 0.3, 6), lt); sn.rotation.x = PI / 2; sn.position.set(0, -0.05, 0.27); hd.add(sn); const no = new T.Mesh(new T.SphereGeometry(0.045, 6, 4), blk); no.position.set(0, -0.04, 0.42); hd.add(no);
      for (const sx of [-1, 1]) { const ear = new T.Mesh(new T.ConeGeometry(0.07, 0.2, 4), fur); ear.position.set(sx * 0.12, 0.22, -0.02); hd.add(ear); const eye = new T.Mesh(new T.SphereGeometry(0.035, 6, 4), basic(0x111111)); eye.position.set(sx * 0.09, 0.06, 0.18); hd.add(eye); }
      w.userData.legs = []; for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const q = new T.Group(); q.position.set(sx * 0.13, 0.62, sz * 0.32); w.add(q); const l = new T.Mesh(new T.BoxGeometry(0.11, 0.62, 0.11), fur); l.position.y = -0.31; q.add(l); w.userData.legs.push(q); }
      const tail = cyl(w, 0.05, 0.08, 0.55, fur, 0, 0.8, -0.62, 6, [-1.0, 0, 0]); return w; };
    const wolf = mkWolf(); g.add(wolf);
    const eyesI = new T.InstancedMesh(new T.SphereGeometry(0.13, 8, 6), basic(0xfff070), 40); eyesI.frustumCulled = false; g.add(eyesI);
    // ===== fumaça / neve / estrelas / aurora =====
    const puffT = cvs(128, 128, (x) => { const q = x.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.45, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); });
    const smoke = []; for (let i = 0; i < ERA_HUTS.length * 3 + 6; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0.4 })); s.visible = false; g.add(s); smoke.push(s); }
    const NS = 2400; const sp = new Float32Array(NS * 3); const ss = []; for (let i = 0; i < NS; i++) ss.push([(R() - 0.5) * 80, R() * 30, (R() - 0.5) * 80, R()]);
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sp, 3)); const snowP = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2.4, sizeAttenuation: false, transparent: true, opacity: 0.9 })); snowP.frustumCulled = false; g.add(snowP);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * PI * 2, e = 0.03 + R() * 1.4; stp[i * 3] = Math.cos(a) * Math.cos(e) * 1400; stp[i * 3 + 1] = Math.sin(e) * 1400; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 1400; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false })); stars.frustumCulled = false; g.add(stars);
    const aurT = cvs(512, 128, (x, w, h) => { for (let i = 0; i < w; i++) { const k = 0.5 + 0.5 * Math.sin(i * 0.05) * Math.sin(i * 0.013); const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(120,80,220,0)'); q.addColorStop(0.5, `rgba(80,255,160,${0.5 * k})`); q.addColorStop(1, 'rgba(80,255,160,0)'); x.fillStyle = q; x.fillRect(i, 0, 1, h); } });
    const aur = new T.Mesh(new T.PlaneGeometry(1600, 300), new T.MeshBasicMaterial({ map: aurT, transparent: true, depthWrite: false, fog: false, side: T.DoubleSide })); aur.position.set(0, 420, -900); g.add(aur);
    const puff = (s, x, y, z, sc, op, tint) => { s.visible = true; s.position.set(x, y, z); s.scale.set(sc, sc, 1); s.material.opacity = op; s.material.color.set(tint); };
    const flick = (F, k, t, s = 1) => { F.f.visible = true; F.flames.forEach((m, i) => { m.visible = k > 0.02; m.scale.set(k, k * (0.8 + 0.3 * Math.sin(t * 13 + i * 2)), k); }); F.L.intensity = k * 9 * (0.9 + 0.1 * Math.sin(t * 17)) * s; F.ember.material.color.set(k > 0.02 ? 0xe8601a : 0x4a2a1a); };
    return { bg: 0xd8e2ee, fog: [0xd8e2ee, 250, 1400], hemi: [0xeef4ff, 0xb8c0cc, 1.0], sun: [0xfff0dc, 0.85, [-40, 60, -50]], far: 2600,
      apply(p, t) {
        const tod = p.tod || 'day'; const ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', st = tod === 'storm', gr = tod === 'gray';
        const top = ni ? 0x040818 : du ? 0x3a3a70 : da ? 0x6a78a8 : st ? 0x5a6474 : gr ? 0x8a94a4 : 0x3a7ad0, hor = ni ? 0x101a34 : du ? 0xf0a070 : da ? 0xf8c8a8 : st ? 0x9aa4b0 : gr ? 0xc8ced6 : 0xd8e6f4;
        skyM.userData.set(top, hor); this.bg = hor; this.fog = ni ? [0x101a34, 120, 1100] : st ? [0xa8b0bc, 30, 260] : du ? [0xd8a088, 250, 1300] : [hor, 250, 1400];
        this.hemi = ni ? [0x5a6ea8, 0x1a2238, 0.5] : st ? [0xc8d0dc, 0x8a909a, 0.85] : du ? [0xffc8a0, 0x8a7a80, 0.85] : da ? [0xffd8c0, 0x9a9aa8, 0.9] : [0xf0f6ff, 0xc0c8d0, 1.05];
        this.sun = ni ? [0x9ab4ff, 0.22, [-30, 60, 20]] : st ? [0xe8eef8, 0.3, [-40, 60, -50]] : du ? [0xff9a50, 0.8, [-90, 18, -20]] : da ? [0xffb880, 0.8, [90, 16, -40]] : [0xfff4e0, 0.95, [-40, 70, -50]];
        const sn = p.snow ?? 1; groundM.color.set(new T.Color(0xb8a060).lerp(new T.Color(ni ? 0xb0bcd4 : 0xeef2f8), sn)); grassI.material.color.set(new T.Color(0xc8a850).lerp(new T.Color(0xe8ecf2), sn * 0.85)); grassI.visible = sn < 0.97; flowI.visible = sn < 0.3;
        const nh = p.hutsN ?? huts.length; huts.forEach((h, i) => h.visible = i < nh);
        const fk = p.camp === false ? 0 : (p.fire ?? (ni || du ? 1 : 0.6)); flick(fire, fk, t); if (p.camp === false) fire.f.visible = false; flick(fireIn, p.fireIn ?? 1, t, 0.6); lampIn.intensity = 3 + (p.fireIn ?? 1) * 4;
        const tl = p.torches || []; torches.forEach((q, i) => { const P = tl[i]; q.visible = !!P; if (P) { q.position.set(P[0], 0, P[1]); q.userData.fl.scale.set(1, 0.85 + 0.25 * Math.sin(t * 14 + i), 1); } });
        bones.visible = !!p.bones; const camp = p.camp !== false; drum.visible = camp && p.drum !== false; rack.visible = camp; fire.f.visible = camp;
        const tint = ni ? 0x8a94b0 : 0xd8d8d8, lp = p.lamp ?? 1; huts.forEach((h, i) => { for (let j = 0; j < 3; j++) { const s = smoke[i * 3 + j]; if (!h.visible || lp <= 0) { s.visible = false; continue; } const k = ((t * 0.18 + j / 3 + i * 0.3) % 1); const v = h.userData.top.clone().applyMatrix4(h.matrixWorld); puff(s, v.x + k * 1.5 * (1 + (p.wind || 0) * 3), v.y + k * 4, v.z, 0.8 + k * 2.6, 0.45 * lp * (1 - k), tint); } });
        for (let j = 0; j < 6; j++) { const s = smoke[ERA_HUTS.length * 3 + j]; if (fk < 0.05) { s.visible = false; continue; } const k = ((t * 0.3 + j / 6) % 1); puff(s, ERA_FIRE[0] + k * 1.2, 1 + k * 5, ERA_FIRE[1], 0.6 + k * 2.4, 0.35 * fk * (1 - k), tint); }
        // mamutes
        const M = p.mam; const nm = M ? Math.round((M.n ?? 1) * NM) : 0; mParts.forEach(m => m.count = m === mLeg ? nm * 4 : m === mTusk ? nm * 2 : nm);
        if (M && nm > 0) { const r0 = M.r ?? 14, ry0 = M.ry ?? 0, walk = !!M.walk, eat = M.eat ?? 0.5, cr = Math.cos(ry0), sr = Math.sin(ry0), sp0 = M.speed ?? 1.1;
          for (let i = 0; i < nm; i++) { const [ux, uz, ph, rr] = mb[i]; const lx = ux * r0, lz = uz * r0; const x = M.x + lx * cr + lz * sr + (walk ? sr * t * sp0 : 0), z = M.z - lx * sr + lz * cr + (walk ? cr * t * sp0 : 0); const ry = walk ? ry0 + (ph - 0.5) * 0.4 : ry0 + (ph - 0.5) * 3; const sc = (M.s ?? 1) * (i === 0 && M.one ? 1.1 : (0.75 + rr * 0.35)) * (rr < 0.15 ? 0.55 : 1);
            const bob = walk ? Math.abs(Math.sin(t * 3 + i)) * 0.06 : 0; dm.position.set(x, bob * sc, z); dm.rotation.set(0, ry, 0); dm.scale.setScalar(sc); dm.updateMatrix(); base.copy(dm.matrix);
            const hd = walk ? 0.15 : eat * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 3));
            mBody.setMatrixAt(i, out.multiplyMatrices(base, L(0, 2.35, 0, 0, 0, 0, 1.35, 1.25, 1.9)));
            mHead.setMatrixAt(i, out.multiplyMatrices(base, L(0, 3.05 - hd * 0.4, 1.75, 0, 0, 0, 0.85, 1.0, 0.85)));
            mTrunk.setMatrixAt(i, out.multiplyMatrices(base, L(0, 2.7 - hd * 0.4, 2.35, -0.15 - hd * 0.5 + Math.sin(t * 1.3 + i) * 0.08, 0, 0, 1)));
            for (let k = 0; k < 2; k++) { const s = k ? -1 : 1; mTusk.setMatrixAt(i * 2 + k, out.multiplyMatrices(base, L(s * 0.35, 1.9 - hd * 0.4, 2.65, 0, PI / 2, PI * 0.95, 1, 1, 1))); }
            for (let k = 0; k < 4; k++) { const fx = k % 2 ? 0.6 : -0.6, fz = k < 2 ? 0.95 : -0.95; const sw = walk ? Math.sin(t * 3 * sp0 + i + (k === 0 || k === 3 ? 0 : PI)) * 0.35 : 0; mLeg.setMatrixAt(i * 4 + k, out.multiplyMatrices(base, L(fx, 1.75, fz, sw, 0, 0, 1))); } }
          mParts.forEach(m => m.instanceMatrix.needsUpdate = true); }
        // leão
        const LI = p.lion; lion.visible = !!LI; if (LI) { const s = LI.s ?? 1, cr2 = LI.crouch || 0; lion.position.set(LI.x, -cr2 * 0.35 * s, LI.z); lion.rotation.y = LI.ry || 0; lion.scale.setScalar(s); const wk = LI.walk ? 1 : 0; lion.userData.legs.forEach((q, k) => q.rotation.x = wk * Math.sin(t * 6 * (LI.walk || 1) + (k === 0 || k === 3 ? 0 : PI)) * 0.5); const ro = LI.roar || 0; lion.userData.jaw.position.y = -0.24 - ro * 0.14; lion.userData.head.rotation.x = -ro * 0.3 + cr2 * 0.15; lion.userData.eyes.forEach(e => e.material.color.set(LI.eyes ? 0xfff070 : 0x1a1408)); }
        // lobinho
        const WO = p.wolf; wolf.visible = !!WO; if (WO) { wolf.position.set(WO.x, 0, WO.z); wolf.rotation.y = WO.ry || 0; wolf.scale.setScalar(WO.s ?? 0.5); const wk = WO.walk || 0; wolf.userData.legs.forEach((q, k) => q.rotation.x = wk ? Math.sin(t * 9 * wk + (k === 0 || k === 3 ? 0 : PI)) * 0.6 : 0); const hw = WO.howl || 0; wolf.userData.head.rotation.x = -hw * 0.9 + (WO.sleep ? 0.5 : 0); wolf.userData.head.position.y = WO.sleep ? 0.7 : 1.0 + hw * 0.1; if (WO.sleep) { const s2 = WO.s ?? 0.5; wolf.position.y = -0.42 * s2; wolf.userData.legs.forEach((q, k) => q.rotation.x = k < 2 ? -1.45 : 1.45); } }
        const ne = p.eyes || 0; eyesI.count = ne * 2; for (let i = 0; i < ne; i++) { const a = i / Math.max(1, ne) * PI * 1.2 - PI * 0.1 + (p.eyesRot || 0), r = 17 + (i % 3) * 3; const cx = Math.cos(a) * r, cz = -Math.abs(Math.sin(a)) * r + 4; const bl = Math.sin(t * 2 + i * 1.7) > -0.9 ? 1 : 0.01; for (let k = 0; k < 2; k++) { dm.position.set(cx + (k ? 0.32 : -0.32), 0.8, cz); dm.rotation.set(0, 0, 0); dm.scale.set(1, bl, 1); dm.updateMatrix(); eyesI.setMatrixAt(i * 2 + k, dm.matrix); } } eyesI.instanceMatrix.needsUpdate = true;
        // neve caindo
        const sf = p.snowfall ?? (st ? 1 : 0); snowP.visible = sf > 0.01; snowP.material.opacity = 0.9 * Math.min(1, sf * 1.4); const wd = (p.wind ?? (st ? 1 : 0.1));
        if (sf > 0.01) { for (let i = 0; i < NS; i++) { const s = ss[i]; const y = ((s[1] - t * (2.2 + wd * 2) - s[3] * 30) % 30 + 30) % 30; sp[i * 3] = s[0] + Math.sin(t * 0.8 + s[3] * 9) * 0.8 + (30 - y) * (0.15 + wd * 0.9); sp[i * 3 + 1] = y; sp[i * 3 + 2] = s[2]; } sg.attributes.position.needsUpdate = true; const a2 = p.snowAt || [0, 0]; snowP.position.set(a2[0] - wd * 10, 0, a2[1]); }
        stars.visible = (ni && !st) || !!p.stars; aur.visible = !!p.aurora; if (aur.visible) aur.material.opacity = 0.7 + 0.3 * Math.sin(t * 0.7);
      } };
  });
}

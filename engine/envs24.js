// Cenário "pampa": estância/vila no Pampa gaúcho (longo "no Pampa").
//  - CHÃO: campo ondulado (coxilhas); vila plana em volta da origem (r<28, y≈0). Altura: PAM_H(x,z).
//    COXILHA grande em −z (sobe a partir de z≈−40 até ~7 m em z≈−95): é de lá que a boiada desce. ARROIO (sanga) ao longo de x em z≈PAM_ARROIO (água y≈−1,1), ponte de tábuas em x=0.
//  - CASAS (paredes brancas, telhado de telha vermelha) em PAM_HOUSES [x,z,ry] (porta virada pro centro). p.more = mais casas (anos depois). p.lamp 0..1 janelas acesas.
//  - GALPÃO de madeira em PAM_GALPAO (aberto pra +z; fogo de chão no meio: p.fire 0..1). Chão interno y≈0, x ±5, z −3..3 (local).
//  - FIGUEIRA enorme em PAM_FIG (tronco r≈1, copa até ~11 m). BUTIAZEIROS (palmeiras) em −x. CURRAL em PAM_CURRAL (14x10, porteira em +z; p.broken 0..1 cerca do lado −z derrubada).
//  - LAVOURA: p.plow 0..1 = faixa arada em x 32..90, z −45..15 (terra), p.crop 0..1 = soja verde nas linhas. p.frost 0..1 geada branca. p.dry 0..1 campo seco, p.green 0..1 verão.
//  - BOIADA (~320 bois/vacas, pretos, vermelhos de cara branca e baios): p.herd = {x, z, r (raio, padrão 9), n 0..1, ry (direção), walk, run, eat 0..1,
//      mill: {x, z, R, w}} → com mill a boiada corre em roda (centro x,z, raio externo R, velocidade angular w; R diminuindo = roda fechando). Frente ry=0 olha +z.
//  - CAVALOS: p.horses = [[x, z, ry, walk 0|1|2 (2 = galope), sela?], ...] (até 6). Montado: palito a:'ride' em [x, H+0.78, z] com mesmo ry.
//  - QUERO-QUEROS: p.birds = {x, z, n (até 14), fly 0..1 (0 no chão, 1 voando em roda gritando)}.
//  - TEMPO: p.tod 'day'|'dawn'|'dusk'|'night'|'storm'|'gray', p.rain 0..1, p.rainAt [x,z], p.bolt [x,z] raio, p.wind 0..1 (minuano: capim deitando), p.stars.
// Câmera fora das casas (>3 m do centro) e fora da copa da figueira (r>8 a menos de 9 m de altura só se olhar pra fora).
export const PAM_HOUSES = [[-13, -3, Math.PI / 2], [-8, -13, 0.6], [8, -13, -0.6], [13, -3, -Math.PI / 2], [-15, 9, Math.PI / 2 + 0.4], [15, 9, -Math.PI / 2 - 0.4]];
export const PAM_MORE = [[-24, -8, Math.PI / 2], [24, -8, -Math.PI / 2], [-22, 18, 2.2], [22, 18, -2.2]];
export const PAM_GALPAO = [0, -22];
export const PAM_FIG = [0, 10];
export const PAM_CURRAL = [26, -14];
export const PAM_ARROIO = 36;
export const PAM_H = (x, z) => {
  const sm = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  let h = (Math.sin(x * 0.028 + 0.5) * Math.cos(z * 0.024) + Math.sin(x * 0.011 + z * 0.017 + 1)) * 2.2;
  h *= sm((Math.hypot(x, z * 1.1) - 28) / 36);
  if (z < -40) h += Math.min(7, (-z - 40) * 0.13);
  const dz = Math.abs(z - PAM_ARROIO); if (dz < 6) h -= 1.6 * sm((6 - dz) / 4);
  const far = Math.hypot(x, z) - 260; if (far > 0) h += far * far * 0.0003;
  return h;
};
export function pampaEnvs(U) {
  const { THREE, cvs, mkEnv, rng, lam, sky, clamp, lerp } = U;
  const T = THREE; const H = PAM_H;
  const sm = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
  mkEnv('pampa', (g) => {
    const R = rng(2424); const skyM = sky(g); g.userData.H = H;
    const box = (gg, w, h, d, col, x, y, z, basic) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), basic ? new T.MeshBasicMaterial({ color: col }) : lam(col)); m.position.set(x, y, z); gg.add(m); return m; };
    // ===== TERRENO =====
    const TG = new T.PlaneGeometry(720, 720, 240, 240); TG.rotateX(-Math.PI / 2); const tp = TG.attributes.position; const tc = new Float32Array(tp.count * 3); TG.setAttribute('color', new T.BufferAttribute(tc, 3));
    const nz = []; for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i); tp.setY(i, H(x, z)); nz.push((Math.sin(x * 0.9) * Math.cos(z * 0.8) + Math.sin(x * 0.23 - z * 0.31) + 2) * 0.25); }
    TG.computeVertexNormals(); const groundM = new T.MeshLambertMaterial({ vertexColors: true }); const ground = new T.Mesh(TG, groundM); g.add(ground);
    // ===== CAPIM (touceiras) =====
    const tufts = []; for (let i = 0; i < 2600; i++) { const x = (R() - 0.5) * 260, z = 60 - R() * 200; if (Math.hypot(x, z) < 9 || (x > 31 && x < 91 && z > -46 && z < 16) || Math.abs(z - PAM_ARROIO) < 2.5) continue; tufts.push([x, z, 0.35 + R() * 0.4]); }
    const tuftG = new T.ConeGeometry(0.2, 1, 5); tuftG.translate(0, 0.5, 0); const tuftM = lam(0x7aa846); const tuftI = new T.InstancedMesh(tuftG, tuftM, tufts.length); const dm = new T.Object3D(); g.add(tuftI);
    // ===== ARROIO + PONTE =====
    const water = new T.Mesh(new T.PlaneGeometry(720, 5.2), new T.MeshPhongMaterial({ color: 0x5a7a8a, shininess: 80, transparent: true, opacity: 0.92 })); water.rotation.x = -Math.PI / 2; water.position.set(0, -1.1, PAM_ARROIO); g.add(water);
    const bridge = new T.Group(); bridge.position.set(0, 0, PAM_ARROIO); g.add(bridge); box(bridge, 2.4, 0.15, 8, 0x7a5a3a, 0, -0.05, 0); for (const s of [-1, 1]) { box(bridge, 0.1, 0.1, 8, 0x6a4a2a, s * 1.15, 0.85, 0); for (const z of [-3.5, 0, 3.5]) box(bridge, 0.12, 0.9, 0.12, 0x6a4a2a, s * 1.15, 0.4, z); }
    // ===== CASAS =====
    const roofT = cvs(128, 128, (x, w, h) => { x.fillStyle = '#b5482a'; x.fillRect(0, 0, w, h); x.fillStyle = '#8a3218'; for (let i = 0; i < 8; i++) x.fillRect(0, i * 16 + 13, w, 3); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) x.fillRect(j * 32 + (i % 2) * 16, i * 16, 2, 16); });
    const roofM = new T.MeshLambertMaterial({ map: roofT }), wallM = lam(0xf2ede2), winM = new T.MeshBasicMaterial({ color: 0x2a3a4a });
    const mkHouse = ([x, z, ry]) => { const h = new T.Group(); h.position.set(x, H(x, z), z); h.rotation.y = ry; g.add(h);
      const w = new T.Mesh(new T.BoxGeometry(5.6, 2.7, 4.2), wallM); w.position.y = 1.35; h.add(w); box(h, 5.7, 0.25, 4.3, 0x8a7a6a, 0, 0.12, 0);
      for (const s of [-1, 1]) { const r = new T.Mesh(new T.BoxGeometry(6.2, 0.14, 2.7), roofM); r.position.set(0, 3.25, s * 1.08); r.rotation.x = s * 0.5; h.add(r); }
      const gab = new T.Shape(); gab.moveTo(-2.1, 0); gab.lineTo(2.1, 0); gab.lineTo(0, 1.15); gab.lineTo(-2.1, 0); for (const s of [-1, 1]) { const m = new T.Mesh(new T.ShapeGeometry(gab), wallM); m.position.set(s * 2.79, 2.7, 0); m.rotation.y = s * Math.PI / 2; h.add(m); const m2 = m.clone(); m2.rotation.y = -s * Math.PI / 2; m2.position.x = s * 2.81; h.add(m2); }
      box(h, 1.0, 1.95, 0.08, 0x2a6a4a, 0, 0.98, 2.12); const wins = []; for (const s of [-1, 1]) { const wi = new T.Mesh(new T.BoxGeometry(0.9, 0.8, 0.06), winM.clone()); wi.position.set(s * 1.75, 1.55, 2.12); h.add(wi); wins.push(wi); box(h, 1.1, 0.08, 0.12, 0x2a6a4a, s * 1.75, 1.1, 2.14); for (const t2 of [-1, 1]) box(h, 0.08, 0.9, 0.1, 0x2a6a4a, s * 1.75 + t2 * 0.5, 1.55, 2.14); }
      const chim = box(h, 0.45, 1.2, 0.45, 0xd8d0c0, 1.8, 3.6, -0.9);
      h.userData = { wins }; return h; };
    const houses = PAM_HOUSES.map(mkHouse), more = PAM_MORE.map(mkHouse);
    // ===== GALPÃO =====
    const gal = new T.Group(); gal.position.set(PAM_GALPAO[0], H(...PAM_GALPAO), PAM_GALPAO[1]); g.add(gal); const wood = lam(0x7a5a3a), woodD = lam(0x5a3e26);
    for (const [w, d, x, z] of [[11, 0.2, 0, -3.5], [0.2, 7, -5.5, 0], [0.2, 7, 5.5, 0]]) { const m = new T.Mesh(new T.BoxGeometry(w, 3.2, d), wood); m.position.set(x, 1.6, z); gal.add(m); }
    for (const x of [-5.4, -1.8, 1.8, 5.4]) { const m = new T.Mesh(new T.BoxGeometry(0.25, 3.3, 0.25), woodD); m.position.set(x, 1.65, 3.4); gal.add(m); }
    for (const s of [-1, 1]) { const r = new T.Mesh(new T.BoxGeometry(12, 0.16, 4.4), roofM); r.position.set(0, 3.95, s * 1.9); r.rotation.x = s * 0.42; gal.add(r); }
    { const gab = new T.Shape(); gab.moveTo(-3.6, 0); gab.lineTo(3.6, 0); gab.lineTo(0, 1.4); gab.lineTo(-3.6, 0); for (const s of [-1, 1]) { const m = new T.Mesh(new T.ShapeGeometry(gab), wood); m.position.set(s * 5.5, 3.2, 0); m.rotation.y = Math.PI / 2; m.material = new T.MeshLambertMaterial({ color: 0x7a5a3a, side: T.DoubleSide }); gal.add(m); } }
    box(gal, 11, 0.04, 7, 0x8a7458, 0, 0.02, 0); for (let i = 0; i < 3; i++) { const b = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, 2.2, 10), woodD); b.rotation.z = Math.PI / 2; b.position.set(-3, 0.22, -1.6 + i * 1.6); gal.add(b); }
    const pit = new T.Group(); gal.add(pit); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const s = new T.Mesh(new T.DodecahedronGeometry(0.16, 0), lam(0x6a6a6a)); s.position.set(Math.cos(a) * 0.6, 0.1, Math.sin(a) * 0.6); pit.add(s); }
    const flames = []; for (let i = 0; i < 5; i++) { const f = new T.Mesh(new T.ConeGeometry(0.16, 0.7, 6), new T.MeshBasicMaterial({ color: i % 2 ? 0xffb020 : 0xff6a10 })); f.position.set((i - 2) * 0.14, 0.35, (i % 2) * 0.12 - 0.06); pit.add(f); flames.push(f); }
    const fireL = new T.PointLight(0xff9a40, 0, 16, 1.3); fireL.position.set(0, 1.2, 0.3); gal.add(fireL);
    // espeto de churrasco
    const spit = new T.Group(); gal.add(spit); { const st = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 1.3, 6), lam(0x9a9a9a)); st.position.set(0.45, 0.65, 0.2); st.rotation.z = -0.5; spit.add(st); const meat = new T.Mesh(new T.BoxGeometry(0.22, 0.4, 0.15), lam(0x8a3a1a)); meat.position.set(0.6, 0.95, 0.2); meat.rotation.z = -0.5; spit.add(meat); }
    // ===== FIGUEIRA =====
    const fig = new T.Group(); fig.position.set(PAM_FIG[0], H(...PAM_FIG), PAM_FIG[1]); g.add(fig); const barkM = lam(0x6a5a48), leafM = lam(0x3f7a32), leafM2 = lam(0x4f8a3a);
    { const tr = new T.Mesh(new T.CylinderGeometry(0.8, 1.4, 4.5, 12), barkM); tr.position.y = 2.25; fig.add(tr);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; const br = new T.Mesh(new T.CylinderGeometry(0.28, 0.5, 5.5, 8), barkM); br.position.set(Math.cos(a) * 2.0, 5.6, Math.sin(a) * 2.0); br.rotation.set(Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75); fig.add(br);
        const rt = new T.Mesh(new T.CylinderGeometry(0.12, 0.45, 2.4, 6), barkM); rt.position.set(Math.cos(a) * 1.6, 0.3, Math.sin(a) * 1.6); rt.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); fig.add(rt); }
      for (let i = 0; i < 16; i++) { const a = R() * Math.PI * 2, r = 1.5 + R() * 5.5; const s = new T.Mesh(new T.SphereGeometry(2.4 + R() * 1.6, 10, 8), i % 2 ? leafM : leafM2); s.position.set(Math.cos(a) * r, 8.0 + R() * 2.6, Math.sin(a) * r); s.scale.y = 0.6; fig.add(s); } }
    // ===== BUTIAZEIROS =====
    const palmM = lam(0x5a8a4a); for (const [x, z] of [[-30, 14], [-36, 22], [-33, 4], [-42, 12], [-27, 28], [36, 26], [42, 30]]) { const p = new T.Group(); p.position.set(x, H(x, z), z); g.add(p); const tr = new T.Mesh(new T.CylinderGeometry(0.35, 0.45, 3.6, 8), lam(0x8a7a5a)); tr.position.y = 1.8; p.add(tr);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const l = new T.Mesh(new T.BoxGeometry(0.25, 0.04, 2.6), palmM); l.position.set(Math.sin(a) * 1.2, 3.9, Math.cos(a) * 1.2); l.rotation.set(0.5, a, 0); l.rotation.order = 'YXZ'; l.rotation.set(-0.55, a, 0); p.add(l); }
      for (let i = 0; i < 3; i++) { const c = new T.Mesh(new T.SphereGeometry(0.14, 6, 5), lam(0xf0a020)); c.position.set(Math.cos(i * 2) * 0.35, 3.4, Math.sin(i * 2) * 0.35); p.add(c); } }
    // ===== AREAMADO (cercas de arame) =====
    const postM = lam(0x6a5a48); for (let i = 0; i < 46; i++) { const x = -34, z = 30 - i * 3.2; const m = new T.Mesh(new T.BoxGeometry(0.12, 1.3, 0.12), postM); m.position.set(x, H(x, z) + 0.65, z); g.add(m); }
    for (let i = 0; i < 40; i++) { const x = 30 + i * 3.2 * 0, z = -48; const xx = -30 + i * 3.2; const m = new T.Mesh(new T.BoxGeometry(0.12, 1.3, 0.12), postM); m.position.set(xx, H(xx, z) + 0.65, z); g.add(m); }
    // ===== CURRAL =====
    const corral = new T.Group(); corral.position.set(PAM_CURRAL[0], 0, PAM_CURRAL[1]); g.add(corral); const broken = [];
    const rail = (x0, z0, x1, z1, back) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 1.6); for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), z = lerp(z0, z1, i / n); const m = new T.Mesh(new T.BoxGeometry(0.16, 1.5, 0.16), wood); m.position.set(x, 0.75 + H(PAM_CURRAL[0] + x, PAM_CURRAL[1] + z), z); corral.add(m); if (back) broken.push(m); }
      for (const y of [0.55, 1.2]) { const m = new T.Mesh(new T.BoxGeometry(L, 0.12, 0.08), wood); m.position.set((x0 + x1) / 2, y + H(PAM_CURRAL[0] + (x0 + x1) / 2, PAM_CURRAL[1] + (z0 + z1) / 2), (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); corral.add(m); if (back) broken.push(m); } };
    rail(-7, -5, 7, -5, true); rail(-7, -5, -7, 5); rail(7, -5, 7, 5); rail(-7, 5, -1.5, 5); rail(1.5, 5, 7, 5);
    const bOrig = broken.map(m => [m.position.clone(), m.rotation.clone()]);
    // ===== BOIADA (instanciada) =====
    const NH = 320; const hb = []; for (let i = 0; i < NH; i++) { const a = R() * Math.PI * 2, r = Math.sqrt(R()); hb.push([Math.cos(a) * r, Math.sin(a) * r, R(), Math.floor(R() * 4), R()]); }
    const bodyG = new T.BoxGeometry(0.85, 0.85, 1.75); const bodyI = new T.InstancedMesh(bodyG, new T.MeshLambertMaterial({ color: 0xffffff }), NH);
    const headI = new T.InstancedMesh(new T.BoxGeometry(0.42, 0.48, 0.62), new T.MeshLambertMaterial({ color: 0xffffff }), NH);
    const hornG = new T.BoxGeometry(0.85, 0.07, 0.07); const hornI = new T.InstancedMesh(hornG, lam(0xe8dcc0), NH);
    const legG = new T.BoxGeometry(0.62, 0.72, 0.13); legG.translate(0, -0.36, 0); const legI = new T.InstancedMesh(legG, lam(0x2a221c), NH * 2);
    const cCol = [new T.Color(0x1e1a18), new T.Color(0x9a3a1e), new T.Color(0x8a5a32), new T.Color(0x2a2420)], cWhite = new T.Color(0xf0ebe0);
    hb.forEach((b, i) => { const c = cCol[b[3]].clone().multiplyScalar(0.9 + b[2] * 0.2); bodyI.setColorAt(i, c); headI.setColorAt(i, b[3] === 1 ? cWhite : c); });
    [bodyI, headI, hornI, legI].forEach(m => { m.frustumCulled = false; g.add(m); });
    // ===== CAVALOS =====
    const hcols = [0xe8e0d0, 0x5a3a22, 0x8a5a32, 0x3a2a20, 0xc8a070, 0x9a6a40];
    const mkHorse = (col) => { const e = new T.Group(); g.add(e); const M = lam(col), D = lam(0x221a14);
      const body = new T.Mesh(new T.CapsuleGeometry(0.38, 1.0, 6, 10), M); body.rotation.x = Math.PI / 2; body.position.y = 1.2; e.add(body);
      const neck = new T.Group(); neck.position.set(0, 1.35, 0.6); e.add(neck); const nm = new T.Mesh(new T.CylinderGeometry(0.17, 0.27, 0.95, 8), M); nm.position.set(0, 0.35, 0.15); nm.rotation.x = 0.55; neck.add(nm);
      const head = new T.Mesh(new T.BoxGeometry(0.26, 0.28, 0.6), M); head.position.set(0, 0.78, 0.5); head.rotation.x = 0.35; neck.add(head);
      const mane = new T.Mesh(new T.BoxGeometry(0.08, 0.2, 0.9), D); mane.position.set(0, 0.55, 0.0); mane.rotation.x = -0.95; neck.add(mane);
      for (const s of [-0.08, 0.08]) { const ear = new T.Mesh(new T.ConeGeometry(0.04, 0.14, 4), M); ear.position.set(s, 0.98, 0.3); neck.add(ear); const eye = new T.Mesh(new T.SphereGeometry(0.03, 5, 4), D); eye.position.set(s * 1.7, 0.86, 0.55); neck.add(eye); }
      const tail = new T.Mesh(new T.CylinderGeometry(0.05, 0.14, 0.8, 6), D); tail.position.set(0, 1.0, -0.88); tail.rotation.x = -0.35; e.add(tail);
      const legs = []; for (const [lx, lz] of [[-0.2, 0.5], [0.2, 0.5], [-0.2, -0.5], [0.2, -0.5]]) { const lg = new T.Group(); lg.position.set(lx, 1.0, lz); e.add(lg); const m = new T.Mesh(new T.CylinderGeometry(0.08, 0.06, 1.0, 6), M); m.position.y = -0.5; lg.add(m); const hf = new T.Mesh(new T.CylinderGeometry(0.075, 0.085, 0.1, 6), D); hf.position.y = -0.98; lg.add(hf); legs.push(lg); }
      const saddle = new T.Mesh(new T.BoxGeometry(0.62, 0.14, 0.6), lam(0x2a2a2a)); saddle.position.set(0, 1.6, 0.05); e.add(saddle); const pelego = new T.Mesh(new T.BoxGeometry(0.7, 0.08, 0.66), lam(0xf0ead8)); pelego.position.set(0, 1.7, 0.05); e.add(pelego);
      e.userData = { neck, legs, tail, saddle: [saddle, pelego], body }; return e; };
    const horses = hcols.map(mkHorse);
    // ===== QUERO-QUEROS =====
    const birds = []; for (let i = 0; i < 14; i++) { const b = new T.Group(); g.add(b); const bd = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), lam(0xb8b4a8)); bd.scale.set(0.8, 0.8, 1.4); bd.position.y = 0.42; b.add(bd);
      const ch = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), lam(0x1a1a1a)); ch.position.set(0, 0.42, 0.12); ch.scale.set(0.9, 0.8, 0.6); b.add(ch); const hd = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), lam(0x9a968a)); hd.position.set(0, 0.6, 0.2); b.add(hd);
      const bk = new T.Mesh(new T.ConeGeometry(0.025, 0.12, 5), lam(0xd04030)); bk.rotation.x = Math.PI / 2; bk.position.set(0, 0.6, 0.32); b.add(bk); const cr = new T.Mesh(new T.BoxGeometry(0.02, 0.02, 0.16), lam(0x1a1a1a)); cr.position.set(0, 0.67, 0.12); cr.rotation.x = -0.6; b.add(cr);
      for (const s of [-1, 1]) { const lg = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.3, 4), lam(0xd06a6a)); lg.position.set(s * 0.05, 0.15, 0); b.add(lg); }
      const wings = []; for (const s of [-1, 1]) { const w = new T.Group(); w.position.set(s * 0.1, 0.46, 0); b.add(w); const m = new T.Mesh(new T.BoxGeometry(0.45, 0.02, 0.22), lam(0x6a6a5a)); m.position.x = s * 0.22; w.add(m); const tip = new T.Mesh(new T.BoxGeometry(0.15, 0.025, 0.2), lam(0x1a1a1a)); tip.position.x = s * 0.42; w.add(tip); wings.push(w); }
      b.userData = { wings }; birds.push(b); }
    // ===== CHUVA / RAIO / ESTRELAS / NUVENS =====
    const NR = 3600; const rp = new Float32Array(NR * 3); const rs = []; for (let i = 0; i < NR; i++) rs.push([R() * 110 - 55, R() * 30, R() * 110 - 55, R()]);
    const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(rp, 3)); const rain = new T.Points(rg, new T.PointsMaterial({ color: 0xcfe0ff, size: 2.0, sizeAttenuation: false, transparent: true, opacity: 0.8 })); rain.frustumCulled = false; g.add(rain);
    const boltG = new T.BufferGeometry(); const boltL = new T.Line(boltG, new T.LineBasicMaterial({ color: 0xffffff, fog: false })); g.add(boltL); const boltLight = new T.PointLight(0xdde6ff, 0, 500, 1); g.add(boltLight);
    const stp = new Float32Array(1400 * 3); for (let i = 0; i < 1400; i++) { const a = R() * Math.PI * 2, e = 0.1 + R() * 1.3; stp[i * 3] = Math.cos(a) * Math.cos(e) * 520; stp[i * 3 + 1] = Math.sin(e) * 520; stp[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 520; }
    const stg = new T.BufferGeometry(); stg.setAttribute('position', new T.BufferAttribute(stp, 3)); const stars = new T.Points(stg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); g.add(stars);
    const cloudT = cvs(64, 64, (x, w, h) => { const gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const clouds = []; for (let i = 0; i < 34; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: cloudT, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, fog: false })); const a = R() * Math.PI * 2, r = 120 + R() * 250; s.position.set(Math.cos(a) * r, 70 + R() * 50, Math.sin(a) * r); const k = 60 + R() * 70; s.scale.set(k * 1.8, k * 0.55, 1); g.add(s); clouds.push(s); }
    const cG = new T.Color(0x86b04e), cDry = new T.Color(0xb8a464), cGreen = new T.Color(0x5aa83a), cFrost = new T.Color(0xe8eef2), cCamp = new T.Color(0x9a8a5a), cDirt = new T.Color(0x6a4a30), cCrop = new T.Color(0x4a9a2a), cBank = new T.Color(0x6a5a3a);
    g.userData.horses = horses;

    return { bg: 0xd8e8f8, fog: [0xd8e4ee, 160, 620], hemi: [0xf4f8ff, 0x7a7a5a, 1.0], sun: [0xfff2dd, 1.1, [70, 80, 60]],
      apply(p, t) {
        const tod = p.tod || 'day'; const st = tod === 'storm', ni = tod === 'night', du = tod === 'dusk', da = tod === 'dawn', gy = tod === 'gray';
        const top = st ? 0x2a2e38 : ni ? 0x040818 : du ? 0x2a2a6a : da ? 0x5a6aa8 : gy ? 0x8a96a6 : 0x2a6ad8, hor = st ? 0x4a505a : ni ? 0x101a38 : du ? 0xff9a5a : da ? 0xffc8a0 : gy ? 0xc0c8d0 : 0xd8e8f8;
        skyM.userData.set(top, hor); this.bg = hor;
        this.fog = st ? [0x3a4048, 20, 160] : ni ? [0x101a38, 60, 500] : du ? [0xe8a07a, 140, 650] : da ? [0xf0c0a0, 140, 650] : gy ? [0xc0c8d0, 60, 380] : [0xd8e4ee, 160, 620];
        this.hemi = st ? [0x8a96b0, 0x2a2a30, 0.7] : ni ? [0x5a70b8, 0x101828, 0.5] : du ? [0xffc8a0, 0x4a3a50, 0.9] : da ? [0xffd8b8, 0x5a4a60, 0.95] : gy ? [0xe0e6ee, 0x6a6a6a, 0.95] : [0xf4f8ff, 0x7a7a5a, 1.0];
        this.sun = st ? [0x9aa8c8, 0.25, [20, 60, -40]] : ni ? [0x9ab4ff, 0.35, [-30, 60, 20]] : du ? [0xff9a50, 0.9, [-90, 16, 20]] : da ? [0xffb880, 0.85, [90, 14, 30]] : gy ? [0xe8eef4, 0.35, [20, 60, 30]] : [0xfff2dd, 1.1, [70, 80, 60]];
        const dry = p.dry || 0, gr = p.green || 0, fr = p.frost || 0, pl = p.plow || 0, cr = p.crop || 0;
        const key = [dry, gr, fr, pl, cr].map(v => v.toFixed(2)).join('|');
        if (ground.userData.key !== key) { ground.userData.key = key; const ca = TG.attributes.color;
          for (let i = 0; i < nz.length; i++) { const x = tp.getX(i), z = tp.getZ(i); let c = cG.clone().lerp(cDry, dry).lerp(cGreen, gr * 0.8).multiplyScalar(0.86 + nz[i] * 0.26); if (Math.hypot(x, z) < 22) c.lerp(cCamp, 0.3);
            if (Math.abs(z - PAM_ARROIO) < 3.2) c.lerp(cBank, 0.6);
            if (x > 32 && x < 90 && z > -45 && z < 15 && pl > 0) { const u = clamp((x - 32) / 58); if (u < pl) { const row = (Math.sin(x * 2.2) > 0); let d = cDirt.clone().multiplyScalar(0.85 + nz[i] * 0.3); if (cr > 0 && row) d.lerp(cCrop, cr); c = d; } }
            c.lerp(cFrost, fr * clamp(0.6 + nz[i])); ca.setXYZ(i, c.r, c.g, c.b); }
          ca.needsUpdate = true; tuftM.color.copy(new T.Color(0x7aa846).lerp(new T.Color(0xb0a060), dry).lerp(new T.Color(0x4a9a30), gr).lerp(cFrost, fr * 0.8)); tuftI.userData.k = null; }
        const wind = p.wind || 0; const wk = (wind + (st ? 0.6 : 0)).toFixed(2) + (wind || st ? Math.floor(t * 8) : 0);
        if (tuftI.userData.k !== wk) { tuftI.userData.k = wk; const sway = wind + (st ? 0.6 : 0); tufts.forEach(([x, z, s], i) => { dm.position.set(x, H(x, z), z); dm.scale.set(s, s, s); dm.rotation.set(sway * (0.5 + 0.2 * Math.sin(t * 3 + i)), i, 0, 'YXZ'); dm.rotation.set(0, 0, 0); dm.rotateY(0); dm.rotation.z = sway * (0.45 + 0.2 * Math.sin(t * 3 + i * 0.7)); dm.updateMatrix(); tuftI.setMatrixAt(i, dm.matrix); }); tuftI.instanceMatrix.needsUpdate = true; }
        water.material.color.set(st ? 0x4a5a5a : ni ? 0x1a2a3a : 0x5a7a8a); water.position.y = -1.1 + (p.flood || 0) * 1.2;
        // casas
        const lp = p.lamp ?? (ni ? 1 : 0); [...houses, ...more].forEach(h => h.userData.wins.forEach(w => w.material.color.set(lp > 0 ? 0xffd98a : 0x2a3a4a))); more.forEach(h => h.visible = !!p.more);
        const fi = p.fire || 0; pit.visible = true; flames.forEach((f, i) => { f.visible = fi > 0; f.scale.set(1, fi * (0.8 + 0.3 * Math.sin(t * 13 + i * 2)), 1); }); fireL.intensity = fi * (3.5 + 0.7 * Math.sin(t * 11)); spit.visible = fi > 0;
        // curral (cerca de trás derrubada)
        const bk = p.broken || 0; broken.forEach((m, i) => { const [p0, r0] = bOrig[i]; m.position.copy(p0); m.rotation.copy(r0); if (bk > 0) { const ph = (i * 0.37) % 1; m.rotation.x = r0.x + bk * (1.2 + ph * 0.3); m.position.y = p0.y - bk * (p0.y - 0.12) * 0.8; m.position.z = p0.z - bk * (0.4 + ph); } });
        // boiada
        const HD = p.herd; const n = HD ? Math.round((HD.n ?? 1) * NH) : 0; bodyI.count = n; headI.count = n; hornI.count = n; legI.count = n * 2;
        if (HD && n > 0) { const r0 = HD.r ?? 9, ry0 = HD.ry ?? 0, run = !!HD.run, walk = !!HD.walk || run, eat = HD.eat || 0; const cr0 = Math.cos(ry0), sr0 = Math.sin(ry0); const ML = HD.mill;
          for (let i = 0; i < n; i++) { const [ux, uz, rr, , ph] = hb[i]; let x, z, ry;
            if (ML) { const ring = ML.R * (0.35 + 0.65 * Math.sqrt((ph + rr) / 2)); const a = Math.atan2(uz, ux) + t * (ML.w ?? 0.4) * (ML.R / ring); x = ML.x + Math.cos(a) * ring; z = ML.z + Math.sin(a) * ring; ry = Math.atan2(-Math.sin(a), Math.cos(a)) * 1 + ((ML.w ?? 0.4) > 0 ? 0 : Math.PI); ry = Math.atan2(-Math.sin(a) * Math.sign(ML.w ?? 0.4), Math.cos(a) * Math.sign(ML.w ?? 0.4)); }
            else { const lx = ux * r0, lz = uz * r0 * (run ? 1.6 : 1.2); x = HD.x + lx * cr0 + lz * sr0; z = HD.z - lx * sr0 + lz * cr0; ry = ry0 + (walk ? (ph - 0.5) * (run ? 0.3 : 0.5) : ph * 6.28); }
            const y = H(x, z); const sp = run || ML ? 13 : 6; const bob = walk || ML ? Math.abs(Math.sin(t * sp + i)) * (run || ML ? 0.14 : 0.05) : 0; const sc = 0.85 + ph * 0.3; const cy = Math.cos(ry), sy = Math.sin(ry);
            dm.rotation.set(0, ry, 0); dm.scale.setScalar(sc); dm.position.set(x, y + 1.15 * sc + bob, z); dm.updateMatrix(); bodyI.setMatrixAt(i, dm.matrix);
            const hdn = run || ML ? 0.15 : eat * (0.6 + 0.4 * Math.sin(t * 1.3 + i)); const hy = 1.32 - hdn * 0.9;
            dm.rotation.set(hdn * 0.9, ry, 0); dm.position.set(x + sy * 1.05 * sc, y + hy * sc + bob, z + cy * 1.05 * sc); dm.updateMatrix(); headI.setMatrixAt(i, dm.matrix);
            dm.position.set(x + sy * 0.95 * sc, y + (hy + 0.28) * sc + bob, z + cy * 0.95 * sc); dm.updateMatrix(); hornI.setMatrixAt(i, dm.matrix);
            for (let k = 0; k < 2; k++) { const off = k ? -0.6 : 0.6; const sw = walk || ML ? Math.sin(t * sp + i + k * Math.PI) * (run || ML ? 0.7 : 0.35) : 0; dm.rotation.set(sw, ry, 0); dm.scale.setScalar(sc); dm.position.set(x + sy * off * sc, y + 0.74 * sc, z + cy * off * sc); dm.updateMatrix(); legI.setMatrixAt(i * 2 + k, dm.matrix); } }
          [bodyI, headI, hornI, legI].forEach(m => m.instanceMatrix.needsUpdate = true); }
        // cavalos
        const Hs = p.horses || []; horses.forEach((e, i) => { const q = Hs[i]; e.visible = !!q; if (!q) return; const [x, z, ry, walk] = q; const gal = walk === 2; e.position.set(x, H(x, z) + (gal ? Math.abs(Math.sin(t * 9 + i)) * 0.15 : 0), z); e.rotation.y = ry || 0; const U = e.userData; const w = walk ? Math.sin(t * (gal ? 11 : 6) + i) : 0;
          U.legs.forEach((lg, k) => lg.rotation.x = w * (gal ? 0.8 : 0.45) * (k === 0 || k === 3 ? 1 : -1)); U.neck.rotation.x = gal ? -0.1 + 0.12 * w : (walk ? 0.05 * w : 0.08 * Math.sin(t * 0.7 + i)); U.body.rotation.z = 0; U.tail.rotation.x = gal ? -1.0 : -0.35; U.tail.rotation.z = Math.sin(t * 1.7 + i) * 0.2; U.saddle.forEach(s => s.visible = q[4] !== false); });
        // quero-queros
        const BD = p.birds; birds.forEach((b, i) => { const nb = BD ? (BD.n ?? 6) : 0; b.visible = i < nb; if (!b.visible) return; const fl = BD.fly || 0; const a0 = i * 2.39, r0 = 1.2 + (i % 4) * 0.9; const gx = BD.x + Math.cos(a0) * r0, gz = BD.z + Math.sin(a0) * r0;
          const a = a0 + t * 1.6; const fx = BD.x + Math.cos(a) * (4 + (i % 3) * 2), fz = BD.z + Math.sin(a) * (4 + (i % 3) * 2), fy = 3 + (i % 4) * 1.2 + Math.sin(t * 2 + i);
          b.position.set(lerp(gx, fx, fl), H(gx, gz) * (1 - fl) + (H(fx, fz) + fy) * fl, lerp(gz, fz, fl)); b.rotation.y = fl > 0.5 ? -a : a0 + Math.sin(t * 0.8 + i) * 0.4; const fp = fl > 0.02 ? Math.sin(t * 22 + i) * 0.9 : 0.05; b.userData.wings[0].rotation.z = fp; b.userData.wings[1].rotation.z = -fp; });
        // chuva / raio
        const rn = st ? Math.max(p.rain ?? 1, 0) : (p.rain || 0); rain.visible = rn > 0.01; rain.material.opacity = 0.8 * Math.min(1, rn * 1.3);
        if (rn > 0.01) { for (let i = 0; i < NR; i++) { const s = rs[i]; const y = ((s[1] - t * 22 - s[3] * 30) % 30 + 30) % 30; rp[i * 3] = s[0] + (30 - y) * wind * 0.3; rp[i * 3 + 1] = y; rp[i * 3 + 2] = s[2]; } rg.attributes.position.needsUpdate = true; const ra = p.rainAt || [0, 0]; rain.position.set(ra[0], H(ra[0], ra[1]), ra[1]); }
        const bo = p.bolt; boltL.visible = !!bo; boltLight.intensity = 0; if (bo) { const pts = []; let x = bo[0] + 6, y = 90, z = bo[1] - 4; const Rb = rng(Math.floor(t * 12) + 3); while (y > H(bo[0], bo[1])) { pts.push(new T.Vector3(x, y, z)); y -= 6 + Rb() * 6; x += (Rb() - 0.5) * 7 - 0.4; z += (Rb() - 0.5) * 4 + 0.3; } pts.push(new T.Vector3(bo[0], H(bo[0], bo[1]), bo[1])); boltG.setFromPoints(pts); boltLight.intensity = 7; boltLight.position.set(bo[0], 40, bo[1]); }
        stars.visible = (ni && !st) || !!p.stars; clouds.forEach((c, i) => { c.visible = !ni || st; c.material.color.set(st ? 0x3a3e46 : du ? 0xffb08a : gy ? 0x9aa2ac : 0xffffff); c.material.opacity = st || gy ? 0.95 : (i % 3 === 0 ? 0.75 : 0); });
      } };
  });
}

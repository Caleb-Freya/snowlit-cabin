import * as T from "three";
import { radialTex } from "./softmap.js?v=pub1224d";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
function makeShadowTex() {
  const t = radialTex([[0, [8, 3, 2, 209]], [0.06, [8, 3, 2, 209]], [0.48, [12, 5, 3, 117]], [0.8, [14, 6, 3, 36]], [1, [14, 6, 3, 0]]]);
  return t;
}
function makeRibbonMat(colorHex, metalness = 0.18, roughness = 0.26) {
  return new T.MeshStandardMaterial({
    color: colorHex,
    roughness,
    metalness,
    envMapIntensity: 0.45
  });
}
function makeBoxMat(kind, colorHex, maps) {
  const opts = { color: colorHex, envMapIntensity: 0.32 };
  if (kind === "velvet") {
    opts.map = maps.velour_velvet_diff_2k;
    opts.roughnessMap = maps.velour_velvet_rough_2k || maps.nap;
    opts.roughness = 0.86;
    opts.metalness = 0.02;
    opts.bumpMap = maps.velour_velvet_diff_2k;
    opts.bumpScale = 4e-3;
  } else if (kind === "tartan") {
    opts.map = maps.tartan;
    opts.roughness = 0.78;
    opts.metalness = 0.02;
  } else if (kind === "paper") {
    opts.map = maps.rough_linen_diff;
    opts.roughness = 0.62;
    opts.metalness = 0.04;
    opts.bumpMap = maps.rough_linen_diff;
    opts.bumpScale = 25e-4;
  } else if (kind === "champagne") {
    opts.map = maps.rough_linen_diff;
    opts.roughness = 0.38;
    opts.metalness = 0.26;
    opts.bumpMap = maps.rough_linen_diff;
    opts.bumpScale = 18e-4;
  }
  const m = new T.MeshStandardMaterial(opts);
  m.userData.giftKind = kind;
  return m;
}
function addBow(parent, y, scale, ribbonMat) {
  const bow = new T.Group();
  bow.position.y = y;
  const knot = new T.Mesh(new T.SphereGeometry(0.016 * scale, 14, 10), ribbonMat);
  knot.scale.set(1.05, 0.72, 1.25);
  bow.add(knot);
  const makeLoop = (sign, tiltY, spread) => {
    const pts = [
      new T.Vector3(0, 0, 0),
      new T.Vector3(sign * 0.038 * scale, 0.03 * scale, spread * 0.016 * scale),
      new T.Vector3(sign * 0.072 * scale, 0.018 * scale, spread * 0.026 * scale),
      new T.Vector3(sign * 0.054 * scale, -4e-3 * scale, spread * 0.012 * scale),
      new T.Vector3(0, 2e-3 * scale, 0)
    ];
    const curve = new T.CatmullRomCurve3(pts);
    const geo = new T.TubeGeometry(curve, 22, 95e-4 * scale, 10, false);
    geo.scale(1, 0.62, 1.35);
    const mesh = new T.Mesh(geo, ribbonMat);
    mesh.rotation.y = tiltY;
    return mesh;
  };
  bow.add(makeLoop(1, 0.14, 1), makeLoop(-1, -0.14, 1), makeLoop(1, -0.22, -1), makeLoop(-1, 0.22, -1));
  for (const s of [-1, 1]) {
    const tailPts = [
      new T.Vector3(s * 6e-3 * scale, 1e-3 * scale, 0),
      new T.Vector3(s * 0.036 * scale, -6e-3 * scale, 0.024 * scale),
      new T.Vector3(s * 0.078 * scale, -0.014 * scale, 0.048 * scale)
    ];
    const tGeo = new T.TubeGeometry(new T.CatmullRomCurve3(tailPts), 12, 65e-4 * scale, 8, false);
    tGeo.scale(1, 0.32, 1.25);
    bow.add(new T.Mesh(tGeo, ribbonMat));
  }
  parent.add(bow);
  return bow;
}
function buildRectGift({ w, h, d, boxMat, ribbonMat, bow = true, heroName = null }) {
  const root = new T.Group();
  const lidH = Math.min(0.048, Math.max(0.028, h * 0.22));
  const baseH = h - lidH * 0.72;
  const r = Math.min(0.012, Math.min(w, d) * 0.045);
  const base = new T.Group();
  const rw = Math.min(0.034, Math.max(0.018, Math.min(w, d) * 0.115));
  if (heroName === "heroGift1") {
    let shell = function(name, mat, x, y, z, sx, sy, sz, bevel = 1e-3) {
      const part = new T.Mesh(new RoundedBoxGeometry(sx, sy, sz, 2, bevel), mat);
      part.position.set(x, y, z);
      part.name = name;
      base.add(part);
    };
    const t = 9e-3, floor = 0.012, hx = w / 2, hz = d / 2;
    const lining = new T.MeshStandardMaterial({ color: 10700109, roughness: 0.91 });
    const deep = new T.MeshStandardMaterial({ color: 6823986, roughness: 0.94 });
    shell("case_floor", boxMat, 0, floor / 2, 0, w, floor, d, 3e-3);
    shell("velvet_bottom", deep, 0, floor, 0, w - 2 * t, 4e-3, d - 2 * t);
    const H = baseH - floor + 1e-3, Y = baseH - H / 2;
    for (const sign of [-1, 1]) {
      shell("case_wall", boxMat, 0, Y, sign * (hz - t / 2), w, H, t, 2e-3);
      shell("case_wall", boxMat, sign * (hx - t / 2), Y, 0, t, H, d - 2 * t + 1e-3, 2e-3);
      shell("velvet_liner", lining, 0, Y - 2e-3, sign * (hz - t), w - 2 * t, H - 4e-3, 2e-3);
      shell("velvet_liner", lining, sign * (hx - t), Y - 2e-3, 0, 2e-3, H - 4e-3, d - 2 * t);
      shell("gold_side", ribbonMat, 0, baseH / 2, sign * (hz + 6e-4), rw, baseH, 24e-4);
      shell("gold_side", ribbonMat, sign * (hx + 6e-4), baseH / 2, 0, 24e-4, baseH, rw);
      shell("piping", ribbonMat, 0, baseH, sign * (hz - t / 2), w, 2e-3, t * 0.74);
      shell("piping", ribbonMat, sign * (hx - t / 2), baseH, 0, t * 0.74, 2e-3, d - t);
    }
  } else {
    const baseMesh = new T.Mesh(new RoundedBoxGeometry(w, baseH, d, 3, r), boxMat);
    baseMesh.position.y = baseH / 2;
    base.add(baseMesh);
    const rb1 = new T.Mesh(new T.BoxGeometry(rw, baseH + 2e-3, d + 4e-3), ribbonMat);
    rb1.position.y = baseH / 2;
    const rb2 = new T.Mesh(new T.BoxGeometry(w + 4e-3, baseH + 2e-3, rw), ribbonMat);
    rb2.position.y = baseH / 2;
    base.add(rb1, rb2);
    const seamMat = new T.MeshBasicMaterial({ color: 787716, transparent: true, opacity: 0.48 });
    const seam = new T.Mesh(new T.BoxGeometry(w + 5e-3, 6e-3, d + 5e-3), seamMat);
    seam.position.y = h - lidH - 2e-3;
    base.add(seam);
  }
  root.add(base);
  const lid = new T.Group();
  if (heroName) lid.name = heroName + "_lid";
  const lw = w + 0.016, ld = d + 0.016;
  const lidMesh = new T.Mesh(new RoundedBoxGeometry(lw, lidH, ld, 3, r * 0.85), boxMat);
  lidMesh.position.y = h - lidH / 2;
  lid.add(lidMesh);
  const lr1 = new T.Mesh(new T.BoxGeometry(rw, lidH + 4e-3, ld + 4e-3), ribbonMat);
  lr1.position.y = h - lidH / 2;
  const lr2 = new T.Mesh(new T.BoxGeometry(lw + 4e-3, lidH + 4e-3, rw), ribbonMat);
  lr2.position.y = h - lidH / 2;
  lid.add(lr1, lr2);
  if (bow) addBow(lid, h + 5e-3, Math.min(1.18, Math.max(0.72, Math.min(w, d) * 3.6)), ribbonMat);
  root.add(lid);
  if (heroName) root.name = heroName;
  return { root, lid };
}
function buildRoundGift({ radius, h, boxMat, ribbonMat, bow = true, heroName = null }) {
  const root = new T.Group();
  const lidH = Math.min(0.046, Math.max(0.026, h * 0.24));
  const baseH = h - lidH * 0.68;
  const base = new T.Group();
  if (heroName) {
    const wall = Math.min(0.014, Math.max(9e-3, radius * 0.095));
    const innerR = Math.max(0.02, radius - wall);
    const floorT = 0.012;
    const innerH = Math.max(0.02, baseH - floorT);
    const outerWall = new T.Mesh(new T.CylinderGeometry(radius, radius, baseH, 64, 1, true), boxMat);
    outerWall.position.y = baseH / 2;
    const topRim = new T.Mesh(new T.RingGeometry(innerR, radius, 64), boxMat);
    topRim.rotation.x = -Math.PI / 2;
    topRim.position.y = baseH;
    const bottomCap = new T.Mesh(new T.CircleGeometry(radius, 64), boxMat);
    bottomCap.rotation.x = Math.PI / 2;
    const innerWallMat = new T.MeshStandardMaterial({ color: 2033418, roughness: 0.95, metalness: 0, envMapIntensity: 0.05, side: T.BackSide });
    const innerWall = new T.Mesh(new T.CylinderGeometry(innerR, innerR, innerH, 64, 1, true), innerWallMat);
    innerWall.position.y = floorT + innerH / 2;
    const innerFloorMat = new T.MeshStandardMaterial({ color: 1049349, roughness: 0.98, metalness: 0, envMapIntensity: 0.02 });
    const innerFloor = new T.Mesh(new T.CircleGeometry(innerR, 64), innerFloorMat);
    innerFloor.rotation.x = -Math.PI / 2;
    innerFloor.position.y = floorT;
    const innerLip = new T.Mesh(new T.TorusGeometry(innerR + 8e-4, 18e-4, 8, 64), boxMat);
    innerLip.rotation.x = Math.PI / 2;
    innerLip.position.y = baseH - 6e-4;
    base.add(outerWall, topRim, bottomCap, innerWall, innerFloor, innerLip);
  } else {
    const baseMesh = new T.Mesh(new T.CylinderGeometry(radius, radius, baseH, 48), boxMat);
    baseMesh.position.y = baseH / 2;
    base.add(baseMesh);
  }
  const band = new T.Mesh(new T.CylinderGeometry(radius + 22e-4, radius + 22e-4, Math.min(0.028, h * 0.14), 48, 1, true), ribbonMat);
  band.position.y = baseH * 0.52;
  base.add(band);
  const seam = new T.Mesh(
    new T.CylinderGeometry(radius + 3e-3, radius + 3e-3, 5e-3, 48, 1, true),
    new T.MeshBasicMaterial({ color: 787716, transparent: true, opacity: 0.45 })
  );
  seam.position.y = h - lidH - 1e-3;
  base.add(seam);
  root.add(base);
  const lid = new T.Group();
  if (heroName) lid.name = heroName + "_lid";
  const lr = radius + 9e-3;
  const lidMesh = new T.Mesh(new T.CylinderGeometry(lr, lr, lidH, 48), boxMat);
  lidMesh.position.y = h - lidH / 2;
  lid.add(lidMesh);
  const rim = new T.Mesh(new T.TorusGeometry(lr - 4e-3, 34e-4, 10, 56), ribbonMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = h + 15e-4;
  lid.add(rim);
  const rw = Math.min(0.028, radius * 0.18);
  const cross1 = new T.Mesh(new T.BoxGeometry(rw, 4e-3, lr * 1.96), ribbonMat);
  cross1.position.y = h + 1e-3;
  const cross2 = new T.Mesh(new T.BoxGeometry(lr * 1.96, 4e-3, rw), ribbonMat);
  cross2.position.y = h + 1e-3;
  lid.add(cross1, cross2);
  if (bow) addBow(lid, h + 6e-3, Math.min(1.26, Math.max(0.82, radius * 6.8)), ribbonMat);
  root.add(lid);
  if (heroName) root.name = heroName;
  return { root, lid };
}
function makeGlowTex() {
  const t = radialTex([[0, [255, 232, 185, 242]], [0.03, [255, 232, 185, 242]], [0.38, [255, 196, 120, 107]], [0.75, [255, 165, 95, 26]], [1, [255, 150, 80, 0]]]);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
function makeConfettiBurst(scene, origin) {
  const count = 140;
  const geo = new T.PlaneGeometry(0.016, 9e-3);
  const mat = new T.MeshBasicMaterial({ color: 16777215, side: T.DoubleSide, transparent: true, opacity: 1 });
  const mesh = new T.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  mesh.raycast = () => {
  };
  const palette = [16176008, 16768928, 15770549, 14240606, 16774109, 11965936];
  const dummy = new T.Object3D(), col = new T.Color();
  const vel = [], rot = [], pos = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 0.45 + Math.random() * 1.15;
    const up = 1.45 + Math.random() * 1.45;
    pos.push(new T.Vector3(origin.x + (Math.random() - 0.5) * 0.1, origin.y, origin.z + (Math.random() - 0.5) * 0.1));
    vel.push(new T.Vector3(Math.cos(a) * spd, up, Math.sin(a) * spd));
    rot.push(new T.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6));
    col.setHex(palette[i % palette.length]);
    mesh.setColorAt(i, col);
  }
  mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);
  let age = 0;
  return {
    update(dt) {
      age += dt;
      const life = 2.8;
      if (age >= life) {
        scene.remove(mesh);
        geo.dispose();
        mat.dispose();
        return false;
      }
      const fade = 1 - T.MathUtils.smoothstep(age, 1.75, life);
      mat.opacity = fade;
      for (let i = 0; i < count; i++) {
        vel[i].y -= 3.1 * dt;
        vel[i].multiplyScalar(Math.exp(-dt * 1.45));
        pos[i].addScaledVector(vel[i], dt);
        if (pos[i].y < 0.015) {
          pos[i].y = 0.015;
          vel[i].multiplyScalar(0.4);
        }
        rot[i].x += (4.5 + i % 5) * dt;
        rot[i].y += (3.2 + i % 7) * dt;
        dummy.position.copy(pos[i]);
        dummy.rotation.set(rot[i].x, rot[i].y, rot[i].z);
        const s = 0.75 + 0.45 * Math.sin(age * 8 + i);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      return true;
    }
  };
}
function dressPlush(model, maps) {
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.raycast = () => {
    };
    const m = o.material;
    if (!m) return;
    if (m.map) {
      m.map.colorSpace = T.SRGBColorSpace;
      m.map.anisotropy = 4;
    }
    const isEye = /eye/i.test(o.name) || /eye/i.test(m.name || "");
    if (isEye) {
      m.roughness = 0.08;
      m.metalness = 0;
      m.envMapIntensity = 0.3;
      m.needsUpdate = true;
      return;
    }
    m.roughness = Math.max(m.roughness ?? 0.94, 0.92);
    m.metalness = 0;
    m.envMapIntensity = 0.05;
    if (m.normalScale) m.normalScale.set(0.95, 0.95);
    m.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `
        vec3 Np=normalize(vNormal);
        vec3 Vp=normalize(vViewPosition);
        float rimP=pow(1.-clamp(abs(dot(Np,Vp)),0.,1.),2.5);
        float keyP=max(0.,dot(Np,normalize(vec3(-.25,.78,.58))))*.52+.48;
        float lumaScene=dot(outgoingLight,vec3(.299,.587,.114));
        vec3 neutralScene=vec3(lumaScene)*vec3(1.03,.97,.90);
        vec3 warmFill=diffuseColor.rgb*(.44+.44*keyP)*vec3(1.02,.98,.93);
        vec3 fuzzRim=sqrt(max(diffuseColor.rgb,vec3(.02)))*rimP*vec3(.24,.22,.19);
        outgoingLight=neutralScene*.12+warmFill+fuzzRim;
        #include <opaque_fragment>`);
    };
    m.needsUpdate = true;
  });
}
export function mountTreeGifts(scene, maps, light) {
  const group = new T.Group();
  group.name = "tree_gift_cluster";
  const shadowTex = makeShadowTex();
  const glowTex = makeGlowTex();
  const mats = {
    crimsonVelvet: makeBoxMat("velvet", 9050662, maps),
    pineVelvet: makeBoxMat("velvet", 2249274, maps),
    roseVelvet: makeBoxMat("velvet", 12151928, maps),
    creamVelvet: makeBoxMat("velvet", 15785926, maps),
    pinePaper: makeBoxMat("paper", 2181685, maps),
    caramelPaper: makeBoxMat("paper", 10118461, maps),
    creamPaper: makeBoxMat("paper", 14995634, maps),
    champagne: makeBoxMat("champagne", 14203274, maps),
    tartan: makeBoxMat("tartan", 14470072, maps),
    goldRibbon: makeRibbonMat(14464108, 0.42, 0.24),
    crimsonRibbon: makeRibbonMat(8918048, 0.12, 0.3),
    forestRibbon: makeRibbonMat(1456166, 0.12, 0.32)
  };
  function addContact(x, y, z, sx, sz, op = 0.62) {
    const m = new T.Mesh(
      new T.PlaneGeometry(sx, sz).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: op })
    );
    m.position.set(x, y + 3e-3, z);
    m.raycast = () => {
    };
    group.add(m);
  }
  const specs = [
    // --- Left cluster (front-left of tree, Hero #1 on top -> Plush Claw Crab) ---
    { shape: "rect", pos: [0.16, 0, 1.56], rot: 0.24, w: 0.46, h: 0.24, d: 0.4, mat: mats.pinePaper, rib: mats.goldRibbon, bow: false, shadow: [0.68, 0.62, 0.68] },
    { shape: "rect", pos: [-0.24, 0, 1.92], rot: -0.36, w: 0.3, h: 0.34, d: 0.28, mat: mats.caramelPaper, rib: mats.crimsonRibbon, bow: true, shadow: [0.48, 0.46, 0.62] },
    { shape: "rect", pos: [0.13, 0.24, 1.58], rot: -0.18, w: 0.33, h: 0.18, d: 0.31, mat: mats.tartan, rib: mats.goldRibbon, bow: false, shadow: [0.4, 0.38, 0.45] },
    { shape: "rect", pos: [0.12, 0.42, 1.57], rot: 0.14, w: 0.24, h: 0.2, d: 0.24, mat: mats.crimsonVelvet, rib: mats.goldRibbon, bow: true, hero: "heroGift1", plushKey: "crab", lidSide: -1, shadow: [0.3, 0.3, 0.42] },
    // --- Center-front cluster (low breathing transition) ---
    { shape: "round", pos: [0.77, 0, 1.44], rot: 0.1, radius: 0.21, h: 0.22, mat: mats.creamPaper, rib: mats.crimsonRibbon, bow: false, shadow: [0.58, 0.58, 0.64] },
    { shape: "rect", pos: [0.66, 0, 1.84], rot: 0.15, w: 0.36, h: 0.26, d: 0.3, mat: mats.crimsonVelvet, rib: mats.goldRibbon, bow: true, shadow: [0.54, 0.48, 0.62] },
    { shape: "rect", pos: [0.76, 0.22, 1.43], rot: 0.52, w: 0.22, h: 0.14, d: 0.22, mat: mats.champagne, rib: mats.forestRibbon, bow: true, shadow: [0.3, 0.3, 0.42] },
    { shape: "rect", pos: [0.44, 0, 1.28], rot: -0.42, w: 0.19, h: 0.13, d: 0.19, mat: mats.roseVelvet, rib: mats.goldRibbon, bow: true, shadow: [0.32, 0.32, 0.56] },
    // --- Right decorative cluster tucked cleanly beside tree ---
    { shape: "rect", pos: [1.38, 0, 1.92], rot: -0.28, w: 0.42, h: 0.24, d: 0.36, mat: mats.pineVelvet, rib: mats.goldRibbon, bow: false, shadow: [0.62, 0.56, 0.64] },
    { shape: "rect", pos: [1.66, 0, 2.16], rot: 0.32, w: 0.28, h: 0.34, d: 0.28, mat: mats.tartan, rib: mats.crimsonRibbon, bow: true, shadow: [0.44, 0.44, 0.58] },
    // --- Hero #2 BIG round hatbox placed prominently on open floor in front of tree, clear of branches & bed -> Plush Ruru Bunny ---
    { shape: "round", pos: [1.06, 0, 0.96], rot: -0.18, radius: 0.22, h: 0.24, mat: mats.crimsonVelvet, rib: mats.goldRibbon, bow: true, hero: "heroGift2", plushKey: "bunny", plushScale: 1.55, lidSide: 1, shadow: [0.58, 0.58, 0.64] }
  ];
  const heroes = {};
  const activeBursts = [];
  for (const s of specs) {
    const built = s.shape === "round" ? buildRoundGift({ radius: s.radius, h: s.h, boxMat: s.mat, ribbonMat: s.rib, bow: s.bow, heroName: s.hero }) : buildRectGift({ w: s.w, h: s.h, d: s.d, boxMat: s.mat, ribbonMat: s.rib, bow: s.bow, heroName: s.hero });
    built.root.position.set(...s.pos);
    built.root.rotation.y = s.rot;
    built.root.traverse((o) => {
      if (o.isMesh) o.raycast = () => {
      };
    });
    group.add(built.root);
    if (s.shadow) addContact(s.pos[0], s.pos[1], s.pos[2], s.shadow[0], s.shadow[1], s.shadow[2]);
    if (s.hero) {
      const halo = new T.Sprite(new T.SpriteMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0
      }));
      halo.scale.set(0.56, 0.56, 1);
      halo.position.set(0, s.h + 0.22, 0);
      halo.raycast = () => {
      };
      halo.visible = false;
      built.root.add(halo);
      heroes[s.hero] = {
        id: s.hero,
        root: built.root,
        lid: built.lid,
        halo,
        plush: null,
        plushScale: s.plushScale || 1,
        boxH: s.h,
        lidSide: s.lidSide || 1,
        open: false,
        k: 0
      };
    }
  }
  scene.add(group);
  if (light?.adopt) {
    light.adopt(group, {
      bake: "none",
      gloss: 1.15,
      tint: [1.05, 1, 0.96],
      label: (o) => o.material?.metalness > 0.2 ? "gifts:烫金丝带" : "gifts:丝绒礼盒"
    });
  }
  function fill(plushModels) {
    for (const s of specs) {
      if (!s.hero) continue;
      const h = heroes[s.hero];
      const model = plushModels[s.plushKey];
      if (model) {
        dressPlush(model, maps);
        const plushWrap = new T.Group();
        plushWrap.position.set(0, s.h * 0.45, 0);
        plushWrap.scale.setScalar(1e-3);
        plushWrap.visible = false;
        model.rotation.y = Math.PI;
        plushWrap.add(model);
        h.root.add(plushWrap);
        h.plush = plushWrap;
      }
    }
  }
  function toggle(id) {
    const h = heroes[id];
    if (!h) return false;
    h.open = !h.open;
    if (h.open) {
      const mouth = new T.Vector3(0, h.boxH + 0.04, 0).applyMatrix4(h.root.matrixWorld);
      activeBursts.push(makeConfettiBurst(scene, mouth));
    }
    return h.open;
  }
  function update(dt, t) {
    for (const h of Object.values(heroes)) {
      const target = h.open ? 1 : 0;
      h.k = T.MathUtils.damp(h.k, target, 4.2, dt);
      const e = h.k * h.k * (3 - 2 * h.k);
      h.lid.position.set(h.lidSide * 0.19 * e, 0.12 * Math.sin(e * Math.PI * 0.75) + 0.05 * e, -0.06 * e);
      h.lid.rotation.set(-0.18 * e, 0.25 * h.lidSide * e, -h.lidSide * 0.58 * e);
      h.halo.material.opacity = 0;
      if (h.plush) {
        h.plush.visible = e > 0.02;
        if (h.plush.visible) {
          const bob = Math.sin(t * 2.15 + (h.lidSide > 0 ? 1.3 : 0)) * 0.016 * e;
          const lift = h.plushScale > 1.1 ? 0.12 : 0.16;
          h.plush.position.y = T.MathUtils.lerp(h.boxH * 0.36, h.boxH + lift, e) + bob;
          h.plush.scale.setScalar((0.01 + 0.99 * e) * h.plushScale);
          h.plush.rotation.y = t * 0.62 * e;
        }
      }
    }
    for (let i = activeBursts.length - 1; i >= 0; i--) {
      if (!activeBursts[i].update(dt)) activeBursts.splice(i, 1);
    }
  }
  return { group, heroes, toggle, update, fill };
}

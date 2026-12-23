import * as T from "three";
import { sprig } from "./style.js?v=pub1224d";
import { pineKit } from "./mantel.js?v=pub1224d";
import { room } from "./framewall.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, CX = -3.1, SY = 1.85, R = 0.592, Z = -4.48;
const YL = 0.7, YR = 1.03, LL = SY - YL, ARC = P * R, LEN = LL + ARC + SY - YR;
export function doorPine(scene) {
  const j = scene.getObjectByName("Winter joinery");
  if (!j) return null;
  const g = new T.Group();
  g.name = "door_pine";
  let seed = 4127;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const m4 = new T.Matrix4(), v = new V(), zero = new T.Matrix4().makeScale(0, 0, 0);
  j.updateWorldMatrix(true, true);
  for (const o of [...j.children]) {
    if (!o.isInstancedMesh) continue;
    let n = 0;
    const near = [];
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m4);
      v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);
      if (v.z < -4.3 && v.z > -4.6 && v.x > -4 && v.x < -2.2 && v.y > 0.7) {
        near.push(i);
        n++;
      }
    }
    if (n === o.count) o.removeFromParent();
    else if (n) {
      near.forEach((i) => o.setMatrixAt(i, zero));
      o.instanceMatrix.needsUpdate = true;
    }
  }
  const drift = (s) => 0.012 * Math.sin(s * 4.3 + 0.8) + 8e-3 * Math.sin(s * 9.7 + 2);
  const at = (s) => {
    let x, y, ox, oy;
    if (s < LL) {
      x = -R;
      y = YL + s;
      ox = -1;
      oy = 0;
    } else if (s < LL + ARC) {
      const a = P - (s - LL) / R;
      ox = Math.cos(a);
      oy = Math.sin(a);
      x = ox * R;
      y = SY + oy * R;
    } else {
      x = R;
      y = SY - (s - LL - ARC);
      ox = 1;
      oy = 0;
    }
    const mid = LL + ARC * 0.5, sg = s < mid ? -1 : 1;
    const d = drift(s);
    return { p: new V(CX + x + ox * d, y + oy * d, Z), out: new V(ox, oy, 0), down: new V(-oy * -sg, ox * -sg, 0).multiplyScalar(1), mid: Math.abs(s - mid) };
  };
  const lump = (s) => 0.88 + 0.3 * Math.sin(s * 5.3 + 1.1) + 0.2 * Math.sin(s * 12.1 + 0.4) + 0.1 * Math.sin(s * 23 + 2.2);
  const end = (s) => T.MathUtils.smoothstep(Math.min(s, (LEN - s) * 1.15), -0.03, 0.42);
  const fat = (s) => Math.max(0.34, lump(s)) * (0.42 + 0.58 * end(s)) * (1 + 0.2 * Math.exp(-(((s - LL - ARC / 2) / 0.35) ** 2)));
  const skin = (s, a, r) => {
    const q = at(s), f = fat(s);
    return { q, p: q.p.clone().addScaledVector(q.out, Math.cos(a) * 0.088 * f * r).add(new V(0, -6e-3 * f * r, 6e-3 + Math.sin(a) * 0.082 * f * r)) };
  };
  const m = new T.Object3D(), mats = [], info = [], lights = [], col = new T.Color();
  const lay = (p, d, n, k, tone, s) => {
    m.position.copy(p).addScaledVector(d, -0.05 * k);
    m.up.copy(n);
    m.lookAt(m.position.clone().add(d));
    m.rotateZ((rnd() - 0.5) * 1.1);
    m.scale.setScalar(k);
    m.updateMatrix();
    mats.push(m.matrix.clone());
    info.push([p.clone().addScaledVector(d, 0.02), tone]);
  };
  for (let s = 0.02; s < LEN - 0.01; ) {
    const f = fat(s);
    s += 36e-4 / (0.55 + 0.55 * f);
    const a = P * (0.03 + 0.94 * rnd()), r = 0.35 + 0.65 * Math.sqrt(rnd()), { q, p } = skin(s, a, r), n = q.out.clone().multiplyScalar(Math.cos(a)).add(new V(0, 0, Math.sin(a) + 0.15)).normalize();
    const d = q.down.clone().multiplyScalar((rnd() < 0.8 ? 1 : -0.75) * (0.62 + 0.5 * rnd())).addScaledVector(n, (0.12 + 0.55 * rnd()) * r).add(new V((rnd() - 0.5) * 0.35, -0.12 - 0.12 * rnd(), (rnd() - 0.45) * 0.22)).normalize();
    if (p.z + d.z * 0.06 < Z + 4e-3) d.z = Math.max(d.z, 0.05);
    lay(p, d, n, (0.6 + 0.42 * rnd()) * (0.72 + 0.28 * end(s)), (0.1 + 1.18 * Math.pow(r, 1.9) * (0.38 + 0.62 * Math.sin(a))) * (0.72 + 0.56 * rnd()) * (0.86 + 0.14 * n.y + 0.12 * (1 - Math.abs(n.x))), s);
  }
  for (let i = 0; i < 92; i++) {
    const s = 0.1 + (LEN - 0.2) * rnd(), a = rnd() < 0.72 ? P * (0.05 + 0.3 * rnd()) : P * (0.72 + 0.2 * rnd()), { q, p } = skin(s, a, 0.92), d = q.down.clone().multiplyScalar(0.62 + 0.4 * rnd()).addScaledVector(q.out, Math.cos(a) > 0 ? 0.55 + 0.5 * rnd() : -0.12).add(new V(0, -0.18, 0.1 + 0.22 * rnd())).normalize();
    lay(p, d, new V(0, 0, 1), 0.84 + 0.42 * rnd(), 0.95 + 0.45 * rnd(), s);
  }
  const hang = [[0.06, 0.2, -0.02], [0.1, 0.33, 0.01], [0.17, 0.17, -0.035], [0.03, 0.13, 0.03], [0.14, 0.24, -0.012], [LEN - 0.05, 0.15, 0], [LEN - 0.1, 0.27, -0.02], [LEN - 0.16, 0.13, 0.03], [LEN - 0.07, 0.2, 0.012], [LL + 0.1, 0.15, -0.045], [LL + 0.42, 0.12, -0.035], [LL + ARC - 0.36, 0.16, -0.03], [LL + ARC - 0.06, 0.11, -0.05], [LL - 0.42, 0.13, 0.055], [LEN - 0.52, 0.14, 0.05]];
  for (const [s0, L, dx] of hang) {
    const q = at(s0), o = q.p.clone().addScaledVector(q.out, dx).add(new V(0, -0.01, 0.045));
    let nx = 0.05 + 0.05 * rnd();
    for (let s = 0; s < L; s += 85e-4) {
      const p = new V(o.x + 9e-3 * Math.sin(s * 34 + s0 * 9) + (rnd() - 0.5) * 0.02 * (1 - s / L * 0.7), o.y - s, o.z - 0.018 * s / L + 6e-3 * Math.sin(s * 21));
      lay(p, new V((rnd() - 0.5) * 0.8, -1, 0.05 + 0.35 * rnd()).normalize(), new V(0, 0, 1), (0.62 + 0.22 * rnd()) * (1 - 0.3 * s / L), 0.8 + 0.4 * rnd(), s0);
      if (s > 0.05 && s > nx && s < L * 0.74) {
        nx = s + 0.055 + 0.04 * rnd();
        lights.push([p.x + (rnd() - 0.5) * 0.02, p.y, p.z + 0.012, 0.2 + 0.45 * rnd()]);
      }
    }
  }
  for (let s = 0.08; s < LEN - 0.06; s += 0.026 + 0.062 * rnd() * rnd() + 0.012 * rnd()) {
    const a = P * (0.16 + 0.7 * rnd()), { p } = skin(s, a, 0.8 + 0.18 * rnd());
    lights.push([p.x, p.y, p.z + 4e-3, rnd()]);
  }
  const hot = (p, k) => {
    let q = 0;
    for (const l of lights) {
      const d = (l[0] - p.x) ** 2 + (l[1] - p.y) ** 2 + (l[2] - p.z) ** 2;
      if (d < 0.012) q += (0.5 + l[3]) * Math.exp(-d / k);
    }
    return q;
  };
  const side = (p) => 0.22 * Math.exp(-(((p.x + 2.15) / 0.55) ** 2)) * Math.exp(-(((p.y - 1.25) / 0.55) ** 2));
  const level = { value: 1 }, dim = { value: 1 }, { needle, lit, cone, pts } = pineKit(g, level, { face: 1, fire: ".06", dim });
  const pine = new T.InstancedMesh(sprig(rnd), needle, mats.length);
  mats.forEach((q, i) => {
    pine.setMatrixAt(i, q);
    const [p, tone] = info[i];
    pine.setColorAt(i, col.setRGB(tone * 1.12, Math.min(1.8, hot(p, 9e-4)), 0.04 + side(p)));
  });
  pine.name = "door needles";
  g.add(pine);
  const put = (geo, mat, M, I, name) => {
    const o = new T.InstancedMesh(geo, mat, M.length);
    M.forEach((q, i) => {
      o.setMatrixAt(i, q);
      o.setColorAt(i, col.setRGB(I[i][0], I[i][1], 0));
    });
    o.name = name;
    g.add(o);
  };
  const bm = [], bi = [];
  for (let s = 0.16; s < LEN - 0.1; s += 0.1 + 0.24 * rnd()) {
    const n = 3 + Math.floor(rnd() * 2.99), a = P * (0.24 + 0.52 * rnd()), { q, p } = skin(s, a, 0.98), o = q.out.clone().multiplyScalar(Math.cos(a)).add(new V(0, 0, Math.sin(a))), u2 = q.down, w = new V().crossVectors(o, u2);
    for (let i = 0; i < n; i++) {
      const t = i * 2.4 + rnd(), e = i ? 0.0125 + 4e-3 * rnd() : 0;
      m.position.copy(p).addScaledVector(o, 8e-3 + 7e-3 * rnd()).addScaledVector(u2, Math.cos(t) * e).addScaledVector(w, Math.sin(t) * e);
      m.rotation.set(rnd() * 6, rnd() * 6, 0);
      m.scale.setScalar(86e-4 + 34e-4 * rnd());
      m.updateMatrix();
      bm.push(m.matrix.clone());
      bi.push([(0.62 + 0.42 * rnd()) * (i ? 1 : 0.8), Math.min(0.62, 0.6 * hot(m.position, 16e-4))]);
    }
  }
  put(new T.SphereGeometry(1, 16, 12), lit("浆果", ".55"), bm, bi, "door berries");
  const cm = [], ci = [];
  for (const [s, a, r] of [[0.34, 0.4, 0.4], [0.98, 0.62, 1.9], [LL + 0.3, 0.36, 2.6], [LL + ARC * 0.47, 0.44, 0.9], [LL + ARC * 0.535, 0.6, 2.3], [LL + ARC - 0.22, 0.55, 1.3], [LEN - 0.44, 0.42, 2.9]]) {
    const { q, p } = skin(s, P * a, 1);
    m.position.copy(p);
    m.position.z += 0.012;
    m.up.set(0, 0, 1);
    m.lookAt(p.clone().add(q.down).add(new V(0, -0.2, 0.25)));
    m.rotateX(-P / 2);
    m.rotateY(r);
    m.scale.setScalar(1.45 + 0.45 * rnd());
    m.updateMatrix();
    cm.push(m.matrix.clone());
    ci.push([1.2, Math.min(1.2, hot(p, 2e-3))]);
  }
  put(cone, lit("松果", ".03"), cm, ci, "door cones");
  const band = (z, off, wide, fn, mat) => {
    const N = 260, K = 10, ps = [], cs = [], ix = [];
    for (let i = 0; i <= N; i++) {
      const s = LEN * i / N, q2 = at(s);
      for (let k = 0; k <= K; k++) {
        const e = k / K * 2 - 1, p = q2.p.clone().addScaledVector(q2.out, e * wide * (0.55 + 0.45 * fat(s))).add(off);
        p.z = z;
        ps.push(p.x, p.y, p.z);
        cs.push(...fn(s, e, p));
      }
    }
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) {
      const a = i * (K + 1) + k, b = a + K + 1;
      ix.push(a, b, a + 1, a + 1, b, b + 1);
    }
    const q = new T.BufferGeometry();
    q.setAttribute("position", new T.Float32BufferAttribute(ps, 3));
    q.setAttribute("color", new T.Float32BufferAttribute(cs, 4));
    q.setIndex(ix);
    const o = new T.Mesh(q, mat);
    o.renderOrder = 1;
    g.add(o);
    return o;
  };
  const dark = () => new T.MeshBasicMaterial({ color: 0, vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide });
  const soft = (s, e, k) => [0, 0, 0, k * Math.pow(1 - e * e, 1.6) * T.MathUtils.smoothstep(Math.min(s, LEN - s), -0.01, 0.12) * Math.min(1, 0.45 + 0.55 * fat(s))];
  band(Z + 25e-4, new V(0, -0.014, 0), 0.15, (s, e) => soft(s, e, 0.92), dark());
  band(-4.5535, new V(-0.022, -0.036, 0), 0.225, (s, e) => soft(s, e, 0.86), dark());
  const glowMat = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide });
  for (const z of [Z + 35e-4, -4.5525]) band(z, new V(0, 0, 0), 0.2, (s, e, p) => {
    let q = 0;
    for (const l of lights) {
      const d = (l[0] - p.x) ** 2 + (l[1] - p.y) ** 2 + (l[2] - p.z) ** 2 * 0.6;
      if (d < 0.05) q += (0.4 + l[3]) * Math.exp(-d / 45e-4);
    }
    const k = Math.min(0.3, 0.04 * q) * Math.pow(1 - e * e, 1.2);
    return [1, 0.47, 0.14, k];
  }, glowMat);
  const u = pts(lights, ".085", 3, level);
  g.traverse((o) => {
    o.raycast = () => {
    };
    o.frustumCulled = true;
  });
  scene.add(g);
  globalThis.__doorpine = { 枝: mats.length, 灯: lights.length, 果: bm.length, 三角: mats.length * pine.geometry.attributes.position.count / 3 };
  return { update(t) {
    const k = (room.value - 0.4) / 0.6;
    level.value = 0.8 + 0.2 * k;
    dim.value = 0.42 + 0.58 * k;
    glowMat.opacity = 0.8 + 0.2 * k;
    u.t.value = t;
  } };
}

import * as T from "three";
import { leftCharms, rightCharms } from "./charms.js?v=pub1224d";
import { warmLit } from "./style2.js?v=pub1224d";
import { mapOf } from "./mapfile.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp;
const WHITE = 16051684, PINK = 15121846, PALE = 15784402;
const SEAT = [0.2507, 0.2582, 0.2637, 0.2666, 0.266, 0.2606, 0.2494, 0.234, 0.2184, 0.2061, 0.1973, 0.191, 0.187, 0.1846, 0.1832, 0.1826, 0.1829, 0.1844, 0.1872, 0.1918, 0.1992, 0.2095, 0.2228, 0.2389, 0.2543, 0.264, 0.2664, 0.2635, 0.2579, 0.2508, 0.2431, 0.2366, 0.2327, 0.2321, 0.2347, 0.2401, 0.2478, 0.2567, 0.2639, 0.2677, 0.2681, 0.2647, 0.256, 0.2426, 0.2279, 0.2154, 0.2061, 0.1997, 0.1955, 0.1931, 0.1922, 0.1923, 0.1932, 0.1949, 0.1974, 0.2014, 0.2086, 0.2194, 0.2332, 0.2479, 0.2598, 0.2662, 0.2677, 0.2655, 0.2599, 0.2518, 0.2434, 0.2373, 0.2344, 0.2342, 0.237, 0.2429], SC = [1.847, -3.9025];
const rnd = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
const M = { linen: null };
const fabric = (o, warm = [1.13, 0.97, 0.8], gain = 1, floor = 0.05) => warmLit(new T.MeshStandardMaterial({ roughness: 0.95, side: T.DoubleSide, vertexColors: true, ...o }), warm, gain, floor);
const linen = (c, rep = 6, o = {}) => fabric({ color: c, bumpMap: mapOf("rough_linen_diff", { repeat: [rep, rep] }), bumpScale: 1.1, ...o });
const satin = (c, r = 0.42) => warmLit(new T.MeshStandardMaterial({ color: c, roughness: r, side: T.DoubleSide, vertexColors: true }), [1.12, 0.94, 0.82], 1.05, 0.05);
const gleam = (m) => {
  const was = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.customProgramCacheKey = () => key + "-软缎";
  m.onBeforeCompile = function(q, r) {
    was.call(this, q, r);
    q.fragmentShader = q.fragmentShader.replace("#include <tonemapping_fragment>", `{vec3 sN=inverseTransformDirection(normalize(normal),viewMatrix),sV=inverseTransformDirection(normalize(vViewPosition),viewMatrix),sR=reflect(-sV,sN);float a=max(dot(sR,normalize(vec3(.38,.86,-.34))),0.),b=max(dot(sN,normalize(vec3(.55,.70,.45))),0.);gl_FragColor.rgb*=mix(.50,1.06,smoothstep(.35,.98,b))+.42*pow(a,7.)+.30*pow(a,40.);}
#include <tonemapping_fragment>`);
  };
  return m;
};
function weave(nu, nv, f, loop = false) {
  const pos = [], uv = [], col = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [p, q, k = 1, c] = f(i / nu, j / nv);
    pos.push(...p);
    uv.push(...q);
    c ? col.push(...c.map((x) => x * k)) : col.push(k, k, k);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + nu + 1;
    ix.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  if (loop) {
    const n = g.attributes.normal, v = new V();
    for (let j = 0; j <= nv; j++) {
      const a = j * (nu + 1), b = a + nu;
      v.fromBufferAttribute(n, a).add(new V().fromBufferAttribute(n, b)).normalize();
      n.setXYZ(a, v.x, v.y, v.z);
      n.setXYZ(b, v.x, v.y, v.z);
    }
  }
  return g;
}
const mesh = (g, m, name) => {
  const o = new T.Mesh(g, m);
  o.name = name;
  o.raycast = () => {
  };
  return o;
};
function along(pts, closed = false) {
  const Q = closed ? [...pts, pts[0]] : pts, L = [0];
  for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const len = L.at(-1);
  return { len, at(u) {
    const s = u * len;
    let i = 1;
    while (i < Q.length - 1 && L[i] < s) i++;
    const t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1), a = Q[i - 1], b = Q[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [mix(a[0], b[0], t), mix(a[1], b[1], t), (b[0] - a[0]) / l, (b[1] - a[1]) / l];
  } };
}
function stool(scene, group, m, DX) {
  const g = m.geometry, p = g.attributes.position, ix = g.index, v = new V(), In = new Uint8Array(p.count);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
    In[i] = v.y > 0.3515 && v.y < 0.5 && Math.hypot(v.x - SC[0] - DX, v.z - SC[1]) < 0.292 ? 1 : 0;
  }
  const a = [], b = [];
  for (let t = 0; t < ix.count; t += 3) {
    const I = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)];
    (I.every((i) => In[i]) ? a : b).push(...I);
  }
  const rest = g.clone();
  rest.setIndex(b);
  m.geometry = rest;
  const seat = g.clone();
  seat.setIndex(a);
  const mt = m.material.clone();
  mt.color.setRGB(1.24, 1.3, 1.95);
  const o = mesh(seat, mt, "stool_seat");
  o.applyMatrix4(m.matrixWorld);
  group.add(o);
  const pts = SEAT.map((r, i) => [SC[0] + DX + Math.cos(i * P / 36) * (r + 2e-3), SC[1] + Math.sin(i * P / 36) * (r + 2e-3)]), e = along(pts, true), N = Math.round(e.len / 0.03);
  const frill = (u, q, drop, off, ph) => {
    const [x, z, tx, tz] = e.at(u), nx = tz, nz = -tx, a2 = u * N * 2 * P + ph + 0.7 * Math.sin(u * 2 * P * 7), w = Math.sin(a2), k = ss(q, 0, 0.35), out = off + (22e-4 + 3e-3 * q) * k * (1 + w) + 6e-3 * Math.sqrt(q), side = 32e-4 * k * Math.cos(a2);
    return [[x + nx * out + tx * side, 0.3625 - drop * q - 15e-4 * k * w, z + nz * out + tz * side], w];
  };
  const h = new T.Group();
  h.name = "stool_frill";
  h.add(mesh(weave(N * 10, 12, (u, q) => {
    const [o2, w] = frill(u, q, 0.052, 1e-3, 0);
    return [o2, [u * e.len * 2.4, q * 0.13], (0.66 + 0.34 * (0.5 + 0.5 * w)) * (1 - 0.12 * ss(q, 0, 0.12) * (1 - ss(q, 0.12, 0.3)))];
  }, true), linen(PINK, 5), "frill"));
  const hem = [];
  for (let i = 0; i <= N * 12; i++) hem.push(new V(...frill(i / (N * 12), 1, 0.052, 1e-3, 0)[0]));
  const hg = new T.TubeGeometry(new T.CatmullRomCurve3(hem.slice(0, -1), true), N * 14, 19e-4, 7, true);
  hg.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(hg.attributes.position.count * 3).fill(0.98), 3));
  h.add(mesh(hg, satin(PALE), "frill_hem"));
  const cord = [];
  for (let i = 0; i < 120; i++) {
    const [x, z, tx, tz] = e.at(i / 120);
    cord.push(new V(x + tz * 3e-3, 0.3632, z - tx * 3e-3));
  }
  const cg = new T.TubeGeometry(new T.CatmullRomCurve3(cord, true), 300, 32e-4, 8, true);
  cg.setAttribute("color", new T.Float32BufferAttribute(new Float32Array(cg.attributes.position.count * 3).fill(1), 3));
  h.add(mesh(cg, linen(PINK, 8), "frill_cord"));
  scene.add(h);
}
function bow(w, c, { tail = 0.9, droop = 0.16 } = {}) {
  const g = new T.Group(), mt = satin(c), band = w * 0.27;
  for (const s of [-1, 1]) {
    g.add(mesh(weave(44, 12, (u, q) => {
      const a = u * 2 * P, k = q - 0.5, open = Math.sin(a / 2) ** 0.8, x = s * w * 0.5 * (1 - Math.cos(a)) / 2 * 1.02, y = w * 0.125 * Math.sin(a) * (0.72 + 0.28 * Math.sin(a / 2)) - droop * w * 0.5 * (1 - Math.cos(a)) / 2 * 0.55, pinch = mix(0.3, 1, ss(Math.min(u, 1 - u), 0.01, 0.36)), fold = 0.013 * w * Math.cos(k * P * 5) * (1 - ss(Math.min(u, 1 - u), 0, 0.33));
      return [[x, y + fold * 0.6, k * band * pinch * 1 + w * 0.05 * open], [u, q], 0.7 + 0.3 * ss(Math.abs(Math.sin(a / 2)), 0.15, 0.75) - 0.1 * Math.cos(k * P * 5) * (1 - ss(Math.min(u, 1 - u), 0, 0.3))];
    }), mt, "loop"));
    g.children.at(-1).rotation.x = 0.95;
    g.add(mesh(weave(10, 30, (q, u) => {
      const k = q - 0.5, ww = band * mix(0.34, 0.92, ss(u, 0, 0.38)), cutv = u > 0 ? Math.abs(k) * w * 0.12 * ss(u, 0.8, 1) : 0, x = s * (w * 0.055 + w * 0.2 * Math.pow(u, 0.85)) + k * ww * 0.94, y = -u * w * tail + cutv * 1.4, z = 0.02 * w * Math.sin(u * 5.2 + s) + 0.028 * w * Math.cos(k * P * 3) * (1 - ss(u, 0, 0.5));
      return [[x, y, z + 0.012 * w], [q, u], 0.8 + 0.2 * Math.cos(u * 5.2 + s) * 0.5 + 0.08 * k];
    }), mt, "tail"));
  }
  const kn = new T.SphereGeometry(w * 0.075, 22, 16), kp = kn.attributes.position, kc = new Float32Array(kp.count * 3);
  for (let i = 0; i < kp.count; i++) {
    const x = kp.getX(i), y = kp.getY(i), a = Math.cos(x / w * 75);
    kp.setXYZ(i, x * 0.92, y * 1.08, kp.getZ(i) * 0.78 + w * 0.035 + w * 4e-3 * a);
    kc.fill(0.86 + 0.12 * a, i * 3, i * 3 + 3);
  }
  kn.setAttribute("color", new T.BufferAttribute(kc, 3));
  kn.computeVertexNormals();
  g.add(mesh(kn, mt, "knot"));
  return g;
}
function lining(inn, b, shade, seed) {
  const mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2, flat = (x, z) => seed === 19 ? ss(Math.max(Math.abs(x - mx) / 0.095, Math.abs(z - mz) / 0.068), 0.8, 2.1) : 0.45 + 0.55 * ss(Math.max(Math.abs(x - mx) / 0.1, Math.abs(z - mz) / 0.12), 0.5, 1);
  const r = rnd(seed), w = b.x1 - b.x0 - 4e-3, d = b.z1 - b.z0 - 4e-3, H = Math.min(0.034, (b.top - b.y) * 0.6), R = 0.012;
  const F = [], n = w > 0.4 ? 17 : 12;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.7 * r()) / n * 2 * P, ex = mx + Math.cos(t) * w * (0.3 + 0.12 * r()), ez = mz + Math.sin(t) * d * (0.28 + 0.12 * r()), a = Math.atan2(mz - ez, mx - ex) + (r() - 0.5) * 1.5, wd = 55e-4 + 75e-4 * r(), am = 34e-4 + 36e-4 * r();
    F.push([ex, ez, Math.cos(a), Math.sin(a), wd, 0.045 + 0.075 * r(), am, (r() - 0.5) * 9]);
    if (r() < 0.6) F.push([ex - Math.sin(a) * wd * 2.3, ez + Math.cos(a) * wd * 2.3, Math.cos(a + 0.16), Math.sin(a + 0.16), wd * 0.8, 0.035 + 0.05 * r(), am * 0.6, (r() - 0.5) * 9]);
  }
  const fold = (x, z) => {
    let h = 0;
    for (const [cx, cz, c, s, wd, ln, am, bend] of F) {
      const u = (x - cx) * c + (z - cz) * s, v = -(x - cx) * s + (z - cz) * c + bend * u * u;
      h += am * Math.exp(-((v / wd) ** 2) - (u / ln) ** 2);
    }
    return h;
  };
  const side = (t, L) => {
    const T0 = L / 2 + H, q = t * T0 * 2 - T0, a = Math.abs(q), e = L / 2 - R;
    if (a <= e) return [q, 0];
    const g = Math.min(a - e, R * P / 2) / R, m = e + Math.sin(g) * R, y = (1 - Math.cos(g)) * R + Math.max(0, a - e - R * P / 2);
    return [Math.sign(q) * m, y];
  };
  const mt = shade(gleam(satin(15785154, 0.36)), 0.42);
  inn.add(mesh(weave(w > 0.4 ? 260 : 160, 150, (u, v) => {
    const [px, ux] = side(u, w), [pz, uz] = side(v, d), x = mx + px, z = mz + pz, up = Math.max(ux, uz), f = fold(x, z), k = flat(x, z), wall = ss(up, 4e-3, 0.02), ruf = wall * (16e-4 + 16e-4 * Math.sin((ux > uz ? z : x) * 70 + seed) + 12e-4 * Math.sin((ux > uz ? z : x) * 131 + seed * 2));
    return [[x - (ux > uz ? Math.sign(px) * ruf : 0), b.y + 8e-4 + Math.max(0, f * k * (1 - wall) + 12e-4 * k) + up, z - (uz >= ux && uz > 0 ? Math.sign(pz) * ruf : 0)], [u * 3, v * 2], (0.7 + 0.3 * ss(Math.min(w / 2 - Math.abs(px), d / 2 - Math.abs(pz)), 0, 0.05) + 0.1 * wall) * (0.94 + 0.06 * ss(f, -1e-3, 4e-3))];
  }), mt, "lining"));
}
export function softCorner(scene, group, m, DX) {
  let shade = (x) => x;
  stool(scene, group, m, DX);
  const b = bow(0.135, PINK, { tail: 1 });
  b.name = "mirror_bow";
  b.position.set(1.892 + DX, 1.432, -4.416);
  b.rotation.z = -0.16;
  scene.add(b);
  const kit = (f) => (inn, box) => {
    lining(inn, box, shade, f);
    if (f === 19) {
      const o = new T.Group();
      o.name = "drawerM_slot";
      o.position.set((box.x0 + box.x1) / 2, box.y + 12e-4, (box.z0 + box.z1) / 2);
      inn.add(o);
    }
    if (f === 7) leftCharms(inn, box);
    if (f === 11) rightCharms(inn, box);
  };
  return { use(s) {
    shade = s;
  }, L: kit(7), R: kit(11), M: kit(19) };
}

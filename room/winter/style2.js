import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { mapOf } from "./mapfile.js?v=pub1224d";
import { softShadow } from "./newbits.js?v=pub1224d";
const V = T.Vector3, P = Math.PI;
const rand = (s) => () => (s = Math.imul(s ^ s >>> 15, s | 1), s ^= s + Math.imul(s ^ s >>> 7, s | 61), (s ^ s >>> 14) >>> 0) / 4294967296;
export function warmLit(mat, warm = [1.1, 0.95, 0.74], gain = 1, floor = 0) {
  const m = mat.clone(), prev = mat.onBeforeCompile, key = mat.customProgramCacheKey(), f = (x) => x.toFixed(4);
  m.customProgramCacheKey = () => key + "-暖" + warm + gain + floor;
  m.onBeforeCompile = function(s, r) {
    prev.call(this, s, r);
    s.fragmentShader = s.fragmentShader.replace("#include <tonemapping_fragment>", `{vec3 wK=vec3(.30,.50,.20);float lL=dot(gl_FragColor.rgb,wK)/max(dot(diffuseColor.rgb,wK),.004);
    gl_FragColor.rgb=diffuseColor.rgb*(min(lL,2.5)*${f(gain)}+${f(floor)})*vec3(${warm.map(f)});}
    #include <tonemapping_fragment>`);
  };
  return m;
}
function leather() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d"), r = rand(77);
  x.fillStyle = "#d2d2d2";
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5200; i++) {
    const k = r();
    x.fillStyle = k > 0.5 ? `rgba(255,250,240,${0.1 * r()})` : `rgba(30,18,10,${0.16 * r()})`;
    x.beginPath();
    x.ellipse(r() * 256, r() * 256, 0.6 + 2.2 * r(), 0.6 + 3 * r(), r() * 3, 0, 7);
    x.fill();
  }
  for (let i = 0; i < 26; i++) {
    x.fillStyle = `rgba(20,10,5,${0.05 + 0.07 * r()})`;
    x.beginPath();
    x.ellipse(r() * 256, r() * 256, 10 + 26 * r(), 14 + 30 * r(), r() * 3, 0, 7);
    x.fill();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function book(h, t, d, col, o) {
  const parts = [], C = new T.Color(), put = (g, hex, x, y, z, k = 1) => {
    g = g.index ? g.toNonIndexed() : g;
    g.translate(x, y, z);
    C.set(hex).multiplyScalar(k);
    const p = g.attributes.position, u = g.attributes.uv, n = p.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const X = p.getX(i), Y = p.getY(i), s = (0.55 + 0.45 * T.MathUtils.smoothstep(X, -0.05, 4e-3)) * (0.74 + 0.26 * T.MathUtils.smoothstep(Y, 0, 0.03)) * (1 - 0.18 * T.MathUtils.smoothstep(Y, h * 0.8, h));
      a.set([C.r * s, C.g * s, C.b * s], i * 3);
      u.setXY(i, (p.getZ(i) + X) * 6 + o.u, Y * 6 + o.u * 3.1);
    }
    g.setAttribute("color", new T.BufferAttribute(a, 3));
    parts.push(g);
  };
  const back = (r, y0, hh, hex, a0 = 0, a1 = P, k = 1) => {
    const g = new T.CylinderGeometry(r, r, hh, 16, 1, false, a0, a1);
    g.scale(0.42, 1, 1);
    put(g, hex, 0, y0 + hh / 2, 0, k);
  };
  for (const s of [-1, 1]) put(new T.BoxGeometry(d, h, 28e-4), col, -d / 2, h / 2, s * (t / 2 - 14e-4), 0.92);
  put(new T.BoxGeometry(d - 9e-3, h - 8e-3, t - 56e-4), 13350540, -d / 2 - 1e-3, h / 2, 0, 0.9);
  back(t / 2, 0, h, col);
  if (o.ribs) for (let i = 1; i <= 4; i++) {
    const y = h * (0.1 + 0.18 * i - (i > 3 ? 0 : 0));
    back(t / 2 + 14e-4, y, 4e-3, col, 0, P, 1.18);
    if (o.gilt) {
      back(t / 2 + 7e-4, y - 3e-3, 11e-4, 12160328, 0.1, P - 0.2);
      back(t / 2 + 7e-4, y + 59e-4, 11e-4, 12160328, 0.1, P - 0.2);
    }
  }
  else if (o.gilt) for (const y of [0.06, 0.085, 0.9, 0.925]) back(t / 2 + 6e-4, h * y, 13e-4, 12160328, 0.1, P - 0.2);
  if (o.tag) back(t / 2 + 9e-4, h * (o.ribs ? 0.68 : 0.66), h * 0.105, o.tag, 0.42, P - 0.84);
  return mergeGeometries(parts);
}
const BROWN = [4862242, 5914667, 3811356, 6703407], WINE = [5582892, 4531234, 6502963], GREEN = [3817524, 4540988, 3159339], CREAM = [12890510, 11771770];
const ROWS = [
  { y: 1.327, z: -2.672, list: [[BROWN, 0.236, 0.04], [WINE, 0.218, 0.03], [WINE, 0.218, 0.03], [WINE, 0.218, 0.03], [CREAM, 0.192, 0.022], [GREEN, 0.196, 0.024, 0.17], [BROWN, 0.204, 0.028, 0.17], [0, 0.034], [GREEN, 0.232, 0.044], [BROWN, 0.186, 0.021], [BROWN, 0.212, 0.034], [CREAM, 0.224, 0.026], [WINE, 0.19, 0.037], [BROWN, 0.2, 0.024, 0.13], [GREEN, 0.214, 0.03, 0.13], [0, 0.04], [BROWN, 0.228, 0.042], [GREEN, 0.206, 0.027], [WINE, 0.18, 0.02]] },
  { y: 1.033, z: -2.678, list: [[GREEN, 0.222, 0.031], [GREEN, 0.222, 0.031], [CREAM, 0.198, 0.025], [BROWN, 0.24, 0.046], [WINE, 0.206, 0.027], [BROWN, 0.19, 0.021, 0.15], [0, 0.03], ["lie", [WINE, 0.196, 0.036], [BROWN, 0.184, 0.028], [CREAM, 0.168, 0.022], [GREEN, 0.15, 0.026]], [0, 0.018], [BROWN, 0.23, 0.038], [WINE, 0.214, 0.029], [BROWN, 0.196, 0.023, 0.2], [GREEN, 0.204, 0.03, 0.2]] }
];
export function shelfBooks() {
  const r = rand(1222), parts = [], m = new T.Matrix4(), q = new T.Quaternion(), X = new V(1, 0, 0), one = new V(1, 1, 1), face = -4.188, g = new T.Group();
  g.name = "shelf_books";
  let n = 0;
  const opt = (set) => ({ u: r() * 5, ribs: set !== CREAM && r() > 0.35, gilt: r() > 0.25, tag: r() > 0.45 ? set === CREAM ? 6037540 : r() > 0.5 ? 12165750 : 2758416 : 0 }), pick = (s) => s[Math.floor(r() * s.length)];
  for (const row of ROWS) {
    let z = row.z, lean = 0, pt = 0, last = null, lc = 0;
    for (const it of row.list) {
      if (!it[0]) {
        z -= it[1];
        lean = 0;
        continue;
      }
      if (it[0] === "lie") {
        let y = row.y, w = 0;
        for (const [set2, h2, t2] of it.slice(1)) {
          const b2 = book(h2, t2, 0.165, pick(set2), opt(set2));
          b2.rotateX(P / 2);
          b2.translate(0, t2 / 2, -h2);
          m.compose(new V(face - 4e-3 - 0.012 * r(), y, z - 6e-3 * r()), q.setFromAxisAngle(new V(0, 1, 0), (r() - 0.5) * 0.05), one);
          b2.applyMatrix4(m);
          parts.push(b2);
          y += t2 + 8e-4;
          w = Math.max(w, h2);
          n++;
        }
        z -= w + 6e-3;
        lean = 0;
        continue;
      }
      const [set, h, t, a = 0] = it, twin = last && last[0] === set && last[1] === h, c = twin ? lc : pick(set), o2 = twin ? last.o : opt(set);
      it.o = o2;
      last = it;
      lc = c;
      const b = book(h, t, 0.15 + 0.03 * r(), c, o2);
      b.translate(0, 0, -t / 2);
      if (a && !lean) z -= h * Math.sin(a);
      m.compose(new V(face - 0.01 * r(), row.y, z), q.setFromAxisAngle(X, a), one);
      b.applyMatrix4(m);
      parts.push(b);
      n++;
      z -= a ? t / Math.cos(a) + 6e-4 : t + 9e-4;
      lean = a;
    }
    row.end = z;
    const s = softShadow(0.26, 0.86, 0.8);
    s.position.set(-4.28, row.y + 15e-4, -3.045);
    g.add(s);
  }
  const o = new T.Mesh(mergeGeometries(parts), warmLit(new T.MeshStandardMaterial({ vertexColors: true, map: leather(), roughness: 0.74 }), [1.14, 0.95, 0.75], 1.75, 0.14));
  o.name = "old books";
  g.add(o);
  g.traverse((x) => {
    x.raycast = () => {
    };
  });
  g.userData = { n, ends: ROWS.map((x) => +x.end.toFixed(3)) };
  return g;
}
export function heartCushion() {
  const N = 360, R = 44, K = 0.01385, H = 0.09, pos = [], uv = [], idx = [], pt = (a) => [16 * Math.sin(a) ** 3 * K, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * K], cy = -1.5 * K;
  const raw = Array.from({ length: 2001 }, (_, i) => pt(i / 2e3 * 2 * P)), acc = [0];
  for (let i = 1; i < raw.length; i++) acc.push(acc[i - 1] + Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]));
  const L = acc.at(-1), edge = [];
  let k = 0;
  for (let i = 0; i < N; i++) {
    const s = i / N * L;
    while (acc[k + 1] < s) k++;
    const f = (s - acc[k]) / (acc[k + 1] - acc[k]);
    edge.push([0, 1].map((j) => raw[k][j] * (1 - f) + raw[k + 1][j] * f));
  }
  const r = rand(9), ph = Array.from({ length: 6 }, () => r() * 6.28), fold = (a) => 0.55 * Math.sin(a * 31 + ph[0] + 1.3 * Math.sin(a * 3 + ph[1])) + 0.45 * Math.sin(a * 47 + ph[2] + 1.7 * Math.sin(a * 5 + ph[3]));
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) {
      const e = edge[i % N], t = j / R, a = i / N * 2 * P, tip = Math.exp(-((Math.min(i, N - i) / N) ** 2) * 900), low = Math.exp(-((i / N - 0.5) ** 2) * 700);
      const x = e[0] * t, y = cy + (e[1] - cy) * t, puff = Math.pow(1 - Math.pow(t, 2.5), 0.56);
      const w = T.MathUtils.smoothstep(t, 0.52, 0.93) * (1 - T.MathUtils.smoothstep(t, 0.975, 1)), fan = T.MathUtils.smoothstep(t, 0.25, 0.8) * (1 - T.MathUtils.smoothstep(t, 0.96, 1));
      const slack = 16e-4 * Math.sin(x * 38 + ph[4]) * Math.sin(y * 31 + ph[5]) * (1 - t);
      const z = H * puff * (1 - 0.16 * tip * t) + 28e-4 * fold(a) * w + 42e-4 * Math.cos(i * 0.52) * fan * (tip + low) + slack;
      pos.push(x, y, side * z);
      uv.push(x * 2.6 + 0.5, y * 2.6 + 0.5);
      if (j < R && i < N) {
        const p = base + j * (N + 1) + i, q = p + N + 1;
        side > 0 ? idx.push(p, p + 1, q, q, p + 1, q + 1) : idx.push(p, q, p + 1, q, q + 1, p + 1);
      }
    }
  }
  let g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  {
    const n = g.attributes.normal, sv = N + 1;
    for (const b of [0, (R + 1) * sv]) {
      for (let i = 0; i <= N; i++) n.setXYZ(b + i, 0, 0, b ? -1 : 1);
      for (let j = 0; j <= R; j++) {
        const p = b + j * sv, q = p + N, v = new V(n.getX(p) + n.getX(q), n.getY(p) + n.getY(q), n.getZ(p) + n.getZ(q)).normalize();
        n.setXYZ(p, ...v);
        n.setXYZ(q, ...v);
      }
    }
  }
  {
    const c = new Float32Array(pos.length);
    for (let s = 0; s < 2; s++) for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) {
      const t = j / R, o = (s * (R + 1) * (N + 1) + j * (N + 1) + i) * 3, f = fold(i / N * 2 * P), w = T.MathUtils.smoothstep(t, 0.5, 0.95), e = T.MathUtils.smoothstep(t, 0.9, 1), v = 1 - 0.16 * w * (0.5 - 0.5 * f) - 0.3 * e;
      c[o] = v;
      c[o + 1] = v * (1 - 0.03 * w);
      c[o + 2] = v * (1 - 0.07 * w);
    }
    g.setAttribute("color", new T.BufferAttribute(c, 3));
  }
  const nap = mapOf("velour_velvet_rough_2k", { repeat: [1.6, 1.6] });
  const cloth = warmLit(new T.MeshPhysicalMaterial({ color: 7346718, vertexColors: true, roughness: 0.95, bumpMap: nap, bumpScale: 1.4, sheen: 0.9, sheenRoughness: 0.42, sheenColor: 12869738, side: T.DoubleSide }), [1.13, 0.94, 0.84], 1, 0.06), out = new T.Group();
  out.name = "red heart";
  const p0 = cloth.onBeforeCompile;
  cloth.onBeforeCompile = function(s, q) {
    p0.call(this, s, q);
    s.uniforms.napT = { value: nap };
    s.fragmentShader = "uniform sampler2D napT;\n" + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n{float nA=texture2D(napT,vBumpMapUv).g,nB=texture2D(napT,vBumpMapUv*3.1+.4).g,nM=textureLod(napT,vBumpMapUv,9.).g;diffuseColor.rgb*=clamp(1.+(nA-nM)*1.1+(nB-nM)*.7,.72,1.22);}").replace("#include <colorspace_fragment>", `{vec3 hN=inverseTransformDirection(normalize(normal),viewMatrix);float hK=max(dot(hN,normalize(vec3(-.30,.62,.72))),0.),hR=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.2);
    gl_FragColor.rgb*=.30+.92*hK*hK+.55*hR;gl_FragColor.rgb+=gl_FragColor.rgb*vec3(.55,.75,.75)*hR;}   
    #include <colorspace_fragment>`);
  };
  out.add(new T.Mesh(g, cloth));
  const ring = new T.CatmullRomCurve3(edge.filter((_, i) => i % 3 === 0).map(([x, y]) => new V(x * 1.006, cy + (y - cy) * 1.006, 0)), true), pipe = new T.Mesh(new T.TubeGeometry(ring, 420, 5e-3, 10, true), warmLit(new T.MeshStandardMaterial({ color: 6560031, roughness: 0.8 }), [1.13, 0.94, 0.84], 1, 0.06));
  out.add(pipe);
  out.traverse((o) => {
    o.raycast = () => {
    };
  });
  return out;
}
export function lateFix(scene, onCat) {
  const box = new T.Box3(new V(-4.36, 0.98, -3.4), new V(-4, 1.62, -2.62)), nook = new T.Box3(new V(-4.4, 0.1, -3.5), new V(-3.8, 0.46, -2.92)), b = new T.Box3();
  let hid = 0, cat = false, t = 0;
  return (dt) => {
    if (hid >= 14 && cat || (t += dt) < 0.25) return;
    t = 0;
    scene.updateMatrixWorld();
    scene.traverse((o) => {
      if (!o.isMesh || o.userData.styled) return;
      if (hid < 14 && /^立方体\d*$/.test(o.name) && box.containsBox(b.setFromObject(o))) {
        o.visible = false;
        o.userData.styled = 1;
        hid++;
      } else if (!cat && /^model_node/.test(o.name) && nook.containsBox(b.setFromObject(o))) {
        o.material = warmLit(o.material, [1.16, 0.95, 0.7], 1, 0.05);
        o.userData.styled = 1;
        cat = true;
        onCat?.(o);
      }
    });
  };
}

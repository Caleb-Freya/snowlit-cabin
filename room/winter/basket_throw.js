import * as T from "three";
import { knitMat, fringe } from "./throw.js?v=pub1224d";
import { room } from "./framewall.js?v=pub1224d";
import { GRID, SIZE, ORIGIN, DATA, AO } from "./basket_drape.js?v=pub1224d";
const V = T.Vector3, raw = (b) => {
  const t = atob(b), a = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
  return a;
};
const C = [-0.5295, -0.6701];
export function noOldThrow(m) {
  const p = m.onBeforeCompile;
  m.onBeforeCompile = function(s, r) {
    p.call(this, s, r);
    s.vertexShader = "varying vec3 bW;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nbW=(modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader = "varying vec3 bW;\n" + s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
    {vec2 d=bW.xz-vec2(${C});float r=length(d),h=bW.y,wall=mix(.186,.232,smoothstep(.0,.20,h));float red=diffuseColor.r/max(diffuseColor.g,.002);
     if(red>7.5&&(d.x>.06||r<.20)||r<.172&&h>.22&&h<.40||r>wall&&h<.335&&d.x>.10)discard;}`);
  };
  const k = m.customProgramCacheKey?.() || "";
  m.customProgramCacheKey = () => k + "-剪旧毯";
}
export function backWicker(o) {
  o.updateWorldMatrix(true, false);
  const W = o.matrixWorld, R = new T.Matrix4().makeTranslation(C[0], 0, C[1]).multiply(new T.Matrix4().makeRotationY(Math.PI)).multiply(new T.Matrix4().makeScale(0.988, 1, 0.988)).multiply(new T.Matrix4().makeTranslation(-C[0], 0, -C[1])).multiply(W);
  const p = o.geometry.attributes.position, n = p.count, ok = new Uint8Array(n), v = new V(), I = o.geometry.index.array, out = [];
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(R);
    const x = v.x - C[0], z = v.z - C[1];
    ok[i] = x > 0.02 && v.y < 0.352 && Math.hypot(x, z) > 0.1 && Math.abs(Math.atan2(z, x)) < 1.25 ? 1 : 0;
  }
  for (let i = 0; i < I.length; i += 3) if (ok[I[i]] && ok[I[i + 1]] && ok[I[i + 2]]) out.push(I[i], I[i + 1], I[i + 2]);
  const g = new T.BufferGeometry();
  for (const k in o.geometry.attributes) g.setAttribute(k, o.geometry.attributes[k]);
  g.setIndex(out);
  const m = new T.Mesh(g, o.material.clone());
  m.name = "basket back";
  m.matrixAutoUpdate = false;
  m.matrix.copy(o.parent.matrixWorld).invert().multiply(R);
  m.raycast = () => {
  };
  o.parent.add(m);
  return m;
}
export function basketThrow(scene) {
  const [A, B] = [GRID[1], GRID[0]], I = new Int16Array(raw(DATA).buffer), ao = raw(AO), P = [], g = new T.Group();
  g.name = "basket_throw";
  let seed = 77;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let k = 0; k < I.length; k += 3) P.push(new V(I[k] / 6e4 + ORIGIN[0], I[k + 1] / 6e4 + ORIGIN[1], I[k + 2] / 6e4 + ORIGIN[2]));
  const shade = (n) => {
    const k = ao[n] / 100;
    return 0.09 + 1.02 * Math.pow(k, 1.9);
  }, pos = [], uv = [], col = [], idx = [];
  P.forEach((p, n) => {
    const i = n % A, j = n / A | 0, k = shade(n);
    pos.push(p.x, p.y, p.z);
    uv.push(i / (A - 1) * SIZE[1] / 0.2 + 0.13, j / (B - 1) * SIZE[0] / 0.2);
    col.push(k, k * (0.86 + 0.14 * k), k * (0.82 + 0.18 * k));
  });
  for (let j = 0; j < B - 1; j++) for (let i = 0; i < A - 1; i++) {
    const a = j * A + i, b = a + A;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const q = new T.BufferGeometry();
  q.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  q.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  q.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  q.setIndex(idx);
  q.computeVertexNormals();
  {
    const n = q.attributes.normal, mid = (B * 0.35 | 0) * A + (A >> 1);
    if (n.getY(mid) < 0) {
      for (let k = 0; k < idx.length; k += 3) [idx[k + 1], idx[k + 2]] = [idx[k + 2], idx[k + 1]];
      q.setIndex(idx);
      q.computeVertexNormals();
    }
  }
  {
    const n = q.attributes.normal, c = q.attributes.color, L = new V(0.42, 0.8, 0.42).normalize(), v = new V();
    for (let k = 0; k < c.count; k++) {
      const w = 0.5 + 0.66 * Math.pow(Math.max(0, v.fromBufferAttribute(n, k).dot(L) * 0.6 + 0.4), 1.6);
      c.setXYZ(k, c.getX(k) * w, c.getY(k) * w, c.getZ(k) * w);
    }
  }
  const wool = knitMat({ color: 6951962, warm: [1.17, 0.95, 0.73], gain: 1.18, floor: 0.06, dark: [0.42, 0.3, 0.28], puff: 85e-4 });
  const wine = (b) => {
    const m = wool(b), p = m.onBeforeCompile, k = m.customProgramCacheKey();
    m.customProgramCacheKey = () => k + "-酒红";
    m.onBeforeCompile = function(s, r) {
      p.call(this, s, r);
      s.uniforms.roomK = room;
      s.fragmentShader = "uniform float roomK;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", "gl_FragColor.rgb*=mix(.50,1.,(roomK-.4)/.6);\n#include <tonemapping_fragment>");
    };
    return m;
  };
  const cloth = new T.Mesh(q, wine(true));
  cloth.name = "basket knit";
  g.add(cloth);
  const X = fringe(), at = (i, j) => P[Math.max(0, Math.min(B - 1, j)) * A + Math.max(0, Math.min(A - 1, i))];
  for (const i of [0, A - 1]) {
    const L = [];
    for (let j = B * 0.5 | 0; j < B; j += 2) L.push(at(i, j).clone());
    X.strand2(L, 62e-4, 0.62, 110);
  }
  {
    const L = [];
    for (let i = 0; i < A; i += 2) L.push(at(i, B - 1).clone());
    X.strand2(L, 58e-4, 0.66, 130);
  }
  const N = 30;
  for (let n = 0; n < N; n++) {
    const i = Math.round((n + 0.5) / N * (A - 1)), o = at(i, B - 1), d = o.clone().sub(at(i, B - 5)).normalize(), tone = 0.5 + 0.34 * ao[(B - 1) * A + i] / 100, L = 0.066 + 0.016 * rnd();
    X.knot(o, 48e-4, tone);
    for (let k = 0; k < 5; k++) {
      const l = L * (0.86 + 0.2 * rnd()), jx = (rnd() - 0.5) * 0.012, jz = (rnd() - 0.5) * 0.012, Q = [o.clone()];
      for (const t of [0.2, 0.55, 1]) {
        const p = o.clone().addScaledVector(d, l * t * 0.35);
        p.y -= l * t * 0.68;
        p.x += jx * t;
        p.z += jz * t;
        p.y = Math.max(p.y, 0.016);
        Q.push(p);
      }
      X.strand(Q, 18e-4, tone);
    }
  }
  g.add(new T.Mesh(X.done(), wine(false)));
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  scene.add(g);
  return g;
}

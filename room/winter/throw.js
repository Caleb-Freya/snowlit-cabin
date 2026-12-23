import * as T from "three";
import { warmLit } from "./style2.js?v=pub1224d";
const V = T.Vector3, P = Math.PI;
import { GRID, ORIGIN, DATA } from "./throw_drape.js?v=pub1224d";
let yarnMap;
const yarn = () => {
  if (!yarnMap) {
    yarnMap = new T.TextureLoader().load("./winter/maps/throw_knit.webp");
    yarnMap.wrapS = yarnMap.wrapT = T.RepeatWrapping;
    yarnMap.anisotropy = 8;
  }
  return yarnMap;
};
export function knitMat({ color, warm, gain, floor, dark, puff }) {
  const map = yarn(), v3 = (a) => "vec3(" + a.map((x) => x.toFixed(3)) + ")";
  return (bump) => {
    const m = warmLit(new T.MeshStandardMaterial({ color, vertexColors: true, roughness: 1, side: T.DoubleSide, ...bump ? { bumpMap: map, bumpScale: 9 } : {} }), warm, gain, floor), p = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => key + "-毛线" + !!bump + puff;
    m.onBeforeCompile = function(s, r) {
      p.call(this, s, r);
      if (bump) {
        s.uniforms.knit = { value: map };
        s.vertexShader = "uniform sampler2D knit;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
transformed+=objectNormal*(textureLod(knit,uv,2.5).r-.25)*${puff.toFixed(4)};`);
        s.fragmentShader = "uniform sampler2D knit;\n" + s.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
{float kA=texture2D(knit,vBumpMapUv).g;diffuseColor.rgb*=mix(${v3(dark)},vec3(1.08),smoothstep(.12,.72,kA));}`);
      }
      s.fragmentShader = s.fragmentShader.replace("#include <tonemapping_fragment>", "{float hz=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.6);gl_FragColor.rgb*=1.+.55*hz;}\n#include <tonemapping_fragment>");
    };
    return m;
  };
}
export function fringe() {
  const P0 = [], N0 = [], C0 = [];
  return {
    strand(pts, r, tone) {
      const t = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 12, r, 5).toNonIndexed(), p = t.attributes.position, n = t.attributes.normal, u = t.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        P0.push(p.getX(i), p.getY(i), p.getZ(i));
        N0.push(n.getX(i), n.getY(i), n.getZ(i));
        const k = tone * (0.8 + 0.2 * Math.sin((u.getX(i) * 13 + u.getY(i)) * 2 * P));
        C0.push(k, k * 0.97, k * 0.93);
      }
    },
    knot(o, r, tone) {
      const q = new T.SphereGeometry(r, 8, 6).toNonIndexed();
      q.scale(1, 1.25, 1);
      q.translate(o.x, o.y - 6e-3, o.z);
      P0.push(...q.attributes.position.array);
      N0.push(...q.attributes.normal.array);
      for (let k = 0; k < q.attributes.position.count; k++) C0.push(tone, tone * 0.97, tone * 0.93);
    },
    strand2(pts, r, tone, n) {
      const t = new T.TubeGeometry(new T.CatmullRomCurve3(pts), n, r, 7).toNonIndexed(), p = t.attributes.position, m = t.attributes.normal, u = t.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        P0.push(p.getX(i), p.getY(i), p.getZ(i));
        N0.push(m.getX(i), m.getY(i), m.getZ(i));
        const k = tone * (0.8 + 0.2 * Math.sin((u.getX(i) * 70 + u.getY(i)) * 2 * P));
        C0.push(k, k * 0.97, k * 0.93);
      }
    },
    done() {
      const f = new T.BufferGeometry();
      f.setAttribute("position", new T.Float32BufferAttribute(P0, 3));
      f.setAttribute("normal", new T.Float32BufferAttribute(N0, 3));
      f.setAttribute("color", new T.Float32BufferAttribute(C0, 3));
      return f;
    }
  };
}
const un = (b) => {
  const t = atob(b), a = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
  return new Int16Array(a.buffer);
};
export function tossedThrow(scene) {
  scene.traverse((o) => {
    if (o.isMesh && o.material.userData?.label === "sofa:毛线毯") {
      o.visible = false;
      o.raycast = () => {
      };
    }
  });
  const blue = scene.getObjectByName("Alpaca • fine rib");
  if (blue) {
    const k = blue.parent.children, f = k[k.indexOf(blue) + 1];
    blue.visible = false;
    if (f?.isInstancedMesh) f.visible = false;
  }
  const [A, B, D] = GRID, I = un(DATA), K = [];
  for (let k = 0; k < I.length; k += 3) K.push(new V(I[k] / 3e4 + ORIGIN[0], I[k + 1] / 3e4 + ORIGIN[1], I[k + 2] / 3e4 + ORIGIN[2]));
  const near = (i, j) => K[Math.max(0, Math.min(B - 1, j)) * A + Math.max(0, Math.min(A - 1, i))];
  const soft = K.map((p, n) => {
    const i = n % A, j = n / A | 0, q2 = new V();
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const inside = i + a >= 0 && i + a < A && j + b >= 0 && j + b < B;
      q2.add(inside ? near(i + a, j + b) : p);
    }
    return p.clone().lerp(q2.multiplyScalar(0.25), 0.45);
  });
  soft.forEach((p, n) => K[n] = p);
  const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), row = (i, j, t) => {
    const p = [-1, 0, 1, 2].map((k) => near(i + k, j));
    return new V(cr(p[0].x, p[1].x, p[2].x, p[3].x, t), cr(p[0].y, p[1].y, p[2].y, p[3].y, t), cr(p[0].z, p[1].z, p[2].z, p[3].z, t));
  };
  const at = (x, y) => {
    const i = Math.min(A - 2, Math.floor(x)), j = Math.min(B - 2, Math.floor(y)), t = x - i, u = y - j, p = [-1, 0, 1, 2].map((k) => row(i, j + k, t));
    return new V(cr(p[0].x, p[1].x, p[2].x, p[3].x, u), cr(p[0].y, p[1].y, p[2].y, p[3].y, u), cr(p[0].z, p[1].z, p[2].z, p[3].z, u));
  };
  const F = 3, NA = (A - 1) * F, NB = (B - 1) * F, pos = [], uv = [], col = [], idx = [];
  const nrm = K.map((_, n) => {
    const i = n % A, j = n / A | 0;
    return near(i + 1, j).clone().sub(near(i - 1, j)).cross(near(i, j + 1).clone().sub(near(i, j - 1))).normalize();
  }), flip = nrm.reduce((a, n, k) => a + (K[k].y > 0.71 ? n.y : 0), 0) < 0 ? -1 : 1;
  const shadeK = K.map((p, n) => {
    const i = n % A, j = n / A | 0;
    let s = 0, c = 0;
    for (const r of [3, 6]) for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) {
      if (i + a < 0 || i + a >= A || j + b < 0 || j + b >= B) continue;
      s += near(i + a, j + b).clone().sub(p).dot(nrm[n]) * flip / r;
      c++;
    }
    const cave = c ? s / c : 0;
    return Math.max(0.36, Math.min(1.04, 0.9 - cave * 95)) * (p.y < 0.6 ? 0.84 + 0.16 * Math.max(0, (p.y - 0.3) / 0.3) : 1);
  });
  const sh = (x, y) => {
    const i = Math.min(A - 2, Math.floor(x)), j = Math.min(B - 2, Math.floor(y)), t = x - i, u = y - j, g2 = (a, b) => shadeK[b * A + a];
    return (g2(i, j) * (1 - t) + g2(i + 1, j) * t) * (1 - u) + (g2(i, j + 1) * (1 - t) + g2(i + 1, j + 1) * t) * u;
  };
  for (let j = 0; j <= NB; j++) for (let i = 0; i <= NA; i++) {
    const p = at(i / F, j / F), k = sh(i / F, j / F);
    pos.push(p.x, p.y, p.z);
    uv.push(i / F * D / 0.2, j / F * D / 0.2);
    col.push(k, k * (0.955 + 0.045 * k), k * (0.9 + 0.1 * k));
  }
  for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) {
    const a = j * (NA + 1) + i, b = a + NA + 1;
    flip > 0 ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const q = new T.BufferGeometry();
  q.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  q.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  q.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  q.setIndex(idx);
  q.computeVertexNormals();
  const g = new T.Group();
  g.name = "knit_throw";
  let seed = 31;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const cream = knitMat({ color: 15979444, warm: [1.17, 0.95, 0.73], gain: 1.18, floor: 0.06, dark: [0.46, 0.37, 0.28], puff: 85e-4 });
  const cloth = new T.Mesh(q, cream(true));
  cloth.name = "knit cloth";
  g.add(cloth);
  const X = fringe();
  for (const i of [0, A - 1]) {
    const L = [];
    for (let j = 0; j < B; j += 2) L.push(near(i, j).clone());
    X.strand2(L, 62e-4, 0.86, 150);
  }
  const rest = (p, x) => {
    if (x < -1.1 && p.z < -0.12) p.y = Math.max(p.y, 0.607 + 4e-3);
    const dx = p.x + 0.9855, dy = p.y - 0.5815, r = Math.hypot(dx, dy);
    if (r < 0.146 && p.z < -0.12) {
      p.x += dx / r * (0.146 - r);
      p.y += dy / r * (0.146 - r);
    }
    return p;
  };
  for (const j of [0, B - 1]) for (let n = 0; n < 30; n++) {
    const x = (n + 0.5) / 30 * (A - 1), o = at(x, j), b = at(x, j ? j - 1.5 : 1.5), d = o.clone().sub(b).normalize(), L = 0.074 + 0.022 * rnd(), tone = 0.62 + 0.32 * Math.min(1, sh(x, j));
    X.knot(o, 5e-3, tone);
    for (let k = 0; k < 5; k++) {
      const l = L * (0.86 + 0.18 * rnd()), jx = (rnd() - 0.5) * 0.013, jz = (rnd() - 0.5) * 0.013, P0 = [o.clone()];
      for (const t of [0.18, 0.5, 1]) {
        const g0 = 1 - Math.exp(-t * 3.2), p = o.clone().addScaledVector(d, l * t * (1 - g0 * 0.8));
        p.y -= l * t * g0 * 0.86;
        p.x += jx * t;
        p.z += jz * t;
        P0.push(rest(p, p.x));
      }
      X.strand(P0, 185e-5, tone);
    }
  }
  g.add(new T.Mesh(X.done(), cream(false)));
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  (scene.getObjectByName("sofa_turn") || scene).attach(g);
  return g;
}

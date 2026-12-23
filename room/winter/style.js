import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { STYLE } from "./styleconf.js?v=pub1224d";
import { softShadow, floorPool } from "./newbits.js?v=pub1224d";
import { mantelSet } from "./mantel.js?v=pub1224d";
import { tossedThrow } from "./throw.js?v=pub1224d";
import { catNook } from "./catnook.js?v=pub1224d";
import { mapOf } from "./mapfile.js?v=pub1224d";
import { bookcase } from "./bookcase.js?v=pub1224d";
import { deskPieces } from "./still.js?v=pub1224d";
import { shelfBooks, heartCushion, lateFix } from "./style2.js?v=pub1224d";
const V = T.Vector3, P = Math.PI;
function sofaDesk() {
  const { at, w: W, d: D, h: H } = STYLE.desk, parts = [];
  const add = (g2, x, y, z, turned) => {
    if (g2.index) g2 = g2.toNonIndexed();
    g2.computeVertexNormals();
    g2.translate(x, y, z);
    const p = g2.attributes.position, m = g2.attributes.normal, n = p.count, uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), ax = Math.abs(m.getX(i)), ay = Math.abs(m.getY(i)), az = Math.abs(m.getZ(i));
      if (turned) {
        uv[i * 2] = (X - x) * 1.5 + x * 3.1 + 0.3;
        uv[i * 2 + 1] = Y * 1.3 + z;
      } else if (ay > ax && ay > az) {
        uv[i * 2] = Z * 1.5 + 0.2;
        uv[i * 2 + 1] = X * 0.9;
      } else if (az > ax) {
        uv[i * 2] = Y * 1.5 + 0.55;
        uv[i * 2 + 1] = X * 0.9;
      } else {
        uv[i * 2] = Y * 1.5;
        uv[i * 2 + 1] = Z * 0.9;
      }
    }
    g2.setAttribute("uv", new T.BufferAttribute(uv, 2));
    for (const k2 of Object.keys(g2.attributes)) if (!["position", "normal", "uv"].includes(k2)) g2.deleteAttribute(k2);
    parts.push(g2);
  };
  add(new RoundedBoxGeometry(W, 0.02, D, 3, 7e-3), 0, H - 0.01, 0);
  add(new RoundedBoxGeometry(W - 0.03, 7e-3, D - 0.03, 2, 3e-3), 0, H - 0.0235, 0);
  const lx = W / 2 - 0.05, lz = D / 2 - 0.04;
  for (const z of [-lz, lz]) add(new T.BoxGeometry(2 * lx, 0.046, 0.014), 0, H - 0.05, z);
  for (const x of [-lx, lx]) add(new T.BoxGeometry(0.014, 0.046, 2 * lz), x, H - 0.05, 0);
  const k = H - 0.027, pr = [[0, 85e-4], [4e-3, 0.0105], [0.022, 0.0115], [0.034, 95e-4], [0.04, 0.0135], [0.047, 0.0135], [0.053, 95e-4], [0.075, 0.0115], [0.18, 0.0145], [0.3, 0.017], [0.385, 0.0178], [0.41, 0.015], [0.418, 0.0112], [0.426, 0.0168], [0.436, 0.0168], [0.443, 0.0118], [0.462, 0.0165], [0.476, 0.0165], [0.486, 0.0125]];
  for (const x of [-lx, lx]) for (const z of [-lz, lz]) {
    add(new T.LatheGeometry(pr.map(([y, r]) => new T.Vector2(r * 1.18, y * (k - 0.066) / 0.486)), 28), x, 0, z, true);
    add(new RoundedBoxGeometry(0.041, 0.068, 0.041, 2, 3e-3), x, k - 0.034, z);
  }
  const g = new T.Group();
  g.name = "sofa_desk";
  const map = mapOf("style_walnut", { srgb: true });
  const wood = new T.MeshStandardMaterial({ map, color: 16761494, roughness: 0.42 }), o = new T.Mesh(mergeGeometries(parts), wood);
  o.raycast = () => {
  };
  g.add(o);
  g.position.set(at[0], 0, at[1]);
  return { g, wood };
}
function deskLamp() {
  const g = new T.Group(), brass = new T.MeshStandardMaterial({ color: 11106623, roughness: 0.36, metalness: 0.6 });
  const pr = [[0, 0], [0, 0.058], [5e-3, 0.06], [0.011, 0.057], [0.016, 0.043], [0.022, 0.026], [0.03, 0.016], [0.04, 0.0125], [0.05, 0.0185], [0.056, 0.0185], [0.062, 0.0125], [0.078, 0.0165], [0.104, 0.0225], [0.128, 0.021], [0.15, 0.0145], [0.166, 0.0105], [0.172, 0.0155], [0.178, 0.0155], [0.184, 95e-4], [0.215, 75e-4], [0.262, 65e-4]].map(([y, r]) => new T.Vector2(r, y));
  const base = new T.Mesh(new T.LatheGeometry(pr, 40), brass);
  g.add(base);
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const x = c.getContext("2d"), gr = x.createLinearGradient(0, 0, 0, 128);
  for (const [s, k] of [[0, "#b9793a"], [0.22, "#f0bd78"], [0.52, "#ffe2ae"], [0.8, "#f3bf7c"], [1, "#c48446"]]) gr.addColorStop(s, k);
  x.fillStyle = gr;
  x.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 256; i += 2) {
    x.fillStyle = `rgba(90,50,20,${0.03 + 0.07 * Math.random()})`;
    x.fillRect(i, 0, 1, 128);
  }
  for (let i = 0; i < 128; i += 2) {
    x.fillStyle = `rgba(90,50,20,${0.03 + 0.07 * Math.random()})`;
    x.fillRect(0, i, 256, 1);
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = T.RepeatWrapping;
  t.repeat.set(3, 1);
  const shade = new T.Mesh(new T.CylinderGeometry(0.066, 0.128, 0.15, 64, 8, true), new T.MeshBasicMaterial({ map: t, side: T.DoubleSide, color: 16777215 }));
  shade.position.y = 0.3;
  g.add(shade);
  const trim = new T.MeshBasicMaterial({ color: 8014370 });
  for (const [y, r] of [[0.375, 0.0665], [0.225, 0.1285]]) {
    const o = new T.Mesh(new T.TorusGeometry(r, 22e-4, 6, 64), trim);
    o.rotation.x = P / 2;
    o.position.y = y;
    g.add(o);
  }
  const fin = new T.Mesh(new T.SphereGeometry(8e-3, 12, 10), brass);
  fin.position.y = 0.392;
  g.add(fin);
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  return { g, shade: shade.material, trim };
}
function books() {
  const g = new T.Group(), paper = new T.MeshStandardMaterial({ color: 14272160, roughness: 0.95 }), gilt = new T.MeshStandardMaterial({ color: 11831882, roughness: 0.4, metalness: 0.5 });
  let y = 0;
  for (const [w, d, h, col, a, dx] of [[0.215, 0.15, 0.034, 5972518, 0.05, 0], [0.198, 0.14, 0.028, 3359023, -0.1, 4e-3], [0.17, 0.122, 0.024, 6964524, 0.16, -6e-3]]) {
    const b = new T.Group(), lea = new T.MeshStandardMaterial({ color: col, roughness: 0.72 });
    for (const k of [0, 1]) {
      const o = new T.Mesh(new RoundedBoxGeometry(w, 32e-4, d, 2, 14e-4), lea);
      o.position.y = k ? h - 16e-4 : 16e-4;
      b.add(o);
    }
    const pg = new T.Mesh(new T.BoxGeometry(w - 0.01, h - 6e-3, d - 0.01), paper);
    pg.position.set(0, h / 2, -2e-3);
    b.add(pg);
    const sp = new T.Mesh(new T.CylinderGeometry(h / 2, h / 2, w, 18, 1, false, 0, P), lea);
    sp.rotation.set(0, 0, P / 2);
    sp.scale.z = 0.45;
    sp.position.set(0, h / 2, -d / 2 + 2e-3);
    sp.rotation.y = P / 2;
    sp.rotation.order = "YXZ";
    const spine = new T.Mesh(new RoundedBoxGeometry(w, h, 0.01, 3, 45e-4), lea);
    spine.position.set(0, h / 2, -d / 2);
    b.add(spine);
    for (const u of [-0.38, -0.3, 0.3, 0.38]) {
      const o = new T.Mesh(new T.BoxGeometry(3e-3, h * 0.94, 0.0112), gilt);
      o.position.set(u * w, h / 2, -d / 2);
      b.add(o);
    }
    b.position.set(dx, y, 0);
    b.rotation.y = a;
    g.add(b);
    y += h;
  }
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  return g;
}
export function sprig(rnd) {
  const v = [], c = [], X = new V(), Y = new V(), Z = new V(0, 0, 1);
  const tri = (a, b, d, k0, k1) => {
    v.push(...a, ...b, ...d);
    c.push(k0, k0, k0, k0, k0, k0, k1, k1, k1);
  };
  const twig = (o2, d, len, n, base) => {
    X.crossVectors(d, Math.abs(d.y) > 0.9 ? new V(1, 0, 0) : new V(0, 1, 0)).normalize();
    Y.crossVectors(d, X).normalize();
    const x = X.clone(), y = Y.clone(), e = o2.clone().addScaledVector(d, len);
    for (const s of [x, y]) {
      const w = 14e-4;
      tri(o2.clone().addScaledVector(s, w).toArray(), o2.clone().addScaledVector(s, -w).toArray(), e.toArray(), -0.5, -0.5);
    }
    for (let i = 0; i < n; i++) {
      const f = (i + 0.4 * rnd()) / n, a = i * 2.4 + rnd() * 0.6, p = o2.clone().addScaledVector(d, len * f), r = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a));
      const L = (0.0175 + 85e-4 * rnd()) * (1 - 0.35 * f), q = r.clone().multiplyScalar(0.8).addScaledVector(d, 0.72).normalize(), t = p.clone().addScaledVector(q, L), s = new V().crossVectors(q, r).normalize().multiplyScalar(135e-5);
      const k = base + 0.3 * f + 0.35 * rnd() * rnd();
      tri(p.clone().add(s).toArray(), p.clone().sub(s).toArray(), t.toArray(), k * 0.55, k);
    }
  };
  const o = new V();
  twig(o, Z.clone(), 0.125, 40, 0.5);
  for (const [f, sx, sy] of [[0.18, 1, 0.15], [0.34, -1, -0.1], [0.52, 1, -0.2], [0.62, -1, 0.2]]) {
    const d = new V(sx * 0.52, sy * 0.8, 0.86).normalize();
    twig(new V(0, 0, 0.125 * f), d, 0.066 * (1.15 - 0.65 * f), 18, 0.45);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(v, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  return g;
}
function beamPine() {
  const g = new T.Group();
  g.name = "beam_pine";
  let seed = 2212;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const HALF = 0.1215, BOT = 3.32, TOP = 3.6, side = TOP - BOT, U = 2 * side + 2 * HALF;
  const skin = (bx, u, out) => u < side ? [bx - HALF - out, TOP - u] : u < side + 2 * HALF ? [bx - HALF + (u - side), BOT - out] : [bx + HALF + out, BOT + (u - side - 2 * HALF)];
  const norm = (u) => {
    const w = 0.05, a = T.MathUtils.smoothstep(u, side - w, side + w), b = T.MathUtils.smoothstep(u, side + 2 * HALF - w, side + 2 * HALF + w);
    return new V(-(1 - a) + b, -(a - b), 0).normalize();
  };
  const mats = [], cols = [], lights = [], sh = { p: [], u: [], i: [] }, gl = { p: [], u: [], i: [] }, m = new T.Object3D(), col = new T.Color();
  for (const [bx, knots] of [[-3.7, [[3.4, 0.36], [2.75, 0.55], [1.95, 0.86], [1.35, 0.93], [0.55, 0.62], [-0.15, 0.3]]], [-2.1, [[3.02, 0.3], [2.45, 0.5], [1.7, 0.8], [1.05, 0.95], [0.35, 0.72], [-0.55, 0.34], [-1.05, 0.1]]], [-0.5, [[3.42, 0.38], [2.8, 0.52], [2, 0.83], [1.4, 0.94], [0.6, 0.66], [-0.1, 0.28]]]]) {
    const flat = new T.CatmullRomCurve3(knots.map(([z, k]) => new V(U * k, 0, z)), false, "centripetal"), L = flat.getLength(), at = (s) => {
      const p = flat.getPointAt(T.MathUtils.clamp(s / L, 0, 1));
      p.x += 0.012 * Math.sin(s * 7.3 + bx) + 7e-3 * Math.sin(s * 17 + bx * 3);
      return p;
    };
    const pos = (s, out) => {
      const p = at(s), [x, y] = skin(bx, p.x, out);
      return new V(x, y, p.z);
    };
    const end = (s) => T.MathUtils.smoothstep(Math.min(s, L - s), -0.03, 0.42);
    for (let s = 0; s < L; s += 0.0118) {
      const e = end(s), p = at(s), n = norm(p.x), fl = rnd() < 0.86 ? 1 : -1;
      const t = pos(Math.min(L, s + 0.02), 0.02).sub(pos(Math.max(0, s - 0.02), 0.02)).normalize(), b = new V().crossVectors(n, t).normalize();
      const w = (rnd() + rnd() - 1) * 0.042 * (0.35 + 0.65 * e), stray = rnd() < 0.035 && e > 0.7, open = (rnd() - 0.5) * (stray ? 1.9 : 0.8), lift = stray ? 0.42 : 0.06 + 0.2 * rnd();
      const o = pos(s, 0.01 + 0.014 * rnd()).addScaledVector(b, w), d = t.clone().multiplyScalar(fl).addScaledVector(b, open + w * 9).addScaledVector(n, lift).normalize();
      m.position.copy(o);
      m.up.copy(n);
      m.lookAt(o.clone().add(d));
      m.rotateZ((rnd() - 0.5) * 0.9);
      m.scale.setScalar((stray ? 1.05 : 0.8 + 0.38 * rnd()) * (0.52 + 0.48 * e));
      m.updateMatrix();
      mats.push(m.matrix.clone());
      cols.push([o.clone().addScaledVector(d, 0.035), 0.62 + 0.62 * rnd()]);
    }
    for (let s = 0.05; s < L - 0.04; s += 0.04 + 0.04 * rnd()) {
      const p = at(s), n = norm(p.x), q = pos(s, 0.018 + 0.028 * rnd()), t = pos(s + 0.01, 0.02).sub(pos(s - 0.01, 0.02)).normalize(), b = new V().crossVectors(n, t).normalize();
      q.addScaledVector(b, (rnd() - 0.5) * 0.085 * end(s));
      lights.push([q.x, q.y, q.z, rnd()]);
    }
    for (const [bag, hw] of [[sh, 0.07], [gl, 0.15]]) {
      const nS = Math.round(L / (bag === gl ? 0.018 : 0.05)), nC = bag === gl ? 16 : 14, base = bag.p.length / 3;
      for (let i = 0; i <= nS; i++) {
        const s = L * i / nS, c = at(s);
        for (let j = 0; j <= nC; j++) {
          const u = T.MathUtils.clamp(c.x + (j / nC * 2 - 1) * hw, 4e-3, U - 4e-3), [x, y] = skin(bx, u, 25e-4);
          bag.p.push(x, y, c.z);
          if (bag === gl) {
            let q = 0;
            for (const l of lights) {
              if (l[3] < 0.45) continue;
              const d = (l[0] - x) ** 2 + (l[1] - y) ** 2 + (l[2] - c.z) ** 2;
              if (d < 0.03) q += (l[3] - 0.2) * Math.exp(-d / 3e-3);
            }
            (gl.q ||= []).push(Math.min(1.6, q));
          }
          bag.u.push(j / nC, end(s) * (0.72 + 0.28 * Math.sin(s * 9 + bx) * Math.sin(s * 23)));
        }
      }
      for (let i = 0; i < nS; i++) for (let j = 0; j < nC; j++) {
        const a = base + i * (nC + 1) + j, b = a + nC + 1;
        bag.i.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  const needle = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  needle.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <color_vertex>", `float kN=color.r;vec3 leaf=mix(vec3(.0066,.0062,.0012),vec3(.088,.074,.0125),clamp(kN*kN,0.,1.2));if(kN<0.)leaf=vec3(.050,.026,.012);
    vColor.rgb=leaf*instanceColor.r+vec3(1.,.52,.15)*instanceColor.g*(kN<0.?.02:.105*kN*kN);`);
  };
  const pine = new T.InstancedMesh(sprig(rnd), needle, mats.length), V3 = new V();
  mats.forEach((q, i) => {
    pine.setMatrixAt(i, q);
    const [p, tone] = cols[i];
    let sum = 0;
    for (const l of lights) {
      const d = V3.set(l[0], l[1], l[2]).distanceToSquared(p);
      if (d < 4e-3) sum += Math.exp(-d / 55e-5);
    }
    pine.setColorAt(i, col.setRGB(tone * (0.8 + 0.45 * Math.exp(-0.5 * Math.max(0, 3.2 - p.z))), Math.min(1.5, sum), 0));
  });
  pine.raycast = () => {
  };
  pine.name = "beam needles";
  pine.frustumCulled = false;
  g.add(pine);
  const strip = (bag, frag, blend, order) => {
    const q = new T.BufferGeometry();
    q.setAttribute("position", new T.Float32BufferAttribute(bag.p, 3));
    q.setAttribute("uv", new T.Float32BufferAttribute(bag.u, 2));
    q.setIndex(bag.i);
    if (bag.q) q.setAttribute("hot", new T.Float32BufferAttribute(bag.q, 1));
    const o = new T.Mesh(q, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: blend, uniforms: { level: { value: 1 } }, vertexShader: "attribute float hot;varying float h;varying vec2 q;void main(){h=hot;q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform float level;varying float h;varying vec2 q;void main(){float x=q.x*2.-1.;float edge=1.-smoothstep(.55,1.,abs(x));" + frag + "}" }));
    o.raycast = () => {
    };
    o.renderOrder = order;
    g.add(o);
    return o;
  };
  strip(sh, "gl_FragColor=vec4(.010,.006,.003,.62*exp(-2.2*x*x)*edge*q.y);", T.NormalBlending, 1);
  const warm = strip(gl, "gl_FragColor=vec4(vec3(.300,.088,.013)*h*edge*level,1.);", T.AdditiveBlending, 2);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(lights.flatMap((l) => l.slice(0, 3)), 3));
  geo.setAttribute("seed", new T.Float32BufferAttribute(lights.map((l) => l[3]), 1));
  const lm = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { level: { value: 1 }, px: { value: 1 } },
    vertexShader: "attribute float seed;uniform float px;varying float k,big;void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.z+=.004;gl_Position=projectionMatrix*q;k=.45+.80*seed;big=clamp(px*.074*projectionMatrix[1][1]/-q.z,7.,64.);gl_PointSize=big;}",
    fragmentShader: "uniform float level;varying float k,big;void main(){float r=length(gl_PointCoord-.5);float w=max(.042,.95/big);float core=1.-smoothstep(w,w*1.9,r);gl_FragColor=vec4((mix(vec3(1.,.42,.07),vec3(1.,.62,.22),core)*core*1.9+vec3(1.,.36,.05)*.62*exp(-11.*r)*(1.-smoothstep(.34,.5,r)))*k*level,1.);}"
  });
  const dots = new T.Points(geo, lm);
  dots.frustumCulled = false;
  dots.raycast = () => {
  };
  dots.name = "beam lights";
  dots.renderOrder = 3;
  const sz = new T.Vector2();
  dots.onBeforeRender = (r) => {
    lm.uniforms.px.value = (r.getRenderTarget()?.height || r.getDrawingBufferSize(sz).y) * 0.5;
  };
  g.add(dots);
  return { g, set(k) {
    lm.uniforms.level.value = 0.45 + 0.55 * k;
    warm.material.uniforms.level.value = 0.45 + 0.55 * k;
  }, info: { 枝: mats.length, 每枝三角: pine.geometry.attributes.position.count / 3, 灯: lights.length } };
}
const WALL = ["sc_b_bulb", "sc_f_bulb", "sc_l1_bulb", "sc_l2_bulb"], OFF = [...WALL, "t_lily_bulb"];
function fewerLights(scene, named) {
  scene.updateMatrixWorld(true);
  const spots = [], v = new V();
  for (const n of OFF) {
    const o = named[n];
    if (!o) continue;
    spots.push(o.getWorldPosition(new V()));
    o.visible = false;
    delete named[n];
  }
  scene.traverse((o) => {
    if (o.isSprite && spots.some((p) => p.distanceTo(o.getWorldPosition(v)) < 0.12)) o.visible = false;
  });
  for (const n of ["lily-13_bulb", "lily-25_bulb"]) {
    const o = named[n];
    if (!o) continue;
    const p = o.getWorldPosition(new V());
    o.scale.multiplyScalar(0.6);
    scene.traverse((q) => {
      if (q.isSprite && q.getWorldPosition(v).distanceTo(p) < 0.12) {
        q.scale.multiplyScalar(0.6);
        q.material = q.material.clone();
        q.material.opacity *= 0.4;
      }
    });
  }
  const wl = spots.slice(0, WALL.length);
  scene.getObjectByName("room_static")?.traverse((o) => {
    if (!o.isMesh || !/黄铜|乳白磨砂玻璃/.test(o.material.userData?.label || "")) return;
    const a = o.geometry.attributes.position, ix = o.geometry.index;
    if (!ix) return;
    const keep = [];
    for (let i = 0; i < ix.count; i += 3) {
      v.fromBufferAttribute(a, ix.getX(i)).applyMatrix4(o.matrixWorld);
      if (!wl.some((b) => Math.abs(v.x - b.x) < 0.3 && Math.abs(v.z - b.z) < 0.3 && Math.abs(v.y - b.y) < 0.38)) keep.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2));
    }
    if (keep.length < ix.count) o.geometry.setIndex(keep);
  });
  scene.traverse((o) => {
    if (o.isMesh && o.material.isShaderMaterial && o.material.uniforms?.amount?.value === 0.82 && o.geometry.isInstancedBufferGeometry) o.visible = false;
  });
  const j = scene.getObjectByName("Winter joinery");
  j?.traverse((o) => {
    if (o.isPoints) o.visible = false;
    if (o.isInstancedMesh && o.instanceColor) {
      const c = new T.Color();
      for (let i = 0; i < o.count; i++) {
        o.getColorAt(i, c);
        if (c.r > 1.5) {
          o.setColorAt(i, c.setRGB(0.16, 0.1, 0.05));
        }
      }
      o.instanceColor.needsUpdate = true;
    }
  });
  const at = ["lantern0_flame", "lantern1_flame", "lantern2_flame"].map((n) => {
    const o = named[n] || scene.getObjectByName(n);
    if (o) {
      o.getWorldPosition(v);
      const b = new T.Box3().setFromObject(o).getCenter(new V());
      o.visible = false;
      return b;
    }
  }).filter(Boolean);
  scene.getObjectByName("props_static")?.traverse((o) => {
    if (!o.isMesh || !/深木|黄铜|灯笼玻璃|蜡/.test(o.material.userData?.label || "")) return;
    const a = o.geometry.attributes.position, ix = o.geometry.index;
    if (!ix) return;
    const keep = [];
    for (let i = 0; i < ix.count; i += 3) {
      let hit = true;
      for (let k = 0; k < 3 && hit; k++) {
        v.fromBufferAttribute(a, ix.getX(i + k)).applyMatrix4(o.matrixWorld);
        hit = v.y < 0.6 && at.some((b) => Math.abs(v.x - b.x) < 0.17 && Math.abs(v.z - b.z) < 0.17);
      }
      if (!hit) keep.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2));
    }
    if (keep.length < ix.count) o.geometry.setIndex(keep);
  });
  scene.getObjectByName("props_static")?.traverse((o) => {
    if (!o.isMesh) return;
    const lb = o.material.userData?.label || "";
    if (/乳白磨砂玻璃/.test(lb)) {
      o.visible = false;
      return;
    }
    if (!/黄铜/.test(lb)) return;
    const c = new V(-3.36, 0, -0.62), a = o.geometry.attributes.position, ix = o.geometry.index, keep = [];
    for (let i = 0; i < ix.count; i += 3) {
      v.fromBufferAttribute(a, ix.getX(i)).applyMatrix4(o.matrixWorld);
      if (!(v.y > 0.603 && v.y < 1.3 && Math.abs(v.x - c.x) < 0.22 && Math.abs(v.z - c.z) < 0.22)) keep.push(ix.getX(i), ix.getX(i + 1), ix.getX(i + 2));
    }
    o.geometry.setIndex(keep);
  });
  scene.traverse((o) => {
    if (o.isPointLight && o.position.distanceTo(new V(-3.48, 1.21, -0.91)) < 0.35) o.visible = false;
  });
  const lan = scene.getObjectByName("lantern");
  if (lan) lan.visible = false;
  scene.getObjectByName("new_1222")?.traverse((o) => {
    if (o.isPointLight) o.userData.base = 0;
  });
}
function sealCeiling(scene) {
  const m = new T.MeshBasicMaterial({ color: 1838856, side: T.DoubleSide }), g = new T.Group();
  g.name = "ceiling seal";
  const X0 = -4.5, X1 = 5.14, Z0 = -4.74, Z1 = 3.6, e = 0.012, y = 3.62, h = 0.2, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2;
  const put = (w, d, x, yy, z, rx, ry) => {
    const o = new T.Mesh(new T.PlaneGeometry(w, d), m);
    o.position.set(x, yy, z);
    o.rotation.set(rx, ry, 0);
    o.raycast = () => {
    };
    g.add(o);
  };
  put(X1 - X0 + 0.4, h, cx, y - h / 2 + 0.02, Z1 + e, 0, 0);
  put(X1 - X0 + 0.4, h, cx, y - h / 2 + 0.02, Z0 - e, 0, 0);
  put(Z1 - Z0 + 0.4, h, X0 - e, y - h / 2 + 0.02, cz, 0, P / 2);
  put(Z1 - Z0 + 0.4, h, X1 + e, y - h / 2 + 0.02, cz, 0, P / 2);
  put(X1 - X0 + 0.4, Z1 - Z0 + 0.4, cx, y, cz, P / 2, 0);
  scene.add(g);
}
export function dressStyle(scene, light, { named }) {
  if (!STYLE.on) return () => {
  };
  const group = new T.Group();
  group.name = "style_1222";
  scene.add(group);
  fewerLights(scene, named);
  named.balloons_static?.traverse((o) => {
    o.visible = false;
    o.raycast = () => {
    };
  });
  const mat = scene.getObjectByName("Hall rug");
  if (mat) {
    const a = mat.geometry.attributes.color;
    for (let i = 0; i < a.count; i++) a.setXYZ(i, a.getX(i) * 0.62, a.getY(i) * 0.5, a.getZ(i) * 0.52);
    a.needsUpdate = true;
  }
  const welt = scene.getObjectByName("Cushion welt");
  if (welt) {
    welt.material = welt.material.clone();
    welt.material.color.set(8212548);
  }
  {
    const box = new T.Box3(new T.Vector3(-2.6, 0.6, -0.95), new T.Vector3(-1.2, 1, -0.6)), m4 = new T.Matrix4(), v = new T.Vector3(), rose = new T.Color(7357498);
    scene.traverse((o) => {
      if (!o.isInstancedMesh || o.parent.name !== "Winter joinery" || !o.instanceColor) return;
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m4);
        if (box.containsPoint(v.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld))) o.setColorAt(i, rose);
      }
      o.instanceColor.needsUpdate = true;
    });
  }
  tossedThrow(scene);
  sealCeiling(scene);
  const { g: desk } = sofaDesk(), { at, w, d, h } = STYLE.desk;
  group.add(desk);
  const lamp = deskLamp();
  lamp.g.position.set(at[0] + w * 0.36, h, at[1]);
  group.add(lamp.g);
  const bk = books();
  bk.position.set(at[0] - w * 0.27, h, at[1]);
  group.add(bk);
  deskPieces(group, [-2.04, h + 6e-4, at[1]], [at[0] - w * 0.27 - 4e-3, h + 0.0862, at[1]]);
  const tm = mapOf("style_walnut", { srgb: true, repeat: [0.7, 0.5] });
  const cap = new T.Mesh(new T.CylinderGeometry(0.2565, 0.2565, 24e-4, 72), new T.MeshStandardMaterial({ map: tm, color: 16758916, roughness: 0.4 }));
  cap.position.set(-3.34, 0.6012, -0.55);
  cap.raycast = () => {
  };
  cap.name = "round top";
  group.add(cap);
  const cs = softShadow(0.36, 0.36, 0.6);
  cs.position.set(-3.235, 0.6032, -0.5);
  group.add(cs);
  const bulb = new T.Object3D();
  bulb.name = "sc_desk0_bulb";
  bulb.position.set(at[0] + w * 0.36, h + 0.3, at[1]);
  group.add(bulb);
  named.sc_desk0_bulb = bulb;
  const s = softShadow(w * 1.35, d * 2.6, 0.72);
  s.position.set(at[0], 0.012, at[1]);
  group.add(s);
  const top = softShadow(0.24, 0.22, 0.55);
  top.position.set(at[0] + w * 0.36, h + 15e-4, at[1]);
  group.add(top);
  const top2 = softShadow(0.32, 0.25, 0.55);
  top2.position.set(at[0] - w * 0.27, h + 15e-4, at[1]);
  group.add(top2);
  const pool = floorPool(16752720, 1.5, 0.13);
  pool.position.set(at[0] + w * 0.36, 0.014, at[1] - 0.35);
  group.add(pool);
  const deskPool = floorPool(16757864, 0.85, 0.3);
  deskPool.scale.set(1, 0.34, 1);
  deskPool.position.set(at[0] + w * 0.36, h + 3e-3, at[1]);
  group.add(deskPool);
  const pl = new T.PointLight(16760952, 0.5, 1.6, 1.6);
  pl.position.set(at[0] + w * 0.36, h + 0.3, at[1] - 0.12);
  group.add(pl);
  light.adopt(group, { label: () => "sofa:软装", bake: "none" });
  let set = null, late = null;
  {
    const old = scene.getObjectByName("sofa_back002_3"), h2 = heartCushion();
    if (old) old.visible = false;
    h2.rotation.order = "YXZ";
    h2.position.set(-2.425, 0.752, -0.66);
    h2.rotation.set(-0.58, 0.14, 0.1);
    scene.add(h2);
  }
  const hearth = STYLE.mantel ? mantelSet(scene, named) : null;
  const pine = STYLE.beams ? beamPine() : null;
  if (pine) scene.add(pine.g);
  let k = 1, first = true;
  const shelf = (kit) => {
    if (STYLE.shelf && kit) globalThis.__shelfSet = set = bookcase(scene, kit);
    else scene.add(shelfBooks());
    late = lateFix(scene, STYLE.nook ? (o) => catNook(scene, o) : null);
    late(1);
    set?.update(1, 0, k);
  };
  const tick = (dt, t, off) => {
    late?.(dt);
    globalThis.__nook?.update(dt);
    if (first) {
      first = false;
      light.set("fire", 1.5);
    }
    k = T.MathUtils.damp(k, off ? 0 : 1, 3.2, dt);
    lamp.shade.color.setScalar(0.14 + 1.02 * k);
    pool.material.opacity = 0.13 * k;
    deskPool.material.opacity = 0.3 * k;
    pl.intensity = 0.5 * k;
    pine?.set(k);
    set?.update(dt, t, k);
    hearth?.update(dt, t, k);
  };
  tick.shelf = shelf;
  return tick;
}

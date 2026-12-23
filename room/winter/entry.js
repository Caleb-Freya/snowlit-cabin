import { cine } from "../light/amber.js?v=pub1224d";
import { ivory as switchFinish } from "./surfaces.js?v=pub1224d";
import { keepsake } from "./binding.js?v=pub1224d";
import { STYLE } from "./styleconf.js?v=pub1224d";
import { album, hallPieces, springFrame } from "./still.js?v=pub1224d";
import * as T from "three";
import { radialTex } from "./softmap.js?v=pub1224d";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { painting, motion } from "./spring.js?v=pub1224d";
export function entry(scene, maps, light, swingState, { newDesk = false } = {}) {
  const root = new T.Group();
  root.name = "Winter post";
  scene.add(root);
  const P = Math.PI, V = T.Vector3, batches = /* @__PURE__ */ new Map(), dim = { value: 1 }, cool = { value: 0 };
  const walnut = 7421223, edge = 5383702, gold = 14721624, red = 9970998, green = 2311737, ivory = 16770226;
  let seed = 301;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function put(g, color, x, y, z, type = "plain", rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed();
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const tint = new T.Color(color), a = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a.length; i += 3) tint.toArray(a, i);
    g.setAttribute("color", new T.BufferAttribute(a, 3));
    if (!batches.has(type)) batches.set(type, []);
    batches.get(type).push(g);
  }
  function box(x, y, z, w, h, d, color, type = "plain", round = 0, rz = 0, ry = 0) {
    put(round ? new RoundedBoxGeometry(w, h, d, 3, round) : new T.BoxGeometry(w, h, d), color, x, y, z, type, 0, ry, rz);
  }
  function ball(x, y, z, w, h, d, color, type = "brass") {
    put(new T.SphereGeometry(1, 12, 8).scale(w, h, d), color, x, y, z, type);
  }
  function turn(x, y, z, profile, color, type = "brass") {
    const pts = profile.map(([h, r]) => new T.Vector2(r, h));
    put(new T.LatheGeometry(pts, 56), color, x, y, z, type);
  }
  function cord(pts, r, col, type = "brass") {
    put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p2) => new V(...p2))), Math.max(7, pts.length * 3), r, 12, false), col, 0, 0, 0, type);
  }
  const soft = radialTex([[0, 1], [0.28, 0.68], [0.62, 0.22], [1, 0]].map(([t, a]) => [t, [255, 255, 255, 255 * a]])), glows = [];
  function patch(x, y, z, w, h, strength, flat = false, color = null) {
    const m = new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false, opacity: strength, color: color || 1246724, blending: color ? T.AdditiveBlending : T.NormalBlending });
    m.onBeforeCompile = (s) => {
      s.uniforms.cleanFade = switchFinish;
      s.fragmentShader = "uniform float cleanFade;\n" + s.fragmentShader.replace("#include <map_fragment>", `
      if(cleanFade>.5){
        vec2 offset=vMapUv-.5;
        diffuseColor.a*=exp(-dot(offset,offset)*16.)*(1.-smoothstep(.35,.5,length(offset)));
      }else{
        #include <map_fragment>
      }`);
    };
    const o = new T.Mesh(new T.PlaneGeometry(w, h), m);
    o.position.set(x, y, z);
    if (flat) o.rotation.x = -P / 2;
    o.renderOrder = color ? 2 : 1;
    root.add(o);
    if (color) glows.push([m, strength]);
  }
  const X = -1.12, Z = -4.302;
  patch(X, 8e-3, -4.25, 2.56, 1.18, 0.88, true);
  patch(X, 0.54, -4.534, 2.76, 1.56, 0.79);
  patch(X, 1.72, -4.591, 2.65, 1.91, 0.78);
  patch(-1.85, 1.32, -4.582, 1.44, 1.78, 0.325, false, 16756298);
  patch(-1.81, 0.98, -4.535, 1.13, 1.18, 0.128, false, 16751161);
  patch(-1.83, 0.01, -3.87, 2.1, 1.17, 0.11, true, 16748856);
  const updateBook = STYLE.on ? album(root) : keepsake(root, dim);
  if (STYLE.on) hallPieces(root);
  patch(-0.39, 1.222, -4.586, 0.98, 1.26, 0.47);
  patch(-0.318, 1.306, -4.585, 0.57, 0.36, 0.37);
  patch(-0.441, 1.282, -4.585, 0.36, 0.49, 0.29);
  patch(-0.346, 0.984, -4.534, 0.49, 0.39, 0.55);
  patch(-0.456, 0.887, -4.34, 0.42, 0.29, 0.68, true);
  patch(-0.785, 0.888, Z + 0.03, 0.708, 0.5, 0.79, true);
  patch(-0.403, 0.889, Z, 0.24, 0.168, 0.87, true);
  patch(X, 0.21, Z, 2.25, 0.678, 0.81, true);
  patch(X, 0.012, -4.35, 2.2, 0.76, 0.66, true);
  if (!newDesk) {
    const dark = 3677204, inset = 8406059;
    for (let x of [X - 0.798, X + 0.798]) for (let z of [Z - 0.145, Z + 0.145]) {
      patch(x, 9e-3, z, 0.34, 0.24, 0.94, true);
      turn(x, 0, z, [[0, 0.024], [3e-3, 0.031], [8e-3, 0.034], [0.013, 0.034], [0.018, 0.037], [0.028, 0.044], [0.043, 0.044], [0.056, 0.035], [0.06, 0.026], [0.065, 0.027], [0.069, 0.034], [0.075, 0.034], [0.079, 0.032], [0.091, 0.029], [0.121, 0.03], [0.155, 0.038], [0.163, 0.044], [0.174, 0.045], [0.204, 0.047], [0.222, 0.044], [0.227, 0.038], [0.232, 0.036], [0.236, 0.039], [0.243, 0.037], [0.25, 0.03], [0.267, 0.029], [0.354, 0.032], [0.438, 0.041], [0.474, 0.041], [0.492, 0.037], [0.501, 0.032], [0.507, 0.034], [0.512, 0.041], [0.519, 0.04], [0.527, 0.033], [0.533, 0.043], [0.545, 0.052], [0.559, 0.055], [0.571, 0.053], [0.581, 0.048], [0.592, 0.037], [0.599, 0.035], [0.608, 0.045], [0.622, 0.045], [0.636, 0.041]], walnut, "wood");
      for (let y of [0.064, 0.224, 0.604]) turn(x, y, z, [[0, 0.035], [2e-3, 0.039], [6e-3, 0.039], [8e-3, 0.036]], gold);
      for (let y of [0.083, 0.26, 0.495, 0.524]) turn(x, y, z, [[0, 0.031], [2e-3, 0.034], [5e-3, 0.034], [7e-3, 0.031]], edge, "wood");
    }
    for (let [y, w, h, d, col, r] of [
      [0.186, 1.68, 0.042, 0.36, walnut, 6e-3],
      [0.16, 1.658, 0.013, 0.34, edge, 5e-3],
      [0.623, 1.757, 0.014, 0.393, walnut, 5e-3],
      [0.637, 1.782, 0.017, 0.407, walnut, 7e-3],
      [0.65, 1.759, 0.013, 0.399, edge, 3e-3],
      [0.663, 1.77, 0.015, 0.404, walnut, 5e-3],
      [0.738, 1.724, 0.154, 0.373, dark, 5e-3],
      [0.816, 1.757, 0.015, 0.392, walnut, 4e-3],
      [0.829, 1.79, 0.017, 0.405, edge, 7e-3],
      [0.841, 1.818, 0.01, 0.42, walnut, 4e-3],
      [0.849, 1.822, 9e-3, 0.421, dark, 3e-3],
      [0.861, 1.845, 0.017, 0.439, walnut, 7e-3],
      [0.877, 1.86, 0.018, 0.448, 8538162, 5e-3]
    ]) {
      box(X, y, Z, w, h, d, col, "wood", r);
    }
    for (let dc of [-0.84, -0.28, 0.28, 0.84]) box(X + dc, 0.739, Z + 0.191, 0.028, 0.14, 0.026, edge, "wood", 4e-3);
    for (let dx of [-0.56, 0, 0.56]) {
      const x = X + dx, y = 0.739;
      box(x, y, Z + 0.193, 0.524, 0.132, 0.019, edge, "wood", 5e-3);
      box(x, y, Z + 0.203, 0.494, 0.105, 9e-3, inset, "wood", 4e-3);
      for (let dir of [-1, 1]) {
        box(x, y + dir * 0.055, Z + 0.207, 0.504, 0.013, 0.011, walnut, "wood", 4e-3);
        box(x + dir * 0.249, y, Z + 0.207, 0.013, 0.105, 0.011, walnut, "wood", 4e-3);
        box(x, y + dir * 0.045, Z + 0.208, 0.474, 2e-3, 15e-4, 13076033, "brass", 6e-4);
        box(x + dir * 0.237, y, Z + 0.208, 2e-3, 0.091, 15e-4, 13076033, "brass", 6e-4);
        let xx = x + dir * 0.077;
        for (let [r, h, depth, col] of [[0.017, 3e-3, 0.209, 8934177], [0.0145, 3e-3, 0.211, gold], [0.0105, 4e-3, 0.213, 10246177], [65e-4, 0.014, 0.221, gold]])
          put(new T.CylinderGeometry(r, r, h, 28), col, xx, 0.756, Z + depth, "brass", P / 2);
        put(new T.TorusGeometry(0.013, 14e-4, 8, 32), gold, xx, 0.756, Z + 0.213);
        ball(xx, 0.756, Z + 0.229, 9e-3, 9e-3, 9e-3, gold);
        ball(xx, 0.756, Z + 0.236, 4e-3, 4e-3, 3e-3, 16764038);
      }
      cord([[-0.077, 0.756, 0.228], [-0.072, 0.752, 0.239], [-0.07, 0.744, 0.243], [-0.058, 0.724, 0.249], [-0.034, 0.713, 0.251], [0, 0.71, 0.252], [0.034, 0.713, 0.251], [0.058, 0.724, 0.249], [0.07, 0.744, 0.243], [0.072, 0.752, 0.239], [0.077, 0.756, 0.228]].map(([u, v, w]) => [x + u, v, Z + w]), 48e-4, gold);
      for (let t of [-1, 1]) ball(x + t * 0.069, 0.742, Z + 0.244, 6e-3, 65e-4, 6e-3, gold);
    }
  }
  function book(x, y, z, w, h, d, color) {
    box(x, y + h / 2, z, w - 0.01, h - 8e-3, d - 0.01, 12752743);
    for (const dh of [4e-3, h - 4e-3]) box(x, y + dh, z, w, 8e-3, d, color);
    box(x, y + h / 2, z + d / 2, w, h, 0.018, color, "plain", 5e-3);
    for (let t of [-0.42, -0.37, 0.37, 0.42]) box(x + t * w, y + h / 2, z + d / 2 + 0.01, 6e-3, h - 5e-3, 2e-3, gold, "brass");
    box(x, y + h / 2, z + d / 2 + 0.01, 0.113, 0.018, 2e-3, gold, "brass");
  }
  for (const [x, y] of [[-1.62, 0.207]]) {
    book(x, y, Z, 0.385, 0.062, 0.22, 2181176);
    book(x + 0.025, y + 0.062, Z, 0.337, 0.052, 0.207, 8397879);
    book(x - 0.013, y + 0.114, Z, 0.354, 0.043, 0.21, 6504502);
  }
  for (const [x, h, w, col] of [[-1.11, 0.205, 0.34, 7153712], [-0.77, 0.269, 0.25, 2901308], [-0.5, 0.155, 0.226, 11760453]]) {
    box(x, 0.207 + h / 2, Z, w, h, 0.259, col, "plain", 8e-3);
    box(x, 0.207 + h, Z, w + 0.016, 0.046, 0.273, col, "plain", 5e-3);
    box(x, 0.221 + h / 2, Z, 0.031, h + 0.03, 0.276, gold, "brass");
    for (const a of [-1, 1]) put(new T.TorusGeometry(0.032, 7e-3, 6, 20).scale(1.19, 0.69, 1), gold, x + a * 0.035, 0.243 + h, Z, "brass", 0, 0, a * 0.37);
  }
  const L = X - (newDesk ? 0.6 : 0.688);
  patch(L, 0.889, Z, 0.46, 0.31, 0.77, true);
  turn(L, 0.886, Z, [[0, 0.094], [0.012, 0.099], [0.027, 0.075], [0.045, 0.058], [0.066, 0.06], [0.078, 0.046], [0.29, 0.029], [0.31, 0.048], [0.325, 0.026], [0.508, 9e-3]], gold);
  turn(L, 0.94, Z, [[0, 0.048], [4e-3, 0.056], [0.01, 0.063], [0.019, 0.071], [0.031, 0.078], [0.045, 0.083], [0.059, 0.086], [0.074, 0.087], [0.088, 0.086], [0.101, 0.083], [0.116, 0.077], [0.13, 0.068], [0.142, 0.059], [0.154, 0.048], [0.166, 0.04], [0.178, 0.035], [0.191, 0.032], [0.217, 0.031], [0.23, 0.033], [0.236, 0.039], [0.241, 0.04]], 7869738, "lacquer");
  const shade = new T.CylinderGeometry(0.109, 0.195, 0.234, 112, 6, true), p = shade.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let f = i % 113 % 2 ? 0.953 : 1;
    p.setXYZ(i, p.getX(i) * f, p.getY(i) - 0.013 * (1 - Math.cos(2 * P * (i % 113) / 14)), p.getZ(i) * f);
  }
  shade.computeVertexNormals();
  put(shade, 16769701, L, 1.339, Z, "silk");
  for (let y of [1.222, 1.456]) {
    let r = y > 1.3 ? 0.107 : 0.191, pts = [];
    for (let i = 0; i <= 112; i++) {
      let a = i * P / 56;
      pts.push([L + r * Math.sin(a), y - 0.013 * (1 - Math.cos(a * 8)), Z + r * Math.cos(a)]);
    }
    cord(pts, 4e-3, 13470006);
  }
  ball(L, 1.49, Z, 0.018, 0.028, 0.018, gold);
  patch(L, 1.328, Z + 0.205, 0.66, 0.66, 0.1, false, 16759386);
  const Y = 1.793;
  function frame(w, h, d, z, col, type) {
    for (const sign of [-1, 1]) {
      box(X, Y + sign * (h + d) / 2, z, w + 2 * d, d, d, col, type, 3e-3);
      box(X + sign * (w + d) / 2, Y, z, d, h, d, col, type, 3e-3);
    }
  }
  const W = 0.672, H = 1.14;
  if (STYLE.on) springFrame(root, X, Y, W + 4e-3, H + 4e-3);
  else {
    frame(W + 0.081, H + 0.081, 0.061, -4.54, edge, "wood");
    frame(W + 0.148, H + 0.148, 0.012, -4.507, 11766101, "brass");
    frame(W + 0.038, H + 0.038, 0.027, -4.52, walnut, "wood");
    frame(W + 0.021, H + 0.021, 0.01, -4.506, edge, "wood");
    frame(W, H, 0.011, -4.502, 14333309, "brass");
    for (const side of [-1, 1]) {
      for (let i = -15; i <= 15; i++) ball(X + i * 0.024, Y + side * (H / 2 + 0.051), -4.506, 4e-3, 4e-3, 4e-3, 11832409);
      for (let i = -25; i <= 25; i++) ball(X + side * (W / 2 + 0.051), Y + i * 0.024, -4.506, 4e-3, 4e-3, 4e-3, 11832409);
    }
  }
  put(new T.PlaneGeometry(W + 9e-3, H + 9e-3), 16777215, X, Y, STYLE.on ? -4.551 : -4.513, "painting");
  const vaseX = -0.405;
  const ceramic = 16772039;
  turn(vaseX, 0.886, Z, [[0, 0.061], [3e-3, 0.068], [9e-3, 0.069], [0.013, 0.068], [0.018, 0.073], [0.029, 0.08], [0.045, 0.087], [0.066, 0.092], [0.086, 0.093], [0.106, 0.091], [0.122, 0.086], [0.136, 0.078], [0.151, 0.064], [0.158, 0.052], [0.165, 0.047], [0.175, 0.045], [0.194, 0.045], [0.2, 0.048], [0.203, 0.054], [0.207, 0.056], [0.21, 0.055], [0.213, 0.052], [0.212, 0.046], [0.205, 0.042], [0.18, 0.039], [0.17, 0]], ceramic, "china");
  for (const [h, r] of [[0.897, 0.069], [1.092, 0.055]]) put(new T.TorusGeometry(r, 15e-4, 7, 52), gold, vaseX, h, Z, "brass", P / 2);
  function holly(start, dir, width, col) {
    const u = dir.clone().normalize(), s = new V(0, 0.18, 1).cross(u).normalize().applyAxisAngle(u, (rand() - 0.5) * 1.85);
    const normal = u.clone().cross(s), g = new T.PlaneGeometry(1, 1, 4, 16), q = g.attributes.position;
    let curve = 0.016 + rand() * 0.02;
    for (let j = 0; j <= 16; j++) {
      const t = j / 16, wide = Math.pow(Math.sin(P * t), 0.69) * width * (1 + 0.1 * Math.sin(7 * t)) * (j % 4 === 2 ? 1.32 : 0.9);
      for (let k = 0; k < 5; k++) {
        const a = k / 2 - 1, pt = start.clone().addScaledVector(dir, t).addScaledVector(s, wide * a).addScaledVector(normal, Math.sin(t * P) * (curve - 9e-3 * Math.abs(a)) + 4e-3 * Math.sin(t * 13) * a);
        q.setXYZ(j * 5 + k, pt.x, pt.y, pt.z);
      }
    }
    g.computeVertexNormals();
    put(g, col, 0, 0, 0, "leaf");
  }
  if (!STYLE.on) for (let i = 0; i < 9; i++) {
    const ang = i * 2.4, rad = 0.08 + 0.145 * rand(), x = vaseX + rad * Math.sin(ang), y = 1.25 + 0.19 * rand() + (i === 0 ? 0.08 : 0), z = Z + rad * 0.6 * Math.cos(ang);
    const p0 = new V(vaseX + Math.sin(ang) * 0.025, 1.055, Z + Math.cos(ang) * 0.022), end = new V(x, y, z);
    const mid = p0.clone().lerp(end, 0.51);
    mid.y += 0.037;
    const stem = new T.CatmullRomCurve3([p0, mid, end]);
    put(new T.TubeGeometry(stem, 10, 24e-4, 6, false), 4864289, 0, 0, 0, "plain");
    for (let k = 0; k < 6; k++) {
      let a = ang + 2.49 * k, pt = stem.getPoint(0.24 + k * 0.138), l = 0.083 + rand() * 0.082;
      holly(pt, new V(l * Math.sin(a), 0.028 + rand() * 0.087, 0.69 * l * Math.cos(a)), 0.016 + rand() * 0.012, [2442533, 2707235, 4019998, 1653540][(i + k) % 4]);
    }
    for (let j = 0; j < 6; j++) {
      let q = stem.getPoint(0.7 + 0.046 * j), a = 2.399 * j + i, r = 0.011 + rand() * 5e-3;
      let b = q.clone().add(new V(0.031 * Math.sin(a), 0.016, 0.033 * Math.cos(a)));
      cord([q.toArray(), b.clone().lerp(q, 0.5).toArray(), b.toArray()], 13e-4, 5650468, "plain");
      ball(b.x, b.y, b.z, r, r * 1.03, r, j % 2 ? 12785952 : 10030872, "berry");
      ball(b.x, b.y + r * 0.86, b.z + 4e-3, 3e-3, 25e-4, 3e-3, 3475976, "plain");
    }
  }
  patch(2.48, 1.687, -4.584, 3.1, 1.075, 0.89);
  patch(2.18, 1.355, -4.583, 0.705, 1.97, 0.78);
  patch(2.85, 1.5, -4.582, 0.632, 1, 0.57);
  for (let i = 0; i < 7; i++) patch(1.79 + i * 0.23, 1.691, -4.585, 0.756, 0.54, 0.48);
  box(2.48, 1.765, -4.538, 1.68, 0.188, 0.065, edge, "wood", 0.015);
  box(2.48, 1.87, -4.483, 1.77, 0.057, 0.211, walnut, "wood", 0.012);
  box(2.48, 1.84, -4.477, 1.732, 0.025, 0.185, edge, "wood", 8e-3);
  box(2.48, 1.816, -4.49, 1.709, 0.025, 0.116, walnut, "wood", 0.01);
  box(2.48, 1.674, -4.523, 1.7, 0.027, 0.095, walnut, "wood", 8e-3);
  for (let x of [1.84, 2.16, 2.48, 2.8, 3.12]) {
    ball(x, 1.765, -4.5, 0.044, 0.044, 0.012, gold);
    cord([[x, 1.766, -4.496], [x, 1.704, -4.439], [x, 1.69, -4.372], [x, 1.756, -4.337]], 9e-3, gold);
    ball(x, 1.755, -4.337, 0.017, 0.017, 0.017, gold);
  }
  for (let i = 0; i < 4; i++) {
    let x = 2.19 + i * 0.207, h = [0.15, 0.238, 0.124, 0.175][i], z = -4.471, y = 1.9;
    box(x, y + h / 2, z, 0.159, h, 0.126, [red, ivory, green, 11753001][i], "plain", 4e-3);
    put(new T.ConeGeometry(0.139, 0.12, 4).rotateY(P / 4), edge, x, y + h + 0.059, z);
    put(new T.ConeGeometry(0.14, 0.117, 4).rotateY(P / 4), ivory, x, y + h + 0.073, z);
    box(x + 0.048, y + h + 0.091, z, 0.027, 0.104, 0.029, edge, "wood", 2e-3);
    box(x + 0.048, y + h + 0.14, z, 0.035, 0.012, 0.036, ivory, "plain", 2e-3);
    box(x, y + 0.037, z + 0.065, 0.031, 0.075, 0.012, edge, "wood", 2e-3);
    for (let u of [-0.044, 0.044]) for (let v of [0.042, h - 0.039]) {
      box(x + u, y + v, z + 0.066, 0.04, 0.052, 9e-3, edge, "wood", 2e-3);
      box(x + u, y + v, z + 0.072, 0.03, 0.042, 4e-3, 16760419, "window");
      box(x + u, y + v, z + 0.075, 3e-3, 0.042, 3e-3, edge, "wood", 1e-3);
      box(x + u, y + v, z + 0.075, 0.03, 3e-3, 3e-3, edge, "wood", 1e-3);
      box(x + u, y + v - 0.026, z + 0.071, 0.045, 7e-3, 0.018, ivory, "plain", 2e-3);
    }
  }
  for (const [x, h] of [[1.763, 0.22], [1.913, 0.368], [2.031, 0.165], [2.974, 0.294], [3.14, 0.214]]) {
    for (let i = 0; i < 6; i++) {
      const cone = new T.ConeGeometry(h * (0.319 - 0.038 * i), h * 0.395, 32, 3);
      const pts = cone.attributes.position;
      for (let j = 0; j < pts.count; j++) if (pts.getY(j) < 0) pts.setY(j, pts.getY(j) + 0.014 * Math.cos(j * 2.855));
      cone.computeVertexNormals();
      put(cone, 1652768, x, 1.9 + h * (0.174 + 0.125 * i), -4.462);
    }
    ball(x, 1.9 + h, -4.462, 0.016, 0.016, 0.016, gold);
  }
  for (let i = 0; i < 2; i++) {
    let h = 0.562 + i * 0.296, g = new T.PlaneGeometry(0.207, h, 32, 44), a = g.attributes.position;
    for (let j = 0; j < a.count; j++) {
      let u = a.getX(j), v = a.getY(j), q = 0.5 - v / h;
      a.setXYZ(j, u * (0.36 + 0.69 * Math.min(1, q * 3)) + (i ? 1 : -1) * Math.sin(q * 2) * 0.064, v + u * 0.15 + 0.012 * Math.cos(u * 33) * q - 0.04 * Math.pow(u / 0.104, 2) * Math.exp(-q * 11), 0.028 * Math.sin(u * 71 + q) + 0.015 * Math.cos(u * 110 + q * 4) + 0.066 * Math.exp(-q * 7) + q * 0.031);
    }
    g.computeVertexNormals();
    const z = -4.441 + i * 0.069;
    for (let side of [0, 32]) {
      const seam = [];
      for (let row = 0; row <= 44; row += 2) {
        const j = row * 33 + side;
        seam.push([2.16 + a.getX(j), 1.747 - h / 2 + a.getY(j), z + a.getZ(j)]);
      }
      cord(seam, 26e-4, 7875123, "plain");
    }
    put(g, 15252915, 2.16, 1.747 - h / 2, z, "scarf");
    for (let k = 0; k < 32; k++) {
      let j = 44 * 33 + k, x = 2.16 + a.getX(j), y = 1.747 - h / 2 + a.getY(j), zz = z + a.getZ(j);
      cord([[x, y, zz], [x - 2e-3, y - 0.023, zz + 1e-3], [x + 8e-3 * rand() - 4e-3, y - 0.052 - 0.052 * rand(), zz + 6e-3 * rand()]], 225e-5, k % 9 < 3 ? 3479075 : 9049892, "plain");
    }
  }
  const fold = new T.PlaneGeometry(0.09, 0.11, 24, 28), fv = fold.attributes.position;
  for (let j = 0; j < fv.count; j++) {
    let u = fv.getX(j), a = 3.14159 * (0.5 + fv.getY(j) / 0.11), r = 0.041 + 5e-3 * Math.cos(160 * u);
    fv.setXYZ(j, u, r * Math.sin(a) - 0.035 * Math.pow(u / 0.045, 2), r * Math.cos(a));
  }
  fold.computeVertexNormals();
  put(fold, 11497830, 2.16, 1.744, -4.355, "scarf");
  cord([[2.792, 1.694, -4.382], [2.8, 1.708, -4.386], [2.808, 1.694, -4.382]], 55e-4, red, "plain");
  const bellSpecs = [[-0.068, 1.37, -4.412], [2e-3, 1.465, -4.396], [0.07, 1.4, -4.416]];
  for (const [dx, y, z] of bellSpecs) {
    const x = 2.8 + dx, topY = y + 0.121;
    const hX = 2.8 + dx * 0.08, hY = 1.695, hZ = -4.384;
    cord([
      [hX, hY, hZ],
      [hX + (x - hX) * 0.33, hY + (topY - hY) * 0.33, hZ + (z - hZ) * 0.33],
      [hX + (x - hX) * 0.67, hY + (topY - hY) * 0.67, hZ + (z - hZ) * 0.67],
      [x, topY, z]
    ], 46e-4, red, "plain");
    turn(x, y, z, [[8e-3, 0.062], [0, 0.066], [3e-3, 0.069], [0.012, 0.068], [0.017, 0.06], [0.024, 0.056], [0.037, 0.049], [0.071, 0.04], [0.091, 0.036], [0.105, 0.028], [0.113, 0.017], [0.116, 8e-3], [0.125, 6e-3]], gold);
    ball(x, y, z, 0.017, 0.017, 0.017, gold);
  }
  patch(-3.1, 6e-3, -3.716, 2.225, 1.61, 0.8, true);
  put(new T.PlaneGeometry(1.425, 1.02), 14923400, -3.1, 0.013, -3.71, "rug", -P / 2);
  for (let i = 0; i < 56; i++) for (let s of [-1, 1]) box(-3.1 + s * 0.731, 0.011, -4.2 + i * 0.0177, 0.052, 6e-3, 8e-3, 12355659);
  for (const k of ["cardfire", "cardmusic", "cardfir"]) maps[k].colorSpace = T.SRGBColorSpace;
  const { img: art, mask } = painting(), time = { value: 0 }, grain = maps.brown_planks_09_diff;
  const textures = { wood: grain, scarf: maps.tartan, painting: art, cardfire: maps.cardfire, cardmusic: maps.cardmusic, cardfir: maps.cardfir, rug: maps.rug, pine: maps.pine_sprig };
  const vert = `
 varying vec3 n,p,tint; varying vec2 v;
 void main(){v=uv;p=position;n=normal;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `;
  for (const [type, parts] of batches) {
    const geo = mergeGeometries(parts);
    const mat = new T.ShaderMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      defines: { [type.toUpperCase()]: 1 },
      uniforms: { time, swing: { value: mask }, uCine: cine, cardScale: { value: type === "cardfir" ? 0.57 : type === "cardmusic" ? 0.83 : 1 }, img: { value: textures[type] || null }, dim, cool },
      vertexShader: vert,
      fragmentShader: `
   varying vec3 n,p,tint;varying vec2 v;
   uniform float time;uniform sampler2D swing;uniform float uCine;uniform sampler2D img;uniform float cardScale;uniform float dim,cool;
   void main(){
    vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-p);
    vec3 toL=vec3(-1.808,1.309,-4.302)-p;
    float lamp=1./(.165+dot(toL,toL));
    float diffuse=max(0.,dot(N,normalize(toL)));
    float up=max(0.,dot(N,normalize(vec3(-.3,.84,.55))));
    vec3 a=tint;
    #ifdef WOOD
     vec2 st=abs(N.z)>.7?p.xy:(abs(N.y)>.7?p.xz:p.zy);
     float vein=sin(335.*st.y+3.8*sin(22.*st.y+st.x*6.)+.55*sin(61.*st.x));
     a*=.22+1.5*texture2D(img,st*vec2(.78,3.1)).rgb+.052*vein;
    #elif defined(PINE)
     vec4 pine=texture2D(img,v);if(pine.a<.45)discard;a*=pine.rgb;
    #elif defined(SCARF)
     a*=texture2D(img,v*vec2(.56,2.)).rgb;
    #elif defined(RUG)
     a*=texture2D(img,v).rgb;
    #endif
    vec3 c=a*(vec3(.28,.165,.118)+vec3(.34,.24,.16)*up+vec3(.386,.225,.12)*lamp*(diffuse+.135));
    #ifdef BRASS
     float f=pow(1.-abs(dot(V,N)),3.);
     float h=pow(max(dot(reflect(-V,N),normalize(toL)),0.),32.);
     float q=pow(max(dot(reflect(-V,N),normalize(vec3(-.43,.66,.53))),0.),15.);
     c+=vec3(1.,.66,.28)*(h*lamp*.62+.7*q+.16*f);
    #elif defined(SILK)
     float pleat=.84+.16*cos(v.x*6.283185*56.);
     c=a*pleat*(.46+.69*sin(v.y*3.14159)+.18*max(dot(N,V),0.))*vec3(1.13,.91,.7);
    #elif defined(WINDOW)
     c=vec3(2.3,1.04,.34);
    #elif defined(PAINTING)
     ${motion}
    #elif defined(CARDFIR) || defined(CARDMUSIC) || defined(CARDFIRE)
     c=texture2D(img,vec2((v.x-.5)*cardScale+.5,v.y)).rgb*vec3(.71,.62,.49);
    #endif
    if(p.y<.875&&p.x<.1&&p.x> -2.09&&p.z< -4.02){
      float shade=.45+.31*smoothstep(-4.49,-4.16,p.z)+.18*smoothstep(.15,.76,p.y);
      c*=shade*(.54+.46*smoothstep(.0,.13,p.y))*(1.-.36*exp(-abs(p.y-.205)*24.));
    }
    if(uCine>.5){
      vec3 R=reflect(-V,N);
      float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
      vec3 glowColor=vec3(1.,.62,.30);
      float ref=pow(max(dot(R,normalize(toL)),0.),26.);
      float day=pow(max(dot(R,normalize(vec3(5.,1.72,-1.63)-p)),0.),13.);
      #ifdef WOOD
        c*=vec3(.82,.84,.78);
        c+=(glowColor*(.046*edge+.15*ref*lamp)+vec3(.064,.099,.16)*day)*(.26+a.r);
      #elif defined(BRASS)
        c=c*.75+glowColor*(ref*.36+.133*edge)+vec3(.16,.23,.38)*day;
      #elif defined(SILK)
        c*=.73+.24*(1.-v.y);
      #elif defined(PAINTING)
        c+=vec3(.06,.093,.14)*day;
      #endif
    }
    #if defined(WOOD) || defined(BRASS) || defined(CHINA) || defined(LEAF) || defined(BERRY) || defined(LACQUER) || defined(SCARF) || defined(PLAIN)
    {
      vec3 r=reflect(-V,N);
      vec3 l=normalize(toL);
      vec3 w=normalize(vec3(5.,1.72,-1.63)-p);
      vec3 b=normalize(vec3(.78,2.18,-4.24)-p);
      float win=max(dot(r,w),0.),nw=max(dot(N,w),0.);
      float rim=pow(1.-clamp(abs(dot(N,V)),0.,1.),4.);
      float h=clamp(dot(l,r),0.,1.);
      float bh=clamp(dot(b,r),0.,1.);
      float beam=1./(1.+.61*dot(p-vec3(.78,2.19,-4.24),p-vec3(.78,2.19,-4.24)));
      float sky=pow(max(r.y,0.),4.);
      float boxLight=smoothstep(.79,.96,win)*(1.-smoothstep(.05,.37,abs(w.y-r.y)));
      float bounce=clamp(.56+.44*dot(N,normalize(vec3(-.5,1.,.78))),0.,1.);
      vec3 sun=vec3(1.,.575,.29),ice=vec3(.49,.699,1.);
      vec3 light=vec3(.127,.082,.063)+vec3(.43,.317,.232)*bounce+sun*(.31*lamp*(.12+diffuse)+1.14*beam*max(0.,dot(b,N)))+ice*.177*nw;
      vec3 bands=ice*(pow(win,44.)*.3+.34*boxLight)+sun*(pow(h,35.)*.36*lamp+pow(bh,30.)*.82+sky*.12);
      vec3 spark=sun*(pow(h,127.)*1.46*lamp+pow(bh,137.)*3.11)+vec3(.848,.84,1.)*pow(win,122.)*1.48;
      vec3 topH=normalize(vec3(.15,.92,.16));
      vec3 lowH=normalize(vec3(-.57,.44,.85));
      float ribbon=pow(max(dot(r,lowH),0.),55.);
      float fine=pow(max(dot(r,topH),0.),20.);
      float ao=1.;
      if(p.y<.874 && p.x<0.&&p.z< -4.01){
        ao=(.36+.64*smoothstep(-4.49,-4.085,p.z))*(.32+.68*smoothstep(.0,.145,p.y))*(1.-.34*exp(-abs(p.y-.207)*29.));
        ao*=1.-.4*exp(-abs(.818-p.y)*57.);
      }
      #ifdef WOOD
        bool leg=p.y<.62 && p.x<.02;
        vec2 uvw=leg?p.yx:(abs(N.y)>.68?p.xz:p.xy);
        if(!leg && abs(N.x)>.79)uvw=p.zy;
        if(leg)uvw.y+=p.z*.69;
        float u=uvw.x,vv=uvw.y+.0038*sin(6.9*u+19.*uvw.y)+.002*sin(11.*u+56.*uvw.y)+.0007*sin(23.*u+uvw.y*104.);
        float phase=vv*481.+sin(119.*vv+u*2.7)*2.8+sin(vv*28.+u*1.79)*6.;
        float rings=sin(phase)*.07+sin(phase*2.)*.034+sin(phase*.213)*.083;
        float tex=texture2D(img,vec2(.45*u,2.12*vv)).r;
        float grain=clamp(.99+2.68*(tex-.43)+rings,.48,1.63);
        float pore=.5+.5*sin(phase*3.17+.8*sin(u*216.));
        float shine=.72+.35*grain+.16*pore;
        vec3 body=tint*vec3(.84,.91,.96)*grain;
        c=body*light*vec3(.75,.80,.84);
        float bevel=4.*abs(N.y)*abs(N.z);
        float m=exp(-pow(abs((r.y-.25)*5.),2.));
        float e=pow(max(0.,dot(r,normalize(vec3(.89,.29,.22)))),22.);
        c+=vec3(.80,.51,.32)*shine*(.12*m+.30*e)*bevel;
        c+=vec3(.85,.71,.55)*pow(max(dot(normalize(vec3(.85,.22,-.315)),r),0.),59.)*.21*shine;
        if(leg)c+=.235*(vec3(.96,.49,.19)*pow(max(dot(r,normalize(vec3(-.7,.07,.74))),0.),47.)+ice*pow(max(dot(r,normalize(vec3(.76,.15,.64))),0.),41.));

        c+=(bands*.088+spark*.085+vec3(.34,.206,.128)*(ribbon*.61+fine*.171))*shine;
        c+=mix(vec3(.145,.077,.036),vec3(.17,.206,.29),nw)*rim*shine*(.32+boxLight+.63*sky);
        if(p.y>.882 && p.y<.887 && p.z< -4.06&&p.x<0.){
          vec2 top=p.xz;
          vec2 d=top+vec2(.785,4.264);
          vec2 book=abs(mat2(.9945,-.1048,.1048,.9945)*d)-vec2(.216,.174);
          float bk=length(max(book,vec2(0.)));
          float vc=max(0.,length(top+vec2(.405,4.302))-.067);
          float lc=max(0.,length(top+vec2(1.808,4.302))-.095);
          ao*=(1.-.88*exp(-bk*66.))*(1.-.84*exp(-vc*48.))*(1.-.93*exp(-lc*42.));
          // Soft, broken reflection of the cream shade and a narrowed window strip.
          vec2 aTop=top+r.xz*.413/max(.04,r.y)+vec2(1.808,4.302);
          c+=sun*.37*exp(-dot(aTop,aTop)*14.)*shine;
          float winZ=p.z+r.z*(5.-p.x)/max(.03,r.x);
          float windowMask=smoothstep(-4.42,-3.86,winZ)*(1.-smoothstep(.04,.55,winZ))*smoothstep(.32,.88,r.x);
          c+=ice*windowMask*(.028+rim*.237)*shine;
        }
        if(p.z> -4.117 && p.z< -4.09 && p.y>.665 && p.y<.809 && p.x<0.){
          vec2 proj=vec2(mod(p.x+1.4,.56)-.28,p.y-.749);
          float drum=length(vec2(abs(proj.x)-.077,proj.y));
          float bail=length(vec2(proj.x,proj.y*1.76));
          ao*=(1.-.72*exp(-drum*58.))*(1.-.57*exp(-abs(bail-.079)*63.)*step(proj.y,0.));
          ao*=1.-.51*smoothstep(.042,.056,abs(proj.y+.01))*(1.-smoothstep(-4.096,-4.09,p.z));
        }
        if(p.y>.206&&p.y<.211)ao*=.4;
      #elif defined(BRASS)
        float bar=pow(1.-abs(r.y-.23)*.5,22.);
        float glint=pow(max(dot(normalize(vec3(-.87,.12,.54)),r),0.),42.);
        vec3 metal=tint*vec3(1.,1.05,.82);
        c=metal*(.012+.042*bounce+.235*sky+.07*rim+.36*bar+1.3*glint+.09*nw+.58*ribbon+.6*fine+1.71*bands)+spark*vec3(1.,.89,.59);
      #elif defined(CHINA) || defined(LACQUER) || defined(BERRY)
        float glaze=pow(max(dot(normalize(vec3(-.89,.36,.49)),r),0.),94.);
        float white=pow(max(dot(normalize(vec3(.26,.32,.87)),r),0.),87.);
        float under=1.;
        #ifdef CHINA
          under=.64+.36*smoothstep(.887,.94,p.y);
          under*=1.-.24*smoothstep(1.027,1.086,p.y);
          c=tint*light*vec3(.794,.776,.732);
        #else
          c=tint*light*.84;
        #endif
        c+=bands*.143+spark*.46+vec3(.97,.75,.48)*(.5*glaze+.52*white+.15*ribbon)+vec3(.16,.136,.114)*rim;
        c*=under*(.45+.53*smoothstep(-.69,.67,N.y-.35*N.z+.32*N.x));
        c+=vec3(.6,.85,1.)*.39*pow(max(0.,dot(r,normalize(vec3(.58,.19,.73)))),49.);

      #elif defined(LEAF)
        float vein=1.-smoothstep(.0,.042,abs(v.x-.5));
        c=tint*light*(.66+.57*v.y+.3*vein)+bands*.091+spark*.047+rim*vec3(.041,.046,.021);
      #elif defined(SCARF)
        vec2 yarn=v*vec2(99.,298.);
        vec2 fade=1.-smoothstep(vec2(.14),vec2(.49),fwidth(yarn));
        float warp=cos(6.283*yarn.x+.65*sin(yarn.y*3.14))*fade.x;
        float weft=cos(6.283*yarn.y+.55*sin(yarn.x*3.14))*fade.y;
        float lint=1.05+.13*warp+.11*weft;
        c=a*light*lint*.66+vec3(.14,.068,.048)*rim;
      #else
        c=a*light*.82;
      #endif
      c*=ao;
    }
    #endif
    c*=mix(vec3(1.),vec3(.74,.95,1.47),cool)*dim;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
    });
    const mesh = new T.Mesh(geo, mat);
    mesh.name = "Hall " + type;
    root.add(mesh);
  }
  let previous;
  return (dt, t, off) => {
    updateBook();
    if (swingState.playing && previous !== void 0) time.value = (time.value + Math.max(0, t - previous)) % 14;
    previous = t;
    dim.value = T.MathUtils.damp(dim.value, off ? 0.23 : 1, globalThis.__dimRate || 3.2, dt);
    cool.value = light.state.fx && light.state.preset === "moon" ? 0.61 : 0;
    for (const [m, k] of glows) m.opacity = k * (dim.value - 0.23) / 0.77;
  };
}

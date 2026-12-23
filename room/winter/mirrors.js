import * as T from "three";
const V = T.Vector3, coarse = typeof matchMedia === "function" && matchMedia("(pointer:coarse)").matches, LAYER = 5;
const list = [], rooms = [], cam = new T.PerspectiveCamera(), frus = new T.Frustum(), m4 = new T.Matrix4(), rot = new T.Matrix4(), clear = new T.Color(), box = new T.Box3();
const p = new V(), n = new V(), eye = new V(), look = new V(), view = new V(), up = new V(), q = new V(), plane = new T.Plane(), clip = new T.Vector4(), qq = new T.Vector4(), v4 = new T.Vector4();
const SIZES = coarse ? [96, 192, 320] : [128, 256, 512];
let turn = 0, tickN = 0;
export function mirror(mesh, { only = false, world = null, lift = 4e-4 } = {}) {
  const g = mesh.geometry, P = g.attributes.position, N = g.attributes.normal, c = new V(), a = new V(), pts = [], t = new V();
  g.computeBoundingBox();
  g.boundingBox.getCenter(c);
  if (!world) {
    for (let i = 0; i < N.count; i++) a.add(t.fromBufferAttribute(N, i));
    a.normalize();
  }
  for (let i = 0; i < P.count; i += Math.max(1, Math.floor(P.count / 64))) pts.push(new V().fromBufferAttribute(P, i));
  const B = g.boundingBox;
  for (let i = 0; i < 8; i++) pts.push(new V(i & 1 ? B.max.x : B.min.x, i & 2 ? B.max.y : B.min.y, i & 4 ? B.max.z : B.min.z));
  const u = { img: { value: null }, M: { value: new T.Matrix4() }, on: { value: 0 } };
  list.push({ mesh, only, world, lift, c, n: a, pts, u, rt: null, age: 99, key: "", px: 0 });
  return u;
}
export const SEEN = "uniform sampler2D img;uniform mat4 M;uniform float on;vec4 seen(vec3 w){vec4 h=M*vec4(w,1.);return texture2D(img,h.xy/h.w)*on;}float held(vec3 w){vec4 h=M*vec4(w,1.);vec2 q=abs(h.xy/h.w-.5);return step(max(q.x,q.y),.499);}";
export function room360(cube, rt, skip, mesh, { far = 9, eye: at = null, lo, hi, use = null } = {}) {
  rooms.push({ cube, rt, skip, mesh, far, at, lo, hi, use, stale: 6, i: 0, wait: 0 });
}
export const phone = coarse;
export const onTable = (o) => o.traverse((x) => x.layers.enable(LAYER));
const shown = (o) => {
  for (; o; o = o.parent) if (!o.visible) return false;
  return true;
};
function paint(renderer, scene, camera, m, rect, W, H) {
  const px = Math.max((rect[2] - rect[0]) * W, (rect[3] - rect[1]) * H) * 0.5, size2 = SIZES.find((s) => s >= px * 0.9) || SIZES[2];
  if (!m.rt) {
    m.rt = new T.WebGLRenderTarget(size2, size2, { type: T.HalfFloatType, samples: coarse ? 2 : 4 });
    m.u.img.value = m.rt.texture;
  } else if (m.rt.width < size2 || m.rt.width > size2 * 2) m.rt.setSize(size2, size2);
  const sx = 2 / (rect[2] - rect[0]), sy = 2 / (rect[3] - rect[1]);
  m4.set(sx, 0, 0, -(rect[2] + rect[0]) / 2 * sx, 0, sy, 0, -(rect[3] + rect[1]) / 2 * sy, 0, 0, 1, 0, 0, 0, 0, 1);
  cam.projectionMatrix.premultiply(m4);
  m.u.M.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
  plane.setFromNormalAndCoplanarPoint(n, q.copy(p).addScaledVector(n, m.lift)).applyMatrix4(cam.matrixWorldInverse);
  clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
  const e = cam.projectionMatrix.elements;
  qq.set((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
  clip.multiplyScalar(2 / clip.dot(qq));
  e[2] = clip.x;
  e[6] = clip.y;
  e[10] = clip.z + 1;
  e[14] = clip.w;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const was = renderer.getRenderTarget(), sh = renderer.shadowMap.autoUpdate, bg = scene.background, al = renderer.getClearAlpha(), vis = m.mesh.visible, auto = cam.matrixWorldAutoUpdate;
  renderer.getClearColor(clear);
  renderer.shadowMap.autoUpdate = false;
  m.mesh.visible = false;
  cam.layers.mask = m.only ? 1 << LAYER : 1;
  if (m.only) {
    scene.background = null;
    renderer.setClearColor(0, 0);
  }
  const lit = list.map((k) => k.u.on.value);
  list.forEach((k) => k.u.on.value = 0);
  renderer.setRenderTarget(m.rt);
  renderer.clear();
  renderer.render(scene, cam);
  renderer.setRenderTarget(was);
  list.forEach((k, i) => k.u.on.value = lit[i]);
  scene.background = bg;
  renderer.setClearColor(clear, al);
  renderer.shadowMap.autoUpdate = sh;
  m.mesh.visible = vis;
  m.u.on.value = 1;
}
function flip(m, camera) {
  if (m.world) {
    n.fromArray(m.world.n);
    p.copy(m.c).applyMatrix4(m.mesh.matrixWorld);
    if (m.world.z !== void 0) p.z = m.world.z;
  } else {
    p.copy(m.c).applyMatrix4(m.mesh.matrixWorld);
    n.copy(m.n).transformDirection(m.mesh.matrixWorld);
  }
  eye.setFromMatrixPosition(camera.matrixWorld);
  view.subVectors(p, eye);
  if (view.dot(n) > -4e-3) return null;
  view.reflect(n).negate().add(p);
  rot.extractRotation(camera.matrixWorld);
  look.set(0, 0, -1).applyMatrix4(rot).add(eye);
  q.subVectors(p, look).reflect(n).negate().add(p);
  cam.position.copy(view);
  cam.up.copy(up.set(0, 1, 0).applyMatrix4(rot).reflect(n));
  cam.lookAt(q);
  cam.near = camera.near;
  cam.far = camera.far;
  cam.updateMatrixWorld();
  cam.projectionMatrix.copy(camera.projectionMatrix);
  m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(m.mesh.matrixWorld);
  let a = 9, b = 9, c = -9, d = -9, near = false;
  for (const o of m.pts) {
    v4.set(o.x, o.y, o.z, 1).applyMatrix4(m4);
    if (v4.w <= camera.near) {
      near = true;
      continue;
    }
    const x = v4.x / v4.w, y = v4.y / v4.w;
    a = Math.min(a, x);
    c = Math.max(c, x);
    b = Math.min(b, y);
    d = Math.max(d, y);
  }
  if (near) {
    a = b = -1;
    c = d = 1;
  }
  const kx = (c - a) * 0.03 + 2e-3, ky = (d - b) * 0.03 + 2e-3;
  a = Math.max(-1, a - kx);
  b = Math.max(-1, b - ky);
  c = Math.min(1, c + kx);
  d = Math.min(1, d + ky);
  return c - a > 1e-3 && d - b > 1e-3 ? [a, b, c, d] : null;
}
let last = -1, still = 9;
const size = new T.Vector2();
export function mirrors(renderer, scene, camera, lamp, dt) {
  tickN++;
  if (last < 0) last = lamp;
  const moving = Math.abs(lamp - last) > 2e-5;
  last = lamp;
  still = moving ? 0 : still + dt;
  if (moving) for (const r of rooms) r.stale = 6;
  const fading = still < 0.9;
  camera.updateMatrixWorld();
  renderer.getDrawingBufferSize(size);
  frus.setFromProjectionMatrix(m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  let left = coarse ? tickN % 3 ? 0 : 1 : 9;
  const camKey = camera.matrixWorld.elements.map((x) => x.toFixed(4)).join() + camera.fov;
  for (let i = 0; i < list.length; i++) {
    const m = list[(i + turn) % list.length];
    m.age++;
    if (!shown(m.mesh)) continue;
    m.mesh.updateWorldMatrix(true, false);
    if (!box.setFromObject(m.mesh).isEmpty() && !frus.intersectsBox(box)) continue;
    const key = camKey + m.mesh.matrixWorld.elements[1].toFixed(4) + m.mesh.matrixWorld.elements[13].toFixed(4), rest = m.only ? coarse ? 40 : 10 : coarse ? 18 : 4;
    if (m.u.on.value && key === m.key && !fading && m.age < rest) continue;
    if (left <= 0) continue;
    const r = flip(m, camera);
    if (!r) continue;
    const px = Math.max((r[2] - r[0]) * size.x, (r[3] - r[1]) * size.y) * 0.5;
    if (px < (coarse ? m.only ? 420 : 90 : m.only ? 40 : 14) && m.u.on.value && m.age < (coarse ? 45 : m.only ? 30 : 20)) continue;
    paint(renderer, scene, camera, m, r, size.x, size.y);
    m.key = key;
    m.age = 0;
    left--;
    if (coarse) turn = (turn + i + 1) % list.length;
  }
  for (const r of rooms) {
    const alive = !coarse && r.lo && !r.stale && tickN % 5 === 0;
    if (!r.stale && !alive) continue;
    const far = eye.setFromMatrixPosition(camera.matrixWorld).distanceTo(r.cube.position) > (alive ? 4 : r.far);
    if (far || !shown(r.mesh) || !frus.intersectsBox(box.setFromObject(r.mesh))) continue;
    if (coarse && tickN % 2) continue;
    let f;
    if (alive) {
      f = 4;
    } else if (fading) {
      const F = need(r, camera);
      f = F[r.i++ % F.length];
    } else f = --r.stale;
    face(renderer, scene, r, f, !alive);
  }
}
let wave;
export function face(renderer, scene, r, f, hold = true) {
  wave ??= scene.getObjectByName("Tree wave")?.material.uniforms.time || null;
  const t = wave?.value, was = renderer.getRenderTarget(), vis = r.skip.map((o) => o.visible), sh = renderer.shadowMap.autoUpdate;
  if (wave && hold) wave.value = 6.6;
  renderer.shadowMap.autoUpdate = false;
  r.skip.forEach((o) => o.visible = false);
  if (r.use) r.use.value = null;
  renderer.setRenderTarget(r.rt, f);
  renderer.render(scene, r.cube.children[f]);
  renderer.setRenderTarget(was);
  r.skip.forEach((o, k) => o.visible = vis[k]);
  if (r.use) r.use.value = r.rt.texture;
  renderer.shadowMap.autoUpdate = sh;
  if (wave) wave.value = t;
}
function need(r, camera) {
  if (!r.lo) return [4, 0, 1, 2, 5, 3];
  const s = /* @__PURE__ */ new Set();
  box.setFromObject(r.mesh);
  eye.setFromMatrixPosition(camera.matrixWorld);
  for (let i = 0; i <= 6; i++) for (let j = 0; j <= 2; j++) {
    p.set(box.min.x + (box.max.x - box.min.x) * i / 6, box.min.y + (box.max.y - box.min.y) * j / 2, box.max.z);
    q.subVectors(p, eye);
    q.z *= -1;
    let t = 1e9;
    for (const k of ["x", "y", "z"]) {
      const d = q[k];
      if (Math.abs(d) > 1e-6) t = Math.min(t, ((d > 0 ? r.hi : r.lo)[k] - p[k]) / d);
    }
    q.multiplyScalar(t).add(p).sub(r.at);
    const x = Math.abs(q.x), y = Math.abs(q.y), z = Math.abs(q.z);
    s.add(x >= y && x >= z ? q.x > 0 ? 0 : 1 : y >= z ? q.y > 0 ? 2 : 3 : q.z > 0 ? 4 : 5);
  }
  return [...s];
}

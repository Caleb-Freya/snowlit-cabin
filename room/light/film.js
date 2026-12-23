import * as T from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
export const film = { uPaneOpen: { value: 0 }, uMirror: { value: null }, uMirrorMatrix: { value: new T.Matrix4() }, uMirrorMix: { value: 0 } };
export function fittings(scene, named, maps, door) {
  const walnut = new T.MeshStandardMaterial({ color: 8804420, map: maps.brown_planks_09_diff, roughness: 0.47 }), gold = new T.MeshStandardMaterial({ color: 15118181, metalness: 0.72, roughness: 0.28 }), trim = new T.MeshStandardMaterial({ color: 4728871, roughness: 0.4 });
  function rail(group, m, x, y, z, w, h, d) {
    const obj = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    obj.position.set(x, y, z);
    group.add(obj);
    return obj;
  }
  for (const z of [-4.6, 0.7]) rail(scene, walnut, 5, 1.8, z, 0.075, 3.6, 0.055);
  for (const y of [0.04, 3.56]) rail(scene, walnut, 5, y, -1.95, 0.075, 0.08, 5.3);
  named.balloons_static?.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone(), a = g.attributes.position, p = new T.Vector3(), indices = [];
    const parent = Uint32Array.from({ length: a.count }, (_, i) => i), weld = /* @__PURE__ */ new Map(), bounds = /* @__PURE__ */ new Map();
    const find = (i) => {
      while (i !== parent[i]) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }
      return i;
    };
    for (let i = 0; i < a.count; i++) {
      const key = p.fromBufferAttribute(a, i).toArray().map((n) => Math.round(n * 1e4)).join("/");
      if (weld.has(key)) parent[i] = weld.get(key);
      else weld.set(key, i);
    }
    const idx = g.index?.array ?? Uint32Array.from({ length: a.count }, (_, i) => i);
    for (let i = 0; i < idx.length; i += 3) {
      const root = find(idx[i]);
      parent[find(idx[i + 1])] = root;
      parent[find(idx[i + 2])] = root;
    }
    for (let i = 0; i < a.count; i++) {
      const key = find(i);
      if (!bounds.has(key)) bounds.set(key, new T.Box3());
      bounds.get(key).expandByPoint(p.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld));
    }
    for (let i = 0; i < idx.length; i += 3) {
      const k = g.index ? g.index.getX(i) : i;
      bounds.get(find(k)).getCenter(p);
      if (p.y > 1.6 && (p.z < -3.32 || p.z > 2.02)) indices.push(k, g.index ? g.index.getX(i + 1) : i + 1, g.index ? g.index.getX(i + 2) : i + 2);
    }
    g.setIndex(indices);
    o.geometry = g;
  });
  named.window_static?.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone(), a = g.attributes.position;
    const p = new T.Vector3(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), n = new T.Vector3();
    const parent = Uint32Array.from({ length: a.count }, (_, i) => i), weld = /* @__PURE__ */ new Map();
    const find = (i) => {
      while (i !== parent[i]) {
        parent[i] = parent[parent[i]];
        i = parent[i];
      }
      return i;
    };
    for (let i = 0; i < a.count; i++) {
      const key = p.fromBufferAttribute(a, i).toArray().map((v) => Math.round(v * 5e3)).join("/");
      if (weld.has(key)) parent[i] = weld.get(key);
      else weld.set(key, i);
    }
    const idx = g.index?.array ?? Uint32Array.from({ length: a.count }, (_, i) => i);
    for (let i = 0; i < idx.length; i += 3) {
      const r = find(idx[i]);
      parent[find(idx[i + 1])] = r;
      parent[find(idx[i + 2])] = r;
    }
    const stats = /* @__PURE__ */ new Map();
    for (let i = 0; i < idx.length; i += 3) {
      const k = find(idx[i]);
      if (!stats.has(k)) stats.set(k, { total: 0, curved: 0, box: new T.Box3() });
      const st = stats.get(k);
      st.total++;
      v1.fromBufferAttribute(a, idx[i]).applyMatrix4(o.matrixWorld);
      v2.fromBufferAttribute(a, idx[i + 1]).applyMatrix4(o.matrixWorld);
      v3.fromBufferAttribute(a, idx[i + 2]).applyMatrix4(o.matrixWorld);
      st.box.expandByPoint(v1).expandByPoint(v2).expandByPoint(v3);
      n.crossVectors(v2.clone().sub(v1), v3.clone().sub(v1)).normalize();
      if (Math.abs(n.y) > 0.18 && Math.abs(n.z) > 0.18) st.curved++;
    }
    const drop = /* @__PURE__ */ new Set();
    for (const [k, st] of stats) {
      const c = st.box.getCenter(new T.Vector3());
      if (c.z > 1.85 && c.z < 2.85 && c.y > 1.55 && st.curved / st.total > 0.12) drop.add(k);
    }
    if (drop.size) {
      const keep = [];
      for (let i = 0; i < idx.length; i += 3) {
        if (drop.has(find(idx[i]))) {
          const cy = (a.getY(idx[i]) + a.getY(idx[i + 1]) + a.getY(idx[i + 2])) / 3;
          if (cy < 2) continue;
        }
        keep.push(idx[i], idx[i + 1], idx[i + 2]);
      }
      g.setIndex(keep);
      o.geometry = g;
    }
  });
  let wainscot = null;
  scene.traverse((o) => {
    if (!wainscot && o.isMesh && o.material?.userData?.label === "room:护墙板") wainscot = o;
  });
  if (wainscot && named.fireplace_static) {
    scene.updateMatrixWorld(true);
    let fpMinX = Infinity, fpMaxX = -Infinity;
    const v = new T.Vector3();
    named.fireplace_static.traverse((o) => {
      if (!o.isMesh) return;
      const p = o.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
        if (v.y > 0.05 && v.y < 1.05 && v.z > 3.15) {
          fpMinX = Math.min(fpMinX, v.x);
          fpMaxX = Math.max(fpMaxX, v.x);
        }
      }
    });
    const pos = wainscot.geometry.attributes.position;
    let rightMinX = Infinity, leftMaxX = -Infinity, backZ = -Infinity, frontZ = Infinity, topY = 0;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(wainscot.matrixWorld);
      if (v.z > 3.35) {
        backZ = Math.max(backZ, v.z);
        frontZ = Math.min(frontZ, v.z);
        topY = Math.max(topY, v.y);
        if (v.x > -1.2 && v.x < 1.2) rightMinX = Math.min(rightMinX, v.x);
        if (v.x < -2.5 && v.x > -4.2) leftMaxX = Math.max(leftMaxX, v.x);
      }
    }
    const addWainscotSpan = (x0, x1) => {
      const w = x1 - x0;
      if (w < 0.02 || w > 1.5) return;
      const cx = (x0 + x1) / 2, depth = Math.max(0.035, Math.min(0.065, backZ - frontZ)), wallBack = backZ;
      const railTop = topY - 0.012;
      const addBox = (y0, y1, d) => {
        const m = new T.Mesh(new T.BoxGeometry(w, y1 - y0, d), wainscot.material);
        m.position.set(cx, (y0 + y1) / 2, wallBack - d / 2);
        m.raycast = () => {
        };
        scene.add(m);
      };
      addBox(0, railTop - 0.042, depth * 0.58);
      addBox(0, 0.122, depth * 0.82);
      addBox(0.122, 0.144, depth * 0.7);
      addBox(railTop - 0.058, railTop - 0.028, depth * 0.72);
      addBox(railTop - 0.028, railTop, depth * 0.88);
    };
    if (Number.isFinite(rightMinX) && Number.isFinite(fpMaxX) && rightMinX > fpMaxX - 0.02) addWainscotSpan(fpMaxX - 0.08, rightMinX + 0.02);
    if (Number.isFinite(leftMaxX) && Number.isFinite(fpMinX) && leftMaxX < fpMinX + 0.02) addWainscotSpan(leftMaxX - 0.02, fpMinX + 0.08);
  }
  const torch = new T.PointLight(16746820, 2, 4, 2);
  torch.position.set(-1.9, 0.53, 2.85);
  scene.add(torch);
  door.slide = 0;
  door.sliding = false;
  return (dt, t) => {
    torch.intensity = 2.3 + 0.32 * Math.sin(t * 9.31 + Math.sin(t * 2.4)) + 0.13 * Math.sin(t * 18.1);
  };
}
export function reflection(scene, camera, renderer, light) {
  const proxy = new Reflector(new T.PlaneGeometry(), { textureWidth: 448, textureHeight: 252, multisample: 0, clipBias: 2e-3 });
  proxy.rotation.x = -Math.PI / 2;
  proxy.position.y = 0.015;
  proxy.updateMatrixWorld();
  const texture = proxy.getRenderTarget().texture;
  texture.generateMipmaps = true;
  texture.minFilter = T.LinearMipmapLinearFilter;
  film.uMirror.value = texture;
  const floor = [];
  scene.traverse((o) => {
    if (o.material?.userData?.finish === "floor") floor.push(o);
  });
  let frame = 0;
  return () => {
    const p = camera.position;
    film.uMirrorMix.value = light.state.quality === "high" && p.x < 5 && p.z > -4.7 ? 1 : 0;
    if (!film.uMirrorMix.value) {
      frame = 0;
      return;
    }
    if (frame++ % 4) return;
    camera.updateMatrixWorld();
    for (const o of floor) o.visible = false;
    proxy.onBeforeRender(renderer, scene, camera);
    film.uMirrorMatrix.value.copy(proxy.material.uniforms.textureMatrix.value).multiply(proxy.matrixWorld.clone().invert());
    for (const o of floor) o.visible = true;
  };
}

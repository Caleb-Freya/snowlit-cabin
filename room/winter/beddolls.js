import * as T from "three";
import { bunny } from "./bunny.js?v=pub1224d";
const DOLLS = [
  ["doll_bunny2", 3.095, 0.895, 2.7, 1.5708, 0.1, 0.39]
];
export const loadDolls = (loader) => Promise.all(DOLLS.map(([n]) => loader.loadAsync("./winter/" + n + ".glb").then((g) => g.scene).catch((e) => {
  console.warn("床上玩偶没载入", n, e);
  return null;
})));
export function bedDolls(scene, light, models) {
  const all = new T.Group();
  all.name = "bed_dolls";
  DOLLS.forEach(([name, x, y, z, yaw, lean, tall], i) => {
    const m = models[i];
    if (!m) return;
    const b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
    m.position.sub(new T.Vector3(c.x, b.min.y, c.z));
    const g = new T.Group();
    g.name = name;
    g.add(m);
    g.scale.setScalar(tall / s.y);
    g.position.set(x, y, z);
    g.rotation.order = "YXZ";
    g.rotation.set(0, yaw, lean);
    if (name === "doll_bunny2") bunny(m);
    else m.traverse((o) => {
      if (o.isMesh) {
        o.raycast = () => {
        };
        o.material.metalness = 0;
        o.material.roughness = 0.95;
        if (o.material.map) o.material.map.anisotropy = 8;
      }
    });
    all.add(g);
  });
  scene.add(all);
  light.adopt(all, { label: () => "sofa:床上玩偶", bake: "none" });
}

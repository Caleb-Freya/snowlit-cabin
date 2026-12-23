import * as T from "three";
export function conifers(scene, maps, named) {
  let seed = 142;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const verts = [], colors = [];
  function blade(x, y, z, dx, dy, dz, w, t) {
    verts.push(x - w, y, z, x + w, y + 3e-3, z, x + dx, y + dy, z + dz);
    for (const b of [0.41, 0.65, 1]) colors.push(0.11 * b * t, 0.18 * b * t, 0.079 * b * t);
  }
  for (let j = -3; j <= 3; j++) {
    const start = j === 0 ? 0 : Math.abs(j) * 0.053, dx = Math.sign(j) * 0.11, len = j === 0 ? 0.315 : 0.19 - start * 0.4;
    blade(0, 0, start, dx, 0.036, len, 9e-3, 0.48);
    for (let k = 0; k < 27; k++) {
      const f = k / 27, x = dx * f, y = 0.036 * f, z = start + len * f;
      blade(x, y, z, (k % 2 ? 1 : -1) * (0.025 + rnd() * 0.028) + dx * 0.17, rnd() * 0.029 - 6e-3, 0.032 + rnd() * 0.022, 4e-3, 0.58 + rnd() * 0.6);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const cluster = new T.InstancedMesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }), 860);
  cluster.raycast = () => {
  };
  cluster.name = "Abies • terminal shoots";
  let count = 0;
  const obj = new T.Object3D(), tone = new T.Color(), bulbs = Object.entries(named).filter(([n]) => /^bulb\d/.test(n)).map(([, o]) => o.getWorldPosition(new T.Vector3()));
  for (let i = 0; i < 21; i++) {
    const y = 0.28 + i * 0.113, r = 1.068 - y * 0.375;
    for (let k = 0; k < 12 + 30 * r; k++) {
      const a = 2.4 * k + 1.74 * i, s = 0.44 + rnd() * 0.32 + r * 0.12;
      obj.position.set(0.85 + Math.sin(a) * (r - 0.16), y + 0.075 * rnd(), 2.55 + Math.cos(a) * (r - 0.16));
      obj.rotation.set(-0.6 + rnd() * 0.83, a, rnd() * 1.8 - 0.9, "YXZ");
      obj.scale.setScalar(s);
      obj.updateMatrix();
      const tip = new T.Vector3(0, 0, 0.26).applyMatrix4(obj.matrix);
      let d = 0.3;
      for (const pt of bulbs) d = Math.min(d, tip.distanceToSquared(pt));
      const lamp = 0.016 / (d + 4e-3), v = 0.21 + rnd() * 0.3;
      cluster.setMatrixAt(count, obj.matrix);
      cluster.setColorAt(count++, tone.setRGB(v * 1.45 + lamp, v * 0.78 + 0.29 * lamp, v * 0.61 + 0.12 * lamp));
    }
  }
  cluster.count = count;
  scene.getObjectByName("winterTree")?.add(cluster);
  return (quality) => {
    cluster.visible = quality !== "low";
  };
}

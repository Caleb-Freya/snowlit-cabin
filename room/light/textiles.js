import * as T from "three";
export function drape(scene, maps) {
  const curve = new T.CatmullRomCurve3([[-2.58, 0.628], [-2.64, 0.647], [-2.729, 0.724], [-2.8, 0.734], [-2.89, 0.707], [-2.953, 0.624], [-2.97, 0.493], [-2.98, 0.316], [-2.984, 0.236]].map(([x, y]) => new T.Vector3(x, y, 0)));
  const geo = new T.PlaneGeometry(1, 1, 72, 84), a = geo.attributes.position, uv = geo.attributes.uv;
  const tint = [];
  for (let i = 0; i < a.count; i++) {
    const u = uv.getX(i), t = uv.getY(i), p = curve.getPointAt(t), v = curve.getTangentAt(t);
    const phase = u * 29 + 1.25 * Math.sin(t * 5 + u * 4) + 0.64 * Math.sin(12 * u), fold = 0.012 + 9e-3 * Math.sin(phase) + 5e-3 * Math.sin(phase * 2.3) + 3e-3 * Math.sin(phase * 3.8);
    const band = t > 0.925 && t < 0.942 || t > 0.951 && t < 0.959, hem = Math.min(u, 1 - u) < 0.029;
    const off = fold + (hem ? 5e-3 : 0);
    a.setXYZ(i, p.x + v.y * off, p.y - v.x * off + t ** 4 * (0.03 * Math.sin(7 * u) + 0.012 * Math.cos(phase)), -0.714 + u * 0.445 + 0.033 * Math.sin(6 * t + 2 * u) - 0.041 * t);
    const l = (0.76 + 0.21 * Math.sin(phase) + 0.08 * Math.sin(2.3 * phase)) * (1 - 0.35 * t);
    tint.push(l, band ? l * 0.34 : l * 0.82, band ? l * 0.23 : l * 0.63);
    uv.setXY(i, u * 0.94, t * 1.77);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(tint, 3));
  geo.computeVertexNormals();
  const mat = new T.MeshPhysicalMaterial({ side: T.DoubleSide, vertexColors: true, map: maps.rough_linen_diff, bumpMap: maps.rough_linen_diff, bumpScale: 2e-3, roughness: 0.91, sheen: 0.65, sheenColor: 16768696 });
  const shawl = new T.Mesh(geo, mat);
  shawl.name = "Alpaca • fine rib";
  scene.add(shawl);
  const fringe = new T.InstancedMesh(new T.CylinderGeometry(14e-4, 21e-4, 1, 5), new T.MeshLambertMaterial({ color: 13610630 }), 73);
  const o = new T.Object3D();
  for (let i = 0; i < 73; i++) {
    const len = 0.026 + 0.013 * Math.sin(i * 1.65);
    o.position.fromBufferAttribute(a, i);
    o.position.y -= len * 0.47;
    o.scale.y = len;
    o.rotation.x = 0.17 * Math.cos(i);
    o.updateMatrix();
    fringe.setMatrixAt(i, o.matrix);
  }
  scene.add(fringe);
  const fill = new T.PointLight(16766118, 1.35, 2.1, 2);
  fill.position.set(-3.48, 1.21, -0.91);
  scene.add(fill);
  return (dim) => {
    fill.intensity = dim * 1.35;
    mat.color.setScalar(0.24 + 0.76 * dim);
  };
}
export function soften(mesh) {
  const g = mesh.geometry, p = g.attributes.position, v = new T.Vector3(), inv = mesh.matrixWorld.clone().invert();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
    const { x, y, z } = v, a = Math.sin(8 * x - 3 * z), b = Math.sin(7 * z + 2 * x);
    const fold = 0.014 * Math.sin(x * 18 + 2 * b + z * 4) + 9e-3 * Math.sin(31 * z + 2 * a + 12 * x) + 45e-4 * Math.sin(61 * x + 2 * Math.sin(21 * z));
    v.y += T.MathUtils.smoothstep(y, 0.43, 0.79) * (fold + 0.018 * a * b);
    if (z < 1.19) v.z += 9e-3 * Math.sin(x * 24 + y * 3 + 0.4 * b);
    v.applyMatrix4(inv);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  p.needsUpdate = true;
  g.computeVertexNormals();
}

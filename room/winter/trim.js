import * as T from "three";
const v = T.Vector3;
function setMesh(parent, geo, material) {
  const m = new T.Mesh(geo, material);
  parent.add(m);
  m.raycast = () => {
  };
  return m;
}
export function trim(scene, maps) {
  const group = new T.Group();
  group.name = "Winter joinery";
  scene.add(group);
  let seed = 11417;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dummy = new T.Object3D(), c = new T.Color();
  function batch(geo, mat, max) {
    const obj = new T.InstancedMesh(geo, mat, max);
    obj.count = 0;
    obj.raycast = () => {
    };
    group.add(obj);
    return (x, y, z, r, w, h, d, color) => {
      dummy.position.set(x, y, z);
      dummy.scale.set(w, h, d);
      dummy.rotation.set(0, 0, r);
      dummy.updateMatrix();
      obj.setMatrixAt(obj.count, dummy.matrix);
      obj.setColorAt(obj.count++, color);
      obj.boundingSphere = null;
    };
  }
  const pine = batch(new T.PlaneGeometry(), new T.MeshBasicMaterial({ map: maps.pine_sprig, alphaTest: 0.41, side: T.DoubleSide }), 300);
  const bauble = batch(new T.SphereGeometry(1, 12, 9), new T.MeshBasicMaterial({}), 300);
  const lights = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 52; i++) {
      const a = Math.min(i / 31, 1) * Math.PI * 0.5;
      const x = -3.1 + 0.605 * side * Math.sin(a), y = 1.85 + 0.607 * Math.cos(a) - Math.max(0, i - 31) * 0.041;
      const r = Math.sin(i * 0.9) * 0.029;
      for (let j = -1; j < 2; j += 2) {
        const b = 0.67 + 0.66 * rand(), scale = 0.156 + rand() * 0.092;
        pine(x + side * r, y + r, -4.447 + rand() * 0.034, side * (a - 1.57) + j * 0.85, scale * 0.85, scale, 1, c.setRGB(0.164 * b, 0.115 * b, 0.11 * b));
      }
      if (i % 6 === 1) {
        for (let j = 0; j < 3; j++) {
          const sz = 0.01 + rand() * 9e-3;
          bauble(x + 0.031 * Math.cos(j * 2.1), y + 0.031 * Math.sin(j * 2.1), -4.392, 0, sz, sz, sz, c.setHex(j === 2 ? 13410652 : 9115927));
        }
      }
      if (i % 3 === 0 && (i || side === 1)) {
        const px = x + r, py = y + r;
        lights.push(px, py, -4.357);
        bauble(px, py, -4.372, 0, 9e-3, 0.011, 9e-3, c.setRGB(1.65, 1.11, 0.51));
      }
    }
  }
  const points = new T.BufferGeometry();
  points.setAttribute("position", new T.Float32BufferAttribute(lights, 3));
  const glints = new T.Points(points, new T.ShaderMaterial({
    blending: T.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    vertexShader: `void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(123.*projectionMatrix[1][1]/-q.z,6.,150.);}`,
    fragmentShader: `void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.475,.11,.4*exp(-13.*r)+.087*exp(-22.*r*r));}`
  }));
  glints.raycast = () => {
  };
  group.add(glints);
  const cup = scene.getObjectByName("cup"), tea = scene.getObjectByName("tea");
  if (false) {
    cup.material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec3 viewN,viewP;void main(){viewN=normalMatrix*normal;viewP=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(viewP,1.);}`,
      fragmentShader: `varying vec3 viewN,viewP;void main(){vec3 n=normalize(viewN);float f=1.-max(0.,dot(n,normalize(-viewP)));float stripe=pow(max(dot(n,normalize(vec3(-.74,.03,.67))),.0),118.);gl_FragColor=vec4(.93,.71,.46,.037+.45*f*f+.36*stripe);}`
    });
    tea.material = new T.MeshBasicMaterial({ color: 11364672, transparent: true, opacity: 0.82 });
    const rim = new T.MeshBasicMaterial({ color: 15780247 });
    setMesh(group, new T.TorusGeometry(0.064, 18e-4, 6, 50).rotateX(Math.PI * 0.5), rim).position.set(-1.65, 0.63, 0.7);
    setMesh(group, new T.CylinderGeometry(0.058, 0.057, 9e-3, 48), new T.MeshBasicMaterial({ color: 14263925 })).position.set(-1.65, 0.604, 0.7);
    for (let j = 0; j < 14; j++) {
      const a = j * 2.39;
      bauble(-1.65 + 0.041 * Math.cos(a), 0.475 + 0.012 * rand(), 0.7 + 0.041 * Math.sin(a), 0, 9e-3, 9e-3, 9e-3, c.setHex(3347981));
    }
  }
  const stitch = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    stitch.push(new v(-1.9 + (t - 0.5) * 1.505, 0.47 + 2e-3 * Math.sin(17 * t), -0.079 - 0.032 * Math.pow(2 * t - 1, 16)));
  }
  const cord = setMesh(group, new T.TubeGeometry(new T.CatmullRomCurve3(stitch), 64, 3e-3, 6, false), new T.MeshBasicMaterial({ color: 7615276 }));
  cord.name = "Cushion welt";
  const tinted = [cord.material];
  if (tea) tinted.push(tea.material);
  group.traverse((o) => {
    if (o.isMesh && !o.isInstancedMesh && o !== cord) tinted.push(o.material);
  });
  const colors = tinted.map((m) => m.color.clone());
  for (let j = -3; j <= 3; j++) {
    const x = j * 0.208;
    bauble(-1.9 + x, 0.786 - 0.29 * x * x, -0.753, 0, 0.014, 0.014, 9e-3, c.setHex(7019296));
    bauble(-1.898 + x, 0.79 - 0.29 * x * x, -0.744, 0, 6e-3, 4e-3, 2e-3, c.setHex(11821897));
  }
  return (level) => tinted.forEach((m, i) => m.color.copy(colors[i]).multiplyScalar(level));
}

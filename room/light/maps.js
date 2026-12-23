import * as T from "three";
const LAYER = 9;
const buffer = (w, h) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: true, generateMipmaps: false });
const project = (c) => new T.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
export function roomMaps(renderer, scene, movers, labelOf) {
  const isMover = (o) => {
    for (let p = o; p; p = p.parent) if (movers.includes(p)) return true;
    return false;
  };
  const fixed = { contact: [], fire: [] }, moving = [];
  scene.traverse((o) => {
    const label = o.isMesh && !o.isInstancedMesh && labelOf(o);
    if (!label) return;
    for (let p = o; p; p = p.parent) if (!p.visible) return;
    if (isMover(o)) {
      moving.push(o);
      return;
    }
    if (/^(room|walls|rug|window|fireplace|sock)/.test(label) || /白长毛|气球绳/.test(label)) return;
    fixed.fire.push(o);
    if (!/^(sofa|table|record|tree):/.test(label)) fixed.contact.push(o);
  });
  const cone = new T.Mesh(new T.ConeGeometry(1.02, 2.5, 24), new T.MeshBasicMaterial());
  cone.position.set(0.85, 1.5, 2.55);
  cone.updateMatrixWorld();
  const under = new T.OrthographicCamera(-4.75, 4.75, 4.1, -4.1, 0, 0.34);
  under.position.set(0.25, -0.02, -0.5);
  under.up.set(0, 0, -1);
  under.lookAt(0.25, 1, -0.5);
  const fire = new T.PerspectiveCamera(118, 1.5, 0.12, 12);
  fire.position.set(-1.9, 0.42, 2.98);
  fire.lookAt(-1.9, 0.3, 0);
  for (const c of [under, fire]) {
    c.layers.set(LAYER);
    c.updateMatrixWorld();
    c.updateProjectionMatrix();
  }
  const write = (vertex, fragment, equation) => new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: vertex,
    fragmentShader: fragment,
    ...equation ? { blending: T.CustomBlending, blendEquation: equation, blendSrc: T.OneFactor, blendDst: T.OneFactor, depthTest: false, depthWrite: false } : {}
  });
  const heightV = "varying float h;void main(){vec4 w=modelMatrix*vec4(position,1.);h=w.y;gl_Position=projectionMatrix*viewMatrix*w;}";
  const heightF = "varying float h;void main(){gl_FragColor=vec4(vec3(pow(clamp(1.-h/.30,0.,1.),1.6)),1.);}";
  const depthV = "varying float d;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);d=gl_Position.w;}";
  const depthF = "varying float d;void main(){gl_FragColor=vec4(vec3(d/12.),1.);}";
  const height = write(heightV, heightF), heightMax = write(heightV, heightF, T.MaxEquation);
  const depth = write(depthV, depthF), depthMin = write(depthV, depthF, T.MinEquation);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { map: { value: null }, step: { value: new T.Vector2() } },
    vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: "varying vec2 u;uniform sampler2D map;uniform vec2 step;void main(){if(step.x+step.y==0.){gl_FragColor=texture2D(map,u);return;}float s=0.,k=0.;for(int i=-8;i<=8;i++){float w=exp(-float(i*i)*.035);s+=w*texture2D(map,u+step*float(i)).r;k+=w;}gl_FragColor=vec4(vec3(s/k),1.);}"
  }));
  quad.frustumCulled = false;
  const flat = new T.Scene();
  flat.add(quad);
  const eye = new T.Camera();
  const draw = (view, camera, target, { material = null, clear = null } = {}) => {
    const keep = { target: renderer.getRenderTarget(), color: renderer.getClearColor(new T.Color()), alpha: renderer.getClearAlpha(), auto: renderer.autoClear, over: view.overrideMaterial, bg: view.background, fog: view.fog };
    view.overrideMaterial = material;
    view.background = null;
    view.fog = null;
    renderer.autoClear = false;
    renderer.setRenderTarget(target);
    if (clear !== null) {
      renderer.setClearColor(clear, 1);
      renderer.clear();
    }
    renderer.render(view, camera);
    view.overrideMaterial = keep.over;
    view.background = keep.bg;
    view.fog = keep.fog;
    renderer.autoClear = keep.auto;
    renderer.setClearColor(keep.color, keep.alpha);
    renderer.setRenderTarget(keep.target);
  };
  const only = (items, fn) => {
    items.forEach((o) => o.layers.enable(LAYER));
    fn();
    items.forEach((o) => o.layers.disable(LAYER));
  };
  const copy = (from, to, x = 0, y = 0) => {
    quad.material.uniforms.map.value = from.texture;
    quad.material.uniforms.step.value.set(x, y);
    draw(flat, eye, to);
  };
  const c0 = buffer(768, 664), c1 = buffer(768, 664), contact = buffer(768, 664), d0 = buffer(768, 512), shade = buffer(768, 512);
  scene.add(cone);
  only(fixed.contact, () => draw(scene, under, c0, { material: height, clear: 0 }));
  only([...fixed.fire, cone], () => draw(scene, fire, d0, { material: depth, clear: 16777215 }));
  scene.remove(cone);
  cone.geometry.dispose();
  cone.material.dispose();
  function refresh() {
    copy(c0, contact);
    copy(d0, shade);
    if (moving.length) only(moving, () => {
      draw(scene, under, contact, { material: heightMax });
      draw(scene, fire, shade, { material: depthMin });
    });
    copy(contact, c1, 1.2 / 768, 0);
    copy(c1, contact, 0, 1.2 / 664);
  }
  refresh();
  return {
    contact: contact.texture,
    contactMatrix: project(under),
    fire: shade.texture,
    fireMatrix: project(fire),
    refresh,
    counts: { 接触: fixed.contact.length, 挡火: fixed.fire.length, 会动: moving.length },
    dispose() {
      for (const x of [c0, c1, contact, d0, shade, height, heightMax, depth, depthMin, quad.geometry, quad.material]) x.dispose();
    }
  };
}
export function nearestBulbs(mesh, bulbs) {
  const g = mesh.geometry;
  if (g.attributes.bulbA || !bulbs.length) return;
  const n = g.attributes.position.count, parent = Uint32Array.from({ length: n }, (_, i) => i), index = g.index.array;
  const find = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  for (let i = 0; i < index.length; i += 3) {
    const r = find(index[i]);
    parent[find(index[i + 1])] = r;
    parent[find(index[i + 2])] = r;
  }
  const at = /* @__PURE__ */ new Map(), world = [];
  for (let i = 0; i < n; i++) {
    const v = new T.Vector3().fromBufferAttribute(g.attributes.position, i).applyMatrix4(mesh.matrixWorld);
    world.push(v);
    const k = v.toArray().map((x) => Math.round(x * 2e3)).join();
    if (at.has(k)) parent[find(i)] = find(at.get(k));
    else at.set(k, i);
  }
  const balls = /* @__PURE__ */ new Map();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    if (!balls.has(r)) balls.set(r, []);
    balls.get(r).push(i);
  }
  const out = [0, 1, 2].map(() => new Float32Array(n * 3));
  for (const ids of balls.values()) {
    const c = ids.reduce((s, i) => s.add(world[i]), new T.Vector3()).divideScalar(ids.length);
    const near = [...bulbs].sort((p, q) => p.distanceToSquared(c) - q.distanceToSquared(c)).slice(0, 3);
    ids.forEach((i) => out.forEach((o, k) => (near[k] || near[0]).toArray(o, i * 3)));
  }
  ["bulbA", "bulbB", "bulbC"].forEach((name, k) => g.setAttribute(name, new T.BufferAttribute(out[k], 3)));
}

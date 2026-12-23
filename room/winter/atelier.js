import * as T from "three";
import { radialTex } from "./softmap.js?v=pub1224d";
const milk = new T.Color("#dec09e");
export function cutValance(mesh) {
  const g = mesh.geometry;
  const kept = [];
  const index = g.index.array;
  const vertices = g.attributes.position;
  for (let i = 0; i < index.length; i += 3) {
    if (vertices.getY(index[i]) < 1.7) kept.push(index[i], index[i + 1], index[i + 2]);
  }
  g.setIndex(kept);
}
function scallopedCanopy(root) {
  const positions = [], indices = [], coords = [], sides = [];
  const steps = 352, rows = 14;
  const startY = 2.183;
  for (let side = 0; side < 4; side++) {
    const across = side % 2 === 0;
    const sign = side < 2 ? -1 : 1;
    const start = positions.length / 3;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const drop = Math.pow(Math.abs(Math.sin(Math.PI * u * 4)), 0.69);
        const height = 0.134 + 0.123 * drop;
        const phase = 2 * Math.PI * (u * 32 + 0.1 * Math.sin(u * 13));
        const fold = (9e-3 + 0.012 * t) * Math.sin(phase) + 3e-3 * Math.sin(phase * 2);
        const margin = T.MathUtils.smoothstep(Math.min(u, 1 - u), 0, 0.041);
        const depth = 0.023 + margin * (0.012 * Math.sin(Math.PI * t) + fold);
        const x = across ? (u - 0.5) * 2.376 : sign * (1.165 + depth);
        const z = across ? sign * (1.243 + depth) : (u - 0.5) * 2.532;
        positions.push(3.35 + x, startY - height * t, 2.3 + z);
        coords.push(u, t);
        sides.push(across ? 1 : 0);
        if (j && i) {
          const k = start + j * (steps + 1) + i;
          indices.push(k - steps - 2, k - 1, k, k - steps - 2, k, k - steps - 1);
        }
      }
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new T.Float32BufferAttribute(coords, 2));
  geom.setAttribute("across", new T.Float32BufferAttribute(sides, 1));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  const trim = new T.Mesh(geom, canopyCloth(true));
  trim.name = "ivoryValance";
  root.add(trim);
}
export function canopyCloth(valance = false) {
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      fabric: { value: milk.clone() },
      valance: { value: valance },
      level: { value: 1 }
    },
    defines: valance ? { TRIM: 1 } : {},
    vertexShader: `
      #ifdef TRIM
        attribute float across;
        varying float direction;
      #endif
      varying vec3 world;
      varying vec3 crease;
      varying vec2 tex;
      void main() {
        world = (modelMatrix * vec4(position,1.)).xyz;
        crease = normalize(mat3(modelMatrix)*normal);
        tex = uv;
        #ifdef TRIM
          direction = across;
        #endif
        gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 world;
      varying vec3 crease;
      varying vec2 tex;
      uniform vec3 fabric;
      #ifdef TRIM
        varying float direction;
      #endif
      uniform bool valance;
      uniform float level;
      void main() {
        vec3 n = normalize(crease);
        float alongX=0.;
        #ifdef TRIM
          alongX=direction;
        #endif
        float depth = mix(abs(n.x),abs(n.z),alongX);
        float shade = .32 + .405*pow(depth,1.44);
        float height = smoothstep(.18,1.75,world.y);
        shade *= .83+.17*height;
        float tie = exp(-pow((abs(world.y-1.20))/.085,2.));
        shade *= 1.-.21*tie;
        shade *= 1.-.19*smoothstep(2.047,2.17,world.y);
        shade *= .98+.037*sin(2.4*world.z+world.x);
        if(!valance)shade*=1.-.27*smoothstep(1.84,2.06,world.y);
        vec2 thread = vec2(world.x+world.z,world.y)*1250.;
        vec2 grain = sin(thread)*clamp(1.0-fwidth(thread)*.25,0.,1.);
        vec3 color = fabric*shade*(1.+.027*(grain.x+grain.y));
        #ifdef TRIM
          float fold=max(.018, fwidth(tex.y));
          float hem=1.-smoothstep(.014,.014+fold,abs(tex.y-.92));
          float edge=1.-smoothstep(.009,.009+fold,abs(tex.y-.968));
          float braid=1.-smoothstep(.008,.008+fold,abs(tex.y-.084));
          color*=1.-.25*hem+.22*edge;
          color=mix(color,color*vec3(1.32,1.04,.72),braid);
        #endif
        gl_FragColor=vec4(color*level,1.);
        #include <colorspace_fragment>
      }`
  });
  material.name = "Ivory woven canopy";
  return material;
}
export function tuckPanels(panel) {
  const geometry = panel.geometry;
  const position = geometry.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i);
    const inset = T.MathUtils.smoothstep(y, 1.79, 2.11) * 0.082;
    const x = position.getX(i);
    position.setX(i, x - Math.sign(x) * inset);
  }
  geometry.computeVertexNormals();
}
function haloMap() {
  return radialTex([[0, 1], [0.13, 0.68], [0.34, 0.25], [0.58, 0.08], [1, 0]].map(([t, a]) => [t, [255, 255, 255, 255 * a]]));
}
const haze = haloMap();
function halo(group, size, opacity, tint) {
  const light = new T.Sprite(new T.SpriteMaterial({
    map: haze,
    color: tint,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: T.AdditiveBlending
  }));
  light.scale.setScalar(size);
  light.raycast = () => {
  };
  group.add(light);
  return light;
}
function makeFinial() {
  const group = new T.Group();
  group.name = "star";
  const vertices = [], colors = [];
  function tri(a, b, c, ca, cb, cc) {
    vertices.push(...a, ...b, ...c);
    for (const tint of [ca, cb, cc]) colors.push(...new T.Color(tint).toArray());
  }
  function corner(i, scale, z) {
    const angle = Math.PI / 2 + i * Math.PI / 5;
    const r = scale * (i % 2 ? 0.088 : 0.207);
    return [Math.cos(angle) * r, Math.sin(angle) * r * 1.04, z];
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const high = i % 2 === 0;
      const a = corner(i, 1, 8e-3 * side), b = corner(i + 1, 1, 8e-3 * side);
      const p = corner(i, 0.94, 0.016 * side), q = corner(i + 1, 0.94, 0.016 * side);
      const mid = [0, 0, side * 0.079];
      const bright = high ? "#fce6ae" : "#d99740";
      const rim = high ? "#edb76a" : "#b8782e";
      tri(a, b, q, rim, rim, bright);
      tri(a, q, p, rim, bright, bright);
      const near = corner(i, 0.44, 0.0513 * side);
      const next = corner(i + 1, 0.44, 0.0513 * side);
      const face = high ? "#f9d48a" : "#f1ab51";
      const core = high ? "#ffeece" : "#ffda90";
      tri(p, q, near, face, bright, core);
      tri(near, q, next, core, bright, core);
      tri(near, next, mid, core, core, "#fff5d4");
      if (side === 1) {
        const ar = corner(i, 1, -8e-3), br = corner(i + 1, 1, -8e-3);
        tri(a, ar, b, rim, "#ab6928", bright);
        tri(b, ar, br, bright, "#ab6928", rim);
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const glass = new T.Mesh(geometry, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }));
  group.add(glass);
  const gold = new T.MeshBasicMaterial({ color: "#e2ac59" });
  const socket = new T.Mesh(new T.CylinderGeometry(0.016, 0.027, 0.135, 16), gold);
  socket.position.y = -0.149;
  group.add(socket);
  for (let i = 0; i < 4; i++) {
    const trim = new T.Mesh(new T.TorusGeometry(0.021 + i * 19e-4, 28e-4, 6, 22), gold);
    trim.position.y = -0.145 - 0.014 * i;
    trim.rotation.x = Math.PI / 2;
    group.add(trim);
  }
  const glow = halo(group, 0.92, 0.31, "#ffc26c");
  const aura = halo(group, 0.54, 0.24, "#ffe1a0");
  const pin = halo(group, 0.25, 0.09, "#ffdfa1");
  pin.position.z = 0.084;
  return { group, update(t, energy, level = 1) {
    const breath = 0.5 + 0.5 * Math.sin(t * 1.11 + 0.5);
    glass.material.color.setScalar((0.9 + 0.068 * breath) * level);
    glow.material.opacity = (0.27 + 0.064 * breath + 0.035 * energy) * level;
    aura.material.opacity = (0.125 + 0.055 * breath) * level;
    pin.material.opacity = (0.035 + 0.012 * breath) * level;
  } };
}
export function miniatureStar() {
  const star = makeFinial();
  star.group.rotation.y = 0.13;
  star.group.position.set(0, 2.52, 6e-3);
  star.update(0, 0);
  return star.group;
}
function fairyLights(parent, sources, tree, hearth = false) {
  const geometry = new T.InstancedBufferGeometry();
  const quad = new T.PlaneGeometry(1, 1);
  geometry.index = quad.index;
  geometry.setAttribute("position", quad.getAttribute("position"));
  geometry.setAttribute("uv", quad.getAttribute("uv"));
  const coords = [], params = [];
  sources.forEach((bulb, i) => {
    coords.push(...bulb.getWorldPosition(new T.Vector3()).toArray());
    params.push(i * 5.134, i % 9 === 0 && tree ? 1 : 0);
    if (!hearth) bulb.visible = false;
  });
  geometry.setAttribute("anchor", new T.InstancedBufferAttribute(new Float32Array(coords), 3));
  geometry.setAttribute("phase", new T.InstancedBufferAttribute(new Float32Array(params), 2));
  geometry.instanceCount = sources.length;
  const heights = sources.map((_, i) => coords[i * 3 + 1]);
  const bottom = Math.min(...heights), span = Math.max(...heights) - bottom;
  const material = new T.ShaderMaterial({
    defines: tree ? { TREE_WAVE: 1 } : hearth ? { HEARTH: 1 } : {},
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { heightBand: { value: new T.Vector2(bottom, span) }, time: { value: 0 }, energy: { value: 0 }, size: { value: tree ? 0.192 : hearth ? 0.21 : 0.116 }, amount: { value: tree || hearth ? 1 : 0.82 } },
    vertexShader: `
      attribute vec3 anchor;
      attribute vec2 phase;
      uniform float time, energy, size;
      uniform vec2 heightBand;
      varying vec2 st;
      varying vec2 flicker;
      void main(){
        st=uv-.5;
        vec4 pos=modelViewMatrix*vec4(anchor,1.);
        pos.xy+=position.xy*size;
        gl_Position=projectionMatrix*pos;
        #ifdef TREE_WAVE
          float h=clamp((anchor.y-heightBand.x)/max(.01,heightBand.y),0.,1.);
          float cycle=mod(time,10.);
          float age=cycle-5.2*h;
          float lit=smoothstep(0.,1.3,age)*(1.-smoothstep(7.6,10.,cycle));
          float pulse=.5+.5*cos(time*1.256637-2.2*h+.22*sin(phase.x));
          float crest=exp(-2.6*(age-1.18)*(age-1.18));
          flicker=vec2(.065+lit*(.82+.61*pulse+.65*crest)+.22*energy,phase.y);
        #elif defined(HEARTH)
          flicker=vec2(energy,0.);
        #else
          float breath=.5-.5*cos(1.256637*time+.30*sin(phase.x));
          flicker=vec2(.24+1.18*breath,phase.y);
        #endif
      }`,
    fragmentShader: `
      varying vec2 st;
      varying vec2 flicker;
      uniform float amount;
      void main(){
        float d=length(st);
        float w=min(.095,fwidth(d)*.56);
        float bead=1.-smoothstep(.078-w,.086+w,d);
        float glow=exp(-9.0*d)*(1.-smoothstep(.35,.5,d));
        vec3 hue=mix(vec3(1.0,.738,.427),vec3(.89,.165,.065),flicker.y);
        #if defined(TREE_WAVE) || defined(HEARTH)
          float core=1.-smoothstep(.054-w,.062+w,d);
          vec3 radiance=hue*core*1.35+vec3(.66,.288,.073)*glow;
          gl_FragColor=vec4(radiance*flicker.x,amount);
        #else
          gl_FragColor=vec4(hue*bead+vec3(.36,.175,.052)*glow,amount*flicker.x);
        #endif
      }`
  });
  const lights = new T.Mesh(geometry, material);
  lights.frustumCulled = false;
  lights.raycast = () => {
  };
  parent.add(lights);
  return lights;
}
export function dressRoom(root, named, bulbs, curtains, classic = true) {
  const tree = new T.Group();
  tree.name = "winterTree";
  root.add(tree);
  for (const item of [named.pine, named.tree_static]) if (item) tree.add(item);
  const topper = makeFinial();
  topper.group.position.copy(named.star.position);
  topper.group.position.y = 2.867;
  topper.group.rotation.y = Math.PI + 0.13;
  named.star.visible = false;
  tree.add(topper.group);
  const dust = new T.BufferGeometry();
  const points = new T.BufferAttribute(new Float32Array(48 * 3), 3);
  dust.setAttribute("position", points);
  const flecks = new T.Points(dust, new T.PointsMaterial({
    map: haze,
    size: 0.055,
    color: "#ffe5a6",
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending
  }));
  flecks.frustumCulled = false;
  tree.add(flecks);
  const strand = fairyLights(tree, bulbs, true);
  strand.name = "Tree wave";
  function mantel(pattern, period, offset) {
    const group = Object.entries(named).filter(([n]) => pattern.test(n)).map(([, o]) => o);
    if (!group.length) return () => {
    };
    const lens = new T.MeshBasicMaterial();
    for (const o of group) o.material = lens;
    const halos = fairyLights(root, group, false, true);
    halos.name = "Mantel " + period;
    return (t) => {
      const b = 0.5 - 0.5 * Math.cos(t * 2 * Math.PI / period + offset);
      const k = 0.28 + 1.28 * b;
      lens.color.setRGB(1.42 * k, 0.79 * k, 0.26 * k);
      halos.material.uniforms.energy.value = k;
    };
  }
  const wreath = mantel(/^wbulb/, 6.8, 0.3);
  const mantelRow = mantel(/^g_bulb/, 7.6, 1.65);
  const garland = fairyLights(root, curtains, false);
  if (classic) scallopedCanopy(root);
  const mapped = /* @__PURE__ */ new Map(), cloth = /* @__PURE__ */ new Set();
  const lamps = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    const mat = o.material;
    if (o.visible && mat.isShaderMaterial && mat.name === "Ivory woven canopy" && mat.uniforms?.level) cloth.add(mat);
    if (mat.userData.bakedTint) {
      const base = mat.color.clone();
      const retention = /^(tree|fireplace|sock)/.test(mat.userData.label) ? 0.78 : 0.27;
      mapped.set(mat, { base, retention });
    }
    if (/^(sc_.*|lily.*|t_lily)_bulb$/.test(o.name)) {
      const blob = halo(root, o.name === "t_lily_bulb" ? 0.42 : 0.59, 0.16, "#ffc47a");
      blob.position.copy(o.getWorldPosition(new T.Vector3()));
      blob.position.y -= 0.034;
      lamps.push(blob);
    }
  });
  let dim = 1;
  return {
    update(dt, t, off, shake) {
      tree.position.x = shake > 0 ? 0.014 * shake * Math.sin(28 * t) : 0;
      const cycle = t % 10;
      const crown = T.MathUtils.smoothstep(cycle, 5.9, 7.15) * (1 - T.MathUtils.smoothstep(cycle, 7.6, 10));
      topper.update(t, shake, 0.29 + 0.99 * crown);
      wreath(t);
      mantelRow(t);
      flecks.visible = shake > 0;
      if (flecks.visible) {
        const k = 1 - shake;
        for (let i = 0; i < points.count; i++) {
          const y = 0.74 + 1.86 * (i * 0.618 % 1);
          const radius = 1.27 - 0.39 * y + 0.25 * k;
          const angle = i * 3.73 + 0.13 * k;
          points.setXYZ(i, 0.85 + radius * Math.cos(angle), y + 0.24 * k - 0.78 * k * k, 2.55 + radius * Math.sin(angle));
        }
        points.needsUpdate = true;
        flecks.material.opacity = 1.8 * Math.sin(Math.PI * k);
      }
      strand.material.uniforms.time.value = t;
      strand.material.uniforms.energy.value = shake;
      garland.material.uniforms.time.value = t;
      const next = T.MathUtils.damp(dim, off ? 0 : 1, globalThis.__dimRate || 3.2, dt);
      if (Math.abs(next - dim) < 2e-5) return;
      dim = next;
      mapped.forEach(({ base, retention }, mat) => mat.color.copy(base).multiplyScalar(T.MathUtils.lerp(retention, 1, dim)));
      for (const mat of cloth) mat.uniforms.level.value = 0.28 + 0.72 * dim;
      for (const lamp of lamps) lamp.material.opacity = 0.16 * dim;
      garland.material.uniforms.amount.value = 0.82 * (0.42 + 0.58 * dim);
    }
  };
}
export function bakedSurface(source) {
  const label = source.name;
  const map = source.emissiveMap;
  map.colorSpace = T.SRGBColorSpace;
  const material = new T.MeshBasicMaterial({ map, side: T.DoubleSide });
  material.userData = { bakedTint: true, label };
  const tint = material.color;
  tint.setRGB(0.99, 0.945, 1.08);
  if (/^bed:/.test(label)) tint.setRGB(1.47, 1.36, 1.49);
  if (label.includes("Blush") || label.includes("被套棉")) tint.setRGB(1.7, 1.57, 1.87);
  if (label.includes("Blush pink satin")) tint.setRGB(1.95, 1.45, 1.78);
  if (label.includes("墙纸")) tint.setRGB(0.96, 0.98, 1.17);
  if (/^sofa:/.test(label)) tint.setRGB(1.75, 1.49, 1.65);
  if (/^tree:/.test(label)) tint.setRGB(1.2, 1.08, 1.12);
  if (/^(gift|friends|props|rug|table)/.test(label)) tint.setRGB(1.59, 1.45, 1.62);
  if (/^balloons/.test(label)) tint.setRGB(0.86, 0.83, 0.9);
  if (label === "room:地板") tint.setRGB(1.26, 1.28, 1.53);
  if (label.includes("草莓绒")) {
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = "varying vec3 velNormal; varying vec3 velPoint;\n" + shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        velNormal=normalize(mat3(modelMatrix)*normal);
        velPoint=(modelMatrix*vec4(position,1.)).xyz;
      `
      );
      shader.fragmentShader = "varying vec3 velNormal; varying vec3 velPoint;\n" + shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
        #include <map_fragment>
        vec3 n=normalize(velNormal);
        float velvet=pow(1.-abs(dot(n,normalize(cameraPosition-velPoint))),3.);
        float fill=.22+.38*max(0.,dot(n,normalize(vec3(1.,1.,-.55))))+.44*velvet;
        float occlusion=smoothstep(-.01,.8,velPoint.y)*.8+.2;
        diffuseColor.rgb+=vec3(.105,.023,.034)*fill*occlusion*diffuse.r;
      `
      );
    };
  }
  return material;
}

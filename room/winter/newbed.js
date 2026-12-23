import * as T from "three";
const OLD = /^(bed_|duvet|sheet$|curtain_(?!bulb)|canopy|sleepy_crab|skirt)/i;
export const BED = { at: [3.34, 2.304], wide: 2.63, yaw: Math.PI / 2 };
export function hideOldBed(scene) {
  const old = [];
  scene.traverse((o) => {
    if (!o.isMesh) return;
    let n = o, hit = false;
    while (n && n !== scene) {
      if (OLD.test(n.name || "")) {
        hit = true;
        break;
      }
      n = n.parent;
    }
    if (hit || /R1 ivory cotton and velvet|^bed:|^Carved walnut$/.test(o.material?.name || "") || /^bed:/.test(o.material?.userData?.label || "")) {
      old.push([o, o.visible, o.raycast]);
      o.visible = false;
      o.raycast = () => {
      };
    }
  });
  return () => {
    for (const [o, v, r] of old) {
      o.visible = v;
      o.raycast = r;
    }
  };
}
export function dressBed(scene, named, light, model) {
  if (!model) return;
  const h = new T.Group();
  h.name = "new_bed";
  h.add(model);
  model.rotation.y = BED.yaw;
  const b = new T.Box3().setFromObject(model), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
  model.position.sub(new T.Vector3(c.x, b.min.y, c.z));
  h.scale.set(BED.wide / s.x, 2.58 / s.y, 2.37 / s.z);
  h.position.set(BED.at[0], 4e-3, BED.at[1]);
  model.traverse((o) => {
    if (o.isMesh) {
      if (o.material.map) o.material.map.anisotropy = 8;
      o.material.metalness = 0;
      o.material.roughness = 0.62;
    }
  });
  model.getObjectByName("bed").material.side = T.DoubleSide;
  restoreDetails(model);
  named.balloons_static?.traverse((o) => {
    if (!o.isMesh || !o.material.userData.label?.includes("气球绳")) return;
    o.updateWorldMatrix(true, false);
    const g = o.geometry.clone(), a = g.attributes.position, v = new T.Vector3(), keep = [];
    const idx = g.index?.array ?? Uint32Array.from({ length: a.count }, (_, i) => i);
    for (let i = 0; i < idx.length; i += 3) {
      let inside = false;
      for (let j = i; j < i + 3; j++) {
        v.fromBufferAttribute(a, idx[j]).applyMatrix4(o.matrixWorld);
        if (v.y < 2.44 && Math.abs(v.x - BED.at[0]) < 0.99 && Math.abs(v.z - BED.at[1]) < 1.06) inside = true;
      }
      if (!inside) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    g.setIndex(keep);
    o.geometry = g;
  });
  scene.add(h);
  light.adopt(h, { label: () => "sofa:新床", bake: "none", tint: [0.98, 1.02, 1.16] });
  return h;
}
function restoreDetails(model) {
  const source = model.getObjectByName("bed");
  if (!source?.isMesh) return;
  const cloth = model.getObjectByName("PleatedReturn");
  if (cloth) {
    cloth.material.roughness = 0.84;
    cloth.material.color.setRGB(0.72, 0.564, 0.446);
  }
  const finish = (m, id, code) => {
    m.onBeforeCompile = (s) => {
      s.vertexShader = "varying vec3 localBed;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nlocalBed=position;");
      s.fragmentShader = "varying vec3 localBed;\n" + s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n" + code);
    };
    m.customProgramCacheKey = () => id;
  };
  finish(source.material, "bed-bow-1220", `
    vec3 pB=localBed;
    bool frontB=pB.x>.323 && abs(pB.z+.033)<.049;
    bool sideB=abs(pB.x)<.07 && abs(pB.z)>.335;
    bool bowB=(frontB||sideB)&&pB.y>.776&&pB.y<.88;
    bool tieB=abs(pB.z)>.28 && abs(pB.x)>.25 && pB.y>.315 && pB.y<.466;
    vec3 colB=diffuseColor.rgb;
    // Keep UV seam shadows within the ivory quilt's tonal range.
    if(pB.y>.255 && pB.y<.385 && abs(pB.z)<.296 && pB.x>-.225 && pB.x<.353){
      float clothFade=smoothstep(.255,.284,pB.y)*(1.-smoothstep(.363,.385,pB.y));
      diffuseColor.rgb=mix(colB,max(colB,vec3(.41,.305,.215)),clothFade);
    }
    bool footTie=pB.x>.248 && pB.x<.343 && abs(pB.z)>.274 && pB.y>.309 && pB.y<.48;
    if(footTie){
      float band=1.-smoothstep(.010,.011,abs(pB.y-.421+.002*sin(69.*pB.x)));
      float oldRed=1.-smoothstep(.55,.78,colB.g/max(.001,colB.r));
      vec3 ivory=mix(colB,vec3(.76,.57,.41),oldRed);
      diffuseColor.rgb=mix(ivory,vec3(.40,.023,.054)*(.94+.06*cos(460.*pB.y)),band);
    }else if(bowB || tieB){
      float redB=1.-smoothstep(.105,.215,colB.g);
      float wineB=redB*smoothstep(.45,1.50,(colB.r+.02)/(colB.g+.01));
      if(tieB&&!bowB) wineB*=smoothstep(.88,1.23,(colB.b+.002)/(colB.g+.002));
      float lxB=dot(colB,vec3(.4,.48,.12));
      float foldB=.78+.22*abs(dot(normalize(vNormal),normalize(vec3(-.6,.8,.4))));
      vec3 silkB=(vec3(.29,.012,.032)+vec3(.64,.140,.17)*sqrt(lxB))*foldB;
      diffuseColor.rgb=mix(colB,silkB,wineB);
    }
  `);
  const lining = new T.PlaneGeometry(0.758, 0.709, 84, 92);
  const lpos = lining.attributes.position;
  for (let i = 0; i < lpos.count; i++) {
    const u = lpos.getX(i) / 0.379, v = lpos.getY(i) / 0.3545;
    const sag = (1 - u * u) * (1 - v * v);
    const h = 0.906 - 9e-3 * sag + 13e-4 * Math.sin(41 * v + u) * (0.28 + u * u) + 8e-4 * Math.sin(37 * u + v);
    lpos.setXYZ(i, lpos.getX(i) - 0.026, h, lpos.getY(i) - 0.012);
  }
  lining.computeVertexNormals();
  const sateen = new T.MeshStandardMaterial({ color: 13872262, roughness: 0.88, side: T.DoubleSide });
  finish(sateen, "ivory-lining", `
    float hem=max(abs((localBed.x+.026)/.379),abs((localBed.z+.012)/.3545));
    diffuseColor.rgb*=1.-.19*smoothstep(.68,1.,hem);
    diffuseColor.rgb*=1.-.25*(1.-smoothstep(.001,.005,abs(hem-.918)));
  `);
  mesh(model, "CanopyLining", lining, sateen);
  const wood = new T.MeshStandardMaterial({ color: 8471849, roughness: 0.48 });
  finish(wood, "turned-walnut-1220", `
    vec3 wB=localBed;
    float ringB=atan(wB.x,wB.z);
    float grainB=ringB*19.+sin(42.*wB.y+ringB*4.)*.82+sin(18.*wB.y+ringB*5.)*.94;
    float toneB=.88+.115*sin(grainB)+.058*sin(grainB*3.+sin(grainB))+.041*sin(ringB*6.+wB.y*14.);
    diffuseColor.rgb*=toneB;
  `);
  const profile = [[0.022, 0.184], [0.028, 0.199], [0.028, 0.298], [0.031, 0.307], [0.036, 0.31], [0.039, 0.313], [0.04, 0.318], [0.04, 0.323], [0.038, 0.327], [0.034, 0.331], [0.03, 0.333], [0.024, 0.337], [0.024, 0.339], [0.024, 0.341], [0.022, 0.344], [0.021, 0.348], [0.022, 0.352], [0.025, 0.357], [0.027, 0.365], [0.028, 0.376], [0.028, 0.394], [0.026, 0.426], [0.024, 0.468], [0.022, 0.535], [0.021, 0.63], [0.0195, 0.719], [0.0185, 0.821], [0.017, 0.85], [0.019, 0.858], [0.019, 0.862], [0.016, 0.867], [0.012, 0.873]];
  const spindle = new T.LatheGeometry(profile.map((v) => new T.Vector2(...v)), 64);
  const satin = new T.MeshStandardMaterial({ color: 10890824, roughness: 0.49, side: T.DoubleSide });
  const foldMat = new T.MeshStandardMaterial({ color: 9249339, roughness: 0.56, side: T.DoubleSide });
  for (const m of [satin, foldMat]) finish(m, "silk-fold-1220", `
    vec3 satinN=normalize(vNormal);
    float sheenB=pow(abs(dot(satinN,normalize(vec3(-.35,.6,.76)))),6.);
    float ribB=.91+.09*sin(localBed.y*380.);
    diffuseColor.rgb=diffuseColor.rgb*ribB*(.84+.33*abs(satinN.x)) + vec3(.19,.045,.062)*sheenB;
  `);
  function mesh(parent, name, geometry, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geometry, material);
    m.name = name;
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function strip(g, name, fn, nu, nv, m = satin) {
    const pts = [], idx = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      pts.push(...fn(i / nu, 2 * j / nv - 1));
      if (i < nu && j < nv) {
        const a = i * (nv + 1) + j, b = a + nv + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return mesh(g, name, geo, m);
  }
  const { sin, cos, PI } = Math;
  const silk = new T.MeshStandardMaterial({ color: 13020307, roughness: 0.63, side: T.DoubleSide });
  const clock = { value: 0 };
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) model.parent.userData.drapeTime = clock;
  silk.customProgramCacheKey = () => "hem-1";
  silk.onBeforeCompile = (s) => {
    s.uniforms.drapeTime = clock;
    s.vertexShader = "uniform float drapeTime; varying vec3 drapeP;\n" + s.vertexShader.replace("#include <begin_vertex>", `
     #include <begin_vertex>
     drapeP=position;
     float loose=smoothstep(.005,.10,position.y)*(1.-smoothstep(.15,.32,position.y));
     transformed.z+=loose*.0012*sin(drapeTime*.87+position.x*21.+position.y*10.);
    `);
    s.fragmentShader = "varying vec3 drapeP;\n" + s.fragmentShader.replace("#include <map_fragment>", `
      #include <map_fragment>
      float seam=1.-smoothstep(.0004,.00125,abs(drapeP.y-.011));
      float lustre=pow(abs(dot(normalize(vNormal),normalize(vec3(.36,.27,.89)))),5.);
      diffuseColor.rgb*=(.79+.16*lustre-.095*seam)*(.68+.32*smoothstep(.001,.027,drapeP.y));
    `);
  };
  for (const sign of [1, -1]) {
    const postZ = sign > 0 ? 0.355 : -0.378;
    mesh(model, "TurnedWalnut", spindle, wood, 0.3555, 0, postZ);
    const group = new T.Group();
    group.name = "GatheredSatin";
    const center = sign > 0 ? 0.354 : -0.37;
    for (const part of [source, cloth]) {
      if (!part) continue;
      const p = part.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const d = Math.abs(y - 0.421);
        if (x < 0.245 || x > 0.36 || sign * z < 0.265 || d > 0.086) continue;
        const w = (1 - T.MathUtils.smoothstep(d, 0.014, 0.086)) * (1 - T.MathUtils.smoothstep(x, 0.332, 0.36));
        const dz = z - center;
        const cinched = z + w * (0.023 * Math.tanh(dz / 0.034) - dz);
        const tuck = sign > 0 ? T.MathUtils.smoothstep(x, 0.3, 0.33) * (1 - T.MathUtils.smoothstep(d, 0.04, 0.085)) : 0;
        p.setZ(i, cinched - tuck * Math.max(0, cinched - 0.365));
      }
      p.needsUpdate = true;
    }
    const pos = source.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i) * sign;
      if (Math.hypot(x - 0.3555, pos.getZ(i) - postZ) < 0.042 || x < 0.095 || x > 0.38 || y > 0.41 || z < 0.35) continue;
      const w = T.MathUtils.smoothstep(x, 0.095, 0.175) * (1 - T.MathUtils.smoothstep(x, 0.333, 0.38)) * (1 - T.MathUtils.smoothstep(y, 0.31, 0.41));
      if (z > 0.378 && x > 0.294 && y < 0.37) {
        const gather = T.MathUtils.smoothstep(z, 0.378, 0.403) * (1 - T.MathUtils.smoothstep(y, 0.3, 0.37));
        pos.setX(i, x - gather * (x - 0.294) * 0.83);
      }
      pos.setZ(i, sign * (z + w * (0.35 + 0.042 * Math.tanh((z - 0.35) / 0.042) - z)));
    }
    pos.needsUpdate = true;
    strip(model, "Ivory train " + sign, (u, v) => {
      const a = PI * v, flare = 1 - (1 - u) ** 3, foot = T.MathUtils.smoothstep(u, 0.84, 1);
      const folds = sin(7 * a + 0.87 * sin(3 * a) + u * 1.38 + 0.24 * sin(8 * u + 2 * a)) + 0.33 * sin(14 * a - u) + 0.22 * cos(5 * a + 2 * u) + 0.35 * sin(4 * a + 11 * u);
      const ripple = folds * (16e-4 + 7e-3 * flare + 2e-3 * foot);
      const x = 0.305 - 0.03 * flare - 6e-3 * foot + (0.018 + 0.058 * flare + 0.012 * foot + ripple) * cos(a);
      const reach = 1 - (1 - Math.min(u / 0.32, 1)) ** 2;
      const outer = Math.abs(center) + (sign > 0 ? 0.076 : 0.062) * reach + 0.014 * foot + 3e-3 * sin(5 * a + u * 9) * flare;
      const z = sign * (outer + (0.014 + 6e-3 * flare + 0.01 * foot + ripple) * sin(a));
      const y = 0.415 * (1 - u) - 15e-4 + foot * (8e-4 + 8e-4 * cos(7 * a + 0.5));
      return [x, y, z];
    }, 56, 144, silk);
    group.position.set(0.305, 0.421, center);
    model.add(group);
    const bow = new T.Group();
    group.add(bow);
    bow.position.set(0, 0, sign * (sign > 0 ? 0.026 : 0.017));
    bow.scale.set(0.82, 0.8, 0.71);
    bow.rotation.y = -sign * PI / 2;
    mesh(bow, "RibbonWrap", new T.SphereGeometry(0.011, 24, 14), foldMat, -9e-3, 2e-3, 0).scale.set(1.63, 0.87, 0.78);
    for (const s of [-1, 1]) {
      strip(bow, "FoldedLoop", (u, v) => {
        const a = u * PI, h = sin(a), d = 0.013 * sin(2 * a);
        return [
          5e-3 + 0.012 * h + d * 0.62 + 25e-4 * cos(v * PI * 2) * h + (s * sign < 0 ? 0.018 * h * h : 0),
          0.01 * h + v * (6e-3 + 0.018 * h) + s * 3e-3 * h + 3e-3 * cos(a * 2),
          s * (4e-3 + 0.05 * h + 4e-3 * v * h)
        ];
      }, 40, 12);
      strip(bow, "NotchedTail", (u, v) => {
        const t = u * (1 - 0.095 * (1 - Math.abs(v)));
        return [
          0.01 + 7e-3 * sin(t * PI) + 2e-3 * v * v + (sign > 0 ? 0.067 : 0.051) * t + 4e-3 * sin(7 * t + s),
          -6e-3 - t * (s > 0 ? 0.113 : 0.095) + s * v * t * 5e-3,
          s * (0.01 + 0.017 * t + 4e-3 * sin(6 * t)) + v * (0.011 + 5e-3 * t)
        ];
      }, 32, 12);
    }
    const knot = mesh(bow, "SatinKnot", new T.SphereGeometry(0.013, 24, 14), satin, 6e-3, 2e-3, 0);
    knot.scale.set(1.12, 1.05, 0.91);
  }
}
export function bedsideFrame(scene, named, light) {
  const original = named.window_static?.getObjectByName("Cube534_1");
  if (!original) return;
  original.visible = false;
  original.raycast = () => {
  };
  const group = new T.Group();
  group.name = "Bedside walnut casing";
  const mat = new T.MeshStandardMaterial({ color: 8672567, roughness: 0.46, side: T.DoubleSide });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = "varying vec2 woodST;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n woodST=uv;");
    s.fragmentShader = "varying vec2 woodST;\n" + s.fragmentShader.replace("#include <map_fragment>", `
      #include <map_fragment>
      float t=woodST.x,u=woodST.y;
      float x=354.*u+1.6*sin(8.*t+u*26.)+.52*sin(t*21.+u*37.)+3.*sin(t*3.);
      float grain=.86+.105*sin(x)+.062*sin(2.42*x+sin(x))+.055*sin(5.7*x+.5*sin(x))+.084*sin(.31*x);
      diffuseColor.rgb*=grain;
    `);
  };
  function beam(path, depth, width) {
    const p = [], uv = [], idx = [], r = 4e-3, profile = [];
    for (let k = 0; k < 4; k++) for (let j = 0; j <= 4; j++) {
      const a = (k + j / 4) * Math.PI / 2;
      profile.push([(k === 0 || k === 3 ? 1 : -1) * (depth / 2 - r) + r * Math.cos(a), (k < 2 ? 1 : -1) * (width / 2 - r) + r * Math.sin(a)]);
    }
    profile.push(profile[0]);
    const n = profile.length;
    let t = 0;
    path.forEach(([x, y, z, ny, nz], i) => {
      if (i) t += Math.hypot(...[x, y, z].map((v, k) => v - path[i - 1][k]));
      let u = 0;
      profile.forEach(([a, b], j) => {
        if (j) u += Math.hypot(a - profile[j - 1][0], b - profile[j - 1][1]);
        p.push(x + a, y + b * ny, z + b * nz);
        uv.push(t, u);
        const q = i * n + j;
        if (i && j) idx.push(q - n - 1, q - n, q, q - n - 1, q, q - 1);
      });
    });
    for (let j = 1, end = (path.length - 1) * n; j < n - 2; j++) idx.push(0, j + 1, j, end, end + j, end + j + 1);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    group.add(new T.Mesh(g, mat));
  }
  const arch = [[4.977, 1.098, 1.99, 0, -1]];
  for (let i = 0; i <= 96; i++) {
    const a = i * Math.PI / 96, y = Math.sin(a), z = -Math.cos(a);
    arch.push([4.977, 2 + 0.36 * y, 2.35 + 0.36 * z, y, z]);
  }
  arch.push([4.977, 1.098, 2.71, 0, 1]);
  beam(arch, 0.079, 0.071);
  beam(arch.map(([, y, z, ny, nz]) => [5.074, y - 0.02 * ny, z - 0.02 * nz, ny, nz]), 0.15, 0.036);
  beam([[4.92, 1.082, 1.92, 1, 0], [4.92, 1.082, 2.78, 1, 0]], 0.22, 0.055);
  scene.add(group);
  light.adopt(group, { label: () => "sofa:胡桃木窗套", bake: "none" });
}

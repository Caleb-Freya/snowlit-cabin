import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { sprig } from "./style.js?v=pub1224d";
import { softMat } from "./softmap.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, X0 = -3.2, X1 = -0.6, TOP = 1.377, FRONT = 2.885;
export function pineKit(g, level, { face = -1, fire = ".42", dim = { value: 1 } } = {}) {
  const needle = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  needle.onBeforeCompile = (s) => {
    s.uniforms.level = level;
    s.uniforms.dim = dim;
    s.vertexShader = "uniform float level,dim;\n" + s.vertexShader.replace("#include <color_vertex>", `float kN=color.r;vec3 leaf=mix(vec3(.0050,.0066,.0018),vec3(.066,.084,.022),clamp(kN*kN,0.,1.2));if(kN<0.)leaf=vec3(.050,.026,.012);
    vColor.rgb=leaf*instanceColor.r*dim+vec3(1.,.50,.14)*instanceColor.g*level*(kN<0.?.02:.085*kN*kN)+leaf*vec3(3.2,1.3,.35)*instanceColor.b;`);
  };
  needle.customProgramCacheKey = () => "架上松针";
  const lit = (key, gloss) => {
    const q = new T.MeshBasicMaterial({ vertexColors: key === "松果" });
    q.onBeforeCompile = (s) => {
      s.uniforms.level = level;
      s.uniforms.dim = dim;
      s.vertexShader = "varying vec3 nW,pW;varying vec2 iK;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nnW=mat3(modelMatrix)*mat3(instanceMatrix)*normal;pW=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;").replace("#include <color_vertex>", (key === "松果" ? "vColor=vec4(1.);vColor.rgb=color.rgb;" : "") + "iK=instanceColor.rg;").replace("#include <color_pars_vertex>", "#include <color_pars_vertex>");
      s.fragmentShader = "uniform float level,dim;varying vec3 nW,pW;varying vec2 iK;\n" + s.fragmentShader.replace("#include <color_fragment>", `{vec3 N=normalize(nW),v=normalize(cameraPosition-pW);vec3 b=${key === "松果" ? "vColor.rgb" : "vec3(.42,.018,.014)"};
      vec3 L=vec3(.30,.24,.19)*(.55+.45*N.y)*dim+vec3(1.,.62,.32)*(.25+.55*iK.y*level)*max(0.,.45+.55*dot(N,normalize(vec3(.2,.7,${0.7 * face}))))+vec3(1.2,.42,.12)*${fire}*max(0.,-N.y*.8-N.z*.25);
      vec3 h=normalize(v+normalize(vec3(.25,.8,${0.55 * face})));diffuseColor.rgb=b*L*iK.x+vec3(1.,.78,.52)*${gloss}*pow(max(0.,dot(N,h)),70.)*(.35+.65*level);}`);
    };
    q.customProgramCacheKey = () => "架上" + key + face;
    return q;
  };
  const cone = (() => {
    const parts = [], core = new T.SphereGeometry(0.0125, 10, 8);
    core.scale(1, 1.75, 1);
    const paint = (q, a, b, y0, y1) => {
      const p = q.attributes.position, c = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const k = T.MathUtils.clamp((p.getZ(i) - y0) / (y1 - y0), 0, 1);
        for (let j = 0; j < 3; j++) c[i * 3 + j] = a[j] + (b[j] - a[j]) * k;
      }
      q.setAttribute("color", new T.BufferAttribute(c, 3));
      return q;
    };
    parts.push(paint(core, [0.035, 0.018, 0.01], [0.035, 0.018, 0.01], 0, 1));
    const N = 52;
    for (let i = 0; i < N; i++) {
      const f = i / (N - 1), y = -0.024 + 0.05 * f, R = 0.0205 * Math.pow(Math.sin(P * (0.16 + 0.8 * (1 - f) * 0.93)), 0.7), s = new T.SphereGeometry(1, 8, 6);
      s.scale(72e-4 * (1 - 0.45 * f), 19e-4, 0.011 * (1 - 0.35 * f));
      paint(s, [0.06, 0.03, 0.015], [0.26, 0.15, 0.08], 0, 0.01);
      s.rotateX(-0.55 - 0.55 * f);
      s.translate(0, y, R * 0.62);
      s.rotateY(i * 2.39996);
      parts.push(s);
    }
    return mergeGeometries(parts);
  })();
  const pts = (L, size, rO, level2) => {
    const q = new T.BufferGeometry();
    q.setAttribute("position", new T.Float32BufferAttribute(L.flatMap((l) => l.slice(0, 3)), 3));
    q.setAttribute("seed", new T.Float32BufferAttribute(L.map((l) => l[3]), 1));
    const u = { level: level2, px: { value: 1 }, t: { value: 0 } }, o = new T.Points(q, new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: u,
      vertexShader: `attribute float seed;uniform float px,t;varying float k,big;void main(){vec4 q=modelViewMatrix*vec4(position,1.);q.z+=.006;gl_Position=projectionMatrix*q;k=(.55+.60*seed)*(.88+.12*sin(t*(.5+seed)+seed*40.));big=clamp(px*${size}*projectionMatrix[1][1]/-q.z,7.,150.);gl_PointSize=big;}`,
      fragmentShader: "uniform float level;varying float k,big;void main(){float r=length(gl_PointCoord-.5);float w=max(.040,.95/big);float core=1.-smoothstep(w,w*1.9,r);gl_FragColor=vec4((mix(vec3(1.,.42,.07),vec3(1.,.66,.28),core)*core*2.1+vec3(1.,.38,.06)*.55*exp(-11.*r)*(1.-smoothstep(.34,.5,r)))*k*(.12+.88*level),1.);}"
    }));
    const sz = new T.Vector2();
    o.onBeforeRender = (r) => {
      u.px.value = (r.getRenderTarget()?.height || r.getDrawingBufferSize(sz).y) * 0.5;
    };
    o.frustumCulled = false;
    o.renderOrder = rO;
    g.add(o);
    return u;
  };
  return { needle, lit, cone, pts };
}
export function mantelSet(scene, named) {
  const g = new T.Group();
  g.name = "mantel_1222";
  let seed = 1225;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const wk = (o) => {
    while (o) {
      if (o === g) return true;
      o = o.parent;
    }
    return false;
  };
  scene.traverse((o) => {
    if (!o.isMesh || wk(o)) return;
    const l = o.material?.userData?.label || "";
    if (/^fireplace:(松枝深绿|红浆果|松果棕|白棉球|尤加利深绿|尤加利灰绿)$/.test(l) && /^Cube535/.test(o.name) || o.name === "pine_garland_cards" || o.name === "Mantel 7.6" || /^g_bulb/.test(o.name)) o.visible = false;
    if (o.name === "Cube535") {
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) if (a.getY(i) > 3.43) a.setY(i, a.getY(i) + 0.156);
      a.needsUpdate = true;
      o.geometry.computeBoundingBox();
      o.geometry.computeBoundingSphere();
    }
  });
  for (const [n, o] of Object.entries(named)) if (/^g_bulb/.test(n)) o.visible = false;
  const thick = (x) => 0.8 + 0.16 * Math.sin(x * 5.1 + 0.6) + 0.12 * Math.sin(x * 11.7 + 2) + 0.1 * Math.sin(x * 2.3), m = new T.Object3D(), mats = [], info = [], lights = [], col = new T.Color();
  const endK = (x) => T.MathUtils.smoothstep(Math.min(x - X0, X1 - x), -0.02, 0.22);
  const surf = (x, a, r) => {
    const h = thick(x) * (0.55 + 0.45 * endK(x));
    return new V(x, TOP + 0.012 + Math.max(-0.075, Math.sin(a) * (a > P ? 0.085 : 0.082)) * h * r, 2.968 - Math.cos(a) * -0.085 * h * r * (a > P / 2 ? 1.12 : 0.9));
  };
  for (let x = X0; x < X1; x += 29e-4) {
    const a = rnd() * P * 1.22, r = 0.45 + 0.55 * Math.sqrt(rnd()), p = surf(x + (rnd() - 0.5) * 0.01, a, r), mid = new V(p.x, TOP + 0.02, 2.968), n = p.clone().sub(mid);
    n.y += 0.012;
    n.normalize();
    const out = 0.18 + 0.62 * r * rnd(), d = new V((rnd() < 0.5 ? 1 : -1) * (0.55 + 0.5 * rnd()), 0, 0).addScaledVector(n, out).add(new V(0, (rnd() - 0.55) * 0.22, (rnd() - 0.6) * 0.24)).normalize();
    m.position.copy(p).addScaledVector(d, -0.05);
    m.up.copy(n);
    m.lookAt(m.position.clone().add(d));
    m.rotateZ((rnd() - 0.5) * 1.1);
    m.scale.setScalar((0.62 + 0.42 * rnd()) * (0.7 + 0.3 * endK(x)));
    m.updateMatrix();
    mats.push(m.matrix.clone());
    info.push([p.clone().addScaledVector(d, 0.02), (0.35 + 0.75 * r) * (0.8 + 0.4 * rnd()), a]);
  }
  for (const [x, L] of [[-3.08, 0.13], [-2.86, 0.21], [-2.6, 0.15], [-2.33, 0.24], [-2.12, 0.13], [-1.86, 0.2], [-1.63, 0.14], [-1.4, 0.25], [-1.17, 0.15], [-0.93, 0.21], [-0.72, 0.13]]) for (let s = 0; s < L; s += s < 0.05 ? 5e-3 : 0.012) {
    const p = new V(x + 0.01 * Math.sin(s * 30 + x * 9) + (rnd() - 0.5) * (0.018 + 0.075 * Math.max(0, 1 - s / 0.06)) * (1 - s / L * 0.6), TOP - 5e-3 - s, 2.862 + 8e-3 * Math.sin(s * 20)), d = new V((rnd() - 0.5) * 0.95, -1, -0.1 - 0.35 * rnd()).normalize();
    m.position.copy(p);
    m.up.set(0, 0, -1);
    m.lookAt(p.clone().add(d));
    m.rotateZ((rnd() - 0.5) * 1.2);
    m.scale.setScalar((0.5 + 0.2 * rnd()) * (1 - 0.35 * s / L));
    m.updateMatrix();
    mats.push(m.matrix.clone());
    info.push([p, 0.85 + 0.4 * rnd(), P * 1.2]);
    if (s > 0.03 && Math.abs(s % 0.052) < 0.012) lights.push([p.x + (rnd() - 0.5) * 0.02, p.y, p.z - 0.022, 0.25 + 0.45 * rnd()]);
  }
  for (let x = X0 + 0.03; x < X1 - 0.02; x += 0.034 + 0.022 * rnd()) {
    const a = P * (0.42 + 0.66 * rnd()), p = surf(x, a, 0.93 + 0.1 * rnd());
    lights.push([p.x, p.y + 4e-3, p.z - 4e-3, rnd()]);
  }
  const hot = (p, s) => {
    let q = 0;
    for (const l of lights) {
      const d = (l[0] - p.x) ** 2 + (l[1] - p.y) ** 2 + (l[2] - p.z) ** 2;
      if (d < 0.012) q += (0.5 + l[3]) * Math.exp(-d / s);
    }
    return q;
  };
  const level = { value: 1 };
  const { needle, lit, cone, pts } = pineKit(g, level);
  const pine = new T.InstancedMesh(sprig(rnd), needle, mats.length);
  mats.forEach((q, i) => {
    pine.setMatrixAt(i, q);
    const [p, tone, a] = info[i], low = T.MathUtils.clamp((TOP - p.y) / 0.16, 0, 1);
    pine.setColorAt(i, col.setRGB(tone * 1.05, Math.min(1.7, hot(p, 7e-4)), 0.1 + 0.55 * low));
  });
  pine.frustumCulled = false;
  pine.name = "mantel needles";
  g.add(pine);
  const berry = new T.SphereGeometry(1, 14, 10), bm = [], bi = [];
  for (let x = X0 + 0.05; x < X1 - 0.04; x += 0.075 + 0.085 * rnd()) {
    const n = 2 + Math.floor(rnd() * 3.2), a = P * (0.48 + 0.62 * rnd()), c = surf(x, a, 1), out = c.clone().sub(new V(c.x, TOP + 0.02, 2.968)).normalize();
    for (let i = 0; i < n; i++) {
      m.position.copy(c).addScaledVector(out, 6e-3 + 8e-3 * rnd()).add(new V((rnd() - 0.5) * 0.034, (rnd() - 0.5) * 0.026, (rnd() - 0.5) * 0.016));
      m.rotation.set(rnd() * 6, rnd() * 6, 0);
      m.scale.setScalar(82e-4 + 3e-3 * rnd());
      m.updateMatrix();
      bm.push(m.matrix.clone());
      bi.push([0.8 + 0.4 * rnd(), Math.min(1.3, hot(m.position, 16e-4))]);
    }
  }
  const put = (geo, mat, M, I, name) => {
    const o = new T.InstancedMesh(geo, mat, M.length);
    M.forEach((q, i) => {
      o.setMatrixAt(i, q);
      o.setColorAt(i, col.setRGB(I[i][0], I[i][1], 0));
    });
    o.frustumCulled = false;
    o.name = name;
    g.add(o);
    return o;
  };
  put(berry, lit("浆果", ".55"), bm, bi, "mantel berries");
  const cm = [], ci = [];
  for (const [x, a, r] of [[-3, 0.8, 0.3], [-2.93, 0.98, 1.7], [-2.52, 0.72, 2.2], [-2.2, 0.95, 0.9], [-1.98, 0.7, 2.8], [-1.5, 0.92, 0.4], [-1.27, 0.74, 1.9], [-0.98, 0.96, 2.5], [-0.8, 0.76, 0.8]]) {
    const p = surf(x, P * a, 1.03);
    m.position.copy(p);
    m.rotation.set(-0.9 + 0.5 * Math.sin(r * 7), r, 1.2 * Math.cos(r * 3));
    m.scale.setScalar(0.92 + 0.35 * rnd());
    m.updateMatrix();
    cm.push(m.matrix.clone());
    ci.push([1.15, Math.min(1.2, hot(p, 2e-3))]);
  }
  put(cone, lit("松果", ".03"), cm, ci, "mantel cones");
  const sh = new T.Mesh(new T.PlaneGeometry(X1 - X0 + 0.1, 0.34), softMat("k=.80*exp(-5.5*pow(abs(p.y+.02)*2.,2.))*smoothstep(.5,.44,abs(p.x));"));
  sh.rotation.x = -P / 2;
  sh.position.set((X0 + X1) / 2, TOP + 45e-4, 3);
  sh.renderOrder = 1;
  g.add(sh);
  const wax = new T.MeshBasicMaterial();
  wax.onBeforeCompile = (s) => {
    s.uniforms.level = level;
    s.vertexShader = "varying vec3 nW,pW;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nnW=mat3(modelMatrix)*normal;pW=(modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader = "uniform float level;varying vec3 nW,pW;\n" + s.fragmentShader.replace("#include <color_fragment>", "{vec3 N=normalize(nW),v=normalize(cameraPosition-pW);float h=clamp((pW.y-1.375)/.21,0.,1.);diffuseColor.rgb=mix(vec3(.23,.135,.070),vec3(.80,.47,.21),pow(h,2.4))*(.62+.38*max(0.,dot(N,v)))*(.82+.18*N.x)*mix(.62,1.,level);}");
  };
  wax.customProgramCacheKey = () => "架上蜡烛";
  const fl = new T.MeshBasicMaterial();
  fl.onBeforeCompile = (s) => {
    s.vertexShader = "varying vec3 pW;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\npW=(modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader = "varying vec3 pW;\n" + s.fragmentShader.replace("#include <color_fragment>", "{float h=clamp((pW.y-1.588)/.054,0.,1.);diffuseColor.rgb=mix(vec3(1.1,.42,.10),vec3(3.2,2.0,.85),smoothstep(0.,.35,h))*mix(1.,.62,smoothstep(.6,1.,h));}");
  };
  fl.customProgramCacheKey = () => "架上火苗";
  scene.traverse((o) => {
    if (o.isMesh && /^candle_[01]$/.test(o.name)) o.material = wax;
    if (o.isMesh && /^flame_c_[01]$/.test(o.name)) o.material = fl;
  });
  const u1 = pts(lights, ".100", 3, level);
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  scene.add(g);
  return { update(dt, t, k) {
    level.value = 0.8 + 0.2 * k;
    u1.t.value = t;
  }, info: { 枝: mats.length, 灯: lights.length, 每枝三角: pine.geometry.attributes.position.count / 3 } };
}

import * as T from "three";
import { fabric, tone, grid, put, tube, GLSL, star, moon, YG, M4 } from "./casket.js?v=pub1224d";
import { mat as pearlMat } from "./jewels.js?v=pub1224d";
import { room } from "./framewall.js?v=pub1224d";
import { mirror, SEEN } from "./mirrors.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp;
const STEP = 0.8836, B1 = [1.2265, -4.368], B2 = [1.995, -4.372], B3 = [2.098, -4.372], HM = [1.318, -3.962], AX = [0.634, 0.773];
export function glass(o = {}) {
  const { line = 0, tint = [1, 1, 1], back = false, dens = 0.1, edge = 1, order = 3 } = o;
  const m = new T.ShaderMaterial({
    side: back ? T.BackSide : T.FrontSide,
    transparent: true,
    depthWrite: false,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    blendEquation: T.AddEquation,
    vertexColors: true,
    uniforms: { ...fabric("gold").uniforms },
    vertexShader: `varying vec3 wP,wN,vC,oP;varying vec2 u0;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;oP=position;wN=mat3(modelMatrix)*normal;vC=color;u0=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GLSL + `void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP);if(!gl_FrontFacing)N=-N;vec3 R=reflect(-Vw,N),t=vec3(${tint.map((x) => x.toFixed(3))});float nv=clamp(dot(N,Vw),0.,1.),e=1.-nv,F=${line === 8 ? "min(.07,.016+.50*pow(e,4.))" : ".045+.80*pow(e,4.)"};
    vec3 T1=refract(-Vw,N,.66),r0=min(E(R,.6),vec3(.45)),th=E(T1,3.);float ed=pow(e,2.4)*${(line === 8 ? edge * 0.4 : edge).toFixed(2)},ln=0.;${line === 8 ? "float q8=abs(fract(u0.x*8.)-.5)*2.;ln=smoothstep(.90,.985,q8);" : line === 3 ? "ln=1.-smoothstep(.03,.16,u0.y);" : line === 16 ? "ln=smoothstep(.55,1.,1.-abs(sin(u0.x*50.26548)))*nv;" : ""}
    th=min(th,vec3(.16));
    vec3 c=r0*(1.+r0*3.)*F*2.2+t*(th*1.1+vec3(.12,.11,.10))*(${dens.toFixed(3)}+.55*ed)+t*ln*(vec3(.16,.145,.13)+th)+vec3(1.,.95,.88)*(pow(max(dot(R,K1),0.),200.)*${line === 8 ? ".22" : "1.2"}+pow(max(dot(R,K2),0.),140.)*${line === 8 ? ".10" : ".55"}+pow(max(dot(R,K1),0.),22.)*${line === 8 ? ".012" : ".07"})+t*vec3(.30,.28,.26)*pow(e,5.)*${line === 8 ? ".22" : "1."};
    float a=clamp(${(dens * 1.1).toFixed(3)}+.40*ed+F*.18+ln*.22,0.,.92);c*=${back ? ".62" : "1."}*vC.r;gl_FragColor=vec4(max(c,0.)*mix(${(o.dim || 0.15).toFixed(2)},1.,(roomL-.4)/.6),a${back ? "*.75" : ""});
    #include <colorspace_fragment>
  }`
  });
  m.userData.order = order;
  return m;
}
const liquid = (col, a = 0.62, k = 1) => {
  const m = glass({ tint: col });
  m.fragmentShader = GLSL + `void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP),R=reflect(-Vw,N),t=vec3(${col.map((x) => x.toFixed(3))});float nv=clamp(dot(N,Vw),0.,1.),w=dot(N,K1)*.5+.5,e=1.-nv;vec3 th=E(refract(-Vw,N,.75),3.2);th=min(th,vec3(.22));vec3 c=t*t*(vec3(.17,.155,.145)+vec3(.30,.27,.25)*w*w+th*1.1+vec3(.24,.20,.19)*pow(e,2.))*vC.r*${k.toFixed(2)}+min(E(R,1.),vec3(.4))*(.03+.5*pow(e,5.))*1.6*${k.toFixed(2)};float a=${a.toFixed(2)}+.25*pow(e,2.);gl_FragColor=vec4(c*a*mix(.15,1.,(roomL-.4)/.6),a);
    #include <colorspace_fragment>
  }`;
  m.side = T.DoubleSide;
  return m;
};
export const glassy = (d = "smoothstep(.0,.055,1.-length(o.xz-mid)/rad)", o = {}) => new T.ShaderMaterial({
  side: o.side || T.FrontSide,
  uniforms: {},
  vertexShader: "varying vec3 w,o;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",
  fragmentShader: SEEN + `varying vec3 w,o;const vec2 mid=vec2(${(o.mid || [0, 0]).map((x) => x.toFixed(5))});const float rad=${(o.rad || 0.08).toFixed(5)};void main(){float k=${d};vec3 c=mix(vec3(.045,.038,.033),seen(w).rgb*vec3(.95,.935,.91)+vec3(.006,.005,.005),on);gl_FragColor=vec4(c*mix(.55,1.,k),1.);
    #include <colorspace_fragment>
  }`
});
function spin(L, n, shape, flat = false) {
  const g = grid(n, L.length - 1, (u, v) => {
    const a = -u * 2 * P, j = Math.round(v * (L.length - 1)), [y, r, k = 1] = L[j], [x, z] = shape(a, r, y, j);
    return [[x, y, z], [u, v], k];
  }, !flat);
  if (!flat) return g;
  const h = g.toNonIndexed();
  h.computeVertexNormals();
  h.setIndex([...Array(h.attributes.position.count).keys()]);
  return h;
}
const three = (par, g, o, name) => {
  const b = put(par, g, glass({ ...o, back: true }), name + "_back"), f = put(par, g, glass(o), name);
  b.renderOrder = 4;
  f.renderOrder = 8;
  return f;
};
export function toiletry(scene, DX = 0) {
  const root = new T.Group();
  root.name = "toiletry";
  root.position.x = DX;
  scene.add(root);
  patches(root);
  const G = fabric("gold", { side: T.DoubleSide }), circ = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  const foot = (x, y, z, rx, rz, a) => {
    const o = put(root, new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.030,.008,.003,${a.toFixed(2)}*pow(1.-smoothstep(.50,1.,d),1.2));
#include <colorspace_fragment>
}` }), "foot_shade");
    o.rotation.x = -P / 2;
    o.position.set(x, y, z);
    o.scale.set(rx, rz, 1);
    o.renderOrder = 1;
  };
  const cap = (g0, y, r, gold) => gold.push(grid(40, 14, (u, v) => {
    const L = [[0, r * 0.98, 0.5], [12e-4, r * 1.06, 1], [26e-4, r * 1.06, 1], [36e-4, r * 0.98, 0.6], [46e-4, r, 1], [0.0105, r, 1], [0.0112, r * 1.05, 1], [0.0126, r * 1.05, 1], [0.0134, r * 0.94, 0.8], [0.0136, 0, 0.7], [0.0136, 0, 0.7], [0.0136, 0, 0.7], [0.0136, 0, 0.7], [0.0136, 0, 0.7], [0.0136, 0, 0.7]], [h, q, k] = L[Math.round(v * 14)], a = -u * 2 * P;
    return [[Math.cos(a) * q, y + h, Math.sin(a) * q], [0, 0], YG.map((c) => c * k)];
  }, true));
  const stop = (y, r, gold, yaw) => {
    gold.push(tube([[0, y, 0], [0, y + r * 0.5, 0]], 14e-4, YG, 4));
    gold.push(star(M4([0, y + r * 1.12, 0], [Math.cos(yaw), 0, Math.sin(yaw)], [Math.sin(yaw) * 0.999, 0.04, -Math.cos(yaw)].map((v, i) => i === 2 ? Math.cos(yaw) : i === 0 ? -Math.sin(yaw) : v)), r, YG, 0.24, 0.62, 0.205));
  };
  const pink = [0.93, 0.675, 0.625], ice = [0.62, 0.79, 0.95], clear = [0.97, 0.95, 0.92];
  {
    const g = new T.Group();
    g.position.set(B1[0], STEP, B1[1]);
    g.rotation.y = 0.16;
    root.add(g);
    const hx = 0.0435, hz = 0.0265, oct = (a, k) => {
      const c = 0.013 * Math.min(1, k), x = hx * k, z = hz * k, p = [[x, -z + c], [x, z - c], [x - c, z], [-x + c, z], [-x, z - c], [-x, -z + c], [-x + c, -z], [x - c, -z]], t = (-a / (2 * P) % 1 + 1) % 1 * 8, i = Math.floor(t + 1e-6) % 8;
      return p[i];
    };
    const out = [[0, 0.9, 0.8], [3e-3, 1], [0.092, 1], [0.0985, 0.965], [0.1035, 0.8], [0.1055, 0.5], [0.1062, 0.3]], liq = [[0.0135, 0.05, 0.75], [0.0136, 0.6, 0.75], [0.015, 0.85, 0.85], [0.017, 0.9, 0.95], [0.074, 0.9], [0.0742, 0.87, 1.25], [0.0743, 0.05, 1.25]];
    const L = put(g, spin(liq, 8, oct, true), liquid([0.86, 0.49, 0.445], 0.5, 0.68), "scent");
    L.renderOrder = 6;
    three(g, spin(out, 8, oct, true), { tint: clear, dens: 0.018, edge: 1.1, line: 8 }, "bottle1");
    const nk = put(g, spin([[0.1045, 0.0118], [0.113, 0.0112]], 36, circ), glass({ tint: clear }), "neck");
    nk.renderOrder = 8;
    const gold = [];
    cap(g, 0.1115, 0.0128, gold);
    stop(0.125, 0.0262, gold, 0);
    put(g, gold, G, "cap1");
    {
      const h = put(g, new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.050,.016,.007,.62*pow(1.-smoothstep(.10,1.,d),1.3));
#include <colorspace_fragment>
}` }), "stop_shade");
      h.position.set(0, 0.146, -0.02);
      h.scale.set(0.046, 0.05, 1);
      h.renderOrder = 2;
    }
    foot(B1[0], STEP + 22e-4, B1[1], 0.07, 0.05, 0.75);
  }
  {
    const g = new T.Group();
    g.position.set(B2[0], STEP, B2[1]);
    g.rotation.y = -0.14;
    root.add(g);
    const ball = (k, y0) => Array.from({ length: 30 }, (_, i) => {
      const t = mix(-0.86, 0.9, i / 29) * P / 2;
      return [y0 + Math.sin(t) * 0.0325 * k, Math.cos(t) * 0.0365 * k];
    }), rib = (a, r) => {
      const f = 1 - 0.085 * Math.pow(Math.abs(Math.sin(a * 8)), 0.55) * ss(r, 0.012, 0.03);
      return [Math.cos(a) * r * f, Math.sin(a) * r * f];
    };
    const lq = ball(0.86, 0.0335).filter((q) => q[0] < 0.045);
    lq.push([lq.at(-1)[0] + 1e-4, 2e-3, 1.1]);
    const L = put(g, spin(lq, 64, circ), liquid(ice, 0.4), "scent");
    L.renderOrder = 6;
    three(g, spin([[0, 4e-3], [2e-4, 0.016], ...ball(1, 0.0325), [0.065, 98e-4], [0.069, 95e-4]], 192, rib), { tint: ice, dens: 0.05, edge: 1.1, line: 16 }, "bottle2");
    const gold = [];
    cap(g, 0.0672, 0.0104, gold);
    stop(0.0808, 0.0165, gold, 0);
    put(g, gold, G, "cap2");
    foot(B2[0], STEP + 22e-4, B2[1], 0.055, 0.05, 0.7);
  }
  {
    const g = new T.Group();
    g.position.set(B3[0], STEP, B3[1]);
    root.add(g);
    const N = 14, rows = [-0.9, -0.62, -0.32, 0, 0.32, 0.62, 0.88], pt = (j, i, k) => {
      const t2 = rows[j] * P / 2, a = (i + j % 2 * 0.5) / N * 2 * P;
      return [Math.cos(a) * Math.cos(t2) * 0.04 * k, 0.0355 + Math.sin(t2) * 0.035 * k, Math.sin(a) * Math.cos(t2) * 0.04 * k];
    };
    const t = [], U = [];
    for (let j = 0; j + 2 < rows.length; j++) for (let i = 0; i < N; i++) {
      const e = j % 2;
      for (let k = 0; k < 4; k++) U.push(0, 1, 0, 0, 0, 0);
      const a = pt(j, i, 1), b = pt(j + 1, i + (e ? 1 : 0), 1), c = pt(j + 2, i, 1), d = pt(j + 1, i + (e ? 0 : -1), 1), m = [0, 1, 2].map((k) => (a[k] + b[k] + c[k] + d[k]) / 4), l = Math.hypot(m[0], m[2]), h = [m[0] * 1.035, m[1], m[2] * 1.035];
      for (const [x, y] of [[a, b], [b, c], [c, d], [d, a]]) t.push(...h, ...y, ...x);
    }
    for (let i = 0; i < N; i++) {
      t.push(0, 2e-4, 0, ...pt(0, i, 1), ...pt(0, i + 1, 1));
      t.push(...pt(0, i, 1), ...pt(1, i, 1), ...pt(0, i + 1, 1));
      const j = rows.length - 1;
      t.push(...pt(j, i + 1, 1), ...pt(j - 1, i + (j % 2 ? 1 : 0) + (j % 2 ? 0 : 0), 1), ...pt(j, i, 1));
    }
    const gg = new T.BufferGeometry();
    {
      const c = [0, 0.0355, 0];
      for (let i = 0; i < t.length; i += 9) {
        const A = new V(t[i], t[i + 1], t[i + 2]), B = new V(t[i + 3], t[i + 4], t[i + 5]), C = new V(t[i + 6], t[i + 7], t[i + 8]), n = B.clone().sub(A).cross(C.clone().sub(A)), m = A.clone().add(B).add(C).multiplyScalar(1 / 3).sub(new V(...c));
        if (n.dot(m) < 0) for (let k = 0; k < 3; k++) {
          const q = t[i + 3 + k];
          t[i + 3 + k] = t[i + 6 + k];
          t[i + 6 + k] = q;
        }
      }
    }
    gg.setAttribute("position", new T.Float32BufferAttribute(t, 3));
    gg.setAttribute("uv", new T.Float32BufferAttribute(U.concat(Array(t.length / 3 * 2 - U.length).fill(1)), 2));
    gg.computeVertexNormals();
    tone(gg);
    const sp = (k) => Array.from({ length: 24 }, (_, i) => {
      const q = mix(-0.88, 0.3, i / 23) * P / 2;
      return [0.0355 + Math.sin(q) * 0.035 * k, Math.cos(q) * 0.04 * k];
    }), lq = sp(0.84);
    lq.push([lq.at(-1)[0] + 1e-4, 2e-3, 1.1]);
    const L = put(g, spin(lq, 56, circ), liquid(pink, 0.46), "scent");
    L.renderOrder = 6;
    three(g, gg, { tint: [0.98, 0.8, 0.76], dens: 0.04, line: 3 }, "bottle3");
    const nk = put(g, spin([[0.066, 0.011], [0.074, 0.0102]], 36, circ), glass({ tint: clear }), "neck");
    nk.renderOrder = 8;
    const gold = [];
    cap(g, 0.0722, 0.011, gold);
    put(g, gold, G, "cap3");
    const pm = pearlMat(0);
    pm.vertexShader = pm.vertexShader.replace("tn=vec4(1.)", "tn=vec4(1.,1.,1.,.4)");
    const pr = put(g, tone(new T.SphereGeometry(0.0132, 40, 28)), pm, "pearl_stop");
    pr.position.y = 0.0975;
    foot(B3[0], STEP + 22e-4, B3[1], 0.058, 0.054, 0.7);
  }
  {
    const g = new T.Group();
    g.position.set(HM[0], 0.7368, HM[1]);
    g.rotation.y = Math.atan2(-AX[1], AX[0]);
    root.add(g);
    const R = 0.0665, NA = pearlMat(6, { side: T.DoubleSide }), gold = [], nac = [];
    nac.push(grid(120, 14, (u, v) => {
      const a = -u * 2 * P, L = [[8e-4, 0.8], [2e-4, 0.9], [1e-3, 0.965], [32e-4, 0.995], [56e-4, 1], [78e-4, 0.985]], f = v * (L.length - 1), i = Math.min(L.length - 2, Math.floor(f)), w = f - i, y = mix(L[i][0], L[i + 1][0], w), r = mix(L[i][1], L[i + 1][1], w) * R;
      return [[Math.cos(a) * r, y, Math.sin(a) * r], [u * 2, v], 0.45 + 0.55 * v];
    }, true));
    const ringP = (r, y) => Array.from({ length: 72 }, (_, i) => {
      const a = i / 72 * 2 * P;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    gold.push(tube(ringP(R - 14e-4, 92e-4), 27e-4, YG, 180, () => 1, true), tube(ringP(R - 52e-4, 98e-4), 9e-4, YG, 180, () => 0.85, true));
    const x0 = R - 1e-3, len = 0.118, prof = (t) => mix(6e-3, 78e-4, ss(t, 0, 0.12)) + 46e-4 * Math.exp(-(((t - 0.76) / 0.27) ** 2)) - 4e-4, yy = (t) => 68e-4 - 1e-3 * Math.sin(t * P);
    nac.push(grid(44, 60, (u, v) => {
      const a = u * 2 * P, t = 1 - Math.pow(1 - v, 1.7), e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (t - 0.9) / 0.1), 2))), w = prof(t) * e, h = 58e-4 * (0.86 + 0.25 * Math.exp(-(((t - 0.76) / 0.3) ** 2))) * e;
      return [[x0 + 0.012 + t * len, yy(t) + Math.sin(a) * h, Math.cos(a) * w], [t * 1.4, u], 0.5 + 0.5 * ss(Math.sin(a), -0.9, 0.3)];
    }, true));
    gold.push(grid(36, 24, (u, v) => {
      const a = u * 2 * P, x = x0 - 6e-3 + v * 0.024, k = 1 + 0.3 * Math.exp(-(((v - 0.36) / 0.075) ** 2)) + 0.24 * Math.exp(-(((v - 0.92) / 0.07) ** 2)) + 0.25 * ss(1 - v, 0.74, 1), w = 62e-4 * k, h = 53e-4 * k;
      return [[x, 68e-4 + Math.sin(a) * h, Math.cos(a) * w], [0, 0], YG.map((c) => c * (0.62 + 0.38 * Math.min(1, k - 0.75)))];
    }, true));
    {
      const t = 0.78, Mn = moon(6e-3, 4e-4), m = M4([x0 + 0.012 + t * len, yy(t) + 58e-4 * 1.105 + 2e-4, 0], [0.75, 0, 0.66], [0, 1, 0]);
      gold.push(...Mn.body.map((q) => tone(q.applyMatrix4(m), YG)));
    }
    put(g, nac, NA, "hand_mirror");
    put(g, gold, G, "hand_mirror_gold");
    const face = put(g, tone(new T.CircleGeometry(R - 56e-4, 96).rotateX(-P / 2).translate(0, 92e-4, 0)), glassy(void 0, { rad: R - 56e-4 }), "hand_mirror_face");
    Object.assign(face.material.uniforms, mirror(face, { lift: 12e-4 }));
    face.renderOrder = 0;
    const sh = (x, z, rx, rz, a) => {
      const q = new V(x, 0, z).applyAxisAngle(new V(0, 1, 0), g.rotation.y).add(g.position);
      foot(q.x, 0.7396, q.z, rx, rz, a);
      root.children.at(-1).rotation.z = g.rotation.y;
    };
    sh(0, 0, R + 0.018, R + 0.018, 0.96);
    sh(R + 0.055, 0, 0.08, 0.026, 0.93);
  }
  return root;
}
function patches(root) {
  const w = new T.TextureLoader().load("./winter/maps/vanity_wood.webp");
  w.colorSpace = T.NoColorSpace;
  w.wrapS = w.wrapT = T.MirroredRepeatWrapping;
  w.anisotropy = 8;
  const one = (x, y, z, rx, rz, yaw = 0, box = 0, g = 0.86, pull = 12e-4, cc = [x * 0.7 + 0.13, z * 0.7]) => {
    const o = put(root, new T.PlaneGeometry(2, 2).rotateX(-P / 2), new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { w: { value: w }, roomL: room, s: { value: new T.Vector2(rx, rz) }, c: { value: new T.Vector2(...cc) }, g: { value: g } },
      vertexShader: "uniform vec2 s;varying vec2 q,p;void main(){q=position.xz;p=q*s;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;m.xyz-=normalize(m.xyz)*" + pull.toFixed(4) + ";vec4 n=projectionMatrix*m;gl_Position.z=n.z/n.w*gl_Position.w;}",
      fragmentShader: `uniform sampler2D w;uniform float roomL;uniform vec2 c;uniform float g;varying vec2 q,p;void main(){vec3 k=texture2D(w,vec2(p.x+c.x,-p.y-c.y)/vec2(.28,.34)).rgb;k*=k*g${box === 2 ? "*mix(.60,1.,smoothstep(-1.,.35,q.y))" : ""};float d=${box === 2 ? "pow(q.x*q.x*q.x*q.x+q.y*q.y*q.y*q.y,.25)" : box ? "max(abs(q.x),abs(q.y))" : "length(q)"};gl_FragColor=vec4(k*mix(.15,1.,(roomL-.4)/.6),1.-smoothstep(${box === 2 ? ".74" : box ? ".82" : ".60"},1.,d));
#include <colorspace_fragment>
}`
    }), "wood_patch");
    o.scale.set(rx, 1, rz);
    o.position.set(x, y, z);
    o.rotation.y = yaw;
    o.renderOrder = 0;
  };
  const T0 = 0.7378, S0 = STEP + 6e-4, h = Math.atan2(-AX[1], AX[0]), at = (t) => [HM[0] + AX[0] * t, HM[1] + AX[1] * t];
  one(1.1, T0, -3.962, 0.162, 0.138, 0.39, 1);
  {
    const [x, z] = at(0.02);
    one(x, T0, z, 0.12, 0.088, h);
  }
  {
    const [x, z] = at(0.205);
    one(x, T0, z, 0.112, 0.066, h, 0, 0.74);
  }
  one(1.717, T0 - 2e-4, -4, 0.262, 0.215);
  one(1.2265, S0, -4.372, 0.072, 0.066);
  one(2, S0, -4.374, 0.06, 0.062);
  one(2.108, S0, -4.374, 0.076, 0.068);
  one(2.219, S0 + 8e-4, -4.331, 0.071, 0.06, 0, 2, 1.05, 6e-3, [0.118, -0.153]);
}
export function clearToiletry(m, DX = 0) {
  const g = m.geometry.clone(), p = g.attributes.position.clone(), ix = g.index, v = new V(), F = new Uint8Array(p.count), K = [], W = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
    W.set([v.x - DX, v.y, v.z], i * 3);
  }
  const cut = (inside, test) => {
    const id = /* @__PURE__ */ new Map(), par = [], of = new Int32Array(p.count).fill(-1), find = (i) => {
      while (par[i] !== i) i = par[i] = par[par[i]];
      return i;
    };
    for (let i = 0; i < p.count; i++) {
      const x = W[i * 3], y = W[i * 3 + 1], z = W[i * 3 + 2];
      if (!inside(x, y, z)) continue;
      const k = Math.round(x * 2500) + "," + Math.round(y * 2500) + "," + Math.round(z * 2500);
      let q = id.get(k);
      if (q === void 0) {
        q = par.length;
        id.set(k, q);
        par.push(q);
      }
      of[i] = q;
    }
    for (let t = 0; t < ix.count; t += 3) {
      const I = [0, 1, 2].map((k) => of[ix.getX(t + k)]).filter((i) => i >= 0);
      for (let k = 1; k < I.length; k++) par[find(I[0])] = find(I[k]);
    }
    const mz = /* @__PURE__ */ new Map();
    for (let i = 0; i < p.count; i++) if (of[i] >= 0) {
      const r = find(of[i]);
      mz.set(r, Math.max(mz.get(r) ?? -9, W[i * 3 + 2]));
    }
    for (let i = 0; i < p.count; i++) if (of[i] >= 0 && test(mz.get(find(of[i])))) F[i] = 2;
  };
  cut((x, y, z) => y > 0.8875 && y < 1.2 && z > -4.46 && z < -4.24 && (x > 1.05 && x < 1.3 || x > 1.94 && x < 2.3), (z) => z > -4.4);
  cut((x, y, z) => y > 0.7415 && y < 0.8 && x > 1.225 && x < 1.5 && z > -4.06 && z < -3.74 && Math.hypot(x - 1.2425, z + 3.808) > 0.062, () => true);
  const inv = m.matrixWorld.clone().invert(), near = (x, z, a, b, r) => Math.hypot(x - a, z - b) < r;
  for (let i = 0; i < p.count; i++) {
    if (F[i]) continue;
    const x = W[i * 3], y = W[i * 3 + 1], z = W[i * 3 + 2];
    let f = 0;
    if (y > 0.8815 && y <= 0.8875 && z > -4.42 && (near(x, z, 1.2265, -4.372, 0.062) || near(x, z, 2, -4.374, 0.052) || near(x, z, 2.108, -4.374, 0.064) || near(x, z, 2.228, -4.328, 0.064))) f = STEP - 8e-4;
    else if (y > 0.7345 && y <= 0.7415) {
      const dx = x - HM[0], dz = z - HM[1], t = dx * AX[0] + dz * AX[1], s = Math.abs(-dx * AX[1] + dz * AX[0]);
      if (t > -0.095 && t < 0.11 && s < 0.08 || t >= 0.11 && t < 0.275 && s < 0.04) f = 0.7362;
    }
    if (f) {
      F[i] = 1;
      v.set(x + DX, f, z).applyMatrix4(inv);
      p.setXYZ(i, v.x, v.y, v.z);
    }
  }
  for (let t = 0; t < ix.count; t += 3) {
    const I = [0, 1, 2].map((k) => ix.getX(t + k));
    if (I.some((i) => F[i] === 2)) continue;
    K.push(...I);
  }
  g.setAttribute("position", p);
  g.setIndex(K);
  m.geometry = g;
}

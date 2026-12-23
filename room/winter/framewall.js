import * as T from "three";
import { warmLit } from "./style2.js?v=pub1224d";
import { FRAMES } from "./frames_data.js?v=pub1224d";
const P = Math.PI, WALL = -4.5, PX = 243e-5, MID = [646, 343], AT = [1.5, 2.345];
const DEEP = { castle: 0.062, terrace: 0.04, isle: 0.04, rose: 0.046, swan: 0.046 };
const load = (f, flip = true) => {
  const t = new T.TextureLoader().load(`./winter/maps/${f}.webp?v=pub1224d`);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  t.flipY = flip;
  return t;
};
const time = { value: 0 }, glow = { value: 1 };
export const room = { value: 1 };
export const frameLevel = (dt, off) => {
  room.value = T.MathUtils.damp(room.value, off ? 0.4 : 1, globalThis.__dimRate || 3.2, dt);
};
const dims = (m) => {
  const was = m.onBeforeCompile, k = m.customProgramCacheKey();
  m.customProgramCacheKey = () => k + "-随灯";
  m.onBeforeCompile = function(s, r) {
    was.call(this, s, r);
    s.uniforms.roomL = room;
    s.fragmentShader = "uniform float roomL;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", "gl_FragColor.rgb*=roomL;\n#include <tonemapping_fragment>");
  };
  return m;
};
const un = (b) => {
  const t = atob(b), a = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i);
  return a;
};
const mesh = (g, geo, m, name) => {
  const o = new T.Mesh(geo, m);
  o.name = name;
  o.raycast = () => {
  };
  g.add(o);
  return o;
};
const geom = (p, u, ix, c) => {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(u, 2));
  if (c) g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
};
function loop(k, b, X, Y) {
  const [x0, y0, x1, y1] = b;
  if (k === "r") {
    const L2 = [], n = 6, C = [[x0, y1], [x1, y1], [x1, y0], [x0, y0]];
    for (let s = 0; s < 4; s++) for (let i = 0; i <= n; i++) {
      const a = C[s], c = C[(s + 1) % 4], t = i / n;
      L2.push([X(a[0] + (c[0] - a[0]) * t), Y(a[1] + (c[1] - a[1]) * t)]);
    }
    return L2;
  }
  const L = [];
  for (let i = 0; i <= 96; i++) {
    const a = -i / 96 * 2 * P + P;
    L.push([X((x0 + x1) / 2 - Math.cos(a) * (x1 - x0) / 2), Y((y0 + y1) / 2 + Math.sin(a) * (y1 - y0) / 2)]);
  }
  return L;
}
function band(L, z0, z1, side, k0, k1) {
  const p = [], u = [], c = [], ix = [];
  L.forEach(([x, y], i) => {
    p.push(x, y, z0, x, y, z1);
    u.push(i / 8, 0, i / 8, 1);
    c.push(k0, k0 * 0.92, k0 * 0.86, k1, k1, k1);
    if (i) {
      const a = (i - 1) * 2, b = i * 2;
      side > 0 ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1);
    }
  });
  return geom(p, u, ix, c);
}
export function carved(S, { id, deep: D, sx, sy, mid, gain = 1.75, floor = 0.1, back = 0, shine = 0.55 }) {
  const { s: st = 2, k, at: [, , w, h], o, i: I, g: [gw, gh], h: hs } = S, g = new T.Group(), X = (v) => (v - mid[0]) * sx, Y = (v) => (mid[1] - v) * sy, H = un(hs), dark = dims(warmLit(new T.MeshStandardMaterial({ color: 9396020, vertexColors: true, roughness: 0.8, side: T.DoubleSide }), [1.05, 0.96, 0.82], 1, 0.03));
  const p = [], u = [], ix = [], id2 = new Int32Array(gw * gh).fill(-1);
  let n = 0;
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const v = H[j * gw + i];
    if (!v) continue;
    id2[j * gw + i] = n++;
    p.push(X(i * st + 0.5), Y(j * st + 0.5), D * (0.1 + v / 255 * 1.5 * 0.86));
    u.push((i * st + 0.5) / w, 1 - (j * st + 0.5) / h);
  }
  for (let j = 0; j < gh - 1; j++) for (let i = 0; i < gw - 1; i++) {
    const a = id2[j * gw + i], b = id2[j * gw + i + 1], c = id2[(j + 1) * gw + i], d = id2[(j + 1) * gw + i + 1];
    if (a >= 0 && c >= 0 && b >= 0) ix.push(a, c, b);
    if (b >= 0 && c >= 0 && d >= 0) ix.push(b, c, d);
  }
  const gilt = warmLit(new T.MeshStandardMaterial({ map: load("frame_" + id), alphaTest: 0.5, roughness: 0.6 }), [1.1, 1, 0.8], gain, floor);
  const was = gilt.onBeforeCompile, key = gilt.customProgramCacheKey();
  gilt.customProgramCacheKey = () => key + "-旧描金" + shine;
  gilt.onBeforeCompile = function(s, r) {
    was.call(this, s, r);
    s.fragmentShader = s.fragmentShader.replace("#include <tonemapping_fragment>", `{vec3 fN=normalize(normal),fV=normalize(vViewPosition);vec3 fR=inverseTransformDirection(reflect(-fV,fN),viewMatrix);float a=max(dot(fR,normalize(vec3(.62,.70,.36))),0.);gl_FragColor.rgb+=diffuseColor.rgb*vec3(1.,.82,.52)*pow(a,14.)*${shine.toFixed(2)}*min(lum2(gl_FragColor.rgb)*3.,1.);}
#include <tonemapping_fragment>`).replace("void main() {", "float lum2(vec3 c){return dot(c,vec3(.35,.5,.15));}\nvoid main() {");
  };
  mesh(g, geom(p, u, ix), dims(gilt), "carved");
  const oo = [o[0] + 2.2, o[1] + 2.2, o[2] - 2.2, o[3] - 2.2], Lo = loop(k, oo, X, Y), Li = loop(k, I, X, Y);
  mesh(g, band(Lo, 1e-3 - back, D * 0.66, 1, 0.3, 0.95), dark, "side");
  mesh(g, band(Li, D * 0.12, D * 0.46, -1, 0.3, 0.75), dark, "rabbet");
  const pad = 0.1, sw = w * sx + 2 * pad, shh = h * sy + 2 * pad, sm = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { b: { value: new T.Vector4((o[2] - o[0]) * sx / 2, (o[3] - o[1]) * sy / 2, X((o[0] + o[2]) / 2), Y((o[1] + o[3]) / 2)) } },
    vertexShader: "varying vec2 q;void main(){vec4 w=vec4(position,1.);q=(w.xy);gl_Position=projectionMatrix*modelViewMatrix*w;}",
    fragmentShader: `varying vec2 q;uniform vec4 b;float sd(vec2 p){${k === "r" ? "vec2 d=abs(p)-b.xy;return length(max(d,0.))+min(max(d.x,d.y),0.);" : "float l=length(p/b.xy);return (l-1.)*min(b.x,b.y);"}}void main(){vec2 p=q-b.zw;float near=1.-smoothstep(-.004,.022,sd(p-vec2(.002,-.006))),far=1.-smoothstep(-.03,.085,sd(p-vec2(.006,-.030)));gl_FragColor=vec4(.030,.018,.007,.50*near+.42*far*(1.-.5*near));
#include <colorspace_fragment>
}`
  });
  const sg = new T.PlaneGeometry(sw, shh);
  sg.translate(X(w / 2), Y(h / 2), 0);
  const so = mesh(g, sg, sm, "cast");
  so.position.z = 15e-4 - back;
  so.renderOrder = 1;
  return g;
}
export function frameWall(scene) {
  const all = new T.Group();
  all.name = "frame_wall";
  all.position.set(WALL, AT[1], AT[0]);
  all.rotation.y = P / 2;
  const dark = warmLit(new T.MeshStandardMaterial({ color: 9396020, vertexColors: true, roughness: 0.8, side: T.DoubleSide }), [1.05, 0.96, 0.82], 1, 0.03);
  dims(dark);
  globalThis.__frames = { level: frameLevel };
  for (const id in FRAMES) {
    const { k, at: [x0, y0, w, h], o, i: I, g: [gw, gh], h: hs } = FRAMES[id], g = new T.Group(), D = DEEP[id], X = (v) => (x0 + v - MID[0]) * PX, Y = (v) => (MID[1] - y0 - v) * PX, H = un(hs);
    g.name = "frame_" + id;
    g.add(carved(FRAMES[id], { id, deep: D, sx: PX, sy: PX, mid: [MID[0] - x0, MID[1] - y0] }));
    const iw = (I[2] - I[0]) * PX, ih = (I[3] - I[1]) * PX, cx = X((I[0] + I[2]) / 2), cy = Y((I[1] + I[3]) / 2), map = load("pic_" + id);
    const geo = k === "r" ? new T.PlaneGeometry(iw + 4e-3, ih + 4e-3) : new T.CircleGeometry(0.5, 72);
    if (k === "e") {
      geo.scale(iw + 4e-3, ih + 4e-3, 1);
    }
    const art = warmLit(new T.MeshStandardMaterial({ map, roughness: 0.85 }), [1.05, 0.965, 0.85], 1.26, 0.13), aw = art.onBeforeCompile, ak = art.customProgramCacheKey(), lamp = id === "castle";
    art.customProgramCacheKey = () => ak + "-画芯" + lamp + k;
    const fit = { value: new T.Vector2(1, 1) };
    const im = () => {
      const m = map.image;
      if (!m?.width) return setTimeout(im, 120);
      const a2 = m.width / m.height, b = iw / ih;
      fit.value.set(a2 > b ? b / a2 : 1, a2 > b ? 1 : a2 / b);
    };
    im();
    art.onBeforeCompile = function(s, r) {
      aw.call(this, s, r);
      Object.assign(s.uniforms, { fit, flick: glow });
      s.vertexShader = "uniform vec2 fit;varying vec2 q0;\n" + s.vertexShader.replace("#include <uv_vertex>", "#include <uv_vertex>\nq0=uv;vMapUv=(uv-.5)*fit+.5;");
      s.fragmentShader = "uniform float flick;varying vec2 q0;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", `{vec2 e=q0-.5;
        ${k === "r" ? `vec2 b=vec2(${iw.toFixed(3)},${ih.toFixed(3)});float sh=.62*exp(-(1.-q0.y)*b.y/.016)+.30*exp(-min(q0.x,1.-q0.x)*b.x/.010)+.12*exp(-q0.y*b.y/.007);` : `float d=(.5-length(e))*${Math.min(iw, ih).toFixed(3)};float sh=exp(-d/.014)*(.34+.34*smoothstep(-.2,.45,e.y));`}
        gl_FragColor.rgb*=1.-min(sh,.8);${lamp ? `vec2 f=(vMapUv-vec2(.2425,.160))*vec2(1.333,1.);float r=dot(f*vec2(1.,.72),f*vec2(1.,.72));float m=exp(-r/.0011)+.30*exp(-r/.0065);gl_FragColor.rgb*=1.+(flick-1.)*m;` : ""}}
#include <tonemapping_fragment>`);
    };
    const a = mesh(g, geo, dims(art), "pic");
    a.position.set(cx, cy, D * 0.14);
    all.add(g);
  }
  const t0 = performance.now();
  all.children[0].getObjectByName("pic").onBeforeRender = () => {
    const t = (performance.now() - t0) / 1e3;
    glow.value = 1 + 0.1 * Math.sin(t * 2.1 + 1.3 * Math.sin(t * 0.7)) + 0.06 * Math.sin(t * 5.3 + 2 * Math.sin(t * 1.1)) + 0.035 * Math.sin(t * 11.7);
  };
  scene.add(all);
  return all;
}

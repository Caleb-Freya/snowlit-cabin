import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { room, carved } from "./framewall.js?v=pub1224d";
import { SWAN } from "./swan_data.js?v=pub1224d";
import { SPRING } from "./spring_data.js?v=pub1224d";
import { coverArt } from "./binding.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp, rnd = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
let env;
const HALL = new V(-1.85, 1.33, -4.28), DESK = new V(-1.396, 0.96, -1.225);
function mat(o = {}) {
  if (!env) {
    env = new T.TextureLoader().load("./winter/maps/jewel_env.webp");
    env.colorSpace = T.NoColorSpace;
    env.wrapS = T.RepeatWrapping;
    env.minFilter = T.LinearMipmapLinearFilter;
  }
  const { lamp = HALL, metal = 0, lod = 3, f0 = 0.04, gain = 1, kind = "", map = null, side = T.FrontSide, wrap = 0.25 } = o;
  return new T.ShaderMaterial({
    side,
    vertexColors: true,
    defines: kind ? { [kind]: 1 } : {},
    uniforms: { env: { value: env }, roomL: room, lamp: { value: lamp }, map: { value: map } },
    vertexShader: `varying vec3 wP,wN,vC,oP;varying vec2 u0;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;oP=position;wN=mat3(modelMatrix)*normal;vC=color;u0=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `uniform sampler2D env,map;uniform float roomL;uniform vec3 lamp;varying vec3 wP,wN,vC,oP;varying vec2 u0;
      vec3 E(vec3 d,float l){vec2 q=vec2(atan(-d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=textureLod(env,q,l).rgb;return c*c*8.;}
      float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP);if(!gl_FrontFacing)N=-N;vec3 b=vC;float metal=${metal.toFixed(2)},lod=${lod.toFixed(2)},f0=${f0.toFixed(3)},thru=0.;
      #ifdef LEATHER
        vec4 tx=texture2D(map,u0);float foil=0.;
        #ifdef ART
        foil=smoothstep(.135,.60,tx.r);b=mix(vec3(.018,.052,.040),vec3(1.),0.);
        #endif
        vec3 q=oP*620.;float g1=vn(q),g2=vn(q*2.3);float e=.35;vec3 gr=vec3(vn(q+vec3(e,0,0))-g1,vn(q+vec3(0,e,0))-g1,vn(q+vec3(0,0,e))-g1);N=normalize(N-gr*mix(.55,.15,foil));
        b*=.74+.36*g1+.16*g2+.35*vn(oP*24.);b=mix(b,vec3(.80,.47,.155)*(.62+.45*vn(oP*160.)),foil);metal=foil;lod=mix(4.2,3.4,foil);
      #endif
      #ifdef PAPER
        float ln=wP.y*3100.+1.3*vn(oP*vec3(60.,900.,60.))+.6*sin(oP.x*40.);b*=.70+.20*vn(vec3(oP.x*30.,oP.y*2600.,oP.z*30.))+.12*sin(ln)*clamp(1.2-fwidth(ln)*.35,0.,1.)+.16*vn(oP*90.);
      #endif
      #ifdef LEAF
        float a=abs(u0.x),rib=smoothstep(.085,.02,a),vein=smoothstep(.16,.0,abs(fract(u0.y*7.-a*1.1)-.5))*smoothstep(.95,.3,a);b=mix(b,b*1.9+vec3(.03,.045,.012),rib*.75+vein*.16);b=mix(b,b*1.7+vec3(.035,.040,.012),smoothstep(.90,1.,a)*.7);
      #endif
      float nv=clamp(dot(N,Vw),0.,1.);vec3 R=reflect(-Vw,N),Lv=lamp-wP;float d2=dot(Lv,Lv);vec3 L=normalize(Lv);
      float w=clamp(dot(N,normalize(vec3(.25,.72,.64)))*.5+.5,0.,1.);
      vec3 lampC=vec3(1.,.64,.33)*1.55/(1.+9.*d2);
      vec3 I=vec3(.30,.225,.165)*(.75+.25*N.y)+vec3(.50,.385,.275)*w*w+lampC*max((dot(N,L)+${wrap.toFixed(2)})/(1.+${wrap.toFixed(2)}),0.);
      #ifdef WAX
        I+=vec3(.16,.10,.055)*(.6+.6*pow(1.-nv,2.));
      #endif
      #ifdef PETAL
        I+=lampC*.25+vec3(.09,.07,.05);
      #endif
      float F=f0+(1.-f0)*pow(1.-nv,5.)*.7;vec3 r0=E(R,lod);float kl=max(dot(R,L),0.),kr=max(dot(R,normalize(vec3(.42,.80,.43))),0.);
      float sh=mix(260.,14.,clamp(lod/5.,0.,1.));vec3 spec=(r0*(1.+r0*2.)*1.5+vec3(1.,.86,.66)*pow(kr,sh)*1.1+lampC*pow(kl,sh)*3.)*F;
      vec3 mt=b*(r0*(1.+r0*1.3)*1.7+E(R,5.)*1.5+I*.42+vec3(1.,.86,.62)*pow(kr,sh)*1.15+lampC*pow(kl,sh)*2.2);
      vec3 c=mix(b*I+spec,mt,metal)*${gain.toFixed(3)};
      gl_FragColor=vec4(max(c,0.)*mix(.16,1.,(roomL-.4)/.6),1.);
      #include <colorspace_fragment>
    }`
  });
}
const lin = (h) => {
  const c = new T.Color(h);
  return [c.r, c.g, c.b];
};
const add = (g, geo, m, name) => {
  const o = new T.Mesh(geo, m);
  o.name = name;
  o.raycast = () => {
  };
  g.add(o);
  return o;
};
function grid(nu, nv, f, ring = false) {
  const p = [], t = [], c = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [q, w = [0, 0], k = [1, 1, 1]] = f(i / nu, j / nv);
    p.push(...q);
    t.push(...w);
    c.push(...k);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + nu + 1;
    ix.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(t, 2));
  g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  if (ring) {
    const n = g.attributes.normal, v = new V(), q = new V();
    for (let j = 0; j <= nv; j++) {
      const a = j * (nu + 1), b = a + nu;
      v.fromBufferAttribute(n, a).add(q.fromBufferAttribute(n, b)).normalize();
      n.setXYZ(a, v.x, v.y, v.z);
      n.setXYZ(b, v.x, v.y, v.z);
    }
  }
  return g;
}
const tint = (g, col, k = () => 1) => {
  if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
  const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const q = k(p.getX(i), p.getY(i), p.getZ(i), n.getY(i));
    for (let j = 0; j < 3; j++) c[i * 3 + j] = col[j] * q;
  }
  g.setAttribute("color", new T.BufferAttribute(c, 3));
  return g;
};
const at = (g, x, y, z, s = 1) => {
  g.scale(s, s, s);
  g.translate(x, y, z);
  return g;
};
const lathe = (L, col, n = 56) => {
  const g = grid(n, L.length - 1, (u, v) => {
    const a = -u * 2 * P, [y, r, k = 1] = L[Math.round(v * (L.length - 1))];
    return [[Math.cos(a) * r, y, Math.sin(a) * r], [u, v], col.map((c) => c * k)];
  }, true);
  return g;
};
const smoothL = (L, m = 6) => {
  const c = new T.CatmullRomCurve3(L.map(([y, r, k = 1]) => new V(y, r, k)), false, "centripetal"), o = [];
  for (let i = 0; i <= (L.length - 1) * m; i++) {
    const p = c.getPoint(i / ((L.length - 1) * m));
    o.push([p.x, Math.max(p.y, 0), p.z]);
  }
  return o;
};
const softShade = (g, x, y, z, rx, rz, a = 0.62) => {
  const o = add(g, new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.020,.007,.003,${a.toFixed(2)}*pow(1.-smoothstep(.30,1.,d),1.3));
#include <colorspace_fragment>
}` }), "soft_shade");
  o.rotation.x = -P / 2;
  o.scale.set(rx, rz, 1);
  o.position.set(x, y, z);
  o.renderOrder = 1;
  return o;
};
export function deskPieces(group, tray, book) {
  const g = new T.Group();
  g.name = "desk_pieces";
  const brass = lin(12159560), K = 2 * P;
  const L = [[0, 0, 0.62], [0.03, 0, 0.64], [0.055, 2e-4, 0.6], [0.066, 1e-3, 0.46], [0.071, 35e-4, 0.55], [0.0765, 7e-3, 0.85], [0.08, 88e-4, 1], [0.0835, 92e-4, 1.06], [0.085, 8e-3, 0.95], [0.0843, 62e-4, 0.7], [0.079, 3e-3, 0.5], [0.072, 4e-4, 0.4]];
  const t = grid(96, L.length * 4 - 4, (u, v) => {
    const a = -u * K, f = v * (L.length - 1), i = Math.min(L.length - 2, Math.floor(f)), w = f - i, q2 = L[i].map((x, j) => mix(x, L[i + 1][j], w)), e = ss(q2[0], 0.07, 0.084), r = q2[0] * (1 + 0.012 * e * Math.cos(a * 24)), k = q2[2] * (0.9 + 0.1 * Math.cos(a * 24) * e);
    return [[Math.cos(a) * r * 1, q2[1] + 32e-4, Math.sin(a) * r * 0.68], [u, v], brass.map((c) => c * k)];
  }, true);
  const parts = [t];
  for (const s2 of [-1, 1]) parts.push(tint(new T.TorusGeometry(0.0125, 21e-4, 10, 30, P).rotateX(P / 2 - 0.35).rotateY(s2 > 0 ? P / 2 : -P / 2).translate(s2 * 0.0835, 0.0118, 0), brass, () => 0.9));
  for (let i = 0; i < 4; i++) {
    const a = i * P / 2 + P / 4;
    parts.push(tint(new T.SphereGeometry(45e-4, 14, 10).translate(Math.cos(a) * 0.06, 28e-4, Math.sin(a) * 0.04), brass, () => 0.6));
  }
  const tr = add(g, mergeGeometries(parts), mat({ lamp: DESK, metal: 1, lod: 3.4, side: T.DoubleSide, gain: 0.8 }), "brass_tray");
  tr.position.set(tray[0], tray[1], tray[2]);
  softShade(g, tray[0], tray[1] + 12e-4, tray[2], 0.108, 0.08, 0.75);
  const un = (s2, A) => {
    const b = atob(s2), a = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return new A(a.buffer);
  }, q = un(SWAN.p, Int16Array), ix = un(SWAN.i, Uint16Array), cl = un(SWAN.c, Uint8Array), n = q.length / 3;
  const white = [0.86, 0.8, 0.71], beak = [0.66, 0.27, 0.075], one = (flip) => {
    const p = new Float32Array(n * 3), c = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const x = q[i * 3] / 2e4, y = q[i * 3 + 1] / 2e4, z = q[i * 3 + 2] / 2e4, k = cl[i] / 127, w = 0.74 + 0.26 * ss(z, 0, 0.35);
      p[i * 3] = flip ? 0.93 - x : x;
      p[i * 3 + 1] = z;
      p[i * 3 + 2] = flip ? y : -y;
      for (let j = 0; j < 3; j++) c[i * 3 + j] = k > 1.5 ? 0.012 : mix(white[j] * w, beak[j], Math.min(1, k));
    }
    const g2 = new T.BufferGeometry(), I = Array.from(ix);
    g2.setAttribute("position", new T.BufferAttribute(p, 3));
    g2.setAttribute("color", new T.BufferAttribute(c, 3));
    g2.setAttribute("uv", new T.BufferAttribute(new Float32Array(n * 2), 2));
    g2.setIndex(I);
    g2.computeVertexNormals();
    return g2;
  };
  const s = add(g, mergeGeometries([one(false), one(true)]), mat({ lamp: DESK, lod: 1, f0: 0.055, wrap: 0.5 }), "china_swans");
  s.geometry.translate(-0.465, -4e-3, 0);
  s.scale.setScalar(0.088);
  s.position.set(book[0], book[1], book[2]);
  s.rotation.y = P + 0.16;
  for (const d of [-1, 1]) softShade(g, book[0] + d * 0.038, book[1] + 1e-3, book[2] - d * 6e-3, 0.045, 0.027, 0.6);
  group.add(g);
  return g;
}
export function springFrame(root, x, y, w, h) {
  const S = SPRING, sx = w / (S.i[2] - S.i[0]), sy = h / (S.i[3] - S.i[1]), g = carved(S, { id: "spring", deep: 0.062, sx, sy, mid: [(S.i[0] + S.i[2]) / 2, (S.i[1] + S.i[3]) / 2], gain: 1.62, floor: 0.1, back: 0.024, shine: 0.26 });
  g.name = "spring_frame";
  g.position.set(x, y, -4.57);
  root.add(g);
  return g;
}
export function hallPieces(root) {
  const g = new T.Group();
  g.name = "hall_pieces";
  root.add(g);
  const Y = 0.8862;
  const brass = lin(12620108), ivory = [0.83, 0.72, 0.54], metal = [], wax = [], wick = [];
  for (const [x, z, tall, cl, sd] of [[-1.545, -4.325, 0.208, 0.128, 3], [-1.432, -4.225, 0.15, 0.112, 8]]) {
    const k = tall / 0.208, yy = (v) => 0.04 + (v - 0.04) * k, L = [[0, 0, 0.4], [0, 0.044, 0.5], [3e-3, 0.0475, 0.9], [7e-3, 0.048, 1], [0.0105, 0.0455, 0.8], [0.0125, 0.04, 0.55], [0.017, 0.0375, 1], [0.022, 0.03, 0.9], [0.027, 0.019, 0.7], [0.031, 0.0135, 0.6], [0.035, 0.0165, 1], [0.04, 0.017, 1], [0.044, 0.0115, 0.6], [yy(0.052), 95e-4, 0.8], [yy(0.062), 0.0125, 1], [yy(0.074), 0.0165, 1.05], [yy(0.088), 0.015, 1], [yy(0.1), 98e-4, 0.7], [yy(0.106), 0.0135, 1], [yy(0.111), 0.0135, 1], [yy(0.116), 85e-4, 0.6], [yy(0.134), 78e-4, 0.85], [yy(0.15), 0.01, 1], [yy(0.158), 0.015, 1], [yy(0.163), 0.015, 0.9], [yy(0.168), 98e-4, 0.6], [yy(0.176), 0.0125, 0.9], [yy(0.188), 0.0165, 1], [yy(0.196), 0.024, 1], [yy(0.199), 0.0265, 1.05], [yy(0.2015), 0.0255, 0.9], [yy(0.201), 0.017, 0.6], [yy(0.2075), 0.016, 0.9], [yy(0.208), 0.0145, 0.6]];
    metal.push(lathe(smoothL(L, 4), brass, 48).translate(x, Y, z));
    const r = rnd(sd * 911), a0 = r() * 6, H = cl, R = 0.0118;
    wax.push(grid(40, 30, (u, v) => {
      const a = -u * 2 * P, rim = 35e-4 * Math.sin(a + a0) + 18e-4 * Math.sin(a * 3 + a0 * 2);
      let yv, rr;
      if (v < 0.72) {
        const t = v / 0.72;
        yv = t * (H + rim);
        rr = R * (1 + 0.03 * Math.sin(t * 5 + a0));
        for (const [b, l, s] of [[a0, 0.55, 24e-4], [a0 + 2.3, 0.32, 2e-3]]) {
          const da = Math.atan2(Math.sin(a + b), Math.cos(a + b));
          rr += s * Math.exp(-da * da * 14) * ss(t, 1 - l, 1 - l + 0.06) * (1 - 0.25 * ss(t, 0.9, 1));
        }
      } else {
        const t = (v - 0.72) / 0.28;
        yv = H + rim * (1 - t) - 55e-4 * Math.sin(t * P / 2) + 12e-4 * Math.sin(t * P);
        rr = R * (1 - t);
      }
      return [[Math.cos(a) * rr, yv, Math.sin(a) * rr], [u, v], ivory.map((c) => c * (0.86 + 0.14 * ss(yv, 0, 0.03)) * (v > 0.8 ? 0.92 : 1))];
    }, true).translate(x, Y + tall - 4e-3, z));
    wick.push(tint(new T.CylinderGeometry(9e-4, 12e-4, 0.0115, 8).rotateZ(0.22).translate(x, Y + tall - 4e-3 + H - 5e-4, z), [0.018, 0.012, 0.01]));
    softShade(g, x + 0.01, 0.8876, z + 6e-3, 0.074, 0.066, 0.72);
  }
  add(g, mergeGeometries(metal), mat({ metal: 1, lod: 2.6, gain: 0.95 }), "candlesticks");
  add(g, mergeGeometries(wax), mat({ kind: "WAX", lod: 3.4, f0: 0.03, wrap: 0.6 }), "candles");
  add(g, mergeGeometries(wick), mat({ lod: 5 }), "wicks");
  bouquet(g);
  return g;
}
function bouquet(g) {
  const R = rnd(4242), O = new V(-0.405, 1.096, -4.302), leaves = [], stems = [], berry = [], caps = [], needle = [], petals = [], gold = [], M = new T.Matrix4(), q = (a, b) => a.clone().lerp(b, 0.5);
  const frame = (p, dir, up) => {
    const y = dir.clone().normalize(), x = up.clone().cross(y).normalize(), z = x.clone().cross(y).normalize();
    return M.clone().makeBasis(x, y, z).setPosition(p);
  };
  const stem = (a, b, bow, r = 21e-4, col = [0.085, 0.05, 0.026]) => {
    const c = new T.CatmullRomCurve3([a, q(a, b).add(bow), b]);
    stems.push(tint(new T.TubeGeometry(c, 14, r, 7, false), col));
    return c;
  };
  const leaf = (p, dir, up, L, W, c) => {
    const n = 4, cv = 0.12 + 0.35 * R(), fold = 0.3 + 0.3 * R(), wv = 0.2 + 0.22 * R(), ph = R() * 2, tw = (R() - 0.5) * 0.6, gs = [];
    for (const s of [1, -1]) gs.push(grid(8, 44, (u, v) => {
      const a = (u * 2 - 1) * s, t2 = v, sp = 1 - Math.abs(Math.sin(P * (n * t2 + 0.5))), wd = W * Math.pow(Math.sin(P * Math.min(0.999, 0.035 + 0.95 * t2)), 0.62) * (0.56 + 0.5 * Math.pow(sp, 1.5)) * (1 - 0.1 * t2), k = Math.abs(a), lens = 11e-4 * (1 - k * k) * s, x = a * wd, z = lens + fold * k * wd - 16e-4 * Math.exp(-a * a * 90) * (s > 0 ? 1 : 0.3) + wv * wd * k * k * Math.cos(P * 2 * n * t2 + ph) - cv * L * t2 * t2 + tw * x * t2;
      return [[x, t2 * L, z], [a, t2], c.map((q2) => q2 * (s > 0 ? 1 : 0.62) * (0.8 + 0.2 * k) * (0.72 + 0.28 * ss(t2, 0, 0.25)))];
    }));
    for (const e2 of gs) e2.applyMatrix4(frame(p, dir, up));
    const e = gs[0].attributes.position, t = new V();
    for (let i = 0; i < e.count; i++) for (const [x, y, z, d, s] of ROSES) {
      t.fromBufferAttribute(e, i).sub(O);
      t.x -= x;
      t.y -= y;
      t.z -= z;
      const h = t.dot(d);
      if (h > -0.01 && h < 0.075 && Math.sqrt(Math.max(0, t.lengthSq() - h * h)) < s * 1.12) return;
    }
    leaves.push(...gs);
  };
  const ROSES = [[0.04, 0.118, 0.15, [0.1, 0.32, 1], 0.04], [0.098, 0.05, 0.158, [0.35, 0.02, 1], 0.036], [0.112, 0.158, 0.105, [0.42, 0.85, 0.55], 0.026]].map((q2) => (q2[3] = new V(...q2[3]).normalize(), q2));
  const greens = [[0.03, 0.078, 0.026], [0.04, 0.095, 0.032], [0.024, 0.064, 0.026], [0.052, 0.105, 0.034]];
  const twig = (to, k, sz = 1) => {
    const b = O.clone().add(new V(...to)), a = O.clone().add(new V(to[0] * 0.1, -0.05, to[2] * 0.12)), c = stem(a, b, new V(to[0] * -0.1, 0.03, 0.012));
    for (let i = 0; i < k; i++) {
      const t = 0.42 + 0.58 * i / (k - 1), p = c.getPoint(t), d = c.getTangent(t), an = i * 2.4 + R() * 1.2, side = new V(Math.cos(an), 0.15 + 0.35 * R(), Math.sin(an) * 0.75 + 0.3), dir = i === k - 1 ? d.clone().add(side.multiplyScalar(0.25)) : d.clone().multiplyScalar(0.45).add(side);
      leaf(p, dir, new V((R() - 0.5) * 0.5, 0.55, 0.95), (0.076 + 0.032 * R()) * sz, (0.0225 + 6e-3 * R()) * sz, greens[Math.floor(R() * 4)]);
    }
    return c;
  };
  const T1 = [[-0.215, 0.1, 0.055], [-0.165, 0.215, 0.02], [-0.055, 0.275, 0], [0.06, 0.265, -0.02], [0.15, 0.185, 0.03], [0.215, 0.085, 0.045], [0.03, 0.15, 0.105], [-0.095, 0.08, 0.12], [0.12, 0.06, 0.115], [-0.02, 0.2, 0.06]];
  T1.forEach((t, i) => twig(t, i < 6 ? 7 : 5));
  const bunch = (x, y, z, n, sd) => {
    const r = rnd(sd), c = O.clone().add(new V(x, y, z)), root = O.clone().add(new V(x * 0.55, y * 0.55, z * 0.4));
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, h = 1 - 2 * (i + 0.5) / n, e = Math.sqrt(1 - h * h), p = c.clone().add(new V(Math.cos(a) * e * 0.024, h * 0.027, Math.abs(Math.sin(a) * e) * 0.022)), s = 78e-4 + 22e-4 * r(), k = 0.8 + 0.4 * r();
      stem(root, p, new V(0, 6e-3, 6e-3), 9e-4, [0.1, 0.07, 0.03]);
      berry.push(tint(new T.SphereGeometry(s, 18, 14).translate(p.x, p.y, p.z), [0.5 * k, 0.012, 0.014]));
      const o = p.clone().sub(root).normalize().multiplyScalar(s * 0.97).add(p);
      caps.push(tint(new T.SphereGeometry(s * 0.17, 8, 6).translate(o.x, o.y, o.z), [0.02, 0.01, 6e-3]));
    }
  };
  bunch(-0.098, 0.18, 0.085, 11, 5);
  bunch(-0.055, 0.072, 0.135, 12, 9);
  bunch(0.052, 0.245, 0.045, 9, 14);
  bunch(-0.15, 0.115, 0.08, 7, 21);
  const fir = (to, sd, bow = 0.02) => {
    const r = rnd(sd), b = O.clone().add(new V(...to)), a = O.clone().add(new V(to[0] * 0.15, -0.03, to[2] * 0.1)), c = stem(a, b, new V(0, bow, 0.01), 17e-4), tw = [[c, 0.3, 1]];
    for (let i = 0; i < 4; i++) {
      const t = 0.5 + 0.12 * i, p = c.getPoint(t), d = c.getTangent(t), s = i % 2 ? 1 : -1, e = p.clone().add(d.clone().multiplyScalar(0.055 - 6e-3 * i)).add(new V(-d.y, d.x, 0.1).multiplyScalar(s * 0.04));
      tw.push([stem(p, e, new V(0, 4e-3, 0), 11e-4), 0, 0.55]);
    }
    for (const [k, t0, l] of tw) {
      const n = Math.round(120 * l);
      for (let i = 0; i < n; i++) {
        const t = t0 + (1 - t0) * (i + r()) / n, p = k.getPoint(Math.min(1, t)), d = k.getTangent(Math.min(1, t)), an = i * 2.4 + r(), s = new V(Math.cos(an), Math.sin(an) * 0.55 + 0.15, Math.sin(an) * 0.75);
        s.addScaledVector(d, -s.dot(d)).normalize();
        const dir = d.clone().multiplyScalar(0.75 + 0.3 * r()).add(s).normalize(), len = (0.0175 + 6e-3 * r()) * (1 - 0.35 * ss(t, 0.85, 1)), w = new T.ConeGeometry(85e-5, len, 4, 1).translate(0, len / 2, 0), kk = 0.7 + 0.6 * r();
        w.applyMatrix4(frame(p, dir, new V(0.1, 0.3, 1)));
        needle.push(tint(w, [0.04 * kk, 0.092 * kk, 0.048 * kk]));
      }
    }
  };
  fir([0.19, 0.3, -0.01], 31);
  fir([0.262, 0.215, 0.02], 37);
  fir([-0.225, 0.03, 0.09], 41, 0.03);
  fir([0.235, 0.02, 0.085], 43, 0.03);
  fir([-0.11, 0.3, -0.03], 47);
  const rose = (x, y, z, dir, size, open, sd) => {
    const r = rnd(sd), c = O.clone().add(new V(x, y, z)), F = frame(c, new V(...dir), new V(0.1, 1, 0.2));
    stem(O.clone().add(new V(x * 0.2, -0.02, z * 0.2)), c, new V(0, 0, 0.02), 22e-4, [0.1, 0.15, 0.05]);
    for (let i = 0; i < 5; i++) {
      const a = i * 2 * P / 5 + 0.2 * r(), lay = [0, 24e-4, 4e-4, 28e-4, 14e-4][i], ln = size * (1 + 0.08 * r()), wd = size * (0.56 + 0.05 * r()), wob = r() * 6;
      for (const s of [1, -1]) petals.push(grid(22, 26, (u, v) => {
        const k = (u * 2 - 1) * s, t = Math.sin(v * P / 2), w = wd * 1.2 * (t < 0.56 ? 0.34 + 0.66 * Math.sin(P / 2 * t / 0.56) : Math.sqrt(Math.max(0, 1 - ((t - 0.56) / 0.44) ** 2))), xx = k * w, rr = t * ln * (open ? 1 : 0.66), up = (open ? 0.36 : 1.15) * ln * t * t * (open ? 1 : 0.8) + (open ? 0.2 : 0.55) * w * k * k + 16e-4 * Math.sin(k * 5 + wob) * t + lay + s * 6e-4 * (1 - k * k) * Math.sin(P * t), X = Math.cos(a) * rr * (open ? 1 : Math.cos(t * 1.35)) - Math.sin(a) * xx * (open ? 1 : 0.85), Z = Math.sin(a) * rr * (open ? 1 : Math.cos(t * 1.35)) + Math.cos(a) * xx * (open ? 1 : 0.85), g0 = 1 - ss(t, 0.06, 0.34), ed = (0.94 + 0.06 * Math.cos(k * 9)) * (1 - [0.26, 0, 0.22, 0, 0.1][i] * ss(Math.abs(k), 0.45, 1) * ss(t, 0.15, 0.5));
        return [[X, up, Z], [k, t], [mix(0.88, 0.52, g0 * 0.7) * ed, mix(0.8, 0.6, g0 * 0.7) * ed, mix(0.62, 0.26, g0) * ed].map((q2) => q2 * (s > 0 ? 1 : 0.86))];
      }).applyMatrix4(F));
    }
    if (open) {
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4, rr = size * (0.09 + 0.19 * Math.sqrt(i / 46)), h = size * (0.2 + 0.1 * r()), p0 = new V(Math.cos(a) * rr * 0.5, 1e-3, Math.sin(a) * rr * 0.5), p1 = new V(Math.cos(a) * rr * 1.25, h, Math.sin(a) * rr * 1.25);
        gold.push(tint(new T.TubeGeometry(new T.LineCurve3(p0, p1), 1, 35e-5, 4), [0.62, 0.56, 0.24]).applyMatrix4(F), tint(new T.SphereGeometry(13e-4, 7, 6).scale(1, 1.4, 1).translate(p1.x, p1.y, p1.z), [0.78, 0.5, 0.075]).applyMatrix4(F));
      }
      gold.push(tint(new T.SphereGeometry(size * 0.085, 14, 10).scale(1, 1.3, 1).translate(0, size * 0.07, 0), [0.3, 0.4, 0.1]).applyMatrix4(F));
    }
  };
  rose(0.04, 0.118, 0.15, [0.1, 0.32, 1], 0.04, true, 3);
  rose(0.098, 0.05, 0.158, [0.35, 0.02, 1], 0.036, true, 12);
  rose(0.112, 0.158, 0.105, [0.42, 0.85, 0.55], 0.034, false, 19);
  add(g, mergeGeometries(leaves), mat({ kind: "LEAF", lod: 2.7, f0: 0.05, wrap: 0.35, gain: 1.12 }), "holly_leaves");
  add(g, mergeGeometries(stems), mat({ lod: 4.5 }), "stems");
  add(g, mergeGeometries(berry), mat({ lod: 1.4, f0: 0.055 }), "berries");
  add(g, mergeGeometries(caps), mat({ lod: 5 }), "berry_caps");
  add(g, mergeGeometries(needle), mat({ lod: 4, f0: 0.03, wrap: 0.4, gain: 1.1 }), "fir");
  add(g, mergeGeometries(petals), mat({ kind: "PETAL", lod: 4.5, f0: 0.03, wrap: 0.55 }), "hellebore");
  add(g, mergeGeometries(gold), mat({ lod: 4.5, wrap: 0.5 }), "stamens");
}
export function album(root) {
  const g = new T.Group();
  g.name = "Album · Noël";
  root.add(g);
  g.position.set(-0.785, 0.8862, -4.264);
  g.rotation.y = -0.105;
  const W = 0.428, D = 0.347, H0 = 0.0105, H1 = 0.071, TOP = 0.083, green = [0.02, 0.062, 0.047], worn = [0.115, 0.105, 0.058], lea = [], foil = [];
  for (const [y, h] of [[H0 / 2, H0], [(H1 + TOP) / 2, TOP - H1]]) {
    const b = new RoundedBoxGeometry(W, h, D, 5, 46e-4), p = b.attributes.position, c = new Float32Array(p.count * 3), r = rnd(77);
    for (let i = 0; i < p.count; i++) {
      const x = Math.abs(p.getX(i)) / (W / 2), z = Math.abs(p.getZ(i)) / (D / 2), e = Math.max(ss(x, 0.982, 1) * ss(z, 0.9, 1), ss(z, 0.98, 1) * ss(x, 0.9, 1)) * 0.9 + 0.16 * Math.max(ss(x, 0.99, 1), ss(z, 0.988, 1));
      for (let j = 0; j < 3; j++) c[i * 3 + j] = mix(green[j], worn[j], Math.min(1, e));
    }
    b.setAttribute("color", new T.BufferAttribute(c, 3));
    b.translate(0, y, 0);
    if (!b.index) b.setIndex([...Array(p.count).keys()]);
    lea.push(b);
  }
  const bands = [-0.128, -0.066, 0, 0.066, 0.128], sp = grid(130, 22, (u, v) => {
    const z = (u - 0.5) * (D - 2e-3), a = (v - 0.5) * P, b = bands.reduce((s, q) => s + Math.exp(-(((z - q) / 42e-4) ** 2)), 0), end = 1 - 0.1 * ss(Math.abs(z), D / 2 - 8e-3, D / 2), r = (0.0215 + 42e-4 * b) * end, yy = Math.sin(a) * (TOP / 2 - 8e-4 + 12e-4 * b) * end;
    return [[-W / 2 + 0.01 - Math.cos(a) * r, TOP / 2 + yy, z], [0, 0], green.map((c, j) => mix(c, worn[j], 0.3 * b * Math.cos(a)))];
  });
  lea.push(sp);
  add(g, mergeGeometries(lea.map((x) => {
    for (const k of Object.keys(x.attributes)) if (!["position", "normal", "uv", "color"].includes(k)) x.deleteAttribute(k);
    return x;
  })), mat({ kind: "LEATHER", f0: 0.045, side: T.DoubleSide, gain: 1.25 }), "album_leather");
  for (const q of bands) for (const d of [-82e-4, 82e-4]) foil.push(grid(3, 20, (u, v) => {
    const a = (v - 0.5) * P * 0.94, r = 0.0221;
    return [[-W / 2 + 0.01 - Math.cos(a) * r, TOP / 2 + Math.sin(a) * (TOP / 2 - 2e-4), q + d + (u - 0.5) * 16e-4], [0, 0], [0.75, 0.46, 0.16]];
  }));
  add(g, mergeGeometries(foil), mat({ metal: 1, lod: 3.6, side: T.DoubleSide, gain: 0.95 }), "album_gilt");
  const art = mat({ kind: "LEATHER", map: coverArt(), f0: 0.045, gain: 1.25 });
  art.defines.ART = 1;
  const top = tint(new T.PlaneGeometry(W - 0.012, D - 0.01, 1, 1).rotateX(-P / 2).translate(0, TOP + 35e-5, 0), [1, 1, 1]);
  add(g, top, art, "album_cover");
  const pw = W - 0.03, pd = D - 0.022, ph = H1 - H0, N = 9, pg = grid(120, N, (u, v) => {
    const s = u * (pw * 2 + pd * 2), y = H0 + ph * v, c = 42e-4 * (1 - Math.pow(v * 2 - 1, 2));
    let x, z;
    const a = pd / 2 - c, b = pw / 2 - c;
    if (s < pw) {
      x = -pw / 2 + s;
      z = a;
    } else if (s < pw + pd) {
      x = b;
      z = pd / 2 - (s - pw);
    } else if (s < pw * 2 + pd) {
      x = pw / 2 - (s - pw - pd);
      z = -a;
    } else {
      x = -pw / 2;
      z = -pd / 2 + (s - pw * 2 - pd);
    }
    x = Math.min(x, b);
    z = T.MathUtils.clamp(z, -a, a);
    const e = 0.55 + 0.45 * ss(Math.min(v, 1 - v), 0, 0.1);
    return [[x + 7e-3, y, z], [u, v], [0.62 * e, 0.47 * e, 0.29 * e]];
  });
  const flat = pg.toNonIndexed();
  flat.computeVertexNormals();
  add(g, flat, mat({ kind: "PAPER", lod: 5, side: T.DoubleSide, gain: 1.05 }), "album_pages");
  const path = new T.CatmullRomCurve3([[0.08, 0.04, 0.13], [0.084, 0.04, 0.158], [0.087, 0.036, 0.176], [0.09, 0.016, 0.19], [0.095, -4e-3, 0.204], [0.099, -0.027, 0.214], [0.098, -0.052, 0.217], [0.1, -0.082, 0.218]].map((p) => new V(...p))), rb = [];
  for (const s of [1, -1]) rb.push(grid(10, 60, (u, v) => {
    const k = (u - 0.5) * s, p = path.getPoint(v), t = path.getTangent(v), w = 0.0235, cut = v > 0.93 ? (v - 0.93) / 0.07 : 0, nx = 0, ny = -t.z, nz = t.y, b = 16e-4 * Math.cos(k * 7 + v * 9) * ss(v, 0.15, 0.4) - s * 45e-5, dn = cut * 0.013 * (1 - Math.abs(k) * 2);
    return [[p.x + k * w + 3e-3 * Math.sin(v * 6) * v, p.y - ny * b + dn, p.z - nz * b], [u, v], [0.42, 0.012, 0.03]];
  }));
  add(g, mergeGeometries(rb), mat({ lod: 3.6, f0: 0.07, wrap: 0.4 }), "album_ribbon");
  softShade(g, 0.012, 1e-3, 0.012, 0.285, 0.235, 0.8);
  return () => {
  };
}

import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { fabric, tone, grid, put, tube, YG, BR } from "./casket.js?v=pub1224d";
import { glass, glassy } from "./toiletry.js?v=pub1224d";
import { mirror } from "./mirrors.js?v=pub1224d";
import { mat as pearlMat } from "./jewels.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp, rnd = (s) => () => (s = s * 16807 % 2147483647) / 2147483647, D2 = { side: T.DoubleSide };
const LIT = "float w=dot(N,K1)*.5+.5;c=vC*(E(N,6.)*1.1+vec3(.135,.120,.105)+vec3(.62,.55,.47)*w*w);";
const F = {
  
  gloss: `${LIT}vec3 r0=E(R,1.);float f=.045+.7*pow(1.-nv,5.);c+=(r0*(1.+r0*2.)*1.8+E(R,4.)*.5)*f+vec3(1.,.94,.85)*(pow(max(dot(R,K1),0.),170.)*.60+pow(max(dot(R,K1),0.),24.)*.06);`,
  
  matte: `float g=mix(.5,vn(oP*900.)*.6+vn(oP*2600.)*.4,far(oP,1700.));N=normalize(N+(vec3(g,vn(oP*900.+7.),vn(oP*900.+13.))-.5)*.16);${LIT}c*=.88+.24*g;c+=vC*vec3(.10,.08,.07)*pow(1.-nv,3.);`,
  
  polish: `float br=blur(R),kf=1./(1.+br*5.);vec3 r0=E(R,lod(R,1.)),r1=E(R,4.5);float w=dot(N,K1)*.5+.5,hz=smoothstep(-.25,.25,R.y+.25*sin(R.x*3.));c=vC*(r0*(1.+r0*1.8)*1.8+r1*1.3+mix(vec3(.150,.128,.098),vec3(.40,.345,.27),hz*(.35+.65*w*w)));c+=vC*vec3(1.,.92,.76)*(pow(max(dot(R,K1),0.),mix(8.,60.,kf))*1.5+pow(max(dot(R,K2),0.),mix(8.,36.,kf))*.6)*kf;`,
  
  wood: `float g=vn(vec3(oP.x*46.,oP.y*420.,oP.z*420.)),h=vn(vec3(oP.x*130.,oP.y*1500.,oP.z*1500.));${LIT}c*=.62+.52*g+.22*h;vec3 r0=E(R,2.);c+=(r0*(1.+r0)*1.4+vec3(.03))*(.05+.6*pow(1.-nv,5.))+vec3(1.,.93,.82)*pow(max(dot(R,K1),0.),46.)*.17;`,
  
  satin: `vec3 Q=normalize(vec3(.72,.42,.55));float sl=dot(N,Q),a1=max(dot(R,K1),0.),a2=max(dot(R,K2),0.);c=vC*(E(N,6.)+vec3(.12,.11,.10)+.85*smoothstep(-.25,1.1,sl))+mix(vC,vec3(.9,.8,.75),.45)*(pow(a1,5.)*.40+pow(a1,26.)*.20+pow(a2,7.)*.24)*(.80+.40*vn(oP*vec3(1300.)))+vC*pow(1.-nv,3.)*.5;`,
  
  silk: `{float wx=u0.x*150.+4.*vn(vec3(u0.x*24.,u0.y*7.,1.)),q=1.-smoothstep(.4,1.2,fwidth(wx));vec3 tg=normalize(cross(N,vec3(0.,1.,.001)));N=normalize(N+(tg*(vn(vec3(wx,u0.y*9.,2.))-.5)*.42+vec3(vn(oP*520.),vn(oP*520.+5.),vn(oP*520.+9.))*.16-.08)*q);R=reflect(-Vw,N);nv=clamp(dot(N,Vw),0.,1.);}vec3 Q=normalize(vec3(.72,.42,.55));float sl=dot(N,Q),a1=max(dot(R,K1),0.),a2=max(dot(R,K2),0.);c=vC*(E(N,6.)+vec3(.20,.185,.175)+.62*smoothstep(-.55,1.15,sl))+mix(vC,vec3(.92,.76,.70),.40)*(pow(a1,3.5)*.26+pow(a1,11.)*.17+pow(a2,4.)*.14)+vC*pow(1.-nv,2.5)*.40;`,
  
  leather: `float g=vn(oP*1500.),g2=vn(oP*980.);vec2 q=u0*100.;float d=length(vec2(q.x,(q.y-.42)*1.18+.16*q.x*q.x))-.78;d=min(d,length((q-vec2(-1.08,-.40))*vec2(1.25,.95))-.36);d=min(d,length((q-vec2(-.40,-1.02))*vec2(1.25,.92))-.40);d=min(d,length((q-vec2(.40,-1.02))*vec2(1.25,.92))-.40);d=min(d,length((q-vec2(1.08,-.40))*vec2(1.25,.95))-.36);
   float e=exp(-d*d*210.),ins=1.-smoothstep(-.05,.05,d);vec3 gd=dFdx(d)*normalize(dFdx(wP)+1e-7)+dFdy(d)*normalize(dFdy(wP)+1e-7);N=normalize(N+(vec3(g,g2,vn(oP*1500.+9.))-.5)*.20-(length(gd)>1e-6?normalize(gd):vec3(0.))*e*.55);R=reflect(-Vw,N);${LIT}c*=(.86+.26*g2)*(1.-.13*ins)*(1.-.30*e);c+=vec3(1.,.90,.82)*(pow(max(dot(R,K1),0.),14.)*.055+pow(max(dot(R,K1),0.),50.)*.05);`,
  
  pages: `${LIT}c*=.80+.28*vn(vec3(oP.x*30.,oP.y*5200.,oP.z*30.));`,
  
  glassy: `vec3 a=E(R,.4);float st=smoothstep(-.4,1.,sin(dot(R.xy,vec2(3.1,2.2))*2.2+.6));a=min(mix(vec3(dot(a,vec3(.35,.5,.15)))*vec3(1.10,.96,.82),a,.22),vec3(.30));c=a*1.25+mix(vec3(.085,.074,.064),vec3(.34,.305,.265),st)*(.65+.35*clamp(R.y+.3,0.,1.));c*=vC.r;`,
  
  felt: `vec3 q3=mat3(.6,.64,.48,-.8,.48,.36,0.,-.6,.8)*oP;float fa=far(oP,1500.),a=mix(.5,vn(oP*760.),fa),b=mix(.5,vn(oP*2400.),fa),a3=(.5*vn(q3*390.)+.5*vn(q3.zxy*640.+oP*270.));N=normalize(N+(vec3(a,vn(oP*760.+5.),vn(oP*760.+11.))-.5)*.55*fa+(vec3(a3,vn(q3*390.+5.),vn(q3*390.+11.))-.5)*.20);${LIT}c*=(.90+.10*a+.06*b)*(.97+.06*a3);c+=vC*vec3(.34,.30,.27)*pow(1.-nv,2.);`
};
const mk = (k, o = {}) => fabric("x", { face: F[k], dim: 0.62, ...o });
const fuzz = () => fabric("x", { dim: 0.62, face: `float h=u0.x,fp=length(fwidth(oP.xz)),fa=1.-smoothstep(.45,1.30,fp*4300.);vec2 gr=normalize(oP.xz-vec2(0.,.006)+(vec2(vn(oP*150.),vn(oP*150.+9.))-.5)*.030+1e-5);vec2 g=(oP.xz-gr*h*h*.00135)*4300.;vec2 i=floor(g),f=fract(g)-.5;float r=h3(vec3(i,3.));
   if(fa>.03?(r<h*.80*fa||length(f+(vec2(h3(vec3(i,7.)),h3(vec3(i,9.)))-.5)*.35)>mix(1.5,.62-.28*h,fa)):h>.45)discard;
   vec3 N0=N;N=normalize(N+vec3(gr.x,0.,gr.y)*.16+(vec3(vn(oP*620.),.5,vn(oP*620.+9.))-.5)*.16);${LIT}c*=mix(1.,.90+.16*h,fa)*mix(1.,.95+.10*r,fa);c+=vC*vec3(.20,.18,.155)*pow(1.-clamp(dot(N0,Vw),0.,1.),1.8);` });
const rev = (L, col, n = 72) => grid(n, L.length - 1, (u, v) => {
  const [r, y, k = 1, c = col] = L[Math.round(v * (L.length - 1))], a = -u * 2 * P;
  return [[Math.cos(a) * r, y, Math.sin(a) * r], [u, v], c.map((x) => x * k)];
}, true);
const ball = (r, p, col, s = [1, 1, 1], n = 14) => tone(new T.SphereGeometry(r, n, Math.round(n * 0.7)).scale(...s).translate(...p), col);
const node = (inn, x, y, z, ry = 0, rx = 0, rz = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  g.rotation.set(rx, ry, rz, "YXZ");
  inn.add(g);
  return g;
};
const SH = (a) => new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: "varying vec2 q;void main(){q=position.xy;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;m.xyz-=normalize(m.xyz)*.007;vec4 n=projectionMatrix*m;gl_Position.z=n.z/n.w*gl_Position.w;}", fragmentShader: `varying vec2 q;void main(){gl_FragColor=vec4(.055,.022,.012,${a.toFixed(2)}*pow(1.-smoothstep(.30,1.,length(q)),1.3));
#include <colorspace_fragment>
}` });
const shadow = (inn, x, y, z, rx, rz, ry = 0, a = 0.62) => {
  const o = put(inn, new T.PlaneGeometry(2, 2), SH(a), "charm_shade");
  o.rotation.set(-P / 2, 0, ry);
  o.scale.set(rx, rz, 1);
  o.position.set(x + 3e-3, y, z + 2e-3);
  o.renderOrder = 1;
};
const pearls = (par, at, r) => {
  const m = pearlMat(0);
  m.vertexShader = m.vertexShader.replace("tn=vec4(1.)", "tn=vec4(1.,1.,1.,.4)");
  return put(par, at.map((p) => ball(r, p, [1, 1, 1], [1, 1, 1], 16)), m, "charm_pearls");
};
const spots = (q) => ({ x: (f) => mix(q.x0, q.x1, f), z: (d) => q.z1 - d - 0.044, y: q.y + 52e-4 });
export function rightCharms(inn, q) {
  const { x, z, y } = spots(q), G = mk("polish", D2), IV = [0.7, 0.6, 0.485];
  {
    const g = node(inn, x(0.265), y, z(0.128), 0.52), R = 0.0345;
    put(g, rev([[0, 0, 0.3], [R * 0.9, 2e-4, 0.4], [R * 0.985, 22e-4, 0.7], [R, 45e-4, 0.9], [R * 0.995, 78e-4, 1], [R * 0.965, 92e-4, 1]], IV), mk("gloss", D2), "compact");
    put(g, [rev([[R * 0.97, 88e-4, 0.7], [R * 0.985, 98e-4, 1], [R * 0.955, 0.0106, 1.05], [R * 0.88, 0.0104, 1], [R * 0.865, 94e-4, 0.7], [R * 0.86, 82e-4, 0.5]], YG), rev([[R * 1.004, 7e-3, 0.8], [R * 1.018, 77e-4, 1], [R * 1.004, 84e-4, 0.8]], YG), tone(new T.CapsuleGeometry(13e-4, 52e-4, 6, 12).rotateZ(P / 2).scale(1, 1, 1.2).translate(0, 82e-4, R * 1.02), YG), tone(new T.CylinderGeometry(17e-4, 17e-4, 0.017, 16).rotateZ(P / 2).translate(0, 0.0112, -R * 0.99), YG)], G, "compact_gold");
    put(g, rev([[R * 0.862, 88e-4, 0.55], [R * 0.84, 89e-4, 0.85], [R * 0.7, 85e-4, 1], [R * 0.4, 81e-4, 1.02], [1e-4, 8e-3, 1.02]], [0.7, 0.455, 0.315]), mk("matte", D2), "powder");
    const lid = new T.Group();
    lid.position.set(0, 0.0112, -R * 0.99);
    lid.rotation.x = -1.96;
    g.add(lid);
    const o = R * 0.99, sh = (k) => k.translate(0, 0, o);
    put(lid, sh(rev([[0, 62e-4, 1], [R * 0.55, 59e-4, 1], [R * 0.88, 46e-4, 1], [R * 0.985, 24e-4, 1], [R, 6e-4, 0.95], [R * 0.985, -6e-4, 0.8]], IV)), mk("gloss", D2), "compact_lid");
    put(lid, [sh(rev([[R * 0.99, -2e-4, 0.8], [R * 1.008, 8e-4, 1], [R * 0.99, -14e-4, 1], [R * 0.94, -16e-4, 1.05], [R * 0.89, -1e-3, 0.9], [R * 0.875, 2e-4, 0.5]], YG))], G, "compact_lid_gold");
    put(lid, sh(tone(new T.CircleGeometry(R * 0.885, 64).rotateX(P / 2).translate(0, -4e-4, 0))), glassy(void 0, { rad: R * 0.885 }), "compact_mirror");
    {
      const f = lid.getObjectByName("compact_mirror");
      f.geometry.computeBoundingSphere();
      const c = f.geometry.boundingSphere;
      f.material = glassy("smoothstep(.0,.07,1.-length(o-ctr)/rad)".replace("ctr", `vec3(${c.center.toArray().map((x2) => x2.toFixed(5))})`), { rad: R * 0.885, side: T.DoubleSide });
      Object.assign(f.material.uniforms, mirror(f, { lift: 16e-4 }));
    }
    shadow(inn, x(0.265), y - 1e-3, z(0.128), 0.05, 0.048, 0, 0.7);
  }
  {
    const g = node(inn, x(0.64), y + 52e-4, z(0.176), -0.72), W = [0.27, 0.098, 0.034], hw = (s) => {
      const e = Math.sqrt(Math.max(0, 1 - (s / 0.04) ** 2)) * 0.0305, h = mix(62e-4, 98e-4, ss(s, 0.045, 0.098)), n = s < 0 ? e : Math.max(e, mix(0.02, h, ss(s, 0.012, 0.05)) * (s > 0.02 ? 1 : 0));
      return s > 0.106 ? h * Math.sqrt(Math.max(0, 1 - ((s - 0.106) / 0.01) ** 2)) : s < 0.02 ? e : mix(e, Math.max(n, h), ss(s, 0.02, 0.036));
    };
    put(g, grid(40, 96, (u, v) => {
      const s = -0.04 + 0.156 * (0.5 - 0.5 * Math.cos(v * P)), a = u * 2 * P, b = hw(s), h = Math.min(b, 56e-4 + 6e-4 * ss(s, 0.05, 0.1)), c = Math.cos(a), n = Math.sin(a);
      return [[s, Math.sign(n) * Math.pow(Math.abs(n), 0.75) * h, Math.sign(c) * Math.pow(Math.abs(c), 0.9) * b], [0, 0], W.map((k) => k * (0.55 + 0.45 * ss(n, -0.7, 0.4)))];
    }, true), mk("wood", D2), "brush_wood");
    const dome = (X, Z) => 52e-4 + 5e-3 * Math.sqrt(Math.max(0, 1 - (X / 0.0335) ** 2 - (Z / 0.025) ** 2));
    put(g, grid(64, 14, (u, v) => {
      const a = -u * 2 * P, r2 = 1 - v, X = Math.cos(a) * r2 * 0.0335, Z = Math.sin(a) * r2 * 0.025;
      return [[X, dome(X, Z) - (v === 0 ? 8e-4 : 0), Z], [0, 0], [0.56, 0.43, 0.315].map((k) => k * (0.55 + 0.45 * ss(v, 0, 0.18)))];
    }, true), mk("matte", D2), "brush_pad");
    const pins = [], tips = [], r = rnd(41);
    for (let j = -6; j <= 6; j++) for (let i = -8; i <= 8; i++) {
      const X = (i + (j & 1) * 0.5) * 4e-3, Z = j * 36e-4;
      if ((X / 0.03) ** 2 + (Z / 0.0217) ** 2 > 1) continue;
      const b = dome(X, Z), l = 98e-4, tx = X * 0.1 + (r() - 0.5) * 8e-4, tz = Z * 0.12 + (r() - 0.5) * 8e-4;
      pins.push(tube([[X, b - 1e-3, Z], [X + tx, b + l, Z + tz]], 3e-4, [0.8, 0.66, 0.44], 1));
      tips.push(ball(78e-5, [X + tx, b + l, Z + tz], [0.86, 0.76, 0.6], [1, 1, 1], 7));
    }
    put(g, pins, mk("gloss", D2), "brush_pins");
    put(g, tips, mk("gloss"), "brush_tips");
    shadow(inn, x(0.64), y - 1e-3, z(0.176), 0.054, 0.043, -0.72, 0.7);
    shadow(inn, x(0.64) + 0.058, y - 1e-3, z(0.176) + 0.051, 0.05, 0.016, -0.72, 0.6);
  }
  {
    const g = node(inn, x(0.462), y + 68e-4, z(0.098), 0.72), r = 78e-4, L = (a, b) => {
      const m = rev(a, b, 56);
      m.rotateZ(-P / 2);
      return m;
    };
    put(g, [L([[0, -0.03, 0.6], [r * 0.88, -0.03, 0.9], [r * 0.97, -0.0294, 1], [r, -0.0284, 1], [r, -0.01, 1], [r * 0.96, -95e-4, 0.6], [r * 0.93, -92e-4, 0.3], [r * 0.93, -82e-4, 0.3], [r * 1.02, -79e-4, 0.7], [r * 1.05, -74e-4, 1], [r * 1.05, 0.0262, 1], [r * 1.02, 0.0278, 1], [r * 0.95, 0.0286, 1], [r * 0.8, 0.0288, 0.95], [0, 0.0288, 0.95]], [0.88, 0.63, 0.31]), L([[r * 1.055, -56e-4, 0.7], [r * 1.085, -5e-3, 1.1], [r * 1.055, -44e-4, 0.7]], [0.95, 0.72, 0.4])], G, "lipstick");
    shadow(inn, x(0.462), y - 1e-3, z(0.098), 0.037, 0.0135, 0.72, 0.78);
  }
  for (const [f, d, ry] of [[0.7, 0.096, 0.13], [0.765, 0.068, 0.24]]) {
    const g = node(inn, x(f), y + 18e-4, z(d), ry), a = 0.0205, b = 62e-4, at = [], N = 24, per = 4 * (a - b) + 2 * P * b + 0;
    const pt = (t) => {
      let s = (t % 1 + 1) % 1 * per;
      const l = 2 * (a - b) + 0;
      if (s < l) return [-(a - b) + s, -b];
      s -= l;
      if (s < P * b) {
        const q3 = s / b;
        return [a - b + Math.sin(q3) * b, -Math.cos(q3) * b];
      }
      s -= P * b;
      if (s < l) return [a - b - s, b];
      s -= l;
      const q2 = s / b;
      return [-(a - b) - Math.sin(q2) * b, Math.cos(q2) * b];
    };
    for (let i = 0; i < N; i++) {
      const [X, Z] = pt(i / N);
      at.push([X, 26e-4, Z]);
    }
    pearls(g, at, 235e-5);
    const loop = (k) => Array.from({ length: 64 }, (_, i) => {
      const [X, Z] = pt(i / 64);
      return [X * k, 0, Z * k];
    });
    put(g, [tube(loop(1), 1e-3, YG, 120, () => 1, true), tube([[-0.015, 4e-4, 0], [-4e-3, 17e-4, 4e-4], [8e-3, 2e-3, 2e-4], [0.0165, 8e-4, 0]], 13e-4, YG, 20)], G, "clip_gold");
    shadow(inn, x(f), y - 1e-3, z(d), 0.03, 0.0145, ry, 0.62);
  }
  {
    const g = node(inn, x(0.245), y + 0.0118, z(0.047), 0.3), R0 = 0.0265;
    const wv = (a, k, f, s) => Math.sin(a * f + s + 1.3 * Math.sin(a * 3 + s) + 0.9 * Math.sin(k * 2 + s * 2)) * Math.sin(k * (1.5 + s % 2) + a * 2 + s);
    put(g, grid(720, 56, (u, v) => {
      const a = u * 2 * P, k = v * 2 * P - P / 2, out = 0.5 + 0.5 * Math.cos(k), x2 = a * 10 + 0.95 * Math.sin(a * 2 + 1) + 0.8 * Math.sin(a * 3 + 0.4) + 0.5 * Math.sin(a * 7 + 2) + (0.45 + 0.35 * Math.sin(a * 5 + 1)) * Math.sin(k + a * 3), hill = 1.1 * Math.sqrt(Math.sin(x2) ** 2 + 0.15) - 0.82, am = 0.74 + 0.3 * Math.sin(a * 4 + 2.2) * Math.sin(a * 3 + 0.7), x22 = a * 31 + 2.6 * Math.sin(a * 3) + 1.1 * k + 0.8 * Math.sin(k * 2 + a * 5), fine = Math.sin(x22) * (1 - out) * 0.6 + (1 - 2 * Math.abs(Math.sin(x22 * 0.5 + k * 0.7 + 1))) * 0.55 * out, cr = wv(a, k, 23, 1) * 0.034 + wv(a, k, 37, 2.7) * 0.026 + wv(a, k, 59, 4.1) * 0.015, ruf = (0.06 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 9 + 0.6) + 0.04 * Math.sin(a * 17 + 1.7 * Math.sin(a * 4))) * out, r = 0.013 * (1 + 0.27 * hill * am * (0.55 + 0.45 * out) + 0.06 * fine + cr + ruf), R1 = R0 + Math.cos(k) * r * 1.1 + 11e-4 * Math.sin(a * 3 + 0.8), Y = Math.max(-0.0112, Math.sin(k) * r * (0.93 + 0.07 * Math.sin(a * 6 + 1)));
      return [[Math.cos(a) * R1, Y, Math.sin(a) * R1], [u, v], [0.57, 0.262, 0.222].map((c) => c * (0.72 + 0.28 * ss(hill + cr * 3 + fine * 0.12, -0.42, 0.12)) * (0.55 + 0.45 * ss(Math.sin(k), -0.95, 0.2)))];
    }, true), mk("silk", D2), "scrunchie");
    shadow(inn, x(0.245), y - 1e-3, z(0.047), 0.054, 0.05, 0, 0.72);
  }
  {
    const g = node(inn, x(0.735), y + 95e-4, z(0.03), 0.33), L0 = 0.074, CR = [0.74, 0.645, 0.53];
    put(g, grid(64, 60, (u, v) => {
      const t = v, a = u * 2 * P, A = mix(0.0178, 0.0128, ss(t, 0, 1)), B = t < 0.09 ? 9e-4 : mix(9e-4, 0.0118, Math.pow((t - 0.09) / 0.91, 0.62)), dent = 1 - 0.1 * Math.exp(-(((t - 0.42) / 0.16) ** 2)) * Math.max(0, Math.sin(a + 0.5)), s = t > 0.955 ? Math.sqrt(1 - ((t - 0.955) / 0.045) ** 2 * 0.75) : 1;
      return [[-L0 * 0.62 + t * L0, Math.sin(a) * B * dent * s - mix(6e-3, 0, ss(t, 0, 0.9)), Math.cos(a) * A * s], [u, v], CR.map((c) => c * (0.6 + 0.4 * ss(Math.sin(a), -0.8, 0.3)) * (t < 0.09 ? 0.9 + 0.1 * Math.sin(t * 700) : 1))];
    }, true), mk("gloss", D2), "cream_tube");
    const fl = grid(144, 8, (u, v) => {
      const Q = [[6e-3, 0, 0.6], [88e-4, 1e-4, 0.9], [92e-4, 12e-4, 1], [88e-4, 0.011, 1], [84e-4, 0.0122, 1], [74e-4, 0.0127, 1], [3e-3, 0.0128, 0.95], [1e-4, 0.0128, 0.95], [0, 0.0128, 0.95]], [r, h, k] = Q[Math.round(v * 8)], a = u * 2 * P, z0 = r * (v > 0.2 && v < 0.45 ? 1 + 0.032 * Math.cos(a * 18) : 1);
      return [[L0 * 0.38 + 8e-4 + h, Math.sin(a) * z0, Math.cos(a) * z0], [0, 0], YG.map((c) => c * k)];
    }, true);
    put(g, [fl, tube(Array.from({ length: 40 }, (_, i) => [L0 * 0.38 + 2e-4, Math.sin(i / 40 * 2 * P) * 88e-4, Math.cos(i / 40 * 2 * P) * 88e-4]), 8e-4, YG, 60, () => 1, true)], G, "cream_cap");
    shadow(inn, x(0.735), y - 1e-3, z(0.03), 0.052, 0.021, 0.33, 0.66);
  }
}
export function leftCharms(inn, q) {
  const { x, z, y } = spots(q), G = mk("polish", D2);
  {
    const g = node(inn, x(0.235), y + 0.0115, z(0.122), 0.1, 0.32), A = 0.04, B = 0.0325, CR = [0.86, 0.755, 0.62], rad = (X, Z) => Math.pow(Math.pow(Math.abs(X) / A, 2.25) + Math.pow(Math.abs(Z) / (Z < 0 ? B * 0.96 : B), 2.25), 1 / 2.25), H = (X, Z) => {
      const q2 = Math.min(1, rad(X, Z));
      return 0.0165 * Math.pow(1 - Math.pow(q2, 2.3), 0.6) + 12e-4 * Math.exp(-((X / 0.011) ** 2) - ((Z - 0.01) / 8e-3) ** 2) + 1e-3 * Math.exp(-(((Math.abs(X) - 0.019) / 0.01) ** 2) - ((Z - 0.013) / 0.01) ** 2);
    };
    const edge = (a) => {
      const c = Math.cos(a), s = Math.sin(a), k = 1 / rad(c, s);
      return [c * k, s * k];
    };
    const face = (lift) => grid(lift ? 88 : 110, lift ? 26 : 34, (u, v) => {
      const [ex, ez] = edge(-u * 2 * P), q2 = Math.sin((1 - v) * P / 2), X = ex * q2, Z = ez * q2, e = ss(q2, 0.8, 1);
      return [[X * (1 + lift * e / A), H(X, Z) + lift * (1 - e * 0.6), Z * (1 + lift * e / B)], [lift / 13e-4, 0], CR.map((c, i) => c * (0.72 + 0.28 * ss(1 - q2, 0, 0.25)) * mix(1, [1.05, 0.8, 0.76][i], 0.55 * Math.exp(-(((Math.abs(X) - 0.0225) / 65e-4) ** 2) - ((Z - 85e-4) / 55e-4) ** 2)))];
    }, true);
    const back = grid(80, 12, (u, v) => {
      const [ex, ez] = edge(-u * 2 * P), q2 = Math.sin((1 - v) * P / 2);
      return [[ex * q2, -0.01 * Math.pow(1 - Math.pow(q2, 2.3), 0.6), ez * q2], [0, 0], CR.map((c) => c * 0.5)];
    }, true);
    const ear = (s, lift) => grid(44, 18, (u, v) => {
      const a = -u * 2 * P, t = 1 - v, c = Math.cos(a), n = Math.sin(a), h = 0.0215, Zl = -n * t, wid = 0.0125 * Math.pow(Math.max(0, 1 - Math.max(0, (Zl + 1) / 2)), 0.72) + 8e-4, X = c * t * wid * 1.12, Y = (Zl + 1) / 2 * h, inner = ss(1 - t, 0.3, 0.52) * ss(Y, 25e-4, 7e-3), th = 4e-3 * Math.sqrt(Math.max(0, 1 - t * t * 0.98)) - 22e-4 * inner, ca = Math.cos(s * 0.4), sa = Math.sin(s * 0.4);
      return [[s * 0.0232 + X * ca + Y * sa, 72e-4 + th + lift, -0.0225 + X * sa * 0.9 - Y * ca], [lift / 13e-4, 0], CR.map((q2, i) => q2 * mix(1, [1.02, 0.62, 0.58][i], inner) * (0.8 + 0.2 * ss(1 - t, 0, 0.3)))];
    }, true);
    put(g, [face(0), back, ear(-1, 0), ear(1, 0)], mk("felt", D2), "cat_felt");
    const sh = [];
    for (let i = 1; i <= 10; i++) {
      const l = 13e-4 * i / 10;
      sh.push(face(l), ear(-1, l), ear(1, l));
    }
    put(g, sh, fuzz(), "cat_fuzz");
    const on = (X, Z, h = 16e-4) => [X, H(X, Z) + h, Z], DK = [0.05, 0.026, 0.018], ln = [];
    const line = (p, r, c = DK, n = 12) => ln.push(tube(p.map((k) => on(k[0], k[1], k[2])), r, c, n));
    for (const s of [-1, 1]) {
      const cx = s * 0.0165, cz = -5e-4, ey = (t) => [cx + Math.cos(t) * 66e-4, cz + Math.sin(t) * 44e-4];
      line(Array.from({ length: 11 }, (_, i) => ey(P * (0.06 + 0.88 * i / 10))), 8e-4);
      for (const t of [0.1, 0.26, 0.42]) {
        const a = P * (s > 0 ? t : 1 - t), [X, Z] = ey(a);
        line([[X, Z], [X + Math.cos(a) * 26e-4 + s * 8e-4, Z + Math.sin(a) * 24e-4 + 6e-4]], 58e-5, DK, 4);
      }
      line([[0, 0.0125], [s * 1e-3, 0.0146], [s * 32e-4, 0.0152], [s * 48e-4, 0.0136]], 6e-4, [0.12, 0.055, 0.04]);
      for (const [d, e] of [[0, -14e-4], [32e-4, 4e-4], [62e-4, 26e-4]]) line([[s * 0.0205, 88e-4 + d], [s * 0.0275, 82e-4 + d + e * 0.5], [s * 0.0335, 76e-4 + d + e * 1.3]], 44e-5, [0.16, 0.085, 0.055], 8);
    }
    put(g, ln, mk("gloss"), "cat_lines");
    put(g, [ball(21e-4, on(0, 98e-4, 14e-4), [0.6, 0.24, 0.22], [1.25, 0.75, 0.85])], mk("gloss"), "cat_nose");
    const arc = (k, h, r) => tube(Array.from({ length: 31 }, (_, i) => {
      const a = P * (1.02 + 0.96 * i / 30), [X, Z] = edge(a);
      return [X * k, h, Z * k];
    }), r, YG, 90);
    const top = -B * 0.96 * 1.05;
    const gd = [arc(1.05, 2e-3, 17e-4), arc(1.055, -22e-4, 17e-4)];
    for (const s of [-1, 1]) {
      gd.push(tube([[s * 12e-4, s > 0 ? 2e-3 : -22e-4, top], [s * 26e-4, s > 0 ? 26e-4 : -1e-3, top - 35e-4], [s * 42e-4, s > 0 ? 3e-3 : 2e-4, top - 68e-4]], 11e-4, YG, 10), ball(36e-4, [s * 46e-4, s > 0 ? 32e-4 : 4e-4, top - 92e-4], YG, [1, 1, 1], 22));
    }
    for (const s of [-1, 1]) gd.push(ball(24e-4, [s * A * 1.045, 0, 6e-4], YG));
    put(g, gd, G, "cat_clasp");
    shadow(inn, x(0.235), y - 1e-3, z(0.12), 0.056, 0.049, 0, 0.74);
  }
  {
    const g = node(inn, x(0.61), y - 14e-4, z(0.15), 0.2), gl = (L, n) => rev(L.map(([r2, h]) => [r2, h, 1]), [1, 1, 1], n), out = gl([[1e-4, 4e-4], [0.015, 2e-4], [0.0176, 14e-4], [0.0186, 4e-3], [0.0188, 0.01], [0.0188, 0.027], [0.0182, 0.0315], [0.016, 0.035], [0.0132, 0.0372], [0.0124, 0.039], [0.0124, 0.0432], [0.0136, 0.044], [0.014, 0.045], [0.0134, 0.046], [0.0122, 0.046]], 80);
    const CO = [[0.72, 0.35, 0.36], [0.76, 0.6, 0.28], [0.36, 0.52, 0.66], [0.76, 0.68, 0.56], [0.74, 0.47, 0.38]], r = rnd(97), st = [], one = (p, c2, s) => {
      const n = 20, m = 8;
      const q2 = grid(n, m, (u, v) => {
        const a = u * 2 * P, f2 = (v - 0.5) * P, k = Math.cos(f2) * (1 + 0.3 * Math.cos(a * 5));
        return [[Math.cos(a) * k * s, Math.sin(f2) * s * 0.62, Math.sin(a) * k * s], [0, 0], c2.map((e) => e * (0.78 + 0.22 * Math.cos(f2) * (0.5 + 0.5 * Math.cos(a * 5))))];
      }, true);
      q2.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler((r() - 0.5) * 1.9, r() * 6, (r() - 0.5) * 1.9)).setPosition(...p));
      st.push(q2);
    };
    let c = 0;
    for (let l = 0; l < 5; l++) {
      const h = 56e-4 + l * 47e-4, o = l * 0.63;
      for (let i = 0; i < 6; i++) {
        const a = o + i / 6 * 2 * P;
        if (l === 4 && i % 2) continue;
        one([Math.cos(a) * 0.0112, h + (r() - 0.5) * 12e-4, Math.sin(a) * 0.0112], CO[(c += 2) % 5], 49e-4);
      }
      if (l % 2 === 0 || l === 3) one([(r() - 0.5) * 2e-3, h + 2e-3, (r() - 0.5) * 2e-3], CO[++c % 5], 49e-4);
    }
    put(g, st, mk("matte"), "candy_stars");
    const b = put(g, out, glass({ tint: [0.96, 0.96, 0.94], dens: 0.02, edge: 1.15, dim: 0.62, back: true }), "candy_glass_back"), f = put(g, out.clone(), glass({ tint: [0.96, 0.96, 0.94], dens: 0.02, edge: 1.15, dim: 0.62 }), "candy_glass");
    b.renderOrder = 4;
    f.renderOrder = 8;
    put(g, rev([[0, 0.0405, 0.4], [0.0116, 0.0405, 0.55], [0.0121, 0.044, 0.6], [0.0128, 0.0468, 0.85], [0.0136, 0.054, 1], [0.0132, 0.055, 1], [0.012, 0.0554, 1], [6e-3, 0.0555, 1.02], [0, 0.0555, 1]], [0.5, 0.285, 0.13], 48), mk("matte", D2), "cork");
    shadow(inn, x(0.61), y - 1e-3, z(0.15), 0.031, 0.029, 0, 0.74);
  }
  for (const [f, d, ry] of [[0.375, 0.052, 0.16], [0.47, 0.026, 0.24]]) {
    const g = node(inn, x(f), y + 12e-4, z(d), ry), RD = [0.56, 0.02, 0.022], gd = [];
    const R1 = 44e-4;
    const lp = [];
    for (let i = 0; i <= 16; i++) {
      const a = -P / 2 + i / 16 * P;
      lp.push([0.0285 + Math.cos(a) * R1, 9e-4, Math.sin(a) * R1]);
    }
    gd.push(tube([[-6e-3, 9e-4, -22e-4], [0.012, 12e-4, -38e-4], ...lp, [0.012, 12e-4, 38e-4], [-6e-3, 9e-4, 22e-4]], 9e-4, YG, 90), tube([[-4e-3, 12e-4, 0], [0.01, 26e-4, 0], [0.022, 24e-4, 0], [0.03, 14e-4, 0]], 11e-4, YG, 20));
    put(g, gd, G, "berry_clip");
    const h = new T.Group();
    h.position.set(-65e-4, 62e-4, 1e-3);
    h.rotation.set(0, 0.62, 0);
    g.add(h);
    const LB = 0.0205, br = (t) => 94e-4 * Math.pow(Math.sin(P * Math.pow(t, 0.62) * 0.985 + 0.012), 0.72) * (1 - 0.1 * t);
    const S = (t, a, e = 0) => {
      const r = br(t) + e;
      return [Math.cos(a) * r, Math.sin(a) * r * 0.72, -LB * 0.45 + t * LB];
    };
    put(h, grid(48, 36, (u, v) => {
      const a = -u * 2 * P;
      return [S(v, a), [0, 0], RD.map((c, i) => c * (0.7 + 0.3 * ss(Math.sin(a), -0.8, 0.4)) + (i ? 0.05 * (1 - ss(v, 0, 0.12)) : 0))];
    }, true), mk("gloss", D2), "berry");
    const sd = [];
    for (let j = 0; j < 5; j++) {
      const t = 0.17 + j * 0.155, n = j < 3 ? 9 : 6;
      for (let i = 0; i < n; i++) {
        const a = (i + (j & 1) * 0.5) / n * 2 * P;
        if (Math.sin(a) < -0.35) continue;
        sd.push(ball(62e-5, S(t, a, 1e-4), [0.92, 0.66, 0.26], [0.8, 0.8, 1.5], 8));
      }
    }
    put(h, sd, G, "berry_seeds");
    const lf = [];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 2 * P + 0.3;
      for (const s of [1, -1]) lf.push(grid(6, 10, (u, v) => {
        const k = (u * 2 - 1) * s, w = 3e-3 * Math.pow(Math.sin(P * Math.min(0.98, 0.12 + 0.86 * v)), 0.8), r = 12e-4 + v * 88e-4, X = Math.cos(a) * r - Math.sin(a) * k * w, Y = (Math.sin(a) * r + Math.cos(a) * k * w) * 0.8;
        return [[X, Y, -LB * 0.45 - 12e-4 + 52e-4 * v * v + s * 25e-5 + 1e-3 * k * k], [0, 0], [0.07, 0.215, 0.04].map((c) => c * (0.75 + 0.35 * Math.abs(k)))];
      }));
    }
    lf.push(tube([[0, 0, -LB * 0.45], [6e-4, 1e-3, -LB * 0.45 - 3e-3], [18e-4, 22e-4, -LB * 0.45 - 5e-3]], 75e-5, [0.09, 0.24, 0.05], 8));
    put(h, lf, mk("gloss", D2), "berry_leaf");
    shadow(inn, x(f) + 6e-3, y - 1e-3, z(d), 0.031, 0.0135, ry, 0.62);
  }
  {
    const g = node(inn, x(0.785), y, z(0.068), -0.2), hx = 0.031, hz = 0.04, PK = [0.5, 0.235, 0.205], ol = (u, ins = 0, r = 42e-4) => {
      const a = hx - ins, b = hz - ins, q2 = Math.max(4e-4, r - ins), L = [2 * (a - q2), 2 * (b - q2)], arc = q2 * P / 2, per = 2 * (L[0] + L[1]) + 4 * arc;
      let s = (u % 1 + 1) % 1 * per;
      const seg = [[a - q2, b - q2, 0], [-(a - q2), b - q2, P / 2], [-(a - q2), -(b - q2), P], [a - q2, -(b - q2), 1.5 * P]];
      for (let i = 0; i < 4; i++) {
        const [cx, cz, a0] = seg[i];
        if (s <= arc) {
          const w = a0 + s / q2;
          return [cx + Math.cos(w) * q2, cz + Math.sin(w) * q2];
        }
        s -= arc;
        const l = i % 2 ? L[1] : L[0];
        if (s <= l) {
          const w = a0 + P / 2;
          return [cx + Math.cos(w) * q2 - Math.sin(w) * s, cz + Math.sin(w) * q2 + Math.cos(w) * s];
        }
        s -= l;
      }
      return [a, b - q2];
    };
    const cover = (y0, y1) => {
      const M = [[12e-4, y0, 0.35], [2e-4, y0, 0.45], [-4e-4, (y0 + y1) / 2, 0.85], [2e-4, y1 - 2e-4, 1], [12e-4, y1, 1]];
      return grid(200, M.length - 1, (u, v) => {
        const [i, h, k] = M[Math.round(v * (M.length - 1))], [X, Z] = ol(-u, i);
        return [[X, h, Z], [X, Z], PK.map((c) => c * k)];
      }, true);
    }, plate = (h, k) => grid(200, 10, (u, v) => {
      const [X, Z] = ol(-u, 12e-4), t = 1 - v;
      return [[X * t, h + 5e-4 * ss(1 - t, 0, 0.25), Z * t], [X * t, Z * t], PK.map((c) => c * k)];
    }, true);
    const TH = 0.0118;
    const spine = grid(12, 40, (u, v) => {
      const a = P * (0.5 + u), b = mix(-hz + 36e-4, hz - 36e-4, v);
      return [[-hx + 14e-4 + Math.cos(a) * 26e-4, TH / 2 + Math.sin(a) * TH * 0.49, b], [0.05, 0.05], PK.map((c) => c * (0.55 + 0.45 * (1 - u)))];
    });
    put(g, [cover(0, 14e-4), cover(TH - 14e-4, TH), plate(TH, 1), spine], mk("leather", D2), "paw_book");
    put(g, grid(200, 6, (u, v) => {
      const [X, Z] = ol(-u, 3e-3, 22e-4);
      return [[X, mix(13e-4, TH - 13e-4, v), Z], [0, 0], [0.7, 0.6, 0.46].map((c) => c * (0.72 + 0.28 * Math.sin(P * v)))];
    }, true), mk("pages", D2), "book_pages");
    put(g, grid(6, 30, (u, v) => {
      const w = (u - 0.5) * 42e-4, t = v;
      return [[-0.021 + w + t * -6e-3 * t, mix(TH * 0.45, 26e-4, ss(t, 0.1, 0.85)) + 1e-3 * Math.sin(t * 7), hz - 4e-3 + t * 0.017 + Math.abs(w) * (t > 0.9 ? 1.2 : 0)], [0, 0], [0.62, 0.29, 0.26]];
    }), mk("satin", D2), "book_ribbon");
    shadow(inn, x(0.785), y - 1e-3, z(0.068), 0.05, 0.06, -0.2, 0.74);
  }
}

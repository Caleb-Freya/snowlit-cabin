import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp, rnd = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
const TRAY = [1.717, 0.7362, -4.008, 0.2, 0.161], DISH = [1.2425, 0.7358, -3.808, 0.0565], TOP = 0.0185;
const level = { value: 1 };
let env;
const HEAD = `uniform sampler2D env;uniform float level;varying vec3 wP,wN,vC,oP,oN,ax;varying vec4 tn;varying vec2 u0;
vec3 E(vec3 d,float l){vec2 q=vec2(atan(-d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=textureLod(env,q,l).rgb;return c*c*8.;}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const BODY = [
  
  `vec3 K=normalize(vec3(.50,.80,.30));float w=clamp(dot(N,K)*.62+.38,0.,1.);
 vec3 base=vec3(.735,.545,.385)*tn.rgb;vec3 c=base*(.13+.80*w*w);
 c+=base*E(N,6.5)*2.2;
 float e=1.-nv;vec3 ir=.5+.5*cos(6.2831853*(e*1.15+tn.a*.35+vec3(.0,.42,.20)));c*=mix(vec3(1.),.76+.48*ir,.14+.26*smoothstep(.15,.85,e));
 c*=1.-.24*smoothstep(.25,.80,e)*(1.-smoothstep(.80,1.,e));
 float under=smoothstep(.15,-.85,N.y);c=mix(c,c*mix(vec3(.72,.62,.52),vec3(.50,.34,.32),step(.01,dot(ax,ax)))+vec3(.075,.010,.011)*step(.01,dot(ax,ax)),under*.80);
 vec3 r0=E(R,.9),r1=E(R,3.6),r2=E(R,5.2);float F=.050+.62*pow(e,4.2);
 c+=(r0*(1.+r0*2.6)*1.7+r1*1.1)*F+r2*(.16+.5*F)*vec3(1.,.90,.80);
 float kr=max(dot(R,normalize(vec3(.42,.86,.29))),0.);c+=vec3(1.,.90,.74)*(pow(kr,420.)*.95+pow(kr,60.)*.20+pow(kr,9.)*.10);
 float nb=abs(dot(normalize(oN),ax));c*=mix(vec3(1.),vec3(.40,.27,.20),smoothstep(.62,.99,nb)*step(.01,dot(ax,ax)));c*=mix(.62,1.,smoothstep(-1.,.05,N.y));`,
  `vec3 K=normalize(vec3(.50,.80,.30));float w=clamp(dot(N,K)*.55+.45,0.,1.);float e=1.-nv;vec3 base=vec3(.80,.625,.455);
 vec3 c=base*(.16+.66*w*w)*vC.r+base*E(N,6.5)*1.6*vC.r;c=mix(c,c*vec3(1.06,.86,.74),(1.-vC.r)*.8);c*=mix(vec3(1.),.80+.40*(.5+.5*cos(6.2831853*(e*1.1+vec3(.1,.5,.3)))),.22);
 vec3 r0=E(R,.4),r1=E(R,3.4);float F=.045+.75*pow(e,5.);c+=((r0*(1.+r0*2.8))*2.3+r1*.6)*F*mix(.45,1.,vC.r);float kr=max(dot(R,normalize(vec3(.42,.86,.29))),0.);c+=vec3(1.,.90,.74)*(pow(kr,320.)*.85+pow(kr,36.)*.20)*mix(.3,1.,vC.r);`,
  `float pt=vn(oP*900.)*.5+vn(oP*2600.)*.5;vec3 g=mix(vec3(.17,.080,.028),vec3(.80,.50,.20),clamp(vC.r*(.70+.45*pt),0.,1.));N=normalize(N+(vec3(vn(wP*420.),vn(wP*420.+7.),vn(wP*420.+13.))-.5)*.07);R=reflect(-Vw,N);
 vec3 K=normalize(vec3(.50,.80,.30));float w=clamp(dot(N,K)*.5+.5,0.,1.);vec3 r0=E(R,3.3),r1=E(R,5.);
 vec3 c=g*(r0*(1.+r0*1.2)*1.25+r1*1.7+.040+.24*w*w*w);c+=g*pow(max(dot(R,K),0.),22.)*.62;c*=mix(.35,1.,vC.r);`,
  
  `vec3 vL=normalize(oP-ax),n=normalize(oN);vec3 t=refract(vL,n,1./1.76);vec3 p=oP;float s=0.;vec3 acc=vec3(0.);
 for(int k=0;k<3;k++){float a=atan(p.z*.78,p.x)+float(k)*.55+t.x*2.2,q=floor(a/6.2831853*16.+.5)/16.*6.2831853,rr=length(p.xz)*140.+t.z*1.4;float up=mix(.62,1.05,step(.55,fract(rr*.9)));vec3 fn=normalize(vec3(cos(q),up,sin(q)));t=reflect(t,fn);p+=t*.004;vec3 o=refract(normalize(vec3(t.x,abs(t.y)+.05,t.z)),vec3(0.,-1.,0.),1.);acc+=E(normalize(vec3(t.x,abs(t.y)*.55+.02,t.z)),2.4)*pow(.72,float(k));}
 float l=dot(acc,vec3(.45,.35,.2));l=l*l*3.2+l*.45;vec3 c=vec3(.060,.0008,.0035)+vec3(.95,.006,.020)*l*1.5+vec3(1.,.20,.14)*max(l-.55,0.)*.9;c=min(c,vec3(1.));c*=mix(.55,1.,vC.r);
 float e=1.-nv,F=.075+.80*pow(e,5.);vec3 r0=E(R,1.2);c+=r0*(1.+r0*3.)*F*2.4+pow(max(dot(R,normalize(vec3(.34,.90,.28))),0.),60.)*vec3(.9,.72,.62)*.55;`,
  `float n1=vn(wP*vec3(34.,1.,34.)+3.)*.6+vn(wP*vec3(71.,1.,71.)+9.)*.4,n3=vn(wP*vec3(1900.,1.,1900.));vec2 tl=(vec2(n1,vn(wP*vec3(30.,1.,30.)+31.))-.5)*.16+(vec2(n3,vn(wP*vec3(1900.,1.,1900.)+5.))-.5)*.10;N=normalize(N+vec3(tl.x,0.,tl.y));nv=clamp(dot(N,Vw),0.,1.);
 vec3 K=normalize(vec3(.50,.80,.30));float w=clamp(dot(N,K),0.,1.);float ao=texture2D(aoMap2,u0).r;
 vec3 c=vec3(.090,.0034,.0062)*(.26+.62*w)*(.86+.28*n3);c+=vec3(.150,.0125,.0165)*pow(1.-nv,2.2)*(.75+.5*n1);c*=ao*vC.r;`,
  
  `vec3 K=normalize(vec3(.50,.80,.30)),K2=normalize(vec3(-.45,.70,.55));float ao=texture2D(aoMap2,u0).r,w=clamp(dot(N,K)*.5+.5,0.,1.),th=vn(vec3(wP.x*2600.,1.,wP.z*2600.));vec3 b=vec3(.68,.375,.315);
 float a1=max(dot(R,K),0.),a2=max(dot(R,K2),0.);float sl=dot(N,normalize(vec3(.72,.42,.55)));vec3 c=b*(.21+.86*smoothstep(-.15,1.15,sl)*w)+b*E(N,6.)*.9+vec3(.80,.60,.54)*(pow(a1,7.)*.20+pow(a1,40.)*.24+pow(a2,9.)*.16+pow(max(sl,0.),7.)*.30)+E(R,4.2)*.10;c*=(.95+.08*th)*mix(vec3(.42,.24,.21),vec3(1.),ao)*vC.r;`,
  
  `vec3 K=normalize(vec3(.50,.80,.30)),K2=normalize(vec3(-.45,.70,.55));float g=u0.y*22.+.9*vn(vec3(u0.x*30.,u0.y*5.,1.)),fq=1.-smoothstep(.25,.8,fwidth(g)),gl=mix(.5,.5+.5*sin(g*6.2831853),fq),n1=vn(wP*38.);N=normalize(N+(vec3(n1,vn(wP*38.+5.),vn(wP*38.+11.))-.5)*.07);R=reflect(-Vw,N);nv=clamp(dot(N,Vw),0.,1.);
 float w=clamp(dot(N,K)*.5+.5,0.,1.);vec3 e6=E(N,6.);e6=mix(vec3(dot(e6,vec3(.4,.45,.15)))*vec3(1.08,1.,.88),e6,.25);vec3 b=vec3(.83,.685,.530);vec3 c=b*(.13+.60*w*w*w)+b*e6*1.05;
 float ph=nv*1.9+dot(R,vec3(.62,.25,-.48))*1.15+gl*.025;float i1=.5+.5*cos(6.2831853*ph),i2=.5+.5*cos(6.2831853*(ph*1.31+.35));vec3 ir=mix(mix(vec3(1.02,.36,.42),vec3(.28,.60,1.),smoothstep(.12,.88,i1)),vec3(.74,.86,.56),.30*i2);float am=.60+.30*pow(1.-nv,1.4);c*=mix(vec3(1.),vec3(.67)+ir*.56,am);
 vec3 r0=E(R,2.2);r0=mix(vec3(dot(r0,vec3(.4,.45,.15))),r0,.5);float F=.05+.50*pow(1.-nv,3.6);c+=r0*(1.+r0)*1.4*F*(vec3(.80)+ir*.35)+(vec3(.82,.77,.70)+ir*.20)*(pow(max(dot(R,K),0.),22.)*.13+pow(max(dot(R,K),0.),200.)*.32+pow(max(dot(R,K2),0.),14.)*.05);c*=(.985+.015*gl)*vC.r;`
];
export function mat(mode, o = {}) {
  if (!env) {
    env = new T.TextureLoader().load("./winter/maps/jewel_env.webp");
    env.colorSpace = T.NoColorSpace;
    env.wrapS = T.RepeatWrapping;
    env.minFilter = T.LinearMipmapLinearFilter;
    env.generateMipmaps = true;
  }
  return new T.ShaderMaterial({
    uniforms: { env: { value: env }, level, aoMap2: { value: o.ao || null }, stone: { value: o.stone || new T.Matrix4() } },
    vertexColors: true,
    side: o.side || T.FrontSide,
    vertexShader: `uniform mat4 stone;varying vec3 wP,wN,vC,oP,oN,ax;varying vec4 tn;varying vec2 u0;
      #ifdef USE_INSTANCING
      attribute vec4 tone;attribute vec3 axis;
      #endif
      void main(){vec4 p=vec4(position,1.);vec3 n=normal;oN=normal;ax=vec3(0.);tn=vec4(1.);u0=uv;vC=color;oP=position;
      #ifdef USE_INSTANCING
      p=instanceMatrix*p;n=mat3(instanceMatrix)*n;tn=tone;ax=axis;
      #endif
      vec4 w=modelMatrix*p;wP=w.xyz;wN=normalize(mat3(modelMatrix)*n);
      ${mode === 3 ? "ax=(stone*vec4(cameraPosition,1.)).xyz;" : ""}
      gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: HEAD + "uniform sampler2D aoMap2;\nvoid main(){vec3 N=normalize(wN)*(gl_FrontFacing?1.:-1.),Vw=normalize(cameraPosition-wP),R=reflect(-Vw,N);float nv=clamp(dot(N,Vw),0.,1.);" + BODY[mode] + `
      gl_FragColor=vec4(max(c,0.)*level,1.);
      #include <colorspace_fragment>
    }`
  });
}
const mesh = (g, m, n) => {
  const o = new T.Mesh(g, m);
  o.name = n;
  o.raycast = () => {
  };
  return o;
};
function weave(nu, nv, f) {
  const p = [], t = [], c = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [q2, w, k = 1] = f(i / nu, j / nv);
    p.push(...q2);
    t.push(...w);
    c.push(k, k, k);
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
  const n = g.attributes.normal, v = new V(), q = new V();
  for (let j = 0; j <= nv; j++) {
    const a = j * (nu + 1), b = a + nu;
    v.fromBufferAttribute(n, a).add(q.fromBufferAttribute(n, b)).normalize();
    n.setXYZ(a, v.x, v.y, v.z);
    n.setXYZ(b, v.x, v.y, v.z);
  }
  return g;
}
const paint = (g, k) => {
  const n = g.attributes.position.count, c = new Float32Array(n * 3), p = g.attributes.position, q = g.attributes.normal;
  for (let i = 0; i < n; i++) c.fill(typeof k === "function" ? k(p.getX(i), p.getY(i), p.getZ(i), q.getY(i)) : k, i * 3, i * 3 + 3);
  g.setAttribute("color", new T.BufferAttribute(c, 3));
  return g;
};
const sweep = (L, rx, rz, nu) => weave(nu, L.length - 1, (u, v) => {
  const a = -u * 2 * P, [d, y, k = 1] = L[Math.round(v * (L.length - 1))];
  return [[Math.cos(a) * (rx - d), y, Math.sin(a) * (rz - d)], [u, v], k];
});
const bead = (x, y, z, r, k = 1) => {
  const g = paint(new T.SphereGeometry(r, 10, 8), (a, b, c, n) => k * (0.55 + 0.45 * ss(n, -0.6, 0.4)));
  g.translate(x, y, z);
  return g;
};
function pearls(list, seed, U = 40, W = 28) {
  const g = paint(new T.SphereGeometry(1, U, W), 1), m = mat(0), o = new T.InstancedMesh(g, m, list.length), r = rnd(seed), tone = [], ax = [], M = new T.Matrix4(), Q = new T.Quaternion();
  list.forEach((b, i) => {
    const k = 0.94 + 0.1 * r(), w = r();
    tone.push(k * (1 + 0.025 * w), k * (0.995 + 0.01 * r()), k * (1.015 - 0.05 * w), r());
    Q.setFromUnitVectors(new V(1, 0, 0), (b.axis || new V(1, 0, 0)).clone().normalize());
    ax.push(...b.axis ? [1, 0, 0] : [0, 0, 0]);
    M.compose(b.p, Q, new V(b.r * (1 + 0.02 * (r() - 0.5)), b.r * (1 + 0.03 * (r() - 0.5)), b.r * (1 + 0.02 * (r() - 0.5))));
    o.setMatrixAt(i, M);
  });
  g.setAttribute("tone", new T.InstancedBufferAttribute(new Float32Array(tone), 4));
  g.setAttribute("axis", new T.InstancedBufferAttribute(new Float32Array(ax), 3));
  o.frustumCulled = false;
  o.name = "pearls";
  o.raycast = () => {
  };
  return o;
}
function shade(x, y, z, rx, rz, core) {
  const o = mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { level }, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.016,.0035,.0015,1.-smoothstep(${core.toFixed(3)},1.,d));
#include <colorspace_fragment>
}` }), "jewel_shade");
  o.rotation.x = -P / 2;
  o.position.set(x, y, z);
  o.scale.set(rx, rz, 1);
  o.renderOrder = 1;
  return o;
}
export function clearJewels(m, DX) {
  const g = m.geometry, p = g.attributes.position, ix = g.index, v = new V(), F = new Uint8Array(p.count), K = [];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
    const a = Math.hypot((v.x - DX - TRAY[0]) / (TRAY[3] + 0.026), (v.z - TRAY[2]) / (TRAY[4] + 0.03)) < 1, b = Math.hypot(v.x - DX - DISH[0], v.z - DISH[2]) < 0.066;
    if ((a || b) && v.y > 0.735 && v.y < 0.8) F[i] = v.y > (a ? 0.7415 : 0.7385) ? 2 : 1;
  }
  for (let t = 0; t < ix.count; t += 3) {
    const I = [0, 1, 2].map((k) => ix.getX(t + k));
    if (I.some((i) => F[i] === 2) && I.every((i) => F[i])) continue;
    K.push(...I);
  }
  const q = g.clone();
  q.setIndex(K);
  m.geometry = q;
}
export function jewels(scene, DX = 0) {
  const root = new T.Group();
  root.name = "jewels";
  const tray = new T.Group();
  tray.position.set(TRAY[0] + DX, TRAY[1], TRAY[2]);
  const [, , , RX, RZ] = TRAY;
  const LOBE = 16, shell = (q, a) => {
    const f2 = Math.pow(Math.abs(Math.cos(LOBE * 0.5 * a)), 0.75) * 2 - 1.25, k = ss(q, 0.62, 1), x = 58e-4 * k * f2, e = 1 + x / 0.17, y = 6e-3 + 0.029 * Math.pow(ss(q, 0.6, 1.1), 1.25) * 1.36 + 15e-4 * k * f2;
    return [Math.cos(a) * (RX + 0.01) * q * e, y, Math.sin(a) * (RZ + 0.012) * q * e];
  };
  tray.add(
    mesh(weave(320, 46, (u, v) => {
      const a = -u * 2 * P, q = mix(0.5, 1, v), p = shell(q, a);
      return [p, [u * 4, v], 0.62 + 0.38 * ss(q, 0.7, 0.96) - 0.05 * (1 - Math.cos(LOBE * a)) * ss(q, 0.75, 1)];
    }), mat(6, { side: T.DoubleSide }), "shell_in"),
    mesh(weave(320, 22, (u, v) => {
      const a = -u * 2 * P, q = mix(1, 0.42, v), p = shell(q, a);
      return [[p[0], Math.max(-4e-4, p[1] - 22e-4 * (1 - 0.3 * v) - (v > 0.8 ? (v - 0.8) * 0.012 : 0)), p[2]], [u * 4, 1 - v], 0.8 - 0.62 * ss(v, 0, 0.75)];
    }), mat(6, { side: T.DoubleSide }), "shell_out"),
    mesh(weave(640, 8, (u, v) => {
      const a = -u * 2 * P, b = v * 2 * P, p = shell(1, a), r2 = 135e-5, l = Math.hypot(p[0] / RX, p[2] / RZ), nx = p[0] / RX / l, nz = p[2] / RZ / l;
      return [[p[0] + nx * Math.cos(b) * r2, p[1] - 8e-4 + Math.sin(b) * r2 * 1.15, p[2] + nz * Math.cos(b) * r2], [u, v], 1.12];
    }), mat(2), "shell_gilt")
  );
  const cz = -3e-3, line = (t) => {
    const k = 1 + 0.022 * Math.sin(2 * t + 0.9) + 0.016 * Math.sin(3 * t + 2.2);
    return new V(Math.cos(t) * 0.131 * k, 0, cz + Math.sin(t) * 0.0985 * k);
  }, N = 1600, S = [0], pt = [];
  for (let i = 0; i <= N; i++) {
    pt.push(line(P / 2 + 2 * P * i / N));
    if (i) S.push(S[i - 1] + pt[i].distanceTo(pt[i - 1]));
  }
  const LEN = S[N];
  const at = (s) => {
    s = (s % LEN + LEN) % LEN;
    let a = 0, b = N;
    while (b - a > 1) {
      const c = a + b >> 1;
      S[c] <= s ? a = c : b = c;
    }
    const k = (s - S[a]) / (S[b] - S[a] || 1);
    return pt[a].clone().lerp(pt[b], k);
  }, tan = (s) => at(s + 1e-3).sub(at(s - 1e-3)).normalize();
  const list = [], knots = [], half = LEN / 2, B0 = 46e-4, C0 = 0.015, r = rnd(97), size = (u) => mix(83e-4, 5e-3, Math.pow(u, 1.05));
  for (const side of [1, -1]) {
    const R0 = [];
    let s = B0;
    while (true) {
      const q = size(s / half);
      if (s + 2 * q + 12e-4 > half - C0) break;
      R0.push([s + q, q]);
      s += 2 * q + 21e-4;
    }
    const slack = (half - C0 - s) / R0.length;
    R0.forEach(([c, q], i) => {
      const d = side * (c + slack * (i + 0.5)), p = at(d);
      p.y = TOP + q * 0.985;
      list.push({ p, r: q * (1 + 0.05 * (r() - 0.5)), axis: tan(d) });
      const e = d + side * (q + 105e-5 + slack * 0.5), k = at(e);
      k.y = TOP + q * 0.95;
      knots.push([k, 15e-4 + 2e-4 * r()]);
    });
  }
  tray.add(pearls(list, 41));
  const thread = [];
  for (let i = 0; i <= 260; i++) {
    const s = B0 * 0.6 + (LEN - B0 * 1.2) * i / 260, q = at(s);
    q.y = TOP + size(Math.min(s, LEN - s) / half) * 0.95;
    thread.push(q);
  }
  const silk = [paint(new T.TubeGeometry(new T.CatmullRomCurve3(thread), 520, 52e-5, 6), 0.75)];
  for (const [k, q] of knots) {
    const g = paint(new T.SphereGeometry(q, 9, 7), (a, b, c, n) => 0.62 + 0.3 * n);
    g.translate(k.x, k.y, k.z);
    silk.push(g);
  }
  tray.add(mesh(mergeGeometries(silk.map((g) => g.index ? g.toNonIndexed() : g)), mat(1), "silk"));
  const gold = [], mini = [], oval = (c, L, rx, rz, rot = 0, tilt = 0) => {
    const g = sweep(L, rx, rz, 56);
    g.rotateY(rot);
    if (tilt) g.rotateX(tilt);
    g.translate(c.x, c.y, c.z);
    gold.push(g);
  };
  {
    const c = at(half), t = tan(half), rot = -Math.atan2(t.z, t.x);
    c.y = TOP;
    const L = [[6e-4, 2e-4, 0.3], [0, 14e-4, 0.5], [2e-4, 3e-3, 0.8], [1e-3, 38e-4, 1], [18e-4, 35e-4, 0.5], [22e-4, 33e-4, 0.25], [32e-4, 46e-4, 0.75], [46e-4, 57e-4, 1], [58e-4, 59e-4, 0.8], [59e-4, 59e-4, 0.5]];
    oval(c, L, 0.0112, 6e-3, rot);
    for (let i = 0; i < 34; i++) {
      const a = i / 34 * 2 * P, q = new V(Math.cos(a) * 98e-4, 42e-4, Math.sin(a) * 46e-4).applyAxisAngle(new V(0, 1, 0), rot).add(c);
      gold.push(bead(q.x, q.y, q.z, 52e-5));
    }
    mini.push({ p: c.clone().add(new V(0, 68e-4, 0)), r: 21e-4 });
    for (const s of [-1, 1]) {
      const q = at(half + s * 0.0129);
      q.y = TOP + 45e-4;
      const g = paint(new T.TorusGeometry(17e-4, 42e-5, 8, 18), 0.85);
      g.rotateX(P / 2);
      g.rotateY(rot);
      g.translate(q.x, q.y, q.z);
      gold.push(g);
    }
  }
  const f = at(0), C = new V(f.x + 8e-4, TOP, f.z + 0.0195), tiltQ = 0.1, RXs = 66e-4, RZs = 85e-4;
  {
    const g = paint(new T.TorusGeometry(52e-4, 17e-4, 14, 30), (x, y, z) => 0.55 + 0.45 * ss(Math.hypot(x, y), 42e-4, 66e-4));
    g.scale(1, 1, 1.25);
    g.rotateY(P / 2);
    g.translate(f.x, TOP + 72e-4, f.z);
    gold.push(g);
    for (const s of [-1, 1]) {
      const e = paint(new T.TorusGeometry(55e-4, 55e-5, 8, 30), 0.95);
      e.rotateY(P / 2);
      e.translate(f.x + s * 22e-4, TOP + 72e-4, f.z);
      gold.push(e);
    }
    const j = paint(new T.TorusGeometry(21e-4, 5e-4, 8, 18), 0.9);
    j.rotateX(P / 2 - 0.5);
    j.translate(f.x + 5e-4, TOP + 34e-4, f.z + 78e-4);
    gold.push(j);
  }
  oval(C, [[4e-4, 2e-4, 0.3], [0, 16e-4, 0.45], [2e-4, 3e-3, 0.7], [1e-3, 37e-4, 0.95], [18e-4, 34e-4, 0.5], [4e-3, 32e-4, 0.3], [44e-4, 4e-3, 0.5], [46e-4, 62e-4, 0.9], [51e-4, 68e-4, 1], [58e-4, 66e-4, 0.8], [62e-4, 5e-3, 0.3]], RXs + 56e-4, RZs + 56e-4, 0);
  const nSeed = 20;
  for (let i = 0; i < nSeed; i++) {
    const a = (i + 0.5) / nSeed * 2 * P, x = Math.cos(a) * (RXs + 27e-4), z = Math.sin(a) * (RZs + 27e-4);
    mini.push({ p: new V(C.x + x, C.y + 46e-4, C.z + z), r: 14e-4 });
    const b = (i + 1) / nSeed * 2 * P;
    gold.push(bead(C.x + Math.cos(b) * (RXs + 42e-4), C.y + 4e-3, C.z + Math.sin(b) * (RZs + 42e-4), 46e-5));
  }
  for (const a of [0.62, P - 0.62, P + 0.62, -0.62]) {
    const x = Math.cos(a) * RXs, z = Math.sin(a) * RZs, g = paint(new T.CapsuleGeometry(62e-5, 22e-4, 4, 8), 1);
    g.rotateZ(P / 2 - 0.5);
    g.rotateY(-a);
    g.translate(C.x + x * 0.94, C.y + 76e-4, C.z + z * 0.94);
    gold.push(g);
  }
  tray.add(mesh(mergeGeometries(gold.map((g) => g.index ? g.toNonIndexed() : g)), mat(2), "old_gold"), pearls(mini, 73, 20, 14));
  {
    const ring2 = (k, y, n2, o3) => Array.from({ length: n2 }, (_, i) => {
      const a = (i + o3) / n2 * 2 * P;
      return [Math.cos(a) * RXs * k, y, Math.sin(a) * RZs * k];
    }), A = ring2(0.56, 42e-4, 8, 0.5), Bq = ring2(0.8, 31e-4, 8, 0), Cq = ring2(1, 8e-4, 16, 0), D = ring2(1, -4e-4, 16, 0), tri = [], ad = (...q) => {
      for (let i = 1; i + 1 < q.length; i++) tri.push(...q[0], ...q[i + 1], ...q[i]);
    };
    ad(...A);
    for (let i = 0; i < 8; i++) {
      const n2 = (i + 1) % 8;
      ad(A[i], Bq[n2], A[n2]);
      ad(A[i], Bq[i], Cq[2 * i + 1], Bq[n2]);
      ad(Bq[i], Cq[2 * i], Cq[2 * i + 1]);
      ad(Bq[n2], Cq[2 * i + 1], Cq[(2 * i + 2) % 16]);
    }
    for (let i = 0; i < 16; i++) {
      const n2 = (i + 1) % 16;
      ad(Cq[i], D[i], D[n2], Cq[n2]);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(tri, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(tri.length / 3 * 2), 2));
    g.computeVertexNormals();
    const p = g.attributes.position, n = g.attributes.normal;
    for (let t = 0; t < p.count; t += 3) {
      const x = (p.getX(t) + p.getX(t + 1) + p.getX(t + 2)) / 3, y = (p.getY(t) + p.getY(t + 1) + p.getY(t + 2)) / 3 + 4e-3, z = (p.getZ(t) + p.getZ(t + 1) + p.getZ(t + 2)) / 3;
      if (x * n.getX(t) + y * n.getY(t) + z * n.getZ(t) < 0) {
        const a = new V().fromBufferAttribute(p, t + 1), b = new V().fromBufferAttribute(p, t + 2);
        p.setXYZ(t + 1, b.x, b.y, b.z);
        p.setXYZ(t + 2, a.x, a.y, a.z);
      }
    }
    g.computeVertexNormals();
    paint(g, (x, y, z) => 0.6 + 0.4 * ss(1 - Math.hypot(x / RXs, z / RZs), 0, 0.25));
    const st2 = new T.Matrix4(), o2 = mesh(g, mat(3, { stone: st2 }), "ruby");
    o2.position.set(C.x, C.y + 6e-3, C.z);
    tray.add(o2);
    root.userData.stone = [o2, st2];
  }
  const Z = 640, ao = new Float32Array(Z * Z).fill(1), ax = RX - 0.0155, az = RZ - 0.0155, drop = (p, rad, y, str) => {
    const R = rad * 3.6, cx = (p.x - rad * 0.35) / ax, cz2 = (p.z - rad * 0.18) / az;
    for (let j = Math.max(0, ((cz2 - R / az) * 0.5 + 0.5) * Z | 0); j < Math.min(Z, ((cz2 + R / az) * 0.5 + 0.5) * Z); j++) for (let i = Math.max(0, ((cx - R / ax) * 0.5 + 0.5) * Z | 0); i < Math.min(Z, ((cx + R / ax) * 0.5 + 0.5) * Z); i++) {
      const dx = ((i + 0.5) / Z * 2 - 1 - cx) * ax, dz = ((j + 0.5) / Z * 2 - 1 - cz2) * az, d = Math.hypot(dx, dz) / rad;
      ao[j * Z + i] *= 1 - str * Math.exp(-d * d * 0.85) - 0.1 * str * Math.exp(-d * d * 0.22);
    }
  };
  for (const b of list) drop(b.p, b.r, 0, 0.8);
  for (const [k, q] of knots) drop(k, q * 2, 0, 0.3);
  drop(at(half), 0.0105, 0, 0.7);
  drop(C, 0.0125, 0, 0.85);
  drop(new V(C.x, 0, C.z + 3e-3), 0.011, 0, 0.4);
  const d8 = new Uint8Array(Z * Z * 4);
  for (let j = 0; j < Z; j++) for (let i = 0; i < Z; i++) {
    const x = (i + 0.5) / Z * 2 - 1, z = (j + 0.5) / Z * 2 - 1, e = 1 - Math.hypot(x, z), k = 255 * Math.max(0.05, ao[j * Z + i]) * (0.42 + 0.58 * ss(e, 0, 0.1));
    d8.set([k, k, k, 255], (j * Z + i) * 4);
  }
  const at2 = new T.DataTexture(d8, Z, Z);
  at2.minFilter = T.LinearMipmapLinearFilter;
  at2.magFilter = T.LinearFilter;
  at2.generateMipmaps = true;
  at2.anisotropy = 8;
  at2.needsUpdate = true;
  const rf = rnd(613), FOLD = [];
  for (let i = 0; i < 20; i++) {
    const t = (i + 0.6 * rf()) / 20 * 2 * P, rr = 0.78 + 0.22 * rf(), dr = t + (rf() - 0.5) * 1.3;
    FOLD.push([Math.cos(t) * ax * rr, Math.sin(t) * az * rr, Math.cos(dr), Math.sin(dr), 55e-4 + 6e-3 * rf(), 0.03 + 0.04 * rf(), 34e-4 + 34e-4 * rf(), (rf() - 0.5) * 10]);
  }
  for (let i = 0; i < 5; i++) {
    const t = rf() * 6.28, q = 0.45 * rf();
    FOLD.push([Math.cos(t) * ax * q, Math.sin(t) * az * q, Math.cos(t + 1.1), Math.sin(t + 1.1), 9e-3 + 6e-3 * rf(), 0.045 + 0.03 * rf(), 36e-4, (rf() - 0.5) * 8]);
  }
  const crease = (x, z) => {
    let h = 0;
    for (const [cx, cz2, c, s, w, l, am, bd] of FOLD) {
      const u = (x - cx) * c + (z - cz2) * s, v = -(x - cx) * s + (z - cz2) * c + bd * u * u;
      h += am * Math.exp(-((v / w) ** 2) - (u / l) ** 2);
    }
    return h;
  }, ring = (x, z) => Math.abs(Math.hypot(x / 0.131, (z - cz) / 0.0985) - 1);
  tray.add(mesh(weave(190, 150, (u, v) => {
    const U = u * 2 - 1, V2 = 1 - v * 2, x0 = U * Math.sqrt(1 - V2 * V2 / 2), z0 = V2 * Math.sqrt(1 - U * U / 2), a = Math.atan2(z0, x0), q = Math.min(1, Math.hypot(x0, z0)), k = 1 + (0.012 * Math.sin(a * 9 + 1) + 0.01 * Math.sin(a * 14)) * q * q, x = x0 * k, z = z0 * k, X = x * ax, Z2 = z * az, pend = Math.hypot(X - C.x, Z2 - C.z) < 0.026 ? 0 : 1, m = ss(ring(X, Z2), 0.07, 0.24) * pend;
    return [[X, TOP - 4e-4 - 1e-3 + Math.min(crease(X, Z2), 85e-4) * m + 1e-3 * (1 - m) * 0.6 + 45e-4 * ss(q, 0.86, 1) - 3e-3 * ss(q, 0.965, 1), Z2], [x * 0.5 + 0.5, z * 0.5 + 0.5], 0.78 + 0.22 * ss(1 - q, 0, 0.05)];
  }), mat(5, { ao: at2 }), "satin"));
  root.add(tray, shade(TRAY[0] + DX, TRAY[1] + 32e-4, TRAY[2] + 3e-3, RX + 0.024, RZ + 0.022, 0.84));
  const dish = new T.Group();
  dish.position.set(DISH[0] + DX, DISH[1], DISH[2]);
  dish.rotation.y = 0.35;
  const RD = DISH[3], wall = 11e-4;
  const inner = (q, a) => {
    const f2 = Math.cos(18 * a), k = ss(q, 0.36, 1), rr = RD * q * (1 + 0.013 * f2 * k);
    return [rr, 4e-3 + 0.0172 * Math.pow(q, 2.3) + 7e-4 * f2 * k * q];
  }, yAt = (x, z) => inner(Math.min(1, Math.hypot(x, z) / RD), Math.atan2(z, x))[1];
  const loose = [[0.0165, -85e-4, 79e-4], [35e-4, -0.0165, 7e-3], [0.0185, 85e-4, 64e-4], [-0.0135, -0.0125, 59e-4]].map(([x, z, q]) => {
    let y = 0;
    for (let i = 0; i < 60; i++) {
      const a = i * 2.4, s = q * Math.sqrt(i / 60);
      y = Math.max(y, yAt(x + Math.cos(a) * s, z + Math.sin(a) * s) + Math.sqrt(q * q - s * s));
    }
    return { p: new V(x, y, z), r: q };
  });
  const RG = [-65e-4, 0.0115, 92e-4], occ = (x, y, z) => {
    let k = 1;
    for (const { p, r: r2 } of loose) {
      const d = Math.hypot(x - p.x + r2 * 0.3, (y - p.y) * 0.8, z - p.z + r2 * 0.1) / r2;
      k *= 1 - 0.74 * Math.exp(-(d - 0.9) * (d - 0.9) * 3.2) * (d < 3.2 ? 1 : 0);
    }
    const e = Math.abs(Math.hypot(x - RG[0] + 4e-4, z - RG[1]) - RG[2]);
    k *= 1 - 0.42 * Math.exp(-((e / 13e-4) ** 2));
    return k;
  };
  const G = weave(224, 96, (u, v) => {
    const a = -u * 2 * P;
    let q, y, k = 1;
    if (v < 0.7) {
      const s = v / 0.7;
      [q, y] = inner(s, a);
      const x = Math.cos(a) * q, z = Math.sin(a) * q;
      k = occ(x, y, z) * (0.8 + 0.2 * ss(s, 0.1, 0.9)) * (1 - 0.07 * (1 - Math.cos(18 * a)) * 0.5 * ss(s, 0.4, 1));
    } else if (v < 0.76) {
      const s = (v - 0.7) / 0.06 * P, [r0, y0] = inner(1, a);
      q = r0 + Math.sin(s) * wall * 0.5;
      y = y0 - (1 - Math.cos(s)) * wall * 0.5;
    } else {
      const s = 1 - (v - 0.76) / 0.24, [r0, y0] = inner(Math.max(0.34, s), a);
      if (s > 0.34) {
        q = r0;
        y = y0 - wall;
        k = 0.35 + 0.65 * ss(s, 0.45, 1);
      } else {
        q = RD * 0.34;
        y = Math.max(0, inner(0.34, a)[1] - wall - (0.34 - s) * 0.03);
        k = 0.3;
      }
    }
    return [[Math.cos(a) * q, y, Math.sin(a) * q], [u, v], k];
  });
  dish.add(mesh(G, mat(1, { side: T.DoubleSide }), "dish"), pearls(loose, 19));
  {
    const g = paint(new T.TorusGeometry(RG[2], 85e-5, 12, 72), 0.95);
    g.scale(1, 1, 1.35);
    g.rotateX(P / 2);
    const o2 = mesh(g, mat(2), "ring");
    let y = 0;
    for (let i = 0; i < 40; i++) {
      const a = i / 40 * 2 * P;
      y = Math.max(y, yAt(RG[0] + Math.cos(a) * RG[2], RG[1] + Math.sin(a) * RG[2]));
    }
    o2.position.set(RG[0], y + 1e-3, RG[1]);
    dish.add(o2);
  }
  root.add(dish, shade(DISH[0] + DX - 2e-3, DISH[1] + 18e-4, DISH[2] + 1e-3, 0.071, 0.071, 0.55));
  scene.add(root);
  root.updateMatrixWorld(true);
  const [o, st] = root.userData.stone;
  st.copy(o.matrixWorld).invert();
  return { root, level };
}
export const jewelLevel = (dt, off) => {
  level.value = T.MathUtils.damp(level.value, off ? 0.3 : 1, globalThis.__dimRate || 3.2, dt);
};

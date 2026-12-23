import * as T from "three";
import { mirror, SEEN } from "./mirrors.js?v=pub1224d";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { room } from "./framewall.js?v=pub1224d";
import { SWAN } from "./swan_data.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, ss = T.MathUtils.smoothstep, mix = T.MathUtils.lerp, rnd = (s) => () => (s = s * 16807 % 2147483647) / 2147483647;
const AT = [1.1, 0.7366, -3.962], YAW = 0.39, A = 0.1225, D = 0.176, H0 = 0.0125, H1 = 0.06, OPEN = 1.84;
const tw = { value: 0 };
let env;
export const GLSL = `uniform sampler2D env;uniform float roomL,tw;varying vec3 wP,wN,vC,oP;varying vec2 u0;
  vec3 E(vec3 d,float l){vec2 q=vec2(atan(-d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=textureLod(env,q,l).rgb;return c*c*8.;}
  float blur(vec3 d){return length(fwidth(d));}
  float far(vec3 p,float f){return 1.-smoothstep(.35,1.1,length(fwidth(p))*f);}   
  float lod(vec3 d,float l){return max(l,log2(max(blur(d)*163.,1.)));}
  float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
  const vec3 K1=vec3(.41,.80,.44),K2=vec3(-.52,.62,.59);`;
const FACE = {
  gold: `vec3 b=vC;float f0=far(oP,700.),ag=mix(.5,vn(oP*420.)*.5+vn(oP*1500.)*.5,f0);N=normalize(N+(vec3(vn(oP*700.),vn(oP*700.+7.),vn(oP*700.+13.))-.5)*.10*f0);R=reflect(-Vw,N);float br=blur(R),kf=1./(1.+br*5.);vec3 r0=E(R,lod(R,2.6)),r1=E(R,5.);float w=dot(N,K1)*.5+.5;
   c=b*(r0*(1.+r0*1.4)*1.5+r1*1.7+vec3(.075,.065,.05)+vec3(.34,.29,.22)*w*w*w);c+=b*vec3(1.,.9,.72)*(pow(max(dot(R,K1),0.),mix(7.,34.,kf))*1.5*kf+pow(max(dot(R,K2),0.),mix(6.,20.,kf))*.55*kf+pow(max(dot(R,K1),0.),6.)*.16);c*=.74+.42*ag;`,
  enamel: `vec2 q=u0;float a=(atan(q.x,q.y)+.010*vn(vec3(q*46.,3.)))*132./6.2831853,rr=length(q),fw=fwidth(a);float saw=abs(fract(a)-.5)*2.,wob=vn(vec3(q*260.,1.));float tilt=(step(.5,fract(a))*2.-1.)*clamp(1.4-fw*2.,0.,1.);
   vec3 dx=dFdx(wP),dy=dFdy(wP);vec2 gx=vec2(dFdx(a),dFdy(a));vec3 Tn=cross(dy,N)*gx.x+cross(N,dx)*gx.y;Tn=length(Tn)>1e-9?normalize(Tn):vec3(1,0,0);
   vec3 Nf=normalize(N+Tn*tilt*(.34+.20*wob));vec3 Rf=reflect(-Vw,Nf);float f1=pow(max(dot(Rf,K1),0.),9.),f2=pow(max(dot(Rf,K2),0.),9.),w=dot(Nf,K1)*.5+.5;float cut=mix(1.,.62+.55*smoothstep(.0,.35,saw),clamp(1.4-fw*2.,0.,1.));
   vec3 deep=vec3(.0036,.0070,.030),lit=vec3(.014,.036,.175);float brk=vn(vec3(floor(a)*7.1,rr*150.,2.))*.7+.65*vn(vec3(q*620.,5.));c=deep*(.7+1.1*w)+lit*(f1*1.2+f2*.60+.10*w*w)*cut*brk+E(Rf,4.6)*vec3(.09,.19,.72)*.62*mix(1.,brk,.6);c*=.82+.36*wob;
   float F=.045+.75*pow(1.-nv,5.);vec3 r0=E(R,1.2);c+=(r0*(1.+r0*2.4)*1.7+E(R,4.)*.5)*F+vec3(1.,.92,.8)*(pow(max(dot(R,K1),0.),260.)*.55+pow(max(dot(R,K1),0.),30.)*.045);c*=vC.r;`,
  velvet: `float n1=vn(oP*vec3(150.))*.6+vn(oP*vec3(420.))*.4,n3=vn(oP*3200.);N=normalize(N+(vec3(n1,vn(oP*150.+9.),vn(oP*150.+21.))-.5)*.34);nv=clamp(dot(N,Vw),0.,1.);float w=clamp(dot(N,K1)*.62+.38,0.,1.);
   c=vec3(.350,.148,.122)*(.27+.90*w*w)*(.80+.40*n3)+vec3(.36,.190,.170)*pow(1.-nv,2.4)*(.55+.6*n1);c*=vC.r;`,
  opal: `vec3 p=oP*560.;vec2 g=p.xz*.62+vec2(0.,p.y*.3);vec2 ip=floor(g),fp=fract(g);float d1=9.,d2=9.;vec2 id=vec2(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j)),h=vec2(h3(vec3(ip+o,1.7)),h3(vec3(ip+o,5.3)));float d=length(o+h-fp);if(d<d1){d2=d1;d1=d;id=ip+o;}else d2=min(d2,d);}
   float k=h3(vec3(id,9.1));vec3 L2=normalize(vec3(h3(vec3(id,2.2))-.5,.9,h3(vec3(id,3.3))-.5));float fire=pow(clamp(dot(normalize(Vw+K1),L2),0.,1.),7.);vec3 hue=.5+.5*cos(6.2831853*(k*.9+dot(Vw,L2)*.75+vec3(.02,.36,.68)));
   float w=dot(N,K1)*.5+.5,sm=vn(vec3(p.xz*.9,4.));hue=mix(vec3(dot(hue,vec3(.33))),hue,.55);c=vec3(.74,.67,.60)*(.30+.62*w*w)+E(N,6.)*.7;c=mix(c,c*mix(vec3(1.),vec3(.62)+hue*.72,.42+.30*sm),.9)+hue*fire*.26*vec3(.9,1.,1.1);c*=.93+.07*smoothstep(.0,.10,d2-d1);
   float F=.045+.7*pow(1.-nv,5.);vec3 r0=E(R,.8);c+=r0*(1.+r0*2.)*F*1.8+vec3(1.,.94,.86)*(pow(max(dot(R,K1),0.),240.)*.9+pow(max(dot(R,K1),0.),26.)*.10);c*=vC.r;`,
  quartz: `float t=vC.r,id=vC.g;vec3 dp=vec3(.30,.022,.052),md=vec3(.80,.255,.300),pl=vec3(1.,.735,.715),ti=mix(mix(dp,md,smoothstep(.02,.62,t)),pl,smoothstep(.60,1.02,t));
   vec3 fn=normalize(vec3(sin(id*37.),-.9,cos(id*53.))),T1=refract(-Vw,N,.65),T2=reflect(T1,fn),T3=reflect(T2,normalize(vec3(cos(id*71.),.5,sin(id*29.))));T2.y=abs(T2.y);T3.y=abs(T3.y);float w=dot(N,K1)*.5+.5,bk=clamp(dot(-N,K1)*.5+.5,0.,1.);
   vec3 th=min(E(T2,2.)*1.4+E(T3,2.4),vec3(.9));float sp=pow(max(dot(T2,K1),0.),14.)*.55+pow(max(dot(T3,K1),0.),20.)*.7;c=ti*(th*1.15+vec3(.115,.10,.098)+vec3(.40,.36,.34)*w*w+sp*vec3(.62,.46,.44))*(.90+.20*id);
   c+=pl*smoothstep(.62,1.,t)*(.050+.17*bk+.10*w);                                                     
   float ed=min(u0.x,min(u0.y,1.-u0.x-u0.y)),fw=length(fwidth(u0));c+=pl*(1.-smoothstep(.0,.030+fw,ed))*(.02+.07*w)*clamp(1.3-fw*3.,0.,1.);     
   float F=.05+.75*pow(1.-nv,4.5);vec3 r0=min(E(R,.7),vec3(1.));c+=r0*(1.+r0*2.)*F*2.+vec3(1.,.95,.91)*(pow(max(dot(R,K1),0.),70.)*.85+pow(max(dot(R,K2),0.),60.)*.32);`
};
export function fabric(kind, o = {}) {
  if (!env) {
    env = new T.TextureLoader().load("./winter/maps/jewel_env.webp");
    env.colorSpace = T.NoColorSpace;
    env.wrapS = T.RepeatWrapping;
    env.minFilter = T.LinearMipmapLinearFilter;
  }
  return new T.ShaderMaterial({
    side: o.side || T.FrontSide,
    vertexColors: true,
    uniforms: { env: { value: env }, roomL: room, tw },
    vertexShader: `varying vec3 wP,wN,vC,oP;varying vec2 u0;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;oP=position;wN=mat3(modelMatrix)*normal;vC=color;u0=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: GLSL + `void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP);if(!gl_FrontFacing)N=-N;vec3 R=reflect(-Vw,N),c;float nv=clamp(dot(N,Vw),0.,1.);${o.face || FACE[kind]}
      gl_FragColor=vec4(max(c,0.)*mix(${(o.dim || 0.15).toFixed(2)},1.,(roomL-.4)/.6),${o.alpha || "1."});
      #include <colorspace_fragment>
    }`
  });
}
const gemMat = () => new T.ShaderMaterial({
  vertexColors: true,
  uniforms: { env: { value: env }, roomL: room, tw },
  vertexShader: `attribute vec3 g0,gx,gy;attribute vec4 dye;varying vec3 wP,wN,l0,X,Y;varying vec4 dy;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;mat3 m=mat3(modelMatrix);wN=m*normal;X=m*gx;Y=m*gy;l0=g0;dy=dye;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader: GLSL.replace("varying vec3 wP,wN,vC,oP;varying vec2 u0;", "varying vec3 wP,wN,l0,X,Y;varying vec4 dy;") + `
    vec3 gem(vec3 d,mat3 M,float ior,vec3 n,float cut,float ch){vec3 t=refract(d,n,1./ior),p=l0,acc=vec3(0.);for(int k=0;k<4;k++){float an=atan(p.z,p.x)+float(k)*.61+t.x*1.9,nf=cut,q=floor(an/6.2831853*nf+.5)/nf*6.2831853,rr=length(p.xz)*2.3+t.z*1.3;float up=mix(.55,1.08,step(.5,fract(rr)));vec3 fn=normalize(vec3(cos(q),up,sin(q)));t=reflect(t,fn);p+=t*.42;vec3 o=M*normalize(vec3(t.x,abs(t.y)*.75+.04,t.z));vec3 e=E(o,1.7);float sp=pow(max(dot(o,K1),0.),60.)+.7*pow(max(dot(o,K2),0.),60.)+.5*pow(max(dot(o,normalize(vec3(.1,.35,.93))),0.),40.);acc+=(e*(1.+e*3.)*2.+sp*2.6*(.8+.2*sin(tw*1.7+ch*40.+float(k))))*pow(.74,float(k));}return acc;}
    void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP),R=reflect(-Vw,N);vec3 y=normalize(Y),x=normalize(X),z=cross(x,y);mat3 M=mat3(x,y,z);vec3 d=transpose(M)*(-Vw),n=transpose(M)*N;float nv=clamp(dot(N,Vw),0.,1.),white=dy.a;float cut=mix(8.,16.,white);
      vec3 a=gem(d,M,mix(1.62,2.40,white),n,cut,dy.r);if(white>.5){vec3 b2=gem(d,M,2.52,n,cut,dy.r);a=vec3(a.r,mix(a.g,b2.g,.5),b2.b);}
      float l=dot(a,vec3(.4,.4,.2));vec3 c=mix(dy.rgb*(.10+l*1.55)+pow(dy.rgb,vec3(.45))*max(l-.75,0.)*.55+dy.rgb*vec3(.4)*(dot(N,K1)*.5+.5),a*vec3(1.,.97,.94)*.95+vec3(.10,.10,.105)+vec3(.16)*(dot(N,K1)*.5+.5),white);
      float F=mix(.06,.17,white)+.7*pow(1.-nv,5.);vec3 r0=E(R,1.1);c+=r0*(1.+r0*3.)*F*2.2+vec3(1.,.95,.88)*pow(max(dot(R,K1),0.),90.)*1.1;
      gl_FragColor=vec4(min(c,vec3(1.6))*mix(.13,1.,(roomL-.4)/.6),1.);
      #include <colorspace_fragment>
    }`
});
export const BR = [0.8, 0.595, 0.345], YG = [0.86, 0.62, 0.325], W1 = [1, 1, 1];
export const tone = (g, col = W1, k = () => 1) => {
  if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
  const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const q = k(p.getX(i), p.getY(i), p.getZ(i), n.getY(i));
    for (let j = 0; j < 3; j++) c[i * 3 + j] = col[j] * q;
  }
  g.setAttribute("color", new T.BufferAttribute(c, 3));
  return g;
};
export const grid = (nu, nv, f, ring = false) => {
  const p = [], t = [], c = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const [q, w = [0, 0], k = 1] = f(i / nu, j / nv);
    p.push(...q);
    t.push(...w);
    Array.isArray(k) ? c.push(...k) : c.push(k, k, k);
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
};
const facing = (g, f) => {
  const p = g.attributes.position, n = g.attributes.normal;
  let s = 0;
  for (let i = 0; i < p.count; i += 7) {
    const q = f(p.getX(i), p.getY(i), p.getZ(i));
    s += q[0] * n.getX(i) + q[1] * n.getY(i) + q[2] * n.getZ(i);
  }
  if (s < 0) {
    const i = g.index;
    for (let t = 0; t < i.count; t += 3) {
      const a = i.getX(t + 1);
      i.setX(t + 1, i.getX(t + 2));
      i.setX(t + 2, a);
    }
    for (let i2 = 0; i2 < n.count; i2++) n.setXYZ(i2, -n.getX(i2), -n.getY(i2), -n.getZ(i2));
  }
  return g;
};
export const put = (par, list, m, name) => {
  const o = new T.Mesh(Array.isArray(list) ? mergeGeometries(list) : list, m);
  o.name = name;
  o.raycast = () => {
  };
  par.add(o);
  return o;
};
export const tube = (pts, r, col, n = 24, k = () => 1, closed = false) => tone(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => Array.isArray(p) ? new V(...p) : p), closed), n, r, 8, closed), col, k);
export const M4 = (o, x, y, s = 1) => {
  const X = new V(...x).normalize(), Y = new V(...y);
  Y.addScaledVector(X, -Y.dot(X)).normalize();
  const Z = X.clone().cross(Y);
  return new T.Matrix4().makeBasis(X, Y, Z).scale(new V(s, s, s)).setPosition(...o);
};
function facets(tri, c = [0, -0.2, 0]) {
  for (let i = 0; i < tri.length; i += 9) {
    const a = tri.slice(i, i + 3), b = tri.slice(i + 3, i + 6), d = tri.slice(i + 6, i + 9), n = new V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new V(d[0] - a[0], d[1] - a[1], d[2] - a[2])), m = [0, 1, 2].map((k) => (a[k] + b[k] + d[k]) / 3 - c[k]);
    if (n.x * m[0] + n.y * m[1] + n.z * m[2] < 0) for (let k = 0; k < 3; k++) {
      const q = tri[i + 3 + k];
      tri[i + 3 + k] = tri[i + 6 + k];
      tri[i + 6 + k] = q;
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(tri, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(new Float32Array(tri.length / 3 * 2), 2));
  g.computeVertexNormals();
  return g;
}
const CUT = {
  round() {
    const r = (k, y, n, o) => Array.from({ length: n }, (_, i) => {
      const a2 = (i + o) / n * 2 * P;
      return [Math.cos(a2) * k, y, Math.sin(a2) * k];
    }), a = r(0.56, 0.36, 8, 0.5), b = r(0.8, 0.25, 8, 0), c = r(1, 0.05, 16, 0), d = r(1, -0.1, 16, 0), t = [], ad = (...q) => {
      for (let i = 1; i + 1 < q.length; i++) t.push(...q[0], ...q[i], ...q[i + 1]);
    };
    ad(...a);
    for (let i = 0; i < 8; i++) {
      const n = (i + 1) % 8;
      ad(a[i], b[n], a[n]);
      ad(a[i], b[i], c[2 * i + 1], b[n]);
      ad(b[i], c[2 * i], c[2 * i + 1]);
      ad(b[n], c[2 * i + 1], c[(2 * i + 2) % 16]);
    }
    for (let i = 0; i < 16; i++) {
      const n = (i + 1) % 16;
      ad(c[i], d[i], d[n], c[n]);
    }
    return facets(t);
  },
  emerald() {
    const o = (k, y) => {
      const a = 1 * k, b = 1.22 * k, q = 0.3 * Math.sqrt(k);
      return [[a - q, -b], [a, -b + q], [a, b - q], [a - q, b], [-a + q, b], [-a, b - q], [-a, -b + q], [-a + q, -b]].map(([x, z]) => [x, y, z]);
    }, L = [o(0.6, 0.36), o(0.76, 0.29), o(0.9, 0.17), o(1, 0.03), o(1, -0.14)], t = [], ad = (...q) => {
      for (let i = 1; i + 1 < q.length; i++) t.push(...q[0], ...q[i], ...q[i + 1]);
    };
    ad(...L[0]);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) {
      const n = (i + 1) % 8;
      ad(L[j][i], L[j + 1][i], L[j + 1][n], L[j][n]);
    }
    return facets(t);
  }
};
const DYE = { dia: [1, 1, 1, 1], sap: [65e-4, 0.02, 0.185, 0], em: [16e-4, 0.12, 0.046, 0] };
export function gem(cut, at, s, x, y, dye) {
  const g = CUT[cut](), p = g.attributes.position, n = p.count, m = M4(at, x, y, s), X = new V().setFromMatrixColumn(m, 0).normalize(), Y = new V().setFromMatrixColumn(m, 1).normalize(), f = (v, k) => {
    const a = new Float32Array(n * k);
    for (let i = 0; i < n; i++) a.set(v, i * k);
    return new T.BufferAttribute(a, k);
  };
  g.setAttribute("g0", new T.BufferAttribute(Float32Array.from(p.array), 3));
  g.setAttribute("gx", f(X.toArray(), 3));
  g.setAttribute("gy", f(Y.toArray(), 3));
  g.setAttribute("dye", f(DYE[dye], 4));
  g.setAttribute("color", f(W1, 3));
  g.applyMatrix4(m);
  return g;
}
export const gems = (par, list, name) => put(par, list, gemMat(), name);
const bezel = (gold, stones, at, r, x, y, dye, claw = 4, col = YG) => {
  const m = M4(at, x, y), g = tone(new T.CylinderGeometry(r * 1.16, r * 0.86, r * 0.62, 22, 1, true), col, (a, b) => 0.7 + 0.3 * ss(b, -r * 0.3, r * 0.3));
  g.translate(0, -r * 0.22, 0);
  const e = tone(new T.TorusGeometry(r * 1.12, r * 0.13, 8, 26).rotateX(P / 2), col).translate(0, r * 0.08, 0);
  for (const q of [g, e]) gold.push(q.applyMatrix4(m));
  for (let i = 0; i < claw; i++) {
    const a = (i + 0.5) / claw * 2 * P;
    gold.push(tone(new T.SphereGeometry(r * 0.17, 8, 6).scale(1, 1.3, 1).translate(Math.cos(a) * r, r * 0.2, Math.sin(a) * r), col).applyMatrix4(m));
  }
  stones.push(gem("round", at, r, x, y, dye));
};
export const star = (m, r, col, h = 0.16, sh = 0.52, sw = 0.135) => {
  const t = [], n = 8, tip = (i) => {
    const a = i / n * 2 * P, q = i % 2 ? r * sh : r;
    return [Math.cos(a) * q, 0, Math.sin(a) * q];
  }, val = (i) => {
    const a = (i + 0.5) / n * 2 * P;
    return [Math.cos(a) * r * sw * 1.7, 0, Math.sin(a) * r * sw * 1.7];
  };
  for (const s of [1, -1]) for (let i = 0; i < n; i++) {
    t.push(0, h * r * s, 0, ...val((i + n - 1) % n), ...tip(i), 0, h * r * s, 0, ...tip(i), ...val(i));
  }
  return tone(facets(t, [0, 0, 0]), col, (x, y, z) => 0.7 + 0.3 * ss(Math.hypot(x, z) / r, 0.1, 0.7)).applyMatrix4(m);
};
export function moon(r, th) {
  const B = 0.78, o = 0.42, x = (1 + o * o - B * B) / (2 * o), a0 = Math.acos(x), b0 = Math.acos((x - o) / B), Po = (t) => {
    const a = a0 + (2 * P - 2 * a0) * t;
    return [Math.cos(a) * r, Math.sin(a) * r];
  }, Pi = (t) => {
    const a = b0 + (2 * P - 2 * b0) * t;
    return [(o + Math.cos(a) * B) * r, Math.sin(a) * B * r];
  };
  const body = [1, -1].map((s) => grid(72, 12, (u, v) => {
    const a = Po(u), b = Pi(u), q = s > 0 ? v : 1 - v, k = Math.sin(P * q), w = Math.hypot(a[0] - b[0], a[1] - b[1]);
    return [[mix(a[0], b[0], q), s * (th * 0.35 + th * Math.pow(k, 0.7) * Math.min(1, w / (r * 0.35))), mix(a[1], b[1], q)], [0, 0], 0.72 + 0.28 * k];
  }));
  const rim = [];
  for (let i = 0; i <= 40; i++) {
    const p = Po(i / 40);
    rim.push([p[0], 0, p[1]]);
  }
  for (let i = 1; i < 40; i++) {
    const p = Pi(1 - i / 40);
    rim.push([p[0], 0, p[1]]);
  }
  return { body, rim };
}
const Z0 = -0.012, OUT = (() => {
  const q = [], b = D / 2 - Z0, n = 2.75, rb = 0.014;
  for (let i = 0; i <= 64; i++) {
    const a = i / 64 * P / 2, s = Math.sin(a), c = Math.cos(a);
    q.push([A * Math.pow(s, 2 / n), Z0 + b * Math.pow(c, 2 / n)]);
  }
  q.push([A, Z0 - 0.02], [A, Z0 - 0.045]);
  for (let i = 0; i <= 8; i++) {
    const a = i / 8 * P / 2;
    q.push([A - rb + Math.cos(a) * rb, -D / 2 + rb - Math.sin(a) * rb]);
  }
  q.push([A * 0.6, -D / 2], [A * 0.3, -D / 2], [0, -D / 2]);
  const L = q.concat(q.slice(1, -1).reverse().map(([x, z]) => [-x, z]));
  const C = [...L, L[0]], S = [0];
  for (let i = 1; i < C.length; i++) S.push(S[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
  const N = 220, len = S.at(-1), o = [];
  let k = 1;
  for (let i = 0; i < N; i++) {
    const s = len * i / N;
    while (S[k] < s) k++;
    const t = (s - S[k - 1]) / (S[k] - S[k - 1] || 1);
    o.push([mix(C[k - 1][0], C[k][0], t), mix(C[k - 1][1], C[k][1], t)]);
  }
  const nr = o.map((_, i) => {
    let x = 0, z = 0;
    for (const w of [1, 2, 3]) {
      const a = o[(i + w) % N], b2 = o[(i - w + N) % N], dx = a[0] - b2[0], dz = a[1] - b2[1], l2 = Math.hypot(dx, dz);
      x += -dz / l2;
      z += dx / l2;
    }
    const l = Math.hypot(x, z);
    return [-x / l, -z / l];
  });
  if (nr[0][1] < 0) nr.forEach((q2) => {
    q2[0] *= -1;
    q2[1] *= -1;
  });
  return { p: o, n: nr, N, len };
})();
const edge = (u, ins = 0) => {
  const f = (u % 1 + 1) % 1 * OUT.N, i = Math.floor(f) % OUT.N, j = (i + 1) % OUT.N, t = f - Math.floor(f), x = mix(OUT.p[i][0], OUT.p[j][0], t), z = mix(OUT.p[i][1], OUT.p[j][1], t), a = mix(OUT.n[i][0], OUT.n[j][0], t), b = mix(OUT.n[i][1], OUT.n[j][1], t);
  return [x - a * ins, z - b * ins, a, b];
};
const mould = (L, col, ins = 0, n = 220) => {
  const g = grid(n, L.length - 1, (u, v) => {
    const [o, y, k = 1] = L[Math.round(v * (L.length - 1))], [x, z, a, b] = edge(-u, ins);
    return [[x + a * o, y, z + b * o], [u, v], col.map((c) => c * k)];
  }, true);
  return g;
};
const round = (r, y, k0 = 0.55) => Array.from({ length: 13 }, (_, i) => {
  const a = -P * 0.5 + i / 12 * 2 * P;
  return [Math.cos(a) * r, y + Math.sin(a) * r, k0 + (1 - k0) * (0.5 + 0.5 * Math.sin(a * 0.5 + 0.6))];
});
const plate = (ins, y, f, nr = 22, na = 200) => grid(na, nr, (u, v) => {
  const [x, z] = edge(u, ins), q = v, X = x * q, Z = mix(0, z, q);
  return [[X, y(X, Z, q), Z], f(X, Z), 1];
}, true);
export function casket(scene, DX = 0) {
  const root = new T.Group();
  root.name = "casket";
  root.position.set(AT[0] + DX, AT[1], AT[2]);
  root.rotation.y = YAW;
  fabric("gold");
  const G = fabric("gold"), Gd = fabric("gold", { side: T.DoubleSide }), EN = fabric("enamel"), VE = fabric("velvet"), OP = fabric("opal", { side: T.DoubleSide }), QZ = fabric("quartz", { side: T.DoubleSide, alpha: "mix(1.,.66,smoothstep(.55,1.,vC.r))" });
  const box = new T.Group();
  root.add(box);
  put(box, facing(grid(220, 14, (u, v) => {
    const [x, z, a, b] = edge(-u), y = mix(H0 + 3e-3, H1 - 4e-3, v), bu = 22e-4 * Math.sin(P * v);
    let s = -((u + 0.5) % 1 - 0.5) * OUT.len;
    const side = Math.abs(s) > 0.115;
    if (side) s = Math.abs(s) < 0.3 ? (Math.abs(s) - 0.19) * Math.sign(s) : s - Math.sign(s) * OUT.len * 0.5;
    return [[x + a * bu, y, z + b * bu], [s * 1.1, y - H0 + 6e-3], 0.55 + 0.45 * ss(v, 0, 0.35)];
  }, true), (x, y, z) => [x, 0, z]), EN, "enamel_wall");
  const br = [mould([[-4e-3, H0 - 1e-3, 0.3], [1e-3, H0 - 12e-4, 0.5], [3e-3, H0 + 2e-4, 0.8], [36e-4, H0 + 18e-4, 1], [28e-4, H0 + 34e-4, 0.7], [14e-4, H0 + 42e-4, 0.5], [16e-4, H0 + 5e-3, 0.9], [4e-4, H0 + 58e-4, 0.4]], BR), mould([[2e-4, H1 - 52e-4, 0.4], [14e-4, H1 - 46e-4, 0.85], [1e-3, H1 - 36e-4, 0.5], [26e-4, H1 - 28e-4, 0.8], [4e-3, H1 - 1e-3, 1], [38e-4, H1 + 6e-4, 1.05], [22e-4, H1 + 18e-4, 1], [-2e-4, H1 + 18e-4, 0.8], [-18e-4, H1 + 6e-4, 0.6], [-22e-4, H1 - 16e-4, 0.35]], BR)];
  br.push(tone(plate(2e-3, () => H0, () => [0, 0], 6, 120), BR, () => 0.12));
  for (const s of [-1, 1]) {
    const [x, z] = [s * (A - 0.018), -D / 2 + 0.018];
    br.push(tone(new T.SphereGeometry(7e-3, 18, 12).scale(1, 0.92, 1).translate(x, 64e-4, z), BR, (a, y) => 0.4 + 0.6 * ss(y, 0, 0.012)));
  }
  put(box, br, Gd, "casket_brass");
  {
    const un = (s, Q) => {
      const b = atob(s), a = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      return new Q(a.buffer);
    }, q = un(SWAN.p, Int16Array), ix = Array.from(un(SWAN.i, Uint16Array)), n = q.length / 3, list = [];
    for (const s of [-1, 1]) {
      const p = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        p[i * 3] = q[i * 3] / 2e4;
        p[i * 3 + 1] = q[i * 3 + 2] / 2e4;
        p[i * 3 + 2] = -q[i * 3 + 1] / 2e4;
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(p, 3));
      g.setAttribute("uv", new T.BufferAttribute(new Float32Array(n * 2), 2));
      g.setIndex([...ix]);
      g.computeVertexNormals();
      tone(g, BR, (x2, y, z2) => 0.62 + 0.42 * ss(y, 0.05, 0.45));
      const u = 0.108 * s, [x, z, a, b] = edge(u), yaw = s > 0 ? P * 0.8 : P * 0.2, S = 0.045, o = [x + a * 7e-3, -8e-4, z + b * 7e-3];
      g.scale(S, S, S * 0.86);
      g.rotateY(-(s > 0 ? P - 0.55 : 0.55) + (s > 0 ? 0 : 0));
      g.translate(...o);
      list.push(g);
    }
    put(box, list, G, "casket_swans");
  }
  const DIV = -4e-3, VX = 0.022, FL = 0.0185, lip = 52e-4, inl = [];
  for (let i = 0; i < 140; i++) inl.push(edge(i / 140, lip));
  const dw = (x, z) => {
    let d = 1e9;
    for (let i = 0; i < 140; i++) {
      const a = inl[i], b = inl[(i + 1) % 140], ex = b[0] - a[0], ez = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez)));
      d = Math.min(d, Math.hypot(x - a[0] - ex * t, z - a[1] - ez * t));
    }
    return d;
  };
  const TOP = H1 + 4e-4, ridge = (d, w) => 1 - ss(Math.abs(d), w, w + 42e-4), HF = (x, z, d = dw(x, z)) => {
    const wall = 1 - ss(d, 4e-4, 52e-4), front = z > DIV, LOW = 0.66;
    let y = FL;
    if (front && x > VX) {
      const t = (z - DIV - 6e-3) / 0.0205;
      y = FL + 45e-4 + 0.0115 * Math.sqrt(Math.max(0, 1 - Math.pow(((t % 1 + 1) % 1 - 0.5) * 2, 2) * 0.985));
    }
    const r = Math.max(ridge(z - DIV, 26e-4), front ? ridge(x - VX, 26e-4) : 0);
    return y + Math.max((TOP - y) * wall, (FL + (TOP - FL) * LOW - y) * r);
  };
  put(box, grid(170, 130, (u, v) => {
    const e = -Math.cos(v * P), zb = -D / 2 + lip, zf = D / 2 - lip, z = mix(zb, zf, 0.5 + 0.5 * mix(v * 2 - 1, e, 0.35));
    let w = 0;
    for (let i = 0; i < 140; i++) {
      const a = inl[i], b = inl[(i + 1) % 140];
      if ((a[1] - z) * (b[1] - z) <= 0 && a[1] !== b[1]) w = Math.max(w, Math.abs(mix(a[0], b[0], (z - a[1]) / (b[1] - a[1]))));
    }
    const q = u * 2 - 1, x = w * mix(q, Math.sin(q * P / 2), 0.35), d = dw(x, z), y = HF(x, z, d);
    const cor = Math.min(d, Math.abs(z - DIV) - 45e-4 + 0, z > DIV ? Math.abs(x - VX) - 45e-4 : 1e9), rl = z > DIV && x > VX ? 1 - 0.72 * ss(Math.abs(((z - DIV - 6e-3) / 0.0205 % 1 + 1) % 1 - 0.5), 0.26, 0.5) : 1, ao = (ss(y, FL - 2e-3, TOP) * 0.5 + 0.5 * ss(cor, 0, 0.018)) * rl;
    return [[x, y, z], [0, 0], 0.34 + 0.66 * Math.min(1, ao + 0.12)];
  }), fabric("velvet", { side: T.DoubleSide }), "casket_velvet");
  put(box, facing(grid(220, 16, (u, v) => {
    const L = [[-6e-4, TOP + 9e-4, 0.7], [3e-3, TOP + 12e-4, 1], [62e-4, TOP + 1e-3, 1], [86e-4, TOP - 4e-4, 1], [97e-4, TOP - 3e-3, 0.92]], f = v * 16;
    let ins, y, k2;
    if (f <= 4) [ins, y, k2] = L[Math.round(f)];
    else {
      const t = (f - 4) / 12;
      ins = 97e-4 + 16e-4 * t * t * t;
      y = mix(TOP - 3e-3, FL - 6e-4, t);
      k2 = mix(0.92, 0.4, t);
    }
    const [x, z] = edge(-u, ins);
    return [[x, y, z], [0, 0], k2];
  }, true), (x, y, z) => [-x * 0.3, 1, -z * 0.3]), fabric("velvet", { side: T.DoubleSide }), "casket_velvet_rim");
  const drop = (x, z, rx, rz, a = 0.6, y = FL + 8e-4) => {
    const o = put(box, new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(.020,.005,.005,${a.toFixed(2)}*pow(1.-smoothstep(.2,1.,d),1.2));
#include <colorspace_fragment>
}` }), "soft_shade");
    o.rotation.x = -P / 2;
    o.scale.set(rx, rz, 1);
    o.position.set(x, y, z);
    o.renderOrder = 1;
  };
  const gold = [], stones = [], opal = [], up = [0, 1, 0];
  {
    const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(0.46, 0.06, 0.06)).setPosition(-0.053, FL + 0.0205, -0.048), r = rnd(77), list = [], S = 0.0184;
    const cutface = (nu, nv, f, rr) => {
      const Q = [], p = [], n = [], uv = [], c2 = [];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) Q.push(f(i / nu, j / nv));
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
        const a = j * (nu + 1) + i, q = [Q[a], Q[a + 1], Q[a + nu + 2], Q[a + nu + 1]];
        for (const tr of i < nu / 2 ^ j & 1 ? [[0, 1, 2], [0, 2, 3]] : [[1, 2, 3], [1, 3, 0]]) {
          const A2 = tr.map((e) => new V(...q[e][0])), N = A2[1].clone().sub(A2[0]).cross(A2[2].clone().sub(A2[0]));
          if (N.lengthSq() < 1e-16) continue;
          N.normalize().add(new V(rr() - 0.5, rr() - 0.5, rr() - 0.5).multiplyScalar(0.12)).normalize();
          const id = rr();
          tr.forEach((e, h) => {
            p.push(...q[e][0]);
            n.push(N.x, N.y, N.z);
            uv.push(...[[0, 0], [1, 0], [0, 1]][h]);
            c2.push(Math.min(1, q[e][1]), id, 1);
          });
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
      g.setAttribute("normal", new T.Float32BufferAttribute(n, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setAttribute("color", new T.Float32BufferAttribute(c2, 3));
      g.setIndex([...Array(p.length / 3).keys()]);
      return g;
    };
    const petal = (a0, r0, phi, curl, len, wd, seed) => {
      const wob = r() * 6;
      for (const s of [1, -1]) list.push(cutface(4, 4, (u, v) => {
        const k2 = (u * 2 - 1) * s, t = Math.sin(v * P / 2), w = wd * (t < 0.55 ? 0.42 + 0.58 * Math.sin(P / 2 * t / 0.55) : Math.sqrt(Math.max(0, 1 - ((t - 0.55) / 0.45) ** 2)));
        let R = r0, Y = 0;
        const n = 8;
        for (let i = 0; i < n; i++) {
          const q = (i + 0.5) / n * t, f2 = phi - curl * q * q * 1.6;
          R += Math.cos(f2) * len * t / n;
          Y += Math.sin(f2) * len * t / n;
        }
        const tipP = Math.exp(-k2 * k2 * 9) * ss(t, 0.8, 1) * 0.018, sp = k2 * w / (R * 0.72 + 0.3), lift = 0.1 * k2 * k2 * w * (1 - t) + (0.045 * Math.sin(k2 * 5 + wob) + 0.03 * Math.sin(k2 * 9 - wob)) * t * t - 0.1 * ss(Math.abs(k2), 0.45, 1) * ss(t, 0.45, 0.9) * curl + tipP, f = phi - curl * t * t * 1.6, th = s * 0.02 * (1 - k2 * k2 * 0.85) * (1 - t * 0.8);
        return [[Math.cos(a0 + sp) * (R - Math.sin(f) * th), Y + lift + Math.cos(f) * th, Math.sin(a0 + sp) * (R - Math.sin(f) * th)].map((q) => q * S), t * (0.8 + 0.2 * Math.abs(k2)) + 0.1 * Math.abs(k2) * t];
      }, r).applyMatrix4(m));
    };
    for (let i = 0; i < 3; i++) petal(i * 2.09 + 0.9, 0.045, 1.75, -0.12, 0.6, 0.17);
    for (let i = 0; i < 3; i++) petal(i * 2.09 + 0.4, 0.1, 1.95, -0.3, 0.62, 0.3);
    for (let i = 0; i < 3; i++) petal(i * 2.09 + 1.3, 0.16, 1.7, -0.05, 0.7, 0.38);
    for (let i = 0; i < 4; i++) petal(i * P / 2 + 1, 0.21, 1.48, 0.22, 0.76, 0.45);
    for (let i = 0; i < 5; i++) petal(i * 2 * P / 5 + 0.3, 0.26, 1.2, 0.42, 0.84, 0.52);
    for (let i = 0; i < 5; i++) petal(i * 2 * P / 5 + 0.95, 0.28, 0.86, 0.58, 0.96, 0.58);
    for (let i = 0; i < 7; i++) petal(i * 2 * P / 7 + 0.5, 0.28, 0.44, 0.5, 1.08, 0.52);
    list.push(cutface(9, 4, (u, v) => {
      const a = -u * 2 * P, q = Math.sin(v * P / 2) * 0.34;
      return [[Math.cos(a) * q * S, (0.13 - 0.1 * v * v) * S, Math.sin(a) * q * S], 0.1 + 0.12 * v];
    }, r).applyMatrix4(m));
    list.reverse();
    QZ.transparent = true;
    QZ.depthWrite = true;
    put(box, list, QZ, "quartz_rose").renderOrder = 3;
    gold.push(tone(new T.CylinderGeometry(48e-4, 62e-4, 0.013, 24).translate(-0.053, FL + 65e-4, -0.048), YG, () => 0.5));
    drop(-0.05, -0.04, 0.036, 0.03, 0.75);
    const c = [[-0.048, 0.037, -0.046], [-0.031, 0.0335, -0.036], [-0.016, 0.0305, -0.03], [-3e-3, 0.029, -0.028]];
    gold.push(tube(c, 95e-5, YG, 20));
    gold.push(tone(new T.SphereGeometry(14e-4, 12, 8).translate(...c[3]), YG));
    for (const [p, dx, dz, L] of [[[-0.026, 0.0318, -0.0325], 0.3, -1, 0.015], [[-0.02, 0.0311, -0.031], 0.95, -0.7, 0.0135], [[-0.024, 0.0314, -0.032], 0.1, 0.95, 0.015]]) {
      const f = new V(dx, 0.22, dz).normalize(), sd = new V(0, 1, 0).cross(f).normalize(), nn = f.clone().cross(sd).normalize(), q = (t, k2, h) => new V(...p).addScaledVector(f, L * t).addScaledVector(sd, k2).addScaledVector(nn, h).toArray();
      gold.push(tube([q(0, 0, 0), q(0.1, 0, 0)], 6e-4, YG, 4));
      for (const s of [1, -1]) gold.push(grid(8, 16, (u, v) => {
        const k2 = (u * 2 - 1) * s, w = 4e-3 * Math.pow(Math.sin(P * Math.min(0.99, 0.06 + 0.92 * v)), 0.75);
        return [q(0.08 + v * 0.92, k2 * w, s * 35e-5 + 11e-4 * k2 * k2 - 4e-4 * v), [0, 0], YG.map((c2) => c2 * (0.75 + 0.25 * Math.abs(k2)))];
      }));
      const e = [];
      for (let i = 0; i <= 24; i++) {
        const a = i / 24 * 2 * P, v = 0.5 - 0.5 * Math.cos(a);
        e.push(q(0.08 + v * 0.92, Math.sign(Math.sin(a)) * 4e-3 * Math.pow(Math.sin(P * Math.min(0.99, 0.06 + 0.92 * v)), 0.75), 13e-4));
      }
      gold.push(tube(e, 42e-5, YG, 48, () => 1));
      for (const [t, k2, s] of [[0.3, 0, 11e-4], [0.46, 11e-4, 95e-5], [0.46, -11e-4, 95e-5], [0.62, 0, 1e-3], [0.78, 0, 8e-4]]) {
        stones.push(gem("round", q(t, k2, 9e-4), s, sd.toArray(), nn.toArray(), "dia"));
      }
    }
  }
  for (const [x, sw] of [[0.046, 0.05], [0.074, -0.07]]) {
    const zb = -D / 2 + lip, y0 = TOP + 16e-4, h = [[x, y0 - 0.02, zb + 92e-4], [x, y0 - 0.01, zb + 86e-4], [x, y0 - 2e-3, zb + 6e-3], [x, y0 + 4e-4, zb + 22e-4], [x, y0 - 18e-4, zb - 4e-4]];
    gold.push(tube(h, 52e-5, YG, 26));
    const b = [x, y0 - 0.0225, zb + 0.01], nz = [0, 0.28, 1];
    bezel(gold, stones, b, 21e-4, [1, 0, 0], nz, "dia");
    gold.push(tone(new T.TorusGeometry(11e-4, 3e-4, 8, 16).translate(x, y0 - 0.0262, zb + 0.0104), YG));
    const Mn = moon(88e-4, 15e-4), m = M4([x - 5e-4, y0 - 0.0352, zb + 0.0128], [Math.cos(sw + 0.35), Math.sin(sw + 0.35), 0], nz);
    opal.push(...Mn.body.map((g) => g.applyMatrix4(m)));
    gold.push(tube(Mn.rim.map((p) => new V(...p).applyMatrix4(m)), 62e-5, YG, 150, () => 1, true));
    drop(x, zb + 0.016, 0.013, 0.01, 0.55);
  }
  {
    const pts = [[-0.096, 0.0205, 0.03], [-0.089, 0.0205, 0.014], [-0.072, 0.0205, 75e-4], [-0.052, 0.0207, 0.01], [-0.034, 0.0212, 0.0165], [-0.0205, 0.0208, 0.033], [-0.0125, 0.0212, 0.053], [-65e-4, 0.027, 0.071], [-25e-4, 0.05, 0.0765], [-8e-4, 0.063, 0.079], [-3e-4, 0.0645, 0.085], [0, 0.06, 0.0925], [2e-4, 0.048, 0.0938], [2e-4, 0.023, 0.0932]], cv = new T.CatmullRomCurve3(pts.map((p) => new V(...p)), false, "centripetal"), Lz = (cv.arcLengthDivisions = 1200, cv.updateArcLengths()), L = cv.getLength(), st = 305e-5, n = Math.floor(L * 0.83 / st);
    for (let i = 0; i < n; i++) {
      const u = i * st / L, p = cv.getPointAt(u), t = cv.getTangentAt(u), a = new V(0, 1, 0).cross(t).normalize(), b = t.clone().cross(a), q = i % 2 ? a : b, g = tone(new T.TorusGeometry(125e-5, 34e-5, 6, 14).scale(1.42, 1, 1), YG);
      g.applyMatrix4(new T.Matrix4().makeBasis(t, q, t.clone().cross(q)).setPosition(p));
      gold.push(g);
    }
    const charm = (u, r, kind) => {
      const p = cv.getPointAt(u), y = p.clone().add(new V(0, 14e-4, 0)).toArray(), nn = [-0.05, 1, 0.25];
      if (kind === "sap") {
        gold.push(star(M4(y, [1, 0, 0.4], nn), r * 1.75, YG, 0.13));
        bezel(gold, stones, [y[0], y[1] + 15e-4, y[2]], r * 0.62, [1, 0, 0.4], nn, "sap");
      } else bezel(gold, stones, y, r, [1, 0, 0.3], nn, "dia");
    };
    charm(0.045, 15e-4, "d");
    charm(0.1, 17e-4, "d");
    charm(0.165, 15e-4, "d");
    charm(0.26, 56e-4, "sap");
    charm(0.335, 2e-3, "d");
    charm(0.395, 17e-4, "d");
    charm(0.475, 5e-3, "sap");
    const zf = D / 2 + 7e-3, hang = (y, r, rot) => {
      const m = M4([2e-4, y, zf], [Math.sin(rot), Math.cos(rot), 0], [0, 0.02, 1]);
      gold.push(star(m, r, YG, 0.15));
      bezel(gold, stones, [2e-4, y, zf + r * 0.145], r * 0.24, [1, 0, 0], [0, 0.02, 1], "sap");
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * 2 * P + rot, q = i % 2 ? 0.4 : 0.47;
        stones.push(gem("round", [Math.sin(a) * r * q, y + Math.cos(a) * r * q, zf + r * (i % 2 ? 0.055 : 0.08)], r * 0.062, [1, 0, 0], [0, 0, 1], "dia"));
      }
    };
    hang(0.0478, 0.0128, 0);
    gold.push(tone(new T.TorusGeometry(13e-4, 36e-5, 8, 16).scale(1, 1.35, 1).translate(2e-4, 0.0338, zf), YG));
    hang(0.0214, 0.0112, 0.05);
    drop(-0.055, 0.03, 0.045, 0.026, 0.35);
  }
  {
    const x = 0.067, z = DIV + 6e-3 + 0.0205 * 1.5, y = FL + 0.0145, Rr = 94e-4, yawR = 0.1, m = new T.Matrix4().makeRotationFromEuler(new T.Euler(-0.16, yawR, 0)).setPosition(x, y, z);
    const band = grid(72, 14, (u, v) => {
      const a = u * 2 * P, b = v * 2 * P, k2 = ss(Math.sin(a), 0.15, 1), w = mix(125e-5, 21e-4, k2), t = mix(68e-5, 1e-3, k2), R = Rr + Math.cos(b) * t;
      return [[Math.cos(a) * R, Math.sin(a) * R, Math.sin(b) * w], [0, 0], YG];
    }, true);
    gold.push(band.applyMatrix4(m));
    const loc = (p) => new V(...p).applyMatrix4(m).toArray(), dir = (p) => new V(...p).transformDirection(m).toArray(), gy = Rr + 42e-4, s = 49e-4;
    stones.push(gem("emerald", loc([0, gy, 0]), s, dir([1, 0, 0]), dir(up), "em"));
    const fr = (k2, yy, rr) => {
      const a = s * k2, b = s * 1.22 * k2, q = s * 0.3, c = [[a - q, -b], [a, -b + q], [a, b - q], [a - q, b], [-a + q, b], [-a, b - q], [-a, -b + q], [-a + q, -b]].map(([X, Z]) => loc([X, yy, Z]));
      for (let i = 0; i < 8; i++) gold.push(tube([c[i], c[(i + 1) % 8]], rr, YG, 2));
    };
    fr(1.03, gy - 9e-4, 5e-4);
    fr(0.74, gy - 32e-4, 55e-5);
    for (const i of [-1, 1]) for (const j of [-1, 1]) gold.push(tube([loc([i * s * 0.62, gy - 36e-4, j * s * 0.8]), loc([i * s * 0.94, gy - 8e-4, j * s * 1.12]), loc([i * s * 0.86, gy + 13e-4, j * s * 1.04])], 58e-5, YG, 8), tone(new T.SphereGeometry(78e-5, 10, 8).translate(...loc([i * s * 0.85, gy + 135e-5, j * s * 1.02])), YG));
    for (const i of [-1, 1]) for (const [q, w, r] of [[66e-4, 0, 15e-4], [83e-4, 11e-4, 105e-5], [83e-4, -11e-4, 105e-5]]) {
      const a = Math.asin(Math.min(1, q / (Rr + 16e-4))), n = [i * Math.sin(a), Math.cos(a), 0], p = [i * q, Math.sqrt(Math.max(0, (Rr + 16e-4) ** 2 - q * q)) + 4e-4, w];
      bezel(gold, stones, loc(p), r, dir([0, 0, 1]), dir(n), "dia", 3);
    }
  }
  const lid = new T.Group(), HY = H1 + 22e-4;
  lid.position.set(0, HY, -D / 2);
  root.add(lid);
  const shift = (g) => g.translate(0, 0, D / 2), LG = [], LS = [], TH = 88e-4, dome = (x, z) => 0.01 * Math.max(0, 1 - (x / A) ** 2 * 0.9 - ((z - 4e-3) / (D / 2)) ** 2 * 0.9);
  put(lid, facing(shift(plate(3e-3, (x, z, q) => TH - 14e-4 + dome(x, z) * 1, (x, z) => [x, z + D / 2 - 4e-3])), () => [0, 1, 0]), EN, "lid_out");
  put(lid, facing(shift(plate(3e-3, () => 1e-3, (x, z) => [x, z + D / 2 - 0.02], 10)), () => [0, -1, 0]), EN, "lid_in");
  LG.push(shift(mould([[-4e-3, 8e-4, 0.5], [-32e-4, -4e-4, 0.8], [-6e-4, -6e-4, 0.95], [22e-4, -2e-4, 0.9], [34e-4, 12e-4, 1], [3e-3, 26e-4, 0.7], [18e-4, 32e-4, 0.45], [2e-3, 44e-4, 0.75], [34e-4, 56e-4, 1], [32e-4, 76e-4, 1.05], [14e-4, 88e-4, 1], [-1e-3, 88e-4, 0.85], [-3e-3, 78e-4, 0.6], [-42e-4, 68e-4, 0.4]], BR)));
  const MZ = 0.0215, MA = 0.0915, MB = 0.09, arch = (t, k2 = 0) => {
    const a = t * P, c = Math.cos(a), s = Math.sin(a), n = 2.25;
    return [Math.sign(c) * (MA + k2) * Math.pow(Math.abs(c), 2 / n), MZ + (MB + k2) * Math.pow(s, 2 / n)];
  };
  const face = [];
  {
    const c = [];
    for (let i = 0; i <= 90; i++) c.push(arch(i / 90));
    const s = new T.Shape(c.map((q) => new T.Vector2(q[0], q[1])));
    const g = new T.ShapeGeometry(s);
    g.rotateX(P / 2);
    g.translate(0, -4e-4, 0);
    tone(g);
    face.push(g);
    const e = [];
    for (let i = 0; i <= 60; i++) {
      const [x, z] = arch(i / 60, 14e-4);
      e.push([x, -8e-4, z]);
    }
    for (let i = 1; i < 24; i++) e.push([mix(-MA - 14e-4, MA + 14e-4, i / 24), -8e-4, MZ - 14e-4]);
    LG.push(tube(e, 17e-4, BR, 260, () => 1, true));
    const e2 = e.map(([x, y, z]) => {
      const dx = x, dz = z - (MZ + 0.04), l = Math.hypot(dx, dz);
      return [x + dx / l * 3e-3, -3e-4, z + dz / l * 3e-3];
    });
    LG.push(tube(e2, 75e-5, BR, 260, () => 0.9, true));
  }
  {
    const m = new T.ShaderMaterial({
      side: T.DoubleSide,
      vertexShader: "varying vec3 w,o;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",
      fragmentShader: SEEN + `varying vec3 w,o;void main(){float ed=smoothstep(.0,.006,min(${MA.toFixed(4)}-abs(o.x),o.z-${MZ.toFixed(4)}));vec3 c=mix(vec3(.045,.038,.033),seen(w).rgb*vec3(.96,.94,.91)+vec3(.006,.005,.005),on);gl_FragColor=vec4(c*mix(.62,1.,ed),1.);
      #include <colorspace_fragment>
    }`
    });
    put(lid, face, m, "lid_mirror");
    Object.assign(m.uniforms, mirror(lid.getObjectByName("lid_mirror"), { lift: 25e-4 }));
  }
  const sky = (s, yy, list, mz, mr) => {
    const Mn = moon(mr, 12e-4), m = M4([-1e-3, yy(0, mz), mz], [Math.cos(0.52), 0, s * Math.sin(0.52) * -1], [0, s, 0]);
    opalL.push(...Mn.body.map((g) => g.applyMatrix4(m)));
    LG.push(tube(Mn.rim.map((p) => new V(...p).applyMatrix4(m)), 62e-5, YG, 150, () => 1, true));
    for (const [x, z, r] of list) {
      const p = [x, yy(x, z) + s * 2e-4, z];
      LG.push(star(M4(p, [0, 0, 1], [0, s, 0]), r, YG, 0.16, 0.42, 0.1));
      if (r > 3e-3) LS.push(gem("round", [x, p[1] + s * r * 0.14, z], r * 0.27, [1, 0, 0], [0, s, 0], "dia"));
    }
  };
  const opalL = [];
  const ring = [[-0.036, 0.1455, 62e-4], [0.036, 0.1465, 62e-4], [-0.066, 0.127, 6e-3], [0.0665, 0.129, 58e-4], [-0.0905, 0.101, 6e-3], [0.09, 0.108, 45e-4], [-0.1075, 0.083, 36e-4], [0.1068, 0.088, 42e-4], [-0.108, 0.06, 46e-4], [0.1085, 0.065, 4e-3], [-0.1062, 0.0385, 36e-4], [0.107, 0.042, 32e-4], [-0.05, 0.14, 2e-3], [0.051, 0.1385, 2e-3], [-0.079, 0.1135, 18e-4], [0.079, 0.119, 2e-3], [0.0225, 0.15, 18e-4], [-0.101, 0.0225, 22e-4], [0.1, 0.024, 24e-4], [-0.056, 0.0105, 16e-4], [0.031, 0.01, 16e-4], [0.072, 0.0108, 16e-4], [-0.015, 0.0104, 14e-4]];
  sky(-1, () => 6e-4, ring, 0.1425, 0.015);
  const topY = (x, z) => TH - 14e-4 + dome(x, z - D / 2) + 2e-4;
  sky(1, topY, [[-0.05, 0.128, 75e-4], [0.054, 0.118, 68e-4], [-0.078, 0.08, 6e-3], [0.082, 0.07, 52e-4], [-0.046, 0.046, 48e-4], [0.044, 0.04, 58e-4], [-0.02, 0.14, 36e-4], [0.026, 0.146, 34e-4], [0.07, 0.098, 3e-3], [-0.068, 0.104, 28e-4], [-0.088, 0.044, 3e-3], [0.012, 0.028, 3e-3], [-0.018, 0.022, 22e-4], [0.09, 0.034, 24e-4]], 0.088, 0.0265);
  put(lid, opalL, OP, "lid_moon");
  gems(lid, LS, "lid_diamonds");
  for (const [a, b] of [[-0.08, -0.029], [-0.027, 0.027], [0.029, 0.08]]) {
    const g = tone(new T.CylinderGeometry(31e-4, 31e-4, b - a, 20).rotateZ(P / 2).translate((a + b) / 2, -4e-4, -6e-4), BR);
    LG.push(g);
    for (const e of [a, b]) LG.push(tone(new T.TorusGeometry(31e-4, 35e-5, 8, 20).rotateY(P / 2).translate(e, -4e-4, -6e-4), BR, () => 0.7));
  }
  put(lid, LG, Gd, "lid_brass");
  put(box, gold, Gd, "casket_gold");
  put(box, opal, OP, "earrings_opal");
  gems(box, stones, "casket_gems");
  {
    const o = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 q;void main(){vec2 p=abs(q)*vec2(.152,.118),d=max(p-vec2(.098,.062),0.);float e=length(d);gl_FragColor=vec4(.016,.0045,.0018,.97*pow(1.-smoothstep(.0,.052,e),1.6));\n#include <colorspace_fragment>\n}" }));
    o.raycast = () => {
    };
    o.name = "casket_shade";
    o.rotation.x = -P / 2;
    o.position.y = 32e-4;
    o.scale.set(0.152, 0.118, 1);
    o.renderOrder = 1;
    root.add(o);
  }
  scene.add(root);
  root.updateMatrixWorld(true);
  let k = 0, open = false, song = null;
  const pos = new V(), b3 = new T.Box3(), mir = lid.getObjectByName("lid_mirror");
  const pose = (q) => {
    k = q;
    const e = q * q * (3 - 2 * q);
    lid.rotation.x = -OPEN * e;
    box.getObjectByName("casket_velvet").visible = box.getObjectByName("casket_gold").visible = box.getObjectByName("casket_gems").visible = box.getObjectByName("quartz_rose").visible = box.getObjectByName("earrings_opal").visible = true;
    mir.visible = q > 0.02;
  };
  pose(1);
  root.updateMatrixWorld(true);
  pose(0);
  const hush = (S, t) => {
    if (!song) return;
    const { g } = song, n = S.ctx.currentTime;
    g.gain.cancelScheduledValues(n);
    g.gain.setValueAtTime(g.gain.value, n);
    g.gain.linearRampToValueAtTime(0, n + t);
    song.s.stop(n + t + 0.05);
    song = null;
  };
  return globalThis.__casket = {
    root,
    get open() {
      return open;
    },
    pose,
    set(on, S) {
      if (on === open) return;
      open = on;
      S?.play(on ? "gift_open" : "light_switch", on ? 0.22 : 0.3);
      if (S?.ctx && S.buf?.box_tune) {
        if (on) {
          const s = S.ctx.createBufferSource(), g = S.ctx.createGain(), n = S.ctx.currentTime;
          s.buffer = S.buf.box_tune;
          g.gain.setValueAtTime(0, n);
          g.gain.linearRampToValueAtTime(0.26, n + 0.9);
          g.gain.setValueAtTime(0.26, n + 21);
          g.gain.linearRampToValueAtTime(0, n + 24);
          s.connect(g).connect(S.master);
          s.start();
          s.stop(n + 24.1);
          song = { s, g };
          s.onended = () => {
            if (song?.s === s) song = null;
          };
        } else hush(S, 0.6);
      }
    },
    pick(px, py, cam, found, near) {
      root.getWorldPosition(pos);
      pos.y += open ? 0.1 : 0.04;
      const far = pos.distanceTo(cam.position);
      if (far > 3.2 || found && found.kind !== "floor" && near < far - 0.4) return null;
      b3.setFromObject(root.children[0]);
      if (open) b3.expandByPoint(new V(pos.x, AT[1] + 0.22, pos.z - 0.08));
      let a = 1e9, b = -1e9, c = 1e9, e = -1e9;
      for (let i = 0; i < 8; i++) {
        pos.set(i & 1 ? b3.max.x : b3.min.x, i & 2 ? b3.max.y : b3.min.y, i & 4 ? b3.max.z : b3.min.z).project(cam);
        if (Math.abs(pos.z) > 1) return null;
        const x = (pos.x + 1) * innerWidth / 2, y = (1 - pos.y) * innerHeight / 2;
        a = Math.min(a, x);
        b = Math.max(b, x);
        c = Math.min(c, y);
        e = Math.max(e, y);
      }
      const q = Math.max(Math.abs(px - (a + b) / 2) / Math.max((b - a) / 2, 20), Math.abs(py - (c + e) / 2) / Math.max((e - c) / 2, 18));
      return q < 1 ? { kind: "casket" } : null;
    },
    update(dt, cam) {
      const w = open ? 1 : 0;
      if (k !== w) {
        let q = k + Math.sign(w - k) * Math.min(Math.abs(w - k), dt / (open ? 1.5 : 1.15));
        pose(Math.abs(w - q) < 1e-3 ? w : q);
      }
      if (open && cam && cam.position.distanceTo(root.position) < 1.9) tw.value += dt;
    }
  };
}
export function clearCasket(m, DX = 0) {
  const g = m.geometry, p = g.attributes.position, ix = g.index, v = new V(), F = new Uint8Array(p.count), K = [], c = Math.cos(YAW), s = Math.sin(YAW);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
    const x = v.x - AT[0] - DX, z = v.z - AT[2], a = x * c - z * s, b = x * s + z * c;
    if (Math.abs(a) < 0.136 && Math.abs(b) < 0.106 && v.y > 0.735 && v.y < 0.9) F[i] = v.y > 0.74 ? 2 : 1;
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

import * as T from "three";
import { room } from "./framewall.js?v=pub1224d";
const LIT = `
uniform float roomL;
vec3 soft(vec3 base,vec3 N,vec3 V,float ao,float fuzz){
  float k=dot(N,normalize(vec3(-.42,.70,-.62)))*.5+.5,b=dot(N,normalize(vec3(.75,.30,-.35)))*.5+.5,up=N.y*.5+.5;
  vec3 L=vec3(.288,.236,.200)+vec3(.325,.280,.228)*k*k+vec3(.056,.045,.038)*b*b+vec3(.034,.029,.021)*up;
  L*=mix(vec3(.60,.50,.47),vec3(1.),smoothstep(.0,.72,ao));
  float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
  return (base*L+sqrt(base)*vec3(.066,.052,.040)*rim*fuzz)*mix(.10,1.,roomL);
}`;
export function bunny(model) {
  const phone = matchMedia("(pointer:coarse)").matches, U = { roomL: room };
  let body;
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.raycast = () => {
    };
    if (/body/.test(o.name)) body = o;
    const eye = /eyes/.test(o.name);
    o.material = new T.ShaderMaterial({
      uniforms: U,
      vertexColors: true,
      side: eye ? T.FrontSide : T.DoubleSide,
      vertexShader: `varying vec3 vN,vV,vC,vP;varying vec2 vG;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=cameraPosition-w.xyz;vP=position;vC=color.rgb;vG=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: LIT + `varying vec3 vN,vV,vC,vP;varying vec2 vG;void main(){vec3 N=normalize(vN),V=normalize(vV);if(!gl_FrontFacing)N=-N;float ao=vG.x;vec3 c;
      ${eye ? `float d=max(dot(N,V),0.);c=mix(vec3(.030,.018,.014),vec3(.004),smoothstep(.2,.85,d));vec3 R=reflect(-V,N);
        c+=vec3(1.,.93,.82)*smoothstep(.945,.975,dot(R,normalize(vec3(-.45,.68,-.58))))*.95+vec3(.8,.62,.5)*smoothstep(.93,.99,dot(R,normalize(vec3(.62,-.10,-.70))))*.16+vec3(.5,.36,.28)*pow(1.-d,3.)*.35;c*=mix(.45,1.,roomL);` : `c=soft(vC,N,V,ao,.5);vec3 H=normalize(V+normalize(vec3(-.42,.70,-.62)));float s=dot(N,H);c+=vec3(1.,.86,.78)*vG.y*(pow(max(s,0.),22.)*.20+pow(max(s,0.),5.)*.055)*mix(.3,1.,roomL);`}
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`
    });
  });
  if (body) coat(body, U, { want: phone ? 66e3 : 92e3, long: 0.036, wide: phone ? 82e-5 : 58e-5 });
  return model;
}
function coat(body, U, { want, long, wide, look, k = 1 }) {
  const g = body.geometry, I = g.index, P = g.attributes.position, N = g.attributes.normal, C = look || g.attributes.color, G = g.attributes.uv, a = new T.Vector3(), b = a.clone(), c = a.clone(), u = a.clone(), w = a.clone(), n = [0, 0, 0].map(() => a.clone());
  let seed = 4711;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, WANT = want, phone = matchMedia("(pointer:coarse)").matches;
  let sum = 0;
  const area = new Float32Array(I.count / 3);
  for (let t = 0; t < area.length; t++) {
    const [x, y, z] = [0, 1, 2].map((k2) => I.getX(t * 3 + k2));
    a.fromBufferAttribute(P, x);
    b.fromBufferAttribute(P, y).sub(a);
    c.fromBufferAttribute(P, z).sub(a);
    const L = (C.getW(x) + C.getW(y) + C.getW(z)) / 3;
    area[t] = L < 0.06 ? 0 : b.cross(c).length() * (1 + 0.9 * (1 - L));
    sum += area[t];
  }
  const root = [], axis = [], dye = [], more = [];
  for (let t = 0; t < area.length; t++) {
    const m = Math.floor(area[t] / sum * WANT + rnd());
    if (!m) continue;
    const v = [0, 1, 2].map((k2) => I.getX(t * 3 + k2));
    a.fromBufferAttribute(P, v[0]);
    u.fromBufferAttribute(P, v[1]).sub(a);
    w.fromBufferAttribute(P, v[2]).sub(a);
    v.forEach((q2, k2) => n[k2].fromBufferAttribute(N, q2));
    for (let h = 0; h < m; h++) {
      let s = rnd(), q2 = rnd();
      if (s + q2 > 1) {
        s = 1 - s;
        q2 = 1 - q2;
      }
      const r = 1 - s - q2, mixv = (f2) => f2(v[0]) * r + f2(v[1]) * s + f2(v[2]) * q2;
      root.push(a.x + u.x * s + w.x * q2, a.y + u.y * s + w.y * q2, a.z + u.z * s + w.z * q2);
      c.set(0, 0, 0).addScaledVector(n[0], r).addScaledVector(n[1], s).addScaledVector(n[2], q2).normalize();
      axis.push(c.x, c.y, c.z);
      dye.push(mixv((i) => C.getX(i)), mixv((i) => C.getY(i)), mixv((i) => C.getZ(i)), mixv((i) => C.getW(i)));
      more.push(rnd(), rnd(), rnd(), look ? 1 : mixv((i) => G.getX(i)));
    }
  }
  const f = new T.InstancedBufferGeometry(), q = (k2, v, s) => f.setAttribute(k2, new T.InstancedBufferAttribute(new Float32Array(v), s));
  f.setAttribute("position", new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -0.8, 0.5, 0, 0.8, 0.5, 0, 0, 1, 0], 3));
  f.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  q("root", root, 3);
  q("axis", axis, 3);
  q("dye", dye, 4);
  q("more", more, 4);
  f.instanceCount = root.length / 3;
  g.computeBoundingSphere();
  f.boundingSphere = g.boundingSphere.clone();
  f.boundingSphere.radius += 0.05;
  const fur = new T.Mesh(f, new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: U,
    vertexShader: LIT + `attribute vec3 root,axis;attribute vec4 dye,more;varying vec3 vC;
    void main(){float t=position.y;vec3 R=root*${(15 * k).toFixed(1)};vec3 whirl=sin(R.yzx+sin(R.zxy*1.4)+2.*sin(.45*R))+.45*sin(2.7*R+R.zxy);
      float len=${long.toFixed(5)}*dye.a*(.62+.55*more.x+.10*whirl.x);vec3 lean=whirl*.34+vec3(.05,-.62,0.)+(more.xyz-.5)*1.15;lean-=axis*dot(lean,axis);
      vec3 p=root-axis*${(15e-4 / k).toFixed(6)}+len*(axis*(t*(1.-.20*t))+lean*(.30*t+.42*t*t));
      vec3 fw=normalize(mat3(modelMatrix)*(axis+lean*.7));vec4 W=modelMatrix*vec4(p,1.);vec3 V=normalize(cameraPosition-W.xyz),S=normalize(cross(V,fw));
      float d=distance(cameraPosition,W.xyz);W.xyz+=S*position.x*max(${wide.toFixed(6)}*(.75+.5*more.y),d*${phone ? ".00042" : ".00030"})*(1.-.45*t);gl_Position=projectionMatrix*viewMatrix*W;
      vec3 Nf=normalize(mat3(modelMatrix)*normalize(axis+lean*.24+whirl*.035));vC=soft(dye.rgb,Nf,V,more.w,1.)*(.80+.27*t)*(.93+.14*more.z);}`,
    fragmentShader: `varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);
      #include <colorspace_fragment>
    }`
  }));
  fur.name = "bunny_fur";
  fur.raycast = () => {
  };
  body.add(fur);
}
const WASH = `vec3 wash(vec3 c,float y,float x){float m=max(c.r,max(c.g,c.b)),n=min(c.r,min(c.g,c.b)),s=(m-n)/max(m,.001),l=dot(c,vec3(.35,.5,.15));float pink=smoothstep(.19,.27,(c.r-c.g)/max(m,.001))*smoothstep(-.17,-.10,(c.b-c.g)/max(m,.001))*max(smoothstep(.150,.158,y),smoothstep(.080,.088,abs(x))),brown=smoothstep(.30,.48,s)*(1.-pink)*smoothstep(.150,.158,y)*smoothstep(.200,.190,y),eye=smoothstep(.10,.03,l)*(1.-smoothstep(.45,.6,s));
  vec3 cream=vec3(.965,.88,.79)*(.90+.12*smoothstep(.2,.8,l)),rose=vec3(.93,.52,.52)*(.72+.75*min(l/.32,1.)*.5);return mix(mix(mix(cream,rose,brown),vec3(.94,.50,.52)*(.70+.42*smoothstep(.1,.7,l)),pink),c*.5,eye);}`;
export function napBunny(o) {
  const U = { roomL: room }, EYES = [[0.0285, 0.2365, 7e-3], [-0.0225, 0.2385, 72e-4]];
  let body;
  o.traverse((x2) => {
    if (x2.isMesh) {
      x2.raycast = () => {
      };
      body = x2;
    }
  });
  if (!body) return;
  const map = body.material.map, g = body.geometry, P = g.attributes.position, uv = g.attributes.uv;
  body.material = new T.ShaderMaterial({
    uniforms: { ...U, map: { value: map } },
    vertexShader: `varying vec3 vN,vV;varying vec2 q;varying vec2 h;void main(){h=position.yx;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=cameraPosition-w.xyz;q=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: LIT + WASH + `uniform sampler2D map;varying vec3 vN,vV;varying vec2 q;varying vec2 h;void main(){gl_FragColor=vec4(soft(wash(texture2D(map,q).rgb,h.x,h.y),normalize(vN),normalize(vV),1.,.5),1.);
      #include <colorspace_fragment>
    }`
  });
  const k = 512, cv = document.createElement("canvas");
  cv.width = cv.height = k;
  const x = cv.getContext("2d", { willReadFrequently: true });
  x.drawImage(map.image, 0, 0, k, k);
  const d = x.getImageData(0, 0, k, k).data, L = new Float32Array(P.count);
  for (let i = 0; i < P.count; i++) {
    const a = Math.min(k - 1, Math.max(0, Math.floor(uv.getX(i) * k))), b = Math.min(k - 1, Math.max(0, Math.floor((map.flipY ? 1 - uv.getY(i) : uv.getY(i)) * k))), j = (b * k + a) * 4, m = Math.max(d[j], d[j + 1], d[j + 2]), n = Math.min(d[j], d[j + 1], d[j + 2]);
    const y = P.getY(i);
    L[i] = m > 170 && (m - n) / m < 0.22 || m > 70 && d[j + 2] < d[j + 1] - 6 && (y < 0.15 || y > 0.2) ? 1 : 0;
    if ((d[j] - d[j + 1]) / m > 0.105 && (d[j + 2] - d[j + 1]) / m > -0.07 && (y > 0.154 || Math.abs(P.getX(i)) > 0.084)) L[i] = 0;
    for (const e of EYES) if (Math.hypot(P.getX(i) - e[0], y - e[1], P.getZ(i) - e[2]) < 95e-4) L[i] = 0;
  }
  coat(body, U, { want: matchMedia("(pointer:coarse)").matches ? 9e3 : 18e3, long: 66e-4, wide: 16e-5, k: 3.6, look: { getX: () => 0.94, getY: () => 0.855, getZ: () => 0.765, getW: (i) => L[i] } });
  const em = new T.ShaderMaterial({ uniforms: U, vertexShader: "varying vec3 vN,vV;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vV=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: `uniform float roomL;varying vec3 vN,vV;void main(){vec3 N=normalize(vN),V=normalize(vV),R=reflect(-V,N);float d=max(dot(N,V),0.);vec3 c=mix(vec3(.05,.03,.024),vec3(.005),smoothstep(.2,.85,d))+vec3(1.,.93,.82)*smoothstep(.90,.96,dot(R,normalize(vec3(-.35,.86,.30))))*.9;gl_FragColor=vec4(c*mix(.45,1.,roomL),1.);
      #include <colorspace_fragment>
    }` });
  for (const e of EYES) {
    const b = new T.Mesh(new T.SphereGeometry(58e-4, 20, 14), em);
    b.position.set(...e);
    b.name = "nap_eye";
    b.raycast = () => {
    };
    body.add(b);
  }
}

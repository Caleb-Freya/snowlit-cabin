import { doorPine } from "./doorpine.js?v=pub1224d";
import * as T from "three";
import { room } from "./framewall.js?v=pub1224d";
const DIR = "./winter/cozy/", small = matchMedia("(pointer:coarse)").matches, V = T.Vector3;
const SETS = {
  
  logs: [0.3878, 0.0548, 0.8997],
  rest: [0.6372, 0.1703, 8.7638],
  slip: [0.7468, 0.1425, 1e-4],
  fur: [0.9823, 0.1702, 1e-4],
  table: [0.8889, 0.2581, 1e-4],
  window: [0.9244, 0.5648, 12.8307]
};
const UP = { logs: 0.0115, rest: 0.0115, glass: 0.0115, window: 0.0115 }, GAIN = { logs: 1.35, rest: 1.5, table: 1.5 };
const SHADE = { corner: 0.3847, window: 0.0871 };
const lamp = { value: 1 }, candle = { value: 1 }, loader = new T.TextureLoader(), env = { value: null };
const tex = (n, srgb) => loader.loadAsync(DIR + n + (small ? "_s" : "") + ".webp").then((t) => {
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
  t.flipY = false;
  t.anisotropy = 8;
  return t;
});
const LIT = `uniform sampler2D mapA,mapL,mapM;uniform vec3 S;uniform float roomL,own,gain;
  const vec3 LM=vec3(.2126,.7152,.0722);
  vec3 irr(vec2 u){float k=clamp((roomL-.4)/.6,0.,1.);vec3 a=texture2D(mapL,u).rgb,m=texture2D(mapM,u).rgb;a*=a*S.x;m*=m;
    vec3 h=vec3(1.,mix(.40,.95,m.g),m.g);h/=dot(h,LM);vec3 w=vec3(1.,.50,.17);w/=dot(w,LM);return (mix(h*m.r*S.y,a,k)+w*m.b*S.z*own)*gain;}`;
const uni = (q, s, own) => ({ mapA: { value: q[0] }, mapL: { value: q[1] }, mapM: { value: q[2] }, S: { value: new V(s[0], s[1], s[2]) }, roomL: room, own, gain: { value: s[3] || 1 }, env });
function lit(q, s, own) {
  return new T.ShaderMaterial({
    uniforms: uni(q, s, own),
    vertexColors: true,
    side: T.DoubleSide,
    vertexShader: `varying vec3 wP,wN,pbr;varying vec2 u0;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;wN=mat3(modelMatrix)*normal;pbr=color.rgb;u0=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: LIT + `uniform sampler2D env;varying vec3 wP,wN,pbr;varying vec2 u0;
      vec3 E(vec3 d,float l){vec2 q=vec2(atan(-d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5);vec3 c=textureLod(env,q,l).rgb;return c*c*8.;}
      void main(){vec3 b=texture2D(mapA,u0).rgb/.8,I=irr(u0),N=normalize(wN),Vw=normalize(cameraPosition-wP);if(!gl_FrontFacing)N=-N;
        float nv=clamp(dot(N,Vw),0.,1.),mt=pbr.b,rough=pbr.g;vec3 F0=mix(vec3(.04),clamp(b*2.2,0.,1.),mt),F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
        float seen=clamp(dot(I,LM)*3.,.05,1.);vec3 sp=E(reflect(-Vw,N),1.+rough*6.)*F*pbr.r*seen*mix(.35,1.,clamp((roomL-.4)/.6,0.,1.));
        gl_FragColor=vec4(b*I*(1.-.45*mt)+sp,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
}
function fur(mesh, q, s, own) {
  const g = mesh.geometry, P = g.attributes.position, Nn = g.attributes.normal, U = g.attributes.uv, C = g.attributes.color, I = g.index, n = I.count / 3, sum = new Float32Array(n), a = new V(), b = new V(), c = new V();
  let t = 0;
  for (let i = 0; i < n; i++) {
    a.fromBufferAttribute(P, I.getX(i * 3));
    b.fromBufferAttribute(P, I.getX(i * 3 + 1));
    c.fromBufferAttribute(P, I.getX(i * 3 + 2));
    t += b.sub(a).cross(c.sub(a)).length();
    sum[i] = t;
  }
  let st = 1223;
  const rnd = () => {
    st = Math.imul(st, 1664525) + 1013904223 >>> 0;
    return st / 4294967296;
  }, M = small ? 9e4 : 23e4, root = new Float32Array(M * 3), nor = new Float32Array(M * 3), uv = new Float32Array(M * 2), sd = new Float32Array(M * 4);
  for (let k = 0; k < M; k++) {
    const x = rnd() * t;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const m = lo + hi >> 1;
      sum[m] < x ? lo = m + 1 : hi = m;
    }
    let u = rnd(), v = rnd();
    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }
    const w = 1 - u - v, i = I.getX(lo * 3), j = I.getX(lo * 3 + 1), l = I.getX(lo * 3 + 2);
    for (const [A, o2, d] of [[P, root, 3], [Nn, nor, 3], [U, uv, 2]]) for (let e = 0; e < d; e++) o2[k * d + e] = A.getComponent(i, e) * w + A.getComponent(j, e) * u + A.getComponent(l, e) * v;
    sd[k * 4] = rnd();
    sd[k * 4 + 1] = rnd();
    sd[k * 4 + 2] = rnd();
    sd[k * 4 + 3] = C.getY(i) * 0.0125;
  }
  const h = new T.InstancedBufferGeometry();
  h.setAttribute("position", new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -0.7, 0.55, 0, 0.7, 0.55, 0, 0, 1, 0], 3));
  h.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  for (const [k, A, d] of [["root", root, 3], ["nor", nor, 3], ["ru", uv, 2], ["seed", sd, 4]]) h.setAttribute(k, new T.InstancedBufferAttribute(A, d));
  h.instanceCount = M;
  const o = new T.Mesh(h, new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: uni(q, s, own),
    vertexShader: LIT + `attribute vec3 root,nor;attribute vec2 ru;attribute vec4 seed;varying vec3 col;
    float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
    void main(){float t=position.y,L=seed.w*(.6+.6*seed.x);vec3 N=normalize(nor),q=root*85.;
      vec3 wv=vec3(vn(q),vn(q+17.),vn(q+41.))-.5,cl=vec3(vn(q*3.1+5.),vn(q*3.1+23.),vn(q*3.1+61.))-.5;vec3 D=normalize(N*1.05+wv*1.5+cl*1.1+vec3(0.,-.22,0.)+(seed.xyz-.5)*.75);D=normalize(D+N*max(0.,.25-dot(D,N)));
      float silk=step(root.x,-3.05);   
      vec3 lay=vec3(-.36,-.62,.85);lay-=N*dot(lay,N);lay/=max(length(lay),.25);vec3 bw=vec3(vn(root*48.+3.),vn(root*48.+29.),vn(root*48.+71.))-.5;D=mix(D,normalize(N*.62+lay*.85+bw*.95+wv*.35+(seed.xyz-.5)*.30),silk);D=normalize(D+N*max(0.,.22-dot(D,N)));
      vec3 p=root+D*L*t+(wv*.5-vec3(0.,.35,0.))*L*t*t*.55;vec4 W=modelMatrix*vec4(p,1.);vec3 Vw=normalize(cameraPosition-W.xyz);W.xyz+=normalize(cross(Vw,D))*position.x*${small ? ".00046" : ".00024"}*(.7+.6*seed.y);W.y=max(W.y,.0135);gl_Position=projectionMatrix*viewMatrix*W;
      vec3 b=texture2D(mapA,ru).rgb/.8;float rim=pow(1.-clamp(dot(Vw,N),0.,1.),2.5);col=b*irr(ru)*(mix((.64+.46*t)*(.84+.32*seed.z)*(.86+.28*vn(q*1.7)),(.78+.29*t)*(.88+.24*seed.z)*(.86+.28*vn(root*60.)),silk)+.40*rim*t);}`,
    fragmentShader: `varying vec3 col;void main(){gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  }));
  o.frustumCulled = true;
  h.boundingSphere = g.boundingSphere || (g.computeBoundingSphere(), g.boundingSphere);
  return o;
}
function catcher(map, pts, Sl, own, { top = null, alb = [0.105, 0.042, 0.018], order = 2 } = {}) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pts.flat(), 3));
  g.setAttribute("uv", new T.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  const o = new T.Mesh(g, new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.SrcAlphaFactor,
    blendEquation: T.AddEquation,
    blendSrcAlpha: T.ZeroFactor,
    blendDstAlpha: T.OneFactor,
    uniforms: { map: { value: map }, roomL: room, own, Sl: { value: Sl }, alb: { value: new V(...alb) }, hi: { value: new V(...top || alb) } },
    vertexShader: "varying vec2 u0;varying float y;void main(){u0=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `uniform sampler2D map;uniform float roomL,own,Sl;uniform vec3 alb,hi;varying vec2 u0;varying float y;void main(){vec3 m=texture2D(map,u0).rgb;vec2 e=smoothstep(vec2(0.),vec2(.10),u0)*smoothstep(vec2(0.),vec2(.10),1.-u0);float ed=${top ? "smoothstep(0.,.12,1.-u0.y)" : "e.x*e.y"};
      float k=clamp((roomL-.4)/.6,0.,1.),s=mix(m.g,m.r,k);vec3 w=vec3(1.,.50,.17)/.58;gl_FragColor=vec4(w*m.b*m.b*Sl*own*mix(alb,hi,smoothstep(.93,.97,y))*ed,mix(1.,s,ed));}`
  }));
  o.renderOrder = order;
  o.raycast = () => {
  };
  return o;
}
function flame(at, h, own, near = 0) {
  const mk = (w, hh, f, o) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, hh), new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, uniforms: { own }, vertexShader: `varying vec2 u0;void main(){u0=uv*2.-1.;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xyz-=normalize(c.xyz)*${near.toFixed(3)};c.xy+=position.xy;gl_Position=projectionMatrix*c;}`, fragmentShader: "varying vec2 u0;uniform float own;void main(){" + f + "}" }));
    m.position.set(...at);
    m.raycast = () => {
    };
    m.renderOrder = o;
    return m;
  };
  return [
    mk(h * 0.52, h, `float y=u0.y*.5+.5,w=.62*sqrt(max(0.,y))*pow(max(0.,1.-y),.62)*1.75;float x=abs(u0.x+(own-1.)*.9*y*y)/max(w,.001);float b=(1.-smoothstep(.45,1.,x))*smoothstep(0.,.06,y);vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.80,.42),1.-smoothstep(.0,.75,x));c=mix(vec3(.16,.22,.75)*.7,c,smoothstep(.04,.26,y));gl_FragColor=vec4(c*b*2.1*own,1.);`, 6),
    mk(h * (near ? 5 : 9), h * (near ? 5 : 9), `float r=length(u0);gl_FragColor=vec4(vec3(1.,.45,.13)*${near ? ".16" : ".30"}*own*exp(-r*r*7.)*(1.-smoothstep(.7,1.,r)),1.);`, 5)
  ];
}
const BULBS = [[-4.1393, 0.9284, 2.5109], [-4.1226, 0.9289, 2.4694], [-4.3178, 1.0947, 2.281], [-4.3473, 0.966, 2.336], [-4.1794, 0.947, 2.6129], [-4.0915, 0.852, 2.4137], [-4.0573, 0.8865, 2.4436], [-4.0464, 0.9261, 2.4101], [-4.3674, 0.8748, 2.4932], [-4.2395, 0.6457, 2.5201], [-4.4181, 0.7887, 2.4385], [-4.4172, 0.8432, 2.4955], [-3.9071, 0.9128, 2.57], [-4.2017, 0.9544, 2.2236], [-4.2405, 0.8897, 2.2206], [-4.1414, 0.9209, 2.746], [-4.1313, 0.7764, 2.7505], [-3.9988, 0.8929, 2.3331], [-4.4204, 0.9337, 2.4262], [-4.3353, 0.7134, 2.3942], [-4.42, 1.0134, 2.4854], [-4.1649, 0.9131, 2.5458], [-4.1714, 1.1639, 2.4888], [-4.2065, 0.8226, 2.2565], [-4.2239, 0.9125, 2.2549], [-4.2052, 0.9782, 2.2546], [-4.333, 0.9526, 2.6784], [-4.2962, 0.859, 2.6317]];
function bulbs(own) {
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(BULBS.flat(), 3));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, uniforms: { own, H: { value: 800 } }, vertexShader: "uniform float H;void main(){vec4 c=modelViewMatrix*vec4(position,1.);c.xyz-=normalize(c.xyz)*.012;gl_Position=projectionMatrix*c;gl_PointSize=.062*H*.5*projectionMatrix[1][1]/gl_Position.w;}", fragmentShader: "uniform float own;void main(){float r=length(gl_PointCoord*2.-1.);vec3 c=vec3(1.,.52,.19)*.34*exp(-r*r*6.)+vec3(1.,.80,.50)*2.2*(1.-smoothstep(.06,.12,r));gl_FragColor=vec4(c*own*(1.-smoothstep(.8,1.,r)),1.);}" });
  const o = new T.Points(g, m), z = new T.Vector2();
  o.name = "cozy_bulbs";
  o.position.y = 0.0115;
  o.renderOrder = 6;
  o.raycast = () => {
  };
  o.onBeforeRender = (R) => {
    const t = R.getRenderTarget();
    m.uniforms.H.value = t ? t.height : R.getDrawingBufferSize(z).y;
    m.uniformsNeedUpdate = true;
  };
  return o;
}
function tidy(scene) {
  const al = scene.getObjectByName("Album · Noël"), ch = scene.getObjectByName("Hall china"), hp = scene.getObjectByName("hall_pieces"), lv = hp?.getObjectByName("holly_leaves");
  if (!al || !ch || !lv) return false;
  const go = (o, dx) => {
    o.position.x += dx;
    o.updateMatrix();
  }, A = -0.19, F = -0.155;
  go(al, A);
  go(ch, F);
  for (const n of ["holly_leaves", "stems", "berries", "berry_caps", "fir", "hellebore", "stamens"]) {
    const o = hp.getObjectByName(n);
    if (o) go(o, F);
  }
  const br = ch.parent.getObjectByName("Hall brass");
  if (br) {
    const P = br.geometry.attributes.position;
    for (let i = 0; i < P.count; i++) if (Math.hypot(P.getX(i) + 0.405, P.getZ(i) + 4.302) < 0.115 && P.getY(i) > 0.88 && P.getY(i) < 1.13) P.setX(i, P.getX(i) + F);
    P.needsUpdate = true;
  }
  for (const o of ch.parent.children) if (o.geometry?.type === "PlaneGeometry" && o.position.z < -4.2) {
    const { x, y } = o.position;
    if (Math.abs(x + 0.785) < 0.03 && Math.abs(y - 0.888) < 0.01) go(o, A);
    else if (x > -0.48 && x < -0.3 && y > 0.85 && y < 1.5) go(o, F);
  }
  return true;
}
function doorStop(scene) {
  const fr = scene.getObjectByName("Plane015_2"), dr = scene.getObjectByName("door");
  if (!fr || !dr) return false;
  for (const n of ["Plane015_3", "Plane015_4"]) {
    const o2 = scene.getObjectByName(n);
    o2?.removeFromParent();
  }
  const CX = -3.1, SY = 1.85, ray = new T.Raycaster(), ps = [], uv = [], ix = [], st = [];
  for (let i = 0; i <= 12; i++) st.push([-1, SY * i / 12, null]);
  for (let i = 1; i < 32; i++) st.push([0, 0, Math.PI * (1 - i / 32)]);
  for (let i = 12; i >= 0; i--) st.push([1, SY * i / 12, null]);
  const at = ([s, y, a], q) => a === null ? [CX + s * q, y] : [CX + Math.cos(a) * q, SY + Math.sin(a) * q];
  const low = ([s, y, a], side) => [side, a === null ? Math.min(y, 1.7) : 1.7 - 0.75 * (1 - Math.abs(a - Math.PI / 2) / (Math.PI / 2)), null];
  const look = (a, b, f, q) => {
    const sd = a[2] === null && a[0] ? a[0] : b[2] === null && b[0] ? b[0] : (a[2] + b[2]) / 2 > Math.PI / 2 ? -1 : 1;
    const A = at(low(a, sd), q), B = at(low(b, sd), q);
    ray.set(new V(A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, -4.2), new V(0, 0, -1));
    const side = fr.material.side, m = [];
    fr.geometry.computeBoundingSphere();
    T.Mesh.prototype.raycast.call(fr, ray, m);
    m.sort((x, y) => x.distance - y.distance);
    return m[0]?.uv?.clone() || null;
  };
  let last = null;
  const R0 = 0.474, R1 = 0.514, Z0 = -4.542, Z1 = -4.522;
  const quad = (p, u) => {
    const n = ps.length / 3;
    for (const q of p) ps.push(...q);
    for (const q of u) uv.push(q.x, q.y);
    ix.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  for (let i = 0; i + 1 < st.length; i++) {
    const a = st[i], b = st[i + 1];
    let u0 = look(a, b, 0.08, 0.535), u1 = look(a, b, 0.92, 0.535), w0 = look(a, b, 0.08, 0.56), w1 = look(a, b, 0.92, 0.56);
    u0 = u0 || last;
    if (!u0) continue;
    for (const k of [1, 2, 3]) {
      if (k === 1 && (!u1 || u1.distanceTo(u0) > 0.06)) u1 = u0;
      if (k === 2 && (!w0 || w0.distanceTo(u0) > 0.06)) w0 = u0;
      if (k === 3 && (!w1 || w1.distanceTo(u0) > 0.06)) w1 = u1;
    }
    last = u1;
    const A = at(a, R0), B = at(b, R0), C = at(b, R1), D = at(a, R1), z = (p, h2) => [p[0], p[1], h2];
    quad([z(A, Z1), z(B, Z1), z(C, Z1), z(D, Z1)], [u0, u1, w1, w0]);
    quad([z(A, Z0), z(B, Z0), z(B, Z1), z(A, Z1)], [u0, u1, u1, u0]);
    quad([z(D, Z0), z(C, Z0), z(B, Z0), z(A, Z0)], [w0, w1, u1, u0]);
  }
  const t0 = look(st[0], st[1], 0.3, 0.535) || last, t1 = look(st[0], st[1], 0.9, 0.535) || t0, x0 = CX - R1, x1 = CX + R1, h = 0.013, z1 = -4.505;
  quad([[x0, h, z1 - 6e-3], [x1, h, z1 - 6e-3], [x1, h, Z0], [x0, h, Z0]], [t0, t1, t1, t0]);
  quad([[x0, 0, z1], [x1, 0, z1], [x1, h, z1 - 6e-3], [x0, h, z1 - 6e-3]], [t0, t1, t1, t0]);
  quad([[x0, 0, Z0], [x1, 0, Z0], [x1, h, Z0], [x0, h, Z0]], [t0, t1, t1, t0]);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(ps, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(ix);
  g.computeVertexNormals();
  const o = new T.Mesh(g, fr.material);
  o.name = "door_stop";
  o.raycast = () => {
  };
  scene.add(o);
  return true;
}
const glassMat = (own, k) => new T.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  uniforms: { env, roomL: room, own },
  vertexShader: "varying vec3 wP,wN;void main(){vec4 w=modelMatrix*vec4(position,1.);wP=w.xyz;wN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",
  fragmentShader: `uniform sampler2D env;uniform float roomL,own;varying vec3 wP,wN;void main(){vec3 N=normalize(wN),Vw=normalize(cameraPosition-wP);if(dot(N,Vw)<0.)N=-N;vec3 d=reflect(-Vw,N);vec3 c=textureLod(env,vec2(atan(-d.x,d.z)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.14159265+.5),1.5).rgb;c*=c*8.*mix(.3,1.,clamp((roomL-.4)/.6,0.,1.));float f=.04+.96*pow(1.-clamp(dot(N,Vw),0.,1.),4.);gl_FragColor=vec4(c*f*${k.toFixed(2)}+vec3(1.,.45,.14)*own*${k > 1.1 ? ".42" : "0."}*(.45+f),clamp(f*.35,0.,.5));}`
});
export function loadCozy(glb, names) {
  return Promise.all(names.map(async (n) => {
    try {
      const s = SETS[n], [m, ...q] = await Promise.all([glb(DIR + n + ".glb"), ...s ? [tex(n + "_a", true), tex(n + "_l"), tex(n + "_m")] : []]);
      return [n, { m, q }];
    } catch (e) {
      console.warn("小摆件没载入", n, e);
      return [n, null];
    }
  })).then(Object.fromEntries);
}
export const shades = (names) => Promise.all(names.map((n) => loader.loadAsync(DIR + n + ".webp").then((t) => {
  t.colorSpace = T.NoColorSpace;
  return [n, t];
}, () => [n, null]))).then(Object.fromEntries);
export function cozy(scene) {
  const G = new T.Group();
  G.name = "cozy_1223";
  scene.add(G);
  env.value = loader.load("./winter/maps/jewel_env.webp", (t) => {
    t.wrapS = T.RepeatWrapping;
    t.minFilter = T.LinearMipmapLinearFilter;
    t.needsUpdate = true;
  });
  env.value.colorSpace = T.NoColorSpace;
  env.value.wrapS = T.RepeatWrapping;
  const off = (o) => {
    o.visible = false;
    o.raycast = () => {
    };
  };
  const add = (kit, n, own = lamp) => {
    const k = kit[n];
    if (!k) return null;
    let r = null;
    k.m.updateMatrixWorld(true);
    k.m.traverse((o) => {
      if (o.isMesh) r = o;
    });
    r.geometry.applyMatrix4(r.matrixWorld);
    r = new T.Mesh(r.geometry, SETS[n] ? lit(k.q, [...SETS[n], GAIN[n] || 1], own) : glassMat(own, n === "glass" ? 1.6 : 0.9));
    r.name = "cozy_" + n;
    r.position.y = UP[n] || 0;
    r.raycast = () => {
    };
    if (!SETS[n]) r.renderOrder = 4;
    G.add(r);
    return r;
  };
  const flat = (y, x0, z0, x1, z1) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const held = { corner: null, window: null }, wait = { corner: () => {
    const a = [];
    scene.traverse((o) => {
      if (o.isMesh && /^props:(藤筐|树干)$/.test(o.material.userData?.label || "")) a.push(o);
    });
    return a;
  }, window: () => {
    const o = scene.getObjectByName("window_cushions");
    return o ? [o] : [];
  } };
  const hold = () => {
    for (const k in wait) if (!held[k]) {
      const a = wait[k]();
      if (a.length) {
        held[k] = a.map((o) => [o, o.raycast]);
        a.forEach(off);
      }
    }
  }, back = (k) => {
    for (const [o, c] of held[k] || []) {
      o.visible = true;
      o.raycast = c;
    }
    held[k] = [];
  };
  hold();
  let tidied = false, sealed = false, pine = null;
  return {
    hold,
    corner(kit, sh) {
      if (!kit.logs || !kit.rest) return back("corner");
      hold();
      for (const n of ["logs", "rest", "glass"]) add(kit, n);
      const W = { alb: [0.6, 0.54, 0.44], top: [0.235, 0.215, 0.135] }, c = SHADE.corner;
      if (sh.shade_floor) G.add(catcher(sh.shade_floor, flat(0.0125, -4.5, 1.9, -2.6, 3.6), c, lamp));
      if (sh.shade_wz) G.add(catcher(sh.shade_wz, [[-4.5, 0, 3.545], [-3.18, 0, 3.545], [-3.18, 1.5, 3.545], [-4.5, 1.5, 3.545]], c, lamp, W));
      if (sh.shade_wx) G.add(catcher(sh.shade_wx, [[-4.448, 0, 1.9], [-4.448, 0, 3.6], [-4.448, 1.5, 3.6], [-4.448, 1.5, 1.9]], c, lamp, W));
      G.add(bulbs(lamp));
      G.add(...flame([-4.13, 0.5265, 2.965], 0.046, lamp, 0.055));
    },
    window(kit, sh) {
      hold();
      if (!kit.window) return back("window");
      add(kit, "window", candle);
      if (sh.shadeW_floor) G.add(catcher(sh.shadeW_floor, flat(0.0125, 3.4, -4.6, 5, -2), SHADE.window, candle));
      G.add(...flame([4.1837, 0.135, -3.349], 0.026, candle));
    },
    table(kit, sh) {
      if (!kit.table) return;
      scene.traverse((o) => {
        if (!o.isMesh || o.material.userData?.label !== "props:黄铜") return;
        o.updateWorldMatrix(true, false);
        const P = o.geometry.attributes.position, v = new V(), inv = o.matrixWorld.clone().invert();
        let k = 0;
        for (let i = 0; i < P.count; i++) {
          v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld);
          if (v.x > -3.53 && v.x < -3.37 && v.z > -0.73 && v.z < -0.57 && v.y > 0.595 && v.y < 0.625) {
            v.y = 0.59;
            v.applyMatrix4(inv);
            P.setXYZ(i, v.x, v.y, v.z);
            k++;
          }
        }
        if (k) P.needsUpdate = true;
      });
      add(kit, "table");
      if (kit.lens) add(kit, "lens");
      if (sh.shadeT_top) {
        const o = catcher(sh.shadeT_top, flat(0.603, -3.6, -0.81, -3.08, -0.29), 0, lamp);
        G.add(o);
      }
    },
    door(kit, sh) {
      if (!kit.slip || !kit.fur) return;
      add(kit, "slip");
      const f = add(kit, "fur");
      G.add(fur(f, kit.fur.q, SETS.fur, lamp));
      if (sh.shadeS_rug) G.add(catcher(sh.shadeS_rug, flat(0.0135, -3.86, -4.16, -2.34, -3.26), 0, lamp));
    },
    update(t) {
      hold();
      if (!tidied) tidied = tidy(scene);
      if (!sealed) sealed = doorStop(scene);
      if (!pine) pine = doorPine(scene);
      pine?.update(t);
      const n = (a, b) => 1 + 0.055 * Math.sin(t * a) + 0.035 * Math.sin(t * b * 2.3 + 1) + 0.025 * Math.sin(t * b * 5.1);
      lamp.value = n(5.1, 2.9);
      candle.value = n(6.7, 3.7);
    }
  };
}

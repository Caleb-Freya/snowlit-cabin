import * as T from "three";
import { dataTex } from "./softmap.js?v=pub1224d";
const EDGE = [0.437, 0.436, 0.441, 0.446, 0.452, 0.458, 0.463, 0.467, 0.467, 0.464, 0.46, 0.457, 0.452, 0.443, 0.434, 0.424, 0.412, 0.398, 0.383, 0.378, 0.384, 0.396, 0.41, 0.425, 0.438, 0.451, 0.462, 0.473, 0.483, 0.491, 0.497, 0.501, 0.503, 0.502, 0.499, 0.495, 0.49, 0.483, 0.471, 0.459, 0.444, 0.43, 0.427, 0.44, 0.455, 0.465, 0.473, 0.476, 0.479, 0.485, 0.491, 0.495, 0.495, 0.493, 0.489, 0.487, 0.484, 0.474, 0.459, 0.438, 0.419, 0.4, 0.379, 0.359, 0.346, 0.346, 0.359, 0.376, 0.391, 0.405, 0.419, 0.43, 0.436, 0.438, 0.441, 0.444, 0.438, 0.429, 0.422, 0.417, 0.411, 0.404, 0.398, 0.396, 0.411, 0.435, 0.454, 0.466, 0.477, 0.486, 0.493, 0.499, 0.504, 0.505, 0.502, 0.498, 0.492, 0.483, 0.473, 0.468, 0.483, 0.514, 0.541, 0.558, 0.567, 0.572, 0.571, 0.567, 0.56, 0.549, 0.534, 0.52, 0.513, 0.509, 0.504, 0.496, 0.486, 0.475, 0.462, 0.449];
export const FUR = { at: [2.3, -0.28], wide: 2.75, yaw: 0.35, hair: 0.072, count: 21e4, thick: 0.024, floor: 3e-3 };
const reach = (a) => {
  const n = EDGE.length, f = ((a + Math.PI) / (2 * Math.PI) * n - 0.5 + n) % n, i = Math.floor(f);
  return T.MathUtils.lerp(EDGE[i], EDGE[(i + 1) % n], f - i);
};
export function furRug(scene, opt = {}) {
  const o = { ...FUR, ...opt }, k = o.wide, g = new T.Group();
  g.name = "fur_rug";
  g.position.set(o.at[0], o.floor, o.at[1]);
  g.rotation.y = o.yaw;
  let st = 20261220;
  const rand = () => {
    st = Math.imul(st, 1664525) + 1013904223 >>> 0;
    return st / 4294967296;
  };
  const level = { value: 1 };
  const R = 14, A = 120, pos = [0, o.thick, 0], idx = [];
  for (let i = 1; i <= R; i++) for (let j = 0; j < A; j++) {
    const a = j / A * 2 * Math.PI - Math.PI, s = i / R, r = reach(a) * k * s;
    pos.push(Math.cos(a) * r, o.thick * Math.sqrt(Math.max(0, 1 - s ** 6)), -Math.sin(a) * r);
  }
  for (let j = 0; j < A; j++) {
    idx.push(0, 1 + j, 1 + (j + 1) % A);
    for (let i = 0; i < R - 1; i++) {
      const a = 1 + i * A + j, b = 1 + i * A + (j + 1) % A;
      idx.push(a, a + A, b, b, a + A, b + A);
    }
  }
  const bg = new T.BufferGeometry();
  bg.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  bg.setIndex(idx);
  g.add(new T.Mesh(bg, new T.ShaderMaterial({ uniforms: { level }, vertexShader: "void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `uniform float level;void main(){gl_FragColor=vec4(vec3(.30,.235,.165)*(.25+.75*level),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` })));
  const n = o.count, root = new Float32Array(n * 3), seed = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    let a, s, e;
    do {
      a = rand() * 2 * Math.PI - Math.PI;
      s = Math.sqrt(rand());
      e = reach(a);
    } while (rand() > (e / 0.575) ** 2);
    const r = e * k * s;
    root[i * 3] = Math.cos(a) * r;
    root[i * 3 + 1] = s;
    root[i * 3 + 2] = -Math.sin(a) * r;
    for (let q = 0; q < 4; q++) seed[i * 4 + q] = rand() * 255;
  }
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -0.78, 0.55, 0, 0.78, 0.55, 0, 0, 1, 0], 3));
  geo.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  geo.setAttribute("root", new T.InstancedBufferAttribute(root, 3));
  geo.setAttribute("seed", new T.InstancedBufferAttribute(seed, 4, true));
  geo.instanceCount = n;
  const hair = new T.Mesh(geo, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { level, press: { value: null }, span: { value: k * 1.24 }, hair: { value: o.hair }, thick: { value: o.thick } }, vertexShader: `
  attribute vec3 root;attribute vec4 seed;uniform float level,hair,thick,span;uniform sampler2D press;varying vec3 col;
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  void main(){
    float t=position.y,s=root.y;vec2 p=root.xz;
    vec2 wave=vec2(ns(p*9.)-.5,ns(p*9.+31.)-.5)*1.5+vec2(ns(p*27.+7.)-.5,ns(p*27.+53.)-.5)*1.1;   
    vec2 outw=normalize(p+1e-4);
    vec2 lean=wave+outw*(.18+1.05*smoothstep(.80,1.,s))+(seed.yz-.5)*.75;
    vec4 touch=texture2D(press,p/span+.5);float down=touch.b;lean=mix(lean,(touch.rg*2.-1.)*1.55+(seed.yz-.5)*.55+wave*.25,down*.9);
    float len=hair*(.62+.5*seed.x)*(.80+.40*ns(p*6.+11.));
    vec3 dir=normalize(vec3(lean.x,(.95-.35*smoothstep(.86,1.,s))*(1.-.45*down),lean.y));
    vec3 P=vec3(p.x,thick*sqrt(max(0.,1.-pow(s,6.)))-.002,p.y);
    P+=dir*len*t;P.xz+=lean*len*.30*t*t;P.y-=len*.22*t*t*length(lean);float skin=s<.93?thick*sqrt(max(0.,1.-pow(s,6.)))+.0025+.013*t*seed.x:.001;P.y=max(P.y,mix(.001,skin,down));P.y=max(P.y,.001);
    vec4 W=modelMatrix*vec4(P,1.);vec3 V=normalize(cameraPosition-W.xyz);vec3 D=normalize(mat3(modelMatrix)*dir);
    W.xyz+=normalize(cross(V,D))*position.x*.00165*(.7+.6*seed.w);
    gl_Position=projectionMatrix*viewMatrix*W;
    vec3 N=normalize(D+vec3(0.,.65,0.));
    float warm=pow(max(0.,dot(N,normalize(vec3(-.80,.62,.10)))*.72+.28),1.6);
    float cold=pow(max(0.,dot(N,normalize(vec3(.90,.42,-.45)))*.72+.28),1.7);
    float rim=pow(1.-clamp(dot(V,N),0.,1.),3.);
    vec3 L=vec3(.30,.235,.165)*level+vec3(.045,.055,.085)+vec3(1.05,.72,.46)*warm*level+vec3(.12,.15,.24)*cold;
    vec3 wool=mix(vec3(.80,.68,.53),vec3(1.0,.915,.78),.35+.65*seed.w);
    float depth=.16+.84*smoothstep(.05,.95,t);
    col=wool*L*(depth*(.82+.36*ns(p*9.+3.))+.22*rim*t)*.60*(1.-.52*down*(.55+.45*dot(normalize(lean+1e-4),vec2(-.7,.7))));
  }`, fragmentShader: `varying vec3 col;void main(){gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }` }));
  hair.frustumCulled = false;
  g.add(hair);
  const M = 160, SP = k * 1.24, px = new Uint8Array(M * M * 4).fill(128), amt = new Float32Array(M * M), tex = new T.DataTexture(px, M, M);
  tex.magFilter = tex.minFilter = T.LinearFilter;
  for (let i = 0; i < M * M; i++) px[i * 4 + 2] = 0;
  tex.needsUpdate = true;
  hair.material.uniforms.press.value = tex;
  let busy = false;
  const p0 = new T.Vector3(), p1 = new T.Vector3();
  g.updateMatrixWorld(true);
  const tool = {
    inside(p) {
      p0.copy(p);
      g.worldToLocal(p0);
      return Math.hypot(p0.x, p0.z) < reach(Math.atan2(-p0.z, p0.x)) * k * 0.99;
    },
    stroke(a, b, rad, force) {
      p0.copy(a);
      p1.copy(b);
      g.worldToLocal(p0);
      g.worldToLocal(p1);
      const dx = p1.x - p0.x, dz = p1.z - p0.z, L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, c = SP / M, x0 = Math.floor((Math.min(p0.x, p1.x) - rad) / c + M / 2), x1 = Math.ceil((Math.max(p0.x, p1.x) + rad) / c + M / 2), z0 = Math.floor((Math.min(p0.z, p1.z) - rad) / c + M / 2), z1 = Math.ceil((Math.max(p0.z, p1.z) + rad) / c + M / 2);
      for (let j = Math.max(0, z0); j <= Math.min(M - 1, z1); j++) for (let i = Math.max(0, x0); i <= Math.min(M - 1, x1); i++) {
        const x = (i + 0.5 - M / 2) * c, z = (j + 0.5 - M / 2) * c, s = Math.min(L, Math.max(0, (x - p0.x) * ux + (z - p0.z) * uz)), d = Math.hypot(x - p0.x - ux * s, z - p0.z - uz * s) / rad;
        if (d >= 1) continue;
        const w = force * (1 - d * d) ** 0.7, q = j * M + i, m = Math.min(1, w * 0.75);
        px[q * 4] = px[q * 4] * (1 - m) + (ux * 0.5 + 0.5) * 255 * m;
        px[q * 4 + 1] = px[q * 4 + 1] * (1 - m) + (uz * 0.5 + 0.5) * 255 * m;
        amt[q] = Math.max(amt[q], Math.min(1.35, w * 1.35));
      }
      busy = true;
    },
    settle(dt) {
      if (!busy) return;
      busy = false;
      const f = dt * 0.16;
      for (let i = 0; i < amt.length; i++) {
        if (amt[i] <= 0) continue;
        amt[i] = Math.max(0, amt[i] - f);
        px[i * 4 + 2] = Math.min(1, amt[i]) * 255;
        busy = true;
      }
      tex.needsUpdate = true;
    }
  };
  const sd = new Uint8Array(256 * 256 * 4);
  for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
    const x = i - 127.5, z = j - 127.5, e = (Math.hypot(x, z) - reach(Math.atan2(z, x)) * 200) / 16;
    sd[(j * 256 + i) * 4 + 3] = 255 * (1 - T.MathUtils.smoothstep(e, -1, 1));
  }
  const sh = new T.Mesh(new T.PlaneGeometry(k * 1.28, k * 1.28), new T.MeshBasicMaterial({ map: dataTex(sd, 256), transparent: true, opacity: 0.62, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = 1e-3;
  g.add(sh);
  g.traverse((m) => {
    m.raycast = () => {
    };
  });
  scene.add(g);
  return Object.assign((dt, off) => {
    level.value = T.MathUtils.damp(level.value, off ? 0.073 : 1, globalThis.__dimRate || 3.2, dt);
  }, tool);
}

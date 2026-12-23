import * as T from "three";
import { gbNight } from "./glassbook.js?v=pub1224d";
export const SPOTS = [
  ["penguin", 4.025, 2.072, -4.325, 0, 0.18, 0.14],
  ["duck", 1.415, 4e-3, 1.03, 2.5, 0.215, 0.16],
  ["sheep", -1.5, 0.022, 0.82, 1.75, 0.195, 0.07],
  ["hedgehog", 4.03, 0.865, 2.77, -2.7, 0.21, 0.1]
];
const KEY = "crabs2", NAMES = { penguin: "小企鹅", duck: "小鸭子", sheep: "小绵羊", hedgehog: "小刺猬" };
const V = (x, y, z) => new T.Vector3(x, y, z), ease = (t) => 1 - (1 - t) ** 3;
export function crabHunt({ scene, camera, light, lights, Sound }) {
  const crabs = [], targets = [], time = { value: 0 };
  let found = /* @__PURE__ */ new Set(), show = -1;
  try {
    sessionStorage.removeItem(KEY);
  } catch {
  }
  const root = new T.Group();
  root.name = "crab_hunt";
  scene.add(root);
  const bar = document.createElement("div");
  bar.id = "stars";
  bar.setAttribute("aria-label", "找到的小瓷偶");
  const css = document.createElement("style");
  css.textContent = `#stars{position:fixed;left:max(22px,env(safe-area-inset-left));top:calc(62px + env(safe-area-inset-top));z-index:3;display:flex;gap:7px;pointer-events:none;transition:opacity 1s}#stars i{width:15px;height:15px;background:#f3e3c82b;clip-path:polygon(50% 0,62% 35%,98% 35%,69% 57%,80% 92%,50% 71%,20% 92%,31% 57%,2% 35%,38% 35%);transition:background .8s,transform .8s}#stars i.on{background:#ffd27a;transform:scale(1.18)}#hud.glass~#stars{opacity:0}`;
  document.head.append(css);
  const dots = SPOTS.map(() => bar.appendChild(document.createElement("i")));
  (document.querySelector("#hud")?.parentNode || document.body).append(bar);
  const lightUp = () => dots.forEach((d, i) => d.classList.toggle("on", i < found.size));
  lightUp();
  const N = 240, MAX = 12, tot = N * MAX, dir = new Float32Array(tot * 3), seed = new Float32Array(tot);
  for (let i = 0; i < tot; i++) {
    const u = Math.random() * 2 - 1, a = Math.random() * 6.283, r = Math.sqrt(1 - u * u), k = 0.82 + 0.18 * Math.random();
    dir.set([r * Math.cos(a) * k, u * k, r * Math.sin(a) * k], i * 3);
    seed[i] = Math.random();
  }
  const fg = new T.BufferGeometry();
  fg.setAttribute("position", new T.BufferAttribute(dir, 3));
  fg.setAttribute("seed", new T.BufferAttribute(seed, 1));
  const who = new Float32Array(tot);
  for (let i = 0; i < tot; i++) who[i] = Math.floor(i / N);
  fg.setAttribute("who", new T.BufferAttribute(who, 1));
  const at = Array.from({ length: MAX }, () => V(0, 0, 0)), col = Array.from({ length: MAX }, () => V(1, 1, 1)), age = new Array(MAX).fill(-9), big = new Array(MAX).fill(1);
  const fire = new T.Points(fg, new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { at: { value: at }, col: { value: col }, age: { value: age }, big: { value: big }, px: { value: 1 } },
    vertexShader: `attribute float seed,who;uniform vec3 at[${MAX}],col[${MAX}];uniform float age[${MAX}],big[${MAX}],px;varying vec3 c;varying float a;void main(){int i=int(who+.5);float t=age[i];vec3 p;a=0.;c=col[i];float S=big[i];
      if(t>-1.3&&t<0.){float u=1.+t/1.3;p=at[i]-vec3(0.,(1.-u*(2.-u))*70.+seed*9.*(1.-u),0.);a=step(seed,.28)*(1.-seed*2.2)*.8;c=vec3(1.,.72,.40);gl_PointSize=px*2.6;}
      else if(t>=0.&&t<3.4){float e=1.-exp(-t*2.1);p=at[i]+position*S*e*(.9+.2*seed)+vec3(0.,-1.9*t*t,0.);a=pow(max(0.,1.-t/(2.2+1.2*seed)),1.5)*(t>1.?(.55+.45*sin(t*34.+seed*50.)):1.);c=mix(vec3(1.,.85,.62),c,smoothstep(0.,.22,t));gl_PointSize=px*mix(5.0,2.6,min(1.,t*.6));}
      else{p=vec3(0.,-999.,0.);gl_PointSize=0.;}
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: "varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*1.5,a*pow(max(0.,1.-d),1.4));}"
  }));
  fire.frustumCulled = false;
  fire.renderOrder = -5;
  fire.visible = false;
  fire.raycast = () => {
  };
  fire.layers.enable(3);
  scene.add(fire);
  const lg = new T.BufferGeometry(), ld = new Float32Array(tot * 6), ls = new Float32Array(tot * 2), lw = new Float32Array(tot * 2), le = new Float32Array(tot * 2);
  for (let i = 0; i < tot; i++) for (let k = 0; k < 2; k++) {
    const j = i * 2 + k;
    ld.set(dir.subarray(i * 3, i * 3 + 3), j * 3);
    ls[j] = seed[i];
    lw[j] = who[i];
    le[j] = k;
  }
  lg.setAttribute("position", new T.BufferAttribute(ld, 3));
  lg.setAttribute("seed", new T.BufferAttribute(ls, 1));
  lg.setAttribute("who", new T.BufferAttribute(lw, 1));
  lg.setAttribute("end", new T.BufferAttribute(le, 1));
  const tail = new T.LineSegments(lg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: fire.material.uniforms, vertexShader: `attribute float seed,who,end;uniform vec3 at[${MAX}],col[${MAX}];uniform float age[${MAX}],big[${MAX}];varying vec3 c;varying float a;void main(){int i=int(who+.5);float T0=age[i],t=max(0.,T0-end*(.10+.30*min(1.,T0)));vec3 p=vec3(0.,-999.,0.);a=0.;c=mix(vec3(1.,.85,.62),col[i],smoothstep(0.,.25,T0));
      if(T0>=0.&&T0<3.4){float e=1.-exp(-t*2.1);p=at[i]+position*big[i]*e*(.9+.2*seed)+vec3(0.,-1.9*t*t,0.);a=pow(max(0.,1.-T0/(2.0+1.2*seed)),1.4)*(1.-end);}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: "varying vec3 c;varying float a;void main(){gl_FragColor=vec4(c*1.7,a*.9);}" }));
  tail.frustumCulled = false;
  tail.renderOrder = -5;
  tail.visible = false;
  tail.raycast = () => {
  };
  tail.layers.enable(3);
  scene.add(tail);
  const PAL = [[1, 0.22, 0.1], [1, 0.62, 0.14], [0.28, 0.55, 1], [1, 0.25, 0.55], [0.3, 1, 0.55], [0.7, 0.38, 1]];
  function shoot() {
    const i = age.findIndex((a) => a > 3.4 || a < -5);
    if (i < 0) return;
    const x = 105 + Math.random() * 55, z = -72 + Math.random() * 118;
    at[i].set(x, 20 + Math.random() * 32, z);
    col[i].set(...PAL[Math.floor(Math.random() * PAL.length)]);
    big[i] = 19 + Math.random() * 17;
    age[i] = -1.3;
  }
  const sn = 900, sp = new Float32Array(sn * 3), sd = new Float32Array(sn);
  for (let i = 0; i < sn; i++) {
    sp.set([-4.3 + Math.random() * 9.1, Math.random() * 3.4, -4.4 + Math.random() * 7.7], i * 3);
    sd[i] = Math.random();
  }
  const sg = new T.BufferGeometry();
  sg.setAttribute("position", new T.BufferAttribute(sp, 3));
  sg.setAttribute("seed", new T.BufferAttribute(sd, 1));
  const su = { t: time, on: { value: 0 }, px: { value: 1 } }, flakes = new T.Points(sg, new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: su,
    vertexShader: `attribute float seed;uniform float t,on,px;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.20+.16*seed),3.4);p.x+=sin(t*.7+seed*30.)*.10;p.z+=cos(t*.6+seed*47.)*.10;vec4 q=viewMatrix*vec4(p,1.);a=on*smoothstep(0.,.25,p.y)*smoothstep(3.4,3.0,p.y)*smoothstep(.25,.8,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=clamp(px*(7.+9.*seed)/-q.z,1.,14.*px);}`,
    fragmentShader: "varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.97,1.),a*.85*smoothstep(1.,.15,d));}"
  }));
  flakes.frustumCulled = false;
  flakes.visible = false;
  flakes.raycast = () => {
  };
  flakes.renderOrder = 8;
  scene.add(flakes);
  let wait = 0;
  const gc = document.createElement("canvas");
  gc.width = gc.height = 64;
  const gq = gc.getContext("2d"), gg = gq.createRadialGradient(32, 32, 0, 32, 32, 32);
  gg.addColorStop(0, "rgba(255,226,170,1)");
  gg.addColorStop(0.35, "rgba(255,190,110,.42)");
  gg.addColorStop(1, "rgba(255,170,90,0)");
  gq.fillStyle = gg;
  gq.fillRect(0, 0, 64, 64);
  const gt = new T.CanvasTexture(gc);
  function arrive(models) {
    for (const [id, x, y, z, yaw, tall, hop] of SPOTS) {
      const m = models[id];
      if (!m) continue;
      const b = new T.Box3().setFromObject(m), s = b.getSize(V()), c = b.getCenter(V());
      m.position.sub(V(c.x, b.min.y, c.z));
      const g = new T.Group();
      g.name = "crab_" + id;
      g.add(m);
      g.scale.setScalar(tall / s.y);
      g.position.set(x, y, z);
      g.rotation.y = yaw - Math.PI / 2;
      m.traverse((o) => {
        if (o.isMesh) {
          o.raycast = () => {
          };
          o.material.metalness = 0;
          if (o.material.map) o.material.map.anisotropy = 8;
        }
      });
      root.add(g);
      const w = Math.max(s.x, s.z) * tall / s.y;
      targets.push({ kind: "crabby", id, center: V(x, y + tall * 0.5, z), size: V(w * 0.95, tall * 1.05, w * 0.95) });
      crabs.push({ id, g, at: g.position.clone(), yaw: g.rotation.y, k: tall / s.y, tall, t: -1, hop });
    }
    light.adopt(root, { label: () => "sofa:小瓷偶", bake: "none" });
    for (const c of crabs) {
      const s = c.glow = new T.Sprite(new T.SpriteMaterial({ map: gt, color: 16754776, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 }));
      s.position.copy(c.at);
      s.position.y += c.tall * 0.55;
      s.scale.setScalar(c.tall * 2.9);
      s.visible = false;
      s.raycast = () => {
      };
      s.renderOrder = 7;
      scene.add(s);
    }
  }
  const more = document.createElement("div");
  more.id = "more";
  let moreT = 0;
  const ask = (on) => {
    clearTimeout(moreT);
    more.classList.toggle("on", on);
    if (on) moreT = setTimeout(() => ask(false), 14e3);
  };
  const btn = (t, f) => {
    const b = more.appendChild(document.createElement("button"));
    b.textContent = t;
    b.onclick = () => {
      ask(false);
      b.blur();
      f();
    };
  };
  css.textContent += `#more{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:3;display:flex;gap:10px;opacity:0;visibility:hidden;transition:opacity 1.1s,visibility 0s 1.1s}#more.on{opacity:1;visibility:visible;transition:opacity 1.1s}#more button{border:1px solid #f3e3c82e;background:#1f130da6;color:#f3e3c8;font:inherit;font-size:13px;letter-spacing:1px;padding:9px 16px;border-radius:20px;cursor:pointer}#more button:hover{background:#3a2415cc}#hud.glass~#more,#hud.quiet~#more{opacity:0;visibility:hidden}`;
  bar.after(more);
  function finale() {
    ask(false);
    show = 0;
    wait = 2.2;
    Sound.play("box_tune", 0.7);
    if (!lights.off) {
      globalThis.__dimRate = 1.1;
      lights.toggle();
      setTimeout(() => {
        globalThis.__dimRate = 0;
      }, 5e3);
    }
  }
  function tap(id) {
    const c = crabs.find((c2) => c2.id === id);
    if (!c || c.t >= 0) return;
    c.t = 0;
    Sound.play("balloon_squeak", 0.5);
    if (found.has(id)) return;
    setTimeout(() => Sound.play("tree_bells", 0.45), 650);
    found.add(id);
    setTimeout(lightUp, 1150);
    if (crabs.length && found.size === crabs.length) setTimeout(finale, 1900);
  }
  const api = {
    targets,
    arrive,
    tap,
    name: (id) => NAMES[id],
    found: (id) => found.has(id),
    gone: (id) => {
      const c = crabs.find((c2) => c2.id === id);
      return !c || c.t >= 0;
    },
    get left() {
      return crabs.length - found.size;
    },
    finale,
    again() {
      found.clear();
      for (const c of crabs) {
        c.t = -1;
        c.glow.visible = false;
        c.g.position.copy(c.at);
        c.g.rotation.set(0, c.yaw, 0);
        c.g.scale.setScalar(c.k);
      }
      lightUp();
    },
    update(dt) {
      time.value += dt;
      const px = devicePixelRatio * Math.min(1.3, innerHeight / 820);
      for (const c of crabs) {
        const t = time.value;
        if (c.t < 0) {
          const q = Math.sin(t * 1.6 + c.at.x * 3);
          c.g.scale.set(c.k * (1 - 6e-3 * q), c.k * (1 + 0.012 * q), c.k * (1 - 6e-3 * q));
          const w = Math.max(0, Math.sin(t * 0.5 + c.at.z * 5) - 0.94) / 0.06;
          c.g.rotation.z = c.id === "sleepy" ? 0 : 0.07 * w * Math.sin(t * 22);
          continue;
        }
        c.t += dt;
        const u = c.t, D = 1.5;
        if (u >= D) {
          c.t = -1;
          c.g.position.copy(c.at);
          c.g.rotation.set(0, c.yaw, 0);
          c.glow.visible = false;
          continue;
        }
        const first = u < 0.8, v = first ? u / 0.8 : (u - 0.8) / 0.5, air = v < 1 ? Math.sin(v * Math.PI) : 0, sq = (first ? Math.max(0, 1 - u / 0.1) : Math.max(0, 1 - Math.abs(u - 0.8) / 0.09)) * 0.14 + (u > 1.3 ? Math.sin((u - 1.3) / 0.2 * Math.PI) * 0.07 : 0);
        c.g.position.y = c.at.y + c.hop * air * (first ? 1 : 0.45);
        c.g.rotation.y = c.yaw + 0.32 * Math.sin(u * 13) * (1 - u / D);
        c.g.scale.set(c.k * (1 + sq * 0.45), c.k * (1 - sq), c.k * (1 + sq * 0.45));
        c.glow.visible = true;
        c.glow.position.y = c.g.position.y + c.tall * 0.55;
        c.glow.material.opacity = 0.42 * Math.min(1, u / 0.15) * Math.pow(1 - u / D, 1.2);
      }
      gbNight.extra = T.MathUtils.damp(gbNight.extra || 0, show >= 0 && show < 29 ? 0.86 : 0, 1.1, dt);
      if (gbNight.extra < 2e-3) gbNight.extra = 0;
      if (show >= 0) {
        show += dt;
        fire.visible = tail.visible = flakes.visible = true;
        fire.material.uniforms.px.value = px;
        su.px.value = px;
        wait -= dt;
        if (wait < 0 && show < 26) {
          shoot();
          if (Math.random() < 0.35) shoot();
          wait = show > 21 ? 0.28 : 0.55 + Math.random() * 0.75;
        }
        for (let i = 0; i < MAX; i++) if (age[i] > -5) age[i] += dt;
        su.on.value = T.MathUtils.damp(su.on.value, show < 34 ? 1 : 0, 0.8, dt);
        if (show >= 30 && show - dt < 30) ask(true);
        if (show > 42) {
          show = -1;
          fire.visible = tail.visible = flakes.visible = false;
          su.on.value = 0;
          age.fill(-9);
        }
      }
    }
  };
  btn("再放一次烟花", finale);
  btn("再来一次", () => {
    api.again();
    if (lights.off) lights.toggle();
  });
  return api;
}

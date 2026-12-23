import * as T from "three";
import { roomShot, roomReady, CAKE_MOVE } from "./tabletop.js?v=pub1224d";
const MAIL = "欢迎光临 圣诞小屋\n随便坐，随便摸。毯子可以踩，玻璃上可以写字，熊也可以说晚安。找到几只小东西，就当是我们藏起来送你的。\n圣诞快乐";
const clamp = T.MathUtils.clamp;
export function playthings({ scene, camera, rug, lights, light, Sound, paper }) {
  const targets = [], V = (x, y, z) => new T.Vector3(x, y, z);
  let body = null, rest = null;
  const tilt = new T.Quaternion(), ax = V(1, 0, 0);
  let nod = -1, night = false;
  function bearIn() {
    let bear = null;
    scene.traverse((o) => {
      if (!bear && o.userData.teddy) {
        bear = o;
        while (bear.parent && bear.parent !== scene) bear = bear.parent;
      }
    });
    if (!bear) return;
    bear.updateWorldMatrix(true, true);
    body = bear.children[0];
    rest = body.quaternion.clone();
    const b = new T.Box3().setFromObject(body), s = b.getSize(V());
    targets.push({ kind: "goodnight", center: b.getCenter(V()), size: s.multiply(V(0.82, 0.96, 0.82)) });
  }
  function goodnight() {
    if (lights.off) {
      globalThis.__dimRate = 0;
      night = false;
      lights.toggle();
      return;
    }
    if (!body) {
      lights.toggle();
      return;
    }
    night = true;
    nod = 0;
    Sound.play("box_tune", 0.55);
  }
  const SPOT = V(-1.795, 0.757, 0.824), wicks = [], none = () => ({ visible: false });
  let seat = null, lit = true, blow = -1, flame = none(), halo = none(), smoke = none();
  const board = (w, h, frag, u, add = true) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h).translate(0, h / 2, 0), new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: add ? T.AdditiveBlending : T.NormalBlending,
      uniforms: u,
      vertexShader: `varying vec2 v;void main(){v=uv;vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,d=cameraPosition-c;vec3 r=normalize(vec3(d.z,0.,-d.x));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x+vec3(0.,position.y,0.),1.);}`,
      fragmentShader: frag
    }));
    m.frustumCulled = false;
    m.raycast = () => {
    };
    m.renderOrder = 6;
    scene.add(m);
    return m;
  };
  const fu = { t: { value: 0 }, on: { value: 1 }, lean: { value: 0 } }, su = { t: { value: 0 }, age: { value: 9 } };
  const noise = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
  const each = (dy, ...q) => {
    const ms = wicks.map((w) => {
      const m = board(...q);
      m.position.copy(w);
      m.position.y += dy;
      return m;
    });
    return { get visible() {
      return !!ms[0]?.visible;
    }, set visible(v) {
      for (const m of ms) m.visible = v;
    } };
  };
  function tableIn() {
    const cake = scene.getObjectByName("top_cake");
    if (cake) {
      cake.updateWorldMatrix(true, true);
      pluck(cake, V(-1.797, 0.765, 0.827), 0.021);
      cake.position.x += CAKE_MOVE[0];
      cake.position.z += CAKE_MOVE[1];
      cake.updateMatrix();
      cake.updateMatrixWorld(true);
      const b = new T.Box3().setFromObject(cake);
      targets.push({ kind: "candle", center: b.getCenter(V()), size: b.getSize(V()).multiply(V(0.8, 1.12, 0.8)) });
      const g = eighteen(light);
      g.position.copy(SPOT).add(V(CAKE_MOVE[0], 0, CAKE_MOVE[1]));
      g.rotation.y = Math.PI;
      scene.add(g);
      g.updateMatrixWorld(true);
      for (const w of g.userData.tips) wicks.push(g.localToWorld(w.clone()));
    }
    flame = each(0, 0.023, 0.031, `varying vec2 v;uniform float t,on,lean;${noise}void main(){vec2 p=vec2((v.x-.5)*2.,v.y);p.x+=p.y*p.y*(lean+.22*(ns(vec2(t*3.1,1.))-.5)*2.);float tall=.86*on*(.92+.12*ns(vec2(t*7.,4.)));float y=p.y/max(tall,.01);
    float w=.40*sqrt(max(0.,sin(min(1.,pow(clamp(y,0.,1.),.62))*3.1416)))*mix(1.,.62,y);float d=smoothstep(w,w*.35,abs(p.x))*step(y,1.)*on;float core=smoothstep(w*.62,0.,abs(p.x))*smoothstep(.95,.28,y);
    vec3 c=mix(vec3(1.,.36,.06),vec3(1.,.83,.46),core)*d*1.25;c+=vec3(.10,.22,.75)*smoothstep(.20,.0,y)*d*.5;gl_FragColor=vec4(c,d);}`, fu);
    halo = each(-0.052, 0.13, 0.13, `varying vec2 v;uniform float t,on;void main(){float r=length(v-.5)*2.;float a=pow(max(0.,1.-r),2.6)*on;gl_FragColor=vec4(vec3(1.,.50,.17)*a*.26,a);}`, fu);
    smoke = each(0, 0.085, 0.26, `varying vec2 v;uniform float t,age;${noise}void main(){float y=v.y,front=min(1.,age*.42);float sway=(ns(vec2(y*3.2-t*.55,2.))-.5)*.75*y+(ns(vec2(y*8.-t*1.1,7.))-.5)*.28*y;float x=(v.x-.5)*2.-sway;
    float w=.035+.16*y*y+.05*y;float a=exp(-x*x/(w*w))*smoothstep(front,front-.22,y)*smoothstep(0.,.03,y);a*=(.55+.6*ns(vec2(x*5.,y*9.-t*1.6)))*smoothstep(1.,.45,y)*smoothstep(4.6,2.2,age);gl_FragColor=vec4(vec3(.80,.78,.80),a*.46);}`, su, false);
    smoke.visible = false;
    seat = scene.getObjectByName("table_letter");
    if (seat) targets.push({ kind: "mail", center: seat.position.clone().setY(0.474), size: V(0.19, 0.03, 0.19) });
  }
  function candle() {
    if (blow >= 0) return;
    if (lit) {
      blow = 0;
      Sound.play("duvet_fold", 0.35);
    } else {
      lit = true;
      Sound.play("light_switch", 0.25);
    }
  }
  const mail = mailbox(paper, Sound, () => {
    if (seat) seat.visible = true;
  });
  const sock = (i, text) => mail.slip(text || SOCK[i]);
  function openMail() {
    if (!seat) return;
    if (seat) seat.visible = false;
    mail.open();
  }
  const flat = new T.Plane(V(0, 1, 0), -0.055), ray = new T.Raycaster(), uv = new T.Vector2(), hit = V();
  let last = null;
  const at = (x, y) => {
    uv.set(2 * x / innerWidth - 1, 1 - 2 * y / innerHeight);
    ray.setFromCamera(uv, camera);
    const p = ray.ray.intersectPlane(flat, hit);
    return p && p.distanceTo(camera.position) < 5.5 && rug.inside(p) ? p.clone() : null;
  };
  function stroke(x, y) {
    const p = at(x, y);
    if (p && last && p.distanceTo(last) > 4e-3) rug.stroke(last, p, 0.11, 1);
    if (!p || !last || p.distanceTo(last) > 4e-3) last = p;
    return !!p;
  }
  const foot = V(0, 0, 0);
  let side = 1;
  return {
    targets,
    bearIn,
    tableIn,
    sock,
    stroke,
    onRug: (x, y) => !!at(x, y),
    lift() {
      last = null;
    },
    get night() {
      return lights.off;
    },
    get lit() {
      return lit;
    },
    tap(kind) {
      if (kind === "goodnight") goodnight();
      else if (kind === "candle") candle();
      else if (kind === "mail") openMail();
      else return false;
      return true;
    },
    update(dt, t, walking) {
      fu.t.value = su.t.value = t;
      if (nod >= 0) {
        nod += dt;
        const k = nod;
        if (k > 1.15 && night) {
          night = false;
          globalThis.__dimRate = 0.85;
          lights.toggle();
          setTimeout(() => {
            globalThis.__dimRate = 0;
          }, 5200);
        }
        const a = k < 2.2 ? 0.085 * Math.sin(Math.min(1, k / 2.2) * Math.PI) ** 2 : 0;
        tilt.setFromAxisAngle(ax, bearFront * a);
        body.quaternion.copy(tilt).multiply(rest);
        if (k > 2.2) nod = -1;
      }
      if (blow >= 0) {
        blow += dt;
        fu.lean.value = 1.5 * Math.sin(Math.min(1, blow / 0.42) * Math.PI * 0.5);
        fu.on.value = clamp(1 - (blow - 0.22) / 0.3, 0, 1);
        if (blow > 0.45 && !smoke.visible) {
          smoke.visible = true;
          su.age.value = 0;
          lit = false;
        }
        if (smoke.visible) su.age.value += dt;
        if (su.age.value > 4.6 && blow > 1) {
          smoke.visible = false;
          su.age.value = 9;
          blow = -1;
        }
      } else {
        fu.lean.value = T.MathUtils.damp(fu.lean.value, 0, 6, dt);
        fu.on.value = T.MathUtils.damp(fu.on.value, lit ? 1 : 0, 5, dt);
      }
      flame.visible = halo.visible = fu.on.value > 0.01;
      if (walking) {
        const p = camera.position;
        if (Math.hypot(p.x - foot.x, p.z - foot.z) > 0.4) {
          const d = V(p.x - foot.x, 0, p.z - foot.z).normalize(), q = V(p.x - d.z * 0.09 * side, 0, p.z + d.x * 0.09 * side);
          side = -side;
          foot.copy(p);
          if (rug.inside(q)) rug.stroke(q.clone().addScaledVector(d, -0.07), q.addScaledVector(d, 0.07), 0.07, 1);
        }
      }
      rug.settle(dt);
    }
  };
}
const bearFront = 1;
function pluck(cake, c, rad) {
  cake.traverse((o) => {
    if (!o.isMesh || !o.material.map?.image) return;
    const g = o.geometry, P = g.attributes.position, U = g.attributes.uv, I = g.index, im = o.material.map.image, k = 1024, cv = document.createElement("canvas");
    cv.width = cv.height = k;
    const x = cv.getContext("2d", { willReadFrequently: true });
    x.drawImage(im, 0, 0, k, k);
    const d = x.getImageData(0, 0, k, k).data, p = new T.Vector3(), keep = [];
    const near = (v) => {
      p.fromBufferAttribute(P, v).applyMatrix4(o.matrixWorld);
      return Math.hypot(p.x - c.x, p.z - c.z) < rad && p.y > c.y - 0.016;
    }, high = (v) => {
      p.fromBufferAttribute(P, v).applyMatrix4(o.matrixWorld);
      return p.y > 0.773 && p.z < 0.834 && Math.hypot(p.x - c.x, p.z - c.z) < rad + 4e-3;
    }, tint = (v) => {
      const a = Math.min(k - 1, Math.max(0, Math.floor(U.getX(v) % 1 * k))), b = Math.min(k - 1, Math.max(0, Math.floor((o.material.map.flipY ? 1 - U.getY(v) : U.getY(v)) * k))), q = (b * k + a) * 4;
      return d[q] - d[q + 1] > 58 || d[q + 1] > d[q] - 6 && d[q + 1] > d[q + 2] + 12 && d[q] < 150 || d[q] + d[q + 1] + d[q + 2] < 225 || d[q] - d[q + 2] < 30;
    };
    for (let t = 0; t < I.count; t += 3) {
      const a = I.getX(t), b = I.getX(t + 1), e = I.getX(t + 2);
      if ((near(a) || near(b) || near(e)) && tint(a) + tint(b) + tint(e) >= 1) continue;
      if (high(a) && high(b) && high(e)) continue;
      keep.push(a, b, e);
    }
    g.setIndex(keep);
  });
}
function eighteen(light) {
  const g = new T.Group();
  g.name = "candle_18";
  const gold = new T.ShaderMaterial({
    uniforms: { room: roomShot, ready: roomReady },
    vertexShader: "varying vec3 w,n,l;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;l=position;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",
    fragmentShader: `uniform samplerCube room;uniform float ready;varying vec3 w,n,l;float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}
    void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);vec3 c=floor(l*2600.);N=normalize(N+(vec3(h(c),h(c+7.),h(c+13.))-.5)*.16);vec3 R=reflect(-V,N);
      vec3 e=mix(vec3(.4),min(texture(room,R,2.4).rgb,vec3(1.4)),ready);float lum=dot(e,vec3(.35,.45,.2));float top=.5+.5*N.y,face=max(0.,dot(N,V));
      vec3 g=mix(vec3(.105,.034,.004),vec3(.74,.345,.052),smoothstep(.18,1.12,.50*top+.42*face+.50*lum));g+=vec3(1.,.74,.34)*pow(max(0.,dot(R,normalize(vec3(.25,.85,-.5)))),34.)*.95;g+=vec3(1.,.36,.07)*pow(1.-face,3.)*.22;
      g+=vec3(1.,.9,.6)*step(.985,h(c+3.))*pow(max(0.,dot(N,V)),3.)*.40;gl_FragColor=vec4(g*.92,1.);
      #include <colorspace_fragment>
    }`
  });
  const add = (geo, m, x, y, z = 0, rz = 0) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.rotation.z = rz;
    o.raycast = () => {
    };
    g.add(o);
    return o;
  };
  const pill = (r, len) => new T.CapsuleGeometry(r, len, 10, 24), B = 65e-4;
  const one = new T.Group(), eight = new T.Group();
  for (const [q, x, a] of [[one, -0.015, 0], [eight, 85e-4, 0]]) {
    q.position.set(x, 0, 0);
    q.rotation.z = a;
    g.add(q);
  }
  const put = (q, geo, m, x, y, z = 0, rz = 0) => {
    const o = add(geo, m, x, y, z, rz);
    q.add(o);
    return o;
  };
  put(one, pill(46e-4, 0.03), gold, 0, B + 0.0196);
  put(one, pill(4e-3, 72e-4), gold, -45e-4, B + 0.0316, 0, -0.86);
  put(one, pill(4e-3, 0.011), gold, 0, B + 4e-3, 0, Math.PI / 2);
  put(eight, new T.TorusGeometry(88e-4, 46e-4, 20, 48), gold, 0, B + 0.0134);
  put(eight, new T.TorusGeometry(7e-3, 42e-4, 20, 48), gold, 0, B + 0.029);
  const std = (o) => new T.MeshStandardMaterial({ roughness: 0.6, metalness: 0, ...o }), pink = std({ color: 15772075, roughness: 0.4 }), cream = std({ color: 15127213, roughness: 0.75 }), soft = new T.Group();
  g.add(soft);
  const s = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => {
    const o = add(geo, m, x, y, z, rz);
    o.scale.set(sx, sy, sz);
    soft.add(o);
  };
  const ball = new T.SphereGeometry(36e-4, 20, 14);
  s(ball, pink, 0.0125, B + 0.0212, 48e-4, 1.25, 0.95, 0.55, 0.45);
  s(ball, pink, 5e-3, B + 0.0216, 48e-4, 1.25, 0.95, 0.55, -0.45);
  s(ball, pink, 88e-4, B + 0.021, 56e-4, 0.52, 0.55, 0.6);
  s(ball, pink, 7e-3, B + 0.0172, 5e-3, 0.42, 1.05, 0.35, -0.35);
  s(ball, pink, 0.0108, B + 0.017, 5e-3, 0.42, 1.05, 0.35, 0.35);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2;
    s(new T.SphereGeometry(62e-4, 18, 12), cream, -2e-3 + Math.cos(a) * 0.0165, 12e-4, Math.sin(a) * 66e-4, 1.05, 0.62, 1);
  }
  s(new T.SphereGeometry(75e-4, 18, 12), cream, -2e-3, -5e-4, 0, 2.6, 0.55, 1.25);
  const stick = new T.CylinderGeometry(12e-4, 12e-4, 0.012, 10);
  add(stick, gold, -0.015, 4e-3);
  add(stick, gold, 85e-4, 4e-3);
  const dark = new T.MeshBasicMaterial({ color: 1839628 }), w = new T.CylinderGeometry(4e-4, 5e-4, 6e-3, 6);
  put(one, w, dark, 0, B + 0.0415);
  put(eight, w, dark, 0, B + 0.0425);
  g.updateMatrixWorld(true);
  g.userData.tips = [one.localToWorld(new T.Vector3(0, B + 0.0432, 0)), eight.localToWorld(new T.Vector3(0, B + 0.0442, 0))];
  light.adopt(soft, { label: () => "table:摆件", bake: "none" });
  return g;
}
const SOCK = ["袜子里没有糖，\n有一张写给你的小纸条。\n\n这一年辛苦啦。\n冷的时候，\n就回这间小屋烤烤火。", "这一只装的是好运气。\n不用拆，揣进兜里就能带走。\n\n愿你想见的人，\n都在来见你的路上。"];
function mailbox(paper, Sound, done) {
  const el = document.createElement("div");
  el.id = "mail";
  el.hidden = true;
  el.innerHTML = '<div class="env"><div class="in"></div><div class="sheet"><p></p></div><div class="pocket"></div><div class="flap"></div><div class="wax l"></div><div class="wax r"></div></div>';
  document.body.appendChild(el);
  const css = document.createElement("style");
  css.textContent = `
  #mail{position:fixed;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;background:#120805a8;backdrop-filter:blur(7px);opacity:0;transition:opacity .45s;cursor:pointer;perspective:1500px}
  #mail[hidden]{display:none}#mail.on{opacity:1}
  #mail .env{--w:min(440px,78vw);position:relative;width:var(--w);height:calc(var(--w)*.948);transform:translateY(3vh) scale(.72);transition:transform .8s cubic-bezier(.2,.8,.2,1);transform-style:flat;isolation:isolate}
  #mail.on .env{transform:translateY(7vh) scale(1)}
  #mail .env>div{position:absolute;inset:0}
  #mail .in{background:linear-gradient(#8d7350,#b79f76 60%);border-radius:3px;box-shadow:0 26px 60px #0009}
  #mail .pocket{background:radial-gradient(circle at 49.2% 53.5%,#d6c6a2 0 19.5%,#d6c6a200 25%),var(--img) 0 0/100% 100%;clip-path:polygon(0 1.2%,38% 48%,49.5% 60%,61% 48%,100% 1.2%,100% 100%,0 100%);z-index:3}
  #mail .flap{background:radial-gradient(circle at 49.2% 53.5%,#e3d4b6 0 19%,#e3d4b600 21.5%),var(--img) 0 0/100% 100%;clip-path:polygon(0 0,100% 0,61% 47.4%,49.5% 59.5%,38% 47.4%);transform-origin:50% 0;transform:scaleY(1);z-index:4;transition:transform .85s cubic-bezier(.5,0,.3,1),filter .85s,z-index 0s .4s;filter:drop-shadow(0 4px 4px #0006)}
  #mail .wax{background:var(--img) 0 0/100% 100%;z-index:5;transition:transform .9s cubic-bezier(.3,0,.6,1),opacity .5s .45s}
  #mail .wax.l{clip-path:polygon(36% 47%,38% 41%,43% 38.6%,49% 38.4%,50.4% 43%,47.6% 48%,51% 53%,48% 58%,50.6% 63%,49.4% 68.2%,44% 66.6%,38.6% 62%,36% 55%)}
  #mail .wax.r{clip-path:polygon(49% 38.4%,55% 39.4%,59.5% 43.6%,62.4% 51%,61.4% 58.4%,57% 64.4%,51.6% 68%,49.4% 68.2%,50.6% 63%,48% 58%,51% 53%,47.6% 48%,50.4% 43%)}
  #mail.crack .wax.l{transform:translate(-9%,16%) rotate(-24deg);opacity:0}#mail.crack .wax.r{transform:translate(10%,19%) rotate(29deg);opacity:0}
  #mail.lift .flap{transform:scaleY(-1);filter:brightness(.78);z-index:1}
  #mail .env .sheet{inset:3% 4% auto;height:94%;background:url(${paper}) 0 0/100% 100%;z-index:2;transition:transform 1s cubic-bezier(.35,.1,.2,1);display:flex;align-items:center;justify-content:center}
  #mail.rise .sheet{transform:translateY(-58%)}
  #mail.read .sheet{transform:translateY(-9%) scale(1.14);z-index:7}
  #mail.read .env>div:not(.sheet){opacity:0;transition:opacity .6s}
  #mail p{margin:0;padding:19% 16% 0;white-space:pre-wrap;text-align:center;color:#5a3426;font:calc(var(--w)*.046)/1.8 "Kaiti SC","STKaiti","KaiTi","Songti SC",serif;opacity:0;transition:opacity 1.1s .35s}
  #mail p img{display:block;width:auto;height:1.25em;aspect-ratio:9/5;margin:.25em 29% 0 auto;image-rendering:pixelated}
  #mail p.short{padding:19% 9% 0;font-size:calc(var(--w)*.046);line-height:1.8}#mail p.long{padding:23% 12% 0;font-size:calc(var(--w)*.0385);line-height:1.66}#mail p.long img{display:inline-block;vertical-align:-.25em;margin:0 0 0 .5em}
  #mail.slip .env>div:not(.sheet){opacity:0;transition:none}#mail.slip .sheet{transform:translateY(46%) scale(.5) rotate(-5deg)}#mail.slip.read .sheet{transform:translateY(-9%) scale(1.14)}
  #mail.read p{opacity:1}`;
  document.head.appendChild(css);
  el.style.setProperty("--img", "url(" + paper.replace("top_paper.webp", "top_envelope.jpg") + ")");
  {
    const p = el.querySelector("p"), i = new Image(36, 20);
    p.textContent = MAIL;
    i.src = new URL("./stamp.svg", import.meta.url).href;
    i.alt = "";
    p.append(i);
  }
  let own = null;
  const crab = new Image(36, 20);
  crab.src = new URL("./stamp.svg", import.meta.url).href;
  crab.alt = "";
  let timers = [];
  const at = (ms, f) => timers.push(setTimeout(f, ms));
  function close() {
    timers.forEach(clearTimeout);
    timers = [];
    el.classList.remove("on");
    setTimeout(() => {
      el.hidden = true;
      el.className = "";
      if (own) {
        el.querySelector("p").replaceChildren(...own);
        el.querySelector("p").className = "";
        own = null;
      }
      done();
    }, 460);
  }
  el.addEventListener("click", () => {
    if (el.classList.contains("read")) close();
  });
  window.addEventListener("keydown", (e) => {
    if (el.hidden) return;
    e.stopImmediatePropagation();
    if (e.code === "Escape") close();
  }, true);
  return {
    slip(text) {
      if (!el.hidden) return;
      const long = text.split("\n").length > 6;
      const p = el.querySelector("p");
      p.className = long ? "long" : "short";
      own = [...p.childNodes];
      p.replaceChildren(text, crab);
      el.hidden = false;
      el.className = "slip";
      void el.offsetWidth;
      el.classList.add("on");
      Sound.play("duvet_fold", 0.45);
      at(260, () => el.classList.add("read"));
    },
    open() {
      if (!el.hidden) return;
      el.hidden = false;
      el.className = "";
      void el.offsetWidth;
      el.classList.add("on");
      Sound.play("duvet_fold", 0.4);
      at(950, () => {
        el.classList.add("crack");
        Sound.play("light_switch", 0.7);
      });
      at(1550, () => {
        el.classList.add("lift");
        Sound.play("duvet_fold", 0.45);
      });
      at(2350, () => el.classList.add("rise"));
      at(3350, () => {
        el.classList.add("read");
        Sound.play("duvet_fold", 0.3);
      });
    }
  };
}

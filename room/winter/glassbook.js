import * as T from "three";
const W = 1536, H = 1044, PW = 5.3, PH = 3.6, AT = [4.988, 1.95, -1.8], DIR = "./winter/glass/";
const SETS = { st: [8, 6, 256, 256, [[244, 234], [244, 229], [244, 240], [215, 244], [211, 244], [244, 203], [244, 238], [242, 244], [215, 244], [244, 229], [244, 232], [244, 228], [244, 227], [206, 244], [244, 185], [243, 244], [173, 244], [151, 244], [210, 244], [244, 217], [244, 204], [244, 217], [244, 229], [235, 244], [244, 224], [215, 244], [244, 137], [244, 195], [205, 244], [126, 244], [192, 244], [131, 244], [244, 150], [201, 244], [244, 193], [192, 244], [175, 244], [203, 244], [244, 238], [244, 235], [244, 158], [160, 244], [244, 139], [124, 244], [244, 228]]], br: [2, 1, 640, 640, [[587, 632], [513, 632]]], cat: [8, 2, 256, 256, [[246, 232], [215, 246], [246, 203], [246, 206], [246, 232], [228, 246], [237, 246], [246, 207], [230, 246], [238, 246], [224, 246], [246, 170], [200, 246], [182, 246], [189, 246], [246, 136]]], face: [9, 2, 256, 256, [[246, 138], [246, 190], [246, 211], [246, 164], [233, 246], [222, 246], [246, 122], [246, 140], [246, 232], [246, 201], [246, 238], [226, 246], [246, 238], [200, 246], [246, 170], [246, 172], [246, 200], [246, 141]]], xm: [11, 1, 256, 256, [[246, 244], [182, 246], [246, 240], [239, 246], [246, 218], [187, 246], [246, 171], [246, 192], [207, 246], [190, 246], [246, 226]]], fr: [6, 2, 420, 512, [[372, 502], [345, 502], [392, 502], [367, 502], [370, 502], [377, 502], [410, 308], [410, 317], [410, 399], [402, 502], [410, 345], [408, 502]]], ln: [1, 7, 1280, 200, [[1270, 172], [1157, 190], [1270, 161], [1270, 174], [1270, 131], [1270, 179], [1270, 149]]] };
const KINDS = { big: ["大树", ["br"]], xm: ["圣诞", ["xm", "st"]], cat: ["小猫", ["cat"]], face: ["表情", ["face"]], fr: ["信纸", ["fr"]], ln: ["花边", ["ln"]] };
const FONTS = { zhimang: ["行书"], caveat: ["Caveat"], reenie: ["Reenie"] }, CN = { zhimang: 1 };
const KEY = "glassbook3";
const CALM = 180;
const clamp = T.MathUtils.clamp, mk = (w = W, h = H) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
export const gbNight = { value: 0 };
export function glassBook(scene, camera, renderer, outdoors = []) {
  const dark = gbNight;
  for (const q of new Set(outdoors.map((o) => o.material))) {
    if (q.isShaderMaterial) continue;
    const was = q.onBeforeCompile;
    q.onBeforeCompile = (a, b) => {
      was?.call(q, a, b);
      a.uniforms.gbDark = dark;
      a.fragmentShader = "uniform float gbDark;\n" + a.fragmentShader.replace("#include <opaque_fragment>", `{vec3 C=diffuseColor.rgb;float warm=smoothstep(-.02,.22,C.r-C.b*.92)*smoothstep(.16,.55,C.r),hot=smoothstep(.62,.95,min(C.r,C.g));float keep=max(warm,hot);outgoingLight*=mix(vec3(1.),mix(vec3(.030,.034,.050),vec3(1.45,1.18,.92),keep),gbDark);}
      #include <opaque_fragment>`);
    };
    q.customProgramCacheKey = () => "gb" + q.uuid;
    q.needsUpdate = true;
  }
  const M = mk(), K = mk(), m = M.getContext("2d"), k = K.getContext("2d"), mt = new T.CanvasTexture(M), kt = new T.CanvasTexture(K);
  kt.colorSpace = T.SRGBColorSpace;
  for (const t of [mt, kt]) {
    t.generateMipmaps = false;
    t.minFilter = T.LinearFilter;
  }
  const bg = new T.WebGLRenderTarget(640, 400, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter });
  const U = { wipe: { value: mt }, ink: { value: kt }, bg: { value: bg.texture }, fog: { value: 0 }, night: gbNight, show: { value: 0 }, t: { value: 0 } };
  const pane = new T.Mesh(new T.PlaneGeometry(PW, PH), new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    uniforms: U,
    vertexShader: "varying vec2 v;varying vec4 c;void main(){v=uv;c=gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v;varying vec4 c;uniform sampler2D wipe,ink,bg;uniform float fog,show,t,night;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    vec4 drop(vec2 q,float s,float keep,float big){vec2 g=q*s,i=floor(g),f=fract(g);if(h(i+s)>keep)return vec4(0.);vec2 o=vec2(.3+.4*h(i+3.),.3+.4*h(i+9.));float r=big*(.4+.6*h(i+21.));vec2 n=(f-o)/r;float th=(h(i+33.)-.5)*1.5;n=mat2(cos(th),sin(th),-sin(th),cos(th))*n;n.x*=1.05+.75*h(i+5.);n.y*=.72;n+=.22*vec2(sin(n.y*3.+h(i)*9.),cos(n.x*3.+h(i+2.)*9.));float d=length(n);return vec4(n,smoothstep(1.,.84,d),d);}
    void main(){vec2 q=v*vec2(${(PW / PH).toFixed(4)},1.),s=c.xy/c.w*.5+.5;float w=texture2D(wipe,v).a;w=smoothstep(.12,.85,w);
      vec2 j=(vec2(ns(q*90.),ns(q*90.+40.))-.5)*.006;
      vec3 blur=textureLod(bg,s+j,4.6).rgb*.55+textureLod(bg,s+j,3.4).rgb*.45;
      float thick=.50+.10*ns(q*4.)+.04*ns(q*120.)+.12*smoothstep(.45,0.,v.y)+.08*smoothstep(.34,.5,abs(v.x-.5));
      vec3 col=mix(blur,mix(vec3(.60,.625,.69),vec3(.150,.153,.160),night),thick);
      
      float run=smoothstep(.84,.98,ns(vec2(q.x*120.,q.y*5.+3.)))*smoothstep(.45,.80,ns(vec2(q.x*8.,q.y*2.+4.)));
      col=mix(col,textureLod(bg,s,2.2).rgb,run*.20);
      float dry=ns(vec2(q.x*26.+q.y*9.,q.y*210.-q.x*60.));float a=1.-w*(1.-.34*smoothstep(.62,.9,dry)*smoothstep(1.,.2,texture2D(wipe,v).a*.75));
      vec3 add=vec3(0.);float wetK=0.;
      for(int k=0;k<3;k++){vec4 d=k==0?drop(q,34.,.07,.17):k==1?drop(q+3.7,62.,.11,.21):drop(q+9.1,118.,.16,.27);float on=d.z*(1.-.85*w)*.50;if(on<.01)continue;
        vec3 seen=textureLod(bg,clamp(s-d.xy*vec2(.030,.060),.002,.998),1.6).rgb;float lo=smoothstep(.35,1.,d.w);
        vec3 dc=mix(seen*(1.04-.60*lo*smoothstep(-.5,.9,d.y)),col*.62,.35*night);float edge=smoothstep(.45,.88,d.w)*smoothstep(1.,.90,d.w);
        dc+=vec3(.80,.86,.95)*mix(.9,.42,night)*(edge*smoothstep(-.1,.85,dot(normalize(d.xy+1e-4),normalize(vec2(-.5,.85))))+.55*edge*smoothstep(.55,1.,dot(normalize(d.xy+1e-4),normalize(vec2(.55,-.8))))+smoothstep(.22,.04,length(d.xy-vec2(-.30,.40)))*.8);
        col=mix(col,dc,on);a=max(a,on);}
      float rim=4.*w*(1.-w);vec3 lip=textureLod(bg,s+vec2(0.,.02),2.).rgb;float up=texture2D(wipe,v+vec2(-.0012,.0026)).a-texture2D(wipe,v-vec2(-.0012,.0026)).a;   
      float lipD=clamp(-up,0.,1.)*smoothstep(.05,.5,w),lipL=clamp(up,0.,1.);add+=(lip*.5+vec3(.10))*lipL*.50;float sh=clamp(lipD*.62+w*.10,0.,.7);col=mix(col,col*.0+lip*.10,(1.-step(.5,1.-w))*1.);a=max(a,sh);
      a*=fog;vec4 i=texture2D(ink,v);float lum=max(i.r,i.g)*i.a;float tw=smoothstep(.55,.95,lum)*(.25+.55*sin(t*1.7+ns(q*24.)*26.));
      float bulb=smoothstep(.62,1.,lum);vec3 lit=i.rgb*i.a*show*vec3(1.,.86,.66)*(mix(.20,.22,night)+mix(.55,1.05,night)*bulb*(.6+tw));
      gl_FragColor=vec4(col*a+add*fog+lit,min(1.,a+i.a*show*.30*(1.-a)));}`
  }));
  pane.position.set(...AT);
  pane.rotation.y = -Math.PI / 2;
  pane.renderOrder = 7;
  pane.visible = false;
  pane.raycast = () => {
  };
  scene.add(pane);
  const ink = { night: 0 };
  let items = [], free = [], sel = null, on = false, tool = "text", dm = true, dk = true, done = null, dusk = false, idle = 0, font = "zhimang";
  const img = {}, imgs = { st: "glass_lines.webp", br: "glass_brush.webp", xm: "glass_xm.webp", cat: "glass_cat.webp", face: "glass_face.webp", fr: "glass_fr.webp", ln: "glass_ln.webp" }, ready = {};
  const load = (n) => img[n] ??= new Promise((r) => {
    const i = new Image();
    i.onload = () => {
      ready[n] = i;
      dm = dk = true;
      r(i);
    };
    i.onerror = () => r(null);
    i.src = DIR + imgs[n];
  });
  const faces = {}, inked = /* @__PURE__ */ new Set(), face = (f) => faces[f] ??= (async () => {
    const F = new FontFace("gb_" + f, `url(${DIR}hand_${f}.woff2)`, f === "caveat" ? { weight: "400 700" } : {});
    await F.load();
    document.fonts.add(F);
    inked.add(f);
    for (const i of items) if (i.f === f) i.c = null;
    dm = dk = true;
  })().catch(() => {
    delete faces[f];
    inked.add(f);
    dm = dk = true;
  });
  const save = () => {
    idle = 0;
  };
  try {
    localStorage.removeItem(KEY);
  } catch {
  }
  const fetchSaved = () => {
    for (const i of items) {
      if (i.t === "text") face(i.f);
      else load(i.t);
    }
  };
  function face2d(i) {
    if (i.c) return i.c;
    if (i.t === "text") {
      if (!inked.has(i.f)) return null;
      const F = `${i.f === "caveat" ? 700 : 400} 150px "gb_${i.f}","gb_${CN[i.f] ? i.f : "zhimang"}",cursive`, g0 = mk(8, 8).getContext("2d");
      g0.font = F;
      const rows = i.s.split("\n"), lh = 176, pad = 46, ws = rows.map((r) => g0.measureText(r).width), w2 = Math.ceil(Math.max(40, ...ws) + pad * 2), h2 = lh * rows.length + pad * 2, c2 = mk(w2, h2), g = c2.getContext("2d");
      g.font = F;
      g.textBaseline = "middle";
      const ch2 = [];
      rows.forEach((r, n2) => {
        let x = (w2 - ws[n2]) / 2, y = pad + lh * (n2 + 0.5);
        const chars = [...r];
        let acc = "";
        for (const q of chars) {
          const a = g0.measureText(acc).width;
          acc += q;
          ch2.push([x + a, y - lh / 2, g0.measureText(acc).width - a, lh]);
        }
        g.fillStyle = "#fff";
        g.shadowColor = "#fff";
        g.shadowBlur = 3;
        g.fillText(r, x, y);
        if (i.f !== "zhimang") {
          g.lineWidth = i.f === "reenie" ? 6 : 2.4;
          g.strokeStyle = "#fff";
          g.strokeText(r, x, y);
        }
      });
      i.c = { cv: c2, w: w2, h: h2, ch: ch2 };
      return i.c;
    }
    const A = ready[i.t];
    if (!A) return null;
    const [n, , cw, ch, z] = SETS[i.t], [w, h] = z[i.n], c = mk(w + 8, h + 8);
    c.getContext("2d").drawImage(A, i.n % n * cw + (cw - w) / 2, Math.floor(i.n / n) * ch + (ch - h) / 2, w, h, 4, 4, w, h);
    return i.c = { cv: c, w: w + 8, h: h + 8 };
  }
  const dur = (i) => i.t === "text" ? Math.max(0.8, [...i.s].length * 0.34) : 1.5;
  function put(g, i) {
    const c = face2d(i);
    if (!c) return;
    const p = clamp(i.p / dur(i), 0, 1);
    g.save();
    g.translate(i.x, i.y);
    g.rotate(i.r);
    g.scale(i.z, i.z);
    if (p < 1 && i.t === "text") {
      const n = c.ch.length;
      g.beginPath();
      c.ch.forEach(([x, y, w, h], q) => {
        const e = clamp(p * n * 1.04 - q, 0, 1);
        if (e <= 0) return;
        const L = x - c.w / 2 - (q ? 6 : 50), Wd = (w + (q === n - 1 ? 60 : 12) + (q ? 6 : 50)) * e;
        g.moveTo(L, y - c.h / 2 - 60);
        g.lineTo(L + Wd + 26 * e, y - c.h / 2 - 60);
        g.lineTo(L + Wd - 26 * (1 - e), y + h - c.h / 2 + 60);
        g.lineTo(L, y + h - c.h / 2 + 60);
      });
      g.clip("nonzero");
    } else if (p < 1) {
      g.beginPath();
      g.rect(-c.w / 2, -c.h / 2, c.w, c.h * (p * 1.04));
      g.clip();
    }
    g.drawImage(c.cv, -c.w / 2, -c.h / 2);
    g.restore();
    if (i.d) {
      const e = i.g || 0;
      if (e > 0) {
        g.save();
        g.strokeStyle = "#fff";
        g.lineCap = "round";
        for (const [u, v, len] of i.d) {
          const l = len * 0.45 * (1 - Math.exp(-e * 0.22)), cs = Math.cos(i.r), sn = Math.sin(i.r), X = u * c.w * i.z, Y = v * c.h * i.z, x = i.x + X * cs - Y * sn, y = i.y + X * sn + Y * cs;
          g.lineWidth = 2.4;
          g.globalAlpha = 0.42;
          g.beginPath();
          g.moveTo(x, y);
          g.bezierCurveTo(x + 2, y + l * 0.3, x - 2, y + l * 0.6, x + 0.8, y + l);
          g.stroke();
          g.globalAlpha = 0.6;
          g.fillStyle = "#fff";
          g.beginPath();
          g.ellipse(x + 0.8, y + l, 2, 3, 0, 0, 7);
          g.fill();
        }
        g.restore();
      }
    }
  }
  function paint() {
    if (dm) {
      m.clearRect(0, 0, W, H);
      m.save();
      m.strokeStyle = "#fff";
      m.lineCap = m.lineJoin = "round";
      m.shadowBlur = 9;
      m.shadowColor = "#fff";
      for (const f of free) {
        m.lineWidth = f.w;
        m.beginPath();
        f.q.forEach(([x, y], n) => n ? m.lineTo(x, y) : m.moveTo(x, y));
        if (f.q.length === 1) m.lineTo(f.q[0][0] + 0.1, f.q[0][1]);
        m.stroke();
      }
      m.restore();
      for (const i of items) put(m, i);
      mt.needsUpdate = true;
      dm = false;
    }
    if (dk) {
      k.clearRect(0, 0, W, H);
      if (on && sel) {
        const c = face2d(sel);
        if (c) {
          k.save();
          k.translate(sel.x, sel.y);
          k.rotate(sel.r);
          const w = c.w * sel.z + 10, h = c.h * sel.z + 10;
          k.strokeStyle = "rgba(255,240,214,.85)";
          k.lineWidth = 2.4;
          k.setLineDash([11, 9]);
          k.beginPath();
          k.roundRect(-w / 2, -h / 2, w, h, 14);
          k.stroke();
          k.restore();
        }
      }
      kt.needsUpdate = true;
      dk = false;
    }
  }
  const ray = new T.Raycaster(), uv = new T.Vector2(), wall = new T.Plane(new T.Vector3(1, 0, 0), -AT[0]), hit = new T.Vector3(), ps = /* @__PURE__ */ new Map();
  let grab = null, pinch = null;
  const at = (x, y) => {
    uv.set(2 * x / innerWidth - 1, 1 - 2 * y / innerHeight);
    ray.setFromCamera(uv, camera);
    const p = ray.ray.intersectPlane(wall, hit);
    return p ? [((p.z - AT[2]) / PW + 0.5) * W, (0.5 - (p.y - AT[1]) / PH) * H] : null;
  };
  const inside = (i, [x, y], pad = 14) => {
    const c = face2d(i);
    if (!c) return false;
    const dx = x - i.x, dy = y - i.y, a = Math.cos(-i.r), b = Math.sin(-i.r);
    return Math.abs(dx * a - dy * b) < c.w * i.z / 2 + pad && Math.abs(dx * b + dy * a) < c.h * i.z / 2 + pad;
  };
  const area = (i) => {
    const c = face2d(i);
    return c ? c.w * c.h * i.z * i.z : 1e9;
  };
  const pick = (i) => {
    sel = i;
    dk = true;
    ui();
  }, mark = (i) => {
    dm = dk = true;
  };
  const limits = (i) => i.t === "text" ? [0.14, 2.2] : [0.2, 2.8];
  function grow(i, f) {
    const [a, b] = limits(i);
    i.z = clamp(i.z * f, a, b);
    mark(i);
    save();
  }
  function drop(i) {
    items = items.filter((q) => q !== i);
    if (sel === i) sel = null;
    dm = dk = true;
    save();
    ui();
  }
  function down(id, x, y) {
    idle = 0;
    const q = at(x, y);
    if (!q) return;
    ps.set(id, [x, y]);
    document.activeElement?.blur?.();
    if (ps.size === 2 && sel) {
      const [a, b] = [...ps.values()];
      pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), a: Math.atan2(b[1] - a[1], b[0] - a[0]), z: sel.z, r: sel.r };
      grab = null;
      return;
    }
    if (tool === "free") {
      sel = null;
      dk = true;
      free.push({ w: Math.round(22), q: [q.map(Math.round)] });
      grab = { line: free.at(-1) };
      dm = true;
      ui();
      return;
    }
    const i = sel && inside(sel, q, 26) ? sel : items.filter((i2) => inside(i2, q, 4)).sort((a, b) => area(a) - area(b))[0];
    if (i) {
      items.splice(items.indexOf(i), 1);
      items.push(i);
      grab = { i, dx: i.x - q[0], dy: i.y - q[1] };
    }
    pick(i || null);
  }
  function move(id, x, y) {
    if (!ps.has(id)) return;
    idle = 0;
    ps.set(id, [x, y]);
    if (pinch && ps.size >= 2 && sel) {
      const [a, b] = [...ps.values()], [lo, hi] = limits(sel);
      sel.z = clamp(pinch.z * Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.max(20, pinch.d), lo, hi);
      sel.r = pinch.r + Math.atan2(b[1] - a[1], b[0] - a[0]) - pinch.a;
      mark(sel);
      return;
    }
    const q = at(x, y);
    if (!q || !grab) return;
    if (grab.line) {
      const L = grab.line.q, l = L.at(-1);
      if (Math.hypot(l[0] - q[0], l[1] - q[1]) > 3) {
        L.push(q.map(Math.round));
        dm = true;
      }
      return;
    }
    grab.i.x = q[0] + grab.dx;
    grab.i.y = q[1] + grab.dy;
    mark(grab.i);
  }
  function up(id) {
    if (!ps.delete(id)) return;
    if (ps.size < 2) pinch = null;
    if (grab?.i && (grab.i.x < -10 || grab.i.x > W + 10 || grab.i.y < -10 || grab.i.y > H + 10)) drop(grab.i);
    if (!ps.size) grab = null;
    save();
  }
  function wheel(d) {
    if (!on || !sel) return false;
    grow(sel, Math.exp(-d * 14e-4));
    return true;
  }
  function add(o) {
    const c = at(innerWidth * 0.5, innerHeight * 0.4) || [W / 2, H / 2], n = items.length;
    const i = { r: 0, z: 1, p: 0, x: clamp(c[0] + (o.t === "text" ? 20 * (n % 4) : Math.cos(n * 2.4) * (90 + 42 * (n % 6))), 120, W - 120), y: clamp(c[1] + (o.t === "text" ? 70 * (n % 3) : Math.sin(n * 2.4) * (60 + 26 * (n % 6))), 120, H - 120), ...o };
    items.push(i);
    const f = face2d(i);
    if (i.t === "text" && f) i.z = clamp(600 / f.w, 0.3, 0.85);
    i.z = { st: 0.95, xm: 1, cat: 1, face: 0.95, br: 0.86, fr: 1.25, ln: 0.62 }[i.t] ?? i.z;
    i.d = [[-0.31 + 0.1 * Math.random(), 0.09, 40 + 60 * Math.random()], [0.02 + 0.2 * Math.random(), 0.12, 70 + 90 * Math.random()], [0.36 * Math.random() + 0.05, 0.09, 24 + 40 * Math.random()]].slice(0, i.t === "text" ? 3 : 2);
    sel = i;
    mark(i);
    save();
    ui();
    return i;
  }
  async function write(s) {
    s = s.trim();
    if (!s) return;
    box.classList.add("busy");
    if (!CN[font] && /[^\x00-\x7f]/.test(s)) await face("zhimang");
    await face(font);
    box.classList.remove("busy");
    add({ t: "text", s: s.slice(0, 60), f: font });
  }
  const box = document.createElement("div");
  box.id = "gb";
  box.hidden = true;
  const B = (t, f, c = "") => {
    const b = document.createElement("button");
    b.textContent = t;
    b.className = c;
    b.onclick = f;
    return b;
  }, row = (c, ...q) => {
    const d = document.createElement("div");
    d.className = c;
    d.append(...q);
    return d;
  };
  const tabs = { text: "写字", st: "图案", free: "自己画" }, tb = {};
  for (const [n, t] of Object.entries(tabs)) tb[n] = B(t, () => {
    tool = n;
    if (n === "free") sel = null;
    dk = true;
    ui();
  });
  const inp = document.createElement("textarea");
  inp.rows = 1;
  inp.maxLength = 60;
  inp.placeholder = "想写点什么";
  inp.setAttribute("aria-label", "写在玻璃上的字");
  inp.oninput = () => {
    if (sel?.t === "text") {
      sel.s = inp.value || " ";
      sel.c = null;
      sel.p = 99;
      mark(sel);
      save();
    }
  };
  const go = B("写上去", () => {
    const s = inp.value;
    if (sel?.t === "text") {
      sel.p = 0;
      mark(sel);
    } else write(s);
  }, "go"), fb = {};
  for (const [n, [t]] of Object.entries(FONTS)) {
    fb[n] = B(t, async () => {
      font = n;
      if (sel?.t === "text") {
        const i = sel;
        box.classList.add("busy");
        await face(n);
        box.classList.remove("busy");
        i.f = n;
        i.c = null;
        mark(i);
        save();
      }
      ui();
    }, "font");
    fb[n].style.fontFamily = `"gbt_${n}",cursive`;
  }
  const sway = row("tray words", row("line", inp, go), row("line chips", ...Object.values(fb)));
  const thumb = (t, n) => {
    const [c, r, w, h] = SETS[t], b = B("", () => load(t).then(() => add({ t, n })), "th " + t), f = (a, n2) => a > 1 ? n2 / (a - 1) * 100 : 50;
    b.dataset.bg = `url(${DIR}${imgs[t]})`;
    b.style.aspectRatio = w + "/" + h;
    b.style.backgroundSize = `${c * 100}% ${r * 100}%`;
    b.style.backgroundPosition = `${f(c, n % c)}% ${f(r, Math.floor(n / c))}%`;
    return b;
  };
  const kb = {}, kt2 = {};
  let kind = "big";
  for (const [q, [t, sets]] of Object.entries(KINDS)) {
    kb[q] = B(t, () => {
      kind = q;
      dk = true;
      ui();
    });
    kt2[q] = row("pics " + q, ...sets.flatMap((t2) => (SETS[t2]?.[4] || [0]).map((_, n) => thumb(t2, n))));
  }
  const stick = row("tray stick", row("line chips kinds", ...Object.values(kb)), ...Object.values(kt2)), tipf = row("tray tipf");
  tipf.textContent = "直接在玻璃上划";
  const one = row("one", B("小", () => sel && grow(sel, 1 / 1.14)), B("大", () => sel && grow(sel, 1.14)), B("左转", () => {
    if (sel) {
      sel.r -= 0.12;
      mark(sel);
      save();
    }
  }), B("右转", () => {
    if (sel) {
      sel.r += 0.12;
      mark(sel);
      save();
    }
  }), B("丢掉", () => sel && drop(sel)));
  const undo = B("退一步", () => {
    if (tool === "free" && free.length) {
      free.pop();
      dm = true;
      save();
    } else if (items.length) drop(items.at(-1));
  });
  let sure = 0;
  const wipe = B("全擦掉", () => {
    if (!sure) {
      wipe.textContent = "真擦？";
      sure = setTimeout(() => {
        sure = 0;
        wipe.textContent = "全擦掉";
      }, 2200);
      return;
    }
    clearTimeout(sure);
    sure = 0;
    wipe.textContent = "全擦掉";
    items = [];
    free = [];
    sel = null;
    dm = dk = true;
    save();
    ui();
  });
  const snap = B("拍下来", () => {
    sel = null;
    dk = true;
    ui();
    paint();
    globalThis.__snap = async (b) => {
      if (!b) return;
      const f = new File([b], "玻璃上.jpg", { type: "image/jpeg" });
      if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) {
        try {
          await navigator.share({ files: [f] });
          return;
        } catch (e) {
          if (e.name === "AbortError") return;
        }
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = f.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
    };
  });
  box.append(one, sway, stick, tipf, row("bar", ...Object.values(tb), Object.assign(document.createElement("i")), undo, wipe, snap, B("好了", () => done?.(), "go")));
  document.body.append(box);
  for (const e of ["keydown", "keyup", "pointerdown", "wheel"]) box.addEventListener(e, (q) => {
    idle = 0;
    q.stopPropagation();
  });
  box.addEventListener("pointermove", () => {
    idle = 0;
  });
  box.addEventListener("input", () => {
    idle = 0;
  });
  box.addEventListener("scroll", () => {
    idle = 0;
  }, true);
  const css = document.createElement("style");
  css.textContent = ["zhimang"].map((n) => `@font-face{font-family:gbt_${n};src:url(${DIR}tag_${n}.woff2)}`).join("") + ["caveat", "reenie"].map((n) => `@font-face{font-family:gbt_${n};src:url(${DIR}hand_${n}.woff2)}`).join("") + `
  #gb{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:4;width:min(820px,94vw);display:flex;flex-direction:column;gap:9px;align-items:center;font:14px/1 -apple-system,"PingFang SC",sans-serif;color:#f6e7cf}
  #gb[hidden],#gb [hidden]{display:none!important}#gb button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;border-radius:16px;padding:10px 13px;white-space:nowrap;min-height:36px}
  #gb .bar,#gb .tray,#gb .one{background:#24150ed6;border:1px solid #e9cfa533;border-radius:22px;backdrop-filter:blur(12px);box-sizing:border-box}
  #gb .bar,#gb .one{display:flex;align-items:center;padding:4px;max-width:100%;overflow-x:auto;scrollbar-width:none}#gb .bar i{width:1px;height:18px;background:#e9cfa540;margin:0 5px;flex:none}
  #gb .bar .on,#gb .chips .on{background:#f6dcb0;color:#3a2115}#gb .go{background:#a8383a;color:#fff3e2}#gb .tray{width:100%;padding:10px}
  #gb .line{display:flex;gap:8px;align-items:center}#gb .chips{margin-top:8px;overflow-x:auto;scrollbar-width:none}#gb textarea{flex:1;min-width:0;resize:none;border:0;outline:0;border-radius:15px;padding:10px 14px;font:16px/1.4 "PingFang SC",sans-serif;color:#3a2115;background:#fff5e4;height:43px;box-sizing:border-box}
  #gb .font{font-size:21px;padding:6px 13px;border:1px solid #e9cfa533}
  #gb .pics{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,64px);gap:6px;overflow-x:auto;justify-content:start}#gb .th{height:64px;padding:0;background:center/contain no-repeat;border-radius:12px;flex:none}#gb .th:hover{background-color:#ffffff1c}#gb .kinds{margin:0 0 9px}#gb .big,#gb .fr{grid-template-rows:134px!important;gap:12px}#gb .big .th,#gb .fr .th{height:134px}#gb .ln .th{height:38px;border-radius:8px}#gb .ln{grid-template-rows:repeat(3,38px)!important;gap:10px 16px}
  #gb .tipf{width:auto;padding:12px 20px}#gb.busy .go{opacity:.5}#hud.glass #footer{display:none}
  @media(max-width:560px){#gb .pics{grid-template-rows:repeat(2,54px)}#gb .th{height:54px}#gb .big,#gb .fr{grid-template-rows:114px!important}#gb .big .th,#gb .fr .th{height:114px}#gb button{padding:9px 10px}#gb .bar{flex-wrap:wrap;justify-content:center}#gb .bar i{width:100%;height:0;margin:0}}`;
  document.head.append(css);
  function ui() {
    box.hidden = !on;
    document.querySelector("#hud")?.classList.toggle("glass", on);
    for (const n in tb) tb[n].classList.toggle("on", n === tool);
    for (const n in kb) {
      kb[n].classList.toggle("on", n === kind);
      kt2[n].hidden = n !== kind;
    }
    if (on && tool === "st") {
      for (const b of kt2[kind].children) if (b.dataset.bg) {
        b.style.backgroundImage = b.dataset.bg;
        delete b.dataset.bg;
      }
    }
    sway.hidden = tool !== "text";
    stick.hidden = tool !== "st";
    tipf.hidden = tool !== "free";
    one.hidden = !sel;
    const tx = sel?.t === "text";
    if (tx && document.activeElement !== inp) inp.value = sel.s;
    if (!tx && document.activeElement !== inp && inp.dataset.of === "1") inp.value = "";
    inp.dataset.of = tx ? "1" : "";
    go.textContent = tx ? "重写一遍" : "写上去";
    const F = tx ? sel.f : font;
    for (const n in fb) fb[n].classList.toggle("on", n === F);
  }
  return {
    get active() {
      return on;
    },
    get empty() {
      return !items.length && !free.length;
    },
    set onDone(f) {
      done = f;
    },
    down,
    move,
    up,
    wheel,
    add,
    write,
    load,
    set(o) {
      if (o.font) font = o.font;
      if (o.tool) tool = o.tool;
      ui();
    },
    toggle() {
      on = !on;
      sel = null;
      grab = pinch = null;
      ps.clear();
      if (on) {
        pane.visible = true;
        load("br");
        fetchSaved();
      }
      dk = true;
      ui();
    },
    update(dt) {
      dark.value = 0;
      if (!pane.visible && items.length + free.length) pane.visible = true;
      if (!pane.visible) return;
      U.t.value += dt;
      const full = items.length + free.length > 0;
      U.fog.value = T.MathUtils.damp(U.fog.value, (on ? 1 : full ? 0.62 : 0) * (1 - Math.min(1, (dark.extra || 0) * 1.15)), 3.2, dt);
      ink.night = T.MathUtils.damp(ink.night, on ? 1 : 0, 1.4, dt);
      dusk = ink.night > 2e-3;
      U.show.value = T.MathUtils.damp(U.show.value, 1, 6, dt);
      for (const i of items) if (i.p < dur(i)) {
        i.p += dt;
        mark(i);
      }
      idle += dt;
      if (idle > CALM) {
        for (const i of items) if (i.d && (i.g || 0) < 22) {
          i.g = (i.g || 0) + dt;
          mark(i);
        }
      }
      if (dm || dk) paint();
      if (U.fog.value > 0.01) {
        const a = camera.aspect, w = 640, hh = Math.round(w / a);
        if (bg.height !== hh) bg.setSize(w, hh);
        const m0 = camera.layers.mask, t0 = renderer.getRenderTarget();
        camera.layers.set(3);
        renderer.setRenderTarget(bg);
        renderer.clear();
        renderer.render(scene, camera);
        renderer.setRenderTarget(t0);
        camera.layers.mask = m0;
      }
      if (!on && !full && U.fog.value < 4e-3 && !dusk) pane.visible = false;
    }
  };
}

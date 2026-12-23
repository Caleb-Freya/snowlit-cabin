import * as T from "three";
const D = "./winter/new1222/shelf/", V = T.Vector3, P = Math.PI;
const CLOCK = { at: [-4.2222, 1.42473, -2.9189], a: 0.0372, b: 0.0512 }, GLOBE = { c: [-4.252, 1.15054, -2.967], r: 0.063, s: 18e-5, y0: 1.033 };
const LAMPS = [[-4.2, 1.9498], [-4.186, 1.5918], [-4.186, 1.2938], [-4.186, 1.0008]];
export const GLOBE_BOX = [[-4.24, 1.13, -2.967], [0.14, 0.2, 0.15]];
const TEX = ["lm_books.webp", "books_atlas.webp", "bk_objs.webp", "globe_in.webp", "lm_case.webp"];
export async function loadShelf(glb) {
  const tl = new T.TextureLoader(), [model, ...tex] = await Promise.all([glb(D + "shelf_set.glb?v=pub1224d"), ...TEX.map((f) => tl.loadAsync(D + f + "?v=pub1224d"))]);
  return { model, tex: Object.fromEntries(TEX.map((f, i) => [f, tex[i]])) };
}
export function bookcase(scene, kit) {
  const g = new T.Group();
  g.name = "bookcase_set";
  const uK = { value: 1 }, tick = [];
  const tex = (f, srgb, flip) => {
    const t = kit.tex[f];
    if (srgb) t.colorSpace = T.SRGBColorSpace;
    t.flipY = flip;
    t.anisotropy = 8;
    return t;
  };
  const shine = (m, key, f) => {
    m.onBeforeCompile = (s) => {
      s.uniforms.uK = uK;
      f(s);
    };
    m.customProgramCacheKey = () => "书柜" + key;
    return m;
  };
  const DIM = "mix(vec3(.170,.140,.120),vec3(1.),uK)";
  const lm = tex("lm_books.webp", false, false), books = shine(new T.MeshBasicMaterial({ map: tex("books_atlas.webp", true, false) }), "书", (s) => {
    s.uniforms.lm = { value: lm };
    s.vertexShader = "attribute vec2 uv1;varying vec2 vB;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvB=uv1;");
    s.fragmentShader = "uniform float uK;uniform sampler2D lm;varying vec2 vB;\n" + s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      {vec3 l=pow(texture2D(lm,vB).rgb,vec3(2.2))*4.;diffuseColor.rgb*=(l*1.35+vec3(.070,.054,.040));float pk=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));if(pk>.30)diffuseColor.rgb*=(.30+.25*(1.-exp(-(pk-.30)/.40)))/pk;diffuseColor.rgb*=${DIM};}`);
  });
  const objs = shine(new T.MeshBasicMaterial({ map: tex("bk_objs.webp", false, false), side: T.DoubleSide }), "件", (s) => {
    s.fragmentShader = "uniform float uK;\n" + s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      diffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.2))*2.*.95;{float pk=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));if(pk>.26)diffuseColor.rgb*=(.26+.26*(1.-exp(-(pk-.26)/.42)))/pk;}diffuseColor.rgb*=${DIM};`);
  });
  kit.model.traverse((o) => {
    if (o.isMesh) {
      o.material = /books/.test(o.name + o.parent?.name) ? books : objs;
      o.raycast = () => {
      };
    }
  });
  g.add(kit.model);
  g.userData.ready = true;
  const face = new T.MeshBasicMaterial({ side: T.DoubleSide }), disc = new T.CircleGeometry(1, 28);
  for (const [x, y] of LAMPS) {
    const o = new T.Mesh(disc, face);
    o.rotation.x = P / 2;
    o.scale.set(0.019, 0.0285, 1);
    o.position.set(x, y + 2e-4, -3.05);
    g.add(o);
  }
  const ink = new T.MeshBasicMaterial({ side: T.DoubleSide }), hand = (L, w, tail) => {
    const s = new T.Shape();
    s.moveTo(-w * 0.35, -tail);
    s.lineTo(w * 0.35, -tail);
    s.lineTo(w * 0.4, L * 0.55);
    s.quadraticCurveTo(w * 1.35, L * 0.7, w * 0.35, L * 0.84);
    s.lineTo(0, L);
    s.lineTo(-w * 0.35, L * 0.84);
    s.quadraticCurveTo(-w * 1.35, L * 0.7, -w * 0.4, L * 0.55);
    s.closePath();
    const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 6e-4, bevelEnabled: false }), ink), h = new T.Group();
    m.rotation.y = P / 2;
    h.add(m);
    h.position.set(CLOCK.at[0] - 6e-4, CLOCK.at[1], CLOCK.at[2]);
    g.add(h);
    return h;
  };
  const hh = hand(0.0215, 21e-4, 4e-3), mh = hand(0.033, 16e-4, 6e-3);
  mh.position.x += 8e-4;
  const cap = new T.Mesh(new T.SphereGeometry(27e-4, 14, 10), ink);
  cap.scale.x = 0.6;
  cap.position.set(CLOCK.at[0] + 1e-3, CLOCK.at[1], CLOCK.at[2]);
  g.add(cap);
  const turn = (h, f) => {
    const a = f * 2 * P;
    h.rotation.x = -Math.atan2(CLOCK.a * Math.sin(a), CLOCK.b * Math.cos(a));
  };
  let clockT = 9;
  tick.push((dt) => {
    if ((clockT += dt) < 1) return;
    clockT = 0;
    const n = /* @__PURE__ */ new Date(), m = n.getMinutes() + n.getSeconds() / 60;
    turn(mh, m / 60);
    turn(hh, (n.getHours() % 12 + m / 60) / 12);
  });
  {
    const s = GLOBE.s, at = (x, y, d) => [GLOBE.c[0] + d * s, GLOBE.y0 + (928 - y) * s, GLOBE.c[2] - (x - 302) * s], pos = [], uv = [], face2 = (pts) => {
      const n = pts.length;
      for (let i = 1; i < n - 1; i++) for (const [x, y, d] of [pts[0], pts[i], pts[i + 1]]) {
        pos.push(...at(x, y, d));
        uv.push(x / 600, 1 - y / 520);
      }
    };
    const F = (x) => 60 - 0.84 * (x - 360), S = (x) => 60 - 0.9 * (360 - x);
    face2([[150, 150, -188], [262, 150, -188], [262, 10, -188], [150, 10, -188]]);
    face2([[196, 262, S(196)], [196, 518, S(196)], [362, 518, 60], [362, 262, 60]]);
    face2([[140, 285, -112], [338, 292, 58], [448, 100, 2], [225, 112, -186]]);
    face2([[334, 292, F(334) + 10], [334, 520, F(334)], [575, 520, F(575)], [575, 262, F(575) + 10], [448, 98, F(448) + 10]]);
    const N2 = 14;
    for (let i = 0; i < N2; i++) {
      const x = (k) => 4 + 212 * k / N2, d = (k) => 10 + 62 * Math.sin(P * k / N2);
      face2([[x(i), 100, d(i)], [x(i), 494, d(i)], [x(i + 1), 494, d(i + 1)], [x(i + 1), 100, d(i + 1)]]);
    }
    const q = new T.BufferGeometry();
    q.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    q.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    const m = shine(new T.MeshBasicMaterial({ map: tex("globe_in.webp", true, true), alphaTest: 0.5, side: T.DoubleSide }), "屋", (s2) => {
      s2.fragmentShader = "uniform float uK;\n" + s2.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      {float win=smoothstep(.30,.62,diffuseColor.r)*smoothstep(.30,.12,diffuseColor.b);diffuseColor.rgb*=vec3(1.02,.84,.64)*${DIM}+win*vec3(1.5,1.1,.6)*step(diffuseColor.b*2.2,diffuseColor.g);}`);
    });
    g.add(new T.Mesh(q, m));
  }
  const N = 420, p0 = new Float32Array(N * 3), sd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    p0.set([Math.random() * 2 - 1, Math.random(), Math.random() * 2 - 1], i * 3);
    sd[i] = Math.random();
  }
  const sg = new T.BufferGeometry();
  sg.setAttribute("position", new T.BufferAttribute(p0, 3));
  sg.setAttribute("seed", new T.BufferAttribute(sd, 1));
  const su = { phase: { value: 0 }, storm: { value: 0 }, t: { value: 0 }, px: { value: 800 }, uK, c: { value: new V(...GLOBE.c) }, r: { value: GLOBE.r * 0.95 } };
  const snow = new T.Points(sg, new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: su,
    vertexShader: `attribute float seed;uniform float phase,storm,t,px,r;uniform vec3 c;varying float a;void main(){
      float y=fract(position.y-phase*(.6+.8*seed)),w=t*(.5+seed)+seed*40.;vec3 q=vec3(position.x+.10*sin(w)+storm*.35*sin(w*3.1+y*9.),y*1.75-.80,position.z+.10*cos(w*.8)+storm*.35*cos(w*2.7+y*7.));
      a=step(length(q),1.)*step(seed,.30+.70*storm)*smoothstep(-.80,-.70,q.y);vec4 e=modelViewMatrix*vec4(c+q*r,1.);gl_Position=projectionMatrix*e;gl_PointSize=clamp(px*(.0013+.0011*fract(seed*7.3))*(1.+.55*storm)*projectionMatrix[1][1]/-e.z,1.6,16.);}`,
    fragmentShader: "uniform float uK;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(.95,.88,.78)*(.10+.75*uK),a*.9*smoothstep(1.,.35,d));}"
  }));
  snow.frustumCulled = false;
  snow.renderOrder = 3;
  const sz = new T.Vector2();
  snow.onBeforeRender = (r) => {
    su.px.value = (r.getRenderTarget()?.height || r.getDrawingBufferSize(sz).y) * 0.5;
  };
  g.add(snow);
  let storm = 0;
  tick.push((dt, t) => {
    storm = Math.max(0, storm - dt / 6.5);
    const k = T.MathUtils.smoothstep(storm, 0, 0.7);
    su.storm.value = T.MathUtils.damp(su.storm.value, k, 3, dt);
    su.phase.value += dt * (0.035 + 0.2 * su.storm.value);
    su.t.value = t;
  });
  {
    const a0 = Math.acos((1.1085 - GLOBE.c[1]) / (GLOBE.r * 0.985)), q = new T.SphereGeometry(GLOBE.r * 0.985, 40, 14, 0, 2 * P, a0, P - a0), sm = shine(new T.MeshBasicMaterial(), "球底雪", (s) => {
      s.vertexShader = "varying vec3 q;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nq=position/.062;");
      s.fragmentShader = "uniform float uK;varying vec3 q;\n" + s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
      diffuseColor.rgb=mix(vec3(.10,.070,.050),vec3(.44,.35,.27),smoothstep(-.95,-.62,q.y))*(.72+.28*q.x)*${DIM};`);
    });
    const o = new T.Mesh(q, sm);
    o.position.set(...GLOBE.c);
    g.add(o);
  }
  const glass = new T.Mesh(new T.SphereGeometry(GLOBE.r, 48, 32), new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uK },
    vertexShader: "varying vec3 n,w;void main(){n=normalize(mat3(modelMatrix)*normal);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",
    fragmentShader: `uniform float uK;varying vec3 n,w;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-w);float c=max(dot(N,v),0.),f=pow(1.-c,3.2);vec3 r=reflect(-v,N);
      float lamp=pow(max(dot(r,normalize(vec3(.42,.90,.0))),0.),60.),strip=smoothstep(.86,.97,dot(r,normalize(vec3(.75,.10,.62))))*.5,low=smoothstep(.80,.98,dot(r,normalize(vec3(.35,-.75,-.55))))*.35;
      vec3 k=vec3(1.,.80,.56)*((f*.55+lamp*1.3+low*.22)*(.12+.88*uK)+strip*.18*(.62+.38*uK));gl_FragColor=vec4(k,clamp(.035+f*.62+lamp*.8,0.,1.));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
    blending: T.CustomBlending,
    blendSrc: T.OneFactor,
    blendDst: T.OneMinusSrcAlphaFactor
  }));
  glass.position.set(...GLOBE.c);
  glass.renderOrder = 4;
  g.add(glass);
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  scene.add(g);
  let found = false, ft = 0;
  const lc = tex("lm_case.webp", false, true);
  return {
    update(dt, t, k) {
      uK.value = k;
      face.color.setRGB(2.3, 1.42, 0.66).multiplyScalar(0.03 + 0.97 * k);
      ink.color.setRGB(0.02, 0.015, 0.011).multiplyScalar(0.15 + 0.85 * k);
      for (const f of tick) f(dt, t);
      if (!found && (ft += dt) > 0.25) {
        ft = 0;
        scene.traverse((o) => {
          if (!found && o.isMesh && /^model_node_b944e2bd/.test(o.name)) {
            found = true;
            o.material = caseLight(o.material, lc, uK);
          }
        });
      }
    },
    shake() {
      storm = 1;
    },
    get storm() {
      return su.storm.value;
    },
    get ready() {
      return !!g.userData.ready && found;
    }
  };
}
function caseLight(mat, lc, uK) {
  const m = mat.clone(), prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  m.customProgramCacheKey = () => key + "-书柜体";
  m.onBeforeCompile = function(s, r) {
    prev.call(this, s, r);
    Object.assign(s.uniforms, { lc: { value: lc }, uK });
    s.vertexShader = "varying vec3 cW,cN;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\ncW=(modelMatrix*vec4(transformed,1.)).xyz;cN=mat3(modelMatrix)*objectNormal;");
    s.fragmentShader = "varying vec3 cW,cN;uniform sampler2D lc;uniform float uK;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", `{
      vec3 N=normalize(cN),A=diffuseColor.rgb,wK=vec3(.30,.50,.20);float Y=-cW.z-2.655,u=clamp(Y/.79,.004,.996),v=clamp((cW.y-.7075)/1.25,.004,.996),d=clamp((-4.064-cW.x)/.354,.01,.99);
      float inY=step(-.006,Y)*step(Y,.796),top=step(.6,N.y),counter=step(cW.y,.74)*top,inside=inY*step(.695,cW.y)*step(cW.y,1.985)*max(1.-smoothstep(-4.158,-4.140,cW.x),counter*step(cW.x,-4.060));
      vec3 W=pow(abs(N),vec3(5.));W/=W.x+W.y+W.z;
      vec3 back=pow(texture2D(lc,vec2(u*.5,v*.78)).rgb,vec3(2.2))*4.,sideL=Y<.4?pow(texture2D(lc,vec2(.52+.16*d,v*.78)).rgb,vec3(2.2))*4.:pow(texture2D(lc,vec2(.86-.16*d,v*.78)).rgb,vec3(2.2))*4.;
      float row=cW.y<.86?3.:cW.y<1.18?2.:cW.y<1.47?1.:0.;vec3 board=pow(texture2D(lc,vec2(.25*row+.24*u,.80+.20*d)).rgb,vec3(2.2))*4.;
      vec3 under=vec3(.34,.20,.105)*(.55+.45*smoothstep(.45,.0,abs(Y-.395))),front=vec3(.40,.27,.17);
      float edge=smoothstep(-4.175,-4.160,cW.x)*step(N.y,.6)*step(-.3,N.y);
      A=mix(A,dot(A,wK)*vec3(1.72,.80,.46),.45);
      vec3 L=W.x*mix(back,front,edge)+W.z*sideL+W.y*(N.y>0.?board:under);
      L=mix(L,vec3(dot(L,wK)),.30);vec3 inC=A*(L*.90+vec3(.040,.032,.024))*mix(vec3(.170,.140,.120),vec3(1.),uK);
      float lum=dot(gl_FragColor.rgb,wK)/max(dot(A,wK),.004);vec3 outC=A*(min(lum,1.2)*1.10+.06)*vec3(1.10,.96,.78)*mix(1.,.30,smoothstep(.15,.6,-N.y)*step(1.80,cW.y)*step(cW.x,-4.06)*step(-4.45,cW.x)*inY)*mix(.55,1.,uK);
      gl_FragColor.rgb=mix(outC,inC,inside)*mix(1.,.30,smoothstep(1.90,1.935,cW.y)*step(cW.x,-4.075)*inY*step(cW.y,2.01)*(1.-smoothstep(.55,.9,N.x)*step(-4.13,cW.x)));}
      #include <tonemapping_fragment>`);
  };
  return m;
}

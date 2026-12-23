import * as T from "three";
import { room360 } from "./mirrors.js?v=pub1224d";
import { room } from "./framewall.js?v=pub1224d";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export const CAKE_MOVE = [0.135, -0.035];
const DESK = { y: 0.6405, rose: [-1.605, -1.215], bottle: [-2.04, -1.225] };
export const LAYOUT = {
  
  tea: { at: [-2.215, 0.8], tall: 0.37, yaw: Math.PI / 2 },
  cake: { at: [-1.79, 0.865], tall: 0.35, yaw: Math.PI },
  rose: { at: DESK.rose, y: DESK.y, tall: 0.285, yaw: Math.PI / 2 }
};
const OLD = /^table:(深木|珍珠|瓷|豆沙包|白瓷|饼干|绿糖霜|糖霜)$/;
export function hideOldTable(scene) {
  scene.traverse((o) => {
    if (o.isMesh && (OLD.test(o.material?.name || "") || OLD.test(o.material?.userData?.label || "") || /^(cup|tea|straw.*|stirrer|cinnamon.*)$/.test(o.name))) {
      o.visible = false;
      o.raycast = () => {
      };
    }
  });
}
function roseLit(h) {
  const box = new T.Box3().setFromObject(h), y0 = (box.min.y + (box.max.y - box.min.y) * 0.115).toFixed(4), y1 = (box.min.y + (box.max.y - box.min.y) * 0.15).toFixed(4);
  h.traverse((o) => {
    if (!o.isMesh) return;
    const prev = o.material.onBeforeCompile, key = o.material.customProgramCacheKey(), m = o.material;
    m.customProgramCacheKey = () => key + "-花光" + y0;
    m.onBeforeCompile = function(s, g) {
      prev.call(this, s, g);
      s.uniforms.roomK = room;
      s.vertexShader = s.vertexShader.replace("void main() {", "varying vec3 fW,fN;void main() {").replace("#include <project_vertex>", "#include <project_vertex>\nfW=(modelMatrix*vec4(transformed,1.)).xyz;fN=mat3(modelMatrix)*objectNormal;");
      s.fragmentShader = "varying vec3 fW,fN;uniform float roomK;\n" + s.fragmentShader.replace("#include <tonemapping_fragment>", `{vec3 N=normalize(fN),b=diffuseColor.rgb;float k=smoothstep(${y0},${y1},fW.y),w=dot(N,normalize(vec3(.45,.75,-.50)))*.5+.5,pk=smoothstep(.18,.42,(b.r-b.g)/max(b.r,.01))*smoothstep(-.30,-.02,(b.b-b.g)/max(b.r,.01));
        b=mix(b,b*vec3(1.08,.98,1.06)+vec3(.050,.012,.018),pk);vec3 L=vec3(.42,.36,.31)+vec3(.95,.78,.64)*w*w;gl_FragColor.rgb=mix(gl_FragColor.rgb,max(gl_FragColor.rgb,b*L*mix(.14,1.,(roomK-.4)/.6)),k);}
        #include <tonemapping_fragment>`);
    };
    m.needsUpdate = true;
  });
}
export function dressTabletop(scene, light, models) {
  const group = new T.Group();
  group.name = "tabletop";
  for (const [key, { at, tall, yaw, y = 0.465 }] of Object.entries(LAYOUT)) {
    const m = models[key];
    if (!m) continue;
    let box = new T.Box3().setFromObject(m);
    const size = box.getSize(new T.Vector3()), mid = box.getCenter(new T.Vector3());
    m.position.sub(new T.Vector3(mid.x, box.min.y, mid.z));
    const holder = new T.Group();
    holder.name = "top_" + key;
    holder.add(m);
    holder.scale.setScalar(tall / size.y);
    holder.rotation.y = yaw;
    holder.position.set(at[0], y, at[1]);
    m.traverse((o) => {
      if (o.isMesh) {
        o.raycast = () => {
        };
        if (o.material.map) o.material.map.anisotropy = 6;
        o.material.metalness = 0;
        o.material.roughness = 0.55;
      }
    });
    group.add(holder);
  }
  if (models.table) {
    const m = models.table, holder = new T.Group();
    holder.name = "carved_table";
    holder.add(m);
    m.rotation.y = Math.PI / 2;
    const box = new T.Box3().setFromObject(m), s = box.getSize(new T.Vector3()), c = box.getCenter(new T.Vector3());
    m.position.sub(new T.Vector3(c.x, box.min.y, c.z));
    holder.scale.set(1.18 / s.x, 0.46 / s.y, 0.7 / s.z);
    holder.position.set(-1.9, 0, 0.75);
    m.traverse((o) => {
      if (o.isMesh) {
        o.raycast = () => {
        };
        if (o.material.map) o.material.map.anisotropy = 6;
        o.material.metalness = 0;
        o.material.roughness = 0.32;
      }
    });
    group.add(holder);
  }
  if (models.rose) {
    const pts = [];
    for (let i = 0; i <= 6; i++) pts.push(new T.Vector2(0.27, 0.1 + 0.52 * i / 6));
    for (let i = 1; i <= 18; i++) {
      const a = i / 18 * Math.PI / 2;
      pts.push(new T.Vector2(Math.max(1e-4, 0.27 * Math.cos(a)), 0.62 + 0.245 * Math.sin(a)));
    }
    const glass = new T.Mesh(new T.LatheGeometry(pts, 64), new T.ShaderMaterial({
      uniforms: { room: roomShot, ready: roomReady },
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: `varying vec3 n,p,w;void main(){n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*q;}`,
      fragmentShader: ROOM + `varying vec3 n,p,w;void main(){vec3 N=normalize(n),V=normalize(-p);if(dot(N,V)<0.)N=-N;float f=pow(1.-max(0.,dot(N,V)),2.6);
        vec3 toFire=normalize((viewMatrix*vec4(vec3(-1.9,.55,2.9)-w,0.)).xyz),toWin=normalize((viewMatrix*vec4(vec3(4.6,1.7,-1.6)-w,0.)).xyz);vec3 R=reflect(-V,N);
        float a=pow(max(0.,dot(R,toFire)),60.),b=pow(max(0.,dot(R,toWin)),90.),rimFire=f*max(0.,.35+.65*dot(-V,toFire));
        vec3 c=vec3(1.,.62,.30)*(a*1.1+rimFire*.55)+vec3(.62,.74,1.)*(b*.8+f*.10);vec3 RW=normalize((vec4(R,0.)*viewMatrix).xyz),e=look(RW)*ready;float er=.05+.95*pow(1.-max(0.,dot(N,V)),4.);c+=e*er*1.25;gl_FragColor=vec4(c,clamp(.02+f*.22+er*.45*max(e.r,e.b)+a*.5+b*.5,0.,.85));}`
    }));
    glass.name = "rose_dome";
    glass.raycast = () => {
    };
    glass.renderOrder = 3;
    const h = group.getObjectByName("top_rose"), k = h.scale.x;
    glass.position.copy(h.position);
    glass.scale.setScalar(k);
    group.add(glass);
  }
  satin(group, models.damask);
  const bottle = diffuser(group);
  letter(group, models.envelope);
  shade(group);
  scene.add(group);
  light.adopt(group, { label: () => "table:摆件", bake: "none" });
  const rose = group.getObjectByName("top_rose");
  if (rose) roseLit(rose);
  return group;
}
const std = (o) => new T.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
function canvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const x = new T.CanvasTexture(c);
  x.colorSpace = T.SRGBColorSpace;
  x.anisotropy = 8;
  return x;
}
const HALF = 0.592, BEND = 0.02, LONG = 1.4, WIDE = 0.43;
function drape(s, w, lift = 0) {
  const e = Math.abs(s) - HALF, d = Math.sign(s) || 1, arc = BEND * Math.PI / 2, r = BEND + lift;
  let x = s, y = 0.4645 + lift;
  if (e > 0) {
    if (e < arc) {
      const a = e / BEND;
      x = d * (HALF + r * Math.sin(a));
      y = 0.4645 - BEND + r * Math.cos(a);
    } else {
      const k = e - arc;
      x = d * (HALF + r + 9e-3 * Math.sin(w * 38 + 1) * Math.min(1, k * 16));
      y = 0.4645 - BEND - k;
    }
  }
  return [-1.9 + x, y, 0.75 - w];
}
function satin(group, img) {
  const geo = new T.PlaneGeometry(LONG, WIDE, 170, 28), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) q.setXYZ(i, ...drape(q.getX(i), q.getY(i)));
  geo.computeVertexNormals();
  const W = 2600, H = Math.round(W * WIDE / LONG), tile = W * 0.27 / LONG;
  const paint = (bg, fg, line, thread) => canvas(W, H, (g) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);
    const c = document.createElement("canvas");
    c.width = c.height = 768;
    const k = c.getContext("2d");
    k.drawImage(img, 0, 0, 768, 768);
    const px = k.getImageData(0, 0, 768, 768), d = px.data, [R, G, B] = fg;
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.min(1, Math.max(0, (d[i] - 46) / 105));
      d[i] = R;
      d[i + 1] = G;
      d[i + 2] = B;
      d[i + 3] = 255 * v;
    }
    k.putImageData(px, 0, 0);
    for (let x = -tile * 0.2; x < W; x += tile) for (let y = -tile * 0.15; y < H; y += tile) g.drawImage(c, x, y, tile + 1, tile + 1);
    if (thread) {
      g.strokeStyle = thread;
      g.lineWidth = 1;
      for (let x = 0; x < W; x += 3) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, H);
        g.stroke();
      }
    }
    g.strokeStyle = line;
    g.lineWidth = 9;
    g.strokeRect(15, 15, W - 30, H - 30);
    g.lineWidth = 3;
    g.strokeRect(34, 34, W - 68, H - 68);
  });
  const map = paint("#c39a96", [214, 174, 168], "#a9814a", "rgba(90,50,48,.07)");
  const rough = paint("rgb(0,158,0)", [0, 84, 0], "rgb(0,70,0)");
  rough.colorSpace = T.NoColorSpace;
  const bump = paint("#606060", [176, 176, 176], "#e8e8e8", "rgba(0,0,0,.10)");
  bump.colorSpace = T.NoColorSpace;
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({ map, roughnessMap: rough, bumpMap: bump, bumpScale: 1.1, roughness: 1, metalness: 0, side: T.DoubleSide }));
  m.name = "table_runner";
  m.raycast = () => {
  };
  group.add(m);
  lace(group);
}
function lace(group) {
  const E = 0.034, L = LONG + 2 * E, S = WIDE + 2 * E, PX = 2600, W = Math.round(L * PX), H = Math.round(S * PX), B = Math.round(E * PX);
  const tex = canvas(W, H, (g) => {
    const ink = g.createLinearGradient(0, 0, W, 0);
    ink.addColorStop(0, "#dcb5ad");
    ink.addColorStop(0.5, "#dfbab1");
    ink.addColorStop(1, "#dcb5ad");
    const nx = Math.round((W - 2 * B) / 74), ny = Math.round((H - 2 * B) / 74), ux = (W - 2 * B) / nx, uy = (H - 2 * B) / ny;
    g.fillStyle = ink;
    g.fillRect(B * 0.52, B * 0.52, W - B * 1.04, H - B * 1.04);
    const scallop = (x, y, a, r) => {
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    };
    const each = (f) => {
      for (let i = 0; i < nx; i++) {
        f(B + ux * (i + 0.5), B * 0.5, Math.PI, ux, i);
        f(B + ux * (i + 0.5), H - B * 0.5, 0, ux, i);
      }
      for (let i = 0; i < ny; i++) {
        f(B * 0.5, B + uy * (i + 0.5), Math.PI / 2, uy, i);
        f(W - B * 0.5, B + uy * (i + 0.5), -Math.PI / 2, uy, i);
      }
    };
    each((x, y, a, u) => scallop(x, y, a, u * 0.5));
    for (const x of [B * 0.62, W - B * 0.62]) for (const y of [B * 0.62, H - B * 0.62]) scallop(x, y, 0, ux * 0.56);
    g.globalCompositeOperation = "destination-out";
    const flower = (x, y, s) => {
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + Math.PI / 6;
        g.beginPath();
        g.ellipse(x + Math.cos(a) * s, y + Math.sin(a) * s, s * 0.6, s * 0.3, a, 0, 7);
        g.fill();
      }
    };
    each((x, y) => flower(x, y, 12.5));
    for (const x of [B * 0.62, W - B * 0.62]) for (const y of [B * 0.62, H - B * 0.62]) flower(x, y, 13);
    each((x, y, a, u) => {
      for (const k of [-0.5, -0.25, 0, 0.25, 0.5]) {
        const ox = k * u, oy = -B * 0.36;
        g.beginPath();
        g.arc(x + Math.cos(a) * ox - Math.sin(a) * oy, y + Math.sin(a) * ox + Math.cos(a) * oy, 3.1, 0, 7);
        g.fill();
      }
    });
    g.globalCompositeOperation = "source-atop";
    g.strokeStyle = "rgba(120,74,66,.30)";
    g.lineWidth = 2.2;
    each((x, y, a, u) => {
      g.beginPath();
      g.arc(x, y, u * 0.5 - 4, 0, 7);
      g.stroke();
    });
    g.strokeStyle = "rgba(120,74,66,.10)";
    g.lineWidth = 1;
    for (let x = 0; x < W; x += 4) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, H);
      g.stroke();
    }
  });
  const geo = new T.PlaneGeometry(L, S, 190, 36), q = geo.attributes.position;
  for (let i = 0; i < q.count; i++) q.setXYZ(i, ...drape(q.getX(i), q.getY(i), -12e-4));
  geo.computeVertexNormals();
  const m = new T.Mesh(geo, std({ map: tex, alphaTest: 0.42, side: T.DoubleSide, roughness: 0.9 }));
  m.name = "table_lace";
  m.raycast = () => {
  };
  group.add(m);
}
const GLASS_VERT = `varying vec3 w,n;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*q;}`;
const ROOM = `uniform samplerCube room;uniform float ready;vec3 look(vec3 d){vec3 c=textureCube(room,d).rgb;float l=max(c.r,max(c.g,c.b));return c*(1.+2.2*smoothstep(.62,1.,l));}vec3 soft(vec3 d,float b){return min(texture(room,d,b).rgb,vec3(.62));}`;
export const roomShot = { value: null }, roomReady = { value: 0 };
function diffuser(group) {
  const at = DESK.bottle, g = new T.Group();
  g.name = "table_diffuser";
  g.position.set(at[0], DESK.y + 36e-4, at[1]);
  g.rotation.y = 0.26;
  const add = (geo, m, name) => {
    const o = new T.Mesh(geo, m);
    o.name = name;
    o.raycast = () => {
    };
    g.add(o);
    return o;
  };
  const lathe = (p, s) => new T.LatheGeometry(p.map((v) => new T.Vector2(...v)), s);
  const oil = add(lathe([[0, 9e-3], [0.0285, 9e-3], [0.0305, 0.012], [0.0305, 0.047], [0.03, 0.0475], [0, 0.0475]], 8), new T.ShaderMaterial({
    uniforms: { room: roomShot, ready: roomReady },
    vertexShader: GLASS_VERT,
    fragmentShader: ROOM + `varying vec3 w,n;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w))),V=normalize(cameraPosition-w);if(dot(N,V)<0.)N=-N;float d=dot(N,V);
      vec3 c=mix(vec3(.35,.2,.1),soft(refract(-V,N,.69),5.2),ready)*exp(-vec3(.35,1.25,3.6)*(.35+.85*d));c+=vec3(.16,.060,.010);
      float top=smoothstep(.9,1.,N.y);c=mix(c,mix(vec3(.3),look(reflect(-V,N)),ready)*vec3(.7,.5,.3)+vec3(.10,.045,.01),top*.6);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  }), "diffuser_oil");
  const shell = [[0, 5e-4], [0.0335, 5e-4], [0.0368, 4e-3], [0.0368, 0.069], [0.0345, 0.0735], [0.018, 0.085], [0.015, 0.088], [0.015, 0.093]];
  const body = (side) => new T.ShaderMaterial({
    uniforms: { room: roomShot, ready: roomReady },
    transparent: true,
    depthWrite: false,
    side,
    vertexShader: GLASS_VERT,
    fragmentShader: ROOM + `varying vec3 w,n;void main(){vec3 F=normalize(cross(dFdx(w),dFdy(w))),V=normalize(cameraPosition-w);if(dot(F,V)<0.)F=-F;
      vec3 S=normalize(n);if(dot(S,V)<0.)S=-S;vec3 N=normalize(mix(F,S,.16));float d=max(0.,dot(N,V)),fr=.045+.955*pow(1.-d,5.);
      float edge=1.-smoothstep(.0,.55,d);
      vec3 through=vec3(soft(refract(-V,N,.655),2.6).r,soft(refract(-V,N,.667),2.6).g,soft(refract(-V,N,.678),2.6).b)*exp(-vec3(.22,.80,2.3)*(.45+1.5*edge));
      vec3 c=mix(vec3(.4,.22,.1),through,ready)*.78+look(reflect(-V,N))*ready*(fr*1.5+.05);
      float a=clamp(.30+.55*edge+fr+.55*max(0.,max(c.r,c.g)-.62),0.,.96);gl_FragColor=vec4(c,a);
      #include <colorspace_fragment>
    }`
  });
  add(lathe(shell, 8), body(T.BackSide), "diffuser_back").renderOrder = 2;
  add(lathe(shell, 8), body(T.FrontSide), "diffuser_glass").renderOrder = 5;
  add(lathe([[0.0152, 0.0875], [0.0178, 0.088], [0.0184, 0.0905], [0.0172, 0.0925], [0.018, 0.095], [0.0172, 0.099], [0.0128, 0.0998], [0.0118, 0.096]], 48), std({ color: 9265718, roughness: 0.3, metalness: 0.55 }), "diffuser_collar");
  const reeds = [], sprig = [], bloom = [], up = new T.Vector3(0, 1, 0), stick = (a, b, r0, r1, list) => {
    const v = b.clone().sub(a), c = new T.CylinderGeometry(r1, r0, v.length(), 7);
    c.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, v.clone().normalize()));
    c.translate(...a.clone().add(b).multiplyScalar(0.5).toArray());
    list.push(c);
  };
  [[0.15, 0.235], [1.02, 0.212], [1.95, 0.246], [2.9, 0.205], [3.75, 0.238], [4.62, 0.22], [5.5, 0.228]].forEach(([a, len], i) => {
    const tilt = 0.22 + 0.06 * Math.sin(i * 2.1), dir = new T.Vector3(Math.cos(a) * Math.sin(tilt), Math.cos(tilt), Math.sin(a) * Math.sin(tilt)), neck = new T.Vector3(Math.cos(a) * 7e-3, 0.094, Math.sin(a) * 7e-3);
    stick(neck.clone().addScaledVector(dir, -0.08), neck.clone().addScaledVector(dir, len - 0.08), 16e-4, 15e-4, reeds);
  });
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let b = 0; b < 3; b++) {
    const a = 2.2 + b * 0.5, base = new T.Vector3(2e-3, 0.094, 0), tip = new T.Vector3(Math.cos(a) * (0.038 + 0.012 * b), 0.205 + 0.014 * b, Math.sin(a) * 0.04);
    stick(base, tip, 8e-4, 5e-4, sprig);
    for (let i = 0; i < 9; i++) {
      const p = base.clone().lerp(tip, 0.45 + 0.55 * i / 8), e = p.clone().add(new T.Vector3((rnd() - 0.5) * 0.042, 0.01 + rnd() * 0.02, (rnd() - 0.5) * 0.042));
      stick(p, e, 4e-4, 3e-4, sprig);
      for (let k = 0; k < 3; k++) {
        const s = new T.IcosahedronGeometry(21e-4 + rnd() * 13e-4, 1);
        s.translate(e.x + (rnd() - 0.5) * 6e-3, e.y + (rnd() - 0.5) * 6e-3, e.z + (rnd() - 0.5) * 6e-3);
        bloom.push(s);
      }
    }
  }
  add(mergeGeometries(reeds), std({ color: 11897434, roughness: 0.85 }), "diffuser_reeds");
  add(mergeGeometries(sprig), std({ color: 8221008, roughness: 0.9 }), "diffuser_sprig");
  add(mergeGeometries(bloom), std({ color: 15392718, roughness: 0.95 }), "diffuser_bloom");
  const silk = std({ color: 11038828, roughness: 0.42, side: T.DoubleSide });
  add(lathe([[0.0165, 0.0832], [0.0192, 0.0845], [0.019, 0.0875], [0.016, 0.0888]], 40), silk, "diffuser_band");
  const ribbon = (pts, w) => {
    const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), N = 26, v = [], ix = [];
    for (let i = 0; i <= N; i++) {
      const p = c.getPoint(i / N);
      v.push(p.x, p.y - w / 2, p.z, p.x, p.y + w / 2, p.z);
      if (i < N) {
        const k = i * 2;
        ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
      }
    }
    const q = new T.BufferGeometry();
    q.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    q.setIndex(ix);
    q.computeVertexNormals();
    return q;
  };
  const f = -0.02;
  add(mergeGeometries([
    ribbon([[0, 0.086, f], [-0.01, 0.091, f - 5e-3], [-0.02, 0.089, f - 4e-3], [-0.012, 0.083, f - 2e-3], [0, 0.086, f]], 52e-4),
    ribbon([[0, 0.086, f], [0.01, 0.092, f - 5e-3], [0.019, 0.09, f - 4e-3], [0.012, 0.083, f - 2e-3], [0, 0.086, f]], 52e-4),
    ribbon([[0, 0.086, f - 1e-3], [-7e-3, 0.076, f - 0.01], [-0.011, 0.06, f - 0.018], [-9e-3, 0.046, f - 0.0185]], 48e-4),
    ribbon([[0, 0.086, f - 1e-3], [6e-3, 0.074, f - 0.01], [0.012, 0.058, f - 0.018], [0.014, 0.05, f - 0.0185]], 48e-4)
  ]), silk, "diffuser_bow");
  add(new T.SphereGeometry(34e-4, 12, 10).translate(0, 0.086, f - 2e-3), silk, "diffuser_knot");
  const glow = canvas(256, 256, (x) => {
    const k = x.createRadialGradient(128, 96, 4, 128, 128, 124);
    k.addColorStop(0, "rgba(255,176,74,.95)");
    k.addColorStop(0.28, "rgba(232,128,40,.55)");
    k.addColorStop(0.62, "rgba(170,74,18,.18)");
    k.addColorStop(1, "rgba(120,40,8,0)");
    x.fillStyle = k;
    x.fillRect(0, 0, 256, 256);
  });
  const spot = new T.Mesh(new T.PlaneGeometry(0.13, 0.17), new T.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0 }));
  spot.rotation.x = -Math.PI / 2;
  spot.rotation.z = Math.PI;
  spot.position.set(at[0] - 0.075, DESK.y + 12e-4, at[1] + 0.01);
  spot.rotation.z = -Math.PI / 2;
  spot.raycast = () => {
  };
  spot.renderOrder = 2;
  group.add(spot);
  group.add(g);
  return g;
}
function letter(group, img) {
  const tex = new T.Texture(img);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  const g = new T.Group();
  g.name = "table_letter";
  g.position.set(-1.865, 0.4668, 0.625);
  g.rotation.y = Math.PI + 0.3;
  const edge = std({ color: 14206884, roughness: 0.95 }), face = std({ map: tex, roughness: 0.82, bumpMap: tex, bumpScale: 0.5 });
  const paper = new T.Mesh(new T.BoxGeometry(0.15, 32e-4, 0.142), [edge, edge, face, edge, edge, edge]);
  const top = new T.Mesh(new T.PlaneGeometry(0.15, 0.142, 24, 24), face);
  const q = top.geometry.attributes.position;
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i) / 0.075, y = q.getY(i) / 0.071;
    q.setZ(i, 35e-4 + 22e-4 * (1 - x * x) * (1 - y * y) + 14e-4 * Math.max(0, Math.abs(x) + Math.abs(y) - 1.5));
  }
  top.geometry.computeVertexNormals();
  top.rotation.x = -Math.PI / 2;
  const side = new T.Mesh(new T.BoxGeometry(0.149, 34e-4, 0.141), edge);
  side.position.y = 17e-4;
  const seal = new T.Mesh(new T.SphereGeometry(0.0165, 36, 12, 0, Math.PI * 2, 0, Math.PI / 2), std({ color: 4853780, roughness: 0.26 }));
  seal.scale.y = 0;
  seal.visible = false;
  for (const o of [side, top]) {
    o.raycast = () => {
    };
    g.add(o);
  }
  group.add(g);
}
export async function shootRoom(stage, group) {
  const rt = new T.WebGLCubeRenderTarget(512, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), cam = new T.CubeCamera(0.05, 60, rt);
  const dome = group.getObjectByName("rose_dome");
  if (dome) new T.Box3().setFromObject(dome).getCenter(cam.position);
  else cam.position.set(-1.5, 0.66, 0.72);
  await stage.panorama(cam, rt, [group]);
  room360(cam, rt, [group], dome || group, { far: 5, use: roomShot });
  roomShot.value = rt.texture;
  await stage.ease((k) => roomReady.value = k);
}
function shade(group) {
  const tex = canvas(256, 256, (g) => {
    const k = g.createRadialGradient(128, 128, 20, 128, 128, 128);
    k.addColorStop(0, "rgba(22,9,4,.80)");
    k.addColorStop(0.52, "rgba(22,9,4,.55)");
    k.addColorStop(0.75, "rgba(22,9,4,.20)");
    k.addColorStop(1, "rgba(22,9,4,0)");
    g.fillStyle = k;
    g.fillRect(0, 0, 256, 256);
  });
  const m = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const [x, z, w, d, o, y = 0.4655] of [[-1.655, 0.815, 0.2, 0.2, 1], [DESK.rose[0], DESK.rose[1], 0.25, 0.25, 1, DESK.y], [-2.111, 0.785, 0.33, 0.31, 0.9], [-2.309, 0.693, 0.17, 0.15, 0.85], [-2.391, 0.79, 0.17, 0.15, 0.85], [-2.312, 0.875, 0.19, 0.18, 0.95], [DESK.bottle[0], DESK.bottle[1], 0.11, 0.1, 0.8, DESK.y + 36e-4], [-1.865, 0.618, 0.21, 0.2, 0.62]]) {
    const s = new T.Mesh(new T.PlaneGeometry(w, d), o === 1 ? m : Object.assign(m.clone(), { opacity: o }));
    s.rotation.x = -Math.PI / 2;
    s.position.set(x, y + 7e-4, z);
    s.raycast = () => {
    };
    s.renderOrder = 1;
    group.add(s);
  }
}

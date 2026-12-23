import * as T from "three";
import { warmLit } from "./style2.js?v=pub1224d";
import { mapOf } from "./mapfile.js?v=pub1224d";
import { softMat } from "./softmap.js?v=pub1224d";
const V = T.Vector3, P = Math.PI, FLOOR = 0.157, TOP = 0.046, IN = -0.128, C = new V(-4.215, 0.27, -3.285);
const breath = { value: 0 }, tail = { value: new T.Vector2() }, ears = { value: new T.Vector2() };
const ss = T.MathUtils.smoothstep, clamp = T.MathUtils.clamp;
export function catNook(scene, cat) {
  const root = cat.parent;
  root.position.x += IN;
  root.position.y += TOP - 4e-3;
  root.updateMatrixWorld(true);
  const m = cat.material, prev = m.onBeforeCompile, key = m.customProgramCacheKey(), lc = cat.worldToLocal(C.clone()), inv = new T.Matrix4().copy(cat.matrixWorld).invert();
  m.customProgramCacheKey = () => key + "-喘气";
  m.onBeforeCompile = function(s, r) {
    prev.call(this, s, r);
    s.uniforms.breath = breath;
    s.uniforms.lc = { value: lc };
    s.uniforms.tail = tail;
    s.uniforms.ears = ears;
    s.uniforms.w2l = { value: inv };
    s.vertexShader = `uniform float breath;uniform vec3 lc;uniform vec2 tail,ears;uniform mat4 w2l;
      vec3 turn(vec3 p,vec3 c,vec3 ax,float a){vec3 v=p-c;float k=cos(a);return c+v*k+cross(ax,v)*sin(a)+ax*dot(ax,v)*(1.-k);}
` + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
      {vec3 bw=(modelMatrix*vec4(position,1.)).xyz;float body=1.-smoothstep(-3.235,-3.135,bw.z),up=smoothstep(${(FLOOR + TOP + 0.01).toFixed(3)},${(FLOOR + TOP + 0.12).toFixed(3)},bw.y);transformed+=(position-lc)*breath*(.012+.050*body)*up;
      
      float seam=bw.z<-3.1255?-4.172+(bw.z+3.262)*.4615:-4.109+(bw.z+3.1255)*.9,wt=bw.x>seam+.05*(bw.y-.22)&&bw.y<.30?smoothstep(-3.25,-3.10,bw.z):0.;
      float wa=smoothstep(-3.150,-3.125,bw.z)*smoothstep(.012,.045,bw.y-.42+.35*(bw.z+3.145)),wb=(1.-smoothstep(-3.165,-3.14,bw.z))*smoothstep(.008,.032,bw.y-.42-.35*(bw.z+3.145));
      if(wt+wa+wb>0.){vec3 q=bw;q=turn(turn(q,vec3(-4.10,.225,-3.235),vec3(0.,1.,0.),tail.x*wt),vec3(-4.10,.225,-3.235),vec3(1.,0.,0.),-tail.y*wt);
        q=turn(q,vec3(-4.225,.415,-3.095),vec3(.7071,0.,.7071),ears.x*wa);q=turn(q,vec3(-4.165,.412,-3.185),vec3(.7071,0.,.7071),-ears.y*wb);transformed+=mat3(w2l)*(q-bw);}}`);
  };
  m.needsUpdate = true;
  const g = new T.Group();
  g.name = "cat_nook";
  let seed = 77;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const a = 0.166, b = 0.203, cx = -4.236, cz = -3.228, N = 96, R = 26, pos = [], uv = [], col = [], idx = [], sup = (t, e) => {
    const c = Math.cos(t), s = Math.sin(t);
    return [Math.sign(c) * Math.pow(Math.abs(c), 2 / e), Math.sign(s) * Math.pow(Math.abs(s), 2 / e)];
  };
  for (const side of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) {
      const r = j / R, t = i / N * 2 * P, [x, z] = sup(t, 2 + 2.6 * r), h = 0.034 * Math.pow(Math.max(0, 1 - Math.pow(r, 3.4)), 0.55);
      const dx = x * r * a, dz = z * r * b, d = ((dx - 0.01) / 0.135) ** 2 + ((dz + 5e-3) / 0.15) ** 2, sink = 0.015 * Math.exp(-d * 1.1), pk = r > 0.55 ? 3e-3 * Math.sin(t * 34 + Math.sin(t * 5) * 2) * (r - 0.55) / 0.45 * (1 - r) * 4 : 0;
      pos.push(cx + dx, FLOOR + 0.026 + side * h * (side > 0 ? 1 : 0.76) - (side > 0 ? sink : 0) + pk, cz + dz);
      uv.push(dx * 4.2, dz * 4.2);
      const ao = side > 0 ? (1 - 0.74 * Math.exp(-Math.pow(d, 1.8) * 0.62)) * (1 - 0.35 * Math.pow(r, 6)) : 0.35;
      col.push(ao, ao * 0.985, ao * 0.96);
    }
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) {
      const p = base + j * (N + 1) + i, q = p + N + 1;
      side > 0 ? idx.push(p, p + 1, q, p + 1, q + 1, q) : idx.push(p, q, p + 1, p + 1, q, q + 1);
    }
  }
  const cg = new T.BufferGeometry();
  cg.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  cg.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  cg.setAttribute("color", new T.Float32BufferAttribute(col, 3));
  cg.setIndex(idx);
  cg.computeVertexNormals();
  const nap = mapOf("velour_velvet_rough_2k");
  const cloth = (c) => warmLit(new T.MeshStandardMaterial({ color: c, vertexColors: true, roughness: 0.96, bumpMap: nap, bumpScale: 3.2 }), [1.18, 0.92, 0.68], 1, 0.05);
  g.add(new T.Mesh(cg, cloth(14198920)));
  const ring = [];
  for (let i = 0; i < 72; i++) {
    const [x, z] = sup(i / 72 * 2 * P, 4.6);
    ring.push(new V(cx + x * a * 1.004, FLOOR + 0.026, cz + z * b * 1.004));
  }
  const pg = new T.TubeGeometry(new T.CatmullRomCurve3(ring, true), 260, 52e-4, 8, true), pc = new Float32Array(pg.attributes.position.count * 3).fill(0.92);
  pg.setAttribute("color", new T.BufferAttribute(pc, 3));
  g.add(new T.Mesh(pg, cloth(11040856)));
  const Y = new V(-3.965, 0.0445, -3.395), r0 = 0.0415, yarn = [], tube = (pts, seg, closed) => {
    const q = new T.TubeGeometry(new T.CatmullRomCurve3(pts, closed), seg, 2e-3, 6, closed).toNonIndexed(), p = q.attributes.position, n = q.attributes.normal, c = new Float32Array(p.count * 3), u = q.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const tw = 0.8 + 0.2 * Math.sin((u.getX(i) * seg * 0.9 + u.getY(i) * 2) * 2 * P), out = new V(p.getX(i), p.getY(i), p.getZ(i)).sub(Y).length() / r0, k = tw * (closed ? T.MathUtils.clamp((out - 0.93) / 0.1, 0.25, 1) : 0.85);
      c[i * 3] = k;
      c[i * 3 + 1] = k;
      c[i * 3 + 2] = k;
    }
    q.setAttribute("color", new T.BufferAttribute(c, 3));
    return q;
  };
  for (let k = 0; k < 11; k++) {
    const ax = new V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(), u = new V().crossVectors(ax, Math.abs(ax.y) < 0.9 ? new V(0, 1, 0) : new V(1, 0, 0)).normalize(), w = new V().crossVectors(ax, u), rk = r0 * (0.94 + 6e-3 * k);
    for (let q = -4; q <= 4; q++) {
      const h = q * 44e-4 + (rnd() - 0.5) * 12e-4, rr = Math.sqrt(Math.max(0, rk * rk - h * h)), pts = [];
      for (let i = 0; i < 28; i++) {
        const t = i / 28 * 2 * P;
        pts.push(Y.clone().addScaledVector(ax, h + 12e-4 * Math.sin(t * 2 + k)).addScaledVector(u, rr * Math.cos(t)).addScaledVector(w, rr * Math.sin(t)));
      }
      yarn.push(tube(pts, 56, true));
    }
  }
  const trail = [[0.03, -0.026, 0.02], [0.047, -0.0415, 0.034], [0.058, -0.0422, 0.066], [0.036, -0.0422, 0.092], [-4e-3, -0.0422, 0.1], [-0.026, -0.0422, 0.126], [-2e-3, -0.0422, 0.158], [0.034, -0.0422, 0.166], [0.046, -0.0422, 0.204], [0.018, -0.0422, 0.232]].map((q) => new V(...q).add(Y));
  const cat3 = (L) => {
    let n = 0;
    for (const q of L) n += q.attributes.position.count;
    const o = new T.BufferGeometry();
    for (const k of ["position", "normal", "color"]) {
      const f = new Float32Array(n * 3);
      let at2 = 0;
      for (const q of L) {
        f.set(q.attributes[k].array, at2);
        at2 += q.attributes[k].array.length;
      }
      o.setAttribute(k, new T.BufferAttribute(f, 3));
    }
    return o;
  };
  const thread = (pts) => {
    const c = new T.CatmullRomCurve3(pts.slice().reverse()), L = c.getLength(), q = new T.TubeGeometry(c, Math.round(L / 26e-4), 2e-3, 6, false), n = q.attributes.position.count, o = new Float32Array(n * 3), u = q.attributes.uv;
    for (let i = 0; i < n; i++) o.fill((0.8 + 0.2 * Math.sin((u.getX(i) * L / 29e-4 + u.getY(i) * 2) * 2 * P)) * 0.85, i * 3, i * 3 + 3);
    q.setAttribute("color", new T.BufferAttribute(o, 3));
    return q;
  };
  const wool = () => warmLit(new T.MeshStandardMaterial({ color: 9180440, vertexColors: true, roughness: 0.92 }), [1.16, 0.93, 0.8], 1, 0.12), woolBall = wool(), was = woolBall.onBeforeCompile, wasKey = woolBall.customProgramCacheKey();
  woolBall.customProgramCacheKey = () => wasKey + "-滚";
  woolBall.onBeforeCompile = function(s, r) {
    was.call(this, s, r);
    s.vertexShader = "varying float hy;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nhy=(modelMatrix*vec4(transformed,1.)).y;");
    s.fragmentShader = "varying float hy;\n" + s.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb*=.55+.45*smoothstep(0.,.06,hy);");
  };
  const roll = new T.Group();
  roll.name = "yarn";
  roll.position.copy(Y);
  const wound = cat3(yarn);
  wound.translate(-Y.x, -Y.y, -Y.z);
  roll.add(new T.Mesh(wound, woolBall), new T.Mesh(new T.SphereGeometry(r0 * 0.93, 24, 16), new T.MeshBasicMaterial({ color: 1704965 })));
  g.add(roll);
  const line = new T.Mesh(thread(trail), wool());
  line.name = "yarn line";
  g.add(line);
  const sh = (w, d, x, y, z, k) => {
    const o = new T.Mesh(new T.PlaneGeometry(w, d), softMat(`k=${k}*pow(1.-u,1.6);`));
    o.rotation.x = -P / 2;
    o.position.set(x, y, z);
    o.renderOrder = 1;
    g.add(o);
    return o;
  };
  const under = sh(0.17, 0.17, Y.x - 6e-3, 35e-4, Y.z - 4e-3, ".92");
  sh(0.4, 0.5, cx, FLOOR + 9e-3, cz, ".75");
  g.traverse((o) => {
    o.raycast = () => {
    };
  });
  scene.add(g);
  const R0 = 0.0415, FAR = 2 * P * R0, dir = new V(0.1, 0, -1).normalize(), perp = new V(dir.z, 0, -dir.x), axis = new V(0, 1, 0).cross(dir), shade0 = under.position.clone();
  let at = 0, from = 0, to = 0, rt = -1;
  const lay = (d) => {
    const c = Y.clone().addScaledVector(dir, d), k = ss(d, 0, 0.07), pts = [c.clone().add(new V(0.03, -0.026, 0.02).multiplyScalar(1 - k)).add(dir.clone().multiplyScalar(-0.03).setY(-0.03).multiplyScalar(k))];
    for (let q = Math.floor((d - 0.03) / 0.026) * 0.026; q > 0.012; q -= 0.026) pts.push(Y.clone().addScaledVector(dir, q).addScaledVector(perp, 9e-3 * Math.sin(q * 41)).setY(23e-4));
    pts.push(...trail.slice(1));
    roll.position.copy(c);
    roll.quaternion.setFromAxisAngle(axis, d / R0);
    under.position.copy(shade0).addScaledVector(dir, d);
    line.geometry.dispose();
    line.geometry = thread(pts);
  };
  const some = (a2, b2) => a2 + (b2 - a2) * Math.random(), bump = (u, a2) => u <= 0 || u >= 1 ? 0 : u < a2 ? ss(u, 0, a2) : 1 - ss(u, a2, 1);
  let seen = 2, ph = 0, deep = 1, purr = -1, long = 0, wag = null, nextWag = some(3, 8);
  const ear = [{ next: some(5, 12), t: -1 }, { next: some(12, 22), t: -1 }];
  const was2 = cat.onBeforeRender;
  cat.onBeforeRender = function(...a2) {
    seen = 2;
    was2?.apply(this, a2);
  };
  const swish = (out, up, len, twice) => {
    wag = { t: 0, out, up, len, twice };
  };
  const nook = {
    u: { tail, ears, breath },
    lay,
    targets: { cat: new T.Box3(new V(-4.36, 0.17, -3.45), new V(-3.99, 0.47, -2.98)), yarn: new T.Box3() },
    purring: () => purr >= 0,
    
    pick(ray, x, y, camera, found, near) {
      if (camera.position.x < -3.9) return null;
      const p = new V(), c = roll.position;
      this.targets.yarn.min.set(c.x - R0, 0, c.z - R0);
      this.targets.yarn.max.set(c.x + R0, 2 * R0, c.z + R0);
      let best = null, score = 1;
      for (const kind of ["yarn", "cat"]) {
        const b2 = this.targets[kind];
        b2.getCenter(p);
        const far = p.distanceTo(camera.position);
        if (far > 6 || kind === "cat" && Math.abs(camera.position.z - p.z) > 1.9 * (camera.position.x - p.x)) continue;
        if (found && found.kind !== "floor" && !(near > far - 0.25)) continue;
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, ok = true;
        for (let i = 0; i < 8; i++) {
          p.set(i & 1 ? b2.max.x : b2.min.x, i & 2 ? b2.max.y : b2.min.y, i & 4 ? b2.max.z : b2.min.z).project(camera);
          if (Math.abs(p.z) > 1) ok = false;
          const u = (p.x + 1) * innerWidth / 2, v = (1 - p.y) * innerHeight / 2;
          x0 = Math.min(x0, u);
          x1 = Math.max(x1, u);
          y0 = Math.min(y0, v);
          y1 = Math.max(y1, v);
        }
        if (!ok) continue;
        const hw = Math.max((x1 - x0) / 2 + (kind === "cat" ? 4 : 8), 22), hh = Math.max((y1 - y0) / 2 + (kind === "cat" ? 2 : 8), 22), q = Math.max(Math.abs(x - (x0 + x1) / 2) / hw, Math.abs(y - (y0 + y1) / 2) / hh);
        if (q < score) {
          score = q;
          best = { kind };
        }
      }
      return best;
    },
    tap(kind, Sound) {
      if (kind === "yarn") {
        if (rt >= 0) return;
        rt = 0;
        from = at;
        to = at > FAR / 2 ? 0 : FAR;
        return;
      }
      if (purr >= 0) return;
      purr = 0;
      long = some(4.4, 5.8);
      swish(0.13, 0.1, 2.4, true);
      purrSound(Sound, long, ph);
    },
    update(dt) {
      if (rt >= 0) {
        rt += dt;
        const T1 = to ? 1.9 : 1.7, u = clamp(rt / T1, 0, 1), e = to ? 1 - Math.pow(1 - u, 2.6) : u * u * (3 - 2 * u);
        at = from + (to - from) * e;
        lay(at);
        if (u >= 1) rt = -1;
      }
      if (purr >= 0 && (purr += dt) > long) purr = -1;
      if (seen <= 0) return;
      seen--;
      ph = (ph + dt / 3.6) % 1;
      deep = T.MathUtils.damp(deep, purr >= 0 ? 1.55 : 1, 2.2, dt);
      breath.value = deep * (ph < 0.38 ? 0.5 - 0.5 * Math.cos(ph / 0.38 * P) : ph < 0.86 ? 0.5 + 0.5 * Math.cos((ph - 0.38) / 0.48 * P) : 0);
      if (!wag && (nextWag -= dt) < 0) swish(some(0.03, 0.09), some(0.05, 0.12), some(0.9, 1.5), Math.random() < 0.35);
      if (wag) {
        wag.t += dt / wag.len;
        const u = wag.t, a2 = wag.twice ? bump(u / 0.55, 0.42) + 0.6 * bump((u - 0.45) / 0.55, 0.4) : bump(u, 0.36);
        tail.value.set(wag.out * Math.max(0, wag.twice ? bump(u / 0.55, 0.5) + 0.7 * bump((u - 0.42) / 0.58, 0.5) : bump(u - 0.05, 0.42)), wag.up * a2);
        if (u >= 1.06) {
          wag = null;
          tail.value.set(0, 0);
          nextWag = some(6, 15);
        }
      }
      ear.forEach((e, i) => {
        if (e.t < 0) {
          if ((e.next -= dt) < 0) {
            const o = ear[1 - i];
            if (o.t >= 0 || o.next < 1.2 && o.next > 0) {
              e.next = some(2, 4);
              return;
            }
            e.t = 0;
            e.a = some(0.17, 0.27);
            e.two = Math.random() < 0.4;
          }
        } else {
          e.t += dt;
          const v = e.a * (bump(e.t / 0.26, 0.3) + (e.two ? 0.7 * bump((e.t - 0.24) / 0.26, 0.3) : 0));
          ears.value.setComponent(i, v);
          if (e.t > 0.52) {
            e.t = -1;
            e.next = some(10, 25);
            ears.value.setComponent(i, 0);
          }
        }
      });
    }
  };
  globalThis.__nook = nook;
}
function purrSound(Sound, len, ph) {
  const c = Sound?.ctx;
  if (!c || !Sound.master) return;
  const sr = 22050, n = Math.round(len * sr), buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0);
  let beat = 0, k = 0, l1 = 0, l2 = 0, h = 0, jit = 1, peak = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, u = (ph + t / 3.6) % 1, inn = u < 0.4, v = inn ? ss(u, 0.02, 0.1) * (1 - ss(u, 0.34, 0.4)) : ss(u, 0.42, 0.5) * (1 - ss(u, 0.84, 0.98)), f = (inn ? 27.5 : 24) * jit;
    beat += f / sr;
    if (beat >= 1) {
      beat -= 1;
      k = 1;
      jit = 1 + 0.1 * (Math.random() - 0.5);
    }
    k *= 1 - 1 / (sr * 85e-4);
    const s2 = (Math.random() * 2 - 1) * k * (0.45 + 0.55 * Math.random()) + 0.55 * k * Math.sin(2 * P * (inn ? 118 : 96) * beat / f) + 0.3 * k * Math.sin(2 * P * (inn ? 262 : 214) * beat / f), lp = inn ? 0.115 : 0.092;
    l1 += (s2 - l1) * lp;
    l2 += (l1 - l2) * lp * 1.6;
    h += (l2 - h) * 0.012;
    d[i] = (l2 - h) * (inn ? 0.62 : 1) * (0.06 + 0.94 * v) * ss(t, 0, 0.35) * (1 - ss(t, len - 0.8, len));
    peak = Math.max(peak, Math.abs(d[i]));
  }
  for (let i = 0; i < n; i++) d[i] *= 0.8 / peak;
  const s = c.createBufferSource(), g = c.createGain();
  s.buffer = buf;
  g.gain.value = 0.42;
  s.connect(g).connect(Sound.master);
  s.start();
}

import { basketThrow, noOldThrow, backWicker } from "./basket_throw.js?v=pub1224d";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export const NEW = {
  on: true,
  cat: "none",
  
  bed2: false
};
export const PLACE = {
  lowtable: { at: [-4.205, 1.6], tall: 0.66, yaw: Math.PI / 2 },
  
  console: { at: [-1.12, -4.3], tall: 0.886, yaw: 0 },
  
  
  magrack: { at: [-1.4, -4.32], tall: 0.25, yaw: 0.16, y: 0.886 },
  
  floorlamp: { at: [3.13, -4.27], tall: 1.62, yaw: Math.PI + 0.42, foot: true },
  
  olive: { at: [-4.1, -2.02], tall: 1.52, yaw: 1.1, foot: true },
  
  lantern: { at: [-4.17, -3.05], tall: 0.235, yaw: 0.35, y: 0.707 },
  
  basket: { at: SOFA.basketAt, tall: 0.46, yaw: -0.7 },
  
  cushions: { at: [4.42, -3.98], yaw: -0.55 },
  
  cat: { ragdoll: { at: [2.78, 1.56], tall: 0.27, yaw: Math.PI + 0.35 }, black: { at: [2.8, 1.55], tall: 0.3, yaw: Math.PI + 0.5 }, gray: { at: [2.8, 1.55], tall: 0.3, yaw: Math.PI + 0.5 } }
  
};
const FILES = ["lowtable", "console", "magrack", "floorlamp", "olive", "lantern", "basket", "cushions"];
import { SOFA } from "./sofa.js?v=pub1224d";
import { mapOf } from "./mapfile.js?v=pub1224d";
import { STYLE } from "./styleconf.js?v=pub1224d";
import { softMat } from "./softmap.js?v=pub1224d";
function turnSofa(scene) {
  const pick = [];
  scene.updateMatrixWorld(true);
  for (const n of ["seat0", "sofa_base", "sofa_static", "Cushion welt", "Alpaca • fine rib"]) {
    const o = scene.getObjectByName(n);
    if (o) pick.push(o);
    else console.warn("沙发少一件", n);
  }
  const shawl = scene.getObjectByName("Alpaca • fine rib"), kids = shawl?.parent.children, fringe = kids?.[kids.indexOf(shawl) + 1];
  if (fringe?.isInstancedMesh) pick.push(fringe);
  const g = new T.Group();
  g.name = "sofa_turn";
  g.position.set(SOFA.from[0], 0, SOFA.from[1]);
  scene.add(g);
  g.updateMatrixWorld(true);
  for (const o of pick) g.attach(o);
  g.position.set(SOFA.at[0], 0, SOFA.at[1]);
  g.rotation.y = SOFA.yaw;
  g.updateMatrixWorld(true);
  const move = new T.Matrix4().copy(g.matrixWorld).multiply(new T.Matrix4().makeTranslation(-SOFA.from[0], 0, -SOFA.from[1])), m = new T.Matrix4();
  scene.getObjectByName("Winter joinery")?.traverse((o) => {
    if (!o.isInstancedMesh) return;
    let hit = false;
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m);
      const e = m.elements;
      if (Math.abs(e[12] - SOFA.from[0]) < 0.68 && e[13] > 0.6 && e[13] < 0.82 && e[14] > -0.78 && e[14] < -0.72) {
        m.premultiply(move);
        o.setMatrixAt(i, m);
        hit = true;
      }
    }
    if (hit) {
      o.instanceMatrix.needsUpdate = true;
      o.computeBoundingSphere();
    }
  });
}
function tuckIn(scene) {
  const rug = scene.getObjectByName("rug");
  if (rug) {
    rug.position.z += SOFA.rug;
    rug.updateMatrixWorld(true);
  }
  const [dx, dz] = SOFA.side;
  if (!dx && !dz) return;
  const near = (v2) => v2.x > -3.93 && v2.x < -3.05 && v2.z > -1.02 && v2.z < -0.08 && v2.y < 1.2, v = new T.Vector3(), inv = new T.Matrix4();
  scene.getObjectByName("props_static")?.traverse((o) => {
    if (!o.isMesh) return;
    const a = o.geometry.attributes.position;
    inv.copy(o.matrixWorld).invert();
    let hit = 0;
    for (let i = 0; i < a.count; i++) {
      v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
      if (!near(v) || v.y < 0.45 && v.x < -3.83) continue;
      v.x += dx;
      v.z += dz;
      v.applyMatrix4(inv);
      a.setXYZ(i, v.x, v.y, v.z);
      hit++;
    }
    if (hit) {
      a.needsUpdate = true;
      o.geometry.computeBoundingSphere();
      o.geometry.computeBoundingBox();
    }
  });
  const tops = /* @__PURE__ */ new Set();
  scene.traverse((o) => {
    if (!/^(mb_|carousel|t_lily)/.test(o.name) && !o.isSprite) return;
    const b = new T.Box3().setFromObject(o);
    if (b.isEmpty() || !near(b.getCenter(v))) return;
    let t = o;
    for (let q = o.parent; q && q !== scene; q = q.parent) if (/^(mb_|carousel|t_lily)/.test(q.name)) t = q;
    tops.add(t);
  });
  for (const o of tops) {
    o.getWorldPosition(v);
    v.x += dx;
    v.z += dz;
    o.parent.worldToLocal(v);
    o.position.copy(v);
    o.updateMatrixWorld(true);
  }
}
export function loadNew(glb, names) {
  if (!NEW.on) return Promise.resolve({});
  const want = names.filter((n) => FILES.includes(n) && !(n === "lantern" && STYLE.on));
  return Promise.all(want.map((n) => glb("./winter/new1222/" + n + ".glb").catch((e) => {
    console.warn("新元素没载入", n, e);
    return null;
  }).then((m) => [n, m]))).then(Object.fromEntries);
}
export const BED_CAT = ["cat_" + NEW.cat, ...NEW.bed2 ? ["bed2"] : []];
function stand(m, { at, tall, yaw = 0, y = 0, foot = false }, name, keepRay = false) {
  const h = new T.Group();
  h.name = name;
  h.add(m);
  m.rotation.y = yaw;
  m.updateMatrixWorld(true);
  const b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
  if (foot) {
    const f = new T.Box3(), v = new T.Vector3();
    m.traverse((o) => {
      if (!o.isMesh) return;
      const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
        if (v.y < b.min.y + s.y * 0.04) f.expandByPoint(v);
      }
    });
    f.getCenter(v);
    c.x = v.x;
    c.z = v.z;
  }
  m.position.sub(new T.Vector3(c.x, b.min.y, c.z));
  h.scale.setScalar(tall / s.y);
  h.position.set(at[0], y, at[1]);
  m.traverse((o) => {
    if (o.isMesh) {
      if (!keepRay) o.raycast = () => {
      };
      if (o.material.map) o.material.map.anisotropy = 8;
      o.material.metalness = 0;
      o.material.roughness = 0.6;
    }
  });
  return h;
}
export function softShadow(w, d, o = 0.6) {
  const m = new T.Mesh(new T.PlaneGeometry(w, d), softMat(`k=${o.toFixed(3)}*pow(1.-smoothstep(.18,1.,u),1.6);`));
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = 1;
  m.raycast = () => {
  };
  return m;
}
function glowSkin(h, color, strength, lo = 0.42, hi = 0.85) {
  const list = [];
  h.traverse((o) => {
    if (o.isMesh && o.material.map) list.push(o);
  });
  return list.map((o) => {
    const m = new T.MeshBasicMaterial({ map: o.material.map, color, transparent: true, opacity: strength, depthWrite: false, blending: T.AdditiveBlending });
    m.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n diffuseColor.rgb*=smoothstep(" + lo.toFixed(2) + "," + hi.toFixed(2) + ",dot(diffuseColor.rgb,vec3(.3,.59,.11)));");
    };
    const g = new T.Mesh(o.geometry, m);
    g.raycast = () => {
    };
    g.renderOrder = 3;
    o.add(g);
    m.userData.base = strength;
    return m;
  });
}
export function floorPool(color, size, opacity) {
  const m = softMat("k=u<.4?mix(1.,.35,u/.4):mix(.35,0.,(u-.4)/.6);", { color, opacity, blending: T.AdditiveBlending, toneMapped: true });
  m.userData.base = opacity;
  const o = new T.Mesh(new T.PlaneGeometry(size, size), m);
  o.rotation.x = -Math.PI / 2;
  o.renderOrder = 2;
  o.raycast = () => {
  };
  return o;
}
export function dressNew(scene, light, { named, anchor }) {
  const group = new T.Group();
  group.name = "new_1222";
  const glows = [], flames = [];
  if (!NEW.on) return Object.assign(() => {
  }, { put() {
  } });
  turnSofa(scene);
  tuckIn(scene);
  scene.add(group);
  if (named.record_static) named.record_static.visible = false;
  const bulb = new T.Object3D();
  bulb.position.set(3.1553, 1.3288, -4.2006);
  bulb.name = "sc_floor0_bulb";
  group.add(bulb);
  named.sc_floor0_bulb = bulb;
  const glow = STYLE.on ? null : new T.PointLight(16762508, 0, 1.3, 1.6);
  if (glow) {
    glow.position.set(PLACE.lantern.at[0] + 0.16, PLACE.lantern.y + 0.14, PLACE.lantern.at[1]);
    glow.userData.base = 0;
    group.add(glow);
    flames.push(glow);
  }
  const put = (models) => {
    const had = new Set(group.children);
    const add = (key, spec, name = key) => {
      const m = models[key];
      if (!m) return null;
      const h = stand(m, spec, name);
      group.add(h);
      return h;
    };
    const low = add("lowtable", PLACE.lowtable);
    if (low && named.record_static) {
      named.record_static.visible = false;
      named.record_static.traverse((o) => {
        o.raycast = () => {
        };
      });
      low.updateMatrixWorld(true);
      const b = new T.Box3().setFromObject(low);
      anchor?.set((b.min.x + b.max.x) / 2, b.max.y, (b.min.z + b.max.z) / 2);
    }
    add("console", PLACE.console);
    const rack = STYLE.on ? null : add("magrack", PLACE.magrack);
    if (rack) {
      const paper = new T.MeshStandardMaterial({ color: 15326403, roughness: 0.95 });
      for (const [col, h, w, th, dz, tilt, dx] of [[8007732, 0.138, 0.108, 0.011, 0.013, 0.05, -0.026], [5005648, 0.163, 0.112, 0.01, -4e-3, -0.03, 0.03], [12756604, 0.176, 0.11, 8e-3, -0.02, 0.02, -0.012]]) {
        const cloth = new T.MeshStandardMaterial({ color: col, roughness: 0.92 }), g = new T.Group();
        for (const k2 of [-1, 1]) {
          const b = new T.Mesh(new RoundedBoxGeometry(w, h, 16e-4, 2, 7e-4), cloth);
          b.position.z = k2 * (th / 2);
          g.add(b);
        }
        const spine = new T.Mesh(new T.CylinderGeometry(th / 2 + 8e-4, th / 2 + 8e-4, h, 20, 1, false, Math.PI, Math.PI), cloth);
        spine.position.x = -w / 2;
        g.add(spine);
        const block = new T.Mesh(new T.BoxGeometry(w - 6e-3, h - 7e-3, th - 2e-3), paper);
        block.position.x = -2e-3;
        g.add(block);
        const a = PLACE.magrack.yaw, p = new T.Vector3(dx, 0, dz).applyAxisAngle(new T.Vector3(0, 1, 0), a);
        g.position.set(PLACE.magrack.at[0] + p.x, PLACE.magrack.y + 0.03 + h / 2, PLACE.magrack.at[1] + p.z);
        g.rotation.set(-0.1 + tilt * 0.3, a, tilt, "YXZ");
        g.traverse((o) => {
          o.raycast = () => {
          };
        });
        group.add(g);
      }
    }
    const lamp = add("floorlamp", PLACE.floorlamp);
    if (lamp) {
      const s = softShadow(0.72, 0.72, 0.8);
      s.position.set(PLACE.floorlamp.at[0], 0.013, PLACE.floorlamp.at[1]);
      group.add(s);
      lamp.updateMatrixWorld(true);
      const v = new T.Vector3(), c = new T.Vector3(), [fx, fz] = PLACE.floorlamp.at;
      let far = 0, n = 0;
      const pts = [];
      lamp.traverse((o) => {
        if (!o.isMesh) return;
        const a = o.geometry.attributes.position;
        for (let i = 0; i < a.count; i += 3) {
          v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld);
          if (v.y > 0.95) {
            const d = Math.hypot(v.x - fx, v.z - fz);
            far = Math.max(far, d);
            pts.push([v.x, v.y, v.z, d]);
          }
        }
      });
      for (const q of pts) if (q[3] > far - 0.2) {
        c.x += q[0];
        c.y += q[1];
        c.z += q[2];
        n++;
      }
      c.multiplyScalar(1 / n);
      bulb.position.copy(c);
      glows.push(...glowSkin(lamp, 16756832, 0.9, 0.12, 0.45));
      const pool = floorPool(16752720, 1.5, 0.4);
      pool.position.set(c.x, 0.012, c.z);
      group.add(pool);
      glows.push(pool.material);
    }
    const olive = add("olive", PLACE.olive);
    if (olive) {
      const s = softShadow(0.86, 0.86, 0.85);
      s.position.set(PLACE.olive.at[0], 0.013, PLACE.olive.at[1]);
      group.add(s);
    }
    const lan = add("lantern", PLACE.lantern);
    if (lan) {
      glows.push(...glowSkin(lan, 16755034, 1.25, 0.03, 0.26));
      if (glow) glow.userData.base = 0.34;
    }
    const bas = add("basket", PLACE.basket);
    if (bas) {
      const old = [];
      bas.traverse((o) => {
        if (o.isMesh && o.material.type === "MeshStandardMaterial") old.push(o);
      });
      old.forEach((o) => {
        const m = o.material;
        backWicker(o);
        m.onBeforeCompile = (s2) => {
          s2.fragmentShader = s2.fragmentShader.replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
      {float red=smoothstep(2.6,4.2,diffuseColor.r/max(diffuseColor.g,.002));reflectedLight.directSpecular*=1.-red;reflectedLight.indirectSpecular*=1.-red;}`);
        };
        m.customProgramCacheKey = () => "篮里毛线";
        noOldThrow(m);
      });
      basketThrow(scene);
      const s = softShadow(1.12, 1.12, 0.95);
      s.position.set(PLACE.basket.at[0], 0.013, PLACE.basket.at[1]);
      group.add(s);
    }
    if (models.cushions) {
      const g = models.cushions, tex = (f, r) => mapOf(f, { repeat: [r, r] }), col = (f, r) => mapOf(f, { srgb: true, repeat: [r, r] });
      const velvet = new T.MeshStandardMaterial({ color: 9259600, vertexColors: true, map: col("velour_velvet_diff_2k", 1.5), roughness: 0.82, bumpMap: tex("velour_velvet_rough_2k", 1.5), bumpScale: 2.4 }), linen = new T.MeshStandardMaterial({ color: 15983302, vertexColors: true, map: col("rough_linen_diff", 2.2), roughness: 0.96, bumpMap: tex("rough_linen_diff", 2.2), bumpScale: 3.2 });
      for (const [m, k2] of [[velvet, 2.6], [linen, 0.7]]) m.onBeforeCompile = (sh) => {
        sh.fragmentShader = sh.fragmentShader.replace("#include <lights_physical_fragment>", "diffuseColor.rgb*=.72+" + k2.toFixed(1) + "*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);\n#include <lights_physical_fragment>");
      }, m.customProgramCacheKey = () => "nap" + k2;
      g.traverse((o) => {
        if (o.isMesh) {
          o.material = /top/.test(o.name) || /top/.test(o.parent?.name) ? linen : velvet;
          o.raycast = () => {
          };
        }
      });
      g.name = "window_cushions";
      g.position.set(PLACE.cushions.at[0], 4e-3, PLACE.cushions.at[1]);
      g.rotation.y = PLACE.cushions.yaw;
      group.add(g);
      const s = softShadow(1.75, 1.75, 0.9);
      s.position.set(PLACE.cushions.at[0], 0.013, PLACE.cushions.at[1]);
      group.add(s);
    }
    if (NEW.bed2 && models.bed2) {
      const old = scene.getObjectByName("new_bed");
      if (old) old.visible = false;
      group.add(stand(models.bed2, { at: [3.34, 2.304], tall: 2.58, yaw: Math.PI }, "bed2_compare", true));
    }
    const ck = "cat_" + NEW.cat, cs = PLACE.cat[NEW.cat];
    if (models[ck] && cs) {
      scene.updateMatrixWorld(true);
      const r = new T.Raycaster(new T.Vector3(cs.at[0], 1.7, cs.at[1]), new T.Vector3(0, -1, 0));
      const bed = scene.getObjectByName(NEW.bed2 ? "bed2_compare" : "new_bed") || scene, hit = r.intersectObject(bed, true).find((h) => h.object.visible);
      const top = hit ? hit.point.y : 0.75;
      group.add(stand(models[ck], { ...cs, y: top - 0.025 }, "bed_cat"));
    }
    const fresh = group.children.filter((o) => !had.has(o));
    light.adopt({ traverse: (f) => fresh.forEach((o) => o.traverse(f)) }, { label: () => "sofa:新元素", bake: "none" });
  };
  let k = 1;
  const tick = (dt, t, off) => {
    k = T.MathUtils.damp(k, off ? 0 : 1, 3.2, dt);
    const f = 1 + Math.sin(t * 7.3) * 0.04 + Math.sin(t * 13.1) * 0.03;
    for (const m of glows) m.opacity = m.userData.base * k * f;
    for (const l of flames) l.intensity = l.userData.base * k * f;
  };
  tick.put = put;
  return tick;
}

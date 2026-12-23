import * as T from "three";
import { SOFA } from "./sofa.js?v=pub1224d";
import { STYLE } from "./styleconf.js?v=pub1224d";
const V = T.Vector3;
const shots = {
  spring: [[-1.12, 1.793, -3.09], [-1.12, 1.793, -4.51], 56, 63],
  teddy: [[1.29, 1.42, -1.735], [3.95, 0.824, 0.22], 39, 57],
  cuddle: [[2.18, 1.32, -1.1], [3.81, 1.044, 0.11], 37, 53],
  home: [[-4.08, 1.48, -3.99], [1.26, 1.2, 0.18], 53, 65],
  classic: [[0.94, 1.46, -3.48], [-0.43, 1.21, 2.65], 42, 65],
  tree: [[0.64, 1.43, -1.56], [0.85, 1.44, 2.55], 50, 62],
  folds: [[1.058, 1.644, -0.16], [2.245, 1.664, 1.11], 43, 56],
  bow: [[1.57, 1.284, 0.829], [2.158, 1.136, 1.146], 35, 57],
  bed: [[2.16, 1.37, -1.92], [3.22, 1.21, 2.24], 45, 73],
  lounge: [[-0.25, 1.37, 1.91], [SOFA.world(-0.07, 0.13)[0], 0.565, SOFA.world(-0.07, 0.13)[1]], 50, 72],
  cabinet: [[-2.56, 1.08, 1.05], [-4.17, 0.494, 1.61], 44, 60],
  vinyl: [[-3.63, 1.048, 1.47], [-4.18, 0.719, 1.632], 40, 57],
  window: [[1.37, 1.46, -0.86], [5, 1.44, -1.86], 54, 67],
  sit: [[SOFA.world(0, -0.04)[0], 1.06, SOFA.world(0, -0.04)[1]], [-1.9, 0.93, 3.23], 53, 70],
  lie: [[3.34, 1.4, 2.85], [3.34, 2, 1.5], 58, 67],
  fire: [[-1.39, 1.17, 0.69], [-1.9, 1.1, 3.18], 60, 78],
  desk: [[-1.956, 1.146, -3.339], [1.4, 1.024, -3.828], 50, 57],
  detail: [[-2.52, 1.14, -3.456], [-1.154, 0.842, -4.245], 43, 65],
  album: [[-0.925, 1.414, -3.745], [-0.788, 0.93, -4.27], 41, 69],
  casket: [[1.24 + STYLE.vanityX - 1.66, 1.235, -3.42], [1.115 + STYLE.vanityX - 1.66, 0.805, -3.965], 36, 50],
  
  ...Object.fromEntries([["drawer", 1.143], ["drawerM", 1.66], ["drawerR", 2.178]].map(([k, x]) => [k, [[x + STYLE.vanityX - 1.66, 1.31, -3.17], [x + STYLE.vanityX - 1.66, 0.665, -3.655], k === "drawerM" ? 44 : 38, k === "drawerM" ? 62 : 52]])),
  
  door: [[-3.11, 1.48, -1.71], [-3.1, 1.23, -4.6], 58, 67],
  entry: [[-1.27, 1.49, -1.936], [-1.12, 1.2, -4.48], 55, 74],
  music: [[-2.88 + SOFA.side[0], 1.035, -0.06 + SOFA.side[1]], [-3.37 + SOFA.side[0], 0.808, -0.417 + SOFA.side[1]], 40, 54]
};
const upright = new V(0, 1, 0);
const clamp = T.MathUtils.clamp;
const lerp = T.MathUtils.lerp;
function framing(name) {
  const [eye, target, wide, tall] = shots[name];
  const vertical = innerWidth / innerHeight < 0.92;
  let pos = new V(...eye);
  let look = new V(...target);
  if (vertical) {
    if (name === "home") {
      pos.set(0.55, 1.49, -4.16);
      look.set(-0.49, 1.2, 2.7);
    }
    if (name === "desk") {
      pos.set(-1.821, 1.177, -3.638);
      look.set(1.41, 1.126, -4.025);
    }
    if (name === "entry") pos.set(-1.15, 1.46, -1.67);
    if (name === "vinyl") pos.set(-3.565, 1.14, 1.48);
    if (name === "vinyl") look.y = 0.735;
    if (name === "bed") pos.set(2.4, 1.4, -2.45);
    if (name === "bed") look.set(3.255, 1.15, 2.26);
  }
  const rotation = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(pos, look, upright));
  const mix = T.MathUtils.smoothstep(1.55 - innerWidth / innerHeight, 0, 1);
  const narrow = Math.max(1, 0.56 * innerHeight / innerWidth);
  const fov = 2 * Math.atan(Math.tan(lerp(wide, tall, mix) * Math.PI / 360) * narrow) * 180 / Math.PI;
  return { pos, look, rotation, fov: Math.min(88, fov), name };
}
const DESK = (({ at, w, d }) => [at[0] - w / 2 - 0.1, at[0] + w / 2 + 0.1, at[1] - d / 2 - 0.12, at[1] + d / 2 + 0.1])(STYLE.desk);
const furniture = [
  [-2.19, -0.045, -4.73, -3.87],
  (([w, d]) => [SOFA.at[0] - w - 0.1, SOFA.at[0] + w + 0.1, SOFA.at[1] - d, SOFA.at[1] + d + 0.1])(SOFA.reach(1.07, 0.5)),
  [-4.5, -3.72, -3.6, -1.66],
  [2.92, 3.4, -4.6, -3.98],
  [SOFA.basketAt[0] - 0.26, SOFA.basketAt[0] + 0.26, SOFA.basketAt[1] - 0.26, SOFA.basketAt[1] + 0.26],
  [-2.55, -1.25, 0.33, 1.17],
  [1.94, 4.74, 0.82, 3.57],
  [-4.53, -3.73, 1, 2.2],
  [-3.84 + SOFA.side[0], -3.04 + SOFA.side[0], -0.79 + SOFA.side[1], -0.08 + SOFA.side[1]],
  [-3.18, -0.65, 2.81, 3.65]
];
const VANITY = [STYLE.vanityX - 0.86, STYLE.vanityX + 0.86, -4.73, -3.6];
function avoidFurniture(p) {
  for (const [x0, x1, z0, z1] of STYLE.on ? [...furniture, DESK, VANITY] : furniture) {
    if (p.x <= x0 || p.x >= x1 || p.z <= z0 || p.z >= z1) continue;
    const nearest = Math.min(p.x - x0, x1 - p.x, p.z - z0, z1 - p.z);
    if (nearest === p.x - x0) p.x = x0;
    else if (nearest === x1 - p.x) p.x = x1;
    else if (nearest === p.z - z0) p.z = z0;
    else p.z = z1;
  }
  const dx = p.x - 0.85, dz = p.z - 2.55;
  const dist = Math.hypot(dx, dz);
  if (dist < 1.21) {
    p.x = 0.85 + dx / Math.max(dist, 1e-3) * 1.21;
    p.z = 2.55 + dz / Math.max(dist, 1e-3) * 1.21;
  }
}
const outside = (p) => p.z < -4.6 || p.x > 5.05 || p.x < -4.8;
function route(a, b) {
  const entry = (p2) => {
    const nodes = [];
    if (outside(p2)) {
      if (p2.x > 5 || p2.x < -4.8) nodes.push(new V(p2.x, 1.55, -5.8));
      if (p2.distanceTo(new V(-3.1, 1.52, -5.42)) > 0.24) nodes.push(new V(-3.1, 1.52, -5.42));
      nodes.push(new V(-3.1, 1.53, -3.69));
    } else if (p2.z > 0.88 && p2.x > 2.08 && p2.x < 4.67) {
      nodes.push(new V(3.35, 1.39, 0.42));
    }
    return nodes;
  };
  const start = entry(a), end = entry(b);
  const before = start.at(-1) || a, after = end.at(-1) || b;
  const via = [];
  const left = before.x < after.x ? before : after, right = left === before ? after : before;
  if (left.x < -2.55 && left.z > -0.87 && right.x > -0.6) {
    const x = -1.44;
    const z = lerp(left.z, right.z, (x - left.x) / (right.x - left.x));
    if (z > -0.96) via.push(new V(-1.44, 1.57, Math.min(0.37, z)));
  }
  if (before.x > after.x) via.reverse();
  const pts = [a, ...start, ...via, ...end.reverse(), b];
  const path = new T.CurvePath();
  let p = a;
  if (pts.length === 2) {
    const control = a.clone().lerp(b, 0.5);
    control.y += Math.min(0.095, a.distanceTo(b) * 0.022);
    path.add(new T.QuadraticBezierCurve3(a, control, b));
  } else {
    for (let i = 1; i < pts.length - 1; i++) {
      const here = pts[i], next = pts[i + 1];
      const radius = Math.min(0.45, here.distanceTo(p) * 0.38, here.distanceTo(next) * 0.38);
      if (radius < 1e-4) continue;
      const t = here.clone().lerp(p, radius / here.distanceTo(p));
      const u = here.clone().lerp(next, radius / here.distanceTo(next));
      path.add(new T.LineCurve3(p, t));
      path.add(new T.QuadraticBezierCurve3(t, here, u));
      p = u;
    }
    if (p.distanceTo(b) > 1e-4) path.add(new T.LineCurve3(p, b));
  }
  return path;
}
const shortest = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function tourCamera(camera, controls, door, sound, onChange) {
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const keys = /* @__PURE__ */ new Set();
  const velocity = new V();
  const euler = new T.Euler(0, 0, 0, "YXZ");
  let name = "home", tween = null, previous = null, goal = null;
  let bedReturn = null;
  let yaw = 0, pitch = 0, zoom = 0, orbit = 0, tilt = 0, dragging = false;
  const baseOffset = new V();
  let pivot = null, elapsed = 0;
  const current = () => ({ pos: camera.position.clone(), rotation: camera.quaternion.clone(), fov: camera.fov, name });
  function resetView() {
    const shot = framing(name);
    camera.position.copy(shot.pos);
    camera.quaternion.copy(shot.rotation);
    camera.fov = zoom = shot.fov;
    camera.updateProjectionMatrix();
    pivot = shot.look;
    baseOffset.subVectors(shot.pos, pivot);
    sync();
  }
  function sync() {
    euler.setFromQuaternion(camera.quaternion, "YXZ");
    pitch = euler.x;
    yaw = euler.y;
    orbit = tilt = 0;
  }
  resetView();
  function glide(to, seconds = 1.12) {
    const from = current();
    const path = route(from.pos, to.pos);
    const start = new T.Euler().setFromQuaternion(from.rotation, "YXZ");
    const end = new T.Euler().setFromQuaternion(to.rotation, "YXZ");
    const turn = shortest(end.y - start.y);
    const length = path.getLength();
    seconds = clamp(Math.max(0.56 + 0.135 * length, 0.54 + Math.abs(turn) * 0.32, seconds * 0.76), 0.6, 2.65);
    tween = { from, to, path, start, end, turn, length, time: 0, duration: reduced ? 0 : seconds };
    goal = null;
    velocity.set(0, 0, 0);
    zoom = to.fov;
    name = to.name;
    pivot = to.look;
    if (pivot) baseOffset.subVectors(to.pos, pivot);
    onChange(name);
  }
  function go(next) {
    if (controls.isLocked) controls.unlock();
    if (next === "lie" || next === "folds" || next === "bow") {
      if (name === "bed") bedReturn = "bed";
    } else bedReturn = null;
    if (next === "home") previous = null;
    else if (!previous || name === "free" || name === "home") previous = current();
    glide(framing(next), next === "vinyl" ? 1.32 : 1.04);
  }
  function back() {
    if (controls.isLocked) controls.unlock();
    if (bedReturn) {
      const target = bedReturn;
      bedReturn = null;
      glide(framing(target));
      return;
    }
    const to = previous ?? framing("home");
    previous = null;
    if (to.name === "home") glide(framing("home"));
    else glide(to);
  }
  function free() {
    if (name === "free" && !tween) return;
    tween = null;
    sync();
    previous = null;
    bedReturn = null;
    name = "free";
    zoom = camera.fov;
    onChange(name);
  }
  function pan(dx, dy) {
    if (tween) {
      const p = camera.position;
      if (p.x > 2.08 && p.x < 4.67 && p.z > 0.87) return;
      free();
    }
    goal = null;
    if (name === "vinyl" || name === "music") {
      orbit = clamp(orbit - dx * 4e-3, -0.74, 0.74);
      tilt = clamp(tilt + dy * 3e-3, -0.21, 0.53);
      return;
    }
    yaw += dx * camera.fov * Math.PI / (180 * innerHeight);
    pitch = clamp(pitch + dy * camera.fov * Math.PI / (180 * innerHeight), -1.37, 1.37);
  }
  function moveTo(p) {
    if (name === "lie" || name === "sit") {
      back();
      return;
    }
    free();
    goal = p.clone();
    goal.y = 0;
    goal.x = clamp(goal.x, -4.23, 4.73);
    goal.z = clamp(goal.z, -4.36, 3.32);
  }
  function key(code, down) {
    if (!down) {
      keys.delete(code);
      return;
    }
    if (!/^(Key[WASD]|Arrow(Up|Down|Left|Right)|Shift(Left|Right)|Space)$/.test(code)) return;
    if (code.startsWith("Shift")) {
      keys.add(code);
      return;
    }
    if (name === "lie" || name === "sit") {
      back();
      return;
    }
    if (code === "Space") return;
    free();
    keys.add(code);
    goal = null;
  }
  const direction = new V(), front = new V(), side = new V(), last = new V();
  function move(dt) {
    direction.set(0, 0, 0);
    if (goal) {
      direction.subVectors(goal, camera.position);
      direction.y = 0;
      if (direction.length() < 0.115) {
        goal = null;
        direction.set(0, 0, 0);
      }
    } else if (keys.size) {
      camera.getWorldDirection(front);
      front.y = 0;
      front.normalize();
      side.crossVectors(front, upright);
      if (keys.has("KeyW") || keys.has("ArrowUp")) direction.add(front);
      if (keys.has("KeyS") || keys.has("ArrowDown")) direction.sub(front);
      if (keys.has("KeyA") || keys.has("ArrowLeft")) direction.sub(side);
      if (keys.has("KeyD") || keys.has("ArrowRight")) direction.add(side);
    }
    const speed = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 2.65 : 1.65;
    direction.normalize().multiplyScalar(speed);
    velocity.lerp(direction, 1 - Math.exp(-dt * 13));
    const p = camera.position;
    last.copy(p);
    p.addScaledVector(velocity, dt);
    p.x = clamp(p.x, -4.23, 4.73);
    p.z = clamp(p.z, -4.36, 3.32);
    avoidFurniture(p);
    p.x = clamp(p.x, -4.23, 4.73);
    p.z = clamp(p.z, -4.36, 3.32);
    const moved = Math.hypot(p.x - last.x, p.z - last.z);
    if (goal && moved < 1e-4 && velocity.length() > 0.25) goal = null;
    elapsed += moved;
    const walk = reduced ? 0 : Math.sin(elapsed * 8) * 0.011 * clamp(velocity.length(), 0, 1);
    p.y = T.MathUtils.damp(p.y, 1.57 + walk, 9, dt);
    sound.step(moved > 3e-3, dt, speed > 2);
  }
  function update(dt) {
    if (tween) {
      const w = tween;
      w.time += dt;
      const progress = w.duration ? clamp(w.time / w.duration, 0, 1) : 1;
      const k = progress * progress * (3 - 2 * progress);
      if (w.length > 1e-5) w.path.getPoint(k, camera.position);
      const facing = k + 0.11 * Math.sin(k * Math.PI);
      camera.rotation.set(lerp(w.start.x, w.end.x, k), w.start.y + w.turn * facing, 0, "YXZ");
      camera.fov = lerp(w.from.fov, w.to.fov, k);
      camera.updateProjectionMatrix();
      if (progress === 1) {
        camera.position.copy(w.to.pos);
        camera.quaternion.copy(w.to.rotation);
        tween = null;
        sync();
      }
      return;
    }
    if (name === "free" && (goal || keys.size || velocity.lengthSq() > 1e-5 || Math.abs(camera.position.y - 1.57) > 1e-3)) move(dt);
    if (!controls.isLocked) {
      const a = 1 - Math.exp(-dt * (dragging ? 26 : 16));
      if (name === "vinyl" || name === "music") {
        const v = baseOffset.clone();
        const coords = new T.Spherical().setFromVector3(v);
        coords.theta += orbit;
        coords.phi = clamp(coords.phi - tilt, 0.3, 1.38);
        camera.position.lerp(v.setFromSpherical(coords).add(pivot), a);
        camera.lookAt(pivot);
      } else {
        euler.setFromQuaternion(camera.quaternion, "YXZ");
        euler.x = lerp(euler.x, pitch, a);
        euler.y += Math.atan2(Math.sin(yaw - euler.y), Math.cos(yaw - euler.y)) * a;
        euler.z = 0;
        camera.quaternion.setFromEuler(euler);
      }
    }
    if (Math.abs(camera.fov - zoom) > 2e-3) {
      camera.fov = T.MathUtils.damp(camera.fov, zoom, 14, dt);
      camera.updateProjectionMatrix();
    }
  }
  return {
    update,
    go,
    back,
    free,
    moveTo,
    key,
    pan,
    sync,
    get name() {
      return name;
    },
    get moving() {
      return !!tween || !!goal || velocity.lengthSq() > 2e-3;
    },
    drag(v) {
      dragging = v;
    },
    release() {
      keys.clear();
      velocity.set(0, 0, 0);
      goal = null;
    },
    zoomBy(delta) {
      if (!tween) zoom = clamp(zoom + delta, 25, 82);
    },
    resize() {
      if (name === "free") return;
      tween = null;
      resetView();
    }
  };
}

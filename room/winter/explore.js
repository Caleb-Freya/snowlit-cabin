import * as T from "three";
import { SOFA } from "./sofa.js?v=pub1224d";
import { STYLE } from "./styleconf.js?v=pub1224d";
import { GLOBE_BOX } from "./bookcase.js?v=pub1224d";
import { tourCamera } from "./views.js?v=pub1224d";
const V = T.Vector3;
const byId = (id) => document.getElementById(id);
const captions = {
  album: "翻开相册",
  snowglobe: "晃一晃雪景球",
  cat: "摸摸猫",
  yarn: "拨一下毛线团",
  drawer: "拉开抽屉",
  memoryTree: "去看圣诞树",
  memoryMusic: "去看八音盒",
  memoryFire: "去壁炉边",
  entry: "走近玄关",
  tree: "摇一摇树",
  bed: "走近公主床",
  duvet: "轻按被子",
  gift: "拆礼物",
  window: "去窗边",
  sit: "坐下",
  fire: "靠近壁炉",
  sock: "摸摸袜子",
  music: "看看八音盒",
  lamp: "开关灯",
  vinyl: "点亮圣诞村",
  cup: "那杯奶茶",
  cal: "日历",
  bunny: "摸摸兔子",
  crab: "小瓷偶",
  balloon: "戳气球",
  deco: "碰碰礼物"
};
function makePicker(named, door, camera, duvet, treeGifts, play, hunt) {
  const ray = new T.Raycaster();
  const uv = new T.Vector2();
  const ground = new T.Plane(new V(0, 1, 0), 0);
  const targets = [];
  function box(kind, center, size, obj = null) {
    const bounds = new T.Box3().setFromCenterAndSize(new V(...center), new V(...size));
    targets.push({ kind, obj, bounds });
  }
  function match(kind, obj, extra = 0.015) {
    if (!obj) return;
    const bounds = new T.Box3().setFromObject(obj).expandByScalar(extra);
    if (!bounds.isEmpty()) targets.push({ kind, obj, bounds });
  }
  box("entry", [-1.12, 1.793, -4.53], [1.43, 0.98, 0.1]);
  box("entry", [-1.12, 0.715, -4.31], [1.86, 0.32, 0.43]);
  box("album", [-0.785, 0.925, -4.264], [0.442, 0.083, 0.38]);
  box("lamp", [-1.808, 1.255, -4.3], [0.374, 0.486, 0.382]);
  if (STYLE.on && STYLE.shelf) box("snowglobe", ...GLOBE_BOX);
  else {
    box("memoryFire", [-4.433, 1.93, -3.34], [0.073, 0.36, 0.49]);
    box("memoryMusic", [-4.433, 1.48, -3.31], [0.073, 0.325, 0.34]);
    box("memoryTree", [-4.433, 1.73, -2.81], [0.073, 0.489, 0.37]);
  }
  box("bed", [3.35, 1.15, 2.3], [2.46, 2.3, 2.57]);
  box("vinyl", [-4.16, 0.515, 1.6], [0.66, 1.03, 1.02]);
  {
    const [w, d] = SOFA.reach(1.045, 0.515);
    box("sit", [SOFA.at[0], 0.42, SOFA.at[1]], [w * 2, 0.87, d * 2]);
  }
  box("fire", [-1.9, 1.15, 3.34], [2.34, 2.3, 0.45]);
  box("window", [4.98, 1.8, -1.76], [0.05, 3.6, 5.24]);
  box("music", [-3.35 + SOFA.side[0], 0.814, -0.4 + SOFA.side[1]], [0.34, 0.35, 0.34]);
  box("cal", [-0.352, 1.76, 3.53], [0.36, 0.44, 0.09]);
  box("lamp", [2, 0.88, 3.25], [0.29, 0.25, 0.28]);
  for (let level = 0; level < 11; level++) {
    const radius = 1.04 - level * 0.085;
    box("tree", [0.85, 0.5 + level * 0.23, 2.55], [radius * 1.8, 0.24, radius * 1.8]);
  }
  box("tree", [0.85, 2.86, 2.55], [0.43, 0.46, 0.29]);
  for (const [key, o] of Object.entries(named)) {
    if (/^sock_.*_g$/.test(key)) match("sock", o);
    if (key === "cup") match("cup", o, 0.03);
    if (/^(sc_.*|lily.*|t_lily)_bulb$/.test(key)) {
      box("lamp", o.getWorldPosition(new V()).toArray(), [0.23, 0.26, 0.24]);
    }
  }
  if (treeGifts?.heroes) {
    for (const [id, h] of Object.entries(treeGifts.heroes)) {
      match("heroGift", h.root, 0.045);
      targets.at(-1).giftId = id;
    }
  }
  for (const { kind, center, size } of play?.targets || []) box(kind, center.toArray(), size.toArray());
  for (const { id, center, size } of hunt?.targets || []) {
    box("crabby", center.toArray(), size.toArray());
    targets.at(-1).crab = id;
  }
  const balls = [];
  named.balloons_static?.traverse((o) => {
    if (o.isMesh && o.material.userData.label?.match(/^balloons:气球\d/)) balls.push(o);
  });
  let mail = targets.find((t) => t.kind === "mail");
  const corner = new V(), sofa = targets.find((t) => t.kind === "sit");
  function nearMail(x, y, found) {
    if (!mail || found?.kind === "mail") return !!mail;
    const { min, max } = mail.bounds;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 8; i++) {
      corner.set(i & 1 ? max.x : min.x, i & 2 ? max.y : min.y, i & 4 ? max.z : min.z).project(camera);
      if (corner.z > 1 || corner.z < -1) return false;
      const u = (corner.x + 1) * innerWidth / 2, v = (1 - corner.y) * innerHeight / 2;
      x0 = Math.min(x0, u);
      x1 = Math.max(x1, u);
      y0 = Math.min(y0, v);
      y1 = Math.max(y1, v);
    }
    const off = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
    if (off > (found?.kind === "candle" ? y > (y0 + y1) / 2 ? 16 : 5 : 24)) return false;
    mail.bounds.getCenter(corner);
    const far = corner.distanceTo(camera.position);
    if (far > 6) return false;
    const back = new T.Ray(camera.position.clone(), corner.clone().sub(camera.position).normalize()), block = new V();
    return seated() || !back.intersectBox(sofa.bounds, block) || block.distanceTo(camera.position) > far;
  }
  const seated = () => {
    const p = camera.position, b = sofa.bounds;
    return p.x > b.min.x && p.x < b.max.x && p.z > b.min.z - 0.1 && p.z < b.max.z + 0.1;
  };
  const slim = new T.Box3(), wide = new V();
  const shown = (o) => {
    for (; o; o = o.parent) if (!o.visible) return false;
    return true;
  };
  const point = new V();
  const doorTarget = { kind: "door", bounds: new T.Box3() };
  targets.push(doorTarget);
  const pick = (x, y, tap = false) => {
    uv.set(2 * x / innerWidth - 1, 1 - 2 * y / innerHeight);
    ray.setFromCamera(uv, camera);
    if (door.pivot) doorTarget.bounds.setFromObject(door.pivot);
    let nearest = Infinity, found = null;
    for (const hit of targets) {
      if (hit.crab && hunt.gone(hit.crab)) continue;
      if (hit === sofa && seated()) continue;
      if (hit.kind === "cup" && !shown(hit.obj)) continue;
      if (hit.bounds.containsPoint(camera.position) || !ray.ray.intersectBox(hit.bounds, point)) continue;
      const d = point.distanceTo(camera.position);
      if (d >= nearest) continue;
      nearest = d;
      found = hit;
    }
    if (found && found.kind !== "crabby") for (const hit of targets) {
      if (!hit.crab || hunt.gone(hit.crab) || !ray.ray.intersectsBox(hit.bounds)) continue;
      slim.copy(found.bounds);
      if (found.kind === "goodnight") {
        slim.getSize(wide);
        slim.expandByVector(wide.set(-0.14 * wide.x, 0, -0.14 * wide.z));
      }
      if (found.bounds.containsPoint(hit.bounds.getCenter(corner)) || found.kind === "goodnight" && !ray.ray.intersectsBox(slim)) {
        found = hit;
        nearest = corner.distanceTo(camera.position);
        break;
      }
    }
    if (nearMail(x, y, found)) return mail;
    if (duvet.mesh && (!found || found.kind === "bed") && camera.position.distanceTo(duvet.mesh.position) < 4.9) {
      if (tap) {
        const surface = ray.intersectObject(duvet.mesh, true)[0];
        if (surface) return { kind: "duvet", point: surface.point };
      }
    }
    if (tap && balls.length) {
      const ball = ray.intersectObjects(balls, false)[0];
      if (ball && ball.distance < nearest) return { kind: "balloon", point: ball.point };
    }
    if (found?.kind === "window" && door.slide > 0.8 && ray.ray.intersectBox(found.bounds, point) && Math.abs(point.z + 1.99) < 0.46) found = null;
    const pet = globalThis.__nook?.pick(ray, x, y, camera, found, nearest);
    if (pet) return pet;
    const box1 = globalThis.__casket?.pick(x, y, camera, found, nearest);
    if (box1) return box1;
    const pull = globalThis.__drawer?.pick(x, y, camera, found, nearest);
    if (pull) return pull;
    if (found) return found;
    if (ray.ray.intersectPlane(ground, point) && point.distanceTo(camera.position) < 12)
      return { kind: "floor", point: point.clone() };
    return null;
  };
  pick.add = (list) => {
    for (const { kind, id, center, size } of list) {
      box(kind, center.toArray(), size.toArray());
      if (kind === "crabby") targets.at(-1).crab = id;
    }
    mail = targets.find((t) => t.kind === "mail");
  };
  return pick;
}
export function explore({ reading, swingState, camera, renderer, controls, named, Sound, Door, Duvet, anim, clock, lights, frost, getPlayer, treeGifts, play, hunt, changeSnow, want }) {
  const canvas = renderer.domElement;
  const hud = byId("hud"), tip = byId("tip"), hint = byId("hint"), note = byId("note");
  const primary = byId("primary"), secondary = byId("secondary");
  const nav = [...hud.querySelectorAll("[data-stop]")];
  const soundButton = byId("sound");
  const vinylButton = nav.find((el) => el.dataset.stop === "vinyl");
  let ready = false, waiting = false, muted = true, soundChosen = false, hidden = false;
  let noteTimer = 0, hoverTime = 0;
  let mouse = null, hovered = null, dragged = false, span = 0;
  const fingers = /* @__PURE__ */ new Map();
  let petting = false;
  const picker = makePicker(named, Door, camera, Duvet, treeGifts, play, hunt);
  const tour = tourCamera(camera, controls, Door, Sound, renderActions);
  const fadeHint = () => {
    hint.style.opacity = "0";
  };
  let hintTimer = setTimeout(fadeHint, 7500);
  function notify(label) {
    clearTimeout(hintTimer);
    hint.textContent = label;
    hint.hidden = false;
    hint.style.opacity = "1";
    hintTimer = setTimeout(fadeHint, 2600);
  }
  function setSound(on) {
    muted = !on;
    soundChosen = true;
    if (on) Sound.start().catch(() => notify("轻点声音键重试"));
    if (Sound.master) Sound.master.gain.setTargetAtTime(on ? 1 : 0, Sound.ctx.currentTime, 0.065);
    getPlayer()?.setVolume(on ? 1 : 0);
    soundButton.setAttribute("aria-pressed", String(on));
    soundButton.title = on ? "关闭声音" : "打开声音";
    soundButton.setAttribute("aria-label", soundButton.title);
  }
  function engage() {
    if (!soundChosen) setSound(true);
    if (Sound.ctx?.state === "suspended" && !muted) Sound.ctx.resume().catch(() => {
    });
  }
  function playRecord() {
    if (!ready) {
      want?.("vinyl");
      notify("唱片机正在准备");
      return;
    }
    const player = getPlayer();
    if (!player.isOpen) Sound.play("record_needle", 0.52);
    player.setVolume(muted ? 0 : 1);
    player.toggle().catch(() => notify("请再轻点一次唱片"));
    renderActions(tour.name);
  }
  function visit(name) {
    if (name === "spring") swingState.playing = true;
    want?.(name);
    engage();
    cancelNote();
    if (name === "vinyl" && !ready) {
      waiting = true;
      notify("唱片机正在准备");
      return;
    }
    waiting = false;
    if (name === "vinyl" && !getPlayer().isOpen) playRecord();
    if (name === "sit") Sound.play("sofa_sit");
    if (name === "lie") Sound.play("bed_lie");
    tour.go(name);
  }
  function readAlbum() {
    tour.release();
    clearTip();
    cancelNote();
    waiting = false;
    if (controls.isLocked) controls.unlock();
    reading.open();
  }
  function action(button, label, fn) {
    button.hidden = !label;
    button.textContent = label || "";
    button.onclick = fn || null;
  }
  function renderActions(name) {
    if (name !== "window" && frost.active) frost.toggle();
    tip.style.opacity = 0;
    byId("actions").hidden = false;
    byId("back").textContent = name === "sit" || name === "lie" ? "起身" : "返回";
    for (const el of nav) el.setAttribute("aria-current", String(el.dataset.stop === (["folds", "bow", "lie"].includes(name) ? "bed" : ["lounge", "sit"].includes(name) ? "fire" : name === "cabinet" ? "vinyl" : name)));
    action(primary);
    action(secondary);
    action(byId("closer"), name === "bed" ? "看床幔" : null, () => visit("folds"));
    if (name === "teddy") {
      action(primary, "看近一点", () => visit("cuddle"));
      action(secondary, "退到床尾", () => visit("bed"));
    }
    if (name === "cuddle") {
      action(primary, "退后看", () => visit("teddy"));
    }
    if (name === "teddy" || name === "cuddle") action(byId("closer"), lights.off ? "天亮了" : "说晚安", () => {
      play.tap("goodnight");
      setTimeout(() => renderActions(tour.name), 1500);
    });
    if (name === "spring") {
      action(primary, swingState.playing ? "暂停秋千" : "播放秋千", () => {
        swingState.playing = !swingState.playing;
        renderActions(name);
      });
      action(secondary, "退到玄关", () => visit("entry"));
    }
    if (name === "desk") {
      action(primary, "看桌边细节", () => visit("detail"));
      action(secondary, "正看玄关", () => visit("entry"));
    }
    if (name === "detail") {
      action(primary, "望向雪窗", () => visit("desk"));
      action(secondary, "翻开相册", readAlbum);
    }
    if (name === "home") {
      action(byId("closer"), "看晚安熊", () => visit("teddy"));
      action(secondary, "走近玄关桌", () => visit("desk"));
      byId("back").hidden = true;
      action(primary, "正看圣诞树", () => visit("classic"));
    } else byId("back").hidden = false;
    if (name === "folds" || name === "bow") {
      action(primary, name === "folds" ? "看蝴蝶结" : "看顶幔", () => visit(name === "folds" ? "bow" : "folds"));
    }
    if (name === "door") action(byId("closer"), "看看玄关", () => visit("entry"));
    if (name === "album") {
      action(primary, "翻开相册", readAlbum);
      action(secondary, "看看玄关", () => visit("entry"));
    }
    if (name === "entry") {
      action(byId("closer"), "翻开相册", readAlbum);
      action(secondary, "望向雪窗", () => visit("desk"));
    }
    if (name === "casket") action(primary, "合上首饰盒", shutCasket);
    else if (name !== "free") globalThis.__casket?.set(false, Sound);
    if (/^drawer/.test(name)) action(primary, "合上抽屉", shutDrawer);
    else if (name !== "free") globalThis.__drawer?.set(null, Sound);
    if (name === "vinyl") action(primary, getPlayer()?.isOpen ? "收起雪村" : "点亮雪村", playRecord);
    if (name === "vinyl") action(secondary, "退后看唱片柜", () => visit("cabinet"));
    if (name === "cabinet") action(primary, "走近唱片机", () => visit("vinyl"));
    if (name === "lounge") action(primary, "坐到沙发上", () => visit("sit"));
    if (name === "fire") action(secondary, "回头看客厅", () => visit("lounge"));
    const letter = () => {
      engage();
      play.tap("mail");
    };
    if (name === "fire") action(byId("closer"), "拆桌上的信", letter);
    if (name === "sit") action(primary, "拆桌上的信", letter);
    if (name === "lounge") action(secondary, "拆桌上的信", letter);
    if (name === "tree") action(primary, "摇一摇树", shake);
    if (name === "bed") {
      action(secondary, "躺下", () => visit("lie"));
    }
    if (name === "window") {
      action(secondary, "在玻璃上写字", () => {
        Door.sliding = false;
        frost.toggle();
        renderActions(name);
      });
      frost.onDone = () => {
        frost.toggle();
        renderActions("window");
      };
    }
    if (name === "fire") action(primary, "坐到沙发上", () => visit("sit"));
    if (name === "sit" || name === "music") {
      action(secondary, lights.off ? "打开灯" : "熄灯", () => {
        lights.toggle();
        renderActions(name);
      });
    }
    if (name !== "home") fadeHint();
    hud.dataset.view = name;
  }
  function shake() {
    anim.tree = clock.elapsedTime;
    Sound.play("tree_bells");
  }
  function cancelNote() {
    clearTimeout(noteTimer);
    note.hidden = true;
  }
  function showNote(key, delay = 0) {
    if (key !== "cal") return;
    cancelNote();
    noteTimer = setTimeout(() => {
      if (controls.isLocked) controls.unlock();
      tour.release();
      byId("noteText").textContent = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", dateStyle: "full" }).format(/* @__PURE__ */ new Date());
      note.hidden = false;
      byId("close").focus({ preventScroll: true });
    }, delay);
  }
  function openGift(o) {
    Sound.play("gift_open");
    if (!o.userData.open) {
      o.userData.open = clock.elapsedTime;
      o.userData.parts = o.children.filter((c) => /_lid$|_bow|_r\d/.test(c.name)).map((c) => ({ c, p: c.position.clone() }));
      anim.moving.add(o);
    }
  }
  function shutCasket() {
    globalThis.__casket?.set(false, Sound);
    if (tour.name === "casket") tour.back();
  }
  function shutDrawer() {
    globalThis.__drawer?.set(null, Sound);
    if (/^drawer/.test(tour.name)) tour.back();
  }
  function interact(hit) {
    if (!hit) return;
    const { kind, obj, point } = hit;
    switch (kind) {
      case "floor":
        tour.moveTo(point);
        break;
      case "crabby":
        hunt.tap(hit.crab);
        break;
      case "goodnight":
      case "candle":
      case "mail":
        play.tap(kind);
        renderActions(tour.name);
        break;
      case "tree":
        if (tour.name !== "tree" && !controls.isLocked) visit("tree");
        shake();
        break;
      case "vinyl":
        if (tour.name === "vinyl") playRecord();
        else visit("vinyl");
        break;
      case "lamp":
        lights.toggle();
        renderActions(tour.name);
        break;
      case "window":
        if (tour.name === "window") changeSnow();
        else visit("window");
        break;
      case "door":
        break;
      case "gift":
        openGift(obj);
        break;
      case "heroGift":
        if (treeGifts && hit.giftId) {
          const opened = treeGifts.toggle(hit.giftId);
          Sound.play(opened ? "gift_open" : "duvet_press", 0.85);
        }
        break;
      case "sock":
        if (anim.sock) anim.sock.o.rotation.z = anim.sock.restZ;
        anim.sock = { o: obj, t: clock.elapsedTime, restZ: obj.rotation.z };
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => {
          if (controls.isLocked) controls.unlock();
          tour.release();
          play.sock(/^sock_gr/.test(obj.name) ? 0 : 1);
        }, 480);
        break;
      case "memoryTree":
        visit("tree");
        break;
      case "memoryMusic":
        visit("music");
        break;
      case "memoryFire":
        visit("fire");
        break;
      case "album":
        readAlbum();
        break;
      case "drawer": {
        const d = globalThis.__drawer;
        if (d.open === hit.id) shutDrawer();
        else {
          visit(d.stop(hit.id));
          d.set(hit.id, Sound);
        }
        break;
      }
      case "casket": {
        const b = globalThis.__casket;
        if (b.open) shutCasket();
        else {
          visit("casket");
          b.set(true, Sound);
        }
        break;
      }
      case "cat":
      case "yarn":
        globalThis.__nook.tap(kind, Sound);
        break;
      case "snowglobe":
        globalThis.__shelfSet?.shake();
        Sound.play("step_snow", 0.35);
        break;
      case "cal":
        showNote("cal");
        break;
      case "bed":
        visit(tour.name === "bed" ? "lie" : "bed");
        break;
      case "duvet":
        if (tour.name === "bed" || tour.name === "lie" || controls.isLocked) {
          Duvet.touch(point);
          renderActions(tour.name);
        } else visit("bed");
        break;
      case "balloon":
        Sound.play("balloon_squeak");
        break;
      case "bunny":
      case "crab":
      case "deco":
        obj.userData.hop = clock.elapsedTime;
        obj.userData.y0 ??= obj.position.y;
        anim.moving.add(obj);
        break;
      default:
        visit(kind);
    }
  }
  function returnView() {
    cancelNote();
    waiting = false;
    tour.back();
  }
  function clearTip() {
    mouse = null;
    tip.style.opacity = 0;
    canvas.style.cursor = "";
  }
  function readCursor() {
    if (frost.active) {
      canvas.style.cursor = "crosshair";
      tip.style.opacity = 0;
      return;
    }
    if (!mouse || fingers.size || !note.hidden || tour.moving) {
      tip.style.opacity = 0;
      return;
    }
    const { x, y } = mouse;
    hovered = picker(x, y);
    let text = captions[hovered?.kind];
    if (hovered?.kind === "goodnight") text = lights.off ? "叫醒它" : "跟熊说晚安";
    if (hovered?.kind === "candle") text = play.lit ? "吹蜡烛" : "点上";
    if (hovered?.kind === "mail") text = "拆信";
    if (hovered?.kind === "drawer" && globalThis.__drawer.open === hovered.id) text = "合上抽屉";
    if (hovered?.kind === "casket") text = globalThis.__casket.open ? "合上首饰盒" : "打开首饰盒";
    if (hovered?.kind === "crabby") text = hunt.found(hovered.crab) ? "小瓷偶" : "！";
    if (hovered?.kind === "heroGift" && treeGifts?.heroes?.[hovered.giftId])
      text = treeGifts.heroes[hovered.giftId].open ? "合上礼盒" : "拆开礼物";
    if (hovered?.kind === "vinyl" && getPlayer()?.isOpen) text = tour.name === "vinyl" ? "收起雪村" : "看看雪村";
    if (hovered?.kind === "window" && tour.name === "window") text = "";
    if (hovered?.kind === "bed" && tour.name === "bed") text = "按被子 · 点床头躺下";
    canvas.style.cursor = text ? "pointer" : hovered?.kind === "floor" ? "crosshair" : "grab";
    tip.style.opacity = text ? "1" : "0";
    if (!text) return;
    tip.textContent = text;
    tip.style.left = T.MathUtils.clamp(x, 86, innerWidth - 86) + "px";
    tip.style.top = Math.min(y, innerHeight - 75) + "px";
  }
  const distance = () => {
    const [p, q] = fingers.values();
    return Math.hypot(p.x - q.x, p.y - q.y);
  };
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !note.hidden) return;
    engage();
    fadeHint();
    if (controls.isLocked) return;
    canvas.setPointerCapture(e.pointerId);
    if (!fingers.size) dragged = false;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
    if (frost.active) {
      frost.down(e.pointerId, e.clientX, e.clientY);
      dragged = true;
      return;
    }
    if (fingers.size === 2) {
      span = distance();
      dragged = true;
    }
    play?.lift();
    petting = e.pointerType !== "mouse" && fingers.size === 1 && !frost.active && play?.onRug(e.clientX, e.clientY) && picker(e.clientX, e.clientY)?.kind === "floor";
    tour.drag(true);
    clearTip();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (controls.isLocked) return;
    const p = fingers.get(e.pointerId);
    if (!p) {
      if (e.pointerType === "mouse") {
        mouse = { x: e.clientX, y: e.clientY };
        if (!frost.active && note.hidden && !tour.moving && picker(e.clientX, e.clientY)?.kind === "floor") play?.stroke(e.clientX, e.clientY);
        else play?.lift();
      }
      return;
    }
    if (frost.active) {
      frost.move(e.pointerId, e.clientX, e.clientY);
      return;
    }
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (fingers.size === 2) {
      const next = distance();
      tour.zoomBy((span - next) * 0.13);
      span = next;
    } else if (fingers.size === 1) {
      if (Math.hypot(p.x - p.x0, p.y - p.y0) > (e.pointerType === "mouse" ? 5 : 12)) dragged = true;
      if (petting) {
        if (dragged) play.stroke(e.clientX, e.clientY);
      } else if (dragged) tour.pan(dx, dy);
    }
  });
  function release(e) {
    if (!fingers.delete(e.pointerId)) return;
    if (!fingers.size) tour.drag(false);
    if (frost.active) {
      frost.up(e.pointerId);
      return;
    }
    if (e.type === "pointerup" && !dragged && !controls.isLocked)
      interact(picker(e.clientX, e.clientY, true));
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  canvas.addEventListener("lostpointercapture", release);
  canvas.addEventListener("pointerleave", clearTip);
  canvas.addEventListener("click", () => {
    if (controls.isLocked) interact(picker(innerWidth / 2, innerHeight / 2, true));
  });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (frost.wheel(e.deltaY)) return;
    tour.zoomBy(T.MathUtils.clamp(e.deltaY * 0.022, -7, 7));
  }, { passive: false });
  soundButton.onclick = () => setSound(muted);
  renderActions("home");
  nav.forEach((el) => el.onclick = () => visit(el.dataset.stop));
  byId("back").onclick = returnView;
  byId("lock").hidden = !canvas.requestPointerLock;
  byId("lock").onclick = () => {
    engage();
    tour.free();
    controls.lock();
  };
  const freeTip = document.createElement("div");
  freeTip.textContent = "按 Esc 或 Q，或点鼠标右键，放开鼠标";
  freeTip.style.cssText = "position:fixed;left:50%;top:22px;transform:translateX(-50%);padding:8px 16px;border-radius:18px;background:#1b120cd9;color:#f3e3c8;font:15px/1.4 -apple-system,sans-serif;z-index:99;pointer-events:none";
  freeTip.hidden = true;
  document.body.appendChild(freeTip);
  window.addEventListener("mousedown", (e) => {
    if (e.button === 2 && controls.isLocked) controls.unlock();
  });
  window.addEventListener("contextmenu", (e) => {
    if (!freeTip.hidden) e.preventDefault();
  });
  controls.addEventListener("lock", () => {
    freeTip.hidden = false;
    hud.classList.add("locked");
    byId("cross").hidden = false;
    mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  });
  controls.addEventListener("unlock", () => {
    freeTip.hidden = true;
    tour.sync();
    tour.release();
    clearTip();
    hud.classList.remove("locked");
    byId("cross").hidden = true;
  });
  document.addEventListener("pointerlockerror", () => notify("拖动环顾，使用方向键行走"));
  note.onclick = cancelNote;
  window.addEventListener("keydown", (e) => {
    if (reading.active) {
      if (e.code === "Escape") reading.close();
      return;
    }
    if (e.code === "Escape") {
      if (!note.hidden) cancelNote();
      else if (!controls.isLocked) returnView();
      return;
    }
    if (!note.hidden || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.code === "KeyQ" && controls.isLocked) {
      controls.unlock();
      return;
    }
    if (e.code === "KeyH" && !e.repeat) {
      hidden = !hidden;
      hud.classList.toggle("quiet", hidden);
    }
    if (e.code === "Space" && e.target instanceof HTMLButtonElement) return;
    if (/^Key[WASD]|^Arrow/.test(e.code)) engage();
    if (!e.repeat) tour.key(e.code, true);
  });
  window.addEventListener("keyup", (e) => tour.key(e.code, false));
  window.addEventListener("blur", () => {
    tour.release();
    fingers.clear();
    tour.drag(false);
    clearTip();
  });
  document.addEventListener("visibilitychange", () => {
    if (Sound.master) Sound.master.gain.setTargetAtTime(muted || document.hidden ? 0 : 1, Sound.ctx.currentTime, 0.08);
    if (document.hidden) getPlayer()?.setVolume(0);
  });
  const gramophone = new V(-4.18, 0.733, 1.63);
  return {
    resize() {
      tour.resize();
    },
    arrive(list) {
      picker.add(list);
    },
    playerReady(ok) {
      ready = ok;
      if (!ok) {
        vinylButton.disabled = true;
        notify("唱片机暂时无法载入");
        return;
      }
      if (waiting) visit("vinyl");
    },
    update(dt) {
      tour.update(dt);
      globalThis.__drawer?.update(dt);
      globalThis.__casket?.update(dt, camera);
      globalThis.__drawer?.jewel(dt, lights.off);
      globalThis.__frames?.level(dt, lights.off);
      play?.update(dt, clock.elapsedTime, tour.name === "free");
      hunt?.update(dt);
      frost.update(dt);
      hoverTime += dt;
      if (hoverTime > 0.085) {
        readCursor();
        hoverTime = 0;
      }
      const v = getPlayer();
      if (v?.isOpen) {
        const d = camera.position.distanceTo(gramophone);
        v.setVolume(muted || document.hidden ? 0 : Math.min(1, 1.35 / (0.72 + d * 0.55)));
      }
    }
  };
}

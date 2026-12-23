import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function keepsake(root, dim) {
  const group = new T.Group();
  group.name = "Album · Noël";
  root.add(group);
  group.position.set(-0.785, 0.886, -4.264);
  group.rotation.y = -0.105;
  const c = document.createElement("canvas");
  c.width = 1080;
  c.height = 900;
  const g = c.getContext("2d"), gold = "#ffd88e";
  let seed = 203;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const grad = g.createLinearGradient(0, 0, 920, 900);
  grad.addColorStop(0, "#21564e");
  grad.addColorStop(1, "#082c27");
  g.fillStyle = grad;
  g.fillRect(0, 0, 1080, 900);
  for (let i = 0; i < 11e4; i++) {
    g.fillStyle = i % 2 ? "#fce1be13" : "#0117132f";
    g.fillRect(1080 * rand(), 900 * rand(), 3, 2);
  }
  g.fillStyle = "#07171380";
  g.fillRect(54, 0, 9, 900);
  g.strokeStyle = gold;
  g.fillStyle = gold;
  for (let [d, w] of [[32, 6], [45, 2], [64, 2]]) {
    g.lineWidth = w;
    g.strokeRect(68 + d, d, 980 - 2 * d, 900 - 2 * d);
  }
  function star(x, y, s) {
    g.save();
    g.translate(x, y);
    g.beginPath();
    for (let i = 0; i < 8; i++) {
      let a = i * Math.PI / 4, r = i % 2 ? s * 0.24 : s;
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    g.fill();
    g.restore();
  }
  for (let x of [168, 958]) for (let y of [100, 800]) star(x, y, 22);
  g.lineWidth = 4;
  g.beginPath();
  g.arc(562, 345, 204, 0, Math.PI * 2);
  g.stroke();
  for (let i = 0; i < 56; i++) {
    let a = i * 0.1122;
    star(562 + Math.cos(a) * 220, 345 + Math.sin(a) * 220, i % 7 ? 3.4 : 11);
  }
  for (let [x, y, r] of [[445, 408, 76], [675, 422, 91], [555, 438, 127]]) {
    for (let j = 0; j < 4; j++) {
      let t = y - r * 1.76 + j * r * 0.44;
      g.beginPath();
      g.moveTo(x, t);
      g.lineTo(x + (j + 2) * r * 0.115, t + r * 0.72);
      g.lineTo(x, t + r * 0.61);
      g.lineTo(x - (j + 2) * r * 0.115, t + r * 0.72);
      g.fill();
    }
    g.fillRect(x - 4, y, 8, r * 0.51);
  }
  star(555, 188, 27);
  star(658, 272, 16);
  star(470, 240, 10);
  g.textAlign = "center";
  g.font = 'bold 72px "Songti SC",serif';
  g.fillText("冬 日 拾 光", 563, 677);
  g.font = "27px Georgia";
  g.fillText("F O L D E D     M E M O R I E S", 563, 742);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const mats = [];
  function part(geo, x, y, z, color, map2 = null) {
    const m = new T.MeshBasicMaterial({ color, map: map2 });
    const o = new T.Mesh(geo, m);
    mats.push([m, m.color.clone()]);
    o.position.set(x, y, z);
    group.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, col, r = 2e-3) => part(new RoundedBoxGeometry(w, h, d, 1, r), x, y, z, col);
  box(0, 5e-3, 0, 0.428, 0.01, 0.347, 1062188);
  box(0, 0.033, 0, 0.417, 0.047, 0.334, 13870962);
  for (let i = 0; i < 4; i++) box(0, 0.014 + i * 0.011, 0, 0.4172, 1e-3, 0.3345, 9790267);
  box(0, 0.061, 0, 0.428, 0.011, 0.347, 1456431);
  box(-0.209, 0.034, 0, 0.023, 0.068, 0.347, 1063218, 9e-3);
  part(new T.PlaneGeometry(0.424, 0.343), 0, 0.067, 0, 16777215, map).rotation.x = -Math.PI / 2;
  for (const a of [-1, 1]) for (const d of [-1, 1]) box(a * 0.202, 0.067, d * 0.161, 0.025, 5e-3, 0.025, 14921561);
  box(0.086, 0.03, 0.183, 0.026, 2e-3, 0.045, 11869232);
  box(0.086, -8e-3, 0.206, 0.026, 0.078, 3e-3, 11869232);
  part(new T.CylinderGeometry(0.015, 0.015, 5e-3, 24), 0.086, -0.046, 0.207, 16234828).rotation.x = Math.PI / 2;
  return () => {
    for (let [m, c2] of mats) m.color.copy(c2).multiplyScalar(dim.value);
  };
}
export function readingRoom() {
  let pane, frame, visible = false, previous, ready = false;
  const hud = document.getElementById("hud");
  function close() {
    if (!visible) return;
    visible = false;
    pane.hidden = true;
    hud.inert = false;
    hud.style.visibility = "";
    frame.contentWindow.postMessage("fm-pause", "*");
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  }
  function open() {
    if (visible) return;
    previous = document.activeElement;
    visible = true;
    hud.inert = true;
    hud.style.visibility = "hidden";
    if (!pane) {
      pane = document.createElement("div");
      pane.id = "reading";
      pane.role = "dialog";
      pane.setAttribute("aria-label", "冬日拾光 · 立体相册");
      pane.innerHTML = '<span>正在翻开相册…</span><iframe title="立体相册" name="cabin-book"></iframe><button>‹ 回到小屋</button>';
      frame = pane.querySelector("iframe");
      pane.querySelector("button").onclick = close;
      window.addEventListener("message", (e) => {
        if (e.source !== frame.contentWindow) return;
        if (e.data === "fm-close") close();
        if (e.data === "fm-ready") {
          ready = true;
          pane.classList.add("ready");
          if (visible) frame.focus();
          else frame.contentWindow.postMessage("fm-pause", "*");
        }
      });
      const payload = document.getElementById("album-source");
      if (payload) frame.srcdoc = payload.textContent.replaceAll("<~end~", "<\/script");
      else frame.src = "./album.html?v=pub1224d";
      document.body.append(pane);
    }
    pane.hidden = false;
    if (ready) {
      frame.focus();
      frame.contentWindow.postMessage("fm-resume", "*");
    } else pane.querySelector("button").focus();
  }
  return { get active() {
    return visible;
  }, open, close };
}

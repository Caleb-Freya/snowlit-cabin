import * as T from "three";
export function mountCalendar(scene, level) {
  const old = scene.getObjectByName("Plane015_5");
  if (!old || old.material.userData.label !== "room:日历") return;
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 800;
  const ctx = canvas.getContext("2d"), map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const page = new T.Mesh(new T.PlaneGeometry(0.32, 0.4), new T.MeshBasicMaterial({ map }));
  page.name = "China wall calendar";
  page.position.set(-0.35, 1.75, 3.569);
  page.rotation.y = Math.PI;
  page.raycast = () => {
  };
  old.visible = false;
  scene.add(page);
  const fmt = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", year: "numeric", month: "numeric", day: "numeric", weekday: "long" });
  let last = "";
  function refresh() {
    const parts = Object.fromEntries(fmt.formatToParts(/* @__PURE__ */ new Date()).map((p) => [p.type, p.value]));
    const { year, month, day, weekday } = parts, key = [year, month, day].join("-");
    if (last === key) return;
    last = key;
    page.userData.date = key;
    const wine = "#852b28", cream = "#fff0ce", brass = "#dab574";
    function rect(color, x, y, w, h) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }
    function label(str, y, font, color) {
      ctx.fillStyle = color;
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.fillText(str, 320, y);
    }
    rect("#523225", 0, 0, 640, 800);
    rect(cream, 6, 6, 628, 778);
    rect(wine, 0, 0, 640, 166);
    rect(brass, 0, 151, 640, 5);
    for (const x of [65, 575]) {
      ctx.fillStyle = brass;
      ctx.beginPath();
      ctx.arc(x, 61, 13, 0, Math.PI * 2);
      ctx.fill();
    }
    label(year + " 年    " + month + " 月", 110, "600 60px serif", cream);
    label(day, 565, "bold 422px Georgia, serif", wine);
    rect(brass, 80, 620, 480, 3);
    label(weekday, 726, "600 65px serif", "#5a392c");
    for (let j = 0; j < 3; j++) rect("#c9a679", 10, 781 + j * 5, 620, 3);
    map.needsUpdate = true;
  }
  refresh();
  const tick = () => {
    refresh();
    const now = Date.now();
    setTimeout(tick, 864e5 - (now + 288e5) % 864e5 + 100);
  };
  tick();
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", refresh);
  page.onBeforeRender = () => {
    const k = level?.value ?? 1;
    page.material.color.setRGB(0.81 * k, 0.64 * k, 0.48 * k);
  };
}

import * as T from "three";
export function print() {
  const paper = document.createElement("canvas");
  paper.width = 1440;
  paper.height = 900;
  const c = paper.getContext("2d"), tau = 2 * Math.PI;
  let seed = 571;
  const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function poly(color, ...xy) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < xy.length; i += 2) c.lineTo(xy[i], xy[i + 1]);
    c.closePath();
    c.fill();
  }
  function dot(color, x, y, a, b = a) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, tau);
    c.fill();
  }
  function wash(x, y, w, h, tint) {
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    let g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, tint);
    g.addColorStop(1, "transparent");
    dot(g, 0, 0, 1);
    c.restore();
  }
  const sky = c.createLinearGradient(0, 0, 0, 900);
  ["#0e1b39", "#29517a", "#dcb2a1", "#94a6c4", "#506182"].forEach((col, i) => sky.addColorStop(i / 4, col));
  c.fillStyle = sky;
  c.fillRect(0, 0, 1440, 900);
  wash(942, 165, 352, 295, "#f5d9ba93");
  wash(942, 165, 117, 117, "#ffe5ae");
  dot("#fff1bf", 942, 165, 53);
  for (let i = 0; i < 490; i++) {
    let x = r() * 1440, y = r() * 334;
    dot("#ffe3ab", x, y, 0.6 + r() * 1.45);
    if (i % 38 === 0) wash(x, y, 8, 8, "#fff3be");
  }
  for (let i = 0; i < 36; i++) wash(r() * 1540, 170 + r() * 235, 75 + r() * 245, 7 + r() * 23, "#f8c8ad30");
  for (let j = 0; j < 3; j++) {
    const h = (x) => 405 + j * 58 - 100 * Math.abs(Math.cos(x * 4e-3 + j)) ** 2 + 15 * Math.sin(x * 0.021 + j);
    const col = ["#76819e", "#4c6585", "#344d68"][j];
    for (let x = 0; x < 1440; x += 6) {
      const y = h(x) + r() * 12;
      poly(col, x, y, x + 8, y - 2, x + 8, 590, x, 590);
      if (j === 0) poly("#dfc6bda8", x, y, x + 8, y - 2, x + 30, y + 18 + r() * 38);
    }
  }
  function fir(x, y, h, dark, snow) {
    c.save();
    c.translate(x, y);
    c.scale(h / 100, h / 100);
    poly(dark, -1, 0, 0, -103, 1, 0);
    for (let j = 0; j < 13; j++) {
      let w = 20 - j * 1.47, b = -5 - j * 7.2;
      for (let side of [-1, 1]) {
        let a = side * w * (0.75 + 0.45 * r()), v = b - r() * 4;
        poly(dark, 0, v - 20, a * 0.56, v - 7, a, v, a * 0.5, v - 2, a * 0.67, v + 1, 0, v - 2);
        if (snow) poly(snow, 0, v - 18, a * 0.52, v - 9, a, v, a * 0.46, v - 4, 0, v - 9);
      }
    }
    c.restore();
  }
  for (let i = 0; i < 340; i++) {
    let x = 1440 * r();
    fir(x, 515 + 10 * Math.cos(x * 9e-3), 40 + r() * 114, "#253953", "#b9c6d04f");
  }
  const bank = (y, color) => {
    let points = [0, 920];
    for (let x = 0; x < 1460; x += 12) points.push(x, y + 17 * Math.sin(x * 8e-3 + y) + r() * 4);
    poly(color, ...points, 1460, 920);
  };
  bank(498, "#bec7d1");
  function house(x, y, s, col, steeple = false) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    poly(col, -55, -66, 113, -66, 113, 0, -55, 0);
    poly("#392936", -55, -65, -10, -112, 34, -65, 34, 0, -55, 0);
    poly("#564248", 72, -96, 72, -135, 83, -135, 83, -90);
    dot("#ffedd9", 77, -135, 8, 3);
    poly("#a9bbd4", -12, -114, 85, -114, 126, -58, 30, -58);
    poly("#fee4c9", -65, -58, -12, -118, 86, -118, 92, -109, -12, -107, -54, -58);
    poly("#e4dfd7", -12, -114, 38, -58, 30, -56, -17, -111);
    if (steeple) {
      poly("#664243", -34, -53, -34, -160, 10, -160, 10, -53);
      poly("#202941", -42, -155, -12, -260, 18, -155);
      poly("#ecc79c", -14, -233, -11, -262, -10, -237, -6, -164);
      dot("#ffdc89", -12, -260, 5);
      dot("#ffdf87", -12, -126, 12);
    }
    for (const a of [-39, -11, 14, 51, 78, 98]) {
      c.fillStyle = r() > 0.26 ? "#ffc365" : "#ffecae";
      c.fillRect(a - 6, -43, 12, 22);
      c.fillStyle = "#834531";
      c.fillRect(a - 1, -43, 2, 22);
      c.fillRect(a - 6, -34, 12, 2);
      wash(a, -33, 26, 32, "#ffa02a9a");
    }
    dot("#c7cdd4", -17, 0, 55, 6);
    dot("#d9d6d5", 79, 0, 56, 5);
    c.restore();
  }
  for (let i = 0; i < 13; i++) house(125 + i * 102, 530 + r() * 27, 0.42 + r() * 0.34, "#75443c");
  for (let i = 0; i < 34; i++) fir(r() * 1440, 563, 65 + r() * 112, "#182e3e", "#a5b7c5");
  house(568, 583, 1.34, "#825048", true);
  house(820, 590, 1.05, "#884335");
  house(1010, 598, 1.5, "#623337");
  house(302, 601, 1.3, "#945038");
  bank(595, "#d4d9df");
  for (let i = 0; i < 38; i++) fir(r() * 1440, 628 + r() * 25, 40 + r() * 76, "#243346", "#8296ae");
  bank(642, "#879ab4");
  for (let y = 661; y < 910; y += 2) {
    const q = (y - 661) / 240, x = 811 - 179 * Math.sin(q * 5), w = 48 + 246 * q;
    c.fillStyle = "#284662";
    c.fillRect(x - w, y, w * 2, 3);
    for (let j = 0; j < 9; j++) {
      const u = x + (r() - 0.5) * w * 2;
      c.fillStyle = Math.abs(u - 820) < 35 && r() > 0.25 ? "#ffd192" : "#9fc9d975";
      c.fillRect(u, y, r() * 46, 1.8);
    }
    dot("#ced3d8", x - w - 15, y, 18 + r() * 32, 4);
    dot("#b9c7d4", x + w + 12, y, 18 + r() * 24, 4);
  }
  for (let i = 0; i < 58; i++) {
    let x = r() * 1440;
    if (x < 455 || x > 1130) fir(x, 720 + r() * 200, 130 + r() * 440, "#102533", "#708da4");
  }
  for (let s of [-1, 1]) {
    let x = s < 0 ? 172 : 1270;
    fir(x, 884, 745, "#0e1c2a", "#526a80");
    for (let i = 0; i < 135; i++) {
      let y = r() * 620;
      let a = x + (r() - 0.5) * y * 0.34;
      dot("#ffda87", a, 195 + y, 1 + r() * 3);
      wash(a, 195 + y, 12, 14, "#ffb84d90");
    }
  }
  for (let i = 0; i < 1100; i++) dot("#fff7e0a3", r() * 1440, r() * 900, 0.45 + r() ** 3 * 2);
  const pix = c.getImageData(0, 0, 1440, 900);
  for (let i = 0; i < pix.data.length; i += 4) {
    const n = (r() - 0.5) * 23;
    for (let j = 0; j < 3; j++) pix.data[i + j] += n;
  }
  c.putImageData(pix, 0, 0);
  const t = new T.CanvasTexture(paper);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

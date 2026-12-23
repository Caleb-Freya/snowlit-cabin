import * as T from "three";
const SMALL = matchMedia("(pointer:coarse)").matches;
const TWO = /* @__PURE__ */ new Set(["brown_planks_09_diff", "red_brick_03_nor_gl", "rough_linen_diff", "velour_velvet_rough_2k", "velour_velvet_diff_2k", "wood_floor_deck_diff", "wood_floor_deck_nor_gl", "wood_floor_deck_rough"]);
export const mapURL = (n) => "./winter/maps/" + n + (TWO.has(n) && SMALL ? "_1k" : "") + ".webp?v=pub1224d";
const kept = {};
export const keepMap = (url, t) => {
  const n = url.match(/([^/]+?)(_1k)?\.(webp|jpg|png)/)?.[1];
  if (n) kept[n] = t;
};
export function mapOf(n, { srgb = false, repeat = [1, 1], aniso = 8 } = {}) {
  let t;
  if (kept[n]) {
    t = kept[n].clone();
    t.needsUpdate = true;
  } else t = new T.TextureLoader().load(n === "style_walnut" ? "./winter/maps/style_walnut.jpg" : mapURL(n));
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(...repeat);
  t.anisotropy = aniso;
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace;
  return t;
}

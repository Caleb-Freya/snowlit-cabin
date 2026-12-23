const warm = {
  fire: 1,
  fireColor: [9, 3.6, 0.85],
  flicker: 1,
  reach: 2.3,
  tree: 1,
  treeColor: [2.6, 1.4, 0.55],
  bulbs: 1,
  lamps: 1,
  lampColor: [2.1, 1.3, 0.62],
  window: 1.18,
  windowColor: [0.19, 0.44, 0.95],
  floorGloss: 1.44,
  floorRough: 0.28,
  floorBake: 1.15,
  fireShadow: 0.85,
  metal: 1,
  pane: 1,
  contact: 0.4,
  nightFire: 0.82,
  cool: 0,
  coolTint: [0.66, 1.02, 1.34]
};
export const PRESETS = {
  warm,
  
  moon: { ...warm, fire: 1.06, tree: 0.9, lamps: 0.8, window: 1, cool: 0.6, pane: 1.25, nightFire: 0.88 }
};
export const QUALITY = {
  high: { tier: 3, bloomScale: 0.5, pixelLimit: null },
  medium: { tier: 2, bloomScale: 0.5, pixelLimit: null },
  low: { tier: 1, bloomScale: 0, pixelLimit: 1 }
};

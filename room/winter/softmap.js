import * as T from "three";
export function softMat(expr, opt = {}) {
  const m = new T.MeshBasicMaterial({ color: 0, transparent: true, depthWrite: false, toneMapped: false, ...opt });
  m.defines = { ...m.defines, USE_UV: "" };
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `{vec2 p=vUv-.5;float u=min(1.,length(p)*2.),k=0.;${expr}diffuseColor.a*=clamp(k,0.,1.);}`);
  };
  m.customProgramCacheKey = () => "soft" + expr;
  return m;
}
export function radialTex(stops, size = 128) {
  const d = new Uint8Array(size * size * 4), h = size / 2;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const t = Math.min(1, Math.hypot(i + 0.5 - h, j + 0.5 - h) / h);
    let n = 1;
    while (n < stops.length - 1 && stops[n][0] < t) n++;
    const [a, A] = stops[n - 1], [b, B] = stops[n], f = T.MathUtils.clamp((t - a) / (b - a), 0, 1);
    for (let c = 0; c < 4; c++) d[(j * size + i) * 4 + c] = Math.round(A[c] + (B[c] - A[c]) * f);
  }
  return dataTex(d, size);
}
export function dataTex(d, size) {
  const t = new T.DataTexture(d, size, size, T.RGBAFormat);
  t.magFilter = T.LinearFilter;
  t.minFilter = T.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

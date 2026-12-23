import * as T from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
let open;
export const door = new Promise((r) => open = r);
export const openDoor = () => open();
export const lastly = [];
const FADE = 700, frame = () => new Promise((r) => {
  const t = setTimeout(r, 250);
  requestAnimationFrame(() => {
    clearTimeout(t);
    r();
  });
});
const drawn = (o) => o.isMesh || o.isPoints || o.isSprite || o.isLine;
export function backstage({ renderer, scene, camera, light, pass, composer }) {
  let cur = null, rt = null;
  const base = pass.render;
  const quad = new FullScreenQuad(new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    uniforms: { old: { value: null }, a: { value: 0 } },
    vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: "varying vec2 v;uniform sampler2D old;uniform float a;void main(){gl_FragColor=vec4(texture2D(old,v).rgb,a);}"
  }));
  const hide = (c) => {
    for (const o of c.fresh) {
      c.mask.set(o, o.layers.mask);
      o.layers.mask = 0;
    }
  }, show = (c) => {
    for (const [o, m] of c.mask) o.layers.mask = m;
    c.mask.clear();
  };
  pass.render = function(r, wb, rb, ...rest) {
    if (!cur) return base.call(this, r, wb, rb, ...rest);
    const c = cur;
    if (!rt) rt = rb.clone();
    if (rt.width !== rb.width || rt.height !== rb.height) rt.setSize(rb.width, rb.height);
    const u = c.t0 ? Math.min(1, (performance.now() - c.t0) / FADE) : 0, k = u * u * (3 - 2 * u);
    if (k < 1) {
      c.maps?.use(0);
      base.call(this, r, wb, rt, ...rest);
    }
    show(c);
    c.maps?.use(1);
    base.call(this, r, wb, rb, ...rest);
    if (k >= 1) {
      cur = null;
      c.maps?.done();
      c.end();
      return;
    }
    hide(c);
    quad.material.uniforms.old.value = rt.texture;
    quad.material.uniforms.a.value = 1 - k;
    const auto = r.autoClear;
    r.autoClear = false;
    r.setRenderTarget(this.renderToScreen ? null : rb);
    quad.render(r);
    r.autoClear = auto;
    c.t0 ||= performance.now();
  };
  async function arrive(put) {
    const had = /* @__PURE__ */ new Set();
    scene.traverse((o) => had.add(o));
    light.hold(true);
    let extra;
    try {
      extra = await put();
    } finally {
      light.hold(false);
    }
    const c = { fresh: [], mask: /* @__PURE__ */ new Map(), t0: 0 };
    scene.traverse((o) => {
      if (!had.has(o) && drawn(o)) c.fresh.push(o);
    });
    if (Array.isArray(extra)) for (const o of extra) {
      o.visible = true;
      if (!c.fresh.includes(o)) c.fresh.push(o);
    }
    if (!c.fresh.length) return;
    scene.updateMatrixWorld();
    c.maps = light.remap();
    c.maps?.use(0);
    hide(c);
    try {
      const was = renderer.getRenderTarget();
      renderer.setRenderTarget(composer.readBuffer);
      const job = renderer.compileAsync({ traverse: (f) => c.fresh.forEach(f), traverseVisible() {
      } }, camera, scene);
      renderer.setRenderTarget(was);
      await Promise.race([job, new Promise((r) => setTimeout(r, 6e3))]);
      const texs = /* @__PURE__ */ new Set(), take = (t) => {
        if (t?.isTexture && !t.isRenderTargetTexture && !t.isCubeTexture && t.image && t.image.complete !== false) texs.add(t);
      };
      for (const o of c.fresh) for (const m of [o.material].flat()) {
        if (!m) continue;
        Object.values(m).forEach(take);
        if (m.uniforms) for (const x of Object.values(m.uniforms)) take(x?.value);
      }
      for (const t of texs) {
        renderer.initTexture(t);
        await frame();
      }
    } catch (e) {
      console.warn("补进来的东西没预热", e);
    }
    await new Promise((r) => {
      c.end = r;
      cur = c;
    });
  }
  const list = [];
  let chain = Promise.resolve();
  async function run(batches) {
    list.push(...batches);
    while (list.length) {
      const b = list.shift();
      try {
        const got = await b.load?.();
        chain = chain.then(() => arrive(() => b.put(got))).catch((e) => console.warn("没补上：" + b.key, e));
      } catch (e) {
        console.warn("没下到：" + b.key, e);
      }
    }
    await chain;
    rt?.dispose();
    rt = null;
    lastly.splice(0).forEach((f) => f());
  }
  const want = (key) => {
    const i = list.findIndex((b) => b.key === key);
    if (i > 0) list.unshift(...list.splice(i, 1));
  };
  async function panorama(cam, target, skip = []) {
    if (cam.coordinateSystem !== renderer.coordinateSystem) {
      cam.coordinateSystem = renderer.coordinateSystem;
      cam.updateCoordinateSystem();
    }
    cam.updateMatrixWorld();
    const mip = target.texture.generateMipmaps;
    for (let i = 0; i < 6; i++) {
      await frame();
      const was = renderer.getRenderTarget(), vis = skip.map((o) => o.visible);
      skip.forEach((o) => o.visible = false);
      target.texture.generateMipmaps = i === 5 && mip;
      renderer.setRenderTarget(target, i);
      renderer.render(scene, cam.children[i]);
      renderer.setRenderTarget(was);
      skip.forEach((o, n) => o.visible = vis[n]);
    }
    target.texture.generateMipmaps = mip;
  }
  const ease = async (f) => {
    const t0 = performance.now();
    for (let u = 0; u < 1; ) {
      u = Math.min(1, (performance.now() - t0) / 900);
      f(u * u * (3 - 2 * u));
      if (u < 1) await frame();
    }
  };
  return { run, want, panorama, ease, frame, get busy() {
    return !!cur || list.length > 0;
  } };
}

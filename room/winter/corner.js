import * as T from "three";
import { STYLE } from "./styleconf.js?v=pub1224d";
import { softCorner } from "./vanitysoft.js?v=pub1224d";
import { frameWall } from "./framewall.js?v=pub1224d";
import { vanityDrawer } from "./vanity.js?v=pub1224d";
import { softMat } from "./softmap.js?v=pub1224d";
import { mirror, room360, onTable, phone, SEEN } from "./mirrors.js?v=pub1224d";
export const PLACE = {
  shelf: { at: [3.93, -4.595], bottom: 1.03, tall: 1.34, yaw: -Math.PI / 2 },
  vanity: { at: [STYLE.on ? STYLE.vanityX : 2.22, -4.56], bottom: 0, tall: 1.62, yaw: -Math.PI / 2 },
  rug: { on: false, at: [2.8, -0.42], size: [3.5, 3.3] }
};
export function cutOld(scene) {
  scene.traverse((o) => {
    if (!o.isMesh || !/^Hall /.test(o.name)) return;
    const g = o.geometry, p = g.attributes.position, ix = g.index, n = (ix ? ix.count : p.count) / 3, keep = [];
    for (let t = 0; t < n; t++) {
      const v = [0, 1, 2].map((k) => ix ? ix.getX(t * 3 + k) : t * 3 + k);
      const x = (p.getX(v[0]) + p.getX(v[1]) + p.getX(v[2])) / 3, y = (p.getY(v[0]) + p.getY(v[1]) + p.getY(v[2])) / 3, z = (p.getZ(v[0]) + p.getZ(v[1]) + p.getZ(v[2])) / 3;
      if (!(x > 1.5 && x < 3.5 && y > 0.62 && y < 2.65 && z < -4.1 && !(y < 1.06 && z < -4.52))) keep.push(...v);
    }
    if (keep.length < n * 3) g.setIndex(keep);
  });
  scene.getObjectByName("Winter post")?.children.forEach((o) => {
    const q = o.position;
    if (o.isMesh && o.geometry.type === "PlaneGeometry" && q.x > 1.5 && q.x < 3.5 && q.y > 0.8 && q.y < 2.4 && q.z < -4.4) o.visible = false;
  });
}
function looking(renderer, scene, group, mesh) {
  const eye = new T.Vector3(PLACE.vanity.at[0], 1.27, -4.1), rt = new T.WebGLCubeRenderTarget(1024, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), cam = new T.CubeCamera(0.03, 490, rt);
  cam.position.copy(eye);
  const u = { room: { value: rt.texture }, ready: { value: 0 }, eye: { value: eye }, ...mirror(mesh, { only: true, world: { n: [0, 0, 1], z: -4.455 }, lift: 0.028 }) };
  mesh.material = new T.ShaderMaterial({
    uniforms: u,
    side: T.DoubleSide,
    vertexShader: `varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
    fragmentShader: `uniform samplerCube room;uniform float ready;uniform vec3 eye;varying vec3 w;${SEEN}void main(){vec3 N=vec3(0.,0.,1.),V=normalize(w-cameraPosition);vec3 R=reflect(V,N);
      vec3 lo=vec3(-4.6,0.,-4.6),hi=vec3(4.95,3.6,3.6),t1=(hi-w)/R,t2=(lo-w)/R,m=max(t1,t2);float d=min(min(m.x,m.y),m.z);vec3 c=textureCube(room,w+R*d-eye).rgb;
      c=mix(vec3(.16,.13,.11),c*vec3(.93,.92,.90)+vec3(.008,.007,.007),ready);vec4 s=seen(w)*held(w);c=c*(1.-clamp(s.a,0.,1.))+s.rgb*vec3(.93,.92,.90);gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
  });
  mesh.name = "vanity_mirror";
  mesh.raycast = () => {
  };
  return async (stage) => {
    const near = phone ? ["vanity", "toiletry", "mirror_bow"] : ["vanity", "jewels", "casket", "toiletry", "mirror_bow"];
    for (const k of near) {
      const o = scene.getObjectByName(k);
      if (o) onTable(o);
    }
    scene.traverse((o) => {
      if (o.isLight) o.layers.enable(5);
      if (/^(wood_patch|casket_velvet|casket_gems|quartz_rose|earrings_opal|hand_mirror_face|lid_mirror|stop_shade)$/.test(o.name)) o.layers.disable(5);
    });
    await stage.panorama(cam, rt, [mesh]);
    room360(cam, rt, [mesh], mesh, { eye, lo: new T.Vector3(-4.6, 0, -4.6), hi: new T.Vector3(4.95, 3.6, 3.6) });
    await stage.ease((k) => u.ready.value = k);
  };
}
function panes() {
  const pts = [], indices = [];
  function pane(left, right, base, shoulder, peak, xLeft, xRight) {
    const center = (left + right) / 2, half = (right - left) / 2;
    const point = (u, y) => pts.push(xLeft + (xRight - xLeft) * (u - left) / (right - left), y, -u);
    const start = pts.length / 3;
    point(center, (base + shoulder) / 2);
    point(left, base);
    point(right, base);
    for (let i = 0; i <= 96; i++) {
      const t = 1 - i / 48;
      point(center + t * half, shoulder + (peak - shoulder) * (0.5 + 0.5 * Math.cos(Math.PI * t)));
    }
    const end = pts.length / 3 - 1;
    for (let i = start + 1; i < end; i++) indices.push(start, i, i + 1);
    indices.push(start, end, start + 1);
  }
  pane(-0.138, 0.138, 0.567, 0.869, 0.936, -0.215, -0.215);
  pane(0.194, 0.341, 0.569, 0.798, 0.833, -0.207, -0.199);
  pane(-0.341, -0.194, 0.569, 0.798, 0.833, -0.199, -0.207);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
export const SHADE = { bed: [[3.35, 5e-3, 2.36, 3.18, 3.07, 0.8], [3.35, 45e-4, 1.06, 3.07, 0.8, 0.5]], bear: [[3.81, 5e-3, 0.25, 1.75, 1.6, 0.85]] };
export function shades(group, list) {
  const box = "vec2 e=.5*(1.-smoothstep(vec2(.18),vec2(.46),abs(p)))*2.;k=.95*e.x*e.y;";
  for (const [x, y, z, w, d, o] of list) {
    const s = new T.Mesh(new T.PlaneGeometry(w, d), softMat(box, { color: 656646, opacity: o, toneMapped: true }));
    if (y < 1) s.rotation.x = -Math.PI / 2;
    s.position.set(x, y, z);
    s.renderOrder = 1;
    s.raycast = () => {
    };
    group.add(s);
  }
}
export function dressCorner(scene, light, { shelf, vanity, rug }, renderer) {
  const group = new T.Group();
  group.name = "window_corner";
  let shoot = null;
  const put = (m, { at, bottom, tall, yaw }, name) => {
    if (!m) return;
    const h = new T.Group();
    h.name = name;
    h.add(m);
    m.rotation.y = yaw;
    const b = new T.Box3().setFromObject(m), s = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
    m.position.sub(new T.Vector3(c.x, b.min.y, b.min.z));
    h.scale.setScalar(tall / s.y);
    h.position.set(at[0], bottom, at[1]);
    m.traverse((o) => {
      if (o.isMesh) {
        o.raycast = () => {
        };
        if (o.material.map) o.material.map.anisotropy = 8;
        o.material.metalness = 0;
        o.material.roughness = 0.5;
      }
    });
    group.add(h);
  };
  put(shelf, PLACE.shelf, "village_shelf");
  put(vanity, PLACE.vanity, "vanity");
  let glass = null;
  vanity?.traverse((o) => {
    if (o.isMesh && /^mirror/.test(o.material.name)) glass = o;
  });
  if (glass) {
    const g = panes();
    glass.visible = false;
    const clean = new T.Mesh(g, glass.material);
    glass.parent.add(clean);
    glass = clean;
  }
  if (glass) shoot = looking(renderer, scene, group, glass);
  if (rug && PLACE.rug.on) {
    const t = new T.Texture(rug);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = 16;
    t.needsUpdate = true;
    const [w, d] = PLACE.rug.size, side = new T.MeshStandardMaterial({ color: 5908016, roughness: 1 }), top = new T.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.6, roughness: 1 });
    const m = new T.Mesh(new T.BoxGeometry(w, 0.016, d), [side, side, top, side, side, side]), face = new T.Mesh(new T.PlaneGeometry(w, d), top), base = new T.Mesh(new T.BoxGeometry(w, 0.015, d), side);
    face.rotation.x = -Math.PI / 2;
    face.position.y = 0.0162;
    base.position.y = 75e-4;
    const h = new T.Group();
    h.name = "aubusson";
    h.add(base, face);
    h.position.set(PLACE.rug.at[0], 2e-3, PLACE.rug.at[1]);
    h.traverse((o) => {
      o.raycast = () => {
      };
    });
    group.add(h);
  }
  shades(group, [[PLACE.vanity.at[0], 5e-3, -4.25, 1.9, 0.95, 0.62], [PLACE.shelf.at[0], 1.62, -4.588, 1.5, 0.55, 0.5]]);
  if (STYLE.on) {
    vanityDrawer(scene, group, softCorner);
    frameWall(scene);
  }
  scene.add(group);
  light.adopt(group, { label: (o) => /aubusson/.test(o.parent?.name) ? "rug:奥布松" : "sofa:靠窗", bake: "none" });
  return shoot;
}

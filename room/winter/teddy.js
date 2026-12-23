import * as T from "three";
export function teddy(model, scene, named) {
  const group = new T.Group(), dim = { value: 1 }, bb = new T.Box3().setFromObject(model);
  const factor = 1.7 / (bb.max.y - bb.min.y), mid = bb.getCenter(new T.Vector3());
  model.scale.multiplyScalar(factor);
  model.position.add(new T.Vector3(-mid.x, -bb.min.y, -mid.z).multiplyScalar(factor));
  group.position.set(3.95, 2e-3, 0.22);
  group.rotation.y = -2.2;
  group.add(model);
  scene.add(group);
  const old = Array.from({ length: 9 }, (_, i) => named["deco_gift" + (i + 16)]).filter(Boolean);
  const swaps = [];
  const gifts = named.gifts_static;
  if (gifts) {
    gifts.updateWorldMatrix(true, true);
    gifts.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry, idx = g.index, coord = g.getAttribute("position"), keep = [], all = idx ? idx.count : coord.count;
      const eye = new T.Vector3(), mask = new Uint8Array(coord.count);
      for (let v = 0; v < coord.count; v++) {
        eye.fromBufferAttribute(coord, v).applyMatrix4(o.matrixWorld);
        mask[v] = eye.x > 3.79 && eye.z > -1.185 && eye.z < 0.41 && eye.y < 0.98;
      }
      for (let k = 0; k < all; k += 3) {
        const a = idx ? idx.getX(k) : k, b = idx ? idx.getX(k + 1) : k + 1, c = idx ? idx.getX(k + 2) : k + 2;
        if (mask[a] + mask[b] + mask[c] < 2) keep.push(a, b, c);
      }
      if (keep.length !== all) {
        const alt = g.clone();
        alt.setIndex(keep);
        swaps.push((on) => o.geometry = on ? alt : g);
      }
    });
  }
  let current;
  const flock = new T.Group();
  let state = 73572;
  const rand = () => (state = Math.imul(1664525, state) + 1013904223 >>> 0) / 4294967296;
  const basis = new T.BufferGeometry();
  function coat(m, kind) {
    const g = m.geometry, I = g.index.array, P = g.attributes.position.array, N = g.attributes.normal.array, A = g.attributes._ao.array;
    const v = new T.Vector3(), u = v.clone(), w = v.clone(), a = v.clone(), b = v.clone(), n = v.clone();
    const short = /^(Face|Muzzle)/.test(m.name), foot = /^Sole/.test(m.name);
    let total = 0;
    const area = new Float32Array(I.length / 3);
    for (let i = 0; i < I.length; i += 3) {
      v.fromArray(P, I[i] * 3);
      u.fromArray(P, I[i + 1] * 3).sub(v);
      w.fromArray(P, I[i + 2] * 3).sub(v);
      area[i / 3] = u.cross(w).length() * (short ? 55500 : foot ? 47e3 : 32700);
      total += area[i / 3];
    }
    const count = Math.ceil(total + 1200), roots = new Float32Array(count * 3), dirs = new Int16Array(count * 3), extra = new Uint8Array(count * 4);
    let j = 0;
    for (let i = 0; i < I.length; i += 3) {
      const x = I[i], y = I[i + 1], z = I[i + 2], k = Math.floor(area[i / 3] + rand());
      if (!k) continue;
      v.fromArray(P, 3 * x);
      u.fromArray(P, 3 * y).sub(v);
      w.fromArray(P, 3 * z).sub(v);
      n.fromArray(N, 3 * x);
      a.fromArray(N, 3 * y).sub(n);
      b.fromArray(N, 3 * z).sub(n);
      for (let h = 0; h < k && j < count; h++) {
        let s = rand(), t = rand();
        if (s + t > 1) {
          s = 1 - s;
          t = 1 - t;
        }
        const ao = A[x] * (1 - s - t) + s * A[y] + t * A[z], prev = g.attributes._old?.array;
        const saved = prev && prev[x] * (1 - s - t) + s * prev[y] + t * prev[z] < 0.035 ? state : null;
        if (ao < 0.035) continue;
        if (saved !== null) state = (state ^ Math.imul(i + 1, 73856093) ^ h) >>> 0;
        for (let q = 0; q < 3; q++) {
          roots[j * 3 + q] = v.getComponent(q) + u.getComponent(q) * s + w.getComponent(q) * t;
          dirs[j * 3 + q] = 32760 * (n.getComponent(q) + a.getComponent(q) * s + b.getComponent(q) * t);
        }
        extra[j * 4] = Math.min(255, ao * 255);
        extra[j * 4 + 1] = rand() * 255;
        extra[j * 4 + 2] = rand() * 255;
        extra[j * 4 + 3] = rand() * 255;
        j++;
        if (saved !== null) state = saved;
      }
    }
    const geo = new T.InstancedBufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -0.72, 0.56, 0, 0.72, 0.56, 0, 0, 1, 0], 3));
    geo.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
    geo.setAttribute("root", new T.InstancedBufferAttribute(roots, 3));
    geo.setAttribute("axis", new T.InstancedBufferAttribute(dirs, 3, true));
    geo.setAttribute("seed", new T.InstancedBufferAttribute(extra, 4, true));
    geo.instanceCount = j;
    g.computeBoundingSphere();
    geo.boundingSphere = g.boundingSphere.clone();
    geo.boundingSphere.radius += 0.06;
    const mat = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { level: dim, dye: { value: m.material.color }, size: { value: short ? 0.016 : foot ? 9e-3 : 0.031 } }, vertexShader: `
 attribute vec3 root,axis;attribute vec4 seed;uniform vec3 dye;uniform float size,level;varying vec3 lightOut;
 void main(){
 float t=position.y;
 vec3 R=root*96.;
 vec3 whirl=sin(R.yzx+sin(R.zxy*1.4)+2.*sin(.45*R.xyz))+.38*sin(2.6*R.xyz+R.zxy);
 whirl*=size<.022?.42:.78;vec3 normal=normalize(axis);
 vec3 lean=whirl*.81+vec3(0.,-.58,.14)+1.14*(seed.yzw-.5);
 vec3 forward=normalize(normal+lean*.89);
 vec3 view=normalize(cameraPosition-(modelMatrix*vec4(root,1.)).xyz);
 vec3 side=normalize(cross(view,mat3(modelMatrix)*forward));
 vec3 point=root+size*((.51+.69*seed.y+.135*whirl.x)*forward*t+(.1+.23*seed.w)*lean*4.*t*(1.-t))-.0017*normal;
 vec4 pixel=modelMatrix*vec4(point,1.);
 pixel.xyz+=side*position.x*(.0007+size*.035)*(.7+.5*seed.z);
 gl_Position=projectionMatrix*viewMatrix*pixel;
 vec3 N=normalize(mat3(modelMatrix)*normalize(normal+.19*lean+.085*whirl));
 float key=pow(max(0.,dot(N,normalize(vec3(-.62,.83,.48)))*.74+.26),1.6);
 float cold=pow(max(0.,dot(N,normalize(vec3(.88,.41,-.72)))*.77+.23),1.5);
 float rim=pow(1.-clamp(dot(view,N),0.,1.),3.);
 vec3 sky=vec3(.31,.53,1.06)*cold;
 vec3 sun=vec3(1.32,.90,.61)*key*level;
 vec3 fill=vec3(.08,.094,.143)+vec3(.25,.204,.145)*level;
 float shade=(.21+.79*seed.x)*(.21+.79*smoothstep(0.,.33,pixel.y));
 float val=(.63+.56*t)*(.76+.48*seed.z+.077*whirl.x);
 lightOut=(dye*(sky+sun+fill)*val+sqrt(dye)*(.035+.48*rim)*(.17+.83*t)*(sky+sun+fill))*shade* .66;
 }`, fragmentShader: `varying vec3 lightOut;void main(){gl_FragColor=vec4(lightOut,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }` });
    const strands = new T.Mesh(geo, mat);
    strands.userData.teddy = true;
    flock.add(strands);
  }
  model.traverse((m) => {
    if (!m.isMesh) return;
    m.userData.teddy = true;
    const mat = m.material.clone();
    m.material = mat;
    const plush = ["Cinnamon", "Honey", "Suede"].includes(mat.name) || m.name.startsWith("Pom");
    if (m.geometry.attributes._solelight) {
      const g = m.geometry, prior = g.attributes._ao, lit = g.attributes._solelight;
      g.setAttribute("_old", prior);
      g.setAttribute("_ao", lit);
      for (let i = 0; i < prior.count; i++) lit.array[i] = Math.max(lit.array[i], prior.array[i]);
    }
    if (plush && mat.name !== "Suede") coat(m);
    if (m.name.startsWith("Nightcap")) {
      const oc = m.geometry.attributes._ao;
      for (let i = 0; i < oc.count; i++) oc.setX(i, 0.76 + 0.24 * oc.getX(i));
    }
    mat.envMapIntensity = 0.18;
    const isFuzz = m.name.startsWith("Plush"), isEye = mat.name === "Glass";
    mat.customProgramCacheKey = () => String(plush) + "/" + String(isEye) + mat.name;
    if (isFuzz) mat.forceSinglePass = true;
    if (mat.map) mat.map.anisotropy = 4;
    mat.onBeforeCompile = (s) => {
      s.uniforms.lampLevel = dim;
      s.vertexShader = "attribute float _ao; varying float occ;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n occ=_ao;");
      s.fragmentShader = "varying float occ;\n" + s.fragmentShader;
      s.fragmentShader = "uniform float lampLevel;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `
    vec3 Nbear=inverseTransformDirection(${isFuzz ? "(gl_FrontFacing?normal:-normal)" : "normal"},viewMatrix);
    vec3 Vbear=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
    vec3 wp=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
    float key=pow(max(0.,dot(Nbear,normalize(vec3(-.88,.84,.26)))*.72+.28),1.6);
    float sky=pow(max(0.,dot(Nbear,normalize(vec3(.86,.40,-.72)))*.69+.31),1.7);
    float edge=pow(1.-clamp(dot(Vbear,Nbear),0.,1.),3.);
    vec3 body=diffuseColor.rgb;
    vec3 k=vec3(1.,.704,.464)*key*lampLevel+vec3(.31,.55,1.12)*sky;
    vec3 base=vec3(.086,.111,.188)+vec3(.31,.24,.165)*lampLevel;
    float fur=smoothstep(.012,.14,body.r-body.b)*smoothstep(.05,.21,body.r);
    float eyes=1.-smoothstep(.012,.068,max(body.r,max(body.g,body.b)));
    float dotLight=max(0.,dot(reflect(-Vbear,Nbear),normalize(vec3(-.62,.73,-.25))));
    vec3 lustre=vec3(1.,.92,.74)*pow(dotLight,100.)*eyes*2.8;
    if(${isEye ? "true" : "false"})lustre+=vec3(1.,.935,.83)*pow(max(0.,dot(Nbear,normalize(vec3(-.54,.39,-.86)))),152.)*1.9;
    outgoingLight=(body*(base+k)+.07*outgoingLight+lustre+(.051+.19*fur)*edge*(k+base)*sqrt(body))*(.17+.83*smoothstep(.0,.36,wp.y))*.56;
    if(${mat.name === "Suede" ? "true" : "false"}) outgoingLight*=1.17+.1*fract(sin(dot(floor(wp*770.),vec3(13.17,49.21,7.27)))*425.3);
    outgoingLight*=mix(.21,1.,smoothstep(.02,1.,occ))*${plush ? "0.68" : "1.02"};
    if(${mat.name === "Mocha" ? "true" : "false"}) outgoingLight+=vec3(.085,.048,.025)*pow(dotLight,12.)*(lampLevel+.12);
    #include <opaque_fragment>
   `);
    };
  });
  model.add(flock);
  function shade(x, z, w, h, o) {
    const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { alpha: { value: o } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;uniform float alpha;void main(){float r=length(v-.5);gl_FragColor=vec4(.005,.003,.002,alpha*(1.-smoothstep(.08,.5,r)));}" });
    const ob = new T.Mesh(new T.PlaneGeometry(w * 2, h * 2), mat);
    ob.rotation.x = -Math.PI / 2;
    ob.position.set(x * 2, 6e-3, z * 2);
    group.add(ob);
  }
  shade(0, -0.037, 1.16, 1.07, 0.87);
  shade(-0.195, 0.145, 0.45, 0.52, 0.94);
  shade(0.195, 0.145, 0.45, 0.52, 0.94);
  return (dt, off, on) => {
    if (current !== true) {
      current = true;
      for (const swap of swaps) swap(true);
    }
    group.visible = true;
    for (let o of old) o.visible = false;
    dim.value = T.MathUtils.damp(dim.value, off ? 0.073 : 1, globalThis.__dimRate || 3.2, dt);
  };
}

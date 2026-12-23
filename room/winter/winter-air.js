import * as T from "three";
export function frostPane(scene, camera) {
  const c = document.createElement("canvas");
  c.width = 1536;
  c.height = 1024;
  const ctx = c.getContext("2d");
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const pane = new T.Mesh(
    new T.PlaneGeometry(5.3, 3.6),
    new T.MeshBasicMaterial({ map, opacity: 0, transparent: true, depthWrite: false })
  );
  pane.position.set(4.988, 1.95, -1.8);
  pane.rotation.y = -Math.PI / 2;
  pane.renderOrder = 7;
  pane.visible = false;
  scene.add(pane);
  const pointer = new T.Vector2();
  const ray = new T.Raycaster();
  let draw = false, last = null;
  function reset() {
    last = null;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#e2eff8";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 29;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#fff";
    map.needsUpdate = true;
  }
  function stroke(x, y) {
    pointer.set(2 * x / innerWidth - 1, 1 - 2 * y / innerHeight);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObject(pane, false)[0];
    if (!hit) {
      last = null;
      return;
    }
    const px = hit.uv.x * c.width, py = (1 - hit.uv.y) * c.height;
    ctx.beginPath();
    ctx.moveTo(last?.x ?? px, last?.y ?? py);
    ctx.lineTo(px + 0.01, py);
    ctx.stroke();
    last = { x: px, y: py };
    map.needsUpdate = true;
  }
  return {
    get active() {
      return draw;
    },
    toggle() {
      draw = !draw;
      if (draw) {
        reset();
        pane.visible = true;
      }
    },
    end() {
      last = null;
    },
    stroke,
    update(dt) {
      if (!pane.visible) return;
      pane.material.opacity = T.MathUtils.damp(pane.material.opacity, draw ? 0.46 : 0, 4, dt);
      if (!draw && pane.material.opacity < 3e-3) pane.visible = false;
    }
  };
}
export function fireplace(scene) {
  const time = { value: 0 };
  const fire = new T.ShaderMaterial({
    transparent: true,
    side: T.FrontSide,
    depthWrite: false,
    uniforms: { time },
    vertexShader: `varying vec3 world;
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
    fragmentShader: `uniform float time;varying vec3 world;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){
  vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
  return mix(mix(mix(hash(i),hash(i+x),f.x),mix(hash(i+y),hash(i+x+y),f.x),f.y),
    mix(mix(hash(i+z),hash(i+x+z),f.x),mix(hash(i+y+z),hash(i+x+y+z),f.x),f.y),f.z);
 }
 void main(){
  vec3 centre=vec3(-1.9,.519,3.315),extent=vec3(.568,.379,.197);
  vec3 dir=normalize(world-cameraPosition),p=world-centre;
  vec3 t=(sign(dir)*extent-p)/(dir+vec3(.000001));
  float ds=min(t.x,min(t.y,t.z))/24.;
  float jitter=hash(floor(world*800.));
  vec3 total=vec3(0.);float trans=1.;
  for(int i=0;i<24;i++){
   vec3 q=p+dir*(float(i)+jitter)*ds;
   float h=q.y+.379;
   vec3 adv=q*vec3(6.,3.6,9.)-vec3(0.,time*2.17,.42*time);
   float swirl=noise(adv)-.5;
   float x=q.x+swirl*h*.49+.024*sin(q.y*13.-time*4.);
   float z=q.z+swirl*.09;
   float filaments=noise(adv*2.83+vec3(swirl,0.,time))-.5;
   float heat=.677-1.48*h-1.7*x*x-27.*z*z+.43*swirl+.49*filaments
      +.19*cos(49.*x+z*7.+swirl*3.)+.072*sin(time*5.6+x*14.);
   float bound=smoothstep(.018,.088,h)*(1.-smoothstep(.51,.565,abs(q.x)))*(1.-smoothstep(.6,.74,h));
   float a=1.-exp(-ds*19.*smoothstep(.105,.50,heat)*bound);
   vec3 rgb=mix(vec3(1.4,.096,.004),vec3(1.9,1.14,.37),smoothstep(.23,.78,heat));
   total+=trans*rgb*a;trans*=1.-a;
   if(trans<.018)break;
  }
  if(trans>.998)discard;
  gl_FragColor=vec4(total/(1.-trans),1.-trans);
  #include <colorspace_fragment>
 }`
  });
  const plume = new T.Mesh(new T.BoxGeometry(1.136, 0.758, 0.394), fire);
  plume.position.set(-1.9, 0.519, 3.315);
  plume.name = "winterFire";
  plume.renderOrder = 4;
  scene.add(plume);
  return (t) => {
    time.value = t;
  };
}
export function coals(scene) {
  const time = { value: 0 };
  const mat = new T.ShaderMaterial({
    uniforms: { time },
    vertexShader: `
    varying vec3 localP,normalW;
    void main(){
      localP=position;
      normalW=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    uniform float time;
    varying vec3 localP,normalW;
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){
      vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
    }
    void main(){
      vec2 p=vec2(atan(localP.z,localP.x)*3.32,localP.y*13.);
      float v=noise(p*vec2(2.,1.5))+.45*noise(p*5.);
      float fissure=abs(fract(p.x+v*.46)-.5);
      float scar=abs(fract(p.y+v*.22)-.5);
      float heat=pow(max(0.,1.-min(fissure*10.,scar*18.)),1.65);
      float pulse=.79+.21*sin(time*4.+p.y);
      float lit=.5+.5*dot(normalize(normalW),normalize(vec3(.2,1.,.3)));
      vec3 rgb=vec3(.061,.017,.006)*(.17+v)*lit;
      rgb+=vec3(1.,.164,.008)*heat*pulse*smoothstep(.25,.88,v);
      rgb+=vec3(.11,.038,.011)*pow(lit,6.)*(.12+v);
      gl_FragColor=vec4(rgb,1.);
    }`
  });
  scene.traverse((o) => {
    if (o.isMesh && /^log\d/.test(o.name)) o.material = mat;
  });
  const positions = new T.Float32BufferAttribute(new Float32Array(27 * 3), 3);
  const g = new T.BufferGeometry();
  g.setAttribute("position", positions);
  const motes = new T.Points(g, new T.PointsMaterial({ color: 16749115, blending: T.AdditiveBlending, size: 6e-3, opacity: 0.79, transparent: true, depthWrite: false }));
  motes.frustumCulled = false;
  motes.raycast = () => {
  };
  scene.add(motes);
  return (t) => {
    time.value = t;
    for (let i = 0; i < 27; i++) {
      const h = (i * 0.414 + t * (0.41 + 0.14 * Math.cos(i))) % 1;
      positions.setXYZ(i, -1.9 + 0.31 * Math.sin(i * 1.47) * (1 - h * 0.48) + 0.037 * Math.sin(t * 6 + i), 0.14 + 0.61 * h, 3.24 + 0.06 * Math.cos(i));
    }
    positions.needsUpdate = true;
  };
}

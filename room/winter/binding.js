import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export function coverArt() {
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
  for (let x of [160, 955]) for (let y of [96, 804]) {
    g.save();
    g.translate(x, y);
    g.scale(x < 500 ? 1 : -1, y < 500 ? 1 : -1);
    g.lineWidth = 2.7;
    for (let k = 0; k < 2; k++) {
      g.beginPath();
      g.moveTo(2, 32);
      g.bezierCurveTo(30, -29, 86, 33, 159, -17);
      g.stroke();
      for (let i = 0; i < 7; i++) {
        g.beginPath();
        g.ellipse(25 + i * 16, 10 + 7 * Math.sin(i * 0.72), 10, 3, i % 2 ? -0.7 : 0.7, 0, 6.29);
        g.fill();
      }
      g.transform(0, 1, 1, 0, 0, 0);
    }
    g.restore();
  }
  for (let i = 0; i < 52; i++) {
    let a = i * Math.PI / 26;
    g.beginPath();
    g.ellipse(562 + 237 * Math.cos(a), 345 + 237 * Math.sin(a), 9, 3, a + (i % 2 ? 0.95 : 2.15), 0, 6.29);
    g.fill();
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function keepsake(root, dim) {
  const group = new T.Group();
  group.name = "Album · Noël";
  root.add(group);
  group.position.set(-0.785, 0.886, -4.264);
  group.rotation.y = -0.105;
  const map = coverArt();
  const mats = [];
  function part(geo, x, y, z, color, map2 = null, mode = "hide") {
    const m = new T.ShaderMaterial({ defines: { [mode.toUpperCase()]: 1 }, uniforms: { base: { value: new T.Color(color) }, art: { value: map2 }, dim }, side: T.DoubleSide, vertexShader: `
   varying vec3 p,n,objectP;varying vec2 st;
   void main(){objectP=position;st=uv;p=(modelMatrix*vec4(position,1.)).xyz;
   n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}
  `, fragmentShader: `
   varying vec3 p,n,objectP;varying vec2 st;uniform vec3 base;uniform sampler2D art;uniform float dim;
   void main(){
     vec3 N=normalize(n),V=normalize(cameraPosition-p),r=reflect(-V,N);
     vec3 L=normalize(vec3(-1.81,1.31,-4.302)-p),W=normalize(vec3(4.98,1.56,-1.78)-p);
     float sky=pow(max(0.,dot(W,r)),15.),lamp=pow(max(0.,dot(L,r)),20.);
     float f=pow(1.-abs(dot(N,V)),3.);
     vec3 c=base;
     float hash=fract(sin(dot(floor(st*vec2(952.,760.)),vec2(12.9898,78.233)))*43758.);
     float metal=0.;
     #ifdef COVER
      vec3 ink=texture2D(art,st).rgb;
      metal=smoothstep(.135,.764,ink.r);
      c=ink*vec3(.62,.75,.83)*(.78+.37*hash);
     #elif defined(PAPER)
      float line=objectP.y*4830.+.87*sin(objectP.x*31.)+.9*sin(objectP.z*26.);
      float fiber=(sin(line)+.47*sin(line*1.72))*clamp(1.-fwidth(line)*.1,0.,1.);
      c*=.81+.125*fiber+.1*sin(objectP.y*1170.+objectP.x)+.055*hash;
      c*=.54+.46*smoothstep(.0,.005,.0235-abs(objectP.y));
     #elif defined(GILT)
      metal=1.;
     #elif defined(SATIN)
      c*=.72+.13*sin(st.x*96.)+.28*st.x+.63*f;
     #endif
     c*=vec3(.58,.39,.252)+vec3(.58,.42,.31)*max(dot(L,N),0.)+vec3(.22,.36,.6)*max(dot(W,N),0.)+.33*max(N.y,0.);
     c+=vec3(.035,.06,.085)*sky+vec3(.14,.081,.037)*lamp+vec3(.045,.041,.036)*f;
     vec3 foil=vec3(.71,.398,.117)*(.3+.54*max(N.y,0.)+.14*hash+.15*sin(p.x*31.+p.z*14.));
     foil+=vec3(1.,.77,.37)*(.87*sky+1.2*lamp+.24*f+.62*pow(max(dot(r,normalize(vec3(.33,.61,-.62))),0.),21.));
     c=mix(c,foil,metal);
     gl_FragColor=vec4(c*dim,1.);
     #include <colorspace_fragment>
   }` });
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    group.add(o);
    return o;
  }
  const box = (x, y, z, w, h, d, col, r = 2e-3, mode = "hide") => part(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z, col, null, mode);
  box(0, 5e-3, 0, 0.428, 0.01, 0.347, 1062188);
  box(0, 0.033, 0, 0.417, 0.047, 0.334, 15980193, 2e-3, "paper");
  box(0, 0.061, 0, 0.428, 0.011, 0.347, 1456431);
  box(-0.209, 0.034, 0, 0.023, 0.068, 0.347, 1063218, 9e-3);
  for (let dz of [-0.136, -0.116, 0.116, 0.136]) box(-0.209, 0.034, dz, 0.024, 0.069, 3e-3, 14397287, 1e-3, "gilt");
  part(new T.PlaneGeometry(0.424, 0.343), 0, 0.067, 0, 16777215, map, "cover").rotation.x = -Math.PI / 2;
  for (const a of [-1, 1]) for (const d of [-1, 1]) {
    box(a * 0.202, 0.067, d * 0.161, 0.023, 25e-4, 0.023, 14921561, 1e-3, "gilt");
    for (let k of [0, 1]) box(a * (0.202 - 0.012 * k), 0.068, d * (0.161 - 0.012 * (1 - k)), 3e-3 + 0.024 * k, 1e-3, 3e-3 + 0.024 * (1 - k), 14921561, 3e-4, "gilt");
  }
  const path = new T.CatmullRomCurve3([[0.086, 0.029, 0.16], [0.086, 0.029, 0.177], [0.087, 0.027, 0.19], [0.09, 0.016, 0.2], [0.095, -5e-3, 0.205], [0.099, -0.027, 0.214], [0.097, -0.051, 0.217]].map((p) => new T.Vector3(...p)));
  let ribbon = new T.PlaneGeometry(1, 1, 8, 36), q = ribbon.attributes.position;
  for (let j = 0; j <= 36; j++) {
    const p = path.getPoint(j / 36), t = path.getTangent(j / 36);
    for (let i = 0; i <= 8; i++) {
      const u = i / 8 - 0.5, s = 2e-3 * Math.cos(u * 5 + j * 0.12);
      q.setXYZ(j * 9 + i, p.x + 0.021 * u, p.y + s * t.z, p.z - s * t.y + u * 8e-3 * j / 36);
    }
  }
  ribbon.computeVertexNormals();
  part(ribbon, 0, 0, 0, 12391988, null, "satin");
  part(new T.TorusGeometry(7e-3, 16e-4, 6, 18), 0.097, -0.055, 0.217, 13669698, null, "gilt");
  part(new T.CylinderGeometry(0.011, 0.011, 3e-3, 36), 0.097, -0.068, 0.218, 16234828, null, "gilt").rotation.x = Math.PI / 2;
  return () => {
  };
}

import { cine } from "../light/amber.js?v=pub1224d";
import { ivory as switchFinish } from "./surfaces.js?v=pub1224d";
import { keepsake } from "./album.js?v=pub1224d";
import * as T from "three";
import { radialTex } from "./softmap.js?v=pub1224d";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { print } from "./winter-print.js?v=pub1224d";
export function entry(scene, maps, light) {
  const root = new T.Group();
  root.name = "Winter post";
  scene.add(root);
  const P = Math.PI, V = T.Vector3, batches = /* @__PURE__ */ new Map(), dim = { value: 1 }, cool = { value: 0 };
  const walnut = 7748898, edge = 5383702, gold = 14721624, red = 9970998, green = 2311737, ivory = 16770226;
  let seed = 301;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function put(g, color, x, y, z, type = "plain", rx = 0, ry = 0, rz = 0) {
    if (g.index) g = g.toNonIndexed();
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const tint = new T.Color(color), a2 = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < a2.length; i += 3) tint.toArray(a2, i);
    g.setAttribute("color", new T.BufferAttribute(a2, 3));
    if (!batches.has(type)) batches.set(type, []);
    batches.get(type).push(g);
  }
  function box(x, y, z, w, h, d, color, type = "plain", round = 0, rz = 0, ry = 0) {
    put(round ? new RoundedBoxGeometry(w, h, d, 1, round) : new T.BoxGeometry(w, h, d), color, x, y, z, type, 0, ry, rz);
  }
  function ball(x, y, z, w, h, d, color, type = "brass") {
    put(new T.SphereGeometry(1, 12, 8).scale(w, h, d), color, x, y, z, type);
  }
  function turn(x, y, z, profile, color, type = "brass") {
    const pts = profile.map(([h, r]) => new T.Vector2(r, h));
    put(new T.LatheGeometry(pts, 28), color, x, y, z, type);
  }
  function cord(pts, r, col, type = "brass") {
    put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p2) => new V(...p2))), Math.max(7, pts.length * 3), r, 7, false), col, 0, 0, 0, type);
  }
  const soft = radialTex([[0, 1], [0.28, 0.68], [0.62, 0.22], [1, 0]].map(([t, a2]) => [t, [255, 255, 255, 255 * a2]])), glows = [];
  function patch(x, y, z, w, h, strength, flat = false, color = null) {
    const m = new T.MeshBasicMaterial({ map: soft, transparent: true, depthWrite: false, opacity: strength, color: color || 1246724, blending: color ? T.AdditiveBlending : T.NormalBlending });
    m.onBeforeCompile = (s) => {
      s.uniforms.cleanFade = switchFinish;
      s.fragmentShader = "uniform float cleanFade;\n" + s.fragmentShader.replace("#include <map_fragment>", `
      if(cleanFade>.5){
        vec2 offset=vMapUv-.5;
        diffuseColor.a*=exp(-dot(offset,offset)*16.)*(1.-smoothstep(.35,.5,length(offset)));
      }else{
        #include <map_fragment>
      }`);
    };
    const o = new T.Mesh(new T.PlaneGeometry(w, h), m);
    o.position.set(x, y, z);
    if (flat) o.rotation.x = -P / 2;
    o.renderOrder = color ? 2 : 1;
    root.add(o);
    if (color) glows.push([m, strength]);
  }
  const X = -1.12, Z = -4.302;
  patch(X, 8e-3, -4.25, 2.56, 1.18, 0.88, true);
  patch(X, 0.54, -4.534, 2.76, 1.56, 0.79);
  patch(X, 1.72, -4.591, 2.65, 1.91, 0.78);
  patch(-1.85, 1.32, -4.582, 1.44, 1.78, 0.325, false, 16756298);
  patch(-1.81, 0.98, -4.535, 1.13, 1.18, 0.128, false, 16751161);
  patch(-1.83, 0.01, -3.87, 2.1, 1.17, 0.11, true, 16748856);
  const updateBook = keepsake(root, dim);
  patch(-0.785, 0.888, Z + 0.03, 0.708, 0.5, 0.79, true);
  patch(-0.403, 0.889, Z, 0.24, 0.168, 0.87, true);
  patch(-1.25, 0.888, Z + 0.07, 0.432, 0.22, 0.64, true);
  patch(X, 0.21, Z, 2.25, 0.678, 0.81, true);
  patch(X, 0.012, -4.35, 2.2, 0.76, 0.66, true);
  for (let x of [X - 0.798, X + 0.798]) for (let z of [Z - 0.145, Z + 0.145]) {
    patch(x, 9e-3, z, 0.31, 0.24, 0.85, true);
    turn(x, 0, z, [[0, 0.032], [0.015, 0.041], [0.04, 0.042], [0.059, 0.024], [0.1, 0.04], [0.17, 0.035], [0.2, 0.045], [0.223, 0.034], [0.46, 0.021], [0.491, 0.032], [0.514, 0.049], [0.554, 0.051], [0.592, 0.035], [0.615, 0.045], [0.68, 0.038]], walnut, "wood");
    for (let y of [0.06, 0.213, 0.6]) turn(x, y, z, [[0, 0.037], [4e-3, 0.041], [0.012, 0.039]], gold);
  }
  for (let [y, w, h, d, col] of [[0.186, 1.68, 0.042, 0.36, walnut], [0.642, 1.75, 0.052, 0.392, edge], [0.74, 1.72, 0.164, 0.368, walnut], [0.83, 1.81, 0.042, 0.411, edge], [0.864, 1.86, 0.044, 0.448, walnut]]) {
    box(X, y, Z, w, h, d, col, "wood", 9e-3);
  }
  for (let y of [0.653, 0.846]) box(X, y, Z + 0.208, 1.79, 9e-3, 9e-3, gold, "brass");
  for (let dx of [-0.56, 0, 0.56]) {
    const x = X + dx;
    box(x, 0.738, Z + 0.191, 0.535, 0.136, 0.022, edge, "wood", 0.01);
    box(x, 0.738, Z + 0.204, 0.498, 0.112, 0.014, 9455659, "wood", 8e-3);
    for (let dy of [-0.045, 0.045]) box(x, 0.738 + dy, Z + 0.212, 0.473, 3e-3, 3e-3, gold, "brass");
    for (let u of [-0.234, 0.234]) box(x + u, 0.738, Z + 0.212, 3e-3, 0.092, 3e-3, gold, "brass");
    for (let u of [-0.057, 0.057]) ball(x + u, 0.752, Z + 0.218, 0.016, 0.016, 0.011, gold);
    cord([[x - 0.057, 0.752, Z + 0.224], [x - 0.049, 0.726, Z + 0.243], [x, 0.714, Z + 0.248], [x + 0.049, 0.726, Z + 0.243], [x + 0.057, 0.752, Z + 0.224]], 5e-3, gold);
  }
  function book(x, y, z, w, h, d, color) {
    box(x, y + h / 2, z, w - 0.01, h - 8e-3, d - 0.01, 12752743);
    for (const dh of [4e-3, h - 4e-3]) box(x, y + dh, z, w, 8e-3, d, color);
    box(x, y + h / 2, z + d / 2, w, h, 0.018, color, "plain", 5e-3);
    for (let t of [-0.42, -0.37, 0.37, 0.42]) box(x + t * w, y + h / 2, z + d / 2 + 0.01, 6e-3, h - 5e-3, 2e-3, gold, "brass");
    box(x, y + h / 2, z + d / 2 + 0.01, 0.113, 0.018, 2e-3, gold, "brass");
  }
  for (const [x, y] of [[-1.62, 0.207]]) {
    book(x, y, Z, 0.385, 0.062, 0.22, 2181176);
    book(x + 0.025, y + 0.062, Z, 0.337, 0.052, 0.207, 8397879);
    book(x - 0.013, y + 0.114, Z, 0.354, 0.043, 0.21, 6504502);
  }
  for (const [x, h, w, col] of [[-1.11, 0.205, 0.34, 7153712], [-0.77, 0.269, 0.25, 2901308], [-0.5, 0.155, 0.226, 11760453]]) {
    box(x, 0.207 + h / 2, Z, w, h, 0.259, col, "plain", 8e-3);
    box(x, 0.207 + h, Z, w + 0.016, 0.046, 0.273, col, "plain", 5e-3);
    box(x, 0.221 + h / 2, Z, 0.031, h + 0.03, 0.276, gold, "brass");
    for (const a2 of [-1, 1]) put(new T.TorusGeometry(0.032, 7e-3, 6, 20).scale(1.19, 0.69, 1), gold, x + a2 * 0.035, 0.243 + h, Z, "brass", 0, 0, a2 * 0.37);
  }
  const L = X - 0.688;
  patch(L, 0.889, Z, 0.46, 0.31, 0.77, true);
  turn(L, 0.886, Z, [[0, 0.094], [0.012, 0.099], [0.027, 0.075], [0.045, 0.058], [0.066, 0.06], [0.078, 0.046], [0.29, 0.029], [0.31, 0.048], [0.325, 0.026], [0.508, 9e-3]], gold);
  turn(L, 0.94, Z, [[0, 0.044], [0.017, 0.07], [0.059, 0.085], [0.094, 0.086], [0.142, 0.062], [0.178, 0.036], [0.231, 0.032], [0.241, 0.04]], 9708854, "brass");
  const shade = new T.CylinderGeometry(0.109, 0.195, 0.234, 112, 6, true), p = shade.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let f = i % 113 % 2 ? 0.953 : 1;
    p.setXYZ(i, p.getX(i) * f, p.getY(i) - 0.013 * (1 - Math.cos(2 * P * (i % 113) / 14)), p.getZ(i) * f);
  }
  shade.computeVertexNormals();
  put(shade, 16769701, L, 1.339, Z, "silk");
  for (let y of [1.222, 1.456]) {
    let r = y > 1.3 ? 0.107 : 0.191, pts = [];
    for (let i = 0; i <= 112; i++) {
      let a2 = i * P / 56;
      pts.push([L + r * Math.sin(a2), y - 0.013 * (1 - Math.cos(a2 * 8)), Z + r * Math.cos(a2)]);
    }
    cord(pts, 4e-3, 13470006);
  }
  ball(L, 1.49, Z, 0.018, 0.028, 0.018, gold);
  patch(L, 1.328, Z + 0.205, 0.66, 0.66, 0.1, false, 16759386);
  for (let i = 0; i < 4; i++) box(X - 0.13, 0.89 + i * 6e-3, Z + 0.055, 0.255, 5e-3, 0.139, ivory, "plain", 0, 0, 0.08 * i - 0.08);
  ball(X - 0.129, 0.916, Z + 0.061, 0.021, 6e-3, 0.021, red);
  for (let side of [-1, 1]) {
    cord([[X - 0.13, 0.913, Z + 0.071], [X - 0.13 + side * 0.062, 0.913, Z + 0.025], [X - 0.13 + side * 0.122, 0.913, Z - 0.011]], 16e-4, 11170626, "plain");
  }
  put(new T.TorusGeometry(0.014, 14e-4, 5, 24), 15172946, X - 0.129, 0.922, Z + 0.061, "brass", P / 2);
  const Y = 1.793;
  function frame(w, h, d, z, col, type) {
    for (const sign of [-1, 1]) {
      box(X, Y + sign * (h + d) / 2, z, w + 2 * d, d, d, col, type, 3e-3);
      box(X + sign * (w + d) / 2, Y, z, d, h, d, col, type, 3e-3);
    }
  }
  frame(1.275, 0.818, 0.079, -4.54, edge, "wood");
  frame(1.36, 0.903, 0.018, -4.492, gold, "brass");
  frame(1.25, 0.787, 0.031, -4.508, 12155191, "brass");
  frame(1.205, 0.75, 0.023, -4.514, walnut, "wood");
  frame(1.178, 0.735, 0.012, -4.501, 16235874, "brass");
  for (const side of [-1, 1]) for (let i = -22; i <= 22; i++) ball(X + i * 0.029, Y + side * 0.426, -4.496, 7e-3, 7e-3, 6e-3, gold);
  put(new T.PlaneGeometry(1.19, 0.745), 16777215, X, Y, -4.516, "painting");
  const vaseX = -0.409;
  turn(vaseX, 0.886, Z, [[0, 0.053], [0.018, 0.066], [0.072, 0.075], [0.115, 0.065], [0.148, 0.04], [0.184, 0.038], [0.197, 0.045]], ivory, "brass");
  for (const y of [0.91, 1.077]) turn(vaseX, y, Z, [[0, y < 1 ? 0.069 : 0.046], [9e-3, y < 1 ? 0.07 : 0.046]], gold);
  for (let i = 0; i < 19; i++) {
    let x = vaseX + (rand() - 0.5) * 0.372, y = 1.19 + 0.226 * rand(), z = Z + 0.16 * (rand() - 0.5);
    cord([[vaseX, 1.06, Z], [x * 0.6 + vaseX * 0.4, 1.152, z], [x, y, z]], 27e-4, green, "plain");
    put(new T.PlaneGeometry(0.123, 0.247), 9550467, x, y, z, "pine", rand() - 0.5, rand() - 0.5, (vaseX - x) * 5);
    for (let j = 0; j < 3; j++) ball(x + 0.032 * rand(), y + 0.032 * rand(), z + 0.042, 0.012, 0.012, 0.012, red);
  }
  patch(2.48, 1.7, -4.592, 2.53, 1.09, 0.62);
  box(2.48, 1.765, -4.538, 1.68, 0.188, 0.065, edge, "wood", 0.015);
  box(2.48, 1.87, -4.483, 1.77, 0.057, 0.211, walnut, "wood", 0.012);
  box(2.48, 1.861, -4.374, 1.729, 6e-3, 6e-3, gold, "brass");
  for (let x of [1.84, 2.16, 2.48, 2.8, 3.12]) {
    ball(x, 1.765, -4.5, 0.044, 0.044, 0.012, gold);
    cord([[x, 1.766, -4.496], [x, 1.704, -4.439], [x, 1.69, -4.372], [x, 1.756, -4.337]], 9e-3, gold);
    ball(x, 1.755, -4.337, 0.017, 0.017, 0.017, gold);
  }
  for (let i = 0; i < 4; i++) {
    let x = 2.19 + i * 0.207, h = [0.15, 0.238, 0.124, 0.175][i], z = -4.471, y = 1.9;
    box(x, y + h / 2, z, 0.159, h, 0.126, [red, ivory, green, 11753001][i], "plain", 4e-3);
    put(new T.ConeGeometry(0.126, 0.139, 4).rotateY(P / 4), ivory, x, y + h + 0.066, z);
    for (let u of [-0.04, 0.04]) for (let v of [0.044, h - 0.044]) box(x + u, y + v, z + 0.066, 0.025, 0.039, 6e-3, 16760419, "window");
  }
  for (const [x, h] of [[1.763, 0.22], [1.913, 0.368], [2.031, 0.165], [2.974, 0.294], [3.14, 0.214]]) {
    for (let i = 0; i < 3; i++) put(new T.ConeGeometry(h * (0.304 - 0.05 * i), h * 0.55, 14), green, x, 1.9 + h * (0.29 + 0.22 * i), -4.462);
    ball(x, 1.9 + h, -4.462, 0.016, 0.016, 0.016, gold);
  }
  for (let i = 0; i < 2; i++) {
    let h = 0.53 + i * 0.14, g = new T.PlaneGeometry(0.156, h, 14, 14), a2 = g.attributes.position;
    for (let j = 0; j < a2.count; j++) {
      let u = a2.getX(j), v = a2.getY(j), q = 0.5 - v / h;
      a2.setXYZ(j, u * (0.38 + 0.71 * Math.min(1, q * 3)) + (i ? 1 : -1) * q * 0.08, v, 0.018 * Math.sin(u * 100 + q) + 0.052 * Math.exp(-q * 7));
    }
    g.computeVertexNormals();
    put(g, 16777215, 2.16, 1.745 - h / 2, -4.422 + i * 0.039, "scarf");
    for (let k = -6; k <= 6; k++) box(2.16 + (i ? 1 : -1) * 0.08 + 0.012 * k, 1.72 - h, -4.419 + i * 0.039, 5e-3, 0.058, 5e-3, ivory);
  }
  for (let i = 0; i < 3; i++) {
    const x = 2.8 + (i - 1) * 0.092, y = 1.37 + 0.11 * (i % 2) + i * 0.022;
    cord([[2.8, 1.74, -4.38], [x, 1.61, -4.416], [x, y + 0.119, -4.413]], 6e-3, red, "plain");
    turn(x, y, -4.413, [[0, 0.054], [9e-3, 0.056], [0.022, 0.044], [0.07, 0.035], [0.089, 0.024], [0.098, 9e-3], [0.123, 5e-3]], gold);
    ball(x, y, -4.413, 0.017, 0.017, 0.017, gold);
  }
  patch(-3.1, 6e-3, -3.716, 2.225, 1.61, 0.8, true);
  put(new T.PlaneGeometry(1.425, 1.02), 14923400, -3.1, 0.013, -3.71, "rug", -P / 2);
  for (let i = 0; i < 56; i++) for (let s of [-1, 1]) box(-3.1 + s * 0.731, 0.011, -4.2 + i * 0.0177, 0.052, 6e-3, 8e-3, 12355659);
  for (const k of ["cardfire", "cardmusic", "cardfir"]) maps[k].colorSpace = T.SRGBColorSpace;
  const art = print(), grain = maps.brown_planks_09_diff;
  const textures = { wood: grain, scarf: maps.tartan, painting: art, cardfire: maps.cardfire, cardmusic: maps.cardmusic, cardfir: maps.cardfir, rug: maps.rug, pine: maps.pine_sprig };
  const vert = `
 varying vec3 n,p,tint; varying vec2 v;
 void main(){v=uv;p=position;n=normal;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `;
  for (const [type, parts] of batches) {
    const geo = mergeGeometries(parts);
    const mat = new T.ShaderMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      defines: { [type.toUpperCase()]: 1 },
      uniforms: { uCine: cine, cardScale: { value: type === "cardfir" ? 0.57 : type === "cardmusic" ? 0.83 : 1 }, img: { value: textures[type] || null }, dim, cool },
      vertexShader: vert,
      fragmentShader: `
   varying vec3 n,p,tint;varying vec2 v;
   uniform float uCine;uniform sampler2D img;uniform float cardScale;uniform float dim,cool;
   void main(){
    vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),V=normalize(cameraPosition-p);
    vec3 toL=vec3(-1.808,1.309,-4.302)-p;
    float lamp=1./(.165+dot(toL,toL));
    float diffuse=max(0.,dot(N,normalize(toL)));
    float up=max(0.,dot(N,normalize(vec3(-.3,.84,.55))));
    vec3 a=tint;
    #ifdef WOOD
     vec2 st=abs(N.z)>.7?p.xy:(abs(N.y)>.7?p.xz:p.zy);
     float vein=sin(335.*st.y+3.8*sin(22.*st.y+st.x*6.)+.55*sin(61.*st.x));
     a*=.22+1.5*texture2D(img,st*vec2(.78,3.1)).rgb+.052*vein;
    #elif defined(PINE)
     vec4 pine=texture2D(img,v);if(pine.a<.45)discard;a*=pine.rgb;
    #elif defined(SCARF)
     a*=texture2D(img,v*vec2(.56,2.)).rgb;
    #elif defined(RUG)
     a*=texture2D(img,v).rgb;
    #endif
    vec3 c=a*(vec3(.28,.165,.118)+vec3(.34,.24,.16)*up+vec3(.386,.225,.12)*lamp*(diffuse+.135));
    #ifdef BRASS
     float f=pow(1.-abs(dot(V,N)),3.);
     float h=pow(max(dot(reflect(-V,N),normalize(toL)),0.),32.);
     float q=pow(max(dot(reflect(-V,N),normalize(vec3(-.43,.66,.53))),0.),15.);
     c+=vec3(1.,.66,.28)*(h*lamp*.62+.7*q+.16*f);
    #elif defined(SILK)
     float pleat=.84+.16*cos(v.x*6.283185*56.);
     c=a*pleat*(.56+.72*sin(v.y*3.14159)+.18*max(dot(N,V),0.))*vec3(1.13,.91,.7);
    #elif defined(WINDOW)
     c=vec3(2.3,1.04,.34);
    #elif defined(PAINTING)
     c=texture2D(img,v).rgb*vec3(.79,.62,.47)*(.76+.30*(1.-v.x))*(1.-.56*dot(v-.5,v-.5));
    #elif defined(CARDFIR) || defined(CARDMUSIC) || defined(CARDFIRE)
     c=texture2D(img,vec2((v.x-.5)*cardScale+.5,v.y)).rgb*vec3(.71,.62,.49);
    #endif
    if(p.y<.875&&p.x<.1&&p.x> -2.09&&p.z< -4.02){
      float shade=.45+.31*smoothstep(-4.49,-4.16,p.z)+.18*smoothstep(.15,.76,p.y);
      c*=shade*(.54+.46*smoothstep(.0,.13,p.y))*(1.-.36*exp(-abs(p.y-.205)*24.));
    }
    if(uCine>.5){
      vec3 R=reflect(-V,N);
      float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
      vec3 glowColor=vec3(1.,.62,.30);
      float ref=pow(max(dot(R,normalize(toL)),0.),26.);
      float day=pow(max(dot(R,normalize(vec3(5.,1.72,-1.63)-p)),0.),13.);
      #ifdef WOOD
        c*=vec3(.82,.84,.78);
        c+=(glowColor*(.046*edge+.15*ref*lamp)+vec3(.064,.099,.16)*day)*(.26+a.r);
      #elif defined(BRASS)
        c=c*.75+glowColor*(ref*.36+.133*edge)+vec3(.16,.23,.38)*day;
      #elif defined(SILK)
        c*=.73+.24*(1.-v.y);
      #elif defined(PAINTING)
        c+=vec3(.06,.093,.14)*day;
      #endif
    }
    c*=mix(vec3(1.),vec3(.74,.95,1.47),cool)*dim;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
    });
    const mesh = new T.Mesh(geo, mat);
    mesh.name = "Hall " + type;
    root.add(mesh);
  }
  const dots = new T.BufferGeometry(), a = new Float32Array(3 * 116);
  for (let i = 0; i < a.length; i++) a[i] = rand();
  dots.setAttribute("position", new T.BufferAttribute(a, 3));
  const time = { value: 0 }, snow = new T.Points(dots, new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time, dim },
    vertexShader: `
   uniform float time;void main(){
    vec3 p=vec3((position.x-.5)*1.11+.022*sin(time*.66+position.z*55.),(fract(position.y-time*(.038+.072*position.z))-.5)*.716,0.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    gl_PointSize=clamp((2.+position.z*3.)/gl_Position.w,1.,5.);
   }`,
    fragmentShader: `
    uniform float dim;void main(){gl_FragColor=vec4(1.,.91,.72,.83*dim*(1.-smoothstep(.19,.51,length(gl_PointCoord-.5))));}
   `
  }));
  snow.position.set(X, Y, -4.507);
  snow.frustumCulled = false;
  root.add(snow);
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  return (dt, t, off) => {
    updateBook();
    time.value = reduced ? 0 : t;
    dim.value = T.MathUtils.damp(dim.value, off ? 0.23 : 1, globalThis.__dimRate || 3.2, dt);
    cool.value = light.state.fx && light.state.preset === "moon" ? 0.61 : 0;
    for (const [m, k] of glows) m.opacity = k * (dim.value - 0.23) / 0.77;
  };
}

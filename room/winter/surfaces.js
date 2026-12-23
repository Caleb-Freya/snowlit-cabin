import { trim } from "./trim.js?v=pub1224d";
import * as T from "three";
import { keepMap } from "./mapfile.js?v=pub1224d";
import { SOFA, sofaShade, bareFloor } from "./sofa.js?v=pub1224d";
export async function loadFinishes(paths, renderer) {
  const loader = new T.TextureLoader();
  const anisotropy = Math.min(10, renderer.capabilities.getMaxAnisotropy());
  return Object.fromEntries(await Promise.all(Object.entries(paths).map(async ([k, url]) => {
    const t = await loader.loadAsync(url);
    keepMap(url, t);
    t.wrapS = t.wrapT = k === "pine_sprig" || k === "rug" ? T.ClampToEdgeWrapping : T.RepeatWrapping;
    if (k === "rug") t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = k === "pine_sprig" ? 2 : anisotropy;
    return [k, t];
  })));
}
export const ivory = { value: 1 };
const finishTypes = [
  [/room:地板/, "floor", "wood_floor_deck_diff"],
  [/波斯地毯/, "rug", "rug"],
  [/墙纸/, "wall", "wallpaper_rose_detail"],
  [/fireplace:砖|灰石台|炉膛/, "masonry", "red_brick_03_nor_gl"],
  [/胡桃|白漆木|深木|护墙板|拱门木|拱门框|:梁|Ivory painted wood|Ivory edge|树干/, "wood", "brown_planks_09_diff"],
  [/草莓绒/, "petal", "velour_velvet_diff_2k"],
  [/绒|tufted|窗帘烟粉|帽子红/, "velvet", "velour_velvet_diff_2k"],
  [/兔毛|白长毛|毛线毯|帽子白|棉球/, "fleece", "curly_teddy_natural_diff"],
  [/床单|枕套|被套|包装|书皮|灯罩|藤筐/, "linen", "rough_linen_diff"],
  [/铜|:金|金绳|champagne|金纱/, "brass"],
  [/球\d|缎带|satin|红漆|黑漆|玻璃球|香槟球|磨砂白球|浆果|瓷|珍珠/, "enamel"]
];
const pulse = { value: 1 };
const effect = {
  floor: `
 ${bareFloor}
 vec2 planks=P.zx*.36;
 float plankId=floor(planks.y*12.);
 float grainSeed=fract(sin(plankId*23.1)*312.35);
 planks.x+=grainSeed;
 float joint=abs(fract(planks.x+.5)-.5);
 float bevel=smoothstep(.0004,.0027,joint);
 float groove=abs(fract(planks.y*12.+.013)-.5);
 float boardAO=1.-.59*smoothstep(.477,.50,groove);
 vec3 wood=texture2D(grain,planks).rgb;
 vec2 ridge=texture2D(relief,planks).xy*2.-1.;
 float polished=1.-texture2D(rough,planks).r;
 vec3 fn=normalize(vec3(ridge.y*.36,1.,ridge.x*.36));
 vec3 mirror=reflect(-V,fn);
 float rake=pow(1.-max(V.y,0.),2.);
 float glow=pow(max(0.,dot(mirror,normalize(vec3(-1.9,.42,3.16)-P))),18.);
 float tree=pow(max(0.,dot(mirror,normalize(vec3(.85,1.36,2.55)-P))),11.);
 float pane=smoothstep(.67,1.,mirror.x)*smoothstep(-.6,4.8,P.x);
 C=(C*vec3(1.05,1.10,1.13)+vec3(.016,.007,.003)*level)*clamp(.94+4.16*(wood.r-.43),.19,1.95)*(.84+.28*grainSeed)*(.32+.68*bevel)*boardAO;
 /*<spec*/C+=polished*(.14+.86*rake)*(vec3(.19,.061,.013)*glow*flicker+level*(vec3(.12,.054,.015)*tree+vec3(.067,.104,.18)*pane));/*spec>*/
 /*<contact*/${sofaShade("P.xz", ".79")}
 vec2 foot=max(vec2(0.),abs(P.xz-vec2(-4.19,1.6))-vec2(.23,.44));
 C*=1.-.75*exp(-dot(foot,foot)*59.);
 C*=1.-.5*exp(-dot(P.xz-vec2(.85,2.55),P.xz-vec2(.85,2.55))*.99);
 C*=.7+.3*smoothstep(0.,.45,min(abs(P.z-3.59),abs(P.x+4.49)));/*contact>*/
`,
  rug: `
 vec3 dyed=texture2D(grain,(P.xz+vec2(3.5,.1))/vec2(3.2,2.3)).rgb;
 float wool=texture2D(relief,P.xz*1.6).g;
 float light=clamp(dot(C,vec3(.46,.5,.04))*3.6,.086,1.);
 C=mix(C,dyed*light*vec3(1.2,.88,.71),.58);
 /*<contact*/vec2 under=max(abs(W.xz-vec2(-1.9,.75))-vec2(.46,.2),0.);
 C*=1.-.54*exp(-dot(under,under)*11.);${SOFA.rug ? sofaShade("W.xz", ".72") : ""}/*contact>*/
 C*=clamp(1.+(wool-.67)*2.15,.73,1.23);
`,
  wall: `
 vec2 panel=vec2(abs(N.z)>.55?P.x:P.z,P.y);
 vec3 flowers=texture2D(grain,panel*1.16).rgb;
 float paper=texture2D(relief,panel*1.55).g;
 C=mix(C,vec3(C.r,C.r*.76,C.r*.54),.41);
 C*=clamp(vec3(1.017,1.003,1.003)+vec3(.55,1.,.92)*(flowers-.98),.38,1.05);
 C*=1.+(paper-.67)*.72;
 if(P.z< -4.52){
   float dist=length(vec2(P.x+3.1,max(P.y-1.85,0.)));
   C+=vec3(.16,.073,.015)*exp(-4.4*abs(dist-.61))*smoothstep(.15,1.36,P.y);
 }
 C*=.73+.27*smoothstep(.95,1.11,P.y);
`,
  masonry: `
 vec3 d=projectTex(P*1.08,N)-.5;
 float pebble=clamp(d.g*.78-d.r*.64,-.28,.30);
 float fire=exp(-1.55*dot(P-vec3(-1.9,.42,3.19),P-vec3(-1.9,.42,3.19)));
 C*=1.+pebble*1.85;
 C*=1.-.39*exp(-3.8*abs(P.x+1.9)-4.*abs(P.y-.91));
 C+=vec3(.044,.014,.005)*fire*flicker*max(0.,.58+pebble);
`,
  wood: `
 vec3 grainV=projectTex(P*vec3(.93,.29,.93),N);
 float pores=clamp((grainV.r-.609)*2.25,-.48,.35);
 float ring=pow(max(0.,dot(reflect(-V,N),L)),21.);
 vec3 nearLight=normalize(vec3(-1.9,.48,3.12)-P);
 float ember=pow(max(0.,dot(reflect(-V,N),nearLight)),17.);
 C=(C+vec3(.006,.002,.001)*level)*(1.+pores);
 C+=level*vec3(.067,.039,.016)*(.55+pores)*(.33*edge+ring+.62*ember);
 C+=level*vec3(.006,.012,.029)*rim*cool;
 /*<contact*/if(abs(P.y-.46)<.005&&abs(P.x+1.9)<.56&&abs(P.z-.75)<.32){
   vec2 cup=P.xz-vec2(-1.77,.82);vec2 rose=P.xz-vec2(-1.50,.66);
   vec2 china=P.xz-vec2(-2.16,.76);
   C*=1.-.60*exp(-dot(cup,cup)*90.);C*=1.-.66*exp(-dot(rose,rose)*110.);
   C*=1.-.69*exp(-dot(china,china)*48.);
 }/*contact>*/
 if(P.z< -4.38){
   float ringDist=length(vec2(P.x+3.1,max(P.y-1.85,0.)));
   C+=vec3(.094,.041,.011)*(.75+pores)*exp(-3.9*abs(ringDist-.605))*smoothstep(.21,1.60,P.y);
 }
 /*<contact*/if(P.x< -4.47){
   C*=.78;
   C*=1.-.51*exp(-6.*abs(P.z-1.6))* (1.-smoothstep(.61,.92,P.y));
 }/*contact>*/
`,
  velvet: `
 float tuft=projectTex(P*1.9,N).r;
 float facing=max(0.,dot(N,L));
 C*=clamp(1.+(tuft-.68)*2.64,.6,1.45);
 C+=level*vec3(.094,.042,.035)*(.22+.78*facing)*rim;
 C+=level*vec3(.014,.012,.026)*cool*edge;
`,
  linen: `
 float yarn=projectTex(P*1.6,N).g;
 C*=vec3(1.19,1.42,1.68);
 C*=clamp(1.+2.54*(yarn-.67),.58,1.38);
 C+=level*vec3(.016,.013,.01)*(.33+edge)*smoothstep(.02,.8,W.y);
`,
  fleece: `
 float fluff=projectTex(P*2.6,N).g;
 float tuft2=projectTex(P*6.8,N).r;
 C*=clamp(1.+2.55*(fluff-.80)+.55*(tuft2-.62),.38,1.52);
 C+=level*vec3(.052,.036,.024)*rim;
`,
  brass: `
 vec3 R=reflect(-V,N);
 /*<spec*/float spec=pow(max(dot(R,L),0.),35.);/*spec>*/
 C+=level*vec3(.39,.201,.063)*(.55*spec+.16*edge+.28*(1.-smoothstep(.0,.09,abs(R.y-.33))));
`,
  enamel: `
 vec3 R=reflect(-V,N);
 /*<spec*/float strip=pow(max(dot(R,L),0.),70.);
 float lamp=pow(max(dot(R,normalize(vec3(.85,1.85,2.5)-W)),0.),44.);/*spec>*/
 float sill=(1.-smoothstep(.18,.24,abs(R.y-.12)))*smoothstep(.89,.975,R.x);
 C+=level*(vec3(.215,.133,.065)*(strip+lamp)+vec3(.026,.036,.058)*sill+vec3(.038,.025,.021)*edge);
`
};
const vary = "varying vec3 cabinWorld,cabinRest,cabinAxis;\n";
effect.petal = effect.velvet + `
  float nap=texture2D(rough,(P.xy+P.zy*.43)*1.6).r;
  float grazing=pow(rim,2.24);
  float card=pow(max(0.,dot(N,normalize(vec3(-.3,.65,-.48)))),3.);
  C*=vec3(1.02,1.09,1.22);
  C+=level*vec3(.27,.099,.083)*(.11+.63*card+.75*grazing)*clamp(.86+3.*(tuft-.62)+.8*(nap-.5),.35,1.75);
  float seamDist=abs(P.y-.37);
  float stitch=smoothstep(.33,.56,sin(601.*P.x))*exp(-seamDist*680.);
  C+=level*vec3(.062,.022,.017)*stitch;
  C*=1.-.54*exp(-36.*abs(P.x+2.8)-24.*max(0.,abs(P.z+.52)-.25));
  float x=P.x+1.9;
  float y=P.y-.786+.29*x*x;
  float u=mod(x+.104,.208)-.104;
  float face=(1.-smoothstep(.025,.09,min(abs(P.z+.76),abs(P.z+1.06))))*(1.-smoothstep(.66,.75,abs(x)));
  float sunken=exp(-780.*(u*u+y*y));
  float channels=pow(max(0.,cos(30.207*u)),16.)*exp(-y*y*38.);
  float dimple=(.52*sunken+.18*channels+.07*cos(30.207*u))*smoothstep(-1.03,-.86,P.z);
  float back=1.-.57*exp(-abs(P.z+.74)*14.);
  float arm=1.-.50*exp(-abs(abs(x)-.76)*22.);
  float crease=1.-.38*exp(-abs(P.y-.393)*71.);

  float occlusion=1.-.64*exp(-dot(vec2(x+.48,P.z+.59),vec2(x+.48,P.z+.59))*27.)*(1.-smoothstep(.58,.63,P.y));
  float contact=mix(back*arm,1.,smoothstep(.58,.71,P.y));
  C*=vec3(.82,.62,.68)*(1.-face*dimple)*contact*occlusion*crease*(.42+.58*smoothstep(.03,.89,P.y));
  vec2 uvNap=vec2(P.x+.28*P.z,P.y-.21*P.z);
  float velvetMottle=texture2D(grain,uvNap*.68).g-texture2D(grain,uvNap*.48+.37).g;
  float fold=sin(68.*P.x+9.*sin(P.y*6.+P.x*3.));
  C*=clamp(1.+4.2*velvetMottle+.084*fold*exp(-19.*abs(P.y-.51)),.52,1.53);
  C*=.86+.14*dot(N,normalize(vec3(-.54,.84,.32)));
  C+=vec3(.048,.021,.017)*level*pow(max(dot(N,L),0.),6.)*rim;
`;
function finish(mesh, kind, grain, maps) {
  const m = mesh.material;
  m.userData.finish = kind;
  const previous = m.onBeforeCompile;
  const baseKey = m.customProgramCacheKey();
  const rest = mesh.geometry.attributes.position;
  if (mesh.name === "duvet") mesh.geometry.setAttribute("fabricRest", rest.clone());
  const deform = !!mesh.geometry.attributes.fabricRest;
  const bind = new T.Matrix4().copy(mesh.matrixWorld);
  m.customProgramCacheKey = () => baseKey + "-winter-" + kind + Number(deform);
  m.onBeforeCompile = function(s, r) {
    previous.call(this, s, r);
    s.uniforms.cabinBind = { value: bind };
    if (kind === "wall" || m.userData.label === "room:护墙板") {
      s.uniforms.useIvory = ivory;
      if (kind === "wall") s.uniforms.roseOriginal = { value: maps.roseOriginal };
    }
    s.uniforms.flicker = pulse;
    if (grain) s.uniforms.grain = { value: maps[grain] };
    s.uniforms.relief = { value: kind === "floor" ? maps.wood_floor_deck_nor_gl : maps.rough_linen_diff };
    s.uniforms.rough = { value: kind === "petal" ? maps.nap : maps.wood_floor_deck_rough };
    s.vertexShader = vary + "uniform mat4 cabinBind;\n" + (deform ? "attribute vec3 fabricRest;\n" : "") + s.vertexShader.replace("#include <begin_vertex>", `
    #include <begin_vertex>
    cabinWorld=(modelMatrix*vec4(position,1.)).xyz;
    cabinRest=(cabinBind*vec4(${deform ? "fabricRest" : "position"},1.)).xyz;
    cabinAxis=vec3(vec4(normalMatrix*normal,0.)*viewMatrix);
   `);
    s.fragmentShader = vary + `
    uniform sampler2D grain, relief, rough;
    uniform float flicker;
    vec3 projectTex(vec3 pos,vec3 norm){
      vec3 w=pow(abs(norm),vec3(5.));
      w/=max(.001,w.x+w.y+w.z);
      return w.x*texture2D(grain,pos.yz).rgb+w.y*texture2D(grain,pos.zx).rgb+w.z*texture2D(grain,pos.yx).rgb;
    }
   ` + s.fragmentShader.replace("#include <map_fragment>", `
    #include <map_fragment>
    {
     vec3 N=normalize(cabinAxis)*(gl_FrontFacing?1.:-1.);
     vec3 P=cabinRest,W=cabinWorld;
     vec3 V=normalize(cameraPosition-W);
     vec3 L=normalize(vec3(.64,.71,-.35));
     float rim=1.-clamp(abs(dot(N,V)),0.,1.);
     float edge=rim*rim*rim;
     float cool=smoothstep(.35,4.85,W.x);
     float level=diffuse.r;
     vec3 C=diffuseColor.rgb;
     ${effect[kind]}
     /*r3*/
     diffuseColor.rgb=max(C,vec3(0.));
    }
   `);
  };
}
function winterPine(tree, maps) {
  const geo = new T.PlaneGeometry(1, 1, 2, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, -0.16 * pos.getY(i) ** 2 - 0.115 * Math.abs(pos.getX(i)));
  const mat = new T.MeshBasicMaterial({ map: maps.pine_sprig, side: T.DoubleSide, alphaTest: 0.41 });
  const sprays = new T.InstancedMesh(geo, mat, 1600);
  let seed = 814, count = 0;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dummy = new T.Object3D(), color = new T.Color();
  for (let layer = 0; layer < 17; layer++) {
    const h = 0.27 + layer * 0.147, R = 1.098 - 0.384 * h;
    const branches = Math.floor(8 + R * 21);
    for (let i = 0; i < branches; i++) {
      const a = (i + 0.25 * rand()) * Math.PI * 2 / branches + layer * 2.4;
      const v = 0.79 + 0.22 * rand(), tone = 0.55 + 0.65 * rand();
      for (let j = -1; j <= 1; j++) {
        const t = a + 0.075 * j, rad = R * v + 0.025 * rand();
        const size = (0.132 + 0.182 * R) * (0.72 + 0.31 * rand());
        dummy.position.set(0.85 + Math.cos(t) * rad, h + rand() * 0.084, 2.55 + Math.sin(t) * rad);
        dummy.rotation.set(1.64 + rand() * 0.66, Math.PI / 2 - t, -j * 0.52 + rand() * 0.31, "YXZ");
        dummy.scale.set(size * 0.82, size, size);
        dummy.updateMatrix();
        sprays.setMatrixAt(count, dummy.matrix);
        const b = tone * (0.57 + 0.43 * rand()) * (0.52 + 0.48 * Math.min(1, h));
        sprays.setColorAt(count++, color.setRGB(0.161 * b, 0.082 * b, 0.079 * b));
      }
    }
  }
  sprays.count = count;
  sprays.name = "Nordmann tips";
  sprays.raycast = () => {
  };
  tree.add(sprays);
}
export function finishMeshes(root, maps) {
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    if (!m?.userData?.bakedTint) return;
    const pick = finishTypes.find(([r]) => r.test(m.userData.label));
    if (!pick) return;
    if (m.map) m.map.anisotropy = 4;
    finish(o, pick[1], pick[2], maps);
  });
}
export function finishRoom(root, maps) {
  finishMeshes(root, maps);
  const tree = root.getObjectByName("winterTree");
  if (tree) winterPine(tree, maps);
  const shade = trim(root, maps);
  return (dim, t) => {
    shade(dim);
    pulse.value = 0.94 + 0.085 * Math.sin(5.72 * t) + 0.033 * Math.sin(11.53 * t);
  };
}

import { cine, winterDesk } from "./amber.js?v=pub1224d";
import { night } from "./night.js?v=pub1224d";
import { film } from "./film.js?v=pub1224d";
import * as T from "three";
import { STYLE } from "../winter/styleconf.js?v=pub1224d";
import { PRESETS, QUALITY } from "./presets.js?v=pub1224d";
import { UNIFORMS, LIGHTS, SPEC } from "./glsl.js?v=pub1224d";
import { roomMaps, nearestBulbs } from "./maps.js?v=pub1224d";
import { adoptPBR } from "./pbr.js?v=pub1224d";
const GRADES = [[/灯罩|磨砂玻璃|蜡/, 0.05], [/^(rug|tree|fireplace|sock)/, 0.2], [/^bed:/, 0.4], [/^(gifts|friends|balloons|props|sofa|table)/, 0.35]];
const ZONES = [["floor", /^room:地板/], ["rug", /^rug:/], ["table", /^table:/], ["cabinet", /^room:护墙板/]];
const cut = (s, tag, by = "") => {
  const out = s.replace(new RegExp("/\\*<" + tag + "\\*/[\\s\\S]*?/\\*" + tag + ">\\*/", "g"), () => by);
  if (out === s) console.warn("光影插槽没找到：" + tag);
  return out;
};
export function createLight({ asset = (n) => new URL("./compare/" + n, import.meta.url).href } = {}) {
  const params = Object.fromEntries(Object.entries(PRESETS.warm).map(([k, v]) => [k, { value: Array.isArray(v) ? new T.Vector3(...v) : v }]));
  const state = {
    fx: true,
    preset: "warm",
    quality: matchMedia("(pointer:coarse)").matches ? "medium" : "high",
    floor: "deck",
    floorBake: false,
    contact: true,
    baked: /* @__PURE__ */ new Set()
  };
  const shared = {
    ...film,
    uCine: cine,
    uDesk: winterDesk,
    uNight: night,
    uWallTone: { value: 0 },
    uFire: { value: 1 },
    uLamp: { value: 1 },
    uDim: { value: 1 },
    uFireShift: { value: new T.Vector3() },
    uContact: { value: 0 },
    uTree: params.tree,
    uBulbs: params.bulbs,
    uWindow: params.window,
    uReach: params.reach,
    uFireColor: params.fireColor,
    uTreeColor: params.treeColor,
    uLampColor: params.lampColor,
    uWindowColor: params.windowColor,
    uFloorGloss: params.floorGloss,
    uFloorRough: params.floorRough,
    uFireShadow: params.fireShadow,
    uMetal: params.metal,
    uNightFire: params.nightFire,
    uCool: params.cool,
    uCoolTint: params.coolTint,
    uLamps: { value: [] },
    uContactMap: { value: null },
    uContactMatrix: { value: new T.Matrix4() },
    uFireMap: { value: null },
    uFireMatrix: { value: new T.Matrix4() }
  };
  let ctx = null, maps = null, swaps = [], adopted = [], boards = null, floorLight = null, dim = 1, base = null, stirring = false, holding = false;
  const defines = () => ({ TIER: QUALITY[state.quality].tier, LAMPS: Math.max(1, shared.uLamps.value.length), ...state.preset === "moon" ? { MOON: 1 } : {} });
  const own = (label, keep) => ({ uKeep: { value: keep }, uGrade: { value: (GRADES.find(([t]) => t.test(label)) || [0, 1])[1] } });
  function baked(source) {
    const { label, finish } = source.userData, zone = ZONES.find(([, t]) => t.test(label))?.[0];
    const ball = label.startsWith("tree:") && /球$/.test(label), satin = /磨砂/.test(label);
    const spec = ball ? finish === "brass" ? "bulbsBrass" : "bulbs" : finish === "floor" || finish === "brass" ? finish : null;
    const lit = finish === "floor" && state.floorBake && floorLight, dropContact = zone && (state.baked.has(zone) || !!lit), ground = state.contact && !dropContact && (zone === "floor" || zone === "rug"), r2 = finish === "floor" && state.floor === "r2" && boards;
    const isPaper = finish === "wall", isPaint = label === "room:护墙板";
    const gas = /^balloons:气球[0-9]/.test(label) ? Number(label.slice(-1)) : -1;
    const zoneId = finish === "wall" ? 1 : finish === "floor" ? 2 : /^bed:.*(床单|被套|枕套|白长毛)/.test(label) ? 3 : finish === "petal" ? 4 : /护墙板|:梁/.test(label) ? 5 : /^tree:/.test(label) && !ball ? 6 : 0;
    const m = source.clone();
    m.color = source.color;
    m.userData = source.userData;
    m.defines = { ...source.defines, ...defines(), ...ball ? { BALLS: 1, BALL_ROUGH: satin ? ".34" : ".1", BALL_F0: satin ? ".035" : finish === "brass" ? ".3" : ".07" } : {} };
    const previous = source.onBeforeCompile, key = source.customProgramCacheKey();
    m.onBeforeCompile = (s, renderer) => {
      previous.call(source, s, renderer);
      Object.assign(s.uniforms, shared, own(label, /^(tree|fireplace|sock)/.test(label) ? 0.78 : 0.27));
      if (lit) Object.assign(s.uniforms, { r3FloorMap: { value: floorLight }, uFloorBake: params.floorBake });
      if (r2) for (const [k, t] of Object.entries(boards)) s.uniforms[k] = { value: t };
      const vary = "varying vec3 r3W,r3N;\n#ifdef BALLS\nvarying vec3 r3BulbA,r3BulbB,r3BulbC;\n#endif\n";
      s.vertexShader = vary + "#ifdef BALLS\nattribute vec3 bulbA,bulbB,bulbC;\n#endif\n" + s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
        r3W=(modelMatrix*vec4(transformed,1.)).xyz;r3N=mat3(modelMatrix)*normal;
        #ifdef BALLS
          r3BulbA=bulbA;r3BulbB=bulbB;r3BulbC=bulbC;
        #endif`);
      let f = s.fragmentShader;
      if (spec) f = cut(f, "spec", SPEC[spec]);
      if (dropContact) f = cut(f, "contact");
      if (ground) f = f.replace("/*r3*/", "C*=1.-r3Contact(P);");
      if (r2) f = f.replace("vec2 planks=P.zx*.385;", "vec2 planks=vec2(P.x,-P.z)*.5;").replace("texture2D(grain,planks).rgb;", "texture2D(grain,planks).rgb+.163;").replace("vec3(ridge.y*.36,1.,ridge.x*.36)", "vec3(ridge.x*.36,1.,-ridge.y*.36)");
      if (lit) f = "uniform sampler2D r3FloorMap;uniform float uFloorBake;\n" + f.replace(/ C=\(C\+vec3\(\.014,\.005,\.002\)\*level\)[^\n]*/, " C=pow(texture2D(grain,planks).rgb,vec3(2.2))*texture2D(r3FloorMap,(P.xz+vec2(4.5,4.6))/vec2(9.5,8.2)).rgb*uFloorBake*level;");
      f = f.replace("float level=diffuse.r;", "float level=diffuse.r*r3K;").replace("#include <map_fragment>", `#include <map_fragment>
          vec3 r3Nw=normalize(r3N)*(gl_FrontFacing?1.:-1.);float r3K=1.;
          if(uDim<.999)r3K=r3Keep(r3W,r3Nw);
          diffuseColor.rgb*=r3K;`).replace("#include <opaque_fragment>", `#ifdef MOON
          outgoingLight=r3Moon(outgoingLight,r3W,r3Nw);
          #endif
          #include <opaque_fragment>`);
      s.uniforms.uZone = { value: zoneId };
      s.uniforms.gasType = { value: gas };
      s.fragmentShader = (isPaint || isPaper ? "uniform float useIvory;" + (isPaper ? "uniform sampler2D roseOriginal;" : "") : "") + "uniform float uNight,uZone,gasType,uCine,uDesk,uWallTone;\n" + vary + UNIFORMS + LIGHTS + f.replace("#include <opaque_fragment>", `
          vec3 q=r3W-R3FIRE;
          float df=dot(q,q);
          float fireBounce=(.25+.75*max(0.,dot(r3Nw,normalize(-q))))*uFire/(1.+df*1.6);
          float sideFalloff=exp(-.25*abs(5.-r3W.x)-.15*abs(r3W.z+1.9));
          float wash=sideFalloff*(.29+.71*max(dot(r3Nw,vec3(.82,.49,-.28)),0.));
          outgoingLight*=vec3(.87,.94,1.06);
          outgoingLight+=wash*vec3(.037,.074,.139)*(.16+sqrt(max(.0,outgoingLight.r)));
          if(df<12.)outgoingLight+=vec3(.53,.155,.03)*fireBounce*(.07+outgoingLight)*${STYLE.on && /^sofa:草莓绒/.test(label) ? "r3FireSoft(r3W)" : "r3FireVisible(r3W)"};
          ${finish === "wall" ? "outgoingLight*=vec3(1.,1.04,1.03);" : ""}
          ${/乳白磨砂玻璃|灯罩/.test(label) ? STYLE.on && label === "room:乳白磨砂玻璃" ? "outgoingLight=outgoingLight*.55+vec3(.24,.115,.035)*uLamp;" : "outgoingLight+=vec3(.65,.33,.105)*uLamp;" : ""}
          #if TIER>2
          float pool=0.;
          for(int i=0;i<LAMPS;i++){
            vec3 lp=r3W-uLamps[i];
            pool+=1./(1.+dot(lp,lp)*7.8)*(.65+.35*smoothstep(-.12,.23,-lp.y));
          }
          outgoingLight+=vec3(.93,.368,.096)*pool*uLamp*(.063+sqrt(max(outgoingLight,vec3(.0))));
          #endif
          if(uNight>.5){
            vec3 Pn=r3W, Nn=r3Nw;
            vec3 Cn=max(vec3(0.),outgoingLight);
            float facing=max(0.,dot(Nn,normalize(vec3(5.1,2.2,-1.6)-Pn)));
            float silver=smoothstep(1.88,4.65,Pn.x)*(1.-.73*smoothstep(1.35,3.66,Pn.z));
            float dimK=.46+.54*uDim;
            if(uZone==1.){
              float nearWall=smoothstep(2.3,4.95,Pn.x);
              float height=1.-.46*smoothstep(2.1,3.63,Pn.y);
              float cabinet=1.-.31*smoothstep(3.2,4.48,-Pn.x);
              Cn*=vec3(.87,.83,.79)*height*cabinet;
              Cn=mix(Cn,Cn*vec3(.51,.81,1.32)+vec3(.003,.008,.019),nearWall*.68);
              Cn+=vec3(.032,.010,.002)*uFire*exp(-.64*length(Pn-R3FIRE));
            }else if(uZone==2.){
              float grainN=clamp(dot(Cn,vec3(.27,.62,.11))*9.,.15,1.22);
              float fall=1.-smoothstep(.3,5.35,5.-Pn.x);
              float pane=1.-smoothstep(1.65,2.74,abs(Pn.z+1.93-(5.-Pn.x)*.22));
              Cn*=vec3(1.10,.97,.85);
              Cn+=vec3(.016,.032,.062)*pane*fall*grainN;
              vec3 vi=normalize(cameraPosition-Pn);
              vec3 rr=reflect(-vi,vec3(0.,1.,0.));
              if(rr.x>.09){
                float tW=(5.-Pn.x)/rr.x;
                float lampZ=Pn.z+tW*rr.z;
                if(uDesk>.5){
                  float patchY=rr.y*tW;
                  float d=abs(lampZ+1.98);
                  float sash=(1.-smoothstep(2.12,2.65,d))*(1.-smoothstep(2.75,3.85,patchY));
                  float coverage=sash*smoothstep(.02,.60,patchY)*smoothstep(.10,.52,fall);
                  Cn+=vec3(.028,.078,.168)*coverage*grainN*min(1.,rr.x*1.6);
                  Cn+=vec3(.018,.007,.002)*exp(-abs(Pn.z+3.5)*1.65)*uLamp*grainN;
                }
                float ribbon=exp(-abs(lampZ+1.08)*4.4)*smoothstep(.1,.6,rr.x);
                Cn+=(1.-uCine)*vec3(.17,.094,.044)*ribbon*grainN*(1.-smoothstep(2.1,3.6,tW*rr.y));
              }
            }else if(uZone==3.){
              float k=silver*(.42+.58*facing)*(smoothstep(.05,.38,Pn.y)*.65+.35);
              vec3 fromLamp=Pn-vec3(1.97,.97,3.07);
              Cn=mix(Cn*vec3(1.04,.99,.97),Cn*vec3(.76,.94,1.28)+vec3(.020,.042,.088)*(.24+.76*facing),k*.58);
              Cn+=vec3(.135,.057,.019)*exp(-1.32*dot(fromLamp,fromLamp))*uDim;
            }else if(uZone==4.){
              float edgeV=pow(1.-clamp(dot(Nn,normalize(cameraPosition-Pn)),0.,1.),2.2);
              Cn*=vec3(.86,.68,.65)*(.60+.52*smoothstep(.08,.96,Pn.y));
              Cn+=vec3(.085,.036,.036)*edgeV*dimK+vec3(.014,.018,.038)*facing*dimK;
              Cn+=vec3(.065,.020,.005)*uFire*max(0.,Nn.z)*${STYLE.on && /^sofa:草莓绒/.test(label) ? "r3FireSoft(Pn)" : "r3FireVisible(Pn)"};
            }else if(uZone==5.){
              Cn*=vec3(.79,.76,.74);
              Cn+=vec3(.009,.021,.039)*silver*(.22+.78*facing);
            }else if(uZone==6.){
              Cn*=vec3(.91,1.09,.91);
            }
            outgoingLight=Cn;
          }
          ${isPaper || isPaint ? `
          if(useIvory>.5){
            vec3 posI=r3W;
            vec3 norI=normalize(r3Nw);
            vec3 eyeI=normalize(cameraPosition-posI);
            vec3 lightI=vec3(0.);
            float gI=.19+.81*uDim;
            float sideI=smoothstep(.3,5.15,posI.x)*(1.-smoothstep(.05,3.48,posI.z));
            float windowI=sideI*(.54+.46*max(dot(norI,normalize(vec3(5.35,2.12,-1.75)-posI)),0.));
            float lampI=0.;
            #if TIER>2
            for(int j=0;j<LAMPS;j++){
              vec3 dI=posI-uLamps[j];
              lampI+=(.42+.58*smoothstep(-.12,.34,-dI.y))/(1.+dot(dI,dI)*8.8);
            }
            #endif
            float fireI=uFire*exp(-1.32*length(posI-vec3(-1.9,.48,3.19)));
            float treeI=uTree*exp(-1.8*length(posI-vec3(.86,1.42,2.54)));
            vec3 practicalI=vec3(.28,.126,.039)*lampI*uLamp+vec3(.43,.124,.018)*fireI+vec3(.39,.19,.05)*treeI;
            vec3 snowI=vec3(.042,.082,.155)*windowI*(.56+.44*uNight);
            float pocket=0.;
            float satinI=0.;
            if(uCine>.5){
              vec3 refI=reflect(-eyeI,norI);
              #if TIER>2
              for(int k=0;k<LAMPS;k++){
                vec3 ray=uLamps[k]-posI;
                float h=ray.y;
                float spread=.34+.34*clamp(h,0.,1.45);
                float d2=dot(ray.xz,ray.xz);
                pocket+=exp(-d2/(spread*spread)-abs(h)*.98)*(.28+.72*smoothstep(-.20,.24,h));
                satinI+=pow(max(dot(normalize(ray),refI),0.),18.)/(1.+d2+h*h);
              }
              #else
              pocket=2.*smoothstep(.025,.6,lampI);
              #endif
              vec3 lampRay=posI-vec3(-1.81,1.31,-4.30);
              float deskI=exp(-2.9*dot(lampRay,lampRay));
              float wallHalo=${STYLE.on ? ".35*" : ""}exp(-1.75*length(posI-vec3(-3.47,.91,-.52)));
              practicalI+=vec3(.70,.315,.097)*(pocket+.34*deskI+.37*wallHalo)*uLamp;
              practicalI+=vec3(.71,.292,.082)*(fireI+treeI*.76);
              snowI*=.57;
            }
            ${isPaper ? `
              vec2 xyI=vec2((posI.z< -4.57||posI.z>3.57)?posI.x:posI.z,posI.y);
              vec3 roseI=texture2D(roseOriginal,xyI*.95).rgb;
              vec3 printI=clamp(roseI/vec3(.987,.885,.749),.085,1.08);
              printI=mix(vec3(1.),pow(printI,vec3(2.05)),.82);
              vec3 bakeI=textureLod(map,vMapUv,3.6).rgb;
              float energyI=dot(bakeI,vec3(.71,.24,.05));
              ${STYLE.on ? `
              vec3 oldL[4];oldL[0]=vec3(1.9,2.2,3.5);oldL[1]=vec3(-4.4,2.0,1.6);oldL[2]=vec3(-4.4,2.0,-2.2);oldL[3]=vec3(.6,2.0,-4.5);
              for(int j=0;j<4;j++)energyI=mix(energyI,.22,1.-smoothstep(.55,1.75,length(posI-oldL[j])));
              energyI=mix(energyI,.24,.45);` : ""}
              float baseI=.063+.63*pow(max(.0,energyI),.85);
              float shadeI=mix(1.,.50,smoothstep(2.08,3.65,posI.y));
              float overI=.75+.25*smoothstep(.967,1.037,posI.y);
              float lampSideI=smoothstep(.06,.58,energyI);
              vec3 lightTintI=mix(vec3(1.,.82,.645),vec3(1.12,.745,.446),lampSideI);
              lightI=(baseI*gI*lightTintI+practicalI+snowI)*shadeI*overI;
              if(posI.z< -4.52){
                float arI=length(vec2(posI.x+3.1,max(posI.y-1.85,0.)));
                lightI+=vec3(.12,.054,.009)*exp(-5.*abs(arI-.61))*smoothstep(.15,1.36,posI.y);
              }
              if(uCine>.5){
                float baseRetain=mix(.58,.93,smoothstep(.06,.48,energyI));
                lightI*=vec3(1.10,.91,.71)*baseRetain;
                lightI+=vec3(.050,.022,.007)*gI*shadeI;
              }
              ${STYLE.on ? `
              lightI*=pow(.205*gI/max(dot(lightI,vec3(.45,.45,.10)),.02),.46);          
              lightI=max(lightI-snowI*shadeI*overI*vec3(.35,.55,.80),vec3(.004));    
              printI=vec3(.6425,.850,.975);` : ""}
              outgoingLight=lightI*printI;
            ` : `
              float topBevel=max(norI.y,0.);
              float botBevel=max(-norI.y,0.);
              vec3 keyDir=normalize(vec3(-.35,.55,.25));
              float flatWall=smoothstep(.88,.98,max(abs(norI.x),abs(norI.z)));
              float sideRelief=dot(norI,keyDir)*(1.-flatWall);
              float crease=clamp(length(fwidth(norI))*2.5,0.,1.);
              float lipShadow=1.-.32*exp(-abs(posI.y-.905)*46.)*flatWall;
              float kickShadow=.75+.25*smoothstep(.0,.14,posI.y);
              float bevelShade=.82+.34*topBevel-.42*botBevel+.18*sideRelief-.12*crease*(1.-topBevel);
              // Fine painted-wood grain: horizontal grain on chair rail & baseboard, vertical grain on panels/stiles.
              float horizBand=smoothstep(.86,.90,posI.y)+(1.-smoothstep(.12,.16,posI.y));
              vec3 gScale=mix(vec3(1.45,.34,1.45),vec3(.34,1.65,.34),clamp(horizBand,0.,1.));
              float g0=projectTex(posI*gScale,norI).r;
              float gx=projectTex((posI+vec3(.004,0.,.004))*gScale,norI).r;
              float gy=projectTex((posI+vec3(0.,.004,0.))*gScale,norI).r;
              float woodPore=clamp((g0-.56)*1.85,-.22,.22);
              float microRough=clamp(projectTex(posI*gScale*2.2,norI).g-.52,-.15,.15);
              vec3 grainPerturb=vec3(gx-g0,gy-g0,gx-g0)*2.4;
              vec3 woodN=normalize(norI+grainPerturb*(1.-.5*topBevel));
              float woodTex=1.+woodPore*.36+microRough*.14;
              float glossMask=clamp(.78+woodPore*.85+.25*topBevel,.45,1.28);
              float rimI=pow(1.-clamp(dot(woodN,eyeI),0.,1.),2.8);
              vec3 coatI=vec3(.92,.80,.64);
              vec3 ambTint=vec3(1.06,.84,.64);
              float baseI=(.30+.14*topBevel)*bevelShade*lipShadow*kickShadow*woodTex;
              vec3 paintI=baseI*ambTint*gI+practicalI*1.12*woodTex+snowI*.45;
              vec3 lacquerSpec=vec3(0.);
              if(uCine>.5){
                vec3 refW=reflect(-eyeI,woodN);
                float line=smoothstep(.885,.955,posI.y)*(.15+.85*topBevel);
                float fireRef=pow(max(dot(refW,normalize(vec3(-1.9,.65,3.1)-posI)),0.),18.)*uFire*exp(-.35*length(posI-vec3(-1.9,.65,3.1)));
                float sharpLamp=0.;
                float broadLamp=0.;
                #if TIER>2
                for(int k=0;k<LAMPS;k++){
                  vec3 lr=uLamps[k]-posI;
                  float ld=length(lr);
                  vec3 ldir=lr/max(ld,.001);
                  float att=1./(1.+.42*ld*ld);
                  sharpLamp+=pow(max(dot(refW,ldir),0.),44.)*att;
                  broadLamp+=pow(max(dot(refW,ldir),0.),11.)*att;
                }
                #endif
                float roomAmb=.28+.08*topBevel;
                paintI=(roomAmb*bevelShade*lipShadow*kickShadow*woodTex)*ambTint*gI;
                paintI+=practicalI*1.15*bevelShade*kickShadow*woodTex+snowI*.38*bevelShade;
                paintI+=vec3(.24,.15,.085)*line*(.45+pocket*.80+fireI*.70)*gI*glossMask;
                lacquerSpec+=vec3(.78,.48,.22)*(sharpLamp*.88+broadLamp*.28+satinI*.35)*uLamp*glossMask;
                lacquerSpec+=vec3(.65,.28,.085)*fireRef*glossMask;
                lacquerSpec+=r3RoomLobes(posI,refW,.20)*(.045+.16*rimI)*glossMask*(.45+.55*gI);
              }
              float sheenI=pow(max(dot(reflect(-eyeI,woodN),normalize(vec3(4.95,1.95,-1.9)-posI)),0.),24.);
              lacquerSpec+=(vec3(.065,.052,.038)*rimI*(.40+.60*gI)+vec3(.042,.056,.082)*sheenI*sideI)*glossMask;
              outgoingLight=coatI*paintI+lacquerSpec*bevelShade;
            `}
          }` : ""}
          if(uCine>.5){
          vec3 loc=r3W;
          vec3 nw=normalize(r3Nw);
          vec3 eye=normalize(cameraPosition-loc);
          vec3 refl=reflect(-eye,nw);
          float glancing=pow(1.-clamp(dot(eye,nw),0.,1.),3.);
          float amb=.21+.79*uDim;
          if(uZone==2.){
            outgoingLight*=vec3(1.,.85,.74);
          }
          if(uZone==4.){
            float crown=smoothstep(.54,.94,loc.y);
            outgoingLight*=vec3(.84,.74,.72)*(.76+.3*crown);
            outgoingLight+=vec3(.153,.052,.037)*(glancing*.66+crown*.14)*amb;
          }
          if(gasType>=0.){
            float gold=(gasType==1.||gasType==4.)?1.:0.;
            vec3 baseGas=mix(vec3(.28,.005,.010),vec3(.42,.15,.029),gold);
            vec3 key=normalize(vec3(-1.82,1.23,-4.3)-loc);
            vec3 strip=normalize(vec3(4.94,1.68,-1.56)-loc);
            float side=max(0.,dot(nw,key));
            float wrap=.075+.48*pow(side,3.)+.25*pow(max(0.,dot(nw,strip)),2.)+.12*glancing;
            vec3 glass=r3WindowLobe(loc,refl,.083);
            vec3 dots=r3LampLobe(loc,refl,.25)+r3TreeLobe(loc,refl,.12)*.44;
            float hot=pow(max(0.,dot(refl,key)),74.);
            float spec2=pow(max(0.,dot(refl,normalize(vec3(-1.9,.55,3.1)-loc))),48.);
            outgoingLight=outgoingLight*.58+baseGas*wrap*amb+glass*.25+dots*1.65
              +vec3(1.,.63,.32)*(hot*1.34*uLamp+spec2*.93*uFire)
              +vec3(.076,.038,.019)*glancing*amb;
          }
          ${label === "room:梁" ? `
            float shine=pow(max(dot(refl,normalize(vec3(4.85,1.55,-1.6)-loc)),0.),15.);
            outgoingLight*=vec3(1.12,.99,.92);
            outgoingLight+=(r3RoomLobes(loc,refl,.46)*.17+vec3(.045,.025,.013)*glancing)*amb;
            outgoingLight+=vec3(.021,.045,.106)*shine;` : ""}
          }
          ${STYLE.on && label === "room:梁" ? `
          {vec3 nI=normalize(r3Nw),pI=r3W;float sdI=step(.6,abs(nI.x));vec2 gvI=mix(pI.zx,vec2(pI.z,pI.y+pI.x),sdI);float grI=dot(texture2D(grain,gvI*.8).rgb,vec3(.4,.45,.15)),fiI=dot(texture2D(grain,gvI*vec2(.9,2.6)+.37).rgb,vec3(.4,.45,.15));
           float woodI=clamp(pow(grI/.66,1.7)*pow(fiI/.66,1.3),.18,1.8);
           float bayI=abs(mod(pI.x+3.70+.8,1.6)-.8)-.12;                       
           float topI=smoothstep(3.585,3.597,pI.y),downI=max(-nI.y,0.);
           float aoI=mix(1.,.42+.58*smoothstep(0.,.42,bayI),topI)*mix(mix(.50,1.,smoothstep(3.60,3.36,pI.y)),1.,max(topI,downI));
           aoI*=.55+.45*smoothstep(0.,.55,3.60-pI.z);
           vec3 hI=pI-vec3(-1.9,2.3,2.2),tI=pI-vec3(.85,2.6,2.55);
           vec3 warmI=vec3(1.,.66,.40)*1.25*exp(-.16*dot(hI,hI))*(.85+.15*min(uFire,1.6))+vec3(1.,.70,.42)*.62*exp(-.42*dot(tI,tI))+vec3(.62,.46,.36)*(.20+.50*uDim)*(1.-.35*smoothstep(1.,5.,pI.x));
           outgoingLight=mix(vec3(.112,.0380,.0116),vec3(.082,.0260,.0076),topI)*woodI*aoI*warmI*(.30+.70*uDim)+vec3(.004,.006,.012)*smoothstep(1.5,5.,pI.x);}` : ""}
          ${STYLE.on && label !== "room:梁" && !/^sofa:/.test(label) ? `
          {float hearthI=exp(-.42*length((r3W-vec3(-1.9,${label === "fireplace:砖" ? "2.3" : "1.5"},2.7))*vec3(1.,${label === "fireplace:砖" ? ".5" : ".75"},1.)));
           outgoingLight*=mix(vec3(1.),vec3(1.05,1.,.90),uDim)+${isPaper ? "vec3(.80,.68,.46)" : "vec3(1.15,.80,.50)"}*hearthI*min(uFire,1.6)*${label === "fireplace:砖" ? "1.35" : ".62"};}` : ""}
          ${STYLE.on && /^sofa:草莓绒/.test(label) ? `
          {vec3 nS=normalize(r3Nw),vS=normalize(cameraPosition-r3W);float dS=.28+.72*uDim;
           float lumS=clamp(pow(max(dot(outgoingLight,vec3(.42,.42,.16)),.0)/(.105*dS),.80),.24,2.1);
           float fireS=.5+.5*dot(nS,normalize(vec3(-1.9,.7,2.9)-r3W)),napS=pow(1.-clamp(abs(dot(nS,vS)),0.,1.),2.6);
           vec3 litS=vec3(1.,.93,.85)*(.60+.62*max(nS.y,0.))+vec3(.42,.32,.20)*fireS*min(uFire,1.6)*.5;
           outgoingLight=(vec3(.166,.064,.050)*litS*lumS+vec3(.062,.036,.030)*napS*(.45+.55*lumS))*dS;vec3 hS=r3W-vec3(-2.42,.70,-.69);outgoingLight*=1.-.62*exp(-dot(hS*hS,vec3(16.,14.,34.)));}` : ""}
          ${STYLE.on && label === "sofa:毛线毯" ? `
          {vec3 nB=normalize(r3Nw);float dB=.28+.72*uDim,sB=dot(textureLod(map,vMapUv,4.5).rgb,vec3(.4,.4,.2));
           float knB=dot(projectTex(r3W*3.4,nB),vec3(.4,.4,.2)),fB=max(dot(nB,normalize(vec3(-1.9,.6,2.9)-r3W)),0.);
           vec3 litB=vec3(1.,.94,.86)*(.42+.34*max(nB.y,0.)+.16*max(nB.x,0.))+vec3(.50,.36,.21)*fB*min(uFire,1.6);
           outgoingLight=vec3(.178,.082,.042)*litB*clamp(1.+.7*(knB-.78),.8,1.15)*(.80+.20*smoothstep(.02,.16,sB))*1.15*dB;}` : ""}
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          if(peak>.76&&uCine<.5)outgoingLight*=(.76+.24*(1.-exp(-4.17*(peak-.76))))/peak;
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => ["r3", STYLE.on ? "软装" + ["room:梁", "fireplace:砖", "room:乳白磨砂玻璃", "sofa:毛线毯"].indexOf(label) + /^sofa:/.test(label) + /^sofa:草莓绒/.test(label) : "", isPaper, isPaint, key, /乳白磨砂玻璃|灯罩/.test(label), spec, !!dropContact, !!ground, !!r2, !!lit].join("-");
    return m;
  }
  function canopy(source) {
    const m = source.clone();
    m.uniforms = { ...source.uniforms, ...shared, ...own("bed:床幔", 0.28) };
    m.defines = { ...source.defines, ...defines() };
    m.fragmentShader = UNIFORMS + LIGHTS + source.fragmentShader.replace("gl_FragColor=vec4(rgb*level,typeId<1.5?.84+.14*pleat:1.);", "gl_FragColor=vec4(r3Moon(rgb*level,at,n),typeId<1.5?.84+.14*pleat:1.);");
    return m;
  }
  function glass() {
    return new T.ShaderMaterial({
      name: "r3 窗玻璃",
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      uniforms: { ...shared, uPane: params.pane },
      defines: defines(),
      vertexShader: "varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",
      fragmentShader: "varying vec3 w;uniform float uPane;" + UNIFORMS + LIGHTS + `
        void main(){
          vec3 v=normalize(cameraPosition-w);if(v.x>0.||abs(w.z+1.95)<1.275*uPaneOpen)discard;         
          float f=.10+.90*pow(1.-clamp(-v.x,0.,1.),5.);
          vec3 r=reflect(-v,vec3(-1.,0.,0.)),room=vec3(.045,.026,.012)*(.25+.75*uDim);
          float edgeZ=max(0.,min(w.z+4.6,.70-w.z));
          float edgeY=max(0.,min(w.y,3.6-w.y));
          float perimeter=exp(-min(edgeZ,edgeY)*28.)*.20;
          gl_FragColor=vec4(vec3(.032,.048,.075)*perimeter+(room+r3RoomLobes(w,r,.026)*1.35)*f*uPane,1.);
          #include <colorspace_fragment>
        }`
    });
  }
  function release() {
    for (const { mesh, plain, lit } of swaps) if (mesh.material === lit) mesh.material = plain;
    new Set(swaps.map((s) => s.lit)).forEach((m) => m.dispose());
    swaps = [];
  }
  function classify(mesh, label) {
    if (typeof label === "function") return label(mesh) || "";
    const m = mesh.material;
    return m.userData.label || (/^[a-z]+:/.test(m.name) ? m.name : "") || label || "";
  }
  const clear = (m) => m.transmission > 0 || m.transparent && m.opacity < 1;
  const labelOf = (o) => adopted.find((a) => a.mesh === o)?.label ?? o.material?.userData?.label;
  function build() {
    const made = /* @__PURE__ */ new Map(), add = (mesh, make) => {
      const plain = mesh.material;
      if (!made.has(plain)) made.set(plain, make(plain));
      swaps.push({ mesh, plain, lit: made.get(plain) });
    };
    ctx.scene.traverse((o) => {
      if (!o.isMesh || adopted.some((a) => a.mesh === o)) return;
      const m = o.material;
      if (m.userData?.bakedTint) add(o, baked);
      else if (state.preset === "moon" && m.isShaderMaterial && m.uniforms?.level && m.name === "R1 ivory cotton and velvet") add(o, canopy);
    });
    add(ctx.pane, glass);
    for (const a of adopted) add(a.mesh, (p) => adoptPBR(p, { ...a.options, shared, own: own(a.label, 0.27), defines: defines() }));
  }
  function apply() {
    if (!ctx) return;
    release();
    if (state.fx) {
      if (!maps) prepare();
      build();
      for (const { mesh, lit } of swaps) mesh.material = lit;
    }
    const q = QUALITY[state.quality];
    api.pixelLimit = state.fx && q.pixelLimit || Infinity;
    ctx.bloom.enabled = !state.fx || q.bloomScale > 0;
    shared.uContact.value = params.contact.value;
    ctx.fit();
  }
  function prepare() {
    const { scene, named, renderer, door } = ctx;
    scene.updateMatrixWorld(true);
    const at = (o) => o.getWorldPosition(new T.Vector3()), every = (test) => Object.entries(named).filter(([k]) => test.test(k)).map(([, o]) => o);
    shared.uLamps.value = every(/^(sc_.*|lily.*|t_lily)_bulb$/).map(at).slice(0, 8);
    if (!shared.uLamps.value.length) shared.uLamps.value = [new T.Vector3(0, -50, 0)];
    const bulbs = every(/^bulb\d/).map(at);
    scene.traverse((o) => {
      if (o.isMesh && /^tree:.*球$/.test(o.material.userData?.label || "")) nearestBulbs(o, bulbs);
    });
    const movers = every(/^(gift[123]|bun_[ab]_g|win_bunny_g|crab|deco_gift.*)$/);
    if (door.pivot) movers.push(door.pivot);
    maps = roomMaps(renderer, scene, movers, labelOf);
    shared.uContactMap.value = maps.contact;
    shared.uContactMatrix.value = maps.contactMatrix;
    shared.uFireMap.value = maps.fire;
    shared.uFireMatrix.value = maps.fireMatrix;
  }
  async function floor(name = state.floor, bake = state.floorBake) {
    state.floor = name === "r2" ? "r2" : "deck";
    state.floorBake = !!bake;
    if (bake && !floorLight) {
      floorLight = await new T.TextureLoader().loadAsync(asset("bake_floor.jpg"));
      floorLight.flipY = false;
      floorLight.colorSpace = T.SRGBColorSpace;
      floorLight.anisotropy = 6;
    }
    if (state.floor === "r2" && !boards) {
      const load = new T.TextureLoader(), [grain, relief, rough] = await Promise.all(["albedo", "normal", "rough"].map((n) => load.loadAsync(asset(`floor_${n}.png`))));
      for (const t of [grain, relief, rough]) {
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = 6;
      }
      boards = { grain, relief, rough };
    }
    apply();
  }
  const preset = (name) => {
    if (!PRESETS[name]) return;
    state.preset = name;
    for (const [k, v] of Object.entries(PRESETS[name])) if (params[k].value.isVector3) params[k].value.fromArray(v);
    else params[k].value = v;
    apply();
  };
  const api = {
    state,
    params,
    pixelLimit: Infinity,
    get info() {
      return { 材质: swaps.length, ...maps?.counts };
    },
    
    attach(c) {
      ctx = c;
      preset(state.preset);
      c.renderer.domElement.addEventListener("webglcontextrestored", () => setTimeout(() => api.rescan()));
      if (state.floor === "r2" || state.floorBake) floor().catch((e) => console.warn("对照地板没载入", e));
    },
    setFx(on) {
      state.fx = !!on;
      apply();
    },
    setPreset: preset,
    setFloor: floor,
    setQuality(q) {
      if (QUALITY[q]) {
        state.quality = q;
        apply();
      }
    },
    setContact(on) {
      state.contact = !!on;
      apply();
    },
    
    setBaked(zones) {
      state.baked = new Set(zones);
      apply();
    },
    set(key, v) {
      if (key === "wallTone") {
        shared.uWallTone.value = v;
        return true;
      }
      if (!params[key] || !Number.isFinite(v)) return false;
      params[key].value = v;
      if (key === "contact") shared.uContact.value = v;
      return true;
    },
    
    
    adopt(root, options = {}) {
      if (ctx && state.fx && maps) {
        const list2 = [];
        root.traverse((o) => {
          if (o.isMesh && o.material.isMeshStandardMaterial && !clear(o.material) && !swaps.some((s) => s.mesh === o)) list2.push({ mesh: o, options, label: classify(o, options.label) });
        });
        adopted.push(...list2);
        const made = /* @__PURE__ */ new Map();
        for (const a of list2) {
          const plain = a.mesh.material;
          if (!made.has(plain)) made.set(plain, adoptPBR(plain, { ...a.options, shared, own: own(a.label, 0.27), defines: defines() }));
          a.mesh.material = made.get(plain);
          swaps.push({ mesh: a.mesh, plain, lit: a.mesh.material });
        }
        if (!holding) {
          const m = api.remap();
          m.use(1);
          m.done();
        }
        return () => {
          const n = adopted.length;
          adopted = adopted.filter((a) => !list2.includes(a));
          if (adopted.length !== n) api.rescan();
        };
      }
      release();
      const list = [];
      root.traverse((o) => {
        if (o.isMesh && o.material.isMeshStandardMaterial && !clear(o.material)) list.push({ mesh: o, options, label: classify(o, options.label) });
      });
      const bare = list.filter((a) => !a.label).length;
      if (bare) console.warn(`光影接入：${bare} 件没有分类，不参与挡火`);
      adopted = adopted.filter((a) => !list.some((b) => b.mesh === a.mesh));
      adopted.push(...list);
      api.rescan();
      return () => {
        const n = adopted.length;
        adopted = adopted.filter((a) => !list.includes(a));
        if (adopted.length !== n) api.rescan();
      };
    },
    
    rescan() {
      maps?.dispose();
      maps = null;
      apply();
    },
    hold(on) {
      holding = on;
    },
    
    remap() {
      if (!maps || !state.fx) return null;
      const keys = ["uContactMap", "uContactMatrix", "uFireMap", "uFireMatrix"], pack = () => keys.map((k) => shared[k].value), was = pack(), old = maps;
      prepare();
      const mine = maps, now = pack();
      return { use(i) {
        if (maps === mine) keys.forEach((k, n) => shared[k].value = (i ? now : was)[n]);
      }, done() {
        this.use(1);
        old.dispose();
      } };
    },
    resized() {
      const s = QUALITY[state.quality].bloomScale;
      if (ctx && state.fx && s) ctx.bloom.setSize(Math.ceil(innerWidth * s), Math.ceil(innerHeight * s));
    },
    update(dt, t, off) {
      if (!ctx) return;
      dim = T.MathUtils.damp(dim, off ? 0 : 1, globalThis.__dimRate || 3.2, dt);
      if (!state.fx) return;
      shared.uDim.value = dim;
      const k = params.flicker.value;
      shared.uFire.value = params.fire.value * (1 + (Math.sin(t * 9) * 0.038 + Math.sin(t * 23) * 0.025) / 0.34 * k);
      shared.uFireShift.value.set(Math.sin(t * 3.1) * 0.05 + Math.sin(t * 7.3) * 0.03, Math.sin(t * 4.3) * 0.04, 0).multiplyScalar(k);
      shared.uLamp.value = params.lamps.value * dim;
      const { door, anim } = ctx, now = anim.moving.size > 0 || !!door.pivot && Math.abs(door.a - (door.open ? 1.75 : 0)) > 1e-3;
      if (now || stirring) maps.refresh();
      stirring = now;
    }
  };
  return api;
}

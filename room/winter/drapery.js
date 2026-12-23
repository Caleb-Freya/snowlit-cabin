import { night } from "../light/night.js?v=pub1224d";
import * as T from "three";
export function separateOldTrim(mesh) {
  const satin = mesh.material.name === "bed:Blush pink satin";
  const g = mesh.geometry, pos = g.attributes.position, idx = g.index.array, kept = [];
  for (let i = 0; i < idx.length; i += 3) {
    const j = idx[i];
    const legacy = satin ? Math.abs(pos.getX(j) - 3.35) > 0.81 : pos.getY(j) > 1.79 && pos.getY(j) < 2.164;
    if (!legacy) kept.push(idx[i], idx[i + 1], idx[i + 2]);
  }
  g.setIndex(kept);
}
export function hangCanopy(newModel, room, linen) {
  const level = { value: 1 };
  const fabric = new T.ShaderMaterial({
    name: "R1 ivory cotton and velvet",
    transparent: true,
    forceSinglePass: true,
    side: T.DoubleSide,
    uniforms: { level, uNight: night, linen: { value: linen } },
    vertexShader: `
      attribute float part;
      varying float typeId;
      varying vec3 at,axis;
      varying vec2 tex;
      void main(){
        typeId=part;
        at=(modelMatrix*vec4(position,1.)).xyz;
        tex=vec2(uv.x,1.-uv.y);
        axis=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(at,1.);
      }`,
    fragmentShader: `
      varying float typeId;
      varying vec3 at,axis;
      varying vec2 tex;
      uniform float level,uNight;
      uniform sampler2D linen;
      float line(float x, float center, float width){
        float aa=max(.0001,fwidth(x)*.6);
        return (1.-smoothstep(max(0.,width-aa),width+aa,abs(x-center)))*min(1.,width/aa);
      }
      void main(){
        vec3 n=normalize(axis);
        if(!gl_FrontFacing)n=-n;
        vec3 v=normalize(cameraPosition-at);
        vec3 warm=normalize(vec3(-.7,.32,.5));
        vec3 moon=normalize(vec3(.76,.22,-.45));
        float grazing=pow(1.-clamp(dot(n,v),0.,1.),3.);
        float diffuse=.52+.18*dot(n,warm)+.12*abs(dot(n,warm))+.06*dot(n,moon);
        float ambient=.78+.22*smoothstep(.15,1.58,at.y);
        float along=abs(at.x-3.35)/1.17-abs(at.z-2.3)/1.27;
        float pleat=abs(mix(n.z,n.x,smoothstep(-.025,.025,along)));
        bool top=typeId>.5&&typeId<1.5;
        if(!top)pleat=abs(n.x);
        float u=abs(at.y-1.2);
        float waist=exp(-u*u/.006);
        float tint=smoothstep(2.5,4.6,at.x);
        vec2 yarn=tex*vec2(1750.,2040.);
        vec2 weave=sin(yarn)*clamp(1.-fwidth(yarn)*.24,0.,1.);
        vec3 rgb=vec3(.845,.742,.621);
        float lum=.075+.425*pow(pleat,2.)+.39*diffuse;
        lum*=.86+.14*(1.-smoothstep(1.4,3.4,at.z));
        lum*=.8+.2*abs(dot(n,v));
        lum*=ambient*(1.-.32*waist);
        if(!top)lum*=1.-.32*smoothstep(1.85,2.073,at.y);
        else lum*=1.-.14*smoothstep(2.12,2.18,at.y);
        float seam=top?tex.y:at.y-.06;
        float hem=line(seam,.013,.0015)+.48*line(seam,.009,.0008);
        float header=exp(-pow(abs(2.167-at.y)/.009,2.));
        float shadow=mix(.81,.56,smoothstep(1.48,3.62,at.z));
        float lamp=exp(-2.7*dot(at-vec3(2.,.94,3.18),at-vec3(2.,.94,3.18)));
        float bounce=exp(-1.15*dot(at-vec3(2.,1.5,1.26),at-vec3(2.,1.5,1.26)));
        rgb*=lum*(1.+.032*(weave.x+weave.y))*shadow*vec3(1.0,.91,.85);
        rgb+=lum*(lamp*vec3(.49,.23,.08)+bounce*vec3(.162,.113,.065));
        float fiber=texture2D(linen,tex*vec2(1.9,1.85)).g;
        rgb*=clamp(1.+(fiber-.67)*2.6,.64,1.35);
        rgb*=1.-.18*header;
        rgb*=.93+.07*sin(at.y*5.3+at.z*.8);
        if(top){
          float seamShade=line(seam,.017,.002);
          float stitch=.48+.52*cos(1090.*tex.x)*clamp(1.-fwidth(tex.x)*130.,0.,1.);
          rgb*=1.-.39*seamShade*stitch;
        }
        rgb*=1.-.36*hem+.12*line(seam,.004,.003);
        rgb+=vec3(.024,.023,.022)*grazing*(1.-waist);
        rgb+=vec3(.012,.033,.077)*tint*(.48+.43*dot(n,moon));
        float win=smoothstep(2.06,4.46,at.x)*(1.-.76*smoothstep(1.08,3.42,at.z));
        float incidence=max(0.,dot(n,normalize(vec3(.65,.26,-.83))));
        float snow=win*(.54+.46*incidence);
        vec3 shaded=rgb*vec3(.86,.80,.78);
        shaded=mix(shaded,rgb*vec3(.45,.92,1.66)+vec3(.035,.086,.18)*(.36+.64*pleat),snow);
        shaded+=vec3(.11,.044,.012)*bounce*pleat;
        rgb=mix(rgb,shaded,uNight);
        if(typeId>1.5){
          float rim=pow(1.-clamp(dot(n,v),0.,1.),1.55);
          float l=clamp(.49+.38*dot(n,normalize(vec3(-.5,.8,-.32))),.08,1.);
          float occ=tex.x>.44?tex.x:.65;
          float profile=abs(dot(n,normalize(vec3(-.72,.54,-.27))));
          float shine=pow(profile,6.);
          float edge=line(min(tex.y,1.-tex.y),.033,.017);
          rgb=(vec3(.021,.0006,.002)+vec3(.145,.004,.011)*l*l+vec3(.13,.014,.021)*shine
              +vec3(.28,.046,.042)*rim+vec3(.058,.014,.009)*edge)*occ;
          rgb*=.95+.05*sin(tex.y*107.);
          rgb*=.88+.12*abs(n.y);
        }
        gl_FragColor=vec4(rgb*(level+uNight*(1.-level)*snow*.53*(typeId<1.5?1.:0.)),typeId<1.5?.84+.14*pleat:1.);
        #include <colorspace_fragment>
      }`
  });
  newModel.traverse((o) => {
    if (!o.isMesh) return;
    const code = { CreamDrop: 0, CreamTop: 1, SilkTie: 2 }[o.material.name];
    if (code === void 0) throw new Error("Unknown drapery material " + o.material.name);
    o.geometry.setAttribute("part", new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count).fill(code), 1));
    o.material = fabric;
  });
  room.add(newModel);
  return level;
}

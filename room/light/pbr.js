import { UNIFORMS, LIGHTS } from "./glsl.js?v=pub1224d";
const DARK = [["#include <lights_fragment_begin>", `vec3 geometryPosition=-vViewPosition,geometryNormal=normal,geometryViewDir=normalize(vViewPosition),geometryClearcoatNormal=normal;
  #ifdef USE_CLEARCOAT
    geometryClearcoatNormal=clearcoatNormal;
  #endif`], ["#include <lights_fragment_maps>", ""], ["#include <lights_fragment_end>", ""]];
export function adoptPBR(source, { shared, own, defines, bake = "auto", gloss = 1, tint = [1, 1, 1] }) {
  const mode = bake === "auto" ? source.lightMap ? "light" : source.emissiveMap ? "color" : "none" : bake;
  const m = source.clone();
  m.envMapIntensity = 0;
  m.defines = { ...m.defines, ...defines, ["BAKE_" + mode.toUpperCase()]: 1 };
  const previous = source.onBeforeCompile, key = source.customProgramCacheKey();
  m.onBeforeCompile = (s, renderer) => {
    previous.call(source, s, renderer);
    Object.assign(s.uniforms, shared, own, { uGloss: { value: gloss }, uTint: { value: tint } });
    s.vertexShader = "varying vec3 r3W;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\nr3W=(modelMatrix*vec4(transformed,1.)).xyz;");
    for (const [from, to] of DARK) s.fragmentShader = s.fragmentShader.replace(from, to);
    s.fragmentShader = "varying vec3 r3W;uniform float uGloss;uniform vec3 uTint;\n" + UNIFORMS + LIGHTS + s.fragmentShader.replace("#include <opaque_fragment>", `
      {
        vec3 N=normalize((vec4(normal,0.)*viewMatrix).xyz),V=normalize(cameraPosition-r3W),R=reflect(-V,N);
        float a=clamp(roughnessFactor,.08,1.),nv=clamp(dot(N,V),0.,1.);
        #if defined(BAKE_LIGHT) && defined(USE_LIGHTMAP)
          vec3 c=diffuseColor.rgb*texture2D(lightMap,vLightMapUv).rgb*lightMapIntensity;
        #elif defined(BAKE_COLOR)
          vec3 c=totalEmissiveRadiance;
        #else
          vec3 toFire=normalize(R3FIRE-r3W),toTree=normalize(vec3(.85,1.5,2.55)-r3W);
          vec3 c=diffuseColor.rgb*(vec3(.40,.25,.13)*(.6+.4*N.y)+vec3(1.5,.62,.18)*uFire*r3Near(r3W)*max(0.,.25+.75*dot(N,toFire))+vec3(.5,.3,.14)*max(0.,.3+.7*dot(N,toTree))/(1.+.35*dot(r3W-vec3(.85,1.5,2.55),r3W-vec3(.85,1.5,2.55))));
          c*=1.-.75*metalnessFactor;
        #endif
        c*=uTint;
        
        float most=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
        vec3 own=most>.02?diffuseColor.rgb:.78*c/max(max(c.r,max(c.g,c.b)),1e-3);
        vec3 F0=mix(vec3(.04),own,metalnessFactor),F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-.75*a);
        c*=mix(uKeep,1.,uDim)*r3Keep(r3W,N);
        outgoingLight=r3Moon(r3Add(c,r3RoomLobes(r3W,R,a)*F*uGloss),r3W,N);
      }
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => "r3pbr-" + mode + key;
  return m;
}

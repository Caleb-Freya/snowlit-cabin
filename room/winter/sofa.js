const FROM = [-1.9, -0.57];
const PLANS = {
  A: { at: [-1.9, -0.57], yaw: 0, rug: -0.36, side: [0.11, -0.1], basket: [1.37, -0.1] },
  B: { at: [-1.9, -0.57], yaw: 0.096, rug: -0.36, side: [0.11, -0.1], basket: [1.37, -0.1] },
  C: { at: [-1.8, -0.78], yaw: 0.28, rug: 0, side: [0, 0], basket: null },
  O: { at: FROM, yaw: 0, rug: 0, side: [0, 0], basket: null }
};
const key = "A", p = PLANS[key], C = Math.cos(p.yaw), S = Math.sin(p.yaw);
const world = (x, z) => [p.at[0] + x * C + z * S, p.at[1] - x * S + z * C];
const reach = (w, d) => [w * C + d * Math.abs(S), w * Math.abs(S) + d * C];
export const SOFA = { key, from: FROM, ...p, world, reach, basketAt: p.basket ? world(...p.basket) : [-0.44, -1.12] };
const f = (v) => v.toFixed(4);
export const bareFloor = p.rug ? `{float hz=2.36+(2.36-P.z)*.35;vec3 near=texture2D(map,vMapUv+vec2((hz-P.z)*-.012293,0.)).rgb*diffuse*(level/max(diffuse.r,.001));
 float strip=smoothstep(1.62,1.72,P.z)*(1.-smoothstep(2.18,2.36,P.z))*smoothstep(-3.62,-3.42,P.x)*(1.-smoothstep(-.42,-.2,P.x));C=mix(C,near*mix(.6,1.,smoothstep(1.7,2.36,P.z)),strip);}` : "";
export const sofaShade = (P, k) => `{vec2 so=${P}-vec2(${f(p.at[0])},${f(p.at[1])});so=vec2(${f(C)}*so.x-${f(S)}*so.y,${f(S)}*so.x+${f(C)}*so.y)-vec2(0.,.02);vec2 gap=max(vec2(0.),abs(so)-vec2(.92,.38));C*=1.-${k}*exp(-dot(gap,gap)*30.);}`;

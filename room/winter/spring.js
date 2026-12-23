import * as T from "three";
export function painting() {
  const img = new T.Texture();
  img.userData.load = () => new T.ImageLoader().loadAsync(new URL("./cot-1873.jpg", import.meta.url).href);
  img.colorSpace = T.SRGBColorSpace;
  img.anisotropy = 4;
  const canvas = document.createElement("canvas");
  canvas.width = 726;
  canvas.height = 1200;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 363, 600);
  ctx.fillStyle = "white";
  ctx.shadowColor = "white";
  ctx.shadowBlur = 23;
  const silhouette = new Path2D("M79 8 L88 8 L101 109 Q111 119 100 139 L104 191 L112 188 Q126 126 181 165 L183 187 Q204 185 212 199 L248 159 L254 141 L282 8 L291 8 L274 141 L278 156 L270 163 L265 231 L275 264 L269 291 Q296 306 295 347 Q312 386 287 424 L292 458 L268 473 L265 515 L247 513 L244 545 L183 533 L193 476 L211 451 L185 447 L171 413 L151 378 L93 388 L89 357 L101 353 L98 312 L85 309 L72 274 L49 253 L61 215 L48 191 L82 133 L85 109 Z");
  ctx.fill(silhouette);
  ctx.fill(silhouette);
  const mask = new T.CanvasTexture(canvas);
  return { img, mask };
}
export const motion = (
  /* glsl */
  `
 // Work in physical canvas aspect, with a fixed suspension point above the frame.
 vec2 uv=mix(vec2(.032,.021),vec2(.965,.979),v);
 float phase=6.2831853*time/14.;
 float theta=.013*sin(phase);
 vec2 r=(uv-vec2(.5,1.035))*vec2(.592,1.);
 vec2 arc=(mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*r-r)/vec2(.592,1.);
 float weight=texture2D(swing,uv+arc*.5).r;
 vec2 q=uv+weight*arc;
 vec2 chest=(q-vec2(.48,.54))*vec2(7.,20.);
 q.y-=.00135*sin(phase*3.)*exp(-dot(chest,chest));
 vec2 veil=(q-vec2(.68,.584))*vec2(13.,32.);
 q.x+=.0032*sin(phase*2.-q.x*19.)*exp(-dot(veil,veil));
 vec2 skirt=(q-vec2(.643,.156))*vec2(8.,16.);
 q.x+=.0038*sin(phase-.8)*exp(-dot(skirt,skirt));
 float breeze=sin(q.y*44.+phase*2.)*sin(q.x*31.-phase);
 q.x+=.0016*breeze*(1.-weight)*smoothstep(.16,.85,q.y);
 vec3 pigment=texture2D(img,q).rgb;
 // Feather a single detail in source coordinates, following the original swing.
 float spot=length((q-vec2(190./363.,1.-276.5/600.))*vec2(363.,600.));
 if(spot<5.2){
   vec3 soft=textureLod(img,q,4.15).rgb;
   pigment=mix(pigment,soft,1.-smoothstep(2.1,5.2,spot));
 }
 float sun=sin(22.*q.x+11.*q.y+.67*sin(phase))*sin(q.y*38.-phase);
 c=pow(pigment,vec3(.81))*vec3(1.31,1.21,1.09)
   *(1.+.115*sun*(1.-weight)+.045*breeze*(1.-weight))
   *(1.07-.13*v.x-.28*dot(v-.5,v-.5));
`
);
export function grove() {
  let next = 0;
  const gaze = new T.Vector3(), dir = new T.Vector3();
  return (camera, sound) => {
    const ctx = sound.ctx;
    if (!ctx || ctx.state !== "running" || !sound.master || ctx.currentTime < next || document.hidden) return;
    dir.set(-1.12, 1.79, -4.51).sub(camera.position);
    const distance = dir.length();
    if (distance > 1.65 || camera.getWorldDirection(gaze).dot(dir.normalize()) < 0.83) return;
    next = ctx.currentTime + 17;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.42), ctx.sampleRate);
    const samples = buf.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      const u = i / samples.length;
      samples[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * u) ** 2 * (0.55 + 0.45 * Math.sin(92 * u + 24 * u * u));
    }
    const rope = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
    rope.buffer = buf;
    filter.type = "bandpass";
    filter.Q.value = 5;
    filter.frequency.setValueAtTime(466, ctx.currentTime + 0.68);
    filter.frequency.linearRampToValueAtTime(302, ctx.currentTime + 1.1);
    gain.gain.value = 0.062 * (1.7 - distance);
    rope.connect(filter).connect(gain).connect(sound.master);
    rope.start(ctx.currentTime + 0.68);
    rope.onended = () => {
      rope.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    for (const [delay, hz] of [[0, 2280], [0.24, 1980]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay;
      o.frequency.setValueAtTime(hz, t);
      o.frequency.exponentialRampToValueAtTime(hz * 1.29, t + 0.055);
      o.frequency.exponentialRampToValueAtTime(hz * 0.88, t + 0.16);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(9e-3 * (1.7 - distance), t + 0.033);
      g.gain.exponentialRampToValueAtTime(1e-5, t + 0.175);
      o.connect(g).connect(sound.master);
      o.start(t);
      o.stop(t + 0.18);
      o.onended = () => {
        o.disconnect();
        g.disconnect();
      };
    }
  };
}

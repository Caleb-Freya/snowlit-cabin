export const UNIFORMS = `
  uniform float uPaneOpen,uMirrorMix;uniform sampler2D uMirror;uniform mat4 uMirrorMatrix;
  uniform float uFire,uTree,uLamp,uWindow,uReach,uDim,uNightFire,uContact,uFireShadow,uFloorRough,uFloorGloss,uMetal,uBulbs,uCool,uKeep,uGrade;
  uniform vec3 uFireColor,uTreeColor,uLampColor,uWindowColor,uFireShift,uCoolTint;
  uniform sampler2D uContactMap,uFireMap;uniform mat4 uContactMatrix,uFireMatrix;
  #if TIER>2
    uniform vec3 uLamps[LAMPS];
  #endif
`;
export const LIGHTS = `
  const vec3 R3FIRE=vec3(-1.9,.46,3.145);
  float r3Spread(float d,float h,float w){           
    vec2 e=tanh(clamp(vec2(d+h,d-h)/w,-8.,8.));return .5*(e.x-e.y);}
  float r3Near(vec3 p){float d=length((p-R3FIRE)/vec3(1.15,1.,1.))/uReach;return 1./(1.+d*d*d);}
  vec3 r3FireLobe(vec3 p,vec3 r,float a){
    if(r.z<.02)return vec3(0.);
    float t=(R3FIRE.z-p.z)/r.z;if(t<0.)return vec3(0.);
    vec2 d=(p+r*t).xy-R3FIRE.xy-uFireShift.xy;
    float w=.05+a*t*.62;                             
    return uFireColor*uFire*r3Spread(d.x,.44,w)*r3Spread(d.y,.30,w*1.9)*r3Near(p);}
  vec3 r3TreeLobe(vec3 p,vec3 r,float a){
    vec2 to=vec2(.85,2.55)-p.xz;float len=max(length(r.xz),1e-3),t=dot(to,r.xz/len);
    if(t<0.)return vec3(0.);
    float w=.06+a*t*.62,side=abs(to.x*r.z-to.y*r.x)/len,y=p.y+r.y*t/len-1.35;
    return uTreeColor*uTree*r3Spread(side,.5,w)*r3Spread(y,.95,w*1.9)/(1.+.22*t*t);}
  vec3 r3WindowLobe(vec3 p,vec3 r,float a){
    if(r.x<.02)return vec3(0.);
    float t=(5.-p.x)/r.x;if(t<0.)return vec3(0.);
    vec2 d=(p+r*t).zy-vec2(-1.95,1.8);float w=.08+a*t*.62;
    return uWindowColor*uWindow*r3Spread(d.x,2.6,w)*r3Spread(d.y,1.7,w*1.6)/(1.+.05*t*t);}
  float r3Dot(vec3 p,vec3 r,float a,vec3 at,float radius){
    vec3 l=at-p;float d=length(l),s=a*a*.9+radius/d;
    return exp((max(0.,dot(r,l/d))-1.)/(s*s*.5+1e-4))/(1.+d*d);}
  vec3 r3LampLobe(vec3 p,vec3 r,float a){
    vec3 s=vec3(0.);
    #if TIER>2
      for(int i=0;i<LAMPS;i++)s+=r3Dot(p,r,a,uLamps[i],.07)*uLampColor*uLamp;
    #endif
    return s;}
  vec3 r3RoomLobes(vec3 p,vec3 r,float a){
    vec3 s=r3FireLobe(p,r,a);
    #if TIER>1
      s+=r3TreeLobe(p,r,a)+r3WindowLobe(p,r,a);
    #endif
    return s+r3LampLobe(p,r,a);}
  vec3 r3Add(vec3 c,vec3 s){                          
    return c+s*(1.-.72*clamp(max(c.r,c.g),0.,1.))/(1.+.45*max(s.r,max(s.g,s.b)));}
  float r3Lit(vec2 uv,float d){return smoothstep(-.02,.10,texture2D(uFireMap,uv).r*12.-d+.06);}
  float r3FireVisible(vec3 p){                        
    #if TIER>1
      vec4 q=uFireMatrix*vec4(p+vec3(0.,.03,0.),1.);if(q.w<=.05)return 1.;
      vec2 uv=q.xy/q.w*.5+.5;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)return 1.;
      #if TIER>2
        vec2 s=vec2(.006,.0084);
        return .25*(r3Lit(uv+vec2(s.x,0.),q.w)+r3Lit(uv-vec2(s.x,0.),q.w)+r3Lit(uv+vec2(0.,s.y),q.w)+r3Lit(uv-vec2(0.,s.y),q.w));
      #else
        return r3Lit(uv,q.w);
      #endif
    #else
      return 1.;
    #endif
  }
  
  
  float r3FireSoft(vec3 p){
    #if TIER>1
      vec4 q=uFireMatrix*vec4(p+vec3(0.,.03,0.),1.);if(q.w<=.05)return .74;
      vec2 uv=q.xy/q.w*.5+.5;float s=0.,k=0.;
      for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.),a=float(i)*2.39996,w=1.-.7*r*r;
        vec2 t=uv+vec2(cos(a),1.5*sin(a))*r*.020;
        s+=w*smoothstep(-.25,.10,texture2D(uFireMap,t).r*12.-q.w+.36);k+=w;}
      return .74*s/k;
    #else
      return .74;
    #endif
  }
  float r3Contact(vec3 p){return uContact*texture2D(uContactMap,(uContactMatrix*vec4(p,1.)).xy*.5+.5).r;}
  
  float r3Keep(vec3 p,vec3 n){
    float faces=clamp(.62+.6*dot(n,normalize(R3FIRE-p)),0.,1.);
    float keep=max(uKeep,mix(uKeep,uNightFire,min(1.,r3Near(p)*1.15)*faces));
    return mix(keep,1.,uDim)/mix(uKeep,1.,uDim);}
  vec3 r3Moon(vec3 c,vec3 p,vec3 n){
    #ifdef MOON
      vec3 t=p-vec3(.85,1.5,2.55);float near=r3Near(p);
      float warm=min(1.,near*near*1.25+.6*exp(-dot(t,t)*.6)*uTree);
      #if TIER>2
        for(int i=0;i<LAMPS;i++){vec3 q=p-uLamps[i]+vec3(0.,.12,0.);warm=min(1.,warm+.8*exp(-dot(q,q)*3.2)*uLamp);}
      #endif
      float k=uCool*uGrade*(1.-warm);
      const vec3 Y=vec3(.2126,.7152,.0722);float l=dot(c,Y);
      vec3 cold=mix(c*vec3(.70,1.02,1.55),l*uCoolTint,.5);cold*=l/max(dot(cold,Y),1e-5);
      c=mix(c,cold*.92,k)*(1.+.5*k*max(0.,dot(n,vec3(.80,.44,-.40))));
    #endif
    return c;}
`;
export const SPEC = {
  floor: `vec3 r3R=reflect(-V,fn);
   float r3A=clamp(uFloorRough+(.55-polished)*.5,.16,.9),r3F=.045+.955*pow(1.-max(dot(fn,V),0.),5.)*(1.-.75*r3A);
   vec3 r3S=r3FireLobe(P,r3R,r3A)*mix(1.,r3FireVisible(P),uFireShadow);
   #if TIER>1
     r3S+=r3TreeLobe(P,r3R,r3A*.8)*.5+r3WindowLobe(P,r3R,r3A)*.47;
   #endif
   r3S+=r3LampLobe(P,r3R,r3A);
   float dist=5.-P.x;
   float aperture=P.z+1.95-dist*.25;
   float mask=(1.-smoothstep(2.26,2.78,abs(aperture)))*exp(-.52*dist);
   C+=mix(1.,.58,uCine)*vec3(.052,.102,.182)*exp(-.38*dist)*mask*(.32+.88*polished);
   C+=mix(1.,.58,uCine)*vec3(.020,.042,.078)*mask*(.34+wood.r);
   #if TIER>2
     vec4 coord=uMirrorMatrix*vec4(P,1.);
     vec2 uv=coord.xy/max(.001,coord.w)+ridge*.045;
     if(uMirrorMix>.0&&coord.w>.0&&all(lessThan(abs(uv-.5),vec2(.5)))){
        vec3 reflected=textureLod(uMirror,uv,mix(1.28+3.5*r3A,.66+2.51*r3A,uCine)).rgb;
        C+=min(reflected,vec3(2.))*(.041+.36*rake)*(.43+polished)*mix(1.,1.08,uCine);
     }
   #endif
   C=r3Add(C,r3S*r3F*uFloorGloss*vec3(1.04,.93,.91)*clamp(.35+1.5*wood.r,.4,1.3));
   if(uCine>.5){
     vec3 view=normalize(cameraPosition-P);
     float r2view=pow(1.-max(view.y,0.),2.);
     vec2 axis=normalize(-view.xz+vec2(.000001));
     vec2 lateral=vec2(-axis.y,axis.x);
     float grainStrength=clamp(.56+2.05*(wood.r-.38)+.83*(polished-.39),.21,1.59);
     float bumpSide=clamp(dot(ridge,vec2(.72,.28)),-.28,.28);
     float boardJitter=(grainSeed-.5)*.032;
     vec3 varnish=vec3(0.);
     for(int i=0;i<5;i++){
       vec3 lumPos=i==0?vec3(8.35,2.10,-.80):i==1?vec3(-1.81,1.32,-4.30):i==2?vec3(.86,1.53,2.54):i==3?vec3(-1.90,.51,3.16):vec3(-3.46,.94,-.51);
       vec2 path=lumPos.xz-P.xz;
       float ahead=dot(path,axis);
       float across=dot(path,lateral)+(boardJitter+bumpSide*.17)*clamp(ahead,0.,6.);
       float dist2=length(path);
       float slope=lumPos.y/(dist2+.002)-view.y/max(length(view.xz),.02);
       float w=.083+.028*dist2;
       float u=across/w;
       float spread=exp(-u*u*.75)+.24*exp(-u*u*.081);
       float heightMask=exp(-abs(slope)*2.7);
       float emission=i==0?.51:i==1?.51*uLamp:i==2?.34*uTree:i==3?.39*uFire:.26*uLamp;
       varnish+=vec3(1.,i==0?.62:.44,i==0?.32:.116)*emission*spread*heightMask*smoothstep(.03,.69,ahead);
     }
     C*=vec3(.89,.86,.81);
     float fresnel=.28+.94*r2view;
     float occl=smoothstep(.003,.055,dot(C,vec3(.5,.33,.17)));
     C+=varnish*fresnel*grainStrength*boardAO*(.12+.88*occl);
     C+=vec3(.024,.010,.003)*(.15+.85*uDim)*grainStrength*boardAO*occl;
   }
`,
  brass: `float spec=0.;
   {vec3 r3R=reflect(-V,N);float nv=1.-clamp(abs(dot(N,V)),0.,1.);
   vec3 r3S=r3FireLobe(W,r3R,.27)+r3LampLobe(W,r3R,.27);
   #if TIER>1
     r3S+=r3TreeLobe(W,r3R,.27)+r3WindowLobe(W,r3R,.27)*.45;      
   #endif
   C=r3Add(C,r3S*(vec3(.62,.40,.17)+.3*pow(nv,5.))*uMetal);}`,
  
  bulbs: `float strip=0.,lamp=0.;
   {vec3 r3R=reflect(-V,N);float nv=1.-clamp(abs(dot(N,V)),0.,1.);
   float r3B=r3Dot(P,r3R,BALL_ROUGH,r3BulbA,.013)+r3Dot(P,r3R,BALL_ROUGH,r3BulbB,.013)+r3Dot(P,r3R,BALL_ROUGH,r3BulbC,.013);
   vec3 r3S=r3B*vec3(34.,21.,9.5)*uBulbs*uTree;
   #if TIER>1
     r3S+=r3FireLobe(P,r3R,BALL_ROUGH)+r3WindowLobe(P,r3R,BALL_ROUGH);
   #endif
   C=r3Add(C,r3S*(BALL_F0+.27*pow(nv,5.)));}`
};
SPEC.bulbsBrass = SPEC.bulbs.replace("float strip=0.,lamp=0.;", "float spec=0.;");

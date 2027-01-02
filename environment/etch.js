import * as T from 'three'

// A seamless plate of tapered graphite strokes. Separate plates for the two
// directions let reflected light break up the cross-hatching in dark fabrics.
let atlas
export function pencil(){
 if(atlas)return atlas
 const N=1024,data=new Uint8Array(N*N*4)
 let state=71
 const rnd=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const {sin,abs,max,min}=Math
 for(let i=0;i<data.length;i+=4){
  data[i+2]=255*(.57*rnd()+.43*rnd())
  data[i+3]=255*rnd()
 }
 function stroke(ch,x,y,len,dir,delta,width,strength){
  const bend=(rnd()-.5)*4,a=9*rnd(),b=6*rnd()
  for(let i=0;i<len;i++){
   const u=i/len,pressure=sin(Math.PI*u)**.57
   const cy=y+(dir+delta)*i+bend*u*(1-u)*3+.46*sin(.17*i+a)+.29*sin(.29*i+b)+.34*(rnd()-.5)
   const w=width*(.22+.88*pressure)*(.91+.18*sin(i*.28+b))
   const dark=strength*pressure*(.56+.46*rnd())
   for(let p=Math.floor(cy-w);p<=cy+w+1;p++){
    const j=4*((p&1023)*N+((x+i)&1023))+ch
    const coverage=min(1,max(0,w+.67-abs(p-cy)))
    data[j]=max(data[j],min(255,dark*coverage*255))
   }
  }
 }
 for(let c=0;c<2;c++){
  for(let k=0;k<320;k++){
   const dir=c?-.91:.68,delta=(rnd()-.5)*.34
   const x=rnd()*N|0,y=rnd()*N,len=33+rnd()*88,sep=5+rnd()*5
   for(let j=0;j<7;j++){
    const s=16*rnd()|0
    stroke(c,x+s,y+dir*s+j*sep+.7*rnd(),len*(.54+rnd()*.61),dir,delta+.03*rnd(),.39+.94*rnd(),.48+.52*rnd())
   }
  }
 }
 atlas=new T.DataTexture(data,N,N,T.RGBAFormat)
 atlas.wrapS=atlas.wrapT=T.RepeatWrapping
 atlas.generateMipmaps=true;atlas.minFilter=T.LinearMipmapLinearFilter;atlas.magFilter=T.LinearFilter
 atlas.needsUpdate=true
 return atlas
}

export const washGLSL=`
uniform float seconds;
uniform sampler2D strokes;
float printLuma(vec3 c){return dot(c,vec3(.253,.655,.092));}
// Optical depth of exponential height fog integrated along the camera ray.
// Street-level air catches the firelight. Indoors it is confined to the far wall.
vec3 airLight(vec3 c,vec3 world,vec3 viewDir,float dist){
 vec3 eye=invView[3].xyz;
 float plaza=step(2.7666,seconds)*(1.-step(5.8666,seconds));
 float street=1.-step(2.7666,seconds);
 float core=step(40.2666,seconds)*(1.-step(51.3333,seconds));
 float exterior=clamp(street+plaza+(1.-smoothstep(-2.66,-1.16,eye.z))*smoothstep(19.22,20.33,seconds)*(1.-smoothstep(23.1,23.8,seconds)),0.,1.);
 float night=smoothstep(20.05,21.22,seconds);
 float day=1.-night;
 float height=1.42+street*3.4+plaza*1.83;
 float len=min(125.,dist);
 vec3 endPoint=eye-viewDir*len;
 float y0=max(0.,eye.y)/height,y1=max(0.,endPoint.y)/height;
 float delta=max(.001,abs(y1-y0));
 float density=exp(-min(y0,y1))*(1.-exp(-delta))/delta;
 vec3 q=mix(eye,endPoint,.71);
 vec2 wind=vec2(seconds*.012,seconds*.004);
 float banks=texture2D(wetNoise,q.xz*.033+wind+q.y*.019).r;
 float wisps=texture2D(wetNoise,q.zx*.076-wind*.72+q.y*.026).r;
 float stratum=.51+.64*banks+.33*wisps;
 float nearPlane=mix(2.25,1.33,exterior);
 float d=max(0.,len-nearPlane);
 float strength=mix(.032,.023,exterior)+.035*core;
 float tau=(density*stratum*strength+.0029+.0019*exterior)*d;
 float fog=(1.-exp(-tau))*(.30+.31*exterior+.086*core);
 vec3 mist=mix(vec3(.41,.292,.219),vec3(.112,.196,.308),night);
 mist=mix(mist,vec3(.094,.193,.236),core);
 float sun=pow(max(0.,dot(-viewDir,normalize(vec3(-.73,.42,-.34)))),5.);
 mist+=day*sun*vec3(.34,.213,.082);
 float ember=street*(.19+.81*smoothstep(1.70,2.15,seconds))*exp(-.067*length(q.xz-vec2(-4.,10.)));
 mist+=vec3(1.14,.25,.043)*ember;
 // A low, dusty layer builds up beyond the foreground at the plaza.
 // Preserve the roofline above the ground fog and keep the street readable
 // through the descent. Cool high air grades into the warm smoke at street level.
 float altitude=smoothstep(5.,22.,world.y);
 float fromAbove=smoothstep(8.,31.,eye.y)*street;
 fog*=mix(1.,.78,plaza)*mix(1.,.77,street)*(1.-.48*fromAbove*altitude);
 mist=mix(mist,vec3(.194,.273,.376),fromAbove*(.29+.43*altitude));
 // A warm, soft-edged footprint from the open sash at 317. Project in world
 // space to keep the light attached during the camera move and the eclipse.
 float lounge=(1.-core)*(1.-exterior);
 if(lounge>.001 && world.z>-.98 && world.z<4.18){
  vec2 windowUV=vec2(world.x+1.67,world.y-1.743)+vec2(-.74,.635)*(world.z+1.17);
  vec2 aperture=vec2(1.11,.922)-abs(windowUV);
  float penumbra=.052+.062*(world.z+1.17);
  float beam=smoothstep(-penumbra,penumbra,min(aperture.x,aperture.y));
  float bars=smoothstep(.015,.064+penumbra,abs(abs(windowUV.x)-.386));
  float topRail=smoothstep(.016,.078+penumbra,abs(windowUV.y+.314));
  float sash=beam*(.36+.64*bars*topRail);
  c+=lounge*sash*(c+vec3(.084,.045,.027))*mix(vec3(.029,.067,.143),vec3(.39,.27,.163),day);
 }
 // The downward spill from the bunker lights catches dust near the consoles.
 if(core>.5){
  float halo=exp(-1.68*abs(abs(q.x)-1.21)-1.36*abs(3.06-q.y));
  mist+=vec3(.76,.58,.32)*halo;
 }
 return mix(c,mist,fog)+mist*sun*.044*exterior;
}
float toneAt(vec2 uv){
 float l=max(0.,printLuma(texture2D(image,uv).rgb));
 return sqrt(l/(.48+l));
}
float jumpAt(vec2 uv,float z){
 float dz=abs(1.-z/max(.004,-viewAt(uv).z));
 return smoothstep(.022,.158,dz);
}
vec3 paperFinish(vec3 c,float z){
 vec2 xy=gl_FragCoord.xy;
 vec3 broad=texture2D(wetNoise,xy*.00087).rgb;
 vec3 fine=texture2D(wetNoise,xy*.0052+vec2(.31,.57)).rgb;
 vec2 shift=vec2(fine.r-.49,fine.g-.52)*1.72+vec2(broad.g-.5,broad.r-.5)*1.63;
 vec4 tools=texture2D(strokes,(xy+3.*shift+vec2(28.,71.))/1024.);
 vec4 tooth=texture2D(strokes,xy/1024.);
 // Lay the nib down on a slightly bowed path. Its drift has two long
 // wavelengths, a shorter tremor and the grain of this sheet. No per-frame
 // random numbers. The shadow plate stays registered with each silhouette.
 float closeUp=1.-smoothstep(4.,20.,z);
 vec2 hand=sin(xy.yx*vec2(.057,.043)+1.14*sin(.028*xy));
 hand+=.54*sin(.121*xy.yx+.042*xy+3.42*broad.rg);
 hand+=.23*sin(.291*xy.yx+.073*xy+5.16*fine.gr);
 vec2 drift=(1.24*hand+.89*shift+.19*(tooth.ba-.5))*(.55+.45*closeUp);
 vec2 spot=vUv+px*drift;
 float pressure=clamp(.43+.59*broad.g+.38*fine.r+.16*hand.y+.11*hand.x,.52,1.43);
 float w=(1.22+1.29*closeUp)*pressure+.28;
 vec2 a=vec2(w*px.x,0.),b=vec2(0.,w*px.y);
 float nibDepth=max(.01,-viewAt(spot).z);
 float mid=toneAt(spot);
 vec4 sides=vec4(toneAt(spot-a),toneAt(spot+a),toneAt(spot-b),toneAt(spot+b));
 vec2 slope=vec2(sides.x-sides.y,sides.z-sides.w);
 float grad=length(slope);
 float occl=max(max(jumpAt(spot-a,nibDepth),jumpAt(spot+a,nibDepth)),max(jumpAt(spot-b,nibDepth),jumpAt(spot+b,nibDepth)));
 float faint=abs(mid-dot(sides,vec4(.25)));
 // Smoke and additive blast sprites don't write depth. Fade a hidden edge
 // according to its visible contrast instead of inking through the smoke.
 float streetInk=1.-step(2.7666,seconds);
 occl*=mix(1.,.08+.92*smoothstep(.015,.094,grad+faint),streetInk);
 // Taper fine interior strokes and give the silhouette a true black core.
 float lettering=(1.-smoothstep(.39,.66,z))*smoothstep(13.04,13.74,seconds)*(1.-smoothstep(15.05,15.62,seconds));
 float mass=1.-.37*smoothstep(8.,31.,z);
 float crease=smoothstep(.116,.37,grad+.39*faint);
 float key=max(crease*(.87-.44*lettering),occl)*mass;
 float echo=abs(toneAt(spot+vec2(-3.34,3.1)*px+1.57*shift*px)-mid);
 float y=clamp(printLuma(c),0.,1.);
 // A cool graphite key line has an uneven edge and a pale counterstroke.
 float dry=tooth.b-.5;
 float bias=clamp(.71+.39*broad.g+.29*dry-.18*tools.r,.45,1.);
 float band=(1.-smoothstep(.28,.82,y));
 float hatch=tools.r*band+tools.g*(1.-smoothstep(.13,.48,y))*.78;
 float ivory=tools.g*smoothstep(.32,.85,y);
 vec3 ink=vec3(.061,.049,.119);
 vec3 paper=vec3(1.,.947,.811);
 // Split-print curve after the ACES shoulder, before the key is laid down.
 c=mix(vec3(y),c,1.075);
 c+=vec3(-.018,.01,.046)*(1.-smoothstep(.04,.54,y))+vec3(.032,.005,-.048)*smoothstep(.42,.97,y);
 c=.5+1.045*(c-.5);
 c=clamp(c*.954+vec3(.028,.021,.034),.01,1.);
 float wash=(.052*(fine.r-.5)+.026*(broad.g-.5)+.062*dry+.014*(tooth.a-.5));
 c+=wash*(.63+.37*y);
 c=mix(c,paper,(.145*ivory+.052*tools.g)*(.45+broad.g));
 c=mix(c,ink,clamp(.42*hatch+.089*tools.r,0.,.53));
 // The thin returning stroke occasionally strays outside the loaded nib.
 vec3 carbon=vec3(.008,.006,.012);
 float taper=clamp(.91+.14*bias+.065*dry,.865,1.);
 float fringe=smoothstep(.146,.42,echo)*(.136+.157*fine.r)*mass;
 float mark=key*taper;
 float ghost=abs(toneAt(vUv+px*(drift*.47+vec2(4.1,-3.72)+shift*1.8))-toneAt(vUv+px*(drift*.47+vec2(5.45,-5.07)+shift*1.8)));
 float trace=smoothstep(.12,.368,ghost)*smoothstep(.31,.635,fine.r)*.57*mass;
 c=mix(c,carbon,min(.995,mark+(fringe+trace)*(1.-key)));
 float shine=smoothstep(.056,.31,mid-dot(sides,vec4(.25)));
 c=mix(c,paper,shine*.18*bias*(1.-mark));
 return clamp(c,0.,1.);
}
`

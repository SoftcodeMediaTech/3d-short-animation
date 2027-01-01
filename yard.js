import {atmosphere,coast,habitat,workDeck,deckplate} from './shipwright.js'
import {relief} from './studio/environment.js'
import {T,V,mesh,group as G,box as B,cyl as C,ball as S,ring as O,rod,pi,tau,basic,art,random,stroke,flat,ease,clip,bump,mix} from './king/studio.js'
import {reflections,grain,edgeLight} from './studio/surfaces.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
const occlusionMap=art(256,256,g=>{
 g.fillStyle='#fff';g.fillRect(0,0,256,256)
 for(let i=0;i<4;i++){
   let a=g.createLinearGradient(0,0,0,22)
   a.addColorStop(0,'#0007');a.addColorStop(.24,'#0003');a.addColorStop(1,'#0000')
   g.fillStyle=a;g.fillRect(0,0,256,22);g.translate(256,0);g.rotate(pi/2)
 }
})
occlusionMap.colorSpace=T.NoColorSpace
function finish(col,style='steel',metal=.35,r=.48){
 const wood=style==='wood',stone=style==='stone',rand=random(85)
 const m=art(512,512,(g,w,h)=>{
 g.fillStyle='#ebebeb';g.fillRect(0,0,w,h)
 for(let i=0;i<(wood?850:31000);i++){
  const x=w*rand(),y=h*rand()
  g.fillStyle=i%4?'rgba(50,27,11,'+(wood?.09:.13)*rand()+')':'#fff9'
  if(wood){
    g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+100,y-6,x+125,y+2,x+210,y-3);g.lineTo(x,y+rand()*7);g.fill()
  }else g.fillRect(x,y,stone?rand()*7:rand()*4,stone?rand()*7:1.5)
 }
 for(let i=0;i<53;i++){
  let x=w*rand(),y=h*rand(),d=rand()*45+1
  let k=g.createRadialGradient(x,y,0,x,y,d);k.addColorStop(0,stone?'#27181355':'#86593c19');k.addColorStop(1,'#693f2f00')
  g.fillStyle=k;g.fillRect(x-d,y-d,d*2,d*2)
 }
 if(!stone)for(let y=0;y<512;y+=wood?64:256){
  g.fillStyle='#31241966';g.fillRect(0,y,512,2);g.fillStyle='#fff9';g.fillRect(0,y+3,512,2)
  for(let x of [8,504]){g.fillStyle='#302f3e88';g.beginPath();g.arc(x,y+10,3,0,tau);g.fill()}
 }
 })
 m.wrapS=m.wrapT=T.RepeatWrapping
 return new T.MeshStandardMaterial({color:col,map:m,...relief(wood?"oak":stone?"rock":"steel",wood?2:1,wood?3:1),aoMap:occlusionMap,aoMapIntensity:.76,roughness:r,metalness:metal,bumpMap:m,bumpScale:wood?.16:.07})
}
export const iron=finish(0x3b5569),ivory=finish(0xe6e4ce),marine=finish(0x086078),yellow=finish(0xf4a60e),oxide=finish(0xc84320),wood=finish(0xc7874c,'wood',0,.69),rock=finish(0x738684,'stone',0,.79),floor=deckplate()
export const metal=new T.MeshStandardMaterial({color:0xb1c4ce,metalness:.83,roughness:.24,bumpMap:grain('steel'),bumpScale:.025}),black=0x142134,red=0xb41d1d,hot=basic(0xfffbe6),gold=0xfbaa0c,blue=0x055069
export const rim=(g,m,x,y,z,r,s)=>{let a=O(g,m,x,y,z,r,s);a.rotation.x=0;return a}
export const disk=(g,m,x,y,z,r,h)=>{let a=C(g,m,x,y,z,r,h);a.rotation.x=pi/2;return a}
export const bar=(g,c,a,b,r)=>rod(g,c,V(...a),V(...b),r)
export function label(p,x,y,z,w,h,s,bg='#082534',fg='#f7e6b7'){
 const map=art(640,Math.ceil(640*h/w),(g,u,v)=>{
 g.fillStyle=bg;g.fillRect(0,0,u,v);g.lineWidth=5;g.strokeStyle=fg;g.strokeRect(8,8,u-16,v-16);g.fillStyle=fg;g.font='900 '+Math.floor(v*.68)+'px DejaVu Sans,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,u/2,v*.53,u*.9)})
 return flat(p,basic(0xffffff,{map}),x,y,z,w,h)
}
const oc=art(256,256,g=>{let x=g.createRadialGradient(128,128,0,128,128,128);x.addColorStop(0,'#030817ec');x.addColorStop(.61,'#03081784');x.addColorStop(1,'#03081700');g.fillStyle=x;g.fillRect(0,0,256,256)})
const occ=basic(0xffffff,{map:oc,transparent:true,opacity:.57,depthWrite:false})
export function ao(p,x,y,z,w,h,horiz=false){let a=flat(p,occ,x,y,z,w,h);if(horiz)a.rotation.x=-pi/2;return a}
const aura=art(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#fff');a.addColorStop(.35,'#fff6');a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,128,128)})
export function glow(g,x,y,z,w,h,c=0xffbd5b,a=.42){const o=new T.Sprite(new T.SpriteMaterial({map:aura,color:c,transparent:true,opacity:a,blending:T.AdditiveBlending,depthWrite:false}));g.add(o);o.scale.set(w,h,1);o.position.set(x,y,z);return o}
export function bolts(p,x,y,z,r,n=12){
 for(let j=0;j<n;j++){let a=j*tau/n;let q=C(p,metal,x+r*Math.sin(a),y+r*Math.cos(a),z,.046,.06,.046,6);q.rotation.x=pi/2}
}
export function dial(p,x,y,z,r,text){
 const g=G(p,x,y,z)
 ao(g,0,-.08,-.09,r*3.5,r*3.4)
 disk(g,black,0,0,0,r*1.13,.18)
 rim(g,metal,0,0,.108,r*1.02,r*.087)
 const map=art(512,512,g=>{
 let dialFace=g.createRadialGradient(256,296,11,256,256,256);dialFace.addColorStop(0,'#fffdec');dialFace.addColorStop(.84,'#e4ddbf');dialFace.addColorStop(1,'#847d61')
 g.fillStyle=dialFace;g.fillRect(0,0,512,512);g.translate(256,256)
 for(let j=0;j<3;j++){
   g.beginPath();g.arc(0,0,189,2.321+j*1.59,3.91+j*1.59);g.strokeStyle=['#138473','#d99411','#be2517'][j];g.lineWidth=6;g.stroke()
 }
 g.fillStyle='#3c4b50';g.textAlign='center';g.font='bold 18px DejaVu Sans';g.fillText('SAT  /  02',0,-78)
 g.fillStyle='#293542';g.fillRect(-74,-59,148,34);g.fillStyle='#fff8e9';g.font='bold 22px DejaVu Sans';g.fillText('11.0 bar abs',0,-34,133)
 for(let j=0;j<51;j++){
 g.save();g.rotate(-2.39+j*.0956);g.fillStyle=j>39?'#e52c11':'#182332';g.fillRect(-3,-237,7,j%5?19:43);g.restore()
 }
 g.fillStyle='#0c2132';g.textAlign='center';g.font='bold 24px DejaVu Sans';g.fillText(text,0,92,142)
 g.font='bold 28px DejaVu Sans';for(let i=0;i<6;i++){let a=-2.39+i*.956;g.fillText(''+(i*20),Math.sin(a)*155+(i===5?27:0),-Math.cos(a)*155+(i===5?-14:10))}
 })
 const f=mesh(g,new T.CircleGeometry(r,64),basic(0xffffff,{map}),0,0,.101)
 const needle=G(g,0,0,.132);B(needle,red,0,.383*r,0,.039*r,.831*r,.018);disk(g,black,0,0,.16,.11*r,.052)
 return needle
}
function pane(g,x,y,z,r){
 ao(g,x,y-.1,z,3*r,3*r)
 disk(g,black,x,y,z+.03,r*1.14,.13);rim(g,metal,x,y,z+.12,r,.116)
 const tex=art(256,256,g=>{let a=g.createLinearGradient(0,0,80,245);a.addColorStop(0,'#073d73');a.addColorStop(.64,'#60dffe');a.addColorStop(.65,'#0e6791');a.addColorStop(1,'#041e39');g.fillStyle=a;g.fillRect(0,0,256,256);g.rotate(.4);g.fillStyle='#def8ff52';g.fillRect(154,-120,46,420);g.fillRect(210,-120,9,420)})
 mesh(g,new T.CircleGeometry(r,56),basic(0xffffff,{map:tex}),x,y,z+.126);bolts(g,x,y,z+.22,r,10)
}
function tubes(g,x,w,y,z){
 for(let [i,m] of [oxide,metal,yellow].entries()){
  const h=y+.205*i;bar(g,m,[x,h,z],[x+w,h,z],.086)
  for(let k=.4;k<w;k+=2.8)bar(g,iron,[x+k,h,z],[x+k+.108,h,z],.116)
 }
}
function rail(g,a,b,y,z){
 for(let h of [.65,1.27,1.91])bar(g,h===1.91?yellow:ivory,[a,y+h,z],[b,y+h,z],.045)
 for(let x=a;x<=b;x+=1.8)C(g,ivory,x,y+.97,z,.046,1.94)
}
export function buildYard(room,cast){
 const rand=random(521),sea=-5.8,bed=-176
 room.userData.exterior=true
 const sun=new T.DirectionalLight(0xffe5c5,2.36);sun.name='Sunlight';sun.position.set(-14,22,15);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-28,right:28,top:22,bottom:-22,far:86});sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=.023;sun.shadow.bias=-.00027
 room.add(sun,sun.target,new T.HemisphereLight(0xf5fbff,0xcba19b,1.46))
 const key=new T.DirectionalLight(0xffe6bc,2.32);key.position.set(-6,9,7);cast.add(key,new T.HemisphereLight(0xe8f9ff,0xe4ad8b,1.35))
 key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.024;key.shadow.bias=-.00035
 Object.assign(key.shadow.camera,{left:-9,right:9,top:6,bottom:-6,near:.1,far:34});key.shadow.camera.updateProjectionMatrix()
 cast.add(key.target)
 const shadowFloor=mesh(cast,new T.PlaneGeometry(35,4.41),new T.ShadowMaterial({color:0x081329,opacity:.31,depthWrite:false}),-1.5,.017,-.231)
 shadowFloor.rotation.x=-pi/2;shadowFloor.receiveShadow=true
 room.environment=cast.environment=reflections(true);room.environmentIntensity=.46;cast.environmentIntensity=.59
 room.fog=new T.FogExp2(0xc4e8f8,.011);cast.fog=new T.FogExp2(0xc4e8f8,.011)
 const sky=atmosphere(room)
 const surface=G(room)
 coast(surface)
 // Haze and wave normals over a real mirrored projection of the vessel
 let water
 if(typeof window!=='undefined'){
 const shader={...Reflector.ReflectorShader,uniforms:{...Reflector.ReflectorShader.uniforms,time:{value:0}},
 vertexShader:'varying vec3 wp;\n'+Reflector.ReflectorShader.vertexShader.replace('void main() {','void main() {\nwp=(modelMatrix*vec4(position,1.)).xyz;'),
 fragmentShader:`varying vec3 wp;uniform float time;
 float seaRand(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));
   a+=dot(a,a.yzx+19.19);
   return fract((a.x+a.y)*a.z);
 }
 float seaNoise(vec2 p){
   vec2 ij=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(seaRand(ij),seaRand(ij+vec2(1.,0.)),f.x),
              mix(seaRand(ij+vec2(0.,1.)),seaRand(ij+vec2(1.)),f.x),f.y)-.5;
 }
 `+Reflector.ReflectorShader.fragmentShader.replace('vec4 base = texture2DProj( tDiffuse, vUv );',`
   vec2 seaPos=wp.xz;
   vec2 drift=vec2(.24,-.42)*time;
   vec2 warp=vec2(seaNoise(seaPos*.68+drift*.5),seaNoise(seaPos*.32-drift*.31));
   vec2 p=seaPos+warp*.75;
   float swell=sin(dot(p,vec2(1.19,3.84))+2.56*time)+.61*sin(dot(p,vec2(2.53,-2.78))+time*2.11);
   float fine=1.-smoothstep(.02,.36,length(fwidth(seaPos)));
   float chops=seaNoise(p*vec2(1.38,5.73)+drift*2.)+fine*.53*seaNoise(p*vec2(6.52,17.72)-drift*3.);
   float slope=.44*swell+2.63*chops;
   vec4 uv=vUv;
   uv.xy+=vec2(.019*(warp.x+.49*chops),.023*slope)*vUv.w;
   vec4 base=texture2DProj(tDiffuse,uv);
   float grazing=1.-clamp(normalize(cameraPosition-wp).y,0.,1.);
   float glints=smoothstep(1.25,1.94,slope)*smoothstep(-.18,.41,warp.y)*fine;
   vec3 blueWater=mix(vec3(.001,.067,.103),vec3(.004,.177,.245),.49+.24*swell+.22*warp.y);
   vec3 reflected=mix(blueWater*(1.+.34*slope),pow(max(base.rgb,vec3(0.)),vec3(1.61)),.23+.23*grazing*grazing);
 `).replace(/gl_FragColor = vec4\( blendOverlay.*;/,'gl_FragColor=vec4(reflected+glints*.89,1.);')}
 water=new Reflector(new T.PlaneGeometry(470,420),{textureWidth:540,textureHeight:864,shader,multisample:0,clipBias:.002})
 water.rotation.x=-pi/2;water.position.y=sea;room.add(water)
 }
 const vessel=G(room)
 habitat(vessel);workDeck(vessel)
 B(vessel,marine,-2,-2.9,-3.3,36,5.34,10.2,.54)
 B(vessel,oxide,-2,-5.32,-3.3,35.85,1.26,10.14,.47)
 for(let y of [-.66,-3.86])B(vessel,ivory,-2,y,1.83,35.3,.139,.12)
 for(let i=-18;i<16;i+=2){pane(vessel,i,-1.85,1.84,.34);B(vessel,iron,i,-3.4,1.83,.035,2.25,.035)}
 label(vessel,0,-3.03,1.9,6,1.04,'DSV   •   MARLIN')
 for(let x=-19;x<16;x+=2.5){
 B(vessel,floor,x+1.25,-.125,-3.28,2.494,.25,10.6,.016)
 B(vessel,iron,x+1.25,-.23,2.056,2.495,.22,.11)
 for(let j=0;j<6;j++){B(vessel,j%2?yellow:black,x+j*2.5/6+.206,-.18,2.122,.414,.19,.014).rotation.z=.06}
 }
 // Stern gantry, sheaves, block, hydraulic cylinders
 for(let z of [-2.6,-1.95]){
  bar(vessel,yellow,[-17.8,0,z],[-22,10,z],.26);bar(vessel,iron,[-15.5,0,z],[-20,6,z],.155)
  bar(vessel,metal,[-15.5,0,z],[-17.5,2.65,z],.242);bar(vessel,yellow,[-22,10,z],[-25,9.85,z],.21)
  disk(vessel,iron,-24,9.85,z,.58,.26);disk(vessel,yellow,-24,9.85,z+.16,.36,.09)
 }
 bar(vessel,yellow,[-24,9.86,-2.6],[-24,9.86,.65],.16)
 // Wheelhouse and masts
 for(let i=0;i<3;i++){
  let y=2.1+i*4.21
  B(vessel,i===2?ivory:marine,5,y,i?-7:-8.04,17-i*2,4.19,i?5:2.92,.19)
  B(vessel,ivory,5,y+2.01,-6.7,17.4-i*2,.23,6.2,.06)
  rail(vessel,-3+i,13-i,y+2.22,-3.83)
  for(let x=-2+i;i>0&&x<=12-i;x+=1.94){
   B(vessel,iron,x,y+.41,-4.44,1.64,1.53,.25,.1);B(vessel,0x093157,x,y+.41,-4.29,1.39,1.27,.09,.06)
   B(vessel,0x4b9aad,x-.34,y+.5,-4.234,.145,1.05,.017).rotation.z=-.29
  }
 }
 for(let k=0;k<3;k++){
  let x=1+4*k;C(vessel,ivory,x,14,-6,.115,6)
  for(let h of [13.4,15,16.4])B(vessel,metal,x,h,-6,2.4,.1,.1)
  S(vessel,k===1?red:ivory,x,17,-6,.31,.4,.31)
 }
 for(let x of [-10,12]){C(vessel,iron,x,6,-7,.82,12);C(vessel,oxide,x,10,-7,.86,1.75);C(vessel,black,x,11.95,-7,.85,.45)}
 rail(vessel,-19,-4,0,-5.1)
 // Cutaway saturation habitat. Outer crown, pressure rings, copper services.
 const escapeDoor=G(vessel)
 B(vessel,iron,-13.67,2.68,-2.81,10.66,5.4,.36,.16)
 B(vessel,iron,-4.97,2.68,-2.81,1.94,5.4,.36,.16)
 B(escapeDoor,iron,-7.14,2.68,-2.81,2.4,5.4,.36,.12)
 B(vessel,iron,-7.1,2.3,-6.31,5.6,4.6,.27)
 B(vessel,marine,-7.1,4.62,-4.73,5.6,.18,3.05)

 for(let x=-18.92;x<-4.1;x+=1.87){
  const panel=x>-8.5&&x<-6.85?escapeDoor:vessel
  B(panel,ivory,x+.93,2.59,-2.55,1.858,5.04,.13,.05)
  for(let y of [.4,1.66,3.6,4.8])disk(panel,metal,x+.164,y,-2.47,.046,.043)
  B(panel,marine,x+.93,.77,-2.463,1.86,1.49,.07)
  B(panel,metal,x+.93,1.55,-2.46,1.87,.082,.12)
  ao(panel,x+.93,.2,-2.38,3.6,1.13)
 }
 tubes(vessel,-18.82,14.6,4.34,-2.22)
 B(vessel,iron,-11.5,5.235,-.8,15,.34,4.4,.125)
 B(vessel,marine,-11.5,5.52,-.8,15,.4,3.5,.19)
 for(let x=-18.8;x<-4;x+=2.9){
  if(x<-8.34||x>-5.94)B(vessel,metal,x,2.53,-2.27,.16,4.99,.21,.05)
  B(vessel,metal,x,5.12,-.64,.18,.19,3.4)
  B(vessel,iron,x+1.35,4.94,-.57,1.92,.19,.55,.062)
  B(vessel,hot,x+1.35,4.83,-.57,1.71,.075,.41)
  glow(vessel,x+1.35,4.76,-.25,3.35,1.02,0xffeca5)
 }
 for(let x of [-16.9,-12.5,-7.0])pane(x===-7?escapeDoor:vessel,x,3.21,-2.409,.653)
 // Bunk, striped mattress, personal locker, shower, drain
 for(let y of [.58,2.14]){
  B(vessel,wood,-12.28,y,-1.57,4.09,.32,1.27,.055)
  B(vessel,ivory,-12.28,y+.28,-1.57,3.99,.29,1.25,.142)
  B(vessel,marine,-12.83,y+.466,-1.51,2.62,.14,1.38,.067)
  S(vessel,ivory,-10.78,y+.508,-1.55,.48,.187,.53)
 }
 for(let x of [-14.34,-10.22])C(vessel,metal,x,1.65,-.95,.069,3.3)
 for(let x of [-15.83,-15.03]){
  B(vessel,iron,x,1.9,-1.86,.785,3.73,1.045,.058)
  for(let y of [3,3.13,3.26,3.39])B(vessel,black,x,y,-1.33,.511,.037,.035)
  B(vessel,metal,x+.21,1.85,-1.29,.066,.272,.083)
 }
 stroke(vessel,metal,.072,[-9.1,.2,-2],[-9.1,4.12,-2],[-9,4.45,-1.83],[-9,4.45,.15],[-9,4.22,.26])
 C(vessel,metal,-9,4.22,.26,.17,.172,.429)
 for(let i=0;i<8;i++)B(vessel,metal,-9+i*.11-.39,.015,.2,.07,.03,1.2)
 label(vessel,-7,4.14,-2.08,2,.37,'SAT   02')
 // Airlock bulkhead and inspection window
 B(vessel,marine,-5.6,.696,-.49,1.014,1.392,3.85,.05)
 B(vessel,marine,-5.6,3.87,-.49,1.014,2.47,3.85,.05)
 B(vessel,iron,-5.6,2,-1.57,.54,1.3,1.6)
 B(vessel,metal,-5.6,1.39,.27,1.29,.1,1.93,.032)
 for(let y of [1.29,2.7])B(vessel,yellow,-5.6,y,.16,.84,.117,2.51,.035)
 label(vessel,-5.6,1,1.46,.86,.31,'LOCK')
 // Work deck
 B(vessel,marine,4.99,2.53,-3.53,20.36,5,.36)
 tubes(vessel,-5,20,4.31,-3.18)
 for(let x=-4.65;x<15;x+=2.55){
  B(vessel,iron,x,2.54,-3.13,.175,4.88,.287)
  B(vessel,ivory,x,2.53,-2.93,.061,4.71,.083)
  ao(vessel,x,.086,-3,3.34,1.49)
  B(vessel,iron,x+1.07,4.114,-3.1,1.4,.245,.3,.075)
  B(vessel,hot,x+1.07,4.11,-2.915,1.18,.132,.088)
  glow(vessel,x+1.07,4.11,-2.85,2.35,1.08)
 }
 B(vessel,iron,5,5.23,-1.93,20.5,.22,3.54)
 B(vessel,marine,5.55,5.54,-1.98,19.44,.4,3.61,.044)
 rail(vessel,-4.23,15.12,5.74,-1.25)
 for(let x of [-2.88,6.27,11.7]){
  B(vessel,ivory,x,2,-2.89,2.29,3.93,.206,.13)
  B(vessel,iron,x,2,-2.74,2.05,3.74,.106,.16)
  pane(vessel,x,2.89,-2.66,.561)
  rim(vessel,red,x,1.61,-2.4,.44,.057)
  for(let j=0;j<3;j++)B(vessel,metal,x,1.61,-2.43,.063,.86,.085).rotation.z=j*pi/3
 }
 label(vessel,-2.88,.66,-2.65,1.47,.34,'GALLEY')
 label(vessel,11.7,.72,-2.65,1.81,.39,'ENGINE  04','#831c0e')
 B(vessel,wood,-.41,1.52,-2.135,2.28,.17,1.81,.055)
 B(vessel,iron,-.41,.737,-2.135,2.04,1.42,1.64,.062)
 for(let i=0;i<3;i++){
  for(let j=0;j<=i;j++)C(vessel,ivory,-1.1+i*.54,1.65+j*.073,-1.87,.22,.072,.18)
 }
 for(let x of [8,9,10,13.6,14.6]){
  C(vessel,oxide,x,1.29,-2,.386,2.51);S(vessel,oxide,x,2.53,-2,.381,.211,.381)
  C(vessel,metal,x,2.79,-2,.116,.24);O(vessel,red,x,2.94,-2,.213,.047)
  for(let y of [.29,1.82,2.25])C(vessel,iron,x,y,-2,.404,.086)
 }
 // Ballast control station and kinetic circulatory model
 B(vessel,iron,3.14,2.031,-2.23,3.34,4.03,1.69,.14)
 B(vessel,marine,3.14,2.91,-1.343,3.08,1.98,.181,.096)
 const needle=dial(vessel,2.69,2.89,-1.05,.761,'DEPTH • m')
 for(let i=0;i<3;i++)dial(vessel,4.11,2.34+.561*i,-1.05,.215,'BAR')
 label(vessel,3.14,1.73,-1.35,2.92,.359,'DECOMPRESSION')
 for(let i=0;i<10;i++)disk(vessel,i%3?yellow:red,1.86+.279*i,.37,-1.29,.082,.19)
 const lumen=G(vessel,3.12,1.01,-1.286)
 B(lumen,black,0,0,0,3.046,1.004,.061,.027)
 const tissue=art(1024,400,(g,w,h)=>{
  const r=random(128)
  let grad=g.createLinearGradient(0,0,0,h)
  for(let [p,c] of [[0,'#f37a59'],[.13,'#aa2540'],[.43,'#420a22'],[.76,'#7a0a23'],[.95,'#ed4c43'],[1,'#ff9681']])grad.addColorStop(p,c)
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  for(let j=0;j<810;j++){
   let x=r()*w,y=r()*h
   g.strokeStyle=j%3?'#f6726014':'#ffcba328';g.lineWidth=r()*3
   g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+32,y+r()*18,x+74,y-13,x+145,y-5);g.stroke()
  }
 })
 flat(lumen,basic(0xffffff,{map:tissue}),0,0,.066,2.93,.85)
 const grit=Array.from({length:104},(_,k)=>S(lumen,k%4?0xf67373:0xffd8bb,0,0,.084,.001+.003*rand()))

 for(let d of [-1,1])bar(lumen,oxide,[-1.45,.399*d,.12],[1.45,.399*d,.12],.061)
 const cells=Array.from({length:13},(_,i)=>{let c=G(lumen);const profile=[0,.014,.039,.058,.077,.093,.099,.093,.077,.058,.039,.014,0].map((v,j)=>new T.Vector2(v,[.011,.012,.018,.024,.026,.019,0,-.019,-.026,-.024,-.018,-.012,-.011][j]))
 const cell=mesh(c,new T.LatheGeometry(profile,22),edgeLight(new T.MeshPhysicalMaterial({color:0xe82323,roughness:.374,clearcoat:.29}),.123));cell.rotation.x=pi/2;cell.scale.z=.654;return c})
 const gas=Array.from({length:39},(_,i)=>{let c=G(lumen,.31+.396*Math.sin(i*3.9),.258*Math.sin(i*12.89),.237+.003*i);S(c,new T.MeshPhysicalMaterial({color:0x6bcdf4,transparent:true,opacity:.613,roughness:.136,clearcoat:.78}),0,0,0,.094);rim(c,0xb6f9ff,0,0,.021,.089,.004);S(c,hot,-.027,.04,.074,.024);return c})
 // Industrial support equipment on far deck
 rail(vessel,-19,15,5.65,-1.79)
 room.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial&&!o.material.isShaderMaterial){o.receiveShadow=true;o.castShadow=true}})
 return {needle,environment(t,cam){
   escapeDoor.position.y=5.45*(ease(30.85,31.68,t)-ease(32.64,33.42,t))
   const sx=t>=4&&t<8?-24:t>50?23:cam.position.x
   const sy=t>=4&&t<8?bed:0
   key.target.position.set(sx,sy,0);key.position.set(sx-6,sy+9,7)
   shadowFloor.visible=t<3.79||(t>4.65&&t<7.82)||(t>10.28&&t<50.66)
   shadowFloor.position.set(sy?-24:-1.5,sy+.017,-.231)
   let deep=1-ease(-11,-5.9,cam.position.y)
   const moving=deep>0||t>7.51&&t<10.27||t>18.2&&t<19.52||t>26.29&&t<27.39||t>30.81&&t<33.56||t>50.35
   sun.shadow.autoUpdate=moving
   const zone=(t>=10.26?1:0)+(t>=19.5?1:0)+(t>=27.38?1:0)
   if(sun.userData.zone!==zone){sun.shadow.needsUpdate=true;sun.userData.zone=zone}
   sky.material.uniforms.wind.value=t*.00029;sky.position.copy(cam.position);sky.visible=cam.position.y>sea+.06;surface.visible=sky.visible
   if(water){water.visible=cam.position.y>sea+.06&&(t<4.41||t>8.3&&t<11.04||t>25.7&&t<33.2||t>47.1);water.material.uniforms.time.value=t}
   room.background=new T.Color(0x0a5375);room.fog.color.set(0xc8edff).lerp(new T.Color(0x086184),deep);room.fog.density=.009+.037*deep-.032*deep*ease(3.89,4.349,t)*(1-ease(5.089,5.66,t));cast.fog=room.fog
   sun.target.position.y=deep*bed;sun.position.y=22+deep*bed;sun.target.position.x=-23*deep;sun.position.x=-14-23*deep
   needle.rotation.z=-2.36+.06*Math.sin(9*t)
   const stop=ease(43.38,45.38,t)
   const elapsed=clip((t-43.38)/2),clock=Math.min(t,43.38)+2*elapsed-elapsed*elapsed
   grit.forEach((g,i)=>{g.position.x=(clock*.32+i*.427)%2.79-1.39;g.position.y=.36*Math.sin(t*.61+i*31.8)})
   cells.forEach((c,i)=>{
    const x=((clock*.61+i*.212)%2.74)-1.37
    const trapped=x<.013?Math.min(x,-.097):x+.48
    c.position.set(mix(x,trapped,stop),.213*Math.sin(i*11+clock*2),.167)
    c.scale.setScalar(.82+.13*Math.sin(i*5.1))
    c.rotation.z=Math.sin(i+t*3)*.5;c.rotation.y=.66*Math.sin(t*3.11+i)
   })
   gas.forEach((g,i)=>{
    const u=ease(42.28+i*.055,43.35+i*.055,t)
    g.position.x=.167+.172*Math.sin(i*3.9)+.034*Math.cos(3*t+i)
    g.position.y=.262*Math.sin(i*12.89)+.031*Math.sin(i+t*2)
    g.scale.setScalar(.001+u*(.32+(i%4)*.182))
   })
 }}
}

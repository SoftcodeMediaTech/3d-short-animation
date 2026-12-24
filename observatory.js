import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {finishLighting,brass,satin} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
const rng=random(455)
export const metal=(color,roughness=.33,metalness=.59)=>new T.MeshStandardMaterial({color,roughness,metalness})
export const gilt=metal(0xffbd52,.29),burnt=metal(0x954116),navy=metal(0x094050,.39,.35),black=metal(0x241724)
function timber(){
 let map=art(768,256,g=>{g.fillStyle='#ae6032';g.fillRect(0,0,768,256)
 for(let j=0;j<1300;j++){
 const y=rng()*258,x=rng()*1100-350
 g.strokeStyle=rng()>.45?'#2a090724':'#ffbd6d26';g.lineWidth=.4+rng()*2;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+100,y+4,x+185,y-7,x+300,y);g.stroke()}})
 return new T.MeshStandardMaterial({map,...relief('oak',1,1)})}
export const wood=timber()
function gradient(stops){
 let map=art(32,512,g=>{let a=g.createLinearGradient(0,0,0,512);for(let [n,c] of stops)a.addColorStop(n,c);g.fillStyle=a;g.fillRect(0,0,32,512)})
 return basic(0xffffff,{map,fog:false})}
export function horizon(room,cast){
 const rand=random(119),stone=new T.MeshStandardMaterial({color:0xffdaaa,...relief('stone',2,2)})
 lightSet(room,'room');lightSet(cast,'stage')
 room.background=new T.Color(0x27376a)
 const dusk=flat(room,gradient([[0,'#142052'],[.57,'#266394'],[.81,'#ff9663'],[.89,'#ffdf99'],[1,'#e87949']]),0,21,-61,245,62)
 const night=flat(room,gradient([[0,'#030721'],[.58,'#0c1946'],[.88,'#315792'],[1,'#ee907c']]),0,21,-60,245,62)
 night.material.transparent=true
 const pts=[]
 for(let j=0;j<1600;j++)pts.push((rand()-.5)*114,rand()*43-1,-52+rand()*14)
 const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),new T.PointsMaterial({color:0xfbfaff,size:.064,transparent:true}))
 room.add(stars)
 const sea=box(room,metal(0x157589,.32,.22),0,-2.15,-22,108,.1,60)
 for(let j=0;j<90;j++)box(room,basic(j%3?0x6ab6bc:0xffcc84),rand()*28-14,-2.09,-5-rand()*22,.2+1.5*rand(),.009,.027)
 for(let j=0;j<24;j++){
 let x=rand()*58-29
 ball(room,j%2?0x535275:0x3e536b,x,-2,-21-rand()*10,3+rand()*5,1+rand()*4,3)}
 for(let i=0;i<62;i++){
 const x=rand()*28-14,z=-7-rand()*11,y=-1.42+Math.abs(x)*.105+rand()*1.2
 box(room,i%2?0xffe5b5:0xffc998,x,y,z,1.6,2,1.43)
 box(room,0xcc5134,x,y+1,z,1.78,.16,1.56)
 for(let dx of [-.36,.36])box(room,basic(i%3?0xffb352:0x3b405e),x+dx,y+.39,z+.724,.2,.34,.03)
 }
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)box(room,stone,i*2.21,-.091,j*1.65,2.202,.18,1.64,.018)
 for(let x of [-6,-3.15,4.55,7]) {
 let p=group(room,x,0,-3.2)
 box(p,stone,0,.16,0,1.05,.32,1.05,.045)
 cyl(p,stone,0,3.32,0,.32,6,.412)
 for(let n=0;n<16;n++){let a=tau*n/16;cyl(p,stone,.355*Math.cos(a),3.32,.355*Math.sin(a),.05,5.78,.08,8)}
 for(let h of [.38,.53,6.18,6.34])cyl(p,h==.53||h==6.18?gilt:stone,0,h,0,.484,.115)
 box(p,stone,0,6.52,0,1.18,.26,1.12,.03)}
 box(room,stone,0,6.93,-3.2,16,.61,1.32)
 box(room,0x183959,0,6.96,-2.52,16,.32,.08)
 for(let i=-25;i<=25;i++)box(room,gilt,i*.31,6.96,-2.47,.17,.17,.03).rotation.z=pi/4
 for(let x of [-4.92,-3.94,5.36,6.21]){
 const curtain=mesh(room,new T.PlaneGeometry(1.12,6,28,10),satin(0x9f1738),x,3.56,-3.2)
 let a=curtain.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,.12*Math.sin(19*a.getX(i)))
 curtain.geometry.computeVertexNormals();box(room,gilt,x,.7,-3.06,1.12,.1,.04)}
 for(let i=-13;i<=13;i++)cyl(room,stone,i*.55,.47,-3.77,.089,.94,.145,10)
 box(room,stone,0,.97,-3.77,15,.16,.48,.028)
 // Terracotta amphorae and scroll shelves
 for(let d of [-1,1]){
 const p=group(room,d*2.85,0,-1.5)
 box(p,wood,0,.64,0,1.42,1.28,.73,.04)
 for(let k of [0,1,2])box(p,gilt,0,.14+k*.5,.37,1.37,.027,.02)
 const pot=group(p,.26,1.28,0)
 mesh(pot,new T.LatheGeometry([[.18,0],[.16,.09],[.31,.46],[.32,.58],[.14,.78],[.13,.95],[.21,1],[.12,1.01]].map(([x,y])=>new T.Vector2(x,y)),32),0xac4023)
 for(let [y,r] of [[.1,.16],[.43,.302],[.59,.317],[.65,.266],[.98,.19]])ring(pot,black,0,y,0,r,.023)
 for(let s of [-1,1])ring(pot,0xa84924,s*.23,.76,0,.143,.034).rotation.x=0
 for(let j=0;j<5;j++)cyl(p,0xffdfae,-.39+.092*(j%2),1.36+j*.109,0,.082,.76).rotation.x=pi/2
 }
 finishLighting(room,cast,false)
 for(let sc of [cast,room]){let sun=sc.getObjectByName('Sunlight');sun.shadow.camera.left=-6;sun.shadow.camera.right=6;sun.shadow.camera.top=6;sun.shadow.camera.bottom=-6;sun.shadow.camera.updateProjectionMatrix()}
 const light=new T.PointLight(0xff9339,4,5);light.position.set(-1.67,2.13,.87);cast.add(light)
 return t=>{let w=ease(28,33,t);night.material.opacity=w;stars.material.opacity=.2+.79*w
 room.getObjectByName('Sunlight').intensity=2.34-2*w;room.environmentIntensity=.51-.38*w
 cast.getObjectByName('Sunlight').intensity=2.22-.49*w
 light.intensity=3.4+w*2.3+.19*Math.sin(t*14)}
}
export function bench(cast){
 for(let d of [-1,1])for(let z of [.53,1.29])box(cast,wood,1.43*d,.51,z,.18,1.02,.18,.021)
 box(cast,wood,0,.96,.91,3.44,.33,.95,.03)
 for(let i=0;i<5;i++)box(cast,wood,0,1.122,.405+i*.25,3.73,.105,.245,.014).receiveShadow=true
 for(let y of [.847,1.05])box(cast,gilt,0,y,1.4,3.43,.024,.02)
 for(let i=-12;i<=12;i++)box(cast,gilt,i*.135,.95,1.396,.062,.062,.019).rotation.z=pi/4
 for(let i=0;i<3;i++){let p=group(cast,1.41,1.251+i*.113,.93);p.rotation.y=.24*i
 cyl(p,0xf1bd78,0,0,0,.081,.56).rotation.x=pi/2
 cyl(p,0xa93117,0,0,0,.084,.089).rotation.x=pi/2}
 let lamp=group(cast,-1.49,1.18,.9);cyl(lamp,gilt,0,.12,0,.08,.27,.18)
 ball(lamp,burnt,0,.27,0,.245,.1,.24);ring(lamp,gilt,0,.314,0,.214,.017)
 let flame=ball(lamp,basic(0xfff4ac),0,.48,0,.068,.17,.068)
 let halo=art(96,96,g=>{let a=g.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,'#ffcd62df');a.addColorStop(.35,'#ff9d263a');a.addColorStop(1,'#f8491000');g.fillStyle=a;g.fillRect(0,0,96,96)})
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));lamp.add(s);s.position.y=.48;s.scale.setScalar(1.27)
 return t=>{flame.scale.y=.16+.025*Math.sin(15*t);flame.rotation.z=.13*Math.sin(9*t)}
}

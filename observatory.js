import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease} from './king/studio.js'
import {lightSet} from './src/finishes.js'
import {finishLighting,brass,satin} from './studio/surfaces.js'
import {relief} from './studio/environment.js'
const rng=random(455)
export const metal=(color,roughness=.33,metalness=.59)=>new T.MeshStandardMaterial({color,roughness,metalness})
export const gilt=metal(0xffbd52,.29),burnt=metal(0x954116),navy=metal(0x094050,.39,.35),black=metal(0x241724)
import {tile,maps} from './textures.js'
import {person} from './studio/actors.js'
export const wood=metal(0xffba86,.73,0)
const sin=Math.sin,cos=Math.cos
function material(key,tone,x=1,y=x,b=.021){
 const map=tile(key,x,y)
 return new T.MeshStandardMaterial({color:tone,map,bumpMap:map,bumpScale:b,roughness:.83})
}
function vase(p,x,y,z,s,m=0xb8542b){
 const q=group(p,x,y,z);q.scale.setScalar(s)
 mesh(q,new T.LatheGeometry([[.19,0],[.16,.09],[.3,.43],[.32,.55],[.305,.61],[.14,.77],[.13,.92],[.18,.97],[.17,1],[.11,.99],[.11,.8],[.04,.73]].map(([a,b])=>new T.Vector2(a,b)),20),m)
 for(let d of [-1,1])ring(q,m,d*.2,.755,0,.125,.034).rotation.x=0
 for(let [y,r] of [[.415,.296],[.46,.307],[.61,.306],[.93,.146]])cyl(q,0x552a20,0,y,0,r+.004,.028,r+.002,24)
 return q
}
function canopy(p,x,y,z,w,tone){
 const sheet=new T.PlaneGeometry(w,2.56,30,22),a=sheet.attributes.position
 for(let i=0;i<a.count;i++){
 const u=a.getX(i),v=a.getY(i),s=(1.28-v)/2.56
 a.setXYZ(i,u,.96*(1-s)-.28*sin(pi*s)+.032*cos(u*9),2.4*Math.min(.89,s)-.025*sin(14*u))
 }
 sheet.computeVertexNormals()
 const map=art(512,128,g=>{g.fillStyle='#ffdfaf';g.fillRect(0,0,512,128);g.fillStyle=tone
 for(let j=0;j<8;j++){g.fillRect(j*64,0,31,128);g.fillRect(j*64+36,0,3,128)}
 g.fillRect(0,117,512,3)})
 const awning=mesh(p,sheet,new T.MeshStandardMaterial({map,side:T.DoubleSide}),x,y,z)
 for(let d of [-1,1])cyl(p,wood,x+d*(w*.5-.08),y*.5,z+2.07,.05,y+.35,.065,10)
 rod(p,wood,V(x-w*.5,y+.095,z+2.08),V(x+w*.5,y+.095,z+2.08),.054)
}
function baskets(p,x,z){
 box(p,wood,x,.57,z,3.25,1.14,.83)
 for(let j=0;j<3;j++){
 let q=group(p,x+(j-1)*1.05,1.14,z)
 for(let y of [.06,.21])box(q,wood,0,y,.401,1,.13,.035)
 for(let d of [-1,1])box(q,wood,d*.481,.145,0,.05,.29,.81)
 for(let a=0;a<24;a++){
 let fruit=mesh(q,fruitGeo,[0xb32c13,0xff9926,0x789c28][j],(a%5-2)*.174+rng()*.04,.23+rng()*.11+.135*(a>19),a>19?0:(Math.floor(a/5)-1.5)*.175)
 fruit.scale.set(.098,.105,.096)}
 }
}
const fruitGeo=new T.IcosahedronGeometry(1,1)
function foliage(p,x,z,h){
 const tree=group(p,x,0,z)
 cyl(tree,wood,0,h*.34,0,.069,h*.68,.17,9)
 for(let k=0;k<6;k++){
 let a=k*2.4,r=.21*h,b=V(r*cos(a),h*(.65+.36*rng()),r*sin(a))
 rod(tree,wood,V(0,h*.37,0),b,.058)
 for(let j=0;j<26;j++){
 const o=mesh(tree,fruitGeo,[0x4a7030,0x799635,0x354629,0x95a848][j%4],b.x+(rng()-.5)*1.4,b.y+rng()*.88,b.z+rng()-.5)
 o.scale.set(.12+.23*rng(),.045+rng()*.102,.21);o.rotation.set(rng(),j,.22-.66*rng())}
 }
}
function batch(parent){
 parent.updateMatrixWorld(true)
 const bins=new Map()
 parent.traverse(o=>{if(o.isMesh){const key=o.geometry.uuid+o.material.uuid
 if(!bins.has(key))bins.set(key,[])
 bins.get(key).push(o)}})
 for(let list of bins.values())if(list.length>5){
 const b=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{b.setMatrixAt(i,o.matrixWorld);o.removeFromParent()});parent.add(b)
 }
}
export function horizon(room,cast){
 lightSet(room,'room');lightSet(cast,'stage')
 room.userData.exterior=true
 const outside=group(room),stone=material('medieval_blocks_03',0xffe5cb,2,1,.056),lime=material('plastered_wall_02',0xffecd4,2,1),roof=material('roof_tiles_14',0xffbb9b,2,1),road=material('cobblestone_floor_08',0xfff0cf,8,8,.067)
 wood.map=tile('wood_table_worn',1,.55);wood.bumpMap=wood.map;wood.bumpScale=.016
 wood.color.multiplyScalar(1.64)
 box(outside,road,0,-.096,-4,30,.19,29)
 const frame=material('wood_table_worn',0xc99268,2,1)
 const lampmap=art(192,256,g=>{
 const glow=g.createRadialGradient(71,172,2,80,144,154)
 glow.addColorStop(0,'#ffdfa2');glow.addColorStop(.28,'#ec8b3c')
 glow.addColorStop(.68,'#913f18');glow.addColorStop(1,'#301607')
 g.fillStyle=glow;g.fillRect(0,0,192,256)
 for(let j=0;j<18;j++){g.fillStyle='#1f09045a';g.fillRect(10*j,1,2,256)}
 })
 const windows=new T.MeshStandardMaterial({color:0x241c18,emissive:0xffd697,emissiveMap:lampmap})
 for(let i=-3;i<=3;i++){
 let x=i*5.65+.64,z=-13.7+1.34*cos(i*4),h=4.38+rng()*3.31
 const q=group(outside,x,0,z);q.rotation.y=.15*sin(i)
 box(q,i%2?lime:stone,0,h/2,0,5.67,h,4)
 box(q,stone,0,.64,2,5.66,1.28,.17)
 for(let d of [-1,1]){
 const half=box(q,roof,0,h+.48,d*1.14,5.94,.18,2.59)
 half.rotation.x=d*.395
 for(let j=-5;j<=5;j++)box(q,frame,.52*j,h-.087,d*2,.114,.18,.84)
 for(let y of [h-1.32,1.33]){
 let v=group(q,1.36*d,y,2.11)
 box(v,(i+d+(y<2?0:1))%3===0?0x231d19:windows,0,0,0,1.14,1.72,.14)
 for(let k of [-.3,0,.3])box(v,frame,k,0,.106,.046,1.72,.051)
 for(let k of [-.46,.43])box(v,frame,0,k,.107,1.1,.052,.057)
 if(y>2){box(v,frame,0,-.96,.26,1.63,.136,.61)
 for(let k of [-.49,.49])rod(v,frame,V(k,-1.48,.04),V(k,-.99,.52),.062)
 vase(v,-.41,-.89,.36,.41)}
 for(let s of [-1,1]){
 box(v,wood,.56*s,0,.07,.115,1.94,.21)
 box(v,wood,0,.877*s,.08,1.43,.12,.26)
 const shutter=group(v,.55*s,0,.15);shutter.rotation.y=s*(-.1-.87*rng())
 for(let n=0;n<5;n++)box(shutter,frame,s*(.08+n*.12),0,0,.115,1.73,.07)
 for(let e of [-1,1])box(shutter,frame,s*.3,e*.55,.04,.6,.119,.08)}
 }}
 if(i%2===0){canopy(q,0,3.05,2.1,5.13,i===0?'#aa3523':'#208697');baskets(q,0,3.3)}
 }
 for(let x of [-7.2,-3.85,2.41,6.92]){
 let p=group(outside,x,0,-3.8)
 box(p,stone,0,.27,0,.75,.54,.78,.028)
 cyl(p,lime,0,2.65,0,.247,4.33,.296,20)
 for(let y of [.52,.64,4.72,4.85])cyl(p,stone,0,y,0,.349,.103,.358,20)
 box(p,stone,0,5,0,.87,.23,.81,.024)}
 for(let i=0;i<2;i++)box(outside,frame,0,5.22+i*.29,-3.8,16,.24,.54)
 for(let j=0;j<14;j++)box(outside,wood,j*1.24-8,5.6,-3.8,.13,.32,1.45)
 for(let x of [-8.4,-4.9,3.8,8.5])foliage(outside,x,-7.3,3.8+rng()*2)
 for(let d of [-1,1]){
 const shelf=group(outside,d===1?1.37:-5.06,0,-2.77)
 box(shelf,frame,0,.64,0,1.85,1.28,.78,.02)
 for(let i=0;i<3;i++){
 box(shelf,wood,0,.23+.4*i,.41,1.78,.37,.05,.01)
 ball(shelf,burnt,0,.23+.4*i,.48,.07,.07,.065)}
 vase(shelf,.5,1.28,0,.91);vase(shelf,-.02,1.28,.14,.49,navy)
 vase(shelf,.91,0,.86,1.32);vase(shelf,.2,0,.84,.85)
 for(let j=0;j<4;j++)cyl(shelf,0xfac980,-.58+(j%2)*.19,1.38+Math.floor(j/2)*.17,.03,.096,.94).rotation.x=pi/2
 }
 canopy(outside,4.72,3.74,-3.49,4.09,'#247776')
 baskets(outside,4.76,-2.16)
 for(let x of [-6.3,6.87,-3.63])vase(outside,x,0,-1.84,1.43)
 // Clothesline along the street. Each panel hangs from the actual sagging rope.
 for(let i=0;i<12;i++){
 const u=i/12,pt=f=>V(-7.1+8.6*f,4.77-1.27*sin(f*pi),-8.84-.31*f)
 rod(outside,wood,pt(u),pt(u+1/12),.014)
 if(i>1&&i<10&&i!==6){
 let v=pt(u),cloth=box(outside,[0xf4e0b2,0x758c9c,0xda8e5a][i%3],v.x,v.y-.44,v.z,.63,.91,.016)
 cloth.rotation.z=-.35*cos(pi*u);cloth.rotation.x=-.09-.14*rng()
 }}
 // Chisels and practice blanks kept on a rack under the portico.
 const rack=group(outside,-2.46,0,-3.27)
 for(let j=0;j<2;j++)box(rack,wood,0,1.72+j*.29,0,1.96,.116,.093)
 for(let j=0;j<9;j++){
 let q=group(rack,(j-4)*.21,1.45+rng()*.12,.073)
 cyl(q,wood,0,.73,0,.065,.319,.056,12)
 cyl(q,burnt,0,.56,0,.082,.057)
 box(q,black,0,.204,0,.04,.709,.029)
 box(q,black,0,-.14,0,.078,.136,.029)
 }
 for(let d of [-1,1])box(rack,wood,.91*d,1.14,-.067,.108,2.28,.127)
 // Stacks of fired pottery and reed matting beneath the counter.
 for(let k=0;k<6;k++)vase(outside,-3.24+.357*k,0,-2.41+.31*sin(k*2),.56+rng()*.4,k%2?0xaf5a35:0x825335)
 for(let k=0;k<24;k++)box(outside,k%2?0xa7734a:0x936646,4.07,.016,-.34+k*.056,3.43,.027,.054)
 for(let x of [2.57,5.58])box(outside,0x48362c,x,.032,.312,.049,.017,1.38)
 batch(outside)
 const crowd=[0x346c87,0xa85725,0x848e36].map((color,i)=>person(cast,'guest',8+i,{robe:true,color}))
 for(let [j,a] of crowd.entries()){
 a.hat.clear()
 ball(a.hat,0x402422,0,.391,-.086,.553,.226,.479)
 for(let i=0;i<9;i++)ball(a.hat,0x402422,.475*cos(i*tau/9),.34,.41*sin(i*tau/9),.112,.124,.13)
 cyl(a.hat,j?0xbf622c:0x4082af,0,.399,0,.553,.084,.567)}
 const basket=group(cast)
 for(let j=0;j<8;j++)cyl(basket,0xa16531,0,.042*j,0,.285+j*.023,.041,.271+j*.023,18)
 for(let j=0;j<10;j++)ball(basket,0xffad34,.28*cos(j*1.87),.33+.07*sin(j*3),.24*sin(j*1.87),.111)
 finishLighting(room,cast,true)
 if(maps.sky){room.background=maps.sky;room.backgroundRotation.y=2;room.environment=maps.hdr;room.environmentRotation.y=2
 for(let m of [wood,gilt,burnt,navy]){m.envMap=maps.hdr;m.envMapIntensity=.82}}
 room.fog=new T.FogExp2(0xffefcf,.031)
 const pts=[];for(let j=0;j<2100;j++)pts.push((rng()-.5)*98,rng()*39,-31-rng()*9)
 const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)),new T.PointsMaterial({color:0xfffaed,size:.081,transparent:true,fog:false}))
 room.add(stars)
 for(let sc of [cast,room]){let sun=sc.getObjectByName('Sunlight');Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sun.shadow.camera.updateProjectionMatrix()}
 const lamp=new T.PointLight(0xff972c,2,5);lamp.position.set(1.32,1.88,1);cast.add(lamp)
 const spill=new T.PointLight(0xff9932,4,7);spill.position.set(1.01,2,-1.5);room.add(spill)
 const lights=room.children.filter(o=>o.isLight&&o!==spill).map(o=>[o,o.intensity])
 return t=>{
 const w=ease(30.4,33,t)-ease(52.1,54,t)+ease(58.32,59.94,t)
 room.backgroundIntensity=1.35-1.325*w;room.environmentIntensity=.68-.61*w
 room.fog.color.set(0xffefcf).lerp(new T.Color(0x172552),w)
 stars.material.opacity=w;windows.emissiveIntensity=.013+1.36*w
 for(let [o,n] of lights){o.intensity=n*(1-.83*w);if(o.name==='Sunlight')o.color.set(0xffebce).lerp(new T.Color(0x86adff),w)}
 cast.getObjectByName('Sunlight').intensity=2.28-1.17*w
 lamp.intensity=.84+3.7*w+.17*sin(14*t);spill.intensity=1+6*w
 const x=-7.3+.78*t
 crowd[0](t,x,-5.7,'smirk',{yaw:1.28,run:.56,scale:.86,L:[-.42,1.85,.62],R:[.42,1.85,.62]})
 basket.position.copy(crowd[0].body.localToWorld(V(0,1.53,.64)));basket.rotation.y=1.28;basket.scale.setScalar(.86)
 crowd[1](t,7.62-.62*t,-7,'grin',{run:.51,yaw:-1.24,scale:.89})
 crowd[2](t,4.8+.63*sin(1.65*t),-2.99,'talk',{pitch:.29+.16*cos(2*t),turn:-.51*sin(1.65*t),R:[.45,1.75+.54*cos(2*t),.78]})
 crowd.forEach((a,j)=>a.root.visible=t<(j===2?32:18));basket.visible=crowd[0].root.visible
 }}
export function bench(cast){
 const bench=group(cast),nails=material('rusty_metal',0xffdbbb)
 for(let x of [-.68,1.48])for(let z of [.48,1.33])box(bench,wood,x,.53,z,.17,1.06,.18,.016)
 box(bench,wood,.43,.96,.91,2.49,.27,1.02,.016)
 for(let i=0;i<5;i++)box(bench,wood,.43,1.122,.405+i*.25,2.68,.105,.246,.01)
 for(let x of [-.65,1.51]){
 box(bench,nails,x,.93,1.427,.163,.247,.023)
 for(let y of [.857,1.012])ball(bench,burnt,x,y,1.45,.027)}
 box(bench,wood,.42,.24,.94,2.2,.08,.79,.014)
 for(let i=0;i<6;i++){let p=group(bench,.7+(i%3)*.23,.384+.192*Math.floor(i/3),1);p.rotation.y=.08*i
 cyl(p,0xeaca86,0,0,0,.1,.98).rotation.x=pi/2
 cyl(p,0x872c12,0,0,0,.103,.08).rotation.x=pi/2}
 // Bench clutter sits on the wood, outside the sweep of the lid.
 vase(bench,1.52,1.18,.612,.48,navy)
 for(let i=0;i<5;i++)rod(bench,wood,V(1.52,1.54,.612),V(1.42+i*.053,1.98+.11*sin(i),.56+.04*cos(i)),.014)
 for(let i=0;i<3;i++){let q=group(bench,.97+i*.027,1.192+i*.029,.76);q.rotation.y=i*.26
 box(q,0xf5ddaf,0,0,0,.43,.026,.59)
 for(let j=0;j<8;j++)box(q,0x8d512c,.01,.014,j*.061-.215,.28+.036*sin(j*6),.002,.008)}
 for(let d of [-1,1])rod(bench,burnt,V(.8,1.207,1.37),V(1.13,1.207,1.34+d*.094),.021)
 cyl(bench,gilt,.8,1.207,1.37,.054,.047)
 let lamp=group(bench,1.41,1.18,1.18);cyl(lamp,gilt,0,.12,0,.08,.27,.18)
 ball(lamp,burnt,0,.27,0,.245,.1,.24);ring(lamp,gilt,0,.314,0,.214,.017)
 let flame=ball(lamp,basic(0xfff4ac),0,.48,0,.068,.17,.068)
 let halo=art(96,96,g=>{let a=g.createRadialGradient(48,48,0,48,48,48);a.addColorStop(0,'#ffcd62df');a.addColorStop(.35,'#ff9d263a');a.addColorStop(1,'#f8491000');g.fillStyle=a;g.fillRect(0,0,96,96)})
 const s=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));lamp.add(s);s.position.y=.48;s.scale.setScalar(1.27)
 bench.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}})
 return t=>{flame.scale.y=.16+.025*Math.sin(15*t);flame.rotation.z=.13*Math.sin(9*t)}
}
export function stall(cast){
 // Equal hand travel on the two leaves of a shop gate.
 const doors=[1,-1].map((d,i)=>{
 const x=4.08-1.63*d,z=2.04
 const pivot=group(cast,x,0,z),radius=i?1.32:.475
 box(cast,wood,x-.102*d,.973,z,.19,1.945,.249,.019)
 for(let j=0;j<8;j++)box(pivot,wood,d*(.102+j*.1975),.946,0,.196,1.61,.084,.012)
 for(let y of [.34,1.51])for(let side of [-1,1]){
 box(pivot,navy,d*.805,y,side*.058,1.591,.172,.046,.008)
 for(let u of [.18,.8,1.42])ball(pivot,gilt,d*u,y,side*.086,.032)}
 box(pivot,wood,d*.794,1.768,0,1.62,.117,.17,.018)
 for(let y of [.31,1.6])cyl(pivot,gilt,0,y,0,.07,.41)
 const push=group(pivot,d*radius,1.836,0)
 cyl(push,gilt,0,0,0,.057,.126)
 ball(push,i?0x13babe:0xff5e28,0,.081,0,.112)
 pivot.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}})
 return {pivot,push,d,radius}
 })
 return {doors,move(t){const u=.68*(ease(54.2,55.84,t)-ease(56.2,56.98,t)+ease(57.06,58.54,t))
 for(const {pivot,d,radius} of doors)pivot.rotation.y=-d*u/radius}}
}

export {pressureLock,deepLighting} from './subsea.js'
import {T,V,group as G,box as B,cyl as C,ball as S,ring as O,pi,tau,mesh,basic,stroke,random,ease,clip,mix,bump} from './king/studio.js'
import {iron,metal,ivory,marine,oxide,wood,rock,yellow,red,black,hot,gold,bar,rim,disk,label,glow,bolts,ao} from './yard.js'
import {relief} from './studio/environment.js'

// The chamber's stern hatch is behind the actor. Its label stays in the same
// world position while the dolly follows the crawl along the bunk.
export function exitHatch(room){
 const g=G(room,-17.16,0,-.742)
 const signal=basic(0x008d4b)
 B(g,iron,0,2.056,-.237,2.423,4.168,.32,.159)
 B(g,metal,0,2.009,-.016,2.251,3.981,.159,.077)
 B(g,0x164033,0,2.012,.082,2.125,3.863,.074,.033)
 B(g,0x2a7a66,0,2.024,.135,1.907,3.592,.052,.025)
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   const y=.381+j*1.083
   disk(g,black,.979*s,y,.178,.101,.077)
   bar(g,metal,[.979*s,y,.24],[.752*s,y-.055,.24],.04)
  }
  B(g,signal,s*1.107,2.05,.088,.057,3.651,.055)
  B(g,hot,s*1.108,2.054,.121,.027,3.65,.015)
 }
 disk(g,black,0,2.216,.221,.602,.095)
 disk(g,0x1d526a,0,2.216,.279,.525,.061)
 rim(g,metal,0,2.216,.324,.554,.071);bolts(g,0,2.216,.403,.555,14)
 for(let i=0;i<2;i++)B(g,0x8abccd,-.182+i*.215,2.243,.323,i?.032:.132,.798,.016,.007).rotation.z=-.385
 rim(g,red,0,1.057,.421,.357,.049)
 for(let j=0;j<3;j++)B(g,metal,0,1.057,.415,.055,.707,.055).rotation.z=pi*j/3
 disk(g,iron,0,1.057,.402,.107,.269)
 label(g,0,3.347,.266,1.816,.773,'EXIT','#00833f','#ffffff')
 B(g,hot,0,3.855,.194,1.654,.092,.181,.043)
 for(let k=0;k<12;k++)B(g,k%2?black:yellow,k*.177-.971,.147,.19,.172,.129,.084).rotation.z=.16

 label(g,3.57,-3.04,2.684,5.65,.52,'MARLIN   •   SAT 02','#073446','#f8fbee')
 // Hull flare, rail and anchor pocket form the profile of the support ship.
 const P=[],idx=[],uv=[]
 const rows=[[0,15.74,6.38,5.17],[-.46,15.74,6.296,5.15],[-2.77,15.713,5.371,5.074],[-4.83,15.38,3.224,4.79],[-5.81,14.99,2.316,4.247]]
 for(let j=0;j<rows.length;j++)for(let i=0;i<=40;i++){
   const [y,x,w,z]=rows[j],a=pi*i/40
   P.push(x+w*Math.sin(a),y+.403*Math.sin(a),-3.29+z*Math.cos(a));uv.push(i*.175,j*.34)
   if(j&&i){let n=41*j+i;idx.push(n-42,n-41,n,n,n-1,n-42)}
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
 let tint=marine.clone();tint.side=T.DoubleSide;mesh(g,geo,tint,17.16,0,.742)
 const bow=G(g,17.16,0,.742)
 for(let y of [.41,1.11,1.81]){
   let path=[]
   for(let j=0;j<=20;j++){let a=j*pi/20,x=15.74+6.38*Math.sin(a),z=-3.29+5.17*Math.cos(a)
    path.push([x,y+.41*Math.sin(a),z])
    if(j%2===0&&y===.41)bar(bow,ivory,[x,y-.03+.41*Math.sin(a),z],[x,1.81+.41*Math.sin(a),z],.053)
   }
   stroke(bow,y<.5?metal:ivory,.062,...path)
 }
 const deck=mesh(bow,new T.CircleGeometry(1,60,-pi/2,pi),iron,15.735,.034,-3.29)
 deck.rotation.x=-pi/2;deck.scale.set(6.35,5.14,1)
 for(let x of [16.751,18.25]){
  C(bow,iron,x,.541,-3.33,.459,.962);C(bow,metal,x,1.061,-3.33,.578,.135)
  for(let j=0;j<5;j++)O(bow,wood,x,.219+j*.139,-3.33,.471,.065)
 }
 // Rail and hoses outside the cabin, not attached to the lens.
 for(let i=0;i<3;i++){
  const a=-19.523-i*.409
  stroke(g,i?iron:yellow,.041,[a+17.16,4.43,-1],[a+17.16,4.1,-1],[a+17.16,1.75,-1],[a+16.8,.111,-1])
 }
 return t=>{g.visible=t<4.04||t>9.1&&t<15.18}
}

export function pipeline(reef){
 const run=G(reef,0,0,-1.62),randomize=random(4117)
 const steel=new T.MeshStandardMaterial({color:0x185474,metalness:.36,roughness:.55,...relief('steel',4,2)})
 const pipe=(x,len,r,m)=>{
  let o=C(run,m,x+len/2,1.068,0,r,len,r,48);o.rotation.z=pi/2;return o
 }
 pipe(-1.64,128,.879,steel)
 stroke(run,steel,.88,[-126,1.068,-3.69],[-24,1.068,-3.69],[-6,1.068,-3.69],[-3.22,1.068,-3.51],[-2.51,1.068,-2.46],[-1.98,1.068,-.631],[-1.62,1.068,0])
 for(let i=0;i<27;i++){
  const x=4.79+4.481*i
  pipe(x,.384,.954,iron);pipe(x+.057,.274,.973,yellow)
  for(let q of [-.11,.446])pipe(x+q,.052,.913,metal)
  if(i%2===0){
   B(run,iron,x+.17,.139,0,.948,.252,3.25,.061)
   for(let d of [-1,1]){
    B(run,metal,x+.17,.432,d*.843,.604,.621,.152,.04).rotation.x=d*.279
    C(run,metal,x+.17,.29,d*1.29,.091,.173,.091,6)
   }
  }
 }
 for(let i=0;i<14;i++){
   const x=-7-i*5.5
   bar(run,iron,[x,1.068,-3.69],[x+.446,1.068,-3.69],.945)
   bar(run,yellow,[x+.1,1.068,-3.69],[x+.349,1.068,-3.69],.961)
 }
 const sand=new T.MeshStandardMaterial({color:0x9d8c6d,roughness:.97,...relief('rock',38,18)})
 const terrain=new T.PlaneGeometry(254,154,250,128),p=terrain.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getY(i)
  p.setZ(i,.112*Math.sin(x*1.23+.672*z)+.24*Math.cos(z*.51+.43*x)+randomize()*.127-.546)
 }
 terrain.computeVertexNormals();mesh(reef,terrain,sand).rotation.x=-pi/2
 const stone=new T.IcosahedronGeometry(1,1),rocks=new T.InstancedMesh(stone,rock,918),obj=new T.Object3D()
 for(let j=0;j<918;j++){
   const x=randomize()*103-43,z=(6+randomize()*34)*(j%2?1:-1)-2,s=.178+randomize()**3*1.91
   obj.position.set(x,-.46,z);obj.scale.set(s,.38*s+randomize()*.46,s*(.74+randomize()));obj.rotation.set(.11,randomize()*pi,.13)
   obj.updateMatrix();rocks.setMatrixAt(j,obj.matrix)
 }
 reef.add(rocks)
 // Split repair sleeve with two clamping bands. The wrench engages a real hex.
 const sleeve=G(run,.75,1.068,0)
 const shellMat=yellow.clone();shellMat.side=T.DoubleSide
 const lid=G(sleeve)
 for(let side of [0,1]){
  const part=side?lid:sleeve
  const shell=mesh(part,new T.CylinderGeometry(.995,.995,1.515,56,1,true,side?0:pi,pi),shellMat)
  shell.rotation.z=pi/2
  for(let k of [-1,1]){
   const band=mesh(part,new T.CylinderGeometry(1.019,1.019,.097,54,1,true,side?0:pi,pi),iron)
   band.rotation.z=pi/2;band.position.x=k*.644
  }
  B(part,side?yellow:iron,0,side?.057:-.057,1.037,1.56,.113,.265,.028)
 }
 for(let x of [-.61,0,.61]){
  C(sleeve,metal,x,-.034,1.101,.067,.566,.067,16)
  C(lid,iron,x,.181,1.101,.106,.128,.106,6)
 }
 // upper lug carries the face-on bridge bolt
 B(lid,iron,0,.678,.832,1.021,.485,.331,.052)
 for(let k of [-1,1])disk(lid,metal,k*.384,.686,1.038,.071,.127)
 const socket=G(lid,0,.683,1.093)
 disk(socket,black,0,0,-.028,.232,.109)
 let nut=C(socket,metal,0,0,.155,.186,.341,.186,6);nut.rotation.x=pi/2
 disk(socket,black,0,0,.341,.108,.03);B(socket,ivory,0,0,.361,.122,.041,.014)
 const ratchet=G(socket,0,0,.224)
 rim(ratchet,metal,0,0,0,.233,.073)
 rim(ratchet,red,0,0,.054,.24,.035)
 B(ratchet,metal,-.578,0,0,.781,.146,.106,.051)
 B(ratchet,red,-.881,0,0,.53,.184,.142,.065)
 for(let i=0;i<5;i++)B(ratchet,black,-1.063+.091*i,0,.003,.019,.191,.147,.008)
 const grip=G(ratchet,-.914,0,.042)
 // Weathered weld beads, rust scabs and clusters of limpet shells.
 const rust=steel.clone();rust.color.set(0x78422b);rust.roughness=.89
 const chalk=ivory.clone();chalk.color.set(0xc3ad88)
 const scale=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),rust,420)
 const shells=new T.InstancedMesh(new T.CylinderGeometry(.35,1,1,8),chalk,320)
 const crowns=new T.InstancedMesh(new T.CylinderGeometry(.25,.26,1,8),iron,320)
 run.add(scale,shells,crowns)
 for(let i=0;i<420;i++){
   const a=.68*Math.sin(Math.floor(i/13)*1.79)+.36*randomize(),x=2.78+Math.floor(i/13)*.412+.459*randomize()
   const sn=Math.sin(a),cs=Math.cos(a),w=.018+.072*randomize()
   obj.position.set(x,1.068+.871*sn,cs*.871);obj.rotation.set(-a,0,0);obj.scale.set(w*1.53,.723*w,.028)
   obj.updateMatrix();scale.setMatrixAt(i,obj.matrix)
   if(i<320){
    obj.position.set(x,1.068+.902*sn,cs*.902);obj.rotation.x=pi/2-a;obj.scale.set(.562*w,.773*w,.562*w)
    obj.updateMatrix();shells.setMatrixAt(i,obj.matrix)
    obj.position.y+=sn*w*.344;obj.position.z+=cs*w*.344;obj.scale.y=.013
    obj.updateMatrix();crowns.setMatrixAt(i,obj.matrix)
   }
 }
 const leak=G(run,1.209,1.257,1.235)
 const mist=mesh(leak,new T.ConeGeometry(.293,2.73,21,1,true),basic(0xafedff,{transparent:true,opacity:.166,depthWrite:false,blending:T.AdditiveBlending}))
 mist.rotation.z=pi;mist.position.set(0,1.365,.101)
 const seam=glow(leak,0,.026,.004,.542,.128,0xb1f4ff,.67)
 const jets=Array.from({length:56},(_,i)=>{
  const a=G(leak)
  rim(a,0x99eafc,0,0,0,.072,.009)
  S(a,hot,-.023,.029,.061,.018)
  return a
 })
 const lamp=disk(lid,red,.632,.516,.942,.092,.108)
 const glowLamp=glow(lid,.632,.516,1.017,.71,.71,0xff5b23)
 label(run,.76,.617,.99,1.13,.241,'LINE   017','#ffcc49','#092442')
 return {grip,lid,socket,ratchet,update(t){
   const pulse=ease(5.44,5.82,t)+ease(5.992,6.327,t)+ease(6.506,6.887,t)
   const relax=ease(5.82,5.992,t)+ease(6.327,6.506,t)
   const done=pulse/3
   const flow=1-ease(6.364,6.884,t)
   mist.scale.set(.71+.26*Math.sin(t*24),flow,flow)
   mist.position.y=1.365*flow;mist.material.opacity=flow*(.128+.048*Math.sin(t*26))
   mist.rotation.z=pi+.086*Math.sin(t*14)
   seam.material.opacity=.69*flow
   lid.position.y=.193*(1-done);ratchet.rotation.z=-.407+.913*(pulse-relax)
   socket.rotation.z=.915*pulse;ratchet.rotation.z-=socket.rotation.z;socket.position.z=1.103-.061*done
   lamp.material=done>.984?green:scarlet;glowLamp.material.color.set(done>.984?0x21ffa9:0xf84a13)
   jets.forEach((a,i)=>{
    const f=(t*1.26+i*.1381)%1,strength=1-ease(6.398,6.85,t-f*.487)
    a.position.set(.189*Math.sin(i*7+f*10)*(.25+f),f*3.88,.13+.251*Math.cos(i*49)*f)
    a.scale.setScalar(strength*(.182+.842*Math.sin(pi*f))*(.44+.257*(i%3)));a.visible=strength>.01
   })
 }}
}
const green=basic(0x1bff7e),scarlet=basic(0xff3926)
// Surface supplied helmet with a brass faceplate, exhaust valves, comms,
// reserve cylinder and umbilical. All gear rides the same head and body rig.
export function helmetKit(diver,dl,dr){
 const helmet=G(diver.head),pack=G(diver.body)
 const shell=new T.MeshStandardMaterial({color:0xffb607,roughness:.292,metalness:.287,...relief('steel')})
 const crown=mesh(helmet,new T.SphereGeometry(.785,60,35,0,tau,.783,pi-.783),shell)
 crown.rotation.x=pi/2;crown.scale.y=.953
 rim(helmet,black,0,0,.399,.663,.089)
 rim(helmet,shell,0,0,.434,.691,.084)
 rim(helmet,metal,0,0,.488,.627,.039)
 bolts(helmet,0,0,.53,.689,14)
 const glass=disk(helmet,new T.MeshPhysicalMaterial({transparent:true,opacity:.084,color:0x7ee7fe,depthWrite:false,roughness:.07,clearcoat:1}),0,0,.547,.599,.01)
 for(let k of [-1,1]){
  disk(helmet,iron,k*.728,.012,.041,.156,.384)
  disk(helmet,shell,k*.731,.012,.279,.124,.125)
  disk(helmet,metal,k*.731,.012,.355,.071,.058)
  disk(helmet,black,k*.361,-.522,.545,.109,.148)
  disk(helmet,metal,k*.361,-.522,.627,.082,.035)
  for(let i=-1;i<=1;i++)B(helmet,black,k*.361+.033*i,-.522,.647,.014,.093,.01)
 }
 disk(helmet,black,0,.751,.31,.169,.354);disk(helmet,metal,0,.751,.498,.151,.082)
 disk(helmet,hot,0,.751,.542,.11,.041);glow(helmet,0,.75,.6,.781,.81,0xffedc6,.31)
 C(helmet,black,0,-.638,0,.478,.139,.462);C(helmet,shell,0,-.686,0,.49,.08)
 stroke(helmet,black,.053,[-.362,-.513,.595],[-.754,-.574,.481],[-.834,-.205,.103],[-.741,-.114,-.152])
 C(pack,oxide,-.437,2.02,-.315,.164,.877)
 for(let y of [1.721,2.229])C(pack,iron,-.437,y,-.315,.177,.071)
 C(pack,metal,-.437,2.533,-.315,.074,.162)
 stroke(pack,yellow,.036,[-.448,2.493,-.32],[-.63,2.597,-.422],[-.565,2.835,-.069])
 const gloves=[dl,dr].map(hand=>{let a=G(hand);S(a,black,0,0,0,.138,.123,.124);S(a,yellow,0,.022,.068,.103,.094,.071);S(a,black,.091,.048,.051,.056);return a})
 const boots=diver.feet.map(foot=>{let a=G(foot);B(a,black,0,.051,.104,.168,.139,.354,.061);B(a,iron,0,.005,.104,.179,.051,.354,.019);return a})
 const cord=G(diver.root)
 const hose=Array.from({length:28},(_,j)=>C(cord,j%4?yellow:iron,0,0,0,.032,1,.032,10))
 return t=>{
  const equipped=t>3.83&&t<10.54,seal=1-ease(10.232,10.54,t)
  for(let g of [helmet,pack,...gloves,...boots]){g.visible=equipped;g.scale.setScalar(.0001+seal)}
  diver.hat.scale.setScalar(.001+1-ease(3.87,4.06,t)+ease(10.3,10.561,t))
  if(t>4.48&&t<7.55)diver.root.parent.userData.helmetLamp?.(helmet.localToWorld(V(0,.75,.565)))
  const u=ease(7.01,7.82,t)
  cord.visible=equipped&&t<7.875
  if(!cord.visible)return
  const start=diver.root.worldToLocal(helmet.localToWorld(V(-.705,.017,-.129)))
  const curve=new T.CatmullRomCurve3([start,V(-1.18+u*.34,2.76,-.256),V(-1.68+u*.62,1.18+u*.49,-.328),V(-2.57+u*1.6,1.68,-.393),V(-2.828+u*1.88,2.739,-.501)])
  hose.forEach((o,j)=>{
   const a=curve.getPoint(j/28),b=curve.getPoint((j+1)/28),v=b.clone().sub(a)
   o.position.copy(a).lerp(b,.5);o.scale.y=v.length()+.012;o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
  })
  cord.position.copy(start).multiplyScalar(ease(7.52,7.875,t));cord.scale.setScalar(1-ease(7.52,7.875,t))
 }
}

// Location straps leave the lower caption track and hands unobstructed.
export function overlay(ctx,t,{W,H}){
 const slates=[[0,1.12,'DIVE SUPPORT VESSEL','DSV MARLIN'],[1.17,3.31,'PRESSURE CHAMBER','ON DECK'],[4.28,5.57,'100 m BELOW SEA LEVEL','SUBSEA PIPELINE']]
 for(const [a,b,title,where] of slates){
  if(t<a||t>b)continue
  const alpha=(a?ease(a,a+.126,t):1)*(1-ease(b-.143,b,t))
  ctx.save();ctx.globalAlpha=alpha;ctx.translate(W*.071,H*.105-11*(1-alpha))
  ctx.font='900 48px "DejaVu Sans",sans-serif'
  const width=ctx.measureText(title).width+64
  ctx.fillStyle='rgba(3,21,34,.86)';ctx.fillRect(0,0,width,132)
  ctx.fillStyle='#ffc22d';ctx.fillRect(0,0,10,132)
  ctx.fillStyle='#fff';ctx.fillText(title,34,104)
  ctx.font='bold 27px "DejaVu Sans",sans-serif';ctx.fillStyle='#ffc22d';ctx.fillText(where,36,41)
  ctx.restore()
 }
}

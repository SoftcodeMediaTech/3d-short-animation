import * as T from 'three'
import {group,box,ball,mesh,mat,lit,ring,metal,cyl,bar,sign,label,text,worn,seed,shadow,batch,texture,V,pi,ease,lerp} from './environment/kit.js'
import {place,surface} from './environment/index.js'
export {T,group,box,ball,mesh,mat,lit,ring,metal,cyl,bar,sign,label,text,worn,seed,shadow,batch,texture,V,pi,ease,lerp,place,surface}
export const ink=0x17223a, cream=0xffedc6, gold=metal(0xf2af45), alloy=metal(0x526587),dark=metal(0x192841),blue=lit(0x65faff),hot=lit(0xff4331),sunny=lit(0xffcd67),jade=lit(0x71ff8a)
export const S=Math.sin,C=Math.cos,Q=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t), on=(o,t,a,b)=>o.visible=t>=a&&t<b
export const scr=(p,x,y,z,w,h,str,bg='#102b40',fg='#90ffff')=>label(p,x,y,z,w,h,str,bg,fg)
export function disc(p,m,x,y,z,r,d=.03){const o=cyl(p,m,x,y,z,r,d,r,36);o.rotation.x=pi/2;return o}
export function tube(p,m,a,b,r){let obj=bar(p,m,a,b,r);return (a,b)=>{let v=V(...b).sub(V(...a));obj.position.fromArray(a).addScaledVector(v,.5);obj.scale.y=v.length();obj.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())}}
export function aura(p,color,x,y,z,w,h){
 let map=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.23,'#ffffff76');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,128,128)})
 let o=new T.Sprite(new T.SpriteMaterial({color,map,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,1);return o
}
export function weave(c,n=3){
 const m=worn(c,'rock',n,n);m.name='MAT_woven';m.normalScale.set(.15,.15);m.roughness=.91
 const tex=texture(256,256,g=>{const r=seed(378);g.fillStyle='#e4dfdb';g.fillRect(0,0,256,256);for(let i=0;i<256;i+=2)for(let j=0;j<256;j+=3){g.fillStyle='rgba(255,255,255,'+r()*.67+')';g.fillRect(i,j,1,2);g.fillStyle='rgba(30,10,50,'+r()*.16+')';g.fillRect(i+1,j,1,1)}});tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(n,n);m.map=tex;return m
}
export function tv(p,x,y,z,w,h){
 const a=group(p,x,y,z)
 box(a,dark,0,0,0,w+.12,h+.12,.11,.05)
 box(a,ink,0,0,.06,w,h,.03,.013)
 for(const s of [-1,1])box(a,gold,s*w*.38,-h*.5-.08,0,.04,.11,.24)
 const panel=sign(a,0,0,.081,w,h,(c,W,H)=>{
 const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#14264c');g.addColorStop(1,'#c85538');c.fillStyle=g;c.fillRect(0,0,W,H)
 c.fillStyle='#ffb853';c.beginPath();c.arc(W*.6,H*.55,H*.38,0,7);c.fill()
 for(let i=0;i<2;i++){c.fillStyle=i?'#11203c':'#703554';c.beginPath();c.moveTo(0,H);for(let j=0;j<41;j++)c.lineTo(j*W/40,H*(.62+i*.14+S(j*.7+i)*.09+S(j*2.3)*.04));c.lineTo(W,H);c.fill()}
 text(c,'ORBIT',W*.4,H*.37,H*.23,'#fff4cc');text(c,'03   /   17',W*.4,H*.56,H*.08,'#fff4cc')})
 const glare=aura(a,0xffeaa0,0,0,.135,w*1.45,h*1.5)
 return {a,glare}
}
export function home(room,cast){
 const p=group(room),house=group(p),outside=group(p),r=seed(325)
 const wood=surface('timber',0xffc290,3,1,.65),walnut=surface('timber',0xc27b55,2,1),wall=surface('stucco',0xeac6a3,4,2),bricks=surface('brick',0xffefe9,2,2),white=surface('stucco',0xfff2cb)
 const fabric=weave(0xb44732),darkblue=0x224354
 // Daylight cuts through the living-room bay.
 box(house,wood,1,-.103,.9,9,.218,6.65)
 for(let j=0;j<16;j++)box(house,0x62392a,1,.0069,-2.25+j*.44,9,.004,.008)
 box(house,wall,-2.53,1.72,-1.6,2.26,3.5,.18)
 box(house,wall,3.56,1.72,-1.6,4.32,3.5,.18)
 box(house,bricks,0,.37,-1.6,2.83,.8,.19)
 box(house,bricks,0,3.2,-1.6,2.86,.62,.19)
 for(const x of [-1.43,0,1.43])box(house,white,x,1.85,-1.48,.075,2.24,.2)
 for(const y of [.78,2.56,2.95])box(house,white,0,y,-1.48,3,.075,.23)
 box(house,walnut,0,.735,-1.38,3.19,.12,.41,.024)
 for(const d of [-1,1]){
 for(let j=0;j<7;j++)cyl(house,fabric,d*(1.28+j*.068),1.78,-1.21,.073,2.49,.09,12)
 for(let j=0;j<4;j++)box(house,white,1.88+d*.432,1.64+j*.011,-1.42,.028,.92,.04)
 }
 bar(house,gold,[-1.94,3.05,-1.2],[1.94,3.05,-1.2],.026)
 for(const d of [-1,1])ball(house,gold,d*1.96,3.05,-1.2,.071)
 box(house,wood,0,.116,-1.45,7,.21,.23)
 // Open door, number plate and bell.
 const door=group(house,-2.54,0,-1.41)
 for(const d of [-1,1])box(door,walnut,d*.63,1.2,0,.1,2.4,.15)
 box(door,walnut,0,2.41,0,1.36,.11,.15)
 box(door,darkblue,0,1.18,0,1.18,2.35,.09,.025)
 for(const d of [-1,1])for(let y of [.66,1.74])box(door,0x416573,d*.27,y,.055,.46,.92,.033,.016)
 ball(door,gold,.45,1.06,.132,.06);scr(door,0,1.74,.096,.43,.18,'317','#142238','#ffdb85')
 box(door,dark,.81,1.24,.1,.13,.21,.07,.025);disc(door,sunny,.81,1.24,.15,.036)
 // Rug with stepped chevrons.
 box(house,weave(0xd47843),0,.015,.65,3.68,.021,2.25,.01)
 sign(house,0,.027,.65,3.64,2.21,(c,w,h)=>{
 c.fillStyle='#bf5e39';c.fillRect(0,0,w,h);c.strokeStyle='#f7c583';c.lineWidth=5
 for(let i of [8,17,41])c.strokeRect(i,i,w-2*i,h-2*i)
 for(let j=0;j<9;j++)for(let k=0;k<5;k++){c.save();c.translate(w*.108+j*w*.098,h*.17+k*h*.165);c.rotate(pi*.25);c.fillStyle=(k+j)%2?'#3b5261':'#ffd994';c.fillRect(-18,-18,36,36);c.strokeRect(-22,-22,44,44);c.restore()}}).rotation.x=-pi/2
 // Reading lamp, numbered spines, side table and wall art.
 cyl(house,gold,1.69,.91,-.88,.025,1.82);cyl(house,dark,1.69,.038,-.88,.235,.076)
 cyl(house,mat(0xffc374,.75,0,{emissive:0xff973e,emissiveIntensity:.45}),1.69,1.95,-.88,.204,.45,.355,36)
 for(const y of [1.73,2.17])cyl(house,gold,1.69,y,-.88,y<2?.357:.21,.018)
 aura(house,0xff883f,1.69,1.73,-.81,1.34,1.4).material.opacity=.33
 box(house,walnut,2.42,.64,-1.12,1.12,1.27,.57,.024)
 for(let j=0;j<3;j++){box(house,ink,2.42,.23+j*.388,-.83,1,.341,.037)
 for(let k=0;k<13;k++)box(house,[cream,0x407c83,0xd46c43,0xe3ab46,0x466282][k%5],1.97+.074*k,.08+j*.388+r()*.025+.13,-.79,.061,.243+r()*.052,.15)}
 box(house,walnut,2.44,2.08,-1.45,.92,1.21,.1)
 sign(house,2.44,2.08,-1.39,.826,1.117,(c,w,h)=>{c.fillStyle='#edc188';c.fillRect(0,0,w,h);for(let i=0;i<5;i++){c.fillStyle=['#c34924','#fff1b7','#396070','#334158','#1a2340'][i];c.beginPath();c.arc(w*.47,h*(.32+i*.105),w*(.26+.022*i),0,7);c.fill()}text(c,'PACIFIC',w*.5,h*.93,61,'#252638')})
 place(house,'hosta',{at:[2.38,1.28,-1.12],scale:.79});place(house,'hosta',{at:[-1.67,.01,-.64],scale:1.09,variant:1})
 const set=tv(p,-2.41,1.04,.14,1.12,.704);set.a.rotation.y=.56
 box(house,walnut,-2.41,.28,.14,1.48,.54,.55,.05).rotation.y=.56
 // Kitchen.
 for(let j=0;j<4;j++){
 const x=3.39+j*.58
 box(house,0x3f8583,x,.46,-1.06,.565,.92,.82,.018)
 box(house,0x54988b,x,.46,-.636,.484,.81,.044,.012)
 box(house,gold,x,.756,-.6,.2,.023,.029)
 box(house,darkblue,x,2.06,-1.24,.56,.88,.45,.012)
 }
 box(house,white,4.25,.948,-1.03,2.37,.085,.94,.018)
 const cupboard=group(p,3.1,2.04,-.995);box(cupboard,0x619788,.29,0,0,.56,.87,.05,.02);box(cupboard,gold,.51,-.211,.053,.027,.23,.041)
 for(let j=1;j<=3;j++){box(house,0x619788,3.39+j*.58,2.04,-.995,.56,.87,.05,.02);box(house,gold,3.59+j*.58,1.82,-.939,.027,.23,.041)}
 for(let j=0;j<4;j++){cyl(house,[cream,0x418190,0xb95333,cream][j],4.52+j*.23,1.145,-.99,.092,.31);cyl(house,gold,4.52+j*.23,1.315,-.99,.095,.043)}
 // Existing Rickclips 1.15 street kit.
 for(const id of ['road','sidewalks','skyline'])place(outside,id)
 const maples=[]
 for(const d of [-1,1]){
 place(outside,'townhouse',{at:[d*5.89,0,-4.75],variant:d+2})
 maples.push(place(p,'maple',{at:[d*3.63,0,3.52],scale:.89,seed:803+d}))
 place(outside,'boxwood',{at:[d*2.56,0,2.3],scale:.68})
 place(outside,'streetlight',{at:[d*6.82,0,3.58]})
 }
 place(outside,'house-317',{at:[0,0,-7.75]});place(outside,'window-flowers',{at:[.68,.807,-1.42],scale:.77})
 place(outside,'hydrant',{at:[2.55,0,3.74]});place(outside,'bus-stop',{at:[-6,0,3.64]})
 place(outside,'car',{at:[5.7,-.11,6.83],variant:1});place(outside,'car',{at:[-5.3,-.11,6.69],variant:3})
 const glass=mat(0xb4e6ff,.04,.22,{transparent:true,opacity:.48,depthWrite:false,side:T.DoubleSide})
 const shards=Array.from({length:88},()=>{const m=mesh(p,new T.TetrahedronGeometry(.079),glass,0,0,0,1,.16,1.53);return [m,r()*2.46-1.23,.86+r()*1.89,r()*2-1,r()]})
 batch(house);batch(outside);maples.forEach(batch)
 return t=>{
  p.visible=t<93||t>234
  if(!p.visible)return
  // The close tracking shot passes behind the right-hand trunk at the open side of the room.
  // Only cull that foreground tree while the lens follows Nate through the kitchen.
  const frame=Math.round(t*30)
  maples[1].visible=frame<7466||frame>=7506
  set.glare.material.opacity=.83-.81*ease(20.13,21.94,t)
  cupboard.rotation.y=-1.79*Q(t,249.82,250.38,252.7,253.46)
  for(const [o,x,y,v,w] of shards){
   const u=t-29.88-.19*w
   o.visible=u>=0&&u<1.42
   if(o.visible){o.position.set(x+u*v,Math.max(.04,y+u*(1.51+w)-5.6*u*u),-1.26+u*(1.3+w));o.rotation.set(u*v*9,7*w+u*4,2*u)}
  }
 }
}

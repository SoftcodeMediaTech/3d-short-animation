import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {place} from './environment/index.js'
import {mountNateWalker} from './NateWalker.js'
import {kitten} from './morning.js'
import {at} from './takeout.js'
function kitchen(room,cast){
 const base=group(room),oak=surface('timber',0xb9713d,1,.34,.58),walnut=surface('timber',0x85482c,.83,.57,.58)
 const stone=surface('stucco',0xf2d5ae,1,.71,.43,.21),paint=surface('stucco',0x27706d,2,.8,.54,.19)
 const porcelain=mat(0xfffae6,.216),teal=mat(0x184a50,.56),coral=mat(0xd5442c,.297),bronze=metal(0xbd713e),moss=mat(0x82aa6f,.59),ice=mat(0xc0e1dd,.21)
 const rng=seed(8522),tile=[mat(0xf3deb4,.31),mat(0x78a8a1,.38)]
 for(let i=-8;i<=8;i++)for(let j=-3;j<=10;j++)box(base,tile[Math.abs(i+j)%2],.578*i,-.036,.578*j,.574,.071,.574,.006)
 box(base,stone,0,1.813,-.624,9.4,3.71,.149)
 box(base,stone,0,3.68,1.7,9.4,.2,5.8).castShadow=false
 for(const d of [-1,1])box(base,stone,d*4.55,1.812,1.7,.12,3.71,5.88)
 for(let i=-8;i<=9;i++)for(let j=0;j<9;j++)box(base,j%2?ice:porcelain,.403*i+.202*(j%2),1.163+.187*j,-.527,.397,.182,.038,.009)
 function stile(x,y,z,w,h,m=paint){
  const p=group(base,x,y,z)
  box(p,m,0,0,0,w,h,.062,.016)
  box(p,teal,0,0,.034,w-.102,h-.12,.015,.007)
  box(p,m,0,0,.046,w-.128,h-.145,.014,.006)
  for(const d of [-1,1]){
   box(p,bronze,-w*.44,d*h*.32,.049,.029,.069,.018,.006)
   cyl(p,alloy,-w*.455,d*h*.32,.063,.01,.064)
  }
  const g=group(p,w*.308,.224*h,.076)
  for(const d of [-1,1])disc(g,gold,0,d*.076,0,.022,.062)
  cyl(g,gold,0,0,.035,.015,.181)
 }
 for(let j=-3;j<4;j++){
  const x=.882*j+.58
  if(j!==0){
   box(base,teal,x,.523,-.041,.88,.99,.89,.023)
   stile(x,.541,j===-1?.383:.438,.866,.94)
  }
  if(j!==-1&&j!==0){
   box(base,teal,x,2.489,-.317,.879,1.259,.39,.017)
   stile(x,2.499,-.083,.869,1.218)
   box(base,oak,x,3.171,-.276,.881,.104,.542,.017)
   box(base,sunny,x,1.871,-.123,.822,.021,.075)
  }
 }
 box(base,walnut,.58,1.046,-.004,6.24,.084,1.026,.023)
 box(base,stone,.58,1.111,.003,6.276,.073,1.046,.019)
 box(base,bronze,.58,1.079,.513,6.241,.011,.011)
 const win=group(base,.135,2.204,-.403)
 sign(win,0,0,0,1.644,1.783,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#65b7df');g.addColorStop(.7,'#fff2c3');g.addColorStop(1,'#79ba82')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let j=0;j<130;j++){
   c.beginPath();c.fillStyle=['#308075','#aad583','#699f66','#e1e89a'][j%4]
   c.arc(w*rng(),h*(.73+.41*rng()),w*(.02+.103*rng()),0,2*pi);c.fill()
  }
 })
 for(let d of [-1,0,1]){
  box(win,cream,.818*d,0,.04,d?.089:.038,1.87,.083,.013)
  box(win,cream,0,.889*d,.04,1.71,d?.083:.038,.079,.009)
 }
 for(let i=0;i<4;i++)box(win,oak,0,.814-.067*i,.119,1.633,.051,.09,.007).rotation.x=.28
 box(win,oak,0,-.937,.101,1.88,.095,.379,.018)
 place(room,'hosta',{at:[.696,1.151,.014],scale:.49,yaw:1.66,seed:365})
 place(room,'hosta',{at:[-2.216,1.15,.046],scale:.64,yaw:.25,seed:857})
 function crock(x,z,r,h,m,cap){
  const g=group(base,x,1.147,z)
  cyl(g,m,0,h*.49,0,r,h*.96,r*.881,32)
  for(let d of [.074,.857,.969])ring(g,cream,0,d*h,0,(.88+.12*d)*r,.008).rotation.x=pi/2
  if(cap){
   cyl(g,oak,0,h,0,r*1.041,.038);ball(g,gold,0,h+.041,0,.03)
   box(g,cream,0,h*.481,r,.117,.07,.008,.004)
  }else{
   cyl(g,teal,0,h*.983,0,r*.84,.006)
   ring(g,m,r,.58*h,0,r*.629,.014)
  }
  shadow(g,0,0,.48,.387,.003,.47)
  return g
 }
 for(let j=0;j<3;j++)crock(1.46+j*.284,-.037,.119,.239+.063*j,[coral,ice,moss][j],true)
 crock(-.436,.252,.083,.186,coral,false)
 const tools=crock(-1.56,.004,.14,.312,ice,false)
 for(let i=-1;i<=1;i++){
  const g=group(tools,0,.243,0);g.rotation.z=i*.414
  cyl(g,oak,0,.187,0,.013,.34)
  ball(g,i?oak:bronze,0,.383,0,.054,.097,.024)
 }
 for(let j=0;j<6;j++){
  cyl(base,j%2?ice:porcelain,-.956,1.168+.031*j,.021,.223,.043,.173,36)
  ring(base,bronze,-.956,1.186+.031*j,.021,.219,.006).rotation.x=pi/2
 }
 for(let j=0;j<2;j++){
  box(base,coral,-3.144,.574+1.102*j,.013,1.117,j?1.032:1.111,1.189,.108)
  box(base,cream,-2.766,.841+.668*j,.636,.073,.45,.109,.035)
  for(let i=0;i<2;i++)disc(base,gold,-2.765,.837+.668*j+.149*(2*i-1),.604,.044,.086)
 }
 for(let j=0;j<4;j++){
  const card=group(base,-3.366+.276*(j%2),.632+.974*Math.floor(j/2)+.11*(j%2),.628)
  card.rotation.z=.27*S(j*8);box(card,cream,0,0,0,.219,.25,.008)
  disc(card,j%2?teal:gold,0,.089,.012,.032)
  for(let i=0;i<3;i++)box(card,ink,0,.018-.037*i,.01,.149-.022*i,.005,.004)
 }
 disc(base,walnut,-3.138,2.732,-.479,.397,.122);disc(base,porcelain,-3.138,2.732,-.402,.35,.046)
 for(let j=0;j<12;j++){
  const tick=group(base,-3.138,2.732,-.369);tick.rotation.z=pi*j/6
  box(tick,ink,0,.298,0,.017,.037,.009)
 }
 bar(base,ink,[-3.138,2.732,-.353],[-3.138,3.009,-.353],.013)
 bar(base,ink,[-3.138,2.732,-.353],[-3.3,2.612,-.353],.017)
 for(let d of [-1,1]){
  const g=group(base,1.865*d,3.013,1.09)
  cyl(g,dark,0,.34,0,.016,.741);cyl(g,bronze,0,0,0,.117,.273,.314,44)
  ball(g,sunny,0,-.14,0,.097)
 }
 for(const layer of [room,cast]){
  const lamp=new T.PointLight(0xffebb7,3.345,4.83);lamp.position.set(.384,2.407,-.012);layer.add(lamp)
  const amber=new T.PointLight(0xffc591,1.412,3.18);amber.position.set(.531,.824,.122);layer.add(amber)
 }
 batch(base)
}
export function pantry(room,cast,v){
 kitchen(room,cast)
 const chef=mountNateWalker(cast,{worldScale:1}),k=kitten(cast)
 const stand=group(room,.58,0,0),bay=group(stand),m=surface('timber',0xd68e57,1,.356,.529),copper=metal(0xd6793c)
 for(const d of [-1,1]){
  box(bay,m,.409*d,.518,-.038,.059,.984,.898,.014)
  box(bay,alloy,.362*d,.103,-.042,.026,.044,.83,.005)
 }
 box(bay,m,0,.529,-.454,.823,.969,.053)
 box(bay,ink,0,.045,-.013,.773,.063,.907,.011)
 box(bay,weave(0xde8a45),.218,.012,1.122,1.339,.023,1.101,.009)
 for(let i=0;i<20;i++)box(bay,cream,-.384+.064*i,.026,1.628,.027,.004,.041)
 const door=group(stand,0,.533,.546)
 box(door,0x256760,0,0,0,.878,.927,.057,.026)
 box(door,m,0,.002,.034,.756,.791,.019,.008)
 disc(door,0x173e47,0,.008,.047,.194,.016)
 disc(door,cream,0,-.044,.061,.081,.007)
 for(let j=-1;j<=1;j++)disc(door,cream,j*.085,.074-.036*Math.abs(j),.063,.032,.007)
 const pull=group(door,-.312,.193,.106)
 for(let d of [-1,1])disc(pull,gold,0,d*.069,-.036,.024,.082)
 cyl(pull,gold,0,0,.019,.019,.179)
 const rail=box(stand,alloy,-.376,.994,.466,1.663,.026,.043,.008)
 const tray=group(stand),bowl=group(tray,0,.158,0)
 for(const d of [-1,1])box(tray,gold,.299*d,.107,-.393,.042,.027,1.252,.008)
 box(tray,m,0,.132,0,.692,.05,.62,.017)
 cyl(bowl,0xb9412c,0,.062,0,.225,.124,.241,54)
 cyl(bowl,cream,0,.123,0,.209,.009,.183,54)
 ring(bowl,0xffbd59,0,.123,0,.22,.018).rotation.x=pi/2
 for(let i=-2;i<=2;i++){
  const g=group(bowl);g.rotation.y=i*.364
  disc(g,cream,0,.063,.237,.021,.01)
 }
 // The outlet telescopes with the tray and lifts clear of the approaching cat.
 const pipe=group(stand),outlet=group(pipe,0,.581,0)
 box(pipe,copper,0,.734,-.441,.131,.111,.918,.021)
 cyl(outlet,copper,0,.061,0,.079,.183,.093)
 cyl(outlet,gold,0,-.037,0,.096,.034)
 cyl(outlet,ink,0,-.057,0,.078,.009)
 const rng=seed(497),bits=[]
 for(let j=0;j<58;j++){
  const level=j<34?0:j<52?1:2,limit=[34,18,6][level],q=j-[0,34,52][level]
  const u=(j+.5)/58,theta=2.39996*j,r=[.18,.129,.067][level]*Math.sqrt((q+.5)/limit)
  bits.push({piece:ball(stand,j%3===0?0xe99940:j%3===1?0x7c3419:0xb85728,0,0,0,.024,.018,.022,true),dx:r*S(theta),dz:r*C(theta),y:.303+.034*level,dt:rng()*.061+.323*u})
 }
 const fur=k.chest.children[0].material
 const nape=ball(k.cat,fur,0,0,0,.115,.162,.103)
 const bib=ball(k.cat,cream,0,0,0,.082,.148,.087)
 const shade=shadow(cast,0,0,1.134,.664,.012,.531),hand=chef.arms.find(o=>o.side==='R').marker
 Object.assign(v,{chef,mouser:k,tray5:tray,pull,bowl,door,chefHand:hand,outlet})
 return t=>{
  const u=Math.min(1,(t-33.8)/1.088),advance=1-(1-u)**1.432
  const stop=ease(34.389,34.91,t),run=t<34.752,op=ease(34.924,35.601,t),hold=Q(t,34.661,34.979,35.598,35.936)
  const out=ease(35.681,36.296,t),serve=ease(36.96,37.219,t)
  const x=-3.046+3.055*advance-.72*op,z=1.396-.53*stop
  door.position.x=-.837*op
  tray.position.z=-.029+1.03*out;pipe.position.z=-.054+1.055*out-.941*serve
  const turn=1.41+1.629*stop-.031*op
  chef(t,x,z,run?'happy':'smug',{pose:run?'run':'rest',heading:turn,y:.006,phase:14.072*(t-32.681)+.48,
   pitch:.166*stop+.322*hold+.073*S(t*6),nod:.341*stop+.104*S(t*5),turn:-.051+.024*C(3*t),
   hands:run?undefined:{R:{target:[-.253,.741+.035*(1-hold),.272+.021*op],kind:'grip',rotation:[-1.127,0,-.319]}}})
  shade.position.set(x,.007,z)
  const home=at(pull)
  const align=Q(t,34.773,34.938,35.617,35.958)
  const delta=home.clone().sub(at(hand))
  chef.root.position.x+=delta.x*align
  chef.root.position.z+=delta.z*align
  shade.position.copy(chef.root.position);shade.position.y=.007
  v.handleGap=home.distanceTo(at(hand))
  const pad=ease(33.516,35.776,t)
  k.play(t,-1.477+2.593*(1-(1-pad)**1.977),.028,1.711-.542*pad,2.849*pad,0,1-pad,1.128*pad)
  k.catHead.rotation.x+=.131*pad+.387*serve+.096*S(t*21)*serve
  k.catHead.position.y+=.201*pad-.043*serve
  k.catHead.position.x+=.039*pad+.077*serve
  k.chest.scale.y+=.42*pad
  k.chest.rotation.z=.226*pad
  k.catHead.rotation.y+=.196*serve
  const below=V(.073,.164,.008),above=k.catHead.position
  const axle=above.clone().sub(below)
  for(const o of [nape,bib]){
   o.position.copy(below).lerp(above,.48)
   o.scale.y=axle.length()*.68
   o.quaternion.setFromUnitVectors(V(0,1,0),axle.normalize())
   axle.copy(above).sub(below)
  }
  bib.position.x+=.051;bib.position.y-=.034
  for(const {piece,dx,dz,y,dt} of bits){
   const f=Math.max(0,Math.min(1,(t-36.247-dt)/.234))
   piece.visible=f>0
   piece.position.set(dx*f,.522+(y-.522)*f*f,1.001+dz*f)
   piece.rotation.z=dt*56+f*4
  }
 }
}

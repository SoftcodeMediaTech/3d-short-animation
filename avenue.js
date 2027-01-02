import {invasion} from './urban.js'
import {T,group,box,bar,ball,cyl,mat,lit,gold,ink,cream,shadow,batch,pi,S,C,ease,lerp,aura,seed,V} from './production.js'
import {mapleAvenue} from './environment/index.js'
import {car} from './environment/vehicles.js'
import {effects} from './environment/effects.js'
import {saucer,jet} from './ships.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
export function build(room,cast,view){
 mapleAvenue(room,cast)
 const advance=invasion(room,cast)
 const burn=effects(cast,{blastAt:1.82,fires:[[-5.75,12.715,.46,1],[5.3,12.64,.43,.94],[12.7,17.4,6.2,1.18],[-23,19,5.7,1.2],[25,9.9,.5,.83],[-2,24,5,1.4],[-25,5.2,1,1.4],[-14,-1,5.7,1.7],[18,-3,5.3,1.7],[-32,8,.51,1.25],[-19,12,.5,.91]]}),r=seed(424)
 for(const [n,x,z] of [[2,-5.7,12.65],[4,5.33,12.7],[0,-6.4,6.48],[1,10,6.44],[3,-13,11.4],[5,13.6,12.8],[1,19,6.4],[4,-19,5.8]]){
  const c=car(cast,n,z);c.drive(x);c.p.rotation.y=(z>10?pi:0)+(r()-.5)*.32
 }
 const fleet=group(cast),flagship=saucer(cast,-6,10,9,7.6,true)
 const sail=group(flagship)
 for(let j=0;j<60;j++){
  const o=group(sail);o.rotation.y=j*pi/30
  box(o,ink,0,-.067,.961,.085,.06,.056,.01)
  box(o,j%5?lit(0x53d9ff):lit(0xff6b24),0,-.074,.992,.061,.014,.006)
  box(o,0x40516b,0,-.174,.47,.033,.036,.174)
 }
 batch(sail)
 const cone=cyl(cast,new T.MeshBasicMaterial({color:0x5cdbff,transparent:true,opacity:.15,depthWrite:false,blending:T.AdditiveBlending}),-6,3,9,.62,6,1.9,48)
 for(let j=0;j<43;j++)saucer(fleet,-8-r()*33,8+r()*14,r()*38-10,.48+r()*1.54)
 batch(fleet)
 const squad=group(cast)
 const troops=Array.from({length:5},()=>imperial(squad))
 const sentries=Array.from({length:8},()=>imperial(cast))
 // The breach is centred on x=-3.74. Keep the forward rank ahead
 // of the flames and the reserves behind them for the street close-up.
 const flanks=[0,1.096,5.935,7.07]
 const column=[0,.291,1.127,5.761,6.967]
 const mob=group(cast)
 const crowd=[[0,.07,2.48,1.04],[1,-1,2.21,.96],[2,1.13,2.34,1],[3,2.18,2.17,1.01],[4,-2.09,2.69,.9]].map(([i,x,z,s])=>{
  shadow(mob,x,z,.83,.54,.009,.72)
  return {person:actor(mob,i),x,z,s,i}
 })
 const fighters=Array.from({length:3},()=>jet(cast))
 const godray=aura(cast,0xffee97,-16,13,9,12,12)
 const lights=[room,cast].map(scene=>[scene.getObjectByName('Sunlight'),scene.getObjectByName('Warm rim'),scene.children.find(o=>o.isHemisphereLight)])
 const vortex=group(cast)
 const lightbelt=Array.from({length:4},(_,i)=>{
  const skin=new T.MeshBasicMaterial({color:0x80eaff,transparent:true,opacity:.36,depthWrite:false,blending:T.AdditiveBlending})
  const q=new T.Mesh(new T.TorusGeometry(1,.017,6,80),skin);q.rotation.x=pi/2;vortex.add(q);return q
 })
 const core=aura(cast,0x5ccfff,0,0,0,5,5)
 const streaks=fighters.map(a=>{
   const vapour=group(a)
   for(let d of [-1,1]){
    const mist=new T.MeshBasicMaterial({color:0xc5dff6,transparent:true,opacity:.28,depthWrite:false})
    ball(vapour,mist,-4.006,.02,d*.97,3.45,.044,.041)
   }
   const vapourCone=cyl(vapour,new T.MeshBasicMaterial({color:0xdff5fa,opacity:.25,transparent:true,depthWrite:false,side:T.DoubleSide}),-.55,0,0,.18,.94,.97,48)
   vapourCone.rotation.z=-pi*.5
   return vapourCone
 })
 view.soldier=troops[0];view.ship=flagship
 return t=>{
  const eclipse=t>=19,planes=t>=27,panic=t>=19&&t<24,streetLevel=t<6
  const shade=eclipse?ease(19.68,21.61,t):0
  mob.visible=streetLevel||panic
  squad.visible=t<6
  for(const [j,[key,rim,fill]] of lights.entries()){
   key.intensity=(j?2.53:3.25)*(1-.93*shade)
   rim.intensity=(j?1.13:.27)+.52*shade
   key.color.set(0xffe1b2).lerp(new T.Color(0x508bda),shade)
   fill.intensity=(j?.92:.68)-.25*shade
   fill.color.set(0xd1e4ff).lerp(new T.Color(0x91bfff),shade)
   const scene=j?cast:room
   scene.fog.color.set(0xe6c8a4).lerp(new T.Color(0x7487ae),shade)
  }
  room.backgroundIntensity=.81-.68*shade
  burn(t);advance(t)
  const grow=ease(19.24,21.89,t)
  fleet.position.x=.51*t;fleet.position.z=S(t*.7)*2
  flagship.visible=!planes
  flagship.position.set(eclipse?-15+grow*14:-9+t*.96,eclipse?14:8.62-.37*Math.min(2.12,t),9)
  flagship.scale.setScalar(eclipse?11+grow*5:7.7);flagship.rotation.y=.18*t
  godray.visible=eclipse&&!planes;godray.material.opacity=1-shade
  cone.visible=t<6;cone.position.x=flagship.position.x;cone.scale.y=(flagship.position.y-1.86)/6
  cone.material.opacity=.17+.07*S(17*t)
  vortex.position.copy(flagship.position);vortex.visible=cone.visible
  core.position.copy(flagship.position);core.position.y-=flagship.scale.x*.266
  core.visible=flagship.visible;core.material.opacity=.46+.08*S(9*t)
  lightbelt.forEach((q,j)=>{const u=(t*.67+j*.25)%1;q.position.y=-2-u*5.1;q.scale.setScalar(.729+u*.94);q.material.opacity=.38*S(pi*u)})
  for(const [j,a] of sentries.entries()){
   a.root.visible=t<6
   if(t<6)a.pose(t,-3.6-flanks[j%4]+1.212*t,-.103,j<4?8.313:11.676,{yaw:pi*.477,walk:.84,phase:j+1.3,s:.924,turn:.168*S(j*2+t*2),lean:.09,nod:.046})
  }
  if(squad.visible)troops.forEach((a,i)=>{
   a.pose(t,-3.58-column[i]+1.22*t,-.103,9.44+(i%2?1.069:0)+.067*t,{yaw:pi*.474,walk:.81,phase:i,turn:-.11+.122*S(3*t+i*2),nod:-.116*ease(1.83,2.19,t)+.048*C(5*t+i),talk:.4+.37*S(8.1*t+i),s:i?.899:1.003})
  })
  if(mob.visible)for(const {person:a,x,z,s,i} of crowd){
   const c=panic?1-ease(20.97+i*.073,21.91+i*.085,t):ease(3.47+i*.137,4.29+i*.137,t),lift=-.316*c,raise=ease(2.81+i*.13,3.64+i*.13,t)
   const y=1.569+1.55*lift+(panic?.08*S(t*12+i):0),hands={}
   for(const d of [-1,1])hands[d>0?'L':'R']={target:[d*(.35+.067*S(t*5+i)),lerp(.817,y,raise),.189],rotation:[2.8-2.68*raise,-d*.35,-d*.21],kind:'open'}
   a(t,x,z,panic?'yikes':c>.66?'worry':t>2.8+i*.16?'surprise':'doubt',{scale:s,pose:'rest',heading:-x*.156,lift,pitch:.32*c,turn:.12*S(t*2.5+i),nod:panic?-.5+.17*S(t*8+i):-.16+.34*c,tilt:.08*S(i+t*4),hands,speak:panic?.9:.32,feet:{L:[.121,.108,-.24*c],R:[-.111,.108,-.185*c]}})
  }
  fighters.forEach((a,i)=>{
   a.visible=planes;streaks[i].material.opacity=.268*Math.exp(-Math.pow((t-28.58-.2625*i)/.158,2))
   if(planes){a.scale.setScalar(1.66);a.position.set(-19.9+(t-27.71)*24-i*6.3,6.11+i*.73,8.7+(i===1?3:i===2?-3:0));a.rotation.x=-.15+.2*S(t*3+i)}
  })
 }
}

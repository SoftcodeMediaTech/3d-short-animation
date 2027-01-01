import {T,group,box,bar,ball,cyl,mat,lit,gold,ink,cream,shadow,batch,pi,S,C,ease,lerp,aura,seed,V} from './production.js'
import {street} from './street.js'
import {car} from './vehicles.js'
import {effects} from './fire.js'
import {saucer,jet} from './ships.js'
import {actor} from './people.js'
import {imperial} from './legion.js'
export function build(room,cast,view){
 street(room,cast)
 const burn=effects(cast),r=seed(424)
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
 const mob=group(cast)
 const crowd=[[0,.07,2.48,1.04],[1,-1,2.21,.96],[2,1.13,2.34,1],[3,2.18,2.17,1.01],[4,-2.09,2.69,.9]].map(([i,x,z,s])=>{
  shadow(mob,x,z,.83,.54,.009,.72)
  return {person:actor(mob,i),x,z,s,i}
 })
 const fighters=Array.from({length:3},()=>jet(cast))
 const godray=aura(cast,0xffee97,-16,13,9,12,12)
 const lights=[room,cast].map(scene=>[scene.getObjectByName('Sunlight'),scene.getObjectByName('Warm rim'),scene.children.find(o=>o.isHemisphereLight)])
 return t=>{
  const eclipse=t>=19,planes=t>=27,panic=t>=21.92&&t<24,streetLevel=t>=2.74&&t<5.84
  const shade=eclipse?ease(19.68,21.61,t):0
  mob.visible=(streetLevel&&t<5.33)||panic
  squad.visible=t<5.33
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
  burn(t<2.74?t+7.65:3+t*.67%4)
  const grow=ease(19.24,21.89,t)
  fleet.position.x=.51*t;fleet.position.z=S(t*.7)*2
  flagship.visible=!planes
  flagship.position.set(eclipse?-15+grow*14:-9+t*.96,eclipse?14:8.62-.37*t,9)
  flagship.scale.setScalar(eclipse?11+grow*5:7.7);flagship.rotation.y=.18*t
  godray.visible=eclipse&&!planes;godray.material.opacity=1-shade
  cone.visible=t<2.74;cone.position.x=flagship.position.x;cone.scale.y=(flagship.position.y-1.86)/6
  cone.material.opacity=.17+.07*S(17*t)
  if(squad.visible)troops.forEach((a,i)=>{
   const places=[[-1.55,1.36],[.74,1.18],[1.9,1.25],[-3.05,2.37],[3.17,2.61]][i]
   if(t<2.74)a.pose(t,-3.58-i*1.39+1.22*t,-.103,9.82+(i%2?1.35:-.29)+.086*t,{yaw:pi*.474,anger:1,walk:.81,phase:i,turn:-.24,s:i?.89:1.03})
   else a.pose(t,places[0],0,places[1],{yaw:-places[0]*.13,anger:1,s:.935,turn:.25*S(i*2+t*2),lean:.08,nod:.16,R:[.33,.025,.48],L:[-.35,-.24,.19]})
  })
  if(mob.visible)for(const {person:a,x,z,s,i} of crowd){
   const c=panic?0:ease(3.47+i*.137,4.29+i*.137,t),lift=-.316*c,raise=ease(2.81+i*.13,3.64+i*.13,t)
   const y=1.228+lift+(panic?.08*S(t*12+i):0),hands={}
   for(const d of [-1,1])hands[d>0?'L':'R']={target:[d*(.35+.067*S(t*5+i)),lerp(.708,y,raise),.189],rotation:[-2.56,d*.63,-d*.21],kind:'open'}
   a(t,x,z,panic?'yikes':c>.66?'worry':'surprise',{scale:s,pose:'rest',heading:-x*.156,lift,pitch:.32*c,turn:.12*S(t*2.5+i),nod:panic?-.5+.17*S(t*8+i):-.16+.34*c,tilt:.08*S(i+t*4),hands,speak:panic?.9:.32,feet:{L:[.121,.108,-.24*c],R:[-.111,.108,-.185*c]}})
  }
  fighters.forEach((a,i)=>{
   a.visible=planes
   if(planes){a.scale.setScalar(1.66);a.position.set(-19.9+(t-27.71)*24-i*6.3,6.11+i*.73,8.7+(i===1?3:i===2?-3:0));a.rotation.x=-.15+.2*S(t*3+i)}
  })
  if(t<1.47){
   const u=t/1.47
   view([5.43-u*1.17,1.00+u*.15,10.27-u*.46],[-5,3.70-.66*u,9.38],49-2*u,.042-.067*u)
  }else if(t<2.74){
   const u=t-1.47
   view([2.41+u*.46,1.19-.16*u,10.61],[-1.81,1.03+.12*u,9.47],36+1.5*u,.018*S(25*t)*(1-ease(1.77,2.59,t)))
  }else if(t<5.33){
   const u=ease(3.32,4.84,t)
   view([1.14-(t-2.74)*.78,1.15-.73*u,6.16+.47*u],[.07,1.12-.335*u,2.36],31+3*u)
  }else if(t<6){
   view([.69,1.298,3.69-(t-5.33)*2.3],[.28,1.331,.07],42)
  }else if(t<21.92){
   const u=t-19.26;view([2.1,1.03+u*.45,6.46],[-8,7.61+u,9.65],59,.05-.02*u)
  }else if(t<24){
   const u=t-21.92
   view([-.46+u*.371,1.75+.17*S(u*6),3.89],[.032,1.41,2.39],33-2.24*u,.039*S(u*5))
  }else{
   const u=ease(28.15,29.04,t)
   view([0,2.05,3.87],[-9+18*u,6.65,8.97],59,-.09+.18*u+.006*S(t*64))
  }
 }
}

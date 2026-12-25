import {T,V,pi,group,mesh,cyl,rod,box,ring,ball,ease,clip} from './king/studio.js'
import {painted,pack,barrel,C,S} from './bahan.js'
import {aim,pos,sailor} from './awak.js'
export function drawChain(t){
 return .331*(ease(12.23,13.15,t)+ease(13.4,14.32,t)+ease(14.56,15.48,t))
}
export function quay(cast,m,links){
 const pier=group(cast)
 for(let x=-22.72;x<-14.49;x+=.239){
  box(pier,x%1<-.5?m.wood:m.cherry,x,.406,.01,.235,.159,3.14)
  for(let z of [-1.35,1.35])cyl(pier,m.metal,x,.491,z,.014,.012,.014,7)
 }
 for(let z of [-1.33,1.33]){
  box(pier,m.timber,-18.63,.216,z,8.44,.236,.221)
  for(let i=0;i<6;i++){
   const x=-22.49+1.566*i
   cyl(pier,m.timber,x,.008,z,.098,1.571,.143,10)
   for(let k=0;k<3;k++)ring(pier,m.rope,x,.581+.044*k,z,.106,.023)
  }
 }
 barrel(pier,m,-21.89,.49,-.66,.76)
 barrel(pier,m,-21.12,.49,-.98,.62)
 // The roller carries the weight of the iron where it meets the quay.
 for(let z of [.32,1.02]){
  box(pier,m.timber,-14.53,.741,z,.33,.53,.121)
  cyl(pier,m.metal,-14.53,.88,z,.062,.274,.062,14).rotation.x=pi/2
 }
 const roller=group(cast,-14.53,.88,.674)
 cyl(roller,m.wood,0,0,0,.156,.565,.156,20).rotation.x=pi/2
 for(let d of [-1,1])ring(roller,m.metal,0,0,d*.235,.155,.021).rotation.x=0
 box(pier,m.timber,-22.21,.74,.67,.427,.78,.427)
 for(let j=0;j<5;j++)ring(pier,m.rope,-22.21,.768+.058*j,.282,.039)
 pack(pier);painted(pier);painted(roller)
 const team=[]
 for(let i=0;i<6;i++){
  const actor=sailor(cast,m,8+i,true)
  const link=links[69-60+i*3]
  const left=group(link,-.157,.065,0),right=group(link,.157,.065,0)
  team.push({actor,left,right,link,i})
 }
 return {lead:team[3].actor,iron:team[3].link,team,move(t,contact){
  const dist=drawChain(t)
  roller.rotation.z=dist/.156
  for(const {actor,left,right,link,i} of team){
   const u=t-.022*i,cycle=(u-12.21)*Math.PI*2/1.17
   const effort=(.5-.5*C(cycle))*(ease(12.05,12.41,t)-ease(15.45,15.83,t))
   const stride=clip((dist+.05)/.993)*3*pi
   const x=link.position.x+.085-.205*effort
   const focus=t<12.73+.035*i?'doubt':t<13.43+.03*i?'rage':t<13.95+.018*i?'talk':t<14.65+.019*i?'rage':t<15.34?'doubt':'grin'
   actor(t,x,.254+.014*S(i*4),focus,{
    scale:.483+.008*C(i*3),y:.485,stance:.154,
    yaw:.39+.05*S(i),pitch:.23-.28*effort,lean:.075+.195*effort,
    nod:.23+.17*C(cycle+.28)+.031*C(i),turn:.037+.32*C(cycle+.44)+.077*S(i),
    look:.82*S(cycle+.88),lookY:.33+.52*C(cycle+.32),tilt:.102*S(cycle+.1*i),
    heave:Math.sin(stride)*.82,
    L:aim(pos(left),-1),R:aim(pos(right),1)})
   contact(actor.left,left,'rantai kiri '+i);contact(actor.right,right,'rantai kanan '+i)
  }
 }}
}

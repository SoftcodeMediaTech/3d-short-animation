import {T,V,pi,group,mesh,cyl,rod,box,ring,ball,ease,clip} from './king/studio.js'
import {M,painted,pack,barrel,C,S} from './bahan.js'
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
 const team=[],leather=M(0x9b4d21),welt=M(0x422729)
 for(let i=0;i<6;i++){
  const actor=sailor(cast,m,8+i,true)
  const link=links[69-60+i*3]
  const vertical=i%2===1
  const grip=d=>group(link,d*.133,vertical?.086:.081,vertical?.008:.049)
  const left=grip(-1),right=grip(1)
  for(const [j,hand] of [actor.left,actor.right].entries()){
   // Leather mitten, knuckles and thumb enclosing the upper edge of the link.
   ball(hand,welt,0,0,0,.166,.177,.184)
   ball(hand,leather,0,0,.048,.156,.171,.161)
   for(let a=-1;a<=1;a++)ball(hand,leather,.026,a*.089,.148,.109,.054,.078)
   ball(hand,m.timber,.126,0,.076,.079,.083,.127)
  }
  const cord=group(actor.body,0,1.038,-.315)
  box(cord,i%2?m.blue:m.cherry,0,-.077,-.122,.674,.836,.08,.027).rotation.x=.12
  if(i===3||i===0){
   const plume=group(actor.hat,0,.895,0)
   ball(plume,m.red,0,.109,-.069,.074,.115,.222)
   ball(plume,m.red,0,.014,-.238,.069,.162,.119).rotation.x=.46
  }
  team.push({actor,left,right,link,i})
 }
 return {lead:team[3].actor,iron:team[3].link,team,move(t,contact){
  const dist=drawChain(t)
  roller.rotation.z=dist/.156
  for(const {actor,left,right,link,i} of team){
   const u=t-.022*i,cycle=(u-12.21)*Math.PI*2/1.17
   const effort=(.5-.5*C(cycle))*(ease(12.05,12.41,t)-ease(15.45,15.83,t))
   const foot=(side)=>{
    let stepped=0,lift=0
    for(let start of [12.23,13.4,14.56]){
     const k=start+(side>0?.472:0)+.027*i
     const amount=ease(k,k+.477,t)
     stepped+=.331*amount
     lift+=S(pi*amount)
    }
    return {stepped,lift}
   }
   const x=link.position.x+.036-.117*effort
   const focus=i===3?(t<12.71?'doubt':t<13.27?'talk':t<14.56?'rage':t<14.86?'talk':t<15.45?'rage':'doubt'):
    i%3===1?(effort>.73?'rage':'doubt'):i===2?(t<13.64?'rage':t<14.2?'doubt':'rage'):
    i===5?(t<13.43?'talk':effort>.52?'rage':'doubt'):effort>.35?'rage':t<15?'doubt':'smirk'
   const scale=.483+.011*S(i*5)
   const step=d=>{
    const {stepped,lift}=foot(d)
    return [(link.position.x+dist-stepped-x)/scale,.193*lift]
   }
   actor(t,x,.254+.014*S(i*4),focus,{
    scale,y:.485,stance:.239,
    yaw:.24+.131*S(i*5),pitch:.34-.39*effort,lean:.04+.235*effort,
    nod:.19+.14*C(cycle+.68*i)+.067*C(i),turn:.011+.29*C(cycle+.587*i)+.263*S(i*5),
    look:.82*S(cycle+.88),lookY:.33+.52*C(cycle+.32),tilt:.102*S(cycle+.1*i),
    step,
    L:aim(pos(left),-1),R:aim(pos(right),1)})
   contact(actor.left,left,'rantai kiri '+i);contact(actor.right,right,'rantai kanan '+i)
  }
 }}
}

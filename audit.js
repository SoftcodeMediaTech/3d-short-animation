import {solid,actorProbes,checkClearance} from './studio/clearance.js'
import {Vector3} from 'three'
import {height,finish} from './shop.js'
export function makeAudit({camera,chairs,desk,ramp,wheels,sale,actors,shots}){
 const lens=solid('camera',camera,[.29,.29,.29])
 const people=Object.entries(actors).map(([name,a])=>actorProbes(name,a))
 const bench=[
  solid('counter',desk.a,[9,.23,1.43],[0,1.31,.26]),
  solid('cabinet',desk.a,[8.6,1.2,1.188],[0,.601,.261]),
  ...[-1,1].map(d=>solid('stack'+d,desk.a,[1.07,.69,.7],[3.953*d,1.776,-.085]))
 ]
 const lid=solid('lid',desk.lid,[1.11,.07,.75],[0,.034,.34])
 const prize=solid('box',desk.prize,[1.07,.69,.7],[0,.345,0])
 const stands=desk.stands.flatMap(({b,brake},j)=>[
  solid('post'+j,b,[.261,.765,.195],[0,.49,-.162]),
  solid('pad'+j,brake,[.106,.319,.259]),
  solid('brake arm'+j,brake,[.14,.85,.19],[(j?1:-1)*.162,-.414,-.16]),
  solid('base'+j,b,[1.49,.16,.68],[0,.08,.054])])
 const road=[solid('ramp',ramp.lane,[12.53,.297,4.46],[5.735,-.148,0]),
 solid('gate',ramp.arm,[.108,.146,4.68]),solid('rail',ramp.root,[20,1.38,.15],[0,.69,-6.23]),
 solid('starter post',ramp.gate,[.11,2.44,.11],[0,1.18,-2.32]),
 ...[-1,1].flatMap(d=>[solid('finish'+d,ramp.root,[.12,1.9,.12],[finish,height(finish)+.915,d*2.061]),
 ...Array.from({length:5},(_,i)=>solid('support'+i+d,ramp.root,[.2,height(-3.76+2.91*i)-.28,.234],[-3.76+2.91*i,height(-3.76+2.91*i)*.5-.14,d*1.89]))])]
 const show=[solid('cart',sale.cart,[2.61,1.14,1.05],[0,.58,0]),solid('push bar',sale.cart,[.09,.09,.804],[-1.529,1.472,0])]
 const porter=actorProbes('porter',sale.porter)
 const discs=wheels.map(({root},j)=>solid('wheel'+j,root,[1.34,1.34,.25],[0,0,0],'disc'))
 return (report,t,i)=>{
  const set=shots[i].set
  if(chairs.root.visible)chairs.contacts(report)
  if(set==='office')return
  if(sale.root.visible){
   checkClearance(report,people,[...show,solid('loose tyre',sale.loose,[.33,.33,.154],[0,0,0],'disc'),solid('car',sale.sample,[1,.24,.41],[0,.16,0])])
   report('loose tyre','ground',sale.loose.position.y-.165)
   checkClearance(report,[porter],[...show,...bench,solid('tyre',sale.loose,[.33,.33,.188],[0,0,0],'disc')])
   report('car','table',sale.sample.position.y-.0211-1.425)
   report('tyre','cabinet',Math.max(sale.loose.position.z-.105-.989,sale.loose.position.y-.165-1.425))
   report('tyre','trolley',sale.cart.position.z-.525-sale.loose.position.z-.105)
  }
  const heads=Object.values(actors).map(a=>a.head.getWorldPosition(a.head.position.clone()))
  for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)report(people[j].name+'.head',people[k].name+'.head',heads[j].distanceTo(heads[k])-.637*(people[j].root.scale.x+people[k].root.scale.x))
  const scene=set==='race'?road:[...bench,...(desk.prize.visible?[lid,prize]:[]),...(desk.stands[0].b.visible?stands.filter(s=>s.node.visible):[])]
  checkClearance(report,people,[lens,...scene,...discs])
  const [a,b]=wheels.map(w=>w.root.position)
  if(set==='race'){
   for(const [j,q] of [a,b].entries()){
    report('wheel'+j,'surface',(q.y-height(q.x))*Math.cos(.166)-.67)
    if(q.x>finish-1){
     // Sample the full ribbon height and width in wheel space during the tear.
     const pt=new Vector3()
     for(const [n,half] of ramp.paper.entries()){
      let gap=Infinity
      half.updateWorldMatrix(true,false)
      discs[j].refresh()
      for(let u=0;u<=80;u++)for(let v=0;v<=15;v++){
       pt.set(0,-.18+.024*v,(1-n*2)*2.064*u/80).applyMatrix4(half.matrixWorld)
       gap=Math.min(gap,discs[j].gap(pt))
      }
      report('wheel'+j,'ribbon'+n,gap)
     }
    }
    const v=ramp.arm.worldToLocal(q.clone())
    report('wheel'+j,'gate',Math.hypot(Math.max(0,Math.abs(v.x)-.054),Math.max(0,Math.abs(v.y)-.073))-.67)
   }
  }else{
   report('wheel0','wheel1',a.distanceTo(b)-1.34)
   if(desk.prize.visible){
    report('lid','stack',3.953-.535-desk.prize.position.x-.555*desk.prize.scale.x)
    report('box','stack',3.953-.535-desk.prize.position.x-.535*desk.prize.scale.x)
   }
   for(const [j,q] of [a,b].entries()){
    report('wheel'+j,'counter',q.y-.67-1.425)
    const {b:stand,brake}=desk.stands[j]
    if(brake.visible&&stand.visible)report('wheel'+j,'pad',Math.abs(stand.position.x+brake.position.x-q.x)-.723)
    if(stand.visible)report('wheel'+j,'base',Math.hypot(Math.max(0,Math.abs(stand.position.x-q.x)-.745),q.y-1.566)-.67)
   }
  }
 }
}

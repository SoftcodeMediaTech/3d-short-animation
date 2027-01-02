import {at} from './takeout.js'
export function inspect(s,camera,t,report,loc){
 const dist=(a,b)=>at(a).distanceTo(at(b))
 const face=(a,label,r)=>report('lens',label,dist(camera,a.head)-r)
 if(loc==='court'){
   face(s.E,'Emperor',.836);face(s.nate,'Nate',.342)
   for(const {a,j,d} of s.army)face(a,'guard '+d+' '+j,.39)
   face(s.carter,'Carter',.207)
   report('lens','button',dist(camera,s.button)-.209)
   report('lens','kitten',dist(camera,s.catHead)-.176)
   if(t>=1.86&&t<2.951)report('hand','lever',.006-dist(s.knob,s.rig.left))
   report('hand','stick',.008-dist(s.pad,s.grip))
   report('cat','staff',dist(s.catHead,s.start)-.205)
   report('shoe','kitten',dist(s.toe,s.catHead)-.285)
   if(t>=5.317&&t<6.739){
    report('sole','button',s.gap)
    report('toe','depress',.008-s.gap)
   }
   if(s.cost.visible)report('lens','offer',dist(camera,s.cost)-.6)
   if(s.bid.visible)report('lens','bid',dist(camera,s.bid)-.446)
 }else if(loc==='flat'){
   face(s.walker,'Nate',.338);face(s.general,'General',.207);face(s.president,'President',.207)
   report('lens','cat',dist(camera,s.k.catHead)-.17)
   report('hand','ribbon',.006-dist(s.finger,s.hook))
   if(t<31.81)report('hand','phone',.114-dist(s.phone,s.left))
   report('phone','cat',dist(s.phone,s.k.catHead)-.279)
   report('medal','phone',dist(s.phone,s.medal)-.232)
   for(const [person,name] of [[s.general,'Carter'],[s.president,'President']]){
    report(name,'Nate',dist(person.root,s.walker.root)-.547)
    report(name,'cat',dist(person.root,s.k.cat)-.485)
   }
   report('Nate','cat',dist(s.walker.root,s.k.cat)-.412)
   report('Nate','table',2.559-at(s.walker.root).z-.398)
 }else if(loc==='kitchen'){
   face(s.chef,'Nate',.326)
   if(t>=34.94&&t<=35.616)report('hand','pantry handle',.027-s.handleGap)
   report('camera','cat',dist(camera,s.mouser.catHead)-.19)
   report('cat','hopper',dist(s.mouser.catHead,s.outlet)-.249)
   report('bowl','cat',dist(s.bowl,s.mouser.catHead)-.334)
   report('Nate','cat',dist(s.chef.root,s.mouser.cat)-.446)
   report('drawer','Nate',dist(s.bowl,s.chef.root)-.537)
   report('lens','bowl',dist(camera,s.bowl)-.262)
 }else if(loc==='watch'){
   face(s.observer,'Emperor',.88)
   report('lens','hologram',dist(camera,s.replica.k.catHead)-.23)
   for(const {a,j,d} of s.watchArmy)face(a,'sentry '+d+' '+j,.429)
 }else{
   report('lens','Earth',dist(camera,s.earth)-5.85)
   for(const {ship,j} of s.fleet)report('camera','saucer '+j,dist(camera,ship)-ship.scale.x)
 }
}

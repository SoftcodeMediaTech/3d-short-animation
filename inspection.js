import {V} from './production.js'
import {at} from './takeout.js'
export function inspect(s,camera,t,report,loc){
 const dist=(a,b)=>at(a).distanceTo(at(b))
 const face=(a,label,r)=>report('lens',label,dist(camera,a.head)-r)
 if(loc==='court'){
   const mesh=s.E.root.getObjectByName('Lime')
   s.E.root.updateMatrixWorld(true)
   const pos=mesh.geometry.attributes.position,point=V(),p=V()
   const head=at(s.catHead),cap=at(s.button),lever=at(s.knob)
   const pad=s.rig.rest
   pad.updateWorldMatrix(true,false);s.cat.updateWorldMatrix(true,false)
   const toPad=pad.matrixWorld.clone().invert(),toCat=s.cat.matrixWorld.clone().invert()
   let body=Infinity,faceCat=Infinity,footrest=Infinity,button=Infinity,control=Infinity
   for(let i=0;i<pos.count;i++){
    if(pos.getY(i)>.79)continue
    mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld)
    faceCat=Math.min(faceCat,point.distanceToSquared(head))
    control=Math.min(control,point.distanceToSquared(lever))
    p.copy(point).applyMatrix4(toCat)
    body=Math.min(body,((p.x+.04)/.2)**2+((p.y-.112)/.107)**2+(p.z/.157)**2)
    if(pos.getY(i)>.284)continue
    p.copy(point).applyMatrix4(toPad)
    footrest=Math.min(footrest,Math.max(Math.abs(p.x)-.574,Math.abs(p.y)-.151,Math.abs(p.z)-.051))
    const rr=(point.x-cap.x)**2+(point.z-cap.z)**2
    if(rr<.146**2)button=Math.min(button,point.y-cap.y-.022-.039*Math.sqrt(1-rr/.146**2))
   }
   report('Emperor skin','cat face',Math.sqrt(faceCat)-.134)
   report('Emperor skin','cat body',(Math.sqrt(body)-1)*.107)
   report('Emperor skin','recliner knob',Math.sqrt(control)-.061)
   report('Emperor skin','footrest',footrest)
   if(Number.isFinite(button))report('Emperor skin','dome surface',button)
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

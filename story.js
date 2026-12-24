import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease,mix} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin} from './studio/surfaces.js'
import {cameraPath,gesture} from './studio/direction.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
import {horizon,stall,bench,gilt,navy,black,wood} from './observatory.js'
import {mechanism} from './dial.js'
import {cosmos} from './cosmos.js'
import {duration,captions} from './timing.js'
export * from './timing.js'
export {preload} from './textures.js'
export const staticSun=true,agoraAssets=true
export const reviewTimes=[0,.59,1.37,2.18,2.94,3.77,4.53,5.37,6.17,7.85,9.87,11.2,12.91,13.91,15.2,16.8,18,19.1,20.78,21.83,23.32,24.72,26.53,27.94,28.7,30.92,32.28,33.78,34.91,36.41,37.42,37.9,38.73,39.8,40.96,41.95,42.91,44.95,46.19,47.67,49.63,51.8,53.22,54.05,54.97,55.89,56.88,57.62,58.55,59.62,60.66,61.7,62.92,63.76,64.92,65.56,66.14,66.84]
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}
K(0,-1.93,2.23,.41,6.63,-.18,.7)
B('His teacher went home','Master waves and walks towards the market','Student tracks him then darts to the catch','Follow the turn')
K(.88,-2.12,2.53,.32,5.76,-.06,.42)
K(1.62,-1.81,2.76,.96,3.87,.06,.26,-.045)
K(2.55,-.87,2.32,1.03,4.18,.13,.68)
K(3.51,-.58,2.04,1.13,4.6,.19,.87)
B('Took apart a computer','Release the wooden lid','Lean in and reach for the slider','Follow right hand')
K(4.28,-.59,2.28,.95,3.84,.11,.68)
K(5.38,.019,2.36,.92,1.49,.29,.52,.049)
K(6.12,-.06,2.22,.98,2.19,.23,.41)
K(7.89,-.29,2.61,-1.56,13.02,-.27,3.48,-.043)
B('Picture ancient Greece','Return to the daytime market','The master shows the apprentice his work','Crane back through the square')
K(8.63,-.22,2.32,-1.02,11.25,-.18,2.66)
K(10.31,-.16,2.16,.45,6.98,.11,.59)
K(11.72,-.28,2.21,.72,6.53,.05,.46)
K(12.79,-.948,2.1,1,5.24,.22,.71)
B('Turn a crank','Student grabs the handle','Eyes follow pointer around the rim','Track from fist to dial')
K(13.74,-.713,1.78,1.12,2.55,.48,.67)
K(15.02,-.063,1.76,1.07,2.74,.08,.13)
K(16.67,.02,1.76,1.04,2.51,.13,.15)
K(17.98,-.95,2.19,1,5.91,.023,.37)
B('Even with the crank turning steadily','Turns do not change pace','Student checks back and forth','Show face and hand together')
K(19.42,-.82,2.09,1.03,5.32,.1,.44)
K(20.54,-.08,1.75,1,2.67,-.05,.26)
K(21.8,-.03,1.76,1,2.28,.19,.18)
K(22.55,-.934,2.27,1.09,5.74,.105,.31)
K(23.64,.04,1.74,1.02,1.96,.93,.43,-.06)
B('Two stacked gears','Examine both faces','Discover the offset','Grazing side view to head on')
K(24.61,.046,1.75,1.04,1.65,1.08,.16)
K(25.69,.04,1.75,1.04,1.07,.03,.07)
K(26.36,.044,1.75,1.03,1.13,-.13,.11)
K(27.15,-.25,2.27,.94,2.84,.14,.48)
B('He lined them up','Slide bearing to the reference line','Grin and try it again','Zoom from registry to rewind')
K(28.09,.03,2.3,.94,1.56,.21,.36)
K(29.14,-.1,1.76,1.02,2.73,.11,.31)
K(30.56,-.12,1.77,1,2.95,-.13,.26)
K(31.44,-.839,2.14,.94,5.73,-.08,.61)
K(32.51,-1.73,2.47,1.19,5.74,.13,.09)
B('Checked it against the Moon','Step away from desk, lift a brass sight','Sight locks on','Lower lens towards the night sky')
K(33.91,-1.69,3.03,1.52,4.65,0,-1.61)
K(34.99,-1.69,3.03,1.52,4.65,0,-1.61)
B('Perfect','Moon moves beyond sight','Double check and spring back','Hold face and moon in one frame')
K(36.68,-1.69,3.03,1.52,4.65,0,-1.61)
K(38.02,-1.6,3.04,1.57,5.31,0,-1.73,-.048)
K(39.35,-1.55,3.03,1.56,5.12,0,-1.75)
K(40.49,-1.54,3.04,1.54,5.47,0,-1.78,.04)
K(41.24,-1.52,3.08,1.55,5.07,0,-1.69,.02)
K(42.47,.13,10.58,-4,7.08,-.13,-1.02)
B('As it gets closer','Move up to orbital illustration','See fast near side','Travel into the sky')
K(43.91,.09,10.61,-4,6.81,-.01,-1.09)
K(45.29,.01,10.61,-4,7.03,.07,-1.18)
K(46.32,-.48,3.19,.97,5.18,.12,.24)
K(47.32,.03,1.76,1.02,1.87,.41,.27,.068)
B('A pin on the bottom','Track the red follower','See it slip in the slot','Move parallel to slot')
K(48.81,.04,1.75,1.04,1.57,.68,.29)
K(50.2,.05,1.76,1.03,1.49,.19,.15)
K(51.79,.065,1.76,1.03,1.36,-.18,.05,-.05)
K(52.76,.053,1.76,1.03,1.84,-.25,.07)
K(54.03,4.08,1.76,2.22,7.26,-.025,3.01)
B('Closer to the center','Two shopkeepers push the same distance','Near hinge swings wide','Show both hands and gate leaves from above')
K(55.67,4.02,1.62,2.45,5.51,-.06,5.95)
K(56.46,4.02,1.53,2.5,5.88,.012,5.61)
K(57.12,4.12,1.68,2.31,6.98,.038,3.27)
K(58.43,4.23,1.66,2.47,6.11,.06,5.3)
K(59.66,-.68,2.32,1.03,5.25,.14,.51)
B('That night','Open case again','Hesitate and brace other hand','Return to his workbench')
K(60.33,-.74,2.26,1.06,4.37,-.1,.59)
K(61.52,-.66,2.17,1.12,4.42,-.16,.76)
K(62.49,-1.17,2.71,1.21,3.34,.13,.38)
K(63.61,-.81,2.44,1.04,4.45,.18,.6)
B('Very carefully','Return the offset','Pull back in relief','Hold red stud before reveal')
K(64.61,.017,2.36,.93,1.46,.36,.53)
K(65.68,.058,2.35,.94,1.39,.28,.56)
K(66.57,-.91,2.24,1.03,5.92,.1,.42)
K(duration,-.91,2.24,1.03,5.92,.1,.42)
export const shots=beats.map((b,i)=>({...b,short:k.filter(q=>q[0]>=b.at&&q[0]<=(beats[i+1]?.at??duration))}))
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export const cameraObstacles=[{name:'bench',center:[.43,.93,.9],size:[2.68,.49,1.26],margin:.08},{name:'case',center:[0,1.75,.724],size:[1.311,1.15,.236],margin:.07,targetWindows:[[15,17],[48,52]]},{name:'lintel',center:[0,5.39,-3.8],size:[16,.73,1.45],margin:.09},...[-3.85,2.41,6.92].map(x=>({name:'pillar '+x,center:[x,2.56,-3.8],size:[.79,5.12,.79],margin:.1}))]
function costume(a,master){
 const h=a.hat;h.clear()
 const hair=satin(master?0xe4cfac:0x542521)
 ball(h,hair,0,.369,-.081,.526,.237,.508)
 for(let i=0;i<16;i++){let q=i*tau/16;ball(h,hair,.464*Math.cos(q),.352+.037*Math.cos(q*5),.414*Math.sin(q),.108,.125,.099)}
 cyl(h,master?gilt:satin(0xc12b25),0,.405,0,.55,.103,.564)
 ring(h,gilt,0,.359,0,.555,.012)
 if(master){for(let i=0;i<11;i++)ball(h,hair,(i-5)*.055,-.38+.003*(i-5)**2,.37,.09,.13,.065)}
 for(let d of [-1,1])for(let i=0;i<5;i++){let q=.34+i*.28;let leaf=ball(h,master?gilt:0x558447,d*.539*Math.sin(q),.449+i*.019,.519*Math.cos(q),.049,.106,.031);leaf.rotation.z=-d*.75}
 const jacket=a.body.getObjectByName('jacket')
 // Follow the round chest with fabric instead of rigid flat ribbon.
 for(const child of jacket.children)if(child.isGroup)child.visible=false
 for(let d of [-1,1]){
 const geo=new T.PlaneGeometry(d===1?.155:.106,1,6,20),pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
 let u=pos.getY(i)+.5,y=1.585+.739*u,x=pos.getX(i)+d*(u-.47)*.441
 let r=.418-.16*Math.max(0,u-.38)-.082*Math.max(0,u-.87)
 pos.setXYZ(i,x,y,.827*Math.sqrt(Math.max(.001,r*r-x*x))+.026+.018*d)}
 geo.computeVertexNormals()
 const strap=mesh(a.body,geo,satin(master?0xffcc7b:0xfff4cc))
 strap.material.side=T.DoubleSide
 }
 ball(a.body,gilt,-.18,2.249,.243,.09,.09,.049)
}
const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const gate=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
const reach=(v,guide,w=1)=>({body})=>[...body.worldToLocal(v.clone()).toArray(),'grip',0,0,0,body.worldToLocal(guide.clone()),w]
function sighting(cast){
 const sight=group(cast)
 ring(sight,gilt,0,0,0,.241,.028).rotation.x=0
 ring(sight,navy,0,0,.017,.222,.009).rotation.x=0
 for(let i=0;i<4;i++){
 const q=group(sight);q.rotation.z=i*pi/2
 box(q,gilt,0,.218,0,.015,.092,.023)}
 cyl(sight,wood,0,-.46,0,.049,.42)
 for(let y of [-.27,-.64])cyl(sight,gilt,0,y,0,.062,.064)
 return sight
}
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.022,140)
 const light=horizon(room,cast),lamp=bench(cast),gear=mechanism(cast),sky=cosmos(cast),shop=stall(cast)
 const kid=person(cast,'guest',2,{robe:true,color:0x068885}),master=person(cast,'advisor',4,{color:0x8d2141})
 costume(kid,false);costume(master,true)
 const workers=[0xbd5327,0x236889].map((color,i)=>person(cast,'guest',i+5,{color,robe:true}))
 workers.forEach((a,i)=>{
 a.hat.clear()
 ball(a.hat,i?0x342633:0x64332a,0,.378,-.065,.529,.216,.47)
 for(let j=0;j<10;j++)ball(a.hat,i?0x342633:0x64332a,.47*Math.cos(j*tau/10),.358,.39*Math.sin(j*tau/10),.128,.119,.122)
 cyl(a.hat,i?0x266994:0xc94b21,0,.414,0,.557,.089,.566)
 })
 const path=cameraPath(shots,false),look=gesture(.09,{hold:23}),pride=gesture(28.1,{hold:42}),alarm=gesture(37.15,{hold:19}),panic=gesture(39.52,{hold:51}),grin=gesture(65.44,{hold:71}),inspect=gesture(17.67,{hold:21}),check=gesture(21.68,{hold:27})
 const table=solid('table',cast,[2.68,.108,1.25],[.43,1.121,.9]),cab=solid('cabinet',gear.p,[1.56,1.37,.28],[0,0,-.126]),cover=solid('lid',gear.cover,[1.54,1.36,.101],[0,.684,.015])
 const probe=[actorProbes('student',kid),actorProbes('master',master),...workers.map((a,i)=>actorProbes('vendor '+i,a))]
 const obstacles=[table,cab,cover,...shop.doors.map(({pivot,d},i)=>solid('gate '+i,pivot,[1.58,1.675,.162],[d*.8,.96,0]))]
 const sight=sighting(cast),rightHand=kid.body.children.filter(n=>n.name==='hand')[1],leftHand=kid.body.getObjectByName('hand')
 let anchors=[]
 function pose(t,i){
 light(t);lamp(t);gear.drive(t);shop.move(t);path(camera,t,i);anchors=[]
 const beat=(...times)=>gate(t,...times)
 const watch=look(t),happy=pride(t),a=alarm(t),b=panic(t),last=grin(t),h=inspect(t),j=check(t)
 const leave=ease(0,3.42,t),back=ease(4.38,9.65,t),exit=ease(11.94,16.19,t)
 const walk=beat(0,.12,3.08,3.6)+beat(4.26,4.65,9.12,9.72)+beat(11.84,12.18,15.8,16.24)
 const teach=beat(8.84,9.64,11.63,12.38),wave=beat(0,.23,.91,1.32)
 master(t,-3.02-3.34*leave+7.88*back+4.45*exit,-.86-.85*leave+.43*teach+.65*back-.33*exit,teach>.6?'talk':'grin',{run:walk*.83,scale:1.045,turn:1.13*wave-.32*teach,yaw:-1.05+2.27*back-1.76*beat(8,9.31,11.67,12.67),look:wave-1*teach,nod:.26*teach,lean:.17*teach,pitch:.14*teach,L:teach>0?[-.51-.47*teach,1.39+1.01*teach,.16+.71*teach]:undefined,R:wave>0?[.56+wave*(.46+.18*Math.sin(13*t)),1.41+1.78*wave,.31]:undefined})
 master.root.visible=t<16.27
 const push=beat(53.32,54.12,58.57,59.17)
 for(let n=0;n<2;n++){
 const person=workers[n],{d,push:post,pivot}=shop.doors[n]
 const pt=world(post,0,.084,-.144),x=4.08-d*(n?.79:1.055),step=pt.z-1.896
 const palm=V(x+d*.43,1.49,1.22+step*.67).lerp(pt,push)
 const reachDoor=reach(palm,V(x+d*.57,1.72,1.35+step*.87),push)
 person(t,x,.93+step*.83,n?(step>.39?'doubt':'grin'):(step>.31?'laugh':'smirk'),{yaw:d*.25,look:d*.84,lean:-.13*d*step,pitch:.18+.19*step,nod:-.58-.17*step,tilt:(n?-.1:.13)*step,run:.32*Math.abs(Math.sin(4*step)),[n?'L':'R']:reachDoor})
 person.root.visible=t>51.14&&t<60.46
 if(push===1)anchors.push([person.body.children.filter(o=>o.name==='hand')[1-n],pt,'gate '+n])
 }
 const dash=beat(1.14,2.2,6.1,7.31),wind=beat(11.94,12.68,21.99,22.55)+beat(28.31,28.68,31.49,32.01)
 const adjust=beat(4.02,4.85,5.79,6.18)+beat(26.35,27.51,28.18,28.55)+beat(62.18,63.68,65.76,66.41)
 const lid=beat(1.79,2.55,3.46,3.99)+beat(9.72,10.26,11.17,11.91)+beat(59.06,59.98,60.91,61.57)
 const night=beat(31.72,33.55,42.08,45.79),lift=beat(32.52,33.93,41.58,42.88)
 const study=beat(21.86,22.46,26.56,27.12)+beat(3.4,3.87,4.29,4.97)+beat(60.68,61.46,62.9,63.57)
 const glance=beat(35.86,36.27,36.64,37.04)+beat(38.36,38.64,38.93,39.28)
 const pace=beat(1.09,1.32,1.96,2.27)+beat(6.13,6.48,7.02,7.33)+beat(31.73,32.06,33.26,33.63)+beat(42.08,42.31,45.24,45.8)
 const breathe=Math.sin(3.9*t),snap=beat(37.26,37.49,37.53,37.82)+beat(39.57,39.86,39.93,40.28)
 const stay=ease(7.53,8.98,t)
 const x=-1.91+.405*dash+.414*stay+.054*wind-.039*adjust-.696*night-.115*a.body-.078*b.body+.11*glance
 const z=.49+.57*dash+.55*stay+.32*wind+.59*night+.16*glance-.19*a.body-.09*b.body
 const knob=world(gear.knob,-.055,0,.059),v=world(gear.adjust,-.069,.12,.008)
 gear.trigger.position.y=.766-.054*lid
 const lip=world(gear.trigger,-.031,.121,.013)
 const brace=beat(2.12,2.7,5.6,6.11)+beat(10.18,10.56,11.31,11.73)+beat(22.52,23.1,27.7,28.23)+beat(59.68,60.39,65.51,66.4)
 const left=V(x-.48-.34*h.hand-.28*j.hand-.33*happy.hand,1.53+.45*pace+.11*breathe+.99*watch.hand+1.18*h.hand+1.36*j.hand+1.33*happy.hand+1.25*last.hand,z+.28+.19*watch.hand)
 left.lerp(V(x-.51,2.22+.76*glance+.77*a.hand+1.04*b.hand,z+.36),night)
 left.lerp(V(-.876,1.244,1.471),brace)
 left.z+=.32*Math.sin(pi*brace);left.y+=.3*Math.sin(pi*brace)
 const right=V(x+.43+.24*teach,1.62+.1*breathe+.65*watch.hand+.65*teach+.71*h.hand+.89*j.hand+.84*last.hand,z+.29)
 right.lerp(knob,wind)
 right.z+=.26*Math.sin(pi*wind)
 right.lerp(lip,lid);right.y+=.39*Math.sin(pi*lid)
 right.lerp(v,adjust);right.y+=.41*Math.sin(pi*adjust)
 const hoop=V(x+.44,2+.09*breathe,z+.35).lerp(V(-1.38,3.53,2.12),lift)
 hoop.y+=.2*Math.sin(pi*lift);hoop.z+=.21*Math.sin(pi*lift)
 sight.position.copy(hoop);sight.rotation.z=.33*(1-lift)-.048*a.hand+.044*b.hand
 sight.visible=t>31.81&&t<44.92
 const stem=world(sight,0,-.49,.016)
 right.lerp(stem,night)
 if(night<1&&sight.visible)sight.position.add(right.clone().sub(stem))
 if(wind===1)anchors.push([rightHand,knob,'crank'])
 if(adjust===1)anchors.push([rightHand,v,'bearing'])
 if(lid===1)anchors.push([rightHand,lip,'catch'])
 if(brace===1)anchors.push([leftHand,left,'bench edge'])
 if(sight.visible)anchors.push([rightHand,world(sight,0,-.49,.016),'sight'])
 const face=t<1.32?'doubt':t<3.44?'smirk':t<4.44?'shock':t<5.59?'doubt':t<9?'grin':t<11.51?'shy':t<17.7?'smirk':t<18.48?'shock':t<21.81?'doubt':t<23?'panic':t<27.98?'doubt':t<31.83?'grin':t<34.42?'doubt':t<36.84?'grin':t<37.98?'shock':t<39.54?'doubt':t<41.51?'panic':t<45?'shock':t<59.85?'doubt':t<61.74?'panic':t<65.57?'doubt':'grin'
 const turn=.42-1.018*watch.head-.24*wind-.16*night+.21*teach+.16*glance-.26*a.head+.16*b.head-.17*h.head-.25*last.head
 const yaw=.21-.235*watch.body+.126*wind-.17*night
 const lean=-.008*dash-.171*adjust-.119*lid-.258*study+.21*watch.body-.19*wind+.25*h.body+.255*j.body+.19*happy.body-.11*last.body+.102*a.body+.072*b.body-.08*glance+.026*breathe
 kid(t,x,z,face,{look:.81-1.77*watch.eyes-.79*h.eyes-.81*glance+.14*night,lookY:.78-1.72*night-.85*watch.eyes+1.75*glance-.47*last.eyes,nod:.16-.122*night-.29*watch.head+.28*glance+.11*wind+.12*study-.25*last.head+.05*breathe,tilt:.18*study-.19*happy.head-.16*adjust+.18*h.head-.23*a.head+.19*b.head,turn,yaw,lean,pitch:.042+.12*wind+.11*study-.04*night+.12*glance,run:.74*pace,jump:.31*snap+.18*beat(28.28,28.47,28.51,28.8),hop:1.7*(a.hat+b.hat+j.hat+last.hat)+.098*snap,stance:.06+.071*night,L:reach(left,V(-1.61,1.72,1.94),brace),R:reach(right,V(-.71,3.03,.94),Math.min(1,(adjust+lid)*1.52)),flush:.22*j.body+.31*a.body+.62*b.body+.16*study})
 sky(t,camera)
 camera.focus=t>32&&t<46?7.9:Math.max(.39,(camera.position.z-1.17)/Math.max(.36,-camera.getWorldDirection(V()).z))
 }
 function contacts(report,t){
 checkClearance(report,probe,obstacles)
 const pin=gear.upper.worldToLocal(world(gear.pin))
 report('pin','radial slot',Math.min(.041-Math.abs(pin.y)-.034,pin.x-.075-.034,.343-pin.x-.034))
 report('camera','head',camera.position.distanceTo(world(kid.head))-.64)
 report('crank grip','table',world(gear.knob).y-1.175-.054)
 for(const [node,target,label] of anchors)report('hand',label,.001-world(node).distanceTo(target))
 if(t>=33.93&&t<41.25)for(const [obj,name,r] of [[kid.head,'student',.54],[sight,'sight',.24],[sky.moon,'moon',sky.moon.scale.x]]){
 let q=world(obj),p=q.clone().project(camera)
 report('screen',name,1-Math.max(Math.abs(p.x),Math.abs(p.y))-r*3.49/q.distanceTo(camera.position))
 }
 }
 return {room,cast,camera,pose,contacts,kid,gear,sky,sight,shop}
}

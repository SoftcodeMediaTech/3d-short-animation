import {T,V,group,box,ball,rod,ring,cyl,basic,mesh,art,pi,tau,random,flat,shadow,ease,mix} from './king/studio.js'
import {person} from './studio/actors.js'
import {satin} from './studio/surfaces.js'
import {cameraPath,gesture} from './studio/direction.js'
import {actorProbes,solid,checkClearance} from './studio/clearance.js'
import {horizon,bench,gilt,navy,black,wood} from './observatory.js'
import {mechanism} from './dial.js'
import {cosmos} from './cosmos.js'
import {duration,captions} from './timing.js'
export * from './timing.js'
export const staticSun=true
export const reviewTimes=[0,1.4,2.94,3.96,5.27,6.22,7.94,10,11.8,13.89,16,18.34,20.1,21.8,23.6,25.85,27.8,28.5,30,32.3,33.6,34.92,37.97,40.6,42.5,44.1,46.23,47.57,49.45,51.7,53.31,55.64,57.95,59.63,60.85,62.65,64.2,65.35,66.75]
const k=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){k.push([t,x,y,z,r,a,h,l])}
function B(line,action,reaction,camera){beats.push({at:k.at(-1)[0],line,action,reaction,camera})}
K(0,-.66,2.35,.11,5.43,-.14,.39)
B('The second his teacher went home','Master walks out past columns','Apprentice glances after him','Two figures and closed lid')
K(1.47,-.73,2.72,0,4.51,.05,.23)
K(2.34,-.42,2.55,.39,3.63,.16,.37)
K(3.28,-.06,2.16,.98,3.13,.21,.83,-.04)
B('Took apart a computer','Hinged case opens','Gear teeth catch sunlight','Sweep onto the adjustment')
K(4.4,.01,2.15,1,2.61,-.07,.41)
K(5.47,.049,2.56,1,1.46,.36,.51,.044)
K(6.23,.03,2.35,1,1.87,.24,.25)
K(7.85,0,2.72,-.5,10.9,.29,1.96,-.04)
B('Picture ancient Greece','Trace back to the terrace','Master returns to the bench in the remembered scene','Terrace to apprentice')
K(8.62,.03,2.37,-.28,10.4,.21,1.33)
K(10.18,.45,2.51,.02,5.38,-.12,.38)
K(11.68,.31,2.3,.56,4.76,-.19,.2)
K(12.83,-.41,2.04,1,3.36,-.39,.36)
B('Turn a crank','Apprentice turns handle','Pointer tracks date ring','Hand to dial')
K(13.86,-.7,1.91,1.03,2.06,-.54,.51)
K(15.1,0,1.9,1,2.63,-.17,.25)
K(16.9,.04,1.86,1,2.52,.19,.14)
K(18.12,-.59,2.61,.59,3.75,-.08,.39)
B('Even with the crank turning steadily','Crank turns evenly','Pointer varies','Look from puzzled face to drive')
K(19.18,-.46,2.37,.86,4.12,-.17,.39)
K(20.54,-.08,1.86,1,2.77,.03,.05)
K(21.94,.01,1.85,1,2.5,.1,.19)
K(23.16,.033,1.81,1,2.1,.7,.48,-.08)
B('Two stacked gears','Orbit stacked discs','Distinct pivots revealed','Grazing angle to overhead')
K(24.32,.08,1.9,1.04,1.79,1.04,.23,-.04)
K(25.57,.05,1.858,1.049,1.34,.05,.03)
K(26.26,.05,1.879,1.03,1.23,-.12,.1)
K(27.28,.06,2.39,1,1.91,.21,.48)
B('He lined them up','Move the bearing','Red stud slides to zero','Hold on registry')
K(28.23,.01,2.42,1,1.82,.37,.43)
K(29.22,0,1.874,1,2.67,.12,.17)
K(31.42,-.178,2.31,1,4.28,-.12,.21)
K(32.41,-.24,2.85,.14,3.27,.12,.04)
B('That night','Sight along needle toward Moon','Find perfect match','Follow his gaze')
K(33.04,.73,3.26,-1.08,4.49,.18,.02)
K(34.24,-.78,4.46,-5.3,1.84,.12,.06)
K(35.36,-.78,4.46,-5.3,1.6,0,0)
B('Perfect','Brass sight aligns','Moon outruns mark','Pan with discrepancy')
K(36.64,-.74,4.12,-5.3,2.19,-.1,.02)
K(38.22,-.53,3.53,-5.3,2.52,.08,.074)
K(39.13,-.39,3.49,-5.3,2.31,.11,.08)
K(40.57,.59,3.04,-5.3,2.41,.12,.09)
K(41.21,.58,3.04,-5.3,2.25,.03,0)
K(42.46,.92,4.42,-5.3,6.83,-.1,-1.19)
B('Closer to Earth','Accelerate on approach','Trail expands then contracts','Open to orbit')
K(43.39,1.05,4.38,-5.3,6.68,-.01,-1.32)
K(45.25,.72,4.46,-5.3,7.02,.04,-1.21)
K(46.15,.39,3.62,-2.12,4.97,.14,.52)
K(47.3,.02,1.88,1,1.98,.4,.29,.08)
B('A pin on the bottom gear','Red pin tows slotted wheel','Follower varies','Macro orbit')
K(48.9,.043,1.858,1.05,1.64,.75,.33,.06)
K(50.42,.067,1.86,1.046,1.71,.23,.3)
K(52.14,.07,1.87,1.05,1.62,-.26,.09,-.07)
K(53.79,.045,1.83,1.05,1.91,-.23,.07)
K(55.55,.127,1.876,1.11,1.16,.02,.04)
K(56.71,.066,1.95,1.075,1.56,.19,.18)
K(58.24,-.062,1.86,1.06,1.64,.34,.24)
K(59.02,-.31,2.63,.4,3.93,.07,.34)
B('That night','Reopen the case','He hesitates','Rise to eyes')
K(59.88,-.29,2.52,.5,3.82,-.16,.25)
K(61.22,-.03,2.35,.92,3.42,-.21,.62)
K(62.43,-.36,2.93,.08,2.71,.16,.17)
K(63.57,-.15,2.72,.5,2.83,.08,.34)
B('Very carefully','Restore deliberate offset','Bearing slides back, apprentice smiles','Hold stud then reveal his grin')
K(64.72,.03,2.55,.95,1.5,.48,.6)
K(65.67,.056,2.534,.95,1.56,.39,.57)
K(66.81,-.14,2.54,.64,3.47,.08,.36)
K(duration,-.14,2.54,.64,3.47,.08,.36)
export const shots=beats.map((b,i)=>({...b,short:k.filter(q=>q[0]>=b.at&&q[0]<=(beats[i+1]?.at??duration))}))
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export const cameraObstacles=[{name:'bench',center:[0,.93,.9],size:[3.74,.49,1.26],margin:.08},{name:'case',center:[0,1.86,.84],size:[1.56,1.37,.68],margin:.1,targetWindows:[[15,17],[48,55]]},...[-3.15,4.55].map(x=>({name:'column '+x,center:[x,3,-3.2],size:[.92,6,.92],margin:.06}))]
function costume(a,master){
 const h=a.hat;h.clear()
 const hair=satin(master?0xe4cfac:0x542521)
 ball(h,hair,0,.369,-.081,.526,.237,.508)
 for(let i=0;i<16;i++){let q=i*tau/16;ball(h,hair,.464*Math.cos(q),.352+.037*Math.cos(q*5),.414*Math.sin(q),.108,.125,.099)}
 cyl(h,master?gilt:satin(0xc12b25),0,.405,0,.55,.103,.564)
 ring(h,gilt,0,.359,0,.555,.012)
 if(master){for(let i=0;i<11;i++)ball(h,hair,(i-5)*.055,-.38+.003*(i-5)**2,.37,.09,.13,.065)}
 for(let d of [-1,1])for(let i=0;i<5;i++){let q=.34+i*.28;let leaf=ball(h,master?gilt:0x558447,d*.539*Math.sin(q),.449+i*.019,.519*Math.cos(q),.049,.106,.031);leaf.rotation.z=-d*.75}
 const sash=box(a.body,satin(master?0xffcc7b:0xfff4cc),0,1.988,.327,.17,.94,.034,.012);sash.rotation.z=-.64
 ball(a.body,gilt,-.21,2.283,.31,.09,.09,.049)
}
const world=(node,x=0,y=0,z=0)=>node.localToWorld(V(x,y,z))
const reach=(v,guide,w)=>({body})=>[...body.worldToLocal(v.clone()).toArray(),'grip',0,0,0,body.worldToLocal(guide),w]
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(54,9/16,.022,140)
 const light=horizon(room,cast),lamp=bench(cast),gear=mechanism(cast),sky=cosmos(cast)
 const kid=person(cast,'guest',2,{robe:true,color:0x068885}),master=person(cast,'advisor',4,{color:0x8d2141})
 costume(kid,false);costume(master,true)
 const path=cameraPath(shots,false),look=gesture(.2,{hold:25}),pride=gesture(28.1,{hold:46}),alarm=gesture(37.5,{hold:80}),grin=gesture(65.32,{hold:65})
 const table=solid('table',cast,[3.74,.108,1.25],[0,1.121,.9]),cab=solid('cabinet',gear.p,[1.56,1.37,.28],[0,0,-.126])
 const probe=[actorProbes('student',kid),actorProbes('master',master)]
 let state,grasp,knob,knobGap
 const gate=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
 function pose(t,i){
 light(t);lamp(t);sky(t);state=gear.drive(t)
 let watch=look(t),happy=pride(t),dismay=alarm(t),last=grin(t)
 const leave=ease(0,3.4,t),returning=ease(4.44,7.55,t),exit=ease(11.3,17.8,t)
 const mx=-1.7-leave*3.9+returning*7.12+exit*5.2
 const walk=gate(t,0,.18,2.8,3.47)+gate(t,4.49,4.73,7.12,7.67)+gate(t,11.38,12,16.9,17.76)
 const teach=gate(t,9,9.65,11.36,11.84)
 master(t,mx,-1.44+1.19*teach,teach>.6?'talk':'smirk',{run:walk,scale:1.045,turn:-.43*teach,yaw:-1.24+2.39*returning-1.87*gate(t,7,7.6,11.51,12.7),look:-1,nod:.21*teach,L:teach>0?[-.51-.35*teach,1.39+1.18*teach,.16+.45*teach]:undefined})
 master.root.visible=t<18
 const wind=gate(t,11.74,12.67,21.98,22.76)+gate(t,28.28,28.66,31.87,32.33)
 const shift=gate(t,4.22,4.83,5.73,6.18)+gate(t,26.82,27.5,28.19,28.59)+gate(t,62.18,63.71,65.74,66.37)
 const lid=gate(t,1.76,2.62,3.74,4.3)+gate(t,5.81,6.2,7.84,8.5)+gate(t,9.78,10.25,11.52,11.98)+gate(t,58,58.41,59.54,59.58)+gate(t,59.62,59.98,61.2,61.62)
 const gaze=gate(t,31.79,32.66,45,46.4)
 const study=gate(t,17.46,18.07,27.67,28.17)
 const kidX=-.44-.22*wind-.085*shift
 const v=world(gear.adjust,.062,.122,-.015)
 const grip=world(gear.knob,-.076,0,0)
 const left=V(kidX-.56,1.66+.28*study,.29).lerp(grip,wind)
 left.x-=.204*Math.sin(pi*wind)
 const right=V(kidX+.55,2.13+.35*happy.hand+.38*last.hand,.424).lerp(v,shift)
 right.y+=.37*Math.sin(pi*shift);right.z-=.169*Math.sin(pi*shift)
 gear.trigger.position.y=.766-.055*lid;const lip=world(gear.trigger,0,.099,0)
 right.lerp(lip,lid);right.y+=.42*Math.sin(pi*lid);right.z-=.151*Math.sin(pi*lid)
 const face=t<1.48?'doubt':t<4.2?'smirk':t<5.61?'doubt':t<9?'grin':t<12.4?'shy':t<17.7?'smirk':t<21?'doubt':t<27.9?'shock':t<32?'grin':t<34.45?'doubt':t<37?'grin':t<59.9?'shock':t<65.5?'doubt':'grin'
 kid(t,kidX,-.207,face,{look:.69-1.64*watch.eyes+.24*gaze,lookY:.68-1.62*gaze-.51*watch.eyes,nod:.226-.52*gaze-.17*watch.head-.13*last.head,tilt:.12*study-.13*happy.head-.08*shift,turn:.23-.92*watch.head+.31*teach+.61*gaze,lean:-.08*shift+.093*watch.body-.064*last.body,pitch:.065+.063*wind+.08*lid-.11*gaze,jump:.07*(happy.hat+last.hat),L:reach(left,V(-1.52,2.01,.289),wind),R:reach(right,V(.396,2.93,.35),Math.min(1,1.6*(shift+lid))),flush:.35*dismay.body})
 grasp=wind;knob=grip
 path(camera,t,i);camera.focus=t>33.8&&t<45.3?11:Math.max(.3,(camera.position.z-1.31)/Math.max(.36,-camera.getWorldDirection(V()).z))
 }
 function contacts(report,t){
 checkClearance(report,probe,[table,cab])
 let pin=gear.upper.worldToLocal(world(gear.pin))
 report('pin','radial slot',Math.min(.041-Math.abs(pin.y)-.034,pin.x-.075-.034,.343-pin.x-.034))
 report('camera','head',camera.position.distanceTo(world(kid.head))-.64)
 report('crank grip','table',world(gear.knob).y-1.175-.054)
 if(grasp===1)report('hand','crank alignment',.001-world(kid.body.getObjectByName('hand')).distanceTo(knob))
 }
 return {room,cast,camera,pose,contacts}
}

import {evacuation} from './evacuation.js'
import {living} from './living.js'
import {overlay as locations} from './dive.js'
import {exitHatch,helmetKit} from './dive.js'
export function overlay(ctx,t,opt){
 locations(ctx,t,opt)
 const cues=[
 [7.97,9.36,'SEALED BELL','ASCENT • 11 BAR'],
 [10.24,11.97,'PRESSURE MATCHED','BELL 02   /   SAT 02'],
 [17.42,19.1,'FOOD LOCK','11 BAR    |    1 BAR'],
 [26.01,27.37,'TWO DAYS LATER','ENGINE ROOM'],
 [41.55,44.23,'HELIUM BUBBLES','RAPID PRESSURE DROP'],
 [44.32,46.53,'FLOW BLOCKED','INSIDE A BLOOD VESSEL'],
 [46.92,48.58,'DAYS','DECOMPRESSION'],
 [48.72,50.21,'MINUTES','EVACUATION']]
 for(const [a,b,main,sub] of cues){
  if(t<a||t>b)continue
  const f=ease(a,a+.14,t)-ease(b-.14,b,t)
  ctx.save();ctx.globalAlpha=f;ctx.translate(68,198-22*(1-f))
  ctx.font='900 50px "DejaVu Sans",sans-serif'
  const w=Math.max(492,ctx.measureText(main).width+70)
  ctx.fillStyle='rgba(3,21,34,.91)';ctx.fillRect(0,0,w,135)
  const accent=a>44?'#ff9259':'#66ffe0'
  ctx.fillStyle=accent;ctx.fillRect(0,0,10,135)
  ctx.fillStyle='white';ctx.fillText(main,32,108)
  ctx.font='bold 31px "DejaVu Sans",sans-serif';ctx.fillStyle=accent;ctx.fillText(sub,32,43,w-50)
  ctx.restore()
 }
}
export {preload} from './shipwright.js'
import {T,V,group as G,box as B,ball as S,cyl as C,ring as O,pi,tau,random,basic,flat,art,ease,clip,bump,mix,stroke,line} from './king/studio.js'
import {person} from './studio/actors.js'
import {cameraPath,gesture} from './studio/direction.js'
import {buildYard,iron,marine,metal,ivory,wood,yellow,oxide,black,hot,gold,red,bar,rim,disk,label,glow,ao} from './yard.js'
import {ocean,bed,launch,trouble} from './marine.js'
import {duration,captions} from './timing.js'
export * from './timing.js'
export {sfx} from './effects.js'
export const reviewTimes=[0,.6,1.6,2.4,3.1,3.6,4.1,4.62,5.11,6.28,7.03,7.87,8.41,9.23,9.85,10.19,10.44,10.95,11.3,11.86,12.33,13.1,13.61,13.95,14.12,14.53,15.19,15.87,16.42,17.21,17.89,18.89,19.55,20.83,21.57,22.42,23.69,24.42,25.25,25.61,26.42,27.66,28.81,29.63,30.4,31.25,32.37,33.4,34.45,35.26,36.18,37.2,38.59,40.33,41.45,42.89,44.24,45.87,46.96,47.89,49.1,50.52,51.23,52.1,52.73,53.69,54.83,55.52,56.48,56.86,57.48,58.29,58.97,59.48,59.9,60.31,60.8]
const keys=[],beats=[]
function K(t,x,y,d,a=0,h=.16,z=.2,roll=0){keys.push([t,x,y,z,d,a,h,roll])}
function beat(action,reaction,camera){beats.push({at:keys.at(-1)[0],action,reaction,camera})}
K(0,-2,1.92,39.6,-1.131,36.5,-3.4)
beat('Drone over the burning diving support vessel','Find the diver by the chamber door','Arc down to the cutaway cabin')
K(.41,-4.68,2.16,33.6,-1.01,24.93,-2.8)
K(.86,-10.8,2.45,21.4,-.51,8.62,-1.23)
K(1.28,-16.04,2.24,8.46,-.12,.98,.17)
beat('Diver looks back at the marked exit','Alternating hand plants carry him toward the opposite end','Keep the left-hand exit and moving diver together')
K(1.58,-15.78,2.26,8.45,-.09,.373,.33)
K(1.92,-15.533,1.91,10.57,-.017,.49,.33)
K(2.5,-15.024,1.87,12.997,.018,.781,.29)
K(3.16,-14.264,1.94,15.616,.031,1.37,.22)
K(3.423,-14.16,1.94,16.8,.101,2.381,.26)
beat('Dive into the ocean alongside the hull','Trace the two directions of the long pipe','Fly over the seabed then orbit toward the repair')
K(3.71,-18.46,-8.7,17.34,.191,5.42,.31)
K(4.13,-25.7,-108.56,10.47,1.06,25.5,-1.1)
K(4.495,-13.1,bed+1.06,6.95,1.49,44.37,-1.62)
K(4.87,-17.123,bed+1.1,6.74,1.507,27.63,-1.52)
K(5.147,-21.61,bed+1.43,7.84,1.22,13.69,-1.23)
K(5.485,-24.056,bed+2.14,7.36,.22,2.41,-.25)
beat('Seat the ratchet on the repair sleeve','The seam closes and the bubble jet stops','Push to the bolt, then follow him to the bell')
K(5.755,-24.033,bed+2.1,6.538,.112,.88,-.19)
K(6.115,-24.075,bed+2.032,6.315,.021,.42,-.142)
K(6.556,-24.04,bed+2.036,6.535,-.068,.431,-.127)
K(6.93,-24.031,bed+2.073,6.418,-.131,.536,-.178)
K(7.169,-24.381,bed+2.26,7.68,-.096,.78,-.12)
K(7.56,-26.459,bed+2.37,8.39,.131,.837)
K(7.8,-27.4,bed+2.45,8.96,.265,.66)
beat('Winch pulls up the bell','Water sheds from the steel frame','Ride with the diver')
K(8.61,-25.35,-85.55,9.5,.21,.27)
K(9.07,-24,-14.3,10.41,.13,.56)
K(9.46,-22.77,2.31,15.71,.08,2.32)
K(10.13,-21.04,2.11,13.19,.13,.97)
beat('Diver crawls out of the docked bell','He stands in the pressure habitat','Truck along the floor')
K(10.36,-20.92,2.23,12.91,.125,.53)
K(10.79,-20.45,1.75,10.16,.10,.38)
K(11.12,-19.49,1.58,9.16,.08,.4)
K(11.89,-16.55,1.42,8.22,.04,.6)
K(12.46,-14.23,2.28,6.15,-.13,.24)
K(13.17,-12.79,2.53,4.29,-.13,.21)
beat('A quick bite followed by a nap','He jolts awake in the shower','Drift past his bunk')
K(13.76,-12.9,1.88,8.45,.02,1.13,.48)
K(14.22,-12.83,1.84,8.44,.03,1.19,.48)
K(15.02,-9.1,2.67,5.21,.06,.24)
K(15.57,-8.94,2.91,4.49,-.11,.09)
K(16.22,-.48,2,7.35,.12,.63,.71)
beat('Cook hustles over with dinner','He shoves the tray through the lock','Track the chef left')
K(16.86,-2.45,2.13,5.93,.14,.38,.65)
K(17.61,-4.5,2.23,5.77,.08,.55,.55)
K(18.35,-5.49,2.08,7.36,-.03,.64)
K(19,-5.49,2.15,7.62,-.09,.29)
K(19.7,-4.29,2.52,5.21,-.07,.15)
beat('Cook loses patience','He points at the lifeboat and mocks room service','Push into his steam and eyebrows')
K(20.69,-4.18,2.9,4.07,-.17,.01)
K(21.52,-4.2,2.94,3.83,-.08,-.09)
K(22.53,-4.22,2.56,5.23,.13,.16)
K(23.57,-4.27,2.61,5.66,.18,.17)
K(24.23,-5.48,2.57,7.83,.058,.23)
K(24.93,-6.97,2.93,4.09,-.08,.05)
beat('The diver nods twice','The cook is speechless','Hold the deadpan')
K(25.78,-6.98,2.99,3.38,-.12,.053)
K(26.41,-1,3.45,25.9,-.06,4.6)
K(27.18,11.13,2.44,8.69,-.13,.93)
beat('A fire breaks out near the engine room','The alarm catches the watch crew off guard','Track from the warning lamp to the running crew')
K(27.98,11.5,2.67,7.31,.14,.042)
K(28.72,8.43,3.97,3.91,.1,-.23,-2.33,.06)
K(29.58,8.1,2.97,8.52,.29,.11)
K(30.27,6.42,2.31,8.18,.19,.32)
K(31.34,9.31,2.09,7.91,.21,.13,.54,-.06)
K(31.96,12.57,2.4,11.5,.18,1.21)
K(32.57,1.94,2.38,12.74,-.12,1.52)
K(33.14,-3.48,2.29,6.07,-.19,.45)
beat('Cook checks the inspection port','An empty berth stares back','Move along his line of sight')
K(34.1,-4.98,2.8,5.22,.1,.17)
K(34.9,-5.81,2.68,7.22,.14,.45)
K(35.72,-6.99,2.62,5.31,.04,.11)
K(36.32,-6.9,2.46,5.59,-.075,.24)
K(37.12,-2.54,2.41,12.21,.14,.93)
K(37.91,2.94,2.26,6.38,-.22,.19,-.88)
beat('Depth gauge in the red','Bubbles expand in a magnified blood flow model','Descend down the panel to the cells')
K(38.93,2.72,2.85,3.97,-.06,.24,-.99)
K(40.74,2.69,2.874,3.44,.07,.066,-1)
K(41.56,3.08,1.15,3.72,.03,.15,-1)
K(42.61,3.05,1.01,1.09,.014,.04,-1)
K(44.15,3.19,1.01,.905,-.035,.02,-1)
K(45.96,3.19,1.01,1.19,-.022,.042,-1)
K(46.61,3.17,1.26,4.93,-.11,.39,-.97)
K(47.11,2.91,2.37,6.47,.14,.44,-.88)
beat('The gauge holds','Flames climb across the deck','Back away toward the davits')
K(48.26,3.07,2.48,7.66,.19,.6)
K(49.4,9.83,2.77,17.3,.16,2.64)
K(50.12,14.36,2.19,24.29,.2,4.56)
K(50.81,21.48,1.66,21.51,.15,3.91)
beat('Launch the pressurized boat','Water splashes over the gunwale','Follow down to sea level')
K(51.71,22,-1.27,18.44,.31,1.86)
K(52.68,22.12,-3.82,19.96,.13,1.15)
K(53.22,22.59,-3.14,13.86,.03,.54)
K(53.98,23.1,-2.95,5.34,.026,.2,1.16)
beat('Diver waves through the port','He gives the cook one last nod','Pull out to reveal the sealed escape boat')
K(54.78,23.72,-2.99,4.38,.075,.11,1.15)
K(55.64,24.36,-2.98,4.75,-.06,.14,1.14)
K(56.31,24.87,-3.19,10.06,.01,1.08,.72)
K(56.83,17.83,-1.69,21.52,.23,3.49,1.55)
beat('Trace the sealed escape route on the hull model','The miniature diver crawls from his bunk into the lifeboat','Approach the emergency transfer model')
K(57.37,12.35,-2.65,13.77,.062,.415,2.92)
K(57.81,11.15,-2.69,8.22,.033,.15,2.92)
K(58.34,12.14,-2.62,8.43,.033,.15,2.92)
K(58.97,13.41,-2.61,8.45,-.049,.281,2.92)
K(59.57,12.41,-2.61,13.86,-.1,.6,2.96)
beat('The chef finally gets the joke','His toque springs up','Tilt up from the model to his face')
K(60.13,14.08,2.66,6.24,-.102,.36,1.35)
K(duration,14.17,3.01,4.11,.03,.044,1.35)
export const shots=beats.map((b,i)=>({...b,line:captions.filter(c=>c[0]>=b.at&&c[0]<(beats[i+1]?.at??duration)).map(c=>c[1]).join(' '),short:keys.filter(k=>k[0]>=b.at&&k[0]<=(beats[i+1]?.at??duration))}))
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export const cameraObstacles=[
 {name:'bottom plate',center:[-2,-2.87,-3.27],size:[36,5.58,10.17],margin:.09},
 {name:'control pedestal',center:[3.14,2.03,-2.24],size:[3.34,4.06,1.72],margin:.12,targetWindows:[[38.1,40.9]]},
 {name:'tanks',center:[11.36,1.5,-2],size:[8,3,.84],margin:.1},
 {name:'airlock',center:[-5.6,2.51,-.48],size:[.68,5.09,3.95],margin:.08},
 {name:'sea floor',center:[-24,bed-1.3,-3],size:[110,2.6,58],margin:.05}
]
export const visualPlan={
 locations:[['Fire drill',1.51,'Emergency lamps on the pressurized module'],['Pipeline',6,'Marine growth on the bolted flange'],['Gantry',9.52,'Two falls and a yellow lifting eye'],['Living quarters',13.2,'Mattress, locker and shower'],['Mess',18.24,'Pass-through food lock'],['Engine bay',29.75,'Cylinder bank and klaxon'],['Control',40,'Depth gauge and bubble demonstration'],['Escape',54.65,'Orange hull, seal and sea reflections'],['Transfer model',58.25,'Lit route, bunk and sealed pod on the recovery station']].map(([name,at,detail])=>({name,at,detail})),
 actions:[
 {from:5.57,to:6.94,event:'Tighten the leaking split sleeve',actor:'diver',prop:'grip',contact:'ratchet grip'},
 {from:16.51,to:17.58,event:'Run with soup',actor:'cook',prop:'tray',contact:'serving tray'},
 {from:20.03,to:21.66,event:'Chef shakes the ladle',actor:'cook',prop:'ladle',contact:'ladle handle'},
 {from:54,to:55.52,event:'Answer the joke with a wave',actor:'diver',prop:'band',contact:'wrist seal'}
 ],
 analogy:{from:17.89,to:18.9,actors:['cook'],objects:['tray','gate'],activity:'A tiny room for a dinner plate, a bigger one for a diver',fixed:'Habitat pressure stays high',changed:'Outside hatch closes, inner one opens',outcome:'Tray arrives without venting the chamber',returnAt:24.99,returnTo:'helmet',consequence:'Diver understands the joke before the cook does',contacts:['serving tray']}
}
function hands(a){return a.body.children.filter(o=>o.name==='hand')}
function trayModel(room){
 const g=G(room)
 B(g,metal,0,0,0,1.4,.065,.824,.03)
 for(let d of [-1,1])B(g,wood,d*.689,.015,0,.077,.094,.81,.027)
 C(g,ivory,-.143,.154,0,.369,.186,.218)
 C(g,red,-.143,.246,0,.319,.024)
 for(let j=0;j<8;j++)S(g,j%2?0x6cbc34:gold,-.156+.205*Math.sin(j*4),.273,.167*Math.cos(j*5),.041,.037,.05)
 C(g,marine,.425,.189,0,.139,.328)
 O(g,metal,.425,.352,0,.129,.015)
 return g
}
const shrug=gesture(20.01,{hand:9,hold:39}),salute=gesture(53.31,{hand:12,hold:67}),jab=gesture(22.15,{hold:42}),shock=gesture(34.56,{hold:39})
function seq(t,...a){let x=a[1];for(let i=2;i<a.length;i+=2)x=mix(x,a[i+1],ease(a[i-2],a[i],t));return x}
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(52,9/16,.045,504)
 const path=cameraPath(shots,wide)
 const {environment}=buildYard(room,cast),sub=ocean(room,cast),boat=launch(room),alarm=trouble(room,cast)
 const diver=person(cast,'diver',0,{color:0x087fa2}),cook=person(cast,'cook',1,{color:0xfff3d9})
 const [dl,dr]=hands(diver),[cl,cr]=hands(cook)
 const suit=helmetKit(diver,dl,dr),hatch=exitHatch(room)
 const band=G(dr);line(S(band,yellow,0,0,0,.089,.079,.073))
 const ladle=G(cr)
 C(ladle,wood,0,.185,0,.038,.559)
 S(ladle,metal,0,.566,.021,.193,.142,.077)
 const tray=trayModel(cast),gate=G(room,-5.017,1.996,.282),inner=G(room,-6.183,1.996,.282)
 tray.scale.set(.676,.91,.812)
 const slideTable=G(room)
 B(slideTable,iron,0,-.046,0,1.138,.092,.835,.032)
 for(let i=0;i<7;i++)bar(slideTable,metal,[-.519+.173*i,.007,-.39],[-.519+.173*i,.007,.39],.017)
 for(let d of [-1,1])bar(slideTable,iron,[.047,-.11,d*.276],[.857,-.11,d*.276],.056)
 for(const g of [gate,inner]){
  B(g,iron,0,0,0,.102,1.097,1.899,.03)
  B(g,metal,0,0,.968,.117,1.09,.055)
  B(g,red,0,.067,1.04,.176,.26,.068,.031)
 }
 const spoon=G(dr);C(spoon,metal,0,.156,0,.023,.31);S(spoon,ivory,0,.321,0,.109,.064,.074)
 const kettle=G(dl);C(kettle,red,0,.14,0,.279,.235,.147);C(kettle,ivory,0,.256,0,.283,.036)
 C(kettle,oxide,0,.28,0,.247,.015)
 for(let k=0;k<7;k++)S(kettle,k%2?0x87ac32:gold,.17*Math.sin(k*4),.301,.127*Math.cos(k*5),.042,.033,.052)
 const snores=Array.from({length:3},()=>{const g=G(cast)
 for(let d of [-1,1])B(g,ivory,0,d*.119,0,.22,.046,.041,.01)
 B(g,ivory,0,0,0,.051,.293,.04).rotation.z=-.72
 return g})
 const fumes=[]
 for(let d of [-1,1])for(let i=0;i<6;i++){
   const o=S(cast,ivory,0,0,0,1);fumes.push({o,d,i})
 }
 // Foreground inspection ring, cutaway chamber
 const port=G(room,-7.06,2.7,1.58)
 for(const [r,m,h] of [[1.164,black,.134],[1.266,metal,.079],[1.031,metal,.049]])rim(port,m,0,0,0,r,h)
 for(let i=0;i<16;i++)disk(port,ivory,1.151*Math.sin(i*pi/8),1.151*Math.cos(i*pi/8),.13,.04,.063)
 const cabin=living(room,cast,diver,port),showRoute=evacuation(room,cast)
 const crew=Array.from({length:6},(_,i)=>person(cast,'deck',i+3,{color:[0xb83724,0x174d72,0xd26914][i%3]}))
 room.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){o.receiveShadow=true;o.castShadow=true}});const subjects={diver,cook,ladle,grip:sub.grip,band,gate,tray,helmet:diver.hat}
 const gear=G(room)
 B(gear,iron,-19.455,-.07,.16,.91,.14,2.61,.033)
 for(let k=0;k<6;k++)B(gear,k%2?yellow:black,-19.84+.15*k,-.063,1.481,.146,.118,.05)
 for(let k=0;k<3;k++)ao(gear,-15.7+k*3.22,.023,-1.01,4.52,2.88,true)
 for(let k=0;k<5;k++)ao(gear,-2.6+k*3.57,.023,-1.78,5.22,3.16,true)
 for(let j=0;j<6;j++){
  const x=6.88+j*1.326;B(gear,wood,x,5.98,-.436,1.246,1.21,.985,.038)
  for(let d of [-1,1])B(gear,iron,x+d*.434,5.98,.089,.07,1.23,.066)
 }
 const dockLight=glow(room,-4.96,2.78,1.48,.68,.69,0x7aff88)
 function pose(t,i){
  path(camera,t,i);camera.focus=t>=37.93&&t<=41.61?camera.position.distanceTo(V(t<41?2.69:3.14,t<41?2.89:1,-.897)):12
  hatch(t);alarm(t);environment(t,camera);boat.pose(t)
  const bx=-27.5+3.5*ease(7.53,9.4,t)+2.05*ease(9.48,10.22,t)
  let by=mix(bed,camera.position.y-3.08,ease(7.8,8.07,t))*(1-ease(9.17,9.46,t))
  by=Math.min(0,Math.max(bed,by))
  sub.update(t,bx,by)
  const p=shrug(t),j=jab(t),s=salute(t),w=shock(t)
  const chefX=seq(t,15.75,.481,17.73,-4.157,19.36,-4.181,21.22,-4.211,24.8,-4.032,27,-1.4,29.74,4.94,31.28,6.18,33.54,-4.07,35.96,-4.11,39,-.91,46.71,-.81,48.72,6.12,50.71,14.14)
  const walk=bump(t,15.75,1.98)+bump(t,24.8,4.94)+bump(t,29.74,1.54)+bump(t,31.28,2.26)+bump(t,35.96,3.04)+bump(t,46.71,2.01)+bump(t,48.72,1.99)
  const serving=ease(17.22,18.14,t),push=ease(17.69,18.24,t),slide=ease(18.55,19.12,t)
  const tx=mix(chefX,-5.6,push)-1.385*slide,ty=mix(1.637+.074*walk*Math.sin(t*15),1.49,serving)
  const receive=ease(19.09,19.49,t)
  const extension=ease(17.32,18.24,t)
  slideTable.position.set(-5.631-1.354*extension,1.432,.73+.36*receive)
  slideTable.scale.x=.035+.965*extension
  tray.position.set(tx,ty,1.79-1.06*ease(16.25,17.52,t)+.36*receive);tray.rotation.z=.047*walk*Math.cos(18*t)*(1-serving)
  const ang=seq(t,15.7,-.36,17.47,-.056,18.23,-.325,19.43,-.224,22.24,.08,24.6,-.41,26.8,.71,30,.81,31.41,-.68,33.83,-.34,35.66,-.24,36.42,.65,55,.42,59.72,-.37,60.21,.07)
  const servingHand=(d,normal)=>({body})=>{
   const loc=body.worldToLocal(tray.localToWorld(V(d*.51,-.093,.22)))
   if(d<0&&t>19.2&&t<25.2){
    const reach=ease(21.87,22.44,t)-ease(23.52,24.19,t)
    const target=body.worldToLocal(V(-4.873,2.38+.274*Math.sin(t*6),.404))
    return V(-.474,1.64+.27*Math.sin(t*5),.295).lerp(target,reach).toArray()
   }
   return loc.lerp(V(...normal),ease(d>0?17.62:18.06,d>0?17.99:18.44,t)).toArray()
  }
  let state=t<16.68?'smirk':t<17.34?'shock':t<18.47?'doubt':t<19.8?'grin':t<20.31?'doubt':t<21.1?'rage':t<24.55?'talk':t<25.62?'laugh':t<27.25?'doubt':t<34.74?'panic':t<35.27?'shock':t<36.31?'cry':t<55.2?'panic':t<60.07?'doubt':t<60.51?'shock':'laugh'
  const cz=1.16-1.14*ease(16.25,17.52,t)+1.14*ease(25,26,t)+.19*ease(49,50,t)
  cook(t,chefX,cz,state,{skipInk:true,tilt:.13*p.head-.16*w.head+.096*Math.sin(6*t),turn:-.29+.39*j.head+.21*Math.sin(t*5),look:t<25?-.7:1,lookY:t<19?.63:t>59.97?.22:-.31,nod:.21*Math.sin(t*6),flush:.96*bump(t,19.92,2.2),lean:.09*Math.sin(6*t)+.083*p.body+.21*w.body,yaw:ang,run:walk,hop:.23*p.hat+.16*bump(t,21.1,.52)+.24*bump(t,35.1,.45)+.37*bump(t,60.09,.54),
   L:servingHand(-1,[-.57-.47*j.hand-.25*w.hand,1.59+.39*Math.sin(t*5)+.97*j.hand+1.14*w.hand,.31]),
   R:servingHand(1,[.626+.21*Math.cos(7*t)+.17*j.hand,1.64+.31*Math.sin(9*t)+1.076*p.hand+.65*j.hand+.94*w.hand,.444])})
  ladle.visible=true;ladle.rotation.z=-.65+.36*Math.sin(t*12)-.42*p.hand
  gate.position.y=1.996+1.224*(1-ease(18.24,18.39,t));inner.position.y=1.996+1.224*(ease(18.39,18.55,t)-ease(19.12,19.39,t))
  dockLight.material.opacity=.8*bump(t,18.35,.76)
  for(let {o,d,i:k} of fumes){
   let a=(t*2+k*.166)%1,b=bump(t,20.14,1.34);o.visible=b>.01
   o.position.set(chefX+d*(.58+a*.55),3.05+a*.33+.09*Math.sin(k*6+t*21),cz+.07);o.scale.setScalar((.037+.116*a)*b*Math.sin(pi*a))
  }
  port.scale.setScalar(.00001+.99999*ease(26.3,27.35,t))
  // The alarm is a flash-forward. Return to the original point in time out of view.
  let x=-15.33-.184*bump(t,1.26,.573)+2.751*ease(1.809,3.452,t),y=0,z=.525,crawl=ease(1.455,1.974,t),run=0
  let L,R,em=t<1.34?'shock':t<1.91?'panic':t<2.57?'rage':t<2.88?'panic':'rage',tilt=-.188*bump(t,1.32,.54),lean=0,yaw=0,turn=-.487+.77*ease(1.384,1.653,t),nod=0

  const cutlery=ease(12.44,12.83,t)-ease(13.48,13.76,t)
  snores.forEach((o,k)=>{const f=(t-13.58-k*.116)/.643
   o.visible=f>0&&f<1;o.position.set(-11.37+f*.5,2.4+f*.74,.92);o.scale.setScalar(.001+Math.sin(pi*clip(f))*(1.17-.21*k))})
  spoon.scale.setScalar(cutlery+.001);kettle.scale.setScalar(cutlery+.001)
  spoon.visible=kettle.visible=t>12.44&&t<13.78
  if(t>=4.04&&t<10.26){
   const loading=ease(7.04,7.918,t)
   x=mix(-24.641,bx,loading);y=by;z=.235+.21*loading;crawl=0;run=bump(t,7.04,.878)
   const push=bump(t,5.447,.376)+bump(t,5.997,.34)+bump(t,6.511,.383)
   lean=.091*Math.sin(t*8)-.054*push;nod=.102+.179*push;turn=.18+.177*Math.cos(t*6);tilt=.076*Math.sin(t*8)
   em=t<5.48?'doubt':t<6.039?'rage':t<6.29?'shock':t<6.86?'rage':t<7.1?'shock':t<7.92?'grin':t<9.2?'panic':'smirk'
   L=[-.591-.121*push,1.741+.354*Math.cos(t*8),.27]
   R=({body})=>body.worldToLocal(sub.grip.localToWorld(V(0,0,0))).lerp(V(.617,1.747,.243),ease(7,7.231,t)).toArray()
  }else if(t>=10.26&&t<31.7){
   z=.46-.62*ease(11.4,13.05,t)+.32*bump(t,14.38,1.97)
   x=seq(t,10.26,-21.95,10.75,-21.95,11.22,-19.86,11.87,-17.11,12.94,-12.86,14.09,-12.53,15.04,-9,15.58,-8.99,17.8,-6.968,25.87,-6.972,29.4,-8.3,31.7,-7.01)
   run=bump(t,11.83,1.11)+bump(t,14.09,.95)+bump(t,15.58,2.22)+bump(t,25.87,3.53)+bump(t,29.4,2.3)
   crawl=ease(10.26,10.75,t)-ease(11.73,12.43,t)
   yaw=(1-crawl)*run*.72;turn=.28*Math.sin(4*t);nod=.106*Math.sin(t*6)
   em=t<11?'grin':t<12.51?'doubt':t<13.33?'talk':t<13.8?'grin':t<14.46?'grin':t<15.18?'shock':t<16?'laugh':t<18.31?'doubt':t<19.81?'grin':t<25.09?'doubt':t<25.38?'smirk':t<27.1?'grin':'panic'
   if(t>12.4&&t<14.49){
    const bite=bump(t,12.71,.84),nap=bump(t,13.5,1.01)
    L=[-.39,1.65+.44*bite+.49*nap,.61];R=[.65-.53*bite-.34*nap,1.88+.59*bite+.56*nap,.61]
    lean=-.44*nap;tilt=-.34*nap;nod=.16*bite+.27*nap
   }else if(t>=14.49&&t<16.03){
    L=[-.73,2.45+.51*Math.sin(t*16),.31];R=[.78,2.55+.47*Math.cos(t*16),.412];lean=.123*Math.sin(14*t)
   }else if(t>=16.03){
    let take=bump(t,18.6,1.24)
    L=[-.51,1.9+.22*Math.cos(6*t),.29+.56*take];R=[.58,2.17+.265*Math.sin(6*t),.11+.68*take]
    turn=.36;nod=.34*(bump(t,24.938,.337)+bump(t,25.34,.351))-.13;tilt=.038*Math.sin(t*6)
   }
  }else if(t>=31.7&&t<50.28){
   x=seq(t,31.7,-7.01,33.07,-7,48.26,14.44,49.96,22);z=seq(t,31.7,-.16,32.74,-4.92,47.23,-4.92,48.99,.52,50.28,.61);y=.318*ease(47.23,49.96,t);crawl=.96*(ease(32.82,33.31,t)-ease(49.48,50.27,t));run=bump(t,31.7,1.14);em='panic'
  }else if(t>=50.28){
   const anchor=boat.boat.localToWorld(V(0,.318,.61))
   x=anchor.x;y=anchor.y;z=anchor.z;turn=-.17+.2*Math.sin(t*5);lean=.119*Math.sin(6*t);tilt=.118*Math.sin(7*t);nod=.29*bump(t,59.75,.4)
   crawl=0;R=[.78+.22*Math.sin(t*19),1.99+1.34*s.hand+.239*Math.sin(15*t),.402];L=[-.63,2.24+.19*Math.cos(7*t),.36]
   em=t<52.83?'panic':t<54.12?'shock':t<54.72?'grin':t<55.56?'laugh':t<59.58?'grin':'smirk'
  }
  if(crawl>0){
   const down=d=>({body})=>{
    const cycle=13.27*t
    let hand=V(.71+d*.381*Math.sin(cycle),.073+.253*Math.max(0,Math.cos(cycle)*d),.329*d)
    hand.sub(body.position).applyQuaternion(body.quaternion.clone().invert())
    return V(d*.58,1.71,.21).lerp(hand,crawl).toArray()
   }
   L=down(-1);R=down(1);lean=-(1.228+.039*Math.sin(26.54*t))*crawl;tilt=.841*crawl;turn=.173-.41*bump(t,2.34,.576)
  }
  diver(t,x,z,em,{skipInk:true,y,run,L,R,crawl,turn,nod,tilt,lean,yaw,look:t<24.7?.71:t<25.19?-.87:t<31?.76:-.49,hop:.11*bump(t,15,.47)+.13*bump(t,25.25,.35),jump:.135*bump(t,14.95,.49),scale:t>=50.28?.823:1})
  suit(t)
  if(cutlery>0){
    kettle.quaternion.copy(dl.getWorldQuaternion(new T.Quaternion())).invert()
    spoon.quaternion.copy(dr.getWorldQuaternion(new T.Quaternion())).invert()
    spoon.rotateZ(.24+.32*bump(t,12.71,.84))
  }
  diver.ground.visible=t<31.7
  cabin(t);showRoute(t)
  crew.forEach((a,k)=>{
    let top=k>2,u=top?k-3:k
    let prog=ease(28.25+.11*u,33.15+.11*u,t)
    let cx=top?-13.3+u*6.01+14.31*prog:6.15-u*2.44+[7.51,5.43,5.26][u]*prog
    const movement=bump(t,28.25+.11*u,4.9)
    const mode=t<27.42?['smirk','talk','doubt'][u]:t<28.72?'shock':'panic'
    a(t,cx,top?-2.75:-.345,mode,{skipInk:true,y:top?5.74:0,yaw:movement?.97:-.41,run:movement*1.16,scale:top?.85:.936,lean:-.17*movement,turn:.4*Math.sin(t*5+k),nod:.12*Math.sin(t*4+k),look:movement?1:-.7,L:[-.499,1.96+.43*Math.sin(t*12+k),.37],R:[.491,2.25+.44*Math.cos(t*12+k),.46]})
  })
 }
 function contacts(report,t){
  const pos=o=>o.getWorldPosition(V())
  const dist=(a,b)=>pos(a).distanceTo(pos(b))
  report('cook','airlock jamb',pos(cook.head).x+5.26-.605)
  const resting=t>=13.454&&t<=14.494
  report('diver','helmet above deck',pos(diver.head).y-(resting?0:diver.root.position.y)-.57)
  if(t>13.83&&t<14.13)report('head','bunk frame',pos(diver.head).y-1.66)
  if(t>10.8&&t<11.65)report('head','transfer roof',3.54-pos(diver.head).y-.73)
  if(t>28.9&&t<33.2)for(let k=0;k<3;k++)report('worker '+k,'engine fire',pos(crew[k].head).z+1.89-.63)
  if(t>57.29&&t<59.61)report('lens','escape model',camera.position.z-3.52)

  report('cook','diver',dist(diver.head,cook.head)-1.24)
  for(let k=0;k<crew.length;k++){
   for(let j=0;j<k;j++)report('crew '+k,'crew '+j,dist(crew[k].head,crew[j].head)-1.18)
   report('crew '+k,'chef',dist(crew[k].head,cook.head)-1.16)
  }
  if(t>=5.47&&t<=6.99){
   report('hand','ratchet grip',.012-dist(dr,sub.grip))
   report('diver helmet','socket boss',dist(diver.head,sub.socket)-1.083)
   report('clamp','lower seam',sub.lid.position.y)
  }
  if(t>=1.27&&t<=3.41){
   const face=pos(diver.head)
   report('framing','visible face',1-Math.abs(face.project(camera).x)-1.24/camera.position.z)
   report('framing','visible EXIT',1+V(-17.94,3.32,-.48).project(camera).x)
   report('feet','exit hatch',Math.min(...diver.feet.map(f=>pos(f).z))+.158)
   report('helmet','rear bulkhead',pos(diver.head).z+.43)
  }
  if(t>=21.87&&t<=24.19)report('hand','chef side of airlock',pos(cl).x+5.01-.081)
  if(t>=16.41&&t<18.065)report('hand','serving tray',.011-pos(cl).distanceTo(tray.localToWorld(V(-.51,-.093,.22))))
  if(t>19&&t<26)report('hand','ladle handle',.01-dist(cr,ladle))
  if(t>53)report('hand','wrist seal',.01-dist(dr,band))
  if(t>10.7&&t<30.3)report('helmet','ceiling',4.79-pos(diver.head).y-.84)
  if(t>=47.1)report('chef','coupling',15-pos(cook.head).x-.57)
  if(t>=17.45){
   for(let hatch of [gate,inner]){
    const dx=Math.abs(tray.position.x-hatch.position.x)
    report('tray',hatch===gate?'galley hatch':'habitat hatch',Math.max(dx-.547,hatch.position.y-.55-tray.position.y-.36))
   }
  }
  for(let a of crew.slice(3))report('crew on roof','ship edge',15.24-a.root.position.x-.58)
  if(t>10.7&&t<30.3)report('diver','bulkhead',-6.11-pos(diver.head).x-.57)
  if(t>17.65&&t<19.21)report('meal','channel floor',tray.position.y-.04-1.44)
 }
 return {room,cast,camera,pose,subjects,contacts}
}

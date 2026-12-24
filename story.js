import {weightGag} from './thought.js'
import {T,V,ease,pi,mix,group,box,ball,rod,cyl,ring,basic,stroke} from './king/studio.js'
import {cameraPath} from './studio/direction.js'
import {world,cream,navy,light} from './park.js'
import {track} from './rails.js'
import {fleet} from './passengers.js'
import {station,bus} from './station.js'
import {duration,captions} from './timing.js'
export * from './timing.js'
const keys=[],beats=[]
// Booth angles use the original station datum, then translate onto the
// raised maintenance deck, outside all five passes through the loop.
const K=(t,x,y,z,d,a=0,h=0,l=0)=>{
 const deck=z>=8&&x<0
 keys.push([t,x-(deck?14.35:0),y+(deck?5.4:0),z,d,a,h,l])
}
const F=(t,d,a=0,h=0,l=0)=>K(t,0,16,0,d,a,h,l)
function beat(action,reaction,camera){beats.push({at:keys.at(-1)[0],action,reaction,camera})}
K(0,-6.31,3.35,9.64,5.62,-.205,-.12)
beat('Slide the pin to tighten the crown','Engineer smiles at the reshaped rail','Plan to hard hat')
K(.55,-6.34,3.31,9.62,5.73,-.19,-.07)
K(1.56,-6.29,3.31,9.71,5.51,-.12,.09)
K(2.2,-6.19,3.38,9.58,5.87,-.08,.19)
K(2.97,-5,3.76,9.3,7.88,-.19,.39)
K(3.6,-8,12.7,6,31,-.17,1.13)
F(4.72,52,.061,3)
beat('Original circular loop','Car enters the loop','Retreat above the booth')
F(5.94,50.7,.11,1)
F(6.85,48,.048,.25)
F(7.61,22,.23,1)
beat('Car coasts over the peak','Bodies slide into harnesses','Follow front row upside down')
F(8.54,5.93,.84,.11)
F(9.42,3.87,.98,-.13)
F(10.28,3.06,.88,.14)
F(11.44,4.3,.64,.32)
K(12,-7,14.2,0,17,.019,1.7)
K(12.55,-4.79,4.33,8.84,9.36,.075,.26)
beat('Owner orders more speed','Engineer flinches','Dive to control platform')
K(13.33,-3.72,3.46,9.29,5.22,-.23,-.12)
K(13.97,-3.81,3.56,9.31,5.4,-.13,-.21)
K(14.59,-3.86,3.52,9.41,4.48,-.055,-.14)
K(14.83,-3.79,3.64,9.41,4.76,-.035,-.19)
K(15.28,-8.6,11.2,6,18,.13,2.3)
F(15.71,26,.24,.12)
beat('Higher speed holds riders in place','Riders throw up hands','Rise to the inverted car')
F(16.45,6.64,.77,.03)
F(17.34,4.54,.99,-.19)
F(18.42,5.15,.89,.22)
F(19.48,10.76,.272,.43)
beat('Car dives and straightens','Passengers collapse into seats','Follow through the valley')
F(20.22,7.21,.62,.12)
F(20.82,4.56,.95,.041)
F(21.74,5.17,.88,.35)
F(22.58,5.49,1.06,.12)
F(23.14,5.38,1.01,.07)
F(23.62,29,.16,.021)
beat('A slower pass and a faster one','Hanging versus squashed','Rise to crown then swoop low')
F(24.14,4.32,.813,.13)
F(24.91,4.95,.86,.19)
F(25.66,13.62,.172,.22)
F(26.49,5.06,.86,.21)
F(27.26,4.38,.925,.16)
K(27.86,-4.51,4.28,8.12,12,.064,1.18)
K(28.33,-5.26,3.61,9.48,5.18,.056,.35)
beat('Engineer pulls lever back','New loop widens below','From hand to full track')
K(28.97,-5.22,3.47,9.54,4.46,.06,.1)
K(29.5,-8.8,12.5,6.1,22,-.078,2.58)
F(30.1,51.5,-.079,2.82)
F(31.69,51.58,.106,1.33)
beat('Bus takes tight turn','Passenger slides into neighbour','Fly over midway and peek through windshield')
K(32.35,13,10,4,34,.31,6.3)
K(33.19,25,3.5,8,12,-.272,1.95)
K(34.21,27,3.3,10,8.3,-.116,.26)
K(35.13,28,3.1,11,6.58,.074,.038)
K(36.15,28,3.1,14,5.57,.02,.094,-.065)
K(37.09,28,3,18,6.21,-.107,.17)
K(37.73,18,6.93,11,27,.1,5.3)
beat('Train rushes onto broad approach','Riders sit comfortably','Sweep back over the bend')
K(38.5,-1,8.4,1,26,.2,1.95)
F(39.5,9.51,.44,1.56)
F(40.28,12,.46,.29)
F(41.12,19.85,.222,.16)
F(42.11,15.27,.29,1.31)
beat('Car slows near tighter apex','Seat presses down on passengers','Arc from rails to harness')
F(43.18,6.88,.847,.02)
F(44.21,5.13,.953,-.13)
F(45.35,8.89,.474,.07)
F(46.62,7.41,.557,.19)
F(47.59,5.63,.834,.11)
F(48.62,17,.234,.36)
K(49.26,-4,9,0,29,.017,2.64)
K(49.88,-9,7.47,-1,15.14,.477,1.28)
beat('Owner takes first ride','Smiles through the bottom','Meet the owner on approach')
F(50.85,4.49,.94,.218)
F(51.77,3.39,.97,.14)
F(52.43,5.15,.764,.241)
F(53.21,9.56,.403,.12)
F(54,10.91,.251,.81)
beat('He braces against the harness','Looks up at the seat','Follow him to the crown')
F(54.96,4.26,.87,.14)
F(55.91,3.23,.97,.21)
F(56.75,3.18,.81,.148)
F(57.58,4.87,.757,.34)
beat('Cushion pushes down from above','Owner laughs in relief','Emphasise seat then face')
F(58.98,4.52,.64,.22)
F(59.77,3.43,.738,.169)
F(duration,4.32,.967,.01)
export const shots=beats.map((b,i)=>{
 const end=beats[i+1]?.at??duration
 return {...b,line:captions.filter(([t])=>t>=b.at-.03&&t<end-.03).map(c=>c[1]).join(' '),short:keys.filter(([t])=>t>=b.at&&t<=end)}
})
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
export const captionY=t=>1340+220*weight(t,-1,0,2.55,3.18)-72*weight(t,12.68,13.21,14.9,15.56)+125*weight(t,8.36,9.4,11.41,12.55)+146*weight(t,54.43,55.7,61,62)
export const flights=[{from:31.69,to:33.4},{from:37.09,to:38.85},{from:49.12,to:51.8}]
const weight=(t,a,b,c,d)=>ease(a,b,t)*(1-ease(c,d,t))
const windows=[[6.83,8.36,11.41,12.57],[14.87,16.28,23.19,23.66],[23.48,24.13,27.26,27.99],[37.88,39,48.63,49.62],[49.27,50.71,62,63],[31.8,33.35,37.09,38.28]]
const Z=V(0,0,1),Y=V(0,1,0)
function pressure(car){
 const arrows=[]
 for(let j of [-1,1]){
  const p=group(car.base,-1.422,1.07,j*.525)
  const gold=basic(0xffcf22)
  cyl(p,gold,0,.244,0,.043,.5)
  cyl(p,gold,0,.585,0,0,.254,.127)
  arrows.push(p)
 }
 return v=>{for(let a of arrows){a.visible=v>.005;a.scale.setScalar(v)}}
}
export function build(wide){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(52,9/16,.055,360),helper=new T.PerspectiveCamera()
 world(room,cast)
 const path=track(cast),booth=station(cast),shuttle=bus(cast),cars=fleet(cast)
 const imagine=weightGag(cast),travel=cameraPath(shots,wide),showPush=pressure(cars[4]),showProof=pressure(cars[3])
 cast.traverse(o=>{
  if(!o.isMesh||o.material.isMeshBasicMaterial||o.material.transparent)return
  o.castShadow=true;o.receiveShadow=o.name!=='face'
 })
 function pose(t,i=indexAt(t)){
  path(t);booth.update(t);shuttle.update(t)
  if(t===0)cast.traverse(o=>{if(o.isInstancedMesh&&o.count>o.instanceMatrix.count)throw Error("Incomplete instance data")})
  cars.forEach(c=>c.update(t))
  showProof(weight(t,45.36,45.69,47.58,47.89)*(.94+.06*Math.sin(t*17)))
  showPush(weight(t,57.55,57.94,60.42,60.72)*(.94+.06*Math.sin(t*17)))
  travel(camera,t,i)
  travel(helper,t,i,{target:[0,0,0]})
  let offset=helper.position,aim=camera.position.clone().sub(offset)
  for(let j=0;j<6;j++){
   const w=weight(t,...windows[j])
   if(w<=0)continue
   const busRide=j===5,f=cars[j]?.current
   const target=busRide?shuttle.target():f.at(-.46,1.74+.54*(j===1?weight(t,21.57,22.17,23.03,23.58):0)-.242*(j===4?ease(57,58.7,t):0),.085)
   aim.lerp(target,w)
   offset.lerp(offset.clone().applyAxisAngle(busRide?Y:Z,busRide?shuttle.yaw:f.theta),w)
  }
  camera.focus=offset.length()
  camera.position.copy(aim).add(offset)
  camera.lookAt(aim);camera.rotateZ(-.075*weight(t,35.1,36,36.55,37.19)+.063*weight(t,19.1,19.7,20.21,20.65))
  camera.updateMatrixWorld(true)
  imagine(t,cars[1].current,camera)
 }
 function contacts(report,t){
  booth.contacts(report);shuttle.contacts(report)
  for(let c of cars){
   c.contacts(report,t)
   if(c.base.visible)report('camera','train',camera.position.distanceTo(c.current.at(0,1.34)) - 1.67)
  }
  for(const [i,j] of [[0,1],[1,2],[3,4]])if(cars[i].base.visible&&cars[j].base.visible){
   report('train '+i,'train '+j,cars[i].current.at(0,1.38).distanceTo(cars[j].current.at(0,1.38))-3.54)
  }
  report('camera','ground',camera.position.y-.1)
 }
 return {room,cast,camera,pose,contacts}
}

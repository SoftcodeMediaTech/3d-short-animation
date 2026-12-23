import {T,V,ease,clip,pi} from './king/studio.js'
import {cameraPath} from './studio/direction.js'
import {lighting} from './studio/hall.js'
import {solid} from './studio/clearance.js'
import {harbor} from './harbor.js'
import {vessel,X,hullY} from './boats.js'
export {hullY}
import {duration} from './timing.js'
export * from './timing.js'
const keys=[]
const K=(t,x,y,z,d,a=0,h=0,l=0)=>keys.push([t,x,y,z,d,a,h,l])
const H=(t,x,y,z,...k)=>K(t,-X+x,hullY(t,0)+y,z,...k)
const R=(t,x,y,z,...k)=>K(t,X+x,hullY(t,1)+y,z,...k)
H(0,-.52,-.858,.092,1.09,-.29,-.61)
H(.53,-.52,-.791,.087,1.1,-.08,-.83)
H(1.16,.52,-.784,.09,1.36,.11,-.87)
H(1.81,.05,-.815,.08,2.19,.16,-2.06)
H(2.28,0,-.789,.08,2.21,.08,-1.94)
H(2.78,.13,.11,0,12.71,.46,-1.12)
K(3.48,-2,2.72,0,19.7,.68,3.65)
K(4.71,-.18,.35,0,28.52,.27,6.62)
K(5.62,0,.03,0,29.75,-.08,2.69)
K(6.16,0,-.65,0,18.68,-.16,1.61)
K(7.16,0,-9.59,-.19,5.85,-.24,.22)
K(7.79,0,-10,-.17,3.15,.04,.11)
K(8.26,.09,-9.92,-.08,6.22,.33,.18)
R(9.65,-2.76,.03,0,4.18,-.6,-.53)
R(10.23,-1.66,.22,.09,8.57,-.46,-.81)
R(10.91,0,3.01,1.96,6.4,-.11,3.19)
R(11.64,0,1.22,1.96,3.96,.49,4.79)
R(12.07,0,.37,1.96,3.52,.67,3.23)
R(12.69,0,-.28,1.96,3.32,.42,-2.57)
R(13.17,.06,-.3,1.27,5.24,.08,-2.34)
K(13.91,-1.18,-.87,.07,13.81,-.51,-1.69)
H(14.45,0,-.748,.081,2.32,-.13,-2.43)
H(14.91,0,-.733,.081,2.21,.14,-2.27)
K(15.61,1.18,.64,0,16.26,.38,2.47)
R(16.33,.61,1.11,.04,4.63,.74,.37)
R(17.41,1.04,.934,.15,5.12,1.07,.08)
R(18.41,.58,.332,.13,10.29,.87,1.88)
R(19.26,.01,-.24,1.59,5.88,.28,-2.54)
R(20.15,.04,0,.65,11.52,-.36,-2.04)
K(21.46,.06,-3.79,0,27.85,-.49,.41)
K(22.26,-.28,-4.7,0,29.46,-.29,.36)
K(23.56,3.62,-9.96,0,16.28,.25,1.33)
R(24.43,.06,-.16,1.53,6.66,.56,3.19)
R(25.3,0,-.24,1.96,2.32,.28,3.83)
R(26.24,0,-.24,1.96,2.34,-.24,3.27)
R(26.97,.11,-.14,1.03,6.98,-.57,3.19)
R(27.68,-.24,.19,.05,14.36,-.19,1.37)
R(28.62,-.17,.23,.15,13.52,.15,.16)
R(29.6,1.62,.12,.56,6.21,.45,-.39)
R(30.51,1.96,.03,.54,5.45,.86,-.25)
R(31.32,1.33,.11,.47,8.82,1.17,-.17)
R(32.4,.21,.14,0,13.72,.68,-.74)
R(33.86,-.11,.11,0,14.34,.18,-.78)
K(34.96,-.68,-1.46,0,26.83,-.47,-.85)
H(35.86,.1,.17,0,13.26,-.76,2.91)
H(36.72,.42,.63,0,7.76,-.53,1.47)
H(37.7,0,-.77,.08,2.36,.07,-2.29)
H(38.71,-.29,-.29,.29,7.42,.13,-1.36)
H(39.99,.07,-.123,.236,4.67,.01,-.22)
H(40.99,.04,-.089,.228,4.43,-.15,-.11)
H(41.57,-.46,.06,.266,4.22,-.29,-.19)
H(42.31,-.865,.75,.086,2.23,-.37,1.37)
H(43.51,-.876,.822,.06,1.93,.29,1.56)
H(44.32,-.88,.918,.07,3.29,.46,1.03)
H(45.19,.07,-.52,.12,4.51,.17,-1.45)
H(46.3,.04,-.39,.19,4.67,-.09,-.75)
H(47.16,.04,-.19,.22,5.11,-.14,-.27)
H(48.63,-.08,.12,.02,13.43,-.54,.47)
K(49.86,-3.91,-8.97,0,16.84,-.16,.93)
H(50.51,-.19,.04,.14,13.64,.14,.17)
H(51.33,-1.41,-.242,.26,3.14,.08,-.4)
H(52.56,-1.5,-.142,.28,2.84,-.04,-.21)
H(53.34,-.97,-.13,.29,5.43,-.17,-.08)
H(54.31,-.16,.17,.01,13.53,-.41,.45)
H(55.78,-.16,.13,.03,14.68,-.16,.94)
H(56.68,.17,.17,.02,15.14,.11,.73)
H(57.49,.34,.04,0,14.58,.46,.24)
H(58.43,.42,.15,.09,13.21,.87,.07)
H(59.49,.34,.09,.02,11.76,1.16,-.67)
H(60.54,.36,.11,.04,13.46,.89,-.24)
H(61.23,.16,.09,.03,10.44,.32,.44)
H(62.05,-.874,.789,.081,2.48,-.29,1.54)
H(62.61,-.874,.785,.084,2.66,-.23,.77)
H(63.56,-.38,.264,.28,3.29,.014,.01)
H(64.46,-.04,-.084,.26,5.15,.094,-.16)
H(65.54,.04,-.28,.23,5.38,.128,-.6)
H(66.78,0,-.73,.107,3.63,-.068,-1.63)
H(67.52,0,-.73,.109,3.76,-.21,-2.16)
H(68.53,.07,.25,.02,13.38,-.71,.53)
H(69.47,.12,.37,.04,11.92,-.74,1.73)
H(70.29,.46,.59,.11,8.61,-.47,1.14)
H(71.14,0,-.732,.078,2.53,.26,-2.64)
H(duration,0,-.738,.077,2.19,-.11,-2.25)
const beats=[
[0,'two holes','Twin bits bore the belly plate','Two dark ports remain','Rack between drill bits'],
[2.78,'two engineers','Yellow lowers into the bay','The hull settles next to red','Arc over the two lanes'],
[5.62,'ten meters','Follow the depth pole down','Gold marks the target','Tilt down then return to red'],
[9.65,'huge propeller','Shaft lowers onto red','Rotor turns','Track the hoist and dive beneath the blades'],
[13.17,'two holes','Rival spots the open ports','His taunt comes over the radio','Sweep to yellow then back to the sail'],
[18.41,'shoots straight down','Rotor pushes water up','Red dives as yellow floats','Follow and pull out to compare'],
[23.56,'shuts off','Drive disengages','Blades coast to a halt','Rise above the rotor'],
[27.68,'starts rising','Red drifts up','Depth falls through nine eight seven','Approach the instrument'],
[31.32,'upward force','Forces appear on red','The larger arrow points up','Rise with red then travel to yellow'],
[35.86,'still floating','View dips underwater','Cutaway reveals air','Roll under both holes then level off'],
[40.99,'opens a valve','Hatch opens','Vent lifts and air escapes','Follow pipe up to valve'],
[44.32,'seawater pours in','Both holes admit water','Tank fills and hull descends','Follow the waterline'],
[48.63,'ten meters','Yellow nears the gold line','Trim is adjusted','Follow the hull to the second tank'],
[50.51,'second tank','Pump removes some water','Downward force shrinks to match lift','Pan from depth gauge then pull back'],
[55.78,'three seconds','Time accelerates','Depth stays constant','Track the clock then reveal the fixed mark'],
[61.23,'compressed air','Vent closes','Pressure drives water from the tank','Trace air supply and outlet streams'],
[67.52,'resurfaces','Yellow rises','The ports remain open','Surface with yellow then arc under the hull']]
export const shots=beats.map(([at,line,action,reaction,camera],i)=>({at,line,action,reaction,camera,blur:.47,short:keys.filter(k=>k[0]>=at&&k[0]<=(beats[i+1]?.[0]??duration))}))
export const indexAt=t=>shots.findLastIndex(s=>s.at<=t)
export function build(){
 const room=new T.Scene(),cast=new T.Scene(),camera=new T.PerspectiveCamera(51,9/16,.04,130)
 lighting(room,cast);room.userData.exterior=true
 cast.getObjectByName('shadow floor').visible=false
 const env=harbor(room,cast),boats=[vessel(cast,0),vessel(cast,1)],path=cameraPath(shots,false)
 const sun=cast.getObjectByName('Sunlight'),rim=cast.getObjectByName('Warm rim')
 room.getObjectByName('Sunlight').castShadow=false
 sun.intensity=2.53;sun.color.set(0xfff4e2);sun.shadow.mapSize.set(1024,1024)
 cast.environmentIntensity=.55
 room.fog=new T.FogExp2(0x0c5267,.03);cast.fog=new T.FogExp2(0x095871,.03)
 const checks=boats.map(({g},i)=>[solid('craft'+i,g,[6.96,1.46,1.45],[-.17,0,0]),solid('bridge'+i,g,[1.65,1.73,.56],[.43,1.52,0])])
 function pose(t,i){
  path(camera,t,i);boats.forEach(b=>b.pose(t));env(t,camera,hullY(t,0),hullY(t,1))
  const deep=clip(-camera.position.y/5)
  rim.color.set(0xffe8bd).lerp(new T.Color(0x69d2ed),deep)
  sun.color.set(0xfff1dc).lerp(new T.Color(0xade6ff),deep)
  const focus=boats[+(t>8.5&&t<34.8)].g.position
  sun.target.position.copy(focus);sun.position.copy(focus).add(V(-4,6,4))
 }
 function contacts(report,t){
  for(const [i,b] of boats.entries()){
   for(const shape of checks[i]){
    shape.refresh()
    report('lens',shape.name,shape.gap(camera.position)-.06)
   }
   report('hull'+i,'seabed',b.g.position.y+14.8-1.04)
   report('hull'+i,'depth pole',Math.abs(b.g.position.x)-3.63-.34)
  }
  const m=boats[0].system
  if(m.base.visible)for(let j=0;j<2;j++){
   report('bit '+j,'port rim',.118-.073-Math.abs(m.base.position.x)*(m.drills[j].drill.position.y>-.04?1:0))
   report('lens','drill '+j,camera.position.distanceTo(m.drills[j].drill.getWorldPosition(V()))-.27)
  }
  const unit=boats[1].system.unit
  if(unit.visible){
   const d=unit.getWorldPosition(V()).sub(camera.position)
   report('casing','hydroplane',unit.position.z-.865-1.044)
   report('lens','rotor',Math.max(Math.hypot(d.x,d.z)-.87,Math.abs(d.y)-.27)-.06)
  }
  report('red','yellow',boats[0].g.position.distanceTo(boats[1].g.position)-6.96)
 }
 return {room,cast,pose,camera,contacts}
}

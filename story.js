import {T,V,ease,clip,pi} from './king/studio.js'
import {cameraPath} from './studio/direction.js'
import {lighting} from './studio/hall.js'
import {solid,actorProbes,checkClearance} from './studio/clearance.js'
import {harbor} from './harbor.js'
import {vessel} from './boats.js'
import {hullY} from './ballast.js'
import {duration} from './timing.js'
export * from './timing.js'
const keys=[]
const K=(t,x,y,z,d,a=0,h=0,l=0)=>keys.push([t,x,y,z,d,a,h,l])
const H=(t,x,y,z,...k)=>K(t,-3.85+x,hullY(t,0)+y,z,...k)
const R=(t,x,y,z,...k)=>K(t,3.85+x,hullY(t,1)+y,z,...k)
H(0,-.62,-1.89,1.16,2.47,-.32,-1.47,-.064)
H(.72,-.52,-1.79,1.14,2.61,.04,-1.35,.02)
H(1.33,.52,-1.75,1.15,2.45,.19,-1.53,.04)
H(2.08,.04,-1.65,1.09,3.53,.11,-2.21)
H(2.78,.26,-.47,.56,8.63,-.37,-1.49)
K(3.33,-2.98,2.38,0,14.9,-.49,2.4,.04)
K(4.67,-.13,1,0,27.42,-.23,6.46)
K(5.62,0,.06,0,28.78,.12,3.21,-.04)
K(6.32,0,-1,0,21,.35,1.56,-.04)
K(7.29,0,-9.75,-.3,5.21,.21,1.2)
K(7.84,0,-10,-.34,3.77,-.095,.12)
K(8.56,.37,-6.75,0,14.6,-.28,3.12,.045)
R(9.65,.55,.23,1.35,4.72,-.19,.03)
R(10.47,.54,.34,1.29,3.14,.15,.05)
R(11.11,.17,3.29,0,10.62,.33,3.54,-.047)
R(11.84,.01,2.93,0,9.66,.62,5.94,-.058)
R(12.51,0,1.83,0,10.41,.22,4.63)
R(13.17,.13,1.26,0,12.95,-.18,1.57)
K(13.75,.13,.12,0,22.14,-.58,-.16,.035)
H(14.43,0,-1.54,1.13,4.03,-.12,-2.5)
K(14.94,-.09,-.26,.5,15.39,.15,-2,-.032)
R(15.46,.55,.22,1.38,3.34,-.22,.13)
R(16.32,.42,.26,1.44,2.84,.07,.17)
R(17.18,.38,.15,1.47,3.48,.18,.19,.042)
R(18.41,.67,.21,1.43,2.91,-.15,-.13)
R(19.17,0,.77,.05,11.97,.36,2.32,.077)
R(20.15,0,.08,0,12.99,.64,4.1)
K(21.38,.05,-3.94,0,27.87,.09,3.63,-.059)
K(22.16,-.25,-4.34,0,28.84,-.09,.74,-.04)
K(23.56,2.88,-9.95,0,15.15,-.31,1.64)
R(24.43,-.34,.18,1.18,6.78,-.08,.04)
R(25.19,.53,.086,1.39,4.03,.15,.23)
R(25.93,.18,2.04,0,9.43,.29,6.27,.049)
R(26.97,.06,1.4,.1,13.44,.07,3.44)
R(27.68,-.42,.59,.06,14.55,-.24,1.54)
R(28.62,.48,.16,1.39,3.92,-.15,.13,.047)
R(29.6,-.69,.017,1.12,4.21,-.04,-.21)
R(30.51,-.65,.04,1.16,3.67,.08,.06)
R(31.32,-.58,.028,1.16,4.25,.16,.19)
R(32.37,.35,.09,0,13.54,.19,.65,-.04)
R(33.81,.23,.13,0,13.86,-.19,.78)
K(34.86,-.46,-1.96,0,23.39,-.42,-.69,.069)
H(35.86,0,0,0,13.37,-.16,.51)
H(36.78,.56,.18,1.39,3.35,.2,.08)
H(37.7,.01,-1.75,1.2,3.82,.23,-2.37,.042)
H(38.66,0,-1.41,1.25,5.73,-.09,-1.15)
H(39.88,0,-1.16,1.34,5.58,-.13,.12)
H(40.99,-.36,-.95,1.24,6.65,.18,.47)
H(41.84,.49,.166,1.47,3.45,.17,.02)
H(42.57,-.85,.68,1.38,3.78,-.16,.35)
H(43.47,-1,1.68,1.12,3.91,.36,1.48,-.06)
H(44.32,-.91,1.79,1.13,5.28,-.12,.14)
H(45.14,-.04,-1.83,1.28,5.71,-.25,-.92)
H(46.49,0,-1.63,1.24,5.98,.1,-.07)
H(47.38,0,-.84,.68,8.39,.33,-.16,.035)
H(48.63,.28,-.09,.18,14.48,.46,3.09,.062)
H(49.73,.69,-.51,0,15.27,.09,2.11)
H(50.51,1.61,-.46,.96,6.13,-.12,.39)
H(51.3,-1.77,-.94,1.27,4.55,-.24,-.19,-.027)
H(52.49,-1.94,-1.15,1.36,3.97,.05,-.34)
H(53.31,-1.26,-.87,1.21,7.56,.19,.36)
H(54.32,0,-.24,0,13.89,.28,1.32,.01)
H(55.78,.56,-.12,0,14.7,-.03,.16)
H(56.64,.71,.62,.43,12.41,-.27,.23)
H(57.54,.06,1.41,.51,8.86,-.08,.09)
H(58.42,.12,1.74,.74,7.46,.1,.21)
H(59.54,.06,1.95,.86,6.61,.015,.06)
H(60.48,1.27,.45,.22,14.87,.026,.07)
H(61.23,1.19,-.28,.77,9.72,.19,-.21)
H(62.16,-.96,1.24,1.12,4.42,.24,1.54)
H(63.18,-1.68,.71,1,4.48,-.32,.24)
H(64.42,-.83,-.46,1.06,7.34,-.06,.28)
H(65.46,0,-1.34,1.31,5.98,.19,-.24)
H(66.82,0,-2.08,1.34,5.38,-.04,-1.25,-.03)
H(67.52,0,-1.86,1.16,6.78,-.22,-2.22)
H(68.55,0,-.39,.19,14.48,-.47,2.86,.062)
H(69.43,.12,.14,.11,13.92,.13,2.96)
H(70.26,.52,.29,1.16,4.87,.14,.43)
H(71.14,0,-1.73,1.07,4.47,.24,-2.26,.03)
H(duration,0,-1.65,1.19,3.71,-.21,-2.9)
const beats=[
[0,'two holes','Twin bits bore the belly plate','Two dark ports remain','Rack between drill bits'],
[2.78,'two engineers','Yellow lowers into the bay','The hull settles next to red','Arc over the two lanes'],
[5.62,'ten meters','Follow the depth pole down','Gold marks the target','Tilt down then return to red'],
[9.65,'huge propeller','Shaft lowers onto red','Rotor turns','Climb from the pilot above the blades'],
[13.17,'two holes','Rival spots the open ports','He laughs and points','Sweep to yellow then back to the face'],
[18.41,'shoots straight down','Rotor pushes water up','Red dives as yellow floats','Follow and pull out to compare'],
[23.56,'shuts off','Rival presses the switch','Blades coast to a halt','Push from gauge to pilot and over rotor'],
[27.68,'starts rising','Red drifts up','Depth falls through nine eight seven','Approach the instrument'],
[31.32,'upward force','Forces appear on red','The larger arrow points up','Rise with red then travel to yellow'],
[35.86,'still floating','Pilot glances down','Cutaway reveals air','Roll under both holes then level off'],
[40.99,'opens a valve','Pilot taps switch','Vent lifts and air escapes','Follow pipe up to valve'],
[44.32,'seawater pours in','Both holes admit water','Tank fills and hull descends','Follow the waterline'],
[48.63,'ten meters','Yellow nears the gold line','Pilot checks trim','Follow the hull to the second tank'],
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
 const sun=cast.getObjectByName('Sunlight');sun.shadow.mapSize.set(1024,1024)
 room.getObjectByName('Sunlight').castShadow=false
 room.fog=new T.FogExp2(0x127fa2,.029);cast.fog=new T.FogExp2(0x1b87a9,.014)
 const checks=boats.map(({g,driver,panel},i)=>({pilot:actorProbes('pilot'+i,driver),panel:solid('controls'+i,panel,[1.44,.32,.178]),hull:solid('craft'+i,g,[6.2,3.67,3.28],[0,-.04,.12])}))
 function pose(t,i){
  path(camera,t,i);boats.forEach(b=>b.pose(t));env(t,hullY(t,0),hullY(t,1))
  const deep=clip(-camera.position.y/8)
  cast.getObjectByName('Warm rim').color.set(0xffd5ac).lerp(new T.Color(0x5adeff),deep)
  const focus=boats[+(t>8.5&&t<34.8)].g.position
  sun.target.position.copy(focus);sun.position.copy(focus).add(V(-5,6,4))
 }
 function contacts(report,t){
  for(const [i,b] of boats.entries()){
   const {pilot,panel,hull}=checks[i];hull.refresh()
   report('lens',hull.name,hull.gap(camera.position)-.08)
   report(hull.name,'seabed',b.g.position.y+14.8-1.78)
   report(hull.name,'depth pole',Math.abs(b.g.position.x)-3.1-.47)
   checkClearance(report,[pilot],[panel])
  }
  const m=boats[0].mech
  if(m.press.visible)for(let j=0;j<2;j++){
   const tip=m.bores[j].drill.position.y-.053
   report('bit '+j,'port rim',.173-.132-Math.abs(m.press.position.x)*(tip>-.207?1:0))
   report('bit '+j,'plate clearance',-.02-tip)
  }
  report('red rotor','roof',boats[1].shaft.position.y+.67-.39-.28)
  report('red','yellow',boats[0].g.position.distanceTo(boats[1].g.position)-6.2)
 }
 return {room,cast,pose,camera,contacts}
}

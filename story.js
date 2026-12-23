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
H(2.14,0,-.743,.09,2.28,.08,-1.84)
H(2.46,.11,.42,.24,6.12,.24,-.35)
H(2.78,.42,1.383,.16,2.44,.157,.13)
H(3.24,.42,1.403,.133,1.99,.004,.043)
H(3.78,.42,1.372,.138,2.51,-.213,.135)
H(4.22,.22,.66,.03,13.72,-.27,1.046)
K(4.71,-.18,.35,0,28.52,.27,6.62)
K(5.62,0,.03,0,29.75,-.08,2.69)
K(6.16,0,-.65,0,18.68,-.16,1.61)
K(7.16,0,-9.59,-.19,5.85,-.24,.22)
K(7.79,0,-10,-.17,3.15,.04,.11)
K(8.26,.09,-9.92,-.08,6.22,.33,.18)
R(9.65,-2.76,.03,0,4.18,-.6,-.53)
R(10.04,.01,.79,.09,5.13,-.23,.75)
R(10.31,.42,1.394,.15,2.32,-.12,.151)
R(10.67,.42,1.383,.14,2.46,.115,.18)
R(11.19,0,2.059,1.96,5.71,.38,3.61)
R(11.64,0,1.22,1.96,3.96,.49,4.79)
R(12.07,0,.37,1.96,3.52,.67,3.23)
R(12.69,0,-.28,1.96,3.32,.42,-2.57)
R(13.17,.17,.644,.43,5.89,.091,.75)
R(13.48,.397,1.409,.162,2.36,.059,.139)
R(13.77,.39,1.391,.16,2.51,-.23,.029)
K(14.09,-.59,.25,.08,14.18,-.33,-1.6)
H(14.45,0,-.748,.081,2.32,-.13,-2.43)
H(14.74,0,-.733,.081,2.72,.11,-2.47)
K(15.19,1.18,.5,0,12.45,.28,.39)
R(15.56,.418,1.4,.139,2.39,.19,.03)
R(16.24,.396,1.423,.126,1.888,.05,.06)
R(16.78,.367,1.402,.129,2.224,-.146,.123)
R(17.46,.39,1.411,.136,2.136,-.215,.1)
R(18.41,.421,1.372,.142,2.337,.127,.134)
R(18.72,.404,1.34,.145,3.37,.33,.42)
R(19.26,.01,-.24,1.59,5.88,.28,-2.54)
R(20.15,.04,0,.65,11.52,-.36,-2.04)
K(21.46,.06,-3.79,0,27.85,-.49,.41)
K(22.26,-.28,-4.7,0,29.46,-.29,.36)
K(23.56,3.62,-9.96,0,16.28,.25,1.33)
R(24.36,.436,1.388,.143,2.58,.178,.133)
R(24.98,.475,1.314,.169,2.036,-.092,.238)
R(25.27,.494,1.32,.186,2.37,-.128,.246)
R(25.77,0,-.24,1.96,2.32,.28,3.83)
R(26.24,0,-.24,1.96,2.34,-.24,3.27)
R(26.97,.11,-.14,1.03,6.98,-.57,3.19)
R(27.68,-.24,.19,.05,14.36,-.19,1.37)
R(28.32,.17,.46,.13,11.3,.273,.331)
R(28.96,.428,1.39,.142,2.375,.18,.123)
R(29.67,.42,1.427,.133,2.061,.016,.051)
R(30.57,.411,1.43,.14,2.258,-.141,.123)
R(31.32,.419,1.409,.141,2.479,-.215,.04)
R(32.4,.21,.14,0,13.72,.68,-.74)
R(33.86,-.11,.11,0,14.34,.18,-.78)
K(34.96,-.68,-1.46,0,26.83,-.47,-.85)
H(35.46,.1,.16,0,13.42,-.45,2.74)
H(35.86,.414,1.418,.14,2.64,-.23,.143)
H(36.69,.42,1.41,.13,2.074,.087,.125)
H(37.03,.42,1.358,.16,2.317,.22,.165)
H(37.7,0,-.77,.08,2.36,.07,-2.29)
H(38.71,-.29,-.29,.29,7.42,.13,-1.36)
H(39.99,.07,-.123,.236,4.67,.01,-.22)
H(40.99,.132,.249,.251,5.32,-.21,.11)
H(41.41,.437,1.396,.14,2.277,-.213,.139)
H(41.98,.498,1.313,.168,1.986,.006,.186)
H(42.31,.393,1.302,.148,2.97,.242,.32)
H(42.76,-.865,.75,.086,2.23,-.37,1.37)
H(43.51,-.876,.822,.06,1.93,.29,1.56)
H(44.32,-.88,.918,.07,3.29,.46,1.03)
H(45.19,.07,-.52,.12,4.51,.17,-1.45)
H(46.3,.04,-.39,.19,4.67,-.09,-.75)
H(47.16,.04,-.19,.22,5.11,-.14,-.27)
H(48.63,-.08,.12,.02,13.43,-.54,.47)
K(49.86,-3.91,-8.97,0,16.84,-.16,.93)
H(50.51,.441,1.383,.153,2.289,.131,.124)
H(50.92,.497,1.339,.143,2.137,-.124,.158)
H(51.33,-1.41,-.242,.26,3.14,.08,-.4)
H(52.56,-1.5,-.142,.28,2.84,-.04,-.21)
H(53.34,-.97,-.13,.29,5.43,-.17,-.08)
H(54.31,-.16,.17,.01,13.53,-.41,.45)
H(55.78,-.16,.13,.03,14.68,-.16,.94)
H(56.68,.17,.17,.02,15.14,.11,.73)
H(57.49,.34,.04,0,14.58,.46,.24)
H(58.43,.16,.35,.09,11.84,.59,.342)
H(59.36,.42,1.421,.156,2.428,.183,.12)
H(59.91,.42,1.421,.156,2.137,.08,.078)
H(60.46,.397,.857,.09,8.77,-.218,.31)
H(60.72,.23,.34,0,15.68,-.18,.16)
H(61.23,.423,1.371,.15,2.47,-.136,.091)
H(61.6,.493,1.31,.169,2.16,.063,.212)
H(62.05,-.874,.789,.081,2.48,-.29,1.54)
H(62.61,-.874,.785,.084,2.66,-.23,.77)
H(63.56,-.38,.264,.28,3.29,.014,.01)
H(64.46,-.04,-.084,.26,5.15,.094,-.16)
H(65.54,.04,-.28,.23,5.38,.128,-.6)
H(66.78,0,-.73,.107,3.63,-.068,-1.63)
H(67.52,0,-.73,.109,3.76,-.21,-2.16)
H(68.53,.07,.25,.02,13.38,-.71,.53)
H(69.35,.12,.37,.04,12.41,-.64,1.73)
H(69.86,.427,1.425,.132,2.445,-.147,.154)
H(70.42,.436,1.416,.145,2.185,.175,.05)
H(70.77,.23,.31,.14,5.79,.3,-1.42)
H(71.14,0,-.732,.078,2.53,.26,-2.64)
H(duration,0,-.738,.077,2.19,-.11,-2.25)
const beats=[
[0,'two holes','Twin bits bore the belly plate','Two dark ports remain','Rack between drill bits'],
[2.78,'two engineers','The S-12 pilot surveys his drill work','The hull settles next to red','Arc over the two lanes'],
[5.62,'ten meters','Follow the depth pole down','Gold marks the target','Tilt down then return to red'],
[9.65,'huge propeller','Shaft lowers onto red','Rotor turns','Track the hoist and dive beneath the blades'],
[13.17,'two holes','Rival spots the open ports','He laughs and points at the ports','Sweep to yellow then back to his face'],
[18.41,'shoots straight down','Rotor pushes water up','Red dives as yellow floats','Follow and pull out to compare'],
[23.56,'shuts off','Red pilot hits the kill switch','Blades coast to a halt','Rise above the rotor'],
[27.68,'starts rising','Red drifts up','Depth falls through nine eight seven','Catch the pilot panicking'],
[31.32,'upward force','Forces appear on red','The larger arrow points up','Rise with red then travel to yellow'],
[35.86,'still floating','View dips underwater','Cutaway reveals air','Roll under both holes then level off'],
[40.99,'opens a valve','S-12 pilot taps the vent control','Vent lifts and air escapes','Follow pipe up to valve'],
[44.32,'seawater pours in','Both holes admit water','Tank fills and hull descends','Follow the waterline'],
[48.63,'ten meters','Yellow nears the gold line','Trim is adjusted','Follow the hull to the second tank'],
[50.51,'second tank','Pump removes some water','Downward force shrinks to match lift','Pan from depth gauge then pull back'],
[55.78,'three seconds','The pilot celebrates at one minute','Depth stays constant','Track the clock then reveal the fixed mark'],
[61.23,'compressed air','Vent closes','Pressure drives water from the tank','Trace air supply and outlet streams'],
[67.52,'resurfaces','Yellow rises','The ports remain open','Follow his wave then arc under the hull']]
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
 const checks=boats.map(({g},i)=>[solid('craft'+i,g,[6.96,1.46,1.45],[-.17,0,0]),solid('bridge'+i,g,[1.65,2.26,.98],[.43,1.78,0])])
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
   b.crew.check(report)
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

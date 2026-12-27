import {V,ease,clip,pi,mix} from './king/studio.js'
import {bayX,bayZ} from './square.js'
import {road,bearing} from './village.js'
import {captions,duration} from './timing.js'
export const slot=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
// Sample the entire drive in arc length, including the access lane. Wheel
// travel and the chassis use one odometer even when the tangent changes.
export const cross=119.9749,stop=cross-6.54,brakeAt=41.17,restAt=41.89
const outlet=z=>road(z)+bayX*(1-ease(-6.2,7.3,z))
const samples=4096,ds=(stop-bayZ)/samples,chainage=[0]
for(let i=1;i<=samples;i++){
 const z=bayZ+ds*i
 chainage.push(chainage[i-1]+Math.hypot(ds,outlet(z)-outlet(z-ds)))
}
const profile=[[31.39,0],[32.11,9],[32.86,14],[33.55,18.2],[34.36,16],[35.23,17],[36.29,15.8],[37.13,10.3],[38.01,9.3],[38.53,10.6],[39.13,9.4],[39.86,10.5],[40.11,10],[40.91,11.4],[brakeAt,11.4],[restAt,0]]
function integral(t){
 let sum=0
 for(let i=1;i<profile.length;i++){
  const [a,u]=profile[i-1],[b,v]=profile[i],h=Math.min(b-a,Math.max(0,t-a))
  sum+=h*(u+(v-u)*h/(2*(b-a)))
 }
 return sum
}
const scale=chainage[samples]/integral(restAt)
export function carAt(t){
 const path=scale*integral(t)
 let lo=0,hi=samples
 while(hi-lo>1){
  const i=(lo+hi)>>1
  if(chainage[i]<=path)lo=i
  else hi=i
 }
 const z=bayZ+ds*(lo+(path-chainage[lo])/(chainage[hi]-chainage[lo]))
 const yaw=Math.atan((outlet(z+.051)-outlet(z-.051))/.102)
 return [outlet(z),z,yaw,path]
}
export function busAt(t){
 let a=ease(47.4,50.88,t),z=12+66*ease(49.79,52.57,t)+23.54*ease(51.1,58.45,t)
 return [mix(-16.37,road(z),a),z,bearing(z)*a+1.46*(1-ease(49.25,51.26,t))]
}
// Rebound times match the recorded court impacts. Each arc has the same
// gravity, while rolling resistance brings the ball to rest off the lane.
export const bounces=[37.14,38.03,38.85,39.60,40.29,40.92,41.49,42.01,42.48,42.91,43.30,43.65,43.96,44.22,44.44,44.62,44.76,44.86,44.93]
export function ballX(t){
 const u=Math.max(0,Math.min(7.79,t-bounces[0])),v=Math.max(0,Math.min(2.2,t-bounces.at(-1)))
 return 12.9-3.05*u+.128*u*u-(3.05-.256*7.79)*v*(1-v/4.4)
}
export function kidX(t){
 // Quick launch, full stride, then plant both feet at the crossing.
 const u=Math.max(0,Math.min(2.47,t-39.42))
 const ramp=(x,d)=>x<=0?0:x<d?x*x/(2*d):x-d/2
 return 13.04-5.05*(ramp(u,.29)-ramp(u-2.18,.29))+5.78*ease(44.34,46.58,t)
}
const keys=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){keys.push([t,x,y,z,r,a,h,l])}
// World eye and target coordinates are converted into the same camera spline.
function fly(t,x,y,z,tx,ty,tz){
 K(t,tx,ty,tz,Math.hypot(x-tx,z-tz),Math.atan2(x-tx,z-tz),y-ty)
}
function D(t,dx,y,dz,r,a,h,l){const [x,z]=carAt(t);K(t,x+dx,y,z+dz,r,a,h,l)}
function B(action,reaction,camera){beats.push({at:keys.at(-1)[0],action,reaction,camera})}
K(0,-.43,2.07,14.9,11.42,2.67,4.81)
B('Break the soil around three stakes','Lean back and pull free','Walk in from the survey line')
K(.39,-.52,1.91,14.88,6.91,1.94,.95,-.021)
K(.89,-.39,2.24,14.67,7.01,1.43,.11,.022)
K(1.39,.33,1.91,16.79,10.14,2.67,4.52)
K(1.98,1.18,1.32,20.2,15.71,3.05,10.81)
K(2.38,2.63,1.62,15.34,7.87,2.09,3.88)
K(2.68,2.84,1.89,14.81,6.41,1.99,.97)
K(3.14,2.87,1.85,14.88,6.23,1.46,.311,-.028)
K(3.43,2.95,1.77,14.86,6.68,1.93,.85,.031)
K(3.87,1.25,1.18,20.22,15.41,2.91,11.23)
K(4.23,.26,1.16,26.69,16.77,3.08,24.25)
B('Check the new alignment and return to the clerk','Check the stakes from the next patch of grass','Lift above the flagging and keep the engineer in frame')
K(4.85,0,1,26.23,16.88,3.14,28.77)
K(5.55,.27,1.71,16.87,11.85,3.01,9.76)
K(6.1,-2.71,2.01,14.45,7.43,3.39,1.92)
K(6.51,-2.78,1.96,12.84,8.55,4.32,5.11)
K(6.93,0,3.06,-14,36.1,6,19.86)
K(7.22,0,3.68,-15.4,31,.22,14)
K(7.55,0,1,38,18,1.57,41)
K(7.968,0,9.6,81,42,3.09,11.4)
K(8.39,0,11.7,139,55,3.139,6.3)
K(8.74,0,10.5,146,41,3.16,5.4)
K(9.06,-3,1.71,117,21.75,2.41,24.18)
K(9.4,-11.88,1.844,95,12.87,1.45,6.58)
K(9.605,-10.84,1.275,84.66,11.37,.621,5.46)
fly(10.04,1.33,10.96,24,0,4.41,-13)
fly(10.34,.38,6.72,1.86,0,3.126,-13.6)
fly(10.65,0,4.16,-12.94,0,2.71,-25.18)
fly(10.92,0,3.78,-17.66,0,2.28,-26.61)
K(11.22,.09,2.33,-2.97,7.47,6.21,2.28)
B('Slap the ruler on the plan','Mayor challenges the engineer','Dip to the map and rise to the retort')
K(12.11,.39,2.47,-2.8,5.63,-.13,1.66)
K(12.84,.11,2.1,-2.36,1.56,-.14,2.42)
K(13.46,.79,2.78,-3.04,5.41,.14,1.043)
K(14.44,.72,2.84,-3,6.1,-.015,.74)
K(15.18,.61,2.56,-2.72,5.32,-.17,1.06,-.052)
K(15.86,-.825,2.77,-3.01,5.74,-.13,1.21)
B('Sketch the three school bends','Refuse to move the pegs','Follow the pencil across the miniature fields')
K(16.16,-.61,2.37,-2.61,4.37,.11,1.77)
K(16.59,-.37,2.14,-2.4,2.81,.29,2.38)
K(17.08,-.06,2.06,-2.33,1.69,.18,2.39)
K(17.48,.27,2.03,-2.33,1.13,.063,2.41)
K(17.72,.29,2.143,-2.42,2.54,.069,2.32)
fly(18.02,0,3.42,-12.93,0,2.43,-26.59)
K(18.26,0,1.76,-8.11,11.12,.655,10.19)
K(18.51,0,1.21,36,11.16,1.77,25.21)
K(18.86,0,1.61,85,22.79,3.098,12.43)
K(19.21,1.8,1.62,99,18.9,3.17,17)
K(19.88,10.6,3.11,118.6,18.5,4.33,8.43)
K(20.18,4.9,1.69,107,14,4.22,19)
fly(20.91,1.04,7.88,2.36,0,3.66,-12.51)
fly(21.13,.08,4.23,-13.26,1.47,2.42,-24.74)
fly(21.54,.48,4.56,-15.67,5.39,2.22,-15.32)
K(21.92,5.39,1.92,-19.98,5.48,-2.38,2.53)
B('Bus driver marches to the public counter','The other drivers line up','Track his stride then crane over the queue')
K(22.54,4.68,2.17,-2.17,5.53,-1.27,3.21)
K(23.33,4.45,2.41,-2.48,6.4,-.74,1.24)
K(24.16,4.44,2.54,-2.46,4.92,.07,.66,-.03)
K(24.68,5.87,1.98,1.63,8.26,-1.53,5.32)
K(25.35,5.74,1.4,4.27,8.88,-2.97,6.68)
B('Walk out beside the ticket queue','Cross the forecourt to the staff spaces','Lead both characters out through the main doors')
fly(25.82,-2.1,7.58,-25.33,3.82,2.21,-25.48)
fly(26.23,.24,5.63,-19.74,.33,2.06,-23.37)
fly(26.53,0,4.34,-16.94,0,1.96,-22.04)
fly(27.14,0,3.48,-7.46,0,2.03,-18.31)
fly(27.54,.46,6.19,-5.65,-.41,1.93,-17.02)
fly(28.06,1.21,10.92,-4.72,-4.22,1.46,-16.531)
fly(28.63,-1.42,12.64,-2.57,-6.135,1.22,-13.53)
fly(29.28,-4.68,8.43,.42,-6.15,1.93,-11.57)
B('Reach for the two handles','Duck into the seats','Stay above the door swing and descend to windshield height')
fly(29.98,-5.97,8.49,1.08,-6.15,1.86,-10.92)
fly(30.51,-5.59,7.56,1.32,-6.15,1.84,-10.64)
D(31.09,.13,2.01,.36,11.82,.31,3.83)
D(31.55,0,1.73,.68,14.61,.44,5.91)
B('Use the access lane and turn across the town street','Brace on the wheel','Lead the car to the chicane')
D(32.16,.13,1.67,.5,14.88,.653,13.28)
D(32.81,.07,1.77,.41,14.49,.54,9.36)
for(let t=33.05;t<=36.65;t+=.18){
 let [x,z,a]=carAt(t),v=slot(t,32.79,33.51,35.75,36.8)
 D(t,0,1.64,.26,11.41+4*v,.43*a+.1,1.3+12*v,-.11*a)
}
D(36.91,.32,1.91,.22,10.47,.06,2.8)
B('Straighten the wheel','A ball bounces out','Follow the ball from the school gate to the crossing')
D(37.17,1.46,1.89,2.1,10.9,.11,6.41)
K(37.48,5,2.38,106,13,-.61,8.82)
K(37.81,11.27,1.63,cross,11.35,-1.31,3.05)
K(38.25,10.88,1.42,cross,9.47,-1.42,1.61)
K(38.92,9.76,1.28,cross,10.63,-1.27,2.05)
K(39.59,8.93,1.52,cross,12.57,-1.01,3.09)
K(40.18,6.74,1.36,cross-.32,13.9,-.72,6.18)
K(40.78,3.03,1.09,cross-4.28,17.94,-.59,11.83)
B('Hit the brakes','Both passengers pitch forward','Keep the bumper, ball and running child separated in the same frame')
K(41.17,1.65,1.14,cross-3.64,17.23,-.69,11.14)
K(41.66,.74,1.18,cross-2.91,15.78,-.77,9.53)
K(41.95,.37,1.23,cross-2.64,14.58,-.78,8.07)
K(42.32,.31,1.32,cross-2.52,13.63,-.705,6.83)
D(42.87,.41,1.54,4.42,12.88,-.444,4.06)
D(43.51,-.32,1.44,4.58,12.18,-.15,1.02)
D(44.57,-1.39,1.36,5.28,11.45,.12,.42)
D(45.61,-.39,2.19,.59,8.3,-.113,.53)
B('Ask when braking began','Turn back to the first bend','Two-shot through the windshield')
D(46.63,-.49,2.23,.23,7.42,.036,.33)
D(47.61,-.095,2.17,.19,8.82,.086,.56)
D(48.63,.33,2.19,.24,7.68,-.109,.38)
D(49.61,.39,2.25,.15,7.93,-.242,.442)
D(50.22,0,2.38,-.84,10.32,-.41,4.29)
K(50.74,0,3.6,78,18,-1.63,20)
K(51.18,0,6.11,58,19,-2.78,10.1)
B('The bus runs the same route','Its nose has to turn again','Follow the coach with the distant wholesale district on the horizon')
for(let t=51.55;t<54.42;t+=.25){
 const [x,z]=busAt(t),u=ease(51.55,54.35,t)
 K(t,x*.42,9.32+6.5*u,z+2,22+4*u,-pi+x*.006,2.32+3.9*u)
}
K(54.79,1,3,92,17,-2.54,24)
K(55.29,0,1,94,14,-1.51,26)
K(55.89,0,1,96,12,-.54,20)
K(56.43,1.6,1.46,102,10.32,-.19,15.6)
K(56.86,.49,1.7,105,10.5,-.29,11.2)
D(57.36,.36,1.91,.59,12.91,-.126,2.47)
B('Unfold the dashboard map','Trace the bend from the driver’s viewpoint','Pass through the open window and look down along their eyeline')
D(57.98,.1,2.301,.38,8.17,.24,.63)
// A rail through the two open side windows. Camera -Z points along the
// same road direction as both occupants while the mayor marks the map.
function cab(t,x,y,z,tx,ty,tz){fly(t,x,y,stop+z,tx,ty,stop+tz)}
cab(58.43,5.884,2.77,3.62,.18,2.156,.326)
cab(58.74,3.19,2.571,.849,.25,2.25,.496)
cab(58.944,1.68,2.533,.747,.17,2.176,.973)
cab(59.14,.562,2.472,.774,-.11,1.896,1.287)
cab(59.44,.041,2.74,.346,-.115,1.906,1.301)
cab(60.51,.014,2.665,.334,-.062,1.87,1.31)
cab(61.09,-.015,2.583,.376,-.475,1.89,1.31)
cab(62.51,-.044,2.55,.372,-.773,1.89,1.27)
cab(62.76,-.075,2.654,.421,-.692,1.994,1.31)
cab(62.953,-.795,2.515,.821,-.892,2.307,2.08)
cab(63.117,-1.917,2.56,.781,-2.45,2.526,4.9)
cab(63.25,-3.76,4.8,2.61,-3.22,3.48,12.22)
K(63.48,-.645,14.34,171,26,3.132,4.16)
K(63.71,0,32,215,20,pi,1.62)
K(63.86,0,42,241,20,pi,.618)
K(63.95,0,44,250,20,pi,.649)
K(duration,0,44.6,253,20,pi,.661)
// The planning desk and complaint queue share the same interior origin.
for(const row of keys)if(row[0]<=6.51)row[3]+=66
for(const row of keys)if((row[0]>=11.22&&row[0]<=17.75)||(row[0]>=22.54&&row[0]<=25.35))row[3]-=24
for(const row of keys)if(row[0]>=10.04&&row[0]<=18.26||row[0]>=20.91&&row[0]<=25.35)row[3]-=5.8
export const shots=beats.map((b,i)=>{
 const end=beats[i+1]?.at??duration
 return {...b,short:keys.filter(k=>k[0]>=b.at&&k[0]<=end),line:captions.filter(c=>c[0]>=b.at&&c[0]<end).map(c=>c[1]).join(' ')}
})
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
export const captionY=t=>1352+184*slot(t,0,.4,3.8,4.42)+176*slot(t,11,11.51,18,18.5)+163*slot(t,40,41,45,45.6)+205*slot(t,57,58.46,64,65)

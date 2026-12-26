import {V,ease,clip,pi,mix} from './king/studio.js'
import {road,bearing} from './village.js'
import {captions,duration} from './timing.js'
export const slot=(t,a,b,c,d)=>ease(a,b,t)-ease(c,d,t)
export function carAt(t){
 // Integrated piecewise linear speeds. A real slowdown at the first apex,
 // two brief accelerations and a second, stronger brake to rest.
 const keys=[[31.39,0],[32.81,7.8],[33.36,8.5],[33.79,6.25],[34.44,8.6],[35.14,6.4],[35.55,7.4],[36.85,2.94],[40.65,2.94],[42.32,0]]
 let z=3
 for(let i=1;i<keys.length;i++){
 let [a,u]=keys[i-1],[b,v]=keys[i],s=Math.min(b-a,Math.max(0,t-a))
 z+=s*(u+.5*(v-u)*s/(b-a))
 }
 return [road(z),z,bearing(z)]
}
export const stop=carAt(43)[1],cross=stop+4.53
export function busAt(t){
 let a=ease(47.4,50.88,t),z=9+29*ease(49.1,58.45,t)
 return [mix(-8,road(z),a),z,bearing(z)*a+1.21*slot(t,47.4,48.8,49.91,51.07)]
}
export const ballX=t=>11.64-2.32*Math.min(3.46,Math.max(0,t-37.06))-1.19*Math.min(8.92,Math.max(0,t-40.52))
export const kidX=t=>12.22-10.47*ease(38.92,42.74,t)+4.77*ease(44.25,47.46,t)
const keys=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){keys.push([t,x,y,z,r,a,h,l])}
function D(t,dx,y,dz,r,a,h,l){const [x,z]=carAt(t);K(t,x+dx,y,z+dz,r,a,h,l)}
function B(action,reaction,camera){beats.push({at:keys.at(-1)[0],action,reaction,camera})}
K(0,-4.4,1.96,.55,5.35,.14,.58)
B('Pull the survey stakes','Strain, pull, grin','Follow the stakes up')
K(.78,-4.49,2.32,.77,5.11,-.27,.36,-.04)
K(1.94,-4.55,1.8,1.14,4.84,-.35,2.38)
K(2.34,-4.18,2.09,.79,4.45,-.22,.64)
K(3.26,-4.05,1.76,.88,5.21,-.22,.73,.037)
K(4.08,-4.27,2.31,.33,4.95,-.31,.16)
B('Carry the plan to town hall','Check the route','Walk alongside and climb above the square')
K(5.01,-4.01,1.92,-1.74,5.89,-.27,1.67)
K(5.66,-2.79,2,-3.18,5.4,-.31,2.91)
K(6.26,-1,2.68,-3.42,10.5,.31,6.01)
K(7.15,0,1.21,29,9.41,1.43,42)
K(7.86,0,3.38,64,11,3.09,14.72)
K(8.24,0,1,59,16,3.12,25)
K(9.22,0,0,33,12,3.18,56)
K(10.18,0,1,9,8.22,4.69,28)
K(11.22,.44,2.54,-2.97,5.09,6.21,2.38)
B('Slap the ruler on the plan','Mayor challenges the engineer','Dip to the map and rise to the retort')
K(12.11,.39,2.47,-2.8,4.12,-.13,1.66)
K(12.84,.11,2.1,-2.36,1.56,-.14,2.42)
K(13.46,.79,2.78,-3.04,3.03,.14,.47)
K(14.44,.72,2.84,-3,3.22,-.015,.45)
K(15.18,.61,2.56,-2.72,3.32,-.17,.96,-.052)
K(15.86,-.825,2.77,-3.01,3.52,-.13,.37)
B('Point out the school bends','Refuse to move the pegs','Glide between faces and follow the direction of the finger')
K(16.95,-.89,2.54,-3.02,3.89,.085,.33)
K(17.75,-.495,2.35,-2.78,4.7,.23,1.76)
K(18.27,0,2.21,7,6.9,1.63,17)
K(19.16,2,1.44,36,10.9,2.96,34)
K(19.91,6.9,2.31,51,15,3.97,10.4)
K(20.32,4.9,1.69,38,14,4.22,19)
K(20.93,5.56,1.74,9.5,9,3.86,11)
K(21.56,5.18,1.92,2.79,7.2,-2.84,2.83)
B('Bus driver marches to the public counter','The other drivers line up','Track his stride then crane over the queue')
K(22.54,4.68,2.17,-2.17,5.53,-1.27,4.1)
K(23.33,4.45,2.41,-2.48,4.44,-.74,1.24)
K(24.44,5.87,1.98,1.63,8.26,-1.53,5.32)
K(25.81,6.74,1.4,4.27,9.88,-2.97,10.68)
K(26.54,6.7,1.54,4.67,9.86,-2.73,7.58)
K(27.33,4.54,2.24,-2.53,5.87,-1.23,1.48)
B('Brandish a ticket','Blow off steam','Punch into the driver then follow the mayor to his car')
K(28.34,4.49,2.43,-2.46,4.11,-.19,.62)
K(29.4,4.44,2.54,-2.46,3.56,-.04,.66,-.051)
K(29.79,4.3,2.28,-1.92,4.56,-.029,3.41)
K(30.12,2.51,2.07,.92,6.3,-.11,4.32)
K(30.94,.32,2.02,3,10.57,.2,4.58)
D(31.55,0,2.12,.68,9.38,.32,1.81)
B('Pull out of the square','Brace on the wheel','Lead the car along the chicane')
D(32.81,.07,2.24,.41,6.51,.06,1.05)
for(let t=33.05;t<=36.65;t+=.18){
 let [x,z,a]=carAt(t),v=slot(t,32.85,33.56,35.75,36.8)
 D(t,0,1.95,.26,6.88+2*v,.69*a+.1,1.39+10*v,-.11*a)
}
D(36.91,.47,2.44,.22,5.21,.06,.64)
B('Straighten the wheel','A ball rolls out','Swing sideways across the crossing')
D(37.24,1.46,1.89,2.1,9.2,.05,3.28)
K(37.78,9.93,1.39,cross,9.89,-1.18,3.21)
K(38.17,9.27,1.34,cross,7.68,-1.34,1.25)
K(38.93,9.91,1.52,cross,8.98,-1.07,1.67)
K(39.61,8.76,1.6,cross,10.14,-1.13,3.22)
K(40.12,7.49,1.65,cross-.3,12.12,-.55,5.27)
D(40.83,1.7,1.66,3.45,11.24,.26,5.53)
B('Hit the brakes','Both passengers pitch forward','Hold the space between the car and the child')
D(41.72,1.01,1.68,2.11,9.64,.41,2.35,-.05)
D(42.47,.32,1.51,2.73,10.16,.168,1.02)
D(43.3,-.02,1.47,2.91,10.13,.012,.26)
D(44.5,-.59,1.34,3.12,7.84,-.17,.21)
D(45.61,-.72,2.64,.21,4.26,-.21,.31)
B('Ask when braking began','Turn back to the first bend','Two-shot and a look over the shoulder')
D(46.63,-.705,2.74,.25,3.91,.16,.18)
D(47.61,-.21,2.66,.12,6.07,.17,.48)
D(48.63,.65,2.69,.16,4.46,-.21,.26)
D(49.61,.45,2.75,.17,4.91,-.52,.38)
D(50.22,0,2.38,-.84,8.32,-.41,3.29)
K(51.02,1,1.32,24,14,.015,22.16)
B('The bus runs the same route','Its nose has to turn again','Rise above the winding roadway and trace the bus')
for(let t=51.55;t<=56.81;t+=.35){
 const [x,z,a]=busAt(t)
 K(t,x*.72,1.11,z+3,10.8,.12+a*.51,14+14*slot(t,51.61,52.78,54.16,55.55),-.06*a)
}
D(57.36,.36,2.18,.59,8.01,-.1,4.42)
B('Open the map and push the ruler away','Add the bend by the market','Follow the pencil and settle on the market')
D(58.38,.15,2.48,.61,6.42,.21,1.51)
D(59.49,.03,2.43,.72,5.91,.05,1.47)
D(60.78,.21,2.38,.87,5.1,-.06,1.17)
D(61.57,.48,2.19,1.06,3.26,.025,.51)
D(62.51,.59,2.19,1.04,2.3,.033,.41)
D(62.89,.6,2.27,1.04,2.51,.06,.38)
D(63.39,.65,2.55,.76,4.63,.11,.74)
D(duration,.14,2.57,.66,6.18,.17,.98)
export const shots=beats.map((b,i)=>{
 const end=beats[i+1]?.at??duration
 return {...b,short:keys.filter(k=>k[0]>=b.at&&k[0]<=end),line:captions.filter(c=>c[0]>=b.at&&c[0]<end).map(c=>c[1]).join(' ')}
})
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
export const captionY=t=>1352+184*slot(t,0,.4,3.8,4.42)+176*slot(t,11,11.51,18,18.5)+163*slot(t,40,41,45,45.6)+205*slot(t,57,58.46,64,65)

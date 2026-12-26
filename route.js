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
 z-=1.47*ease(35.94,40.65,t)
 const outlet=v=>road(v)-4.43*(1-ease(3,11.5,v))
 return [outlet(z),z,Math.atan((outlet(z+.051)-outlet(z-.051))/.102)]
}
export const stop=carAt(43)[1],cross=stop+6
export function busAt(t){
 let a=ease(47.4,50.88,t),z=9+26.54*ease(49.1,58.45,t)
 return [mix(-10.28,road(z),a),z,bearing(z)*a+1.21*slot(t,47.4,48.8,49.91,51.07)]
}
export const ballX=t=>11.64-2.32*Math.min(3.46,Math.max(0,t-37.06))-1.19*Math.min(8.92,Math.max(0,t-40.52))
export const kidX=t=>12.22-10.47*ease(38.92,42.74,t)+4.77*ease(44.25,47.46,t)
const keys=[],beats=[]
function K(t,x,y,z,r,a=0,h=0,l=0){keys.push([t,x,y,z,r,a,h,l])}
function D(t,dx,y,dz,r,a,h,l){const [x,z]=carAt(t);K(t,x+dx,y,z+dz,r,a,h,l)}
function B(action,reaction,camera){beats.push({at:keys.at(-1)[0],action,reaction,camera})}
K(0,-.43,2.07,14.9,11.42,2.67,4.81)
B('Break the soil around three stakes','Lean back and pull free','Walk in from the survey line')
K(.39,-.52,1.91,14.88,9.01,1.94,.95,-.021)
K(.89,-.39,2.24,14.67,7.94,1.43,.11,.022)
K(1.39,.33,1.91,16.79,10.14,2.67,4.52)
K(1.98,1.18,1.32,20.2,15.71,3.05,10.81)
K(2.38,2.63,1.62,15.34,8.92,2.09,3.88)
K(2.68,2.84,1.89,14.81,7.02,1.99,.97)
K(3.14,2.87,1.85,14.88,6.44,1.46,.311,-.028)
K(3.43,2.95,1.77,14.86,7.39,1.93,.85,.031)
K(3.87,1.25,1.18,20.22,15.41,2.91,11.23)
K(4.23,.26,1.16,26.69,16.77,3.08,24.25)
B('Check the new alignment and return to the clerk','Run back to the village hall','Lift above the flagging and keep the engineer in frame')
K(4.85,0,1,26.23,16.88,3.14,28.77)
K(5.55,.27,1.71,16.87,11.85,3.01,9.76)
K(6.1,-2.71,2.01,14.45,7.43,3.39,1.92)
K(6.51,-2.78,1.96,12.84,8.55,4.32,5.11)
K(6.98,-.88,2.36,1.29,16.5,6.01,9.41)
K(7.36,0,1.4,24,10.62,5.28,33)
K(8.05,0,3.86,73,17.65,3.27,5.36)
K(8.57,0,.85,50,17,3.12,27)
K(8.97,-1.52,1,39,13.72,3.01,23.79)
K(9.28,-5.844,1.844,32.11,12.87,2.597,6.58)
K(9.72,-5.773,1.275,19.75,11.37,2.79,5.46)
K(10.24,0,1,9,8.22,4.69,24)
K(11.22,.09,2.33,-2.97,7.47,6.21,2.28)
B('Slap the ruler on the plan','Mayor challenges the engineer','Dip to the map and rise to the retort')
K(12.11,.39,2.47,-2.8,5.63,-.13,1.66)
K(12.84,.11,2.1,-2.36,1.56,-.14,2.42)
K(13.46,.79,2.78,-3.04,5.41,.14,1.043)
K(14.44,.72,2.84,-3,6.1,-.015,.74)
K(15.18,.61,2.56,-2.72,5.32,-.17,1.06,-.052)
K(15.86,-.825,2.77,-3.01,5.74,-.13,1.21)
B('Point out the school bends','Refuse to move the pegs','Glide between faces and follow the direction of the finger')
K(16.95,-.89,2.54,-3.02,6.61,.085,1.234)
K(17.75,-.495,2.35,-2.78,6.97,.23,2.07)
K(18.39,0,2.21,18,9.71,2.24,24.51)
K(18.8,0,1.31,28,18.63,3.16,25.1)
K(19.16,2,1.44,37,16.9,3.17,21)
K(19.91,10.6,3.11,52.6,18.5,4.33,8.43)
K(20.32,4.9,1.69,38,14,4.22,19)
K(20.93,5.56,1.74,9.5,9,3.86,11)
K(21.56,5.18,1.92,2.79,7.2,-2.84,2.83)
B('Bus driver marches to the public counter','The other drivers line up','Track his stride then crane over the queue')
K(22.54,4.68,2.17,-2.17,5.53,-1.27,4.1)
K(23.33,4.45,2.41,-2.48,6.4,-.74,1.24)
K(24.44,5.87,1.98,1.63,8.26,-1.53,5.32)
K(25.81,6.74,1.4,4.27,9.88,-2.97,10.68)
K(26.54,6.7,1.54,4.67,9.86,-2.73,7.58)
K(27.33,4.54,2.24,-2.53,5.87,-1.23,1.48)
B('Brandish a ticket','Blow off steam','Punch into the driver then follow the mayor to his car')
K(28.34,4.49,2.43,-2.46,5.47,-.14,1.41)
K(29.4,4.44,2.54,-2.46,4.82,.056,.66,-.051)
K(29.79,4.3,2.28,-1.92,5.45,.252,5.43)
K(30.12,-1.27,2.07,.92,7.13,.24,5.12)
K(30.94,-4,2.02,3,10.57,.2,4.58)
D(31.55,0,1.73,.68,13.31,.42,3.56)
B('Pull out of the square','Brace on the wheel','Lead the car along the chicane')
D(32.81,.07,1.77,.41,12.54,.12,2.78)
for(let t=33.05;t<=36.65;t+=.18){
 let [x,z,a]=carAt(t),v=slot(t,32.85,33.56,35.75,36.8)
 D(t,0,1.64,.26,11.41+4*v,.43*a+.1,1.3+12*v,-.11*a)
}
D(36.91,.32,1.91,.22,8.75,.06,.81)
B('Straighten the wheel','A ball rolls out','Swing sideways across the crossing')
D(37.24,1.46,1.89,2.1,9.2,.05,3.28)
K(37.78,11,2.66,cross,12.93,-1.32,3.91)
K(38.17,10,2.24,cross,9.63,-1.46,1.25)
K(38.93,9.91,1.89,cross,9.91,-1.29,1.67)
K(39.61,8.76,1.6,cross,10.14,-1.13,3.22)
K(40.12,7.49,1.65,cross-.3,12.12,-.55,5.27)
D(40.83,1.7,1.66,4.05,13.24,.26,5.53)
B('Hit the brakes','Both passengers pitch forward','Hold the space between the car and the child')
D(41.72,1.01,1.68,3.91,12.84,.41,2.35,-.05)
D(42.47,.32,1.51,4.23,11.26,.168,1.02)
D(43.3,-.02,1.47,4.41,11.53,.012,.26)
D(44.5,-.59,1.34,4.72,9.47,-.17,.63)
D(45.61,-.39,2.19,.59,8.3,-.113,.53)
B('Ask when braking began','Turn back to the first bend','Two-shot through the windshield')
D(46.63,-.49,2.23,.23,7.42,.036,.33)
D(47.61,-.095,2.17,.19,8.82,.086,.56)
D(48.63,.33,2.19,.24,7.68,-.109,.38)
D(49.61,.39,2.25,.15,7.93,-.242,.442)
D(50.22,0,2.38,-.84,10.32,-.41,4.29)
K(51.02,1,1.32,24,14,.015,22.16)
B('The bus runs the same route','Its nose has to turn again','Rise above the winding roadway and trace the bus')
for(let t=51.55;t<=56.81;t+=.35){
 const [x,z,a]=busAt(t)
 K(t,x*.72,1.11,z+3,10.8,.12+a*.51,14+14*slot(t,51.61,52.78,54.16,55.55),-.06*a)
}
D(57.36,.36,1.91,.59,12.91,-.126,2.47)
B('Open the map and push the ruler away','Add the bend by the market','Push in through the glass and rise over the roof')
D(58.38,.15,2.13,.61,9.15,.13,.75)
D(59.49,.03,2.14,.72,8.2,.035,.821)
D(60.78,.21,2.14,.87,7.81,-.06,.86)
D(61.57,.43,2.13,1.06,7.21,.025,.68)
D(62.51,.59,2.15,1.04,6.94,.033,.75)
D(62.87,.59,2.19,.93,7.51,.112,1.16)
D(63.24,.51,2.57,.66,9.74,1.21,6.49)
K(63.77,.45,3.28,71.86,17.32,3.08,4.61)
K(duration,0,3.69,73.5,15.94,3.2,1.62)
export const shots=beats.map((b,i)=>{
 const end=beats[i+1]?.at??duration
 return {...b,short:keys.filter(k=>k[0]>=b.at&&k[0]<=end),line:captions.filter(c=>c[0]>=b.at&&c[0]<end).map(c=>c[1]).join(' ')}
})
export const indexAt=t=>shots.findLastIndex(b=>b.at<=t)
export const captionY=t=>1352+184*slot(t,0,.4,3.8,4.42)+176*slot(t,11,11.51,18,18.5)+163*slot(t,40,41,45,45.6)+205*slot(t,57,58.46,64,65)

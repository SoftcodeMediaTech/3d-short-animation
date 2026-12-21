// Original procedural Foley. No speech, downloaded media or music samples.
import {durations as extra,foleyVoice} from './foley.js'
import {rate} from './score.mjs'
const pi=Math.PI,tau=2*pi,clamp=x=>Math.max(0,Math.min(1,x))
const durations={...extra,whoosh:.32,clang:.72,tick:.085,thump:.38,rattle:.58,scrape:.59,puff:.21,splash:.69,rumble:1.4,clack:.16}
export function planFx(seconds,events=[],gain=1){
 if(!Array.isArray(events)||!Number.isFinite(gain)||gain<0||gain>2)throw Error('Daftar atau gain SFX')
 return events.map(e=>{
  const {at,type,level=.65,pan=0,duration=durations[type],pitch=1,to=pan}=e
  if(!Object.hasOwn(durations,type)||![at,level,pan,duration,pitch,to].every(Number.isFinite)||
   at<0||at>=seconds||level<0||level>2||Math.max(Math.abs(pan),Math.abs(to))>1||duration<.03||duration>12||pitch<.4||pitch>2)throw Error('Cue SFX tidak valid '+JSON.stringify(e))
  const velocity=e.velocity
  if(['rolling','bearing','felt','swivel'].includes(type)&&(!Array.isArray(velocity)||velocity.length!==Math.round(duration*30)||!velocity.every(v=>Number.isFinite(v)&&v>=0)))throw Error('Missing motion for '+type)
  return {at,type,level:level*gain,pan,to,duration,pitch,...(velocity?{velocity}:{})}
 }).sort((a,b)=>a.at-b.at)
}
export function renderFx(seconds,cues){
 const a=new Float32Array(Math.round(seconds*rate)*2)
 for(const cue of cues){
  const {at,type,level,pan,to,duration,pitch}=cue
  const voice=Object.hasOwn(extra,type)?foleyVoice(cue,rate):null
  const start=Math.round(at*rate),n=Math.min(Math.round(duration*rate),a.length/2-start)
  let seed=3917+start+Math.round(997*pan),lo=0,hi=0,deep=0
  const cycles=type==='rattle'?Math.max(2,Math.round(duration*9)):1
  for(let k=0;k<n;k++){
   const u=k/n,s=k/rate,t=s*pitch,theta=t*tau
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const raw=seed/2147483648-1
   lo+=.072*(raw-lo);hi+=.49*(raw-hi);deep+=.013*(lo-deep)
   const air=hi-lo,mid=lo-deep,beat=(u*cycles)%1
   let v
   if(voice)v=voice(s,u,raw,air,mid,deep)
   else switch(type){
    case 'clang':
     v=(.54*Math.sin(theta*912)+.27*Math.sin(theta*1447)*Math.exp(-6*u)+.16*Math.sin(theta*2358))*Math.exp(-5.1*u)+.39*air*Math.exp(-68*u);break
    case 'tick':v=(air+.54*Math.sin(theta*2160))*Math.exp(-8*u);break
    case 'thump':v=(.81*Math.sin(tau*(58*t+1.6*(1-Math.exp(-46*t))))+mid)*Math.exp(-6*u)+air*.5*Math.exp(-48*u);break
    case 'clack':case 'rattle':
     v=(air*.94+.57*Math.sin(theta*357)+.23*Math.sin(theta*857))*Math.exp(-8*beat)*(cycles===1?1:Math.min(1,beat*70)*(.7+.3*Math.cos(u*cycles*pi)));break
    case 'whoosh':v=(mid*2.65+air*(.24+.44*u))*Math.sin(pi*u)**2;break
    case 'puff':v=(mid+air*.66)*Math.exp(-4*u)*clamp(24*u);break
    case 'scrape':v=(.44*air+mid+.16*Math.sin(theta*947+sinus(t)))*(.73+.27*Math.sin(36*t))*Math.sin(pi*u)**.5;break
    case 'splash':v=clamp(58*u)*((1.3*mid+air)*Math.exp(-3.8*u)+.23*Math.sin(theta*(317+190*t)+sinus(t))*(1-u)**3);break
    case 'rumble':v=(4.6*deep+.23*Math.sin(theta*49)+.17*Math.sin(theta*63))*clamp(16*u)*(1-u)**1.3;break
   }
   const az=(1+pan+(to-pan)*u)*pi/4
   const value=.19*level*v*clamp(k/27)*clamp((n-k-1)/245)
   const j=(start+k)*2
   a[j]+=value*Math.cos(az);a[j+1]+=value*Math.sin(az)
  }
 }
 return a
}
function sinus(t){return 6*Math.sin(t*93)+4*Math.sin(t*213)}

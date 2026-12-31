// Original procedural Foley. No speech, downloaded media or music samples.
import {rate} from './score.mjs'
const pi=Math.PI,tau=2*pi,clamp=x=>Math.max(0,Math.min(1,x))
const durations={spring:.43,zip:.21,slide:.39,plop:.13,siren:.67,foot:.16,sizzle:.74,glass:.49,drill:.8,rotor:6,vent:1.6,sonar:.97,pump:2.3,bubbles:1.7,surf:2.2,whoosh:.32,clang:.72,tick:.085,thump:.38,rattle:.58,scrape:.59,puff:.21,splash:.69,rumble:1.4,clack:.16}
export function planFx(seconds,events=[],gain=1){
 if(!Array.isArray(events)||!Number.isFinite(gain)||gain<0||gain>2)throw Error('Daftar atau gain SFX')
 return events.map(e=>{
  const {at,type,level=.65,pan=0,duration=durations[type],pitch=1,to=pan}=e
  if(!Object.hasOwn(durations,type)||![at,level,pan,duration,pitch,to].every(Number.isFinite)||
   at<0||at>=seconds||level<0||level>2||Math.max(Math.abs(pan),Math.abs(to))>1||duration<.03||duration>12||pitch<.4||pitch>2)throw Error('Cue SFX tidak valid '+JSON.stringify(e))
  return {at,type,level:level*gain,pan,to,duration,pitch}
 }).sort((a,b)=>a.at-b.at)
}
export function renderFx(seconds,cues){
 const a=new Float32Array(Math.round(seconds*rate)*2)
 for(const {at,type,level,pan,to,duration,pitch} of cues){
  const start=Math.round(at*rate),n=Math.min(Math.round(duration*rate),a.length/2-start)
  let seed=3917+start,lo=0,hi=0,deep=0
  let phase=0,foam=0
  const pockets=Array.from({length:5},(_,i)=>({next:i*567,f:0,age:0}))
  const cycles=type==='rattle'?Math.max(2,Math.round(duration*9)):1
  for(let k=0;k<n;k++){
   const u=k/n,s=k/rate,t=s*pitch,theta=t*tau
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const raw=seed/2147483648-1
   lo+=.072*(raw-lo);hi+=.49*(raw-hi);deep+=.013*(lo-deep)
   const air=hi-lo,mid=lo-deep,beat=(u*cycles)%1
   let v
   switch(type){
    case 'spring':case 'zip':case 'slide':case 'plop':case 'siren':{
     // Pitched Foley with continuous phase. Spring releases accelerate as travel falls.
     const hz=type==='spring'?323+(165*Math.cos(39*u-13*u*u)+154)*Math.exp(-2*u)
       :type==='slide'?1310*Math.pow(.214,u)+39*Math.sin(t*35)
       :type==='zip'?360+1210*u*u+62*Math.sin(t*58)
       :type==='plop'?301+928*(1-Math.exp(-u*3.2)):611+242*Math.sin(5.9*u)
     phase+=tau*pitch*hz/rate
     const env=type==='spring'?Math.exp(-3*u):type==='plop'?Math.exp(-4*u):type==='siren'?clamp(9*u)*clamp(8-8*u):Math.sin(u*pi)
     v=(Math.sin(phase)+.21*Math.sin(phase*2)+.092*Math.sin(phase*3)+.15*air)*env*.67
     break
    }
    case 'sizzle':v=(.43*air+.72*mid+1.78*deep+((raw>.975)?.85:0))*Math.sin(pi*u);break
    case 'glass':v=(.52*Math.sin(theta*1258)+.34*Math.sin(theta*1982)+.26*Math.sin(theta*2722))*Math.exp(-6*u)+mid*Math.exp(-66*u);break
    case 'foot':v=(.61*Math.sin(theta*103)+.35*Math.sin(theta*184)+air*.62+mid)*Math.exp(-13*u)+.35*air*Math.exp(-10*Math.abs(u-.41));break
    case 'drill':{
     const rpm=clamp(s*11)*clamp((duration-s)*5)
     phase+=tau*pitch*(83+137*rpm+6*Math.sin(t*41)+3*mid)/rate
     v=.87*rpm*(.23*Math.sin(phase)+.11*Math.sin(2*phase)+.19*Math.sin(4.03*phase+mid*1.6)+
      (.25+Math.sin(8*phase)*.16)*air+.45*mid+.07*Math.sin(phase*6.3))*(.85+.15*Math.cos(67*t))
     break
    }
    case 'rotor':case 'pump':{
     const pump=type==='pump',rpm=clamp(s*2.23)*clamp((duration-s)*1.54)
     phase+=tau*pitch*(17+(pump?82:38)*rpm+1.4*Math.sin(t*7))/rate
     const blade=.57+.43*Math.sin(phase*(pump?.045:.274))
     v=.87*rpm*((.22*Math.sin(phase)+.13*Math.sin(phase*2.03)+.087*Math.sin(phase*3))*blade+
       2.17*deep+mid*(.39+.54*blade)+.082*air+(pump?.065*Math.sin(phase*5.11):0))
     break
    }
    case 'sonar':{
     const ping=q=>q<0?0:Math.sin(tau*(q*853+1.7*(1-Math.exp(-q*18))))*Math.exp(-7*q)*clamp(q*117)
     v=.57*(ping(t)+.32*ping(t-.177)+.19*ping(t-.331)+.12*ping(t-.48))
     break
    }
    case 'vent':
     v=(.48*air+.65*mid+.073*raw+.043*Math.sin(theta*(630-84*u)+mid*2))*clamp(36*u)*(1-u)**.72*(.85+.15*Math.sin(t*49));break
    case 'surf':case 'bubbles':{
     foam+=.0024*(mid-foam)
     const surf=type==='surf'
     v=mid*(surf?.77:.32)+deep*2.45+air*(surf?.29:.039)+foam*1.2
     for(const b of pockets){
      if(k>=b.next){
       const rand=((seed^(b.next*1373))>>>0)/4294967296
       b.next=k+Math.floor((.038+.235*rand)*rate)
       b.f=(158+rand**2*987)*pitch;b.age=0
      }
      const q=b.age++/rate
      v+=.32*Math.sin(tau*b.f*q*(1+q*2.58))*Math.exp(-(43+.042*b.f)*q)*clamp(q*490)
     }
     v*=surf?clamp(35*u)*Math.pow(1-u,1.31):clamp(8*u)*clamp(6*(1-u))*(.76+.24*Math.cos(9*t))
     break
    }
    case 'clang':
     v=(.54*Math.sin(theta*912)+.27*Math.sin(theta*1447)*Math.exp(-6*u)+.16*Math.sin(theta*2358))*Math.exp(-5.1*u)+.39*air*Math.exp(-68*u);break
    case 'tick':v=(air+.54*Math.sin(theta*2160))*Math.exp(-8*u);break
    case 'thump':v=(.81*Math.sin(tau*(58*t+1.6*(1-Math.exp(-46*t))))+mid)*Math.exp(-6*u)+air*.5*Math.exp(-48*u);break
    case 'clack':case 'rattle':
     v=(air*.94+.57*Math.sin(theta*357)+.23*Math.sin(theta*857))*Math.exp(-8*beat)*(cycles===1?1:Math.min(1,beat*70)*(.7+.3*Math.cos(u*cycles*pi)));break
    case 'whoosh':v=(deep*2.05+mid*1.3+air*(.12+.18*u))*Math.sin(pi*u)**2;break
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

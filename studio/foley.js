// One velocity sample per picture interval. This keeps the stereo bearings,
// brake noise and track resonance tied to the same motion as the animation.
export function mechanicalCues(spin,officeAngle,travelDistance){
 const events=[]
 function move(type,from,to,angle,level,pan,pitch,endPan=pan){
  const first=Math.round(from*30),last=Math.round(to*30),velocity=[]
  for(let f=first;f<last;f++)velocity.push(Math.abs(angle((f+1)/30)-angle(f/30))*30)
  events.push({at:first/30,type,duration:(last-first)/30,velocity,level,pan,to:endPan,pitch})
 }
 for(const side of [0,1]){
  const pan=side?.43:-.43,stop=side?33.26:27.87
  const wheel=t=>spin(t,side),seat=t=>officeAngle(t,side)
  move('bearing',17.45,22.27,wheel,.89,pan,side?.94:1.1)
  move('bearing',22.2,stop,wheel,.71,pan,side?.94:1.1)
  move('felt',22.2,stop,wheel,.91,pan,side?.87:1.09)
  move('swivel',53.64,side?56.4:55.166,seat,.81,pan,side?.81:1.2)
  move('swivel',56.91,57.97,seat,.69,pan,side?.82:1.23,pan*.48)
  const travel=t=>travelDistance(t)*(side?.641:1)/.67
  move('rolling',46.5,51.91,travel,1.09,pan,side?.88:1.12,pan*.6)
  move('rolling',58.89,64.1,travel,side?.72:1.04,side?.29:-.23,side?.88:1.12,side?.52:-.62)
 }
 return events
}
const tau=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x))
export const durations={brass:.39,wood:.19,cardboard:.54,tear:.43,flutter:.72,
 bearing:1,felt:1,swivel:1,rolling:1,wind:1,latch:.27}
export function foleyVoice({type,pitch,duration,velocity},rate){
 let phase=0,turn=0,treble=0,body=0,bass=0,grain=0
 const sin=Math.sin,exp=Math.exp
 return (s,u,noise,air,mid,deep)=>{
  const t=s*pitch,w=t*tau
  treble+=.84*(noise-treble)
  body+=.16*(noise-body)
  bass+=.032*(noise-bass)
  grain+=.005*(noise-grain)
  const brush=body-bass,silk=treble-body
  const start=clamp(s/.018),end=clamp((1-u)*duration/.055)
  const ring=(f,d)=>sin(w*f)*exp(-d*s)
  switch(type){
   case 'brass':return .51*ring(1206,17)+.3*ring(2061,24)+.16*ring(3742,34)+.23*ring(493,41)+air*exp(-113*s)
   case 'wood':return (.62*ring(176,32)+.32*ring(303,39)+.21*ring(636,61)+1.45*brush*exp(-78*s))*(1-.15*sin(w*21))
   case 'latch':return .54*ring(402,39)+.48*ring(1224,27)+.28*ring(2781,33)+1.08*air*exp(-120*s)
   case 'cardboard':return start*end*(1.43*brush+.32*air+.19*sin(w*218+5*sin(w*13)))*(.52+.34*sin(w*14+4*sin(w*4)))*sin(Math.PI*u)**.6
   case 'tear':{
    // A snap followed by short bursts of increasingly fine paper fibres.
    const split=.23+.77*Math.abs(sin(42*u+58*u*u+2.8*grain))**4
    return (.53*silk+1.5*brush+.7*mid)*split*(1-u)**.64+(.66*air+.46*sin(w*166))*exp(-48*s)
   }
   case 'flutter':return (.52*air+1.1*brush)*(.5+.5*sin(55*u-17*u*u+sin(16*u)))**3*start*(1-u)**1.2
   case 'wind':return (4.5*deep+1.3*mid+.32*air)*sin(Math.PI*u)**1.7*(.84+.16*sin(w*3))
  }
  const frame=s*30,k=Math.floor(frame),a=velocity[k]??0,b=velocity[k+1]??a
  const speed=a+(b-a)*(frame-k)
  turn+=speed/rate
  const gain=start*end*Math.sqrt(clamp(speed/(type==='rolling'?1.63:type==='swivel'?3.4:7.8)))
  if(type==='bearing'){
   phase+=tau*(51+18.8*speed)*pitch/rate
   const spoke=(.5+.5*Math.cos(6*turn))**8
   return gain*((.18*sin(phase)+.072*sin(2*phase)+.42*brush+.44*mid)*(.65+.35*spoke)+(.65*air+.18*sin(phase*3))*spoke)
  }
  if(type==='felt'){
   phase+=tau*(285+27*speed+32*sin(turn*2)+150*grain)*pitch/rate
   return gain*(.9*brush+.29*air+.068*sin(phase)+.12*mid)*(.49+.24*sin(turn)+.16*sin(6*turn))
  }
  if(type==='swivel'){
   phase+=tau*(204+36*speed+48*sin(3*turn)+350*grain)*pitch/rate
   return gain*(.29*sin(phase+.32*sin(2*phase))+.116*sin(phase*2)+.58*brush+.32*mid)*(.5+.41*sin(turn*5)+.045*sin(turn*29))
  }
  if(type==='rolling'){
   phase+=tau*(78+23*speed)*pitch/rate
   const tread=(.5+.5*Math.cos(13*turn))**4
   const approach=duration<5.3?clamp(s/.94):1
   return gain*approach*(1.23*mid+.39*brush+.16*sin(phase)+.13*sin(phase*1.79)+.49*deep)*(.6+.53*tread)
  }
  throw Error('Unknown sound '+type)
 }
}

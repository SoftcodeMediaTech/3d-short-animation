import {T,S,C,ease,Q} from './production.js'
// All joints are evaluated in group space from bind matrices. Absolute time
// makes a crowd at a job boundary identical to a single continuous take.
const rot=new T.Euler(0,0,0,'YXZ')
function pivot(out,x,y,z,rx,ry,rz,up=0){
 out.makeRotationFromEuler(rot.set(rx,ry,rz))
 const e=out.elements
 out.setPosition(x-e[0]*x-e[4]*y-e[8]*z,y+up-e[1]*x-e[5]*y-e[9]*z,z-e[2]*x-e[6]*y-e[10]*z)
}
export function ensemble(){
 const people=[],sets=[],m=new T.Matrix4()
 const add=(x,z,s,dir=null)=>{
  const joints=Array.from({length:6},()=>new T.Matrix4())
  people.push({x,z,s,joints,dir,phase:3.17*x+4.8*z+27.42*s})
  return joints
 }
 function play(t){
  for(const {x,z,s,joints:[torso,head,left,right,lleg,rleg],phase:h,dir} of people){
   if(dir===null){
    // A ripple of flinches travels from the far ranks towards the family.
    const start=3.06+(z+44)*.034+.16*S(h)
    const jolt=Q(t,start,start+.16,start+.26,start+.84)
    const breath=S((3.78+.64*C(h))*t+h)
    const lean=.068*S(3.9*t+h)+.048*breath
    pivot(torso,x,.443*s,z,.055*breath+.186*jolt,.123*S(t*2.71+h),lean,.009*breath)
    pivot(head,x,.966*s,z+.139*s,-.073*C(4*t+h)+.111*jolt,.195*S(t*3.41+1.61*h),-.37*lean)
    head.premultiply(torso)
    for(const d of [-1,1]){
     const arm=d<0?left:right
     pivot(arm,x+.224*s*d,.844*s,z+.107*s,.133*S(6.4*t+h+d)+.14*jolt,0,d*(.131*S(5.9*t+h+2*d)+.159*jolt))
     arm.premultiply(torso)
    }
   }else{
    const beat=8.4*t+h,pace=dir?1:0,footfall=.032*pace*S(beat*2)
    pivot(torso,x,.38*s-.103*dir,z,.027*S(3*t+h),.089*C(beat),.024*S(beat),footfall)
    pivot(head,x,.92*s-.103*dir,z,.058*S(4.3*t+h),.18*S(t*2.24+h),.056*C(4.86*t+h))
    head.premultiply(torso)
    for(const d of [-1,1]){
     const angle=.423*pace*S(beat)*d
     const arm=d<0?left:right
     pivot(arm,x,.732*s-.103*dir,z-d*.2*s*dir,.085*S(3*t+h+d),0,angle+.08*C(2.55*t+h))
     arm.premultiply(torso)
     pivot(d<0?lleg:rleg,x,.406*s-.103*dir,z,0,0,-angle,.046*Math.max(0,d*C(beat))*pace)
    }
   }
  }
  for(const [inst,items] of sets){
   for(let i=0;i<items.length;i++){
    const [bind,,joint]=items[i]
    if(joint)inst.setMatrixAt(i,m.multiplyMatrices(joint,bind))
   }
   inst.instanceMatrix.needsUpdate=true
  }
 }
 return {add,sets,play}
}

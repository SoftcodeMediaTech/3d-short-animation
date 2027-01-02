import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {actor} from './people.js'
import {at} from './takeout.js'
import {target} from './alarm.js'
export function rescue(cast,v){
 const a=actor(cast,6)
 const hands=a.body.children.filter(o=>o.name==='hand')
 const trail=shadow(cast,0,0,1.52,.817,.009,.616)
 const impact=V(.643,.345,-.689).normalize().multiplyScalar(.69).add(V(target.x,.745,target.z))
 const sparks=Array.from({length:22},(_,j)=>box(cast,j%3?blue:sunny,0,0,0,.014,.126+.065*S(j*4),.016))
 const dust=aura(cast,0x70d9ff,...impact.toArray(),2.87,2.77)
 const wall=group(cast,...impact.toArray())
 const rail=v.rig.p
 const grips=[-1,1].map(d=>group(rail,-1.56,.765,.189*d))
 const palm=group(hands[0],.008,.162,.016)
 const center=V(target.x,.745,target.z)
 const touches=[]
 for(const h of hands)h.traverse(o=>{if(o.isMesh)touches.push(o)})
 const sole=[]
 for(const leg of a.limbs)leg.shoe.traverse(o=>{if(o.isMesh)sole.push(o)})
 const probe=V()
 function bound(items,f){
  let min=Infinity
  for(const o of items){
   o.updateWorldMatrix(true,false)
   const p=o.geometry.attributes.position
   for(let j=0;j<p.count;j++)min=Math.min(min,f(probe.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld)))
  }
  return min
 }
 const field=()=>bound(touches,w=>w.distanceTo(center))-.691
 const ground=()=>bound(sole,w=>w.y)
 Object.assign(v,{ground,field})
 Object.assign(v,{carter:a,impact:wall,palm,hands,grips})
 return t=>{
  a.root.visible=trail.visible=t>21.917;dust.visible=false;sparks.forEach(p=>p.visible=false)
  if(!a.root.visible)return
  const dt=t-24.254,launch=ease(23.411,24.248,t),fly=Q(t,23.378,24.228,24.321,25.002)
  const kicked=ease(24.255,25.106,t),recover=ease(25.495,28.703,t)
  const slam=Q(t,24.184,24.252,24.318,24.647)
  const yell=Q(t,30.742,31.234,33.18,33.577),go=ease(33.361,36.185,t),round=ease(36.194,39.411,t),arrive=ease(39.256,41.442,t)
  const load=Q(t,41.234,41.788,43.984,44.69),shove=Q(t,41.665,42.089,42.186,42.443)+Q(t,42.471,42.917,43.012,43.571)
  const step=ease(21.931,23.688,t),jump=4*launch*(1-launch),fall=4*kicked*(1-kicked)
  const pose=fly+fall*.374,stand=1-recover
  let x=4.021-1.185*step-.95*launch+1.282*kicked-.761*4*step*(1-step)
  let z=-3.896+6.277*step+.895*launch+.317*kicked
  x=lerp(lerp(lerp(x,2.13,go),-3.373,round),-3.57+.053*shove,arrive)
  z=lerp(lerp(z,2.112,go),3.319,arrive)
  const kneel=.319*Q(t,23.241,23.481,23.536,23.913)+.887*kicked*stand+.493*load
  const turn=lerp(lerp(lerp(-.351-.331*step,-1.113,kicked),-1.767,go),.322,round)+1.251*arrive
  const yaw=lerp(turn,-1.261,yell)
  const walk=Q(t,21.901,22.129,23.394,23.826)+Q(t,33.297,34.141,40.768,41.449)
  const pitch=.18*walk+.367*load+.183*shove+.221*yell+.277*kicked*stand
  const talk=Q(t,30.932,31.035,33.18,33.344)
  const expression=t<23.269?'focus':t<24.24?'angry':t<25.37?'yikes':t<30.858?'worry':t<33.417?'angry':t<41?'focus':t<43.18?'angry':'worry'
  const reach=Q(t,23.278,23.856,24.453,25.261)
  const gestures={}
  for(const d of [-1,1]){
   let g=V(.291*d,.939-.372*kneel+.184*S(t*15+d*1.57)*walk,.217+.277*d*S(t*12.5)*walk)
   g.lerp(V(.226*d,1.957,.26),reach)
   g.lerp(V(.423*d,1.347+.121*S(t*12+d),.384),yell)
   g.lerp(V(.196*d,.812,.668-.101*shove),load)
   gestures[d>0?'L':'R']={target:g.toArray(),kind:load>.11||reach>.13||yell>.08?'open':'grip',rotation:[.017+.132*reach,.359*d,-.043*d]}
  }
  const opts={heading:yaw,walk,phase:t*12.5,pitch,tilt:.121*fall+.049*S(t*4),nod:-.731*fly-.258*yell+.212*load+.068*S(t*7.3),turn:.149*S(t*3.19)+.198*yell,scale:.967,kneel,hands:gestures,speak:talk*(.596+.439*C(t*24))}
  const push=Q(t,41.372,41.742,44.062,44.593)
  a(t,x,z,expression,opts)
  a.root.rotation.set(1.084*fly-.664*fall,yaw,.156*fly+.255*fall,'YXZ')
  a.root.position.y=.423*fly+.345*jump+.379*fall
  const to=impact.clone().sub(at(palm))
  a.root.position.addScaledVector(to,Q(t,23.592,24.211,24.331,24.576))
  if(push>.001){
   a.root.position.y+=Math.max(0,.001-ground())
   hands.forEach((h,j)=>{
    // Convert the outer surface contact into a wrist target.
    const local=a.root.worldToLocal(at(grips[j]))
    const g=gestures[j?'L':'R']
    g.target=V(...g.target).lerp(local,push).toArray()
   })
   a(t,x,z,expression,opts)
   a.root.rotation.set(0,yaw,0,'YXZ')
  }
  // Lift the entire rig off the deck, then resolve the shield against the
  // nearest fingertip on either hand, including the animated thumb.
  a.root.position.y+=Math.max(0,.001-ground())
  if(t>23.61&&t<25.21){
   const normal=impact.clone().sub(center).normalize()
   for(let j=0;j<3;j++){
    const gap=field()
    const lock=Q(t,24.146,24.222,24.329,24.41)
    if(gap>=0&&lock===0)break
    a.root.position.addScaledVector(normal,(.001-gap)*(gap<0?1:lock))
   }
  }
  const {position:b}=a.root
  trail.position.set(b.x,.011,b.z);trail.material.opacity=.566-.324*fly-.193*fall
  dust.visible=dt>-.023&&dt<.621;dust.material.opacity=.932*(1-ease(0,.512,dt))
  sparks.forEach((p,j)=>{
   p.visible=dt>0&&dt<.49
   const a=j*2.4,d=dt*(1.344+.871*S(j))
   p.position.copy(impact).add(V(C(a)*d,S(a)*d-3*dt*dt,.332*d+.071*S(j)))
   p.rotation.z=a-1.57;p.scale.y=.015+.135*(1-ease(.11,.49,dt))
  })
 }
}

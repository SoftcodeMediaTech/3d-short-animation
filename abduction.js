import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
import {passenger,liftingCrew,reach} from './passenger.js'
import {at,toward,courier} from './takeout.js'
import {sprout} from './sprout.js'
import {interior} from './interior.js'
import {saucer} from './ships.js'

const bayPositions=[[-1.798,1.014],[-2.49,1.36],[1.006,1.193],[1.743,1.23],
 [-2.91,2.17],[2.45,1.068],[2.406,1.94],[3.049,1.386],[3.64,1.128],[3.708,1.88],[4.41,1.199],[4.439,1.939]]
const rank=[2,0,1,4,3,5,6,7,8,9,10,11]
function gripDuty(team,rig,t,travel=false){
 const crossing=Q(t,28.15,28.5,32.61,33.75)
 const hold=ease(27.533,28.616,t)
 for(const [i,agent] of team.agents.entries()){
  const side=i<2?-1:1,first=i%2===0
  const x=side*(1.781+.016*S(t*7+i)),z=first?.38:-.322
  const stage=ease(27.039+.089*(i%2),28.448,t)
  const arrive=ease(10.084+rank[i]*.233,12.3+rank[i]*.275,t)
  const snatch=Q(t,i<2?23.82:25.014,i<2?24.48:25.664,26.93,27.314)
  const dist=Q(t,i<2?23.33:24.65,i<2?24.13:25.458,26.997,28.249)
  const [a,b]=bayPositions[i]
  const approach=[[-.55,.906],[-.001,.887],[.51,.901],[1.025,.879]][i]
  const px=lerp(lerp(lerp(5.1+rank[i]*.27,a,arrive),approach[0],dist),x,stage)
  const pz=lerp(lerp(lerp(1.559+(i%2-.5)*.57,b,arrive),approach[1],dist),z,stage)
  const size=lerp(lerp(i===2?.811:.674,.532,dist),.702,stage)
  const walk=(1-arrive)+.82*(1-Math.abs(2*dist-1))+.684*crossing+.731*(1-Math.abs(2*stage-1))
  const command=i===2?Q(t,14.201,14.44,15.17,15.47)+Q(t,16.44,16.676,18.584,18.951):0
  const yaw=lerp(lerp(lerp(-1.46,-side*.953,arrive),-side*2.746,dist),-side*1.231,stage)
  const lift=ease(28.59,29.54,t)
  team.step(t,i,px,travel?0:.028+.074*snatch,pz,yaw,size,{
   walk,nod:.046+.133*S(t*3+i)+.264*snatch+.198*command,
   turn:travel?side*.737:-side*.061+.108*C(t*3.25+i)+side*.379*stage,
   lean:.464*snatch+.226*command+.252*(hold-lift),
   sit:.56*(hold-lift),tilt:.038*S(6*t+i)+.101*snatch,
   stern:command,talk:command*(.77+.74*S(19*t)),wave:command*.861,mirrorWave:false})
  const target=i===0?rig.right:i===1?rig.left:rig.nate.feet[i-2]
  // Use the near hand for the interception and both hands for the carry.
  const idx=i%2
  for(let h=0;h<2;h++){
   const u=h===idx&&snatch>0&&hold<.05
   reach(agent,h,u?target:rig.seatGrip[i],u?snatch:hold)
  }
 }
}
export function flat(room,cast,view){
 const {curtains,glass,screen}=interior(room,cast)
 glass.visible=false;screen.glare.visible=false
 const rig=passenger(cast),team=liftingCrew(cast),troop=Array.from({length:8},()=>sprout(cast))
 const {driver,r,l}=courier(cast)
 const tip=group(cast);tip.name='Gratuity'
 disc(tip,gold,0,0,0,.069,.014)
 ring(tip,cream,0,0,.008,.058,.004)
 scr(tip,0,0,.011,.075,.081,'$','#d28615','#fff6a9')
 const glint=aura(tip,0xffcf49,0,0,.015,.281,.281)
 const shoe=shadow(cast,0,0,.883,.68,.033,.77)
 const cover=shadow(cast,0,.052,3.99,1.833,.032,.63)
 const hallLight=new T.PointLight(0x77bfff,2.39,4.54,1.4)
 hallLight.position.set(3.085,2.068,1.672);room.add(hallLight)
 Object.assign(view,{nate:rig.nate,seat:rig.p,parcelIn:rig.order.base,tip,driverIn:driver,crew:team.agents,rig,troop,doorHand:r,tipHand:l})
 return t=>{
  const march=ease(8.88,12.337,t),leave=ease(13.72,15.22,t),tipUp=Q(t,12.818,13.617,13.989,14.377)
  const handoff=Q(t,11.91,12.61,12.932,13.442)
  const x=lerp(3.957,.451,march)-3.867*leave,z=1.527-.493*march+.935*leave
  const heading=lerp(-1.466,-.761,march)-1.794*handoff-1.024*tipUp-.871*leave
  const gait=Q(t,8.921,9.124,11.93,12.48)+Q(t,13.741,14.093,15,15.62)
  driver(t,x,z,t<10.67?'focus':t<12.62?'yikes':t<13.42?'worry':'surprise',{
   heading,walk:gait,phase:12.68*t,tilt:.042*S(t*4.1),pitch:.137*handoff+.026*S(4*t),
   nod:.083+.163*handoff+.088*tipUp+.041*S(t*5),turn:.568*Q(t,10.244,10.62,11.166,11.7)+.133*C(t*3.29),
   hands:{R:{target:[-.215+.314*handoff,1.02+.137*handoff+.023*S(5*t),.361+.084*handoff],rotation:[1.49,0,.073],kind:'open'},
    L:{target:[.234+.127*tipUp,.83+.377*tipUp,.165+.261*tipUp],kind:tipUp>.4?'open':'grip',rotation:[1.41,.072,0]}}})
  driver.root.visible=shoe.visible=t<15.201
  shoe.position.set(x,.034,z)
  const up=ease(28.646,29.531,t)
  rig.p.position.set(.096*up,.416*up+.019*S(t*13)*up,.329*up)
  rig.p.rotation.set(.027*up*C(t*8),-.033*up,.017*S(9*t)*up)
  cover.material.opacity=.684-.337*up
  const load=at(r).add(V(.01,.045,.077).applyQuaternion(driver.root.quaternion))
  rig.act(t,load)
  const paid=ease(13.21,13.782,t)
  tip.visible=t>=12.907&&t<14.281
  tip.position.copy(at(rig.right)).lerp(at(l),paid)
  tip.position.y+=.043+.419*S(pi*paid);tip.position.z+=.03
  tip.rotation.set(.14+.719*paid,pi*4*paid,.08)
  tip.scale.setScalar(Q(t,12.907,13.072,13.91,14.281))
  glint.material.opacity=.48*S(pi*paid)
  gripDuty(team,rig,t)
  troop.forEach((agent,j)=>{
   const i=4+j,[a,b]=bayPositions[i],arrive=ease(10.24+rank[i]*.126,12.96+rank[i]*.216,t)
   const hurry=Q(t,10.21,10.48,12.623+j*.23,14.062+j*.199)
   agent.pose(t,lerp(4.66+.24*rank[i],a,arrive),.028,lerp(1.474+.511*(j%2-.5),b,arrive),
    {s:.621+.034*C(j),yaw:lerp(-1.433,-.91*Math.sign(a),arrive),walk:hurry,nod:.128*S(3*t+j)+.053,phase:j,turn:.123*C(t*2.69+j),wave:.55*Q(t,13.38+j*.48,13.67+j*.48,14.32+j*.48,14.73+j*.48)})
  })
  curtains.forEach((o,j)=>o.rotation.set(.011*S(t*4),.054*S(1.86*t+j),.014*C(t*3.07)))
  for(const [j,s] of [room,cast].entries()){
   const key=s.getObjectByName('Sunlight')
   key.intensity=j?1.864:1.286;key.color.set(0xb8d5ff)
   s.getObjectByName('Warm rim').intensity=j?1.434:.438
   const fill=s.children.find(o=>o.isHemisphereLight);fill.intensity=j?.709:.534;fill.color.set(0xa2c6fa)
  }
 }
}
export function skyway(room,cast,view){
 const train=group(cast),rig=passenger(train),team=liftingCrew(train)
 const carrier=saucer(cast,.25,12.63,6.553,9.83,true)
 const pool=shadow(cast,0,0,4.55,2.068,.024,.63)
 const cone=cyl(cast,new T.MeshBasicMaterial({color:0x66e9ff,transparent:true,opacity:.119,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),0,5.244,6.526,1.44,9.856,2.505,64)
 const rings=Array.from({length:6},()=>ring(cast,blue,0,0,0,1,.004))
 const wake=group(cast),r=seed(7392)
 for(let j=0;j<75;j++)bar(wake,j%3?blue:sunny,[0,0,0],[0,.137+.461*r(),0],.006).position.set((r()-.5)*4.64,r()*10,(r()-.5)*3.9)
 batch(wake)
 const glow=aura(cast,0x46deff,.27,9.914,6.54,9,3)
 const lighting=new T.PointLight(0x57dfff,3.81,6.47,1.45);cast.add(lighting)
 const fleet=Array.from({length:7},(_,j)=>saucer(cast,-17+5*j,4.074+2.04*C(2*j),15.55+j*.899,1.293+.44*S(j)))
 Object.assign(view,{train,ride:rig,haulers:team.agents,ship:carrier})
 return t=>{
  const a=ease(29.37,34.91,t),lift=ease(35.79,38.76,t)
  train.position.set(.184*S(t*2.1),.013+.024*S(12.27*t)+8.966*lift,1.437+5.087*a)
  rig.p.position.set(0,.391+.031*C(t*12.27),0);rig.p.rotation.set(.022*S(t*7),-.012,.021*C(t*6.81))
  rig.act(t)
  gripDuty(team,rig,t,true)
  lighting.position.copy(train.position).add(V(.347,2.6,.211))
  carrier.rotation.y=t*.218;pool.position.z=train.position.z;pool.material.opacity=.48*(1-lift)
  const power=ease(35.591,36.507,t)
  cone.material.opacity=power*.118;glow.material.opacity=.32+.535*power
  wake.visible=t>35.729;wake.position.set(0,-5.81+5.83*power,6.537)
  rings.forEach((o,i)=>{
   const u=(i/6+t*.623)%1
   o.rotation.x=pi*.5;o.scale.setScalar((2.47-u)*power)
   o.position.set(0,.182+u*9.62,6.546);o.visible=power>.02
  })
  fleet.forEach((o,i)=>o.position.x=-16+i*4.93+1.11*(t-32))
  for(const [j,s] of [room,cast].entries()){
   const key=s.getObjectByName('Sunlight')
   key.intensity=j?1.91:1.467;key.color.set(0xbbd6ff)
   s.fog.color.set(0x537391);s.fog.density=.034
  }
 }
}

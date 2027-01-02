import {T,group,box,bar,ball,cyl,mat,lit,gold,dark,alloy,ink,cream,shadow,batch,pi,S,C,ease,lerp,aura,seed,V,surface,sign,text} from './production.js'
import {saucer,jet} from './ships.js'
export function sky(room,cast){
 const armada=group(cast),dusk=group(cast),r=seed(618)
 const ship=saucer(dusk,-3,15,-14,7.87,true)
 const beacon=aura(ship,0x77dfff,0,-.28,0,.64,.435)
 const sun=aura(dusk,0xffedb5,-5,14,-14,10,10)
 ball(dusk,lit(0xffeea8),-5,14,-14,1.043)
 for(let i=0;i<33;i++)saucer(armada,r()*51-27,10+r()*12,-15-r()*12,.61+r()*1.52)
 batch(armada)
 const planes=[0,1,2].map(i=>{
  const p=jet(cast)
  // Fuselage stripe, underside intakes and illuminated wing tips.
  for(let d of [-1,1]){
   ball(p,mat(0x8ca7c2,.37,.35),-.227,-.092,d*.19,.545,.082,.079)
   ball(p,ink,.254,-.091,d*.186,.104,.069,.061)
   box(p,0xf1d396,-.693,-.023,d*.201,.085,.14,.021)
   box(p,0xd4633b,-.997,.31,d*.191,.115,.064,.068).rotation.z=.32
   ball(p,lit(0xffd9a3),-1.381,.009,d*.132,.314,.032,.041)
  }
  for(const d of [-1,1]){
   const trail=mat(0xe2edff,.71,0,{transparent:true,opacity:.43,depthWrite:false})
   ball(p,trail,-3.41,.019,.94*d,3.04,.024,.036)
   const wing=group(p,-.34,.08,d*.722)
   wing.rotation.y=-d*.61
   box(wing,ink,0,0,0,.18,.023,.671)
   box(wing,lit(d<0?0x54ffe2:0xff3023),0,.009,.33*d,.104,.061,.064)
  }
  return p
 })
 const skyline=group(room)
 for(let x=-11;x<=11;x++){
  const i=group(skyline,5*x,0,-9)
  if(x<-2||x>=1){
   const h=4+r()*2.3
   box(i,surface('brick',x%2?0xb8654c:0xd6a772,2,2),0,h*.5,0,4.96,h,3.8)
   for(let j=0;j<2;j++)for(let d of [-1,1]){
    box(i,0xe8ddcc,1.08*d,1.45+j*2.05,1.944,1.161,1.565,.126)
    box(i,0x385069,1.08*d,1.45+j*2.05,2.023,.996,1.377,.06)
   }
   box(i,0x485066,0,h,0,5.07,.34,4.08)
  }
  box(i,0x57616d,.1,7,-9,4.784,7+r()*4,5)
 }
 box(skyline,0x444958,0,-.111,-5.067,80,.216,8.414)
 box(skyline,0xbda694,0,.029,-2.279,80,.114,1.743)
 box(skyline,cream,0,.071,-5.076,80,.013,.067)
 for(const d of [-1,1]){
  box(skyline,surface('brick',0xdfb590,2,3),-1.67+d*4.92,2.74,-1.387,7.37,5.56,.187)
  box(skyline,cream,-1.67+d*1.222,1.764,-1.395,.155,2.148,.156,.019)
  box(skyline,0x922f32,-1.67+d*1.61,1.742,-1.415,.622,2.013,.15,.023)
  for(let j=0;j<14;j++)box(skyline,0xc05640,-1.67+d*1.619,.815+.141*j,-1.51,.527,.098,.081)
  box(skyline,cream,-1.67,1.742+d*1.044,-1.412,2.659,.124,.275)
 }
 box(skyline,surface('brick',0xf7b482,2,2),-1.67,4.138,-1.387,2.539,2.841,.18)
 box(skyline,0x344559,-1.67,5.554,-1.23,17,.35,.76)
 for(let j=0;j<4;j++)bar(skyline,ink,[-21,4.966+j*.116,-6.183],[17,4.966+j*.116,-6.183],.011)
 batch(skyline)
 return t=>{
  const shown=t>=18.45&&t<30.59,shade=ease(19.97,21.36,t)
  armada.visible=shown;dusk.visible=shown
  room.backgroundIntensity=.83-.594*shade
  room.fog.color.set(0xffcca1).lerp(new T.Color(0x557ca8),shade)
  cast.fog.color.copy(room.fog.color)
  ship.position.set(-19+19.8*ease(19.1,21.725,t),14.37,-14.31)
  ship.rotation.y=.221*t
  beacon.material.opacity=.72+.23*S(14*t)
  armada.position.x=.51*(t-20)
  sun.material.opacity=1-shade
  planes.forEach((p,i)=>{
   const first=t<26
   p.visible=first?t>=21.2&&t<23.6:t>=27.7&&t<29.61
   const d=t-(first?22.012:28.42)-i*.21
   p.position.set((first?17.5:26.8)*d-1.68,first?8.664+i*.649:3.116+i*.097,first?-8.277-i*.679:-4.19-i*.23)
   p.scale.setScalar(first?1.269:.853)
   p.rotation.x=.513+.23*S(7*d+i);p.rotation.z=.093+.053*C(i)
  })
 }
}

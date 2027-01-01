import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring} from './production.js'
export function saucer(p,x,y,z,s,hero=false){
 const a=group(p,x,y,z);a.scale.setScalar(s)
 ball(a,dark,0,0,0,1,.203,1)
 ball(a,alloy,0,.132,0,.55,.24,.55)
 for(let [r,b,c] of [[1,0,gold],[.99,-.02,blue],[.61,-.15,alloy],[.394,-.202,blue],[.22,-.243,hot]]){
  cyl(a,c,0,b,0,r,.031,r*.96,hero?80:24)
 }
 if(hero){
  for(let j=0;j<30;j++){const u=j*pi/15
   box(a,alloy,S(u)*.744,-.099,C(u)*.744,.102,.088,.37,.013).rotation.y=u
   ball(a,blue,S(u)*.84,-.146,C(u)*.84,.019)
  }
  aura(a,0x2acfff,0,-.184,0,.94,.21)
 }
 return a
}
export function jet(p){
 const a=group(p)
 ball(a,alloy,0,0,0,1.25,.198,.211);ball(a,ink,.451,.156,0,.467,.157,.14)
 for(let d of [-1,1]){
  box(a,alloy,-.237,0,d*.56,.5,.072,1.1,.035).rotation.y=-d*.59
  box(a,dark,-.845,.175,d*.184,.427,.462,.062).rotation.z=.34
  ball(a,sunny,-1.374,0,d*.12,.58,.082,.074)
  aura(a,0xff552c,-1.236,0,d*.12,1.359,.506)
 }
 return a
}

import {T,group,box,disc,cyl,ball,bar,metal,mat,worn,lit,gold,dark,ink,blue,alloy,jade,sunny,hot,cream,shadow,batch,pi,S,C,on,Q,ease,lerp,mesh,aura,surface,seed,sign,scr,texture,text,ring,weave,tube,V} from './production.js'
export function sofa(stage){
 const p=group(stage),base=group(p),fabric=weave(0x237777),edge=weave(0x429e93),cushions=[],low=weave(0x184551)
 shadow(base,0,.144,4.55,1.92,.031,.67)
 box(base,low,0,.292,0,2.94,.284,1.119,.11)
 box(base,fabric,0,.77,-.461,2.852,.94,.283,.138)
 for(const d of [-1,1]){
  const x=d*.613
  const seat=group(p,x,.474,.124)
  box(seat,fabric,0,0,0,1.235,.228,.947,.109)
  box(seat,edge,0,0,.467,1.091,.012,.017,.005)
  cushions.push(seat)
  const back=group(base,x,.908,-.287)
  back.rotation.x=-.11
  box(back,edge,0,0,0,1.238,.719,.327,.144)
  for(let j=-1;j<2;j++)disc(back,low,.294*j,.064,.161,.027,.014)
  box(base,fabric,d*1.354,.554,0,.298,.623,1.156,.135)
  box(base,edge,d*1.354,.816,.008,.327,.166,1.187,.082)
  for(let j of [-1,1])cyl(base,0x5a2c26,d*1.31,.123,j*.391,.061,.187,.045)
  for(let j=0;j<4;j++)disc(base,gold,d*1.354,.407+j*.088,.581,.012)
 }
 // The headrest is fitted to the sleeping pose.
 const rest=group(p,.619,.326,.547)
 box(rest,fabric,0,0,0,1.149,.303,.103,.041);box(rest,edge,0,0,.052,.991,.03,.011)
 const lever=group(p,-.078,.514,.592)
 disc(lever,dark,0,0,0,.052,.082);const handle=tube(p,gold,[0,0,0],[0,1,0],.021)
 const knob=ball(p,0xcc4327,0,.26,0,.061)
 batch(base)
 return {p,cushions,rest,lever,knob,handle}
}
export function remote(p){
 const a=group(p)
 box(a,ink,0,0,0,.093,.242,.048,.018)
 disc(a,hot,-.021,.096,.027,.012,.009)
 disc(a,alloy,0,.041,.027,.032,.009)
 for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)disc(a,cream,k*.022,-.019-j*.029,.026,.006,.008)
 return a
}

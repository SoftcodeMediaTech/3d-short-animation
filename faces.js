import {T,group,box,disc,mat,lit,gold,ink,S,ease} from './production.js'
import {form,plate,sweep} from './sculpt.js'
const sclera=mat(0xfff4db,.39),pupil=mat(0x1c1621,.27),spark=lit(0xffffff)
const mix=(color,to,q)=>mat(new T.Color(color).lerp(new T.Color(to),q),.72)
function cut(head,tone,id,officer,guard){
 const hair=mat(tone,.8),tint=mix(tone,0xd6a084,.056)
 const back=group(head)
 form(back,hair,[[-.066,.091,.046,-.079],[-.024,.121,.071,-.064],[.047,.126,.098,-.047],[.096,.12,.125,-.011],[.14,.106,.119,-.016],[.168,.062,.079,-.014],[.174,.025,.047,-.021]],20,.73)
 for(const d of [-1,1]){
  const side=group(head);side.scale.x=d
  plate(side,hair,[[.093,.112],[.109,.027],[.12,-.018],[.128,.033],[.121,.101]],.043,.055,.003).rotation.y=0
 }
 if(guard||officer)return
 if(id===0||id===5){
  // Sculpted fade, clipped temples and a diagonal line-up.
  form(back,hair,[[.092,.115,.122,-.004],[.125,.124,.131,-.007],[.166,.117,.123,-.013],[.181,.099,.114,-.021],[.188,.044,.07,-.018]],20,.62)
  for(let j=-4;j<=4;j++){
   const x=j*.023
   sweep(back,j%2?hair:tint,[[x,.123,.121-.004*j*j,.003],[x+.007,.167,.093-.002*j*j,.012],[x+.009,.18,-.043,.013],[x-.006,.144,-.118+.002*j*j,.004]],6,.65)
  }
 }else{
  const long=id===2||id===3
  if(long){
   form(back,hair,[[-.211,.128,.065,-.088],[-.149,.141,.072,-.093],[.017,.138,.088,-.059],[.116,.123,.109,-.039],[.173,.057,.069,-.038]],18,.65)
   for(let d of [-1,1])for(let j=0;j<4;j++){
    const z=.037-.041*j
    sweep(back,j===1?tint:hair,[[.066*d,.143,z,.028],[.122*d,.053,z,.024],[.127*d,-.081,z-.018,.03],[(.132+.007*j)*d,-.18-j*.019,z+.018,.021],[.093*d,-.218-j*.02,z+.05,.002]],8,1.54)
   }
  }
  const fringe=group(back);fringe.scale.x=id===3||id===4?-1:1
  for(let j=0;j<6;j++){
   const u=j*.016
   sweep(fringe,j===2?tint:hair,[[.059,.133,.049-u,.023],[.045-u,.157+u*.24,.109-u,.038],[-.04-u*.48,.132+u*.72,.121-u*.6,.032],[-.111,.072+u,.069-u,.02],[-.124,.042+u,.016-u,.002]],10,1.09)
  }
  sweep(fringe,hair,[[.048,.132,.071,.019],[.097,.136,.067,.031],[.121,.066,.046,.013],[.119,.018,.036,.002]],8,1.5)
 }
}
function specs(side){
 const glass=group(side,.055,.008,.145);glass.rotation.y=.24
 const path=[[-.047,.028],[-.034,.032],[.041,.032],[.049,.023],[.044,-.021],[.031,-.032],[-.026,-.032],[-.043,-.02],[-.047,.028]]
 sweep(glass,ink,path.map(([x,y])=>[x,y,0,.0048]))
 sweep(glass,ink,[[.046,.022,0,.005],[.057,.02,-.012,.004],[.047,.012,-.116,.004]])
 box(glass,ink,-.051,.012,0,.018,.007,.008)
}
export function portrait(h,skin,hair,id,guard){
 const officer=id===6,feminine=(id===2||id===3)&&!guard
 const flesh=mat(skin,.64),ear=mix(skin,0x9f3932,.43),lips=mix(skin,0x902827,.53)
 const brows=mat(officer?0xb4ada0:new T.Color(hair).multiplyScalar(.52)),iris=mat([0x74422c,0x396078,0x704330,0x438076,0x85533b,0x684435,0x475259][id],.39)
 flesh.name='Skin'
 const jaw=officer?.099:feminine?.072:id===0?.094:.085
 form(h,flesh,[[-.149,jaw*.27,.044,.059],[-.145,jaw*.5,.062,.053],[-.134,jaw*.71,.074,.047],[-.105,jaw,.104,.016],[-.067,.11,.118,.003],[-.032,.122,.128,-.004],[.003,.119,.124,-.005],[.044,.119,.133,-.005],[.086,.116,.13,-.006],[.121,.108,.118,-.008],[.151,.066,.072,-.011]],28,.765)
 // Projecting nose bridge, nostrils and philtrum.
 form(h,flesh,[[-.055,.013,.009,.126],[-.046,.025,.022,.132],[-.036,.021,.027,.139],[-.022,.017,.02,.133],[.033,.011,.009,.12]],12,.77)
 const mouth=group(h,0,-.088,.123)
 plate(mouth,0x431f28,[[-.047,-.006],[-.028,.008],[0,.011],[.028,.008],[.047,-.006],[.024,-.011],[0,-.012],[-.024,-.011]],0,.005,.001)
 const teeth=plate(mouth,0xfbe1c5,[[-.033,.005],[0,.009],[.033,.005],[.024,.002],[-.024,.002]],.004,.002,.0003)
 sweep(mouth,lips,[[-.042,-.006,0,.001],[0,-.012,.003,.004],[.042,-.006,0,.001]],7,.56)
 const eyes=[]
 for(const d of [-1,1]){
  const side=group(h);side.scale.x=d
  const outer=group(side,.118,-.019,.002);outer.rotation.y=.72
  form(outer,flesh,[[-.04,.009,.014,.001],[-.031,.019,.019],[.017,.024,.024],[.036,.016,.017],[.04,.005,.01]],12)
  sweep(outer,ear,[[-.002,-.017,.019,.004],[.008,.012,.021,.008],[-.003,.019,.019,.004]])
  sweep(side,ear,[[.008,-.05,.148,.001],[.014,-.047,.15,.003],[.02,-.048,.144,.001]])
  const socket=group(side,.05,.007,.116);socket.rotation.y=.221
  const eye=group(socket),look=group(eye)
  plate(eye,sclera,[[-.032,-.002],[-.018,.015],[.002,.019],[.025,.014],[.036,.006],[.024,-.009],[.007,-.017],[-.015,-.014]],.002,.008,.003)
  disc(look,iris,0,0,.011,.015,.005);disc(look,pupil,0,0,.014,.009,.004)
  disc(look,spark,-d*.004,.006,.017,.0034,.001)
  sweep(eye,pupil,[[-.034,-.003,.009,.0008],[-.017,.016,.011,.0026],[.008,.02,.01,.003],[.027,.014,.009,.0034],[.039,.005,.005,.0007]])
  sweep(socket,ear,[[-.027,-.017,.004,.001],[.002,-.025,.004,.002],[.03,-.014,.003,.0006]])
  const brow=group(socket,0,.039,.013)
  sweep(brow,brows,[[-.036,.001,0,.006],[-.009,.005,.002,officer?.011:.007],[.018,.005,.001,.006],[.043,-.006,-.009,.001]],8,.72)
  const shut=sweep(socket,brows,[[-.029,0,.007,.001],[0,-.006,.006,.0025],[.034,.002,.003,.001]])
  eyes.push({d,eye,brow,look,shut})
  if(!guard&&(id===1||id===4))specs(side)
  if(officer){
   sweep(side,0xb7ada2,[[.001,-.072,.129,.009],[.024,-.072,.129,.014],[.047,-.078,.122,.011],[.069,-.093,.11,.002]],10,.72)
   for(let i=0;i<2;i++)sweep(side,ear,[[.082,-.004-i*.005,.097,.0006],[.098,-.002-i*.011,.08,.0013],[.109,-.002-i*.014,.058,.0004]])
  }
 }
 cut(h,hair,id,officer,guard)
 return (t,expression,o)=>{
  h.userData.expression=expression
  const fear=['worry','yikes','doubletake','surprise'].includes(expression)
  const shock=['doubletake','yikes','surprise'].includes(expression)
  const close=expression==='sleep'?1:ease(.985,1,S(t*(2.38+.114*(id%5))+id*5.1+.27*S(t*1.8)))
  const tension=fear?-.285:expression==='angry'?.367:.14
  for(let {eye,brow,look,shut,d} of eyes){
   eye.scale.y=Math.max(.006,(1-close)*(shock?1.21:fear?.99:.77));shut.visible=close>.65
   look.position.set(-.001+.007*(o.turn||0)+.0026*S(t*4.21+id),.0014*S(t*3.6+id)+(fear?.003:-.001),0)
   brow.rotation.z=tension+.047*S(3*t+d+id)
   brow.position.y=(fear?.05:.038)+.003*S(6*t+id)
  }
  mouth.scale.set(shock?.62:1,.36+(o.speak??0)*1.18+(shock?1.02:fear?.38:0),1)
  teeth.visible=mouth.scale.y>.62
 }
}

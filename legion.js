import {group,box,disc,ink,blue,gold,alloy,hot,shadow,mat,lit,dark,pi,S,C,ease} from './production.js'
import {form,plate,sweep,span,hinge,localPoint,boot} from './sculpt.js'

const ivory=mat(0xeae5d3,.37,.29),graphite=mat(0x26354a,.37,.42),rubber=mat(0x101729,.61,.12)
const skin=mat(0x58d5ba,.52),plum=mat(0xc28bdb),obsidian=mat(0x060e1b,.19,.23)
const inlay=mat(0x367e79),aqua=mat(0x46ffed,.27,.15,{emissive:0x15c7be,emissiveIntensity:1.28})
skin.name=plum.name='Skin'
const sides=[-1,1]
function skull(head,king,suit,face,signal){
 const eyes=[]
 // Long mandibular point, high cheeks, heavy swept-back temples.
 form(head,face,[[-.175,.033,.042,.095],[-.162,.056,.069,.079],[-.111,.096,.115,.034],[-.072,.131,.143,.015],[-.016,.169,.17,-.005],[.05,.184,.196,-.025],[.125,.17,.21,-.054],[.181,.119,.166,-.091],[.203,.068,.096,-.122]],24,.81)
 form(head,rubber,[[.061,.17,.183,-.038],[.102,.201,.235,-.059],[.185,.18,.243,-.098],[.224,.126,.214,-.136],[.274,.012,.032,-.309]],14,.77,true)
 form(head,suit,[[.107,.193,.239,-.058],[.124,.205,.249,-.061],[.198,.185,.259,-.101],[.236,.119,.213,-.148],[.287,.015,.026,-.32]],16,.76,true)
 const crest=group(head,0,0,-.059);crest.rotation.y=pi/2
 plate(crest,graphite,[[-.231,.134],[-.198,.212],[.036,.314],[.354,.352],[.238,.244],[.089,.177]],0,.047,.007)
 plate(crest,signal,[[-.192,.203],[.042,.29],[.301,.332],[.09,.28]],0,.05,.001)
 plate(head,graphite,[[-.044,.184],[0,.203],[.044,.184],[.032,.134],[0,.058],[-.032,.134]],.186,.021,.004)
 plate(head,signal,[[-.014,.155],[0,.17],[.014,.155],[0,.101]],.201)
 for(const d of sides){
  const side=group(head);side.scale.x=d
  const fin=group(side,.142,.015,-.047);fin.rotation.y=.72
  plate(fin,face,[[0,-.081],[.091,.008],[.176,.166],[.058,.101],[0,.077]],0,.057,.006)
  plate(fin,inlay,[[.042,-.012],[.144,.133],[.062,.078]],.032)
  const guard=group(side,.175,-.003,-.025);guard.rotation.y=1.32
  plate(guard,graphite,[[-.112,.032],[-.027,.106],[.112,.138],[.085,-.056],[.004,-.125],[-.063,-.086]],0,.04,.006)
  plate(guard,suit,[[-.048,-.013],[.019,.067],[.106,.101],[.061,-.041],[.016,-.084]],.029,.019)
  plate(guard,signal,[[-.031,-.014],[.052,.062],[.024,-.011]],.044)
  const cheek=group(side,.089,-.04,.13);cheek.rotation.y=.61
  plate(cheek,inlay,[[-.047,-.028],[.058,.025],[.022,-.046],[-.049,-.094]],0,.014,.003)
  plate(cheek,face,[[-.043,-.046],[.06,.009],[.008,-.063],[-.042,-.104]],.009,.017,.004)
  for(let i=0;i<3;i++)plate(cheek,rubber,[[0,0],[.017,.011],[.005,-.01]],.024,.003,.0005).position.set(.001-i*.015,-.035-i*.012,.024)
  for(let i=0;i<(king?2:1);i++){
   const a=group(side,.085,king?(i?.068:-.009):.014,.153)
   a.rotation.y=.406;a.rotation.z=.32
   if(king)a.scale.set(.88,.71,.94)
   const b=group(a),pupil=group(b)
   plate(b,obsidian,[[-.068,.005],[-.042,.032],[.029,.032],[.075,.019],[.047,-.018],[.015,-.037],[-.024,-.034],[-.052,-.018]],.002,.017,.006)
   plate(pupil,signal,[[-.048,.003],[-.011,.018],[.05,.012],[.026,-.009],[-.012,-.019]],.019,.006)
   plate(pupil,obsidian,[[-.008,.014],[0,.021],[.006,0],[0,-.017]],.025,.002,.0006)
   const brow=plate(a,face,[[-.081,.009],[-.061,.058],[.033,.082],[.088,.058],[.061,.036],[-.034,.025]],.007,.034,.004)
   const lid=plate(a,inlay,[[-.061,.005],[.071,.011],[.018,-.002]],.02)
   eyes.push({b,pupil,lid,brow,d})
  }
 }
 const mouth=group(head,0,-.108,.151)
 plate(mouth,obsidian,[[-.051,-.009],[-.018,.006],[.018,.006],[.051,-.009],[.017,-.005],[-.02,-.005]],0,.006,.001)
 for(const d of sides)plate(head,inlay,[[d*.012,-.058],[d*.023,-.074],[d*.011,-.077]],.156,.006)
 if(king){
  for(let j=-3;j<=3;j++){
   const horn=group(head,.184*S(j*.5),.147,.177*C(j*.5)-.022)
   form(horn,gold,[[0,.052,.039],[.061,.042,.042],[j===0?.31:.22-.031*Math.abs(j),.004,.004,-.044]],6,.8,true)
  }
  disc(head,hot,0,.23,.187,.03,.019)
 }
 return {eyes,mouth}
}

function shell(body,suit,signal,king){
 form(body,rubber,[[-.38,.11,.089],[-.289,.191,.139],[-.144,.162,.118],[.08,.221,.144],[.244,.286,.157],[.325,.23,.128],[.365,.104,.102]],16,.69)
 form(body,graphite,[[.27,.111,.109],[.435,.089,.09]],14)
 form(body,suit,[[.293,.18,.144],[.357,.176,.146],[.383,.151,.126]],14,.72,true)
 for(let i=0;i<3;i++){
  const band=group(body,0,-.151+.093*i,0)
  form(band,graphite,[[-.036,.16+i*.012,.125],[.003,.182+i*.012,.147],[.044,.176+i*.011,.14]],12,.68,true)
  plate(band,dark,[[-.117,.021],[0,-.021],[.117,.021],[.078,.044],[-.078,.044]],.144,.012,.005)
 }
 form(body,dark,[[-.273,.193,.15],[-.184,.19,.15]],12,.57)
 box(body,gold,0,-.224,.154,.112,.064,.028,.006)
 box(body,ink,0,-.224,.17,.067,.034,.012)
 // Clavicle bridge and two independent breastplates.
 form(body,graphite,[[.009,.16,.133],[.147,.257,.174],[.27,.275,.159],[.34,.164,.14]],12,.68,true)
 for(const d of sides){
  let half=group(body);half.scale.x=d
  const pec=group(half,.008,0,.176);pec.rotation.y=.248
  plate(pec,suit,[[0,.093],[.064,.058],[.205,.108],[.269,.216],[.208,.296],[.115,.32],[0,.233]],0,.064,.009)
  plate(pec,graphite,[[.054,.104],[.208,.175],[.185,.134],[.082,.092]],.037)
  plate(pec,signal,[[.097,.117],[.19,.158],[.158,.135]],.043,.004,.001)
  plate(pec,alloy,[[.114,.291],[.216,.272],[.21,.255],[.105,.278]],.037)
  const hip=group(half,.172,-.232,0);hip.rotation.y=1.06
  plate(hip,suit,[[-.082,.027],[.071,.027],[.111,-.066],[.086,-.172],[-.042,-.134]],0,.036,.006)
  for(let j=0;j<2;j++)box(hip,graphite,.022,-.023-.028*j,.022,.099,.011,.008)
 }
 plate(body,king?0x9e1847:rubber,[[-.081,.24],[0,.28],[.081,.24],[.053,.147],[0,.095],[-.053,.147]],.216,.032,.005)
 plate(body,gold,[[-.047,.211],[0,.248],[.047,.211],[0,.132]],.238,.009)
 plate(body,signal,[[-.029,.209],[0,.233],[.029,.209],[0,.156]],.248,.006)
 // Rear spine and paired exhaust vanes.
 box(body,graphite,0,.18,-.163,.231,.295,.116,.026)
 for(const d of sides){
  box(body,suit,d*.109,.21,-.194,.066,.314,.131,.017).rotation.z=-.14*d
  for(let i=0;i<3;i++)box(body,signal,d*.035,.19+i*.036,-.224,.05,.011,.009)
 }
}
function armour(root,body,d,suit,signal){
 const shell=group(body,.288*d,.288,0),arm=group(body),bracer=group(body),hand=group(body)
 hand.name='hand'
 form(shell,rubber,[[-.105,.115,.117],[.047,.147,.154],[.116,.088,.108]],10,.66,true)
 form(shell,suit,[[-.053,.154,.178,0,.035*d],[.003,.164,.186,0,.037*d],[.082,.136,.176,0,.032*d],[.139,.077,.128,0,.052*d]],10,.53,true)
 form(shell,graphite,[[-.075,.15,.176,0,.036*d],[-.052,.155,.182,0,.036*d]],10,.57,true)
 const stripe=group(shell,.063*d,.041,.181);stripe.rotation.z=.33*d
 for(let i=0;i<2;i++)box(stripe,d===1?gold:signal,d*i*.032,0,0,.017,.073,.009)
 form(arm,rubber,[[-.1,.062,.068],[.035,.078,.077],[.21,.074,.072],[.56,.095,.089],[1,.092,.085]],12)
 form(arm,graphite,[[.24,.08,.076],[.28,.088,.083],[.62,.101,.098]],10,.75,true)
 form(bracer,rubber,[[-.024,.062,.058],[.76,.082,.084],[1.1,.066,.065]],12)
 form(bracer,suit,[[.071,.068,.066],[.14,.077,.078],[.766,.11,.104],[.915,.081,.084]],10,.58,true)
 form(bracer,graphite,[[.167,.082,.082],[.241,.086,.087]],10,.59,true)
 plate(bracer,graphite,[[-.048,.734],[.045,.734],[0,.266]],.095,.012)
 box(bracer,signal,0,.608,.105,.021,.161,.007)
 form(hand,rubber,[[-.132,.043,.045,.018],[-.102,.068,.062,.019],[-.033,.064,.062],[.028,.051,.051]],12,.62)
 for(let i=0;i<3;i++)box(hand,graphite,(i-1)*.038,-.09,.068,.034,.076,.039,.009)
 box(hand,rubber,-.057*d,-.052,.033,.041,.089,.044,.012).rotation.z=.39*d
 const thigh=group(root),shin=group(root),knee=group(root),foot=boot(root,rubber,suit,graphite)
 form(thigh,rubber,[[-.08,.074,.076],[.184,.085,.093],[.666,.112,.123],[1,.101,.11]],14)
 form(thigh,graphite,[[.244,.095,.103],[.62,.116,.131],[.79,.113,.126]],12,.7,true)
 plate(thigh,suit,[[-.063,.683],[.061,.644],[.033,.336],[0,.265],[-.039,.344]],.119,.023,.003)
 form(knee,rubber,[[-.091,.068,.068],[0,.097,.102],[.102,.069,.081]],10,.73)
 plate(knee,suit,[[-.085,.036],[-.051,.099],[.051,.099],[.085,.036],[.058,-.074],[0,-.095],[-.058,-.074]],.089,.053,.009)
 form(shin,rubber,[[0,.063,.072],[.577,.086,.097],[1,.077,.08]],12)
 form(shin,suit,[[.152,.078,.086],[.247,.075,.085],[.674,.109,.119],[.872,.098,.097]],10,.62,true)
 plate(shin,graphite,[[-.048,.782],[.044,.782],[0,.19]],.102,.012)
 box(shin,signal,0,.61,.116,.017,.24,.006)
 box(foot,graphite,0,-.02,.189,.123,.044,.02,.006)
 return {d,shell,hand,foot,arm,bracer,thigh,shin,knee}
}
export function imperial(p,king=false){
 const root=group(p),body=group(root),head=group(body),suit=king?gold:ivory,face=king?plum:skin,signal=king?lit(0xffb72d):aqua
 root.name=king?'Emperor':'Vanguard';body.name='Thorax';head.name='Crest'
 const cape=group(body)
 if(king)form(cape,0x90233d,[[-1.09,.469,.118,-.279],[.272,.349,.066,-.172],[.342,.193,.061,-.123]],16)
 shell(body,suit,signal,king)
 const {eyes,mouth}=skull(head,king,suit,face,signal)
 const limbs=sides.map(d=>armour(root,body,d,suit,signal))
 const floor=shadow(root,0,.012,1.11,.69,.007)
 function pose(t,x,y,z,o={}){
  let {s=1,yaw=0,tilt=0,nod=0,turn=0,lean=0,look=0,talk=0,sit=0,lift=0,rest=0,walk=0,anger=0,jump=0,drop=0}=o
  const phase=(o.phase??0)+t*3.2,breath=.008*S(phase),stride=phase*2.45,step=walk*S(stride)
  root.position.set(x,y,z);root.scale.setScalar(s);root.rotation.y=yaw
  const height=1.253-.459*sit-.11*rest-.048*Math.abs(step)+breath+jump
  body.position.set(0,height,.012+lean*.1);body.rotation.set(lean+.064*walk,-step*.145,tilt)
  cape.visible=king&&sit<.8
  head.position.set(0,.561+breath-.047*drop,.052);head.rotation.set(nod-lean*.61-.053*walk+.022*S(phase+.3),turn+step*.134,-tilt*.35+.018*S(phase*.747))
  head.userData.expression=rest>.7?'sleep':talk>.18?'speak':anger>.45?'frustrated':'alert'
  const blink=Math.max(rest,ease(.989,.999,S(phase*.51)))
  for(const {b,pupil,lid,brow,d} of eyes){
   b.scale.y=Math.max(1-blink,.001);lid.visible=blink>.59;brow.rotation.z=.09*anger-.21*rest
   pupil.position.x=d*.012*look;pupil.position.y=-.008*drop
  }
  mouth.scale.y=1+4.7*talk+.75*rest
  for(const h of limbs){
   const {d,foot,hand,shell,knee}=h,high=d>0?lift:lift*.92
   const arc=walk*Math.max(0,d*C(stride))
   const sole=o[d<0?'leftFoot':'rightFoot']??[d*(.166+.055*sit),.08+.173*arc+.43*high+jump,.006+.29*d*step+.472*sit+.277*high-.084*arc]
   foot.position.fromArray(sole);foot.rotation.set(.43*arc-.46*high,.084*d,0)
   const a=localPoint(body,d*.12,-.272,0)
   const k=hinge(a,sole,[.14*d,0,1],.462,.455)
   knee.position.fromArray(k);span(h.thigh,a,k);span(h.shin,k,sole)
   shell.position.y=.293-.047*drop;shell.rotation.z=-d*(.13+.126*anger)
   const grip=o[d<0?'L':'R']??[d*(.342+.048*anger-.098*walk),-.321+.019*S(phase+d)-step*d*.168+.25*sit+.189*walk,.144+.144*sit-.284*d*step+.112*walk]
   const shoulder=shell.position.toArray(),elbow=hinge(shoulder,grip,[d*.47,-.6,-1],.355,.335)
   hand.position.fromArray(grip);hand.rotation.x=-.53*walk+.49*step*d
   span(h.arm,shoulder,elbow);span(h.bracer,elbow,grip)
  }
  floor.material.opacity=.48*(1-jump)
 }
 return {root,body,head,pose,limbs}
}

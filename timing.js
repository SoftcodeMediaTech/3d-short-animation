// Phrase boundaries aligned by ear and waveform. Camera coordinates on the ramp are relative to the pair.
export const duration=1923/30
const phrases=[
 [0,'Tess slid'],[.76,'every brass weight',1],[1.54,'on her wheel'],[2.15,'as close to the center',1],[3.26,'as it would go.'],[4,''],
 [4.23,'The owner of the toy shop'],[5.56,'needed a wheel'],[6.21,'for his new racing set.'],[7.52,'Whichever wheel'],[8.21,'won the race',1],[8.86,'would go in'],[9.47,'every box.',1],[10.27,''],
 [10.6,'Max locked his weights'],[11.76,'right out at the rim.',1],[13.1,'“Let’s see yours spin.”'],[14.2,''],
 [14.58,'The shopkeeper mounted'],[15.79,'both wheels'],[16.38,'on his test stand'],[17.45,'and spun them up'],[18.28,'to exactly'],[19,'the same speed.',1],
 [20.41,'Then,'],[20.99,'two little felt pads'],[22.15,'pressed equally hard',1],[23.52,'against the rims.'],[24.36,''],
 [24.7,'Tess watched'],[25.34,'the white stripe'],[26.07,'on her wheel'],[26.64,'slow down'],[27.51,'and stop.',1],
 [28.42,'Max’s stripe'],[29,'went around again.'],[30.2,''],[30.5,'And again.',1],[31.42,''],
 [31.73,'He was already'],[32.5,'opening a box'],[33.48,'when the shopkeeper'],[34.44,'lifted both wheels'],[35.57,'off the stand.'],
 [36.61,'“The race starts here!”',1],[37.93,''],[38.22,'He set them side by side'],[39.55,'at the top of a ramp.'],
 [41.11,'Same size,'],[42.15,'same weight.'],[43.2,'Both white stripes'],[44.32,'pointed straight up.',1],[45.4,''],
 [45.72,'The gate lifted.'],[46.81,''],[47.03,'A quarter turn later,'],[48.37,'Tess’s stripe'],[49.1,'pointed forward.',1],[50.3,'Max’s was still'],[51.29,'tilted toward the ceiling.'],
 [52.98,'Those brass weights'],[54,'near the rim'],[54.8,'made his wheel'],[55.44,'harder to slow down.',1],
 [56.7,'They also made it'],[57.54,'harder to get spinning.',1],[59.09,'Tess’s wheel'],[59.88,'tore through'],[60.52,'the paper finish line',1],[61.56666666666667,'while Max’s'],[62.32,'was still rolling'],[63.14,'down the hill!'],[64,'']]
// Small groups keep text clear of hands and end on stressed words.
export const captions=phrases.flatMap(([a,str,accent],i)=>{
 const b=phrases[i+1]?.[0]??duration
 if(str.length<13)return [[a,str,accent]]
 const groups={
  'as close to the center':['as close','to the center'],
  'right out at the rim.':['right out','at the rim.'],
  'the white stripe':['the white','stripe'],
  'He was already':['He was','already'],
  'was still rolling':['was still','rolling'],
  'The shopkeeper mounted':['The shopkeeper','mounted'],
  'when the shopkeeper':['when the','shopkeeper'],
  'The gate lifted.':['The gate','lifted.'],
  'Both white stripes':['Both white','stripes'],
  'Those brass weights':['Those brass','weights'],
  'harder to get spinning.':['harder to','get spinning.'],
  'went around again.':['went around','again.'],
  'for his new racing set.':['for his new','racing set.'],
  'He set them side by side':['He set them','side by side'],
  'the same speed.':['the same','speed.'],
  'off the stand.':['off the','stand.'],
  'tilted toward the ceiling.':['tilted','toward the','ceiling.']
 }
 const words=str.split(' '),segments=[]
 while(words.length){
  let part=words.shift()
  while(words.length&&part.length+words[0].length<12)part+=' '+words.shift()
  segments.push(part)
 }
 const chosen=groups[str]??segments
 let onset=0
 const weight=txt=>Math.max(6,txt.length+1)
 const total=chosen.reduce((a,x)=>a+weight(x),0)
 const parts=chosen.map(text=>{
  const at=a+(b-a)*onset/total
  onset+=weight(text)
  return [at,text,accent]
 })
 return parts
})
export const accentTimes=[3.27,13.164,27.684,30.48,33.755,36.548,46.031,60.01,62.47],flashTimes=[]
// Stereo perspective follows the action. Mechanical loops in story.js
// use actual frame velocities, leaving only individual contacts here.
export const sfx=[]
function cue(at,type,level=.5,pan=0,pitch=1,duration,to=pan){
 sfx.push({at:Math.round(at*30)/30,type,level,pan,to,pitch,...(duration?{duration}:{})})
}
for(let j=0;j<6;j++){
 const blue=.77+j*.483,red=11.02+j*.303
 cue(blue-.29,'scrape',.36,-.49,1.32+j*.06,.26,-.21)
 cue(blue,'brass',.61,-.25,.86+j*.063)
 cue(red-.171,'scrape',.26,.19,.83,.16,.4)
 cue(red,'latch',.67,.38,.91+j*.041)
 cue(red+.029,'brass',.34,.41,.73+j*.025)
}
cue(3.4,'tick',.44,-.32,1.49)
cue(3.84,'whoosh',.31,.2,1.6,.37,-.14)
cue(5.143,'clack',.5,.23,1.8)
cue(5.781,'wood',.69,.32,1.32)
cue(5.767,'whoosh',.3,0,1.53,.39)
cue(6.1,'rattle',.34,0,1.5,1.1,.42)
cue(7.75,'clack',.57,.37,.83)
cue(7.385,'rattle',.39,-.43,1.29,1.33,.06)
cue(8.716,'rattle',.41,.06,1.49,1.42,.48)
for(const a of [9.19,9.306,9.42])cue(a,'wood',.43,.19,1.38)
cue(13.143,'whoosh',.46,.29,1.65,.271,-.1)
cue(14.19,'whoosh',.33,-.23,1.37,.46,.27)
for(const [at,pan] of [[15.82,-.32],[16.59,.32]]){
 cue(at,'wood',.74,pan,.84)
 cue(at+.034,'latch',.58,pan,1.13)
}
cue(17.45,'clack',.66,0,1.17)
cue(17.51,'whoosh',.37,0,1.17,1)
cue(21.39,'scrape',.27,0,.61,.77)
cue(22.2,'clack',.62,0,.81)
cue(22.2,'puff',.57)
cue(24.31,'whoosh',.22,-.32,1.5,.42)
cue(27.87,'wood',.58,-.42,1.3)
cue(28.46,'whoosh',.32,-.32,1.33,.42,.34)
cue(29.48,'tick',.41,.35,.81)
cue(30.89,'tick',.46,.35,1.1)
cue(32.4,'cardboard',1.16,.38,.95,.87)
cue(33.23,'wood',.57,.44,1.43)
cue(33.953,'whoosh',.38,.25,1.65,.495)
cue(34.46,'latch',.57,-.22,.89)
cue(34.53,'clack',.54,.24,1.13)
cue(35.11,'whoosh',.42)
cue(37.58,'wind',.54,.32,.81,1.14,-.26)
cue(38.51,'whoosh',.49,-.16,1.03,.91,.32)
for(const [at,pan] of [[40.16,-.28],[40.37,.28]]){
 cue(at,'wood',.74,pan,.89)
 cue(at,'thump',.53,pan,1.53)
 cue(at+.075,'wood',.24,pan,1.1)
}
// Quiet comparison before the spring-loaded gate.
cue(46.07,'latch',.81)
cue(46.09,'scrape',.53,.09,1.2,.4)
cue(46.13,'whoosh',.48,.11,1.2,.42)
cue(46.52,'wood',.77,.09,1.33)
cue(46.52,'clang',.32,.09,1.07)
cue(51.42,'wind',.56,-.29,.88,1.71,.34)
cue(52.73,'wind',.49,.28,1.22,1.08,-.1)
cue(53.42,'whoosh',.44,-.09,1.22,.47)
cue(53.57,'thump',.54,.14,1.28)
cue(53.73,'latch',.42,.17,1.51)
cue(54.22,'puff',.43)
cue(55.17,'wood',.49,-.27,1.51)
cue(56.4,'wood',.57,.27,.93)
cue(56.83,'scrape',.51,.02,1.21,.26)
cue(56.91,'clack',.5)
cue(57.25,'whoosh',.38,-.26,1.4,.48,.21)
cue(57.63,'wind',.57,-.19,.72,1.51,.3)
cue(58.59,'wind',.51,.23,1.12,1.35,-.32)
cue(59.56,'whoosh',.59,-.44,1.27,.64,.19)
// Rip on the first contact with the ribbon, followed by two separate ends.
cue(60.15,'tear',1.39,-.07,1,.39,.22)
cue(60.17,'thump',.73,-.05,1.61,.22)
cue(60.25,'flutter',.85,-.16,1,.68,-.64)
cue(60.36,'flutter',.73,.11,1.2,.91,.57)
cue(60.51,'brass',.42,.12,1.28,.62)
cue(62.54,'whoosh',.39,-.18,1.61,.45)
cue(63.65,'wood',.5,-.19,1.4)
sfx.sort((a,b)=>a.at-b.at)

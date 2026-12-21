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
export const sfx=[]
function cue(at,type,level=.5,pan=0,pitch=1,duration){
 sfx.push({at:Math.round(at*30)/30,type,level,pan,pitch,...(duration?{duration}:{})})
}
for(let j=0;j<6;j++){
 cue(.77+j*.483,'tick',.51,-.34,1+j*.112)
 cue(11.02+j*.303,'clack',.35,.35,1.16+j*.142)
}
cue(3.395,'tick',.46,-.34,1.88)
cue(5.143,'clack',.45,.23,1.8);cue(5.781,'thump',.52,.32,1.62);cue(6.105,'tick',.31,.42)
cue(5.767,'whoosh',.3,0,1.53,.39)
cue(7.75,'clack',.57,.37,.83)
cue(7.385,'rattle',.35,-.43,1.29,1.33);cue(8.716,'rattle',.39,.36,1.49,1.42)
for(const a of [9.19,9.306,9.42])cue(a,'thump',.43,.19,1.38)
cue(13.143,'whoosh',.42,.29,1.65,.271)
cue(27.782,'puff',.51,-.41,1.45)
cue(30.594,'whoosh',.37,.374,1.29)
cue(33.953,'whoosh',.57,.25,1.65,.495)
cue(34.68,'tick',.49,.211,1.47)
cue(37.68,'whoosh',.29,.32,.81,1.07);cue(38.48,'whoosh',.28,-.16,1.03,.91)
cue(52.19,'whoosh',.37,.21,.83,1.28);cue(53.57,'thump',.47,.14,.81);cue(53.73,'clack',.38,.17,1.51);cue(54.22,'scrape',.24,.273,1.55,1.83)
cue(55.17,'tick',.32,-.27);cue(56.4,'tick',.39,.27,.87)
cue(56.91,'clack',.37);cue(57.25,'whoosh',.25,-.26,1.4,.48);cue(58.028,'whoosh',.34,-.19,.72,1.18);cue(58.655,'whoosh',.25,.22,1.12,.81)
cue(3.84,'whoosh',.22,.2,1.6,.37);cue(14.19,'whoosh',.23,-.23,1.37,.46)
cue(24.31,'whoosh',.18,-.32,1.5,.42);cue(28.46,'whoosh',.21,.32,1.33,.42)
cue(62.54,'whoosh',.52,-.181,1.611,.45)
cue(63.656,'clack',.41,-.19,1.547)
cue(6.1,'rattle',.26,0,1.5,1.1)
cue(15.82,'clack',.52,-.21);cue(16.59,'clack',.52,.21)
cue(17.51,'whoosh',.41,0,1.17,1)
cue(18.4,'rumble',.21,0,1.62,3.78)
cue(22.2,'clack',.42);cue(22.2,'scrape',.29,0,1.11,1.22)
cue(27.89,'tick',.3,-.42);cue(29.48,'tick',.4,.35);cue(30.89,'tick',.42,.35,1.2)
cue(32.53,'scrape',.37,.5,1.5,.51);cue(34.53,'clack');cue(35.11,'whoosh',.33)
cue(40.15,'thump',.44,-.25);cue(40.37,'thump',.42,.25)
cue(46.07,'clack',.6);cue(46.19,'whoosh',.42);cue(46.52,'clang',.22)
cue(47.17,'rumble',.16,0,1.14,5.4);cue(53.43,'whoosh',.31,-.09,1.22,.48)
cue(56.77,'rumble',.41,0,1.4,6.95);cue(59.57,'whoosh',.53,0,1.27,.65)
cue(60.15,'scrape',.61,-.07,1.86,.25);cue(60.18,'puff',.68);cue(60.28,'rattle',.56,0,1.63,.58)
sfx.sort((a,b)=>a.at-b.at)

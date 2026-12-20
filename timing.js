// Phrase boundaries aligned by ear and waveform. Camera coordinates on the ramp are relative to the pair.
export const duration=1923/30
export const captions=[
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
 [45.72,'The gate lifted.'],[46.81,''],[47.03,'A quarter turn later,'],[48.37,'Tess’s stripe'],[49.1,'pointed forward.',1],[50.31,'Max’s was still'],[51.29,'tilted toward the ceiling.'],
 [52.98,'Those brass weights'],[54,'near the rim'],[54.79,'made his wheel'],[55.44,'harder to slow down.',1],
 [56.72,'They also made it'],[57.54,'harder to get spinning.',1],[59.09,'Tess’s wheel'],[59.88,'tore through'],[60.52,'the paper finish line',1],[61.57,'while Max’s'],[62.32,'was still rolling'],[63.14,'down the hill!'],[64,'']]
export const accentTimes=[36.62,60.03],flashTimes=[]
export const sfx=[]
function cue(at,type,level=.5,pan=0,pitch=1,duration){
 sfx.push({at:Math.round(at*30)/30,type,level,pan,pitch,...(duration?{duration}:{})})
}
for(let j=0;j<6;j++){
 cue(.77+j*.483,'tick',.51,-.34,1+j*.112)
 cue(11.02+j*.303,'clack',.35,.35,1.16+j*.142)
}
cue(6.1,'rattle',.26,0,1.5,1.1)
cue(15.82,'clack',.52,-.21);cue(16.59,'clack',.52,.21)
cue(17.51,'whoosh',.41,0,1.17,1)
cue(18.4,'rumble',.21,0,1.62,3.78)
cue(22.2,'clack',.42);cue(22.2,'scrape',.29,0,1.11,1.22)
cue(27.89,'tick',.3,-.42);cue(29.48,'tick',.4,.35);cue(30.89,'tick',.42,.35,1.2)
cue(32.53,'scrape',.37,.5,1.5,.51);cue(34.53,'clack');cue(35.11,'whoosh',.33)
cue(40.15,'thump',.44,-.25);cue(40.37,'thump',.42,.25)
cue(46.07,'clack',.6);cue(46.19,'whoosh',.42);cue(46.52,'clang',.22)
cue(47.17,'rumble',.16,0,1.14,5.4);cue(53.23,'whoosh',.25)
cue(56.77,'rumble',.41,0,1.4,6.95);cue(59.57,'whoosh',.53,0,1.27,.65)
cue(60.15,'scrape',.61,-.07,1.86,.25);cue(60.18,'puff',.68);cue(60.28,'rattle',.56,0,1.63,.58)
sfx.sort((a,b)=>a.at-b.at)

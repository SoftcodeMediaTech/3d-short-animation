export const duration=1822/30,accentTimes=[],flashTimes=[]
export const captions=[
[0,'This engineer'],[.78,'tightened the curve'],[1.66,'on his roller coaster'],[2.75,'right where riders'],[3.72,'complained the most.'],
[5,'See, the loop'],[5.77,'used to be'],[6.35,'a perfect circle.'],
[7.61,'At the top,'],[8.44,'the train slowed'],[9.25,'down so much'],[10.02,'that riders hung'],[10.94,'from their shoulder'],[11.69,'harnesses.'],
[12.53,'His boss said,'],[13.51,'“Well, then'],[13.99,'make it go'],[14.54,'faster!”'],
[15.36,'And it worked!'],[16.39,'Upside down,'],[17.28,'everyone stayed'],[18.17,'glued to their seats.'],
[19.45,'But at the bottom,'],[20.48,'as the train'],[21,'leveled out,'],[21.7,'it felt like'],[22.21,'an elephant'],[22.91,'sat on them.'],
[23.75,'Too slow,'],[24.33,'they dangled'],[25,'at the top.'],[25.8,'Too fast,'],[26.43,'they got squashed'],[27.27,'at the bottom.'],
[28.21,'So the engineer'],[28.98,'slowed the ride'],[29.74,'back down'],[30.28,'and shaped the loop'],[31.31,'like an egg.'],
[32.41,'Think about'],[32.97,'riding the bus.'],[33.92,'Even at low speed,'],[35.04,'a sharp turn'],[35.74,'can land you'],[36.38,'in someone else’s lap.'],
[37.62,'So at the bottom,'],[38.72,'where the train’s'],[39.27,'flying,'],[39.82,'he made the curve'],[40.68,'wide and gentle.'],
[42.11,'At the top,'],[42.93,'the train slows down.'],[44.27,'But now'],[44.82,'the turn’s so tight'],[45.86,'that gravity alone'],[46.96,'can’t pull you down'],[48.02,'fast enough'],[48.68,'to follow the track.'],
[49.81,'When the ride'],[50.45,'reopened,'],[50.99,'his boss went first.'],[52.31,'No elephant'],[53.06,'at the bottom.'],
[53.95,'At the top,'],[54.68,'he braced for'],[55.32,'the tug of'],[55.93,'the harness.'],
[56.64,'Instead,'],[57.397,'he felt something'],[58.32,'pushing him down'],[59.09,'from above.'],[59.94,'His seat.']]
export const sfx=[]
const fx=(at,type,level,pitch=1,duration,pan=0,to=pan)=>sfx.push({at,type,level,pitch,duration,pan,to})
for(const [t,len,pitch] of [[4.82,3.44,1],[8.3,3.9,.63],[14.57,2.59,1.52],[18.82,2.37,1.37],[23.47,1.65,.8],[25.33,2.4,1.44],[37.71,4.7,1.05],[42.55,4.89,.68],[47.6,2.3,1.3],[50,4.43,1.17],[54.43,5.2,.67]]){
 fx(t,'rumble',.48,pitch,len,-.35,.37)
 fx(t+.08,'rattle',.32,pitch,len-.09,-.31,.34)
}
for(const [t,p] of [[2.7,1],[7.18,1.2],[11.58,.89],[14.71,1.27],[19.14,.68],[23.03,1.44],[25.15,.88],[27.53,1.17],[29.44,.76],[31.78,1.07],[35.3,1.3],[37.25,.78],[41.54,1.1],[48.57,1.06],[53.18,.93]])fx(t,'whoosh',.63,p,.82,-.54,.56)
for(let t of [.65,9.19,10.21,14.07,14.59,20.31,24.15,26.35,28.44,28.94,31.61,43.42,54.82,55.03,57.52])fx(t,'clack',.69,.93)
for(let t of [9.34,11,20.42,24.47,26.52,36.1,57.61])fx(t,'puff',.56,.77)
for(let t of [14.59,20.46,22.64,26.46,28.94,31.61,36.1,52.4,57.61])fx(t,'thump',.79,.77)
fx(.78,'scrape',.35,1.58,.86)
fx(14.56,'clang',.33,1.39)
fx(29.78,'scrape',.47,.66,1.83)
fx(29.8,'rattle',.43,.78,1.74)
fx(31.62,'clang',.33,1.61)
fx(32.31,'rotor',.55,1.4,5.14,.41,-.23)
fx(35.22,'scrape',.64,1.81,.85)
fx(37.24,'vent',.39,1.32,.43)
fx(59.96,'tick',.61,1.76)

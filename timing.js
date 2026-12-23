// Caption starts are estimated from speech boundaries in the supplied recording.
// The recording stays outside the public repository.
export const duration=2166/30,flashTimes=[],accentTimes=[1.2,29.41,60.03]
export const captionY=t=>1514
export const captions=[
[0,'He drilled'],[.56,'two holes',1],[1.17,'in the bottom'],[1.82,'of his submarine.'],
[2.97,'See,'],[3.38,'two engineers'],[4.13,'are testing'],[4.72,'mini subs.',1],
[5.65,'Each sub'],[6.08,'has to hover'],[6.87,'ten meters down',1],[7.84,'for a full minute'],[8.79,'with its'],[9.08,'propeller off.',1],
[10.21,'His rival'],[10.82,'installs a huge'],[11.96,'propeller',1],[12.5,'to push his sub'],[13.1,'down.'],
[13.89,'When he spots'],[14.43,'the two holes,'],[15.35,'he laughs.'],
[16.33,'“Who’s gonna plug'],[17.14,'those holes'],[17.75,'when you’re'],[18.07,'down there?”'],
[18.83,'His rival’s sub'],[19.62,'shoots straight'],[20.47,'down.',1],[21.02,'while the one'],[21.64,'with the holes'],[22.27,'just floats there.'],
[23.42,'At ten meters,'],[24.44,'his rival'],[25,'shuts off'],[25.49,'the propeller.'],
[26.54,'Three seconds'],[27.22,'later,'],[27.72,'his sub'],[28.3,'starts rising.',1],
[29.44,'Nine meters.',1],[30.42,'Eight.',1],[31.01,'Seven.',1],[31.81,'The upward force'],[32.61,'of the water'],[33.24,'is greater than'],[33.96,'the sub’s weight.'],
[34.95,'But why’s'],[35.46,'the other sub'],[36.15,'still floating?',1],
[37.27,'Turns out,'],[38,'those holes'],[38.62,'lead into a'],[39.04,'ballast tank',1],[39.85,'full of'],[40.23,'trapped air.',1],
[41.41,'The engineer'],[42.06,'opens a valve'],[42.84,'on top.'],[43.64,'Air rushes out,',1],[44.8,'seawater pours in'],[46.07,'through both holes,'],
[47.06,'and the sub'],[47.55,'gets heavier'],[48.41,'and sinks.',1],
[49.35,'Just shy of'],[50.02,'ten meters,'],[50.89,'he pumps'],[51.43,'a little water'],[52.18,'out of a'],[52.62,'second tank',1],[53.32,'until the water’s'],[54.08,'upward push'],[54.83,'exactly balances'],[55.9,'the sub’s weight.'],
[56.97,'Three seconds.'],[57.99,'Thirty seconds.'],[59.14,'One minute.',1],[60.08,'Still at'],[60.61,'ten meters.',1],
[61.6,'Then he shuts'],[62.13,'the valve'],[62.62,'and pumps'],[63.13,'compressed air',1],[63.93,'into the'],[64.38,'ballast tank,'],
[65.29,'forcing the water'],[66.12,'back out'],[66.65,'through those'],[67.09,'same two holes.',1],[68.42,'And his sub'],[69.01,'resurfaces,'],[70.03,'without him ever'],[71.02,'plugging'],[71.38,'either hole.',1]]
// Lock sounds to the frame of contact, including two separate drill bites.
export const sfx=[
 [0,'drill',1.54,.83,-.32,.92],[.21,'scrape',.9,.43,-.25],[.61,'drill',1.49,.935,.31,1.11],[.78,'clack',1.22],
 [1.02,'scrape',.94,.45,.22],[1.61,'clack',1.53,.18,.1,.74],[1.79,'rattle',1.04,.53,-.13,.84,-.63],
 [2.18,'whoosh',.96,.61,-.3,1,.1],[3.86,'rumble',.78,1.49],[4.54,'surf',1.62,1.84,-.32,1,.19],
 [6.14,'whoosh',.94,.57],[6.38,'bubbles',.92,1.26],[7.42,'sonar',1.11,1.12],
 [9.65,'whoosh',.71,.47,.23],[10.4,'clack',1.42,.173,.22],[10.6,'rattle',.84,1.56,.2,.73],
 [12.31,'surf',1.03,.92],[12.52,'clang',.96,.57,-.21,.67],[12.54,'thump',1.45,.42],[12.64,'bubbles',.86,.62],
 [13.86,'whoosh',.87,.56,.41,.9,-.39],[15.02,'whoosh',.93,.48,-.41,1,.35],[16.43,'puff',1.1,.18,-.16],
 [18.5,'clack',1.63],[18.64,'rotor',1.31,7.39,.2,1,-.16],[18.9,'surf',1.65,1.16],[19.05,'bubbles',1.12,2.8,-.22],
 [21.42,'bubbles',.75,2.42,.27,.66],[23.59,'sonar',1.12,1.01],[24.92,'clack',1.81,.23,.23],
 [25.53,'rattle',.93,.46,.2,.61],[25.92,'thump',1.52,.38],[26.1,'bubbles',.67,.78],[27.9,'rumble',1.37,1.45],
 [29.55,'sonar',.89,.62,.13,.84],[30.42,'sonar',.9,.54,.1,.96],[31.06,'sonar',.95,.64,.08,1.1],
 [32.12,'bubbles',.82,2.69,-.22,.8],[34.61,'whoosh',1.12,1.04,.57,.74,-.32],[35.18,'surf',1.19,1.49],
 [37.18,'surf',1.21,1.2],[37.46,'bubbles',.94,1.2],[37.71,'rattle',1.09,.95],[38.69,'clack',1.48],
 [41.13,'whoosh',.8,.39],[41.69,'clack',1.76,.22,.24],[42.38,'scrape',1.04,.63,-.17,.53],
 [43.14,'clang',.78,.45,-.31,.75],[43.28,'vent',1.51,1.71,-.29],[44.61,'surf',1.29,1.71],
 [44.8,'bubbles',1.47,3.49,-.4,.94,.28],[45.16,'bubbles',.97,2.84,.49,.68,-.13],
 [47.6,'rumble',1.43,2.41],[48.51,'whoosh',.94,1.13],[49.84,'sonar',.87,.85,.1,.71],
 [50.58,'clack',1.7],[50.99,'pump',1.21,2.43,-.16],[51.11,'bubbles',1.24,2.36,-.22,1.2],
 [53.59,'whoosh',1.08,.64],[54.11,'clack',1.15],[55.4,'sonar',.96,.98],
 [56.98,'tick',1.95,.14],[57.1,'clack',.92,.13],[58.04,'tick',1.96,.14,.07,1.1],[58.13,'clack',.92,.13],
 [59.24,'sonar',1.1,.77,.01,1.24],[59.41,'sonar',.72,.76,.02,1.52],
 [61.49,'clack',1.61,.19,.19],[61.77,'scrape',.83,.38,-.33,.61],[62.22,'clang',.86,.52,-.15,.68],
 [62.69,'pump',.98,2.18,.16,.89],[63.26,'vent',1.43,2.06],[64.18,'bubbles',1.31,3.97,-.37,.82,.25],
 [65.12,'bubbles',1.12,3.1,.48,1.12,-.3],[67.18,'rumble',1.37,1.89],[68.57,'surf',1.75,2.18],
 [69.19,'splash',1.42,1.27,.35,.94],[70.71,'surf',1.33,1.26],[70.83,'bubbles',1.17,1.33],[71.45,'sonar',.78,.71,.01,1.2]
].map(([at,type,level,duration,pan,pitch,to])=>({at:Math.round(at*30)/30,type,level,duration,pan,pitch,to}))

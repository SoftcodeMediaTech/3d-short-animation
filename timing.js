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
export const sfx=[
[.12,'rattle',.45,.63],[.28,'scrape',.26,.62],[.77,'clack',.53],[1.01,'scrape',.33,.62],[1.39,'clack',.47],
[2.94,'whoosh',.38,.82],[4.54,'splash',.46,.9],[6.48,'whoosh',.28,.78],[7.45,'tick',.46],
[11.5,'rumble',.34,1.2],[12.36,'clang',.56],[13.49,'rattle',.27,.4],[15.22,'puff',.3],[18.92,'rumble',.62,5.6],[19.02,'splash',.47,.86],[21.28,'whoosh',.41,.68],
[23.74,'tick',.6],[25.52,'clack',.51],[25.72,'rattle',.27,.47],[27.97,'puff',.28],
[29.58,'tick',.45],[30.42,'tick',.48],[31.03,'tick',.5],[32,'whoosh',.37,.44],[34.47,'whoosh',.4,.94],[37.8,'rattle',.26,.64],[38.35,'clack',.44],
[42.6,'clack',.46],[43.24,'puff',.45,.83],[43.68,'whoosh',.42,1.23],[44.86,'splash',.41,1.99],[47.15,'rumble',.36,2.3],[48.1,'whoosh',.31,1.23],
[51.13,'clack',.34],[51.39,'splash',.3,1.55],[52.04,'clack',.34],[52.71,'clack',.31],[55.25,'tick',.41],[57,'tick',.41],[58.08,'tick',.48],[59.35,'tick',.61],
[62.19,'clack',.53],[62.97,'whoosh',.5,2.2],[64.72,'splash',.48,2.2],[66.4,'rumble',.32,2.1],[68.82,'splash',.62,1.36],[70.81,'puff',.26]
].map(([at,type,level,duration])=>({at,type,level,duration}))

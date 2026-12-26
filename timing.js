// Seconds from the start of the supplied recording. Word boundaries estimated by ear.
export const duration=1841/30,accentTimes=[6,9.74,18.36,40.45,60.14],flashTimes=[]
export const captionY=t=>t>29&&t<54?1490:1440
export const captions=[
[0,'Bayangkan kamu'],[.65,'di puncak'],[1.15,'gunung'],[1.8,'Kamu mau'],[2.3,'membidik'],[2.78,'cakrawala'],
[3.63,'Alatnya sudah'],[4.25,'mendatar'],[5.04,'Kamu intip'],[6.04,'Lho!'],[6.48,'Kok yang'],[6.86,'kelihatan'],[7.19,'malah langit?'],
[8.04,'Coba turunkan'],[8.66,'bidikanmu'],[9.13,'sedikit'],[9.72,'Nah!'],[10.21,'Kena!'],[10.9,'Seberapa jauh'],[11.54,'kamu'],[11.76,'menurunkannya?'],
[12.68,'Sekitar'],[13.04,'setengah derajat'],[14.1,'Seribu tahun'],[14.84,'lalu'],[15.1,'sudut sekecil'],[15.87,'itu dipakai'],[16.52,'seorang ilmuwan'],[17.29,'Muslim'],[17.63,'untuk mengukur'],[18.49,'Bumi!'],
[19.32,'Namanya'],[19.98,'Al-Biruni'],[20.8,'Di dekat'],[21.15,'Benteng Nandana'],[22.06,'dia sudah'],[22.48,'menghitung'],[22.98,'tinggi sebuah'],[23.76,'gunung'],
[24.38,'Lalu'],[24.69,'dari puncaknya'],[25.54,'dia mengukur'],[26.17,'sudut turun'],[26.88,'ke cakrawala'],[27.81,'tadi'],
[28.33,'Sekarang'],[28.98,'bayangkan kamu'],[29.71,'melihat Bumi'],[30.38,'dari samping'],
[31.21,'Ikuti garis'],[31.85,'bidikan itu'],[32.6,'sampai menyentuh'],[33.5,'lengkungan Bumi'],
[34.52,'Dari titik'],[35.13,'sentuhnya'],[35.81,'tarik garis'],[36.57,'ke pusat'],[37.06,'Bumi'],
[37.64,'Lalu'],[37.96,'sambungkan'],[38.57,'pusat Bumi'],[39.2,'ke puncak'],[39.76,'gunung'],
[40.37,'Jadilah'],[40.98,'segitiga'],[41.48,'siku-siku!'],[42.17,'Lihat sudut'],[42.85,'di pusat'],[43.28,'Bumi'],
[43.64,'Besarnya'],[44.11,'persis sama'],[44.97,'dengan sudut'],[45.6,'yang tadi'],[45.98,'kamu ukur'],[46.47,'di puncak!'],
[47.17,'Dari pusat'],[47.64,'Bumi ke'],[48,'titik sentuh'],[48.74,'tadi'],[49.1,'jaraknya'],[49.74,'satu'],[50.21,'jari-jari Bumi'],
[51.44,'Kalau ke'],[51.79,'puncak gunung'],[52.5,'tinggal tambah'],[53.08,'tinggi gunungnya'],
[54.03,'Begitulah cara'],[54.75,'Al-Biruni'],[55.31,'menghitung jarak'],[56.13,'sampai ke'],[56.78,'pusat Bumi'],
[57.6,'dari tinggi'],[58.05,'satu gunung'],[58.83,'dan bidikan'],[59.5,'yang meleset'],[60.19,'setengah derajat!'],[61.31,'']]
export const sfx=[]
function cue(at,type,duration,level,pitch=1,pan=0,to=pan){sfx.push({at,type,duration,level,pitch,pan,to})}
for(let n=0;n<7;n++) cue(n*8.5,'vent',n===6?10.3:10.5,.087,.63,n%2?.27:-.27)
for(const start of [.06,14.35,20.64,27.22,55.24])for(let j=0;j<6;j++)cue(start+j*.22,'thump',.1,.18+(j%2)*.04,1.6,-.4+j*.12)
for(const [t,d]of [[.27,.6],[5.72,.33],[8.12,1.14],[13.81,.69],[20.27,1.2],[23.36,.84],[27.52,1.16],[30.94,.45],[35.69,.69],[38.05,.65],[43.68,.38],[51.58,.55],[54.29,1.18],[59.53,.46]])cue(t,'whoosh',d,.29,1.25,-.28,.24)
for(const t of [1.79,3.53,4.79,6.2,8.06,9.62,10.27,12.87,15.27,17.46,22,24.67,26.88,29.24,33.72,37.26,40.29,41.49,42.89,45.3,49.7,52.66,57.02,60.24])cue(t,'clack',.13,.31,1.15+(t%1)*.72,.12)
for(const t of [3.06,8.29,11.1,25,28.49,39.38,50.93,58.94])cue(t,'scrape',.44,.13,.8)
for(const t of [9.94,18.52,33.84,40.42,53.44,60.35])cue(t,'clang',.64,.19,1.74)
sfx.sort((a,b)=>a.at-b.at)

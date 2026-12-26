import {surfaces} from '../surface-list.js'
// Poly Haven assets CC0, https://polyhaven.com/license. No personal media on the runner.
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const list=[
 ['sky.hdr','HDRIs/hdr/4k/kloofendal_48d_partly_cloudy_puresky_4k.hdr','3061c00a16ecae748e84fd6c44c04804f539c118bb66325db858bad87b11bf88'],
 ...[['wood_table_worn', '092ab3465a6a24b24d092ea86865f332c3bd239b8eb2fd664b70357082031a3f']].map(([n,hash])=>[n+'.jpg','Textures/jpg/1k/'+n+'/'+n+'_diff_1k.jpg',hash])]
// NASA Earth Observatory, Blue Marble (2002). NASA/GSFC/ASU, LROC CGI Moon Kit.
list.push(...[['earth.jpg', 'https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/images/land_ocean_ice_cloud_2048.jpg', 'fb67ac030214c1891994c8f976e7f6c9cd5b0f21586aba8567250781a4fe708e']])
list.push(...surfaces)
mkdirSync('media',{recursive:true})
for(const [name,src,hash] of list){
 const file='media/'+name,ok=()=>existsSync(file)&&createHash('sha256').update(readFileSync(file)).digest('hex')===hash
 if(!ok())execFileSync('curl',['-fsSL','--max-time','100','--retry','3','-o',file,src.startsWith('https:')?src:'https://dl.polyhaven.org/file/ph-assets/'+src])
 if(!ok())throw Error(name+' checksum mismatch')
}

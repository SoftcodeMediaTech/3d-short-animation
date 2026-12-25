// Poly Haven assets CC0, https://polyhaven.com/license. No personal media on the runner.
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const list=[
 ['sky.hdr','HDRIs/hdr/4k/kloofendal_48d_partly_cloudy_puresky_4k.hdr','3061c00a16ecae748e84fd6c44c04804f539c118bb66325db858bad87b11bf88'],
 ...[
  ['asphalt_02','1aa5ce99f58a625c71d48cfc3e68b65ca85ccb00f39e045c0a928608a0ea25ed'],
  ['leafy_grass','cfa40bc9d9417d1852db8753a8d5917f110c40101179f63543c382e39bc05e4a'],
  ['rusty_metal','b532f22a08a9c36b5adf785373e213cd635a2d3769cb61196bbf5404cce7cd43'],
  ['wood_table_worn','092ab3465a6a24b24d092ea86865f332c3bd239b8eb2fd664b70357082031a3f'],
  ['plastered_wall_02','0a316ffd3f953a902325c06afb5a5863bbf71d13a353f9d85378562adca79603']
 ].map(([n,hash])=>[n+'.jpg','Textures/jpg/1k/'+n+'/'+n+'_diff_1k.jpg',hash])
]
mkdirSync('media',{recursive:true})
for(const [name,src,hash] of list){
 const file='media/'+name,ok=()=>existsSync(file)&&createHash('sha256').update(readFileSync(file)).digest('hex')===hash
 if(!ok())execFileSync('curl',['-fsSL','--max-time','100','--retry','3','-o',file,'https://dl.polyhaven.org/file/ph-assets/'+src])
 if(!ok())throw Error(name+' checksum mismatch')
}

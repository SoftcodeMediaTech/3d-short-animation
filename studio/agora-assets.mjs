// Poly Haven assets CC0, https://polyhaven.com/license. No personal media on the runner.
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const list=[
 ['sky.hdr','HDRIs/hdr/4k/kloofendal_48d_partly_cloudy_puresky_4k.hdr','3061c00a16ecae748e84fd6c44c04804f539c118bb66325db858bad87b11bf88'],
 ...[['wood_table_worn', '092ab3465a6a24b24d092ea86865f332c3bd239b8eb2fd664b70357082031a3f'], ['rusty_metal', 'b532f22a08a9c36b5adf785373e213cd635a2d3769cb61196bbf5404cce7cd43'], ['medieval_blocks_03', '3852b4a60e0f62d2914c895f884df8d58d8d12d788851d814859dae05b7620cf'], ['roof_tiles_14', '756217e3dfa9ddfd9d880a9f4938abca7fb7dfcf9b7184949894eed33868ae6f'], ['cobblestone_floor_08', 'ec131f7a99a1e7f9df25d4725609c55a6dad1df487630685e9a66ecbf41ec33a'], ['plastered_wall_02', '0a316ffd3f953a902325c06afb5a5863bbf71d13a353f9d85378562adca79603']].map(([n,hash])=>[n+'.jpg','Textures/jpg/1k/'+n+'/'+n+'_diff_1k.jpg',hash])]
// NASA Earth Observatory, Blue Marble (2002). NASA/GSFC/ASU, LROC CGI Moon Kit.
list.push(...[['earth.jpg', 'https://assets.science.nasa.gov/content/dam/science/esd/eo/content-feature/bluemarble/images/land_ocean_ice_cloud_2048.jpg', 'fb67ac030214c1891994c8f976e7f6c9cd5b0f21586aba8567250781a4fe708e'], ['lroc.jpg', 'https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a004700/a004720/lroc_color_2k.jpg', 'f7130a1822681fa7512d7dcfd40db8c10b9ba4f06777910348698260ed7a2170']])
mkdirSync('media',{recursive:true})
for(const [name,src,hash] of list){
 const file='media/'+name,ok=()=>existsSync(file)&&createHash('sha256').update(readFileSync(file)).digest('hex')===hash
 if(!ok())execFileSync('curl',['-fsSL','--max-time','100','--retry','3','-o',file,src.startsWith('https:')?src:'https://dl.polyhaven.org/file/ph-assets/'+src])
 if(!ok())throw Error(name+' checksum mismatch')
}

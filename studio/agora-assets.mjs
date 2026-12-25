// Poly Haven assets CC0, https://polyhaven.com/license. No personal media on the runner.
import {readFileSync,existsSync,mkdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const list=[
 ['grass_path_2.jpg','Textures/jpg/1k/grass_path_2/grass_path_2_diff_1k.jpg','7f30b163739435c11f500f3818c7bb4922bab5f2734cc9ba6dd36817f0c9a8ab'],
 ['grass_path_2_nor.jpg','Textures/jpg/1k/grass_path_2/grass_path_2_nor_gl_1k.jpg','4f6e911619d4c79a6bc340a64eac1e5fcbae8e54ea2674ed1892f6a9a1dfb5fa'],
 ['rock_face_03.jpg','Textures/jpg/1k/rock_face_03/rock_face_03_diff_1k.jpg','ea48e0e47ad42c8bd312476178b1248ec66f0eb19156a26a1c222f2a40caaf2d'],
 ['rock_face_03_nor.jpg','Textures/jpg/1k/rock_face_03/rock_face_03_nor_gl_1k.jpg','c6423169583f31715cf0636954bad524e806848a5f2861fcea6794275f726ff0'],
 ['rocky_terrain_02.jpg','Textures/jpg/1k/rocky_terrain_02/rocky_terrain_02_diff_1k.jpg','d570c10b1d5302f4fde9e0e94f4cbab0d5e112fc3fe2b3b91c38a98bd3ddaf4b'],
 ['rocky_terrain_02_nor.jpg','Textures/jpg/1k/rocky_terrain_02/rocky_terrain_02_nor_gl_1k.jpg','f4f9d9671c660f4e509e96d5da3091887dfd557e1353e313fa2d1dc789499ffd'],
 ['aerial_grass_rock.jpg','Textures/jpg/1k/aerial_grass_rock/aerial_grass_rock_diff_1k.jpg','57b8041bfe0d0f01430e4dbaad45e7ddddf0a9fc97317f90dbc51f7b0d9e1b5d'],
 ['aerial_grass_rock_nor.jpg','Textures/jpg/1k/aerial_grass_rock/aerial_grass_rock_nor_gl_1k.jpg','1aa3e23bff453f152e089b9f83aa36b4901651e019f7e2ca01d5331a9bbbda78'],
 ['sky.hdr','HDRIs/hdr/4k/kloofendal_48d_partly_cloudy_puresky_4k.hdr','3061c00a16ecae748e84fd6c44c04804f539c118bb66325db858bad87b11bf88'],
 ...[['wood_table_worn', '092ab3465a6a24b24d092ea86865f332c3bd239b8eb2fd664b70357082031a3f'], ['rusty_metal', 'b532f22a08a9c36b5adf785373e213cd635a2d3769cb61196bbf5404cce7cd43'], ['medieval_blocks_03', '3852b4a60e0f62d2914c895f884df8d58d8d12d788851d814859dae05b7620cf'], ['roof_tiles_14', '756217e3dfa9ddfd9d880a9f4938abca7fb7dfcf9b7184949894eed33868ae6f'], ['cobblestone_floor_08', 'ec131f7a99a1e7f9df25d4725609c55a6dad1df487630685e9a66ecbf41ec33a'], ['plastered_wall_02', '0a316ffd3f953a902325c06afb5a5863bbf71d13a353f9d85378562adca79603']].map(([n,hash])=>[n+'.jpg','Textures/jpg/1k/'+n+'/'+n+'_diff_1k.jpg',hash])]
mkdirSync('media',{recursive:true})
for(const [name,src,hash] of list){
 const file='media/'+name,ok=()=>existsSync(file)&&createHash('sha256').update(readFileSync(file)).digest('hex')===hash
 if(!ok())execFileSync('curl',['-fsSL','--max-time','100','--retry','3','-o',file,src.startsWith('https:')?src:'https://dl.polyhaven.org/file/ph-assets/'+src])
 if(!ok())throw Error(name+' checksum mismatch')
}

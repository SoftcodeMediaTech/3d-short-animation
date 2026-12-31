// The previous six reels start at frame 456. Only reuse them with the exact
// frame rate and range of the previous Marlin master.
import {bounds,binary,frames,fps} from './config.mjs'
import {execFileSync} from 'node:child_process'
import {copyFileSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
assert.equal(frames,1826);assert.equal(fps,30)
const dest='out/short',src='revised/short'
mkdirSync(dest,{recursive:true})
for(let part=1;part<=2;part++){
 const [start,end]=bounds(part)
 const list=[]
 for(let j=0;j<4;j++){
  const slice=4*(part-1)+j+1
  const range=readFileSync(src+'/'+slice+'.txt','utf8')
  assert.equal(range,(start+57*j)+' '+(start+57*(j+1)))
  list.push('file '+slice+'.mp4','duration 1.900000000')
 }
 const index=src+'/group'+part+'.txt'
 writeFileSync(index,list.join('\n')+'\n')
 execFileSync(binary('ffmpeg'),['-v','error','-xerror','-f','concat','-safe','1','-i',index,'-c:v','copy','-video_track_timescale','30000','-y',dest+'/'+part+'.mp4'],{stdio:'inherit'})
 writeFileSync(dest+'/'+part+'.txt',start+' '+end)
}
for(let i=3;i<=8;i++)for(let ext of ['.txt','.mp4'])copyFileSync('approved/short/'+i+ext,dest+'/'+i+ext)

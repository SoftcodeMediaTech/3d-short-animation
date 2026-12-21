import {execFileSync} from 'node:child_process'
import {binary,bounds,outputFrames as frames,firstFrame,endFrame,towerOnly,descentOnly,shots,fps} from './config.mjs'
import assert from 'node:assert/strict'
const movie='renders/9x16.mp4'
const raw=execFileSync(binary('ffprobe'),['-v','error','-select_streams','v','-show_entries','frame=best_effort_timestamp_time','-of','json',movie])
const stamps=JSON.parse(raw).frames.map(f=>+f.best_effort_timestamp_time)
assert.equal(stamps.length,frames)
assert(stamps.every((pts,i)=>Math.abs(pts-i/30)<.0001),'Discontinuous frame times')
const checks=[]
for(let part=2;part<=8;part++){
 const at=bounds(part)[0]-firstFrame
 for(const offset of [-3,-1,0,2])checks.push('eq(n\\,'+(at+offset)+')')
}
execFileSync(binary('ffmpeg'),['-v','error','-i',movie,'-an','-vf','select='+checks.join('+')+',scale=216:384,tile=4x7','-frames:v','1','-q:v','2','-y','renders/cuts.jpg'],{stdio:'inherit'})
console.log('Validated all frame timestamps and extracted the seven joins')
// The editorial transitions are independent from the eight render jobs.
// Follow the same camera across changes of subject.
const transitions=shots.slice(1).filter(s=>s.at*fps>=firstFrame+8&&s.at*fps<endFrame-9)
const sample=transitions.flatMap(({at})=>{
 const first=Math.ceil(at*fps)-firstFrame
 return [-8,-1,0,1,9].map(delta=>first+delta)
})
assert(sample.every((n,i)=>n>=0&&n<frames&&(!i||n>sample[i-1])))
const select=sample.map(n=>'eq(n\\,'+n+')').join('+')
execFileSync(binary('ffmpeg'),['-v','error','-i',movie,'-an','-vf',
 'select='+select+',scale=180:320,tile=5x'+transitions.length,
 '-frames:v','1','-q:v','2','-y','renders/camera.jpg'],{stdio:'inherit'})
console.log('Camera transitions sampled at frames',sample)

// Trace all three flights independently of the mechanical chunk boundaries.
const legs=descentOnly?[[56.7,57.64],[57.71,58.58],[58.65,59.52],[59.61,61.53]]:towerOnly?[[50.34,51.82],[51.91,52.68],[52.77,53.5],[53.57,54.76]]:[[37.25,40.15],[51.63,53.8],[57.24,58.57],[58.6,60.28]]
const trail=legs.flatMap(([a,b])=>Array.from({length:12},(_,k)=>Math.round((a+(b-a)*k/11)*fps)-firstFrame))
assert(trail.every((n,i)=>n>=0&&n<frames&&(!i||n>trail[i-1])))
execFileSync(binary('ffmpeg'),['-v','error','-i',movie,'-an','-vf',
 'select='+trail.map(n=>'eq(n\\,'+n+')').join('+')+',scale=216:384,tile=6x8',
 '-frames:v','1','-q:v','2','-y','renders/flight.jpg'],{stdio:'inherit'})

// Locate the largest changes in the actual encoded picture for visual review.
const stride=54*96*3
const rgb=execFileSync(binary('ffmpeg'),['-v','error','-i',movie,'-an','-vf','scale=54:96','-pix_fmt','rgb24','-f','rawvideo','-'],{maxBuffer:stride*(frames+1)})
assert.equal(rgb.length,frames*stride)
const scores=[]
for(let frame=1;frame<frames;frame++){
 let sum=0
 for(let j=frame*stride;j<(frame+1)*stride;j++)sum+=Math.abs(rgb[j]-rgb[j-stride])
 scores.push({frame,mean:sum/stride})
}
const peaks=[]
for(const v of scores.sort((a,b)=>b.mean-a.mean)){
 if(v.frame<frames-1&&peaks.every(p=>Math.abs(p.frame-v.frame)>6))peaks.push(v)
 if(peaks.length===10)break
}
peaks.sort((a,b)=>a.frame-b.frame)
console.log('Highest picture changes',peaks)
execFileSync(binary('ffmpeg'),['-v','error','-i',movie,'-an','-vf',
 'select='+peaks.flatMap(({frame:n})=>[n-1,n,n+1]).map(n=>'eq(n\\,'+n+')').join('+')+',scale=180:320,tile=3x'+peaks.length,
 '-frames:v','1','-q:v','2','-y','renders/motion.jpg'],{stdio:'inherit'})

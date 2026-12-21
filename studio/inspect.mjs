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
// Show the moving exit, blend and landing of each shot in sequence.
const transitions=shots.slice(1).filter(s=>s.at*fps>=firstFrame+8&&s.at*fps<endFrame-9)
const sample=transitions.flatMap(({at,blendFrames:n=1})=>{
 const first=Math.ceil(at*fps)-firstFrame
 return [-8,-1,Math.floor(n/2),n,n+8].map(delta=>first+delta)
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

import {backgroundAudit} from './background.mjs'
import {execFileSync} from 'node:child_process'
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {binary,bounds,frames,fps,formats,starts,story,directionFrames} from './config.mjs'
if(process.env.GITHUB_ACTIONS!=='true')throw Error('Review sheets require GitHub Actions')
for(const tag of formats){
 const wide=tag==='wide',name='renders/'+(wide?'16x9':'9x16'),file=name+'.mp4'
 const probe=execFileSync(binary('ffprobe'),['-v','error','-select_streams','v:0','-show_entries','frame=best_effort_timestamp_time','-of','json',file],{maxBuffer:1024*1024+frames*150})
 const times=JSON.parse(probe).frames.map(f=>+f.best_effort_timestamp_time)
 assert.equal(times.length,frames)
 assert(times.every((t,i)=>Math.abs(t-i/fps)<.0001),'Discontinuous frame times')
 const joins=Array.from({length:7},(_,i)=>bounds(i+2)[0])
 const changes=starts.slice(1).map(t=>Math.ceil(t*fps))
 // One decode for all the joined-frame, motion and critical-action sheets.
 const tmp='out/review-'+tag
 mkdirSync(tmp,{recursive:true})
 execFileSync(binary('ffmpeg'),['-v','error','-i',file,'-an','-vf','scale='+(wide?'320:180':'180:320')+':flags=area','-threads','2','-q:v','2','-vsync','0','-start_number','0','-y',tmp+'/%06d.jpg'])
 function sheet(label,rows){
  if(!rows.length)return
  const cols=rows[0].length
  // Short clips and dense action may have shared sample frames. Keep the
  // columns aligned, trimming the whole row if there is no room.
  const unique=[]
  for(const row of rows){
   if(row[0]<0||row.at(-1)>=frames||row[0]<=unique.at(-1))continue
   unique.push(...row)
  }
  for(let i=0;i<unique.length;i+=cols*10){
   const sample=unique.slice(i,i+cols*10)
   const input=Buffer.concat(sample.map(n=>readFileSync(tmp+'/'+String(n).padStart(6,'0')+'.jpg')))
   execFileSync(binary('ffmpeg'),['-v','error','-f','image2pipe','-vcodec','mjpeg','-i','pipe:0','-vf','tile='+cols+'x'+sample.length/cols,'-frames:v','1','-q:v','2','-y',name+'-'+label+'-'+(i/(cols*10)+1)+'.jpg'],{input})
  }
  return unique
 }
 const around=points=>points.map(n=>[-2,-1,0,1,2].map(delta=>n+delta))
 const report={frames,joins,changes,joinSamples:sheet('joins',around(joins)),cameraSamples:sheet('camera',around(changes))}
 const paths=(story.flights??[]).map(({from,to})=>Array.from({length:6},(_,i)=>Math.round((from+(to-from)*i/5)*fps))).filter(row=>new Set(row).size===6)
 report.flights=sheet('flight',paths)
 const bg=report.background=await backgroundAudit(binary('ffmpeg'),file,wide,frames)
 const critical=[...new Set([bg.brightestFrame,bg.mostNeutralFrame,bg.largestChangeAt-1,bg.largestChangeAt,...directionFrames,...(story.reviewTimes??[]).map(t=>Math.round(t*fps))])].sort((a,b)=>a-b)
 report.backgroundSamples=sheet('background',critical.filter(n=>n>=0&&n<frames).map(n=>[n]))
 if(bg.maxBrightNeutralArea>.8)console.warn('::warning::Check white background at frame '+bg.brightestFrame)
 writeFileSync(name+'-review.json',JSON.stringify(report,null,2))
}

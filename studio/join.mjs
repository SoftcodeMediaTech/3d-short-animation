import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {soundtrack} from './soundtrack.mjs'
import * as music from '../music.js'
import {effects,fxGain,hasBed,config,shots,audio,offset,frames,firstFrame,outputFrames,fps,formats,bounds,binary} from './config.mjs'
const ff=binary('ffmpeg'),probe=binary('ffprobe')
const info=file=>JSON.parse(execFileSync(probe,['-v','error','-show_streams','-show_format','-of','json',file]))
const seconds=outputFrames/fps
function video(file,tag,n){
 const meta=info(file),s=meta.streams.find(s=>s.codec_type==='video')
 assert(s&&+s.nb_frames===n&&s.r_frame_rate==='30/1'&&s.avg_frame_rate==='30/1','Frame '+file)
 assert.deepEqual([s.width,s.height],tag==='wide'?[1920,1080]:[1080,1920])
 return meta
}
fs.mkdirSync('renders',{recursive:true})
if(audio){
 const source=info(audio)
 assert(source.streams.some(s=>s.codec_type==='audio')&&+source.format.duration+.035>=offset+frames/fps,'Durasi audio kurang')
}
const scoreEnabled=hasBed
const track=scoreEnabled?soundtrack({ff,seconds:frames/fps,shots,music,effects,fxGain,withMusic:config.music===true,audio,offset}):audio
const start=firstFrame/fps+(scoreEnabled?0:offset)
for(const tag of formats){
 const dir='out/'+tag,rows=[]
 for(let i=1;i<=8;i++){
  const [a,b]=bounds(i)
  assert.equal(fs.readFileSync(dir+'/'+i+'.txt','utf8').trim(),a+' '+b)
  video(dir+'/'+i+'.mp4',tag,b-a)
  rows.push("file '"+i+".mp4'",'duration '+((b-a)/fps).toFixed(9))
 }
 const list=dir+'/concat.txt',file='renders/'+(tag==='wide'?'16x9':'9x16')+'.mp4'
 fs.writeFileSync(list,rows.join('\n')+'\n')
 const inputs=['-f','concat','-safe','1','-i',list]
 if(track)inputs.push('-i',track)
 const stream=track?['-map','1:a:0','-af','atrim=start='+start+':duration='+seconds+',asetpts=PTS-STARTPTS','-c:a','aac','-b:a','192k']:['-an']
 execFileSync(ff,['-v','error','-xerror',...inputs,'-map','0:v:0','-c:v','copy','-video_track_timescale','30000',...stream,'-movflags','+faststart','-y',file],{stdio:'inherit'})
 const result=video(file,tag,outputFrames)
 if(track)assert(Math.abs(+result.streams.find(s=>s.codec_type==='audio').duration-seconds)<.035,'Durasi suara tidak sesuai')
 execFileSync(ff,['-v','error','-xerror','-i',file,'-vf','scale=198:352','-c:v','mjpeg','-c:a','pcm_s16le','-f','null','-'],{stdio:'inherit'})
 console.log(file,outputFrames,seconds,track||'tanpa suara')
}

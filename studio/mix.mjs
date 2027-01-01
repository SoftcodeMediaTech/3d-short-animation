// Assemble a downloaded picture with a local voice file. Never copy the remote audio.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {effects,fxGain,sfxStem,hasBed,frames,fps,shots,binary,offset,config} from './config.mjs'
import * as music from '../music.js'
import {soundtrack} from './soundtrack.mjs'
const [picture,voice=config.audio,out='renders/final.mp4']=process.argv.slice(2)
assert(picture&&voice&&fs.existsSync(picture)&&fs.existsSync(voice),'npm run mix -- picture.mp4 media/voice.wav renders/final.mp4')
assert(!fs.existsSync(out),'Choose a new output path')
const ff=binary('ffmpeg'),probe=binary('ffprobe'),seconds=frames/fps
const streams=file=>JSON.parse(execFileSync(probe,['-v','error','-show_streams','-of','json',file])).streams
const video=streams(picture).find(s=>s.codec_type==='video')
assert(video&&Number(video.nb_frames)===frames&&video.avg_frame_rate==='30/1','Picture timing mismatch')
const mix=hasBed?soundtrack({ff,seconds,shots,music,effects,fxGain,sfxStem,withMusic:config.music===true,audio:voice,offset}):voice
fs.mkdirSync('renders',{recursive:true})
const start=hasBed?0:offset
execFileSync(ff,['-v','error','-n','-xerror','-i',picture,'-i',mix,'-map','0:v:0','-map','1:a:0','-c:v','copy',
 '-af','atrim=start='+start+':duration='+seconds+',asetpts=PTS-STARTPTS','-c:a','aac','-b:a','192k','-movflags','+faststart',out],{stdio:'inherit'})
const final=streams(out)
assert(+final[0].nb_frames===frames&&Math.abs(+final[1].duration-seconds)<.045,'Check A/V length')
console.log(out,frames,seconds)

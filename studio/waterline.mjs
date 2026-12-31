// Replace only the two submerged frames at either surface crossing.
// Keep the existing video and audio timebases and copy the other six chunks.
import {binary,bounds} from './config.mjs'
import {execFileSync} from 'node:child_process'
import {renameSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
for(const [part,frame] of [[1,117],[2,274]]){
 const [a,b]=bounds(part),first=frame-a
 const dir='fixes/check/short/'
 for(let i=frame;i<frame+2;i++)assert(existsSync(dir+String(i).padStart(6,'0')+'.jpg'))
 const file='out/short/'+part+'.mp4'
 const filter='[0:v]split=2[l][r];[l]trim=end_frame='+first+',setpts=PTS-STARTPTS[a];'+
 '[1:v]trim=end_frame=2,scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p,setsar=1,setpts=PTS-STARTPTS[wet];'+
 '[r]trim=start_frame='+(first+2)+',setpts=PTS-STARTPTS[b];[a][wet][b]concat=n=3:v=1:a=0[out]'
 execFileSync(binary('ffmpeg'),['-v','error','-i',file,'-framerate','30','-start_number',String(frame),'-i',dir+'%06d.jpg','-filter_complex',filter,'-map','[out]','-r','30','-c:v','libx264','-threads','3','-preset','veryfast','-crf','12','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','30000','-y',file+'.mp4'],{stdio:'inherit'})
 const count=+execFileSync(binary('ffprobe'),['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',file+'.mp4'])
 assert.equal(count,b-a)
 renameSync(file+'.mp4',file)
}

// Exact phrase boundaries measured via ffmpeg silencedetect on media/voice.mp3 (69.564 s).
// Intra-phrase word splits are proportional to character length for 1-2 word captions.
export const duration=2087/30, accentTimes=[37.92], flashTimes=[]
const lines=`0.00 In|1954,|British|engineers|sank an|entire jet|fuselage|inside a|giant|water tank.
6.06 _
6.42 They|weren't|throwing|it away.
7.70 _
8.05 It was|the de|Havilland|Comet,|the world's|first|commercial|jetliner.
11.63 _
11.96 Earlier|that year,|two Comets|broke|apart|mid-flight,|with zero|warning.
16.15 _
16.61 The cause|seemed|invisible.
18.16 _
18.54 Factory|tests had|shown the|hull could|survive|sixteen|thousand|pressure|cycles.
22.75 _
23.13 Inside|that tank,|they|pumped|water in|and out|to mimic|flight|pressure,|without|an air|blast|destroying|the|evidence.
28.99 _
29.25 Hundreds|of cycles|passed.
30.75 _
30.99 The metal|stayed|spotless.
32.56 _
32.81 Over a|thousand|more.|Still|intact.
35.10 _
35.34 Then,|past three|thousand|total|cycles,
37.70 _
37.91 the|aluminum|wall ripped|wide open!
39.94 _
40.55 Once they|drained|the tank,|the culprit|was|obvious.
43.23 _
43.51 Both the|tank tear|and the|seabed|wreckage|began at|sharp|corners of|square|cutouts|and|windows.
48.70 _
49.03 At high|altitude,|cabin air|inflates|a jet|like a|balloon.
52.20 _
52.51 Tension|in the|metal skin|must flow|around|every|opening.
55.47 _
55.80 At a|sharp|corner,|stress|piles up|until the|metal|fatigues|and cracks.
59.90 _
60.22 Since that|water tank|test,|airplane|windows|are never|square.
63.72 _
64.01 Every|corner is|rounded|into an|oval, so|stress|flows|smoothly,
67.63 _
67.86 never|trapped at|one point.`.split('\n').map(l=>[+l.split(' ')[0],l.slice(l.indexOf(' ')+1).split('|')])

export const captions=lines.flatMap(([at,parts],i)=>{
 const end=lines[i+1]?.[0]??duration
 const d=end-at
 const w=parts.map(p=>Math.max(4,p.length))
 const sum=w.reduce((a,b)=>a+b,0)
 let s=0
 return parts.map((p,j)=>{
  const a=at+d*s/sum
  s+=w[j]
  return [a,p==='_'?'':p]
 })
})

export const captionY=(t,wide)=>wide?865:t>11.8&&t<16.2?1480:t>49.0&&t<60.0?1520:t>60.0?1490:1470

// Episode-specific stereo procedural SFX (48 kHz synthesized by studio/sfx.mjs).
export const sfx=[
 // 0–6s: gantry lowering jet fuselage into giant water tank
 {at:.45,type:'clack',pan:-.3,level:.55,pitch:.82},
 {at:1.4,type:'rumble',duration:2.6,pan:-.2,to:.1,level:.42,pitch:.75},
 {at:3.55,type:'splash',duration:.9,pan:0,level:.85,pitch:.82},
 {at:4.2,type:'bubbles',duration:1.8,pan:-.1,to:.2,level:.55,pitch:.9},
 // 8–16s: high-altitude Comet flight and extreme twin mid-air explosions
 {at:8.1,type:'whoosh',duration:1.4,pan:-.6,to:.4,level:.52,pitch:.72},
 {at:11.8,type:'rumble',duration:2.4,pan:-.3,to:.3,level:.48,pitch:.95},
 {at:14.10,type:'clang',pan:-.15,level:1.18,pitch:.82},
 {at:14.14,type:'thump',pan:-.15,level:1.15,pitch:.58},
 {at:14.20,type:'vent',duration:1.5,pan:-.15,to:.25,level:.92,pitch:1.12},
 {at:14.72,type:'clang',pan:.35,level:1.05,pitch:.95},
 {at:14.76,type:'thump',pan:.35,level:1.02,pitch:.64},
 {at:14.82,type:'rumble',duration:1.7,pan:.25,to:.5,level:.82,pitch:.72},
 // 18.5–22.7s: factory blueprint & 16,000-cycle dial
 {at:18.65,type:'clack',pan:-.2,level:.48,pitch:1.15},
 {at:20.1,type:'tick',pan:-.15,level:.45,pitch:1.35},
 {at:20.6,type:'tick',pan:-.15,level:.42,pitch:1.42},
 // 23.1–37.6s: tank pumping water in and out, rising pressure cycles
 {at:23.5,type:'pump',duration:2.2,pan:-.35,to:-.1,level:.65,pitch:.88},
 {at:25.1,type:'bubbles',duration:2.1,pan:0,level:.58,pitch:.92},
 {at:27.0,type:'pump',duration:2.2,pan:-.35,to:-.1,level:.68,pitch:.95},
 {at:29.3,type:'tick',pan:-.2,level:.46,pitch:1.18},
 {at:30.2,type:'pump',duration:2.1,pan:-.3,to:0,level:.62,pitch:1.04},
 {at:32.9,type:'pump',duration:2.2,pan:-.2,to:.1,level:.74,pitch:1.15},
 {at:33.5,type:'bubbles',duration:2.2,pan:.05,level:.55,pitch:1.1},
 {at:35.5,type:'scrape',duration:1.8,pan:0,level:.72,pitch:1.25},
 // 37.9s: aluminum wall rips wide open!
 {at:37.90,type:'clang',pan:.1,level:1.15,pitch:.85},
 {at:37.96,type:'scrape',duration:1.1,pan:.1,to:.35,level:.95,pitch:1.45},
 {at:38.02,type:'thump',pan:0,level:.95,pitch:.72},
 {at:38.22,type:'splash',duration:1.1,pan:.15,level:.82,pitch:.95},
 // 40.5–43.2s: tank draining to expose the culprit
 {at:40.6,type:'vent',duration:2.1,pan:-.2,to:.2,level:.68,pitch:.68},
 {at:41.1,type:'surf',duration:1.8,pan:.1,level:.52,pitch:.82},
 {at:44.0,type:'clack',pan:.25,level:.42,pitch:.95},
 // 49.0–52.2s: cabin balloon analogy
 {at:49.4,type:'puff',duration:.55,pan:-.2,level:.65,pitch:.92},
 {at:50.6,type:'puff',duration:.6,pan:-.15,level:.72,pitch:1.08},
 // 52.5–59.8s: square vs oval sheet tension comparison
 {at:53.4,type:'scrape',duration:1.6,pan:-.2,level:.48,pitch:.78},
 {at:55.9,type:'scrape',duration:1.7,pan:-.3,level:.68,pitch:1.32},
 {at:57.65,type:'clack',pan:-.35,level:.92,pitch:1.15},
 {at:57.78,type:'thump',pan:-.3,level:.65,pitch:.85},
 // 60.2–69.5s: modern oval window reveal
 {at:60.4,type:'whoosh',duration:.9,pan:-.4,to:.3,level:.48,pitch:.85},
 {at:63.2,type:'tick',pan:.1,level:.42,pitch:1.28},
 {at:65.6,type:'tick',pan:.15,level:.4,pitch:1.45}
]

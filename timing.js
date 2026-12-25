// Exact phrase boundaries measured via ffmpeg silencedetect on 1.25x media/voice.mp3 (55.667 s).
// Intra-phrase word splits are proportional to character length for 1-2 word captions.
export const duration=1670/30, accentTimes=[30.32], flashTimes=[]
const lines=`0.00 In|1954,|British|engineers|sank an|entire jet|fuselage|inside a|giant|water tank.
4.84 _
5.13 They|weren't|throwing|it away.
6.16 _
6.43 It was|the de|Havilland|Comet,|the world's|first|commercial|jetliner.
9.32 _
9.56 Earlier|that year,|two Comets|broke|apart|mid-flight,|with zero|warning.
12.92 _
13.28 The cause|seemed|invisible.
14.53 _
14.83 Factory|tests had|shown the|hull could|survive|sixteen|thousand|pressure|cycles.
18.20 _
18.50 Inside|that tank,|they|pumped|water in|and out|to mimic|flight|pressure,|without|an air|blast|destroying|the|evidence.
23.20 _
23.40 Hundreds|of cycles|passed.
24.60 _
24.79 The metal|stayed|spotless.
26.05 _
26.25 Over a|thousand|more.|Still|intact.
28.09 _
28.26 Then,|past three|thousand|total|cycles,
30.15 _
30.32 the|aluminum|wall ripped|wide open!
31.96 _
32.44 Once they|drained|the tank,|the culprit|was|obvious.
34.58 _
34.80 Both the|tank tear|and the|seabed|wreckage|began at|sharp|corners of|square|cutouts|and|windows.
38.96 _
39.21 At high|altitude,|cabin air|inflates|a jet|like a|balloon.
41.75 _
42.00 Tension|in the|metal skin|must flow|around|every|opening.
44.37 _
44.63 At a|sharp|corner,|stress|piles up|until the|metal|fatigues|and cracks.
47.91 _
48.18 Since that|water tank|test,|airplane|windows|are never|square.
50.98 _
51.20 Every|corner is|rounded|into an|oval, so|stress|flows|smoothly,
54.11 _
54.29 never|trapped at|one point.`.split('\n').map(l=>[+l.split(' ')[0],l.slice(l.indexOf(' ')+1).split('|')])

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

export const captionY=(t,wide)=>wide?865:t>9.4&&t<13.0?1480:t>39.2&&t<48.0?1520:t>48.0?1490:1470

// Episode-specific stereo procedural SFX (48 kHz synthesized by studio/sfx.mjs, synced to 1.25x VO).
export const sfx=[
 // 0–4.8s: gantry lowering jet fuselage into giant water tank
 {at:.36,type:'clack',pan:-.3,level:.55,pitch:.82},
 {at:1.10,type:'rumble',duration:2.1,pan:-.2,to:.1,level:.42,pitch:.75},
 {at:2.84,type:'splash',duration:.75,pan:0,level:.85,pitch:.82},
 {at:3.36,type:'bubbles',duration:1.4,pan:-.1,to:.2,level:.55,pitch:.9},
 // 6.4–12.9s: high-altitude Comet flight and extreme twin mid-air explosions
 {at:6.48,type:'whoosh',duration:1.1,pan:-.6,to:.4,level:.52,pitch:.72},
 {at:9.44,type:'rumble',duration:1.9,pan:-.3,to:.3,level:.48,pitch:.95},
 {at:11.28,type:'clang',pan:-.15,level:1.18,pitch:.82},
 {at:11.32,type:'thump',pan:-.15,level:1.15,pitch:.58},
 {at:11.36,type:'vent',duration:1.2,pan:-.15,to:.25,level:.92,pitch:1.12},
 {at:11.78,type:'clang',pan:.35,level:1.05,pitch:.95},
 {at:11.82,type:'thump',pan:.35,level:1.02,pitch:.64},
 {at:11.86,type:'rumble',duration:1.35,pan:.25,to:.5,level:.82,pitch:.72},
 // 14.8–18.2s: factory blueprint & 16,000-cycle dial
 {at:14.92,type:'clack',pan:-.2,level:.48,pitch:1.15},
 {at:16.08,type:'tick',pan:-.15,level:.45,pitch:1.35},
 {at:16.48,type:'tick',pan:-.15,level:.42,pitch:1.42},
 // 18.5–30.1s: tank pumping water in and out, rising pressure cycles
 {at:18.80,type:'pump',duration:1.75,pan:-.35,to:-.1,level:.65,pitch:.88},
 {at:20.08,type:'bubbles',duration:1.65,pan:0,level:.58,pitch:.92},
 {at:21.60,type:'pump',duration:1.75,pan:-.35,to:-.1,level:.68,pitch:.95},
 {at:23.44,type:'tick',pan:-.2,level:.46,pitch:1.18},
 {at:24.16,type:'pump',duration:1.65,pan:-.3,to:0,level:.62,pitch:1.04},
 {at:26.32,type:'pump',duration:1.75,pan:-.2,to:.1,level:.74,pitch:1.15},
 {at:26.80,type:'bubbles',duration:1.75,pan:.05,level:.55,pitch:1.1},
 {at:28.40,type:'scrape',duration:1.45,pan:0,level:.72,pitch:1.25},
 // 30.32s: aluminum wall rips wide open!
 {at:30.30,type:'clang',pan:.1,level:1.15,pitch:.85},
 {at:30.36,type:'scrape',duration:.9,pan:.1,to:.35,level:.95,pitch:1.45},
 {at:30.42,type:'thump',pan:0,level:.95,pitch:.72},
 {at:30.58,type:'splash',duration:.9,pan:.15,level:.82,pitch:.95},
 // 32.4–34.6s: tank draining to expose the culprit
 {at:32.48,type:'vent',duration:1.68,pan:-.2,to:.2,level:.68,pitch:.68},
 {at:32.88,type:'surf',duration:1.45,pan:.1,level:.52,pitch:.82},
 {at:35.20,type:'clack',pan:.25,level:.42,pitch:.95},
 // 39.2–41.7s: cabin balloon analogy
 {at:39.52,type:'puff',duration:.44,pan:-.2,level:.65,pitch:.92},
 {at:40.48,type:'puff',duration:.48,pan:-.15,level:.72,pitch:1.08},
 // 42.0–47.9s: square vs oval sheet tension comparison
 {at:42.72,type:'scrape',duration:1.3,pan:-.2,level:.48,pitch:.78},
 {at:44.72,type:'scrape',duration:1.36,pan:-.3,level:.68,pitch:1.32},
 {at:46.12,type:'clack',pan:-.35,level:.92,pitch:1.15},
 {at:46.22,type:'thump',pan:-.3,level:.65,pitch:.85},
 // 48.2–55.66s: modern oval window reveal
 {at:48.32,type:'whoosh',duration:.72,pan:-.4,to:.3,level:.48,pitch:.85},
 {at:50.56,type:'tick',pan:.1,level:.42,pitch:1.28},
 {at:52.48,type:'tick',pan:.15,level:.4,pitch:1.45}
]

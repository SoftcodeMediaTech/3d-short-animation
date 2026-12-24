// Phrase starts measured against the chosen recording, intra-phrase cues by ear.
export const duration=2008/30, accentTimes=[37.75],flashTimes=[]
const lines=`0 The second|his teacher|went home,
1.96 this apprentice|took apart|a computer|and moved|one gear|a single|millimeter.
6.55 _
6.89 Picture|ancient Greece,|two thousand|years ago.
9.66 He was|helping his|teacher build|the Antikythera|mechanism.
12.77 Turn a|crank to|any date,
14.28 and a|pointer shows|where the|Moon would|be among|the stars.
17.38 But even|with the|crank turning|steadily,
19.57 the pointer|kept speeding|up and|slowing down.
22.34 Inside,
23.08 he found|two stacked|gears.
25.07 Their centers|were one|millimeter off.
27.57 He lined|them up.
28.63 Now the|pointer moved|exactly the|same distance|each day.
32.21 That night,
32.93 he checked|it against|the Moon.
34.58 Perfect.
35.36 _
35.81 Three nights|later,
36.97 the Moon|had pulled|ahead.
38.59 A week|later,
39.56 the gap|was even|wider.
41.51 Turns out,
42.25 the Moon|speeds up|as it|gets closer|to Earth
44.44 and slows|down as|it moves|away.
46.69 Inside,
47.44 a pin|on the|bottom gear|drove the|top one.
50.10 With their|centers offset,
51.55 the pin|slid back|and forth|in a|slot.
53.97 Closer to|the center,
55.18 it spun|the top|gear faster.
57.16 Farther out,
58.10 slower.
59.01 That night,
59.75 he took|the computer|apart again.
61.73 And very,|very|carefully,
63.85 he put|that gear|back…
65.35 one|millimeter|off.
66.82 _`.split('\n').map(l=>[+l.split(' ')[0],l.slice(l.indexOf(' ')+1).split('|')])
export const captions=lines.flatMap(([at,parts],i)=>{let d=(lines[i+1]?.[0]??duration)-at,w=parts.map(p=>Math.max(5,p.length)),sum=w.reduce((a,b)=>a+b),s=0;return parts.map((p,j)=>{const a=at+d*s/sum;s+=w[j];return [a,p==='_'?'':p]})})
export const captionY=t=>t>41.5&&t<46?1550:t>32&&t<41.5?1390:1460

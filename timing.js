// VO Alex Wright ×1.20. Audio remains off the public runner.
export const duration=1826/30,accentTimes=[.47,15.09,21.22,25.17,28.63,35.58,52.9,59.9],flashTimes=[]
export const captionY=t=>t>=57.1&&t<59.74?1530:t>=41&&t<46.8?1510:1384
export const captions=`0 His ship
.39 was on
.69 FIRE,
1.14 and this
1.47 diver
1.85 was crawling
2.39 AWAY
2.85 from the
3.13 exit!
3.53
3.8 You see,
4.27 for three
4.65 weeks,
5 he'd been
5.25 fixing a
5.6 pipeline
6.11 a hundred
6.5 meters
6.97 underwater.
7.76 And every
8.12 evening,
8.49 a diving
8.93 bell
9.19 hauled him
9.6 back on
9.96 deck,
10.28 where he'd
10.62 crawl
10.98 straight into
11.56 a steel
12.04 chamber.
12.94 He ate
13.37 in there.
13.85 Slept
14.25 in there.
14.72 Even
15 SHOWERED
15.46 in there!
15.94 The cook
16.27 had to
16.52 deliver
16.96 every
17.26 single meal
17.94 through a
18.17 tiny
18.5 airlock.
19.1
19.32 And one
19.61 night,
20.05 he'd had
20.43 enough.
20.9
21.12 What's next?
21.91 If this
22.18 ship starts
22.55 sinking,
22.95 you want
23.17 me to
23.38 bring the
23.65 lifeboat
24.02 to your
24.3 room?
24.69
24.94 The diver
25.38 nodded.
25.83
26.1 Two days
26.52 later,
26.99 the engine
27.34 room
27.58 caught
27.91 fire.
28.43 Alarms
28.89 blared.
29.43 Smoke
29.85 filled the
30.16 corridors.
30.9 Everyone
31.38 scrambled
31.84 for the
32.17 lifeboats.
33.06 But when
33.38 the cook
33.7 looked through
34.08 the little
34.36 round window,
35.22 the diver
35.65 was
35.96 GONE.
36.46
36.65 See,
37.07 inside that
37.55 chamber,
38.03 the pressure
38.54 was still
38.97 equivalent
39.46 to a
39.67 hundred
39.99 meters
40.33 underwater.
41.02 Release it
41.54 too quickly,
42.1 and the
42.31 helium
42.72 dissolved in
43.21 his body
43.65 could form
44.25 THOUSANDS
44.79 of tiny
45.14 bubbles,
45.63 blocking his
46.12 blood flow.
46.8 He needed
47.21 DAYS
47.74 to decompress.
48.72 The ship
49.28 had
49.58 MINUTES.
50.27 Then suddenly,
51.05 a bright
51.38 orange
51.79 lifeboat
52.21 splashed into
52.78 the ocean.
53.41 And there
53.8 was the
54.11 diver,
54.6 waving at
55.1 the cook.
55.75 Turns out,
56.32 his pressurized
57.06 lifeboat
57.49 had been
57.78 attached
58.18 directly to
58.65 his bedroom,
59.33 the
59.62 ENTIRE
60.29 time.
60.74`.split('\n').map(s=>{const [n,...w]=s.split(' ');return [+n,w.join(' ')]})

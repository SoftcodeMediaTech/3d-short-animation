# The First Bend

A single moving perspective camera follows the engineer, the mayor and a school crossing. 1080 × 1920, 30 fps, 1,921 frames. The English subtitles are burned into the picture. Captions are also exported as SRT.

## Render

Run **Review frames** on the episode branch for the planned samples. Run **Rickclips Studio** on the same branch for the eight parallel picture jobs followed by assembly. The video in that artifact includes Foley. Narration is kept outside this repository and is mixed privately after downloading the master.

## Scene files

- `timing.js` contains subtitle onsets in seconds.
- `route.js` defines the continuous camera path, the braking curve, and movement of the bus, the basketball and the child.
- `village.js` and `outside.js` build the town on the same road spline used by both vehicles.
- `props.js` contains the vehicles, hinged map, ruler, pencil and counter.
- `story.js` directs the performers and the scene-specific spatial and framing tests.
- `sounds/crossing.flac` contains original procedural effects. No music or speech is in this stem.

The studio downloads the CC0 Kloofendal partly cloudy pure sky HDRI, Leafy Grass, Asphalt 02 and Wood Table Worn from Poly Haven at render time. File integrity is checked by `studio/park-assets.mjs`.

# The First Bend · Valley revision

A single moving perspective camera follows the engineer, the mayor and a school crossing. 1080 × 1920, 30 fps, 1,921 frames. The English subtitles are burned into the picture. Captions are also exported as SRT.

## Render

Run **Review frames** on the episode branch for the planned samples. Run **Rickclips Studio** on the same branch for the eight parallel picture jobs followed by assembly. The video in that artifact includes Foley. Narration is kept outside this repository and is mixed privately after downloading the master.

## Scene files

- `timing.js` contains subtitle onsets in seconds.
- `route.js` defines the continuous camera path, the braking curve, and movement of the bus, the basketball and the child.
- `village.js` and `outside.js` build the town on the same road spline used by both vehicles.
- `survey.js` animates the survey crew, pegging, dust and alignment. The municipal office scene bridges the time jump from the survey to the paved road.
- `farm.js` and `plant.js` stage the work site with a tandem drum roller, tracked asphalt paver and survey instrument.
- `district.js` and `town.js` build the school, produce hall, town clerk's counter and courtyard.
- `hall.js` contains the separate civic office. The camera follows the wrist in the survey sequence, then travels alone into the hall. The engineer is already at the desk when the doors open.
- `square.js` connects marked staff parking and a footpath to the through street. The school road branches off across from the office.
- `vehicles.js` models the sedan and school coach. `props.js` animates the car doors and contains the hinged map, ruler, pencil and counter.
- `story.js` directs the performers and the scene-specific spatial and framing tests.
- `sounds/crossing.flac` combines timed procedural Foley with synthesized wood impacts, crowd ambience, cartoon cues and vehicle recordings generated with Sound. This stem excludes narration and music.

The studio downloads the CC0 Kloofendal partly cloudy pure sky HDRI, Leafy Grass, Asphalt 02 and Wood Table Worn from Poly Haven at render time. File integrity is checked by `studio/park-assets.mjs`.

Contact tests cover selected collision risks, including the lens, cab roof, vehicle footprints, bollards and hand targets. They do not certify every mesh. The eight workers use absolute frame time, including during the transition from grass to asphalt while the camera faces the town hall.

An elevated tracking shot surveys the unpaved route across the valley. The engineer sketches on a relief model. The paving team follows the same spline, with an accelerated construction sequence.

The civic entrance, school and market occupy separate blocks along the route. The final camera move starts on the two faces, passes through an open window and follows the ruler and pencil from between the front seats. The chart stays low on the dash. Frame checks cover both hand targets and visibility of the active tool.

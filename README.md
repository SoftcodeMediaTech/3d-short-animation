# COMET · The Roller Coaster

An original 60.73-second illustrated short for a vertical screen. In a seaside park a ride engineer and a park owner try to fix a circular loop. A passing shuttle bus shows how much even a slow turn can push you sideways. The final rider discovers where the extra push comes from.

The characters and incidents are fictional. The shape change and slow motion illustrate the difference in curvature. This film does not provide ride design specifications.

## Project

- `story.js` and `timing.js` contain a single perspective camera path, the 14 story beats, English captions and Foley timings.
- `park.js`, `rails.js`, `station.js`, `passengers.js` and `thought.js` contain the park, track, ride controls, shuttle, riders and imagined elephant.
- `music.js` arranges the score. The sample credits are in [studio/samples/CREDITS.md](studio/samples/CREDITS.md).
- `npm test` checks motion, timing and sampled clearances without generating pictures. English subtitles are written to `renders/captions.srt`.
- Review frames and Rickclips Studio use GitHub Actions. The production workflow splits 1,822 frames into eight parts and checks presentation timestamps after assembly. The intended output is 1080 × 1920 at 30 fps.
- The spoken track and finished audio remain local. After a picture is available the mix command is `npm run mix -- renders/picture/9x16.mp4 media/voice.wav renders/Roller-Coaster.mp4`.

## Environment revision

The scenery uses CC0 assets from Poly Haven. The runner retrieves and verifies the [outdoor sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), [grass](https://polyhaven.com/a/leafy_grass), [asphalt](https://polyhaven.com/a/asphalt_02) and [weathered wood](https://polyhaven.com/a/wood_table_worn) from their source. No audio recordings are part of the remote build.

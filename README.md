# Tess & Max · The Wheel Race

An original animated toy-shop experiment with a timed English narration track. The picture runs for 1,923 frames at 30 fps, 1920 × 1080. The two wheels share an outer radius and differ in the radial position of the six brass weights.

## GitHub Actions

- **Review frames** samples the staging and camera moves on the main branch.
- **Rickclips Studio** runs via manual dispatch or a push to a render branch. Eight runners evaluate absolute frame ranges independently. The assembly job validates each count, concatenates the picture without re-encoding it and checks every presentation timestamp. The review sheet in the artifact shows four frames around each join.
- The artifact includes the picture, instrumental score, sound effects and subtitle timing. The source narration stays off this public repository. The voice master is separate.

## Scene files

The camera moves and character acting live in `story.js`. Props, surfaces and the inclined lanes are in `shop.js`. English phrase cues and synchronized effects are in `timing.js`. Music is arranged in `music.js`. Orchestral samples are credited in [CREDITS](studio/samples/CREDITS.md).

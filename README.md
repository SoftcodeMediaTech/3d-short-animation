# Tess & Max · The Wheel Race

A vertical animated short about two inventors, a toy-shop contract and a surprising race. This edition runs for 1,923 frames at 30 fps, 1080 × 1920. The earlier landscape edition remains on the render/tess-race branch.

## Production

Run **Rickclips Studio** in GitHub Actions via manual dispatch or push a render branch. Each of eight workers renders an independent frame interval. The assembly job checks every frame timestamp and extracts views around the seven joins. **Review frames** is available for sampling without exporting the entire short. Browser rendering is restricted to Actions.

The public artifact contains the picture with music and sound effects, stems and English caption timings. Original narration stays on the editing machine and is added by copying the picture stream unchanged.

## Direction

- Camera paths and match transitions are in `lenses.js`. Acting and hand contact use absolute performance time in `acting.js`.
- `story.js` handles stage changes, the spin test, the race and the transition to the playground.
- At 5 seconds the toy loses a tyre. A trolley of racing kits shows what is at stake. At 53.47–58.79 seconds, `playground.js` compares two roundabouts with riders near the hub or near the rim. Both begin at the same speed, brake together and pause before restarting. The timing illustrates the effect of mass distribution.
- Shop props are in `shop.js`. The product display and outdoor race are in `fair.js`.
- English phrases and synchronized effects are in `timing.js`. Music is arranged in `music.js`. See the [sample credits](studio/samples/CREDITS.md).

## Clearance checks

Run `npm run contacts` for a numerical check without drawing frames. It evaluates each frame and both views of every transition. The job fails on negative clearance beyond the numerical tolerance. See `renders/contacts.json` in the Actions artifact for the tested pairs and any flagged frames.

The tests use sampled limbs and simplified solids for props. The ramp, lifting gate, pads, carton lid, roundabouts and finish ribbon have additional checks in `audit.js` and `playground.js`. Review frames around each contact to check visibility, hand placement and perspective.

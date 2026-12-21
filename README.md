# Tess & Max · The Wheel Race

A vertical animated short about two inventors, a toy-shop contract and a surprising race. This edition runs for 1,923 frames at 30 fps, 1080 × 1920. The earlier landscape edition remains on the render/tess-race branch.

## Production

Run **Rickclips Studio** in GitHub Actions via manual dispatch or push a render branch. Each of eight workers renders an independent frame interval. The assembly job checks every frame timestamp and extracts views around the seven joins. Branches under `excerpt/` render only 33.50–64.10 seconds, keeping original frame numbers for animation. The camera review sheet samples changes of focus in the selected interval. The flight sheet follows all three camera trips. **Review frames** is available for sampling without exporting the entire short. Browser rendering is restricted to Actions.

The public artifact contains the picture with music and sound effects, stems and English caption timings. Original narration stays on the editing machine and is added by copying the picture stream unchanged.

## Direction

- Camera paths and subject changes are in `lenses.js`. Acting and hand contact use absolute performance time in `acting.js`.
- `story.js` handles stage changes, the spin test, the race and the transition to the office.
- The shopkeeper drops a tyre from his model and calls in a porter. His trolley leads us across the counter to Max. During the race, Max reaches up as the camera rises from the red stripe through an open office window. At 53.07–58.88 seconds, `office.js` compares two office chairs. The blue clerk pulls two briefcases close while the red clerk extends the same load. Both begin at the same speed, brake together and pause before restarting. The timing illustrates the effect of mass distribution.
- Shop props are in `shop.js`. The product display and outdoor race are in `fair.js`.
- English phrases and synchronized effects are in `timing.js`. Music is arranged in `music.js`. See the [sample credits](studio/samples/CREDITS.md).

The camera follows one continuous path across eleven sections. Each displayed frame comes from a single perspective camera. The shopkeeper looks to the right, the camera passes the shop doorway and the fairground arch, then descends to the ramp. The red stripe leads up past Max and over a promenade toward a 19-storey tower. The camera enters the office on the thirteenth floor, orbits the clerks, exits through the same window and catches up with the blue wheel. The characters at the store are restaged at the track while off camera.

## Clearance checks

The rail in `flights.js` uses `studio/travel.js` for independent camera and target paths. The preflight in `studio/check.mjs` measures lens clearance across both openings in all three passages and records it in `renders/window.json`.

`studio/flight-check.mjs` tests the camera path against visible geometry and records the maximum position and rotation changes per frame.

Run `npm run contacts` for a numerical check without drawing frames. It evaluates each frame and both views of every transition. The job fails on negative clearance beyond the numerical tolerance. See `renders/contacts.json` in the Actions artifact for the tested pairs and any flagged frames.

The tests use sampled limbs and simplified solids for props. The ramp, lifting gate, pads, carton lid, chairs, bags and finish ribbon have additional checks in `audit.js` and `office.js`. Review frames around each contact to check visibility, hand placement and perspective.

The full-frame audit records camera translation, angle and effective field of view in `renders/continuity.json`. The assembly job also samples the largest changes between adjacent frames of the encoded video in `renders/motion.jpg`.

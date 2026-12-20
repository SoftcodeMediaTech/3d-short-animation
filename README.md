# Tess & Max · The Wheel Race

A vertical animated short about two inventors, a toy-shop contract and a surprising race. This edition runs for 1,923 frames at 30 fps, 1080 × 1920. The earlier landscape edition remains on the render/tess-race branch.

## Production

Run **Rickclips Studio** in GitHub Actions via manual dispatch or push a render branch. Each of eight workers renders an independent frame interval. The assembly job checks every frame timestamp and extracts views around the seven joins. **Review frames** is available for sampling without exporting the entire short. Browser rendering is restricted to Actions.

The public artifact contains the picture with music and sound effects, stems and English caption timings. Original narration stays on the editing machine and is added by copying the picture stream unchanged.

## Direction

- Camera paths and match transitions are in `lenses.js`. Acting and hand contact use absolute performance time in `acting.js`.
- `story.js` handles stage changes, the spin test, the race and a short recall of the braking test.
- Shop props are in `shop.js`. The product display and outdoor race are in `fair.js`.
- English phrases and synchronized effects are in `timing.js`. Music is arranged in `music.js`. See the [sample credits](studio/samples/CREDITS.md).

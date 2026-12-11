# h1 — windswept

## Status

Raw third attempt saved unchanged as `out/h1.png`. This is the closest design attempt, **not a fully compliant production sprite**. No resizing, cleanup, compositing, recoloring or palette snapping was performed. The source and copied file have identical SHA-256: `ef6a4cdfeff1bf7f4c6f87e13065c31950e8c309ecf22453ab7f74e690134218`.

## What works

- Canvas is exactly 1536 × 1024.
- View order is front, right-facing side, back; broad placement and body scale visually follow the guide.
- Front hair sweeps toward the viewer's right, with a long fringe, crown/nape locks and broad highlight bands. Rear view has no facial features.

## Honest weaknesses

- The background is visibly magenta but is NOT flat exact #FF00FF. All 537,600 pixels in the empty top 350 rows differ from that requested value. The most frequent output color is #FC03FA.
- Exact four-grey hair palette is not respected. The whole image contains 63,511 RGB colors, including texture and intermediate shades; this is unsuitable for exact layer recoloring as delivered.
- Edges look pixelated at normal viewing size, but have softness and smaller irregular details. New art does not consistently follow the guide's uniform 10 × 10 blocks.
- Bodies were regenerated rather than preserved pixel-for-pixel: 540,621 pixels differ from the guide in the full-width region at y >= 672 (this count includes background). Body shading visibly changed, and exact silhouette/position preservation cannot be claimed.
- Hair is quite large and curled, reading somewhat fuller/longer than a short tousled cut. Front and side lock arrangements are similar but not a rigorously consistent rotation of one haircut.
- The smile is broader than a restrained half-smile; green eyes and facial detail are more prominent than the requested small dark eyes.
- Outline thickness and exact skin, eye, lip and outline colors are not reliably compliant.

## Attempts

1. `out/rejected/h1-attempt-1.png`: retained unchanged; textured, softened and off-grid rendering.
2. `out/rejected/h1-attempt-2.png`: retained unchanged; texture/grid/palette failures persisted and dominant front sweep pointed left.
3. `out/h1.png`: selected for improved sweep direction; technical failures remain as listed above.

Only h1 files were written. No files inside repo/ or other designs were edited.

## Final prompt and method

Built-in image tool, editing head-guide.png with style-ref-r26.png supplied as style-only reference.

```text
Edit head-guide.png, the FIRST image. The SECOND image style-ref-r26.png is ONLY an artistic technique reference for chunky locks and highlight bands; do not copy any hairstyle, character, face, composition or texture from it.

Make h1 "windswept": original young adult, short tousled grey hair flowing unmistakably toward SCREEN RIGHT in the LEFT FRONT portrait. Main fringe starts at screen-left temple and falls across the screen-right brow; tapered tips fly to screen right. A few flying crown and nape locks. Big hair silhouette at least 1.4x the original head width. Same haircut rotated into the middle right-facing side profile and the right rear portrait; the rear sweep is screen-left. Calm confident small asymmetrical half-smile, thick brows, small eyes, nose hint. Front two eyes; profile one eye; rear no face.

ABSOLUTE LOCK: output 1536x1024. Preserve mannequin placement, head size and bodies. Original front head at x188..388 y462..652; middle right-facing head x678..878 y462..652; rear head x1148..1348 y462..652. Keep these head locations. Hair grows around these original heads. Leave ALL pixels below y=672 EXACTLY as in head-guide.png. Preserve all body shapes and original body shading below chins. Do not shift, resize or redraw bodies. Keep the empty top half and the original bottom line at y832. Solid exact #FF00FF backdrop, no texture.

Output true coarse pixel art: every mark a hard square 10x10 image pixel block on the existing guide grid x=8 mod10 and y=2 mod10. Uniform single color inside each block. Minimal facial details at this coarse scale, not smaller pixels. Hair has exactly FOUR flat fill colors: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Dark 10px-wide outlines #24161f. Skin only original guide colors. Brows/lashes #24161f, iris #20c040, whites #ffffff, lips #a04848. No accessory. No other colors, no antialiasing, no noise, no gradients, no soft edge, no lighting texture, no dithering. No clothes, text, props or ground. Strict edit of first image, not a reconstruction of its arrangement.
```


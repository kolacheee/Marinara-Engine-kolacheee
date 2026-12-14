# fb — Attempt 1 notes

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as style-only reference. Only design fb was requested. The exact submitted prompt is in `PROMPTS-fb.md` under `Attempt 1`.

`fb.png` is the unmodified raw result, copied byte for byte from the tool output. No resizing, palette snapping, cleanup, or other image processing was applied. Canvas size is 1536×1024. The user's one-attempt limit overrides the brief's retry instruction; no retry was made. This is a retained, noncompliant attempt, not a fully validated production sprite.

## What worked visually

- Three bald heads remain in the requested front / right-facing side / back order, with neck stubs and no body, shoulders, clothing, props, hair, beard, stubble, or hat.
- The front face has a visibly raised eyebrow, green eyes, cheek definition, a tapered chin, a closed mouth, and fine marks beside the mouth. The back view has no facial features.
- The broad composition and empty space are close to the guide. Skull highlights are restrained, with no white shine or skull wrinkles.
- No obvious yellow or olive placeholder region remains visually; exact color compliance still fails substantially.

## Weaknesses and brief violations

- **Palette and background fail.** The raw result contains 32,775 distinct RGB colors. Only 20 of 1,572,864 pixels exactly match any of the eleven permitted colors, including the background. The dominant background colors are RGB (252, 3, 250) and (252, 4, 250), rather than flat #FF00FF. Skin, outline, and eye colors also vary beyond the specified palette.
- **The strict pixel grid fails.** Large shapes resemble pixel art, but brows, eye details, mouth-side lines, shading, and edges contain smaller irregular steps and softened color variation rather than uniform flat 10×10 blocks. The skin has visible texture and tonal blending.
- **Guide geometry drifts.** Approximate non-magenta bounds, expressed as (left, top, right-exclusive, bottom-exclusive), are:

  | View | Guide | Result |
  | --- | --- | --- |
  | Front | (188, 462, 388, 722) | (188, 463, 387, 726) |
  | Side | (678, 462, 878, 732) | (677, 463, 872, 729) |
  | Back | (1148, 462, 1348, 722) | (1149, 463, 1347, 726) |

  Bounds were measured within each sprite region by excluding magenta-like pixels (R > 200, G < 70, B > 200). They describe approximate combined head/neck extents, not a precise anatomical segmentation. They demonstrate that positions and sizes are not perfectly preserved: front/back extend four pixels lower overall; the side silhouette changes in both horizontal extent and height.
- **Jaw-line placement fails visually.** The front chin's dark bottom edge appears around y=653, below the guide's front head-to-neck boundary at y=642. The back head/neck transition also appears lower than the guide. No claim is made that the side jaw follows its guide boundary exactly.
- **Front eyes are not identical mirror images.** Their eyelids, white areas, green iris shapes, and lash details differ; the straight-ahead, centred-pupil and equal-iris-width requirements are not reliably met. The raised brow was intentional, but eye asymmetry was not permitted.
- **The fb expression is only partly successful.** The front mouth reads as a fairly broad friendly smile more than a restrained wry expression. Forty-year-old maturity and high cheekbones are suggested, but could be clearer. The chin tapers, though its narrowing relative to the already tapered guide is not decisively established.
- **Necks are not exact replacements.** Their overall extents drift, as above. The profile includes angular internal shading below the jaw, so it does not read as the entirely plain neck requested. Front/back bottoms look largely open, but exact straight-edge and side-outline compliance is not established.

## Raw-file verification

The saved file was compared directly to the generated source and is byte-identical.

SHA-256: `536af85f9d9612f99facf81ecae2ddaa41dee1fb5bf6df506c6ef5000fdd2282`

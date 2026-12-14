# ka — Attempt 1 review

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only ka was requested. The exact submitted prompt is in `PROMPTS-ka.md`, under `Attempt 1`.

`ka.png` is the raw tool output, copied byte-for-byte (verified with SHA-256). No resizing, palette snapping, cleanup, or other image processing was applied. Canvas size is 1536 × 1024. This is the sole attempt; no retry was made, as explicitly requested.

## What worked

- Front, right-facing side, and back views remain in the requested order and approximate locations.
- The character reads as a young bald boy with a round face, large green eyes, freckles, a small nose, and a broad tooth-gap grin.
- No hair, beard, hat, body, shoulders, clothing, props, or ground are visible. The back view has no facial features.
- Skin replaces the yellow/olive placeholders visually. The necks have a shadow band, lighter lower areas, side outlines, and no obvious bottom outline or decorative marks.

## Honest weaknesses / brief violations

- The exact palette is not preserved. The raw RGB image contains 34,575 distinct colors; 1,572,745 of 1,572,864 pixels fall outside the specified palette. The dominant background color is RGB (252, 3, 250), not #FF00FF, and the background varies rather than remaining a single flat color.
- Edges and fills contain interpolation and subtle texture. Facial features use varying block sizes and smaller details; this is not a strict, uniform 10 × 10 pixel grid with entirely hard edges.
- The silhouettes are close but not locked to the guide. Approximate inclusive non-magenta bounding boxes (using a tolerant magenta threshold) are:

  | View | Guide (left, top, right, bottom) | Raw result |
  | --- | --- | --- |
  | Front | (188, 462, 387, 721) | (189, 464, 386, 719) |
  | Side | (678, 462, 877, 731) | (679, 464, 873, 729) |
  | Back | (1148, 462, 1347, 721) | (1149, 464, 1346, 719) |

  These bounds show slight movement/contraction. They cover each whole head-and-neck sprite; they do not prove exact jaw-line or neck-stub compliance. The original contour and neck geometry are not pixel-exact.
- The front eyes are approximately balanced, but their iris/pupil/white shapes are visibly different rather than exact mirrored matches. Strict centered gaze, equal iris widths, and exact facial symmetry are not achieved. Ears and freckles also differ slightly between sides.
- The eyes and lashes are especially large and cartoonlike compared with the style reference's compact dark eyes. They satisfy the broad ka direction but only partially match the reference's drawing style.
- The front grin has a clear tooth gap; the gap in profile is less distinct. The profile expression is less clearly a wide grin.

The saved result is a raw single-attempt draft, not a fully compliant production sprite sheet. It was retained unchanged under the requested filename despite these weaknesses.

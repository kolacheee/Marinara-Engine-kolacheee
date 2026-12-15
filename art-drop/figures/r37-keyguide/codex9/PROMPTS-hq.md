# hq — gnome tuft

## Attempt 1

Built-in image tool edit; inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background: false`. Exactly one attempt.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE hair-only sprite sheet, hq "gnome tuft", by editing Image 1 in place.

INPUT ROLES, in this exact order:
1. head-guide-key4.png is the EDIT TARGET and immutable pixel base.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad lock highlights, four-tone hair, dark outline. Do not copy its characters, hairstyles, faces, bodies, clothes, proportions or colours.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured feature blocks identify the exact brow, eye and mouth positions. Fit the hair around those exact places. Do NOT copy any colours or features from this map; the output base remains Image 1, with its olive marks.

DESIGN, hq ONLY (BRIEF9 overrides general full-skull hair coverage):
"gnome tuft": big round fluffy hair puffing out at the sides ABOVE the ears, BALD CROWN IN THE MIDDLE (the original yellow dummy shows), SHORT. Same hairstyle in front, right-facing side, back. Rounded scalloped fluffy lock clusters, broad highlight bands, not long hair or a spiky crest. Front: balanced matching side puffs, symmetric around guide centre x=288, exposing a broad bald central crown and forehead. Side: a short rounded side/back puff rooted directly ON the lateral skull; retain a clearly bare upper crown. Back: matching rounded side volume with the same bald upper-middle crown, short rear hair where needed to connect the hairstyle. No hair bridge covering the bald crown. Keep the puffs above the ears, ears visible as original guide pixels. Do not add accessories, horns, braids, beard, or any other hairstyle.

PIXEL-PRECISE INVARIANTS:
Canvas exactly 1536x1024. Keep original head positions, scales, profiles, neck stubs, view order and all existing guide pixels wherever hair does not physically cover them. Treat the guide as a locked raster and draw ONLY the hair on top. Do not regenerate, re-render, recolour, flatten or shade the dummy. Each exposed pixel must equal the corresponding original pixel. The guide already has fixed flat yellow/olive blocks: preserve those EXACTLY, without new highlights. Its existing palette is #ff00ff background, #fadc00, #e1c300, #fff03c, #c8aa00, #967800, #6e5a00, #5f4b00. Preserve the exposed original dark olive outline (#6e5a00 on head, #5f4b00 on neck), NEVER orange-brown. Hair gets its own outline; do not extend that outline around exposed dummy.
Keep background perfectly flat #ff00ff. No labels, text, frame, shadow, floor, body, shoulders, clothes, skin, new ears, eyes, brows, nose, mouth or face. The olive blocks are landmarks, not eyes to render.

EXACT LANDMARK COORDINATES (inclusive, origin at image top-left):
Front brow bars x=248..277 and 298..327, y=532..541.
Front eye squares x=248..277 and 298..327, y=552..581.
Front mouth bar x=268..307, y=602..611.
Right-facing side brow bar x=798..827, y=532..541.
Side eye square x=798..827, y=552..581.
Side mouth bar x=828..847, y=602..611.
Every pixel in these rectangles stays exactly original dark olive #967800. No copied green, white or face colours from Image 3.
Forehead clearance: NO HAIR at or below y=521 in front x=238..337; NO HAIR at or below y=521 at x>788 within the side view. Hair over the forehead must end at y<=520, leaving at least one full guide block above the brow bars. No fringe covering brows. Lower temple hair only outside the eye columns.
Side hair MUST TOUCH and overlap the original skull surface wherever rooted: no magenta slit, no floating puff, no yellow air-gap between a separate hair outline and its attachment on the skull. The bald crown is deliberate exposed scalp, not an attachment gap.

LAYOUT:
Every new pixel of the front drawing stays in x=60..515; side in x=545..1000; back in x=1020..1475. The game slices at x=528 and x=1008, so no crossing or straddling a column. Preserve wide empty magenta spacing. All hair ends well above y=960; this design is short, concentrated around the head above the ears.

PIXEL ART AND PALETTE:
Hard 10x10 image-pixel blocks on the guide grid (block boundaries x=8+10n, y=2+10n). One art pixel equals 10 image pixels everywhere. Stair-step round silhouettes built from this grid, no subpixel marks, soft edges, antialiasing, gradients, blur, fine strands or texture noise.
New hair pixels use ONLY four neutral greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0 and a one-block dark outline #24161f around hair and its contact with the dummy. Chunky deliberate locks and broad highlights in these exact colours. No other new colours.
Return the edited Image 1 sheet, preserving the original pixels beneath all exposed areas.
```

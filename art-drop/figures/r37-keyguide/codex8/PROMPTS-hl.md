# Prompts — hl

## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

```text
Use case: precise-object-edit.
EDIT INPUT IMAGE 1, head-guide-key4.png, as the actual immutable base canvas. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel hair clusters, large flowing locks, highlight bands and dark outlines, never its people, poses, clothes, hairstyles or colours.

Create ONLY hairstyle hl "cap": a rounded bowl cut covering the skull to mid-ear, built from clearly visible locks. The fringe and side lower edges must be ragged, with small pointed lock tips of different lengths. Highlight strands run down from the crown. Include a small crown tuft. It must read as hair, not a smooth shell or helmet. Render this SAME short hairstyle on all three original dummy heads: FRONT, right-facing SIDE, BACK, in the existing order and locations. Front hairstyle symmetric about x = 288. Back view covers the whole back of the skull. The side view must be anatomically consistent with the front and back.

CRITICAL PRESERVATION: Keep the original 1536x1024 canvas and every uncovered source pixel EXACTLY unchanged. This is a hair-only overlay edit, not a redraw of the dummy. Copy the underlying dummy pixels verbatim wherever hair is absent, including all existing yellow and olive colour blocks and the neck stubs. Do not relight, repaint, recolour, shade, highlight, smooth or outline the dummy. Do not flatten its existing source colours or replace them with a new yellow. No added face, facial features, ears, skin, beard, body, shoulders, clothes, props, ground, text or labels. The existing dark olive landmark marks are part of the dummy and must remain visible and pixel-identical. Keep all uncovered background exactly #FF00FF.

EXACT LANDMARK COORDINATES, inclusive, in the original 1536x1024 image:
BROW BARS: front x 248-277 and x 298-327, y 532-541; side x 798-827, y 532-541.
EYE SQUARES: front x 248-277 and x 298-327, y 552-581; side x 798-827, y 552-581.
MOUTH BAR: front x 268-307, y 602-611; side x 828-847, y 602-611.
Every pixel in these bars and squares must stay the exact original dark olive #967800. Do not draw human eyes, eyebrows or a mouth on them. Do not cover, move, enlarge, shrink or redraw them.

FOREHEAD CLEARANCE: hl has its fringe ABOVE the brow bars, never covering them. Its entire lower edge over the forehead, including the dark outline and every pointed lock tip, must remain at least one 10-pixel art block above the brow-bar top. There must be NO hair at or below y = 521 between x = 238 and 337 in the front view, and NO hair right of x = 788 at or below y = 521 in the side view. End forehead fringe at y = 511 or above to ensure a complete clear block. Temples and sideburns can extend down to mid-ear only outside the eye columns.

SIDE PROFILE, CRITICAL: Hair lies directly ON the head. Its front edge touches the forehead along its whole length, with no magenta gap, floating band, detached fringe or yellow island above the hairline. Nothing of the hair may stand forward of the original forehead or face profile. Keep the hair inside or behind the original front silhouette on the right-facing side view; build its volume upward and backward. No projecting front tuft, no overhanging fringe in front of the forehead or face. The small crown tuft sits on top of the crown, not in front of the forehead. The original source rightmost skull boundaries are x = 807 at y 462-471, x = 817 at y 472-481, x = 827 at y 482-491, x = 837 at y 492-501, x = 847 at y 502-511, x = 857 at y 512-561. Stay on/behind the source contour, never ahead of it. Hair at y >= 521 is limited to x <= 788 in this side view.

PIXEL ART: 10x10 image-pixel art blocks matching the guide grid (block boundaries x = 8 modulo 10, y = 2 modulo 10). Hard square stepped edges, uniform pixel size, no antialiasing, blur, gradients or tiny subpixels. Draw generous readable locks and bands in the Octopath Traveler HD-2D sprite spirit of the style reference. Hair colours ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, with a one-art-pixel dark outline #24161f around the hair and against the dummy. No accessory for hl, no blue or other new colours. Outline only the hair, never the exposed dummy. Cover the whole top and back of the skull with contiguous hair, no yellow showing through above the hairline. Keep the rounded short bowl shape, ragged lock tips and small tuft coherent across the three views. Keep all hair above y = 960.

Deliver one edited sheet. Preserve the dummy, its landmarks, position, size, source colours and magenta background exactly; change only pixels actually occupied by the new hair.
```
## Attempt 2

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit. Make one hair-only game sprite sheet by EDITING input image 1, head-guide-key4.png, as the original base. Input image 2, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, flowing locks, highlight strands and dark outlines. Do not copy its characters, hairstyles, colours, faces or bodies.

SUBJECT hl "cap", attempt 2: a ROUND BOWL CUT on all three original heads, FRONT / right-facing SIDE / BACK. MOST IMPORTANT: a rounded dome following the skull, evenly only ONE TO TWO 10x10 blocks outside the skull except for a SMALL tuft on the crown. The overall silhouette must be a compact ROUND BOWL, not a shaggy messy cut, not spiky, not swept outward. Its lower edge is one approximately level line all round at MID-EAR HEIGHT, except the raised forehead fringe. Mid-ear is around y562: side and back tips vary by only ONE 10-pixel block, approximately y551/y561. In BACK view, the bowl evenly covers the back of the skull from crown down to this mid-ear edge, with the original lower yellow head visible below that edge. Do not taper the back into a shag or extend it down to the nape. Build the dome from visible locks: highlight strands running from the crown down, and small pointed lock tips of slightly different lengths (ONE block variation only) breaking the otherwise level bowl edge. Not a smooth shell or helmet. A small crown tuft, not a big crest. The same compact rounded bowl in all three views. Front symmetrical about x = 288.

FRINGE: short, evenly distributed locks across the forehead, with the LOWEST tips and their outlines ending EXACTLY at y511 over x238-337; other tips may end at y501. Absolutely no fringe pixels below y511 across x238-337. Attempt 1 extended to y522 and was rejected. Keep the one-block raggedness restrained so the entire silhouette still reads ROUND BOWL.

IMMUTABLE BASE: keep the original 1536x1024 canvas, flat #FF00FF background, three heads' exact positions, proportions and sizes. Draw ONLY the hair as an overlay. Every source pixel the hair does not cover must stay EXACTLY its original flat guide colour. Copy the uncovered dummy verbatim; preserve all its existing yellow and olive blocks, neck stubs, face profile and landmarks. Do not rerender, relight, repaint, recolour, smooth or add highlights, shadows or outlines to any exposed dummy pixel. The input guide already contains several yellow/olive tones: preserve those source pixels exactly, do not introduce new shades or change any of them. No added eyes, brows, nose, mouth, ears, skin or beard. No body, shoulders, clothing, accessories, props, ground, labels or text.

EXACT BRIEF8 LANDMARK COORDINATES (inclusive, original canvas):
BROW BARS: FRONT x248-277 and x298-327, rows y532-541; SIDE x798-827, rows y532-541.
EYE SQUARES: FRONT x248-277 and x298-327, rows y552-581; SIDE x798-827, rows y552-581.
MOUTH BAR: FRONT x268-307, rows y602-611; SIDE x828-847, rows y602-611.
All these landmark pixels MUST remain visible, uncovered, untouched and EXACTLY dark olive #967800, the original mark colour. Do not replace these marks with actual facial features.
BRIEF8 forehead exclusion: NOTHING of the hair at or below y = 521 between x238 and337 in FRONT view, or right of x = 788 at those rows in SIDE view. This hl fringe does NOT cover brows. User's stronger fringe limit is y511, including every dark outline pixel. Temples/sides may descend to mid-ear only outside the face eye columns.

SIDE VIEW: nothing of the hair may stand IN FRONT OF the original forehead or face profile. Hair's front edge lies directly ON and touches the forehead along its entire length: no magenta slit, no floating fringe, no projecting overhang, no detached band. Build the one-to-two-block dome volume upward and backward. The original source rightmost skull boundaries are x807 at y462-471, x817 at y472-481, x827 at y482-491, x837 at y492-501, x847 at y502-511, x857 at y512-561. At those rows keep hair ON OR BEHIND that contour, never to its right. At y>=521 side hair must be x<=788. Place the tiny tuft on the crown, never ahead of the forehead. Connect fringe and rear bowl as one contiguous cap, with no yellow holes above the hairline.

PIXEL ART AND PALETTE: each art pixel is a 10x10 image-pixel square matching the source grid, x boundaries = 8 modulo 10, y boundaries = 2 modulo 10. Uniform blocks, hard stepped edges, no antialiasing, blur, gradients, texture noise or subpixel detail. Hair colours ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; hair outline #24161f, ONE art pixel thick around the hair and where it touches the dummy. Highlights are lock-shaped flat bands flowing from crown downward, not extra colours. No accessory for hl. Cover top and upper back of skull continuously down to the specified bowl hairline; no exposed yellow islands inside the hair. Preserve all dummy areas below/outside this short bowl, including lower ears, lower back of head and neck, exactly as input. All hair above y960.

Deliver one edited sheet with the three original dummies unchanged wherever hair is absent. Prioritize a compact round bowl, y511 maximum frontal fringe tips, exact source-pixel preservation, visible unchanged olive landmarks, and zero forward-projecting side hair.
```



## Attempt 3

Built-in image tool; exactly one call. References, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `out/rejected/hl-attempt2.png` (bowl-shape reference only). Opaque background. Exact prompt:

```text
Use case: precise-object-edit. Make one 1536x1024 hair-only game sprite sheet for hairstyle hl "cap".
INPUT ROLES: Image 1, head-guide-key4.png, is the EDIT TARGET and immutable underlying dummy. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four-tone locks, flowing highlight bands, dark outline; do not copy characters or hairstyles. Image 3, out/rejected/hl-attempt2.png, is ONLY the approved bowl-shape reference. Keep its rounded bowl silhouette, small crown tuft, proportions and crown-to-tip highlight strands, with the two corrections below. Do not copy its repainted yellow/olive dummy, texture, colours, or too-low fringe.
EDIT IMAGE 1 by adding ONLY the hl hair to its existing three heads: FRONT, right-facing SIDE, BACK, in precisely those positions and sizes. Keep the original 1536x1024 canvas and flat #FF00FF background. Treat the underlying guide as locked pixel data: EVERY pixel not actually covered by hair must remain EXACTLY its original RGB colour from image 1. This includes all yellow head pixels, olive neck pixels and all landmark marks. No repainting, relighting, highlights, shading, texture, smoothing, colour shifts, new outline, new skin, or invented features on the dummy. Never re-render the dummy. Preserve existing guide colours exactly, including its existing flat colour regions.
HAIRSTYLE: Rounded bowl cut covering the skull to mid-ear, same coherent cut in all three views, visible separate chunky locks, small crown tuft and highlight strands flowing from the crown down. Keep the bowl shape of image 3. Make the fringe and side lower edges MORE RAGGED with small pointed lock tips of 1–2 art blocks, different lengths, alternating short and long tapered stepped tips. No straight cut, smooth shell or helmet. Front silhouette symmetric about x=288. On the BACK view cover the WHOLE back of the skull, including the lower occipital area, with a coherent rounded mass and ragged outlined tips; no exposed yellow skull below a cap.
CRITICAL CORRECTION 1, FRONT FRINGE HEIGHT (coordinates inclusive, origin upper left): image 3 has its fringe at y522–541; that is too low. Raise the fringe so the LOWEST hair pixel, INCLUDING its dark outline, anywhere over x238–337 is exactly y511. Make shorter tips end y491 or y501 and the longest tips end y511. NO HAIR whatsoever over x238–337 at y512 or below. Leave the ENTIRE yellow forehead strip x238–337, y512–531 visible with precisely its original guide pixels. Olive brow bars y532–541 must be completely exposed. BRIEF8's bound is nothing at or below y521 in x238–337; this attempt's stricter y511 bound takes priority.
CRITICAL CORRECTION 2, SIDE FRINGE HEIGHT AND CONTACT: in the SIDE head, right of x788 (x789 onward within that head), all fringe and outline end by y511. Nothing of the hair at y512 or lower there. Hair must lie flat ON the head: its front edge touches the forehead along its whole length, with no magenta slit, no yellow gap under a detached band, and no fringe floating off the skull. Nothing of the side hair may stand forward of the original forehead or face profile. At every forehead row keep the frontmost hair at or behind the original guide's rightmost forehead pixel. No forward-pointing tuft or projecting fringe. Top tuft points up/back. Temples and sideburns can extend down to mid-ear only outside the eye columns, left of the side forehead restriction.
LANDMARKS ARE LOCKED DUMMY PIXELS, NOT FACIAL FEATURES TO REDRAW:
BROW BARS, exact original dark olive #967800: FRONT x248–277 and x298–327, y532–541; SIDE x798–827, y532–541.
EYE SQUARES, exact original dark olive #967800: FRONT x248–277 and x298–327, y552–581; SIDE x798–827, y552–581.
MOUTH BAR, exact original dark olive #967800: FRONT x268–307, y602–611; SIDE x828–847, y602–611.
Preserve every pixel of ALL these rectangles unaltered and fully visible. Do not replace them with eyes, eyebrows, mouth, skin or hair. The neck remains exactly the original olive pixel data.
PIXEL STYLE: Use the guide's 10x10 image-pixel art-block grid (grid boundaries x=8 modulo 10, y=2 modulo 10), hard square steps, uniform blocks, no blur, no anti-aliasing, no gradients or texture. Hair uses ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, with a one-art-block outline #24161f around the hair and where it meets the dummy. No accessory. No new yellow, gold, olive, skin, green or other colours. Hair fully covers the top/back without holes or yellow above the hairline, stays above y960, and has finished outlined ragged tips.
No body, shoulders, clothes, props, floor, captions, labels or extra designs. Output only the edited sheet. Highest priorities: preserve the exact uncovered pixels of IMAGE 1; keep IMAGE 3's bowl shape; raise the forehead fringe to y511 maximum in both views; make the lower tips ragged.
```


## Attempt 4

Built-in image tool; exactly one call. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `out/rejected/hl-attempt3.png` (bowl shape only). `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. EDIT IMAGE 1 to make one 1536x1024 hair-only game sprite sheet, hairstyle hl "cap", attempt 4.
INPUTS: Image 1 = head-guide-key4.png, the actual edit target and LOCKED base pixels. Image 2 = style-ref-r26.png, STYLE ONLY: chunky pixel clusters, visible locks, highlight strands and dark outline, never its characters, hairstyles, bodies or colours. Image 3 = rejected hl-attempt3.png, BOWL SHAPE ONLY: retain its compact rounded bowl, small crown tuft and crown-down highlight strands; do not copy its too-low fringe or altered dummy.

MOST IMPORTANT CHANGE: MUCH HIGHER FRINGE. In FRONT view, across x238-337 inclusive, the LOWEST hair pixel including outline must be at y501. Shorter pointed tips end at y481 or y491; longest tips end at y501. Absolutely ZERO hair in x238-337 at y502 or below. Leave THREE complete original yellow art rows y502-511, y512-521 and y522-531 exposed between fringe and brow bars. Do not put the fringe at y511, y521, y531 or y541. The previous image's fringe is one to two blocks too low. Raise it clearly.
SIDE: all hair to the RIGHT of x768, meaning x769 onward within the SIDE head, must END AT y501 or above, INCLUDING every outline pixel and pointed tip. At y502 and lower, side hair is confined to x768 or left. Expose the forehead, brow and eye completely; no fringe hanging down over them. This is intentionally a short high fringe with a substantial visible yellow forehead.

IMMUTABLE SOURCE: do a hair overlay on IMAGE 1, not a repaint. Every source pixel not covered by the new hair MUST remain EXACTLY its original RGB value: background, exposed yellow head, olive neck, brow bars, eye squares and mouth bars. Copy them unchanged. The source has multiple existing FLAT yellow/olive colour regions; preserve each original region pixel for pixel. Never add shading, highlights, texture, colour variation, outlines, smoothing or new skin to the dummy. Never recolour the existing regions. Preserve flat background exactly #FF00FF. Keep all three heads at their exact original size and position, FRONT / right-facing SIDE / BACK. No body, shoulders, clothes, props, floor, labels, extra designs, accessory, face, eyes, brows, nose, mouth, ears or beard may be added. The existing marks are locked guide data, not facial features to redraw.

EXACT BRIEF8 LANDMARKS (zero-based image pixel coordinates, all ranges inclusive):
BROW BARS: FRONT x248-277 and x298-327, y532-541; SIDE x798-827, y532-541.
EYE SQUARES: FRONT x248-277 and x298-327, y552-581; SIDE x798-827, y552-581.
MOUTH BAR: FRONT x268-307, y602-611; SIDE x828-847, y602-611.
EVERY pixel of all these rectangles stays visible, untouched and exactly #967800, the original dark olive. Do not cover, shift, repaint, shade or resize any mark.
BRIEF8 general hair exclusion: no hair at or below y521 between x238 and337 in FRONT view, or right of x788 at those rows in SIDE view. This attempt's STRICTER y501 front limit and x768/y501 side limit above override that general limit. This hairstyle never covers the brows.

SIDE PROFILE: no hair may stand IN FRONT OF the original forehead or face silhouette. Hair touches and lies flat ON the forehead along its whole front edge: no magenta slit, no floating fringe, no detached band, no forward overhang. Original side skull right boundaries: x807 at y462-471, x817 at y472-481, x827 at y482-491, x837 at y492-501, x847 at y502-511, x857 at y512-561. At these rows no hair may extend right of the original contour; additionally the stricter rule confines ALL side hair at y502 and below to x768 or left. Build dome volume up and back. Small crown tuft points up/back, never forward across the forehead.

HAIRSTYLE: same rounded bowl cut on all three original heads, covering skull to mid-ear at the sides, made of clearly visible chunky locks. Preserve image 3's rounded bowl character but lift the forehead fringe as specified. Lower fringe and side edges are ragged with small pointed stepped lock tips of different lengths; flowing flat highlight strands run from crown down. Include the small crown tuft. No smooth shell, helmet, straight fringe line or large spiky crest. Front symmetric about x288. Temples/sides may reach mid-ear outside the front exclusion x238-337 and within the side restriction x<=768. BACK view: cover the WHOLE back of the skull continuously with the rounded hair mass and finished ragged outlined tips, no exposed yellow skull or holes above the hairline. Keep three views coherent. All hair above y960.

PIXEL ART: every art pixel is a uniform 10x10 image-pixel square matching the guide grid, boundaries x=8 modulo10 and y=2 modulo10. Hard stepped edges, no antialiasing, blur, gradients, texture noise or subpixel detail. Hair colours ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; one-art-pixel hair outline #24161f around hair and where it meets the dummy. No new yellow, gold, olive, skin, green or other colours. Source dummy colours remain unchanged. Borrow only the chunky hair rendering of the style reference.
Output the single edited sheet. Priorities: exact original uncovered guide pixels and landmarks; FRONT lowest fringe y501 and SIDE hair right of x768 ending y501; no forward side overhang; compact rounded bowl, ragged lock tips, crown highlight strands and small tuft.
```

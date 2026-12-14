# bb image edit prompts

## Attempt 1

Built-in image tool. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

```text
Use case: precise-object-edit.
Create ONLY beard design bb "long" as a beard-only game sprite sheet by EDITING input image 1, head-guide-key4.png. Input image 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four-tone flowing locks, highlight bands and dark outline, never its characters, hairstyles, skin, clothing or composition.

PRESERVE THE EDIT TARGET PIXEL FOR PIXEL except where the new beard actually covers it. Canvas exactly 1536x1024. Keep its exact flat #FF00FF background and three original dummy heads at the original size, coordinates and order: FRONT, right-facing SIDE, BACK. Do not redraw, relight, rescale, reposition, outline, smooth or re-render any dummy. Every uncovered dummy pixel must retain its EXACT original guide RGB, including all existing yellow regions, olive neck regions and landmark marks. Existing coloured blocks in the guide are immutable; no new yellow highlights, shading, colours, nose, ears, facial expression or face detail. Add only a beard; absolutely no scalp hair, body, shoulders, clothes, props, lettering or ground.

DESIGN bb ONLY: a full long beard growing from the cheeks below the eye squares / sideburn line at the ears, following the jaw, flowing well below the chin into one solid connected shape with a softly rounded point near y740. A full moustache sits ABOVE the mouth. The chin beard begins directly BELOW the mouth. The moustache can join the cheeks outside the mouth-bar columns. Strong, broad flowing locks and highlight bands, a rounded pointed silhouette, not a forked beard or goatee. Front beard symmetric about x=288. Below the jaw line y642 the beard hangs IN FRONT OF the neck in one unbroken shape with drawn outlined tips, no shoulder cutouts, holes or straight clipped bottom. All beard pixels at or above y760. Side view is the same beard seen from the right, following the lower jaw and chin profile and hanging in front of the neck. No hair or beard projecting in front of the FOREHEAD or upper FACE profile. No scalp hair. Back view: preserve the entire bald dummy; show ONLY small beard/sideburn tips that actually project past its head outline, usually almost nothing. Do not paint a beard over the back of the skull or neck, and do not draw a third front-facing beard.

CRITICAL EXACT LANDMARK COORDINATES, all ranges inclusive, origin at image top left:
BROW BARS, unchanged original dark olive #967800: FRONT x248-277 and x298-327, y532-541; SIDE x798-827, y532-541.
EYE SQUARES, unchanged original dark olive #967800: FRONT x248-277 and x298-327, y552-581; SIDE x798-827, y552-581.
MOUTH BARS, unchanged original dark olive #967800: FRONT x268-307, y602-611; SIDE x828-847, y602-611.
No beard covers any part of these rectangles. Do not turn the olive eyes or brows into drawn face features. Do not paint a new mouth: expose the ORIGINAL olive mouth bar.

CRITICAL MOUSTACHE CORRECTION: DRAW THE MOUSTACHE ONE FULL 10-PIXEL BLOCK HIGHER THAN YOU WOULD NATURALLY. The entire moustache, INCLUDING ITS DARK LOWER OUTLINE, is confined to y582-601 at most. Its LOWEST block row is y592-601, never y602-611. At FRONT x268-307 and SIDE x828-847, the exact vertical sequence is:
y582-591: upper moustache block row.
y592-601: LOWEST moustache block row, including its bottom outline.
y602-611: untouched ORIGINAL DARK OLIVE MOUTH BAR, visible across the entire stated mouth-bar width.
y612-621: FIRST chin-beard block row, starting EXACTLY at y612.
Do not place moustache or its outline on the mouth bar. Do not shift the mouth opening down to y612-621. The mouth opening is the original olive bar at y602-611, not black, magenta, yellow or a newly painted mouth. Chin beard starts at y612, not y622. Keep the olive brow bars and eye squares entirely visible as well.

PIXEL ART: every art pixel is a hard flat 10x10 image-pixel block on the original guide grid, whose block boundaries are x=8+10k and y=2+10k. No blur, gradients, antialiasing, tiny pixels, texture noise, smooth curves or soft edges. Use ONLY four neutral beard greys #3a3a40, #6e6e78, #a4a4ae, #d8d8e0 and the one-block dark outline #24161f. All five are flat exact colours; no extra colours. Use a one-art-pixel outline around the beard and at its boundary on the dummy, but never over the protected landmarks. Beard styling only should follow the chunky HD-2D / Octopath-style reference. Keep original background and ALL uncovered dummy pixels unchanged. The source guide is the base image, not inspiration to redraw. Output one complete edited sheet.
```

## Attempt 2

Built-in image tool; exactly one call in this run. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. Beard-shape-only reference: `out/rejected/bb-attempt1.png`. `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. Make only beard design bb "long".
INPUT 1 head-guide-key4.png is the EDIT TARGET: use its pixels as the actual base, not as inspiration for a redraw.
INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad flowing locks, highlight bands and dark outline. Do not copy its characters, hairstyles, colours, faces or clothes.
INPUT 3 out/rejected/bb-attempt1.png is BEARD SHAPE REFERENCE ONLY: keep its attractive full long beard silhouette and broad flowing grey locks, but shorten the beard to a rounded point ending at y740 and raise the moustache/opening to the exact coordinates below. Do not inherit its recoloured dummy, covered mouth marks, low mouth opening or overlong sharp tip.

CRITICAL PRIORITY: preserve input 1 pixel for pixel everywhere the beard does not cover. Keep the 1536x1024 canvas, exact #FF00FF background, original head size and placement, and FRONT / right-facing SIDE / BACK order. The existing yellow and olive guide regions are immutable flat colour blocks: preserve their exact original RGB values and boundaries. No re-rendering, new highlights, texture, relighting, colour shifts, smoothing or new outline on any uncovered dummy pixel. Preserve even pre-existing highlight-coloured guide blocks exactly. Add ONLY beard and moustache, no scalp hair, no face, no new eyes/brows/mouth/nose/ears/skin, no body, shoulders, clothes, props, text or ground.

EXACT PROTECTED LANDMARK RECTANGLES, coordinates in image pixels, origin top left, inclusive:
BROW BARS: FRONT x248-277 and x298-327, y532-541; SIDE x798-827, y532-541.
EYE SQUARES: FRONT x248-277 and x298-327, y552-581; SIDE x798-827, y552-581.
MOUTH BARS: FRONT x268-307, y602-611; SIDE x828-847, y602-611.
ALL these rectangles remain fully visible, completely untouched original dark olive #967800. No beard or outline over ANY pixel of them.

MOST IMPORTANT CORRECTION: DRAW THE MOUSTACHE ONE FULL BLOCK HIGHER THAN YOU WOULD NATURALLY. The full moustache INCLUDING ITS LOWER OUTLINE fits into y582-601 only. Its LOWEST ROW is y592-601. Do not draw the moustache lower edge on y602-611. The actual original mouth bar is the opening; never shift the gap down to y612-621 or y622-641.
At front x268-307 and side x828-847 enforce exactly:
y582-591 = upper moustache.
y592-601 = LOWEST moustache block row including outline.
y602-611 = original untouched DARK OLIVE #967800 MOUTH BAR.
y612-621 = TOP chin-beard row; chin beard begins at y612.
The mouth bar must be visible across its entire width. Do not paint a substitute yellow, black or magenta mouth gap. Moustache may connect to cheek beard outside the protected mouth columns, but no moustache pixels below y601.

bb DESIGN: full beard growing from cheeks BELOW eye squares, with sideburn line at ears, following jaw and chin; full moustache, broad flowing locks, thick integrated beard mass tapering to a softly rounded point. Front silhouette and lock arrangement symmetric about x=288. Below jaw y642 it hangs IN FRONT OF the neck as one unbroken shape with drawn outlined tips, without shoulder cutouts. Compress the rejected attempt's flowing beard into the available height: the complete tip, INCLUDING DARK OUTLINE, must end at y740, never below y760. It must remain a full long beard, not a short beard, forked beard or goatee. Side view shows that same beard following jaw/chin profile and hanging in front of the neck, ending at y740. Nothing of the hair or beard may stand in front of the forehead or upper face profile. No scalp hair. Back view shows ONLY small beard/sideburn tips projecting beyond the head outline; preserve the entire bald back skull and uncovered neck, do not paint beard across their surfaces.

PIXEL MEDIUM: hard flat 10x10 image-pixel blocks on the original guide grid, x=8+10k and y=2+10k. No antialiasing, blur, gradients, texture, noise or tiny pixels. The rounded tip should terminate at y740 within the required near-y740 region, never extend the outline down toward the rejected attempt's y775-796. Use ONLY four neutral beard greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and one-block outline #24161f. No additional beard colours. Preserve all original guide colours outside the beard exactly. Output one edited beard-only sheet. Prioritize original-pixel preservation, exposed mouth bar y602-611, moustache lowest row y592-601, chin start y612 and tip ending y740.
```


## Attempt 3

Built-in image tool; exactly one attempt in this run. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. EDIT input 1, head-guide-key4.png, to add ONLY beard bb "long".
Input 1 is the actual pixel base to preserve, NOT inspiration for a redraw. Input 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, broad flowing locks, four-tone highlight bands, dark outline. Do not copy its characters, hairstyles, colours, faces, bodies or clothes. Output exactly one 1536x1024 beard-only sheet.

HIGHEST PRIORITY: the mouth opening is the EXISTING DARK OLIVE BAR, not a yellow hole. Previous attempts failed by drawing the moustache on the mouth bar and leaving yellow BELOW it. CORRECT THIS BY DRAWING THE MOUSTACHE ONE FULL 10-PIXEL BLOCK HIGHER THAN YOU WOULD NATURALLY. The entire moustache INCLUDING ITS LOWER OUTLINE must be ABOVE y602: it occupies y582-601 at most, with its LOWEST block row y592-601. The chin beard begins at y612. There must be NO YELLOW between moustache and beard. Only the original dark olive #967800 mouth bar, the same olive as the eye squares, separates them.

EXACT PIXEL COORDINATES from the brief (origin top left, all intervals inclusive):
Protected FRONT brow bars: x248-277 and x298-327, y532-541.
Protected SIDE brow bar: x798-827, y532-541.
Protected FRONT eye squares: x248-277 and x298-327, y552-581.
Protected SIDE eye square: x798-827, y552-581.
Protected FRONT mouth bar: x268-307, y602-611.
Protected SIDE mouth bar: x828-847, y602-611.
EVERY pixel in ALL of those rectangles stays untouched original dark olive #967800, fully visible. No beard, outline, new face feature, highlight, colour shift or smoothing on them.

MANDATORY VERTICAL STACK at FRONT x268-307 and SIDE x828-847:
y582-591: moustache upper row.
y592-601: moustache LOWEST row, INCLUDING bottom outline.
y602-611: untouched original dark olive #967800 mouth bar across its ENTIRE width.
y612-621: solid chin-beard TOP row, beginning precisely at y612; ZERO yellow pixels in this rectangle.
Continue solid beard below. Do not shift this olive opening down to y612-621. Do not substitute yellow, black or magenta for the olive bar. Moustache may connect to cheek beard outside the protected mouth columns. No moustache pixels below y601.

bb "long": full long beard growing from cheeks below eye squares and sideburn line at ears, following jaw and chin, with a full moustache. Broad flowing grey locks and highlight bands, one unbroken substantial beard tapering into a softly rounded point ending at y740. Front beard symmetric about x=288. Jaw line y642: below this the beard hangs IN FRONT OF the neck as one continuous solid mass, with drawn outlined tips, no holes, shoulder cutouts, fork or straight clipped bottom. The rounded tip including outline ends at y740; absolutely NOTHING of the beard below y760. Shorten the locks to fit this length; never let the tip reach y770. Side view is the SAME beard following right-facing jaw/chin profile and hanging in front of the neck. Nothing of the hair may stand in front of the forehead or upper face profile. No scalp hair anywhere. BACK view: keep bald head and neck untouched; show only any tiny sideburn tips actually projecting outside the head outline, usually nothing. Never draw beard over the back of the skull or neck.

PRESERVE DUMMY EXACTLY: retain original canvas, flat #FF00FF background, all three head sizes, positions and FRONT / right-facing SIDE / BACK order. Every dummy pixel not covered by the beard must remain EXACTLY its original flat guide RGB. The guide already contains several yellow and olive flat colour regions: preserve each original region pixel for pixel. Do not repaint, re-render, relight, add highlights, shift colours, add shading, add outlines, move boundaries or smooth ANY uncovered yellow head or olive neck pixel. Especially preserve brow bars, eye squares and mouth bars. Draw only beard/moustache; no head hair, face, drawn eyes/brows/mouth/nose/ears/skin, body, shoulders, clothes, accessory, props, lettering or ground.

PIXEL ART: hard flat 10x10 image-pixel blocks on the original guide grid, x=8+10k and y=2+10k; consistent block size, no antialiasing, blur, gradients, texture, noise, tiny pixels or smooth curves. Beard palette ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; one-art-pixel dark outline #24161f around beard and where it lies on dummy, never over protected marks. No other new colours. Apply reference style ONLY to the added beard. Preserve original image everywhere else.

FINAL PRIORITY CHECK: moustache raised one block; its lowest row y592-601; exposed OLIVE mouth y602-611; beard top y612 with NO yellow gap; rounded point y740 and nothing below y760; every uncovered guide pixel unchanged.
```


## Attempt 4

Built-in image tool; exactly one attempt in this run. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. Beard-look-only reference: `out/rejected/bb-attempt3.png`. `transparent_background: false`. Exact prompt:

```text
Use case: precise-object-edit. Make only beard design bb "long", attempt 4.
INPUT 1 head-guide-key4.png is the EDIT TARGET and actual pixel base. EDIT this image, not key3 and not the rejected attempt.
INPUT 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four-tone broad flowing locks, highlight bands, dark outline. Do not copy its characters, hairstyles, colours, faces or clothes.
INPUT 3 out/rejected/bb-attempt3.png is BEARD LOOK REFERENCE ONLY. Keep its full long beard look, broad flowing grey locks, rounded point and length within y760. Its moustache and olive opening are one block TOO LOW. Move the moustache and opening UP one full 10-pixel block compared with input 3. Never inherit its repainted dummy or misplaced mouth opening.

MOST IMPORTANT: COMPENSATE FOR THE MEASURED ONE-BLOCK DOWNWARD PLACEMENT BIAS. DRAW THE MOUSTACHE ONE FULL BLOCK HIGHER THAN YOU WOULD NATURALLY, AND ONE BLOCK HIGHER THAN INPUT 3. Request the moustache's LOWEST row INCLUDING ALL DARK OUTLINE at y582-591. Request the visible DARK OLIVE gap at y592-611, TWO 10-PIXEL ROWS. Request chin beard TOP at y612. This deliberate upward compensation is essential: previous outputs repeatedly landed the moustache, mouth gap and beard top exactly 10 pixels too low. Do not repeat input 3's moustache on y602-611 and olive opening on y612-631.

Requested compensated vertical layout at FRONT x268-307 and SIDE x828-847 (inclusive image-pixel coordinates, origin top left):
- y582-591: LOWEST moustache block row including its bottom dark outline. Draw moustache one block HIGHER than natural placement. Keep its full broad look, compact its height rather than covering eyes.
- y592-611: VISIBLE DARK OLIVE #967800 opening, TWO rows. It must include the REAL original mouth bar at y602-611. Never yellow, black, magenta or skin.
- y612-621: TOP chin-beard block row, beginning precisely at y612. Solid beard here, never a displaced olive opening.
Continue the solid beard below. The acceptance target from BRIEF8 is that NO moustache or outline covers the true mouth bar y602-611, the final moustache is no lower than y601, and the chin beard starts y612. Bias compensation must not move the real mouth bar. Expose every original mouth-bar pixel at its original location, unchanged dark olive. Moustache may connect to cheek beard outside mouth-bar columns.

EXACT ORIGINAL LANDMARK COORDINATES FROM BRIEF8, ALL PROTECTED:
BROW BARS: FRONT x248-277 and x298-327, y532-541; SIDE x798-827, y532-541.
EYE SQUARES: FRONT x248-277 and x298-327, y552-581; SIDE x798-827, y552-581.
MOUTH BARS: FRONT x268-307, y602-611; SIDE x828-847, y602-611.
Every pixel in these rectangles stays visible, untouched original dark olive #967800. No beard or outline over them. Do not redraw them as facial features. BRIEF8's normal moustache placement is y582-601 at most; use the compensated lowest-row request y582-591 above to overcome the consistent downward shift. Never extend the moustache upward over the eye squares.

DUMMY PRESERVATION IS MANDATORY: copy input 1 pixel for pixel everywhere the beard does not cover. Keep canvas exactly 1536x1024, exact flat #FF00FF background, three original head sizes, positions and FRONT / right-facing SIDE / BACK order. The existing guide has multiple yellow and olive flat colour regions: keep EVERY original block, RGB value and boundary EXACTLY as supplied. No re-rendering of the yellow heads or olive necks; no new highlights, relighting, colour shifts, texture, shading, smoothing, added outlines, new nose or ears. Every uncovered dummy pixel, especially all brow bars, eye squares and actual mouth bars, must be identical to input 1. Do not copy input 3's dummy rendering. Draw ONLY beard and moustache, no scalp hair, face, new eyes/brows/mouth/nose/ears/skin, body, shoulders, clothing, accessories, props, ground, labels or text.

bb LONG BEARD: keep input 3's attractive substantial full beard with flowing locks and full moustache; not forked or goatee. Grow from cheeks below eye squares and sideburn line at ears, follow jaw and chin. Front beard symmetric about x=288. Below jaw line y642 it hangs IN FRONT OF the neck in one solid unbroken shape with outlined tips, no holes or shoulder cutouts, tapering to a softly rounded point near y740. Keep the ENTIRE tip and outline at or above y760, retaining input 3's successful length. Right-facing SIDE shows the same beard following jaw/chin profile and hanging in front of neck. NOTHING of the hair may stand in front of the forehead or upper face profile. No scalp hair. BACK: original bald dummy stays untouched; only tiny sideburn tips actually projecting outside its head outline may show, usually nothing. Never draw beard on the back of the skull or neck.

PIXEL MEDIUM: flat hard-edged 10x10 image-pixel blocks on the guide grid x=8+10k, y=2+10k. No blur, antialiasing, gradients, noise, tiny pixels or texture. Beard colours ONLY four flat neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and one-block dark outline #24161f. Reference style applies only to beard. Preserve original guide colours outside beard exactly.
Final priorities: keep attempt 3's beard look and successful tip length; lift moustache and olive gap ONE BLOCK; requested moustache LOWEST row y582-591, requested OLIVE gap y592-611, beard top y612; actual mouth bar y602-611 remains original dark olive and unobscured; all other original dummy pixels untouched. Output ONE complete edited beard-only sheet.
```

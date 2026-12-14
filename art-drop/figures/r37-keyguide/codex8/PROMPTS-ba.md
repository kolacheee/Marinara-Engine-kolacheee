# Attempt 1

Tool: built-in image_gen. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Asset: ba "short full", a beard-only game sprite sheet.
Input image 1, head-guide-key4.png, is the EDIT TARGET. Input image 2, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, four-tone locks, highlight bands and dark outline, but do not copy characters, hairstyles, faces, clothes or composition.

Edit image 1 by adding ONLY the same close, even short full beard and matching moustache to the FRONT and right-facing SIDE dummy views. The BACK view shows only beard tips if they actually protrude beyond the head outline; otherwise leave the entire back dummy unchanged. No head hair. Keep the 1536x1024 canvas, flat #FF00FF background, three existing head and neck positions, sizes, silhouettes and front/side/back order EXACTLY unchanged. Preserve all original yellow and olive dummy pixels wherever the beard does not overlay them, including the guide's existing yellow shading. Do not redraw, recolor, smooth, shade or outline the dummy.

Mandatory landmark coordinates (image pixels, inclusive):
BROW BARS: front x 248-277 and 298-327, side x 798-827, y 532-541.
EYE SQUARES: front x 248-277 and 298-327, side x 798-827, y 552-581.
MOUTH BAR: front x 268-307, side x 828-847, y 602-611.
All of these dark olive #967800 marks must remain fully visible, uncovered and pixel-for-pixel untouched. They are dummy registration marks, NOT facial features to redraw. Never add eyes, brows, nose, mouth, ears or skin. Never paint over a landmark.

Beard placement: grow from the cheeks BELOW the eye squares and from the sideburn line at the ears, down over the jaw and chin. Keep all beard away from brow bars and eye squares. The moustache sits directly ABOVE the mouth bar, only within rows y 582-601 at most; its lower edge meets y 601. Leave the entire mouth bar at y 602-611 visible. The chin beard begins directly BELOW it at y 612. Join moustache to cheek/chin beard around the sides of the mouth opening, without covering the mouth bar. Front beard symmetric about x = 288. Follow the existing jaw contour, jaw line y = 642; ba is close and even, only about ONE 10-pixel art block thick beyond the jaw, ending around y 651. Below y 642 it hangs IN FRONT of the neck as one unbroken short shape with drawn outlined tips. Never extend beyond y 760. In side view fit the existing jaw/chin profile, keeping its mouth bar x 828-847, y 602-611 fully visible. Keep the beard compact, full over lower cheeks/jaw/chin; no long goatee, no long hanging beard, no separate floating pieces.

Pixel art: every art pixel is a hard 10x10 image-pixel block aligned with the guide's existing grid (block edges x = 8 modulo 10, y = 2 modulo 10). Consistent block size, no subpixel details, blur, anti-aliasing or gradients. Shape the short beard with compact locks and calm chunky highlight bands, using exactly four hair greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and one-art-pixel dark outline #24161f around the beard and where it lies on the dummy. These are the ONLY added colors. Do not add yellow, gold, olive, skin, green, accessories or blue. Preserve the existing dummy colors as supplied.

No face, no head hair, no body, shoulders, clothes, props, ground, text, labels or extra designs. The result is the original guide with only beard ba laid over it. Output one image at original 1536x1024 resolution.
```

# Attempt 2

Tool: built-in image_gen. Edit target: `head-guide-key4.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit. Make only design ba "short full", a beard-only game sprite sheet.
IMAGE 1 (head-guide-key4.png) is the edit target, an existing 1536x1024 pixel-art guide. IMAGE 2 (style-ref-r26.png) is STYLE ONLY: borrow chunky hair clusters, compact locks, four-tone highlight bands and dark outline, never its characters, faces, head hair, clothing or composition.

CRITICAL LOCAL EDIT: preserve image 1 pixel-for-pixel everywhere except the new beard overlay. Do not regenerate, redraw, recolor, smooth, reshape, outline or reshade the dummy or background. Retain all supplied yellow and olive tones and their existing block shapes exactly. Keep the 1536x1024 canvas, flat #FF00FF background, three head/neck sizes, positions and FRONT / right-facing SIDE / BACK order. The bald skulls remain bald. Add only a close, even SHORT FULL beard plus matching moustache to the front and side views. The back view remains the original guide, with only sideburn tips allowed if they actually protrude beyond its silhouette; do not put a beard on the back of the head.

HIGHEST PRIORITY: THE EXISTING OLIVE MOUTH BARS ARE PROTECTED HOLES IN THE BEARD. All coordinates below are absolute image pixels, zero-based, inclusive.
FRONT mouth: x268-307, y602-611. SIDE mouth: x828-847, y602-611.
Every one of these pixels must remain the original solid dark olive #967800. No grey, no black, no outline, no moustache, no chin hair, no yellow and no new mouth goes inside either rectangle. Keep the entire 40x10 front bar and 20x10 side bar fully visible and unchanged.
The moustache INCLUDING ITS OUTLINE occupies ONLY rows y582-601, directly ABOVE those bars. Its bottom edge is y601. The chin beard begins at y612, immediately BELOW the bars. Put the chin beard directly below the true original bars, not below a new displaced mouth. Join cheek beard/moustache/chin only around the left and right sides of the protected mouth rectangles. There must be no added pixels on rows 602-611 between x268 and x307 in front or x828 and x847 in side. Do not outline inside those rectangles, even by one pixel.

OTHER PROTECTED LANDMARKS: leave all original #967800 marks visible and pixel-for-pixel unchanged:
BROW BARS: front x248-277 and x298-327, side x798-827, rows y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, rows y552-581.
These are registration marks on the dummy, not features to redraw. Never add eyes, brows, a nose, a mouth, ears or skin. The original dummy and marks stay intact wherever the beard does not cover it.

FULL CHEEK COVERAGE, NOT A CHINSTRAP: in the FRONT view, grow broad close beard panels over BOTH cheeks at x208-247 and x328-367 starting immediately below the eye-square level, in grid row y582-591, then continue over the jaw and into the chin. Cover the existing cheek surface in these columns; follow its stepped outline, do not make a rectangular protrusion. Do not leave those side cheeks yellow and bare. Sideburns rise to the ear line outside the protected eye columns. In SIDE view, grow an equally full cheek beard from the sideburn line at the ear down across the cheek below y582 and along the actual right-facing jaw/chin profile. This is a close short full beard, not a narrow jaw stripe, goatee or long beard. Front beard shape and shading symmetric about x=288.

LENGTH: follow the jaw line y642. Beard extends approximately ONE 10-pixel art block beyond that line, ending around y651, with compact outlined tips. Below y642 it sits IN FRONT of the neck as one connected short shape, never cut out around the neck. Do not extend to y670 or make a long beard. Absolute permitted maximum from the brief is y760, but ba must stay close to y651. Same beard in all views, only natural protruding sideburn tips visible from behind.

PIXEL STYLE: every art pixel is a flat hard-edged 10x10 image-pixel block on the existing guide grid: block boundaries x=8 modulo 10 and y=2 modulo 10. No blur, gradients, antialiasing, soft edges, texture noise, subpixel marks or varying pixel sizes. Use compact chunky beard locks and calm highlight bands in exactly these four hair greys: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline only the new beard with one-art-pixel #24161f, including where beard meets the dummy, but ALL outline obeys the protected mouth/brow/eye rectangles. These five colors are the only added colors. Preserve every uncovered yellow/olive guide pixel and every background pixel exactly; do not add new yellow, olive, gold, skin, green or blue.

No head hair, face, body, shoulders, clothing, accessories, props, ground, labels, text or extra designs. Deliver one image: the original guide with only beard ba laid over it. Recheck visually that the mouth bars remain olive on y602-611, moustache is ABOVE them on y582-601, chin is BELOW from y612, both cheeks are covered, and the rest of the dummy has not been repainted.
```

# Attempt 3

Tool: built-in image_gen. Exactly one image-tool attempt. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; beard-shape-only reference: `out/rejected/ba-attempt2.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Make ONLY ba "short full", a beard-only game sprite sheet.

INPUT ROLES:
Image 1: head-guide-key4.png is the EDIT TARGET. Keep this original image and add only the beard overlay.
Image 2: style-ref-r26.png is STYLE-ONLY reference for chunky pixel clusters, four grey tones, compact flowing locks, highlight bands and dark outline. Do not copy its characters, hairstyles, faces, clothes or composition.
Image 3: out/rejected/ba-attempt2.png is a BEARD-SHAPE-ONLY reference. KEEP its good short full beard shape: close, even, full cheek panels, connected jaw and chin, matching compact moustache, same front and right-facing side silhouette. Do not copy its repainted yellow dummy, textured colors or incorrect mouth. The base is image 1, never image 3.

MOST IMPORTANT CORRECTION: THE MOUTH BAR IS DARK OLIVE, EXACTLY LIKE THE EYE SQUARES.
Coordinates are zero-based, inclusive, in the original 1536x1024 canvas:
FRONT MOUTH BAR x268-307, y602-611 (40 pixels wide, 10 pixels tall).
SIDE MOUTH BAR x828-847, y602-611 (20 pixels wide, 10 pixels tall).
Preserve EVERY pixel of BOTH original bars as solid #967800 (RGB 150,120,0). They must be plainly visible dark olive bars between the moustache above and the chin beard below. These are protected existing dummy pixels, not mouths to redraw. Absolutely NO yellow, grey, black, beard outline or highlights inside these rectangles. Do not shift the mouth opening lower, as happened in image 3.
Moustache INCLUDING outline: rows y582-601 ONLY, immediately ABOVE each mouth bar.
Chin beard: starts y612, immediately BELOW each mouth bar.
Join moustache and cheek/chin beard around the sides of each mouth rectangle. Leave the bar itself untouched. In the front center the exact vertical sequence is GREY MOUSTACHE y582-601 / DARK OLIVE #967800 BAR y602-611 / GREY CHIN BEARD from y612. The same applies in side view at x828-847.

ALL OTHER LANDMARKS STAY UNTOUCHED, FULLY VISIBLE, EXACT #967800:
BROW BARS: front x248-277 and x298-327, side x798-827, rows y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, rows y552-581.
Never put beard on these brow or eye rectangles. They are dummy registration marks. Do not draw a face, eyes, brows, nose, mouth, skin or ears.

PRESERVE THE DUMMY EXACTLY:
Every original yellow and olive pixel not covered by the new beard stays pixel-for-pixel identical to image 1. Keep the existing flat-color blocks exactly, including their supplied yellow tones; do not repaint them, do not add highlights or shading, do not smooth, texture, relight, redraw, recolor or outline the dummy. In particular keep the bald foreheads, skull tops, exposed cheeks, ears and necks unchanged. Keep the entire back-view dummy unchanged, except tiny beard sideburn tips only if they actually stick outside its silhouette. No head hair and no beard across the back skull.
Keep the canvas exactly 1536x1024, solid #FF00FF background, all three head/neck sizes, positions and FRONT / SIDE FACING RIGHT / BACK order exactly as image 1. No body, shoulders, clothing, accessories, props, ground, text, labels or extra designs.

BEARD SHAPE:
Retain image 3's good short full beard shape, adjusted locally only to expose the true mouth bars at their original coordinates and fit the required short length. Grow evenly from cheeks below the eye squares and sideburn line at the ears, down over jaw and chin. Full cheek coverage, not a chinstrap or goatee. Front symmetric about x=288. Side follows the existing right-facing jaw/chin profile. Jaw line y642: about one 10-pixel art block of beard beyond it, ending around y651. Below y642 the short beard hangs in front of the neck as one unbroken shape with drawn outlined tips. Absolute maximum y760, but ba is SHORT. Same beard from each view; back shows only what naturally protrudes past the head outline.

PIXEL ART AND PALETTE:
Use hard, flat 10x10 image-pixel blocks on the guide grid (block edges x=8 modulo 10, y=2 modulo 10), same block size throughout. No blur, anti-aliasing, gradients, texture noise, tiny details or soft highlights. Compact locks and chunky calm highlight bands in exactly four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0. One-art-pixel dark outline #24161f around the beard and where it lies on the dummy, always OUTSIDE the protected landmark rectangles. These five colors are the only newly painted colors. No new yellow, gold, olive, skin, green or blue. Existing olive bars remain their original pixels.

Deliver ONE image, an edit of image 1 with only beard ba added. Preserve image 3's beard shape, but preserve image 1's dummy and every landmark. Final priority check: BOTH mouth bars are visible solid DARK OLIVE #967800 on y602-611, just like the eye squares, with moustache ABOVE on y582-601 and chin beard BELOW from y612; no yellow/grey replacement bars; no added dummy highlights.
```
# Attempt 4

Tool: built-in image_gen. Exactly one image-tool attempt in this run. Edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Edit ONLY image 1, head-guide-key4.png, to add ba "short full", a beard-only game sprite sheet. Image 2, style-ref-r26.png, is STYLE ONLY for chunky pixel clusters, four-tone locks, highlight bands and dark outlines. Do not copy its characters, head hair, faces, clothes or composition.

Keep the original 1536x1024 guide as the actual base. Keep its three dummy heads in exactly the original positions, sizes and FRONT / right-facing SIDE / BACK order, with the original flat #FF00FF background. All coordinates below are absolute zero-based image pixels, inclusive.

DRAW THE BEARD AS TWO SEPARATE GREY SHAPES WITH A HORIZONTAL DARK OLIVE GAP BETWEEN THEM:
(1) A compact matching grey MOUSTACHE, including its outline, in rows y582-601 ONLY.
(2) A FULL SHORT GREY BEARD covering the cheeks (sides of the face from y582 down), following the jaw, and covering the chin starting at row y612 directly under the mouth. The cheek portions flank the left and right ends of the dark olive gap.
BETWEEN THESE TWO GREY SHAPES, KEEP THE EXISTING DARK OLIVE #967800 MOUTH BAR EXACTLY AS IT IS IN THE GUIDE: FRONT x268-307, y602-611; SIDE x828-847, y602-611. These original olive pixels form the horizontal gap, flanked by beard at its left and right ends. The gap is DARK OLIVE, the same color as the eye squares. It is not yellow, grey, black, magenta or skin. Leave it untouched; do not draw a new mouth. No beard shading, highlights or outline may cross this gap. At the front center the vertical sequence is GREY y582-601, ORIGINAL DARK OLIVE y602-611, GREY CHIN from y612. The same sequence holds at the side mouth x828-847. The olive band must stay at the original y602-611, never shift down.

ALL DUMMY LANDMARKS ARE PROTECTED ORIGINAL PIXELS, fully visible and unchanged:
BROW BARS: front x248-277 and x298-327, side x798-827, rows y532-541.
EYE SQUARES: front x248-277 and x298-327, side x798-827, rows y552-581.
MOUTH BAR: front x268-307, side x828-847, rows y602-611.
All are dark olive #967800, RGB (150,120,0). Never cover or repaint any of them.

Design ba is a close, even SHORT FULL beard: broad cheek coverage below the eye squares, from the sideburn line at the ears, continuing over jaw and chin, with the separate matching moustache above the olive gap. Front cheeks include the sides outside the eye columns, x208-247 and x328-367 from y582 downward where the original cheek exists, following its contour. Do not leave bare lower cheeks as a chinstrap would. Front view symmetric about x=288. Side view follows the original right-facing jaw and chin profile. Follow jaw line y642 and extend only about one 10-pixel art block beyond it, with compact outlined tips around y651. Below y642 the chin beard hangs IN FRONT of the neck as one unbroken shape. Absolute maximum y760, but ba must be short, not a long hanging beard. BACK view: leave the original dummy unchanged; only natural sideburn tips protruding beyond its silhouette may show, usually nothing.

Draw only this beard overlay. Every yellow or olive dummy pixel OUTSIDE THE BEARD remains exactly as supplied, including the guide's existing yellow tones and blocks. Do not repaint, reshade, relight, highlight, recolor, smooth, texture or outline any exposed dummy pixel. Preserve bald skulls, foreheads, ears, uncovered face areas and necks exactly. The protected olive bars and squares are untouched even within the beard region. No face, eyes, brows, nose, mouth, ears, skin or head hair may be added. No body, shoulders, clothes, accessories, props, ground, text, labels or other designs.

Render the new beard in hard flat 10x10 image-pixel blocks, matching the guide grid: block boundaries x=8 modulo 10, y=2 modulo 10. Consistent pixel size; no blur, antialiasing, gradients, texture noise or subpixel details. Use compact chunky locks and calm highlight bands with exactly four greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0, and a one-art-pixel dark outline #24161f around the beard and where it meets the dummy. These five colors are the ONLY new colors. Outlines must stop outside every protected landmark. No new yellow, gold, olive, skin, green or blue.

Output one image at original 1536x1024 resolution. Preserve the source everywhere except the beard overlay. The central requirement is TWO GREY SHAPES separated by the untouched horizontal DARK OLIVE #967800 mouth gap at front x268-307 / side x828-847, y602-611, with beard flanking both ends.
```


# ho — exact image-tool prompt

## Attempt 1

Tool: built-in image_gen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false.

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Produce one 1536x1024 hair-only game sprite sheet for ho "orc crest". Three views in the existing order: FRONT, SIDE facing RIGHT, BACK. Do not remake the guide.

INPUT ROLES:
1. head-guide-key4.png is the EDIT TARGET and immutable base except where the new hair layer covers it.
2. style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad flowing locks, discrete highlight bands, dark outline, Octopath Traveler inspired pixel hair. Do not copy its characters, hairstyles, faces, clothes, proportions, colours or layout.
3. feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks mark the exact brow bars, eye squares and mouth bar. Fit the hair around those exact places. DO NOT copy its colours or draw its face. The edit target remains image 1, with dark olive landmark marks, NOT image 3.

DESIGN — ONLY ho "orc crest":
Sides shaved right to the skull: show stubble ONLY by leaving the existing dummy bare, with absolutely no drawn stubble, dots, skin, extra side hair or sideburns. A tall, thick central crest of hair runs continuously from the forehead, over the crown, down to the nape, then is tied into a tail at the back. A substantial upright mohawk ridge with clear swept-back locks and chunky grey highlight bands, joined to one solid flowing rear tail with outlined tapered tips. One small blue hair tie holds the tail. Show the SAME crest and tied tail from three orthographic views. Front crest is centred and symmetric about x=288; back crest follows the skull centre. Bare sides and ears remain visible. In the back view the central crest and tail cover their central strip, with shaved skull showing on both sides: this explicit shaved-sides design overrides the generic full-skull hair rule. Tail is attached, complete, unbroken, no shoulder cut-outs or gaps, no straight chopped-off bottom. All hair ends above y=960.

PIXEL-PRECISE BASE PRESERVATION:
Keep 1536x1024, original head size and location, original silhouettes, neck stubs, and flat #ff00ff background exactly. All pixels not actually occluded by the new hair/tie must be copied from image 1 unchanged. This includes every yellow/olive region, every existing flat colour block, all olive landmark pixels, and all exposed original olive outlines. The guide already has flat colour regions: preserve those very pixels, do not flatten, repaint, recolour, relight or add highlights. Never turn its dark olive outline orange-brown. Do not redraw the dummy or replace its outline with the hair outline. Original guide palette is #ff00ff, #fadc00, #967800, #e1c300, #6e5a00, #fff03c, #5f4b00, #c8aa00; retain exactly the source value at each uncovered pixel. NO new yellow, gold, olive, green or skin. The new layer is only grey hair and a blue tie; no face, eyes, brows, nose, mouth, ears, beard, horns, tusks, body, shoulders, clothes, props, floor, text or labels.

EXACT LANDMARKS — inclusive pixel coordinates, zero-based x/y:
Front brow bars x=248..277 and x=298..327, y=532..541.
Front eye squares x=248..277 and x=298..327, y=552..581.
Front mouth bar x=268..307, y=602..611.
Side brow bar x=798..827, y=532..541.
Side eye square x=798..827, y=552..581.
Side mouth bar x=828..847, y=602..611.
All these rectangles stay visible, untouched #967800 exactly as in IMAGE 1. No hair, tie or outline over ANY mark.
Forehead clearance: NO hair/tie/outline at or below y=521 in front x=238..337, or in the side view at x>=788. The front hairline including outline ends at y<=520. Leave at least one full guide block of bare forehead above brows. Crest starts on the actual forehead and flows backward, not a fringe covering the brows. In SIDE view the hair root/front edge lies directly ON the actual skull/forehead along the entire contact edge. Absolutely NO magenta slit, gap, floating band, separate hovering crest or detached hair. Overlap the skull at the root to ensure continuous contact while preserving exposed guide pixels.

LAYOUT AND GRID:
Each view stays entirely inside its own inclusive x-column: front x=60..515; side x=545..1000; back x=1020..1475. The game slices at x=528 and x=1008. Never cross these columns, and never bridge views. Keep the existing dummy centres and positions; skull top is y=462. Build new hair with hard 10x10 image-pixel art blocks matching the guide grid, whose block boundaries are x=8+10n and y=2+10n. Uniform block size everywhere, square stepped edges, no blur, no anti-aliasing, no gradients, no tiny subpixel detail. Give ONLY the added hair a one-art-pixel (10 image pixels) outline #24161f around its silhouette and against the dummy. Use exactly four hair fills #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Use only #183080, #2848c0, #6088f0 for the small tie. Hair is thick and sculpted into broad locks, not a smooth helmet or thin comb. No other designs or extra items.

Final check: one sheet; three views; tall central forehead-to-nape crest with rear tied tail; shaved sides are the unchanged dummy; olive landmark rectangles untouched; side roots touch skull; forehead limits respected; no foreign colours from placement map; no uncovered dummy pixel changed; original exposed olive outline unchanged; all art inside its own column and above y=960.
```


## Attempt 2

Tool: built-in image_gen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false. Exactly one image-tool call in this run.

```text
Use case: precise-object-edit. Make ONE edit of IMAGE 1 for ho "orc crest", a hair-only game sprite sheet. Keep the 1536x1024 canvas and the existing FRONT / SIDE FACING RIGHT / BACK dummy positions. Add ONLY the specified grey crest and blue tail band.

INPUT ROLES, in order:
IMAGE 1 head-guide-key4.png is the EDIT TARGET. Preserve this original bitmap everywhere except where the new hair or band actually covers it.
IMAGE 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, broad flowing locks, discrete highlight bands, four tones and dark outline, Octopath Traveler inspired pixel hair. Do not copy its characters, hairstyles, faces, clothes, proportions or colours.
IMAGE 3 feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks locate the brow bars, eye squares and mouth bar at their exact positions. The new layer must fit around those exact places. DO NOT COPY ITS COLOURS OR ITS FACE. The target is still IMAGE 1 with dark olive marks.

MOST IMPORTANT DESIGN CORRECTION: A NARROW UPRIGHT MOHAWK CREST, NOT A WIDE SPIKY MASS.
FRONT: a centred vertical strip ONLY 5-6 blocks wide, symmetric about x=288. Use a total crest width of 60 image pixels INCLUDING outline, within x=258..317; it may taper to fewer blocks at its tips but must never fan out beyond that strip. It stands tall above the skull, approximately from y=352 to the forehead hairline at y=511. The original skull top is y=462. Leave the shaved skull sides bare and clearly visible to both left and right of this narrow strip. No side locks, sideburns, fringe, extra hair or painted stubble. The tail is BEHIND the head and HIDDEN in FRONT: absolutely NO hair below the jaw, beside the neck, or extending below the neck in the front column. Keep the exposed neck entirely original. No visible blue band in front.
BACK: the same narrow upright strip, centred on x=1248, total crest width about 60 pixels INCLUDING outline, within x=1218..1277. Leave broad original bare skull surfaces to BOTH sides. The strip continues from the crown down the centre of the back of the skull to the nape, where a small BLUE band ties it into one complete grey tail hanging down the back, ending in drawn outlined tapered tips near y=802. The tail may be a little wider than its band but is not a broad mane. No full-skull hair coverage. Shaved sides explicitly override generic full-skull/wide-hair rules.
SIDE: show the longitudinal profile of that SAME narrow mohawk: a tall continuous swept-back crest running from the forehead hairline OVER the crown to the nape. Its root lies directly ON the head along its entire course, not floating above it. Use chunky stepped locks rising from a continuous attached root. The front root remains above the brow clearance. At the nape the crest is tied with a small BLUE band into the SAME complete, unbroken tail hanging behind the neck, with tapered tips near y=802. This is a side profile, so the crest naturally extends from front to back along the skull; its transverse width is narrow as shown in front/back.
The only stubble is the ORIGINAL DUMMY LEFT BARE: no dots, texture, skin or new colour there. Ears remain the original dummy. Only this ho design.

ABSOLUTE BASE PRESERVATION:
Copy every uncovered pixel of IMAGE 1 exactly, at the same coordinate, including original flat yellow regions, olive marks, neck and olive silhouette outline. NO rerendering, added highlights, shading, smoothing, recolouring, resizing or repositioning of the dummy. Never change the existing olive outline to orange-brown, and never replace exposed dummy outline with the hair outline. Do not repaint the guide's already existing colour regions: preserve their exact original values. Original guide colours are #ff00ff, #fadc00, #967800, #e1c300, #6e5a00, #fff03c, #5f4b00, #c8aa00. Keep the flat #ff00ff background exactly everywhere that hair does not cover. NO new yellow, gold, olive, skin, green or orange-brown.
No face, eyes, brows, nose, mouth, ears, beard, other hair, horns, tusks, body, shoulders, clothes, props, floor, text, labels or extra views.

LANDMARKS TO PRESERVE, exact inclusive zero-based pixel coordinates:
FRONT brow bars: x=248..277 and x=298..327, y=532..541.
FRONT eye squares: x=248..277 and x=298..327, y=552..581.
FRONT mouth bar: x=268..307, y=602..611.
SIDE brow bar: x=798..827, y=532..541.
SIDE eye square: x=798..827, y=552..581.
SIDE mouth bar: x=828..847, y=602..611.
Leave EVERY pixel in ALL these rectangles visible, unchanged #967800. No hair, tie or outline over them. They are dummy guide marks, not features to paint.
Forehead exclusion: NO hair/tie/outline at or below y=521 between x=238..337 in FRONT; in SIDE no hair/tie/outline at x>=788 and y>=521. Leave at least one full block above the brow bars. This crest has no fringe. In SIDE its root/front edge TOUCHES the actual forehead/skull all along its contact edge: no magenta slit, no floating crest, no gap between hair and head.

GRID, PALETTE AND COLUMNS:
Draw new art as uniform HARD 10x10 image-pixel blocks, matching the guide block boundaries x=8+10n, y=2+10n. Crisp square stepped edges; no antialiasing, blur, gradients, texture, small detail or sub-block pixels.
Hair fills: ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline ONLY the new hair/band with #24161f, one art pixel (10 image pixels) thick, including where hair meets dummy. Band: ONLY pure blues #183080, #2848c0, #6088f0 (BRIEF9 also permits #a8c0ff). No other new colours.
Keep each view entirely inside its OWN column: FRONT x=60..515; SIDE x=545..1000; BACK x=1020..1475. Game cuts are at x=528 and x=1008. Never cross or bridge columns. Nothing at or below y=960. Same head sizes, positions, outlines and view order as IMAGE 1.

Final requirements: narrow 5-6-block front/back crest; symmetric front centred on x=288; original shaved skull visible on BOTH sides; FRONT tail entirely HIDDEN with no hair below jaw; side crest rooted directly on skull; continuous forehead-to-crown-to-nape route tied into rear tail with BLUE band; olive landmarks exactly untouched; every uncovered dummy pixel and exposed olive outline identical to IMAGE 1.
```

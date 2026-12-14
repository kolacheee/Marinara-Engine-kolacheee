# Prompts — kb

## Attempt 1

Tool: built-in image_gen. Input order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Make ONE finished pixel-art bald-face sheet for design kb only.

INPUTS, in order:
1. head-guide-key4.png is the EDIT TARGET. Edit this exact 1536x1024 canvas, preserving head placement, scale, silhouettes and flat #ff00ff background.
2. style-ref-r26.png is STYLE ONLY: chunky hard pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D sprite feel. Do not copy its characters, faces, hair, clothes, bodies or composition.
3. feature-map-key4.png is the PLACEMENT MAP: it shows the exact required brow, eye and mouth blocks. Every eye block, brow block and mouth row must land on EXACTLY THE SAME IMAGE PIXELS as in this map. Do not copy its yellow colour. The edit target remains image 1; paint the entire head and neck with skin.

CHARACTER kb: same girl of about seven in FRONT, right-facing SIDE, BACK views. Completely bald: no head hair, beard, stubble, hat or accessories. Round soft cheeks, very large surprised eyes within the EXACT specified eye map, tiny nose, small OPEN surprised mouth, soft chin. Childlike, not adult. Character comes from the outline, lids/lashes and surprised open mouth, with calm small cheek shading, not hollow cheeks. No body, shoulders, clothes, props, ground, text or labels.

HIGHEST PRIORITY: Preserve the coordinate map below exactly, block for block. All coordinates are inclusive absolute image-pixel coordinates on the original 1536x1024 canvas. Every art block is exactly 10x10 image pixels. The guide grid has x block boundaries at ...238,248,258... and y boundaries at ...532,542,552.... Do not shift, rescale or recenter.
The dark olive #967800 LANDMARKS in image 1 are brow bars front x248-277 and x298-327, side x798-827 at y532-541; eye squares front x248-277 and x298-327, side x798-827 at y552-581; mouth bar front x268-307 and side x828-847 at y602-611. Paint features ON these marks, never beside or below them. Paint over every olive mark.

EXACT EYE BLOCK MAP — copy these coloured pixels' placement from image 3:
FRONT LEFT EYE:
- Lid row y552-561: x248-257, x258-267, x268-277 = dark #24161f (three blocks total).
- Top iris row y562-571: x248-257 = white glint #ffffff; x258-267 = ONE dark pupil #24161f; x268-277 = pure green #20c040.
- Bottom iris row y572-581: x248-257, x258-267, x268-277 = pure green #20c040, the entire row.
- Outer eye-white column ONLY x238-247 at y562-571 and y572-581 = #ffffff.
FRONT RIGHT EYE, IDENTICAL iris orientation, NOT MIRRORED:
- Lid row y552-561: x298-307, x308-317, x318-327 = dark #24161f.
- Top iris row y562-571: x298-307 = white glint #ffffff; x308-317 = ONE dark pupil #24161f; x318-327 = pure green #20c040.
- Bottom iris row y572-581: x298-307, x308-317, x318-327 = pure green #20c040, the entire row.
- Outer eye-white column ONLY x328-337 at y562-571 and y572-581 = #ffffff.
SIDE VIEW EYE:
- Lid row y552-561: x798-807, x808-817, x818-827 = dark #24161f.
- Top iris row y562-571: x798-807 = white glint #ffffff; x808-817 = ONE dark pupil #24161f; x818-827 = pure green #20c040.
- Bottom iris row y572-581: x798-807, x808-817, x818-827 = pure green #20c040, the entire row.
- Eye-white column ONLY x828-837 at y562-571 and y572-581 = #ffffff, toward the nose.

EACH pupil is ONE 10x10 block, never two blocks wide or tall. The iris is three blocks wide and two tall beneath the dark lid: top row WHITE / DARK / GREEN, bottom row GREEN / GREEN / GREEN. Leave the top-right iris block GREEN, do not extend the pupil over it. NOTHING white or green anywhere else: no white on the front nose-bridge sides, no extra glints, no teeth or shiny white skin. No extra black pupil blocks. Both front eyes have the same size, shape, spacing and internal arrangement, looking straight ahead.

EXACT BROWS:
- Front left x248-277 at y532-541 ONLY (three 10x10 blocks).
- Front right x298-327 at y532-541 ONLY (three 10x10 blocks).
- Side x798-827 at y532-541 ONLY (three 10x10 blocks).
Neutral grey #3a3a40 and/or #6e6e78. Not wider, not longer, at most one block thick. Do not add a fourth block at either end. No grey on other rows. A raised brow is allowed ONLY at y522-531 instead of y532-541 by the brief, but for this sheet use all three brows ON their bars at y532-541. You may shape the brow inside its specified row/span without moving or extending its blocks.

EXACT MOUTH — IMPORTANT CORRECTION:
Put the mouth ONE BLOCK HIGHER than you would naturally, OVERLAPPING AND COVERING THE OLIVE MOUTH BAR ITSELF. Its top edge is y602, NOT y612. Lips #a04848 must be IN y602-611: front x268-307, side x828-847, exactly where image 3 has red blocks. Front mouth centred on x288, within the absolute permitted range x258-317. Keep it small for kb, with a small dark open surprised opening; an OPEN mouth may extend into y612-621, but its lips must begin on and cover the mouth-bar row y602-611. Never move the entire mouth down to y612-621. The tiny nose ends ABOVE y600, never occupies the mouth bar. Mouth at most one third of face width.

GEOMETRY AND SKIN:
Keep all three heads at the original size/position/order: front, right-facing side, back. Entire skull, forehead, face, ears and jaw painted in skin, including top of bald skull. Keep skull top/sides/back exactly the guide shape. The whole head including dark outline stays inside guide yellow silhouette plus at most one block. Small ears must not extend past guide ears. From ears down, every face narrows toward its chin; no square jaw, bulging jowls or wider cheeks. Front geometry symmetric about x288, with identical ears, centred nose and mouth (eye glints follow identical non-mirrored map above).
Chin/jaw ends exactly at original head/neck junction, never lower; front jaw line y642. Preserve the side guide's stepped jaw/neck junction. Back view is bald back of head, both ears and neck ONLY, no face.
Paint neck stubs as skin with exactly their original position, width, length and straight bottom edge. Shadow band directly under jaw, lighter lower down, dark outline down neck sides but NO outline across bottom. Plain neck: no dots, dimples, creases or lines. No shoulders.
Calm simple bald-skull shading: base with one highlight area, no shiny white spot, veins or skull wrinkles. Cheek modelling only #a16353 in small calm shapes: NO hollow-cheek blocks or dark cheek patches.

PALETTE ONLY:
Background #ff00ff.
Skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly (not cheek patches).
Brows #3a3a40 and #6e6e78 only.
Iris #20c040; eye white/glint #ffffff only in the specified eye blocks.
Lashes, pupil, upper lid, outline #24161f. Lips #a04848.
No yellow, gold or olive ANYWHERE in the finished head or neck. All guide marks are painted over.
Hard-edge pixel art only, identical 10x10 block scale throughout; no blur, antialiasing, gradients, texture noise or subpixel detail. You may shape brows/lids/mouth for the character INSIDE their prescribed rows and add lashes, tiny nose and calm lines/shading around them, but never displace a required eye/brow block or the mouth row.
Output the complete unchanged-size 1536x1024 sheet. Do not crop or enlarge the heads.
```

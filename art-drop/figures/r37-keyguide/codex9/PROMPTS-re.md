# Prompts — re antlers

## Attempt 1

Built-in image tool. Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Asset: re "antlers", an ornament-only pixel-art game layer shown on the unchanged dummy guide in three views.

INPUT ROLES AND PRIORITY:
Image 1, head-guide-key4.png, is the ONLY EDIT TARGET. Preserve this raster exactly outside the added antler silhouettes.
Image 2, style-ref-r26.png, is STYLE ONLY: chunky readable pixel clusters, four-tone modelling and dark outlines. Do not copy its characters, hair, faces, clothes, proportions, colours or layout.
Image 3, feature-map-key4.png, is a PLACEMENT MAP ONLY. Its coloured blocks locate future brows, eyes and mouth at their exact positions. The antler layer must fit around/above those exact places. Do NOT copy any colours or facial features from this map; the output retains Image 1's dark olive landmark bars/squares.
BRIEF9 ornament rules take precedence over hair rules: this is antlers only, not a wig; keep the bare skull visible between the antlers. Ignore every other design.

ONLY CHANGE:
Add a matched pair of SMALL branching fae/druid antlers, THREE clear terminal tines on EACH antler, in all three views: FRONT, SIDE FACING RIGHT, BACK, in the existing left-to-right order. Show the same pair consistently from all directions; in profile the farther antler can overlap naturally but the nearer three-tined silhouette must remain legible. Draw each antler complete from its root planted on the skull through the branches to outlined tips. Compact branching antlers, not tall crown horns, ram curls, a headdress, a band or hair. Each beam rises and branches up/outward with three distinct tips. Front pair symmetric about x=288, back pair correspondingly symmetric about x=1248. Keep the antlers small relative to the heads, approximately 90-120 image pixels high above their roots, with chunky readable branching.

EXACT CANVAS AND GRID:
Keep 1536x1024 pixels. Background remains flat #ff00ff. Original heads and neck stubs keep precisely their size, shape and coordinates: front original occupied bbox x188-387 y462-721; side x678-877 y462-731; back x1148-1347 y462-721 (inclusive). No shifting, scaling, recentering or rerendering of the dummy. Use hard 10x10 image-pixel art blocks aligned to the guide grid: cell origins x=8+10k, y=2+10k. One art-pixel outline is 10 image pixels thick. No fine subpixel texture, antialiasing, blur, gradients or soft edges.

ROOTS AND ATTACHMENT:
Antlers grow from skull ABOVE the brow bars, visible as separate complete ornaments with roots on the skull. Front roots may sit on the upper-left and upper-right skull slopes near x238-257 y472-491 and x318-337 y472-491; extend continuously upward from those roots into the space above the head. Back roots correspond near x1198-1217 and x1278-1297 at y472-491. In the right-facing profile, plant the visible root on the upper skull near x778-807 y462-481, with the farther root projected naturally behind it. These root regions are on the actual guide, not hovering outside it. In side view the base lies ON and overlaps/touches the skull: no magenta slit, no floating stalk, no gap between root and head. Do not join the antlers with a band. Leave a bare yellow crown between roots.

PROTECTED LANDMARKS: all coordinates inclusive, zero-based image pixels.
- Front brow bars: x248-277 and x298-327, y532-541.
- Side brow bar: x798-827, y532-541.
- Front eye squares: x248-277 and x298-327, y552-581.
- Side eye square: x798-827, y552-581.
- Front mouth bar: x268-307, y602-611.
- Side mouth bar: x828-847, y602-611.
Every pixel in these rectangles must remain original dark olive #967800, visible and completely untouched. Do not outline, replace, shift, repaint or cover them. The placement-map features demonstrate these positions only.
BRIEF8 forehead clearance: no ornament pixels at or below y521 within front x238-337, or at/right of x788 in the side-view facial region. Keep at least one full block clear above brow bars; roots finish high on the skull. Nothing below y960.

COLOUR AND STYLE:
Antlers use ONLY the four blue-family colours #183080, #2848c0, #6088f0, #a8c0ff, plus outline #24161f. Four flat tones in broad chunky clusters; dark 10-pixel outline around the antlers including where roots overlap the dummy. No grey, brown, bone, gold or skin colours. No other objects.

CRITICAL PIXEL-PRESERVATION:
Treat Image 1 as a locked raster and add ONLY the antler silhouettes. Every original pixel that an antler does not cover must stay at its exact original RGB value and exact coordinate, including all yellow head blocks, olive shading blocks, neck stubs, ears, outlines and olive marks. The source already has multiple flat block colours: preserve those existing blocks verbatim; do not flatten them to one new colour, smooth them, add highlights, alter shading or redraw them. Do not repaint the dummy even if it looks stylised. Keep all original magenta outside the antlers unchanged. Add no eyes, brows, nose, mouth, skin, ears, beard, other hair, body, shoulders, clothes, props, floor, text or labels. Output just the original guide with the blue three-tined antler pair added on each head.
```

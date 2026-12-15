# Attempt 1

Built-in image tool; one call. Input order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). `transparent_background=false`. Exact prompt:

```text
Use case: precise-object-edit.
Create ONE edited sprite sheet for ec "half-elf", an EARS-ONLY layer on the existing dummy.

INPUT ROLES AND PRIORITY:
Image 1, head-guide-key4.png, is the EDIT TARGET. Keep its exact 1536x1024 canvas, head positions, scale, silhouettes except the replaced ears, and existing pixel colours.
Image 2, style-ref-r26.png, is STYLE ONLY: chunky deliberate pixel clusters, economical four-tone modelling and dark outlines in an HD-2D/Octopath-like pixel-art idiom. Do not copy any character, face, hair, clothes, pose or layout.
Image 3, feature-map-key4.png, is a PLACEMENT MAP ONLY. Its brows, eyes and mouth illustrate the exact reserved locations around which the ear layer must fit. DO NOT copy its colours or render its facial features. The edit target remains Image 1, with olive bars and squares, not the coloured map.
BRIEF9 ornament rules take precedence over hair-sheet rules: ears are the sole permitted skin-coloured layer here. Produce only design ec, no other designs.

DESIGN:
Same modest half-elf ears shown in three views in the existing order: FRONT at left, SIDE FACING RIGHT at centre, BACK at right. ec is the dummy ear with a SHORT pointed tip, only ONE OR TWO art blocks (10-20 image pixels) longer than the existing ear. Keep the ordinary small ear body and add a compact slightly upward/backward point. Not long elf ears, not drooping ears, not enormous goblin leaf ears. Replace the dummy's ears in place; each whole drawn ear includes its root and any portion that hair would hide. No hair is present. The ear grows outward from the original ear location and is attached directly to the skull.

PLACEMENT in zero-based image pixels, all bounds inclusive:
Guide art-grid boundaries are x=8+10n and y=2+10n. Every new art pixel must be exactly a flat 10x10 image-pixel square on this grid.
Front existing ear regions are approximately x188-217 and x358-387, y542-591. Replace these with full small ears; short outer tips may extend to x168-187 on the left and x388-407 on the right, no farther. Ear roots stay at the same lateral head edges. Mirror the front ear silhouettes about the guide centre x=288 (pixel-pair mirror x'=575-x). Do not grow ears into the eye columns.
Side facing right: the visible ear belongs ON the lateral skull behind the eye, in the existing ear area around x738-777, y542-591; a short backward/upward point may reach x718-737, y532-551. Keep it small, seated on the head, not floating outside it. There must be no magenta slit, no empty gap and no detached outline between the ear root and the yellow skull. Do not relocate the ear to the nose or the rear outer edge of the head.
Back existing ears are approximately x1148-1177 and x1318-1347, y542-591. Show the same short ears from behind, growing from those roots, with tips extending just 10-20 pixels outward (no farther than x1128 on the left or x1367 on the right). Keep the entire back of the yellow skull exposed and unchanged.

PROTECTED LANDMARKS -- PRESERVE EVERY PIXEL EXACTLY AS IMAGE 1:
All these rectangles stay solid dark olive #967800, unshifted, unresized, uncovered.
Front brow bars: x248-277 and x298-327, y532-541.
Front eye squares: x248-277 and x298-327, y552-581.
Front mouth bar: x268-307, y602-611.
Side brow bar: x798-827, y532-541.
Side eye square: x798-827, y552-581.
Side mouth bar: x828-847, y602-611.
Do not turn these markers into brows, eyes, pupils, a mouth or any face detail. These are dummy guide marks.
The reserved forehead corridor stays clear: no layer at or below y521 between x238 and x337 in the front; no layer right of x788 at those rows in the side. Ears may extend down only at their lateral attachment areas, outside these facial columns. All brow/eye/mouth marks remain visible.

COLOUR AND PIXEL STYLE:
Use exactly these FOUR skin tones to shade the ears: #ecc69f, #dfab7d, #a16353, #673333. They are the ear layer's four-tone palette, not four separate rows of heads. Use a one-art-pixel (10 image pixels) dark outline #24161f around each ear, including its boundary against the dummy where visible. Use compact flat clusters for outer rim, inner ear fold and shaded root. No blue, grey, yellow, olive or green in the NEW ear artwork. Do not add jewellery.
Hard 10x10 blocks only. No small pixels, antialiasing, blur, smooth gradients, texture, soft shadow or glow.

CRITICAL SOURCE-PIXEL LOCK:
This is a minimal local ear edit, not a re-render of the sheet. Every source pixel not covered by an ear MUST remain exactly its original RGB value and original coordinate. This includes all existing yellow areas, existing yellow highlight/shadow blocks, olive outline blocks, olive neck stubs, and the protected landmarks. Although the guide is a yellow/olive dummy, it already has several flat source tones: preserve them as-is, do not flatten, recolour, shade, relight, improve or reinterpret them. Do not add new highlights or outlines around the head or neck. Preserve the source background as exact flat #ff00ff everywhere outside the ear additions. Do not copy background texture from Image 2.
Keep the head tops at y462, original chin/jaw shapes, and original neck stubs unchanged. No moving, scaling, recentering, cropping or enlarging of any head or of the canvas.
Draw ONLY the ec ears on the guide. No face, new eyes/brows/mouth/nose, head hair, beard, horns, tusks, body, shoulders, clothes, props, labels, text, frame or watermark. Nothing may be added at or below y960. Preserve all remaining magenta space.
Return one 1536x1024 image.
```

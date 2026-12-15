# Attempt 1

Tool: built-in image_gen. Input order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map). transparent_background=false.

Exact prompt:

```text
Use case: precise-object-edit.
EDIT IMAGE 1 ONLY: head-guide-key4.png. Make the ed "goblin" EARS-ONLY layer on its existing dummy heads. Return the complete original 1536x1024 canvas with just the ears added/replaced. This is a surgical pixel-art overlay edit, not a redraw of the sheet.

INPUT ROLES, in attachment order:
1. head-guide-key4.png = the EDIT TARGET, exact geometry and original pixels to preserve.
2. style-ref-r26.png = STYLE ONLY: chunky deliberate pixel clusters, four-tone modelling and dark outlines in an Octopath Traveler HD-2D sprite style. Do not copy its characters, faces, hair, clothing, accessories, colours or composition.
3. feature-map-key4.png = PLACEMENT MAP ONLY. Its brows sit exactly on brow bars, eyes on eye squares, mouth on mouth bar. The ear layer must fit around those exact facial feature places so it can overlay any face. DO NOT copy the map's colours or draw its features. Image 1 remains the edit target.

DESIGN ed ONLY:
Very large, WIDE goblin ears standing out SIDEWAYS like broad leaves, nearly as tall as the head side. This is one ear design shown FRONT, SIDE FACING RIGHT, BACK in that exact left-to-right order, with the original heads fixed in position and size. Front and back show the pair; side shows the same ear in profile, attached to the lateral skull and projecting backward (left on this right-facing profile). Broad fleshy leaf planes, strong sideways pointed tips, wide rounded/tapered lower lobes and restrained inner-ear folds, rather than narrow elf spikes. Draw the WHOLE ear, including parts that hair could later hide; there is no hair here.
Ears replace the dummy's little ears: roots sit at the original ear sites and the ears grow outward. Front existing ear areas are around x188-217 and x358-387, y532-591; back around x1148-1177 and x1318-1347, y542-601. Preserve the skull, jaw, crown and neck. Aim for broad ears about 150-170 image pixels tall against the roughly 180-pixel-tall head. A reasonable front extent is x78-217 left and x358-497 right, around y472-631; back analogous x1038-1177 and x1318-1457, around y472-631. These are size/placement envelopes, not rectangular silhouettes: draw stepped organic leaf shapes. Front ear geometry must be symmetric about x=288 (pixel centres mirror as x -> 575-x). Back ear pair centred on x=1248.
SIDE: root at the lateral ear site behind the eye, approximately x728-767, y542-591, and broad ear extending left/backward approximately toward x598, with height around y472-631. The root must lie directly ON and overlap the skull at the ear site; absolutely no magenta slit, detached floating ear, or gap between ear and skull. Keep the profile forehead, nose, jaw and marks unchanged.

PIXEL LANGUAGE AND PALETTE:
Every new art pixel is a hard 10x10 image-pixel block on the existing guide grid: cell boundaries x=8+10n, y=2+10n. Uniform block size, stepped edges only, no antialiasing, blur, gradient, texture, tiny subpixels or softened edges. One-art-pixel (10 image pixels) outline #24161f around each ear, including its boundary where it lies on the dummy. Ear fill uses exactly these FOUR skin tones as a single four-tone palette: #ecc69f highlight, #dfab7d base, #a16353 shadow, #673333 deepest fold. This is not four repeated sheets or four skin-coloured heads. Only the ears use skin colours. No blue, grey, green, additional skin shades or other new colours. Preserve original guide colours outside the drawn ears.

ABSOLUTE LANDMARK PROTECTION, coordinates inclusive, zero-based x/y:
ALL the original dark-olive #967800 brow bars, eye squares and mouth bars remain fully visible, pixel-for-pixel untouched:
FRONT left brow x248-277 y532-541; right brow x298-327 y532-541.
FRONT left eye square x248-277 y552-581; right eye square x298-327 y552-581.
FRONT mouth bar x268-307 y602-611.
SIDE brow x798-827 y532-541.
SIDE eye square x798-827 y552-581.
SIDE mouth bar x828-847 y602-611.
Fit the ear layer around these exact positions; never paint over, shift, reinterpret, shade or outline these marks. No eyes, eyelids, pupils, brows, nose, mouth or any face drawing. The olive blocks are guide marks, not features to be rendered.
Keep the entire central front face corridor x238-337 from y521 downward unchanged. In side view keep the face region x789 and greater from y521 downward unchanged. Ears may extend below brow level ONLY beside the face, outside the protected eye columns. No fringe exception applies. No new forehead decoration.

CRITICAL SOURCE-PIXEL LOCK:
Every pixel not actually covered by an ear MUST remain exactly the corresponding Image 1 pixel. Do not regenerate, recolour or relight the dummy. The source already has flat yellow/olive colour regions; preserve each original region exactly, including its existing brighter blocks. Add no new highlight, shade, border or contour to the skull, jaw, forehead or neck. Preserve existing source colours exactly: #fadc00, #fff03c, #e1c300, #c8aa00, #6e5a00, #967800, #5f4b00 wherever present and not under an ear. All uncovered neck pixels stay untouched. Keep the background exactly flat #ff00ff, the canvas 1536x1024, all head positions, scales and silhouettes unchanged except the intended replacement ears. Original head tops are at y462; front/back jaw ends near y641, side near y651; necks end y721 front/back and y731 side. Do not move them.
Draw ONLY these goblin ears. No hair, beard, horns, tusks, jewelry, body, shoulders, clothes, props, floor, labels, text, swatches or extra designs. Nothing added below y960. Preserve all original empty magenta space. Output the raw edit at the original size.
```

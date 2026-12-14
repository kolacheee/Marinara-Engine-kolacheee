# Prompts — n3 tails

Built-in image tool; four edit attempts. Each attempt used the original guide as the edit target and the style image as a style-only reference. No generated attempt was supplied as the edit target.

Inputs, in order:
1. `head-guide-key3.png` — edit target.
2. `style-ref-r26.png` — style-only reference.

Tool arguments for every call: `referenced_image_paths` contained the two absolute input paths above; `transparent_background: false`. No output cleanup, resizing, palette snapping, or compositing was performed.

## Attempt 1 — rejected

```text
Use case: style-transfer. EDIT the first attached image head-guide-key3.png in place. The second attached image style-ref-r26.png is STYLE ONLY: chunky pixel clusters, 4 tones per material, big flowing hair locks and highlight bands, thick brows, dark outline, Octopath Traveler HD-2D sprite drawing. Do not copy any reference character, hairstyle, face, pose, body or clothes.

Create design n3 "tails": the SAME adult young woman in FRONT, right-facing SIDE, BACK, in that exact left-to-right order. Two long high ponytails tied with pure-blue ribbons, swinging out wide and down past the neck; blunt straight fringe. Large bright green eyes, thick brows, nose hint, open cheerful mouth. Side has one eye, brow, profile nose and open cheerful mouth. Back is hair only. Hair silhouette at least 1.4 times head width, large flowing locks, all hair fully drawn uninterrupted without shoulder gaps. Front tails hang freely left and right of neck; back hair covers neck and continues downward as a connected solid mass; side tails fall behind neck. Same hairstyle from all three angles.

STRICT IN-PLACE GEOMETRY: output exactly 1536x1024. Preserve all original empty canvas and flat solid #FF00FF background. Heads stay at their exact original sizes and locations, leaving the large empty upper canvas. Original left/front skull spans about x188–388 and y462–642, center/profile x678–878 and y462–652, right/back x1148–1348 and y462–642. Hair may expand out from these but NEVER move, shrink or enlarge skulls/faces. PAINT OVER EVERY yellow HEAD pixel including ears and jaw with skin or hair. Chin ends ON the original yellow/olive boundary, front at y642, side at y652; dark chin/jaw outline closes there, never lower.
PAINT OVER EVERY olive NECK pixel in skin matching face. Front neck occupies original x248–328 to y722; side x718–808 to y732; back x1208–1288 to y722 (may be covered by back hair). Preserve the exact stub contour, position, width, length and straight bottom. Neck shadow band directly under jaw, lighter lower down, dark outlines on its two sides, NO outline across bottom. Plain neck: NO dot, dimple, crease, line, jewelry. Hair can hang over neck. No body, shoulders, clothes, props, ground, labels or extra objects.

PIXEL GRID: every art pixel is a hard-edged uniform 10x10 image-pixel square matching the guide grid, including eyes, face, outline and ribbons. One-art-pixel dark outlines. No fine subpixel details, blur, anti-aliasing, gradients, texture, lighting effects or smooth curves.
EXCLUSIVE PALETTE: skin exactly #ecc69f #dfab7d #a16353 #673333 (last sparingly). Hair neutral greys exactly #3a3a40 #6e6e78 #a4a4ae #d8d8e0. Irises #20c040; eye whites #ffffff; lashes, thick brows and ALL outlines #24161f; lips #a04848. Ribbons only blues #183080 #2848c0 #6088f0. Background #FF00FF only. NO yellow, gold or olive anywhere, no leftover guide colors. Preserve canvas and mannequin placement above all. Return just the edited image.
```

## Attempt 2 — rejected

```text
Use case: style-transfer. EDIT the first attached image head-guide-key3.png in place. The second attached image style-ref-r26.png is STYLE ONLY: chunky pixel clusters, 4 tones per material, big flowing hair locks and highlight bands, thick brows, dark outline, Octopath Traveler HD-2D sprite drawing. Do not copy any reference character, hairstyle, face, pose, body or clothes.

Create design n3 "tails": the SAME adult young woman in FRONT, right-facing SIDE, BACK, in that exact left-to-right order. Two long high ponytails tied with pure-blue ribbons, swinging out wide and down past the neck; blunt straight fringe. Large bright green eyes, thick brows, nose hint, open cheerful mouth. Side has one eye, brow, profile nose and open cheerful mouth. Back is hair only. Hair silhouette at least 1.4 times head width, large flowing locks, all hair fully drawn uninterrupted without shoulder gaps. Front tails hang freely left and right of neck; back hair covers neck and continues downward as a connected solid mass; side tails fall behind neck. Same hairstyle from all three angles.

STRICT IN-PLACE GEOMETRY: output exactly 1536x1024. Preserve all original empty canvas and flat solid #FF00FF background. Heads stay at their exact original sizes and locations, leaving the large empty upper canvas. Original left/front skull spans about x188–388 and y462–642, center/profile x678–878 and y462–652, right/back x1148–1348 and y462–642. Hair may expand out from these but NEVER move, shrink or enlarge skulls/faces. PAINT OVER EVERY yellow HEAD pixel including ears and jaw with skin or hair. Chin ends ON the original yellow/olive boundary, front at y642, side at y652; dark chin/jaw outline closes there, never lower.
PAINT OVER EVERY olive NECK pixel in skin matching face. Front neck occupies original x248–328 to y722; side x718–808 to y732; back x1208–1288 to y722 (may be covered by back hair). Preserve the exact stub contour, position, width, length and straight bottom. Neck shadow band directly under jaw, lighter lower down, dark outlines on its two sides, NO outline across bottom. Plain neck: NO dot, dimple, crease, line, jewelry. Hair can hang over neck. No body, shoulders, clothes, props, ground, labels or extra objects.

PIXEL GRID: every art pixel is a hard-edged uniform 10x10 image-pixel square matching the guide grid, including eyes, face, outline and ribbons. One-art-pixel dark outlines. No fine subpixel details, blur, anti-aliasing, gradients, texture, lighting effects or smooth curves.
EXCLUSIVE PALETTE: skin exactly #ecc69f #dfab7d #a16353 #673333 (last sparingly). Hair neutral greys exactly #3a3a40 #6e6e78 #a4a4ae #d8d8e0. Irises #20c040; eye whites #ffffff; lashes, thick brows and ALL outlines #24161f; lips #a04848. Ribbons only blues #183080 #2848c0 #6088f0. Background #FF00FF only. NO yellow, gold or olive anywhere, no leftover guide colors. Preserve canvas and mannequin placement above all. Return just the edited image.

CRITICAL GEOMETRY CORRECTION FOR THIS ATTEMPT: The face must NOT be pushed downward by fringe. Fit the face into the ORIGINAL yellow mask. Front eyebrows near y532, eyes near y552, nose near y582, cheerful open mouth near y602–622, chin and jaw outline at y632–642. Front face is centered x288; do not lower or narrow the head. Front neck begins y642, with its lower section x248–328 and ends EXACTLY y722. Profile eye near y542–562, nose at x858–878 near y572, mouth near y602–622, chin outline at y642–652. Side neck ends y732. Top of skull y462. Blunt fringe should end near y522–532, NOT y562. These are small sprites in the lower half of a large empty magenta canvas. Paint guide shapes IN PLACE. Do not redesign proportions to make larger faces. Strict nearest-neighbor 10px blocks, not approximately pixelated edges. Keep background truly flat #FF00FF.
```

## Attempt 3 — rejected

```text
EDIT image 1, the three yellow mannequin heads with olive necks, directly in place. Image 2 is ONLY a pixel-art rendering style reference, never a character or composition reference. Output same 1536x1024 canvas, flat #FF00FF.

Create n3 "tails": same adult young woman seen FRONT / right-facing PROFILE / BACK at the guide's original positions and scale. Long high twin ponytails tied with blue ribbons, sweeping wide and down past the neck, blunt straight fringe. Large bright green eyes, thick brows, open cheerful mouth. Side one eye and profile nose/mouth; back hair only.

The PRIMARY requirement is EXACT GUIDE ANATOMY: yellow shape is the entire skull/face, olive shape is ONLY neck. Recolor/paint both shapes without moving them. Do not let the face extend into the olive mask. In the front the chin ends at the original yellow edge y642, leaving the full original neck visible from y642 to722; profile chin ends y652 leaving neck to732. Keep front neck x248–328, profile neck x718–808, back neck x1208–1288, same contours, no widening, no shortening. Face must fill yellow head width rather than becoming narrower. Place front fringe high, ending y512–522, eyes y542–562, nose y582, open smile y602–612, chin y632–642. Close the jaw with a dark outline exactly there. Shadow band under jaw, lighter lower neck, dark sides, straight bottom with NO bottom outline. Plain neck with no marks, creases, dots, dimples.

Paint ALL yellow and olive away. Palette ONLY: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040, whites #ffffff; all outlines brows lashes #24161f; lips #a04848; blue ribbons #183080 #2848c0 #6088f0. NO yellow gold or olive.
Style: hard-edged uniform 10x10 pixel blocks on original guide grid, four solid tones per material, chunky flowing locks and highlight bands, 10px dark outline. Absolutely no anti-aliasing, blur, gradients or tiny pixels. Hair silhouette at least 1.4x skull width. Hair complete and uninterrupted; no shoulder-shaped cutouts: front tails freely either side of neck, back covers neck with connected solid hair mass, side falls behind neck. No shoulders, torso, clothes, props, ground, text. Keep upper half of canvas empty. Do not enlarge or move the heads. Return the raw edited image.
```

## Attempt 4 — selected raw result

```text
Edit head-guide-key3.png (image 1) directly. Keep its exact 1536x1024 canvas, magenta #FF00FF background, original head size and original position. Image 2, style-ref-r26.png, is STYLE ONLY for chunky pixel clusters, 4 flat tones per material, flowing locks with highlight bands and dark outlines. DO NOT use its characters, faces, hairstyles, bodies or proportions.

The guide's bright yellow heads and dark olive necks are placeholders. PAINT OVER BOTH WITHOUT MOVING THE BOUNDARY BETWEEN THEM. Chin and jaw end EXACTLY where yellow meets olive. Treat this as a locked anatomical template. Front skull/face retains its entire guide width and extends from y462 to y642, NOT to y670. A dark jaw outline must sit at the original boundary y632–642. Front face is centered x288; do not make a narrower face centered elsewhere. The whole front neck stub stays visible in exactly its original shape from y642 to722, skin colored. Right-facing profile skull ends at y652; its skin neck ends at y732. Back skull stays in its guide position and is covered with hair. Don't lower face features to fit bangs: put the bangs higher on the skull. Front eyes around y542, smile around y602.

DESIGN n3 ONLY: adult young woman, two LONG HIGH TAILS tied with BLUE RIBBONS, swing wide and down well past neck; BLUNT STRAIGHT FRINGE. Large bright green eyes with thick dark brows, tiny nose hint, open cheerful mouth. Left FRONT full face; middle SIDE facing RIGHT with one eye, brow, profile nose and mouth; right BACK hair only. Same hair from all three angles. Draw complete long hair as uninterrupted shapes: front two tails either side of neck, side hair falls behind neck, back hair COVERS the entire neck and continues down as ONE SOLID CONNECTED MASS with both high tails visible. No gap or cutout where shoulders would be. Hair at least 1.4x skull width and with a one-block dark outline.

Neck uses face skin tones, original stub width length and position, straight bottom. Clear shadow band immediately under jaw, lighter lower down, dark side outlines, NO outline across bottom. Plain neck, no dots dimples creases lines or jewelry.
STRICT PIXEL ART: every art pixel exactly 10x10 image pixels matching guide grid. Coarse blocks on face too. Hard edges, no blur, no anti-aliasing, no gradients. Use ONLY skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lashes brows outlines #24161f; lips #a04848; blue ribbons #183080 #2848c0 #6088f0. Background #FF00FF. NO YELLOW, GOLD OR OLIVE. Paint every placeholder pixel. No body, shoulders, clothes, props, ground or text. Keep the big empty upper canvas. Return only the edited image.
```



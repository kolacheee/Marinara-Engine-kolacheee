# n1 crown — prompts

Tool: built-in image_gen.imagegen, edit mode. Four calls total; no CLI fallback.

Every call used these two original inputs in this order:
1. `head-guide-key3.png` — edit target and geometry.
2. `style-ref-r26.png` — style-only reference.

Every call set `transparent_background: false`. All outputs were retained without resizing, palette snapping, or cleanup. Attempt 4 is the selected raw result at `out/n1.png`; attempts 1–3 are in `out/rejected/`.

## Attempt 1

```text
Use case: style-transfer. EDIT the first attached image head-guide-key3.png; do not generate a different composition. The second attached image style-ref-r26.png is STYLE ONLY: chunky pixel clusters, 4 tones per material, large flowing locks with highlight bands, small dark eyes with thick brows, dark outline. Do not copy its people, faces, hairstyles, bodies or clothes.

Create design n1 "crown" only: the SAME middle-aged woman shown FRONT, right-facing SIDE, BACK, exactly on the three guide heads. Thick braid wrapped around the head as a crown, loose wisps at temples, small knot at back. Round cheeks, laugh lines, warm closed smile. Front full face with eyes, brows, nose hint, closed mouth; side one eye, brow, profile nose and closed mouth; back hair only.

Preserve the guide's 1536x1024 canvas, flat #FF00FF background and exact head/neck sizes and positions. Do not enlarge, move, or lower the underlying face. Head centers approximately x288, x768, x1248. Original skull begins y462; front/back jaw ends at y642, side at y652. Chin must sit ON that yellow-to-olive jaw boundary, never below. Replace EVERY yellow/gold head pixel and olive neck pixel. Close chin and jaw with a dark outline. Hair may extend beyond the skull and must be big and stylized, at least 1.4 times the original head width (roughly 280 image pixels wide per crown), with clear interwoven braid locks and a 10-image-pixel dark outer outline.

Paint each olive neck stub in the same skin colors as its face, preserving its exact silhouette: front x248..327 bottom y722, side x718..807 bottom y732, back x1208..1287 bottom y722 (exclusive bottom boundaries). Keep original narrower top portions and same width and length. Clear shadow band directly under chin/jaw, lighter skin lower down, dark outline on neck sides only. Straight bottom edge WITHOUT horizontal outline. Absolutely plain neck: no dots, dimples, creases, decorative marks or lines. No shoulders, body, clothes, props, ground, text, labels or extra sprites. At nape, the hair covers the neck or ends at a clean outlined edge above it, with skin below. Any hanging hair must be continuous and complete, with no gaps or shoulder-shaped cutouts.

Exact palette only:
skin #ecc69f #dfab7d #a16353 #673333 (last used sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris pure green #20c040; eye whites #ffffff;
lashes, brows and ALL outlines #24161f; lips #a04848.
Any hair tie, if used, pure blues only #183080 #2848c0 #6088f0.
Background #FF00FF.
No yellow, gold or olive anywhere.

Hard-edged pixel art on the guide's existing grid: each art pixel is a uniform 10x10 image-pixel square, face and hair included. No smaller detail pixels, anti-aliasing, blur, gradients or soft shading. Octopath Traveler HD-2D sprite aesthetic rendered as strict chunky pixels. Keep abundant original magenta empty space and the original FRONT / RIGHT SIDE / BACK order. Output only the edited image.
```

## Attempt 2

```text
EDIT IMAGE 1 IN PLACE. Image 1 is the exact mannequin geometry; image 2 is ONLY the chunky shading style. This is design n1 crown from the specification below.

CRITICAL: PAINT INSIDE THE EXISTING YELLOW FACE AND OLIVE NECK SHAPES. Do not redraw them at a new scale or position. Every original yellow pixel becomes skin or hair. Every original olive neck pixel becomes skin. Do not extend skin outside those silhouettes. Original FRONT chin ends at y641, neck ends at y721; SIDE chin ends at y651, neck ends at y731; BACK neck ends y721. Keep these coordinates exactly. Front neck widest extent x248 to327; side x718 to807; back x1208 to1287. No skin below these bottoms or outside these widths. Front/back head center x288/x1248, side x768. Canvas exactly 1536x1024. Background stays pure #FF00FF.

Draw ALL details on the existing coarse grid of exactly 10x10 image-pixel blocks: nose is about one block, eye about two blocks, brow about three blocks. A dark outline is one block thick. Use ONLY flat solid blocks. No fine details, no fuzzy texture, no subpixels, no anti-aliasing. A face is only about 18 blocks tall. The original face size MUST stay unchanged. Preserve front, right profile, back order.

The same middle-aged woman in all three views: round cheeks, small dark green eyes, thick brows, one-block laugh-line hints, warm CLOSED smile. N1 hairstyle: thick GREY braid wrapped round skull like a crown, temple wisps, small knot at back. Oversized hair at least 1.4x skull width, about 28 blocks wide. The braid is a sequence of bold interwoven locks with blocky highlight bands. Hair outline dark #24161f. No bangs hiding all forehead, no different hairstyles in each view. Back face has hair only. Nape hair ends with clean dark edge and exposed skin below. Hair complete without gaps.

Skin flat palette exactly #ecc69f #dfab7d #a16353 #673333; hair flat neutral greys exactly #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040, whites #ffffff; outlines, brows and lashes #24161f; lips #a04848. Optional tie blues only #183080 #2848c0 #6088f0. NO OTHER COLORS, especially no remaining yellow/gold/olive.

Close chin with a dark outline ON the original jaw line, never below. Neck exactly the original stub silhouette, same length and width, plain skin, dark shadow band directly under jaw and lighter lower down. Dark outline along sides but NO line along its straight bottom edge. No dot, crease, dimple or line on neck. Do not add a body, shoulders, clothing, props, ground, labels, or text. Do not copy any person or hairstyle from image 2; copy only its drawing manner. Output the raw edited 1536x1024 image.
```

## Attempt 3

```text
Use case: style-transfer. Make an exact in-place pixel-art EDIT of head-guide-key3.png (first image). Use style-ref-r26.png (second image) as STYLE ONLY, never as geometry or character reference.

Keep the exact guide canvas 1536 by 1024 and its flat #FF00FF field. Treat the yellow heads and olive neck stubs as immovable masks. Recolor and detail those masks, then add oversized hair outside the head masks. Do not shift, scale, widen or lengthen any face or neck. All remaining yellow and olive must be painted over.

DESIGN n1 CROWN: one middle-aged woman, round cheeks, laugh lines and a gentle warm closed smile. Same character shown front at left, right-facing profile at center, rear at right. A thick braided crown wraps around the skull, two loose temple wisps, a small knot behind the head. Hair big, 1.4x the head width or wider, bold interwoven locks with broad highlight bands. Rear view hair only. Show the crown braid and small knot consistently in profile/rear. Use small dark eyes with green irises, thick brows, minimal nose. Do not copy any hairstyle or face from style reference.

HARD PIXEL REQUIREMENT: every individual art pixel is a 10 by 10 IMAGE-PIXEL square, just like image 1. No texture, no softened edges, no simulated pixel filter. Draw coarse simple pixel clusters with flat color fills and crisp horizontal/vertical stair steps. Do not make details finer than one 10x10 block. Use a one-art-pixel (#24161f) outline. The whole face is only 18 art pixels tall.

Geometry anchors: front head starts at y462, chin/jaw finishes y641. Side head starts y462, chin finishes y651. Front neck bottom is the straight line y722 exclusive, width x248 to328 exclusive. Side neck bottom is y732 exclusive, width x718 to808 exclusive. Rear neck bottom y722 exclusive, width x1208 to1288 exclusive. Keep the stub's original narrower upper contour. Close the jaw with dark outline on the yellow/olive boundary, do not move chin below it. Necks skin-colored, dark shadow band directly under jaw, lighter lower down, dark side outlines, NO bottom outline. Neck plain, no dots, dimples, creases or lines. Hair ends cleanly at nape with skin below, or covers it; no disconnected hair and no shoulder-shaped cutouts.

STRICT FLAT PALETTE: skin #ecc69f #dfab7d #a16353 #673333; neutral gray hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848; accessory if any #183080 #2848c0 #6088f0. Background #FF00FF. Only these colors. No yellow/gold/olive. No antialiasing, gradients, blur or fine noise. No body, shoulders, clothes, props, ground or text. Keep original wide empty margins. Output the edited guide only.
```

## Attempt 4

```text
Use case: style-transfer. Make an exact in-place pixel-art EDIT of head-guide-key3.png (first image). Use style-ref-r26.png (second image) as STYLE ONLY, never as geometry or character reference.

Keep the exact guide canvas 1536 by 1024 and its flat #FF00FF field. Treat the yellow heads and olive neck stubs as immovable masks. Recolor and detail those masks, then add oversized hair outside the head masks. Do not shift, scale, widen or lengthen any face or neck. All remaining yellow and olive must be painted over.

DESIGN n1 CROWN: one middle-aged woman, round cheeks, laugh lines and a gentle warm closed smile. Same character shown front at left, right-facing profile at center, rear at right. A thick braided crown wraps around the skull, two loose temple wisps, a small knot behind the head. Hair big, 1.4x the head width or wider, bold interwoven locks with broad highlight bands. Rear view hair only. Show the crown braid and small knot consistently in profile/rear. Use small dark eyes with green irises, thick brows, minimal nose. Do not copy any hairstyle or face from style reference.

HARD PIXEL REQUIREMENT: every individual art pixel is a 10 by 10 IMAGE-PIXEL square, just like image 1. No texture, no softened edges, no simulated pixel filter. Draw coarse simple pixel clusters with flat color fills and crisp horizontal/vertical stair steps. Do not make details finer than one 10x10 block. Use a one-art-pixel (#24161f) outline. The whole face is only 18 art pixels tall.

Geometry anchors: front head starts at y462, chin/jaw finishes y641. Side head starts y462, chin finishes y651. Front neck bottom is the straight line y722 exclusive, width x248 to328 exclusive. Side neck bottom is y732 exclusive, width x718 to808 exclusive. Rear neck bottom y722 exclusive, width x1208 to1288 exclusive. Keep the stub's original narrower upper contour. Close the jaw with dark outline on the yellow/olive boundary, do not move chin below it. Necks skin-colored, dark shadow band directly under jaw, lighter lower down, dark side outlines, NO bottom outline. Neck plain, no dots, dimples, creases or lines. Hair ends cleanly at nape with skin below, or covers it; no disconnected hair and no shoulder-shaped cutouts.

STRICT FLAT PALETTE: skin #ecc69f #dfab7d #a16353 #673333; neutral gray hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848; accessory if any #183080 #2848c0 #6088f0. Background #FF00FF. Only these colors. No yellow/gold/olive. No antialiasing, gradients, blur or fine noise. No body, shoulders, clothes, props, ground or text. Keep original wide empty margins. Output the edited guide only.

FINAL GEOMETRY EMPHASIS: Keep face SHORT enough that its chin outline occupies the original last yellow row, not the top rows of the neck. Front chin outline at y632..641, profile chin outline y642..651. Never let the front chin reach y652 or y662. Do not reduce the visible neck length by lowering the jaw. Make the neck shadow a simple broad straight band beneath the jaw, NOT a dangling triangular or U-shaped mark. The jawline of image 1 is the absolute lower face boundary. Maintain the guide's 10x10 grid even for wisps, smile and laugh lines. The top of all three original skulls is y462; hair can extend above, skin anatomy cannot change. Retain the source neck silhouettes pixel-for-pixel while changing their colors. Give the crown braid unmistakable interlocking sections and a distinct SMALL back knot. Mouth is a thin warm closed smile, never an open red wedge.
```


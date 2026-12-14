# n2 image edit prompts

Tool: built-in `image_gen`; use case: precise-object-edit. Four attempts total.

Every call used `referenced_image_paths` in this order:
1. `/home/kolache/Downloads/figure-samples/r37-round5/head-guide-key3.png` — edit target.
2. `/home/kolache/Downloads/figure-samples/r37-round5/style-ref-r26.png` — style-only reference.

`transparent_background`: false. Every attempt started from the original guide, not from a generated attempt. No CLI, image cleanup, resizing, palette snapping, or compositing was used.

Attempt 4 is saved byte-for-byte as `out/n2.png`; attempts 1–3 are retained under `out/rejected/`. No attempt fully met the strict brief; see `NOTES-n2.md`.

## Attempt 1

```text
Use case: precise-object-edit. EDIT the FIRST attached image, head-guide-key3.png. SECOND attachment style-ref-r26.png is STYLE ONLY: chunky pixel clusters, 4 tones per material, big flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline, Octopath Traveler HD-2D sprite look. Do NOT copy any reference character, face, hairstyle, body, clothes or prop.

Create design n2 "sweep" ONLY: the same young adult man seen FRONT, right-facing SIDE profile, BACK in the existing left-to-right positions. Sides cropped very short; long top swept hard to one side, covering one eye and flaring past the ear. Sharp jaw, lopsided smirk, small scar through one brow. Show the same asymmetrical haircut consistently across the three views. Front full face with visible eye/brow, nose hint and mouth; profile one eye/brow/nose/mouth; back hair only on head. Exposed neck is skin.

Preserve the guide canvas EXACTLY 1536x1024 and its flat #FF00FF background. This is a small sprite strip low on a large magenta canvas: retain ALL original surrounding blank space, do not zoom in or recenter. Paint directly over the three yellow heads AND olive necks without moving or resizing either. Head guide extents: front x188..387, y462..641; profile x678..877, y462..651; back x1148..1347, y462..641. Hair may extend outside head outlines, but skull/face/jaw stays registered to guide. Hair at least 1.4 times head width (at least 280 image pixels), with big clear swept locks and a 10-image-pixel dark outline. Do not enlarge the face to fill the hair.
JAW LINE: front and back at y642, profile at y652. Chin ends exactly at original head/neck junction, never below. Close jaw and chin with dark outline.
NECK: paint each existing olive stub entirely in facial skin tones, preserving its exact silhouette: front x258..317 y642..661 then x248..327 y662..721; profile follow the guide stub exactly down to y731, lower portion x718..807; back x1218..1277 y642..661 then x1208..1287 y662..721. Clear shadow band immediately under jaw, lighter lower down, dark outline on sides only. Straight bottom edge, NO outline across bottom. Plain neck: no dots, dimples, creases, decorative marks or lines. No shoulders, no body, no clothes. Hair at nape must cover neck or end in clean outlined edge above skin; do not leave olive/yellow. If hair extends beside neck, it is continuous with no shoulder cutouts.

STRICT PIXEL ART: every art pixel is a uniform 10x10 image-pixel square on the original guide grid, whose boundaries are x=8 mod 10 and y=2 mod 10. Large flat solid-color blocks only including face details. Hard stair-step edges, no blur, no antialiasing, no gradients, no texture, no subpixels. Keep exact positions and scale.
EXCLUSIVE palette: skin #ecc69f #dfab7d #a16353 #673333 (last sparingly); hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848. Accessories if any only #183080 #2848c0 #6088f0. Background #FF00FF. No other colors. No yellow, gold or olive anywhere. No labels or text. Return just the edited image.
```

## Attempt 2

```text
EDIT image 1 (head-guide-key3.png) in place. Image 2 (style-ref-r26.png) is only a rendering-style reference, never a character/hairstyle/composition reference.
Most important: the yellow heads are a strict stencil for skull, face, ears, jaw, not approximate placement. Paint the yellow regions without enlarging, shifting or lowering the face. The front CHIN bottom is y641, NOT y670. Side CHIN bottom is y651. Keep exactly the olive neck silhouettes and their original bottoms (front/back y721, side y731). Paint necks skin, dark side outlines, shadow immediately under chin, lighter plain lower skin, straight unoutlined bottom. Do not draw any part of face below the head/neck junction. No shoulders/body/clothes.

ONLY n2 "sweep", three views of one young man: FRONT at left, right-facing PROFILE in middle, BACK at right. Very short cropped sides and back, contrasting a large LONG TOP swept hard to one side across one eye, flaring beyond the ear. Big stylized locks with broad highlight bands, at least 280 image pixels total hair width. Sharp jaw contained within yellow guide, lopsided smirk, small scar through visible thick brow, small green eye and nose hint. Profile features visible, back hair only on head; below a clean cropped nape is plain skin neck. Do not make a long shaggy haircut: the large hair volume is the side-swept top, sides are closely cropped.

Draw coarse sprite pixel art. EVERY art pixel is an EXACTLY 10x10 image-pixel square, face and hair alike. Grid starts x8,y2. No smaller blocks anywhere, no edge smoothing/antialiasing, no blurry or painted textures. Flat solid clusters, 1-art-pixel (#24161f) outline. Reference only for chunky graphic locks and bold face shading.
EXACT color palette only: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outline/lashes/brows #24161f; lips #a04848. No other colors, yellow, gold or olive. Repaint ALL original yellow and olive.
Preserve 1536x1024 canvas, flat #FF00FF background and all empty space. Original heads centered approximately x288,768,1248 and begin y462. Do not move them. Only hair can extend outside original head silhouette. Keep neck position/width/length exactly unchanged. No neck dots, dimples, creases or lines. No labels, props, floor, text. Return edited image.
```

## Attempt 3

```text
Edit the attached head-guide-key3.png, using the other attachment style-ref-r26.png ONLY for chunky pixel-cluster drawing style. Draw n2 "sweep": a new young man's head in FRONT, right-facing SIDE, BACK, exactly on the three guide heads. Very short cropped sides and back; a large long top swept hard across one eye, flaring past the ear; sharp jaw, lopsided smirk, small scar through one brow. Same character and consistent asymmetrical haircut in all views. Do not copy reference characters or hairstyles.
CRITICAL: trace the original yellow head's bottom border to place the jaw. Yellow is HEAD, olive is NECK. Front chin's bottom outline must be the 10-pixel row y632 through y641, at x258 through x317; below y641 ONLY NECK, never face. Profile chin ends at y651. Faces must be smaller vertically than in a typical portrait: the entire bare skull to chin is only 180 pixels tall in this guide. Keep the guide heads' positions and dimensions. Never extend the front chin downward to y660 or y670. Cover every yellow/olive pixel with skin or hair.
Paint exact original neck stub silhouettes in matching skin colors, same width/length/position, no shoulders, bottom front/back y721 and side y731. Dark side outlines, no bottom outline, shadow band directly under chin and lighter lower neck; no neck marks/lines/dimples/creases.
Image stays 1536x1024 with exact flat #FF00FF background and original large empty space. Hair may extend around the heads, minimum 280-pixel width, bold long locks and broad highlight bands, 10-pixel dark outlines. At nape cropped hair ends in clean outline above exposed skin. No body, clothes, objects, text or ground.
COARSE PIXEL ART: flat uniform 10x10 image-pixel square cells on the guide grid (x8 modulo 10, y2 modulo 10). All features, including eyes/mouth/scar, must use those same 10x10 cells. Hard crisp block edges with no antialiasing, blur, soft shading, gradients, or texture. Skin exclusively #ecc69f #dfab7d #a16353 #673333; neutral grey hair exclusively #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040, whites #ffffff; all outlines, brows and lashes #24161f; lips #a04848. No yellow/gold/olive or other colors. Back head hair only; front full facial features with one eye hidden by sweep; profile one visible eye, brow, nose and mouth.
```

## Attempt 4

```text
Paint directly onto image 1, the yellow/olive three-head mannequin guide. Preserve the mannequin geometry exactly. Recolor the olive necks to skin without changing a single silhouette pixel. Recolor the yellow heads to skin and add facial features INSIDE them. Yellow/olive boundary is the jaw: draw the chin outline ON that boundary, never below. The visible faces should be SHORT enough to fit the yellow area. Do not shift the faces down when adding hair. Keep all three existing head and neck locations, sizes and view angles. Canvas 1536x1024, unchanged flat #FF00FF background.
ONLY design n2 "sweep", same young man in front / profile facing right / back. Sharp jaw, small lopsided smirk, small scar through one thick brow. Very short cropped hair on sides and back; a huge long top swept hard to one side, covering one eye and flaring past the ear. At least 1.4x the original head width. Draw large clean flowing locks and highlight bands. Rear view shows the same swept haircut with short cropped nape ending above the skin neck; no facial features on the back of head. Front and profile have small green eye, thick brow, nose hint, mouth.
Image 2 is STYLE ONLY for chunky pixel clusters, 4-tone shading and strong dark outline, not for its hairstyles, faces, characters, body or clothes. Make coarse pixel art using ONLY exact uniform 10x10 image-pixel square blocks aligned with image 1, including all facial details and outlines. No antialiasing, blur, gradients or tiny subpixels.
Use ONLY these exact colors: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848. No yellow/gold/olive remains. Neck plain skin, shadow just below jaw and lighter lower down, dark side outlines, straight bottom with NO bottom outline. No neck dots, creases, lines or dimples. No widened or extended neck, no shoulders, bodies, clothes, objects, text or ground. Keep complete uninterrupted hair silhouettes and all original blank background space. Edit only, do not redesign the layout.
```


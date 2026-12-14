# n1 crown — rerun prompts

Mode: built-in image tool. Every attempt edits `head-guide-key3.png` as the first input, with `style-ref-r26.png` as the second, style-only input. `transparent_background: false`. Four attempts maximum. Raw output files are copied without resizing, palette snapping, or cleanup.

## Attempt 1

```text
Use case: precise-object-edit. EDIT the FIRST attached image, head-guide-key3.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, four-tone materials, dark outlines and highlight bands, never its characters, poses, faces, hairstyles, bodies or composition.

Produce design n1 "crown" only, the SAME middle-aged woman in FRONT, SIDE facing RIGHT, BACK order at exactly the three existing guide positions. Keep the 1536x1024 canvas and solid #FF00FF background. This is a strict paint-over of the little yellow heads and olive neck stubs, NOT a new composition. Preserve large empty margins. Do not zoom, enlarge, reposition or vertically shift any head. No body, shoulders, clothes, props, ground, text or labels.

CRITICAL HAIRSTYLE: ONE thick PLAITED BRAID wrapped in a RING around the head close to the skull like a CROWN. Show clearly visible alternating INTERLOCKING braid segments, a continuous woven chain traveling over the forehead, around the temples and sides, continuing round the back. Hair underneath this single braid is SMOOTH, pulled tightly back close to the head, drawn as a few broad smooth planes with highlight bands. This is NOT a curly hairstyle, NOT a puffy mass, NOT a stack of braids, NOT piled-up hair, NOT multiple rolls or random loops. Keep total hairstyle width approximately 280-300 image pixels (1.4-1.5 times the guide's 200-pixel head width); NEVER more than 1.5x head width. Keep the crown close to the skull. Add loose tiny temple wisps and ONE small knot/bun at the back, visible in profile and back view. Grey hair only. Front and side face: round cheeks, laugh lines, small dark eyes with thick brows, pure green iris, warm CLOSED smile; adult middle-aged woman. Back view shows hair only above the skin neck.

CRITICAL JAW: paint over every yellow pixel with skin or hair. The original face/head remains the SAME SIZE. Chin and jaw dark outline must end EXACTLY at the guide jaw boundary y=641, where the olive neck begins, NEVER lower; do not extend the face down into the neck. Close the chin with dark outline on this boundary. In the front view the guide head is x188..387, y462..641; back is x1148..1347, y462..641. Side guide is x678..877, y462..651: honor its original contour but keep the chin/jaw ending at y641 as requested, with skin neck below. No elongated face.

CRITICAL NECK: paint all olive neck as skin, retaining the exact original stub silhouette, position, width, length and bottom edge. Front stub is x248..327, bottom y721; back stub x1208..1287, bottom y721. Side stub x718..807, bottom y731. Retain the narrower upper attachment from the guide; do not widen or lengthen any neck. Clear continuous DARK SHADOW BAND immediately below the jaw, lighter skin farther down. Dark outline on BOTH SIDES, NO dark horizontal outline across the straight bottom. Neck plain, no dot, dimple, crease or decorative line. Small back knot ends in a clean outlined edge above visible skin at the nape.

PIXEL ART: all marks use the guide's 10x10 image-pixel art blocks, including the face and braid; one-art-pixel dark outlines. Hard block edges, NO antialiasing, blur, gradients or tiny subpixels. The guide grid has x boundaries at 8 mod 10 and y boundaries at 2 mod 10. Four solid tones per material, no extra colors. HD-2D/Octopath-like chunky sprite drawing, not smooth illustration.
EXACT PALETTE ONLY: background #FF00FF; skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes, brows and ALL outlines #24161f; lips #a04848. If any tie is necessary, pure blue only #183080 #2848c0 #6088f0, otherwise omit accessories. NO yellow, gold or olive anywhere.
Return just the edited image at original 1536x1024 resolution.
```

## Attempt 2

```text
EDIT IMAGE 1 IN PLACE: head-guide-key3.png. Image 2 style-ref-r26.png is STYLE ONLY, for chunky pixel cluster shading. Follow these instructions literally. Output 1536x1024 with untouched flat #FF00FF background and three small heads exactly in the guide locations, FRONT / RIGHT-FACING SIDE / BACK. No text, body, shoulders, clothes, props or ground.

Design n1 "crown": same middle-aged woman, round cheeks, laugh lines and a warm closed smile. Small dark eyes, thick brows, green irises. One SINGLE thick braided plait wrapped in a ring close around her skull, like a crown. Clearly interlocking alternating diagonal braid segments all along that ONE ring. Hair under the ring smooth and pulled back tightly against skull. Tiny temple wisps, small back knot. Neutral grey hair. No curly or puffy hair, no double braid or stacked coils. Hair silhouette 280-300 pixels wide maximum, about 1.4-1.5x the 200-pixel guide head width. The braid is thick, but the skull and FACE must not expand.

MOST IMPORTANT: use the EXISTING YELLOW HEAD SILHOUETTE as the exact face boundary. Paint it over, do not draw a new larger face. FRONT CHIN'S VERY LOWEST DARK OUTLINE PIXEL IS AT y=641, not y650, y660 or lower. Yellow ends at y641. Olive starts at y642. Therefore y642 AND ALL ROWS BELOW ARE NECK, never chin or jaw. This same y641 jaw limit applies to the side chin. Do not shift the mouth and chin downward. Fit face, smile and dark jaw outline entirely above y642.
Front original head x188..387 y462..641; back x1148..1347 y462..641; side x678..877 y462..651 (keep side chin up at y641).
Repaint necks as skin EXACTLY OVER THE OLIVE STUBS with identical silhouette, not wider or longer: front x248..327 bottom y721; side x718..807 bottom y731; back x1208..1287 bottom y721. Preserve narrow top of each stub. Dark shadow band immediately under jaw at y642, lighter skin below. Dark outlines only on neck SIDES, straight bottom with NO bottom outline. Plain skin neck, no dots or creases. Every yellow and olive guide pixel must be replaced.

CRITICAL CHUNKINESS: THE GUIDE IS THE PIXEL GRID REFERENCE. Every art pixel is a HUGE 10x10 image-pixel square. Exactly that same block size for ALL hair, facial details, eyes and outlines. NO 2px/3px/5px pixel details. A head is only 20 art pixels wide and 18 art pixels tall. Neck only 8 art pixels wide. Use simplified features that fit this tiny art grid. Outlines 10px thick, not thin. Visible big staircase edges. Guide grid x=8 modulo 10, y=2 modulo 10. NO antialiasing, soft edges, gradients, blur, texture, tiny detail.

Use ONLY these flat colors: background #FF00FF. Skin #ecc69f #dfab7d #a16353 #673333. Hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0. ALL outlines, brows and lashes #24161f. Iris #20c040, whites #ffffff, lips #a04848. Optional tie blue #183080 #2848c0 #6088f0. NO yellow, gold, olive or other colors. Four tones per material, large bold hard-edged highlight bands. HD-2D sprite feel from style reference but original crown-braid woman. Preserve guide's canvas, positions, proportions and empty margins exactly.
```

## Attempt 3

```text
Paint directly onto image 1, the 1536x1024 yellow-head/olive-neck guide. Image 2 is ONLY the chunky pixel-art style reference, never a character or composition reference. Retain all three guide head positions and their original 200px width and 180px height: front, right-facing profile, back. Retain the enormous magenta margins. NO body/shoulders/clothing/props/text.

n1 CROWN BRAID WOMAN: middle-aged, round cheeks, laugh lines, small green eyes with thick dark brows, warm closed smile. A SINGLE thick plait encircles the skull as a compact crown. Show obvious alternating interlocking chevron braid segments in one woven chain. Underlying hair smooth, tight to skull and pulled back, a small knot at the back, wisps at temples. No curls, puff, bulky mass, stacked braids or large bun. Neutral gray hairstyle silhouette 280-300px wide, 1.4-1.5x head, never wider.

GEOMETRY IS PARAMOUNT. The yellow areas are the whole head including the chin; do not extend beyond them with face or jaw. Put front mouth near y602. Put bottom dark chin outline in rows y632..641 ONLY. NOTHING OF THE CHIN MAY REACH y642. This puts the chin exactly at the yellow/olive boundary. Do not make a long face. Front and profile chin must be 20px HIGHER than a chin at y661. All rows below y641 at the head center are NECK. Front head original extent x188..387 y462..641; profile x678..877 y462..651, but place its chin at y641; back x1148..1347 y462..641.
Paint the olive neck stub with face skin colors, keeping its exact silhouette. Front neck x248..327 bottom y721; profile neck x718..807 bottom y731; back neck x1208..1287 bottom y721. Do not change length/width. At front the full neck length from y642 to y721 must remain visible: strong dark shadow band at its TOP y642..661, then lighter plain skin down to y721. Dark side borders; no dark bottom border. No neck dots, creases, dimple. Back hair ends in clean outline above visible nape. Replace EVERY yellow and olive guide pixel.

COPY THE GUIDE'S EXACT 10x10 BLOCK GRID, NOT finer illustration. Every face feature, hair mark and outline is made of whole chunky 10px squares. One outline thickness = 10px. Head only 20 art pixels across. No small detail. Hard square pixels, solid fills only, no smoothing/blur/antialiasing/gradients.
ONLY palette: background #FF00FF; skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; all outlines brows lashes #24161f; iris #20c040; white #ffffff; lip #a04848; optional accessory blue #183080 #2848c0 #6088f0. No yellow/gold/olive or other colors. Exactly 1536x1024.
```

## Attempt 4

```text
Edit head-guide-key3.png (FIRST image) in place, keeping its canvas, background and exact mannequin geometry. SECOND image is style-ref-r26.png, STYLE-ONLY: use its chunky pixel clusters, 4-tone materials, dark outlines and highlight bands, not its characters or hairstyles. Output 1536x1024. Same front / side facing right / back view order and positions. No shoulders, bodies, clothes, props, ground or text.

Draw n1 "crown", one middle-aged woman with round cheeks, laugh lines and a warm CLOSED smile, small dark eyes with green irises and thick brows.
Hair MUST read as a crown BRAID: ONE thick plait made of visibly INTERLOCKING alternating segments wrapped in a RING around the head close to the skull. Smooth tightly pulled-back hair underneath it, loose temple wisps, small knot at back. NOT curls, NOT puff, NOT big hair mass, NOT several braids. Total hair width 280px, maximum 300px (1.4-1.5 times the 200px guide head width). Front hair can extend left to x148 and right to x427; back x1108 to x1387. Actual face remains exactly the original yellow head size. All hair neutral grey.

ABSOLUTE JAW BOUNDARY: preserve the exact yellow-head bottom as the chin. Front chin dark outline is the block row y632 through y641, ending at y641. Place the smile at y592..601, lower cheek at y602..621, chin skin at y622..631, dark chin outline y632..641. NO chin skin or chin outline below y641, no face expansion into olive neck. Use this same y641 chin limit for side profile. If necessary SIMPLIFY facial features to fit, never lower the chin.
The front guide head x188..387 y462..641 is 20 by 18 coarse art pixels. Back head x1148..1347 y462..641. Side original head x678..877 y462..651, but close profile chin at y641 and recolor remainder as neck.
NECK EXACTLY SAME WIDTH AND LENGTH AS ORIGINAL OLIVE STUB: front x248..327 and ends y721; side x718..807 ends y731; back x1208..1287 ends y721. Keep original narrow upper stem. Paint olive completely with skin. At front the 8 art-pixel-tall neck must be clearly visible below y641: dark jaw shadow immediately at y642..661, then lighter plain skin down to y721. Side and back similarly strong top shadow. Dark outline down both sides, NO outline across straight bottom. No dots, lines, crease or dimple on neck. Back hair small knot with clean outlined lower edge, skin nape below.

Use EXACT guide grid: each art pixel is a 10x10 image pixel block, with x edges at 8 mod 10, y edges at 2 mod 10. Large coarse blocks everywhere, face too. A 10px thick outline, not thin outlines. Each eye is just a few whole 10px blocks. NO small subpixel details, no anti-aliasing, blur, soft shading or gradients. Four FLAT tones per material.
Only colors: #FF00FF background; skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; all outlines lashes brows #24161f; lips #a04848; accessory if any #183080 #2848c0 #6088f0. NO yellow, gold, olive. Paint over ALL guide yellow and olive. Preserve empty background and character size/position.
```


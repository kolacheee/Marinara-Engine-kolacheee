# c4 — exact image-tool prompts

Mode: built-in image tool, edit. Four calls total; no CLI/API fallback. Every call supplied these two paths in this order:

1. `/home/kolache/Downloads/figure-samples/r37-round5/head-guide-key3.png` — edit target and geometry template.
2. `/home/kolache/Downloads/figure-samples/r37-round5/style-ref-r26.png` — style-only reference.

Every call used `transparent_background: false`. Every attempt restarted from the original guide with the same style reference. No prior output was an input. Images were copied raw, without postprocessing. Attempt 4 is the selected result; attempts 1–3 are preserved in out/rejected/. See NOTES-c4.md for failures remaining after the four-attempt limit.

## Attempt 1

Raw source: `/home/kolache/.codex/generated_images/01a27617-052b-71f1-821c-3675d2553afd/exec-a9d1dd3a-4043-4721-bd41-9df8873343c2.png`

Saved: `out/rejected/c4-attempt-1.png`

```text
Use case: style-transfer. Asset: game pixel-art head turnaround, design c4 "tousle".
EDIT IMAGE 1 head-guide-key3.png directly. Image 1 is the immutable layout/template. Image 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four flat tones per material, large flowing locks with highlight bands, thick brows, dark outline, Octopath Traveler HD-2D sprite drawing. Do not copy any reference character, hairstyle, face, clothing, body, or composition.
Output exactly 1536x1024 with the existing flat opaque #FF00FF background and three heads in their EXACT existing positions and sizes: FRONT at left, right-facing SIDE in middle, BACK at right. Preserve the large empty upper area. Do not enlarge, move, recenter or rearrange the heads.
Paint ALL yellow skull/face/ears/jaw pixels into skin or hair; paint ALL dark olive neck-stub pixels into skin. No yellow, gold, olive anywhere.
Character: same boy about eight in all three views, round cheeks, big expressive green eyes, small nose, soft chin, small CLOSED smile with no teeth or open mouth. At most two or three freckle art pixels per cheek, using a slightly darker SKIN tone, never dark dots; skin otherwise flat with no speckles.
Hair: short tousled hair in soft chunky locks brushed FORWARD, fringe ending ABOVE both eyebrows so both eyebrows and both eyes are fully visible from front. Big stylized silhouette at least 1.4 times the original head width, distinct chunky locks and highlight bands, all four neutral grays. Same hairstyle from front, right side and back. Not a bowl, mushroom mop, tall crest, or copied reference hairstyle. At nape hair ends with clean dark outlined edge above plain skin neck. Back head shows hair only (no facial features), with neck skin below.
Critical template geometry: the yellow/olive boundary is the JAW LINE; chin and jaw END there, never below. Front and back head lower edge y641; neck starts y642. Side jaw lower edge y651; neck starts y652. Front head centered x288; side x768; back x1248. Close jaw/chin with dark outline at guide jaw line. Keep original face size even for round cheeks. Neck occupies EXACT original olive silhouette, same position,width,length,straight bottom. Front stub bottom y721 (lower stub x248..327), side bottom y731 (lower stub x718..807), back bottom y721 (lower stub x1208..1287). Dark outline down both neck sides, NO outline across bottom. Clear flat shadow band directly under jaw and chin, lighter plain skin lower down. No neck dot, dimple, crease, bar, interior line, pattern or speckles; no widened/lengthened neck.
Pixel grid: every art pixel is a uniform 10x10 image-pixel square on the guide grid (grid edges x=8 mod10,y=2 mod10). Hair, face, eyes and outlines all use the SAME grid; one-art-pixel dark outline. Crisp hard stair-step edges, no blur, antialiasing, gradients, dithering, fine texture or subpixel detail.
EXACT palette only: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/all outlines #24161f; lips #a04848. If any hair accessory is used, only #183080 #2848c0 #6088f0, but none needed for this hairstyle. Background #FF00FF.
Front full face eyes/brows/nose hint/closed smile; side exactly right profile one eye/brow/nose/closed mouth; back hair only. No body, shoulders, clothes, props, ground, labels, text or extra elements. Preserve all template placement and neck geometry. Return the raw finished image.
```

## Attempt 2

Raw source: `/home/kolache/.codex/generated_images/01a27617-052b-71f1-821c-3675d2553afd/exec-be155dab-30a1-4ef0-9649-c0acd5680298.png`

Saved: `out/rejected/c4-attempt-2.png`

```text
Use case: style-transfer. Asset: game pixel-art head turnaround, design c4 "tousle".
EDIT IMAGE 1 head-guide-key3.png directly. Image 1 is the immutable layout/template. Image 2 style-ref-r26.png is STYLE ONLY: chunky pixel clusters, four flat tones per material, large flowing locks with highlight bands, thick brows, dark outline, Octopath Traveler HD-2D sprite drawing. Do not copy any reference character, hairstyle, face, clothing, body, or composition.
Output exactly 1536x1024 with the existing flat opaque #FF00FF background and three heads in their EXACT existing positions and sizes: FRONT at left, right-facing SIDE in middle, BACK at right. Preserve the large empty upper area. Do not enlarge, move, recenter or rearrange the heads.
Paint ALL yellow skull/face/ears/jaw pixels into skin or hair; paint ALL dark olive neck-stub pixels into skin. No yellow, gold, olive anywhere.
Character: same boy about eight in all three views, round cheeks, big expressive green eyes, small nose, soft chin, small CLOSED smile with no teeth or open mouth. At most two or three freckle art pixels per cheek, using a slightly darker SKIN tone, never dark dots; skin otherwise flat with no speckles.
Hair: short tousled hair in soft chunky locks brushed FORWARD, fringe ending ABOVE both eyebrows so both eyebrows and both eyes are fully visible from front. Big stylized silhouette at least 1.4 times the original head width, distinct chunky locks and highlight bands, all four neutral grays. Same hairstyle from front, right side and back. Not a bowl, mushroom mop, tall crest, or copied reference hairstyle. At nape hair ends with clean dark outlined edge above plain skin neck. Back head shows hair only (no facial features), with neck skin below.
Critical template geometry: the yellow/olive boundary is the JAW LINE; chin and jaw END there, never below. Front and back head lower edge y641; neck starts y642. Side jaw lower edge y651; neck starts y652. Front head centered x288; side x768; back x1248. Close jaw/chin with dark outline at guide jaw line. Keep original face size even for round cheeks. Neck occupies EXACT original olive silhouette, same position,width,length,straight bottom. Front stub bottom y721 (lower stub x248..327), side bottom y731 (lower stub x718..807), back bottom y721 (lower stub x1208..1287). Dark outline down both neck sides, NO outline across bottom. Clear flat shadow band directly under jaw and chin, lighter plain skin lower down. No neck dot, dimple, crease, bar, interior line, pattern or speckles; no widened/lengthened neck.
Pixel grid: every art pixel is a uniform 10x10 image-pixel square on the guide grid (grid edges x=8 mod10,y=2 mod10). Hair, face, eyes and outlines all use the SAME grid; one-art-pixel dark outline. Crisp hard stair-step edges, no blur, antialiasing, gradients, dithering, fine texture or subpixel detail.
EXACT palette only: skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/all outlines #24161f; lips #a04848. If any hair accessory is used, only #183080 #2848c0 #6088f0, but none needed for this hairstyle. Background #FF00FF.
Front full face eyes/brows/nose hint/closed smile; side exactly right profile one eye/brow/nose/closed mouth; back hair only. No body, shoulders, clothes, props, ground, labels, text or extra elements. Preserve all template placement and neck geometry. Return the raw finished image.
GEOMETRY PRIORITY FOR THIS ATTEMPT: Literally paint the guide in place, rather than drawing a new turnaround. Keep face and ears inside the original yellow silhouette. Put the eyes, cheeks and small smile HIGHER WITHIN that silhouette: front eyes around y562..581, mouth around y602..611, chin outline at y632..641, neck starting y642. Do not shift the face downward to make room for hair. Hair expands OUTWARD and UPWARD only. Neck must retain the full original visible length: front/back y642..721, side y652..731. Do not turn the side view into a three-quarter view: preserve guide's right-facing profile nose location and shape. Keep pixels perfectly square uniform 10x10 solid-color blocks, never softened. Keep the smile small and closed, only about 3 art pixels wide; brows completely clear of the forward fringe. Keep the original guide grid and exact palette.
```

## Attempt 3

Raw source: `/home/kolache/.codex/generated_images/01a27617-052b-71f1-821c-3675d2553afd/exec-4a179877-195e-4edf-9894-293e9b402dd0.png`

Saved: `out/rejected/c4-attempt-3.png`

```text
EDIT the first attached image, head-guide-key3.png. Recolor and draw ON its three existing heads and necks without changing their size or location. Second attached image style-ref-r26.png is solely a drawing-style reference, NOT a source of characters, hairstyles, faces, bodies or layout. Create only c4 "tousle", same eight-year-old boy from FRONT / right-facing SIDE / BACK.

Most important: original head geometry must be retained. Original yellow head becomes skin and hair; original olive neck becomes skin. The chin sits EXACTLY at yellow/olive boundary, with dark jaw outline, never lower. The front chin's bottom is y641; the profile chin's bottom is y651. Face, ears, cheeks and chin stay within their original silhouettes. The neck must cover exactly the original stub, neither wider nor longer: front and back bottom y721, side bottom y731. Do not shift faces down. Original heads are only 200 pixels wide including ears and about 180 pixels tall. Hair alone can expand outside this.

Boy has round cheeks, big green eyes, small nose, small CLOSED smile, no teeth or open mouth. Short soft tousled chunky locks brushed forward, ending ABOVE eyebrows; both brows and both eyes fully visible. Big hair at least 1.4x original head width, distinct chunky locks with broad highlight bands, uniform one-art-pixel dark outline. Back is hair only above skin neck. Hair at nape ends in a clean outlined edge. No freckles for this attempt; completely flat clean skin. Neck is plain skin, clear shadow directly under jaw, lighter lower down, dark outline on sides only, no outline on bottom. No neck bar, dot, line, crease, dimple or texture.

Keep full 1536x1024 canvas, flat #FF00FF background, same large empty space above heads, same view order and positions. No shoulders, body, clothes, props, ground or text.
Authentic coarse pixel art: ALL details use exactly 10x10 image pixel blocks on guide grid, x edges congruent 8 mod10 and y edges congruent 2 mod10. Eyes and facial details use same chunky scale as everything else. Hard square stair steps with no smoothing, antialiasing, blur, gradients or speckles.
Exact palette: skin #ecc69f #dfab7d #a16353 #673333; neutral gray hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye white #ffffff; lashes/brows/outline #24161f; lips #a04848. No accessories. No yellow, gold or olive left anywhere. Use the style reference only for chunky clusters and four-tone locks; strict guide geometry takes priority over reference proportions.
```

## Attempt 4

Raw source: `/home/kolache/.codex/generated_images/01a27617-052b-71f1-821c-3675d2553afd/exec-f874e2d3-2678-4038-ba61-d6b73186af8e.png`

Saved: `out/c4.png`

```text
EDIT the first attached image, head-guide-key3.png. Recolor and draw ON its three existing heads and necks without changing their size or location. Second attached image style-ref-r26.png is solely a drawing-style reference, NOT a source of characters, hairstyles, faces, bodies or layout. Create only c4 "tousle", same eight-year-old boy from FRONT / right-facing SIDE / BACK.

Most important: original head geometry must be retained. Original yellow head becomes skin and hair; original olive neck becomes skin. The chin sits EXACTLY at yellow/olive boundary, with dark jaw outline, never lower. The front chin's bottom is y641; the profile chin's bottom is y651. Face, ears, cheeks and chin stay within their original silhouettes. The neck must cover exactly the original stub, neither wider nor longer: front and back bottom y721, side bottom y731. Do not shift faces down. Original heads are only 200 pixels wide including ears and about 180 pixels tall. Hair alone can expand outside this.

Boy has round cheeks, big green eyes, small nose, small CLOSED smile, no teeth or open mouth. Short soft tousled chunky locks brushed forward, ending ABOVE eyebrows; both brows and both eyes fully visible. Big hair at least 1.4x original head width, distinct chunky locks with broad highlight bands, uniform one-art-pixel dark outline. Back is hair only above skin neck. Hair at nape ends in a clean outlined edge. No freckles for this attempt; completely flat clean skin. Neck is plain skin, clear shadow directly under jaw, lighter lower down, dark outline on sides only, no outline on bottom. No neck bar, dot, line, crease, dimple or texture.

Keep full 1536x1024 canvas, flat #FF00FF background, same large empty space above heads, same view order and positions. No shoulders, body, clothes, props, ground or text.
Authentic coarse pixel art: ALL details use exactly 10x10 image pixel blocks on guide grid, x edges congruent 8 mod10 and y edges congruent 2 mod10. Eyes and facial details use same chunky scale as everything else. Hard square stair steps with no smoothing, antialiasing, blur, gradients or speckles.
Exact palette: skin #ecc69f #dfab7d #a16353 #673333; neutral gray hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye white #ffffff; lashes/brows/outline #24161f; lips #a04848. No accessories. No yellow, gold or olive left anywhere. Use the style reference only for chunky clusters and four-tone locks; strict guide geometry takes priority over reference proportions.
FINAL STRICT PLACEMENT INSTRUCTION: Front smile at y612, chin outline at y632..641, NOT y652..671. Center face x288. Shorten facial lower half so round cheeks end exactly on the template jaw, and keep front neck visible starting at y642. Side chin outline at y642..651; center neck x763, bottom y731. Back neck starts y642, center x1248, bottom y721. Do not copy any previously generated output: edit the attached ORIGINAL YELLOW HEAD TEMPLATE itself.
Hair tips should be SOFT short chunky forward tousles; keep fringe bottom ABOVE eyebrows, with one full 10-pixel skin row between hair and brows. Front brows at y542..551, eyes y562..581, tiny nose y592..601, very small 3-block closed smile y612..621. Keep all yellow placeholder head pixels covered, not below the jaw. Plain neck skin uninterrupted below its top shadow band. Absolutely uniform solid 10x10 blocks without fine raster texture or color variation within blocks. Exact provided hex colors, including uniform #FF00FF.
```



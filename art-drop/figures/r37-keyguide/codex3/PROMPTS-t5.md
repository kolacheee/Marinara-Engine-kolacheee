# t5 cascade — round 2 prompts

Tool: built-in `image_gen.imagegen`, edit mode, `transparent_background: false`. Four attempts; no CLI fallback.

Each attempt used the same original input files, in this order:
1. `head-guide-key3.png` — edit target and mandatory geometry.
2. `style-ref-r26.png` — style-only reference.

Each attempt restarted from the original guide. `out/round1/t5.png` was not an input and was not edited. Attempt 3 is selected as the closest jaw placement and copied raw to `out/t5.png`, but it still fails strict acceptance. All four outputs are retained as `out/rejected/t5-r2-attempt-N.png`. No resizing, palette snapping, cleanup, compositing or other image postprocessing.

## Attempt 1

```text
EDIT IMAGE 1, head-guide-key3.png, directly. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, 4 tones per material, large flowing locks with highlight bands, small dark eyes, thick brows, dark outline. Do not copy any of its characters, hairstyles, faces or bodies.

Design t5 "cascade" only. Paint the SAME adult woman's head in the three existing views: FRONT, SIDE facing right, BACK, in the same positions and at the SAME HEAD SIZE as the yellow shapes. Very long thick wavy hair, side parting, one heavy wave over the temple, broad overlapping waves pouring past imaginary shoulders to mid-back, ends curling outward. Soft oval face, straight calm brows, small closed smile. Front has two eyes, brows, nose hint and mouth; side has one eye, brow, nose and mouth; back is hair only.

MOST IMPORTANT: yellow is the ENTIRE head INCLUDING the whole face and chin; olive is NOT face. Fit all facial features from eyes to chin INSIDE the yellow head. Do not lengthen the face into the neck. Front chin/jaw outline ENDS EXACTLY at image y=641; side chin/jaw outline ENDS EXACTLY at y=651. The bottom 10px chin-outline blocks lie WITHIN the yellow shape (front y632–641; side y642–651), not below it. There must be ZERO skin or chin below those respective lines. Preserve the existing jaw geometry, head scale and head placement. Paint all yellow/gold head pixels, including ears and edges, completely with skin/hair/outline.
Leave dark olive NECK markers untouched and visibly exposed directly below the chin wherever hair does not cover them. Front olive starts y642; profile olive starts y652. No skin, chin shadow or new outline on neck. Hair is the ONLY material allowed to cover olive. The face remains the original yellow head's size, not the enlarged hair silhouette's size.

Keep canvas exactly 1536x1024, perfectly flat #FF00FF background, same large blank upper space. Front head center x288, side x768, back x1248; original scalp starts y462. Do not move or resize heads. Hair may expand beyond the head to at least 1.4x its width and fall to about y900. Front: complete unbroken long hair down left and right of the exposed olive neck. Side: complete long hair behind neck. Back: complete single solid mass covering neck and continuing down, no gaps, holes or shoulder cutouts. No body, shoulders, clothes, props, ground, text or accessory.

TRUE coarse pixel art: each art pixel is a flat solid 10x10 image-pixel block on the original guide grid, x=8 mod10 and y=2 mod10. The face uses the same block size as hair. One-art-pixel dark outlines. Hard edges, no antialiasing, blur, grain, texture, gradients or tiny subpixels.
Use ONLY these exact drawing colors:
skin 4 tones #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys 4 tones #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye white #ffffff; lashes, brows and ALL outlines #24161f; lips #a04848.
No yellow, gold or olive in the drawing; retain original olive neck markers only. Keep the whole face inside yellow, chin ends at the original yellow/olive junction, and visible olive immediately underneath.
```

## Attempt 2

```text
Use case: precise-object-edit. EDIT the first attached image head-guide-key3.png. Use the second attached style-ref-r26.png only for the chunky HD-2D pixel-art technique, never copy its characters or hairstyles.

HIGHEST PRIORITY: DO NOT DRAW A NEW HEAD BELOW THE YELLOW HEAD. Paint the yellow head itself. Its bottom edge IS the chin. Replace the lowest row of yellow blocks with the dark jaw outline, so the bottom of the outline is exactly y641 front, y651 side. Skin ends one 10px block ABOVE these limits. Fit eyes, nose, small smile and chin higher INSIDE the yellow face, maintaining the yellow head's original dimensions. The olive stub directly underneath is an immutable neck marker: retain its original position, shape, height and color wherever visible. No skin, chin, jaw outline, neck shading, or shadow extends onto olive. Hair alone can cover olive. The front olive marker must visibly meet the chin at y642, the side at y652. No face lengthening.

Draw t5 CASCADE: one adult woman, soft oval face, calm straight brows, small closed smile, green eyes; same head front / right-facing side profile / back in original left-to-right order. Very long, thick wavy neutral-gray hair with side parting, a heavy temple wave, long broad overlapping waves with broad highlight bands and curling-out ends, reaching mid-back around y900. Hair at least 1.4x the head width. Front has complete face and two long hair masses beside the neck; side has one eye, brow, profile nose and mouth, long hair behind neck; back hair only, ONE complete solid mass covering neck to the ends, no holes, gaps or shoulder-shaped cutouts.

Preserve image1's 1536x1024 canvas, exact #FF00FF flat background, original guide head centers (front x288, profile x768, back x1248), original yellow scalp top y462 and exact yellow head silhouette underneath the hair. Retain the large blank upper space. Replace every yellow/gold head pixel with skin or hair. No new yellow, gold or olive. No body, shoulders, clothes, props, ground, text, accessories.

Render solid coarse square pixels exactly 10x10 image pixels each, including facial features, matching guide grid x8/y2 modulo10. 1-art-pixel dark outlines. All regions perfectly flat, no texture, blur, antialiasing, gradients or soft edges. Style reference is only for chunky shapes/locks/expressiveness, not surface noise.
ONLY exact palette: skin #ecc69f #dfab7d #a16353 #673333 sparingly; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye whites #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848. Four tones per material.
The yellow/olive junction is a hard stop, NOT a starting point for drawing a chin below. Front bottom outline row y632–641; side bottom outline row y642–651. Leave olive visible immediately below, unmodified except permissible hair coverage.
```

## Attempt 3

```text
Edit image 1 IN PLACE: head-guide-key3.png. Image 2 is STYLE ONLY for chunky pixel locks and outlines. Design t5 cascade only.

CRITICAL GEOMETRY: Treat the yellow shape as a fixed stencil containing the COMPLETE FACE. Draw no skin outside that stencil. Draw the CHIN ON THE EXISTING YELLOW/OLIVE SEAM, never under it. The entire front chin outline must fit in the yellow bottom row y632–641; side chin outline y642–651. Thus no front skin below y631 and no side skin below y641, because the next row is the 10px dark outline. Do not extend or lower the face. Keep the olive neck EXACTLY as drawn, exposed underneath the chin; hair is its only allowed cover. No neck repaint, neck shading, or shadow under chin. Keep head width, height and position exactly those of the guide. Replace ALL yellow head and gold edge pixels.

Same adult woman in front, right-facing profile and back. Soft oval face, small dark green eyes, straight calm thick brows, nose hint and small closed smile; one eye/nose/mouth in profile, hair only at back. Very long thick wavy neutral-grey hair, side part, heavy temple wave, broad overlapping waves with bright highlight bands and outward curled ends reaching mid-back near y900. Hair expands to at least 1.4x skull width. Front hair flows down both sides of the olive neck; side hair behind neck; back one solid unbroken mass covering neck and continuing down. No gaps or shoulder cutouts. Copy only drawing technique from reference, not faces or hairstyles.

Preserve exact 1536x1024 canvas, flat #FF00FF background and original placement: head centers x288/x768/x1248, original scalp y462, large blank upper space. No bodies, shoulders, clothes, props, accessories, ground, labels.
Every art pixel, including face, is a crisp solid 10x10 image-pixel square matching the guide's grid x8/y2 modulo10. 1-art-pixel dark outlines. No antialiasing, gradients, blur, noise, texture or subpixel detail. Use exactly these flat colors: skin #ecc69f #dfab7d #a16353 #673333 sparingly; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lashes/brows/outlines #24161f; lips #a04848. No yellow/gold/olive in new art. Preserve original olive only. Eyes to chin fit INSIDE the yellow head, and the jaw closes right on the original seam.
```

## Attempt 4

```text
Edit image 1 IN PLACE: head-guide-key3.png. Image 2 is STYLE ONLY for chunky pixel locks and outlines. Design t5 cascade only.

CRITICAL GEOMETRY: Treat the yellow shape as a fixed stencil containing the COMPLETE FACE. Draw no skin outside that stencil. Draw the CHIN ON THE EXISTING YELLOW/OLIVE SEAM, never under it. The entire front chin outline must fit in the yellow bottom row y632–641; side chin outline y642–651. Thus no front skin below y631 and no side skin below y641, because the next row is the 10px dark outline. Do not extend or lower the face. Keep the olive neck EXACTLY as drawn, exposed underneath the chin; hair is its only allowed cover. No neck repaint, neck shading, or shadow under chin. Keep head width, height and position exactly those of the guide. Replace ALL yellow head and gold edge pixels.

Same adult woman in front, right-facing profile and back. Soft oval face, small dark green eyes, straight calm thick brows, nose hint and small closed smile; one eye/nose/mouth in profile, hair only at back. Very long thick wavy neutral-grey hair, side part, heavy temple wave, broad overlapping waves with bright highlight bands and outward curled ends reaching mid-back near y900. Hair expands to at least 1.4x skull width. Front hair flows down both sides of the olive neck; side hair behind neck; back one solid unbroken mass covering neck and continuing down. No gaps or shoulder cutouts. Copy only drawing technique from reference, not faces or hairstyles.

Preserve exact 1536x1024 canvas, flat #FF00FF background and original placement: head centers x288/x768/x1248, original scalp y462, large blank upper space. No bodies, shoulders, clothes, props, accessories, ground, labels.
Every art pixel, including face, is a crisp solid 10x10 image-pixel square matching the guide's grid x8/y2 modulo10. 1-art-pixel dark outlines. No antialiasing, gradients, blur, noise, texture or subpixel detail. Use exactly these flat colors: skin #ecc69f #dfab7d #a16353 #673333 sparingly; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lashes/brows/outlines #24161f; lips #a04848. No yellow/gold/olive in new art. Preserve original olive only. Eyes to chin fit INSIDE the yellow head, and the jaw closes right on the original seam.

Final precision requirements: Do not add a chin row beneath the yellow area. REPLACE the bottom yellow row with outline, so the complete head including outline remains INSIDE the yellow stencil and meets olive exactly. The FRONT outline's lower edge is y641; the SIDE outline's lower edge is y651. Leave the olive marker's original pixels immediately below these lines visible. Original neck shape, color, size and position are fixed. Hair must be VERY LONG to mid-back, not shoulder or collar length: keep skull/face fixed and extend ONLY the broad overlapping hair waves down to approximately y900, with curled-out ends. Front two long unbroken side masses, profile long behind neck, back solid continuous long mass with no holes. Hair total silhouette width at least 280 image pixels per head. Maintain uniform 10px square pixel units, no fine facial detail, perfectly flat exact palette and background.
```


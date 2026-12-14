# c1 prompts

Tool: built-in `image_gen.imagegen`, edit mode; `transparent_background: false`.
Every call attached the original `head-guide-key3.png` as edit target and `style-ref-r26.png` as style-only reference, in that order. No generated attempt was used as an input.
Four calls total. Attempt 2 selected as the closest available raw result, with unresolved deviations documented in NOTES-c1.md. Attempts 1, 3 and 4 retained in rejected/.

## Attempt 1

Use case: precise-object-edit. Edit the FIRST attached image, head-guide-key3.png. SECOND attached image, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, broad locks with highlight bands, expressive dark eyes, dark outlines. Do not copy its characters, faces, hairstyles, bodies or composition.

Create design c1 "mop" ONLY: the same boy about eight years old, shown FRONT, right-facing SIDE profile, BACK in that order. Messy mushroom mop of neutral grey hair covering his brows, one cowlick sticking upward at the back; round cheeks, bigger green eyes, small nose, soft chin, freckles and a clear gap-toothed grin. Same hairstyle from all three directions. Front has two eyes, brows under fringe, nose hint and grin; side has one eye, brow, small nose and mouth; back shows hair only on head, with plain skin neck below if exposed.

EDIT THE GUIDE IN PLACE. Preserve its 1536x1024 canvas and flat pure #FF00FF background, extensive empty space, exact head sizes and exact positions. Do not enlarge or move the heads. Paint directly over ALL yellow head pixels and ALL olive neck pixels. Head/face skull stays the size of the yellow head, hair extends outside it to at least 1.4x its width. Guide head centers approximately x288, x768, x1248. Original skull top y462; front/back chin ends y642, side chin y652. Chin must stop ON the yellow/olive boundary, never lower. Close the jaw/chin with one art pixel dark outline. Face proportions are childlike but head size remains unchanged.

Neck is exactly the original stub silhouette: front x248..327 and ends before y722; side x718..807 and ends before y732; back x1208..1287 and ends before y722. Preserve the narrower upper neck transitions in the source. Paint these original olive stubs in the SAME skin palette as the face. Strong shadow band directly under jaw, lighter lower neck, dark outline down each side, NO outline across straight bottom. Neck plain: no dot, dimple, crease or line. Never widen or lengthen neck; no body, shoulders, clothing, accessories, props or ground. At the nape, the short mop ends in a clean dark outlined edge with skin below. Hair complete and connected, no holes or cutouts.

Rigid pixel art: every art pixel is a hard flat 10x10 image-pixel square matching the source grid (x edges offset 8 mod 10, y edges offset 2 mod 10), INCLUDING all facial detail. One art pixel outline. No tiny subpixels, smoothing, antialiasing, blur, gradients or texture. Big stylised messy mushroom locks, not thin strands; at least 280 image pixels total hair width around each approximately 200-pixel head. Broad stepped highlight bands, four tones per material, Octopath Traveler HD-2D sprite drawing language from style reference but flat hard-edged pixel rendering.

Exclusive palette:
skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deepest sparingly;
hair neutral greys ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0;
iris #20c040; eye whites and teeth #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848.
No yellow, gold or olive anywhere. Background #FF00FF. No text, labels or watermark.
Return one edited 1536x1024 image.

## Attempt 2

Use case: precise-object-edit. Edit the FIRST attached image, head-guide-key3.png. SECOND attached image, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, broad locks with highlight bands, expressive dark eyes, dark outlines. Do not copy its characters, faces, hairstyles, bodies or composition.

Create design c1 "mop" ONLY: the same boy about eight years old, shown FRONT, right-facing SIDE profile, BACK in that order. Messy mushroom mop of neutral grey hair covering his brows, one cowlick sticking upward at the back; round cheeks, bigger green eyes, small nose, soft chin, freckles and a clear gap-toothed grin. Same hairstyle from all three directions. Front has two eyes, brows under fringe, nose hint and grin; side has one eye, brow, small nose and mouth; back shows hair only on head, with plain skin neck below if exposed.

EDIT THE GUIDE IN PLACE. Preserve its 1536x1024 canvas and flat pure #FF00FF background, extensive empty space, exact head sizes and exact positions. Do not enlarge or move the heads. Paint directly over ALL yellow head pixels and ALL olive neck pixels. Head/face skull stays the size of the yellow head, hair extends outside it to at least 1.4x its width. Guide head centers approximately x288, x768, x1248. Original skull top y462; front/back chin ends y642, side chin y652. Chin must stop ON the yellow/olive boundary, never lower. Close the jaw/chin with one art pixel dark outline. Face proportions are childlike but head size remains unchanged.

Neck is exactly the original stub silhouette: front x248..327 and ends before y722; side x718..807 and ends before y732; back x1208..1287 and ends before y722. Preserve the narrower upper neck transitions in the source. Paint these original olive stubs in the SAME skin palette as the face. Strong shadow band directly under jaw, lighter lower neck, dark outline down each side, NO outline across straight bottom. Neck plain: no dot, dimple, crease or line. Never widen or lengthen neck; no body, shoulders, clothing, accessories, props or ground. At the nape, the short mop ends in a clean dark outlined edge with skin below. Hair complete and connected, no holes or cutouts.

Rigid pixel art: every art pixel is a hard flat 10x10 image-pixel square matching the source grid (x edges offset 8 mod 10, y edges offset 2 mod 10), INCLUDING all facial detail. One art pixel outline. No tiny subpixels, smoothing, antialiasing, blur, gradients or texture. Big stylised messy mushroom locks, not thin strands; at least 280 image pixels total hair width around each approximately 200-pixel head. Broad stepped highlight bands, four tones per material, Octopath Traveler HD-2D sprite drawing language from style reference but flat hard-edged pixel rendering.

Exclusive palette:
skin #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deepest sparingly;
hair neutral greys ONLY #3a3a40, #6e6e78, #a4a4ae, #d8d8e0;
iris #20c040; eye whites and teeth #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848.
No yellow, gold or olive anywhere. Background #FF00FF. No text, labels or watermark.
Return one edited 1536x1024 image.

ATTEMPT 2 — critical precision: keep the ORIGINAL yellow face contour in place. Front bottom chin outline occupies y632..641, NEVER y642 or lower. Side bottom chin outline y642..651. The neck immediately starts below those boundaries, with its bottom at y721 front/back and y731 side. Draw the face higher within the yellow head, not on the neck. Use extremely coarse visibly square 10x10 blocks: one block each for freckles, green iris and nose hint; two separate white tooth blocks separated by one dark missing-tooth block. No detail smaller than 10 pixels. The guide's small approximately 20-block head width is intentional. Make simple readable chunky sprites, NOT detailed illustrations disguised with pixelated edges. Every boundary horizontal or vertical with steps of ten pixels. Full 1536x1024 canvas unchanged.

## Attempt 3

EDIT image 1 (head-guide-key3.png) IN PLACE; image 2 (style-ref-r26.png) is drawing-style reference ONLY. Design c1 "mop": boy aged eight, messy mushroom mop covering brows, one cowlick at rear crown, freckles, gap-toothed grin, round cheeks, big green eyes, tiny nose. Front / right-facing profile / back, same person. No bodies, shoulders, clothes or props.

CRITICAL: PAINT INSIDE THE YELLOW SHAPES for the faces. DO NOT LOWER THE FACES. The original bottom of yellow is the final chin edge. Front grin must be near y602 and chin at y632..641. Front eyes near y552. Side chin y642..651. Neck begins y642 front/back and y652 side: it is NOT extra space for the face. Keep the original olive stub footprint exactly, repaint skin, front bottom y721, side bottom y731, back bottom y721; dark side edges and NO bottom outline. Plain neck, no dots or creases; shadow directly under jaw and lighter below. Hair may cover upper neck. Front and back center x288 and x1248, profile x768. Original heads approximately 200x180 pixels remain same size, exact position. Hair alone grows outward, 280 pixels wide minimum, broad locks and highlight bands.

1536x1024 canvas unchanged; background exactly #FF00FF. Everything drawn with uniform 10x10 flat pixel blocks on original guide grid, hard square edges, no blur, antialiasing, gradients, texture, or little fine facial pixels. One-block outline #24161f. Skin four flat tones #ecc69f #dfab7d #a16353 #673333; hair ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; green irises #20c040; eye white and teeth #ffffff; lips #a04848. ALL other outlines, brows and lashes #24161f. No yellow/gold/olive remains. Freckles single shadow blocks. Grin has two white tooth blocks separated by dark missing tooth. Front full face; profile one eye, small nose and mouth facing right; back hair only above skin neck. Complete connected hair with clean outlined nape edge. Style reference supplies chunky locks, four-tone material shading and dark outlines ONLY. Return the raw edit, no text.

## Attempt 4

EDIT the first attached image head-guide-key3.png. Attach image 2 style-ref-r26.png as STYLE-ONLY reference. Final attempt for design c1 only. Preserve the exact source silhouette of the face and neck by painting over them in place: think colouring the existing mannequin, with hair added outside its skull. Do not redraw a larger or lower face. The yellow area is the WHOLE head including chin; no portion of the olive neck is face. Keep the original tall visible neck. Every tiny facial feature is a full 10x10 image pixel block. Follow this brief:

# r37 round: heads drawn on a key-colour mannequin 5 (head and neck painted together)

`head-guide-key3.png` (1536x1024, magenta background) shows one bald head on a neck stub three times: FRONT view,
SIDE view facing right, BACK view. There is no body on purpose. The HEAD is BRIGHT YELLOW and the NECK stub is DARK
OLIVE. Both are placeholders that you paint over. The line where bright yellow meets dark olive is the JAW LINE: the
chin and jaw end exactly there, never lower.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per material,
hair in big flowing locks with highlight bands, small dark eyes with thick brows, dark outline). Do NOT copy its
characters, hairstyles or faces.

## The job (one head design per run)

Use the image tool to EDIT `head-guide-key3.png`: draw the same character's head onto all three heads.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three heads exactly where they are (same size,
  same position). Do not add a body, shoulders, clothes, props or a ground.
- PAINT OVER the bright yellow HEAD completely: skull, face, ears and jaw become skin or hair. The face keeps the
  size of the yellow head: the chin sits ON the jaw line (where the olive neck starts), not below it, even for a
  long face. Close the chin and jaw with a dark outline.
- PAINT the dark olive NECK stub as the character's neck, in the same skin tones as the face. It takes exactly the
  place of the stub: same position, same width, same length, straight bottom edge. Do not widen or lengthen it and
  do not add shoulders. Shade it like the face: a clear shadow band right under the jaw and chin, lighter lower
  down, dark outline down both sides, no outline across the bottom edge. The neck is plain: no dot, dimple, crease
  or line on it. Hair or a beard may hang over it.
- HAIR IS DRAWN COMPLETE. There is no body in the way, so long hair hangs freely as one whole unbroken shape with
  no gaps or cut-outs where shoulders would be: in the front view it simply continues down left and right of the
  neck, in the back view it covers the neck and continues down as one solid mass, in the side view it falls behind
  the neck. At the nape the hair either covers the neck or ends in a clean outlined edge above it; below that edge the back of the neck is skin.
- No yellow, gold or olive anywhere in your drawing.
- Pixel art on the guide's grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing, no gradients.
  Keep every pixel block the same size across the whole drawing, face included.
- Front: full face (eyes, brows, nose hint, mouth) with personality. Side: profile facing right with one eye, brow,
  nose and mouth. Back: hair only. The three views must be the same hairstyle seen from three sides.
- Hair must be big and stylised: at least 1.4x the head width, clear locks, with a 1-art-pixel dark outline.
- Colours, so the layers can be recoloured later:
  - skin: 4 tones #ecc69f (light), #dfab7d (base), #a16353 (shadow), #673333 (deep shadow, sparingly);
  - hair: neutral greys only, 4 tones (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0);
  - iris: pure green #20c040; eye white #ffffff; lashes, brows and all outlines #24161f; lips #a04848;
  - any hair accessory (band, tie): pure blues only (#183080, #2848c0, #6088f0).
  Nothing else.



Design c1 "mop" ONLY: child, same head size on the guide, rounder face, bigger eyes, small nose, soft chin that still stops at the jaw line. Boy about eight, freckles, gap-toothed grin. A messy mushroom mop that covers the brows, one cowlick sticking up at the back. Do not copy any hairstyle in the style reference. No extra texture, shades, or small pixel detail. Output 1536x1024.

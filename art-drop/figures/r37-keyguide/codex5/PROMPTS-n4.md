# n4 prompt record

All four prompts below were executed once. Attempt 3 was selected for `out/n4.png`; attempts 1, 2 and 4 are preserved under `out/rejected/` with their original attempt numbers. See `NOTES-n4.md` for remaining failures.

Mode: built-in image tool, edit. Each call attached `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference, in that order. `transparent_background: false`. Four attempts maximum. No CLI generation or postprocessing.

## Attempt 1

```text
Use case: style-transfer / precise-object-edit.
EDIT IMAGE 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, big flowing locks and highlight bands, small dark eyes, thick brows, dark outline. Do not copy its characters, hairstyles, faces, costumes, layout or proportions.

Make design n4 "beard" ONLY: the SAME old man in FRONT, right-facing SIDE profile, BACK, in that exact left-to-right order. Bald crown, bushy ring of hair standing out at sides and back; huge bushy grey beard and moustache hide mouth and hang over neck. Big nose, heavy brows, kind squinting eyes. The back shows rear scalp and hair only, no face or beard on the back of the head. All three are the same hairstyle seen from three sides.

Absolute geometry constraints: preserve IMAGE 1's 1536x1024 canvas, flat solid #FF00FF background and generous empty space. Paint directly over its three yellow heads and olive neck stubs, retaining skull size and position exactly. Do not enlarge or move the skulls, do not recenter the layout. Left skull approximately x188–388 y462–642, side x678–878 y462–652, back x1148–1348 y462–642. Bald crowns keep the existing upper skull silhouette at y462. Chin and jaw end EXACTLY where yellow meets olive: front/back y642, side y652. The beard can hang below that boundary, but the anatomical chin cannot. Close chin and jaw with dark outline where visible.
Paint every yellow head pixel into skin/hair and every olive stub pixel into skin/hair. Neck retains EXACT stub silhouette, same position, width, length and straight bottom edge: front stub x248–328 ends y722; side stub x718–808 ends y732; back stub x1208–1288 ends y722. No widening, lengthening, shoulders or body. Neck skin has shadow band directly under jaw, lighter lower down, dark side outlines and NO bottom outline. No neck dots, dimples, creases or lines. Beard can cover the front neck. Back hair either covers the neck or ends with a clean outlined edge above skin; no gap at nape.
Hair/beard must be big and stylized with clear whole flowing locks and 1-art-pixel dark outline. Side and rear bushy ring should reach at least 1.4x the original head width, while leaving crown bald and head size unchanged. Beard hangs as complete continuous bushy mass over front neck, and in profile projects under nose and hangs in front of neck. Do not turn beard into a torso or shoulders. No gaps or cutouts for imaginary shoulders.

STRICT raster style: each art pixel is a hard flat 10x10 IMAGE-PIXEL square on the guide grid. Same chunky pixel size everywhere including eyes, face, outlines and hair. No tiny detail pixels, no smooth curves, no blur, no antialiasing, no gradients. HD-2D/Octopath-like clusters, large locks and distinct highlight bands.
Use ONLY these exact colors: background #FF00FF; skin #ecc69f #dfab7d #a16353 #673333 (last sparingly); hair and beard neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes, heavy brows and all outlines #24161f. Mouth hidden by moustache. No accessories. No yellow, gold or olive. No extra colors.
Front full face with personality and kind squinting eyes; side one eye, brow, prominent nose, hidden mouth; back no facial features. No text, labels, props, ground, clothes, body or shoulders.
Return a single raw 1536x1024 PNG editing the first image.
```

## Attempt 2

```text
EDIT the FIRST attached image, head-guide-key3.png, in place. SECOND attached image style-ref-r26.png is style-only reference for large flowing hair locks and highlight bands, NOT its detailed pixel resolution or bodies. This is n4 "beard", three views of one kind old man: FRONT, right-facing SIDE, BACK. Bald crown, bushy ring of grey hair sticking out at sides and back at least 1.4 times head width; huge bushy grey beard and moustache hide mouth and hang over neck. Big nose, heavy brows, kind squinting eyes. Back has no face.

Crucial: use the FIRST image's very coarse resolution! Each square art pixel must be exactly 10x10 image pixels. A head is only about 20 art-pixels across, and 18 art-pixels high. Outline is one 10x10 block thick, eyes only 2–3 such blocks, brows 3–4 such blocks. No small details, no interpolated edges, no antialiasing, no smoothing or gradients. Match the first image's existing chunky stair steps. Use flat four-tone clusters, not painterly shading. The second image ONLY informs flowing locks and highlight band design.

Keep original 1536x1024 canvas and solid #FF00FF. Do not shift or rescale anything. Replace yellow with skin and hair; olive with skin. Original crown y462. Front head centered x288; side x768; back x1248. Retain the yellow skull envelopes and original jaw positions (front/back chin at y642, side at y652). Hair and beard can extend beyond skull, actual skin skull cannot. The anatomical chin remains on the original yellow/olive boundary, with dark jaw outline where visible.
EXACT neck footprints: front x248–327, bottom y721; side x718–807, bottom y731; rear x1208–1287, bottom y721. Do not put even one neck skin pixel below those bottoms or outside original olive silhouette. Straight horizontal bottom, no bottom outline, only side outlines. Shadow band under jaw, lighter lower down, absolutely no dots, dimples, creases or lines. Beard can cover neck; hair may cover rear neck. Do not extend any neck downward to meet the beard. Hair is complete and unbroken, no gaps for shoulders. Nape hair ends cleanly above neck skin or covers it.

EXACT allowed palette ONLY: skin #ecc69f #dfab7d #a16353 #673333; hair/beard #3a3a40 #6e6e78 #a4a4ae #d8d8e0; outline/brows/lashes #24161f; eyes #20c040 and #ffffff; background #FF00FF. Mouth concealed by moustache. No yellow, gold, olive, extra tones or accessories. No body, shoulders, clothes, props, ground, text. Leave all the empty magenta space untouched. Output raw PNG at 1536x1024.
```

## Attempt 3

```text
Edit head-guide-key3.png (first image) directly, keeping its canvas, positions, skull silhouettes and neck-stub footprints exactly unchanged. Use style-ref-r26.png (second image) as STYLE ONLY for chunky locks with highlight bands and dark outlines. DO NOT copy its characters or bodies.
Only design n4, one old man in front / right profile / back views. Bald crown, bushy side and back ring of neutral grey hair, huge bushy beard and moustache hiding mouth and overlapping neck. Big nose, heavy brows, kind squinting eyes. The back view has rear hair and bald crown, no face.
Paint over yellow heads in skin/hair and olive neck stubs in skin. Make NO skin outside the original yellow and olive shapes. Preserve the original jaw line: chin stops where yellow ends. Preserve the original neck bottom: neck skin never extends below the original olive. Beard/hair may hang over neck but DO NOT draw a new strip of neck below the beard. Rear neck must stay within the original stub. No neck widening, lengthening, bottom outline, dot, dimple or crease. Use jaw shadow band and dark side outlines. No bodies, shoulders, costumes, props or ground.
Hair silhouette at least 1.4x skull width, whole continuous locks, no shoulder gaps. Retain the guide's very coarse 10x10 image-pixel art squares; dark outline also 10 pixels thick. At the scale of these heads, each face is just about 20 art pixels wide. All blocks must remain same size. Hard flat clusters, four tones per material, no antialiasing, blur, gradients or tiny pixels. Do not copy the second image's finer detail resolution.
Allowed exact palette: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair/beard #3a3a40 #6e6e78 #a4a4ae #d8d8e0; all outlines/lashes/brows #24161f; eyes #20c040 and #ffffff. No other colors, yellow, gold or olive. No accessories. Preserve the flat #FF00FF background and the 1536x1024 canvas. No text.
```

## Attempt 4

```text
Edit head-guide-key3.png (first image) directly, keeping its canvas, positions, skull silhouettes and neck-stub footprints exactly unchanged. Use style-ref-r26.png (second image) as STYLE ONLY for chunky locks with highlight bands and dark outlines. DO NOT copy its characters or bodies.
Only design n4, one old man in front / right profile / back views. Bald crown, bushy side and back ring of neutral grey hair, huge bushy beard and moustache hiding mouth and overlapping neck. Big nose, heavy brows, kind squinting eyes. The back view has rear hair and bald crown, no face.
Paint over yellow heads in skin/hair and olive neck stubs in skin. Make NO skin outside the original yellow and olive shapes. Preserve the original jaw line: chin stops where yellow ends. Preserve the original neck bottom: neck skin never extends below the original olive. Beard/hair may hang over neck but DO NOT draw a new strip of neck below the beard. Rear neck must stay within the original stub. No neck widening, lengthening, bottom outline, dot, dimple or crease. Use jaw shadow band and dark side outlines. No bodies, shoulders, costumes, props or ground.
Hair silhouette at least 1.4x skull width, whole continuous locks, no shoulder gaps. Retain the guide's very coarse 10x10 image-pixel art squares; dark outline also 10 pixels thick. At the scale of these heads, each face is just about 20 art pixels wide. All blocks must remain same size. Hard flat clusters, four tones per material, no antialiasing, blur, gradients or tiny pixels. Do not copy the second image's finer detail resolution.
Allowed exact palette: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair/beard #3a3a40 #6e6e78 #a4a4ae #d8d8e0; all outlines/lashes/brows #24161f; eyes #20c040 and #ffffff. No other colors, yellow, gold or olive. No accessories. Preserve the flat #FF00FF background and the 1536x1024 canvas. No text.
Final precision pass from the ORIGINAL GUIDE: keep bald crown top at y462 exactly, not y456 or y436. The front and rear neck bottom is y722 exclusive; side neck bottom y732 exclusive, not all the same height. Front/rear necks are 80 image pixels wide, side 90. Preserve head size and placement literally, not approximately. Front/back skulls 200 image pixels wide and 180 high; right profile skull 200 wide and 190 high. Hair should spread 280–300 image pixels wide, independent of fixed skull width. Beard big enough to obscure front neck, with large flowing greyscale locks. Avoid thin stray hair and fine texture. Make the face kind and elderly with squinting eyes, not a stern adult. Every visible color area must be a union of flat identical 10x10 blocks aligned with guide grid (x = 8 modulo 10; y = 2 modulo 10). Do not use any sub-block details. No soft shading in the skin. Background EXACT #FF00FF, not approximately magenta. All palette hex values above must be exact flat colors. Return unprocessed 1536x1024 PNG.
```


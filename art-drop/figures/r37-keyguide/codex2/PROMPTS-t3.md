# t3 prompts

Mode: built-in image tool, image edit. Four attempts total; selected attempt 2. Each call attached the original `head-guide-key2.png` first as the edit target and `style-ref-r26.png` second as style-only reference. No attempt used a generated image as its edit target. `transparent_background: false` for all calls.

## Attempt 1

```text
Use case: precise-object-edit. EDIT IMAGE 1, head-guide-key2.png, in place; image 2, style-ref-r26.png, is STYLE ONLY. Produce design t3 "mane" ONLY.
Keep the original 1536x1024 canvas, uniform #FF00FF background, large empty upper area, and the original three yellow mannequins at their EXACT existing size and coordinates. FRONT at left, right-facing SIDE in middle, BACK at right. Do not recenter, enlarge, move, crop, or rearrange anything. Preserve every original body/neck pixel except where long hair physically overlaps it. No clothes, props, ground, labels, or text.

Paint over ONLY the yellow HEAD (skull, face, ears, jaw), replacing ALL yellow in each head with skin/hair. Heads in the source occupy roughly y462–642, centered x288, x768, x1248. Close each chin/jaw with a one-art-pixel dark outline at its original jaw boundary. Side: also close back of skull. Back: end head at hairline/base of skull. The neck below the jaw remains EXACTLY the original yellow. NO skin on neck, NO new outline, shading, or shadow on neck or under chin. Original yellow shoulders, chest and arms remain unchanged. Only hair or its blue band can overlap the neck/shoulders.

Same adult woman's head in all three views: pointed chin, arched thick brows, confident half-smile, small dark eyes looking straight ahead with pure green irises. Front: full face, two eyes, brows, nose hint, mouth. Side: exact right profile with one eye, brow, nose and mouth. Back: HAIR ONLY, no face.
t3 hairstyle: long wild mane swept BACK FROM THE FOREHEAD in thick wind-blown flowing locks that fan wide BEHIND THE EARS and descend PAST THE SHOULDERS. At least 1.4 times the original head width. Two loose strands in front of ears. A NARROW PURE BLUE BAND ACROSS THE FOREHEAD. Same hairstyle from front, right side and back, consistent flowing locks and highlight bands.

Style only from image 2: chunky pixel clusters, big flowing locks, broad highlight bands, four tones per material, dark 1-art-pixel outline, expressive small eyes and thick brows, Octopath Traveler HD-2D sprite aesthetic. Do NOT copy any reference character, hairstyle, face, clothes or composition.
Strict pixel grid matching source: every art pixel is a 10x10 image-pixel square, face included. The guide grid boundaries are x=8 mod 10 and y=2 mod 10. Use hard rectangular stair steps aligned to that grid. NO smaller detail pixels, blur, antialiasing, gradients, texture, smooth curves or soft lighting.

Use ONLY these exact drawing colors:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye whites #ffffff;
lashes, brows and ALL outlines #24161f;
lips #a04848;
forehead band pure blues #183080 #2848c0 #6088f0.
NO yellow/gold/olive in the new art; original yellow remains ONLY on untouched necks and bodies. Flat background stays exactly #FF00FF. Return the raw edited 1536x1024 image.
```

## Attempt 2 — selected

```text
Use case: precise-object-edit. EDIT IMAGE 1, head-guide-key2.png, in place; image 2, style-ref-r26.png, is STYLE ONLY. Produce design t3 "mane" ONLY.
Keep the original 1536x1024 canvas, uniform #FF00FF background, large empty upper area, and the original three yellow mannequins at their EXACT existing size and coordinates. FRONT at left, right-facing SIDE in middle, BACK at right. Do not recenter, enlarge, move, crop, or rearrange anything. Preserve every original body/neck pixel except where long hair physically overlaps it. No clothes, props, ground, labels, or text.

Paint over ONLY the yellow HEAD (skull, face, ears, jaw), replacing ALL yellow in each head with skin/hair. Heads in the source occupy roughly y462–642, centered x288, x768, x1248. Close each chin/jaw with a one-art-pixel dark outline at its original jaw boundary. Side: also close back of skull. Back: end head at hairline/base of skull. The neck below the jaw remains EXACTLY the original yellow. NO skin on neck, NO new outline, shading, or shadow on neck or under chin. Original yellow shoulders, chest and arms remain unchanged. Only hair or its blue band can overlap the neck/shoulders.

Same adult woman's head in all three views: pointed chin, arched thick brows, confident half-smile, small dark eyes looking straight ahead with pure green irises. Front: full face, two eyes, brows, nose hint, mouth. Side: exact right profile with one eye, brow, nose and mouth. Back: HAIR ONLY, no face.
t3 hairstyle: long wild mane swept BACK FROM THE FOREHEAD in thick wind-blown flowing locks that fan wide BEHIND THE EARS and descend PAST THE SHOULDERS. At least 1.4 times the original head width. Two loose strands in front of ears. A NARROW PURE BLUE BAND ACROSS THE FOREHEAD. Same hairstyle from front, right side and back, consistent flowing locks and highlight bands.

Style only from image 2: chunky pixel clusters, big flowing locks, broad highlight bands, four tones per material, dark 1-art-pixel outline, expressive small eyes and thick brows, Octopath Traveler HD-2D sprite aesthetic. Do NOT copy any reference character, hairstyle, face, clothes or composition.
Strict pixel grid matching source: every art pixel is a 10x10 image-pixel square, face included. The guide grid boundaries are x=8 mod 10 and y=2 mod 10. Use hard rectangular stair steps aligned to that grid. NO smaller detail pixels, blur, antialiasing, gradients, texture, smooth curves or soft lighting.

Use ONLY these exact drawing colors:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye whites #ffffff;
lashes, brows and ALL outlines #24161f;
lips #a04848;
forehead band pure blues #183080 #2848c0 #6088f0.
NO yellow/gold/olive in the new art; original yellow remains ONLY on untouched necks and bodies. Flat background stays exactly #FF00FF. Return the raw edited 1536x1024 image.
CORRECTION / highest priority: The rendering must have the SAME COARSE PIXEL RESOLUTION as the yellow guide. The original head is only about 20 ART PIXELS wide, and 18 ART PIXELS tall. Use that exact coarse resolution for the face: eyes approximately 2–3 whole 10x10 blocks wide, iris ONE whole 10x10 block, mouth 3–4 whole blocks. Outline is exactly ONE 10x10 block thick, no thinner linework. Hair also built entirely of 10x10 blocks, broad simple locks with flat solid color bands. Do not introduce the fine small 3–5px detail of the style reference. No painterly texture or tiny pixel clusters. Do not resample or soften the original yellow mannequin. Preserve the exposed yellow shoulders and neck pixel-for-pixel. The jaw must meet the existing neck at the original position, particularly in the side view: don't shift face right. Complete every original yellow head area, including underside of jaw and back of skull. Preserve the empty top and overall source arrangement.
```

## Attempt 3

```text
EDIT the first attached image, head-guide-key2.png, locally: replace its three yellow HEADS with the same woman's face/hair in front, right profile, and back. The second attached image is a STYLE-ONLY reference for broad flowing locks, highlight bands, thick brows, small eyes and outlines; DO NOT copy its characters or hairstyles.
CRITICAL: Preserve source pixels outside the new heads/hair. Output must be exactly 1536x1024. Do not shift, resize or redraw the mannequins. Keep the huge empty upper half. Keep the background a perfectly flat solid #FF00FF. Keep original yellow NECKS and BODIES exactly untouched, except hair overlapping them. No skin, added outlines, new shading or shadows on neck/shoulders/chest/arms. Head stops at the original jaw, closed by a dark outline; side jaw and back of skull also closed. Every original yellow skull/face/ear/jaw pixel must be replaced with hair or skin. Back view is hair only.
Design t3 "mane": adult woman with pointed chin, arched brows, confident HALF-smile, eyes looking straight forward. Front face has both eyes, brows, nose hint and mouth; side faces right with one eye/brow/nose/mouth. Long wild mane swept backward off the forehead, thick wind-blown locks fanning wide behind ears, flowing past shoulders. Hair width at least 1.4x skull width. Two loose locks in front of ears and a narrow blue band across forehead. Same mane from all three directions. No clothes or props.
COARSE HARD PIXELS: EXACT uniform 10x10 solid squares matching guide grid (x boundaries at 8 mod 10, y boundaries at 2 mod 10). This face fits about 20 blocks wide and 18 blocks tall. Draw each eye using only 2–3 large blocks with a single green block, mouth only 3–4 large blocks. Every contour has crisp square steps. Outline 10px thick. Use simple flat solid bands within big locks. Zero blur, zero antialiasing, zero little pixels, zero texture, zero smooth shading.
EXACT palette, no additional shades: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; green iris #20c040; white #ffffff; outline/lashes/brows #24161f; lips #a04848; blue band #183080 #2848c0 #6088f0. NO yellow, gold or olive in the art. Yellow is only the unchanged source neck and body. Treat as a lossless flat-color pixel sprite edit, not a painted illustration. No labels or new elements.
```

## Attempt 4

```text
EDIT the first attached image, head-guide-key2.png, locally: replace its three yellow HEADS with the same woman's face/hair in front, right profile, and back. The second attached image is a STYLE-ONLY reference for broad flowing locks, highlight bands, thick brows, small eyes and outlines; DO NOT copy its characters or hairstyles.
CRITICAL: Preserve source pixels outside the new heads/hair. Output must be exactly 1536x1024. Do not shift, resize or redraw the mannequins. Keep the huge empty upper half. Keep the background a perfectly flat solid #FF00FF. Keep original yellow NECKS and BODIES exactly untouched, except hair overlapping them. No skin, added outlines, new shading or shadows on neck/shoulders/chest/arms. Head stops at the original jaw, closed by a dark outline; side jaw and back of skull also closed. Every original yellow skull/face/ear/jaw pixel must be replaced with hair or skin. Back view is hair only.
Design t3 "mane": adult woman with pointed chin, arched brows, confident HALF-smile, eyes looking straight forward. Front face has both eyes, brows, nose hint and mouth; side faces right with one eye/brow/nose/mouth. Long wild mane swept backward off the forehead, thick wind-blown locks fanning wide behind ears, flowing past shoulders. Hair width at least 1.4x skull width. Two loose locks in front of ears and a narrow blue band across forehead. Same mane from all three directions. No clothes or props.
COARSE HARD PIXELS: EXACT uniform 10x10 solid squares matching guide grid (x boundaries at 8 mod 10, y boundaries at 2 mod 10). This face fits about 20 blocks wide and 18 blocks tall. Draw each eye using only 2–3 large blocks with a single green block, mouth only 3–4 large blocks. Every contour has crisp square steps. Outline 10px thick. Use simple flat solid bands within big locks. Zero blur, zero antialiasing, zero little pixels, zero texture, zero smooth shading.
EXACT palette, no additional shades: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; green iris #20c040; white #ffffff; outline/lashes/brows #24161f; lips #a04848; blue band #183080 #2848c0 #6088f0. NO yellow, gold or olive in the art. Yellow is only the unchanged source neck and body. Treat as a lossless flat-color pixel sprite edit, not a painted illustration. No labels or new elements.
FINAL LOCAL-EDIT PRECISION: Work from the ORIGINAL first image, not a reconstruction. All original bodies end at y=831 inclusive; y>=832 remains background except newly drawn hair. Do not extend or lower bodies. Front center x=288, side center x=768, back center x=1248. Original skull tops y=462, jaw bases around y=642; necks immediately below remain yellow. The source front body occupies x128–447, back body x1088–1407, side body about x708–827. These are fixed anchors, not approximations to redesign. All exposed yellow pixels must remain IDENTICAL, and every background pixel not occupied by the new head or mane must remain IDENTICAL #FF00FF. Do not repaint the entire canvas. Preserve silhouette, body bottom, shoulder position, and head/jaw position exactly. No smoothing or texture anywhere. Make mouth a subtle asymmetric confident half-smile rather than a broad grin; eyebrows arched. Keep face details in the exact same 10x10 solid block size as the guide.
```


# t5 cascade — prompts

Tool: built-in `image_gen.imagegen`, edit mode. Four attempts total; no CLI fallback.

Every attempt used these original inputs in this order:
1. `head-guide-key3.png` — edit target and placement guide.
2. `style-ref-r26.png` — style-only reference.

`transparent_background: false`. Each attempt restarted from the original guide, not from an earlier output. Attempt 4 is saved byte-for-byte as `t5.png`; attempts 1–3 are in `rejected/`.

## Attempt 1

```text
Use case: style-transfer. Perform a precise edit of image 1, head-guide-key3.png. Image 1 is the mandatory geometry and canvas; image 2, style-ref-r26.png, is STYLE ONLY (chunky pixel clusters, four tones per material, flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline). Do not copy any character, face, hairstyle, clothing or pose from image 2.

Create design t5 "cascade" only: the SAME adult woman in FRONT, right-facing SIDE profile, and BACK views, in that exact left-to-right order, painted over the three yellow guide heads. Very long, thick wavy neutral-grey hair, side parting, one heavy wave across the temple, broad overlapping waves pouring to mid-back, ends curling outward. Soft oval face, straight calm brows, small closed smile. Front full face with two eyes, brows, nose hint and mouth; profile with one eye, brow, nose and mouth; back hair only.

LOCK image 1 geometry: output exactly 1536x1024. Keep flat #FF00FF background. Retain the yellow skulls' exact size and location underneath the new hair. Front head centered near x288, side near x768, back near x1248. All skull tops start near y462; front/back chin ends at the original jaw line y642 and side chin at original jaw boundary near y652. Do not recenter, enlarge, shrink, or move these heads. Hair may extend outside the original skull. Use its 10x10 image-pixel art grid (original boundaries x=8 modulo 10, y=2 modulo 10): every art pixel including facial details is one same-sized 10x10 square, hard edges, zero blur, zero antialiasing, no gradients. Draw dark outlines one art pixel thick.

Completely replace ALL bright-yellow head pixels, including yellow/gold edge tones, with skin or hair. The original yellow/olive junction is the exact jaw/chin boundary. Close jaw/chin with a dark outline AT that boundary, never lower. The dark olive neck markers are not skin: leave their original pixels untouched wherever visible. No skin, shadow, shading, or painted outline added onto the olive neck. Only hair may occlude the neck.

Hair silhouette at least 1.4 times head width (roughly 280-320 image pixels wide per view) and long enough to end around y900, safely above canvas bottom. Hair is complete and unbroken: front two long flowing side masses hanging beside the neck; back one solid continuous mass covering neck and continuing down; side long continuous hair falling behind neck. No missing chunks, internal magenta holes, shoulder-shaped gaps or cutouts. No torso, shoulders, clothes, props, ground or text.

EXACT flat drawing palette only:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040, eye white #ffffff, lashes/brows/ALL outlines #24161f, lips #a04848.
No accessory needed; any accessory must be only #183080 #2848c0 #6088f0.
No yellow, gold or olive in the new art. Original untouched olive neck marker remains allowed. Background exactly #FF00FF. Four flat tones per material; big sculpted waves with broad stepped highlight bands. Preserve empty upper canvas and original mannequin alignment.
```

## Attempt 2

```text
Use case: style-transfer. Perform a precise edit of image 1, head-guide-key3.png. Image 1 is the mandatory geometry and canvas; image 2, style-ref-r26.png, is STYLE ONLY (chunky pixel clusters, four tones per material, flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline). Do not copy any character, face, hairstyle, clothing or pose from image 2.

Create design t5 "cascade" only: the SAME adult woman in FRONT, right-facing SIDE profile, and BACK views, in that exact left-to-right order, painted over the three yellow guide heads. Very long, thick wavy neutral-grey hair, side parting, one heavy wave across the temple, broad overlapping waves pouring to mid-back, ends curling outward. Soft oval face, straight calm brows, small closed smile. Front full face with two eyes, brows, nose hint and mouth; profile with one eye, brow, nose and mouth; back hair only.

LOCK image 1 geometry: output exactly 1536x1024. Keep flat #FF00FF background. Retain the yellow skulls' exact size and location underneath the new hair. Front head centered near x288, side near x768, back near x1248. All skull tops start near y462; front/back chin ends at the original jaw line y642 and side chin at original jaw boundary near y652. Do not recenter, enlarge, shrink, or move these heads. Hair may extend outside the original skull. Use its 10x10 image-pixel art grid (original boundaries x=8 modulo 10, y=2 modulo 10): every art pixel including facial details is one same-sized 10x10 square, hard edges, zero blur, zero antialiasing, no gradients. Draw dark outlines one art pixel thick.

Completely replace ALL bright-yellow head pixels, including yellow/gold edge tones, with skin or hair. The original yellow/olive junction is the exact jaw/chin boundary. Close jaw/chin with a dark outline AT that boundary, never lower. The dark olive neck markers are not skin: leave their original pixels untouched wherever visible. No skin, shadow, shading, or painted outline added onto the olive neck. Only hair may occlude the neck.

Hair silhouette at least 1.4 times head width (roughly 280-320 image pixels wide per view) and long enough to end around y900, safely above canvas bottom. Hair is complete and unbroken: front two long flowing side masses hanging beside the neck; back one solid continuous mass covering neck and continuing down; side long continuous hair falling behind neck. No missing chunks, internal magenta holes, shoulder-shaped gaps or cutouts. No torso, shoulders, clothes, props, ground or text.

EXACT flat drawing palette only:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040, eye white #ffffff, lashes/brows/ALL outlines #24161f, lips #a04848.
No accessory needed; any accessory must be only #183080 #2848c0 #6088f0.
No yellow, gold or olive in the new art. Original untouched olive neck marker remains allowed. Background exactly #FF00FF. Four flat tones per material; big sculpted waves with broad stepped highlight bands. Preserve empty upper canvas and original mannequin alignment.

PRECISION PRIORITY for this attempt: the original guide is an exact placement template, not an approximate pose. The last rendering failed because its chin dropped below the original jaw line, neck markers were altered, background was textured, and its pixels were softened. Paint the original head without translating it: front chin outline must occupy y632-641 with ZERO SKIN below y641; right-facing profile chin may reach y651 but ZERO SKIN below y651. Front olive neck starts y642 and ends y721; profile olive marker ends y731. These exact original marker pixels must remain unchanged, only hair may cover them. Keep front face within the original yellow head silhouette. Every color region must be flat, no texture, noise, dithering, softened edges or subtle color variation. All edges on the original 10x10 grid. Entire blank area is one exact solid #FF00FF. Do not copy the stylistic reference's image texture. No tiny magenta holes inside back hair.
```

## Attempt 3

```text
EDIT the FIRST attached image directly. Do not remake or reinterpret its layout. Preserve all original pixels except yellow HEAD pixels and where new hair covers the image. SECOND attached image is a STYLE-ONLY reference for chunky locks, dark outlines and expressive features; do not copy characters, hairstyles, bodies or its texture.

Design t5 "cascade": same adult woman in front, right-facing profile, back. Very long thick wavy neutral-grey hair, side part, heavy temple wave, broad overlapping waves with curled-out ends, to mid-back. Soft oval face, calm straight brows, small closed smile, green eyes. Full features in front; one eye/nose/mouth in profile; hair only in back. Hair at least 1.4x skull width. Hair hangs complete below neck: front down both sides, side behind neck, back one solid mass covering neck. No shoulder cut-outs or gaps.

CRITICAL: PAINT INSIDE THE YELLOW HEAD, the face must exactly fit the original yellow head. NO FACE PIXELS OUTSIDE THE YELLOW MASK. Keep the chin at the yellow/olive junction. The lower front chin outline is at y632–641, never at y662. Side chin stops at the original yellow boundary, never lower. Olive neck is immutable: no skin there, no shadow there, no new outline there; hair is the sole allowed occlusion. Do not move or resize heads. Keep original background pixels unchanged, pure #FF00FF. Keep 1536x1024 canvas unchanged. Front head near x288; profile near x768; back near x1248. Original scalp top y462.

Render as TRUE COARSE PIXEL ART: every pixel is a flat solid 10x10 image-pixel square, including eyes, nose, mouth and hair. Original grid origins x8 y2 modulo 10. Simplify features to that grid. No fine pixels, antialiasing, texture, dithering, blur or gradients. One-art-pixel dark outlines. Four flat tones per material, EXACT HEX PALETTE:
skin #ecc69f #dfab7d #a16353 #673333 sparingly;
hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye white #ffffff; outlines, lashes, brows #24161f; lips #a04848.
No accessory. All yellow head/ear/edge pixels must be fully replaced. No new yellow, gold or olive. Retain the untouched original olive neck markers. No bodies, shoulders, clothing, props, ground, text. Hair ends around y900. The upper canvas stays blank.
```

## Attempt 4

```text
Edit head-guide-key3.png (FIRST image) for design t5 CASCADE, preserving its exact canvas and placement. SECOND image is reference for drawing STYLE ONLY, not character designs: big flowing locks, highlight bands, chunky pixels, dark outlines.

Draw the same adult woman on the three guide heads: FRONT, right-facing PROFILE, BACK. Very long thick wavy hair, side parting, a heavy temple wave, long broad overlapping cascading waves ending in outward curls at mid-back (around image y900). At least 1.4 times the yellow head width. Soft oval face, calm straight brows, small closed smile, small green eyes. Full face front, one eye/nose/mouth side, only hair back.
Long hair MUST be complete: two unbroken masses beside neck in front; behind neck in profile; ONE SOLID MASS in back covering the neck and extending all the way to y900. Absolutely no neck opening, shoulder notch, magenta hole or central gap in BACK hair. No body or shoulders.

Original image is an exact PAINTING TEMPLATE. Replace all yellow head pixels including ears and gold edges. Keep skulls exactly the same size and location. Face constrained INSIDE original yellow silhouette. Close jaw with dark outline at original yellow-to-olive boundary: front chin ends at y641, side chin ends at y651. Never extend skin/chin lower. Visible olive neck marker pixels must remain EXACTLY original, no repaint, shadow or skin. Hair alone may cover neck markers. No new yellow/gold/olive.

Keep 1536x1024 canvas. Front skull centered x288, profile x768, back x1248, original scalp starts y462. Do not recenter scene; leave large blank upper region. Hair may expand beyond the scalp. Entire background remains perfectly flat exact #FF00FF, NO texture.

COARSE 10x10 image-pixel blocks throughout including the facial features, grid x8/y2 modulo 10. Crisp solid rectangles, 1-art-pixel dark outlines. ZERO antialiasing, gradients, blur, grain or texture. Use exactly FOUR FLAT tones each for hair and skin.
Skin #ecc69f #dfab7d #a16353 #673333 sparingly.
Hair neutral grey ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0.
Iris #20c040, whites #ffffff, lashes/brows/ALL outlines #24161f, lips #a04848.
No accessories, clothes, props, ground, text, labels or extra objects.
This is very long flowing mid-back hair, NOT collar-length hair. Lower front and side hair ends and solid back hair end must reach near y900 without being cropped. Keep head/chin fixed while extending ONLY hair.
```


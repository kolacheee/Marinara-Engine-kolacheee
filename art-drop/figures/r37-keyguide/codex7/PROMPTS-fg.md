# Attempt 1

Tool: built-in image_gen (edit). Target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Create only design fg: one bald man in his late twenties, shown in FRONT, SIDE facing right, and BACK views, as a game face sprite sheet.

INPUT ROLES: Image 1, head-guide-key3.png, is the EDIT TARGET. Edit its placeholder heads and neck stubs in place. Image 2, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, four-tone material shading, small dark eyes, strong brows and dark outline in an Octopath Traveler HD-2D look. Do NOT copy any reference character or face, hair, clothing, body, pose, or composition.

LOCKED LAYOUT: Preserve the edit target's 1536x1024 canvas and flat solid #FF00FF background. Preserve all three head positions, sizes, skull silhouettes and front/right-profile/back ordering exactly. Preserve the large empty background. No text. Each art pixel is a hard-edged 10x10 image-pixel block on the guide's existing grid; no smaller pixels, antialiasing, blur, smooth gradients or texture.

PAINT TARGET: Completely replace every bright yellow/gold head placeholder pixel, including the top of the bald skull, forehead, face, ears, jaw and original outline, with the specified skin palette and dark outline. The skull must keep the original top, sides and back contours. Keep the whole head including dark outline inside the guide's head silhouette; at absolute maximum the outline may extend ONE 10x10 block, but prefer exact containment. Ears stay small and extend no farther out than the guide's ears. From the ears down, taper the face toward a lean, firm chin: no square jaw block, bulging cheeks or jowls. Never widen the guide's jaw. The chin ends ON the yellow/olive jaw boundary, NEVER below it.

NECK: Replace the dark olive stub with skin in exactly its original position, width and length, keeping its straight bottom edge. No widening, lengthening, body, shoulders, clothes, props or ground. Clear shadow band directly under the jaw/chin, lighter skin lower down, dark outline down each side, NO outline across the bottom. Plain neck: no dots, dimples, creases, lines or decoration.

FG IDENTITY: Same man in all three views; late twenties, lean face with a firm chin, level brows, alert eyes, relaxed CLOSED mouth with a slight one-sided smile. Completely bald and clean-shaven: no hair, beard, stubble, moustache, sideburns or hat. Only eyebrows and eyelashes. Calm simple skull shading: base with one soft-shaped but hard-pixel-edged highlight region, no shiny white spot, veins or skull wrinkles.

FEATURE SIZES: Each eye at most 3 blocks (30 image pixels) wide. Each iris is pure green #20c040 and at least 2 blocks wide by 2 blocks tall (20x20 image pixels), centered in its eye. Both front irises must match exactly. Keep the eye shape modest, with dark lashes and limited white. Each brow at most ONE block (10 image pixels) thick in BOTH front and side views, level and strong. Mouth no wider than one third of the face width.

FRONT: Symmetric face about x=288: identical eye sizes and shapes, equal distance from center, equal iris widths, centered pupils, eyes looking straight ahead, matching ears. Center the nose and the overall mouth on that axis. The only intentional asymmetry is a subtle lift of one mouth corner for fg's slight one-sided closed smile.
SIDE: Strict right-facing profile, one eye, one level brow, nose, closed mouth and one ear; same identity and restrained feature sizes.
BACK: Bald back of the same head, two small ears and neck, NO facial features.

EXACT PALETTE ONLY: background #FF00FF; skin light #ecc69f, skin base #dfab7d, shadow #a16353, deep shadow #673333 used sparingly; brows neutral grey #3a3a40 and #6e6e78; irises pure green #20c040; eye whites #ffffff; lashes, pupils and ALL outlines #24161f; lips #a04848. No other colors. No yellow, gold or olive remains anywhere. Preserve crisp, uniform 10x10 blocks and the guide's exact layout. Return the edited image only.
```
# Attempt 2

Tool: built-in image_gen (edit). Target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`. Exactly one image-tool call in this run.

Exact prompt:

```text
Use case: precise-object-edit. EDIT Image 1, head-guide-key3.png, in place. Image 2, style-ref-r26.png, is STYLE-ONLY: use its chunky pixel clusters, restrained four-tone shading, dark outlines and Octopath Traveler HD-2D sprite drawing language, NEVER its people, faces, hair, bodies, clothes or composition. Produce ONLY design fg, a completely bald, clean-shaven man in his late twenties, in FRONT, right-facing SIDE, BACK views.

HIGHEST PRIORITY CORRECTION FOR ATTEMPT 2 — EYES AND BROWS:
Every visible eye, including the profile eye, is exactly 3 art blocks wide and 2–3 art blocks TALL (30 image pixels wide, 20–30 image pixels tall). In EACH eye, the pure green #20c040 iris must visibly occupy at least TWO blocks across AND TWO full blocks vertically: minimum 20 by 20 image pixels. Draw substantial square green iris areas, NOT a one-block-tall green stripe. Keep the two front irises identical, centered in their eyes, looking straight ahead; keep any pupil centered without reducing the green iris to a thin stripe. Allocate adequate eye height for the full two-row green iris. Do not let upper lashes, eyebrows, shading or pupils cover away either required green row. Both FRONT brows are EXACT identical horizontal mirror images about x=288, equally long, at the same height and distance from the center, each exactly ONE art block (10 image pixels) thick. Neither brow is raised or slanted. The side brow is also level and exactly one block thick. Separate brows clearly from lashes with skin. Make eyes alert.

LOCK THE TARGET: retain the original 1536x1024 canvas, entirely flat #FF00FF background, large empty margins, and exact positions, sizes and view order of all three head-and-neck sprites. Each art pixel is a uniform, flat, hard-edged 10x10 image-pixel block on the existing guide grid. No antialiasing, blur, fine subpixel detail, texture, grain, gradients or soft edges. No text or labels.

HEAD GEOMETRY: Paint over ALL yellow/gold pixels of the placeholder skulls, forehead, face, ears, jaw and old outline with the specified skin and outline colors. Keep the original skull top, sides and back contour exactly. Keep the head INCLUDING its dark outline inside the original yellow head shape; at absolute maximum one 10px block tolerance, but prefer exact containment. Small ears must reach no farther outward than the guide's ears. From the ears down, taper the cheeks and jaw toward a lean, firm chin. No square jaw, jowls, broad bulging cheeks or extra width. The chin ends exactly ON the original yellow/olive junction, NEVER below it. On front and back the head/neck junction is around y=642; preserve the actual guide boundary, not a longer face.

NECK GEOMETRY: Paint over each olive neck stub with the same skin colors, preserving exactly its original location, width, length and straight bottom. Do not widen, lengthen or shorten it. Preserve the different profile stub geometry. Clear shadow band immediately under the jaw/chin, lighter lower neck, dark outline down both sides, NO outline across the bottom. Plain neck: no dots, dimples, creases, decorative lines or central marks. No body, shoulders, clothes, props or ground.

FG DESIGN: Same man in all views, late twenties, lean face, firm chin, level brows, alert modest-sized eyes, relaxed closed mouth with a slight one-sided smile. Mouth at most one third of face width, centered overall, with only a subtle lift of one corner. No teeth or open mouth. Entirely bald, no hair, beard, stubble, moustache, sideburns or hat; brows and lashes only. Calm bald-skull shading: base tone and a single simple hard-edged highlight cluster, no shiny white patch, veins or skull wrinkles.

FRONT: Symmetric face about x=288, identical eye shapes/sizes, equal distances from center, identical green iris dimensions, centered pupils, straight-ahead gaze, EXACT mirrored level one-block-thick brows, matching ears. Nose and overall mouth centered on x=288. Only the slight lift of one mouth corner may be asymmetric.
SIDE: Strict profile facing right, exactly one eye with a full minimum 20x20 green iris, one thin level brow, nose, closed mouth and one ear.
BACK: Bald back of head, both small ears and neck, no facial features.

EXACT FLAT PALETTE, NOTHING ELSE:
Background #FF00FF.
Skin only four tones: light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 sparingly.
Brows neutral greys #3a3a40 and #6e6e78.
Irises pure green #20c040, whites #ffffff.
Lashes, pupils and ALL outlines #24161f.
Lips #a04848.
No yellow, gold or olive anywhere, no extra intermediate colors.

Final visual check before returning: EACH iris is at least TWO blocks TALL as well as TWO blocks WIDE, never a horizontal green slit; eyes are 3 blocks wide and 2–3 tall; front brows are identical mirrored one-block-thick level bars. Preserve exact guide silhouettes, jaw boundaries, neck stubs and canvas. Return only the edited sprite sheet.
```


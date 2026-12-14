# fh prompts

## Attempt 1

Tool: built-in image_gen; edit target: `head-guide-key3.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit the FIRST attached image, head-guide-key3.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, restrained four-tone materials and dark outline treatment, but do not copy any character, face, hair, costume, pose, body or layout from it.

Make ONLY design fh: the same completely bald man of about seventy in all three existing head silhouettes. He has a thin weathered face, hollow temples, a long nose, deep-set eyes under sparse brows, thin lips pressed flat, and a few fine wrinkles on the forehead. He is not smiling. Use only a few restrained facial creases to communicate age. No hair, beard, moustache, stubble, hat or scalp hair whatsoever; only eyebrows and lashes. Ignore all other designs.

PRESERVE THE FIRST IMAGE AS AN EXACT REGISTRATION TEMPLATE. Keep the 1536x1024 canvas and the flat opaque #FF00FF background. Retain all the empty space. Keep the three heads exactly where they are, at exactly their existing size: FRONT at left, right-facing SIDE in the middle, BACK at right. Do not zoom, crop, enlarge, reposition or rearrange them. No body, shoulders, clothing, props, ground, labels, text or watermark.

Paint over ALL of the bright yellow head placeholder, including the entire bald skull to its very top, forehead, face, ears and jaw, using skin tones. Keep the skull silhouette at exactly the guide's top, sides and back. The whole head INCLUDING its dark outline must stay inside the guide's yellow head footprint, with at most ONE 10x10 block tolerance for the outline; prefer no expansion. Small ears must reach no further out than the guide's ears. From the ears down, narrow the face toward a thin chin. No square block of jaw, jowls or bulging cheeks. Only the lower jaw may be narrower than the guide, filling the vacated area with the original magenta. Never widen the head. The chin ends ON the boundary where the yellow head meets the dark olive neck, never below that jaw line. Close the entire head with the dark outline.

Repaint each dark olive neck stub as skin, preserving its exact position, width, length and straight bottom edge. Do not widen or lengthen any neck. Add a clear shadow band immediately under the jaw/chin, lighter skin farther down, dark outlines down both neck sides, and NO dark outline across the neck's bottom. Keep the neck completely plain: no dot, dimple, crease or internal line. Leave no yellow, gold or olive anywhere.

FRONT: perfectly symmetric facial features about x=288. Identical eyes, same size and shape, equal distances from the centre, centred pupils looking straight ahead; nose and flat closed mouth exactly on the centre line; matching small ears. Each eye must be at most 3 pixel-art blocks wide (30 image pixels). Each iris must be at least 2 blocks wide and 2 blocks tall (20x20 image pixels), pure #20c040 green and centred in the eye, identical in both eyes. Keep brows sparse and at most one block thick. Keep the thin pressed-flat mouth no wider than one third of the face width.
SIDE: profile facing RIGHT, one modest eye with pure green iris, one sparse brow at most one block thick, one long nose, closed thin flat mouth, one small ear. Keep all features within the guide silhouette; do not extend the nose past the guide.
BACK: bald back of the same head, two small ears and neck only; absolutely no facial features.

Style: Octopath Traveler inspired HD-2D sprite pixel art, with chunky flat colour clusters, dark outlines and exactly uniform 10x10 image-pixel art blocks matching the guide's grid. Hard stair-step edges, no blur, no anti-aliasing, no gradients, no texture/noise, no subpixel details. Features must remain modest; do not enlarge eyes or thicken brows to match the style reference. Calm simple skull shading: base tone and one soft-shaped but hard-edged highlight region. No shiny white scalp spot, veins or wrinkles on the dome of the skull; place the requested few fine age wrinkles only on the forehead near the brows.

Use ONLY this exact palette:
Background #FF00FF.
Skin #ecc69f highlight, #dfab7d base, #a16353 shadow, #673333 deep shadow used sparingly.
Brows neutral greys #3a3a40 and #6e6e78.
Irises pure green #20c040.
Eye whites #ffffff.
Lashes, pupils and ALL outlines #24161f.
Lips #a04848.
No other colours.

Return one edited sprite sheet at 1536x1024. The guide's exact placement, silhouette scale, jaw boundaries, neck footprints, three-view order and consistent 10x10 grid are essential.
```

## Attempt 2

Tool: built-in image_gen; edit target: `head-guide-key3.png`; style-only reference: `style-ref-r26.png`; `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit. Make one edited image for bald face design fh only.

INPUTS: Image 1, head-guide-key3.png, is the EDIT TARGET and exact registration template. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, dark outlines, Octopath Traveler HD-2D sprite drawing. Do not copy its faces, characters, hair, clothing, bodies or layout.

HIGHEST PRIORITY CORRECTION FOR ATTEMPT 2 — GREEN IRIS SIZE AND IDENTICAL FRONT EYES:
Every visible iris, including the side-view iris, must contain a clearly visible pure #20c040 green patch at least TWO art blocks WIDE AND TWO art blocks TALL: at least 20 image pixels wide AND 20 image pixels tall. Draw green as a substantial 2-by-2 square cluster, never a one-block-wide vertical sliver or tiny green dot. In the front view, construct the two eyes with EXACTLY IDENTICAL shapes and identical 2-by-2 green clusters, centred within each eye at equal distances from the face centre x=288, looking straight ahead. Both green patches must have the same width, height, shape, colour and vertical placement. Keep pupils centred, but do not let pupils, eyelids, brow shadows or deep-set sockets obscure or shrink the required visible 2-by-2 green area. Deep-set means shadow AROUND the eyes, not hiding the green. Each whole eye is still modest, at most THREE art blocks wide (30 image pixels); brows at most ONE art block thick (10 image pixels). Preserve these green dimensions even if the eyes need to be less hooded. Check that BOTH front eyes have two full green columns AND two full green rows before returning.

SUBJECT fh: the same completely bald man of about seventy in all three views. Thin weathered face, hollow temples, long nose, deep-set eyes under sparse neutral-grey brows, thin lips pressed flat, a few fine forehead wrinkles. No smile. Lower face narrows from the ears toward the thin chin. No square jaw block, jowls or bulging cheeks. Completely bald and clean-shaven: no hair, beard, moustache, stubble, hat or scalp hair. Only brows and lashes.

EXACT COMPOSITION: Keep the original 1536x1024 canvas, flat opaque #FF00FF background and all empty space unchanged. Keep all three existing heads at their exact original size and position. View order: FRONT left, SIDE facing RIGHT middle, BACK right. Do not zoom, crop, enlarge or reposition. No body, shoulders, clothes, props, ground, labels, text or watermark.

HEAD SHAPE: Paint over the entire bright-yellow placeholder head with skin, including skull to its very top, forehead, face, ears and jaw. Keep exactly the guide skull shape at top, sides and back. The entire head INCLUDING its dark outline stays inside the guide's yellow footprint plus at most ONE 10x10 block; prefer no expansion. Small ears reach no farther out than the guide's ears. Taper the jaw inward from the ears, never widen it; vacated lower-jaw space becomes background magenta. Chin and jaw end exactly ON the yellow/olive boundary, never below it. In the front the guide jaw boundary is y=642: do not extend the chin down into the neck. Close the head with a dark outline.

NECK: Replace each dark olive stub with the same skin palette. Keep its exact position, width, length and straight bottom edge. No widening, lengthening or shoulders. Clear shadow band directly under the jaw/chin, lighter lower down, dark outlines down both neck sides, NO outline across the bottom edge. Plain neck: no dot, dimple, crease or internal line. Leave no yellow, gold or olive anywhere.

VIEWS: Front facial features symmetric about x=288: identical eyes and green irises, centred pupils looking straight ahead, equal eye spacing, matching ears, nose and flat closed mouth exactly on centre. Mouth no wider than one third of the face width; lips thin. Side profile faces right: one eye with the same at-least-20x20 pure-green iris, one sparse brow at most 10 pixels thick, one long nose, one flat closed mouth, one small ear. Keep the nose within the guide silhouette. Back: bald back of the same head, two small ears and neck only, NO face.

PIXEL MEDIUM: Every art pixel is a uniform 10x10 image-pixel square matching the guide grid. Hard crisp block edges, chunky flat-colour clusters, NO blur, antialiasing, gradients, texture, noise, subpixel details or variable pixel sizes. Calm simple skull shading: base with one restrained hard-edged highlight region. No shiny white spot, scalp veins or wrinkles on the skull dome. A few forehead age lines near brows only, using the same 10x10 grid.

EXACT PALETTE ONLY:
Background #FF00FF, perfectly flat and opaque.
Skin: #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow sparingly.
Brows: neutral greys #3a3a40 and #6e6e78.
Irises: pure green #20c040.
Eye whites: #ffffff.
Lashes, pupils and ALL outlines: #24161f.
Lips: #a04848.
No other colours.

Return the edited 1536x1024 sprite sheet. Before returning, ensure both front irises are visibly identical 2-by-2 green blocks or larger, centred in their eyes, and the side iris also meets the 2-by-2 minimum. Preserve head registration, jaw boundaries, neck footprints and uniform blocks.
```

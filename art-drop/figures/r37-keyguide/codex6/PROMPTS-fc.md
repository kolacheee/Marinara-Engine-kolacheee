# fc image-edit prompt

## Attempt 1

Built-in image tool. Edit target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

```text
Use case: precise-object-edit.
Create ONLY face design fc from the brief: one completely bald woman of about seventy, shown as FRONT, right-facing SIDE profile, and BACK, in that left-to-right order.

INPUT ROLES: Image 1, head-guide-key3.png, is the EDIT TARGET. Paint directly over its three placeholder heads and neck stubs, retaining their exact locations, scale, silhouettes and canvas. Image 2, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, four-tone material shading, small dark eyes with strong brows and dark outline treatment. Do not copy any reference character, face, hair, clothing, body, pose or composition.

CANVAS AND GEOMETRY: Keep the original 1536x1024 canvas and flat solid #FF00FF background. Retain all the empty space and the three small heads exactly where the guide places them. Do not enlarge, move, rearrange or recenter them. Every art pixel is a hard-edged 10x10 image-pixel block on the existing guide grid. Keep this same block size throughout. No blur, antialiasing, gradients, texture, fine subpixel details, text or labels.

HEAD REPLACEMENT: Completely paint over every bright yellow/gold placeholder pixel, including skull, crown, forehead, face, ears and jaw, with the specified skin palette and outline. Preserve exactly the guide's skull top, sides and back contour; never make the head wider or taller. The chin ends ON the boundary where the yellow head meets the dark olive neck, never below that jaw line. Keep the existing jaw footprint, with only a slightly narrower chin if needed. Enclose the whole head in the dark outline, within the guide silhouette.

NECK REPLACEMENT: Completely paint over the dark olive stub as a skin-tone neck, at exactly the same position, width, length and straight bottom edge as the original. Strong shadow band immediately under the jaw and chin; lighter lower down. Dark outline down both sides, NO outline across the bottom edge. Plain neck: no dot, dimple, crease, internal line, jewelry, shoulders or extension.

FC IDENTITY: An elderly woman around seventy, soft sagging cheeks, visible crow's feet at the outer eye corners, small gentle eyes, thin lips forming a kind closed smile. Render age through restrained chunky facial clusters around the eyes and cheeks, while keeping her scalp calm and smooth. Completely bald, clean-shaven: no hair, sideburns, beard, stubble, hat or head covering anywhere. Only eyebrows and eyelashes. Neutral grey brows; no hair-colored patches on the head. All three views must depict the same woman.

FRONT: Symmetric face about x=288 in the original image. Both eyes identical in size and shape, equally distant from the center, green irises equal width and centered dark pupils looking straight ahead. Both eyebrows and both ears match symmetrically; crow's feet and sagging cheek contours are mirrored. Nose and thin smiling mouth exactly centered. Keep the eyes small, gentle and readable.
SIDE: Strict profile facing right, exactly one eye, one brow, one nose, one mouth and one ear, matching the front-view elderly woman. Keep the guide's profile nose and skull silhouette, and the original jaw-to-neck boundary.
BACK: Bald back of the same head, both ears and the exact neck stub, no facial features, hair or skull wrinkles.
SCALP SHADING: Simple base tone with one restrained highlight area; no shiny white patch, veins or wrinkles on the skull.

EXACT ALLOWED COLORS: Background #FF00FF only. Skin exactly four tones: light #ecc69f, base #dfab7d, shadow #a16353, deep shadow #673333 used sparingly. Brows neutral greys #3a3a40 and #6e6e78. Iris pure green #20c040. Eye white #ffffff. Lashes, pupils and all outlines #24161f. Lips #a04848. No other colors. No yellow, gold or olive remains anywhere.

OUTPUT: One edited sprite sheet only. Preserve the target's 1536x1024 dimensions and original guide placement. No body, shoulders, clothes, props, ground, extra views or extra designs.
```

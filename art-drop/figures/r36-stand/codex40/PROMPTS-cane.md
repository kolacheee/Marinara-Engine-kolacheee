## cane stand, attempt 1

```text
Use case: precise-object-edit.
Asset: cane stand prop-only sprite sheet.

INPUT ROLES:
Image 1, mob-guide-cane-stand.png, is the EDIT TARGET and the sole authority for canvas, layout, silhouettes, poses, anatomy, occlusion, scale and positions.
Image 2, style-ref-r26.png, is STYLE ONLY: crisp hand-pixelled finish, flat confident clusters and upper-left lighting. Do not copy its characters, clothes, hair, faces or props.
Image 3, o5-stand.png, is STYLE ONLY: pixel-art finish and coded palette treatment. Do not copy its gown, clothing, layout, head shapes or anatomy.

EDIT ONLY THE ORANGE CANE PLACEHOLDERS in Image 1. This is section A cane, a PROP-ONLY sheet: every mannequin must remain bare. Keep all FOUR existing views in their exact original order and positions, including both side-facing views. Preserve the 1536x1024 canvas and every frame/cell. Everything not specifically named stays exactly as in the guide, pixel for pixel: mannequin, bald head and neck, bare torso, arms, hands, legs, feet, skin shading, pose, size, position, and background. No clothing, hair, face, hat, shoes, accessories, ground, shadows or extra objects.

CANE DESIGN, SAME IN ALL FOUR VIEWS:
A plain old-world walking cane with a wooden shaft and curved crook handle, both using the CYAN family. A small metal ferrule at the ground tip and a thin metal band immediately under the handle, both using the YELLOW family. Follow the orange silhouette's existing length, angle, width, handle position, contact points and occlusion exactly. The finished prop must fully cover the orange placeholder silhouette, with at most ONE ART PIXEL of contour deviation either way; keep as close to the guide as possible. Replace ALL orange placeholder shades, including dark orange edges: NO orange may remain anywhere. Keep the crook compact inside the guide's handle area. Preserve the right hand's existing skin and placement over the handle: the fingers visibly close around the handle, with skin in front of the cane. Do not paint over the skin or move/redraw the body. Retain the guide's exact body-in-front/prop-behind layering.

PIXEL STYLE:
Every art pixel is a uniform 8x8 block of image pixels, locked to the original guide grid. Hard edges, clean flat clusters, no antialiasing, blur, soft shading, gradients, dithering, speckle or texture noise. One-art-pixel near-black #24161f outline on the prop, keeping its total footprint within the silhouette tolerance. Four tones per material colour family; consistent light from upper left.
Wood shaft and crook ONLY: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal ferrule and thin band ONLY: #6a5a0c #b09818 #e0c830 #f8ec90.
Prop outline and darkest creases ONLY: #24161f.
Skin: preserve the guide's existing colours exactly.
Background: preserve uniform flat #FF00FF magenta exactly.
No natural brown wood, orange, grey metal or additional colours. Other coded garment families are unnecessary: do not add garments.

All canes and mannequins must remain fully inside their original cells, nothing cut off at cell edges. Return only the edited sheet at the original 1536x1024 dimensions, with no labels, border, caption or watermark.
```

## cane side, attempt 1

```text
Use case: precise-object-edit.
Asset: cane side-walk PROP-ONLY sprite sheet, section A cane only.

INPUT ROLES:
Image 1, mob-guide-cane-walk-side.png, is the EDIT TARGET. It alone determines the canvas, four side-walk frames, poses, size, anatomy, silhouettes, positions, occlusion and pixel grid.
Image 2, style-ref-r26.png, is STYLE ONLY for crisp hand-pixelled rendering and flat clusters. Do not copy its characters, clothes, hair, faces or props.
Image 3, o5-stand.png, is STYLE ONLY for pixel-art finish and coded colours. Do not copy its gown, clothing, layout, heads or anatomy.
Image 4, cane-stand.png, is the DESIGN reference for the SAME CANE: same parts, colours and details. Transfer only the cane design to the orange placeholders of Image 1. Do not copy or redraw its mannequins, standing poses, background texture or layout.

EDIT ONLY THE ORANGE CANE PLACEHOLDERS IN IMAGE 1.
Replace every orange placeholder shade, including dark orange edges, with the finished cane. No orange may remain anywhere. Cover the original orange silhouette completely and keep the finished contour within 1 art pixel either way, as close to the guide as possible. Preserve each placeholder's length, width, angle, handle position and tip position; do not make a larger decorative cane. The original orange shapes define the exact per-frame motion.

CANE DESIGN IN ALL FOUR FRAMES:
Plain walking cane, matching Image 4: straight wooden shaft and compact curved crook handle in the CYAN family, a thin YELLOW metal band immediately beneath the handle, and a small YELLOW metal ferrule at the bottom tip. Same parts, colours and details throughout. Match the reference's compact hook and narrow highlighted shaft, adapting only their orientation and occlusion to the target guide. The right hand closes around the handle, with the existing skin fingers OVER the handle. Preserve the target's skin pixels and body-in-front/prop-behind layering; do not move or redraw hands to accommodate the cane. Where the guide's body hides part of the cane, keep it hidden.

STRICT INVARIANTS:
Retain Image 1's original 1536x1024 canvas, all FOUR frames facing right in their original order (contact, passing, contact, passing), the same cell layout, and all exact positions. All pixels outside the cane editing area must remain unchanged. The mannequin stays entirely BARE; head and neck stay BALD AND UNTOUCHED. Preserve body, head, neck, arms, hands, torso, legs, feet, guide skin colours, skin shading, outlines, pose, size and position exactly. No clothes, shoes, hair, face, hat, extra accessories, ground, floor shadows, labels, borders or watermark. Everything not named remains exactly as in the guide. Nothing may be cut off at cell edges.

PIXEL STYLE AND EXACT CODED COLOURS:
Every art pixel is a uniform 8x8 block of image pixels aligned to the guide grid. Hard edges, clean flat clusters; no antialiasing, blur, gradients, dithering, speckle or texture noise. One-art-pixel near-black #24161f outline on the prop, staying inside the allowed silhouette tolerance. Four tones per colour family and light from the upper left.
Wood shaft and crook ONLY: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal band and tip ferrule ONLY: #6a5a0c #b09818 #e0c830 #f8ec90.
Prop outline and darkest creases ONLY: #24161f.
Skin: preserve the guide's existing colours exactly.
Background: preserve flat exact #FF00FF magenta.
No natural brown wood, orange, grey metal or other colours. No garments or additional colour families.

Return only the edited original sheet. The requested change is restricted to painting the orange cane placeholders; retain the bare bald mannequins and everything else pixel for pixel.
```


## cane front, attempt 1

```text
Use case: precise-object-edit.
Asset: cane front-walk PROP-ONLY sprite sheet, section A cane only.

INPUT ROLES:
Image 1, mob-guide-cane-walk-front.png, is the EDIT TARGET. It alone determines the canvas, four front-walk frames, poses, size, anatomy, silhouettes, positions, occlusion and pixel grid.
Image 2, style-ref-r26.png, is STYLE ONLY for crisp hand-pixelled rendering and flat clusters. Do not copy its characters, clothes, hair, faces or props.
Image 3, o5-stand.png, is STYLE ONLY for pixel-art finish and coded colours. Do not copy its gown, clothing, layout, heads or anatomy.
Image 4, cane-stand.png, is the DESIGN reference for the SAME CANE: same parts, colours and details. Transfer only the cane design to the orange placeholders of Image 1. Do not copy or redraw its mannequins, standing poses, background texture or layout.

EDIT ONLY THE ORANGE CANE PLACEHOLDERS IN IMAGE 1.
Replace every orange placeholder shade, including dark orange edges, with the finished cane. No orange may remain anywhere. Cover the original orange silhouette completely and keep the finished contour within 1 art pixel either way, as close to the guide as possible. Preserve each placeholder's length, width, angle, handle position and tip position; do not make a larger decorative cane. The original orange shapes define the exact per-frame motion.

CANE DESIGN IN ALL FOUR FRAMES:
Plain walking cane, matching Image 4: straight wooden shaft and compact curved crook handle in the CYAN family, a thin YELLOW metal band immediately beneath the handle, and a small YELLOW metal ferrule at the bottom tip. Same parts, colours and details throughout. Match the reference's compact hook and narrow highlighted shaft, adapting only their orientation and occlusion to the front-walk target guide. The right hand (on the viewer's left) closes around the handle, with the existing skin fingers OVER the handle. Preserve the target's skin pixels and body-in-front/prop-behind layering; do not move or redraw hands to accommodate the cane. Where the guide's body hides part of the cane, keep it hidden.

STRICT INVARIANTS:
Retain Image 1's original 1536x1024 canvas, all FOUR FRONT-FACING frames in their original order (contact, passing, contact, passing), the same cell layout, and all exact positions. All pixels outside the cane editing area must remain unchanged. The mannequin stays entirely BARE; head and neck stay BALD AND UNTOUCHED. Preserve body, head, neck, arms, hands, torso, legs, feet, guide skin colours, skin shading, outlines, pose, size and position exactly. No clothes, shoes, hair, face, hat, extra accessories, ground, floor shadows, labels, borders or watermark. Everything not named remains exactly as in the guide. Nothing may be cut off at cell edges.

PIXEL STYLE AND EXACT CODED COLOURS:
Every art pixel is a uniform 8x8 block of image pixels aligned to the guide grid. Hard edges, clean flat clusters; no antialiasing, blur, gradients, dithering, speckle or texture noise. One-art-pixel near-black #24161f outline on the prop, staying inside the allowed silhouette tolerance. Four tones per colour family and light from the upper left.
Wood shaft and crook ONLY: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal band and tip ferrule ONLY: #6a5a0c #b09818 #e0c830 #f8ec90.
Prop outline and darkest creases ONLY: #24161f.
Skin: preserve the guide's existing colours exactly.
Background: preserve flat exact #FF00FF magenta.
No natural brown wood, orange, grey metal or other colours. No garments or additional colour families.

Return only the edited original sheet. The requested change is restricted to painting the orange cane placeholders; retain the bare bald mannequins and everything else pixel for pixel.
```


## cane back, attempt 1

```text
Use case: precise-object-edit.
Asset: cane back-walk PROP-ONLY sprite sheet, section A cane only.

INPUT ROLES:
Image 1, mob-guide-cane-walk-back.png, is the EDIT TARGET. It alone determines the canvas, four back-walk frames, poses, size, anatomy, silhouettes, positions, occlusion and pixel grid.
Image 2, style-ref-r26.png, is STYLE ONLY for crisp hand-pixelled rendering and flat clusters. Do not copy its characters, clothes, hair, faces or props.
Image 3, o5-stand.png, is STYLE ONLY for pixel-art finish and coded colours. Do not copy its gown, clothing, layout, heads or anatomy.
Image 4, cane-stand.png, is the DESIGN reference for the SAME CANE: same parts, colours and details. Transfer only the cane design to the orange placeholders of Image 1. Do not copy or redraw its mannequins, standing poses, background texture or layout.

EDIT ONLY THE ORANGE CANE PLACEHOLDERS IN IMAGE 1.
Replace every orange placeholder shade, including dark orange edges, with the finished cane. No orange may remain anywhere. Cover the original orange silhouette completely and keep the finished contour within 1 art pixel either way, as close to the guide as possible. Preserve each placeholder's length, width, angle, handle position and tip position; do not make a larger decorative cane. The original orange shapes define the exact per-frame motion.

CANE DESIGN IN ALL FOUR FRAMES:
Plain walking cane, matching Image 4: straight wooden shaft and compact curved crook handle in the CYAN family, a thin YELLOW metal band immediately beneath the handle, and a small YELLOW metal ferrule at the bottom tip. Same parts, colours and details throughout. Match the reference's compact hook and narrow highlighted shaft, adapting only their orientation and occlusion to the back-walk target guide. The right hand (on the viewer's right in these rear views) closes around the handle, with the existing skin fingers OVER the handle. Preserve the target's skin pixels and body-in-front/prop-behind layering; do not move or redraw hands to accommodate the cane. Where the guide's body hides part of the cane, keep it hidden. Keep the crook compact inside the placeholder's handle area.

STRICT INVARIANTS:
Retain Image 1's original 1536x1024 canvas, all FOUR BACK-FACING frames in their original order (contact, passing, contact, passing), the same cell layout, and all exact positions. All pixels outside the cane editing area must remain unchanged. The mannequin stays entirely BARE; head and neck stay BALD AND UNTOUCHED. Preserve body, head, neck, arms, hands, torso, legs, feet, guide skin colours, skin shading, outlines, pose, size and position exactly. No clothes, shoes, hair, face, hat, extra accessories, ground, floor shadows, labels, borders or watermark. Everything not named remains exactly as in the guide. Nothing may be cut off at cell edges.

PIXEL STYLE AND EXACT CODED COLOURS:
Every art pixel is a uniform 8x8 block of image pixels aligned to the guide grid. Hard edges, clean flat clusters; no antialiasing, blur, gradients, dithering, speckle or texture noise. One-art-pixel near-black #24161f outline on the prop, staying inside the allowed silhouette tolerance. Four tones per colour family and light from the upper left.
Wood shaft and crook ONLY: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal band and tip ferrule ONLY: #6a5a0c #b09818 #e0c830 #f8ec90.
Prop outline and darkest creases ONLY: #24161f.
Skin: preserve the guide's existing colours exactly.
Background: preserve flat exact #FF00FF magenta.
No natural brown wood, orange, grey metal or other colours. No garments or additional colour families.

Return only the edited original sheet. The requested change is restricted to painting the orange cane placeholders; retain the bare bald mannequins and everything else pixel for pixel.
```

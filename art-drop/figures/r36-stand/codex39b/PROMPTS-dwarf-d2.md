# dwarf-d2 stand, attempt 1

```text
Use case: identity-preserve.
Asset type: dwarf-d2 "matron" standing sprite sheet, Step 1 only.
EDIT INPUT IMAGE 1, body-guide-dwarf-stand.png. It is the actual edit target and immutable positioning template. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: use its confident hand-pixelled finish and costume richness, never its characters, poses, proportions, colours, hair, faces or costume designs. This is a NEW outfit.

Preserve image 1's entire 1536x1024 canvas, flat #FF00FF magenta background and exact three-mannequin arrangement: FRONT at left, SIDE FACING RIGHT at centre, BACK at right. Keep every mannequin's original pose, body size, position, arms, hands and feet exactly registered to the guide. Do not recenter, resize, raise, lower or rearrange anything. Leave the large existing empty space above and to the right as it is. Keep each complete figure inside its original cell, with nothing cut off. Dress the existing bodies; do not replace them with taller or slimmer figures.

Design, exactly dwarf-d2 "matron": long heavy wool dress (main red family) with a broad embroidered hem band (accent green family), wide laced leather corset-belt (leather cyan family), puffed short sleeves (main red) over long under-sleeves (white cloth family), a big ring of keys at the hip (metal yellow family). Render the same single outfit, same construction, same colours, same hem band and sleeve treatment in FRONT, right-facing SIDE and BACK, with proper rotation and occlusion. Keys are attached to the belt at one consistent anatomical hip, never held in a hand; show them only where that hip is visible. No other props or accessories. The belt must clearly read as a wide laced leather corset-belt. The broad green hem band must clearly read as embroidery in simple deliberate geometric pixel clusters, not noise. Wool hangs with weight in broad flat folds. Keep the dwarf's short, broad, stocky shape visible through the clothes: broad shoulders, substantial torso, thick arms and compact legs; do not turn this into a slim human or lengthen the body. The dress ends near the ankles, keeping the original guide feet visible and exactly where they are. Arms hang in the guide's relaxed neutral stance; sleeves fit those exact arms.

CRITICAL UNCHANGED REGIONS: preserve each entire bald HEAD and whole NECK exactly as in the guide, including original skin colours, pixel shapes, outline, size and position. No hair, face, eyes, beard, hat, headwear, neck covering or new head details. The dress has a close round high neckline meeting the base of the neck, with no low/open neckline and no exposed chest, but not covering any part of the neck. Hands remain bare original guide skin, exact original position and pose. Do not move arms to the hips or make hands hold keys.

Style: modern hand-pixelled game sprites, hard edges, flat clean confident clusters, deliberate folds, consistent upper-left lighting. Every art pixel is an aligned solid 8x8 block of image pixels. All contours and details obey that block grid. Near-black #24161f outline and darkest creases. No anti-aliasing, blur, gradients, painterly shading, 3D rendering, tiny speckles, single stray pixels, texture noise or dithering. Embroidery and laces are clean readable clusters on the same coarse grid.

Use ONLY the coded colour families below; the unusual colours are intentional and must not be naturalised:
Main garment reds: #6a1414 #a82424 #d84040 #f08080.
Second garment blues, only if needed by the specified design: #14246a #2440a8 #4068d8 #88a8f0.
Accent greens: #145a1c #249838 #40c858 #90e8a0.
Leather cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours, preserved unchanged on the heads, whole necks, hands and visible feet.
Outline/darkest creases: #24161f.
Background: solid exact #FF00FF.
No additional colours. No text, labels, grid lines, border, watermark, ground, floor, floor shadow, cast ground shadow or scenery. Output one complete edited standing sheet only.
```

# dwarf-d2 walk side, attempt 1

```text
Use case: identity-preserve.
Asset type: dwarf-d2 "matron", Step 2 WALK SIDE sprite sheet only.

EDIT INPUT IMAGE 1: body-guide-dwarf-walk-side.png. This is the actual image to edit and the immutable geometry/pose template.
INPUT IMAGE 2: dwarf-d2-stand.png is the DESIGN reference: exactly this outfit on this dwarf body, same pieces, colours, construction, details and their anatomical sides. Its middle right-facing side view is the principal design reference.
INPUT IMAGE 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled finish and costume richness; never copy its characters, clothes, proportions, hair, faces or colours.

Keep the original 1536x1024 canvas and four right-facing walk frames in exactly their existing cells and positions, in order: contact, passing, opposite contact, passing. Preserve the empty upper area. Solid exact #FF00FF magenta background. No text, labels, grid lines or borders. Nothing may be cut off at any cell edge.

GEOMETRY PINNING IS CRITICAL: dress the existing guide bodies without redrawing or repositioning their anatomy. Keep the dwarf's short, broad proportions, exact torso silhouette, exact leg length, exact arm angles, elbows, wrists, bare hand silhouettes and foot silhouettes. Sleeves wrap the guide arms; do not shift arms or hands inward or downward. Garment shoulders must sit directly on the guide shoulder line. Do not lengthen the body, legs, boots or feet. Preserve every foot at its own exact guide coordinates and sole row, respecting the guide's stated sole baseline y=887; never extend any sole below its guide position. Preserve raised feet at their original raised positions, visibly connected to the original shin, never floating. Do not flatten all feet to one row. Do not recenter, resize or vertically shift any frame.

COPY THE HEAD AND ENTIRE NECK PIXELS UNCHANGED FROM IMAGE 1: exact shape, position, size, original skin colours and outline. Bald featureless heads, no hair, eyes, face, beard, hat or headwear. Do not repaint these regions using the design reference. Close round neckline sits snugly at the BASE of the guide neck, without covering neck pixels or exposing chest; shoulders at guide height, no long bare neck. Hands remain original bare skin, exactly pinned, with no gloves or handheld props.

EXACT OUTFIT FROM IMAGE 2, consistent in all four frames: long heavy red wool dress; broad green embroidered hem band with the same repeated simple geometric flower/diamond/cross motif and green edging; wide cyan leather corset-belt, cyan crisscross lacing and yellow eyelets in the same placement and visibility as the reference; red puffed short sleeves over long white undersleeves with white cuffs; large yellow metal ring of dangling keys attached at the same visible hip as in the standing side view. Preserve the single attachment and proper occlusion by moving arms, do not move the key ring to the opposite hip or duplicate it. Bare skin feet peek beneath the skirt as in the reference; do not invent boots, extra layers, accessories, cape or sash. All four frames are the identical outfit, not variations. The compact broad dwarf body must remain visible through the fit.

REAL SECONDARY MOTION, visibly different silhouettes across ALL FOUR frames: the long heavy skirt and its entire embroidered band deform together with cloth weight and inertia, with differences of at least 2-3 art pixels (16-24 image pixels) between frame-specific loose-cloth contours. In frame 1 contact the rear/left skirt flares and lifts backwards by 3 art pixels, with the front hem lifting around the forward thigh. In frame 2 passing the skirt drops closer to the legs, settles vertically, and its front edge overshoots slightly right by 2 art pixels. In frame 3 opposite contact the rear hem again trails left, with a distinct 2-3-art-pixel change in lift and fold distribution from frame 1 in response to the opposite leg. In frame 4 passing the skirt settles with a different forward overshoot and hem curvature from frame 2, at least 2 art pixels different. Keep the same dress length/construction and embroidered design throughout; animate fabric, not anatomy. Hip keys swing subtly with inertia while their belt attachment stays fixed. Do not make four copies of one skirt. Cloth must leave the pinned feet readable and attached to their legs. Far arm, its sleeve, and any visible far leg/foot use one full tone darker than corresponding near parts so the overlap reads clearly; preserve the guide's existing skin shading on exposed regions.

STYLE AND COLOUR: modern hand-pixelled game sprites, hard edges, flat clean confident clusters and deliberate broad folds, upper-left lighting. Every art pixel is an aligned solid 8x8 block of image pixels. Details, laces, keys and embroidery obey this same coarse grid. Near-black #24161f outline and darkest creases. NO speckles, dithering, grain, mottled texture, gradients, blur, anti-aliasing, soft edges, sub-grid detail or stray pixels. Do not reproduce the design reference's colour noise or background variation.

Use ONLY these exact coded colour families (the unusual colours are intentional):
Main garment reds: #6a1414 #a82424 #d84040 #f08080.
Second garment blues only if actually present in the reference: #14246a #2440a8 #4068d8 #88a8f0.
Accent greens: #145a1c #249838 #40c858 #90e8a0.
Leather cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide skin colours.
Outline/darkest creases: #24161f.
Background: flat exact #FF00FF.
No additional colours, ground, floor, floor shadow, cast ground shadow, props, scenery or watermark.
Output exactly one complete edited four-frame SIDE WALK sheet.
```

# dwarf-d2 walk front, attempt 1

```text
Use case: identity-preserve.
Asset type: dwarf-d2 "matron", Step 2 WALK FRONT sprite sheet ONLY.

EDIT INPUT IMAGE 1: body-guide-dwarf-walk-front.png. This is the actual image to edit, and is the immutable anatomy/position template.
INPUT IMAGE 2: dwarf-d2-stand.png is the DESIGN reference. Transfer precisely its front-view outfit (left figure) to ALL FOUR guide frames: same pieces, colours, construction, details and their sides.
INPUT IMAGE 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled finish and costume richness; never copy its characters, clothes, proportions, palette, hair or faces.

Preserve image 1's 1536x1024 canvas, existing empty upper space, and four FRONT-facing frames in exactly the existing cells, positions and scale. Frame order: contact, passing, opposite contact, passing. Flat exact #FF00FF magenta background. Nothing cut off at cell edges. No text, labels, grid lines, border or watermark.

PINNING IS CRITICAL: dress the existing short broad dwarf bodies, do not redraw their anatomy from the standing reference. Keep original body silhouette, exact leg length, shoulder line, arm angles, elbows, wrists, hands and feet. Garment shoulders sit on the guide shoulder line, NOT lower. Sleeves wrap the guide arms and hands; NEVER move arms or hands inward or down. Never lengthen legs, feet, boots or torso. Keep each foot at its own guide coordinates and sole row, with the guide's lowest sole baseline y=887; no sole below y=887. Raised feet stay raised at their original coordinates, not moved down to the baseline. In contact frames preserve their actual guide sole rows. Every raised foot must remain connected to its original shin, never floating. Only loose cloth moves, not anatomy. Keep the compact stocky body, broad torso and thick arms.

COPY THE HEAD AND ENTIRE NECK PIXELS UNCHANGED FROM IMAGE 1: exact size, position, contour, original skin colours and outline, in each frame. Do not repaint or borrow heads/necks from image 2. Bald featureless head, no face, eyes, hair, beard, hat or headwear. Close round neckline meets the BASE of the guide neck, with no neck coverage and no exposed chest; no long bare neck caused by lowering the shoulders. Bare hands retain the guide's exact shapes and positions. No gloves and nothing held.

IDENTICAL OUTFIT FROM IMAGE 2 IN ALL FOUR FRAMES:
Long heavy red wool dress, broad green embroidered hem band edged with lighter green, the same repeated geometric flower/diamond/cross motifs, wide cyan leather corset-belt with cyan front crisscross lacing and yellow eyelets, red puffed short sleeves over long white undersleeves and white cuffs. A large yellow metal ring with dangling keys attaches at the character's RIGHT hip, VIEWER'S LEFT in this front view, exactly as on the left figure of the design reference. Keep that hip attachment in every frame, never mirror, duplicate or move it across the body. Bare skin feet peek beneath the skirt as in the design; do not invent boots, extra layers, accessories, cape or sash. Preserve all design pieces and placement while fitting the guide's moving body.

REAL SECONDARY MOTION: animate the dress skirt and its entire embroidered band as one continuous heavy cloth surface, not four copies of the standing skirt. Loose-cloth contours must visibly differ by at least 2-3 art pixels (16-24 image pixels) across the four frames. Frame 1 contact: skirt and band sway to viewer-left toward the trailing leg by 3 art pixels; hem lifts over forward knee and drops over back leg. Frame 2 passing: skirt settles nearer centre, folds drop vertically, with a different hem lift at the raised leg. Frame 3 opposite contact: skirt and band sway to viewer-right by 3 art pixels, opposite knee lift and folds. Frame 4 passing: skirt returns near centre with a distinct 2-art-pixel overshoot/fold/hem contour from frame 2, following the opposite passing leg. Keep the same length and broad embroidered band throughout, deforming the same motifs with the fabric rather than changing the design. Keys swing a little with inertia one frame late, remaining on the viewer-left hip with attachment pinned to the belt. Preserve visible feet and leg connections; cloth may occlude legs but never create detached feet. Far/back arm and its sleeve, and visible far/back leg, are clearly one full palette tone darker than corresponding near parts, following the guide's limb depth; retain original exposed guide skin pixels.

FINISH: modern hand-pixelled game sprites, hard edges, flat clean confident clusters, deliberate broad folds, upper-left lighting. EVERY art pixel is a solid aligned 8x8 block of image pixels. Laces, keys, embroidery and outlines use that same coarse block scale. Near-black #24161f outline and darkest creases. NO speckle, dithering, grain, mottled texture, gradients, blur, anti-aliasing, soft edges, sub-grid detail or stray pixels. Do not copy the design reference's colour noise or magenta variations.

Use ONLY these exact coded colour families; the unusual colours are intentional:
Main garment reds: #6a1414 #a82424 #d84040 #f08080.
Second garment blues only if present in the reference: #14246a #2440a8 #4068d8 #88a8f0.
Accent greens: #145a1c #249838 #40c858 #90e8a0.
Leather cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours.
Outline/darkest creases: #24161f.
Background: solid exact #FF00FF.
No additional colours, props, ground, floor, floor shadow, cast ground shadow or scenery.
Return exactly one complete edited FOUR-FRAME FRONT WALK sheet.
```

# dwarf-d2 walk back, attempt 1

```text
Use case: identity-preserve.
Asset type: dwarf-d2 "matron", Step 2 WALK BACK sprite sheet ONLY.

EDIT INPUT IMAGE 1: body-guide-dwarf-walk-back.png. This is the actual image to edit and the immutable anatomy/pose/position template.
INPUT IMAGE 2: dwarf-d2-stand.png is the DESIGN reference: exactly that outfit on this body, same pieces, colours, construction, details and their sides. Use the rightmost BACK figure for the visible back construction, including its cyan laced corset-belt, red puff sleeves and embroidered skirt; the other views explain the hip keys.
INPUT IMAGE 3: style-ref-r26.png is STYLE ONLY for confident hand-pixelled finish and costume richness. Do not copy its characters, clothes, proportions, colours, faces or hair.

Preserve image 1's entire 1536x1024 canvas, empty upper area, and all four BACK-facing walk frames in their exact existing cells and positions. Order left to right: contact, passing, opposite contact, passing. Flat exact #FF00FF magenta background. Nothing cut off at cell edges. No text, labels, grid lines, border or watermark.

PRIORITY: EXACT GUIDE PINNING. Apply clothes over the existing bodies without moving or redrawing their anatomy. Keep the dwarf's short broad body silhouette, exact leg length, shoulder line, elbows, wrists, hands and feet. Garment shoulders sit ON the guide's shoulder line, never lower. Sleeves wrap the guide arms in their original positions; NEVER move arms or hands inward or down. Do not lengthen legs, feet, boots, torso or body. Every sole ends at its original guide sole row: the lowest guide baseline is y=887, never extend below it. Raised feet stay at their own original higher guide coordinates; do not lower them to the common baseline. Every lifted foot stays visibly connected to its original shin, with foreshortening, never a floating foot. Do not recenter, resize or shift any frame. Only loose cloth moves.

COPY EVERY HEAD AND THE WHOLE NECK PIXEL-FOR-PIXEL UNCHANGED FROM IMAGE 1, including original skin colours, outline, contour, size and coordinates. Do not repaint or borrow heads/necks from the design reference. Bald featureless heads: no hair, eyes, face, beard, hat or headwear. A close round neckline meets the BASE of the guide neck, no low/open neckline or exposed chest, no neck coverage, no long bare neck caused by lowering shoulders. Hands remain bare original guide skin, exact shapes and positions. No gloves and nothing held.

IDENTICAL OUTFIT ON ALL FOUR FRAMES:
Long heavy red wool dress, broad green embroidered hem band with light green edging and the same repeated geometric flower/diamond/cross motifs, wide cyan leather corset-belt with cyan crisscross lacing and yellow eyelets as visible in the rightmost back design reference, red puffed short sleeves over long white undersleeves and white cuffs. Preserve the reference's back construction; do not invent a different closure or new panels. The big yellow metal key ring is attached at the character's RIGHT hip (viewer RIGHT from the back), with correct back-view occlusion, largely hidden as on the reference back figure. Show only a naturally visible side portion if exposed by the arm swing; never put it on the opposite hip, duplicate it or move it into a hand. Bare skin feet peek beneath the skirt as in the standing reference; do not invent boots, extra layers, accessories, cape or sash. Fit the short broad dwarf guide bodies, retaining the same costume through all four frames.

REAL SECONDARY MOTION:
The heavy skirt and entire broad embroidered band sway together, with clearly distinct loose-cloth contours of at least 2-3 art pixels (16-24 image pixels) between the four frames. Frame 1 contact: hem sways LEFT toward the trailing leg by 3 art pixels, lifts over the forward knee and drops over the back leg. Frame 2 passing: hem settles near CENTRE, folds drop vertically, following that raised leg. Frame 3 opposite contact: hem sways RIGHT by 3 art pixels with opposite knee lift and folds. Frame 4 passing: hem returns near CENTRE with a different settling/overshoot contour from frame 2, at least 2 art pixels different in the loose hem. Animate continuous heavy fabric with weight, not four identical rigid skirts and not extravagant waves. Keep band width, garment length and motif design consistent as the fabric deforms. Any exposed keys swing with inertia one frame late while the hip attachment remains fixed. No feet or anatomy may shift to create cloth motion. Preserve feet and their attached shins visibly where exposed.
Far/back arm and its sleeve, and far/back leg, are clearly one full palette tone darker than corresponding near parts, following the original guide's depth cues. Preserve original guide skin on exposed head, whole neck and hands.

FINISH: modern hand-pixelled game sprites, hard edges, flat clean confident clusters, deliberate broad folds, upper-left lighting. EVERY art pixel is a solid aligned 8x8 block of image pixels. Laces, keys, embroidery and outlines use that same coarse block scale. Near-black #24161f outline and darkest creases. NO speckle, dithering, grain, mottled texture, gradients, blur, anti-aliasing, soft edges, sub-grid detail or stray pixels. Do not copy the standing reference's colour noise or background variation.

Use ONLY these exact coded colour families; the unusual colours are intentional:
Main garment reds: #6a1414 #a82424 #d84040 #f08080.
Second garment blues only if present in the reference: #14246a #2440a8 #4068d8 #88a8f0.
Accent greens: #145a1c #249838 #40c858 #90e8a0.
Leather cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: only the original guide's skin colours.
Outline/darkest creases: #24161f.
Background: solid exact #FF00FF.
No additional colours, props, ground, floor, floor shadow, cast ground shadow or scenery.
Return exactly one complete edited FOUR-FRAME BACK WALK sheet.
```


# dwarf-d2 walk front, attempt 2

```text
Use case: identity-preserve. EDIT the first attached image, not a new composition.
Asset: dwarf-d2 "matron" WALK FRONT only, attempt 2. One four-frame sprite sheet.

INPUT 1 = body-guide-dwarf-walk-front.png, the actual edit target and immutable geometry.
INPUT 2 = dwarf-d2-stand.png, DESIGN reference ONLY: reproduce exactly its left/front figure's outfit, same pieces, colours, construction, details and sides, fitted to input 1.
INPUT 3 = style-ref-r26.png, STYLE ONLY: crisp hand-pixelled finish and costume richness; do not copy characters, clothes, proportions, colours, faces or hair.

HIGHEST PRIORITY: DO NOT LOWER ANY FEET OR LENGTHEN THE BODY. Previous attempt was rejected because frames 1 and 3 had feet and hem 2-3 art pixels too low. This time preserve every foot pixel at its original guide coordinate. Do not redraw the feet beneath a longer skirt. Draw the skirt ABOVE the existing feet.
Original canvas 1536x1024; four cells 384 pixels wide; keep all positions and empty upper space.
EXACT FOOT BOTTOM ROWS, zero-based full-image coordinates, including outline:
Frame 1 contact: viewer-left foot ends y=871, viewer-right foot ends y=879.
Frame 2 passing: viewer-left lifted foot ends y=847, viewer-right foot ends y=887.
Frame 3 contact: viewer-left foot ends y=879, viewer-right foot ends y=871.
Frame 4 passing: viewer-left foot ends y=887, viewer-right lifted foot ends y=847.
These are different rows, NOT a shared baseline! Contact-frame forward foot stays higher than back foot exactly as input 1. No pixel of either contact figure extends below y=879; no figure extends below y=887 anywhere. Copy original foot outlines, positions, proportions and skin shading. Bare feet as in the standing design; do not invent boots. Legs retain their exact guide length. Keep each lifted foot attached to its own shin, never floating. Hem stops just ABOVE the original feet, with lifted hem over forward leg; shorten or lift cloth to fit the pinned body, never extend anatomy to fit cloth.

PIN THE REST OF THE ANATOMY: exact original body silhouette, compact broad dwarf proportions, shoulder line, arm positions, elbows, wrists and bare hands. Sleeves wrap the guide arms in place, never shift them inward or down. Hands end exactly where the guide hands end, never lower. Garment shoulders sit ON the original shoulder line. Only loose cloth can move outside the body contour.

COPY EVERY BALD HEAD AND THE ENTIRE NECK PIXEL-FOR-PIXEL UNCHANGED FROM INPUT 1, same skin colours, outline, size, contour and position. Do not re-render or substitute heads from the design. No hair, face, eyes, beard, hat or headwear. Close round neckline hugs the BASE of the guide neck, without covering any neck pixels, exposing chest or lowering the shoulders into a long bare neck. Hands remain original bare skin, no gloves and nothing held.

IDENTICAL DESIGN IN ALL FOUR FRAMES: long heavy red wool dress; broad green embroidered hem band edged with lighter green, with the standing reference's repeated geometric flower/diamond/cross motifs; wide cyan leather corset-belt with cyan front crisscross lacing and yellow eyelets; red puffed short sleeves over long white undersleeves and white cuffs. Large yellow metal ring of dangling keys attached at character RIGHT hip, VIEWER LEFT, same as the front standing reference. Keep attachment at this hip in every frame, with natural arm occlusion. Never mirror or duplicate keys or put them in a hand. Same outfit pieces, colours, details and sides throughout; no new accessories or layers.

SECONDARY MOTION MUST BE REAL: deform the heavy skirt and entire embroidered band together, clearly different loose-cloth contours of at least 2-3 art pixels (16-24 image pixels) between frames. Keep cloth changes lateral or upward within the pinned foot limits.
1 contact: hem sways LEFT toward trailing leg by 3 art pixels; lift over forward knee, lower over back leg but still above its original foot.
2 passing: skirt settles near CENTRE, folds drop with weight; hem rises over the original lifted foot/shin.
3 opposite contact: hem sways RIGHT by 3 art pixels, opposite knee lift and folds; never below the original feet.
4 passing: near CENTRE with a different settling/overshoot contour from frame 2 by at least 2 art pixels, following opposite lifted leg.
Maintain heavy wool weight rather than exaggerated ripples. Embroidery moves with fabric, same motifs and band construction. Keys swing a little in the same direction one frame late while attachment remains fixed. Do not make four copies of a rigid skirt. Far arm/sleeve and far leg clearly one full palette tone darker following guide depth; preserve exposed guide skin. Feet must remain visibly connected to their shins, allowing natural skirt occlusion.

STYLE: 8x8 BLOCK GRID, every art pixel a solid aligned 8x8 image-pixel square. Hard edges, clean flat confident clusters, deliberate broad folds, upper-left lighting. Embroidery, lacing and keys use the same coarse grid. Near-black #24161f outline and darkest creases. NO speckle, dithering, grain, mottling, gradients, blur, anti-aliasing, soft edges, sub-grid detail or stray pixels. Do not copy colour noise from the design reference.

ONLY these exact coded colour families:
Main reds: #6a1414 #a82424 #d84040 #f08080.
Second blues only if actually present in design: #14246a #2440a8 #4068d8 #88a8f0.
Accent greens: #145a1c #249838 #40c858 #90e8a0.
Leather cyans: #0c4a52 #168a96 #30bcc8 #88e0e8.
Metal yellows: #6a5a0c #b09818 #e0c830 #f8ec90.
White cloth: #8a8a94 #b8b8c0 #dcdce0 #f8f8f8.
Skin: original guide skin colours only.
Outline/darkest creases: #24161f.
Background: solid flat exact #FF00FF magenta throughout.
Nothing cut off at cell edges. No props, ground, floor, floor shadow, cast shadow on background, scenery, text, grid lines, labels, borders or watermark.
Return the complete edited FOUR-FRAME FRONT WALK sheet, same 1536x1024 canvas. Final priority check: contact feet remain at rows 871/879 and 879/871, passing feet at 847/887 and 887/847; hem ABOVE these feet; head/whole neck/hands unchanged.
```

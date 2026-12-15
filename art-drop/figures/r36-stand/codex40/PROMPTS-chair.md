## chair stand, attempt 1

```text
Use case: precise-object-edit.
Edit IMAGE 1, mob-guide-chair-stand.png, as a prop-only wheelchair sprite sheet. IMAGE 2, style-ref-r26.png, and IMAGE 3, o5-stand.png, are STYLE ONLY references for hard pixel clusters and finish; do not copy any characters, clothing, hair, faces or poses from them.

Keep the exact 1536x1024 canvas of IMAGE 1 and its three existing views in their exact locations: front, side facing right, back. Replace ONLY the complete orange wheelchair placeholder with a finished simple old-world wooden-and-iron wheelchair. The orange guide already fixes every part's position, size, angle, silhouette and occlusion. Cover the entire orange silhouette, within 1 art pixel either way, leaving NO orange anywhere, including dark orange and orange highlight pixels. Keep the existing openings and spokes. Do not redesign, move, enlarge or recompose the chair.

Wheelchair design, identical in all three views: two big spoked wheels with dark tyres and iron push rims, wooden frame and arm-less side rails, canvas seat and back sling, small front caster wheels, and a footplate. Wood and wooden rails are CYAN, iron push rims/spokes/fittings and footplate are YELLOW, canvas seat and back sling are BLUE, tyres use the dark outline family. Readable simple joinery and hubs, restrained flat highlights, no ornament or additional objects. Hands grip the push rims exactly where the guide's hands already are. Preserve all body-over-chair occlusion: thighs remain in front of the seat, the far wheel stays behind the legs. Preserve each visible skin pixel and each bare hand; do not repaint or move the body to fit the chair.

Absolute invariants: every mannequin remains completely BARE. Preserve the mannequin, bald head, neck, torso, arms, hands, legs and feet exactly as in IMAGE 1: unchanged shapes, colours, pose, scale, positions and shading. NO clothing, hair, face, hat, shoes or accessories. The large blue back sling is chair canvas, not clothing. Everything except the orange prop stays exactly as in the guide. Keep the empty canvas and frame spacing. Nothing cut off at any cell edge.

Rendering: hand-pixelled sprite art, aligned 8x8 image-pixel blocks (one art pixel = 8x8 image pixels), hard square edges, large clean flat clusters, 1 art-pixel near-black #24161f outline, four discrete tones per colour family, light from upper left. No antialiasing, blur, gradient, texture noise, dithering, smooth curves or 3D rendering. Solid exact #FF00FF magenta background; no ground, floor shadow, text, labels or border.

ONLY these coded colours for the edited prop:
wood/leather CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8;
metal YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90;
canvas BLUE: #14246a #2440a8 #4068d8 #88a8f0;
dark tyres, outlines and deepest creases: #24161f.
Retain existing guide skin colours unchanged. Do not use natural brown wood, orange metal, extra shades, reds or greens. Paint only the wheelchair, respecting the original orange silhouette to within one art pixel. Return one edited sheet.
```


## chair side, attempt 1

```text
Use case: precise-object-edit.
Edit IMAGE 1 only: mob-guide-chair-push-side.png, a 1536x1024 prop-only sprite sheet with four side-facing-right wheelchair push frames.
IMAGE 2 (style-ref-r26.png) and IMAGE 3 (o5-stand.png) are STYLE ONLY references for pixel-art finish. Do not copy their outfits, characters, hair, faces or poses.
IMAGE 4 (chair-stand.png) is the DESIGN reference: render the exact same wheelchair, same parts, colours and details, adapted to the orange placeholder in each frame of IMAGE 1. Its side view defines the chair design, but IMAGE 1 alone defines placement, pose, scale, silhouette and occlusion.

Change ONLY the orange wheelchair placeholder in IMAGE 1 into the finished old-world wooden-and-iron wheelchair. Cover every orange placeholder pixel, including orange highlights and dark burnt-orange shadows; NO orange may remain anywhere. Keep the finished prop inside the original silhouette with at most 1 art pixel deviation either way. Preserve the existing openings and body occlusion. Do not enlarge, move, recenter or redesign the chair or the four frames. Preserve the exact canvas, frame count, frame positions, sizes and spacing; nothing cut off at cell edges.

Same prop as IMAGE 4: two big spoked wheels with dark tyres, yellow iron push rims, yellow spokes and round yellow hubs; cyan wooden frame and arm-less side rails, cyan back uprights and handles, blue canvas seat and back sling, small dark front caster wheels with yellow fittings, and yellow footplate. Match the reference's simple joinery, yellow joint caps and restrained highlights. No added armrests or ornament. Keep the spokes, rotating their orientation forward about 1/8 turn from one push frame to the next so the wheels roll; keep the wheel centres and rim silhouettes fixed to the guide. Hands grip the push rims exactly where the guide hands already are. Keep thighs in front of the seat and the far wheel behind the legs. Do not move or redraw hands to fit the chair.

ABSOLUTE PRESERVATION: mannequins stay completely BARE. Preserve every visible mannequin pixel, including bald head, neck, torso, arms, hands, thighs, shins and feet, exactly as IMAGE 1. Same colours, shading, outlines, pose, proportions, size and position. No clothing, hair, face, hat, shoes or accessories. The blue canvas belongs to the chair only. Do not copy the altered mannequin from IMAGE 4. Everything not named as orange wheelchair stays exactly unchanged from IMAGE 1.

Pixel-art rendering: aligned 8x8 image-pixel blocks, one art pixel equals one solid 8x8 block. Hard square edges, flat clean clusters, 1 art-pixel near-black #24161f outline, exactly four tones per colour family, light from the upper left. No antialiasing, gradients, blur, fine texture, speckle, dithering, smooth curves or 3D rendering. Flat exact #FF00FF magenta background. No floor, ground shadow, text, labels or border.

Use ONLY these coded colours for the prop:
CYAN wood/leather: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal, push rims, spokes, hubs, fittings and footplate: #6a5a0c #b09818 #e0c830 #f8ec90.
BLUE canvas seat and back sling: #14246a #2440a8 #4068d8 #88a8f0.
Dark tyres, outlines and deepest creases: #24161f.
Retain existing guide skin colours unchanged. Do not copy off-palette shades or raster noise from the reference images. No natural brown wood, orange metal or extra colours.
Return exactly one edited sheet.
```


## chair front, attempt 1

```text
Use case: precise-object-edit.
Edit IMAGE 1 only: mob-guide-chair-push-front.png, the 1536x1024 prop-only sprite sheet with four front-facing wheelchair push frames.
IMAGE 2 (style-ref-r26.png) and IMAGE 3 (o5-stand.png) are STYLE ONLY references for hard pixel clusters and finish. Do not copy their outfits, characters, hair, faces or poses.
IMAGE 4 (chair-stand.png) is the DESIGN reference: the exact same wheelchair, same parts, colours and details. Its front view defines the chair design. IMAGE 1 alone defines the canvas, placement, pose, scale, silhouette and occlusion.

Change ONLY the orange wheelchair placeholder in IMAGE 1. Paint the finished prop directly over every orange pixel, including orange highlights and dark burnt-orange shadows. NO orange may remain anywhere. Cover the original orange silhouette with at most 1 art pixel deviation either way. Preserve openings and the original body-over-chair occlusion. Do not enlarge, move, recenter or redesign the chair. Preserve all four frames, their spacing and their exact size and position. Nothing may be cut off at any cell edge.

Wheelchair: simple old-world wooden-and-iron construction, matching IMAGE 4. Two big spoked wheels with dark tyres and yellow iron push rims, spokes and hubs; cyan wooden frame and arm-less side rails, cyan back uprights and handles; blue canvas seat and back sling; small dark front caster wheels with yellow fittings; yellow footplate. Match the design reference's yellow square joint caps, cyan front crossbar and upright details. From this exact front view the big wheels are seen edge-on: do not turn them toward the viewer or widen the chair to display the spokes. Keep spokes wherever visible and rotate them forward approximately 1/8 turn between consecutive frames, while keeping the wheel centres and rim silhouettes fixed to the guide. The hands grip the push rims at the exact existing guide hand positions. Thighs stay in front of the seat; the far wheel stays behind the legs. No added armrests, ornament, objects or clothing.

ABSOLUTE PRESERVATION: mannequins remain completely BARE. Preserve every visible mannequin pixel, including bald head, neck, torso, arms, hands, thighs, shins and feet, exactly as IMAGE 1: unchanged colours, shading, contours, pose, proportions, size and position. Do not repaint the heads or bodies in the style of the reference. No hair, face, hat, shoes, garments or accessories. The blue canvas belongs to the chair only. Preserve the mannequin in front wherever it overlaps the chair. Everything not named as orange wheelchair stays exactly unchanged from IMAGE 1.

Rendering for edited prop: hand-pixelled sprite art on an aligned 8x8 image-pixel block grid; one art pixel is a single solid 8x8 block. Hard square edges, flat clean clusters, 1 art-pixel near-black #24161f outline, four discrete tones per colour family, light from upper left. No antialiasing, gradients, blur, fine texture, speckle, dithering, smooth curves or 3D shading. Flat exact #FF00FF magenta background. No floor, ground shadow, text, labels or border.

Use ONLY these coded colours for the prop:
CYAN wood/leather: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal, push rims, spokes, hubs, fittings and footplate: #6a5a0c #b09818 #e0c830 #f8ec90.
BLUE canvas seat and back sling: #14246a #2440a8 #4068d8 #88a8f0.
Dark tyres, outlines and deepest creases: #24161f.
Retain existing guide skin colours unchanged. Do not copy off-palette shades, background colour drift or raster noise from references. No natural brown wood, orange metal or extra colours.
Return exactly one edited front push sheet.
```


## chair back, attempt 1

```text
Use case: precise-object-edit.
Edit IMAGE 1 only: mob-guide-chair-push-back.png, the 1536x1024 prop-only sprite sheet with four BACK-view wheelchair push frames.
IMAGE 2 (style-ref-r26.png) and IMAGE 3 (o5-stand.png) are STYLE ONLY references for hard pixel clusters and finish. Do not copy their outfits, characters, hair, faces or poses.
IMAGE 4 (chair-stand.png) is the DESIGN reference: render the exact same wheelchair, same parts, colours and details. Its rightmost BACK view defines the chair design. IMAGE 1 alone defines canvas, placement, pose, scale, silhouette and occlusion.

Change ONLY the orange wheelchair placeholder in IMAGE 1. Paint the finished prop directly over every orange pixel, including orange highlights and dark burnt-orange shadows. NO orange may remain anywhere. Cover the original orange silhouette with at most 1 art pixel deviation either way. Preserve openings and original body/chair occlusion. Do not enlarge, move, recenter or redesign the chair. Preserve all four frames, their spacing and exact size and position. Nothing may be cut off at any cell edge.

Wheelchair: simple old-world wooden-and-iron construction matching IMAGE 4. Two big spoked wheels with dark tyres and yellow iron push rims, spokes and hubs; cyan wooden frame and arm-less side rails, cyan back uprights and handles; blue canvas seat and back sling; small dark front caster wheels with yellow fittings; yellow footplate. Match the design reference's yellow square joint caps, cyan rear crossbar and upright details, blue sling with restrained flat fold clusters. The large orange rectangular area is the chair's BACK SLING: replace it with BLUE canvas, with cyan frame around it, matching the design reference back view. It is not a garment. Preserve its exact guide footprint and the visible skin occluding it. From this exact rear view the big wheels are seen edge-on: do not turn them toward the viewer or widen the chair to display spokes. Keep spokes wherever visible and rotate them forward approximately 1/8 turn between consecutive frames, while keeping wheel centres and rim silhouettes fixed to the guide. Hands grip the push rims at the exact existing guide hand positions. Keep the original occlusion: thighs over seat and far wheel behind legs wherever shown; rear sling hides the torso where the guide does. No added armrests, ornament, objects or clothing.

ABSOLUTE PRESERVATION: mannequins remain completely BARE. Preserve every visible mannequin pixel, including bald head, neck, arms, hands, legs and feet, exactly as IMAGE 1: unchanged colours, shading, contours, pose, proportions, size and position. Do not repaint heads or bodies in the style of the reference. No hair, face, hat, shoes, garments or accessories. The blue canvas belongs to the chair only. Preserve skin in front wherever it overlaps the chair. Everything not named as orange wheelchair stays exactly unchanged from IMAGE 1.

Rendering for edited prop: hand-pixelled sprite art on an aligned 8x8 image-pixel block grid; one art pixel is a single solid 8x8 block. Hard square edges, flat clean clusters, 1 art-pixel near-black #24161f outline, four discrete tones per colour family, light from upper left. No antialiasing, gradients, blur, fine texture, speckle, dithering, smooth curves or 3D shading. Flat exact #FF00FF magenta background. No floor, ground shadow, text, labels or border.

Use ONLY these coded colours for the prop:
CYAN wood/leather: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal, push rims, spokes, hubs, fittings and footplate: #6a5a0c #b09818 #e0c830 #f8ec90.
BLUE canvas seat and back sling: #14246a #2440a8 #4068d8 #88a8f0.
Dark tyres, outlines and deepest creases: #24161f.
Retain existing guide skin colours unchanged. Do not copy off-palette shades, background colour drift or raster noise from references. No natural brown wood, orange metal or extra colours.
Return exactly one edited back push sheet.
```


## chair stand, attempt 2

```text
Use case: precise-object-edit. Make ONE edited 1536x1024 wheelchair standing sprite sheet.

INPUT ROLES:
IMAGE 1, mob-guide-chair-stand.png, is the EDIT TARGET and absolute geometry/occlusion authority.
IMAGE 2, style-ref-r26.png, and IMAGE 3, o5-stand.png, are STYLE ONLY: crisp flat pixel clusters, not their outfits, characters, poses or colours.
IMAGE 4, chair-stand-attempt1.png, supplies ONLY the existing FRONT and BACK chair design to retain. Its SIDE wheel and repainted mannequin are WRONG: never transfer those geometries or skin pixels. Use the same cyan frame, blue sling, yellow fittings and dark tyres as its front/back views.

PRIMARY TASK: Paint ONLY the orange wheelchair placeholder in IMAGE 1. Every other guide pixel is locked. All three mannequins stay BARE, BALD and untouched, including head, neck, torso, hips, thighs, arms, hands, legs, feet, outlines and shading. Do not redraw or restyle the skin. Preserve original pose, proportions, size, position, view order (front / side facing right / back), spacing, canvas and magenta. No outfits, hair, face, hat, shoes, extra props, text, ground or shadows.

MOST IMPORTANT: the middle SIDE view must TRACE THE GUIDE'S ORANGE CHAIR EXACTLY. Keep the big wheel centre and diameter at the guide's positions. Trace the existing outer wheel contour instead of drawing a new conveniently positioned circle. Its lowest dark outline/tyre row must reach y=887 on this 1536x1024 image, exactly like the guide; do not end at y=873 or 875. Do not shift the hub/wheel left or upward or shrink it. The caster likewise follows its own orange footprint. The finished prop covers all of the original orange silhouette, within ONE art pixel (8 image pixels) either way, but the side wheel centre, size and ground contact must match exactly.

ABSOLUTE OCCLUSION LOCK: use the visible orange as the paint mask. Never paint cyan, blue, yellow or tyre over any visible guide skin or body outline, especially the middle view's thighs, hips and arms. Retain the guide's angular segmented thighs and seat overlap, not the smooth horizontal thigh redrawn in IMAGE 4. Skin that is in front remains in front. The far wheel stays behind the legs. Hands remain precisely where the guide puts them on the push rims. Chair rails must stop where occluded by an arm; the wheel's upper part must stop where occluded by a thigh. Do not expose hidden skin or invent body contours.

CHAIR: simple old-world wooden-and-iron wheelchair, same design across all views. Two big spoked wheels, dark tyres, iron push rims, wooden frame and arm-less side rails, blue canvas seat and back sling, small front caster wheels and footplate. The side big wheel has EXACTLY EIGHT radial spokes: eight evenly spaced rays, four diameters, with a single hub. Do not draw 10, 12 or extra forked spokes. Respect occlusion of spokes by the guide body/frame. The front and rear wheels are edge-on, as in the guide. Retain IMAGE 4's front/back chair design while fitting IMAGE 1's exact orange footprint and preserving IMAGE 1's skin. The front foot supports follow the guide's separate plates and central magenta opening.

Replace ALL orange shades, including dark burnt-orange borders and highlight blocks; leave NO orange anywhere. Retain original openings except where spokes replace the orange spoke pattern. Nothing may be cut off at cell edges.

RENDERING OF PROP ONLY: aligned 8x8 image-pixel blocks, every block solid and square, hard edges, flat clean clusters, 1 art-pixel near-black #24161f outline, four discrete tones per coloured family, light from upper left. No antialiasing, gradients, blur, fine texture, dithering, speckle or 3D shading. Background stays flat exact #FF00FF.

ONLY coded prop colours:
Wood/frame/rails CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
Iron push rims/spokes/hubs/fittings/footplate YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
Canvas seat/back sling BLUE: #14246a #2440a8 #4068d8 #88a8f0.
Tyres, outline and deepest creases: #24161f.
Existing guide skin colours remain unchanged. No natural brown wood, orange metal, extra colours or purple-grey tyre shades.

Return exactly one edited sheet. Before completing, check: side wheel traced at its original centre/size down to y=887; eight spokes; no paint over any guide thighs/hips/arms; no orange; front/back same chair design; all non-prop pixels unchanged.
```


## chair side, attempt 2

```text
Use case: precise-object-edit. Edit the FIRST attached image directly. Return one 1536x1024 sheet, four side-view wheelchair push frames facing right.

INPUT ROLES:
1. mob-guide-chair-push-side.png = EDIT TARGET. This is the absolute authority for geometry, silhouette, body pixels, poses and placement.
2. style-ref-r26.png = STYLE ONLY.
3. o5-stand.png = STYLE ONLY.
4. chair-stand.png = DESIGN reference: the same wheelchair parts, colours and details. Do not copy its mannequin or its wheel placement; fit this design to image 1.

Paint ONLY the orange chair placeholder and its existing dark prop boundary. Preserve the rest of image 1 exactly. This is a prop-only sheet: all mannequins remain bare, bald and untouched. Keep every head, neck, torso, thigh, leg, foot, arm and hand pixel, its outline and shading unchanged. Keep all four original poses, sizes, locations and 384-pixel-wide cells. No clothing, face, hair or accessories.

HIGHEST PRIORITY: TRACE THE ORANGE GUIDE IN EVERY FRAME. Cover ALL orange, including dark orange and highlights, within 1 pixel either way. Do not shrink, shift left, raise, recenter or regularize the wheel. The large tyre's outer bottom must reach y=887 in every frame, matching the guide, not stop 14 pixels above it. Match the guide's centre, diameter, outer stepped contour, caster footprint, footplate and rails exactly. The orange coloured pixels extend to y=879 with the existing dark boundary below them. The finished chair must cover that complete footprint. Do not leave original orange exposed and do not replace the outer orange silhouette with magenta.

ABSOLUTE BODY OCCLUSION: the guide's visible thighs, hips, arms and hands are protected pixels. Never paint the wheel, seat or rails across them. Retain the guide's angular thigh contours over the seat. The far wheel stays behind the legs. Rails stop at the existing arm occlusion. Preserve the EXACT guide arms and hands in all four frames; their skin fingers grip the yellow push rim at the existing positions. No extra yellow loop, gold curl, displaced hand or invented arm.

Same old-world wooden-and-iron wheelchair as image 4: two big wheels with dark tyres, yellow iron push rims, yellow spokes and round hubs; cyan wooden frame, back uprights and handles, arm-less side rails, yellow joint caps; BLUE canvas seat and back sling; small dark front caster wheels with yellow fittings and a yellow footplate. Same simple parts and details throughout. The canvas seat is a SOLID continuous sling, with NO holes or magenta gaps through its fabric. Preserve magenta openings between spokes below the seat; do not confuse those wheel openings with holes in the canvas.

ROLLING WHEEL: exactly EIGHT equally spaced radial spokes per wheel (four diameters, one hub), not twelve. Rotate the spoke pattern progressively CLOCKWISE as the chair rolls to the right, with unchanged hub and rim position. Frame 1 = 0 degrees (cardinal and diagonal spokes); frame 2 = 11 degrees clockwise; frame 3 = 22 degrees clockwise; frame 4 = 33 degrees clockwise. Each frame advances another 11 degrees in the SAME direction. Never alternate A-B-A-B or rotate backward. Only the internal spoke pattern changes: erase obsolete orange spokes to the correct underlying material or magenta wheel opening, and draw the rotated spokes, keeping all protected body pixels. The wheel's exterior silhouette stays pinned to the guide.

PROP STYLE: 8x8 image-pixel block grid, one art pixel is a solid 8x8 square; hard stepped edges, clean flat clusters; 1 art-pixel near-black #24161f outline; four discrete tones per coloured family; light from upper left. No antialiasing, soft edges, gradients, texture, dithering, speckle or 3D shading. Preserve flat exact #FF00FF magenta background. Nothing cut off at cell edges. No ground, floor shadows, labels, borders or text.

ONLY these coded colours in the painted prop:
CYAN wood/frame/rails: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal/rims/spokes/hubs/fittings/footplate: #6a5a0c #b09818 #e0c830 #f8ec90.
BLUE canvas seat and back sling: #14246a #2440a8 #4068d8 #88a8f0.
Dark tyres, outlines and deepest creases: #24161f.
Guide skin colours stay unchanged. No orange, natural brown wood, grey-purple tyre shades or extra colours. Do not inherit palette drift, soft texture or shifted anatomy from the references.

Before returning: all original orange replaced; exact guide chair footprint down to y=887; original body including thighs, arms and gripping hands untouched; solid seat; eight spokes at 0/11/22/33 degrees clockwise; same four frames on the same canvas.
```

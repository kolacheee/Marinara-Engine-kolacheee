
## peg stand, attempt 1

```text
Use case: precise-object-edit.
Edit IMAGE 1 ONLY: r36-stand/mobility/mob-guide-peg-stand.png. It is the exact layout and pose source, 1536x1024. IMAGE 2 (r34-outfits/style-ref-r26.png) and IMAGE 3 (r36-stand/codex38o/o5-stand.png) are STYLE ONLY: study the confident flat pixel clusters, outline and upper-left lighting. Do not copy their clothing, characters, faces, hair, anatomy, poses, framing or sizes.

Task: BRIEF11 section A item 3, PEG LEG, prop-only STANDING sheet. Retain all three existing views in their exact places: front, right-facing side, back. Retain all empty space including the empty right-hand area. Do not recenter, resize, reframe, add views or crop.

Paint ONLY over the orange right lower-leg-and-foot placeholders. Replace each orange lower leg with the SAME simple old-world turned wooden peg, using CYAN for wood and leather. The shaft is narrower than the original lower leg: 2–3 art pixels wide (16–24 image pixels), with a restrained turned profile. Just below the existing knee place a cyan leather cuff with TWO readable straps and a small YELLOW metal buckle. Add a small YELLOW metal ground cap at the bottom of the peg. Keep the peg grounded at the original ground level and attached directly below the existing knee. Match the same construction in front, side and back, with natural view-dependent visibility and occlusion.

Treat the orange as the edit mask. Replace EVERY orange pixel, including dark orange border and pale orange highlights. NO orange may remain anywhere. Cover the original silhouette fully with either the finished prop or background: wherever the peg is narrower than the orange lower leg or foot, paint pure backdrop #FF00FF MAGENTA, because that flesh leg and foot are gone. This is the explicit peg exception to silhouette coverage. Do not retain a foot-shaped wooden boot. Keep cuff, peg and cap inside the original orange silhouette with at most 1 art pixel tolerance at its edge. In the side view preserve any original non-orange skin belonging to the other leg and foot behind the orange.

Everything outside the named prop edit stays EXACTLY as in IMAGE 1. The mannequin stays entirely bare. Preserve its original skin pixels and shading, bald blank head and neck, torso, arms, bare hands, thighs, remaining lower leg and foot, anatomy, pose, size, position, spacing, and all frame/cell boundaries. Do not redraw, beautify, outline anew, move or restyle the mannequin. Add no garments, shoes on the surviving foot, hair, facial details, headgear, neckwear, accessories, ground line, shadows, text, labels or borders.

Rendering of the new prop: strict 8x8 IMAGE-PIXEL BLOCK GRID, one art pixel equals one solid 8x8 block, with hard stepped edges and flat confident clusters. A 1 ART PIXEL near-black #24161f outline and darkest creases. No antialiasing, blur, gradients, dithering, speckles or sub-grid details. Consistent light from upper left.
Only these coded palettes for the prop, exactly four tones per colour family, darkest to lightest:
WOOD AND LEATHER / CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
METAL / YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
OUTLINE: #24161f.
BACKGROUND / removed portions of orange: #FF00FF.
Existing mannequin skin colours are preserved unchanged. No natural brown wood or leather; the cyan coding is intentional. No new red, blue, green or grey components.
Output one complete edited PNG sheet at the original 1536x1024 dimensions, opaque flat #FF00FF magenta background, nothing cut off at any cell edge.
```

## peg side, attempt 1

```text
Use case: precise-object-edit. Make one edited pixel-art prop-only sprite sheet.

INPUT ROLES:
IMAGE 1, r36-stand/mobility/mob-guide-peg-walk-side.png, is the EDIT TARGET and sole authority for layout, anatomy, poses and placement. Preserve its 1536x1024 canvas and four right-facing walk frames.
IMAGE 2, r34-outfits/style-ref-r26.png, and IMAGE 3, r36-stand/codex38o/o5-stand.png, are STYLE ONLY: use their flat pixel clusters, crisp outline and upper-left lighting for the prop. Do not copy their clothing, characters, hair, faces or composition.
IMAGE 4, r36-stand/out40/peg-stand.png, is the DESIGN reference: reproduce that SAME peg, with the same parts, coded colours and details, rotated and attached to each walking knee. Its side-view prop is the design authority; do not copy its standing pose, body rendering or background texture.

TASK: BRIEF11 section A item peg only. Paint ONLY the orange right lower-leg-and-foot placeholders on IMAGE 1. The mannequin stays entirely bare. Replace the orange with the reference's cyan leather cuff just below the knee, two distinct cyan straps with the same small square yellow buckle hardware shown in the design, stepped turned cyan wooden socket/shoulder below the cuff, narrow turned wooden shaft 2–3 art pixels wide, and small yellow metal cap at its endpoint. Identical construction and proportions in all four frames, following the original lower-leg angles and original occlusion. The orange segment trails diagonally back in frames 1 and 2, extends down from the forward knee in frame 3, and is nearly vertical in frame 4. Keep each knee attachment pinned. Preserve the surviving skin leg and foot, including the overlapping far leg in passing frames. Do not invent a wooden foot or boot, or force a lifted peg to the ground.

Replace EVERY orange pixel, including orange shadow edges and highlights: NO orange anywhere. Follow the orange silhouette with at most 1 art pixel edge tolerance; the peg-specific exception is that the shaft must be narrower than the orange leg. Where the peg is narrower than the orange lower leg or foot, paint pure #FF00FF MAGENTA because that leg and foot are gone. Thus every part of the orange mask becomes either the finished prop or the flat backdrop. Keep the cuff and cap inside that silhouette tolerance. No enlargement beyond it.

PRESERVE EXACTLY: all original non-orange mannequin pixels, bald blank head and neck, torso, arms, hands, thighs, surviving lower leg and foot, skin shading, outlines, pose, size, position, frame spacing, canvas dimensions and empty space. Do not regenerate or restyle the bodies. The four frames remain contact, passing, opposite contact, passing, in the same positions. Do not add outfits, hair, face, neckwear, shoes, extra props, labels, borders, ground or cast shadows. Nothing may be cut off at a cell edge.

PROP RENDERING: strict aligned 8x8 image-pixel block grid; each art pixel is a solid 8x8 block. Hard stepped edges, clean flat clusters, 1 art pixel near-black #24161f outline and deepest creases; exactly four tones per colour family. Upper-left light. No antialiasing, soft edges, gradients, texture, dithering, speckle or sub-grid details.
Only these exact coded colours for new prop pixels:
CYAN wood/leather: #0c4a52 #168a96 #30bcc8 #88e0e8.
YELLOW metal: #6a5a0c #b09818 #e0c830 #f8ec90.
Outline: #24161f.
Background and removed orange-foot/leg space: #FF00FF, flat and opaque.
Guide skin colours remain untouched. No natural brown wood/leather; cyan is intentional. No new red, blue, green or grey components.
Return the complete edited 1536x1024 PNG sheet, with only the orange prop regions changed.
```
## peg front, attempt 1

```text
Use case: precise-object-edit. Edit one prop-only pixel-art sprite sheet.

INPUT ROLES:
IMAGE 1, r36-stand/mobility/mob-guide-peg-walk-front.png, is the EDIT TARGET. It is the sole authority for layout, mannequin pixels, anatomy, poses and placement. Preserve its exact 1536x1024 canvas and four front-facing walk frames.
IMAGE 2, r34-outfits/style-ref-r26.png, and IMAGE 3, r36-stand/codex38o/o5-stand.png, are STYLE ONLY for the prop's crisp pixel clusters, outline and upper-left lighting. Copy no clothing, hair, faces, characters, poses or composition from them.
IMAGE 4, r36-stand/out40/peg-stand.png, is the DESIGN reference: reproduce that SAME peg, with the same parts, coded colours and details. Use its front-view prop construction. Do not copy its standing pose, regenerated skin shading or background texture.

TASK: BRIEF11 section A item peg only, FRONT WALK. Paint ONLY over the orange right lower-leg-and-foot placeholders on IMAGE 1. Anatomical right is on the viewer's LEFT in each of these four front views. The mannequin stays entirely bare. Replace the orange with the design reference's cyan leather cuff just below the knee, two distinct cyan straps with the same square yellow buckle hardware shown in the design, stepped turned cyan wooden socket/shoulder below the cuff, narrow turned wooden shaft 2–3 art pixels wide, and small yellow metal cap at its endpoint. Match the same parts, colours and details in all four frames, with foreshortening appropriate to the guide. Preserve each original knee attachment and endpoint height. In frame 2 the orange segment is shorter and lifted; shorten/foreshorten the same peg assembly to fit, do not force it down to the ground. Follow the exact walking poses, angles and occlusion of all four frames; do not make a standing row. No wooden foot or boot.

Replace EVERY orange pixel including orange highlights and dark orange shadow/border pixels. NO orange may remain anywhere. Cover the orange silhouette with the finished prop within 1 art pixel edge tolerance, except for the explicit peg rule: the shaft is narrower than the original leg. Wherever the peg is narrower than the orange lower leg or foot, paint pure backdrop MAGENTA #FF00FF because that leg and foot are gone. Thus the whole original orange mask becomes either the finished prop or flat magenta. Keep cuff, shaft and cap within that silhouette tolerance; do not enlarge them unnecessarily.

EXACT PRESERVATION: everything outside the named orange prop edit stays exactly as in IMAGE 1, including all original mannequin pixels, bald blank head and neck, torso, arms, bare hands, thighs, remaining lower leg and foot, original skin shading and outlines. Preserve pose, size, position, frame spacing, cell boundaries and all empty space. Do not redraw, beautify, restyle, move or add outlines to any mannequin part. Do not copy body pixels from the references. No outfits, shoes on the surviving foot, hair, face, neckwear, accessories, extra props, ground line, cast shadow, text, labels or borders. Nothing cut off at any cell edge.

NEW PROP RENDERING: strict aligned 8x8 IMAGE-PIXEL BLOCK GRID. Each art pixel is a single solid 8x8 block, with hard stepped edges, clean flat clusters and a 1 ART PIXEL near-black #24161f outline and darkest creases. Exactly four tones per colour family. Light from upper left. No antialiasing, soft edges, gradients, texture, dithering, speckle or sub-grid details.
Use ONLY these exact coded colours for new prop pixels:
WOOD AND LEATHER / CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
METAL / YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
OUTLINE: #24161f.
BACKGROUND / removed orange space: #FF00FF, opaque and perfectly flat.
Guide skin colours remain unchanged. No natural brown wood/leather; cyan coding is intentional. No new red, blue, green or grey components.
Return one complete edited PNG sheet at the original 1536x1024 size, with only the orange prop regions changed.
```


## peg back, attempt 1

```text
Use case: precise-object-edit. Edit one prop-only pixel-art sprite sheet.

INPUT ROLES:
IMAGE 1, r36-stand/mobility/mob-guide-peg-walk-back.png, is the EDIT TARGET and sole authority for layout, mannequin pixels, anatomy, poses and placement. Preserve its exact 1536x1024 canvas and four BACK-facing walk frames.
IMAGE 2, r34-outfits/style-ref-r26.png, and IMAGE 3, r36-stand/codex38o/o5-stand.png, are STYLE ONLY for the prop's flat pixel clusters, crisp outline and upper-left lighting. Copy no clothing, hair, faces, characters, poses or composition from them.
IMAGE 4, r36-stand/out40/peg-stand.png, is the DESIGN reference: reproduce that SAME peg, with the same parts, coded colours and details. Use its rightmost BACK-view prop construction. Do not copy its standing pose, body rendering or background texture.

TASK: BRIEF11 section A item peg only, BACK WALK. Paint ONLY over the orange right lower-leg-and-foot placeholders on IMAGE 1. Anatomical right is on the viewer's RIGHT in each of these four back views. The mannequin stays entirely bare. Replace the orange with the design reference's cyan leather cuff just below the knee, two distinct cyan straps with the same square yellow buckle hardware shown in that design, stepped turned cyan wooden socket/shoulder below the cuff, narrow turned wooden shaft 2–3 art pixels wide, and small yellow metal cap at its endpoint. Match the same parts, colours and details in all four frames, foreshortened to fit the guide. Keep each knee attachment and endpoint height pinned. Frames 2 and 3 have shorter/lifted orange segments than frames 1 and 4: fit the same assembly to these original segments rather than forcing each peg to a common ground line. Preserve the exact walking poses, angles and occlusion. No wooden foot or boot.

Replace EVERY orange pixel, including orange highlights and dark orange shadow/border pixels. NO orange may remain anywhere. Cover the orange silhouette with the finished prop within 1 art pixel edge tolerance, except for the explicit peg rule: the shaft is narrower than the original leg. Wherever the peg is narrower than the orange lower leg or foot, paint pure backdrop MAGENTA #FF00FF because that leg and foot are gone. Thus the whole original orange mask becomes either the finished prop or flat magenta. Keep cuff, shaft and cap within that silhouette tolerance. No oversized cuff beyond this tolerance.

EXACT PRESERVATION: everything outside the named orange prop edit stays exactly as in IMAGE 1, including all original mannequin pixels, bald blank head and neck, torso, arms, bare hands, thighs, remaining lower leg and foot, original skin shading and outlines. Preserve pose, size, position, frame spacing, cell boundaries and all empty space. Do not redraw, beautify, restyle, move or add outlines to any mannequin part. Do not copy body pixels from the references. No outfits, shoes on the surviving foot, hair, face, neckwear, accessories, extra props, ground line, cast shadow, text, labels or borders. Nothing cut off at any cell edge.

NEW PROP RENDERING: strict aligned 8x8 IMAGE-PIXEL BLOCK GRID. Each art pixel is a single solid 8x8 block, with hard stepped edges, clean flat clusters and a 1 ART PIXEL near-black #24161f outline and darkest creases. Exactly four tones per colour family. Light from upper left. No antialiasing, soft edges, gradients, texture, dithering, speckle or sub-grid details.
Use ONLY these exact coded colours for new prop pixels:
WOOD AND LEATHER / CYAN: #0c4a52 #168a96 #30bcc8 #88e0e8.
METAL / YELLOW: #6a5a0c #b09818 #e0c830 #f8ec90.
OUTLINE: #24161f.
BACKGROUND / removed orange space: #FF00FF, opaque and perfectly flat.
Guide skin colours remain unchanged. No natural brown wood/leather; cyan coding is intentional. No new red, blue, green or grey components.
Return one complete edited PNG sheet at the original 1536x1024 size, with only the orange prop regions changed.
```

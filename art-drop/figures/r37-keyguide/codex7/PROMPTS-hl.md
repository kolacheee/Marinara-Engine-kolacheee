# Attempt 1

Use case: precise-object-edit.
Create exactly one edited sprite sheet. Image 1, head-guide-key3.png, is the EDIT TARGET. Image 2, style-ref-r26.png, is a STYLE-ONLY reference for chunky pixel clusters, four-tone hair shading, broad highlight bands and a dark outline. Do not copy any of its hairstyles, people, faces, bodies, costumes, colors or composition.

Edit the first image by drawing ONLY hairstyle hl, "cap", onto all three existing dummy heads, like a wig on each wig stand. Same hairstyle in FRONT view on the left, SIDE view facing RIGHT in the center, and BACK view on the right. Preserve the target's 1536x1024 canvas, exact head sizes, exact head positions, view order, and flat #FF00FF background. Do not crop, zoom, move or resize anything.

DESIGN hl ONLY: a smooth rounded mushroom cut covering the entire skull down to mid-ear, with a straight horizontal fringe stopping clearly ABOVE where eyebrows would be, and exactly one small tuft standing upright on the crown. The mushroom dome should have a full, gently projecting rounded silhouette around the existing skull, a tidy curved side and back contour, and coherent broad locks and highlight bands, not spikes or curls. The one small crown tuft must be visible consistently in the three views. The fringe is short and straight, not swept, parted, jagged or covering the brow area. The sides reach mid-ear; the lower parts of existing dummy ears may remain visible unchanged. In the back view cover the WHOLE back of the yellow skull with hair, with a rounded cap continuing to the nape so there is no exposed yellow island below or within the back hair. This is short hair, not a bob, braid or long curtain. No accessory.

Draw hair complete, with no gaps, holes or magenta cracks between the hair and skull. Cover the whole top and back of each skull up to the hairline, with NO yellow showing through above the hairline. Keep a distinct hairline on forehead and temples. Outline all outer hair edges and the hair boundary touching the dummy with a single art-pixel-wide dark outline. All hair stays above y=960.

PIXEL ART: match the edit target's existing grid exactly; each art pixel is a uniform 10x10 image-pixel square. Hard rectangular stepped edges, no anti-aliasing, blur, gradients, smooth curves, tiny off-grid details, dithering or texture noise. Use the style reference's substantial pixel clusters and large flowing shading bands, adapted to a smooth mushroom cap. Octopath Traveler / HD-2D sprite hair treatment, but no atmospheric lighting or soft effects.
New hair pixels use ONLY these four gray tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline ONLY #24161f. No other new colors; no accessory or blues for this design.

PRESERVATION IS CRITICAL: only overlay hair. Every original dummy or background pixel not covered by hair must remain exactly as in Image 1. The source already has yellow/olive pixel tones: retain these existing pixels unchanged, do not flatten, recolor, repaint, shade or outline the exposed yellow head or dark olive neck stub. Do not invent new yellow, gold, olive, green or skin pixels. Do not draw any face: no eyes, eyebrows, nose, mouth, new ears, skin or beard. Preserve the existing dummy silhouette wherever uncovered, including its existing side-view projection. No body, shoulders, clothes, props, ground, labels, text, frame or watermark.

Return only the edited 1536x1024 image with the original magenta background and three original dummy stands wearing this same hl mushroom hairstyle.

# Attempt 2

Use case: precise-object-edit.
Make exactly one edited image for hairstyle hl, "cap", only.
INPUT 1: head-guide-key3.png is the EDIT TARGET: preserve its 1536x1024 canvas, exact three dummy silhouettes, sizes and positions, and view order (FRONT left, SIDE facing RIGHT center, BACK right).
INPUT 2: style-ref-r26.png is STYLE ONLY: use its chunky pixel clusters, four-tone hair shading, broad highlight bands and dark hair outline. Do not copy any characters, hairstyles, faces, clothing, bodies, colors or layout from it.

HIGHEST PRIORITY: THE EXPOSED DUMMY MUST BE ABSOLUTELY FLAT. The target image contains unwanted yellow and olive shading; eliminate that shading in this edit. Every uncovered head pixel, including visible ear portions and the existing side-view projection, must be one identical solid bright yellow #FADC00 (RGB 250,220,0). Every uncovered neck pixel must be one identical solid dark olive #967800 (RGB 150,120,0). Preserve the exact original outer silhouette wherever not covered by hair, but fill it uniformly with its specified base color. NO darker yellow, NO gold edges, NO yellow highlights, NO olive edge shading, NO hair-cast shadow on the dummy, NO lighting on the dummy, NO added outline around exposed dummy areas. The forehead directly below the fringe is the SAME flat #FADC00 as the rest of the exposed head. Only the HAIR gets shading. Treat the yellow head and olive neck as flat color-key masks, not rendered three-dimensional objects.

SECOND CRITICAL REQUIREMENT: In the FRONT view, the horizontal straight fringe, INCLUDING its dark bottom outline, ends at y=532 (exclusive; bottommost row y=531) in the 1536x1024 image. It MUST END ABOVE y=540. Keep a clearly visible broad band of flat yellow forehead immediately below it. Do not let the center fringe dip lower, reach y=540, or reach y=551. Use the guide's 10-pixel grid alignment. Side locks can descend to mid-ear, but the straight forehead fringe stays high and level.

DESIGN hl "cap": Draw the same smooth rounded mushroom cut on all three original dummy heads, like wigs on stands. The rounded full cap covers the whole top and back of the skull, sides down to mid-ear, a short straight horizontal fringe stopping clearly above the imaginary brows, and exactly ONE SMALL tuft standing up on the crown. Full gently projecting mushroom dome, smooth stepped rounded silhouette, coherent broad locks with highlight bands. No swept fringe, parting, curls, braids, big spikes, long hair or accessory. Lower portions of existing dummy ears may remain visible in flat yellow; draw no new ears. In BACK view, hair covers the WHOLE back of the yellow skull all the way to the nape: no exposed yellow island beneath the cap or yellow holes inside it. All three views must agree on cap shape, short length, crown tuft and hair volume.

Cover all skull above the hairline: no yellow through the hair, no yellow above the hairline, no magenta gaps between skull and hair. Draw complete hair contours, with a one-art-pixel dark outline around the hair and at its contact with the dummy. That outline belongs strictly to the hair; do not extend it into shadows or contours on exposed yellow/olive. Keep all hair above y=960. This is a short mushroom cut, no body or shoulders.

PIXEL ART: every art pixel is a uniform 10x10 image-pixel square matching the guide's grid. Chunky clean clusters, hard rectangular staircase edges. No blur, anti-aliasing, gradients, soft effects, small off-grid detail, dithering or texture noise. Octopath Traveler / HD-2D hair style, adapted to a smooth cap; shading on HAIR ONLY.
Hair fill palette ONLY: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0.
Hair outline ONLY: #24161f.
Exposed dummy head ONLY: #FADC00.
Exposed dummy neck ONLY: #967800.
Background ONLY: flat #FF00FF.
No additional colors; no accessories.

Keep the canvas 1536x1024. Do not move, enlarge, shrink, crop, zoom or rearrange the original three dummies. No face: no eyes, brows, nose, mouth, drawn ears, skin or beard. Preserve the existing side-view dummy projection without adding facial detail. No body, shoulders, clothes, props, ground, text, labels, frame or watermark.

Before returning the image, ensure exposed yellow and olive are each entirely uniform flat colors with zero shading or highlights; ensure the front straight fringe and its outline end at y=532, strictly above y=540. Return only this edited three-view hl sprite sheet on the original magenta background.

# Attempt 3

Use case: precise-object-edit.
Create ONE edited sprite sheet for hairstyle hl, "cap", only.
Image 1 (head-guide-key3.png) is the EDIT TARGET. Keep its 1536x1024 canvas, exact three head silhouettes, head sizes, positions and order: FRONT left, SIDE facing RIGHT center, BACK right.
Image 2 (style-ref-r26.png) is STYLE ONLY: take chunky pixel clusters, four-tone hair shading, broad highlight bands and dark hair outline. Do not copy its characters, hairstyles, faces, clothes, bodies, colors or layout.

MOST IMPORTANT: MAKE THE STRAIGHT FRONT FRINGE VERY SHORT AND HIGH. Image coordinates are measured from the TOP of the 1536x1024 canvas. Across the front forehead, target the fringe's dark bottom outline at y=502 through y=511 inclusive, with the entire horizontal fringe ending at y=512 exclusive. Its LOWEST pixel INCLUDING THE DARK OUTLINE must be at or ABOVE y=520, never below. Leave a broad uninterrupted bare yellow forehead band starting immediately at y=512: at least THREE full 10-pixel blocks of bare yellow above the imaginary eye line, preferably four. Do not draw the eye line or brows. The previous rejected image ended the fringe outline at y=547; that is MUCH TOO LOW. Raise the straight fringe by at least three art-pixel rows relative to that failure. No center dip, hanging lock, dark stripe or cast shadow below this high horizontal fringe. Only the side portions beside the forehead may extend down to mid-ear. This must read as a deliberately SHORT straight fringe, with abundant bare forehead.

THE EXPOSED DUMMY MUST BE ABSOLUTELY FLAT. The edit target contains unwanted yellow and olive shading: remove that shading as part of this edit. Every uncovered head pixel, including existing ear portions and the existing side-view projection, is one identical solid bright yellow #FADC00. Every uncovered neck pixel is one identical solid dark olive #967800. Preserve the original outer dummy silhouettes wherever uncovered. NO yellow highlights, gold edges, dark yellow, olive shading, hair-cast shadows, lighting or added outline on the exposed dummy. The forehead immediately below the fringe is the same flat #FADC00 as the rest of the exposed head. These are flat color-key masks, not rendered skin. Only the HAIR gets shading.

DESIGN hl "cap": draw the SAME smooth rounded mushroom cut on all three original dummy heads, like wigs on stands. Cover the whole top and back of the skull, sides down to mid-ear, with the VERY SHORT HIGH STRAIGHT fringe specified above and exactly ONE SMALL tuft standing up on the crown. Rounded full mushroom dome with gently projecting volume, smooth stepped silhouette, coherent broad locks and broad highlight bands. Short hair, no bob, long curtains, parting, swept fringe, curls, braids, large spikes or accessories. Lower portions of existing dummy ears may remain visible in flat yellow; draw no new ears. In BACK view, hair covers the WHOLE back of the yellow skull through the nape: no exposed yellow below or inside the back cap. Keep the cap, short length, small crown tuft and hair volume consistent across front, right-facing side and back views.

Hair covers all skull above the hairline, with no yellow holes or yellow above it, and no magenta cracks between hair and head. Complete hair contours, with a ONE-art-pixel dark outline around the hair and where hair touches the dummy. The outline belongs to the hair only. In particular the front fringe INCLUDING its outline ends no lower than y=520; target bottommost y=511. All hair above y=960.

PIXEL ART: match the guide's 10x10 image-pixel art grid. Every block the same size, large chunky clusters and hard rectangular staircase edges. No blur, anti-aliasing, gradients, soft effects, tiny off-grid details, dithering or texture noise. Octopath Traveler / HD-2D hair treatment with shading on HAIR ONLY.
Hair fill ONLY these four tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0.
Hair outline ONLY #24161f.
Exposed dummy head ONLY #FADC00.
Exposed dummy neck ONLY #967800.
Background ONLY flat #FF00FF.
No additional colors and no accessory.

Do not move, resize, enlarge, shrink, crop, zoom or rearrange the original heads. No face: no eyes, eyebrows, nose, mouth, newly drawn ears, skin or beard. Preserve the existing side-view dummy projection without facial detail. No body, shoulders, clothes, props, ground, text, labels, frame or watermark.
Final checks before returning: the FRONT straight fringe's lowest dark outline is at or above y=520, preferably y=511, leaving at least 30 pixels of bare yellow forehead above the imaginary eye line; all exposed yellow and olive are each entirely uniform with ZERO shading. Return only the edited 1536x1024 three-view hl sprite sheet.

# Attempt 4

Use case: precise-object-edit.
EDIT Image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE-ONLY reference for chunky hair clusters, broad highlight bands, four-tone shading, and a dark HAIR outline. Do not copy its characters, hairstyles, faces, costumes, bodies, colors or layout.
Produce exactly one 1536x1024 sprite sheet: hairstyle hl "cap" on the three existing head-and-neck dummies, FRONT left, SIDE facing RIGHT center, BACK right. Keep their exact original sizes, positions, silhouettes and view order, with the original flat #FF00FF background and generous empty space. Do not enlarge or move the heads.

TWO EQUALLY CRITICAL LENGTHS, REQUIRED SIMULTANEOUSLY:
1. SHORT FRONT: In the LEFT/FRONT view the straight horizontal forehead fringe ends at y=521 INCLUDING its bottom dark outline; absolutely NO fringe pixel below y=525. Coordinates start at the canvas TOP. Across the central forehead (approximately x=228 to x=347), put the bottom outline at y=512..521, and leave exposed flat yellow forehead immediately below from y=522 onward, clearly above the imaginary eye line. No dipped center, hanging strand, dark stripe or cast shadow below that straight fringe. Do not draw eyebrows or eyes.
2. LONGER SIDES: The smooth rounded side portions MUST continue DOWN TO y=565, covering the TOP HALF of the existing ears. Do not shorten the whole cap to the fringe height. In front view, the left and right side lobes beside the forehead (around x=188..227 and x=348..387) extend roughly FOUR 10-pixel art rows LOWER than the central fringe, down over the upper ears to y=565. The lower ear portions remain the original flat yellow dummy. These are broad continuous smooth mushroom-cap sides, not thin sideburns or isolated dangling locks. The side view must show this longer over-ear coverage and still longer rounded back; the back view must cover the whole back skull through the nape.
The shape is a rounded MUSHROOM: short straight central bangs, longer curved sides over the ears, fuller longer back. Both lengths must be evident together.

DESIGN hl ONLY: smooth rounded mushroom cut covering the entire top and back of the skull, sides to mid-ear, one SMALL tuft standing upright on the crown. Same cap, tuft, volume and hair lengths in all three views. Full rounded silhouette with gently projecting volume, broad coherent locks and highlight bands. No parting, swept fringe, curls, braids, extra spikes, long hair, bob curtains or accessories. In back view cover ALL yellow skull, down through the nape, with no yellow island beneath the hair. All hair is complete and unbroken, no holes, no yellow above the hairline, no magenta gaps between hair and head. Keep all hair above y=960.

FLAT DUMMY IS MANDATORY: The source guide visibly contains yellow and olive shading. Replace that shading with uniform flat fills while preserving its exact exposed silhouette. Every uncovered head pixel, including exposed ear portions and side projection, must be identical bright yellow #FADC00. Every uncovered neck pixel must be identical dark olive #967800. These are flat color-key masks, NOT rendered skin. NO yellow highlights, gold edges, dark yellow, olive shading, cast shadows, lighting, texture or color variation. NO outline whatsoever around the exposed dummy: no outlines on ears, cheek, jaw, chin, side profile or neck. Preserve the existing ear and side-projection geometry; invent no ears or facial details. The yellow immediately below the high fringe is the same flat yellow as the rest of the exposed head.

HAIR STYLE AND PALETTE: Octopath Traveler / HD-2D sprite hair, using the reference solely for chunky clusters and broad shading bands. All shading is on the HAIR ONLY. Exactly four neutral gray hair fills: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline #24161f, one art pixel thick, around the hair and where the hair touches the dummy. That outline belongs strictly to hair and never continues along exposed dummy edges. No other new colors. No blue accessories for hl.
PIXEL ART: uniform 10x10 image-pixel blocks on the guide grid, hard rectangular staircase edges, large clean clusters. No antialiasing, blur, gradients, soft effects, dithering, grain, texture noise or tiny off-grid details. Flat #FF00FF background throughout.

No face: no eyes, brows, nose, mouth, newly drawn ears, skin or beard. No body, shoulders, clothes, props, ground, text, labels, frame or watermark. Do not crop, zoom, resize, rearrange or reinterpret the three original stands.
Before returning, verify BOTH the high straight front fringe (bottommost outline y<=525, target y=521) AND the longer rounded side coverage to y=565, plus completely flat unoutlined yellow/olive exposed dummy. Return only the edited 1536x1024 image.

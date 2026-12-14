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

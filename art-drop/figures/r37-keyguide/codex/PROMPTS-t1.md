# t1 edit prompts

## Attempt 4 — selected raw output, still noncompliant

Correct image 1, the three-view grey-haired t1 sprite sheet. Image 2 is the ORIGINAL head-guide-key.png and is the absolute geometry source. Image 3 style-ref-r26.png is STYLE ONLY.

Fix ONLY the body registration, neck, and crispness. In image 1 the yellow front/back shoulder top is erroneously at y=642. RESTORE THOSE SHOULDERS TO THE EXACT PIXELS IN IMAGE 2 AT y=632: front caps x178..217 and x358..397, back caps x1138..1177 and x1318..1357. Copy all yellow torso/arm pixels exactly from IMAGE 2 at their original coordinates, with their original colors, NOT from image 1. Do not shift the torso as a whole; replace it with the original guide's geometry. Body bottoms must stay y831. Side torso likewise copied from image 2 at original coordinates. Restore magenta background exactly #ff00ff. 1536x1024 canvas unchanged.

Keep t1 straight chin-length grey hair, tucked ear, middle-left part, low small tail with blue ribbon, thoughtful adult face, closed lips, green sideways eyes, true right-facing profile, back hair. Heads must fit the original high shoulders. Short skin neck ends exactly at the original shoulder junction: front and back y652, side y652. Head/neck must contain NO yellow. Paint skin behind back ribbon where nape is visible. Dark neck side outlines. Do not add any shirt collar or yellow collar.

Every pixel square 10x10 image pixels on original guide grid x8 mod10/y2 mod10. Crisp solid single-color clusters; no noise, antialias, blur or small details. Use ONLY skin #ecc69f #dfab7d #a16353 #673333; grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040 white #ffffff; outline brow #24161f; lips #a04848; blue ribbon #183080 #2848c0 #6088f0. Preserve original yellow ONLY in original guide's shoulder/chest/arms, unmodified except minor hair overlap. Keep the original three positions, size, view order, and blank margins. No clothing, props, labels.
The purpose of this correction is exact alignment to image 2; do not lower or redraw its yellow shoulders.

## Attempt 3

Precisely edit the attached head-guide-key.png (first image), not redraw it. Save an unchanged copy of its canvas and yellow bodies, then paint only the yellow heads and tiny necks.

THE YELLOW BODY IS A LOCKED EXISTING LAYER. It must remain EXACTLY registered. Front and back outer shoulder tops BEGIN AT ROW 632, not 642, 662 or 682. Their bottoms END AT ROW 831. Do not shift these pixels even one row. Preserve all yellow shoulder/chest/arm pixels and existing shading. Preserve magenta background RGB 255,0,255 exactly. Original canvas 1536x1024. Same front, right-facing side, back positions as input. This is a pixel sprite sheet with huge blank space above; KEEP THAT SPACE.

Paint a new grey-haired adult head over each yellow skull, in front/true right profile/back views. Design: straight chin-length bob, a middle-left part, one side tucked behind exposed ear, other side reaching just beyond jaw, short low ponytail at nape tied in blue ribbon. Wide stylized hair, at least 1.4x skull width. Narrow chin, level thick brows, small green eyes glancing aside, thoughtful closed mouth. Profile has exactly one eye. Back has hair and exposed skin nape, no face. Every yellow head pixel must be covered, including ears/jaw/neck. Skin neck only 1–2 art pixels long; jaw above original shoulder height, neck ends at original shoulder junction. Never push shoulders down to accommodate head.

Copy ONLY the second reference's chunky pixel technique, NOT any characters or composition. All pixels are HARD FLAT 10x10 image-pixel square blocks, no smaller details anywhere. Keep the existing guide grid: x=8 modulo 10, y=2 modulo 10. Large angular flat locks and highlight bands, 1-block dark outlines. NO blur, antialias, noise, gradient, softening or smooth rendering.
New drawing exact palette: skin #ecc69f #dfab7d #a16353 #673333; grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; eyes #20c040 #ffffff; outlines brows #24161f; lips #a04848; blue tie #183080 #2848c0 #6088f0. No other paint colors, no yellow in head or neck. No clothes, objects, text.
Priority order: 1) do not change yellow bodies or their shoulder height at y=632; 2) hard 10x10 pixels and exact flat colors; 3) same t1 hairstyle in three views. Return raw 1536x1024 PNG.

## Attempt 2

Edit the FIRST attached image IN PLACE. It is the 1536x1024 head-guide-key.png. The SECOND attachment is ONLY a pixel rendering style reference, NOT a layout or character reference.

Do a restricted paint-over of the bald yellow HEADS ONLY plus their tiny neck junction. Everything below image row y=652 must be copied verbatim from the FIRST image, unchanged, except a small grey hair tail overlapping. In particular copy the original yellow shoulders at y=632 unchanged. Front and back shoulder tops are at y=632. Keep bodies' bottoms at y=831. Do NOT move the shoulders down. Do NOT redraw any part of the yellow torsos or arms. Do NOT extend the neck. The face chin must be ABOVE y=632; a very short neck joins the existing body at y=652. The front head center is x=288, side x=768, back x=1248. Preserve all original canvas margins, placement, proportions and body pixels.

Draw design t1: same adult character from FRONT, true SIDE PROFILE FACING RIGHT, BACK. Straight smooth chin-length bob, middle-left parting, left side tucked behind the ear, right side forward past jaw, a short low tail at nape with BLUE ribbon. Large flat straight flowing locks, not curls, not puffed or windswept. Hair 1.4 times skull width. Narrow chin, level brows, small green eyes looking slightly aside, thoughtful CLOSED mouth. Side is a TRUE 90-degree profile with ONE eye and visible nose silhouette. Back shows only hair and a small skin nape. Paint over every yellow head and neck pixel. Yellow is permitted ONLY in the original untouched bodies. Both neck edges dark.

Hard chunky pixel art with uniform 10x10 image-pixel square blocks, aligned to guide x=8 mod 10, y=2 mod 10. Large flat clusters, four-tone materials, dark one-block outline. No tiny pixel details, antialiasing, soft edges, gradients, texture, clothing, props or labels.
New paint colors ONLY: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; eyes #20c040 #ffffff; outlines and brows #24161f; lips #a04848; ribbon #183080 #2848c0 #6088f0. Background remains flat #FF00FF. Do not copy the second image's characters. Output 1536x1024 exactly.

ABSOLUTE PRIORITY: preserve the FIRST image's yellow body, at its ORIGINAL coordinates, with shoulders starting at y=632 and bottom at y=831. Modify the heads to fit that immutable anatomy.

Built-in image tool; original guide is the edit target and r26 is style only. Raw outputs retained without image processing.

## Attempt 1

Use case: precise-object-edit. EDIT IMAGE 1 IN PLACE, head-guide-key.png, at its existing 1536x1024 canvas. Image 2, style-ref-r26.png, is STYLE ONLY (chunky locks, four-tone materials, dark outlines); never copy its characters, poses, clothes, faces, scale or composition.

CRITICAL REGISTRATION: Preserve the existing yellow shoulders, torso and arms pixel-for-pixel at their original coordinates. Do not redraw, move, resize, lower or re-proportion the yellow bodies. Their original bottoms are y=831. Front shoulders start at y=632, x=178..217 and x=358..397. Back shoulders start at y=632, x=1138..1177 and x=1318..1357. These shoulder tops MUST REMAIN AT y=632, not y=682. Side body likewise remains exactly in place, beginning around y=652. The neck is SHORT; it meets the original shoulders with NO added vertical gap. Do not create a long neck or move the body downward to make space. Keep the existing yellow shoulder outlines and shading unchanged. Hair may occlude a small part but never displace them.

Paint over ONLY all of the yellow heads and short necks with the same adult character in three views: FRONT left, true right-facing SIDE middle, BACK right. Head centers stay x=288,768,1248 and the original skulls occupy roughly y=462..642. Every original yellow skull/ear/face/jaw pixel must be covered by skin or hair; no leftover yellow within head or neck. Preserve the magenta #FF00FF background and all layout/blank margins. No clothing, props, floor, labels.

Design t1 "tucked": straight CHIN-LENGTH hair with a middle-left parting; left side tucked behind exposed ear, right side falling forward just past jaw; SHORT LOW TAIL at nape tied with a pure blue ribbon. Consistent hairstyle across all three views, back shows hair and skin nape only. Big stylized locks and highlight bands, hair width at least 1.4x the original head width. Adult face, narrow chin, level thick brows, thoughtful CLOSED mouth, small eyes glancing slightly aside. Side has one eye, brow, profile nose, closed mouth. Short skin neck has dark outline on both sides and ends immediately at original shoulder junction.

Precisely hard pixel-art blocks, each 10x10 image pixels, all aligned to original guide grid (grid edges x=8 modulo 10, y=2 modulo 10); no smaller facial pixels. One-art-pixel dark outlines. No antialiasing, blur, gradients or texture.
Use ONLY these new drawing colors: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848; blue ribbon #183080 #2848c0 #6088f0. No yellow/gold/olive in new drawing. Existing yellow mannequin pixels remain untouched except head/neck or small hair overlap. Output exactly 1536x1024. This is a local head-painting edit of the guide, not a reconstruction of the guide.

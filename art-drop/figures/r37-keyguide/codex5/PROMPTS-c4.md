# c4 — Built-in image tool edit prompts

Four attempts total. Every call used `head-guide-key3.png` as the edit target and `style-ref-r26.png` as the style-only reference, via `referenced_image_paths`, with `transparent_background: false`. No other pre-existing image in `out/` was opened. No image postprocessing was performed.

## Attempt 1

Use case: precise-object-edit. EDIT Image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, big flowing hair locks with highlight bands, thick brows, dark outline, 4 flat tones per material. Do not copy its characters, faces, hairstyles, clothing or composition.

Create ONLY design c4 "tousle": the SAME boy about eight years old, shown FRONT, right-facing SIDE, BACK, in the three exact guide locations. Short tousled neutral-grey hair in soft chunky locks brushed forward, ending ABOVE the eyebrows. Both front eyes AND both brows fully visible; side eye and brow fully visible. Round child cheeks, big green eyes, tiny nose hint, soft round chin, small CLOSED smile, no teeth or open mouth. Omit freckles so the skin is completely flat and clean.

CRITICAL GEOMETRY — CHIN MUST NOT DROP INTO THE NECK:
The yellow head is a hard mask for facial anatomy: keep every face/chin pixel inside its original outline. Front head center x=288; its bottom jaw row is y=641. The chin's 10-pixel-thick closing dark outline must occupy y=632..641 at the bottom of the yellow head, ending EXACTLY ON y=641. Immediately below, starting y=642, is neck shadow, NOT chin. Absolutely no rounded chin bulge extending 10 or 20 pixels below the jaw. Do not draw a longer face to fit its features: fit eyes, nose and small closed smile above this fixed shallow round chin. Round the cheeks INWARD within the yellow mask to the chin. Front jaw baseline is y=641, not y=661. Chin dark outline sits directly ON the yellow/olive junction. This is the highest priority.
Keep the right-facing profile within the yellow profile silhouette, with its jaw at the guide junction, no lowered chin. Keep head sizes, centers, ears and silhouettes fixed. Paint over ALL yellow head pixels including outline with skin or hair; no yellow remains.

CANVAS AND NECK: Preserve EXACT original 1536x1024 canvas, flat #FF00FF background and generous empty space. No crop, zoom, resizing, rearrangement, added panels, labels, text, body, clothes, shoulders, props, floor or ground. Front head center x=288, side x=768, back x=1248. Preserve all three olive neck stub masks EXACTLY: same positions, widths, lengths, straight bottom edges. Front stub bottom y=721; side y=731; back y=721. Paint olive stubs as plain skin, with a clear shadow band immediately UNDER the jaw then lighter flat skin below, dark outlines on the two vertical sides only, no bottom outline. Neck has NO dot, dimple, crease, bar, internal dark line or pattern. The under-jaw band is skin shadow, not a second low chin. No olive remains.

HAIR: big stylized short tousle at least 1.4 times head width, soft chunky complete flowing locks, one 10x10 art-pixel dark outline. Same hairstyle in all views. Grey highlight bands, no fine strands, dots, speckles or noise. Hair may extend beyond the skull; FACE MAY NOT. Back shows only hair on the head, with a clean outlined nape edge and plain skin neck below it. No gaps in hair.

PIXEL GRID AND EXACT PALETTE: All drawing built from crisp 10x10 image-pixel square blocks matching guide grid, including facial features. Uniform pixel scale, hard edges, no blur, no antialiasing, gradients, texture, semitransparency or subpixels.
Skin only #ecc69f light, #dfab7d base, #a16353 shadow, #673333 deep shadow used sparingly. Hair only #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Irises #20c040; eye whites #ffffff; lashes, brows and ALL outlines #24161f; closed smile lips #a04848. No accessories needed. No yellow, gold or olive anywhere. Do not borrow the reference's skin or hair colors.
Final check: front chin ends AT y=641, never below, soft round child chin within yellow outline; both eyes and brows unobstructed; tiny closed smile; all three necks plain skin with under-jaw band only.

## Attempt 2

EDIT head-guide-key3.png (first image), using style-ref-r26.png (second image) for DRAWING STYLE ONLY. Keep the 1536x1024 canvas, magenta #FF00FF background, exact three guide head sizes and locations, front / right profile / back.

MOST IMPORTANT: The FRONT CHIN ENDS AT IMAGE ROW 641. Its bottom dark outline fills y=632..641, immediately above the olive neck stub starting y=642. THE CHIN MUST BE ONE OR TWO BLOCKS HIGHER THAN YOU WOULD NORMALLY DRAW IT. A chin outline at y=651 or y=661 IS WRONG. Place the front closed smile up at y=602..611 to leave room for chin skin y=612..631 and chin outline y=632..641. NEVER extend the front face beneath y=641. Shape a soft round child jaw INSIDE the yellow head outline. Paint yellow head and olive neck independently: yellow becomes face/hair, olive becomes neck. Do not expand the face mask into the olive mask. Side chin also stays inside its yellow guide outline and closes at its original jaw boundary.

Design c4 "tousle": boy about eight, short tousled hair in soft chunky locks brushed forward ending ABOVE eyebrows. Both front eyes and both thick brows fully visible. Big green eyes, small nose hint, round cheeks, soft round chin, small CLOSED smile with no teeth. No freckles. Skin flat and clean without speckles. Same character and hairstyle in all three views, back head hair only.

Match reference's chunky pixel clusters, broad flowing locks, highlight bands, bold dark outlines and 4 flat tones per material, but DO NOT COPY its characters, hairstyles, faces, colors or bodies. Hair neutral greys, at least 1.4x head width, complete short soft tousled locks. Preserve guide alignment and uniform crisp 10x10 image-pixel art blocks everywhere including facial features. No fine pixels, gradients, antialiasing, blur or texture.
Skin ONLY #ecc69f #dfab7d #a16353 #673333; hair ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848. No accessories. No yellow/gold/olive left.

Paint neck stubs in EXACT original masks, same width, length and position, front bottom y=721, side y=731, back y=721. Plain skin with ONE shadow band immediately under jaw, lighter skin below. Dark side outlines, straight bottom with NO outline. No neck dots, dimples, bars, lines, patterns. Short back hair ends at clean nape edge above exposed skin neck. No shoulders/body/clothes/props/text; no cropping/resizing/moving heads.

Before finishing, verify: front chin outline ends exactly at y=641 (not 651/661); at y=642 neck shadow begins. Face is entirely inside yellow guide, both brows and eyes exposed, closed smile high enough to fit.

## Attempt 3

Edit the FIRST image, the yellow/olive guide, with the SECOND image as STYLE ONLY. Paint directly onto the guide in place. Do not copy any reference character or its proportions.

JAW ALIGNMENT IS THE MAIN TASK. The yellow head is the EXACT face mask. Treat the yellow/olive transition as an immutable clipping boundary: face ends there; neck starts there. The front chin's closing dark outline belongs INSIDE the LAST yellow block row (y=632–641), NEVER in the olive neck. Make the face SHORT and ROUND, with a shallow soft child chin. Do not lengthen it downwards. Front closed smile is around y=602, chin outline at y=632..641, neck shadow begins y=642. Fit all features higher on the face so the chin does not descend into the neck. Preserve the guide's front/side/back head placement and face silhouettes exactly. Side faces right. Do not enlarge any face. Only hair extends outside yellow. This is a repaint of the existing geometry, not a redrawing of the layout.

Draw c4 tousle: boy age eight with short grey tousled hair, soft chunky forward-brushed locks ending above fully visible eyebrows, two fully visible big green eyes, tiny nose and small CLOSED smile. Round cheeks. No freckles. Same hairstyle all three views; back hair only with clean nape and exposed skin neck below. Hair width at least 1.4x original head width. Dark 10px outline, big locks and highlight bands like style ref.
Paint each olive stub with plain skin exactly in its original mask, including side outlines, same width/length, straight unoutlined bottom. Only a skin shadow band under jaw; otherwise flat clean skin. No dots, lines, creases, speckles or neck patterns.
1536x1024, original flat #FF00FF background and original empty space. No crop/zoom/body/shoulders/clothes/props/text.
Hard 10x10 image-pixel square blocks everywhere; no smaller pixels or smooth edges; no gradients/blur/antialiasing. Exact colors only: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye whites #ffffff; all outlines brows lashes #24161f; closed lips #a04848. No accessories, no yellow/gold/olive.
PRIORITY: trace original lower yellow outline with dark jaw outline, preserving it. NO skin chin below original yellow area. Front chin bottom y=641, not 661 or 671.

## Attempt 4

Use case: precise-object-edit. Repaint head-guide-key3.png, attached as image 1. Image 2 style-ref-r26.png is a style-only reference for chunky locks, highlight bands, thick brows and dark outlines. DO NOT use its bodies, layout, characters, faces or colors.

KEEP THE EXACT YELLOW GUIDE FACE SILHOUETTES. Fill them, do not extend them. Especially: the left/front head's chin ENDS ON y=641, where the olive neck begins. Put the dark closing chin outline directly on that line, INSIDE the yellow head, occupying its final 10px row y=632..641. The next row y=642 is NECK SHADOW. No chin skin or chin outline may hang 10–20 pixels lower into the neck. Round child chin, shallow and soft. Compress facial features UPWARD to fit: brows around y=532, eyes y=552–581, nose near y=592, small closed smile near y=602, chin skin above y=632, closing outline y=632–641. The face is contained INSIDE the original yellow head outline. This exact jaw placement takes priority over aesthetic proportions.

LEFT = FRONT (center x=288); MIDDLE = RIGHT-FACING PROFILE (center x=768); RIGHT = BACK (center x=1248). Do not swap these. Keep their exact guide sizes, locations and neck masks. The side jaw ends on its own yellow/olive guide junction too, never below it.

ONLY design c4 tousle: boy about eight, round cheeks, big green eyes, tiny nose, soft round chin, small closed smile, no teeth, no open mouth, no freckles. Short tousled neutral-grey hair in soft chunky locks brushed forward but ending ABOVE eyebrows. Both front eyes and brows fully visible. Profile eye and brow fully visible. Same hairstyle all three views; back hair only. Hair big, at least 1.4x head width with broad flowing locks and highlight bands, and 10px dark outline. Hair alone can extend outside original yellow head. At the nape it ends in a clean outlined edge above plain skin neck.

Paint over ALL yellow head and ALL olive neck, including old colored borders. Neck occupies EXACT original olive stub: unchanged width/length, front and back bottom y=721, side bottom y=731. Plain flat skin with a shadow band immediately UNDER the jaw, lighter lower down, dark side outlines and straight bottom without outline. No neck dots, dimples, bars, creases, lines, patterns or speckles.

Preserve 1536x1024 canvas, flat #FF00FF backdrop, empty space. No crop/resize, no body/shoulders/clothing/props/text.
Hard-edged pixel art on original 10x10 image-pixel grid, INCLUDING FACE, same block size everywhere, no blur, antialiasing, gradients, noise or texture. Four flat skin tones: #ecc69f #dfab7d #a16353 #673333 (last sparingly). Four hair tones: #3a3a40 #6e6e78 #a4a4ae #d8d8e0. Irises #20c040, whites #ffffff, all outlines lashes brows #24161f, closed lips #a04848. No accessories. No yellow, gold or olive anywhere.

FINAL NONNEGOTIABLE CHECK: front chin outline sits ON original y=641 jaw line, directly above neck, never bulging below it. Left front / middle right-facing side / right back. Keep facial skin inside yellow guide.


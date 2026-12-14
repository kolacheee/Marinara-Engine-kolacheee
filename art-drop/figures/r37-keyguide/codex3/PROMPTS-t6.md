# Prompts — t6 curtain, round 2

Built-in image tool; four attempts (maximum reached). Each call edited the original `head-guide-key3.png` with `style-ref-r26.png` attached second as style-only reference. `transparent_background: false`. No prior generated image was used as an edit target. No CLI fallback or image postprocessing.

## Attempt 1

Use case: precise-object-edit. EDIT image 1 head-guide-key3.png in place. Image 2 style-ref-r26.png is STYLE ONLY (chunky pixel clusters, 4 flat tones per material, broad hair locks with highlight bands, small dark eyes, thick brows, dark outline); do not copy any character, face, hairstyle, clothing or composition.

Only design t6 "curtain": same adult man FRONT, SIDE facing RIGHT, BACK. Straight collar-length neutral grey hair, center part, broad curtains beside a long narrow face, blunt even cut all around at the nape. Long nose, hollow cheeks, one brow slightly raised, thin serious mouth. Back is hair only.

HIGHEST PRIORITY: THE YELLOW HEAD IS A FIXED PAINT MASK. Face must have EXACTLY the yellow head's position and size. Do not lengthen the face into the dark olive neck. Make long/narrow facial proportions by cheek shading and curtain framing INSIDE yellow, not by adding height. FRONT bottommost chin/jaw outline ends EXACTLY at y=641; SIDE bottommost chin/jaw outline ends EXACTLY at y=651. All skin AND dark jaw outline must stay ABOVE the neck. Front olive starts y=642; side olive starts y=652. Leave those original olive pixels untouched and visible below chin. No skin neck, no under-chin shadow, no dark jaw extension below these limits. Front chin closing band is y632..641. Side chin closing band is y642..651. Place eyes around y542, nose in y552..591, thin mouth around y602, leaving room for chin within yellow. Fit whole face, eyes to chin, INSIDE yellow shape. Do not move jaw downward even one block.

Preserve canvas 1536x1024 and original exact flat #FF00FF background, large blank upper space, three existing head locations. Front yellow head bbox x188..387 y462..641; profile x678..877 y462..651; back x1148..1347 y462..641. Paint ALL yellow/gold original head pixels including ears, skull and jaw with skin, hair or outline. The DARK OLIVE neck is an immutable deletion marker. Only hair may cover neck; exposed olive must be exactly unchanged. No yellow, gold or olive in NEW drawing.

Hair alone expands beyond head, at least 1.4x head width (280 px); large stylised straight locks with highlight bands, dark 10px outline. Complete hair silhouette: front straight curtains descend freely either side of olive neck, side hair falls behind neck, back hair covers neck in one solid unbroken mass. Blunt even collar-length ends, no curls/waves, no shoulder cutouts. No body, shoulders, clothes, props, ground or text.

Strict coarse pixel art using the guide's 10x10 solid image-pixel blocks, same block size even for facial features. Grid x=8 modulo10,y=2 modulo10. Hard edges, no antialiasing, blur, gradients or noise. New-art palette ONLY: skin #ecc69f #dfab7d #a16353 #673333 (deep sparingly); hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/all outlines #24161f; lips #a04848. No accessory. Do not alter untouched original background or olive.

## Attempt 2

EDIT ONLY THE YELLOW HEAD AREAS of the FIRST image, head-guide-key3.png. Keep their exact original silhouette and size. Treat every dark olive NECK pixel as LOCKED: absolutely no face paint or jaw outline is allowed on it. The second image is only a pixel-art drawing-style reference.

Paint t6 "curtain": adult man with straight middle-parted grey collar-length hair with blunt even ends. A slender hollow-cheeked face, long nose, one thick brow raised slightly, thin serious mouth, small green eyes. All features must fit WITHIN THE ORIGINAL YELLOW HEAD. Never elongate the original head. Achieve long narrow character through slender features and cheek shading, not extra head height.

CRITICAL PLACEMENT: top of original heads is y462. BOTTOM OF FRONT HEAD/CHIN IS y641. BOTTOM OF RIGHT PROFILE HEAD/CHIN IS y651. These are ABSOLUTE LIMITS. Face height including forehead and chin is only 180px front, 190px profile. Eyes should be HIGH, around y522..541, nose y542..581, mouth y602..611, FRONT CHIN OUTLINE y632..641. Profile jaw outline y642..651. There must be a long visible ORIGINAL OLIVE NECK from immediately beneath chin to y722 front / y732 side. Do not shorten neck by growing face. Olive is NOT skin. Do not put a shadow on olive. Chin closes with dark outline on yellow side of boundary. No part of face below this boundary.

Preserve image1 exactly: 1536x1024, solid #FF00FF background, same size and location of all three heads, front / right-facing profile / back order. Original front head x188..387 y462..641; profile x678..877 y462..651; back x1148..1347 y462..641. Replace every yellow/gold head pixel with skin/hair/dark outline. No yellow/gold/olive in new art. Preserve original exposed neck pixels exactly; hair alone can cover olive. No body, shoulders, clothes, props, floor, text.

Grey HAIR may extend outside yellow: at least 280px wide, big broad straight locks and highlight bands, 10px dark outline. Straight curtains down left/right of front neck, profile hair behind neck, back one solid mass completely covering neck through y732. Even blunt nape cut, no waves/curls/flicks, no shoulder gaps. Same hairstyle all three sides. Back hair only.

Match reference's chunky pixel clusters, 4 flat tones per material, thick brows/small dark eyes and bold outline, not its characters or hairstyles. Every pixel block 10x10 image pixels, including facial details, guide grid x8 mod10 y2 mod10. Hard block edges, no gradients, blur, noise, anti-aliasing or finer face detail.
Exact new palette only: skin #ecc69f #dfab7d #a16353 #673333; neutral-grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; white #ffffff; all outlines brows lashes #24161f; lips #a04848. No accessory. Preserve flat original magenta and original exposed olive neck.

Before finishing: verify front chin is on the original boundary at y641, NOT y681. Side chin y651, NOT y681. The full face belongs inside yellow, the neck below stays olive.

## Attempt 3

Use case: precise-object-edit. Paint over the YELLOW ONLY in image 1, the 1536x1024 head guide. Image 2 is STYLE ONLY for chunky HD-2D sprite rendering; never copy its characters or composition.

Design t6 curtain, same adult man in FRONT / RIGHT PROFILE / BACK exactly at existing head positions. Straight middle-parted neutral grey collar-length hair, large curtain locks framing a slender hollow-cheeked face, long nose, small green eyes, thick brows with one slightly raised, thin serious mouth. Blunt even hair ends at nape. Back hair only.

The HEAD/NECK boundary is the MOST IMPORTANT constraint. Copy the original head shape and size exactly. FRONT face ends at y641 including the dark outline; PROFILE ends at y651 including outline. Those pixels are the last yellow-side pixels above the olive. Put the dark closing line INSIDE the yellow head, never on olive. Skin stops 10 pixels ABOVE that line, front at y631, profile at y641. Thus FRONT last skin row y631, last outline row y641; PROFILE last skin row y641, last outline row y651. Every pixel below front y641 / side y651 must be the unchanged original olive neck or grey hair, NEVER face skin nor jaw. Fit all face features higher up: brows y512, eyes y532, nose through y582, front thin mouth y602. Slender long-faced impression comes from narrow features and hollow cheeks within existing head, not extra height. There is NO skin neck. Leave olive neck visible below the chin wherever hair does not cover it. Preserve exposed olive exactly, no under-chin shadow.

Heads are fixed: front x188..387 y462..641; profile x678..877 y462..651; back x1148..1347 y462..641. Completely replace all original yellow/gold head pixels and old outline with skin/hair/dark outline. Preserve flat exact #FF00FF background and huge blank space above. No resizing/repositioning. No body, shoulders, clothes, props, floor, text.

HAIR MUST BE WIDER THAN HEAD: at least 280 image px wide (28 art blocks), around each 200px wide head. Front hair outer width x148..427, profile approx x618..897, back x1108..1387. Skin stays in original yellow. Hair ends blunt at approximately y732 all three views; FRONT freely beside neck, SIDE behind neck, BACK one solid continuous mass covering whole olive neck. No shoulder gaps, no back-neck olive strip poking below hair. Straight broad locks, banded highlights, no curls or waves.

All new art uses uniform 10x10 image-pixel solid square blocks, aligned x8 modulo10,y2 modulo10. 10px outline. Face pixels exactly same coarse size as hair pixels. No gradients, texture, color variation, antialiasing or blur.
Only new-art colors: skin #ecc69f #dfab7d #a16353 #673333; neutral hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outline/lashes/brows #24161f; lips #a04848. No accessory. Four flat tones/material. No yellow/gold/olive in new art. Keep original background and exposed neck unchanged.

Do not confuse chin with skin: its 10px dark outline must ALSO fit inside yellow. Front chin bottom y641, side y651, never lower.

## Attempt 4

Edit head-guide-key3.png (FIRST attached image). Paint the yellow head shapes with the same adult male character in front, right-facing profile, back. SECOND image is STYLE ONLY, for chunky pixel clusters, 4-tone materials, broad lock highlights, small eyes, thick brows, dark outline. Do not copy its faces/hairstyles.

MOST IMPORTANT: TRACE THE YELLOW SHAPE. DO NOT EXTEND IT DOWN. The chin sits EXACTLY where yellow meets olive: front y=641, side y=651. The face is the SAME SIZE as the yellow head. Fit the entire face, eyes to chin, inside yellow. Closing dark jaw outline is INSIDE yellow too. Leave ALL the existing olive neck below intact, visible where hair doesn't cover it. NO skin on neck. NO shadow on neck. NO outline on neck. ONLY hair may overlap olive. Do not add a single extra row to the yellow head for chin. The front mouth should be at y=592 and closing chin outline at y632..641. Side mouth y602 and chin outline y642..651. Skull begins y462; all facial features must fit above the neck.

Design t6 "curtain": straight collar-length middle-parted grey hair, broad straight curtains beside a long narrow face, blunt level ends all round at nape. Adult man, long slender nose, hollow cheeks, one brow slightly raised, thin serious mouth. Obtain narrow face by hair framing, never by growing head into neck. Full front face, one eye/brow/nose/mouth in profile, hair only on back. Hair at least 1.4x the head width (280px), large straight locks, 1-art-pixel dark outline. Front hair descends either side of neck, side hair behind neck, back one complete solid mass covering neck. Straight blunt ends, no curls/waves, no shoulder gaps.

1536x1024 canvas, flat #FF00FF. Heads exactly in original size/position/order, large empty space above. Front original head x188..387 y462..641; profile x678..877 y462..651; back x1148..1347 y462..641. Paint all yellow/gold head pixels including ears/jaw/skull; keep exposed olive neck untouched. No body, shoulders, clothing, accessories, props, floor, text.

Use the guide's uniform 10x10 image pixel blocks for everything including eyes and mouth, hard edges, no blur, antialiasing, gradients or noise. Exactly four flat skin tones #ecc69f #dfab7d #a16353 #673333; four neutral-grey hair tones #3a3a40 #6e6e78 #a4a4ae #d8d8e0; green irises #20c040; eye whites #ffffff; dark outlines/lashes/brows #24161f; lips #a04848. No other colors in new art. Preserve original magenta background and exposed olive marker exactly.

## Selection

Attempt 2 was selected for `out/t6.png` because it came closest to the priority jaw boundaries. It still fails strict acceptance. All four raw results are preserved as `out/rejected/t6-r2-attempt-N.png` (N = 1–4), including the selected failed result. See `NOTES-t6.md` for measured limitations.

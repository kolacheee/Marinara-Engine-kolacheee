# Round 27 layered sprite proof of concept

## Deliverables and method

- `base.png`: one base-generation call, using `style-ref/r26-style.png` only as a style reference.
- `edit-hair-short.png`, `edit-hair-long.png`, `edit-hair-tied.png`, `edit-outfit-a.png`, `edit-outfit-b.png`: separate image edits, each attaching only `out/base.png`. No edit was based on another layer.
- Built-in image tool used throughout. Eight calls total: one base, three hair edits, one tunic edit, three coat attempts.
- Outputs were copied without image processing. No keying, resizing, diffing, recolouring, cropping, compositing or palette cleanup was performed.
- All six delivered PNGs are 1902 × 827 pixels. Dimensions were read from PNG headers only.
- The original style reference and images from this run were the only attachments.

## Base inspection before any edits

The saved base was opened at its full native dimensions before the first layer edit. The six figures read as the same person at consistent scale. Figures 3–6 show a contact pose, a softer bent-knee down pose, a near-ground passing foot, and the opposite contact. Arms swing in opposition and no knee rises toward the hip. The passing frame is visibly higher; the down-frame bob is subtle. This reads as a relaxed walk in the still sequence, though animation playback was not tested and seamless looping is not established.

At full size the eyes show white sclera, amber/medium-brown iris colour around a smaller dark pupil, and bright highlights. The far eye in the three-quarter view is narrow, making its iris ring less legible than the nearer eye. The ring is stylised and partly occluded by the eyelid rather than a complete circular outline.

The output is more elongated than the reference's approximately three-head proportions (closer to four heads), and the face has a slight smile. Some fine edge/shading texture remains in the raw image-tool output. Exact four-colour ramps and exact background RGB uniformity were requested but not measured or corrected. These are limitations of the raw proof of concept.

## Attempts kept and visual preservation assessment

| Output | Kept attempt | Why / visible limitations |
| --- | --- | --- |
| Base | 1 of 1 | Consistent identity and scale; four distinct walk phases with low foot clearance; visible eye components. |
| Short hair | 1 of 1 | Clear short clumps on all six. No obvious body/face relocation, resizing or pose change at full-sheet inspection. |
| Long hair | 1 of 1 | Long clumped hair past shoulders on all six; uncovered faces and limbs appear aligned. Hair intentionally occludes parts of the scalp, ears/shoulder edges and nearby background. |
| Tied hair | 1 of 1 | Consistent swept-back bun on all six; faces and body poses appear aligned. |
| Outfit A | 1 of 1 | Teal tunic/trousers, brown belt and boots follow each base pose. Exposed heads, forearms and hands appear aligned; boots surround the original foot placements. |
| Outfit B | 3 of 3 | Best visual compromise: simpler overlay, compact scarf and preserved overall pose/placement. Some exposed skin/hand shading still appears repainted; exact preservation was not achieved confidently. |

Coat attempt 1 appeared to alter exposed leg shading and the second figure's wrist/hand contour. Attempt 2 still appeared to simplify or change exposed skin shading and added more garment detailing. Attempt 3 was selected by visual judgment for its simpler overlay and close alignment; it also retains visible drift in exposed skin shading. The maximum three attempts were used for this edit. Earlier coat attempts are retained as `scratch/edit-outfit-b-attempt-1.png` and `scratch/edit-outfit-b-attempt-2.png`.

These are full edited sheets, not extracted transparent layers. Pixel-for-pixel identity outside additions is **not verified**: no numerical or overlay diff was performed, as required. Hair edits and outfit A look closely registered, but visual inspection cannot certify unchanged individual pixels. Outfit B should not be treated as a perfectly fixed-base overlay.

## Exact prompts

### base — attempt 1

```text
Create ONE pixel-art base-body sprite sheet. The attached image is a STYLE REFERENCE ONLY: use its ~3-head-tall adult proportions, slim legs, clean pixel clusters, selective dark outline and four-tone shading lit from upper left. Do not copy its five characters or their costumes.
Draw ONE identical average adult, slim-to-medium build, warm medium skin in four shades, bald, neutral face, wearing only plain fitted grey sleeveless undershirt and fitted grey short undergarments, barefoot. SIX full-body figures in ONE horizontal row, same scale and identity, well separated, no clipping. Flat solid #FF00FF background, nothing else; no text, labels, ground marks or shadows.
Left to right: 1 front three-quarter standing; 2 true side view facing right standing; 3–6 true side view facing right, four distinct successive phases of a NATURAL RELAXED TOWN WALK. Frame 3 contact: short stride, forward heel down and back foot on toes. Frame 4 down: weight on forward leg, softly flexed knee, body slightly lower, rear heel lifting. Frame 5 passing: swing foot just above ground beside support ankle, knee only slightly bent, body highest. Frame 6 up/contact of the opposite leg: the previously trailing leg reaches forward in a short step. Gentle opposite arm swing with loose elbows and relaxed hands, no stiff dangling arms in walk, no marching, no knees raised toward hip, no running, no exaggerated stride. Keep torso upright, subtle vertical bob, all supporting feet meet one shared ground baseline. Standing arms slightly away from torso.
CRITICAL EYES: each visible eye must contain distinctly separate white sclera, a medium-brown coloured iris RING surrounding a SMALL dark pupil, plus a tiny bright highlight. Make the iris sufficiently broad to see brown around the pupil; do not use a large solid black eye. Preserve white on the sides and brown around the dark center in every pose. Neutral adult face, same facial structure in all six.
Render crisp flat pixel art with enough detail to clearly inspect these eye components at native size. Wide landscape canvas. This is the base for later layers, so include no hair or accessories.
```

### edit-hair-short — attempt 1

```text
Edit only by adding short stylised hair to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Add short stylised hair with clear chunky clumps, a single neutral mid-brown palette of four shades, lit from upper left, matching the existing crisp pixel art. Exactly the same short haircut on all six poses, with appropriate three-quarter/profile view. Do not cover the eyes or change brows. Hair may cover bald scalp only and extend into immediately adjacent background; all other pixels must remain untouched. Retain original canvas dimensions, six figure positions, identical face and eye details (white, medium-brown iris ring, small dark pupil, highlight), skin, grey undergarments, hands, feet, walk poses and solid magenta background. No labels or other additions. This is a precise additive layer edit, not a redraw.
```

### edit-hair-long — attempt 1

```text
Edit only by adding long hair past the shoulders to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Add long stylised hair extending past the shoulders in clear chunky clumps, single neutral mid-brown palette of four shades, lit from upper left, matching existing crisp pixel art. The same haircut on all six poses with appropriate three-quarter/profile view. Keep the face, eyebrows and eyes fully visible; hair flows behind the shoulders, retaining the readable silhouette and walking poses. Only pixels directly covered by the added hair may change, including scalp and adjacent magenta. Retain original canvas dimensions and precisely the original six figure locations, proportions, faces, eyes (white sclera, brown iris ring, small dark pupil and highlight), body contours, skin colours, grey undergarments, hands and feet. No other additions, no text, no restyling, no redraw.
```

### edit-hair-tied — attempt 1

```text
Edit only by adding hair tied up in a bun to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Add stylised mid-brown hair swept back into a high rounded bun, with clear pixel clumps and a single neutral mid-brown palette of four shades, light from upper left. Same hairstyle on all six figures, appropriate three-quarter/profile perspective. No accessories except an unobtrusive same-brown tie; face, eyebrows, eyes and ears remain visible. Change only scalp and the nearby pixels occupied by added hair. Preserve original canvas dimensions, figure positions and scale, facial structures, eyes with white sclera, brown iris ring, small dark pupil and highlight, skin colours, grey undergarments, every arm/leg/hand/foot and walk pose, all remaining magenta background. Crisp pixel art in exactly the base style, no labels, no other additions, no redraw.
```

### edit-outfit-a — attempt 1

```text
Edit only by adding a tunic, trousers, boots and belt to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Dress each of the six identical figures in the same simple town NPC outfit: a muted teal short-sleeved tunic, fitted trousers in a darker shade of the same teal main cloth colour, a plain brown belt, and plain brown ankle boots. Add the clothes over the grey undergarments and legs without moving or reshaping the underlying body. The same outfit must follow each existing pose precisely, with modest fabric volume, four-tone shading lit upper left and clean pixel clusters matching the base. Boots wrap the existing foot locations and orientations, including raised feet. Preserve all bald heads, faces, eyes (white sclera, medium brown iris ring, small dark pupil, highlight), exposed skin and hands pixel for pixel. Preserve exact figure positions, sizes, leg and arm angles, canvas dimensions and magenta outside the added garments. No hair, no accessories other than belt, no text, no scene, no redraw.
```

### edit-outfit-b — attempt 1

```text
Edit only by adding a long coat with tails, a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Add the same long muted dark-blue coat with split tails to all six figures, a warm muted ochre scarf around the neck, and brown mid-calf boots, over their existing grey undergarments. The coat has long sleeves ending at the wrists, a fitted upper body and tails extending below the knee; tails separate enough to preserve readable walking legs and follow the existing poses with gentle movement. Keep the grey undergarments and bare legs visible wherever not covered by the requested garments; add no trousers or hair. Four-tone shading lit upper left, crisp clean pixel clusters and selective outlines matching the base. Only change pixels directly occupied by the added clothing. Keep all bald heads, faces, eye components (white, medium-brown iris ring, small dark pupil and highlight), exposed hands and skin exactly fixed. Keep the six figure positions, proportions, every limb angle, foot positions and orientations, original canvas dimensions and all background outside clothing unchanged. No new objects, labels, or scene; no redraw.
```

### edit-outfit-b — attempt 2

```text
Edit only by adding a long coat with tails, a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
The attached base.png is the sole edit target. Add the same long muted dark-blue coat with split tails to all six figures, a warm muted ochre scarf around the neck, and brown mid-calf boots, over their existing grey undergarments. The coat has long sleeves ending at the wrists, a fitted upper body and tails extending below the knee; tails separate enough to preserve readable walking legs and follow the existing poses with gentle movement. Keep the grey undergarments and bare legs visible wherever not covered by the requested garments; add no trousers or hair. Four-tone shading lit upper left, crisp clean pixel clusters and selective outlines matching the base. Only change pixels directly occupied by the added clothing. Keep all bald heads, faces, eye components (white, medium-brown iris ring, small dark pupil and highlight), exposed hands and skin exactly fixed. Keep the six figure positions, proportions, every limb angle, foot positions and orientations, original canvas dimensions and all background outside clothing unchanged. No new objects, labels, or scene; no redraw.
STRICT PRESERVATION PASS: Copy every uncovered source pixel directly. Do not repaint or smooth the thighs, knees, hands, faces or bald scalp. Keep their exact original shading clusters and original warm medium skin hues. Do not change wrist or hand outlines or locations, particularly the side-standing second figure. Treat all exposed skin and all faces as locked protected regions. Garments are an overlay only; do not improve or reinterpret the underlying figure.
```

### edit-outfit-b — attempt 3

```text
Edit only by adding a long coat with tails, a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use attached base.png as a locked pixel-art underlay. This is an ADDITIVE clothing overlay, not a redraw of this sheet. Preserve all visible original pixels in every uncovered area, especially facial features, eyes, grey underwear, hands, thighs and knee shading.
Add a simple muted navy long coat with separated below-knee tails, small ochre scarf and brown boots to each figure. Same clothing on all six, fitted over existing positions. Keep the coat open to show the original grey undershirt/shorts. Sleeves cover arms up to wrists but do not change hands. Boots cover original feet and lower calves without shifting them. Coat tails follow the existing walk. No trousers, no hair or additional accessories. Match upper-left lighting and four-tone pixel-cluster shading.
Absolute locks: original canvas size; all six heads and faces; white sclera, coloured brown iris ring, small pupil and highlight in each visible eye; body scale and position; limb angles; foot locations; skin colours and every visible original skin shading cluster; magenta background outside added garments. Do not smooth, redraw, recolour or reinterpret the visible underlay. Change only the pixels covered by the three requested clothing items.
```


### edit-outfit-b2 — attempt 1 (selected)

Mode: built-in image edit; sole attached edit target: `out/base.png`.

```text
Use case: identity-preserve. IMAGE EDIT ONLY of the single attached out/base.png; do not generate a new sheet. On ALL SIX existing figures add the same outfit: a muted navy/indigo long coat with tails worn OVER a long-sleeved shirt and FULL-LENGTH SLATE-GREY CLOTH TROUSERS, with a scarf and boots. All twelve legs must be completely clothed: every thigh, knee and shin covered by slate-grey trouser fabric continuously from waist down into boots, including both legs in each walking pose. No bare skin or original grey undergarment visible anywhere on torso or legs. Trousers must be visibly slate grey, never tan, orange, or skin-like brown. Preserve every other pixel: exact same six poses, faces, bald heads, hands, positions and figure sizes; hands stay uncovered and in exactly their original locations. Preserve canvas dimensions and flat #FF00FF background. Keep the existing crisp pixel-art style, four-tone shading lit from upper left and selective dark outline. Change only clothing and footwear; no added objects, text, borders, lighting changes or composition changes.
```

Choice: kept attempt 1 as `out/edit-outfit-b2.png`. Opened the saved image at its full native 1902 × 827 size and checked all six figures from left to right. Every visible thigh, knee and shin is covered by slate-grey trousers down into boots, including the raised/rear legs of the walking poses. All six wear an indigo long coat with tails, long sleeves, shirt and scarf; no bare torso or leg skin or original undergarment is visible. Heads and hands remain visually in their original positions. Fine pixel-for-pixel preservation of uncovered details is not guaranteed by the edit. No further attempt was needed for the two selection criteria. Copied the selected PNG unchanged; no keying, resizing, recolouring or other image processing.

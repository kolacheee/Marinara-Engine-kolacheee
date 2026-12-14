# r34 walk2 (cloth motion pass): notes

Six raw image-tool sheets, `<id>-walk2-{side,front,back}.png`, made by following `BRIEF-walk2.md`. Each is one edit of
`body-guide-walk-<view>.png`, with `codex/<id>-idle.png` attached as the design reference and `style-ref-r26.png`
as a style-only reference. Codex ran o1 and o2 in two parallel runs on 2026-12-14, 02:11–02:17 UTC.

## Reviewer check (the outside review of each sheet before acceptance)

| Sheet | Cloth differs between frames | Matches idle design | On guide positions | Bald heads | Feet attached | Verdict |
|---|---|---|---|---|---|---|
| o1 side  | yes: cape streams back on 1/3, sash ends swing back then forward | yes | yes | yes | yes | pass |
| o1 front | yes: cape and sash sway left/right, pouch tilts | yes | yes | yes | yes | pass |
| o1 back  | yes: cape flares L/R, sash swings; red hem and pouch weaker | yes (small rear belt detail added) | yes | yes | yes | pass |
| o2 side  | yes: coat tails flare back on 1/3, hang on 2/4 | yes | yes | yes | yes | pass |
| o2 front | yes: hem sways L/R, frame 4 settles only partly | yes | yes | yes | yes | pass |
| o2 back  | yes: split tails swing L/R, vent opens | yes | contact boots ~1 art pixel below the guide's foot line | yes | yes | pass |

None was sent back by the reviewer. Codex itself redid o1 front (pouch/sash frozen) and o1 back. It kept the
first o1 back because the retry added front-view cape clasps to the back. The rejected files are
`rejected/o1-walk2-front-a1.png` and `rejected/o1-walk2-back-a2.png`. The first back attempt is the accepted sheet.

Known weaknesses that every sheet shares (raw output, no cleanup): the colours are only close to the coded swatches,
not exact. The background is near-#FF00FF but not flat. The pixels are not on an exact 8x8 grid. Heads and necks were
repainted (still bald and faceless). Far limbs are not always one full tone darker. Passing frames 2 and 4 look
alike on the side sheets.

---

## o1 walk2 — raw image-tool results

Only o1 was worked on. BRIEF.md and BRIEF-walk2.md were read. Every call used the built-in image tool with exactly three attached inputs: the original walk guide as the EDIT target, out/o1-idle.png as the DESIGN reference, and style-ref-r26.png as STYLE ONLY. No files in repo/ were changed. These are raw model outputs, copied without resizing, palette snapping, compositing, or cleanup.

## Selected files and attempts

- o1-walk2-side.png: side attempt 1; one image-tool edit.
- o1-walk2-front.png: front attempt 2; initial edit plus one retry. The initial result is kept as rejected/o1-walk2-front-a1.png.
- o1-walk2-back.png: back attempt 1, retained after comparing it with the one allowed retry. The first attempt is also archived as rejected/o1-walk2-back-a1.png because it triggered a retry. The retry is kept as rejected/o1-walk2-back-a2.png. The retry introduced front-style cape clasps in back-view frames 1 and 3 and broke design consistency more severely than the initial attempt.

The shared prompt and complete per-view / retry instructions are recorded in [PROMPTS-walk2-o1.md](PROMPTS-walk2-o1.md).

## Four-frame motion comparison

Frame numbers run left to right. Motion distances below are visual estimates, not measured correspondence of mesh vertices or exact art pixels.

- Side: frames 1 and 3 visibly flare the cape and red rear jacket hem to screen-left; frames 2 and 4 let them fall closer to the body. The cape silhouette changes by substantially more than 16–24 image pixels between contact and passing. Sash ends sweep back in 1/3, hang downward in 2, and swing forward in 4. Contact cape tips and folds also differ between 1 and 3. Pouch position changes, but a consistent one-frame delay and a 16–24 pixel swing in every comparison are not established. The passing-frame cape states remain similar. The broad cloth-motion test passed, so no side retry was made.
- Front, initial: cape/hem moved, but the pouch remained nearly fixed and frame 4's sash swung left instead of returning right. Retried for insufficient accessory motion.
- Front, selected retry: cape extends left in 1 and right in 3; 2/4 are more centered. Sash tips swing left in 2 and right/inward across the thigh in 4. Pouch tilts left in 2 and right in 4. These accessory silhouette changes are clearly visible, with sash/cape travel exceeding roughly 2–3 nominal art pixels. Pouch travel is smaller and not certified as 24 pixels in each transition. The jacket hem changes, but its sway and knee-dependent lift remain weaker than the cape and sash.
- Back, initial and selected: cape flares left in 1, settles in 2, flares right in 3, settles in 4. Sash hangs in 1/3, swings left/inward in 2, and right/outward in 4, with clear travel beyond roughly 16–24 image pixels. Pouch tilts in 2 but remains too similar in 1/3/4. The red hem remains comparatively stiff. This prompted the retry; the retry's new design errors made it a poorer final choice. The selected back sheet therefore does NOT fully meet the pouch/hem motion requirement.

## Important remaining failures

These are useful motion drafts, not strict production-compliant sprite sheets.

- Heads remain bald and featureless, but the image tool redrew their skin, contours, outlines, and necks. They are NOT untouched guide pixels.
- Overall frame layout and recognizable walk poses follow the guides, but exact body silhouette, hand positions, boot contours and foot positions are not guaranteed. Some clothing and boot enlargement exceeds a literal pinned outline. No obviously detached/floating boot is visible; passing-frame boots appear connected to their shins, though foreshortening is simplified.
- Far-side arm and leg shading is not reliably one full coded tone darker. Side frame 1 in particular does not clearly preserve the guide's far-leg value ordering. Front/back limb contrast is also inconsistent.
- The palette resembles the requested colour families visually but does NOT use only the coded RGB values. The background appears magenta but is not flat #FF00FF. There is fine colour variation throughout.
- The blocky appearance is not an exact global 8x8 block grid. Subgrid variation and softened/noisy edges remain. No corrective processing was performed because raw output was required.
- Major outfit pieces and front/back strap, pouch, and sash sides are recognizable and broadly consistent with o1-idle.png. Exact trim contours, fold patterns, lengths, buckle/clasp shapes and small details drift. The back sheet appears to include a yellow rear belt detail absent from the idle back view. Its boots also have highlights that can read as front-facing toe caps.
- No hair, face, hat, handheld prop, floor, or floor shadow was added.

## Read-only pixel checks

All three selected PNGs are 1536x1024. Exact RGB comparisons used the specified palette plus all RGB values present in the corresponding guide, a permissive allowance for guide skin/outline colours.

| Check | Side | Front | Back |
|---|---:|---:|---:|
| Unique RGB colours | 120,778 | 136,164 | 142,241 |
| Pixels exactly in allowed set, rounded to 2 decimals | 0.00% | 0.00% | 0.00% |
| Globally aligned 8x8 blocks that are entirely one RGB colour | 0.00% | 0.00% | 0.00% |
| Changed guide foreground pixels above y=416 | 99.99% | 99.95% | 100.00% |

The last check is a head-region preservation diagnostic, not a displacement measure: tiny colour changes count as changed pixels. The most common background-like RGB was (251,3,250) for side/front and (251,5,250) for back. These findings confirm failures of exact palette, grid, flat background, and untouched head requirements; they are not merely unverified claims.

---

## o2 walk2 — raw results and weaknesses

Created only the three requested o2 sheets with the built-in image tool, one edit call per sheet. Each call attached the matching walk guide as the edit target, `out/o2-idle.png` as the exact outfit reference, and `style-ref-r26.png` as style only. The full prompts are in `PROMPTS-walk2-o2.md`.

All three PNGs are 1536×1024 and byte-for-byte copies of the tool outputs. No resizing, palette conversion, cleanup, compositing, or head restoration was performed. No files in `repo/` were changed.

## Four-frame motion review

- **Side:** Frames 1 and 3 flare the tails backward/left and lift the outer green hem; frames 2 and 4 hang downward. The contact-to-passing change is plainly greater than 16–24 image pixels (2–3 intended art pixels). Frames 1/3 have different folds and openings. Frames 2/4 are comparatively similar: forward overshoot and their mutual 2–3-art-pixel distinction are weak. This is a clear alternating cloth cycle, but not four equally distinct motion drawings.
- **Front:** Frame 1 flares left, frame 2 settles, frame 3 flares right, frame 4 settles only partly and retains a rightward flare. The outer green hem changes visibly between adjacent frames, roughly 20–50 image pixels at selected tips. The passing-frame return toward centre is imperfect, especially frame 4.
- **Back:** Frame 1 swings left, frame 2 settles, frame 3 swings right, frame 4 returns closer to centre. Split-tail shape, vent opening, and hem height change visibly. Some adjacent outer-tip shifts are closer to 16–22 image pixels than a full 24; knee-driven lift is less clear than lateral swing.

No sheet had frozen cloth across all four frames, so the conditional redo was not triggered. There are no rejected attempts from this run. Visible movement is not a claim of full brief compliance.

## Important remaining failures

These are motion studies, not technically compliant final sprite assets.

- **Heads/necks were redrawn.** They remain bald and faceless, but the tool changed their shading, outlines, and some proportions. Exact comparison of non-background guide pixels above y=416 found differences in 100% (side), 97.92% (front), and 100% (back). These counts measure exact RGB preservation, not the magnitude of displacement. The untouched-head requirement failed.
- **The coded palette failed.** Outputs contain 120,132 unique RGB colours (side), 149,538 (front), and 112,934 (back). Against the specified palette plus all original guide colours, approximately 99.9–100% of pixels are off-palette. Colours resemble the requested families visually but are not those exact swatches.
- **The magenta is not exact or flat.** None of the pixels in the empty upper 240 rows is exactly #FF00FF. Fine colour variation remains throughout the background and artwork.
- **The strict 8×8 grid failed.** No origin-aligned 8×8 block is completely uniform in exact RGB. The images have a coarse pixel-art appearance, but subtle texture, edge variation, and finer detail violate the requested literal block grid and flat-cluster constraint.
- **Guide pinning is approximate.** Side hands/cuffs shift in shape and placement. Front contact-frame feet are drawn more level, reducing the guide's alternating depth; boots also broaden the foot shapes. Back arms and feet follow the broad pose pattern but do not preserve exact contours and positions. The body silhouette was not mechanically locked.
- **Depth shading is inconsistent.** Far limbs are sometimes darker, especially rear-view cuffs, but a full palette-tone separation is not maintained across all far arms and legs. Side and front boots often have similar brightness. Because the palette itself is approximate, exact one-tone compliance is absent.
- **Lifted boots appear connected**, including side passing frames and front/back foreshortened legs; no obvious isolated floating foot was found. Some connections are obscured by coat panels, and their shapes are not exact guide reproductions.
- **Outfit identity is recognizable, not exact.** Red frock coat, broad lapels, white cuffs/cravat, blue waistcoat/trousers, cyan belt/boots, gold buttons, and green hem are retained; rear waist buttons and split vent are present. Lapel proportions, cuff angles, pocket placement, boot construction, trim width, and folds drift between views/frames. No cape, sash, strap, or pouch was added because the o2 idle design contains none.
- No hair, face, hat, handheld props, floor, or floor shadow was added.

The requested raw-only delivery means these failures were documented rather than repaired after generation.

---

## Prompts

### Image edit prompts — o1 walk2

Built-in image tool; all calls attached the corresponding original walk guide as edit target, `out/o1-idle.png` as exact design reference, and `style-ref-r26.png` as style-only reference. Outputs were copied byte-for-byte, with no image processing.

## Shared prompt

Use case: precise-object-edit. Make one raw 1536x1024 pixel-art sprite sheet by EDITING INPUT IMAGE 1, the walk body guide. Input image 2 is out/o1-idle.png, the EXACT DESIGN reference. Input image 3 is style-ref-r26.png, STYLE ONLY: crisp deliberate pixel clusters, costume richness, upper-left lighting. Never copy its people, costumes, hair or props.
Dress all four guide figures in exactly the o1 wayfarer outfit from image 2: hip-length red belted jacket with rolled red sleeves and its existing hem/trim, blue shirt and slim blue trousers, short green shoulder cape with yellow clasp, green waist sash with two hanging ends, cyan diagonal satchel strap, cyan hip pouch with yellow closure, cyan belt with yellow buckle, cyan cuffed ankle boots. Preserve the reference's exact pieces, colours, details, trim and anatomical sides. Front view: strap from image-left shoulder to image-right hip pouch; sash ends at image-left hip. Back view: pouch image-left, sash ends image-right, strap runs image-right shoulder to image-left hip. Side view use the middle figure of the design reference. Do not invent extra trim or pockets.
CRITICAL GEOMETRY: image 1 is the edit target, NOT a pose inspiration. Keep its canvas, four frame centers, body silhouette, every head/neck pixel, joint positions, bare hands and foot positions pinned EXACTLY. Heads and necks stay bald, featureless and untouched, copying guide pixels. Only garments cover the body; only loose cloth can extend beyond it. Boots dress the exact guide feet; every lifted foot connects to its shin with a continuous leg and foreshortened boot. No floating feet. The guide's darker far arm and far leg must be one full palette tone darker than near limbs. Bare hands retain guide skin.
Render on the exact global 8x8 image-pixel block grid (one art pixel = 8x8 image pixels). Hard crisp edges, flat clean large clusters; no anti-aliasing, blur, gradient, speckle, dither, texture, fine subgrid detail. Flat #FF00FF background. No floor shadows, props, hair, hats, faces, text, frame labels, borders or extra figures.
EXACT ALLOWED COLOURS ONLY: main red #6a1414 #a82424 #d84040 #f08080; second blue #14246a #2440a8 #4068d8 #88a8f0; accent green #145a1c #249838 #40c858 #90e8a0; leather cyan #0c4a52 #168a96 #30bcc8 #88e0e8; metal yellow #6a5a0c #b09818 #e0c830 #f8ec90; white cloth only if present in the exact design #8a8a94 #b8b8c0 #dcdce0 #f8f8f8. Skin only guide skin colours. Outline/crease #24161f. Background #FF00FF.
MAIN PURPOSE IS SECONDARY MOTION: left-to-right frames 1 contact, 2 passing, 3 opposite contact, 4 passing. The cape outline, jacket hem outline, two sash ends and pouch must visibly change between frames by at least 2–3 ART pixels = 16–24 actual image pixels, relative to their fixed anchors on the body. Do not merely change folds or shading. Keep the same garment lengths/materials and all attached roots; swing the free ends. All four silhouettes must visibly show different loose-cloth states.

## Side attempt 1 (selected)

SIDE VIEW WALKING RIGHT: contact frames 1 and 3 have cape streaming BACK toward image-left off shoulders, jacket rear hem lifting and flaring image-left, sash ends swinging back. Passing frame 2 cape and hem settle downward, sash follows with lag; passing frame 4 settles and overshoots slightly FORWARD to image-right. Cape tips and hem corners differ by at least 24 image pixels between contact and passing. Differentiate frames 1 and 3 and frames 2 and 4 by asymmetric folds/free-edge motion (16–24 pixels). Front jacket panels open around each forward thigh in contacts and close in passing. Pouch swings with a one-frame delay while remaining attached on its reference side. Body, hands, feet and all head/neck positions stay exactly those of image 1.

## Front attempt 1 (rejected)

FRONT VIEW: screen-space cape/hem sway left in frame 1, centered downward in frame 2, right in frame 3, centered with a small distinct return overshoot in frame 4. Free tips move at least 24 actual pixels. Hem lifts over the forward knee and drops over the rear leg. Sash ends and pouch lag ONE FRAME: centered in frame 1, left in frame 2, centered in frame 3, right in frame 4 (at least 16–24 pixels of motion). Keep pouch on image-right anatomical hip and sash roots on image-left anatomical hip throughout; never mirror outfit. Preserve the guide's front-facing head/neck/hand/foot positions exactly. Especially preserve passing frames' lifted feet attached continuously through bent/foreshortened shins.

## Front attempt 2 (selected): complete view instructions


FRONT VIEW: screen-space cape/hem sway left in frame 1, centered downward in frame 2, right in frame 3, centered with a small distinct return overshoot in frame 4. Free tips move at least 24 actual pixels. Hem lifts over the forward knee and drops over the rear leg. Sash ends and pouch lag ONE FRAME: centered in frame 1, left in frame 2, centered in frame 3, right in frame 4 (at least 16–24 pixels of motion). Keep pouch on image-right anatomical hip and sash roots on image-left anatomical hip throughout; never mirror outfit. Preserve the guide's front-facing head/neck/hand/foot positions exactly. Especially preserve passing frames' lifted feet attached continuously through bent/foreshortened shins.
RETRY EMPHASIS: All four cloth states must differ visibly, including the POUCH, not merely cape shading. The pouch is a swinging small bag suspended from its strap at the SAME image-right hip. Frame 1 neutral pouch. Frame 2 swing pouch's bottom 24 pixels to screen LEFT with tilted strap end. Frame 3 neutral pouch with small returning tilt. Frame 4 swing pouch bottom 24 pixels screen RIGHT with tilted strap end. Keep strap shoulder root and waist belt fixed. Sash hangs from SAME image-left hip: frame 1 downward, frame 2 tips 24 pixels LEFT, frame 3 downward with return curl, frame 4 tips 24 pixels RIGHT, inward over the thigh. This is free-end movement, not moving the attachment or changing anatomical sides. Cape/hem left-center-right-center sequence remains mandatory. Maintain the exact guide's bald head and neck pixels without redrawing or relighting, preserve exact feet/hands.

## Back attempt 1 (selected after retry comparison)


BACK VIEW: screen-space cape/hem sway left in frame 1, centered downward in frame 2, right in frame 3, centered with a small distinct return overshoot in frame 4. Free tips move at least 24 actual pixels. Hem lifts over forward knee and drops over rear leg. Sash ends and pouch lag ONE FRAME: centered in frame 1, left in frame 2, centered in frame 3, right in frame 4 (at least 16–24 pixels of motion). Keep pouch on image-left anatomical hip and sash roots on image-right anatomical hip; the back strap runs from image-right shoulder to image-left hip throughout. Never mirror design. Cape is the same short mid-back cape as the idle reference, not a long cloak. Preserve exact back-facing guide heads/necks and its asymmetric hand/foot poses. Lifted boots must attach continuously to shins.
Make the pouch visibly swing, not merely change shading: same image-left hip attachment in all frames, bottom neutral frame 1, tilted and 24 pixels LEFT frame 2, neutral returning tilt frame 3, tilted and 24 pixels RIGHT frame 4. Sash roots remain at image-right hip: hanging neutral frame 1, tips 24 pixels LEFT/inward over thigh in frame 2, neutral returning curl frame 3, tips 24 pixels RIGHT/outward frame 4. Cape and jacket hem sway in opposite contact states, clearly left frame 1 and right frame 3, centered for frames 2/4. Use only loose free-edge motion, not translation of the body.

## Back attempt 2 (rejected): complete view instructions


BACK VIEW: screen-space cape/hem sway left in frame 1, centered downward in frame 2, right in frame 3, centered with a small distinct return overshoot in frame 4. Free tips move at least 24 actual pixels. Hem lifts over forward knee and drops over rear leg. Sash ends and pouch lag ONE FRAME: centered in frame 1, left in frame 2, centered in frame 3, right in frame 4 (at least 16–24 pixels of motion). Keep pouch on image-left anatomical hip and sash roots on image-right anatomical hip; the back strap runs from image-right shoulder to image-left hip throughout. Never mirror design. Cape is the same short mid-back cape as the idle reference, not a long cloak. Preserve exact back-facing guide heads/necks and its asymmetric hand/foot poses. Lifted boots must attach continuously to shins.
Make the pouch visibly swing, not merely change shading: same image-left hip attachment in all frames, bottom neutral frame 1, tilted and 24 pixels LEFT frame 2, neutral returning tilt frame 3, tilted and 24 pixels RIGHT frame 4. Sash roots remain at image-right hip: hanging neutral frame 1, tips 24 pixels LEFT/inward over thigh in frame 2, neutral returning curl frame 3, tips 24 pixels RIGHT/outward frame 4. Cape and jacket hem sway in opposite contact states, clearly left frame 1 and right frame 3, centered for frames 2/4. Use only loose free-edge motion, not translation of the body.
RETRY PRIORITY: Do not freeze the red jacket hem or cyan pouch. Explicitly redraw the red hem free corners swaying 24 pixels LEFT in frame 1, dropping center frame 2, swaying 24 pixels RIGHT in frame 3, dropping center with return curl frame 4. Keep jacket waist fixed; jacket stays hip-length. Frame 4 pouch MUST visibly tilt inward toward SCREEN RIGHT, its bottom shifted 24 pixels right compared to frame 3, opposite tilt from frame 2, with the strap still attached to the same image-left hip. This pouch swing is essential, not optional. Cape/sash retain their specified strong motion. Copy all bald head/neck pixels exactly from guide, and use BACK-view boot heels rather than front-view toe caps. Body, hands and feet remain pinned to the guide.


### Prompts used for o2 walk2

Built-in image tool; one edit per view. Input order for each call: matching body-guide-walk-<view>.png (edit target), out/o2-idle.png (design), style-ref-r26.png (style only). Raw results copied without modifications.

## side

Use case: identity-preserve / precise-object-edit. Make ONE finished 1536x1024 four-frame pixel-art walk sheet by EDITING INPUT IMAGE 1. Input 1 is the walk-guide image to EDIT, its pixels and pose layout are the locked underdrawing. Input 2 out/o2-idle.png is the EXACT DESIGN reference, not a pose reference. Input 3 style-ref-r26.png is STYLE ONLY: crisp hand-placed large flat pixel clusters and readable costume richness, not its outfits, heads, accessories, palette or poses.

Dress all four guide mannequins in exactly the o2 frock-coat outfit visible in input 2: knee-length open red frock coat, same broad red lapels, red pocket flaps, large turned-back white cuffs, blue buttoned waistcoat with three gold buttons and pointed lower panels, white cravat, wide cyan leather belt with rectangular gold buckle, blue trousers, cyan mid-calf heeled boots with wide turned tops, green trim only along the bottom hem and back vent as in the design. Preserve rear waist detail with two gold buttons, central back seam and split tails. Keep same garment construction, details, trim width, colour assignment and anatomical sides in every frame. No added cape, sash, satchel strap, pouch, gloves, or props: these are absent from this exact o2 design.

The four source frames LEFT TO RIGHT are 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. CRITICAL: retain exact guide body silhouette, head/neck pixels, body positions and sizes, limb poses, bare hands and foot positions. Do not copy the idle standing pose. All heads and necks stay bald, blank and untouched with guide skin colours. Clothing can extend outside body, only loose cloth changes its silhouette. A lifted foot MUST remain joined to its leg by a continuous shin and foreshortened boot: never a detached floating foot. Darken far arm and far leg by one full palette tone relative to near limbs, following guide depth cues.

SECONDARY MOTION IS THE POINT. Animate the loose coat panels and green hem outlines, not just internal shading. Show unmistakable frame-to-frame displacement of tips and folds by at least 2-3 art pixels (16-24 image pixels) relative to the waist. Each of four frames must have a visibly distinct lower coat contour. Upper coat follows body; lower panels flex and lag with momentum. Do not reuse a static skirt outline.

Pixel art on exact 8x8 image-pixel blocks, hard stair-step edges, flat clean substantial clusters, no blur, gradients, texture, noise, dithering, speckle or single stray pixels. Upper-left light, dark outline. Keep 1536x1024 canvas, original four-frame spacing and solid #FF00FF background. No text, labels, dividers, floor, floor shadow, hair, face, hat, props.
Use ONLY these coded colours, dark to light: red main #6a1414 #a82424 #d84040 #f08080; blue secondary #14246a #2440a8 #4068d8 #88a8f0; green accent #145a1c #249838 #40c858 #90e8a0; cyan leather #0c4a52 #168a96 #30bcc8 #88e0e8; yellow metal #6a5a0c #b09818 #e0c830 #f8ec90; white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; skin only original guide colours; outline and darkest creases #24161f; background #FF00FF. Do not borrow the natural colours or head details of the style reference.

SIDE VIEW, all four characters facing RIGHT. Frame 1 contact: coat tails flare LEFT/back behind hips and LIFT 3 art pixels, opening front panel around forward thigh. Frame 2 passing: tails settle mostly vertically DOWN, tips move 3 art pixels right and down compared with contact, front panels close, slight forward overshoot. Frame 3 opposite contact: tails flare LEFT/back and LIFT again, a distinct split-tail fold from frame 1 following opposite leg, front panel opens over the forward thigh. Frame 4 passing: tails hang DOWN and overshoot slightly FORWARD/right, with 2 art pixel difference in the tips from frame 2. Compare four green-trim hem silhouettes: clear high-and-back, low-and-down, high-and-back, low-and-forward rhythm. Feet and hands must remain exactly at their guide locations.

## front

Use case: identity-preserve / precise-object-edit. Make ONE finished 1536x1024 four-frame pixel-art walk sheet by EDITING INPUT IMAGE 1. Input 1 is the walk-guide image to EDIT, its pixels and pose layout are the locked underdrawing. Input 2 out/o2-idle.png is the EXACT DESIGN reference, not a pose reference. Input 3 style-ref-r26.png is STYLE ONLY: crisp hand-placed large flat pixel clusters and readable costume richness, not its outfits, heads, accessories, palette or poses.

Dress all four guide mannequins in exactly the o2 frock-coat outfit visible in input 2: knee-length open red frock coat, same broad red lapels, red pocket flaps, large turned-back white cuffs, blue buttoned waistcoat with three gold buttons and pointed lower panels, white cravat, wide cyan leather belt with rectangular gold buckle, blue trousers, cyan mid-calf heeled boots with wide turned tops, green trim only along the bottom hem and back vent as in the design. Preserve rear waist detail with two gold buttons, central back seam and split tails. Keep same garment construction, details, trim width, colour assignment and anatomical sides in every frame. No added cape, sash, satchel strap, pouch, gloves, or props: these are absent from this exact o2 design.

The four source frames LEFT TO RIGHT are 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. CRITICAL: retain exact guide body silhouette, head/neck pixels, body positions and sizes, limb poses, bare hands and foot positions. Do not copy the idle standing pose. All heads and necks stay bald, blank and untouched with guide skin colours. Clothing can extend outside body, only loose cloth changes its silhouette. A lifted foot MUST remain joined to its leg by a continuous shin and foreshortened boot: never a detached floating foot. Darken far arm and far leg by one full palette tone relative to near limbs, following guide depth cues.

SECONDARY MOTION IS THE POINT. Animate the loose coat panels and green hem outlines, not just internal shading. Show unmistakable frame-to-frame displacement of tips and folds by at least 2-3 art pixels (16-24 image pixels) relative to the waist. Each of four frames must have a visibly distinct lower coat contour. Upper coat follows body; lower panels flex and lag with momentum. Do not reuse a static skirt outline.

Pixel art on exact 8x8 image-pixel blocks, hard stair-step edges, flat clean substantial clusters, no blur, gradients, texture, noise, dithering, speckle or single stray pixels. Upper-left light, dark outline. Keep 1536x1024 canvas, original four-frame spacing and solid #FF00FF background. No text, labels, dividers, floor, floor shadow, hair, face, hat, props.
Use ONLY these coded colours, dark to light: red main #6a1414 #a82424 #d84040 #f08080; blue secondary #14246a #2440a8 #4068d8 #88a8f0; green accent #145a1c #249838 #40c858 #90e8a0; cyan leather #0c4a52 #168a96 #30bcc8 #88e0e8; yellow metal #6a5a0c #b09818 #e0c830 #f8ec90; white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; skin only original guide colours; outline and darkest creases #24161f; background #FF00FF. Do not borrow the natural colours or head details of the style reference.

FRONT VIEW facing viewer, exact four guide poses. Lower coat tails and green hem sway LEFT in frame 1, return toward CENTRE in frame 2, sway RIGHT in frame 3, return toward CENTRE in frame 4. Make tip displacement at least 3 art pixels (24 image pixels) relative to waist; green hem outlines must visibly differ in all four frames. Frame 1: sweep lower skirt left, open and lift panel over forward knee, opposing tail drops. Frame 2: tails drop centrally, narrowing opening, slight lag left of centre. Frame 3: sweep lower skirt right, mirrored opposite knee lift and dropped trailing panel. Frame 4: settle centrally with slight right-of-centre overshoot and different fold/hem tips from frame 2. Maintain same knee-length garment throughout, motion only below attached waist. No sash, cape or pouch because idle has none. IMPORTANT: leave guide heads/necks literally unchanged, not redrawn. Far leg and arm must read one full coded tone darker; no same-lightness boots on both legs. Boot/shin connection stays continuous, especially bent lifted legs in frames 2 and 4. Match original guide foot and bare-hand positions exactly.

## back

Use case: identity-preserve / precise-object-edit. Make ONE finished 1536x1024 four-frame pixel-art walk sheet by EDITING INPUT IMAGE 1. Input 1 is the walk-guide image to EDIT, its pixels and pose layout are the locked underdrawing. Input 2 out/o2-idle.png is the EXACT DESIGN reference, not a pose reference. Input 3 style-ref-r26.png is STYLE ONLY: crisp hand-placed large flat pixel clusters and readable costume richness, not its outfits, heads, accessories, palette or poses.

Dress all four guide mannequins in exactly the o2 frock-coat outfit visible in input 2: knee-length open red frock coat, same broad red lapels, red pocket flaps, large turned-back white cuffs, blue buttoned waistcoat with three gold buttons and pointed lower panels, white cravat, wide cyan leather belt with rectangular gold buckle, blue trousers, cyan mid-calf heeled boots with wide turned tops, green trim only along the bottom hem and back vent as in the design. Preserve rear waist detail with two gold buttons, central back seam and split tails. Keep same garment construction, details, trim width, colour assignment and anatomical sides in every frame. No added cape, sash, satchel strap, pouch, gloves, or props: these are absent from this exact o2 design.

The four source frames LEFT TO RIGHT are 1 contact, 2 passing, 3 opposite contact, 4 opposite passing. CRITICAL: retain exact guide body silhouette, head/neck pixels, body positions and sizes, limb poses, bare hands and foot positions. Do not copy the idle standing pose. All heads and necks stay bald, blank and untouched with guide skin colours. Clothing can extend outside body, only loose cloth changes its silhouette. A lifted foot MUST remain joined to its leg by a continuous shin and foreshortened boot: never a detached floating foot. Darken far arm and far leg by one full palette tone relative to near limbs, following guide depth cues.

SECONDARY MOTION IS THE POINT. Animate the loose coat panels and green hem outlines, not just internal shading. Show unmistakable frame-to-frame displacement of tips and folds by at least 2-3 art pixels (16-24 image pixels) relative to the waist. Each of four frames must have a visibly distinct lower coat contour. Upper coat follows body; lower panels flex and lag with momentum. Do not reuse a static skirt outline.

Pixel art on exact 8x8 image-pixel blocks, hard stair-step edges, flat clean substantial clusters, no blur, gradients, texture, noise, dithering, speckle or single stray pixels. Upper-left light, dark outline. Keep 1536x1024 canvas, original four-frame spacing and solid #FF00FF background. No text, labels, dividers, floor, floor shadow, hair, face, hat, props.
Use ONLY these coded colours, dark to light: red main #6a1414 #a82424 #d84040 #f08080; blue secondary #14246a #2440a8 #4068d8 #88a8f0; green accent #145a1c #249838 #40c858 #90e8a0; cyan leather #0c4a52 #168a96 #30bcc8 #88e0e8; yellow metal #6a5a0c #b09818 #e0c830 #f8ec90; white cloth #8a8a94 #b8b8c0 #dcdce0 #f8f8f8; skin only original guide colours; outline and darkest creases #24161f; background #FF00FF. Do not borrow the natural colours or head details of the style reference.

BACK VIEW, all four characters facing away exactly as in the guide. Follow the BACK outfit in input 2: red collar and fitted upper coat, central back seam, waist tab with TWO GOLD BUTTONS, split red tails with GREEN LOWER HEM and GREEN vent edges; white turned-back cuffs, cyan boots, blue trousers. Never show front cravat/waistcoat/buckle through the back.
Lower coat tails and green hem sway LEFT in frame 1, toward CENTRE in frame 2, RIGHT in frame 3, toward CENTRE in frame 4. Tips shift at least 3 art pixels (24 image pixels) relative to stationary waist; distinct green hem silhouette in all four frames. Frame 1: sweep lower skirt left, left tail extends 3 art pixels sideways, lift hem over forward knee and drop trailing panel. Frame 2: tails drop centrally, narrowing vent, slight lag left of centre. Frame 3: sweep lower skirt right, right tail extends 3 art pixels sideways, opposite knee lift and dropped trailing panel. Frame 4: settle centrally with slight right-of-centre overshoot and distinct fold/hem tips from frame 2. Motion stays below attached waist, garment stays same knee length. Do not copy one static lower skirt to four poses. No cape, sash or pouch, absent from idle design.
Critical guide preservation: do not redraw or restyle head and neck; retain their exact guide pixels. Do not level the feet into a standing pose: match every lifted heel, short/foreshortened shin, foot position, arm swing and bare-hand position exactly from image 1. Lifted boot joined continuously to trouser shin. Far arm and leg at least one full palette step darker; retain near/far alternation in guide. Keep large clean flat colour clusters, strictly coded palette, no texture/speckles.

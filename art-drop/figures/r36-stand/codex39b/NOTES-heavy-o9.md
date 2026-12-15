# heavy-o9

## stand

- Exactly one built-in image-tool edit attempt was made. Saved its raw PNG unchanged as `heavy-o9-stand.png`; no resizing, palette snapping, retouching or cleanup. No walk sheets were made.
- Read in full: `BRIEF10-bodies.md`, `BRIEF8-outfits.md`, `BRIEF.md`, `../r34-outfits/BRIEF.md`, and `../r34-outfits/BRIEF-walk2.md`. Attached the heavy standing guide as the edit target, `codex38o/o9-stand.png` as the design reference, and `../r34-outfits/style-ref-r26.png` as style only. The exact submitted prompt is in `PROMPTS-heavy-o9.md` under `heavy-o9 stand, attempt 1`.

### Visual result

The three views are present in the correct order, with the profile facing right. The shirt, belly, hips and breeches are visibly fuller than in the design reference. The outfit remains recognizable: white smock and rolled cuffs, cyan braces with crossed back straps, yellow fasteners, blue knee breeches, green stockings and red clogs. The white cloth remains on viewer-right in the back view and behind the near arm in profile. Hands are bare; no props, hair, hats, added facial features, ground or floor shadow are visible. Figures appear complete within their cells.

### Weaknesses / failed constraints

- Heads were repainted rather than left untouched. Their broad placement and silhouette resemble the guide, but shading, outlines and individual pixel values changed. Foreground comparisons in the head rectangles found changes in 17,022/17,024 front pixels, 18,287/18,304 side pixels, and 17,022/17,024 back pixels. These rectangles exclude the neck and do not establish neck preservation.
- The collars sit close, but rise immediately under the heads and obscure/reinterpret the neck region. The whole-neck-untouched requirement is not met reliably.
- Pose anchors are approximate. Front and back hands appear lower and farther outward than the guide, and the profile hand is lower. The side clog extends left of the original near-foot position. Footwear legitimately adds volume, but exact foot and hand registration cannot be claimed.
- The clothing follows the principal design, but folds, rear pocket shapes, cloth shape, brace widths and fastener spacing were redrawn. The pocket cloth appears broader and the cuffs bulkier; this is not an exact reproduction of every reference detail.
- The image is visually blocky but is not strict 8x8 art. None of the 24,576 canvas-aligned 8x8 blocks is completely uniform in RGB values. Edges and fills contain fine variation and softened transitions.
- Exact coded colours and flat magenta failed. The PNG has 88,206 unique RGB colours. Only 17 pixels are exactly #FF00FF; the most common background colour is #FB03FA. 1,572,817 of 1,572,864 pixels fall outside the specified palette plus all original guide colours. Broad colour families read correctly, but this is not palette-compliant recolourable art.
- Fills show subtle texture and tonal noise instead of completely flat, clean clusters. The near-black outline also varies rather than remaining exactly #24161f.

This is the requested raw single attempt, with material constraint failures documented; it is not a fully compliant production sheet. No retry was made because the user explicitly limited this run to one image-tool attempt.

### File verification

- Dimensions: 1536x1024.
- Destination is byte-for-byte identical to the tool's generated PNG.
- SHA-256: `c31d03afd4a2500aff8da5f28dd86eff1a4c8d41a36a47040612519eee0cdc30`.

## walk side

- Exactly one built-in image-tool edit attempt was made for this run, Step 2 side sheet only. Saved the raw PNG unchanged as `heavy-o9-walk2-side.png`; no resizing, palette snapping, retouching or cleanup, and no retry.
- Read all five requested briefs in full. Attached `bodytypes/body-guide-heavy-walk-side.png` as the edit target, `out/heavy-o9-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. The exact submitted prompt is appended to `PROMPTS-heavy-o9.md` under `heavy-o9 walk side, attempt 1`.

### Visual result

All four right-facing walk frames are present. The principal outfit pieces and broad colour families remain recognizable: white smock and rolled cuffs, cyan braces, yellow fasteners, blue knee breeches, green stockings and red clogs. The white rear pocket cloth stays behind the near arm on the visible rear side. Contact frames show backward-flying cloth; passing frames show hanging cloth. The feet appear connected to their stockings and legs, including the lifted feet. Far legs read darker. Hands are bare; no props, hair, hats, added facial features, ground or floor shadow are visible. Figures appear complete inside their cells.

### Weaknesses / failed constraints

- Secondary motion is clear between contact and passing frames, but passing frames 2 and 4 have almost identical smock and pocket-cloth contours. A distinct 2-3-art-pixel movement between those two frames is not evident; the requested four-frame variation is not fully met. Contact frames 1 and 3 have some differing folds and cloth contours, but consistent 2-3-art-pixel differences across all four frames cannot be claimed.
- The contact frames invent pronounced triangular rear smock flaps above the waistband. These read more like short shirt tails than the standing reference's tucked, rounded smock. The pocket cloth also changes apparent width and length as it swings. Exact garment construction and design consistency are therefore imperfect.
- Heads were repainted, not preserved. In the guide-foreground pixels within y=280..423 of each cell, changed pixel counts are 18,511/18,560, 18,307/18,368, 18,435/18,496 and 18,288/18,368 respectively. These measurements exclude the lower neck and do not establish neck preservation. The collars visually rise directly beneath the heads and obscure/reinterpret the neck region, so the whole-neck-untouched requirement is not met reliably.
- Body and pose registration is approximate. Hand contours/positions and clog shapes differ from the guide; the forward hand in frame 1 and lowered hand in frame 3 appear lower. The full belly remains readable, but the clothing reshapes torso and hip contours. Exact pinned body, hand and foot preservation cannot be claimed.
- Far legs are visibly darker, but the far-arm treatment is less consistently distinct. A full coded-tone reduction for every far limb is not verified, especially where sleeves overlap.
- The image is visually blocky but fails a strict canvas-aligned 8x8 grid: zero of 24,576 blocks is completely uniform in RGB values. Fills and edges have fine tonal variation and softened transitions instead of entirely flat, hard-edged clusters.
- Exact coded palette and magenta fail. There are 103,509 unique RGB colours; only 23 pixels are exactly #FF00FF. The most common colour is #FB03FA (339,399 pixels). Even allowing every original guide colour in addition to the coded palette, 1,572,579 of 1,572,864 pixels fall outside that permissive set. Broad colour families read correctly, but this is not palette-compliant recolourable art; outline colour also varies instead of staying exactly #24161f.

This is the requested raw single attempt with material failures documented, not a fully compliant production sheet. No second image-tool attempt was made.

### File verification

- Dimensions: 1536x1024.
- Destination is byte-for-byte identical to the tool's generated PNG.
- SHA-256: `edc8317b1ffb378d17182de4659cc03cf2dbcc3b06f4e7f0901c09154b38d606`.

## walk front

- Exactly one built-in image-tool edit attempt was made in this run, Step 2 walk front only. Saved the raw PNG unchanged as `heavy-o9-walk2-front.png`; no resizing, palette snapping, retouching, cleanup or retry.
- Read all five requested briefs in full. Attached `bodytypes/body-guide-heavy-walk-front.png` as the edit target, `out/heavy-o9-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. The exact submitted prompt is appended to `PROMPTS-heavy-o9.md` under `heavy-o9 walk front, attempt 1`.

### Visual result

All four front-facing walk frames are present in contact/passing/opposite-contact/opposite-passing order. The main outfit pieces remain recognizable: white smock and rolled cuffs, cyan braces with yellow fasteners, blue knee breeches, green stockings and red clogs. A white pocket-cloth tip appears at viewer-left in frame 2, consistent with the wearer's right rear hip. Feet appear connected to their stockings and legs, including both raised feet. Far legs read darker. Hands are bare and empty; no hair, hats, added facial features, props, ground or floor shadow are visible. All figures appear complete within their cells.

### Weaknesses / failed constraints

- Smock fold patterns change, particularly in frame 3, but its outer belly/hem contour stays broadly similar across the sheet. Clear left/centre/right/centre cloth sway and at least 2-3 art pixels of distinct loose-cloth displacement in every frame are not established. Frames 2 and 4 are particularly similar. The pocket cloth is visible only as a small tip in frame 2, so a four-frame swing cannot be assessed. This does not convincingly meet the required secondary motion.
- Heads were repainted rather than left untouched. Comparing guide-foreground pixels within y=280..423 in each cell found changes in 17,599/17,600, 17,280/17,280, 17,600/17,600 and 17,280/17,280 pixels respectively. These regions exclude the lower neck. The collars rise immediately below the heads and reinterpret/cover the neck area; whole-neck preservation cannot be claimed.
- Pose registration is approximate. Hand shapes, arm contours and footwear contours differ from the guide; some hands appear narrower or repositioned. The heavy body remains recognizable, but the clothes alter torso/hip contours and the lower-leg proportions read differently. Exact pinned body, hands and feet are not achieved reliably.
- The principal costume survives, but brace widths/spacing, fastener positions, cuff contours, breeches folds and clog shapes are redrawn. The front-facing clogs look squarer and less like the broad low clogs of the stand reference. Exact design-detail consistency is imperfect.
- Far-leg shading is visibly darker, but far sleeves/arms are not consistently separated by one full tone. Exact coded-tone compliance is not met.
- The sheet is visually blocky but fails the strict canvas-aligned 8x8 grid: zero of 24,576 blocks is completely uniform in RGB values. Fills and edges contain fine tonal variation and softened transitions instead of entirely flat hard-edged clusters.
- Exact palette and flat magenta fail. The PNG has 110,522 unique RGB colours; only 10 pixels are exactly #FF00FF. Its most common colour is #FB03FA (307,651 pixels). Even allowing all original guide colours plus the specified palette, 1,572,846 of 1,572,864 pixels fall outside that permissive set. Broad colour families read correctly, but this is not palette-compliant recolourable art. Outlines vary rather than staying exactly #24161f; subtle fill texture/noise remains.

This is the requested raw single attempt with material failures documented, not a fully compliant production sheet. No second image-tool attempt was made.

### File verification

- Dimensions: 1536x1024.
- Destination is byte-for-byte identical to the tool's generated PNG.
- SHA-256: `4fd9c2ca6b025f421b93fb4f8763c63203dc9f70c1b24eadb1e7e418fb3dec8d`.

## walk back

- Exactly one built-in image-tool edit attempt was made for this run, Step 2 walk back only. Saved the raw result unchanged as `heavy-o9-walk2-back.png`; no resizing, palette snapping, retouching, cleanup or retry.
- Read all five requested briefs in full. Attached `bodytypes/body-guide-heavy-walk-back.png` as the edit target, `out/heavy-o9-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. The exact submitted prompt is appended to `PROMPTS-heavy-o9.md` under `heavy-o9 walk back, attempt 1`.

### Visual result

All four back-view walk frames are present. The principal design remains recognizable: white smock and rolled cuffs, crossed cyan braces, yellow fasteners, blue knee breeches with rear pockets, green stockings and red clogs. The white cloth remains attached to the viewer-right rear pocket. Its free end visibly changes shape and swings left in frame 2 and right in frame 4; frames 1 and 3 have different hanging contours. Hands are bare, heads bald, and there are no visible props, hair, hats, added facial features, ground or floor shadow. Figures appear complete inside their cells. The clogs appear connected to their stockings; no detached feet are visible.

### Weaknesses / failed constraints

- The pocket cloth has clear secondary motion, but smock motion is weaker: its hem stays close to the same waistband height and the requested left-centre-right-centre sway is not strongly readable. A 2-3-art-pixel displacement of every loose-cloth element across all four frames is not established. The pocket cloth also changes apparent length/width, rather than maintaining an entirely consistent strip while swinging.
- Guide registration fails visibly at the feet. Frame 3 gives the viewer-left clog a large raised sole while the viewer-right clog sits lower, unlike the guide's relative foot heights. Breeches and stockings alter leg lengths and knee placement. Hands and exposed forearms are redrawn, with some contours extending farther outward. Exact pinned feet, hands and underlying body silhouette cannot be claimed.
- Heads were repainted rather than left untouched. In guide-foreground pixels within y=280..423 of each cell, changed counts are 18,222/18,240, 17,399/17,408, 18,209/18,240 and 17,390/17,408 respectively. These measurements exclude the lower neck. Collars rise directly under the heads and obscure/reinterpret the neck region; preservation of the whole neck is not met reliably.
- The heavy build and main construction are retained, but rear pockets, brace widths, folds and fastener spacing are reinterpreted. The smock has a prominent diagonal fold across the lower back and differs from the standing reference. This is not an exact reproduction of every detail.
- Far-limb darkness is inconsistent. Some limb shading separates the gait, but a full darker palette tone on each far arm and far leg is not reliably readable, particularly in the stockings and white sleeves.
- Strict 8x8 grid and flat clusters fail: zero of 24,576 canvas-aligned 8x8 blocks is completely uniform in RGB values. Fills and edges contain fine tonal variation and softened transitions.
- Exact palette and flat magenta fail. The PNG has 115,605 unique RGB colours; only 7 pixels are exactly #FF00FF. The most common colour is #FB03FA (176,300 pixels). Even allowing all original guide colours plus the coded palette, 1,572,724 of 1,572,864 pixels fall outside that permissive set. Broad colour families read correctly, but the result is not palette-compliant recolourable art; outline colour also varies instead of remaining exactly #24161f.

This is the requested raw single attempt with material failures documented, not a fully compliant production sheet. No second image-tool attempt was made.

### File verification

- Dimensions: 1536x1024.
- Destination is byte-for-byte identical to the tool's generated PNG.
- SHA-256: `8cfc5dd62428e2163fd53145ecc7a7fbb46af775126d98bc53534c7198ce9656`.


## Accepted by the round runner (Claude)

All four sheets attempt 1. Checked by eye against the guides and design reference and measured (check.py: sole row within 2 art px of the guide in every figure, no figure leaving the guide body uncovered beyond the clothing baseline). Independent QC pass: qc/.


## Round runner after the independent QC pass (qc/bodies-batch2.md)

All attempt 1 (accept with fixes): stand hands 2 art px low; back walk forward boot planted in frames 3-4 (raise 2-5 art px); side frame 2 clog 2 art px low; 1-px speck at (642,682) in the side walk.

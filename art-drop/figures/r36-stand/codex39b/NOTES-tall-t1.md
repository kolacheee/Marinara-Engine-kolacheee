# tall-t1

## stand

Made exactly one built-in image-tool edit attempt, using `bodytypes/body-guide-tall-stand.png` as the edit target and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Only this standing sheet was attempted.

Saved the raw result unchanged as `tall-t1-stand.png`. SHA-256 comparison confirmed that the saved file is byte-identical to the tool output. No resizing, palette snapping, cleanup, compositing or other image modification was performed. Canvas size is 1536 × 1024, matching the guide. The exact submitted prompt is in `PROMPTS-tall-t1.md` under `tall-t1 stand, attempt 1`.

### Visible strengths

- Front, right-facing side and back views remain in broadly the guide's positions, with ample surrounding space and no visible cell-edge cropping.
- The tall silhouette reads through a long red coat, asymmetrical overlapping front, green wrapped sash, fitted blue trousers and cyan boots with yellow buckles. The back has a clearly visible central hem split, with no added tail.
- The garment reads as the same outfit across the three views. Heads are bald and featureless, hands are bare, arms hang down, and there are no props or ground shadows.

### Weaknesses / failed constraints

- This is not a strict production-compliant result. The heads were redrawn instead of preserved; their outlines and shading differ. The high collar covers portions of the original neck, especially in the side and back views, violating the whole-neck preservation requirement.
- Hands, sleeve ends and boot silhouettes differ from the guide. The side hand in particular has a simplified contour and does not preserve the original hand extent. Exact pose/size/position preservation is therefore not achieved, despite the broadly aligned placement.
- Pixel colours are not restricted to the specified palette. The raw RGB image contains 82,790 distinct colours. The most common background colour is #FB03FA; only 13 of 1,572,864 image pixels are exactly #FF00FF. The background looks magenta but is neither exact nor flat.
- The 8×8 block-grid requirement is not met: none of the 24,576 grid-aligned 8×8 blocks is entirely one RGB colour. Edges and shading include smaller irregular detail and tonal variation; the image has a pixel-art appearance but lacks the required exact flat clusters. Exact #24161f outline compliance is not established.
- The coat includes sizeable bright red areas rather than staying predominantly dark. It also introduces prominent coat-front buckles and long sash ends beyond the minimal stated design. Boot hardware placement cannot be fully verified across views because of occlusion.

Retained this raw first attempt as requested, with no retry. No walk sheets were made.


## walk side

Made exactly one built-in image-tool edit attempt for this sheet. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached bodytypes/body-guide-tall-walk-side.png as the EDIT TARGET, out/tall-t1-stand.png as the DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY. Only the tall-t1 side walk sheet was attempted in this run.

Saved the raw result unchanged as `tall-t1-walk2-side.png`, at 1536 × 1024. The saved file is byte-identical to the tool output, SHA-256 `903f128b574a921367e057986dbe42b7e1118bbf5d1db4550d4105a9eeb54c25`. No resizing, palette snapping, cleanup, compositing or other image modification was performed. The exact submitted prompt is appended to PROMPTS-tall-t1.md under `tall-t1 walk side, attempt 1`.

### Visible strengths

- Four right-facing walk frames carry the recognizable standing design: asymmetrical long red coat, two square yellow front closures, green wrapped sash with hanging ends, blue trousers and cyan boots with yellow buckles. The head remains bald and featureless; hands are bare; there are no props or floor shadows.
- Secondary motion is visibly present: coat tails flare left and lift in contact frames 1 and 3, then settle downward in passing frames 2 and 4. Sash ends also trail left in contact frames and swing forward/down in passing frames. These changes clearly exceed 16–24 image pixels (2–3 intended art pixels). Passing frames are similar but have different sash-end silhouettes.
- Approximate foreground bounds, using a magenta-colour threshold for inspection only, preserve the guide's bottommost occupied rows in all four cells: 879, 871, 863, 887. No visible boot extends below y=887. In the contact frames the forward foot remains higher than the back foot. Lifted boots appear attached to the legs rather than floating.
- Nothing is visibly cropped. Frame 3's trailing coat comes close to the left cell edge, leaving approximately 8 image pixels of clearance; this is a narrow margin.

### Weaknesses / failed constraints

- Strict head and whole-neck preservation failed. The heads were redrawn with altered shading and contours, and the high collar covers original neck area. Comparing original guide foreground pixels above y=400 in each cell, exact RGB matches are only 0/18,304, 1/18,176, 0/18,240 and 1/18,176. Broad head placement is preserved, but pixel-for-pixel identity is not.
- Hands and boot contours are redrawn. Their broad endpoints and the bottommost sole rows align well, but this is not exact silhouette preservation. The matching bottom rows do not establish that every foot pixel, arm contour or joint stayed pinned. The passing-frame boots are bulkier than the guide feet; sleeve and shoulder contours also differ.
- Far-limb darkness is not consistently faithful to the guide. In frame 1 the forward/right leg is the guide's darker far leg, but its trouser and boot surfaces are rendered conspicuously bright; the rear/left leg is darker. One-full-tone far/near separation is therefore not reliable.
- Exact design identity is not fully established. Coat folds and panel shapes are substantially reinterpreted, and the central rear split is difficult to distinguish from overlapping flared panels in side view. Buckles are visible, but their anatomical side consistency cannot be certified from the overlap in these poses.
- Exact palette compliance fails: the raw RGB image contains 109,048 distinct colours. Its most common background colour is #FB03FA (463,945 pixels); only 9 pixels in the entire image are exactly #FF00FF. The magenta background looks approximately flat at viewing size but has pixel-level colour variation. No pixel is exactly the required outline colour #24161f.
- Exact 8×8 block-grid compliance fails: none of the 24,576 aligned 8×8 blocks is entirely one RGB colour. Edges and colour areas contain smaller tonal variations and irregular detail. The sheet has a pixel-art appearance but does not meet the hard, perfectly flat cluster/no-noise requirement.

Retained this raw first attempt as requested. This is not a strict production-compliant sheet. No retry or other sheet was generated in this run.

## walk back

Made exactly one built-in image-tool edit attempt for this sheet. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached bodytypes/body-guide-tall-walk-back.png as the EDIT TARGET, out/tall-t1-stand.png as the DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY. Only the tall-t1 back walk sheet was attempted in this run.

Saved the raw result unchanged as `tall-t1-walk2-back.png`, at 1536 × 1024. Byte comparison confirmed identity with the tool output; SHA-256: `693c937336a77d3bf95e03f133b38a15ee7de6c5407d09c820dabd81062b75ab`. No resizing, palette snapping, cleanup, compositing or other image modification was performed. The exact submitted prompt is appended to PROMPTS-tall-t1.md under `tall-t1 walk back, attempt 1`.

### Visible strengths

- All four figures show the recognizable back of the standing design: long red coat, close collar, central back seam and split hem, green wrapped sash, blue trousers and cyan boots with two straps. Front closures and boot buckles remain hidden from behind. No tail, horns, hair, face, hat, props or floor shadow was added; hands remain bare.
- Secondary motion is clearly visible: frame 1's coat flares left, frame 3's coat flares right, and passing frames 2 and 4 settle near the centre with different folds and hem contours. The contact/passing silhouette changes comfortably exceed 16–24 image pixels (2–3 intended art pixels). The central split remains visible.
- The contact frames retain the higher forward foot and lower back foot instead of placing both on one baseline. Lifted boots appear continuously attached to their legs. Nothing visibly crosses a cell edge or is cropped; the minimum approximate horizontal cell clearance is 55 image pixels.

### Weaknesses / failed constraints

- Head and whole-neck pixel preservation failed. Heads have new contours and shading, and the collar covers original neck pixels. Among guide foreground pixels above y=400 in each cell, exact RGB matches are only 73/19,072, 29/18,816, 146/19,072 and 19/18,816. These counts establish failure of exact preservation, not a precise geometric displacement measurement.
- Exact foot pinning failed in passing frames 2 and 4: their planted soles end at y=887 instead of the guide's y=879, an 8-image-pixel (one art pixel) downward extension. Approximate left/right sole rows are 838/887, 887/847, 887/838 and 847/887; guide rows are 839/887, 879/847, 887/839 and 847/879. Thus contact-frame raised soles also differ by about one image pixel. No visible foot extends below y=887, but that alone does not satisfy each foot's individual pinning requirement. Bounds were measured using a magenta-colour threshold for inspection only; no pixels were changed.
- Hands, sleeves, shoulder edges and boot contours were redrawn. Broad arm placement and the higher/lower hand pattern follow the guide, but exact hand shapes, endpoints and shoulder-line preservation are not established. The collar/shoulder transition differs from the original neck/body boundary. This is not an exact overlay on the guide anatomy.
- Far-limb one-tone separation is unreliable. The far sleeves have some darker shading, but the raised far boots in contact frames remain relatively bright; a consistent full-palette-tone reduction across both far arm and far leg is not achieved.
- The coat motion is much stronger than the sash motion. The wrapped sash silhouette is nearly repeated across frames, and its front-attached hanging ends are occluded; their required one-frame-delayed motion cannot be verified from this back sheet. The long back panels and folds are reinterpreted, so exact design identity is not fully established despite recognizable pieces and colours.
- Exact palette compliance fails: the raw RGB image contains 84,935 distinct colours. The most common colour is #FB08FA (356,657 pixels); no pixels are exactly #FF00FF or the required #24161f outline. The magenta-looking background has pixel-level variation rather than being perfectly flat.
- Exact 8×8 block-grid compliance fails: only 3 of 24,576 aligned 8×8 blocks are entirely one RGB colour. Edges and colour areas contain smaller tonal variations and irregular detail. The sheet has a pixel-art appearance but does not meet the exact hard-edge, flat-cluster and no-noise requirements.

Retained this raw first attempt as requested, with no retry. This is not a strict production-compliant sheet. No other sheet was generated in this run.


## walk front

Made exactly one built-in image-tool edit attempt for this sheet. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached bodytypes/body-guide-tall-walk-front.png as the EDIT TARGET, out/tall-t1-stand.png as the DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY. Only the tall-t1 front walk sheet was attempted in this run.

Saved the raw result unchanged as `tall-t1-walk2-front.png`, 1536 × 1024. Byte comparison confirmed identity with the tool output; SHA-256: `ca3b8e500e6654015632a956847615ed2ef58ac61501ada07a6b82abacccce58`. No resizing, palette snapping, cleanup, compositing or other image modification was performed. The exact submitted prompt is appended to PROMPTS-tall-t1.md under `tall-t1 walk front, attempt 1`.

### Visible strengths

- Four front-facing walk frames carry the recognizable design: long asymmetrical red coat, two yellow chest closures on viewer-right, green wrapped sash tied on viewer-left, blue trousers and cyan boots with yellow buckles. The design is not mirrored when the stride reverses. Heads are bald and featureless, hands bare, with no props or ground shadows.
- Secondary motion is visibly present, exceeding 16–24 image pixels: the coat flares left in frame 1 and right in frame 3, with more centred passing frames. Sash ends swing left in frame 2 and right in frame 4, visibly lagging the coat. Front panels open over the legs. Lifted boots appear connected to their shins.
- No visible cell-edge cropping. Approximate foreground x bounds per cell (global coordinates, magenta threshold used only for inspection) are 58–311, 457–694, 841–1098 and 1225–1462. All remain inside their 384-pixel cells. No visible sole extends below row 887.

### Weaknesses / failed constraints

- Exact head and whole-neck preservation failed. Heads were redrawn and reshaded; collars intrude into original neck pixels. Comparing guide foreground pixels above y=400 in each cell, exact RGB matches are 0/18,816, 0/18,048, 11/18,816 and 3/18,048. Broad head positions remain similar, but pixel identity is not preserved.
- Individual sole rows are not pinned, despite respecting the overall y=887 limit. Approximate output left/right sole rows versus exact guide rows are: frame 1, 863/886 versus 863/871; frame 2, 834/886 versus 831/887; frame 3, 887/863 versus 871/863; frame 4, 887/835 versus 887/831. Output rows use a near-magenta background threshold because the background is not exact. The lower foot in each contact frame extends about 15–16 pixels too low. Lifted passing feet extend about 3–4 pixels too low. Contact feet retain unequal heights, but their exact guide heights and silhouettes are not preserved. Boots are also wider and reshaped.
- Arms, sleeves and hands have been regularized toward the standing reference. Contact-frame hands visibly end lower than the guide, and their shapes and relative positions are altered. Sleeve silhouettes are too similar across the four frames; exact arm and shoulder pinning is not achieved. The collar placement also prevents accepting the requested untouched-neck/shoulder junction.
- Far-limb darkness is not consistently faithful to the guide. Trouser highlights and boot brightness do not reliably follow the guide's one-tone-darker far limbs; sleeves are shaded too similarly from frame to frame. Exact one-full-tone separation is not established.
- The recognizable outfit and principal detail sides are retained, but exact construction identity is not guaranteed. Coat fold and panel shapes are reinterpreted, and the rear tail slit cannot be verified from these front views. The broad bright red areas remain rather than a predominantly dark coat.
- Exact palette compliance fails: the raw RGB image contains 109,900 distinct colours. Its most common colour is #FC02FA (194,846 pixels); only 78 pixels in the entire image are exactly #FF00FF. The visually magenta background has pixel-level variation. Only one pixel is exactly the required outline colour #24161f.
- Exact 8×8 block-grid compliance fails: none of the 24,576 aligned 8×8 blocks is entirely one RGB colour. Edges and colour areas include smaller irregular detail and tonal noise. The sheet has a pixel-art appearance but does not meet the hard, perfectly flat cluster/no-noise requirement.

Retained this raw first attempt as requested. This is not a strict production-compliant sheet. No retry or other sheet was generated in this run.


## Accepted by the round runner (Claude)

All four sheets attempt 1. Checked by eye against the guide and measured (check.py: soles within 2 art px of the guide in every figure).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for tall-t1 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).

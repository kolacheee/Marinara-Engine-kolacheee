# short-o7 notes

## stand

New leg-length guide run: exactly ONE built-in image-tool edit attempt. Saved raw output unchanged as `short-o7-stand.png`; byte-for-byte equality with the generated PNG was verified. No resizing, palette snapping, compositing or cleanup. Canvas is 1536x1024. The exact prompt was appended to `PROMPTS-short-o7.md` under `short-o7 stand, attempt 1` (earlier historical headings remain).

Inputs: `bodytypes/body-guide-short-stand.png` as edit target; `out/old-legs/short-o7-stand.png` as design reference; `../r34-outfits/style-ref-r26.png` as style only. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF.md and both requested r34 briefs in full.

The front / right-facing side / back arrangement and major o7 design are present: red pinafore, front patch pocket, white rolled sleeves and collar, green cropped shawl with one front yellow fastening, and cyan ankle boots. No back pocket/button, hair, hat, props, floor shadow or cell-edge clipping is apparent.

Weaknesses / failed requirements:
- Heads and necks are NOT copied unchanged. In the non-magenta guide head region y=312..455, changed RGB pixels are front 18048/18048, side 17600/17600, back 17663/17664. The heads are recognizably aligned but redrawn and recoloured, not pixel-identical. Exact neck preservation is likewise not credible from the rendered collar/jaw transition.
- Shoulder garments visually start lower than the guide's raised shoulder contours; exact shoulder-line pinning is not achieved. The collar is close, but this does not prove preservation of the entire short neck.
- Arms and bare hands have been redrawn. In profile the visible hand shifts left relative to the guide; side/back hand endpoints appear slightly lower. Exact arm contours and hand endpoint pinning fail visually.
- Boots look near the requested y=887 baseline, but their widths and silhouettes differ from the guide. Back boots appear to use the front/side baseline although the back guide feet end higher. Exact individual foot-row and footprint preservation should not be accepted. Cyan interior extents measured front y=830..878, side y=830..879, back y=830..878; these exclude the dark sole outline and are not an exact sole-row measurement.
- The image contains 66,427 distinct RGB colours, so it fails the exact coded palette and flat-cluster requirement. The most common background colour is #fb04fa (452176 pixels), not #FF00FF. Slight tonal noise and softened/sub-grid boundaries remain despite the chunky pixel-art appearance. Exact 8x8 uniform blocks and exact #24161f outlines are not guaranteed.
- Skirt length reads close to ankle rather than clearly calf length, with only a narrow skin gap above the boots, as in the old design. The profile pocket is largely hidden, so its exact construction is not verifiable there.

This is the requested raw single-attempt deliverable, not a fully compliant/pixel-pinned accepted sheet. No walking sheets were made and no retry was performed.

## walk side

Exactly ONE built-in image-tool edit attempt in this run. Saved raw result unchanged to `short-o7-walk2-side.png`, 1536x1024; byte-for-byte equality with the generated source PNG verified. No resizing, palette snapping, compositing or cleanup, and no retry. Exact submitted prompt appended to `PROMPTS-short-o7.md` under `short-o7 walk side, attempt 1`.

Inputs: `bodytypes/body-guide-short-walk-side.png` as edit target, `out/short-o7-stand.png` as DESIGN reference, and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF.md and both requested r34 briefs in full.

Four right-facing contact/passing/contact/passing frames are present. Red pinafore, white rolled blouse sleeves and close frilled collar, cropped green shawl with yellow front fastening, front pocket and cyan boots are recognizable throughout. Skirt silhouettes visibly change, with broad trailing flares on the contact frames and narrower settling shapes on passing frames. No hair, face, hat, props, floor shadow or apparent cell-edge cropping. Lifted boots appear connected to their legs.

Weaknesses / failed or uncertain requirements:
- Head and whole neck were redrawn rather than copied unchanged. Comparing non-magenta guide pixels in y=304..455, changed RGB counts by frame are 17919/17920, 17535/17536, 17984/17984, 17536/17536. The neck/collar transition also changes; exact untouched-neck compliance fails.
- Arms and hands are redrawn, with altered widths/contours; frame 3's lowered hand extends left of the original guide. Exact hand endpoint and arm pinning is not achieved even though the overall swing is recognizable. Shoulder and collar contours also differ from the guide; a close neckline does not prove exact shoulder alignment.
- Boots grow around the guide feet and alter their silhouettes. Approximate darkest sole bottoms by frame are y=887,871,870,887 (threshold-based inspection, not proof of exact footprint preservation). Frame 3 differs from its guide bottom near y=871. Different foot heights remain visible rather than being flattened onto one baseline, but individual foot pixels are not preserved.
- Far limbs are not consistently a full tone darker: the forward far boot in frame 1 reads too similarly to the near boot, and the far sleeve/arm separation is weak in places.
- Skirt motion is clear, but green shawl motion is modest, particularly frames 2 and 4; the required 2-3 art-pixel difference for every loose element across all four frames is not established. Some folds and pocket outlines change construction/visibility between frames. The skirt lifts substantially in contact frames and is fuller than the standing profile.
- Exact palette and perfectly flat magenta fail: the result contains 81,208 distinct RGB colours. Its most frequent colour is #fb04fa (299,577 pixels), followed by nearby magentas, rather than a single #FF00FF field. Subtle tonal noise and softened/sub-grid boundaries remain. Exact 8x8 blocks and exact #24161f outline colour are not maintained consistently.

This is the requested raw single-attempt sheet, with known compliance failures, not an accepted pixel-pinned final asset. No other walk direction was generated in this run.


## walk front

New leg-length guide run: exactly ONE built-in image-tool edit attempt. Saved raw result unchanged as `short-o7-walk2-front.png`, 1536x1024. Byte-for-byte equality with the generated PNG was verified. No resizing, palette snapping, compositing or cleanup; no retry. Exact prompt appended to `PROMPTS-short-o7.md` under `short-o7 walk front, attempt 1` (historical headings retained).

Inputs: `bodytypes/body-guide-short-walk-front.png` as edit target, `out/short-o7-stand.png` as DESIGN reference, `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF.md and both requested r34 briefs in full.

The four front frames retain the main outfit identity: red pinafore with central patch pocket, white rolled blouse cuffs and close collar, cropped green shawl with one central yellow fastening, cyan ankle boots, bare hands. Skirt silhouettes visibly change: leftward flare in frame 1, narrower frame 2, rightward flare in frame 3 and a different hem in frame 4. Broad skirt motion exceeds 2-3 art pixels visually. Lifted boots appear connected to their legs; no obvious floating foot, hair, hat, props, floor shadow or cell-edge clipping.

Weaknesses / failed requirements:
- Head pixels were regenerated rather than copied unchanged. Comparing non-magenta guide pixels in y=312..439, changed pixels are 15808/15808, 15615/15616, 15808/15808 and 15616/15616 in frames 1-4. The whole-neck pixel-preservation requirement is also not met credibly: the collar/jaw transition is redrawn.
- Shoulders and sleeves are redrawn, with garment shoulders visually below the guide's highest shoulder line. Bare arm/hand outlines and endpoints differ; exact arm and hand pinning is not achieved, despite roughly matching positions.
- Boot shapes and individual sole rows are not exactly pinned. A coarse colour-threshold check finds lowest foreground rows approximately 878, 883, 877 and 882 in frames 1-4, rather than exact guide anchors. This threshold is diagnostic, not pixel-exact segmentation. No visible downward extension past y=887, but the requested exact sole rows/footprints fail. Contact-frame feet remain staggered and passing feet remain raised.
- The green shawl is nearly frozen across all four frames; a 2-3 art-pixel displacement of its loose corners is not demonstrated. Frame 4's skirt still flares left rather than settling clearly centred. Skirt motion is stronger than shawl secondary motion.
- Far arm/leg shading does not consistently read a full palette tone darker. In particular cuffs and boots have similar lightness across near/far limbs; depth ordering is weaker than requested.
- Exact palette and perfectly flat background fail: 94,106 distinct RGB colours; dominant background #fb04fa (372768 pixels), with only 1 exact #FF00FF pixel. Fine tonal variation and softened/sub-grid boundaries remain. Uniform 8x8 blocks and exact #24161f outlines are not achieved.
- The reference's major pieces are retained, but regenerated pocket, cuff and shawl contours are not identical between frames. The high hem lifts in contact frames are more pronounced than the standing design and may exaggerate the skirt's motion.

This is the requested raw single-attempt deliverable, not a fully compliant/pixel-pinned accepted sheet. Only the walk-front image was made in this run.


## walk back

Exactly ONE built-in image-tool edit attempt in this run. Saved raw result unchanged as `short-o7-walk2-back.png`, 1536x1024. Byte-for-byte equality with the generated source PNG verified. No resizing, palette snapping, compositing, cleanup or retry. Exact submitted prompt appended to `PROMPTS-short-o7.md` under `short-o7 walk back, attempt 1`.

Inputs: `bodytypes/body-guide-short-walk-back.png` as edit target, `out/short-o7-stand.png` as DESIGN reference, `../r34-outfits/style-ref-r26.png` as STYLE ONLY. Read BRIEF12, BRIEF10, BRIEF8, local BRIEF.md and both requested r34 briefs in full.

Four back-facing walk frames show the recognizable red pinafore, white rolled sleeves and close collar, layered green cropped shawl, and cyan boots. No erroneous back pocket or back button is apparent. Skirt silhouettes clearly sway left on frame 1 and right on frame 3, with more centred passing frames. No hair, face, hat, props, floor shadow or apparent cell-edge clipping. Boots appear connected to their legs, though the skirt hides much of the shin connection.

Weaknesses / failed or uncertain requirements:
- Heads and necks are redrawn, not copied unchanged. Comparing non-magenta guide pixels in the head-only region y=304..439, changed/total RGB pixels are 15871/15872, 15916/15936, 15819/15872 and 15926/15936. Collar/neck transitions also differ; whole-neck preservation fails visually.
- Shoulder garments begin below the guide's upper shoulder contours. Arms and hands are redrawn, with changed contours and endpoints. In contact frames the bent hands appear lower than the guide, and the long hands also differ. Exact shoulder, arm and hand pinning is not achieved.
- Foot heights remain staggered, but exact sole-row pinning fails. Approximate dark sole bottoms by frame (screen-left/right) are y=847/875, 875/847, 875/847 and 847/875. These are threshold-based measurements, not exact segmentation; contact-frame lowest soles fall short of the guide's y=887. Boot shapes and widths also differ from the guide.
- Skirt motion is clear and exceeds 2-3 art pixels in contact-frame flares, but shawl silhouettes are nearly repeated. A 2-3 art-pixel change in shawl edges across all four frames is not established. Passing frames remain similar, and some skirt folds change construction. The skirt flare is stronger than the standing design's drape.
- Far arms are darker in contact frames, but far sleeves and boots are not consistently one full palette tone darker. In passing frames the separation is especially weak.
- Exact coded palette, flat magenta and uniform 8x8 blocks fail. The PNG has 96,602 distinct RGB colours; its most frequent colour is #fb06fa (120,477 pixels), not #FF00FF. Visible tonal noise and softened/sub-grid boundaries remain. Exact #24161f outline colour is not consistently preserved.

This is the requested raw single-attempt deliverable with known compliance failures, not an accepted pixel-pinned final asset. Only the walk-back sheet was generated in this run.

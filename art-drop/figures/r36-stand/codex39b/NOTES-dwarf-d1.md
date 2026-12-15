# dwarf-d1

## stand

- Exactly one built-in image-tool edit attempt was made, using `bodytypes/body-guide-dwarf-stand.png` as the edit target and `../r34-outfits/style-ref-r26.png` as style only. No design reference was supplied because d1 is a new design. Only the standing sheet was attempted.
- Saved `dwarf-d1-stand.png` as the raw result, unchanged. SHA-256 comparison confirmed that the saved file is byte-identical to the tool output. No resizing, palette snapping, cleanup, compositing, or retry was performed.
- Canvas remains 1536 × 1024. The three views remain front, right-facing side, and back, with broadly similar placement and stocky proportions. All figures appear complete, with room around their silhouettes. No props, floor, floor shadow, hair, face, or hat are visible. Hands are bare.
- The main design is readable: red quilted mid-thigh tunic, cyan leather apron-belt with large yellow buckle and rivets, short blue trousers, chunky cyan boots with yellow metal toe caps, green shoulder cape with a lowered hood, and yellow arm rings. The views broadly agree, although the back's low hood and cape merge into a cowl-like shape and the side view obscures their construction. Boot hardware and quilting are not perfectly consistent across views.

### Weaknesses

- **Not a strict specification pass.** Heads remain bald and featureless but were repainted rather than preserved pixel-for-pixel. In guide-foreground samples covering the head region (y=424–559), 16,894/16,896 front pixels, 17,152/17,152 side pixels, and 17,024/17,024 back pixels differ. These counts measure colour changes as well as shape changes.
- The high neckline is close, but the collar/cape visibly cover or replace part of the original neck/base-of-neck area. The requirement to leave the whole neck untouched is not met.
- Limb placement is approximate, not exact: the side hand and boot silhouette shift relative to the guide, and the hands are redrawn. Added clothing bulk is expected, but the underlying guide pose cannot be considered pixel-locked.
- The image has fine tonal texture and softened edges inside apparently blocky forms, rather than perfectly flat clean clusters. Every one of the 24,576 aligned 8×8 blocks contains more than one RGB colour; the strict block-grid requirement is not met.
- Exact palette compliance fails: the output contains 93,568 distinct RGB colours. Even allowing every original guide colour in addition to the complete prescribed palette, 1,572,815 of 1,572,864 output pixels fall outside that set. Outlines read as near-black but are not uniformly the required exact #24161f.
- The background looks magenta but is neither exact #FF00FF nor perfectly flat. Its most common colour is #FB03FA. In the empty top 400 rows, none of the 614,400 pixels is exact #FF00FF.

Retained the sole raw attempt as requested, with these limitations recorded rather than corrected.

## walk side

- Exactly one built-in image-tool edit attempt was made for this sheet. Inputs were `bodytypes/body-guide-dwarf-walk-side.png` (edit target), `out/dwarf-d1-stand.png` (design reference), and `../r34-outfits/style-ref-r26.png` (style only). No other sheet was generated in this run.
- Saved `out/dwarf-d1-walk2-side.png` as the raw result, unchanged. SHA-256 comparison confirmed byte identity with the tool output. No cleanup, resizing, palette snapping, compositing, or retry was performed. The exact submitted prompt is appended under `dwarf-d1 walk side, attempt 1` in `PROMPTS-dwarf-d1.md`.
- Canvas remains 1536 × 1024, with four complete right-facing figures and clear cell margins. The red quilted tunic, cyan front apron-belt and boots, yellow hardware and arm rings, blue trousers, and green lowered hood/cape remain recognizable. Apron/buckle are at the front and cape behind. No hair, face, hat, props, floor, or floor shadow is visible; hands are bare. Boots appear connected to their legs.
- Secondary motion is visibly present: contact-frame rear tunic hems and cape edges extend left, while passing-frame cloth settles closer to the body. The contact/passing displacement appears greater than 2–3 art pixels. However, the two passing silhouettes remain quite similar, and this is not a measured confirmation that every pair of frames has the requested displacement. The cape/hood construction and apron folds also vary somewhat rather than behaving as an entirely rigidly consistent design.

### Weaknesses

- **Not a strict specification pass.** Heads stay bald and featureless but are repainted, not copied unchanged. Guide-foreground samples over y=424–559 show changed RGB pixels of 17,342/17,344, 17,216/17,216, 17,280/17,280, and 17,211/17,216 in frames 1–4. These counts include colour changes, not just silhouette changes. Whole-neck preservation also fails: the neckline and cape replace some base-of-neck skin.
- Arms and hands are not precisely pinned. Most visibly, frame 1 places the prominent sleeved arm and hand downward near the belt/apron instead of preserving the guide's forward-reaching arm; the added forward hand does not remedy that anatomical mismatch. Sleeve and hand shapes elsewhere are redrawn. Shoulder/cape coverage is close to the neck but cannot be certified as aligned to the original shoulder pixels.
- Sole pinning is not exact. An approximate foreground threshold gives output bottom rows 884, 871, 871, and 891 versus guide foreground bottoms 887, 871, 871, and 895. These are whole-frame extrema, not separate-foot measurements, and softened edges make output bounds approximate. The supplied guide itself has different bottom rows, including frame 4 at 895; the stated universal y=887 baseline conflicts with those source pixels. The output also extends below 887 in frame 4. Boot shapes and foot silhouettes change, so exact leg/boot length preservation is not established.
- Far limbs are sometimes darker, but the one-full-tone distinction is not consistently clear, particularly in the overlapping passing legs. Fine hardware, toe-cap shapes, quilting, and apron stud visibility vary across frames.
- Flat clusters and the strict grid fail: all 24,576 aligned 8×8 blocks contain multiple RGB colours. Fine tonal texture and softened edges remain despite the broadly blocky appearance.
- Exact palette compliance fails: 108,408 distinct RGB colours; 1,572,846 of 1,572,864 pixels fall outside the specified palette even when every original guide colour is also allowed. Outlines read dark but are not uniformly exact #24161f.
- Background is visually magenta but is neither flat nor exact #FF00FF. Its most common colour is #FB04FA; zero of the 614,400 pixels in the empty top 400 rows are exact #FF00FF.

Retained this sole raw attempt as requested. These shortcomings were documented, not corrected.

## walk front

- Exactly one built-in image-tool edit attempt was made for this sheet. Inputs were `bodytypes/body-guide-dwarf-walk-front.png` (edit target), `out/dwarf-d1-stand.png` (exact design reference), and `../r34-outfits/style-ref-r26.png` (style only). Only the front walk sheet was generated in this run.
- Saved `out/dwarf-d1-walk2-front.png` as the raw result, unchanged. SHA-256 comparison confirmed byte identity with the tool output. No cleanup, resizing, palette snapping, compositing or retry was performed. The exact submitted prompt is appended under `dwarf-d1 walk front, attempt 1` in `PROMPTS-dwarf-d1.md`.
- Canvas remains 1536 × 1024. Four complete front-facing figures fit within their cells with margins. The main design remains recognizable: red diamond-quilted tunic, cyan apron-belt and boots, large central yellow buckle and studs, yellow arm rings and toe caps, blue trousers, and short green shoulder cape. No hair, face, hat, props, floor or floor shadow is visible; hands are bare. Lifted boots appear connected to their legs.
- Loose apron panels and tunic hems visibly change between frames, including a leftward sweep and a rightward sweep. Some apron/hem changes appear to exceed 16–24 image pixels (2–3 art pixels). This is a visual assessment, not a measured confirmation that every requested cloth part meets that displacement in all four frames.

### Weaknesses

- **Not a strict specification pass.** Heads stay bald and featureless but are repainted, not copied unchanged. Guide-foreground samples over y=424–559 show changed RGB pixels of 17,472/17,472, 16,896/16,896, 17,472/17,472 and 16,896/16,896 in frames 1–4. These counts include colour changes as well as silhouette changes. Whole-neck preservation also fails: the neckline/cape replaces part of the neck/base-of-neck region.
- Arms and hands are not precisely pinned. The output repeats a fairly similar hanging-arm arrangement across the frames instead of preserving all guide arm/hand variations; hand shapes and locations change, especially in the contact frames. Shoulders sit close to the neck, but exact alignment with the guide shoulder line is not established.
- Sole pinning is not exact. Approximate foreground thresholding gives output bottom rows 886, 887, 887 and 887, versus exact guide foreground bottoms 879, 887, 879 and 887. Thus frames 1 and 3 extend below their actual guide bottoms, although none extends below the requested maximum y=887. These are whole-frame extrema, not separate-foot measurements. The guide itself does not put every sole on y=887; lifted feet must retain their individual rows. Boots and leg silhouettes are redrawn, so exact leg length and foot-position preservation fails.
- Cape secondary motion is weak: the shoulder cape stays nearly identical across the four frames. Hem/apron motion is stronger, but the specified left/centre/right/centre cycle and one-frame apron lag are not clearly maintained. The apron folds and hem contours vary enough that some change reads as altered construction rather than motion of one consistent heavy garment.
- Far-arm and far-leg shading is not consistently one full coded tone darker; both sleeves often look similarly bright. Stud placement, quilting and boot hardware are broadly similar but not perfectly consistent across frames.
- Strict flat clusters and the block grid fail: all 24,576 aligned 8×8 blocks contain multiple RGB colours. Fine tonal texture and softened edges remain.
- Exact palette compliance fails: 142,232 distinct RGB colours; 1,572,862 of 1,572,864 pixels fall outside the specified palette even when every original guide colour is also allowed. Outlines read dark but are not uniformly exact #24161f.
- The magenta background is neither flat nor exact #FF00FF. Its most common colour is #FB06FA; zero of the 614,400 pixels in the empty top 400 rows are exact #FF00FF.

Retained the sole raw front-walk attempt as requested, with these limitations recorded rather than corrected.

## walk back

- Exactly one built-in image-tool edit attempt was made for this sheet. Inputs were `bodytypes/body-guide-dwarf-walk-back.png` (edit target), `out/dwarf-d1-stand.png` (exact design reference), and `../r34-outfits/style-ref-r26.png` (style only). Only the back walk sheet was generated in this run.
- Saved `out/dwarf-d1-walk2-back.png` as the raw result, unchanged. SHA-256 comparison confirmed byte identity with the tool output. No cleanup, resizing, palette snapping, compositing or retry was performed. The exact submitted prompt is appended under `dwarf-d1 walk back, attempt 1` in `PROMPTS-dwarf-d1.md`.
- Canvas remains 1536 × 1024. Four complete back-facing figures fit within their cells with margins. The red quilted tunic, green lowered hood/cape, cyan belt with two yellow rear rivets, yellow arm rings, blue trousers and cyan boots remain recognizable. The front apron and buckle have not been mistakenly moved to the back. No hair, face, hat, props, floor or floor shadow is visible; hands are bare and boots appear connected to their legs.
- Tunic hems visibly change between contact and passing frames, and the cape's low point shifts toward screen right in frame 3. Some cloth changes appear to exceed 16–24 image pixels (2–3 art pixels). This is a visual assessment, not measured confirmation that every cloth part or every pair of frames achieves the requested displacement.

### Weaknesses

- **Not a strict specification pass.** Heads stay bald and featureless but are repainted, not copied unchanged. Guide-foreground samples over y=416–551 show changed RGB pixels of 16,255/16,256, 15,872/15,872, 16,256/16,256 and 15,871/15,872 in frames 1–4. These counts include colour changes as well as silhouette changes. Whole-neck preservation also fails: the close neckline replaces part of the neck/base-of-neck region.
- Arms and hands are not precisely pinned. The output repeats a relatively similar low hanging-arm arrangement instead of retaining the guide's alternating bent arms: notably frame 1's screen-right hand and frame 3's screen-left hand are lowered. Hands and sleeves are redrawn. The shoulders sit close to the neck, but exact alignment with the original shoulder pixels is not established.
- Foot placement and leg silhouette are not exact. The lifted boots in the contact frames are lowered/reshaped relative to the guide. Approximate foreground thresholding gives whole-frame bottom rows 887, 880, 887 and 881 versus guide bottom rows 887, 879, 887 and 879. Thus frames 2 and 4 extend slightly below their actual guide bottoms, though no frame extends below the requested maximum y=887. These are whole-frame extrema, not separate-foot measurements; matching the lowest row in frames 1 and 3 does not establish that both feet are pinned. The guide itself has raised soles above y=887, so a universal sole row conflicts with preserving each original foot.
- The specified left/centre/right/centre cloth cycle is only partly convincing. Frame 1's cape remains quite centred; frames 2 and 4 have very similar cape and hem silhouettes. The requested minimum motion across all four frames is not established, and the hood/cape folds and quilting vary somewhat in construction rather than solely moving as one consistent garment.
- Far arm and far leg are not consistently a full coded tone darker; both sleeves often look similarly bright. Boot hardware, quilting and small details are broadly similar but not perfectly consistent across frames.
- Strict flat clusters and the block grid fail: all 24,576 aligned 8×8 blocks contain multiple RGB colours. Fine tonal texture and softened edges remain.
- Exact palette compliance fails: 118,232 distinct RGB colours; 1,572,811 of 1,572,864 pixels fall outside the specified palette even when every original guide colour is also allowed. Outlines read dark but are not uniformly exact #24161f.
- The magenta background is neither flat nor exact #FF00FF. Its most common colour in the empty top 400 rows is #FB0EFA; zero of those 614,400 pixels is exact #FF00FF.

Retained the sole raw back-walk attempt as requested, with these limitations recorded rather than corrected.


## Accepted by the round runner (Claude)

All four sheets attempt 1, checked by eye against the guide and measured (check.py: soles within 2 art px of the guide in every figure, no figure leaving the guide body uncovered beyond the clothing baseline).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for dwarf-d1 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).

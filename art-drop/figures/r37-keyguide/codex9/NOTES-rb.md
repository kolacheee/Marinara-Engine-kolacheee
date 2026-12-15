# rb — Attempt 2 review

**Result: fails the strict sheet rules.** The backward orientation and compact front/back projection are substantially closer to the requested design, but the image tool re-rendered the base raster. This is not a compliant, pixel-preserving ornament layer.

Exactly one built-in image-tool call was made in this run. The raw output is saved as `out/rb.png`, with no resizing, palette snapping, compositing, or cleanup. It is byte-for-byte identical to the tool output (1,226,576 bytes). No retry was made. Attempt 1's prompt is retained; the exact new prompt is appended under `Attempt 2` in `out/PROMPTS-rb.md`. Only rb was worked on.

Inputs, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only). BRIEF9, BRIEF6-hair, and BRIEF8 were read in full. BRIEF9's ornament rules supersede hair-specific coverage and grey-palette requirements. The user's single-attempt, output-path, projection, and column requirements supersede the general retry/output instructions.

## Measurement method

Coordinates are inclusive image pixels, origin at top left. The result is 1536 × 1024, matching the guide. RGB values and exact pixel differences were measured directly from the raw PNG; no analysis changed it. Horn bounds are approximate colour-mask measurements: blue-dominant pixels (B > R + 20 and B > G + 5), plus dark pixels (R < 85, G < 85, B < 125), retaining connected components larger than 100 pixels. Rendering noise makes these bounds approximate rather than an exact layer extraction. Detailed measurements are in `qc/rb-attempt2-metrics.json`.

## BRIEF9 design, orientation, and placement

| Check | Observation | Result |
|---|---|---|
| rb only, blue smooth swept horns | Two compact blue pieces in front and back; one long visible near horn in side. No ram curl, antler branches, other hair, new face features, body, clothes, or additional ornament. | Visually passes design scope. |
| Front foreshortening | Left piece approximately x192–237, y466–531; right x338–382, y466–531. They are short temple projections, not long lateral wings. | Projection broadly passes. |
| Side points straight backward | Near horn approximately x581–786, y452–551; it runs left, away from the right-facing profile, past the rear skull at approximately x678. Far horn is not separately prominent. | Broadly passes. |
| Side left limit x560 | Approximate leftmost horn pixel x581, 21 pixels inside the limit. | Passes. |
| Back foreshortening | Left piece approximately x1152–1197, y465–531; right x1297–1342, y466–531. Short projections, with the central skull uncovered. | Broadly passes. |
| At most 4 blocks beyond the head outline | At y470, front guide outline is x258–317, horn span x199–371: 59 pixels left and 54 right, exceeding 40 by 19 and 14. Back guide outline is x1218–1277, horn span x1159–1336: 59 pixels each side, exceeding 40 by 19. At y482, extensions are smaller (front 35/34; back 36/34). | Fails the strict row-by-row outline limit near the crown. |
| Rise slightly above the skull in front/back | Guide crown starts y462; front horns start about y466, back about y465. They do not actually rise above the crown. | Weakness. |
| Complete temple roots above brow bars | Front/back roots join the lateral skull and end around y531. Side root extends down to y551, below brow-bar top y532, although left of the eye column. | Side root is too low for a strict above-brow root interpretation. |
| Side layer lies on the head | Horn overlaps original skull pixels at (778,512), (778,522), (778,532), and (768,542). The root visibly joins the skull with no intervening magenta gap. | Visually passes contact. |
| Separate columns | Front horns x192–382 within 60–515; side x581–786 within 545–1000; back x1152–1342 within 1020–1475. | Passes ornament containment. |
| Nothing below y960 | No detected horn below y551; no extra object below y960. However, all 98,304 pixels at y960–1023 differ from the guide due to background re-rendering. | Content placement passes; background preservation fails. |

Front pieces are approximately symmetric, but not exact: their bounds do not mirror precisely about x288, and the per-pixel colours are asymmetric. Front/back pieces read somewhat like rounded nubs; the side view supplies the long-horn interpretation. Their different silhouettes and the low side root weaken exact three-view consistency.

## BRIEF8 landmarks and forehead clearance

The marks remain visibly olive blocks in the correct general places; no coloured feature-map eyes, brows, or mouth were copied. The approximate horn mask overlaps none of the landmark rectangles. **Visibility passes, but untouched colour/pixel preservation fails.**

| Landmark | Required rectangle | Pixels exactly unchanged |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 1 / 400 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

Only 1 of 4,200 landmark pixels retains its exact original RGB. For example, (253,537) changes from #967800 to RGB(131,98,0); (803,537) changes from #967800 to RGB(145,104,0). These are failures even though the shapes remain recognizable.

There are zero detected horn pixels at y≥521 within front x238–337, and zero at y≥521 within side x789–1000. Thus the specified central forehead exclusion zones appear respected. Side root material below that height sits to the left, around x768–786; this does not excuse the separate above-brow root weakness noted above.

## Dummy, background, palette, and grid failures

- **Base raster changed almost everywhere:** 1,572,861 of 1,572,864 image pixels differ from the guide. Among original dummy pixels outside the approximate horn mask, 92,376 of 92,377 differ. The tool introduced mottled texture and colour shifts into the dummy instead of preserving the guide's existing flat blocks. Original guide colours already include several yellow/olive tones; those pre-existing tones were supposed to remain exactly as supplied.
- **Concrete uncovered dummy failures:** (288,482) changes from RGB(250,220,0) to (249,217,9); (288,502) from (250,220,0) to (247,213,1). Neck centres (288,682), (768,682), and (1248,682), originally RGB(150,120,0), become (160,123,1), (161,124,1), and (166,128,1).
- **Background is not flat #FF00FF:** 1,472,362 of 1,472,364 original background pixels differ (this includes legitimately horn-covered background, but widespread changes also occur far away). At (100,100), #FF00FF becomes RGB(252,3,250). Background texture is visible throughout.
- **Palette fails:** output contains 38,552 unique RGB colours. Among 17,825 approximately detected horn pixels, only one is exactly #2848c0; zero are exactly #183080, #6088f0, #a8c0ff, or outline #24161f. The horns are visually blue, but they are not made from the required recolourable palette.
- **10×10 flat block/grid rule fails:** all 231 guide-aligned 10×10 cells intersecting detected horns contain multiple RGB values. Edge positions such as x581 and y465/466 also depart from the guide's x≡8, y≡2 block boundaries. Shapes have broad pixel-like stair steps, but fine texture and softened edges are not hard uniform art pixels. The outline is visible but is neither exact #24161f nor consistently one 10-pixel block thick.
- **Layout:** canvas dimensions and front/right-facing-side/back order are retained; dummy silhouettes remain approximately registered visually. Exact registration/preservation cannot be claimed after this pervasive re-rendering.

The raw image is retained at the requested path for review, not accepted as meeting the briefs. Its SHA-256 is `43774558972164e636263487d85ab24c6adfc3f74bb10d65072165fb8efd72ff`.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/tusks-horns.md)

Attempt 2 (attempt 1 spread the horns sideways like wings in the front view and the side horn crossed the view boundary). Side view sweeps from the temple back past the head to x582; front/back show short foreshortened stubs. Weakness: side root hooks down to y551 (x768-787 y532-551), below the top of the brow bars.

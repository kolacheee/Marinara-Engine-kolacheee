# hl — Attempt 3

**Result: fails the acceptance rules.** Exactly ONE built-in image-tool edit was made in this run. The raw result is saved as `out/hl.png`, without resizing, palette snapping, compositing, or cleanup. No retry was made, as instructed. The exact prompt is appended under `Attempt 3` in `out/PROMPTS-hl.md`.

Inputs: `head-guide-key4.png` was the edit target, `style-ref-r26.png` the style-only reference, and `out/rejected/hl-attempt2.png` the bowl-shape reference. Both requested briefs were read in full. BRIEF8 and the user's stricter y511 limit controlled the prompt.

## Measurement method

Coordinates below are original 1536×1024 image pixels, zero-based and inclusive. Pillow read the guide and output directly; neither image was modified. RGB equality and landmark rectangle counts are exact. Because the output has textured/soft boundaries and thousands of unintended colours, inferred hair boundaries are approximate; explicit RGB samples are provided as direct evidence. Reported boundary samples use a 5×5 median colour to reduce compression-like edge noise, and are not an exact semantic hair mask.

## Required fringe correction: FAILED

- Front requirement: all hair and outline over x238–337 must end by y511, with the original yellow strip y512–531 exposed. The entire 100×20 strip differs from the guide (2,000/2,000 pixels). At (288,517), the guide is RGB (250,220,0), but the output is grey-purple (85,75,88): definite hair inside the required exposed strip. Sampled lower hair boundaries are approximately y531 at x263, y530 at x303 and x323, and y531 at x333. These exceed the y511 limit by about 19–20 pixels and also violate BRIEF8's no-hair-at-or-below-y521 rule.
- Side requirement: right of x788, hair must end by y511. Definite hair remains at (803,521), RGB (65,59,70), and (843,521), RGB (50,57,64). Sampled lower boundaries are approximately y530 at x793 and x843 and y529 at x813. The side fringe was not raised enough.
- The desired full yellow band separating fringe and brow bars is therefore absent in both views. The attempt largely retained the rejected front fringe height.

## Locked landmark rectangles: FAILED

Every pixel in every prescribed rectangle changed. None of the 4,200 landmark pixels retains the exact required #967800. Some marks remain recognizable visually; recognizable is not unchanged.

| Landmark | Inclusive coordinates | Changed / total |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 300 / 300 |
| Front right brow | x298–327, y532–541 | 300 / 300 |
| Side brow | x798–827, y532–541 | 300 / 300 |
| Front left eye | x248–277, y552–581 | 900 / 900 |
| Front right eye | x298–327, y552–581 | 900 / 900 |
| Side eye | x798–827, y552–581 | 900 / 900 |
| Front mouth | x268–307, y602–611 | 400 / 400 |
| Side mouth | x828–847, y602–611 | 200 / 200 |

Examples, all originally RGB (150,120,0): front brow (253,537) became (149,107,0); front eye (253,557) became (159,112,0); side brow (803,537) became (149,110,0); front mouth (273,607) became (164,117,0); side mouth (833,607) became (144,102,0).

## Uncovered dummy preservation: FAILED

The tool re-rendered and textured the yellow/olive dummy despite the preservation instructions. Clearly exposed neck samples, all originally RGB (150,120,0), became (164,112,0) at (288,687), (166,112,0) at (768,697), and (167,114,1) at (1248,687). These are uncovered neck pixels, so hair coverage cannot excuse the changes. No global pixel-preservation claim is warranted.

## Side profile, shape, and coverage

- The side hair touches/overlaps the forehead visually, without an obvious detached magenta slit. However, the prohibition on projecting forward of the original profile is not fully met: at y502 the original head ends at x847, while the approximate hair edge reaches x854; at y511 it reaches approximately x851 versus the same original x847. Boundary colour noise makes the final edge uncertain by a few pixels, but the original profile is not faithfully preserved.
- The front retains attempt 2's rounded bowl silhouette, small crown tuft, and crown-to-tip highlight bands. Lower ends have some short uneven tips, but the front still reads as a fairly regular cut, and its silhouette is not exactly symmetric about x288. An exact symmetry pass cannot be claimed.
- Side and back ends are more ragged: sampled side tips around x693, x703, and x713 end near y602, y591, and y572 respectively. This is a substantial length variation, not uniformly controlled 1–2-block tips. The side rear is longer than the previous bowl and reads below mid-ear.
- The back now extends down toward y632–642, unlike attempt 2's short cap. This improves skull coverage but changes that view's bowl shape substantially and still leaves yellow/olive notches near the lower edge; for example, (1233,637) remains yellow-family RGB (192,154,0), rather than hair. Complete back-skull coverage is not cleanly achieved.
- Three views remain in front/right-facing-side/back order, approximately in the guide positions. No body, clothes, accessory, or extra hairstyle was added. Hair stays well above y960. Exact dummy geometry preservation fails alongside the pixel changes.

## Canvas, palette, and pixel grid

- Canvas dimensions: **1536×1024, correct**.
- Background: **failed**. There are zero exact #FF00FF pixels. The most common output colour is RGB (252,3,250), occurring 666,307 times; this is a shifted, non-flat magenta background.
- Palette: **failed**. The output contains 37,546 distinct RGB colours. Of 1,572,864 image pixels, 1,572,862 fall outside the union of the guide's eight original colours and the five permitted hair/outline colours. No palette correction was applied.
- Grid/flat blocks: **failed**. Soft edges and texture remain within nominal 10×10 blocks. In a conservative colour-based check, all 484 fully hair-classified guide-grid cells tested contained more than one RGB colour. The drawing looks chunky at sheet scale, but it does not satisfy exact uniform 10×10 blocks or the four-grey-plus-outline palette.

The raw image is retained for review as requested, not accepted as a compliant layer. The main failures remain the unraised fringe and wholesale alteration of protected guide pixels.

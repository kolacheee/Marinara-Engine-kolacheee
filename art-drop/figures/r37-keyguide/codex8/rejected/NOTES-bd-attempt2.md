# bd — Attempt 2

**REJECTED against the brief.** Exactly ONE built-in image-tool call was made in this run. The raw output is retained as `out/bd.png`; no resize, palette snapping, compositing, cleanup, or corrective image edit was performed. A byte-identical rejected copy is retained as `out/rejected/bd-attempt2.png`.

Read BRIEF8.md and BRIEF6-hair.md in full. Target: `head-guide-key4.png`; references: `style-ref-r26.png` (style only) and `beard-map-key4.png` (placement only). The exact submitted prompt is appended under “Attempt 2” in `out/PROMPTS-bd.md`. The latest user instruction overrides the map's lower grey band: bd is moustache only, no chin beard. No other design was edited.

## Measurement method

Coordinates are inclusive, top-left origin, on the raw 1536×1024 output. Source and result were compared directly as RGB pixels without registration, resizing, or colour correction. Exact-colour and changed-pixel counts are literal comparisons. Because the output does not use the requested palette, the reported moustache extents use an approximate hair-colour detector: RGB channel spread less than 55 and green channel less than 230, restricted to the mouth region. This separates neutral/dark moustache pixels from the yellow/olive guide and magenta background; antialiased boundary pixels may fall outside this detector. The detector is diagnostic, not a cleanup operation.

## Critical placement failures

- **Mouth bars covered:** front required x268–307, y602–611: all 400 pixels changed, zero remain exact #967800, and 390/400 are detected as moustache. Side required x828–847, y602–611: all 200 pixels changed, zero remain exact #967800, and 200/200 are detected as moustache. At (273,607), source (150,120,0) became (54,50,62); at (833,607), it became (58,52,63). The protected olive mouth strips are not visible as required.
- **Main moustache too low and too tall:** required central rows y582–601, lowest block y592–601, bottom edge y601. In front central columns x268–307, detected moustache spans y587–614; in side mouth columns x828–847, it also spans y587–614. Both reach 13 pixels below the permitted central bottom. The front prescribed band x248–327, y582–601 has only 962/1600 hair-like pixels. The shape does not fill the intended two-block vertical placement.
- **Gap below the bar again:** the central neutral hair ends around y614, and exposed yellow/olive begins around y615 rather than leaving the actual mouth bar at y602–611. For example, (273,617) is (129,94,0), whereas the source there is yellow (250,220,0). This is not an untouched correctly located mouth opening.
- **Turned-down ends too long:** detected full front moustache bounds x244–331, y587–626; requested short ends x238–257 and x318–337, stopping at y621 at most. Front tips exceed the limit by 5 pixels. Side bounds x794–856, y587–630; its tip exceeds y621 by 9 pixels and sits farther rearward than the prompt's approximate x808–827 corner-end region.
- **Side silhouette violated:** 61 detected moustache pixels lie on coordinates that were magenta outside the original side dummy. Examples include x848–856 at y602. Thus the hair projects in front of the original profile instead of remaining within it.
- **No separate chin beard:** visually there is no distinct chin beard or lower grey map band. However, the central moustache intrudes into y612–614; within the front chin region x268–307, y612–641, 92 pixels are detected as moustache. This still violates the requested clear chin beneath the mouth.

## Landmark preservation

The brow and eye marks remain visually recognizable and are not covered by moustache, but their pixels were repainted. None of these rectangles contains even one exact original #967800 pixel:

| Mark | Required rectangle | Pixels changed |
| --- | --- | ---: |
| Front left brow | x248–277, y532–541 | 300/300 |
| Front right brow | x298–327, y532–541 | 300/300 |
| Side brow | x798–827, y532–541 | 300/300 |
| Front left eye | x248–277, y552–581 | 900/900 |
| Front right eye | x298–327, y552–581 | 900/900 |
| Side eye | x798–827, y552–581 | 900/900 |
| Front mouth | x268–307, y602–611 | 400/400 |
| Side mouth | x828–847, y602–611 | 200/200 |

For example, brow pixel (273,537) changes from (150,120,0) to (159,122,0). This fails “visible and untouched” even where no hair covers a mark.

## Dummy, background, palette and grid

- **Whole-image preservation failed:** 1,572,853 of 1,572,864 image pixels differ from the guide. Only 11 pixels match exactly. Front source-dummy footprint: 32,798/32,800 pixels changed; side: 35,300/35,300; back: 32,394/32,400. The entire back view was required to be untouched.
- **Uncovered head and neck colours shifted:** (288,500), uncovered front forehead, changes from (250,220,0) to (245,208,6); (288,670), neck, from (150,120,0) to (163,122,0); (1248,500), back head, from (250,220,0) to (251,218,13). Visible mottling and colour variation were added to the dummy. The source itself already contains multiple flat yellow colour regions; these comparisons preserve that fact and do not assume the source was a single yellow fill.
- **Flat magenta failed:** 1,472,361/1,472,364 original background pixels changed. Output (100,100) is (252,3,250), and (0,0) is (242,14,239), instead of (255,0,255).
- **Palette failed:** output has 26,944 distinct RGB colours. Across the entire output, exact requested hair colours occur only as follows: #3a3a40: 0 pixels; #6e6e78: 1; #a4a4ae: 0; #d8d8e0: 0; outline #24161f: 1. The visual greys therefore do not satisfy the four-grey palette.
- **10×10 hard-block grid failed:** the block x268–277, y592–601 contains 86 colours; x268–277, y602–611 contains 90; x248–257, y602–611 contains 92. Even untouched intended dummy block x288–297, y492–501 contains 53 colours. Non-grid-aligned moustache starts at y587 and ends at y626/y630, plus variable sub-block edges, prevent an exact 10×10 sprite interpretation.
- **Visual style partially met:** neutral-looking grey moustache lobes, dark edges, and light bands are present, but the result is softened and textured rather than clean flat clusters. Front shape looks broadly paired; exact symmetry is not established by that visual impression and is not claimed.

## What was retained

Canvas dimensions are 1536×1024, with front / right-facing side / back order and broadly similar head locations. No head hair, separate cheek beard, body, shoulders, clothes, props, labels, or extra character was added. These limited successes do not outweigh the mouth-bar, placement, preservation, silhouette, palette, and grid failures. Raw output is saved for review only; it is not compliant or accepted. No second call or repair was made, respecting the one-attempt limit.

Raw PNG SHA-256: `17e22d6cba61c16982aaad73c1634d1299cd2edd1ae015aa3a659240448f26aa`.

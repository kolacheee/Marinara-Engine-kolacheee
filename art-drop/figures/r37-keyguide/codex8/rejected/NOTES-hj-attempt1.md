# hj — Attempt 1 review

Exactly one built-in image-tool edit was made, using `head-guide-key4.png` as the edit target and `style-ref-r26.png` as the attached style-only reference. BRIEF8.md and BRIEF6-hair.md were read in full. Only hj was requested/generated. The user's one-attempt limit overrides the briefs' retry instructions. No retry was made.

`hj.png` is the raw tool output, copied byte-for-byte, with no resizing, palette snapping, cleanup, compositing or other image processing. Dimensions: **1536×1024**, RGB PNG. SHA-256: `f719d090be128c688c76875732f7a63d772b552d719d684564a699a1de4fe33f`. The exact image prompt and reference roles are in `PROMPTS-hj.md` under `Attempt 1`.

**Verdict: does not meet the briefs' strict acceptance rules.** The visual design is recognizable, but landmark/dummy preservation, exact palette, grid fidelity, front-band straightness and symmetry fail. The sole raw attempt is retained at the requested `out/hj.png`, not presented as a compliant production layer.

## Measurement conventions

Coordinates below are original-resolution image pixels, origin top-left; ranges and bounding boxes are inclusive. Exact equality checks compare RGB values directly with key4. For geometry only, approximate hair pixels were classified by `abs(R-G)<45`, `B>R-8`, and all channels `<245`; approximate blue by `B>G+25`, `G>R+5`, and `R<130`. These masks are diagnostic because the output does not use the requested exact palette; their boundaries are approximate and may include edge noise. No diagnostic masks were written into the image.

## Olive landmarks — exact preservation FAIL

All source rectangles below are #967800. Each remains visually recognizable as a dummy landmark, but **not one pixel in any of the eight rectangles retains its source RGB**. There are no newly painted realistic eyes or mouth; nevertheless, merely keeping the approximate shapes is not the required untouched preservation.

| Landmark | Required rectangle | Pixels exactly unchanged | Sample output RGB at coordinate |
| --- | --- | --- | --- |
| Front left brow | x248–277, y532–541 | 0/300 | (253,537): (132,98,1) |
| Front right brow | x298–327, y532–541 | 0/300 | (303,537): (126,92,0) |
| Side brow | x798–827, y532–541 | 0/300 | (803,537): (129,90,1) |
| Front left eye square | x248–277, y552–581 | 0/900 | (253,557): (137,101,2) |
| Front right eye square | x298–327, y552–581 | 0/900 | (303,557): (141,104,2) |
| Side eye square | x798–827, y552–581 | 0/900 | (803,557): (146,104,3) |
| Front mouth bar | x268–307, y602–611 | 0/400 | (273,607): (128,94,0) |
| Side mouth bar | x828–847, y602–611 | 0/200 | (833,607): (118,87,1) |

The face-specific instructions to replace the marks with brows/irises/mouths do not apply to this hair-only sheet; leaving the original olive marks intact was required.

## Forehead clearance and band geometry

- **Front central forehead clearance visually passes:** zero hair/blue-classified pixels in x238–337, y521–611. The central band ends well above the brows: at x288, blue spans y450–479. No brow-covering fringe was drawn. The literal whole-image forbidden-strip check at x238–337, y≥521 finds 795 classified pixels at x238–337, y635–669; these are low side curls near/below the jaw, not hair over the forehead. This distinction matters when interpreting BRIEF8's forehead rule.
- **Front band straightness fails:** blue at x238 spans y465–487, at x288 y450–479, and at x338 y467–487. The band rises toward its centre instead of running horizontally level. Its full approximate blue box is x200–367, y450–519, with horizontal midpoint x283.5 rather than x288. Thus the exact centring requirement also is not met.
- **Side specified x>788 clearance fails literally:** 1,094 hair-classified pixels occur at x858–891, y521–564. Example (858,542) is output RGB (49,28,44), where the source is magenta. This projects beyond the forehead/profile to the right of the allowed cutoff. The eye columns themselves remain uncovered: zero classified hair/blue pixels in x798–827, y521–611.
- **Side contact looks continuous, but is not exact source preservation:** no near-magenta pixels were detected across x678–878 on sampled rows y482,492,502,512,522,532,542,552. The band visually follows the head rather than floating. Its front/crown blue occupies y435–463 at x788, y442–463 at x808, and y457–472 at x828. However, the source skull starts at y462, while the band reaches y435; the added thickness/raised arc makes its flat-on-skull fit less convincing than requested. The lack of a visible gap does not excuse the side-clearance violation or the repainted dummy.

## Shape, coverage and consistency

- Approximate hair-plus-band extents: front x79–481, y323–670; side x544–902, y323–669; back x1039–1455, y323–670. Source head/neck bounds are front x188–387, y462–721; side x678–877, y462–731; back x1148–1347, y462–721. Hair is visibly much wider and taller than the skull and stays far above y960.
- The three views keep the front / right-facing side / back order and show a round mass of tight spiral curls. Ears are covered; no body, shoulders, clothing, ground, text, beard or added skin appears. The many individually outlined spirals can read as stacked curl discs, and their size/detail varies instead of sharing one consistent chunky grid.
- The back skull appears fully covered: zero yellow-like pixels (R>140, G>115, B<80) were detected in x1148–1347, y462–641. No obvious yellow islands above the hairline, disconnected hair masses or shoulder-shaped cut-outs are visible. Neck stubs remain visible below the curls.
- **Front symmetry fails:** the approximate outer box has midpoint x280 rather than x288. Reflecting columns about the guide's x288 boundary (x maps to 575−x), the binary hair/band silhouette differs at 4,865 paired positions in the measured left half x48–287, y300–679. Individual spiral shapes also differ across the centre. This is not an intentionally asymmetric hairstyle.

## Dummy, background, palette and grid — FAIL

- Only **19 of 1,572,864 image pixels** exactly match the guide. The whole sheet has been regenerated/recoloured, not preserved outside a precise hair overlay. Gross head placement looks close, but exact positioning/shape preservation cannot be certified from the recreated edges.
- Exposed neck tests: front x248–327, y672–721 has 0/4,000 unchanged pixels; side x718–807, y682–731 has 0/4,500; back x1208–1287, y672–721 has 0/4,000. Source (288,687) is (150,120,0), output (155,117,6). Forehead (288,517) changes from (250,220,0) to (251,212,14). These visible uncovered areas must have remained unchanged.
- Background is not flat #FF00FF. Only 19 pixels in the complete output are exact #FF00FF. The most common output colour is (252,3,250), occurring 226,820 times; (0,0) is (242,13,240).
- **59,938 unique RGB colours** occur. Comparing against all original guide colours plus the eight permitted added colours, **1,572,844 pixels are outside that allowed set**. Hair example (288,332) is (136,129,146); band example (288,462) is (95,129,234). Neither is in its prescribed palette. The output shows softened edges and colour variation rather than hard flat colour blocks.
- All **2,566 hair-dominated 10×10 guide-grid cells** tested are nonuniform in RGB (a cell was counted when at least 50 of its pixels matched the diagnostic hair/blue mask). Grid boundaries used x=8 modulo 10, y=2 modulo 10. For example, the cell x268–277, y322–331 is nonuniform. The strict hard 10×10 block rule and uniform one-art-pixel outline rule therefore are not satisfied. Visually, several outline steps are also smaller than 10 pixels.

No corrections were applied. These weaknesses are recorded for review while preserving the exact single-attempt output requested.

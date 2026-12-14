# fe — Attempt 1

Exactly one built-in image-tool edit was made, using `head-guide-key4.png` as the edit target and `style-ref-r26.png` as a style-only reference. Read BRIEF8.md, BRIEF6-faces.md and BRIEF7.md in full; BRIEF8 takes precedence. Only fe was requested. No retry was made because the user's one-attempt limit overrides the briefs' retry instructions.

`fe.png` is the untouched raw tool result, copied byte-for-byte. No resizing, palette snapping, cleanup or image editing after generation. RGB PNG, 1536×1024. SHA-256: `1621f47cb9cca67eebfe09ae0bcf90deff4a1ff27e93d7378f7c6e2d410fd090` (matches the tool's source file). The exact submitted prompt is in `PROMPTS-fe.md`, under Attempt 1.

**Assessment: fails strict BRIEF8 acceptance.** The broad subject and sheet layout are recognizable, but landmarks, exact palette, grid, symmetry and chin placement are not fully respected.

## Measurement method

Coordinates below are inclusive, original-resolution image pixels, origin at top left. Exact RGB counts and sampled RGB values are literal. Approximate feature bounds use color thresholds because the output contains many interpolated colors rather than flat palette blocks. Background for silhouette checks is classified as R>200, G<50, B>200. Green is G>1.3R and G>1.3B; brow bounds use near-neutral colors in the brow region; mouth bounds isolate the strong red lip color. These bounds describe visible color regions, not perfectly rectangular, uniformly colored blocks.

## Landmark checks

| Rule | Measured result | Assessment |
|---|---|---|
| Front brows x=248–277 / 298–327, y=532–541, one block thick | Approx. left x=238–276, y=534–542; right x=298–337, y=534–542 | Both too wide (39–40 px rather than 30); shifted down and spill below the allowed rows. |
| Side brow x=798–827, y=532–541 | Approx. x=792–834, y=533–542 | Too wide and shifted left/down. |
| Upper lids fill square top rows y=552–561 | At y=557 dark lid spans are x=238–276, 298–337 and 792–834. Dark regions begin around y=553. | Front lids extend across the outer white columns; side lid is displaced. Exact marked squares are not followed. |
| Front irises x=248–277 / 298–327, y=562–581, 3×2 blocks | Green extents approx. x=247–276, y=561–582 and x=298–328, y=562–582. At y=577 spans are x=247–276 and 298–327. | Roughly the intended size, but edges and row limits drift; no exact #20c040 pixels exist. |
| Side iris x=798–827, y=562–581 | Green extent approx. x=792–825, y=562–582; at y=577 x=792–825 | Shifted left, about 34 px wide instead of 30, and one row too low. |
| Identical 10×10 top-left white glint and central dark pupil in both front irises | Left required glint sample (252,567) is RGB (135,219,134), visibly green; right corresponding (302,567) is (254,240,243), near-white. Left pupil sample (262,567) is (26,21,15); right (312,567) is (35,90,29), dark green. | Glints and pupils are not identical or exact flat blocks. The left top-left white glint is missing. |
| Side pupil x=808–817, y=562–571 | At y=567 visible dark pupil spans x=815–824 | Pupil is too far right relative to the required coordinates. |
| Whites only outside front irises; side white toward nose | At y=577 white spans approx. x=239–246, 329–336 and side x=826–834 | Correct general side placement, but widths are 8–9 px and positions are shifted; not the prescribed 10-pixel columns. No obvious extra inner front sclera column. |
| Front mouth x=268–307, y=602–611 | Strong red lip region x=268–307, y=619–627 | Width and horizontal centering are close, but top is 17 px too low. At (282,607) RGB (170,88,68) belongs to nose shading, not the mouth. |
| Side mouth x=828–847, y=602–611 | Strong red lip region x=806–835, y=619–627 | Top is 17 px too low; shifted substantially left, extending beyond the permitted x=818 left limit even with the one-block allowance. (832,607) is skin RGB (234,169,117). |

## Shape, neck and design checks

- Correct view order: front, right-facing side, back. All three are bald; no hair, beard, stubble, clothing, body, shoulders, props or text. Back has no face. Neutral straight mouth and small under-eye bag marks convey some tiredness, but the large exposed green eyes are less hooded than fe's description.
- Original guide whole-sprite bounds versus output: front `(188,462)–(387,721)` versus approximately `(190,464)–(386,720)`; side `(678,462)–(877,731)` versus `(679,464)–(873,729)`; back `(1148,462)–(1347,721)` versus `(1150,464)–(1345,720)`. Locations are close but not exact: all skull tops are 2 pixels lower, and silhouettes contract unevenly. No non-background output pixels were found outside a 10-pixel Chebyshev expansion of the original whole-sprite mask. This is a coarse size-tolerance check, not proof that each head or neck rule passes independently.
- The front jaw tapers to a narrow chin, but the chin extends too low: at x=288 the face's light skin continues through about y=648; the under-chin shadow transition begins y=649–650. BRIEF8's front jaw boundary is y=642 (head ends y=641), so the chin is roughly 7–8 pixels too low. Side jaw/under-chin transition around x=800, y=649–650 is close to the guide's stepped profile, but its silhouette is not an exact match.
- Neck width at y=700: front output x=248–326 versus guide x=248–327; side x=719–806 versus x=718–807; back x=1209–1287 versus x=1208–1287. Bottoms end at approximately y=720,729,720 instead of y=721,731,721. Stubs were not enlarged, but exact shape and length preservation fails. Bottoms have no deliberate dark horizontal outline; side outlines and under-jaw shading are present. No obvious neck dot/dimple is drawn.
- Front geometry is approximately centered around x=288, but eye/glint differences and asymmetric shading fail exact front symmetry. Sample eye colors above establish the mismatch directly. Ears stay approximately within the original guide extents.
- No obvious blocky hollow-cheek cavities were added. There are darker bands at the face edges and jaw, so the specific cheek-shadow-color rule is not met: #a16353 does not occur anywhere. Calm skull shading is present in broad form, but includes texture and color variation instead of one flat highlight region.

## Palette and pixel-grid failures

- 31,049 distinct RGB colors; 1,572,803 of 1,572,864 image pixels fall outside the exact allowed palette. Of allowed colors, only #ff00ff (2 pixels) and #ffffff (59 pixels) occur. All four exact skin colors, both brow greys, #20c040, #24161f and #a04848 have zero pixels.
- Background is visually magenta but not flat #ff00ff: the most frequent color is RGB (252,3,250), occurring 686,136 times; corner (0,0) is (241,16,241). This fails the unchanged flat-background requirement.
- No exact #967800 olive remains (0 pixels), and the yellow/olive guide marks are visibly painted over. However, the replacement features often miss their intended marks, and generated brow colors are warm neutral greys rather than either allowed grey: (250,535) is RGB (112,111,106). Exact absence of #967800 alone is not proof of complete hue/palette compliance.
- The output looks chunky at sheet scale but has interpolation, textured fills and inconsistent edge widths. Nominal 10×10 grid blocks at top-left coordinates (268,482), (248,532), (248,562), (248,572), (268,602) contain respectively 28, 77, 95, 90 and 66 distinct colors. None is a single flat art pixel. Brow/lid edges also drift off the guide's x=8 mod 10 / y=2 mod 10 grid.

The raw attempt is retained at the requested `out/fe.png` despite these failures. It should not be treated as a fully compliant or production-ready face layer.

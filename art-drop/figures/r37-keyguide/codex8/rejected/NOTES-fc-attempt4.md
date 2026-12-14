# fc — Attempt 4 measurement notes

**Rejected against the brief.** Exactly one built-in image-tool attempt was made in this run. The raw returned PNG is saved byte-for-byte as `out/fc.png`; no resizing, palette snapping, cleanup, or corrective image editing was performed. No previous attempt was attached or copied into the generation. Inputs, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement map). The exact prompt is under “Attempt 4” in `PROMPTS-fc.md` and in `prompt-fc-attempt4.txt`.

## Main failures

- **Mouth still too low.** Required front lip blocks are x268–307, y602–611. All four of these required blocks have **zero lip-family pixels**. The principal front red lip region is x269–307, y615–623, about 13 pixels below the required top edge. The row at y607 is skin over the middle of the mouth bar. Required side lips are x828–847, y602–611; both required blocks also have **zero lip-family pixels**. The side red region is approximately x818–837, y614–624 (main row y615), also about one block too far left. This is a closed smile, so the open-mouth allowance does not excuse the vertical displacement. Front nose shading at x278–297 around y594–603 also intrudes into the required mouth row; sample (283,602) is recorded below.
- **Brows remain about four blocks long.** Grey-family runs at y537 are front left x239–277, front right x299–337, and side x798–836. Required spans are x248–277, x298–327, and x798–827. The left brow extends about 9 pixels outward, the right about 10 pixels outward, and side about 9 pixels toward the nose. Grey brow pixels occupy y533–542, one pixel below the required y532–541. Their colours also differ from the two required greys.
- **Front pupil topology improves, but precise blocks still fail.** Both front eyes visibly have one main dark pupil and green at the top-right iris position. Their green/white rows start around y563 and y573, rather than y562 and y572, and end at y582 rather than y581. Colour drift, edge mixing and row displacement prevent exact compliance.
- **Side eye repeats the dark top-row problem.** The required top-right green block x818–827, y562–571 is predominantly dark/desaturated, not green; its centre (823,567) is #344931. Only one pixel in that block meets the green-family threshold. The main dark pupil plus this darkened adjacent block reads approximately two blocks wide. The whole bottom row is recognizably green but shifted down and not #20c040.
- **Lid extent exceeds the map.** Dark lid colour extends into the outer-white column's x span on y557: front samples (243,557) #4d192b and (333,557) #521d2c; side (833,557) #481525. These extensions are roughly one extra block in each lid; lashes are allowed around the map, but the result does not reproduce the map exactly.

## Shape, character, and rendering checks

- Canvas is correctly 1536×1024, with front / right-facing side / back in the correct order. The heads are fully bald, without hair, beard, stubble, body, shoulders, clothes or props. The image reads as an older woman with a kind smile, cheek folds and crow's feet, though the exact feature placement fails.
- Head positions and scale remain broadly similar; all three foreground bounding boxes begin at y462. Thresholded guide/output bounds (inclusive) are: front guide x188–387 y462–721 vs output x188–388 y462–718; side guide x678–877 y462–731 vs output x678–877 y462–729; back guide x1148–1347 y462–721 vs output x1148–1347 y462–718. These include the necks and do not imply identical silhouettes.
- The original contour is not preserved pixel for pixel. At y582 front output occupies x188–388, guide x198–377; side output x678–877, guide x688–867; back output x1148–1347, guide x1158–1337. Ear/contour rows linger too low. Front x388 also exceeds the guide's maximum x387 by one pixel. At y632 the front outline occupies x228–348 vs guide x238–337, so the lower face is locally about a block broader. The faces still narrow toward their chins overall.
- **Chin boundary drifts downward:** at y642 the front guide is already narrowed to the neck x258–317, while the result still spans x238–338; at y645 it has narrowed to x257–318. Back y642 similarly spans x1208–1287 rather than guide neck x1218–1277. The side at y652 still spans x728–817 vs guide x728–797. The jaw/head outlines therefore extend below the intended transition in places.
- **Neck dimensions drift:** front/back end at y718 rather than y721 (3 pixels short). Side has its last few detected foreground pixels at y729 rather than y731 (2 pixels short), and the edge is not perfectly level. At y712 widths match guide: front x248–327, side x718–807, back x1208–1287. No shoulders or bottom dark outline are visible. A shadow band is present, but the front neck contains an extra stepped tonal patch around x268–307, y664–677 rather than a completely plain lower neck.
- Skull shading is simple, without a white shine, hair, veins or skull wrinkles. Cheek shading reads as warm skin, without obvious hollow dark cheek patches, but it does not use the exact required #a16353. Front shading/contour is not exactly symmetric, and the two eyes have unequal actual RGB values and edge coverage despite similar overall appearance. The prescribed identical, unmirrored glint arrangement is recognizable in the front.
- No visible yellow/gold/olive placeholders remain. Exact #967800 count is zero. This confirms removal of that exact olive, not a proof about every possible yellowish colour. The background looks magenta but is neither flat nor exact #ff00ff. The PNG has many thousands of RGB colours, soft edge colour mixtures and texture inside nominal blocks; it fails the hard 10×10 blocks and exact limited palette requirements.

## Measurement method

All coordinates are absolute image pixels, zero-based and inclusive. Pillow read the unchanged raw PNG. The table below measures **every specified brow, lid, iris, eye-white and mouth block** (100 pixels each). “Exact” counts pixels matching the required hex colour (either permitted grey for brows). “Family” is a diagnostic only, never a pass: dark = R<110, G<65, B<90; white = all channels>220; green = G>90, G>1.5R and G>1.4B; brow = all channels between 50 and 165 and channel spread<35; lip = 120<R<220, G<100, B<110 and B>0.95G. Counts can include edge mixtures; reported observed spans are threshold estimates, not clean geometric claims. Foreground bounds exclude approximate magenta (R>200, B>200, G<70). Lip span estimates above restrict attention to the mouth region to avoid red/shadow false positives elsewhere.


## Raw colour statistics

- Unique RGB colours: **29,276**.
- Pixels exactly in the complete permitted palette, including background: **97 / 1,572,864**.
- Exact #ff00ff background pixels: **0**.
- Exact #20c040 green pixels: **0**.
- Exact #a04848 lip pixels: **0**.
- Front nose sample (283,602): **#ad5d4b**.


## Block-by-block measurements

| Feature block | x inclusive | y inclusive | Required colour | Exact /100 | Family /100 | Centre RGB |
|---|---|---|---|---:|---:|---|
| Front left brow 1 | 248–257 | 532–541 | brow | 0 | 90 | #5e5857 |
| Front left brow 2 | 258–267 | 532–541 | brow | 0 | 90 | #5e5857 |
| Front left brow 3 | 268–277 | 532–541 | brow | 0 | 90 | #64605d |
| Front left lid 1 | 248–257 | 552–561 | dark | 0 | 90 | #300c1f |
| Front left lid 2 | 258–267 | 552–561 | dark | 0 | 90 | #340c22 |
| Front left lid 3 | 268–277 | 552–561 | dark | 0 | 90 | #290c1a |
| Front left iris top 1 | 248–257 | 562–571 | white | 11 | 89 | #fdfdfd |
| Front left iris top 2 | 258–267 | 562–571 | dark | 0 | 100 | #2e0a1d |
| Front left iris top 3 | 268–277 | 562–571 | green | 0 | 90 | #278a39 |
| Front left iris bottom 1 | 248–257 | 572–581 | green | 0 | 89 | #35b24d |
| Front left iris bottom 2 | 258–267 | 572–581 | green | 0 | 90 | #34aa46 |
| Front left iris bottom 3 | 268–277 | 572–581 | green | 0 | 100 | #30ab48 |
| Front left outer white | 238–247 | 562–571 | white | 33 | 81 | #ffffff |
| Front left outer white | 238–247 | 572–581 | white | 13 | 90 | #fdfcfa |
| Front right brow 1 | 298–307 | 532–541 | brow | 0 | 81 | #615a58 |
| Front right brow 2 | 308–317 | 532–541 | brow | 0 | 90 | #615a59 |
| Front right brow 3 | 318–327 | 532–541 | brow | 0 | 90 | #5e5958 |
| Front right lid 1 | 298–307 | 552–561 | dark | 0 | 81 | #290b1a |
| Front right lid 2 | 308–317 | 552–561 | dark | 0 | 90 | #2e0b1e |
| Front right lid 3 | 318–327 | 552–561 | dark | 0 | 90 | #31101f |
| Front right iris top 1 | 298–307 | 562–571 | white | 1 | 81 | #fefefd |
| Front right iris top 2 | 308–317 | 562–571 | dark | 0 | 91 | #260a19 |
| Front right iris top 3 | 318–327 | 562–571 | green | 0 | 81 | #289039 |
| Front right iris bottom 1 | 298–307 | 572–581 | green | 0 | 81 | #34b04b |
| Front right iris bottom 2 | 308–317 | 572–581 | green | 0 | 90 | #2da641 |
| Front right iris bottom 3 | 318–327 | 572–581 | green | 0 | 100 | #2ba545 |
| Front right outer white | 328–337 | 562–571 | white | 3 | 90 | #fffdfd |
| Front right outer white | 328–337 | 572–581 | white | 3 | 100 | #fefcfa |
| Side brow 1 | 798–807 | 532–541 | brow | 0 | 90 | #615a5b |
| Side brow 2 | 808–817 | 532–541 | brow | 0 | 90 | #635b5a |
| Side brow 3 | 818–827 | 532–541 | brow | 0 | 90 | #615b5a |
| Side lid 1 | 798–807 | 552–561 | dark | 0 | 90 | #300d22 |
| Side lid 2 | 808–817 | 552–561 | dark | 0 | 90 | #370d24 |
| Side lid 3 | 818–827 | 552–561 | dark | 0 | 90 | #330f22 |
| Side iris top 1 | 798–807 | 562–571 | white | 10 | 90 | #fefdfd |
| Side iris top 2 | 808–817 | 562–571 | dark | 0 | 99 | #421630 |
| Side iris top 3 | 818–827 | 562–571 | green | 0 | 1 | #344931 |
| Side iris bottom 1 | 798–807 | 572–581 | green | 0 | 87 | #48c062 |
| Side iris bottom 2 | 808–817 | 572–581 | green | 0 | 90 | #33ac4a |
| Side iris bottom 3 | 818–827 | 572–581 | green | 0 | 91 | #31ad52 |
| Side outer white | 828–837 | 562–571 | white | 4 | 83 | #fefbfa |
| Side outer white | 828–837 | 572–581 | white | 1 | 90 | #fdf6f7 |
| Front mouth 1 | 268–277 | 602–611 | lip | 0 | 0 | #efae80 |
| Front mouth 2 | 278–287 | 602–611 | lip | 0 | 0 | #eeab7d |
| Front mouth 3 | 288–297 | 602–611 | lip | 0 | 0 | #efa87a |
| Front mouth 4 | 298–307 | 602–611 | lip | 0 | 0 | #efaf80 |
| Side mouth 1 | 828–837 | 602–611 | lip | 0 | 0 | #efaa7c |
| Side mouth 2 | 838–847 | 602–611 | lip | 0 | 0 | #360923 |

Raw PNG SHA-256: `2b85bc7689bf6735938e5354d30334f16b3d3f8d24e193137005dfd6ee3d67f6`. Measurement data: `measurements-fc-attempt4.json`; reproducible read-only image analysis: `measure-fc-attempt4.py`. No retry was made because this run was explicitly limited to one image-tool attempt.

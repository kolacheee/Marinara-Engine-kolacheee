# fa — Attempt 4 measured notes

**Verdict: does not satisfy the exact BRIEF8 block/palette rules.** Exactly ONE built-in image-tool edit was made. No retry, resizing, palette snapping, cleanup, or pixel correction. `out/fa.png` is the raw result.

Inputs: `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, `out/rejected/fa-attempt2.png` as the front-eye reference, and `out/rejected/fa-attempt3.png` as the brow/side-white reference. BRIEF8, BRIEF6-faces, and BRIEF7 were read in full. Exact prompt is appended under `Attempt 4` in `out/PROMPTS-fa.md`.

## Main weaknesses and retained qualities

- **Eye pattern fails in all three eyes.** At y562–571, x268–277, x318–327 and x818–827 are predominantly dark (81, 91 and 93 pixels out of 100 respectively), where BRIEF8 requires green. Approximate center maps are DDD/WDD/GGG: the dark pupil region is two blocks wide. Attempt 2's requested front-eye pattern was not recovered.
- **Bottom iris rows are visually green across all three blocks**, and the glints and outer whites are approximately in the requested positions. The side white is correctly on the nose side at x828–837/y562–581. These are approximate placement successes only: none of the 33 eye/white cells is uniformly the specified RGB color.
- **Brows remain too long.** On y532–541, brow-grey diagnostic pixels spill into front x238–247 (67/100), front x328–337 (72/100), and side x828–837 (77/100). They occupy the requested vertical band, but fail the exact three-block widths and grey palette.
- **Closed lips remain too low.** Front lip diagnostic bounds are x264–311/y607–616, extending five pixels below y611; 177 lip-like pixels occur in y612–621 versus 84 in y602–611. Side bounds are x818–845/y605–621, extending ten pixels left of the allowed x828 start and below y611. The diagnostic can include reddish edge/shadow pixels, so these are approximate color bounds, not perfect semantic masks.
- **Palette and block uniformity fail.** There are 29,936 RGB colors; only 147 image pixels exactly match any permitted color. The dominant background is #fc03fa rather than #ff00ff. Color variation and softened edges prevent a clean uniform 10×10 block result. No exact #967800 olive or #fadc00 yellow remains, and no placeholder marks are visually apparent.
- **Registration is broadly preserved, but exact silhouette/stub geometry fails.** Front upper neck at y642 spans x247–328 instead of x258–317, and remains widened at y651 and y661. Side neck at y661 spans x718–807 instead of x728–797; the side bottom y731 is missing. Back at y661 spans x1207–1288 instead of x1218–1277. Ears are generally registered, but back silhouette at y552 reaches x1147 instead of x1148. These comparisons use a background threshold, with minor edge variation included.
- **Jaw-line compliance is not an exact pass.** The front dark chin/under-jaw band visually reaches below y642; this can partly be the required neck shadow, but the widened upper neck obscures a clean boundary at the original jaw line. The measurement table exposes the silhouette at y641, y642 and subsequent rows rather than treating dark neck shading as proof of a chin position.
- The sheet retains the front/right-facing side/back order, bald young-woman appearance, tapered oval front face, small nose and closed smile. No hair, beard, body, shoulders, clothing or extra props are present. Skull shading remains simple with a single highlight region; no obvious hollow-cheek blocks. Front features are approximately balanced, but exact pixel symmetry and palette are not achieved.

This is the sole attempt requested for this run. The failed raw result remains at `out/fa.png` as requested; it has not been corrected or presented as compliant.

## Measurement method

Coordinates are zero-based, inclusive image pixels. Every cell below is the prescribed 10×10 rectangle. Exact counts compare all 100 RGB pixels to the required hex color. Approximate labels use nearest Euclidean RGB palette color, with guide olive/yellow included. Labels are diagnostic only, never a color or geometry pass, and no pixels were modified. D=dark, W=white, G=green, B/b=brow greys, L/S/s/d=skin tones, R=lip.

## Every eye block

Each square must be DDD / WDG / GGG. External white has two cells.

| Eye | x range | y range | Required | Center RGB → label | Approximate counts /100 | Exact /100 |
|---|---|---|---|---|---|---|
| Front left | 248–257 | 552–561 | D #24161f | #310a21 → D | D:91, d:9 | 0 |
| Front left | 258–267 | 552–561 | D #24161f | #370c24 → D | D:100 | 0 |
| Front left | 268–277 | 552–561 | D #24161f | #390d26 → D | D:90, d:10 | 0 |
| Front left | 248–257 | 562–571 | W #ffffff | #fffefe → W | W:89, B:6, D:3, d:1, L:1 | 18 |
| Front left | 258–267 | 562–571 | D #24161f | #3c0b25 → D | D:90, B:10 | 0 |
| Front left | 268–277 | 562–571 | G #20c040 | #371126 → D | D:81, B:10, d:8, b:1 | 0 |
| Front left | 248–257 | 572–581 | G #20c040 | #3db34e → G | G:91, b:9 | 0 |
| Front left | 258–267 | 572–581 | G #20c040 | #3fb347 → G | G:90, b:7, s:3 | 0 |
| Front left | 268–277 | 572–581 | G #20c040 | #37b347 → G | G:91, b:8, s:1 | 0 |
| Front left outer white | 238–247 | 562–571 | W #ffffff | #fdfdfd → W | W:91, L:9 | 24 |
| Front left outer white | 238–247 | 572–581 | W #ffffff | #fdfcfc → W | W:83, S:10, L:7 | 7 |
| Front right | 298–307 | 552–561 | D #24161f | #3d0d28 → D | D:81, d:16, B:2, R:1 | 0 |
| Front right | 308–317 | 552–561 | D #24161f | #360925 → D | D:100 | 0 |
| Front right | 318–327 | 552–561 | D #24161f | #340a24 → D | D:100 | 0 |
| Front right | 298–307 | 562–571 | W #ffffff | #fefefc → W | W:99, L:1 | 12 |
| Front right | 308–317 | 562–571 | D #24161f | #340920 → D | D:82, b:10, B:8 | 0 |
| Front right | 318–327 | 562–571 | G #20c040 | #360922 → D | D:91, B:9 | 0 |
| Front right | 298–307 | 572–581 | G #20c040 | #42b84b → G | G:81, b:18, s:1 | 0 |
| Front right | 308–317 | 572–581 | G #20c040 | #3cb843 → G | G:90, s:10 | 0 |
| Front right | 318–327 | 572–581 | G #20c040 | #3bb644 → G | G:90, b:9, s:1 | 0 |
| Front right outer white | 328–337 | 562–571 | W #ffffff | #fefdfe → W | W:90, b:10 | 14 |
| Front right outer white | 328–337 | 572–581 | W #ffffff | #fdfdf9 → W | W:81, L:9, G:5, b:3, S:2 | 0 |
| Side | 798–807 | 552–561 | D #24161f | #3a0c29 → D | D:81, d:12, R:6, s:1 | 0 |
| Side | 808–817 | 552–561 | D #24161f | #3b0d26 → D | D:100 | 0 |
| Side | 818–827 | 552–561 | D #24161f | #330c21 → D | D:100 | 0 |
| Side | 798–807 | 562–571 | W #ffffff | #fdfbfb → W | W:98, L:2 | 16 |
| Side | 808–817 | 562–571 | D #24161f | #3a0b24 → D | D:82, b:8, B:8, d:2 | 0 |
| Side | 818–827 | 562–571 | G #20c040 | #380c25 → D | D:93, B:7 | 0 |
| Side | 798–807 | 572–581 | G #20c040 | #3bb448 → G | G:81, s:11, b:7, S:1 | 0 |
| Side | 808–817 | 572–581 | G #20c040 | #3db546 → G | G:90, b:7, s:3 | 0 |
| Side | 818–827 | 572–581 | G #20c040 | #38b641 → G | G:91, s:5, S:3, b:1 | 0 |
| Side outer white | 828–837 | 562–571 | W #ffffff | #ffffff → W | W:90, b:9, S:1 | 43 |
| Side outer white | 828–837 | 572–581 | W #ffffff | #fefefe → W | W:81, L:18, S:1 | 12 |

Fully exact eye/white cells: **0/33**. Approximate center patterns: Front left **DDD/WDD/GGG**; Front right **DDD/WDD/GGG**; Side **DDD/WDD/GGG**.

- Approximate W outside its prescribed cells: 0 pixels; none.
- Approximate G outside its prescribed cells: 5 pixels; x328–328, y574–580.

## Brows: prescribed bars and neighboring cells

Required bars: front x248–277 and x298–327, side x798–827, y532–541. For this attempt the user requires all brows on y532–541, with no lifted end or overhang.

| View | x range | y range | Center RGB → label | Approximate B/b pixels /100 | Exact permitted grey /100 |
|---|---|---|---|---|---|
| Front left | 238–247 | 522–531 | #fac893 → L | 0 | 0 |
| Front left | 248–257 | 522–531 | #fac991 → L | 0 | 0 |
| Front left | 258–267 | 522–531 | #f0b47c → S | 0 | 0 |
| Front left | 268–277 | 522–531 | #eaaa74 → S | 0 | 0 |
| Front left | 278–287 | 522–531 | #e8a574 → S | 0 | 0 |
| Front left | 238–247 | 532–541 | #867976 → b | 67 | 0 |
| Front left | 248–257 | 532–541 | #585451 → B | 93 | 0 |
| Front left | 258–267 | 532–541 | #534b4b → B | 93 | 0 |
| Front left | 268–277 | 532–541 | #5c5552 → B | 95 | 0 |
| Front left | 278–287 | 532–541 | #e7a674 → S | 0 | 0 |
| Front left | 238–247 | 542–551 | #e7a36d → S | 0 | 0 |
| Front left | 248–257 | 542–551 | #e7a66e → S | 0 | 0 |
| Front left | 258–267 | 542–551 | #e6a56f → S | 0 | 0 |
| Front left | 268–277 | 542–551 | #e7a36f → S | 0 | 0 |
| Front left | 278–287 | 542–551 | #e6a572 → S | 0 | 0 |
| Front right | 288–297 | 522–531 | #e8a675 → S | 0 | 0 |
| Front right | 298–307 | 522–531 | #e7a473 → S | 0 | 0 |
| Front right | 308–317 | 522–531 | #e9a775 → S | 0 | 0 |
| Front right | 318–327 | 522–531 | #e7a474 → S | 0 | 0 |
| Front right | 328–337 | 522–531 | #e9a777 → S | 0 | 0 |
| Front right | 288–297 | 532–541 | #e7a571 → S | 0 | 0 |
| Front right | 298–307 | 532–541 | #5d5550 → d | 56 | 0 |
| Front right | 308–317 | 532–541 | #59504f → B | 89 | 0 |
| Front right | 318–327 | 532–541 | #544d4c → B | 98 | 0 |
| Front right | 328–337 | 532–541 | #766e69 → b | 72 | 0 |
| Front right | 288–297 | 542–551 | #e9a674 → S | 0 | 0 |
| Front right | 298–307 | 542–551 | #e8a471 → S | 0 | 0 |
| Front right | 308–317 | 542–551 | #e7a36e → S | 0 | 0 |
| Front right | 318–327 | 542–551 | #e5a06b → S | 0 | 0 |
| Front right | 328–337 | 542–551 | #e7a670 → S | 0 | 0 |
| Side | 788–797 | 522–531 | #e9a877 → S | 0 | 0 |
| Side | 798–807 | 522–531 | #eaab7a → S | 0 | 0 |
| Side | 808–817 | 522–531 | #eaa977 → S | 0 | 0 |
| Side | 818–827 | 522–531 | #eaac7a → S | 0 | 0 |
| Side | 828–837 | 522–531 | #e9aa76 → S | 0 | 0 |
| Side | 788–797 | 532–541 | #eaa878 → S | 0 | 0 |
| Side | 798–807 | 532–541 | #5e5956 → b | 86 | 0 |
| Side | 808–817 | 532–541 | #5f5854 → b | 98 | 0 |
| Side | 818–827 | 532–541 | #594a49 → d | 63 | 0 |
| Side | 828–837 | 532–541 | #7c736d → b | 77 | 0 |
| Side | 788–797 | 542–551 | #e9a774 → S | 0 | 0 |
| Side | 798–807 | 542–551 | #e9a873 → S | 0 | 0 |
| Side | 808–817 | 542–551 | #e7a66d → S | 0 | 0 |
| Side | 818–827 | 542–551 | #e7a770 → S | 0 | 0 |
| Side | 828–837 | 542–551 | #e9aa76 → S | 0 | 0 |

## Mouth and nose

Required front closed mouth y602–611 within x258–317, centered at x288; side x828–847/y602–611. A red-lip diagnostic (R>1.8×G, 45<G<115, 40<B<110, R>120) localizes approximate lips, not an exact-color pass.

| View | Cell origin (x,y) | Red-lip diagnostic /100 | Exact #a04848 /100 | Center RGB |
|---|---|---|---|---|
| Front | (258,592) | 0 | 0 | #e9a876 |
| Front | (268,592) | 0 | 0 | #e8a876 |
| Front | (278,592) | 15 | 0 | #d48464 |
| Front | (288,592) | 10 | 0 | #d58665 |
| Front | (298,592) | 0 | 0 | #e9a977 |
| Front | (308,592) | 0 | 0 | #e8a776 |
| Front | (258,602) | 16 | 0 | #eda97d |
| Front | (268,602) | 17 | 0 | #e7a875 |
| Front | (278,602) | 10 | 0 | #e5a272 |
| Front | (288,602) | 10 | 0 | #e6a572 |
| Front | (298,602) | 15 | 0 | #e9aa76 |
| Front | (308,602) | 16 | 0 | #eaab77 |
| Front | (258,612) | 0 | 0 | #e9a874 |
| Front | (268,612) | 39 | 0 | #df8468 |
| Front | (278,612) | 50 | 0 | #e39071 |
| Front | (288,612) | 50 | 0 | #e18c6f |
| Front | (298,612) | 38 | 0 | #e79a74 |
| Front | (308,612) | 0 | 0 | #e9a772 |

Front approximate lip bounds: x264–311, y607–616.

| Side | (818,592) | 0 | 0 | #e9a979 |
| Side | (828,592) | 0 | 0 | #e8ab7b |
| Side | (838,592) | 0 | 0 | #e9ad7c |
| Side | (848,592) | 0 | 0 | #430932 |
| Side | (818,602) | 49 | 0 | #b73b39 |
| Side | (828,602) | 50 | 0 | #ad423c |
| Side | (838,602) | 27 | 0 | #a74441 |
| Side | (848,602) | 0 | 0 | #f604eb |
| Side | (818,612) | 3 | 0 | #e9ab77 |
| Side | (828,612) | 24 | 0 | #e7aa76 |
| Side | (838,612) | 0 | 0 | #340223 |
| Side | (848,612) | 0 | 0 | #fa02f8 |

Side approximate lip bounds: x818–845, y605–621.

Front nose center samples at x283/x293: y592: #b86248/#ba6749; y597: #d48464/#d58665; y599: #d68763/#d78763; y600: #d48862/#d68d67; y601: #df976c/#e29c71; y602: #e9a473/#eaa875.

## Canvas, palette, and geometry

- Canvas: 1536×1024; source mode RGB.
- Unique RGB colors: **29,936**. Pixels exactly in permitted palette: 147/1,572,864.
- Exact #FF00FF background pixels: 1. Most common color: #fc03fa (765,708 pixels).
- Exact guide olive #967800: 0; exact guide yellow #fadc00: 0. Exact absence alone does not establish absence of every near-olive color.

Foreground silhouette uses R>200, G<40, B>200 as background; threshold-based bounds are approximate.

| View | y | Guide x span | Result x span |
|---|---|---|---|
| Front | 462 | 258–317 | 257–318 |
| Front | 463 | 258–317 | 257–319 |
| Front | 472 | 238–337 | 238–337 |
| Front | 532 | 198–377 | 198–377 |
| Front | 542 | 188–387 | 188–387 |
| Front | 552 | 188–387 | 188–387 |
| Front | 581 | 188–387 | 188–387 |
| Front | 602 | 218–357 | 218–357 |
| Front | 632 | 238–337 | 238–338 |
| Front | 641 | 238–337 | 247–328 |
| Front | 642 | 258–317 | 247–328 |
| Front | 651 | 258–317 | 247–328 |
| Front | 652 | 258–317 | 247–328 |
| Front | 661 | 258–317 | 247–328 |
| Front | 662 | 248–327 | 247–328 |
| Front | 671 | 248–327 | 247–328 |
| Front | 712 | 248–327 | 247–328 |
| Front | 721 | 248–327 | 248–327 |
| Front | 722 | empty | empty |
| Front | 730 | empty | empty |
| Front | 731 | empty | empty |
| Front | 732 | empty | empty |
| Side | 462 | 728–807 | 728–807 |
| Side | 463 | 728–807 | 728–807 |
| Side | 472 | 718–817 | 718–818 |
| Side | 532 | 678–857 | 678–857 |
| Side | 542 | 678–857 | 678–857 |
| Side | 552 | 678–857 | 678–857 |
| Side | 581 | 678–877 | 678–877 |
| Side | 602 | 698–847 | 698–857 |
| Side | 632 | 728–827 | 728–828 |
| Side | 641 | 728–827 | 728–827 |
| Side | 642 | 728–817 | 728–818 |
| Side | 651 | 728–817 | 728–817 |
| Side | 652 | 728–797 | 728–798 |
| Side | 661 | 728–797 | 718–807 |
| Side | 662 | 728–807 | 718–807 |
| Side | 671 | 728–807 | 718–808 |
| Side | 712 | 718–807 | 718–808 |
| Side | 721 | 718–807 | 718–808 |
| Side | 722 | 718–807 | 718–807 |
| Side | 730 | 718–807 | 718–807 |
| Side | 731 | 718–807 | empty |
| Side | 732 | empty | empty |
| Back | 462 | 1218–1277 | 1217–1278 |
| Back | 463 | 1218–1277 | 1217–1278 |
| Back | 472 | 1198–1297 | 1197–1297 |
| Back | 532 | 1158–1337 | 1157–1337 |
| Back | 542 | 1158–1337 | 1157–1337 |
| Back | 552 | 1148–1347 | 1147–1347 |
| Back | 581 | 1148–1347 | 1147–1347 |
| Back | 602 | 1178–1317 | 1177–1317 |
| Back | 632 | 1208–1287 | 1207–1287 |
| Back | 641 | 1208–1287 | 1207–1287 |
| Back | 642 | 1218–1277 | 1217–1278 |
| Back | 651 | 1218–1277 | 1217–1278 |
| Back | 652 | 1218–1277 | 1217–1278 |
| Back | 661 | 1218–1277 | 1207–1288 |
| Back | 662 | 1208–1287 | 1207–1288 |
| Back | 671 | 1208–1287 | 1207–1288 |
| Back | 712 | 1208–1287 | 1207–1288 |
| Back | 721 | 1208–1287 | 1207–1287 |
| Back | 722 | empty | empty |
| Back | 730 | empty | empty |
| Back | 731 | empty | empty |
| Back | 732 | empty | empty |

## Comparison with attempt 2

Byte-exact pixel comparison of the requested preserved front regions (appearance preservation is also assessed visually):

| Region | Pixels unchanged | Total |
|---|---|---|
| Front eyes including whites | 28 | 3000 |
| Front smile region | 2 | 1200 |

## Raw preservation

SHA-256 of `out/fa.png`: `c52fa264f06d87cfa2c7e4db556d07be4822c607ba556a01b000c2ef466a379d`. Copied byte-for-byte from the built-in tool output. Measurements only read image pixels. Exactly one image-tool call; no retry.

# fa — Attempt 3 measured notes

**Verdict: does not satisfy the exact BRIEF8 block/palette rules.** Exactly ONE built-in image-tool edit was made. No retry, resizing, palette snapping, cleanup, or pixel correction. `out/fa.png` is the raw result.

Inputs: `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, and `out/rejected/fa-attempt2.png` as the appearance reference for the front eyes and smile. BRIEF8, BRIEF6-faces, and BRIEF7 were read in full. Exact prompt is appended under `Attempt 3` in `out/PROMPTS-fa.md`.

## Main weaknesses and improvements

- **The brow-width correction failed.** At y532–541, the forbidden front-left outer cell x238–247 still contains 60/100 approximate grey pixels; the front-right outer cell x328–337 contains 56/100. Side brow also overruns into x828–837 (77/100 grey-class pixels). There are no lifted brow cells at y522–531 in the tested region, so the brows read as flat bars with softened ends, not thin arches. None of the tested brow cells uses the exact prescribed greys.
- **The side white placement improved, but the side eye still fails.** The required nose-side white column x828–837 is now white-class in 90/100 pixels at y562–571 and 86/100 at y572–581. The glint is in x798–807/y562–571 and the bottom-left cell x798–807/y572–581 is green-class, correcting attempt 2's misplaced white. However, x818–827/y562–571 is 91/100 dark-class pixels instead of green. The pupil is effectively two cells wide (x808–827), violating the ONE-block rule.
- **The front eyes were not fully preserved.** Both now have the incorrect center pattern DDD/WDD/GGG. The required green cells x268–277 and x318–327 at y562–571 are respectively 89/100 and 90/100 dark-class pixels. Thus the left front eye regressed from attempt 2's WDG upper iris row. The eye size and general look remain close, but both pupils now read too wide. Outer whites also differ: the right upper white cell x328–337/y562–571 has only 20/100 white-class pixels versus 76/100 in the left upper white cell. No image pixel in the tested front eye rectangle is byte-identical to attempt 2.
- **The smile remains similar in character but sits too low.** Front diagnostic lip pixels span x264–310/y608–617, inside the horizontal allowance but extending six pixels below y611. The four central cells x268–307/y612–621 contain 49, 60, 60 and 42 red-lip diagnostic pixels respectively. The smile is roughly centered (horizontal bounds midpoint x287), but is not confined to the mouth bar. Its pixel colors also changed from attempt 2. The side mouth visibly starts left of its bar, with 50 red-lip diagnostic pixels in forbidden x818–827/y602–611; lower-row diagnostic pixels also occur. The side diagnostic bounding box can include adjoining jaw shading, so y621 is not asserted as a precisely segmented lip edge.
- **Nose is separate from the mouth, but strict above-y600 compliance is not demonstrated.** The front nose shading extends through y600–601 at x278–297 (samples below), although its main feature is above the mouth. The small profile nose is above the mouth and points right.
- **Palette and block fidelity fail.** There are 30,769 RGB colors, only 39 pixels matching any allowed palette color, and 0/33 completely exact eye/white cells. The background is near magenta, not flat #FF00FF. Mixed colors and irregular transitions within the nominal 10×10 cells violate the hard-edge, uniform-block rule. No visible olive/yellow guide marks remain, but the required exact skin/brow/iris colors were not delivered.
- **Registration is close, not exact.** The front skull top and sampled front ear spans match the guide. Back ear extends one pixel farther left (x1147 instead of x1148 at y552), violating the stricter ear rule. Front upper neck at y642 spans x247–327 instead of x258–317; its jaw/neck junction is therefore widened. Side upper neck at y661 spans x718–807 versus x728–797. Front and back are empty at y721 even though the guide still has neck pixels there; side is empty at y731 and nearly empty at y730. The exact stub silhouettes and straight bottom placement fail. A clean chin ending at y641 cannot be certified from the rendered jaw band; the side stepped junction also differs.
- **Broad design requirements are recognizable.** Three views remain front/right-facing side/back, with a youthful soft oval face, small nose and closed smile; the back has no facial features. No hair, beard, stubble, hat, body, shoulders, clothes, props or ground are visible. Skulls have one broad highlight, with no white shine or wrinkles. Cheeks are calm without obvious hollow dark patches, but their shades are not the mandated exact #a16353. Necks have side outlines and lighter lower portions, no obvious dot/dimple, and no intentional bottom outline. Front facial geometry is approximately symmetric, but differing white cells and shading prevent an exact symmetry claim. The prescribed identical, not mirrored, glints are present approximately.

This is retained as a failed raw attempt rather than represented as compliant. A byte-identical archival copy is saved as `out/rejected/fa-attempt3.png`. No second image call or corrective pixel editing was made.

## Measurement method

Coordinates are zero-based, inclusive image pixels. Every cell below is the prescribed 10×10 rectangle. Exact counts compare all 100 RGB pixels to the required hex color. Approximate labels use nearest Euclidean RGB palette color, with guide olive/yellow included. Labels are diagnostic only, never a color or geometry pass, and no pixels were modified. D=dark, W=white, G=green, B/b=brow greys, L/S/s/d=skin tones, R=lip. `check8.py` has a side-white coordinate error (x788); this audit uses the required x828.

## Every eye block

Each square must be DDD / WDG / GGG. External white has two cells.

| Eye | x range | y range | Required | Center RGB → label | Approximate counts /100 | Exact /100 |
|---|---|---|---|---|---|---|
| Front left | 248–257 | 552–561 | D #24161f | #3a1326 → D | D:92, d:8 | 0 |
| Front left | 258–267 | 552–561 | D #24161f | #3a1325 → D | D:100 | 0 |
| Front left | 268–277 | 552–561 | D #24161f | #331221 → D | D:97, B:3 | 0 |
| Front left | 248–257 | 562–571 | W #ffffff | #fdf7f9 → W | W:72, D:9, L:8, d:6, B:5 | 0 |
| Front left | 258–267 | 562–571 | D #24161f | #361021 → D | D:90, B:10 | 0 |
| Front left | 268–277 | 562–571 | G #20c040 | #3e1327 → D | D:89, B:11 | 0 |
| Front left | 248–257 | 572–581 | G #20c040 | #37b648 → G | G:90, b:6, s:4 | 0 |
| Front left | 258–267 | 572–581 | G #20c040 | #38b746 → G | G:90, s:9, b:1 | 0 |
| Front left | 268–277 | 572–581 | G #20c040 | #33b145 → G | G:92, b:7, s:1 | 0 |
| Front left outer white | 238–247 | 562–571 | W #ffffff | #f0e3ec → W | W:76, L:23, S:1 | 0 |
| Front left outer white | 238–247 | 572–581 | W #ffffff | #f7eff3 → W | W:63, G:17, L:12, S:5, b:2, s:1 | 0 |
| Front right | 298–307 | 552–561 | D #24161f | #371325 → D | D:89, b:10, B:1 | 0 |
| Front right | 308–317 | 552–561 | D #24161f | #361124 → D | D:100 | 0 |
| Front right | 318–327 | 552–561 | D #24161f | #311120 → D | D:100 | 0 |
| Front right | 298–307 | 562–571 | W #ffffff | #faf8f8 → W | W:100 | 7 |
| Front right | 308–317 | 562–571 | D #24161f | #3b1125 → D | D:82, b:8, B:8, d:2 | 0 |
| Front right | 318–327 | 562–571 | G #20c040 | #3c1127 → D | D:90, B:10 | 0 |
| Front right | 298–307 | 572–581 | G #20c040 | #30b246 → G | G:90, b:10 | 0 |
| Front right | 308–317 | 572–581 | G #20c040 | #33bb45 → G | G:90, s:6, b:4 | 0 |
| Front right | 318–327 | 572–581 | G #20c040 | #30af42 → G | G:90, b:10 | 0 |
| Front right outer white | 328–337 | 562–571 | W #ffffff | #d1c1cc → L | L:41, b:22, W:20, S:13, d:4 | 0 |
| Front right outer white | 328–337 | 572–581 | W #ffffff | #fbf6f4 → W | W:54, L:35, b:9, S:2 | 0 |
| Side | 798–807 | 552–561 | D #24161f | #381227 → D | D:90, b:10 | 0 |
| Side | 808–817 | 552–561 | D #24161f | #3c1326 → D | D:100 | 0 |
| Side | 818–827 | 552–561 | D #24161f | #321220 → D | D:100 | 0 |
| Side | 798–807 | 562–571 | W #ffffff | #fcfbfc → W | W:95, L:5 | 5 |
| Side | 808–817 | 562–571 | D #24161f | #3b1024 → D | D:90, B:10 | 0 |
| Side | 818–827 | 562–571 | G #20c040 | #341022 → D | D:91, B:9 | 0 |
| Side | 798–807 | 572–581 | G #20c040 | #34b547 → G | G:90, s:6, b:4 | 0 |
| Side | 808–817 | 572–581 | G #20c040 | #38bb48 → G | G:90, b:6, s:4 | 0 |
| Side | 818–827 | 572–581 | G #20c040 | #33b946 → G | G:90, b:5, S:3, s:2 | 0 |
| Side outer white | 828–837 | 562–571 | W #ffffff | #fefdfc → W | W:90, L:10 | 14 |
| Side outer white | 828–837 | 572–581 | W #ffffff | #fdfcfc → W | W:86, L:14 | 0 |

Fully exact eye/white cells: **0/33**. Approximate center patterns: Front left **DDD/WDD/GGG**; Front right **DDD/WDD/GGG**; Side **DDD/WDD/GGG**.

- Approximate W outside its prescribed cells: 41 pixels; x234–340, y572–580.
- Approximate G outside its prescribed cells: 17 pixels; x246–247, y572–580.

## Brows: prescribed bars and neighboring cells

Required bars: front x248–277 and x298–327, side x798–827, y532–541. A raised end may occupy y522–531 instead, within the same columns.

| View | x range | y range | Center RGB → label | Approximate B/b pixels /100 | Exact permitted grey /100 |
|---|---|---|---|---|---|
| Front left | 238–247 | 522–531 | #fccb92 → L | 0 | 0 |
| Front left | 248–257 | 522–531 | #fdcd95 → L | 0 | 0 |
| Front left | 258–267 | 522–531 | #eaab73 → S | 0 | 0 |
| Front left | 268–277 | 522–531 | #e9ac76 → S | 0 | 0 |
| Front left | 278–287 | 522–531 | #eaac78 → S | 0 | 0 |
| Front left | 238–247 | 532–541 | #726661 → b | 60 | 0 |
| Front left | 248–257 | 532–541 | #5a5652 → B | 90 | 0 |
| Front left | 258–267 | 532–541 | #585351 → B | 93 | 0 |
| Front left | 268–277 | 532–541 | #585453 → B | 100 | 0 |
| Front left | 278–287 | 532–541 | #e7aa74 → S | 0 | 0 |
| Front left | 238–247 | 542–551 | #e4a76f → S | 0 | 0 |
| Front left | 248–257 | 542–551 | #e5a76e → S | 0 | 0 |
| Front left | 258–267 | 542–551 | #e6a870 → S | 0 | 0 |
| Front left | 268–277 | 542–551 | #e6a672 → S | 0 | 0 |
| Front left | 278–287 | 542–551 | #e5a671 → S | 0 | 0 |
| Front right | 288–297 | 522–531 | #e7a974 → S | 0 | 0 |
| Front right | 298–307 | 522–531 | #e6a874 → S | 0 | 0 |
| Front right | 308–317 | 522–531 | #e8ab76 → S | 0 | 0 |
| Front right | 318–327 | 522–531 | #e7a975 → S | 0 | 0 |
| Front right | 328–337 | 522–531 | #e5aa76 → S | 0 | 0 |
| Front right | 288–297 | 532–541 | #e7a770 → S | 0 | 0 |
| Front right | 298–307 | 532–541 | #5a5651 → B | 98 | 0 |
| Front right | 308–317 | 532–541 | #5c5854 → b | 96 | 0 |
| Front right | 318–327 | 532–541 | #5a5651 → B | 95 | 0 |
| Front right | 328–337 | 532–541 | #766e65 → b | 56 | 0 |
| Front right | 288–297 | 542–551 | #e8a974 → S | 0 | 0 |
| Front right | 298–307 | 542–551 | #e6a974 → S | 0 | 0 |
| Front right | 308–317 | 542–551 | #e5a66e → S | 0 | 0 |
| Front right | 318–327 | 542–551 | #e6a56b → S | 0 | 0 |
| Front right | 328–337 | 542–551 | #e6a970 → S | 0 | 0 |
| Side | 788–797 | 522–531 | #e7ab77 → S | 0 | 0 |
| Side | 798–807 | 522–531 | #e8ab77 → S | 0 | 0 |
| Side | 808–817 | 522–531 | #e7aa73 → S | 0 | 0 |
| Side | 818–827 | 522–531 | #e9ac76 → S | 0 | 0 |
| Side | 828–837 | 522–531 | #e6ab75 → S | 0 | 0 |
| Side | 788–797 | 532–541 | #e9ae7c → S | 0 | 0 |
| Side | 798–807 | 532–541 | #5d5855 → b | 91 | 0 |
| Side | 808–817 | 532–541 | #605b56 → b | 90 | 0 |
| Side | 818–827 | 532–541 | #585551 → B | 93 | 0 |
| Side | 828–837 | 532–541 | #706d65 → b | 77 | 0 |
| Side | 788–797 | 542–551 | #e8a974 → S | 0 | 0 |
| Side | 798–807 | 542–551 | #e7ab73 → S | 0 | 0 |
| Side | 808–817 | 542–551 | #e5a76d → S | 0 | 0 |
| Side | 818–827 | 542–551 | #e7ab75 → S | 0 | 0 |
| Side | 828–837 | 542–551 | #e7ac78 → S | 0 | 0 |

## Mouth and nose

Required front closed mouth y602–611 within x258–317, centered at x288; side x828–847/y602–611. A red-lip diagnostic (R>1.8×G, 45<G<115, 40<B<110, R>120) localizes approximate lips, not an exact-color pass.

| View | Cell origin (x,y) | Red-lip diagnostic /100 | Exact #a04848 /100 | Center RGB |
|---|---|---|---|---|
| Front | (258,592) | 0 | 0 | #e5a975 |
| Front | (268,592) | 0 | 0 | #e8ad7a |
| Front | (278,592) | 0 | 0 | #d48c60 |
| Front | (288,592) | 0 | 0 | #d89065 |
| Front | (298,592) | 0 | 0 | #e6aa77 |
| Front | (308,592) | 0 | 0 | #e6aa75 |
| Front | (258,602) | 13 | 0 | #e3a176 |
| Front | (268,602) | 11 | 0 | #e7ad77 |
| Front | (278,602) | 10 | 0 | #e5a973 |
| Front | (288,602) | 9 | 0 | #e7ab75 |
| Front | (298,602) | 15 | 0 | #e7a976 |
| Front | (308,602) | 9 | 0 | #e9ad79 |
| Front | (258,612) | 0 | 0 | #e8ac77 |
| Front | (268,612) | 49 | 0 | #b03f3b |
| Front | (278,612) | 60 | 0 | #b2453e |
| Front | (288,612) | 60 | 0 | #b2403c |
| Front | (298,612) | 42 | 0 | #e09370 |
| Front | (308,612) | 0 | 0 | #e7ab75 |

Front approximate lip bounds: x264–310, y608–617.

| View | Cell origin (x,y) | Red-lip diagnostic /100 | Exact #a04848 /100 | Center RGB |
|---|---|---|---|---|
| Side | (818,592) | 0 | 0 | #e7a976 |
| Side | (828,592) | 0 | 0 | #e6a978 |
| Side | (838,592) | 0 | 0 | #e7ab77 |
| Side | (848,592) | 0 | 0 | #491132 |
| Side | (818,602) | 50 | 0 | #c66a52 |
| Side | (828,602) | 47 | 0 | #c86b53 |
| Side | (838,602) | 22 | 0 | #cb755b |
| Side | (848,602) | 0 | 0 | #f30be9 |
| Side | (818,612) | 12 | 0 | #e7ac75 |
| Side | (828,612) | 35 | 0 | #e29966 |
| Side | (838,612) | 0 | 0 | #360823 |
| Side | (848,612) | 0 | 0 | #fa02f6 |

Side approximate lip bounds: x818–847, y605–621.

Front nose center samples at x283/x293: y592: #b96a4f/#bc714f; y597: #d48c60/#d89065; y599: #d08b5d/#d69265; y600: #d08e5d/#d49564; y601: #df9e6a/#e1a471; y602: #e6a670/#e9ad77.

## Canvas, palette, and geometry

- Canvas: 1536×1024; source mode RGB.
- Unique RGB colors: **30,769**. Pixels exactly in permitted palette: 39/1,572,864.
- Exact #FF00FF background pixels: 13. Most common color: #fc03fa (339,942 pixels).
- Exact guide olive #967800: 0; exact guide yellow #fadc00: 0. Exact absence alone does not establish absence of every near-olive color.

Foreground silhouette uses R>200, G<40, B>200 as background; threshold-based bounds are approximate.

| View | y | Guide x span | Result x span |
|---|---|---|---|
| Front | 462 | 258–317 | 258–317 |
| Front | 463 | 258–317 | 258–317 |
| Front | 472 | 238–337 | 238–337 |
| Front | 532 | 198–377 | 198–377 |
| Front | 542 | 188–387 | 188–387 |
| Front | 552 | 188–387 | 188–387 |
| Front | 581 | 188–387 | 188–387 |
| Front | 602 | 218–357 | 218–357 |
| Front | 632 | 238–337 | 238–337 |
| Front | 641 | 238–337 | 247–327 |
| Front | 642 | 258–317 | 247–327 |
| Front | 651 | 258–317 | 248–327 |
| Front | 652 | 258–317 | 248–327 |
| Front | 661 | 258–317 | 247–327 |
| Front | 662 | 248–327 | 247–327 |
| Front | 671 | 248–327 | 248–327 |
| Front | 712 | 248–327 | 247–327 |
| Front | 721 | 248–327 | empty |
| Front | 722 | empty | empty |
| Front | 730 | empty | empty |
| Front | 731 | empty | empty |
| Front | 732 | empty | empty |
| Side | 462 | 728–807 | 729–806 |
| Side | 463 | 728–807 | 728–807 |
| Side | 472 | 718–817 | 718–817 |
| Side | 532 | 678–857 | 678–857 |
| Side | 542 | 678–857 | 678–857 |
| Side | 552 | 678–857 | 678–857 |
| Side | 581 | 678–877 | 678–877 |
| Side | 602 | 698–847 | 698–857 |
| Side | 632 | 728–827 | 728–828 |
| Side | 641 | 728–827 | 728–818 |
| Side | 642 | 728–817 | 728–818 |
| Side | 651 | 728–817 | 728–797 |
| Side | 652 | 728–797 | 728–797 |
| Side | 661 | 728–797 | 718–807 |
| Side | 662 | 728–807 | 718–807 |
| Side | 671 | 728–807 | 718–807 |
| Side | 712 | 718–807 | 718–807 |
| Side | 721 | 718–807 | 718–807 |
| Side | 722 | 718–807 | 718–807 |
| Side | 730 | 718–807 | 736–737 |
| Side | 731 | 718–807 | empty |
| Side | 732 | empty | empty |
| Back | 462 | 1218–1277 | 1225–1276 |
| Back | 463 | 1218–1277 | 1217–1277 |
| Back | 472 | 1198–1297 | 1198–1297 |
| Back | 532 | 1158–1337 | 1158–1337 |
| Back | 542 | 1158–1337 | 1157–1337 |
| Back | 552 | 1148–1347 | 1147–1347 |
| Back | 581 | 1148–1347 | 1147–1347 |
| Back | 602 | 1178–1317 | 1177–1317 |
| Back | 632 | 1208–1287 | 1207–1287 |
| Back | 641 | 1208–1287 | 1217–1281 |
| Back | 642 | 1218–1277 | 1217–1277 |
| Back | 651 | 1218–1277 | 1217–1277 |
| Back | 652 | 1218–1277 | 1217–1277 |
| Back | 661 | 1218–1277 | 1207–1287 |
| Back | 662 | 1208–1287 | 1207–1287 |
| Back | 671 | 1208–1287 | 1207–1287 |
| Back | 712 | 1208–1287 | 1207–1287 |
| Back | 721 | 1208–1287 | empty |
| Back | 722 | empty | empty |
| Back | 730 | empty | empty |
| Back | 731 | empty | empty |
| Back | 732 | empty | empty |

## Comparison with attempt 2

Byte-exact pixel comparison of the requested preserved front regions (appearance preservation is also assessed visually):

| Region | Pixels unchanged | Total |
|---|---|---|
| Front eyes including whites | 0 | 3000 |
| Front smile region | 0 | 1200 |

## Raw preservation

SHA-256 of `out/fa.png`: `da794e868a610f097ad5905dc64bd59d896b23dc4acc9b6a2a2819677e379b25`. Copied byte-for-byte from the built-in tool output. Measurements only read image pixels. Exactly one image-tool call; no retry.

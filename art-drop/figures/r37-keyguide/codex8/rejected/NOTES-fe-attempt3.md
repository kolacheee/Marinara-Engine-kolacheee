# fe — Attempt 3

**Result: fails the exact BRIEF8 / user block map. Do not treat this sheet as accepted.** Exactly one built-in image-tool call was made in this run. The edit target was `head-guide-key4.png`, with `style-ref-r26.png` attached only for style. BRIEF8, BRIEF6-faces (including fe), and BRIEF7's face rules were read in full. No other design was generated.

`out/fe.png` is the raw 1536×1024 RGB output, copied byte-for-byte, with no resizing, palette snapping, cleanup, or other image modification. A duplicate is retained at `out/rejected/fe-attempt3.png`. The exact submitted prompt is appended under `# Attempt 3` in `out/PROMPTS-fe.md`. SHA-256: `e5a90e464bcc6e3e12ab6d071bdb89793a91df3015bb1abe37afd2a78f8a1620`.

## Measurement method

All coordinates below are inclusive, from the image's top-left. Each required block is 10×10 pixels. The tables inspect every one of the 68 explicitly requested brow, hood, lid, iris, bag, eye-white, and mouth blocks. They report the actual center RGB, nearest palette class at the center, percentage of all 100 pixels nearest the required class, and percentage exactly matching the requested RGB. Nearest-color classification is used only for analysis; no classified or corrected image was saved. It can identify approximate placement, but it does not establish exact compliance. In particular, antialiasing can classify edge pixels as grey or lip color without those pixels being intentional brows or lips.

Reproducible measurements: `out/measure-fe-attempt3.py` and `out/measurements-fe-attempt3.json`. The existing `check8.py` could not run because NumPy is unavailable; the Pillow-only audit also corrects its side eye-white check from x788 to the required x828.

## Findings and honest weaknesses

- **Eye rows improved, exact rendering still fails.** At all nine lid centers, y557, the nearest color is dark. All three eyes have the requested center-sampled pattern `KKK / WKG / GGG` on rows starting y552 / y562 / y572. The iris is therefore no longer one block down. Each eye has one central pupil block, not a second pupil row. Both front eyes have the same non-mirrored glint/pupil pattern. However, the actual colors differ, edges drift, and the entire bottom scanline y581 of the nine green bottom-row blocks classifies as grey rather than green. No full 10×10 mapped block has the exact prescribed RGB throughout.
- **All three eye-white columns are missing.** At x238–247, x328–337, and x828–837, y562–581, every required block center is skin, not white. The small white sliver at x247 in the upper left-eye-white block is spill from the glint, not the required two-block white column. There is no white between the front irises and nose. There are also 31 green/white-classified pixels outside the combined allowed green/white regions, mostly small edge spill; their joint bounding box is x278–797, y562–580. This count does not substitute for checking each color's correct location, which the full table does separately.
- **Brows are approximately one row tall, but not exact rectangles.** All nine brow block centers are grey at y537; the y547 row is skin shadow rather than a second brow row. The main left brow occupies approximately x246–278, the right x298–329, and the side x797–828 around y532–540, exceeding the permitted horizontal edges by 1–2 pixels. The required final scanline y541 is skin at the mapped blocks. These are not exact three-block-by-one-block bars. Subpixel grey edge artifacts also occur elsewhere, as recorded in the JSON; they should not be mistaken for deliberately drawn extra brows.
- **Hood and bag shadows occupy the intended rows at block centers.** All three eye widths have shadow-class centers at y547 and y587. The colors are not #a16353: for example, (253,547) is #b76b52 and (253,587) is #b76d56. The hood shading also spills horizontally beyond some prescribed columns. The face reads tired without shifting the iris row, but exact flat-color cells were not achieved.
- **Front mouth is still too low and too short for the explicit attempt-3 map.** Required x258–317, y602–611; all six block centers on y607 are skin. The visible lip core instead lies at x268–307, y612–618, with edge pixels at y611 and y619. Thus the intended six-block line became approximately four blocks and shifted down about one block. It remains horizontally centered near x288. Four-block width alone is allowed by BRIEF8, but not by this attempt's explicit six-block map and prompt; its wrong row fails both.
- **Side mouth is too low and 20 pixels too far left.** Required x828–847, y602–611; at (833,607) there is skin shadow and at (843,607) dark profile outline. The visible lip core is x808–827, y612–618, with edge pixels near y611/y619. It misses both the required columns and row.
- **Front chin extends below the jaw line.** The guide's front head ends at y641, with neck beginning y642. The output keeps lower-face base skin at x268–307 through approximately y650; the deep under-chin band begins around y651–652. At y647 the outer face/outline occupies x248–327, while the guide neck occupies only x258–317. This extends the face about one block down and widens the upper neck region. The cheek-to-chin taper is present, but the jaw/neck junction is wrong. The side jaw/neck transition is also altered: at y657 output dark outline appears at x798–807 where the guide is background, beyond its narrower upper-stub mask.
- **Exact palette and flat background fail badly.** The raw image has 28,358 distinct RGB colors. 1,572,812 of 1,572,864 pixels (99.9967%) are outside the allowed exact palette, including the background. There are zero exact #ff00ff pixels. In the clear background y0–449 the dominant RGB is #fc03fa, with many close variants. For example, an intended green block center at (273,567) is #2fb23d instead of #20c040. Softened edges, varying colors within nominal blocks, and textured shading violate the hard, uniform 10×10 grid requirement. Only 52 pixels anywhere equal any allowed palette color, and zero of the 68 mapped blocks are exact full-block matches.
- **Layout broadly retained, silhouette and neck masks not exact.** The three views remain front/right-facing side/back, at the same top y462 and nearly the guide's positions. Nearest-background segmentation gives the bounds below; all output foreground stays within a 10-pixel expansion of the complete guide silhouettes. This does not excuse the stricter ear, skull, jaw, or neck rules. All three rightmost extents reach one pixel beyond the guide, and the neck bottoms are approximately one pixel short, with blended edges. The lower necks have side outlines and no continuous dark bottom border, but their exact masks and flat colors are not preserved.
- **Design content largely retained.** The sheet shows one bald middle-aged man with a lean taper, narrow chin, low brows, tired eyes, and straight closed mouth. No hair, beard, stubble, hat, body, shoulders, props, or text was added; the back has no face. No yellow/olive pixels were detected by nearest-palette classification. Cheeks use mostly modest skin shadow rather than large dark hollow blocks. Skull shading is simple in broad shape but mottled in actual pixels. Front nose definition is very weak. Front features have matching block-center arrangements except for the deliberately identical rather than mirrored glints, but exact RGB symmetry is not preserved.

| View | Guide whole-sprite bounds | Raw result bounds | Foreground pixels outside original guide |
|---|---|---|---:|
| Front | x188–387, y462–721 | x188–388, y462–720 | 322 |
| Side | x678–877, y462–731 | x678–878, y462–730 | 171 |
| Back | x1148–1347, y462–721 | x1148–1348, y462–720 | 99 |

## Every requested block

Legend: `B` brow #3a3a40; `s` shadow #a16353; `K` lid/pupil #24161f; `W` white #ffffff; `G` green #20c040; `R` lip #a04848; `S` base skin #dfab7d. The optional brow alternate #6e6e78 was allowed by the brief, but the exact submitted prompt chose #3a3a40. “Approx %” counts pixels nearest the requested class; “Exact %” counts pixels of precisely the requested RGB. **54/68 centers have the expected class, but 0/68 full blocks pass exact color and coverage.**

| Feature | x range | y range | Expected | Center class | Actual center RGB | Approx % | Exact % |
|---|---|---|---|---|---|---:|---:|
| Front left brow | 248–257 | 532–541 | B | B | #464241 | 81 | 0 |
| Front left brow | 258–267 | 532–541 | B | B | #424241 | 90 | 0 |
| Front left brow | 268–277 | 532–541 | B | B | #424442 | 84 | 0 |
| Front left hood | 248–257 | 542–551 | s | s | #b76b52 | 100 | 0 |
| Front left hood | 258–267 | 542–551 | s | s | #b56a50 | 100 | 0 |
| Front left hood | 268–277 | 542–551 | s | s | #b5684f | 100 | 0 |
| Front left lid | 248–257 | 552–561 | K | K | #301422 | 90 | 0 |
| Front left lid | 258–267 | 552–561 | K | K | #311322 | 100 | 0 |
| Front left lid | 268–277 | 552–561 | K | K | #27111d | 100 | 0 |
| Front left iris top | 248–257 | 562–571 | W | W | #fffefe | 100 | 12 |
| Front left iris top | 258–267 | 562–571 | K | K | #2f0f1e | 83 | 0 |
| Front left iris top | 268–277 | 562–571 | G | G | #2fb23d | 100 | 0 |
| Front left iris bottom | 248–257 | 572–581 | G | G | #46b14c | 90 | 0 |
| Front left iris bottom | 258–267 | 572–581 | G | G | #40ab44 | 90 | 0 |
| Front left iris bottom | 268–277 | 572–581 | G | G | #36ac42 | 90 | 0 |
| Front left bag | 248–257 | 582–591 | s | s | #b76d56 | 99 | 0 |
| Front left bag | 258–267 | 582–591 | s | s | #b46b54 | 100 | 0 |
| Front left bag | 268–277 | 582–591 | s | s | #b86c57 | 100 | 0 |
| Front left eye white | 238–247 | 562–571 | W | S | #e1a471 | 10 | 9 |
| Front left eye white | 238–247 | 572–581 | W | S | #dfa76a | 0 | 0 |
| Front right brow | 298–307 | 532–541 | B | B | #454642 | 82 | 0 |
| Front right brow | 308–317 | 532–541 | B | B | #444543 | 80 | 0 |
| Front right brow | 318–327 | 532–541 | B | B | #494646 | 80 | 0 |
| Front right hood | 298–307 | 542–551 | s | s | #b76c52 | 99 | 0 |
| Front right hood | 308–317 | 542–551 | s | s | #b1664e | 100 | 0 |
| Front right hood | 318–327 | 542–551 | s | s | #b1674f | 100 | 0 |
| Front right lid | 298–307 | 552–561 | K | K | #311622 | 90 | 0 |
| Front right lid | 308–317 | 552–561 | K | K | #321423 | 100 | 0 |
| Front right lid | 318–327 | 552–561 | K | K | #2b161e | 92 | 0 |
| Front right iris top | 298–307 | 562–571 | W | W | #ffffff | 99 | 9 |
| Front right iris top | 308–317 | 562–571 | K | K | #270d18 | 82 | 0 |
| Front right iris top | 318–327 | 562–571 | G | G | #35b93c | 91 | 0 |
| Front right iris bottom | 298–307 | 572–581 | G | G | #3fb047 | 90 | 0 |
| Front right iris bottom | 308–317 | 572–581 | G | G | #3dac43 | 90 | 0 |
| Front right iris bottom | 318–327 | 572–581 | G | G | #39ad42 | 90 | 0 |
| Front right bag | 298–307 | 582–591 | s | s | #b86b58 | 100 | 0 |
| Front right bag | 308–317 | 582–591 | s | s | #b36954 | 100 | 0 |
| Front right bag | 318–327 | 582–591 | s | s | #b76c56 | 100 | 0 |
| Front right eye white | 328–337 | 562–571 | W | S | #dea26b | 0 | 0 |
| Front right eye white | 328–337 | 572–581 | W | S | #dea36c | 0 | 0 |
| Side brow | 798–807 | 532–541 | B | B | #444342 | 80 | 0 |
| Side brow | 808–817 | 532–541 | B | B | #42413f | 80 | 0 |
| Side brow | 818–827 | 532–541 | B | B | #40403f | 80 | 0 |
| Side hood | 798–807 | 542–551 | s | s | #b96d55 | 92 | 0 |
| Side hood | 808–817 | 542–551 | s | s | #b86c52 | 100 | 0 |
| Side hood | 818–827 | 542–551 | s | s | #bb6f55 | 92 | 0 |
| Side lid | 798–807 | 552–561 | K | K | #311621 | 90 | 0 |
| Side lid | 808–817 | 552–561 | K | K | #331422 | 100 | 0 |
| Side lid | 818–827 | 552–561 | K | K | #2d141f | 100 | 0 |
| Side iris top | 798–807 | 562–571 | W | W | #fdfcfc | 95 | 15 |
| Side iris top | 808–817 | 562–571 | K | K | #321221 | 82 | 0 |
| Side iris top | 818–827 | 562–571 | G | G | #35ae3e | 97 | 0 |
| Side iris bottom | 798–807 | 572–581 | G | G | #3eaf45 | 90 | 0 |
| Side iris bottom | 808–817 | 572–581 | G | G | #3dae41 | 90 | 0 |
| Side iris bottom | 818–827 | 572–581 | G | G | #3daf41 | 90 | 0 |
| Side bag | 798–807 | 582–591 | s | s | #b66c58 | 100 | 0 |
| Side bag | 808–817 | 582–591 | s | s | #b86d57 | 100 | 0 |
| Side bag | 818–827 | 582–591 | s | s | #b86c58 | 100 | 0 |
| Side eye white | 828–837 | 562–571 | W | S | #e2a670 | 0 | 0 |
| Side eye white | 828–837 | 572–581 | W | S | #e1a56c | 0 | 0 |
| Front mouth | 258–267 | 602–611 | R | S | #e1a872 | 0 | 0 |
| Front mouth | 268–277 | 602–611 | R | S | #e4a973 | 4 | 0 |
| Front mouth | 278–287 | 602–611 | R | S | #e2a46f | 10 | 0 |
| Front mouth | 288–297 | 602–611 | R | S | #e2a771 | 10 | 0 |
| Front mouth | 298–307 | 602–611 | R | S | #e1a671 | 10 | 0 |
| Front mouth | 308–317 | 602–611 | R | S | #e0a672 | 0 | 0 |
| Side mouth | 828–837 | 602–611 | R | s | #b16550 | 0 | 0 |
| Side mouth | 838–847 | 602–611 | R | K | #2f121c | 0 | 0 |

No second image call or corrective edit was made. This raw attempt is retained for review despite the failures above.

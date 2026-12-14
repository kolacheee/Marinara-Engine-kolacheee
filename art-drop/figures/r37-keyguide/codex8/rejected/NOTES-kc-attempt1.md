# kc — Attempt 1 audit

**Result: fails the strict BRIEF8 / placement-map requirements.** Saved as requested, without a retry or any image cleanup. Exactly one built-in image-tool call was made, editing `head-guide-key4.png` with `style-ref-r26.png` as style only and `feature-map-key4.png` as the third, placement reference. BRIEF8.md, BRIEF6-faces.md and BRIEF7.md were read in full. Only kc was generated.

## Raw file and method

`kc.png` is the byte-for-byte raw output, copied from the tool result. It is RGB, 1536 × 1024. No resizing, palette snapping, recolouring or cleanup was performed.

All coordinates below are inclusive, zero-based image pixels. Exact-colour counts inspect the actual file. Because its colours drift, geometry is also reported by nearest required RGB palette colour (squared Euclidean RGB distance). This classification is measurement only; it does not change the image. It can classify dark green as grey, or brown edge pixels as lip red, so it is not a semantic segmentation. Anatomical descriptions below are visually cross-checked, and isolated classified pixels are not treated as actual lips or brows. A centre-pixel match is not a block pass.

48 required blocks were checked: 27 eye-square blocks, six eye-white blocks, nine brow blocks and six mouth blocks. **0/48 blocks match their required exact colour throughout; 0/48 are uniform RGB blocks; 0/48 match even the required nearest-colour class throughout.** 46/48 block centres have the expected nearest class, which conceals the edge shifts and colour errors.

## Critical placement findings

- **Brows fail.** Required front x248–277 and x298–327, side x798–827, all y532–541. Measured grey-class regions are front left x240–275, front right x302–335 and side x798–836, all spanning y533–542. At y537 their widths are 36, 34 and 39 pixels rather than 30. The left brow extends eight pixels left of its bar; the right extends eight pixels beyond its bar; the side extends nine pixels beyond its bar. All start one row too low and spill into y542. They are not raised brows at the permitted y522–531.
- **Eye rows fail exact registration.** At y552 the front eye-square positions still contain skin; the dark lid begins around y554. White/glint and upper green begin at y564 instead of y562; the lower green row is around y574–583 instead of y572–581. At y562, much of each intended glint/iris row is still dark lid. Green and white continue through y583, two pixels below the permitted eye squares.
- **Pupil width is improved but not compliant.** At y567 the front left dark pupil core is x259–267 (nine pixels), versus required x258–267; front right is x312–320 (nine pixels), versus x308–317; side is x809–817, versus x808–817. These cores are not two full blocks wide, but they are displaced and not uniform 10×10 blocks. The right pupil intrudes three pixels into the required green block. The top-right front green regions are x268–275 and x322–326 at y567, not the full required x268–277 and x318–327. The side top-right intended green block has centre RGB #175f1b, a dark green closer to the allowed dark grey than to #20c040; it is not an extra black pupil block, but it fails the required bright green and visually reads too dark.
- **Lower iris rows are incomplete and shifted.** At y577 green-class runs are front left x248–276, front right x302–328, side x798–826. Required runs are x248–277, x298–327 and x798–827. They are approximately 29, 27 and 29 pixels wide, not exact 30-pixel rows. Their RGB values also vary.
- **Eye-white restrictions fail.** At y577 the front outer columns are approximately x239–247 and x329–337 instead of x238–247 and x328–337. The side has the required noseward white around x828–836, but also an extra white column x789–797 on the opposite side, forbidden by the map. At y567 side white runs x790–807 (extra column joined to glint) and x827–836. The measurement finds 323 white-class and 176 green-class pixels outside their permitted map regions; some are edge/colour-classification artefacts, while the extra side white column is a clear structural error. No broad extra white region appears in the front nose bridge.
- **Mouth placement fails, though it is not a full block too low.** Required lips start at y602, covering front x268–307 and side x828–847, and stay within y602–611 for this closed smile. At y602 the front mouth bar is skin and the side bar is mostly skin. The visible front lip region begins around y604 at the raised corner, with its main run x261–314 at y607 and x269–306 at y610–613. Thus it overlaps the bar only partly, extends two pixels below it and does not start at y602. Front width remains within the broader BRIEF8 allowance x258–317, but fails the exact red placement-map extent. Side lips begin around y605, with x820–836 at y607 and x827–836 at y609–613; dark red/brown extends toward x846. It also spills below y611 and is shifted left, rather than filling the two red map blocks. Only 45/100 and 9/100 pixels of the two side mouth blocks are closest to lip red.
- **Nose is above the mouth bar.** The front snub-nose shadow is around x287–296, y597–599 and is gone at y600; it does not occupy y602–611. This part is directionally correct, although its small details do not follow the 10-pixel grid.

## Other BRIEF8 and inherited face checks

- **Character:** clearly a bald, youthful boy with freckles, a small nose and closed smile. The heart-shaped taper is present, but the chin reads fairly broad/flat rather than distinctly pointed. The smile is only subtly lopsided. Freckles are numerous small sub-block marks (for example x234–238 and x253–257 at y597), violating the consistent 10×10-block requirement.
- **Views/content:** front, right-facing side and back remain in the correct order. No hair, beard, stubble, hat, body, shoulders, clothes or props. Back has ears and no face. Entire skulls and neck stubs are painted; no visible yellow placeholder areas remain. Exact #967800 olive and #fadc00 guide yellow counts are zero. This does not certify every generated hue: the brows are noticeably warmer/greener than the specified neutral greys.
- **Canvas/placement:** correct 1536×1024 size; top of all three sprites remains y462. Approximate foreground bounds: front x188–387/y462–720 versus guide y462–721; side x678–876/y462–725 versus guide x678–877/y462–731; back x1149–1347/y462–720 versus guide x1148–1347/y462–721. Thresholded foreground has zero pixels beyond the whole guide silhouette expanded by ten pixels. This supports the one-block outer-size limit, but does not mean exact skull/neck outlines were preserved.
- **Jaw:** front face skin extends through y642 and changes to the under-chin dark band at y643 (centre x288); guide neck begins at y642. Therefore the transition is about one pixel too low. Side jaw outline at x800 occupies approximately y643–652, versus the guide transition band around y642–651. No entire extra chin block was added, but exact registration fails.
- **Necks:** shadow bands beneath the jaw, lighter lower necks, side outlines and no continuous dark bottom outline are present. No intentional neck dot, dimple or crease is visible. Front bottom ends at y720 instead of y721. Side lower neck at y700 is x719–807 instead of x718–807 and ends y725 instead of y731, six pixels too short; its wider lower section begins around y665 instead of y672. Back lower neck is x1209–1287 instead of x1208–1287 and ends y720 instead of y721. The exact stub footprint requirement fails.
- **Symmetry:** overall front silhouette is roughly balanced, but eye/brow positions and widths differ as measured above. The left pupil core midpoint is x263 while the right is x316; they are not equidistant from x288. Intentional identical glint orientation is retained approximately. Exact front symmetry is not achieved; shading and freckles are also asymmetric.
- **Cheeks/skull:** skulls have a calm single broad highlight and no veins or skull wrinkles. There are no obvious hollow-cheek blocks. However the right lower cheek/jaw has a reddish dark band around x328–334/y621–631, and the back/right head shadow is broad. Their colours do not meet the exact #a16353 cheek-shadow rule. Skin shading contains many intermediate colours and subtle texture.
- **Palette/background/grid fail strongly.** The image has 33,786 distinct RGB colours. Only 144 pixels belong to the allowed exact palette, all #ffffff; there are zero exact #20c040, #24161f, brow-grey, lip-red, skin-palette or #ff00ff pixels. Most common background colour is #fb04fa (477,262 pixels), rather than #ff00ff; (0,0) is #f00ef0 and (100,100) is #fb04fa. Background is not truly flat. Edge blends and intrablock colour variation occur throughout. The output resembles coarse pixel art visually but is not hard, uniform 10×10 pixel art.

## Block-by-block audit

K = #24161f dark lid/pupil; W = #ffffff; G = #20c040; AB = either #3a3a40 or #6e6e78 brow grey; R = #a04848 lip red. “Exact” counts only the required literal RGB value(s). “Nearest” counts pixels closest to the required class among the allowed palette, not exact correctness. Each row is one required 10×10 block, including each of the two vertically stacked outer-white blocks. All 48 blocks fail full exact compliance.

| Feature | Pixel bounds (inclusive) | Required | Centre RGB / class | Exact pixels / 100 | Nearest-class pixels / 100 |
|---|---|---|---|---:|---:|
| front left eye | x248–257, y552–561 | K | #190d0e / K | 0 | 80 |
| front left eye | x258–267, y552–561 | K | #201012 / K | 0 | 80 |
| front left eye | x268–277, y552–561 | K | #190c0d / K | 0 | 64 |
| front left eye | x248–257, y562–571 | W | #fefefe / W | 22 | 80 |
| front left eye | x258–267, y562–571 | K | #15090b / K | 0 | 92 |
| front left eye | x268–277, y562–571 | G | #188922 / G | 0 | 64 |
| front left eye | x248–257, y572–581 | G | #1bc03e / G | 0 | 75 |
| front left eye | x258–267, y572–581 | G | #1bc03c / G | 0 | 80 |
| front left eye | x268–277, y572–581 | G | #18c541 / G | 0 | 82 |
| front left outer white | x238–247, y562–571 | W | #fffefe / W | 14 | 72 |
| front left outer white | x238–247, y572–581 | W | #fefefd / W | 5 | 90 |
| front left brow | x248–257, y532–541 | AB | #61645d / B | 0 | 90 |
| front left brow | x258–267, y532–541 | AB | #5f615c / B | 0 | 90 |
| front left brow | x268–277, y532–541 | AB | #62675f / B | 0 | 72 |
| front right eye | x298–307, y552–561 | K | #100a0e / K | 0 | 48 |
| front right eye | x308–317, y552–561 | K | #160b0d / K | 0 | 80 |
| front right eye | x318–327, y552–561 | K | #201413 / K | 0 | 80 |
| front right eye | x298–307, y562–571 | W | #fefcfc / W | 7 | 48 |
| front right eye | x308–317, y562–571 | K | #200e16 / K | 0 | 64 |
| front right eye | x318–327, y562–571 | G | #0a7c13 / G | 0 | 37 |
| front right eye | x298–307, y572–581 | G | #1cc244 / G | 0 | 48 |
| front right eye | x308–317, y572–581 | G | #16c139 / G | 0 | 80 |
| front right eye | x318–327, y572–581 | G | #15c93a / G | 0 | 92 |
| front right outer white | x328–337, y562–571 | W | #fffffe / W | 23 | 72 |
| front right outer white | x328–337, y572–581 | W | #fcfffc / W | 3 | 90 |
| front right brow | x298–307, y532–541 | AB | #5f5f5d / B | 0 | 54 |
| front right brow | x308–317, y532–541 | AB | #5e6059 / B | 0 | 90 |
| front right brow | x318–327, y532–541 | AB | #63655d / B | 0 | 90 |
| side eye | x798–807, y552–561 | K | #130a0b / K | 0 | 80 |
| side eye | x808–817, y552–561 | K | #1b0e10 / K | 0 | 80 |
| side eye | x818–827, y552–561 | K | #1a1011 / K | 0 | 80 |
| side eye | x798–807, y562–571 | W | #fffffe / W | 32 | 80 |
| side eye | x808–817, y562–571 | K | #190a0f / K | 0 | 91 |
| side eye | x818–827, y562–571 | G | #175f1b / A | 0 | 0 |
| side eye | x798–807, y572–581 | G | #18c33c / G | 0 | 80 |
| side eye | x808–817, y572–581 | G | #16c035 / G | 0 | 80 |
| side eye | x818–827, y572–581 | G | #12c337 / G | 0 | 73 |
| side outer white | x828–837, y562–571 | W | #ffffff / W | 18 | 72 |
| side outer white | x828–837, y572–581 | W | #fdfdfd / W | 6 | 90 |
| side brow | x798–807, y532–541 | AB | #5f5e59 / B | 0 | 90 |
| side brow | x808–817, y532–541 | AB | #5e615b / B | 0 | 90 |
| side brow | x818–827, y532–541 | AB | #5d605a / B | 0 | 90 |
| front mouth | x268–277, y602–611 | R | #b9413a / R | 0 | 48 |
| front mouth | x278–287, y602–611 | R | #a83d36 / R | 0 | 50 |
| front mouth | x288–297, y602–611 | R | #ab4035 / R | 0 | 50 |
| front mouth | x298–307, y602–611 | R | #ad473a / R | 0 | 48 |
| side mouth | x828–837, y602–611 | R | #a33c31 / R | 0 | 45 |
| side mouth | x838–847, y602–611 | R | #5d1013 / d | 0 | 9 |

## Files and reproducibility

- `PROMPTS-kc.md` records the exact submitted prompt under `Attempt 1`.
- `measure-kc.py` performs the primary read-only analysis and writes `measurements-kc.json` and `kc-block-table.md`.
- `measurements-kc-extra.json` records supplementary row runs and raw RGB samples. Classified row runs include non-feature edge pixels; the narrative above distinguishes these from the visible features.
- Raw PNG SHA-256: `1c1ec172972567ed244dc0b8d724dccf99c358488faacfcf83ecd7cd1966a09c`.

The raw result is retained at `out/kc.png` despite these failures because this run was explicitly limited to exactly one image-tool attempt. No second call or post-generation correction was made.

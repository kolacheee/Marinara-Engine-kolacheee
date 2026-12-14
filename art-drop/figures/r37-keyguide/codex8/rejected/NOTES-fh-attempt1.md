# fh — Attempt 1 notes

**Result: not compliant with BRIEF8's exact placement and pixel-art rules.** Exactly ONE built-in image-tool edit was made. The raw result is retained as `out/fh.png`, as requested, without resizing, palette snapping, cleanup, or a retry. Only fh was generated. BRIEF8.md, BRIEF6-faces.md and BRIEF7.md were read in full. The prompt and all three image roles are recorded in PROMPTS-fh.md.

## Raw-file verification

- Canvas: 1536×1024, RGB.
- SHA-256: `5f77bbcfb9f8bac92a2b392924ea63a6e513fb439672a39466c0765e78d6d329`.
- SHA-256 matches the image-tool source file byte for byte.
- Edit target was head-guide-key4.png, with style-ref-r26.png second (style only) and feature-map-key4.png third (placement only). No key3 input was used.
- No further image-tool call was made despite the failures below; the user's one-attempt limit overrides the briefs' retry instructions.

## Measurement method

All coordinates below are inclusive, original-resolution image pixels, origin at upper left. Each prescribed block is inspected over ALL 100 pixels; centre samples alone are not treated as exact success. The table gives both exact RGB matches and nearest-palette-class matches. Nearest classification uses squared RGB distance to the permitted palette and is a diagnostic only: it does not modify the PNG and does not prove exact colour, geometry, or semantic identity. For example, nose and ear shading can classify as lip red.

Classes: K = #24161f outline/lid/pupil; G = #20c040 green; W = #ffffff; A/B = permitted brow greys #3a3a40/#6e6e78; R = #a04848 lip; L = #ecc69f; S = #dfab7d; s = #a16353; d = #673333; M = #ff00ff. AB allows either brow grey. Raw data and the read-only measurement script are measurements-fh.json and measure-fh.py.

Of 48 mapped blocks (33 eye/white, 9 brow, 6 mouth), 42 have the expected class at their centre. All six mouth centres fail. **Zero of 48 blocks contain 100/100 pixels of the required exact colour(s); only one block has 100/100 pixels of the expected nearest class. Zero mapped blocks are a single uniform RGB colour.**

## The three recurring errors

1. **Pupil width: approximate improvement, exact failure.** All three eye centre matrices are KKK / WKG / GGG. Green remains in the iris top-right block and the full bottom row at block centres; none has a second pupil-sized dark block. At y567, nearest-dark pupil runs are front left x257–265 (required x258–267), front right x308–317 (required x308–317), side x807–815 (required x808–817). These are 9, 10 and 9 image pixels wide, not exact uniform 10×10 squares. The intended pupil rectangles have only 68%, 79% and 64% nearest-dark coverage respectively.
2. **Brows: fail, longer than the bars and partly below them.** At y537 the left brow is x233–276 rather than x248–277; right brow x297–341 rather than x298–327; side brow x785–835 rather than x798–827. They are 44, 45 and 51 pixels wide on that scanline, instead of 30. Left grey appears through y545, right through y546, side through y545, below the required y541 lower edge. Broad bars also read less sparse than requested. The single isolated grey-class pixel at (376,530) in the JSON is classification noise near the silhouette, not part of the brow.
3. **Mouth: fail, still too low.** The visible front lip band has nearest-red pixels at x265–306, y619–626, instead of x268–307, y602–611. At y623 its main red run is x265–306. The side main lip band is also near y619–626 (at y623, x809–834 with an isolated pixel at x836), instead of x828–847, y602–611; it is displaced left as well as down. The main bands begin about 17 pixels below the mandated top edge. Additional side red-class pixels reach y631 and are not an allowed extension for this closed mouth. The small red-like areas on the original mouth row are nose shading/contours, not a correctly placed lip band. Front target mouth blocks contain only 2%, 19%, 29%, 6% nearest lip colour; side only 9%, 25%. No target mouth pixel is exact #a04848.

## Eyes and feature positions

- Front-left lid at y557 runs x247–275 versus required x248–277. Right lid runs x298–327, matching that scanline's width; side runs x796–824 versus x798–827.
- All irises finish at approximately y580, not y581. At y581 none of the eye regions contains nearest-green or nearest-white pixels. Green/white first appear at y561, a row above the permitted iris/white start y562.
- At y567, the left green top-right run is x267–275 instead of x268–277; right x318–327 is correct on that scanline; side x817–825 instead of x818–827. Green remains visibly present; the previous two-block pupil problem is not the primary failure here.
- At y577, lower green rows are left x247–275, right x299–327, side x796–825. Required runs are x248–277, x298–327, x798–827.
- Outer whites are on the correct *sides*, including toward the nose in profile. At y577: left x238–245 rather than x238–247, right x328–336 rather than x328–337, side x826–835 rather than x828–837. No front inner-white column was visually added.
- Nearest-colour analysis finds 132 green pixels and 111 white pixels outside the prescribed green/white rectangles, mostly from shifted edges. The full block table below shows coverage rather than concealing these boundary errors.
- The front nose base visibly occupies part of the mouth zone. For example, x281–298 at y605 classifies red, with nose/shadow at the central mouth-block centres (283,607) and (293,607). The long nose does not clearly terminate above y600 as required.

## Other BRIEF8 / face rules

- **Subject and view order:** qualitatively correct elderly bald man; front, right-facing side, back. Thin narrowing face, long nose, forehead and mouth-side age lines, pressed-flat lips. No head hair, beard, stubble, hat, body, shoulders, clothing, props, or labels. Back has no face.
- **Cheeks:** no large black hollow-cheek patches are apparent. Small modelling and age lines are present, although there is more edge/detail noise than a calm 10×10 treatment permits. Dark-class runs such as x220–228 and x343–354 at y617 are near the jaw/cheek boundary and should not be misreported as isolated hollow-cheek blocks.
- **Palette and flat background: fail.** The raw result has 34,314 distinct RGB colours, with just 165 of 1,572,864 image pixels exactly matching any permitted palette entry. The dominant background is #fc03fa (702,596 pixels), not #ff00ff, with numerous near-magenta variants. Eye, skin, brow and outline colours likewise drift. This is not a palette-exact game sprite.
- **Yellow/olive removed:** zero exact #fadc00 and #967800 pixels; visually the heads and necks are skin rather than yellow/olive. This narrow exact-colour check does not claim exhaustive detection of every possible yellow-like hue.
- **Grid: fail.** None of the 48 mapped rectangles is uniform. Eyes have 1–2 pixel displacement and variable edges; brows and forehead lines use widths/heights smaller than full 10-pixel grid blocks. Surface colour variation and softened boundaries violate the no-gradient/no-antialiasing requirement.
- **Skull placement:** broadly retained, not pixel-exact. Foreground bounds (nearest-palette background separation) are front x187–387/y463–720 versus guide x188–387/y462–721; side x677–879/y463–727 versus guide x678–877/y462–731; back x1149–1347/y463–720 versus guide x1148–1347/y462–721. All skull tops moved down about one image pixel. A separate binary foreground check found zero pixels more than 10 pixels beyond the complete guide silhouette (Chebyshev distance); this checks the overall envelope, not head-versus-neck anatomy.
- **Chin/jaw line: fail at least in front.** The guide's front chin/neck boundary is y642. At x288 the output is still base skin at y644 and has dark chin outline at y650, y653 and y656. The chin therefore extends below the required boundary, rather than only adding the permitted neck shadow beneath a correctly placed chin. The same low chin band is evident at x278 and x298. In the side view a dark chin band occurs around x798–808, y650–656; exact original side contour varies by x and the whole side silhouette is not an exact match.
- **Neck dimensions: fail.** Front lower stub is x247–327 through y720 versus guide x248–327 through y721: one pixel left and one pixel short. Side at y720 spans x719–805 versus guide x718–807, and ends at y727 rather than y731. Back lower stub spans x1208–1289 through y720 versus x1208–1287 through y721: two pixels too wide right and one pixel short. Neck shadows and open skin bottoms broadly follow the intent, but their geometry is not exact.
- **Symmetry:** same intended eye pattern in both front eyes, but exact symmetry fails. Excluding the eye area (whose glints must be identical rather than mirrored), nearest-colour classes differ in 4,432 of 14,100 paired foreground-area samples around the guide's pixel-edge axis x288 (pixel mapping x → 575−x). This includes shading differences and is not solely a face-shape metric. Both the brow lengths and the measured eye edges also differ.
- **Skull treatment:** bald with a broad highlight and no white shine or veins; forehead lines are visible for age. However, the colour variation and small non-grid details prevent the required calm, strictly block-based finish.

## Block-by-block audit

Every requested eye, eye-white, brow and placement-map mouth block is listed below. Exact means the literal specified RGB; nearest means diagnostic palette classification. Neither column is a resampled or repaired image.


| Feature | Pixel bounds (inclusive) | Required | Centre RGB / class | Exact pixels / 100 | Nearest-class pixels / 100 |
|---|---|---|---|---:|---:|
| front left eye | x248–257, y552–561 | K | #350927 / K | 0 | 82 |
| front left eye | x258–267, y552–561 | K | #360b27 / K | 0 | 98 |
| front left eye | x268–277, y552–561 | K | #260a1c / K | 0 | 72 |
| front left eye | x248–257, y562–571 | W | #fefdfd / W | 17 | 71 |
| front left eye | x258–267, y562–571 | K | #2c0b1e / K | 0 | 68 |
| front left eye | x268–277, y562–571 | G | #3db04a / G | 0 | 80 |
| front left eye | x248–257, y572–581 | G | #2db346 / G | 0 | 90 |
| front left eye | x258–267, y572–581 | G | #2cb03f / G | 0 | 90 |
| front left eye | x268–277, y572–581 | G | #33b248 / G | 0 | 72 |
| front left outer white | x238–247, y562–571 | W | #fefdfe / W | 19 | 97 |
| front left outer white | x238–247, y572–581 | W | #fdfcfa / W | 9 | 71 |
| front left brow | x248–257, y532–541 | AB | #6f7171 / B | 0 | 60 |
| front left brow | x258–267, y532–541 | AB | #615d5b / B | 0 | 60 |
| front left brow | x268–277, y532–541 | AB | #5b5b58 / B | 0 | 56 |
| front right eye | x298–307, y552–561 | K | #2e0920 / K | 0 | 81 |
| front right eye | x308–317, y552–561 | K | #330924 / K | 0 | 100 |
| front right eye | x318–327, y552–561 | K | #300821 / K | 0 | 90 |
| front right eye | x298–307, y562–571 | W | #ffffff / W | 20 | 78 |
| front right eye | x308–317, y562–571 | K | #2e0b21 / K | 0 | 79 |
| front right eye | x318–327, y562–571 | G | #35ae46 / G | 0 | 99 |
| front right eye | x298–307, y572–581 | G | #31b240 / G | 0 | 85 |
| front right eye | x308–317, y572–581 | G | #28b23c / G | 0 | 90 |
| front right eye | x318–327, y572–581 | G | #29aa41 / G | 0 | 90 |
| front right outer white | x328–337, y562–571 | W | #fefbfb / W | 6 | 90 |
| front right outer white | x328–337, y572–581 | W | #fffefd / W | 12 | 80 |
| front right brow | x298–307, y532–541 | AB | #5c5d60 / B | 0 | 60 |
| front right brow | x308–317, y532–541 | AB | #606361 / B | 0 | 60 |
| front right brow | x318–327, y532–541 | AB | #787578 / B | 0 | 60 |
| side eye | x798–807, y552–561 | K | #2e0921 / K | 0 | 83 |
| side eye | x808–817, y552–561 | K | #370b26 / K | 0 | 98 |
| side eye | x818–827, y552–561 | K | #370b2b / K | 0 | 65 |
| side eye | x798–807, y562–571 | W | #fffefe / W | 28 | 72 |
| side eye | x808–817, y562–571 | K | #270616 / K | 0 | 64 |
| side eye | x818–827, y562–571 | G | #30b346 / G | 0 | 80 |
| side eye | x798–807, y572–581 | G | #2cb33f / G | 0 | 90 |
| side eye | x808–817, y572–581 | G | #2daf3b / G | 0 | 90 |
| side eye | x818–827, y572–581 | G | #2fb740 / G | 0 | 72 |
| side outer white | x828–837, y562–571 | W | #fefefe / W | 11 | 80 |
| side outer white | x828–837, y572–581 | W | #fdfcfc / W | 7 | 72 |
| side brow | x798–807, y532–541 | AB | #747273 / B | 0 | 61 |
| side brow | x808–817, y532–541 | AB | #54575b / B | 0 | 70 |
| side brow | x818–827, y532–541 | AB | #515556 / A | 0 | 64 |
| front mouth | x268–277, y602–611 | R | #e9a274 / S | 0 | 2 |
| front mouth | x278–287, y602–611 | R | #ba6c57 / s | 0 | 19 |
| front mouth | x288–297, y602–611 | R | #b4664b / s | 0 | 29 |
| front mouth | x298–307, y602–611 | R | #e9a074 / S | 0 | 6 |
| side mouth | x828–837, y602–611 | R | #eca67a / S | 0 | 9 |
| side mouth | x838–847, y602–611 | R | #490d26 / K | 0 | 25 |

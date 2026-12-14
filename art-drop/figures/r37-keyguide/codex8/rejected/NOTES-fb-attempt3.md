# fb — Attempt 3 measurement notes

## Outcome

**Fails the requested map.** Exactly ONE built-in image-tool call was made in this run. No retry, resizing, palette snapping, recolouring or cleanup was performed. `out/fb.png` is a byte-for-byte copy of the raw generated PNG. The exact prompt was appended to `out/PROMPTS-fb.md` under `Attempt 3`.

Primary failures:

- Front lips remain at **x268–306, y612–621**, one full block below the required **x268–307, y602–611**. All four required mouth blocks contain skin-like colours. The requested plain chin row contains the lips instead.
- Raised left brow extends to **x238–277, y522–531** (four blocks instead of three); right brow extends to **x298–336, y532–541**; side brow extends to **x788–827, y532–540**. Thus all three retain an extra block. No grey median remains in the previous stray block x228–237/y532–541.
- Front eyes retain the intended DDD/WDG/GGG semantic arrangement and one-block pupils. Their actual RGB values do not match the mandated palette.
- Side eye has a white-like bottom-left iris block at **x798–807/y572–581**, which must be green. There is also unwanted pale pink/white at **x788–797/y562–571** behind the eye. The requested noseward white column at x828–837/y562–581 is present.
- Side lips reach the correct y602–611 bar, but lip-like pixels also extend below it to y621 and left into x819–827; the row below is not plain chin skin.

## Method

Coordinates are zero-based, inclusive, on the raw 1536×1024 image. Each table row measures an entire required 10×10 block, not just its centre. “Median” is the rounded per-channel median of its 100 original pixels. The appearance labels are broad colour categories, not palette corrections. Exact counts compare all 100 pixels to the requested hex value (either permitted grey for brows); they are the strict palette test. The raw image has colour noise, so a semantically correct cell can still fail exact pixel compliance. No measured or classified image was written back.

## Eye blocks

D = #24161f; W = #ffffff; G = #20c040.

| Eye / block | x inclusive | y inclusive | Required | Observed median / appearance | Exact pixels / 100 |
|---|---|---|---|---|---|
| Front left r1c1 | 248–257 | 552–561 | D | #200613 / dark | 0 |
| Front left r1c2 | 258–267 | 552–561 | D | #240815 / dark | 0 |
| Front left r1c3 | 268–277 | 552–561 | D | #2e0b1a / dark | 0 |
| Front left r2c1 | 248–257 | 562–571 | W | #fefefe / white-like | 22 |
| Front left r2c2 | 258–267 | 562–571 | D | #2a0a17 / dark | 0 |
| Front left r2c3 | 268–277 | 562–571 | G | #3e993d / green-like | 0 |
| Front left r3c1 | 248–257 | 572–581 | G | #45ac44 / green-like | 0 |
| Front left r3c2 | 258–267 | 572–581 | G | #48ac42 / green-like | 0 |
| Front left r3c3 | 268–277 | 572–581 | G | #46ae43 / green-like | 0 |
| Front left outer white | 238–247 | 562–571 | W | #fefdfe / white-like | 15 |
| Front left outer white | 238–247 | 572–581 | W | #fefafa / white-like | 1 |
| Front right r1c1 | 298–307 | 552–561 | D | #240815 / dark | 0 |
| Front right r1c2 | 308–317 | 552–561 | D | #240816 / dark | 0 |
| Front right r1c3 | 318–327 | 552–561 | D | #260815 / dark | 0 |
| Front right r2c1 | 298–307 | 562–571 | W | #fdfafb / white-like | 7 |
| Front right r2c2 | 308–317 | 562–571 | D | #290917 / dark | 0 |
| Front right r2c3 | 318–327 | 562–571 | G | #38ab3b / green-like | 0 |
| Front right r3c1 | 298–307 | 572–581 | G | #47ad42 / green-like | 0 |
| Front right r3c2 | 308–317 | 572–581 | G | #43ad3e / green-like | 0 |
| Front right r3c3 | 318–327 | 572–581 | G | #3ead3d / green-like | 0 |
| Front right outer white | 328–337 | 562–571 | W | #fefdfc / white-like | 18 |
| Front right outer white | 328–337 | 572–581 | W | #fefcfb / white-like | 6 |
| Side r1c1 | 798–807 | 552–561 | D | #230716 / dark | 0 |
| Side r1c2 | 808–817 | 552–561 | D | #2c091a / dark | 0 |
| Side r1c3 | 818–827 | 552–561 | D | #230814 / dark | 0 |
| Side r2c1 | 798–807 | 562–571 | W | #fefefe / white-like | 24 |
| Side r2c2 | 808–817 | 562–571 | D | #2d0a1c / dark | 0 |
| Side r2c3 | 818–827 | 562–571 | G | #3fb03f / green-like | 0 |
| Side r3c1 | 798–807 | 572–581 | G | #fcfbfa / white-like | 0 |
| Side r3c2 | 808–817 | 572–581 | G | #40b344 / green-like | 0 |
| Side r3c3 | 818–827 | 572–581 | G | #41b241 / green-like | 0 |
| Side outer white | 828–837 | 562–571 | W | #ffffff / white-like | 51 |
| Side outer white | 828–837 | 572–581 | W | #fdfbfc / white-like | 5 |

The two front pupils occupy the intended middle cells x258–267 and x308–317/y562–571; the cells immediately to their right are green-like. No second pupil block is present there. Side pupil is likewise confined semantically to x808–817/y562–571. Side bottom iris is **WGG**, not GGG. Lid-coloured extensions also occupy front x238–247/y552–561, x328–337/y552–561 and side x788–797/y552–561; lashes are allowed outside the eye squares, but these do not excuse the extra side white.

## Brows, mouths and adjacent blocks

B = either #3a3a40 or #6e6e78. L = #a04848. Skin is one of the four specified skin colours.

| Feature / block | x inclusive | y inclusive | Required | Observed median / appearance | Exact allowed pixels / 100 |
|---|---|---|---|---|---|
| Raised left brow | 248–257 | 522–531 | B | #5c5a5c / grey-like | 0 |
| Raised left brow | 258–267 | 522–531 | B | #5d5b5c / grey-like | 0 |
| Raised left brow | 268–277 | 522–531 | B | #5c5c5e / grey-like | 0 |
| Right brow | 298–307 | 532–541 | B | #645e57 / grey-like | 0 |
| Right brow | 308–317 | 532–541 | B | #645d59 / grey-like | 0 |
| Right brow | 318–327 | 532–541 | B | #655e59 / grey-like | 0 |
| Side brow | 798–807 | 532–541 | B | #68605d / grey-like | 0 |
| Side brow | 808–817 | 532–541 | B | #645e5c / grey-like | 0 |
| Side brow | 818–827 | 532–541 | B | #63605d / grey-like | 0 |
| Extra left brow | 238–247 | 522–531 | skin | #5a5a5b / grey-like | 0 |
| Extra right brow | 328–337 | 532–541 | skin | #635d58 / grey-like | 0 |
| Extra side brow | 788–797 | 532–541 | skin | #6a615d / grey-like | 0 |
| Previous stray brow location | 228–237 | 532–541 | skin | #c78969 / skin/shadow-like | 0 |
| Vacated left brow bar | 248–257 | 532–541 | skin | #eaa674 / skin/shadow-like | 0 |
| Vacated left brow bar | 258–267 | 532–541 | skin | #e9a473 / skin/shadow-like | 0 |
| Vacated left brow bar | 268–277 | 532–541 | skin | #eaa574 / skin/shadow-like | 0 |
| Front mouth | 268–277 | 602–611 | L | #eba675 / skin/shadow-like | 0 |
| Front mouth | 278–287 | 602–611 | L | #e8a06f / skin/shadow-like | 0 |
| Front mouth | 288–297 | 602–611 | L | #e9a170 / skin/shadow-like | 0 |
| Front mouth | 298–307 | 602–611 | L | #e7a270 / skin/shadow-like | 0 |
| Front mouth row below | 268–277 | 612–621 | skin | #b73d42 / lip-like | 0 |
| Front mouth row below | 278–287 | 612–621 | skin | #b43941 / lip-like | 0 |
| Front mouth row below | 288–297 | 612–621 | skin | #b73a41 / lip-like | 0 |
| Front mouth row below | 298–307 | 612–621 | skin | #ba3b42 / lip-like | 0 |
| Side mouth | 828–837 | 602–611 | L | #b74048 / lip-like | 0 |
| Side mouth | 838–847 | 602–611 | L | #b5414a / lip-like | 0 |
| Side mouth row below | 828–837 | 612–621 | skin | #b54444 / lip-like | 0 |
| Side mouth row below | 838–847 | 612–621 | skin | #430c1e / dark | 0 |
| Forbidden rear side-eye white | 788–797 | 562–571 | skin | #f6e0e6 / white-like | 0 |
| Side lower-left mouth spill | 818–827 | 612–621 | skin | #cb5d54 / lip-like | 0 |

Colour-category bounds above use these reproducible thresholds within local feature windows: brows 60<R<150, |R−G|<25, |B−G|<25; lips R>120, G<100, B<110, B≥G−10. These bounds describe the coloured core; antialiased edge pixels can extend beyond them. Front lip core contains 389 pixels at y612–621, none at y602–611. Side lip core contains 185 pixels in y602–611 and 156 in y612–621.

## Remaining BRIEF8 / inherited rules

- **Canvas and view order:** 1536×1024, front / right-facing side / back, same overall placement and scale. Three bald heads only; no hair, beard, stubble, shoulders, body, clothes, props or added text. Back has no facial features.
- **Design:** recognisably the same middle-aged woman as the prior attempt, with raised brow, tapered chin, high cheekbones and fine mouth-adjacent lines. Almond impression and wry expression are present, although age detail is restrained. The major defects are placement and colour fidelity.
- **Nose:** front nose shadow at x278–297/y592–601 includes y600–601, so it does not strictly end above y600. It does remain above the required mouth row y602–611.
- **Jaw:** front taper and last chin band remain around y632–641 with neck shadow beginning y642; no obvious front chin extension below the jaw boundary. Side jaw outline remains around y642–651 at its lower corner.
- **Cheeks/skull:** skulls have a single broad light cluster, no white shine or skull wrinkles. Cheek shading is fairly calm, but colours are outside the palette and dark contours remain along the jaw. Exact #a16353-only cheek modelling therefore fails. Front shading is not symmetric, although eye placement is balanced and the left-brow asymmetry is intended.

Silhouette measurements use foreground = NOT (R>180, G<80, B>180), to distinguish heads from the noisy magenta background. Bounds include heads and necks:

| View | Guide bounds (x, y) | Result bounds (x, y) |
|---|---|---|
| Front | x188–387, y462–721 | x188–387, y463–720 |
| Side | x678–877, y462–731 | x678–877, y463–727 |
| Back | x1148–1347, y462–721 | x1149–1347, y463–720 |

The skull tops are one pixel lower; no whole-block enlargement is evident. Ears remain approximately at guide extents. Neck footprint preservation is not exact: front y662 and y712 span x247–327 versus guide x248–327; front/back bottom ends y720 versus guide y721. Side bottom ends y727 versus guide y731 (four pixels short). Back neck at y662/y712 spans x1209–1288 versus guide x1208–1287. Neck bottoms are visually open without a dark horizontal closing outline, and shadow bands sit under the jaw. These small shifts and shortened stubs fail strict same-footprint requirements.

## Exact colour and grid fidelity

- Raw image contains **32,388 distinct RGB colours**, not the specified 11-colour palette.
- Only **151 / 1,572,864 pixels** exactly match any allowed colour; these are all #ffffff. There are zero exact pixels of every other prescribed colour, including #20c040 green and #ff00ff background.
- Most common background colour is #fc03fa (556,293 pixels), not #ff00ff. The background contains many close shades instead of a flat fill.
- No exact #967800 olive remains. No yellow/gold/olive-like pixels were found with R>90, G>70, B<60, G>0.65R; visually all placeholders were painted over.
- Edges read as approximately 10px pixel art, but sub-block colour variations, edge blending and off-grid 1–4px shifts mean hard, uniform 10×10 blocks and exact colours fail.
  - Block x258–267/y562–571 contains 90 distinct RGB values (a flat block should contain one).
  - Block x268–277/y562–571 contains 90 distinct RGB values (a flat block should contain one).
  - Block x248–257/y522–531 contains 58 distinct RGB values (a flat block should contain one).
  - Block x268–277/y612–621 contains 84 distinct RGB values (a flat block should contain one).

## Raw-file verification

- SHA-256: `b2f3ecb04dcf911874356125ba9d2ae343a5f0b38c8a9ba44a0aa04c838240ba`
- Byte comparison against the tool-produced PNG passed.
- The result is retained at the requested `out/fb.png` for review despite failing acceptance. No second attempt or correction was made in this run.

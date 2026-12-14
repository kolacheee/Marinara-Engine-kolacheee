# fa — Attempt 2 measured notes

**Verdict: rejected against the exact BRIEF8/user block map.** Exactly one built-in image-tool edit was made in this run. No retry, resizing, palette snapping, cleanup, or pixel correction was performed. `out/fa.png` is the unmodified raw result, also retained as `out/rejected/fa-attempt2.png`. Prior attempt files are preserved.

Inputs: `head-guide-key4.png` as edit target; `style-ref-r26.png` as style-only reference. All three requested briefs were read in full. Exact prompt appended under `Attempt 2` in `out/PROMPTS-fa.md`.

## Method and limitations

Coordinates are zero-based, inclusive image pixels. Each tested cell is exactly 10×10 pixels. Exact matches compare all 100 RGB pixels with the required hex value. Approximate classification uses Euclidean RGB distance to the specified palette, with olive/yellow included to detect residual guide colors; it is a measurement only, never palette snapping of the image. D=dark #24161f, W=white #ffffff, G=green #20c040, B/b=brow greys, S=skin base, s=skin shadow, d=deep shadow. A nearest-color label is not a pass. Tables include center RGB and approximate label counts to expose mixed cells.

`check8.py` could not run because this Python lacks NumPy. Its source also uses x788 for side eye-white, whereas the required coordinate is x828. Measurements below were made independently with Pillow at the user-specified coordinates.

## Eye map: every prescribed block

Required each square: DDD / WDG / GGG, plus the two outer-white blocks. **None of the 33 required eye/white cells is a fully exact-color 100-pixel block.**

| Eye | x range | y range | Required | Center RGB → nearest | Approximate labels /100 | Exact /100 |
|---|---|---|---|---|---|---|
| Front left | 248–257 | 552–561 | D | #2a0c1b → D | D:91, B:7, d:2 | 0 |
| Front left | 258–267 | 552–561 | D | #340f20 → D | D:100 | 0 |
| Front left | 268–277 | 552–561 | D | #31141f → D | D:87, s:10, B:3 | 0 |
| Front left | 248–257 | 562–571 | W | #fefafa → W | W:87, D:6, B:4, L:3 | 6 |
| Front left | 258–267 | 562–571 | D | #2c0e19 → D | D:88, B:11, G:1 | 0 |
| Front left | 268–277 | 562–571 | G | #389837 → G | G:89, S:10, b:1 | 0 |
| Front left | 248–257 | 572–581 | G | #3bac40 → G | G:100 | 0 |
| Front left | 258–267 | 572–581 | G | #3aaf3a → G | G:100 | 0 |
| Front left | 268–277 | 572–581 | G | #3bb03e → G | G:90, S:10 | 0 |
| Front left | 238–247 | 562–571 | W | #fefcfc → W | W:100 | 9 |
| Front left | 238–247 | 572–581 | W | #fefbf8 → W | W:90, S:7, b:3 | 3 |
| Front right | 298–307 | 552–561 | D | #381223 → D | D:84, d:13, B:3 | 0 |
| Front right | 308–317 | 552–561 | D | #2b0c1c → D | D:100 | 0 |
| Front right | 318–327 | 552–561 | D | #2b0f1b → D | D:100 | 0 |
| Front right | 298–307 | 562–571 | W | #fef9f7 → W | W:94, L:6 | 1 |
| Front right | 308–317 | 562–571 | D | #210a16 → D | D:100 | 0 |
| Front right | 318–327 | 562–571 | G | #234716 → B | D:48, B:42, b:10 | 0 |
| Front right | 298–307 | 572–581 | G | #3ab13e → G | G:94, b:6 | 0 |
| Front right | 308–317 | 572–581 | G | #36af3b → G | G:100 | 0 |
| Front right | 318–327 | 572–581 | G | #30b03a → G | G:97, b:2, S:1 | 0 |
| Front right | 328–337 | 562–571 | W | #fffefe → W | W:99, L:1 | 16 |
| Front right | 328–337 | 572–581 | W | #fffcf8 → W | W:100 | 0 |
| Side | 798–807 | 552–561 | D | #2e0d1e → D | D:81, d:10, b:7, s:1, B:1 | 0 |
| Side | 808–817 | 552–561 | D | #2e0e1c → D | D:90, B:8, d:2 | 0 |
| Side | 818–827 | 552–561 | D | #3a1224 → D | D:100 | 0 |
| Side | 798–807 | 562–571 | W | #fefbfb → W | W:96, L:4 | 9 |
| Side | 808–817 | 562–571 | D | #fdf6f6 → W | W:89, L:11 | 0 |
| Side | 818–827 | 562–571 | G | #300c1e → D | D:100 | 0 |
| Side | 798–807 | 572–581 | G | #fefdfb → W | W:97, L:3 | 0 |
| Side | 808–817 | 572–581 | G | #36af40 → G | G:100 | 0 |
| Side | 818–827 | 572–581 | G | #38ad40 → G | G:100 | 0 |
| Side | 828–837 | 562–571 | W | #e8a772 → S | S:90, s:10 | 0 |
| Side | 828–837 | 572–581 | W | #e7a46e → S | S:100 | 0 |

Approximate center patterns are front left **DDD/WDG/GGG**, front right **DDD/WDB/GGG**, side **DDD/WWD/WGG**. Front-left arrangement is much closer to the requested geometry, but its colors and boundaries are not exact. The front-right top-right iris cell x318–327, y562–571 has 48 dark-class pixels and 42 brow-grey-class pixels, with no green-class pixels: it creates an extra dark pupil-like area. The front eyes therefore differ. Side pupil is displaced right into x818–827, y562–571; the intended pupil x808–817 is white. Side bottom-left iris x798–807, y572–581 is white instead of green. The required side white column x828–837, y562–581 is skin instead of white.

The glint centers now lie within the eye squares in all three views, and the intended front pupil centers occupy the correct single row. This does not resolve the extra dark right-eye cell or the incorrect side-eye layout.

- Nearest-palette green outside its prescribed cells, scanned across all three head/neck regions: 1 pixels; bounding box (267, 571, 267, 571).
- Nearest-palette white outside its prescribed cells, scanned across all three head/neck regions: 186 pixels; bounding box (798, 562, 816, 581).

## Brows: every bar block and adjacent overrun

| View | x range | y range | Center RGB | Exact permitted grey /100 |
|---|---|---|---|---|
| Front left | 238–247 | 532–541 | #6d6664 | 0 |
| Front left | 248–257 | 532–541 | #4b4545 | 0 |
| Front left | 258–267 | 532–541 | #453d3e | 0 |
| Front left | 268–277 | 532–541 | #4a4241 | 0 |
| Front right | 298–307 | 532–541 | #5c4d44 | 0 |
| Front right | 308–317 | 532–541 | #4b4342 | 0 |
| Front right | 318–327 | 532–541 | #463f40 | 0 |
| Front right | 328–337 | 532–541 | #655958 | 0 |
| Side | 798–807 | 532–541 | #544e4d | 0 |
| Side | 808–817 | 532–541 | #4e4847 | 0 |
| Side | 818–827 | 532–541 | #4f3e3f | 0 |
| Side | 828–837 | 532–541 | #826355 | 0 |

Allowed bars are front x248–277 and x298–327, side x798–827, all y532–541. Front-left brow visibly extends into x238–247, and front-right into x328–337: the prior width failure persists on the outer sides. Side brow shades into x828–837 beyond its bar. The broad row placement is correct, but the exact widths/colors are not. No deliberately raised brow is present.

## Mouth and nose

Required front closed mouth: y602–611, within x258–317, centered at x288; the prompt chose x268–307. Required side mouth: x828–847, y602–611. A red-lip diagnostic (R > 1.8×G, 45<G<115, 40<B<110, R>120) was applied only in the mouth regions. This is an approximate localization of the visibly red lips, not an exact lip-color pass.

| View | Cell origin (x,y) | Red-lip diagnostic pixels /100 |
|---|---|---|
| Front | (258,602) | 13 |
| Front | (268,602) | 33 |
| Front | (278,602) | 30 |
| Front | (288,602) | 30 |
| Front | (298,602) | 32 |
| Front | (308,602) | 15 |
| Front | (258,612) | 0 |
| Front | (268,612) | 32 |
| Front | (278,612) | 46 |
| Front | (288,612) | 47 |
| Front | (298,612) | 31 |
| Front | (308,612) | 0 |
| Side | (808,602) | 0 |
| Side | (818,602) | 31 |
| Side | (828,602) | 60 |
| Side | (838,602) | 43 |
| Side | (848,602) | 1 |
| Side | (808,612) | 0 |
| Side | (818,612) | 0 |
| Side | (828,612) | 0 |
| Side | (838,612) | 0 |
| Side | (848,612) | 0 |

- Front red-lip pixels span approximately x265–311, y606–616. Its horizontal span fits BRIEF8’s maximum width, but the closed smile extends five pixels below the permitted y611 bottom and is made of small irregular pixels rather than filled 10px cells. At y612–615 it occupies roughly x270–305; y616 still contains lip pixels x275–298. All four selected bar-cell centers at x273/283/293/303, y607 are skin, rather than lip.
- Side red-lip pixels span approximately x819–848, y604–611. Unlike the reported first attempt, the visibly red mouth no longer extends below y611, but it still extends left of the allowed x828 boundary by nine pixels (and right by one). At (823,607), RGB is #b55041, visibly lip-colored outside the bar; the required centers (833,607) and (843,607) are #b2423f and #ad413d, both wrong versus #a04848.
- Front nose is localized around x278–297, y592–601, with center samples #c37553 and #c27554 at (283,597)/(293,597). Its rendered block/shading reaches y600–601, so the strict requirement that it remain entirely above y600 is not reliably met. Nose and mouth are not conflated, but strict compliance cannot be claimed.

## Sheet, palette, silhouette, neck, and design

- Canvas: **1536×1024, RGB, opaque**. Correct front/right-facing side/back order. No body, clothes, props, hair, beard, stubble, or hat visible. Young bald woman with oval face and closed smile is recognizable; exact eye/lash/brow styling remains weak.
- Palette fails: **31,256 unique RGB colors**; only **61/1,572,864 pixels** exactly match any permitted palette color. The background is not flat #FF00FF: only 3 pixels have that exact value; dominant background is #fc04fa (545,180 pixels).
- Exact guide olive #967800 count: 0; exact guide yellow #fadc00 count: 0. Visually no yellow/olive guide marks remain. No guarantee about every possible near-olive shade is inferred from exact counts.
- The image contains fine color variation and softened/irregular edges within nominal blocks. For example, lid cell x248–257/y552–561 has 91 dark-class, 7 brow-class, and 2 deep-shadow-class pixels. Thus the hard-edge, uniform 10×10 pixel-block rule fails.
- Head registration is close but not exact: guide skull tops begin y462; output begins y463 in all views. At y463, front silhouette spans x255–320 versus guide x258–317; back spans x1215–1280 versus x1218–1277. Ears also exceed the original guide by one pixel on the left in front/back: x187 versus x188, x1147 versus x1148 at y552. This violates the stricter ear rule even though within the general one-block envelope.
- These silhouette measurements classify background as R>200, G<40, B>200. At front y642–661, output spans x247–327 versus original neck x258–317: upper neck is widened, and the jaw/neck junction is not preserved. Main front neck at y712 spans x247–327 versus x248–327, ending at y721 as requested. Dark chin/jaw band sits around y642–651; a clean chin termination on y641 is not demonstrated.
- Side neck starts widening to x718 at y662, while the guide remains x728 until lower down; at y671 output x718–807 versus guide x728–807. At y730 only x731–807 remains; y731 is empty although guide still spans x718–807. The neck therefore has an uneven/shortened bottom.
- Back neck at y662 spans x1207–1287 versus guide x1208–1287; ends y721. All views have side outlines and lighter lower necks, but exact stub silhouettes fail. No obvious separate neck dot/dimple is visible.
- Skull shading is calm in broad shape and has no white shine or skull wrinkles, but contains forbidden texture/color variation. Cheek/jaw shadows use multiple reddish shades rather than only exact #a16353. Front silhouette/color symmetry is approximate; the front eye mismatch alone fails the symmetry/equal-eye requirement.

## Raw preservation

SHA-256 of both the generated source PNG and `out/fa.png`:

`60928f2e50b697ce78b6e7cf5ea5bad1d7fa2e7aa133cd569f6477305e2b9b12`

Raw image was copied byte-for-byte; measurements did not write image pixels. Rejected copy has the same bytes. This run stops after its one authorized image-tool attempt.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 2 of 4 (attempts 1, 3, 4 in rejected/). None of the four met every BRIEF8 rule; attempt 2 is the closest. Front eyes: lid row y552 dark, glint/pupil/green on row y562 and full green row y572 in the left eye; the right eye's green block in row y562 is very dark (reads as a second pupil block). Outer eye-white columns x238/x328 as asked. Brows are one block too long on the OUTER side (reach x238 and x337). Mouth: thin closed smile on the bar, about one block wider each side (allowed). Side view: the eye has a 2-block white area inside the square on the back side instead of white toward the nose (fails). Raw edit: in-block colour noise, not exact palette.

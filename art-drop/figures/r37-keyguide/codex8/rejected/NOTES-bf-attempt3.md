# bf — Attempt 3

**Rejected against BRIEF8.md.** Exactly one built-in image-tool edit was made in this run. The raw output is saved as `out/bf.png`, without resizing, palette snapping, cleanup, compositing or any other image modification. An identical rejected copy is retained as `out/rejected/bf-attempt3.png`. No retry was made, as requested.

Read BRIEF8.md and BRIEF6-hair.md in full. Inputs were only `head-guide-key4.png` (edit target), `style-ref-r26.png` (style-only reference) and `beard-map-key4.png` (placement map). No earlier attempt was attached or copied into the edit. The exact prompt is appended under “Attempt 3” in `out/PROMPTS-bf.md`.

## Measurement method

All coordinates below are absolute, zero-based, inclusive image-pixel coordinates on the raw 1536×1024 image. Exact preservation means RGB equality with `head-guide-key4.png`, without tolerance. Geometry measurements additionally use nearest-colour classification against the guide's eight colours and the five specified beard colours; this is analysis only, not palette snapping. Because the result is textured and off-palette, silhouette boundaries are approximate. A second neutral-colour filter was used to distinguish beard from altered olive outlines when estimating tip bounds. Exact RGB counts do not depend on either classifier.

## Critical landmark failures

| Landmark | Required rectangle | Pixels exactly unchanged | Measurement |
|---|---|---:|---|
| Front left brow | x248–277, y532–541 | 1/300 | Remains olive-looking but recoloured. |
| Front right brow | x298–327, y532–541 | 0/300 | Remains olive-looking but recoloured. |
| Side brow | x798–827, y532–541 | 1/300 | Remains olive-looking but recoloured. |
| Front left eye square | x248–277, y552–581 | 0/900 | No classified beard coverage, but colour changed. |
| Front right eye square | x298–327, y552–581 | 0/900 | No classified beard coverage, but colour changed. |
| Side eye square | x798–827, y552–581 | 0/900 | No classified beard coverage, but colour changed. |
| Front mouth bar | x268–307, y602–611 | 0/400 | All 400 pixels classify as beard/outline. Bar is covered. |
| Side mouth bar | x828–847, y602–611 | 0/200 | All 200 pixels classify as beard/outline. Bar is covered. |

The requested upward correction did **not** succeed. At front x288, the moustache/outline class occupies y593–616; at x273 it occupies y586–617. It therefore continues through the required visible mouth band y602–611 rather than ending at y601. At side x838 it occupies y592–622, also too low. Samples inside the required mouth bars: (288,606) is RGB (41,29,36), and (838,606) is (135,133,140), whereas both must be (150,120,0), #967800.

The apparent mouth opening is displaced downward: at front x288 the classifier leaves the moustache after y616 and does not reach chin-beard colour again until y642. At side x838 the corresponding lower beard begins around y642, after the moustache ends at y622. The chin-beard top directly under the mouth therefore does not start at the required y612. The y612 row is still part of the misplaced moustache. The front opening sample (288,626) is yellow RGB (249,206,3), not the original olive mouth bar.

## Dummy and background preservation failures

The whole dummy was visibly re-rendered with colour variation. The source itself contains several flat yellow/olive guide blocks; the required preservation was exact retention of those existing blocks, not replacement or new shading.

- In front x188–387, y462–571, only 1 of 16,800 original non-background pixels is unchanged.
- In side x678–877, y462–571, only 1 of 16,900 original non-background pixels is unchanged.
- In back x1148–1347, y462–591, 0 of 20,400 original non-background pixels are unchanged.
- Uncovered front head (288,500): source (250,220,0), result (250,211,3).
- Uncovered side head (768,500): source (255,240,60), result (254,235,59).
- Uncovered back head (1248,500): source (250,220,0), result (251,220,14).
- Uncovered back neck (1248,696): source (150,120,0), result (164,124,1).
- Background (0,0): source (255,0,255), result (241,15,239). There are **zero exact #FF00FF pixels** in the raw result. The most frequent background colour in y0–399 is (252,3,249), so the background is neither exact magenta nor flat.

Canvas dimensions and front/right-facing-side/back order are retained. The heads are approximately in their original locations, but exact silhouette/pixel preservation cannot be claimed.

## Forked design and placement

- The front does show a full lower-cheek/jaw beard with a moustache and two clear lower points; it is recognisable as bf. The beard continues across the jaw around y642 and hangs in front of the neck. No body, clothes, props, face features or scalp hair were added.
- The two front points end around y699, about 21 pixels above the requested near-y720 target. Neutral-colour bottom pixels occur near x249–257 on the left and x318–326 on the right. The outline-inclusive front beard is approximately x200–374, y581–699.
- The V notch is near the requested x288 centre but is not exactly symmetric: at y662 the beard-class intervals are x218–277 and x294–356; at y682 they are x238–267 and x307–336. At y692 they are x248–262 and x312–326. Unequal contours and colour variation prevent exact front symmetry.
- The side beard approximately occupies x699–856, y572–709 and follows the lower jaw with overlapping points in profile. The earliest side pixels are an ear-side connection, outside the protected eye column. Visually no scalp hair or detached hair stands in front of the forehead/upper face. Side moustache placement nevertheless fails the mouth-bar rule above.
- The back remains mostly bald, but dark beard-like additions occur around the lower head and upper neck, approximately x1179–1316, y612–660. These are not cleanly limited to projections outside the original head silhouette; the back-view-only-protrusions rule is not reliably met.
- Beard tips remain above the maximum y760. There is no straight horizontal cutoff or shoulder-shaped gap. The fork itself is a legitimate designed split below the chin.

## Pixel grid, palette and rendering weaknesses

There are **39,312 distinct RGB colours**, whereas only the eight existing guide colours and five beard colours are allowed. Only **6 of 1,572,864 image pixels** exactly match any of those 13 allowed colours. This fails the exact palette and flat-colour requirements.

The drawing has small colour fluctuations and softened edges rather than uniform 10×10 blocks. In the front audit rectangle x198–377, y582–711, **0/234** aligned 10×10 blocks are uniform. In side x698–857, y582–711, **0/208** blocks are uniform. Example variation within one front art block: (253,607) = (164,161,162), (253,608) = (158,156,159), (254,607) = (164,162,163). Thus the output is visually chunky but not strict grid-aligned, hard-edged pixel art with the specified four greys and outline.

The strongest design success is the readable pair of forked tips. The decisive failures are mouth-bar coverage, the chin beard starting too low, whole-dummy/background recolouring, and failure to preserve the exact palette and block grid. This raw output should not be treated as an accepted BRIEF8-compliant sheet.

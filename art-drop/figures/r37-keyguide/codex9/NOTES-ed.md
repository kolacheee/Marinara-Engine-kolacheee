# ed — goblin ears, Attempt 1

## Result and provenance

**Fails the strict brief; retained as the requested single raw attempt.** Exactly one built-in image-tool call was made. No retry, resize, palette snapping, compositing, cleanup, or other image modification was performed. `ed.png` is a byte-for-byte copy of the tool output, 1536 × 1024. SHA-256: `8cbea6be7b4bcedd52e771cfb80ed13167095088df0de7592226216d98691bbf` (verified identical to the tool's original file).

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full including its hair-sheet section. Applied BRIEF9's ear exception to the skin/ears prohibition in the hair brief. User's one-attempt limit and `out/` destination supersede the briefs' retry and destination instructions. Only design ed was requested or generated. The input order was guide target, style-only reference, placement-only feature map. Exact prompt is in `PROMPTS-ed.md`.

Measurements below use zero-based inclusive pixel coordinates. Exact RGB comparisons use Pillow on the source and raw output at native size. Visual bounds are explicitly approximate because the output contains blended and textured edges, so a precise semantic ear mask is unavailable.

## BRIEF9 design and sheet checks

- **Content and order: visually pass.** Front, right-facing side, back remain in the original order, around x288, x768, x1248. Only large fleshy ears were introduced as recognisable anatomy; no rendered eyes, eyebrows, mouth, hair, beard, horns, clothing, body, props, labels, or extra designs. The existing guide profile remains recognisable.
- **Goblin silhouette: partial pass.** Ears are very wide, sideways leaf/wedge shapes with broad lower lobes and pointed lateral ends. Approximate outline bounds: front left x69–226, right x348–505, y508–632; side x584–738, y508–642; back left x1030–1187, right x1308–1466, y508–632. These are visual measurements, not exact segmentation. The front/back ears are roughly 124 pixels high compared with the source head's 180 pixels (y462–641), about 69%. The side ear is roughly 134 pixels high versus the side head's 190 pixels (y462–651), about 71%. They are broad but arguably too short for “nearly as tall as the head side”; the prompt's suggested 150–170-pixel height was not achieved.
- **Ear sites/complete shapes: visually pass with caveat.** Front roots overlap the original ear regions near x188–217 and x358–387, y532–591; rear roots overlap near x1148–1177 and x1318–1347, y542–601. No hair conceals or truncates the ears. Front lower roots extend onto the lateral cheek near x218–227 and x348–357, y592–621. Some yellow at the attachment is the skull; the output is too imprecise to certify every original ear pixel was covered correctly.
- **Side attachment: no visible magenta gap.** Ear joins directly to the side skull around x718–737, y542–621. Scans over x708–748 at y542, 552, 562, 572, 582, 592, 602, and 612 contain zero background-like pixels (R>180, B>180, G<80). At y562, ear-coloured pixels at x718 are (175,104,60), adjoining skull pixels at x728 (238,192,14) and x738 (248,208,1). This supports local attachment; it does not certify every boundary pixel.
- **Same ear in three views: partial.** Overall sizes and broad silhouettes agree. However, the back ears repeat conspicuous front-like dark inner-ear folds around x1108–1157 and x1338–1387, y552–591 rather than clearly showing rear ear surfaces. Rear-view modelling is anatomically weak.
- **Symmetry: approximate only.** Front silhouette is visually balanced near x288, but textured colours and edge placement are not exactly mirrored. Approximate outer extrema x69 and x505 have midpoint x287, slightly left of the intended symmetry axis; antialiasing makes a hard silhouette threshold ambiguous.
- **Canvas: pass.** Native 1536 × 1024, no resizing performed.
- **Nothing below y960: visually pass for added objects.** That region remains visually empty, but its background RGB values were altered (see below).

## BRIEF8 marks: exact preservation fails everywhere

All eight marks remain recognisable near their intended places and are not covered by the ears. Nevertheless **0 of 4,200 required landmark pixels are identical to the guide's #967800**. The map's green eyes and white glints were not copied, but the original olive marks were recoloured/textured.

| Landmark | Required inclusive rectangle | Exact unchanged pixels |
| --- | --- | ---: |
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Front left eye square | x248–277, y552–581 | 0 / 900 |
| Front right eye square | x298–327, y552–581 | 0 / 900 |
| Front mouth bar | x268–307, y602–611 | 0 / 400 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Side eye square | x798–827, y552–581 | 0 / 900 |
| Side mouth bar | x828–847, y602–611 | 0 / 200 |

Examples (all source RGB 150,120,0): front brow (263,537) became (140,102,0); front eye (263,567) became (153,110,1); front mouth (288,607) became (159,113,0); side brow (813,537) became (148,105,0); side eye (813,567) became (153,110,1); side mouth (838,607) became (152,111,0).

The BRIEF8 frontal feature corridor x238–337 from y521 downward and side corridor x789 onward are visually clear of ear material. This is placement clearance only: their original guide pixels are not preserved. No fringe exception applies to this ear sheet.

## Critical failure: the dummy was re-rendered

The prompt explicitly locked every uncovered source pixel, including the source's pre-existing flat highlight and shadow blocks. The tool still changed colours, introduced mottling/soft edges and subtly shifted contours throughout the dummy. Existing source highlights must not be confused with permission to add new highlights or relight the stand.

| Uncovered test region | Inclusive rectangle | Pixels changed |
| --- | --- | ---: |
| Front head core | x238–337, y472–641 | 16,999 / 17,000 |
| Side face region (includes background around profile) | x789–877, y521–631 | 9,879 / 9,879 |
| Back head core | x1198–1297, y482–621 | 14,000 / 14,000 |
| Front neck | x248–327, y662–721 | 4,800 / 4,800 |
| Side neck | x718–807, y672–731 | 5,400 / 5,400 |
| Back neck | x1208–1287, y662–721 | 4,800 / 4,800 |

Specific source → output RGB examples: (288,502) (250,220,0) → (248,207,2); (288,542) (250,220,0) → (251,211,1); (1248,542) (250,220,0) → (250,210,4); front neck (288,672) (150,120,0) → (163,118,2); side neck (768,682) → (164,118,2); back neck (1248,682) → (162,117,2). These lie outside the intended ear layer.

The heads retain approximately the original positions but exact geometry fails. A coarse yellow/olive detector (B<100, G>35) finds the three crown tops at y463 rather than source y462. It finds front/back neck bottoms at y719 rather than y721 and side neck bottom y729 rather than y731. These threshold measurements indicate edge drift; softened pixels prevent exact silhouette equality.

## Palette, grid, outlines and background failures

- **Wrong exact palette.** Output has 44,245 distinct RGB colours. It contains zero pixels exactly equal to any requested skin tone (#ecc69f, #dfab7d, #a16353, #673333), zero exact #24161f outline pixels, and zero exact #ff00ff background pixels. Visually the ears are skin-toned, but the four-tone recolouring contract fails.
- **10 × 10 hard grid fails.** Source cell boundaries are x=8+10n, y=2+10n. A correct solid cell should have one colour. Output cell x138–147/y522–531 contains 48 colours; x648–657/y552–561 contains 30. Even protected source cells drift: x258–267/y492–501 contains 22, x268–277/y672–681 contains 21, and x798–807/y552–561 contains 72. There are subpixel texture and edge blending rather than uniform flat 10 × 10 blocks.
- **Outline only approximate.** Dark stepped outlines are visible, but their RGB differs from #24161f and their softened edges cannot satisfy an exact one-block outline. Front top ear ledges near y508 and y517 are also visibly offset from the requested y=2+10n grid.
- **Background lock fails across the canvas.** Source (255,0,255) becomes (251,3,248) at (10,10), (252,4,251) at (10,970), and (252,4,250) at (400,900). All 98,304 pixels at y960–1023 fail exact magenta, although that region contains no visible added object.

The raw image is therefore unsuitable as an exact interchangeable game layer without further work. It is saved for review as requested, not accepted as brief-compliant. No second attempt was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/ears.md)

Attempt 1 of 1. Very large wide leaf ears standing out sideways (about 16 blocks wide, 12 tall against an 18-block head), front and back close to symmetric. Weaknesses: the re-rendered dummy outline survives the current key; side ear on the back rim of the skull.

# ho — Attempt 2 review

**Result: fails strict acceptance.** Saved the single built-in image-tool result unchanged as `out/ho.png`. Exactly one image-tool call was made in this run; no retry, resizing, palette snapping, compositing or cleanup. SHA-256 comparison confirmed that the saved PNG is byte-identical to the tool's raw file. Canvas is 1536 × 1024, RGB. The exact prompt is appended under **Attempt 2** in `out/PROMPTS-ho.md`.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full, including its hair section. Applied BRIEF9 and the user's attempt-2 corrections over conflicting generic rules: shaved sides remain exposed; the front tail is hidden; front/back crest should be only 5–6 blocks wide. Inputs were the original key4 edit target, style-only reference, and feature placement map, in that order. No other design was requested or generated.

## Measurement method

Coordinates below are zero-based, inclusive, on the raw 1536 × 1024 output. Exact preservation checks compare raw RGB pixels against `head-guide-key4.png` at the same coordinates. These checks do not depend on inferred hair boundaries.

For approximate hair geometry only, assigned pixels to the nearest RGB colour among the eight original guide colours and the specified hair/outline/blue palette, then measured the largest connected new-colour component in each column. This is analysis only; no pixels were changed or saved from this classification. Repainted olive outlines sometimes classify as hair, so small disconnected components are excluded from the geometry measurements. Soft edges make inferred silhouette bounds approximate by a few pixels. Exact colour failures below are unambiguous.

## Crest, shaved sides and tail

- **Much narrower shape, but width and centring still fail.** Front principal crest bounds are x=248–317, y=370–491, with a maximum row width of 70 pixels (about 7 blocks), versus the requested 50–60 pixels and prompted x=258–317 strip. At y=450 and y=470 it spans x=248–317. At y=410 it spans x=252–310 (59 pixels). The footprint midpoint at its widest rows is x=282.5, left of the requested x=288 axis; the full component's pixel centroid is x≈281.76. Mirroring occupancy across the intended guide boundary x=288 gives 2,878 mismatching positions in x=238–337, y=350–520. It is not exactly symmetric.
- **Back is also slightly too wide.** The principal crest/tail component spans x=1215–1286, y=387–754; maximum occupied row width is 71 pixels. At y=450 the crest spans x=1215–1284 (70 pixels), versus the prompted x=1218–1277 strip. It narrows to x=1216–1275 (60 pixels) at y=550. It does read as a central crest rather than a wide spiky mass.
- **Shaved sides are visible in front and back**, with no deliberate side locks or stubble dots. However, the exposed dummy is repainted, so the exact bare-dummy requirement fails. Examples on the bare back skull are (1195,520), original RGB (255,240,60), output (254,237,60), and (1305,520), original (250,220,0), output (244,210,2).
- **Front tail hidden: visual/geometry pass.** The main front hair component stops at y=491; it contains no pixels at or below the jaw boundary y=642. No intentional tail, band, or side hair hangs beside the neck. Small dark changes along the neck are altered dummy edges, not a drawn tail.
- **Rear ties and tails present.** Side blue-band region is approximately x=669–701, y=622–644; back blue-band region x=1234–1266, y=623–647. Each rear hair/band/tail drawing forms one principal connected component, with tapering outlined tips to y=741 (side) and y=754 (back). No shoulder cut-outs or straight bottom truncation. These tails are shorter than the prompt's approximate y=802 endpoint; BRIEF9 itself does not prescribe that length.
- **Same general hairstyle across views**, but the narrow front/back spikes and relatively low, curved side ridge are not a precise orthographic match in height: front begins y=370, side y=400, back y=387. The original crown is y=462, so the rise above it is approximately 92, 62 and 75 pixels respectively.

## BRIEF8 forehead clearance, landmarks and side attachment

The principal hair component has zero pixels in the front forbidden region x=238–337, y≥521, and zero pixels in the side forbidden region x=788–1000, y≥521. The front crest ends at y=491, leaving 29 intervening rows (y=492–520) before the first forbidden row and 40 intervening rows before the brow begins at y=532. The marks remain visually recognizable and uncovered by intentional hair. **They are not untouched.** All 4,200 landmark pixels differ from the source:

| Landmark | Required rectangle | Changed / total pixels |
|---|---|---:|
| Front left brow | x=248–277, y=532–541 | 300 / 300 |
| Front right brow | x=298–327, y=532–541 | 300 / 300 |
| Front left eye | x=248–277, y=552–581 | 900 / 900 |
| Front right eye | x=298–327, y=552–581 | 900 / 900 |
| Front mouth | x=268–307, y=602–611 | 400 / 400 |
| Side brow | x=798–827, y=532–541 | 300 / 300 |
| Side eye | x=798–827, y=552–581 | 900 / 900 |
| Side mouth | x=828–847, y=602–611 | 200 / 200 |

Every rectangle should remain solid #967800. For example, the front left brow contains 227 distinct RGB colours instead of one; its centre sample (262,536) is RGB (136,105,0). There are no green eyes or painted face features copied from the placement map, but the original olive marks have been textured and recoloured.

**Side contact largely succeeds, but strict full-edge attachment is not certified.** The main side hair bounds are x=638–840, y=400–741. Along sampled crown columns x=730–800 in 10-pixel steps, hair reaches y=471 while the original skull starts y=462: a 10-row overlap, not a floating crest. At x=810,820,830 it reaches y=481,491,498 while the skull begins y=472,482,492. At the extreme front edge x=838–840, however, detected hair ends y=492 while the original skull begins y=502, leaving magenta at y=493–501. This is a small projecting edge above the forehead, not a detached whole crest, but violates the strict no-gap interpretation there. At (840,497), output is #ff08f3, a near-magenta gap pixel.

## Dummy preservation, palette and grid — decisive failures

- **Near-total bitmap repaint.** Only 10 of 1,572,864 output pixels equal the guide at the same coordinate (9 on the original background and 1 on the dummy). The estimated uncovered-dummy mask contains 83,625 pixels; 83,624 differ. That mask is approximate, but fixed exposed samples and all landmark rectangles independently prove failure.
- **Exposed neck repainted:** all 3,600 pixels in front x=258–317, y=662–721 differ, despite no hair there. At (288,690), #967800 becomes #9e7902.
- **Original outline altered, including brown drift:** at back outline (1323,600), #6e5a00 becomes #6a4012; at front outline (378,560), RGB (110,90,0) becomes (104,76,5). This fails the instruction to retain the original dark olive outline.
- **Local silhouette changes:** at side neck (718,690), original #5f4b00 becomes near-magenta #f11cfa. The original dummy boundary is therefore not pixel-identical, even where no hair covers it. The heads remain in approximately the same locations, but exact shape preservation fails.
- **Background is not flat #ff00ff.** Only 9 of the 1,472,364 original background positions still equal #ff00ff. Some background changes are expected hair coverage, but distant (100,100) changes from #ff00ff to #fb03fa, demonstrating unrelated repainting.
- **Palette fails.** The raw result contains 44,460 distinct RGB colours. Only 13 pixels anywhere match any colour in the combined allowed guide/new-layer palette. Exact new-colour counts: #6e6e78 appears twice and #a4a4ae once; the other two hair fills, #24161f outline and all four allowed blue colours appear zero times. Hair remains broadly grey and bands blue visually, but neither is palette exact. Example hair at (268,420) is #dddddc.
- **Uniform hard 10×10 blocks fail.** Many edges are stepped but have softened/irregular boundaries and fine texture within blocks. Guide-aligned 10×10 windows starting at (268,412), (278,452), (738,442), and (1228,452) contain respectively 51, 72, 77, and 77 distinct RGB values. Even the uncovered neck window at (258,662) contains 78. New edges do not consistently follow x=8+10n, y=2+10n, and the outline is neither uniformly 10 pixels thick nor #24161f.

## Layout and layer-only checks

The sheet retains front / right-facing side / back order and 1536×1024 dimensions. Detected new-layer pixels remain inside front x=60–515, side x=545–1000 and back x=1020–1475; none cross the cuts x=528 or x=1008. No intentional layer pixels occur at or below y=960; the lowest principal tail tip is y=754. Background repainting extends across the canvas and is separately a preservation failure, not cross-column hair.

No added face, other hairstyle, beard, body, shoulders, clothes, ornaments, text or labels are visible. The intended ho silhouette is recognizable, but this raw result is **not compliant for acceptance** because of dummy/landmark/background repainting, palette and block-grid violations, and imperfect crest width/symmetry. Kept at the requested `out/ho.png` without modification; no further attempt was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/hairs.md)

Attempt 2 (attempt 1 fanned the crest out wide in the front view and showed the tail beside the neck). Shaved sides, narrow crest from forehead to nape, tail tied with a blue band, front tail hidden. Weaknesses: the crest is 3 blocks taller in the front view (top y370) than in the side view (y400); an outline column at x838 y447-492 and one brown cell to repaint.

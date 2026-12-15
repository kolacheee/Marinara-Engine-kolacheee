# ta — orc tusks, Attempt 1

## Result and provenance

**FAIL against the strict sheet rules.** Retained as the requested raw single-attempt result, not an accepted production layer. Exactly one built-in image-tool call was made. No retry, resizing, palette snapping, compositing, cleanup, or pixel edits were performed. `ta.png` is a byte-for-byte copy of the tool output.

- Canvas: 1536 × 1024, RGB PNG; correct front / right-facing side / back order.
- SHA-256 of both raw output and saved `ta.png`: `b452d2d693af9f7de7b940d09032f15f6c62e55de614ee8abdba7152d31e5ca1`.
- Inputs, in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only).
- Exact submitted prompt is in `PROMPTS-ta.md`, under `Attempt 1`.
- Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full including its hair section. Applied BRIEF9's ornament design and blue palette instead of hair coverage/grey-palette requirements. The user's single-attempt and `out/` instructions superseded brief retry/folder instructions.

## Measurement method

All coordinates below are zero-based, inclusive, on the unresized 1536 × 1024 files. Pixel equality and palette counts compare decoded RGB values directly. To locate the generated tusks despite colour drift, “blue” means B > R + 25, B > G + 15, G > 20. Approximate outline-inclusive bounds additionally include local dark pixels with max(R,G,B) < 100 and B > 0.6G. These segmentation bounds are diagnostic estimates, not claims of exact intended outlines.

## BRIEF9: tusk geometry and placement

The front view visually reads as two thick blue tusks with raised outward tips. The side view has one visible tusk; the far tusk is plausibly occluded. There are no invented rear tusks. No hair, beard, completed face, body, clothes, props, or labels were added.

| View / tusk | Blue-fill bounding box | Approximate outline-inclusive box | Assessment |
| --- | --- | --- | --- |
| Front left | x244–267, y582–621 (24 × 40) | x239–267, y582–624 (29 × 43) | Fill reaches the 4-block height, but width and outline are not exact 10px blocks. |
| Front right | x308–333, y582–621 (26 × 40) | x308–337, y582–625 (30 × 44) | Same height; width differs from the left and exceeds the specified 2-block width. |
| Side | x811–842, y576–621 (32 × 46) | x808–847, y572–626 (40 × 55) | Too large for a 2-block-wide, 3–4-block-tall tusk; shifted inward across the mouth bar. |

The front tusks flank the mouth bar: their inner boundaries are at x267 and x308, adjacent to the required bar x268–307, y602–611. No blue pixels occur inside that front mouth rectangle. Their tips start at y582, immediately below the eye squares ending at y581. Slight outward curvature is visible, although the forms are broad and blunt.

The side tusk is attached to the dummy without a visible magenta gap. All 1,260 pixels in its approximate ink mask lie on original non-magenta dummy pixels, so it overlaps the head rather than floating. However, it fails the mouth-end placement: blue covers 136/200 pixels of the mouth bar x828–847, y602–611. At (830,605), the guide's olive (150,120,0) became blue (60,92,214). Its blue fill does not reach the intended outside endpoint x847; the outline does. This is a material fit failure for layering over arbitrary faces.

The front blue silhouettes are only approximately symmetric. Reflecting left pixel centres with x' = 575 − x (the guide's paired-block reflection around the stated x288 axis), there are 54 binary blue-mask mismatches in x228–287, y572–641. The different measured widths and 1px difference in lower outline bounds also show the mismatch.

## BRIEF8: landmark preservation

All eight landmark rectangles fail exact preservation. Each source pixel is #967800. Brows and eye squares remain visually recognizable as guide marks, but their colours are re-rendered; the side mouth is also physically covered by the tusk.

| Landmark | Required rectangle | Changed pixels |
| --- | --- | --- |
| Front left brow | x248–277, y532–541 | 300/300 |
| Front right brow | x298–327, y532–541 | 300/300 |
| Front left eye | x248–277, y552–581 | 900/900 |
| Front right eye | x298–327, y552–581 | 900/900 |
| Front mouth | x268–307, y602–611 | 400/400 |
| Side brow | x798–827, y532–541 | 300/300 |
| Side eye | x798–827, y552–581 | 900/900 |
| Side mouth | x828–847, y602–611 | 200/200 |

Examples: (250,535) changed from (150,120,0) to (147,107,2); (250,555) to (161,118,0); (270,605) to (163,122,4); (800,535) to (150,109,2); (800,555) to (158,117,1). All 4,200 required landmark pixels changed. The side eye rectangle has no blue fill, but colour preservation still fails.

BRIEF8's above-brow hairline rule does not prohibit these mouth-level ornaments: BRIEF9 explicitly places tusks at the mouth, and no hair was requested or added. The applicable requirements are untouched brow/eye/mouth marks, front symmetry, exact head registration, and contact with the head in profile. Approximate registration survives visually, but exact pixel identity does not.

## BRIEF6 / BRIEF9: dummy, background, palette and grid

**The central preservation requirement failed across the entire sheet.** Of 1,572,864 image pixels, 1,572,860 differ from the guide. Of 100,500 original non-magenta dummy pixels, 100,496 changed. This total includes legitimate tusk coverage, but distant examples and the untouched-design back view prove broad unwanted repainting:

- Front forehead (288,492): (250,220,0) → (248,213,6).
- Front forehead/bridge (288,552): (250,220,0) → (253,217,0).
- Back head (1248,502): (250,220,0) → (249,216,8).
- Front neck (288,692): (150,120,0) → (163,118,1).
- Side neck (768,692): (150,120,0) → (160,117,2).
- Back neck (1248,692): (150,120,0) → (160,118,2).
- Every one of the back dummy's 32,400 original non-magenta pixels changed, even though no tusk is visible there.
- Neck sample rectangles x248–327, y662–721; x718–807, y672–731; and x1208–1287, y662–721 changed in all 4,800, 5,400, and 4,800 pixels respectively.

The source already contains flat yellow/olive colour planes; preserving them was explicitly requested. The result introduces mottled texture, extra colour variation, softened edges, and shifted colours throughout those planes.

**Background:** all 1,472,364 original #FF00FF background pixels changed. At (500,500), #FF00FF became (252,3,250); at (0,0), it became (242,16,240). No new foreground object visually extends to y960, so the content-height limit is met, but all 98,304 pixels in rows y960–1023 changed colour rather than remaining untouched magenta.

**Palette:** output contains 27,707 distinct RGB colours. None of the exact four required blues (#183080, #2848c0, #6088f0, #a8c0ff) or required outline #24161f occurs even once. A total of 1,572,860 pixels are outside the union of the guide's original eight colours and those five allowed ornament colours. The tusks look blue, but the recolouring palette requirement fails.

**10 × 10 grid / hard edges:** fails. The required guide grid has boundaries x ≡ 8 (mod 10), y ≡ 2 (mod 10). The front-left blue boundary reaches x244, the side blue tip starts at y576, and outline bounds include x239 and y625, all inconsistent with an exact aligned grid. Block x248–257, y582–591 contains 100 different colours; x308–317, y602–611 contains 98; x838–847, y582–591 contains 100. Even the uncovered forehead block x278–287, y492–501 contains 50 colours. These should be flat, hard-edged art blocks. The outline also varies in thickness rather than staying one 10px art block.

## Disposition

Keep `out/ta.png` as the raw requested single attempt. Do not treat it as a compliant ornament asset: side-mouth occlusion, dummy/background repainting, off-palette colours, nonuniform grid, excess side-tusk size, and imperfect symmetry remain unresolved. No second image attempt or cleanup was made.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/tusks-horns.md)

Attempt 1 (provisional; a retry is running for the tip height). Two thick tusks at the outer ends of the mouth bar, curved outward, front symmetric. Weaknesses: 4.5 blocks tall, tips reach y581 touching the eye squares (fix: drop row y582-591); side tusk covers most of the mouth bar; brown leftovers inside the tusks (front x260-263/x314-317 y592-601, side x837-842 y611-621).

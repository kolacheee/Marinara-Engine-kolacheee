# hn — elf braids, Attempt 1

## Status

**Does not pass the briefs' strict acceptance rules.** Saved the single built-in image-tool result unchanged as `out/hn.png`, as requested. Exactly one image-tool call was made; no retry, resizing, palette snapping, compositing or cleanup. Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, plus all of BRIEF8.md, including the complete hair section. BRIEF9 controls the design; the user's one-attempt limit and `out/` destination override the briefs' retry/output instructions.

The source guide itself has multiple flat yellow/olive colours. Preservation was therefore evaluated against each original RGB pixel, rather than assuming the entire head had one colour. The exact submitted prompt and input order are in `PROMPTS-hn.md` under Attempt 1.

## What the image achieves visually

- Front, right-facing side and back views appear in the intended order on a 1536×1024 canvas.
- Very long, mostly straight loose hair, a centre part, and thin temple braids are recognisable. The back braid strands meet around x=1248, y=580, with a small blue tie. The braids are somewhat checkerboard-like rather than clearly interwoven lobes.
- Long hair is continuous, with stepped pointed ends. The back skull and neck are visually covered; no obvious yellow holes appear through the crown. The front has long panels beside the neck; side hair hangs behind the neck. No body, clothing, beard or realistic facial features were added.
- The side hair visually contacts the head without an obvious internal magenta gap. At y=500, hair-like runs are x=750–807 and 839–869, with the yellow forehead between; the next magenta run starts at x=871. At y=520 the corresponding runs are x=750–795 and 849–869, with external magenta from x=871. This supports visual contact only: the source head was altered, so exact source registration is not certified.

## Measured failures

Coordinates are zero-based, inclusive, in the unmodified output and original 1536×1024 guide. RGB preservation counts are exact. Geometry measurements below use a tolerant foreground mask because the tool changed the palette: background-like means R>200, G<65, B>200. Hair-like samples use max(R,G,B)−min(R,G,B)<65, R<230 and G<230; this can also include dark outlines, so those results are explicitly approximate.

### Dummy and background preservation — FAIL

Only **4 of 1,572,864 pixels** in the whole output exactly match the guide at the same coordinate. Hair-covered pixels are expected to change, but clearly exposed dummy regions and background also changed:

| Exposed source location | Coordinate | Guide RGB | Output RGB |
|---|---|---|---|
| Front forehead | (288,510) | (250,220,0) | (247,211,2) |
| Front cheek | (238,592) | (250,220,0) | (250,217,3) |
| Front neck | (288,690) | (150,120,0) | (165,134,2) |
| Side neck | (778,690) | (150,120,0) | (165,133,2) |
| Side nose outline | (873,576) | (110,90,0) | (103,62,14) |
| Background | (50,50) | (255,0,255) | (250,4,250) |

The exposed front-neck rectangle x=258–317, y=662–711 has **0/3,000** original pixels preserved. The side nose outline has become brownish, directly violating the original dark-olive-outline requirement. The output adds colour variation and shading to exposed dummy areas. The background is no longer flat exact #FF00FF.

### BRIEF8 landmark rectangles — FAIL

The marks remain recognisable as blocks but were recoloured and partially shifted/re-rendered. They are not untouched #967800 at their required positions.

| Required landmark | Exact source rectangle | Pixels exactly preserved |
|---|---|---:|
| Front left brow | x=248–277, y=532–541 | 0/300 |
| Front right brow | x=298–327, y=532–541 | 0/300 |
| Front left eye | x=248–277, y=552–581 | 0/900 |
| Front right eye | x=298–327, y=552–581 | 2/900 |
| Front mouth | x=268–307, y=602–611 | 0/400 |
| Side brow | x=798–827, y=532–541 | 0/300 |
| Side eye | x=798–827, y=552–581 | 0/900 |
| Side mouth | x=828–847, y=602–611 | 0/200 |

Total: **2/4,200 landmark pixels preserved**. The placement map's green/white eyes were not visibly copied, but the edit-target landmarks were not preserved either.

### BRIEF8 forehead clearance — FAIL

The front central hairline is visually above the brows, but the strict forbidden strip is breached at its edge: output pixel (337,521) is hair-like. The approximate hair/outline mask finds 234 pixels within x=238–337, y=521–641, including face-side outlines, rather than a completely clear strip.

The side view has a clearer violation: at y=521, hair-like runs occur at x=788–795 and x=849–869; at y=531, x=850–869. For example, (790,521) is RGB (37,19,29), and (860,521) is (88,88,90). These violate the prohibition on hair at/below y=521 to the right of x=788. The forward lock hangs past the required clearance even though the brow mark remains visible.

### BRIEF9 ears free and exact dummy fit — FAIL

Yellow ears are visible, but they are not the untouched guide ears. At original front-ear pixel (203,560), guide RGB (250,220,0) becomes grey (172,173,172); at (373,560), the same guide yellow becomes dark (42,16,21). A new yellow ear pixel at (173,560), RGB (249,215,4), replaces original magenta. Thus the original ear area is covered while an ear is effectively redrawn farther outward. This undermines fit with the separate long-ear layer. In side view, (704,570) also changes from (225,195,0) to (240,207,2).

### Length, column bounds and symmetry

Approximate non-background bounds:

| View | Output bounds | Required column | Assessment |
|---|---|---|---|
| Front | x=134–429, y=421–916 | x=60–515 | Within column; ends above y=960 |
| Side | x=604–879, y=421–938 | x=545–1000 | Within column; ends above y=960 |
| Back | x=1098–1394, y=420–969 | x=1020–1475 | Within column; **fails y<960** |

There are **190 non-background-like pixels at x=1234–1252, y=960–969**, belonging to the back hair tip. No non-background-like pixels occur outside the three permitted column intervals, including either game cut at x=528 or x=1008. These are geometry checks, not exact background-colour passes.

Front symmetry about x=288 is imperfect: at y=800 the silhouette spans x=134–243 and x=327–429. Reflecting x=134 about x=288 gives x=442, beyond the actual right edge. At y=700 the outer bounds x=144–419 have midpoint x=281.5. The centred design intent is present, but exact symmetry fails.

### Palette, grid and outline — FAIL

The output contains **61,543 distinct RGB colours**, rather than the source palette plus four specified hair greys, the dark outline and permitted blues. Only **6/1,572,864 output pixels** exactly belong to that combined permitted palette. Colours are visually grey/blue but not the specified values.

The image has a coarse pixel-art appearance, but blocks are not flat, exact 10×10 guide-grid cells. Sample cells x=248–257/y=442–451, x=168–177/y=752–761 and x=248–257/y=562–571 contain respectively **68, 76 and 42 distinct RGB colours**. This demonstrates subpixel variation/softening and failure of the hard-block rule. The hair outline is visually dark but not consistently exact #24161f or exactly one 10-pixel art block wide.

## Raw-file integrity

`out/hn.png` is a byte-for-byte copy of the tool's returned PNG. Both original and saved copy have SHA-256:

`952ea9d83dead2d1301660c2ced6012bcf900d25dc6e6af689c684c934c0d5fa`

No pixels were changed during inspection. This is the requested raw single attempt, **not an accepted production-ready layer**.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/hairs.md)

Attempt 1. Very long straight hair, centre parting, thin temple braids joining at the back with a blue clasp, ears left free. Weaknesses: side-view forehead lock reaches y539 and about one block in front of the face profile (x849-869); one back tip at y960-969; front right curtain one block further onto the cheek than the left; brown ear-bottom specks near x178-198/x378-398 y590-596.

# rd crown — Attempt 2

**Does not pass the strict brief.** Saved the single built-in image-tool result unchanged as `out/rd.png`. Exactly one image-tool call was made in this run; no retry, resizing, palette snapping, compositing, repainting or cleanup. The earlier prompt history remains in `PROMPTS-rd.md`, with the exact new prompt appended under `Attempt 2`.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full (including its entire hair section). Applied BRIEF9's ornament and blue-palette rules in place of hair-specific full-skull coverage and grey fills. Only rd was requested or generated. Input order: guide as edit target, style-ref-r26 as style only, feature-map-key4 as placement only.

## Raw file and measurement method

- Canvas: 1536 × 1024, correct view order: front / right-facing side / back.
- SHA-256: `ae3f6506574ac6d050b2887075bf8fc6e4438327337d55e143ef7243da890415`.
- Measurements use zero-based, inclusive image coordinates and compare decoded RGB directly with `head-guide-key4.png`; the deliverable itself was not modified.
- Exact RGB and rectangular landmark counts are definitive. Horn silhouette measurements are approximate because the generated image has noisy colours and softened edges. Diagnostic horn selection: before y521, blue-dominant pixels (B > R+20 and B > G) or dark purple outline pixels (R < 110, G < 100, B < 130, B > G). Background-like selection: R > 200, G < 80, B > 200. This is classification for inspection only, not palette snapping or editing.
- Detailed measurement output is in `qc/rd-attempt2-measurements.txt`. The side diagnostic bounding box extending to (856,512) includes edge-colour contamination; it should not be read as a true horn extension onto the face.

## Most important failure: front and back symmetry

The pair looks broadly balanced but is **not an exact mirror**, either in silhouette or shading. The guide's grid places the centre boundaries at x288 and x1248: the respective pixel reflections are x → 575−x and x → 2495−x. These exact conventions were given in the prompt.

| Check | Front | Back |
|---|---|---|
| Approximate full horn bounds | x176–394, y276–490 | x1136–1355, y276–490 |
| Left horn bounds | x176–277, y276–490 | x1136–1237, y276–490 |
| Right horn bounds | x288–394, y276–490 | x1248–1355, y276–490 |
| Silhouette mismatches, counted once per mirrored pair | 3,538 / 14,685 union pairs | 3,278 / 14,481 union pairs |
| Exact RGB mismatches over those union pairs | 14,611 / 14,685 | 14,460 / 14,481 |

Concrete block-placement failures:

- Front at y282: left tip interval x207–239 would require mirrored right interval x336–368; actual right interval is x327–356. Equal top height alone does not satisfy mirrored tips.
- Front at y382: left interval x176–240 would require x335–399 on the right; actual right interval is x317–394. This is a substantial shape discrepancy, not just colour noise.
- Back at y282: left x1167–1200 would require right x1295–1328; actual right is x1288–1316.
- Back at y382: left x1136–1200 would require right x1295–1359; actual right is x1278–1354.

## Dummy and protected landmarks: fail

The tool re-rendered the underlying plate. **1,572,862 of 1,572,864 image pixels differ from the guide.** This includes background and actual added horns, but direct inspection of definitely uncovered dummy pixels confirms widespread unwanted changes: at y502 and below, 28,599 / 28,600 original front dummy pixels changed, 30,900 / 30,900 side pixels changed, and 28,200 / 28,200 back pixels changed.

The landmark shapes remain recognizable and the horns do not visibly cover them, but **none of the 4,200 landmark pixels retains its required #967800 value**. All eight protected rectangles therefore fail the untouched-pixel requirement.

| Landmark | Exact protected rectangle | Exact retained pixels | Output RGB at rectangle centre |
|---|---|---:|---|
| Front left brow | x248–277, y532–541 | 0 / 300 | (130,101,1) |
| Front right brow | x298–327, y532–541 | 0 / 300 | (133,105,1) |
| Front left eye | x248–277, y552–581 | 0 / 900 | (152,116,0) |
| Front right eye | x298–327, y552–581 | 0 / 900 | (153,120,0) |
| Front mouth | x268–307, y602–611 | 0 / 400 | (145,111,0) |
| Side brow | x798–827, y532–541 | 0 / 300 | (136,107,0) |
| Side eye | x798–827, y552–581 | 0 / 900 | (147,114,2) |
| Side mouth | x828–847, y602–611 | 0 / 200 | (150,115,0) |

Additional uncovered-pixel evidence:

- Front forehead (288,512): guide (250,220,0), output (253,219,1).
- Front neck (288,692): guide (150,120,0), output (160,123,1). Side neck (768,692) becomes (157,121,1); back neck (1248,692) becomes (159,122,1).
- Original dark olive outline (218,602): guide (110,90,0), output (145,76,14), an unwanted brown shift. At front ear edge (188,552), the same guide olive becomes (156,61,73).
- Side outline (678,532): guide (110,90,0), output (241,19,253), background-like colour at an original dummy pixel. This also demonstrates edge/registration drift, despite the broadly preserved head placement.
- Back outline (1148,562): guide (110,90,0), output (134,97,7).

No new rendered eyes, eyebrows, mouth, hair, beard, body or clothes are visibly added; recognizable dummy marks are still present. This limited content compliance does not excuse their recolouring.

## Side attachment and magenta gaps

The roots visually merge directly into the crown; no floating band or root-to-skull gap is apparent. Cross-sections through the root region are continuous non-magenta spans: y452 x710–816, y462 x710–825, y472 x719–827, y482 x709–827. These spans include the horn/head union where they meet.

A flood-fill check of background-like pixels in x680–850, y250–501 found **zero enclosed magenta holes**. The overlapping horn mass is continuous by y302 (x738–834). However, there remains an **open magenta notch between the two upper tips**: at y282 it occupies x786–797, and at y292 x786–787, between the separated tip silhouettes. It connects to exterior background, so the enclosed-hole check does not flag it. Under the user's strict prohibition on gaps between overlapping side horns, this is a remaining weakness; do not claim a complete no-gap pass.

The side horn fills look blue-family rather than a separate grey horn, but the strict four-blue palette is not met. Pale highlights and dark outline colours are approximate, variable RGB values, not the specified flat swatches.

## Size, placement, columns and lower boundary

- Front/back horn tips begin around y276, about 186 pixels above the guide crown y462. This is approximately the guide head's 180-pixel crown-to-chin height (y462–641). Roots extend to about y490; full horn bounds are about 215 pixels tall. The side tips start around y269, a 193-pixel rise above the crown. The tall-horn scale is broadly appropriate.
- The horns rise upward, with a modest outward spread and curved/bulging sides. They read as the same paired crown-horn design across the three views, though exact symmetry fails as above.
- All detected horn pixels stay within front x60–515, side x545–1000 and back x1020–1475. No detected horn spill into another view.
- At cut columns x528 and x1008, there are zero non-background-like pixels. No visible ornament crosses either cut.
- Nothing visibly drawn at y960 or below: zero non-background-like pixels in that region.
- The horns remain above the brow-clearance limits: no visible horn intrudes into front x238–337 at/below y521, or the side face right of x788 at/below that row. Exact pixel preservation of those regions still fails because the guide was re-rendered.

## Palette, grid and background: fail

The output contains **53,410 distinct RGB colours**, not a small flat palette. Only **1 of 73,450 diagnostically selected horn/edge pixels** equals one of the four specified blues or #24161f outline. Example common front horn shades include (28,49,137) and (55,91,211), instead of the requested exact palette. The diagnostic mask includes some boundary contamination, but that cannot explain the pervasive colour drift.

The forms resemble coarse pixel art, but they are textured and softened within nominal blocks. All **589 fully selected 10×10 horn cells** on the guide grid contain multiple RGB values. For example, the cell x208–217, y282–291 contains 85 distinct colours. Thus the hard, uniform 10×10-block requirement fails.

The background also drifted: only one output pixel is exactly #ff00ff. At (20,20) it is (251,4,250), at (528,400) (251,3,250), and at (1008,400) (252,3,251). It looks magenta but is not the required unchanged flat fill.

## Disposition

Retained as the requested raw `out/rd.png`, **not accepted as a rule-compliant ornament sheet**. Main blockers: mirrored horn geometry and colours, preservation of every exposed dummy pixel and all olive marks, exact palette/flat background/10×10 blocks, and the residual side-tip magenta notch. No second image call or corrective pixel processing was performed.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/retries-beard.md)

Attempt 2 (attempt 1 was lopsided with a hole in the side view). Tall horns rising up and slightly out, tips level, no side hole, almost no cells misread as hair. Weaknesses: right horn still about one block nearer the centre in front and back (mirror the left: x->575-x front, x->2495-x back); one side outline cell at x733-737 y317-321.

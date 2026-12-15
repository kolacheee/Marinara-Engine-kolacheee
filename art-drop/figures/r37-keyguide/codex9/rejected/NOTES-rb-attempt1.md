# rb — swept horns, Attempt 1

## Result and provenance

**Fails the strict acceptance rules.** Exactly one built-in image-tool attempt was made, as requested. `rb.png` is the raw output, copied byte-for-byte; no resizing, palette snapping, compositing, cleanup or retry was performed. The exact submitted prompt is in `PROMPTS-rb.md` under `Attempt 1`.

- Canvas: 1536×1024, RGB, matching the guide dimensions.
- SHA-256: `e61c65413eb941a320c3c2f9191a2cb90f2c8c00177d26d7543289699364af0f`.
- Inputs in order: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `feature-map-key4.png` (placement only).
- BRIEF9 takes precedence over the hair requirements: the skull should remain exposed except at horn overlap; whole-skull hair coverage and grey hair colours do not apply. The user's one-attempt limit and `out/` destination override the briefs' retry/output instructions.

Coordinates below are zero-based and inclusive. Exact colour comparisons use the original guide, which already contains several yellow/olive tones; those pre-existing blocks were supposed to remain unchanged, not be flattened or repainted.

## BRIEF9 design and attachment

- Visually, the result contains only paired blue horns on the three dummies, in front / right-facing side / back order. No new hair, face features, body, clothes, labels or props are visible. Horn surfaces are broadly smooth, without ram curls, antler branches or ridges.
- Side-view blue pixels span x=532..773, y=471..557. At y=512 the guide's rear skull begins at x=678; the horn extends roughly 146 pixels farther left in blue, so it clearly projects backward beyond the skull. The dark tip extends farther still, to approximately x=519.
- Side attachment is visibly continuous: the horn occupies x=650..764 at y=512, crossing the original skull boundary at x=678 and overlapping the head. No obvious magenta separation occurs at the root. However, the near root reaches approximately x=758..777, y=512..550, and the far/root region extends to about y=563. These roots descend below brow-top y=532 outside the protected eye columns, so the strict requirement that roots be ABOVE the brow bars is not fully met.
- Front horns read more as broad sideways wings than convincingly foreshortened straight-back horns. The three views suggest a paired swept design, but their projection and root heights are not fully consistent.
- Front symmetry fails. Approximate horn-plus-dark-outline bounds: left x=67..228, y=473..540; right x=338..480, y=472..536. The left/right extreme midpoint is x=273.5, rather than the specified x=288. These bounds use a colour-threshold estimate, not an exact layer mask.
- Back approximate horn bounds: left x=1009..1192, y=468..541; right x=1299..1480, y=468..542. The skull remains exposed between the horns, appropriate for an ornament sheet.

## BRIEF8 landmark preservation — fails

All 4,200 original landmark pixels differ from the guide. Rectangles remain recognizable near their intended locations, but that does not satisfy untouched-pixel preservation. Every listed source pixel should be RGB (150,120,0), hex #967800.

| Landmark | Required rectangle | Changed / total |
|---|---|---:|
| Front left brow | x=248..277, y=532..541 | 300 / 300 |
| Front right brow | x=298..327, y=532..541 | 300 / 300 |
| Front left eye | x=248..277, y=552..581 | 900 / 900 |
| Front right eye | x=298..327, y=552..581 | 900 / 900 |
| Front mouth | x=268..307, y=602..611 | 400 / 400 |
| Side brow | x=798..827, y=532..541 | 300 / 300 |
| Side eye | x=798..827, y=552..581 | 900 / 900 |
| Side mouth | x=828..847, y=602..611 | 200 / 200 |

Examples of actual output RGB: front brow (258,536)=(136,101,0); front eye (258,562)=(158,115,0); front mouth (278,606)=(156,117,0); side brow (808,536)=(142,100,1); side eye (808,562)=(157,113,0); side mouth (838,606)=(154,116,0). The placement map's green eyes and coloured mouth were not visibly copied.

No blue-dominant pixels were detected in front x=238..337, y≥521 or side x=789..999, y≥521. This supports broad facial clearance, but does not establish exact outline clearance: at (337,521) the output is dark brown (41,18,4), consistent with edge contamination at the protected boundary. Do not treat clearance as an exact pass.

## Dummy, palette, grid and background — fail

- The model re-rendered the dummy. In original dummy pixels at y≥582, where no horns are present, **all** pixels changed: front 14,000/14,000; side 16,400/16,400; back 13,800/13,800. For example, exposed front skull (288,482) changed from (250,220,0) to (248,213,2); front neck (288,692) from (150,120,0) to (164,118,1); back neck (1248,692) from (150,120,0) to (166,121,1). Added texture and colour variation violate the preservation rule.
- Across the whole image, 1,572,858 of 1,572,864 pixels changed. This includes intended horn coverage, so it is not itself an uncovered-pixel count; the separate dummy and landmark checks above establish the preservation failure.
- The blue family is visually recognizable, but none of the five exact required new colours occur anywhere: #183080, #2848c0, #6088f0, #a8c0ff, #24161f each have zero pixels. Output has 47,024 distinct RGB colours, rather than the guide palette plus the allowed flat ornament colours.
- Every one of 440 guide-aligned 10×10 cells intersecting detected blue contains multiple colours. Grid boundaries tested were x=8+10n, y=2+10n. The image has small edge variations and texture, not exact flat 10×10 art pixels or a consistent exact 10-pixel outline.
- Background is not flat #FF00FF: (0,0) became (243,17,239), (100,800) became (252,4,250), and (1000,980) became (252,5,250). The most frequent output colour is (252,5,250).
- No visible ornament appears below y=960, and no blue pixels were detected there. Nevertheless, all 96,768 pixels in rows y=961..1023 changed colour, violating background preservation.

Blue measurements use B>R+25 and B>G+15; dark-outline bounds additionally use a low-value purple threshold and are approximate. Landmark comparisons, sampled RGB values, changed-pixel counts, colour counts and flat-cell checks are exact raster measurements. The raw output is retained for review, not accepted as a compliant production layer.

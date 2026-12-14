# be — chinstrap — Attempt 1

## Outcome

**Fails BRIEF8's strict pixel requirements.** This is the sole built-in image-tool attempt authorized for this run. The raw result is retained as `out/be.png`; no retry, resizing, palette snapping, compositing, or cleanup was performed. It visually reads as a narrow chinstrap with no moustache, but the dummy, landmarks, background, grid, and chin-start placement are not preserved correctly.

Read `BRIEF8.md` and `BRIEF6-hair.md` in full. BRIEF8 controlled beard-specific differences. Used `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, and `beard-map-key4.png` as placement-only reference. The exact tool prompt is in `PROMPTS-be.md`, under `Attempt 1`. The moustache correction was stated explicitly but made conditional because be has **no moustache**.

## Measurement method

All coordinates below are inclusive, zero-based image-pixel coordinates on the raw 1536×1024 output, compared directly with the original key4 guide. Pillow was used for read-only RGB measurements. Exact equality checks use no tolerance. For locating the visibly neutral beard despite its noncompliant colours, an approximate classifier was used: RGB channel spread <48, green <235, blue >= green−15. Bounds and silhouette counts from that classifier are labelled approximate; they are not exact segmentation of the generated beard. No classified or corrected image was saved.

## Landmark preservation — fail

Every pixel in every prescribed landmark rectangle differs from its original #967800 (RGB 150,120,0). The marks remain visually recognizable and appear uncovered by beard, but are recoloured/textured, which violates the untouched-mark rule.

| Landmark | Required rectangle | Pixels exactly unchanged |
| --- | --- | --- |
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 0 / 400 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

Examples: brow pixel (253,537) became (147,110,0); eye pixel (303,557) became (159,116,0); front mouth pixel (283,607) became (156,117,1); side mouth pixel (833,607) became (152,110,0). All four were originally (150,120,0).

The front mouth also spills below its required row range: (288,612), originally yellow (250,220,0), became olive-like (156,115,1). The side pixel (823,612), originally yellow (250,220,0), became (151,108,0), outside the prescribed side mouth x828–847, y602–611 rectangle.

## Chin placement and design

- **No moustache: visually passes.** The central upper-lip sample x268–307, y582–601 contains no approximately neutral beard pixels. It is nevertheless recoloured: 0 / 800 source pixels are preserved. The map's upper grey rectangle was not copied as a moustache.
- **Exact y612 chin start: fails.** Neither front x268–307, y612–621 nor side x818–837, y612–621 contains any approximately neutral beard pixels. At front x278 the first classified beard pixel is y638; at x268 it is y639; at x288 it is y634, with a more continuous run starting y637. At side x823 and x828, first classified beard pixels are y634. These are roughly 22–27 image pixels below y612, not the mandated top row.
- **Narrow connected jaw band: visually mostly passes.** The front band runs down the jaw sides and across the chin, with clear upper cheeks and no head hair. Approximate front beard bounds: x218–361, y572–662; side: x719–837, y582–658. Sideburn pixels at y572 are outside the front eye columns. The jaw band continues below y642 in front of the neck and remains far above the maximum y760. It does not form a long beard or split points. The mostly level lower edge and small smooth highlights do not fully deliver the requested outlined lock tips and block clusters.
- **Side forehead/profile:** visually no detached hair or beard stands in front of the forehead or upper face. The approximate side beard is confined to the lower face/jaw region, x719–837 and y582–658. This does not excuse the underlying dummy's changes.
- **Back view: partial failure.** Small side tips are visible, with approximate overall bounds x1165–1329, y588–617. Of 806 approximately classified beard pixels in this region, 614 overlap the original dummy rather than existing solely outside its silhouette. For example, (1314,599) changes from original olive (110,90,0) to beard grey (109,102,118). BRIEF8 says only what protrudes past the head outline should show in back view. There is no beard across the back skull or neck, but the visible tips intrude into the original silhouette.
- **Front symmetry: imperfect.** Reflecting the approximate beard silhouette about the x288 pixel boundary (pixel x paired with 575−x), 282 of 2,022 occupied mirrored pairs disagree. This includes edge/noise variation; it is not an exact measure of the intended shape. The raw result is not pixel-symmetric.

## Uncovered dummy and background — fail

The guide has 100,500 non-magenta dummy pixels; **0 / 100,500** are exactly unchanged. That aggregate includes beard-covered pixels, but the following fully uncovered samples independently prove re-rendering:

| Uncovered region or pixel | Guide | Raw result |
| --- | --- | --- |
| Front scalp x258–317, y482–521 | Original guide blocks | 0 / 2,400 pixels unchanged |
| Back scalp x1218–1277, y482–521 | Original guide blocks | 0 / 2,400 pixels unchanged |
| Front scalp (288,500) | (250,220,0) | (247,211,5) |
| Back scalp (1248,500) | (250,220,0) | (250,214,7) |
| Uncovered front neck (288,690) | (150,120,0) | (158,116,1) |

The source already contains several flat yellow and olive block colours; those were the preservation target. The output adds within-block texture/highlight variation and changes those colours across the heads and necks.

Of the guide's 1,472,364 magenta background positions, only **1** remains exactly #FF00FF. Some background positions legitimately receive beard pixels, but the dominant output colour is (252,3,250), occurring 581,594 times, demonstrating widespread background recolouring. Total exact source/output pixel matches across the entire canvas: 1 / 1,572,864.

## Palette and grid — fail

The raw output has **29,051 distinct RGB colours**, not the original guide palette plus the four permitted greys and #24161f outline. **1,572,862 / 1,572,864** pixels fall outside that combined allowed palette.

The prescribed 10×10 beard block x278–287, y642–651 contains **78 distinct colours**. Examples within this single block: (278,642)=(194,189,185), (279,642)=(208,203,205), (278,643)=(219,216,220), (287,651)=(185,184,186). The uncovered forehead block x278–287, y492–501 contains 40 colours. These measurements establish within-block variation and noncompliant fine detail; the output does not maintain flat, hard-edged 10×10 art pixels or the exact outline palette.

## What remains correct

Canvas dimensions are 1536×1024. The three views remain front, right-facing side, back, in approximately the original locations. There is no body, clothing, prop, text, head hair, or newly rendered human face. These visual successes do not imply exact head geometry preservation: the source pixels and edges were re-rendered, and exact silhouette identity is not certified.

## Raw-file integrity

`out/be.png` is a byte-for-byte copy of the sole built-in tool result. Source result: `/home/kolache/.codex/generated_images/01a276c8-ce67-79b2-832e-1f452a614b53/exec-32c8c969-d8d7-4157-a0af-8d70465acb1b.png`.

Both files have SHA-256 `b06b46a3e67df1e7d28a275800b0c7de5c0c1be69aa3da6eda3df8673076ff21`.

Retained at the requested destination despite failed checks because this run explicitly permits exactly one image-tool attempt and requires the raw result. No other design was edited.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 1 (with the beard placement map). Narrow chinstrap along the jaw from ear to ear, no moustache, all marks visible. Weaknesses: the dummy's mouth bar was redrawn wider and taller (olive around x248-327, y602-621) and the head re-rendered with highlights; the strap is thin at the sideburns.

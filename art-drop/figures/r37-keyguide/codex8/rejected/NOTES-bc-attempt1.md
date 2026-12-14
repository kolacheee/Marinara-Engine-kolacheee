# bc goatee — Attempt 1

## Result

**Fails BRIEF8's strict acceptance rules.** Exactly one built-in image-tool attempt was made, editing `head-guide-key4.png` with `style-ref-r26.png` attached as style-only reference. The raw output is saved as `out/bc.png`, without resizing, palette snapping, compositing, cleanup, or any other image modification. No retry was made because the user explicitly limited this run to one attempt. Only bc was worked on.

The sheet depicts a connected moustache and small pointed chin beard with clear cheeks, in front and right-facing side views. No scalp hair, body, clothes, extra facial features, or text was added. The back view has no visible beard. However, the mouth placement repeats the earlier error, and the guide/background were extensively repainted.

## Measurement method

Coordinates below are inclusive, zero-based image pixels, measured directly in the raw PNG against the original key4 image using Pillow. Both images are 1536×1024; no alignment, resizing, or colour correction was applied. Exact preservation means identical RGB values, not visual similarity. For approximate beard bounds only, a diagnostic mask identifies dark/neutral pixels with `max(R,G,B)-min(R,G,B)<55` and `max(R,G,B)<245` in the front/side regions. This mask does not modify the image; its bounds include imperfect edge colours and are not an exact layer extraction.

## Critical mouth-placement failure

- Required moustache: y582–601 maximum, with its lowest block at y592–601, including outline. Required mouth bar: y602–611, front x268–307 and side x828–847, untouched #967800. Required chin beard: starts y612.
- **Front:** at y607 the beard/outline spans approximately x244–331, covering the whole required mouth bar. All 40 pixels across x268–307 classify as beard/dark at every row y602–610: 360/400 mouth-bar pixels are dark/neutral; the remaining y611 row is also changed. At (283,607), source #967800 becomes RGB(31,22,25).
- **Side:** at y607 the beard/outline spans approximately x793–847, again covering the entire required mouth bar. All 20 pixels across x828–847 classify as beard/dark at every row y602–610: 180/200 mouth-bar pixels are dark/neutral. At (833,607), source #967800 becomes RGB(30,22,27).
- The front opening is instead at approximately y611–620, with an edge transition at y621. At (283,617), the result is yellow RGB(252,214,2), whereas this location should already be chin beard. Across x268–307, the full chin-beard row resumes at y622, **10 pixels below the required start y612**. Six pixels classify as neutral at the y621 transition.
- The side opening is also too low: (833,617) is olive-like RGB(169,136,0), but the mouth bar belongs above it at y602–611. At (813,627), the result is still yellow RGB(255,224,5); at (813,632) the chin beard is RGB(196,201,203). The side chin top is staggered, not correctly positioned immediately below the original bar.
- Thus the explicit prompt instruction to draw the moustache one block higher was not followed. The original mouth bar is covered; the replacement opening is lower and its colour is not preserved.

## Landmark preservation

Every required landmark fails exact RGB preservation. Source landmark colour is #967800 / RGB(150,120,0).

| Landmark | Required rectangle | Pixels exactly unchanged |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0/300 |
| Front right brow | x298–327, y532–541 | 0/300 |
| Side brow | x798–827, y532–541 | 0/300 |
| Front left eye square | x248–277, y552–581 | 0/900 |
| Front right eye square | x298–327, y552–581 | 0/900 |
| Side eye square | x798–827, y552–581 | 0/900 |
| Front mouth bar | x268–307, y602–611 | 0/400 |
| Side mouth bar | x828–847, y602–611 | 0/200 |

The brow and eye shapes remain visually recognizable and uncovered by beard, but their colours/edges were re-rendered. For example, (273,537) changes from RGB(150,120,0) to (162,129,0); (253,557) changes from (150,120,0) to (163,126,0).

## Dummy, palette, and pixel-grid failures

- Only **6/1,572,864 image pixels** exactly match the guide. This whole-canvas statistic includes legitimate beard edits, but the uncovered examples below independently establish prohibited repainting.
- Uncovered front head at (288,502): RGB(250,220,0) → (249,214,1). Side head at (768,502): (255,240,60) → (255,240,64). Back head at (1248,502): (250,220,0) → (251,217,2).
- Uncovered front neck at (288,692): RGB(150,120,0) → (162,123,1). Back neck at (1248,692): (150,120,0) → (162,122,1). The visible heads/necks have added colour variation and texture rather than exact flat source blocks.
- The actual non-magenta source pixels of the back dummy total 32,400; only **4/32,400** remain identical, despite this view needing no beard edit at all.
- No original background pixel retains exact #FF00FF: **0/1,472,364** match. The most common resulting colour at original background positions is RGB(252,3,250), occurring 425,193 times. The other dominant value is RGB(252,3,249), 415,362 times. Some original background positions legitimately fall under the beard, but this pervasive shift clearly affects the background itself.
- The result has **29,228 distinct RGB colours**, versus eight in the source. Of 6,961 pixels identified by the approximate beard mask, **zero** exactly match any of the four required greys or outline #24161f. This is diagnostic evidence of palette failure, not a claim that the mask is a perfect beard boundary.
- Hard uniform 10×10 blocks were not preserved: x268–277,y592–601 contains 88 RGB colours; x278–287,y632–641 contains 75; even the protected eye block x248–257,y552–561 contains 56. The untouched-intended head block x278–287,y492–501 contains 48 colours. The top-left background block x0–9,y0–9 contains 46. Soft/irregular edges and small-scale colour variation violate the no-antialiasing/no-gradient rule.
- Approximate beard top y587 is not the guide's y582/y592 block boundary; the result also has sub-block edge transitions. The required block grid is not strictly followed.

## Shape and layout checks

- Canvas dimensions and front / right-facing side / back order are correct. Heads remain visually close to their original size and locations, but pixel-exact silhouettes cannot be claimed after the widespread re-rendering.
- Approximate front beard bounds: x244–331,y587–665. Approximate side beard bounds: x786–847,y587–665. Both small pointed tips hang below jaw y642 in front of the neck as visually connected shapes and stay well above the y760 maximum. There is no shoulder cutout or straight chopped beard bottom.
- Front goatee is visually centered near the specified x288 axis; exact pixel symmetry is not established because of texture and irregular edges. Cheeks are mostly clear; this reads as a goatee rather than a full beard.
- Side beard lies against the lower face/chin with no obvious detached magenta gap. There is no scalp/forehead hair, and no hair stands in front of the forehead or upper face profile. These visual successes do not compensate for the protected mouth-bar failure.

## Raw-file integrity

The saved `out/bc.png` is a byte-for-byte copy of the sole tool output. Both source output and saved copy have SHA-256:

`1d376b67227388406693acd65514f4f3808f08972032c28d8426a56b94bcb9ae`

The exact prompt is recorded in `out/PROMPTS-bc.md` under `Attempt 1`. The failed result remains at the requested destination as the sole raw deliverable; no corrected or second attempt exists in this run.

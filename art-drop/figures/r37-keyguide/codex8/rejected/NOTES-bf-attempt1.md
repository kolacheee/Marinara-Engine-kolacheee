# bf — forked beard — Attempt 1

Exactly one built-in image-tool attempt was made. The edit target was `head-guide-key4.png`, with `style-ref-r26.png` attached as style-only reference and `beard-map-key4.png` attached as a placement map. Both requested briefs were read in full. Only bf was attempted.

**Result: non-compliant with BRIEF8.** The raw result is retained as requested at `out/bf.png`. No retry, resizing, palette snapping, cleanup, compositing, or pixel correction was performed. The saved PNG is byte-for-byte identical to the tool output. The user's one-attempt limit overrides the briefs' retry instructions.

## Measurement method

Coordinates below are inclusive, zero-based image coordinates. Pillow was used for read-only RGB comparisons against `head-guide-key4.png`, colour counts, and sampled rows/columns. Visual inspection was also used for shape assessment. The output is 1536×1024, matching the target. Because the output has textured/antialiased edges, approximate beard bounds use a colour classification (abs(R−G)<45, B≥R−10, R<235, G<235); these bounds are not claims of perfectly aligned hard edges.

## Critical mouth placement failures

- Required moustache: y582–601, lowest block y592–601, bottom edge y601. In front columns x273, x283, x303 and side column x833, the actual moustache/outline occupies approximately y592–621. Its bottom is about **20 pixels too low**. It covers the required mouth row and also y612–621.
- Required front mouth bar: x268–307, y602–611, original #967800. **0/400 pixels unchanged**; all 400 classify as beard colours. At (270,607), the guide is (150,120,0), but the output is (91,88,97).
- Required side mouth bar: x828–847, y602–611, original #967800. **0/200 pixels unchanged**; all 200 classify as beard colours. At (830,607), the guide is (150,120,0), but the output is (91,88,97).
- The visible opening instead falls at approximately **y622–631**, rather than y602–611. At (283,627) it is yellow (251,212,1); at (833,627) it is altered olive (141,105,3). Thus this is not the original mouth bar preserved in place.
- Required chin-beard top: y612, first block y612–621. In sampled front columns x273, x283, x303 and side column x833, the chin beard below the displaced opening begins at approximately **y632**, also 20 pixels too low.
- The exact placement-map boundaries were explicitly included in the prompt, including the instruction to draw the moustache one block higher than it would naturally. The image did not obey them.

## Protected landmark comparison

The brows and eyes remain visually recognizable as olive marks, but their pixels were repainted. Exact preservation fails:

| Landmark | Required rectangle | Pixels exactly unchanged |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0/300 |
| Front right brow | x298–327, y532–541 | 3/300 |
| Side brow | x798–827, y532–541 | 0/300 |
| Front left eye | x248–277, y552–581 | 0/900 |
| Front right eye | x298–327, y552–581 | 0/900 |
| Side eye | x798–827, y552–581 | 1/900 |
| Front mouth | x268–307, y602–611 | 0/400 |
| Side mouth | x828–847, y602–611 | 0/200 |

For example, (270,537) changes from (150,120,0) to (154,120,0), and (260,560) from (150,120,0) to (147,112,0). The beard appears clear of the brow/eye shapes, but that does not satisfy the requirement to leave them untouched.

## Dummy, background, palette and grid failures

- **Dummy re-rendering:** every one of the 9,000 original non-background dummy pixels in front region x180–389, y450–531 changes, and every one of the 9,600 in side region x670–879, y450–531 changes. These regions contain no beard. At (250,500), guide (255,240,60) becomes (254,232,62); at (290,500), guide (250,220,0) becomes (246,208,2).
- **Back view:** visually bare as required, with no detected beard pixels, but **0/32,400 original dummy pixels** in x1140–1359, y450–739 are preserved exactly. At (1200,500), guide (255,240,60) becomes (254,232,59); at neck coordinate (1250,680), guide (150,120,0) becomes (162,121,1). The back head and neck therefore fail exact preservation despite the correct broad silhouette.
- **Background:** no longer flat #FF00FF. For example (0,0) is (241,13,238), (100,100) is (252,3,249), and (1500,1000) is (252,3,250). Only 2 of 1,472,364 original magenta positions remain exactly magenta; that full count includes positions where beard extension was permitted, but the distant sample coordinates independently demonstrate background repainting.
- **Palette:** the output has 35,450 distinct RGB colours. Only 4 of 25,184 approximately classified beard pixels exactly match any of #3a3a40, #6e6e78, #a4a4ae, #d8d8e0, #24161f. The four-grey-plus-outline restriction fails.
- **Hard 10×10 blocks:** the beard block x248–257, y642–651 contains 52 distinct colours; an uncovered head block x278–287, y492–501 contains 57; background block x10–19, y10–19 contains 8. Fine texture and blended edges replace the required flat, hard pixel blocks.

## Shape and composition assessment

- The sheet keeps the requested 1536×1024 canvas and front/right-facing-side/back order. The heads remain approximately in their original positions and sizes visually; exact pixel preservation is demonstrably false, so exact silhouette registration is not certified.
- The front beard reads as bf: a moustache plus a medium beard with two tapered points and a central terminal split. The overall front shape is approximately centred on x288, but exact pixel symmetry is not established and the texture is asymmetric.
- Approximate beard-colour bounds: front x199–376, y572–700; side x709–865, y572–710. Both stay above the y760 limit. The high y572 pixels are lateral sideburns, not the central moustache.
- The beard broadly follows the jaw and extends below y642 in front of the neck as a connected upper mass with a forked lower end. It has pointed ends rather than a straight cut. The side view mostly merges the fork into one prominent hanging lobe, so correspondence to the front's two tips is weaker.
- No head hair, body, shoulders, clothes, props, or newly drawn facial features are visible. No hair stands in front of the upper forehead/profile. The existing dummy features have nevertheless been repainted, and the mouth-bar placement is a clear failure.

## Raw file integrity

SHA-256 of `out/bf.png`:

`487be20e2cf7d5b055aab61430bd4b886ee9f690da6036a4f47f71ed2825e344`

The exact prompt is recorded under `Attempt 1` in `out/PROMPTS-bf.md`. This is a raw single-attempt deliverable, not an accepted production sheet.

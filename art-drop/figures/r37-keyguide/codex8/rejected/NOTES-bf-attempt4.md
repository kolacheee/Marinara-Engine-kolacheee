# bf — Attempt 4

**Rejected against BRIEF8.** Exactly one built-in image-tool call was made in this run. The raw output is saved as `out/bf.png`; an identical rejected copy is retained as `out/rejected/bf-attempt4.png`. No resizing, palette snapping, cleanup, compositing, or pixel correction was performed. SHA-256 comparison confirmed that `out/bf.png` is byte-identical to the tool output.

Read BRIEF8.md and BRIEF6-hair.md in full. Attached only `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), and `beard-map-key4.png` (placement map). No earlier attempts were attached. The exact submitted prompt is appended under “Attempt 4” in `out/PROMPTS-bf.md`. It requested the measured-bias compensation: moustache lowest row y582–591, extra gap y592–611, and chin beard top y612, while explicitly protecting the actual olive mouth bar at y602–611.

## Pixel measurements

Coordinates are inclusive, with origin at the upper-left. Exact colour checks use the decoded original and output RGB pixels, without tolerance. Shape locations described as approximate are visual estimates because the output has textured, nonuniform edges rather than exact 10×10 blocks.

| Requirement | Measured result | Verdict |
| --- | --- | --- |
| Canvas 1536×1024, front / right-facing side / back | Dimensions and view order retained; overall head positions look consistent. Exact silhouette preservation is not established because edges were re-rendered. | Partial |
| Front mouth x268–307, y602–611 remains #967800 | **0/400 pixels preserved**. All 400 are beard-like neutral/dark pixels, not the original olive. At (288,607), RGB (150,120,0) became (85,70,77). | Fail |
| Side mouth x828–847, y602–611 remains #967800 | **0/200 pixels preserved**. All 200 are beard-like neutral/dark pixels. At (838,607), RGB (150,120,0) became (94,73,86). | Fail |
| Moustache above mouth, no lower than y601; compensated request y591 | Moustache begins around y592–593 and occupies the forbidden mouth rows y602–611 in both views. Front outer portions also continue into y612–621; at (268,612) the output is dark beard RGB (52,27,36). Compensation did not fix the placement. | Fail |
| Chin beard starts y612, immediately below mouth bar | At central front x283 and x293, the chin beard starts around **y642**, about 30 px too low. The intervening y612–641 remains yellow/brown instead of an immediately adjacent chin beard. At (288,627), output is yellow RGB (242,198,0). Side x818 similarly starts its lower beard at y642; side x833 starts around y632. | Fail |
| Visible dark olive separation between moustache and beard | The visible opening is too low and yellow/brown. At (288,617) output is (132,95,1); at (288,627), (242,198,0). The actual mouth bar is hidden by the moustache. | Fail |
| Front brow bars x248–277 and x298–327, y532–541 untouched | Left **0/300** exact; right **0/300** exact. The shapes remain visible but their colours are altered. | Fail |
| Side brow x798–827, y532–541 untouched | **0/300** exact pixels. | Fail |
| Front eye squares x248–277 and x298–327, y552–581 untouched | Left **0/900** exact; right **1/900** exact. No intentional beard covering, but re-rendered colours. | Fail |
| Side eye x798–827, y552–581 untouched | **1/900** exact pixels. | Fail |
| Every uncovered dummy pixel unchanged | Front crown x258–317, y472–521: **3000/3000 changed**. Side crown x728–777, y472–521: **2500/2500 changed**. Front (288,502): (250,220,0) → (251,211,0). Back (1248,502): (250,220,0) → (251,214,2). Back neck (1248,682): (150,120,0) → (158,118,1). This affects bald areas far from the beard. | Fail |
| Flat #FF00FF background | Only **7 pixels in the entire output** are exactly #FF00FF. At (100,100), original (255,0,255) became (252,3,250). | Fail |
| Four exact grey tones plus #24161f outline; uniform 10×10 blocks | Output has **35,956 distinct RGB colours**. In the beard core x238–337, y642–671, **0/3000 pixels** equal any of the five permitted beard colours. The 10×10 patch x258–267, y602–611 has **95 distinct colours**, and crown block x278–287, y492–501 has 56. The output is textured and softened, not uniform grid blocks. | Fail |

## Design and visual weaknesses

- The front beard does split into two visible tapered points, approximately around x258–267 and x308–317, ending around y710. A central notch opens around x288, y680; (288,682) shows neck-like olive RGB (151,116,0). The fork is recognizable and near the requested length, but the tips become brown/dark rather than retaining the required grey palette and exact outline.
- The beard is connected across the jaw around y642–671 and hangs in front of the neck. No visually apparent beard extent reaches beyond y760. The side view has an overlapping pointed profile near x818, y719; it does not clearly communicate two separate tips by itself.
- The front silhouette is roughly bilateral about x288, but its colour patches, moustache ends, and softened contours are not exactly symmetric.
- No head hair, drawn face, body, shoulders, clothes, accessory, text, or ground was added. The back remains visually bald, which suits this beard layer. No tuft projects in front of the side forehead or upper face. These successes do not offset the mouth-placement and preservation failures.

The requested single attempt has been exhausted. This file records a rejected raw result, not a production-ready sheet. No second call or repair was made.

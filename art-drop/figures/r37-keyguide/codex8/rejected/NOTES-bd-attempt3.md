# bd — Attempt 3

**Rejected against BRIEF8.** Exactly one built-in image-tool attempt was made in this run. The raw result remains at `out/bd.png`, with an identical archival copy at `out/rejected/bd-attempt3.png`. No resizing, palette snapping, cleanup, compositing or pixel correction was performed. No further attempt was made because the user limited this run to one call.

Both `BRIEF8.md` and `BRIEF6-hair.md` were read in full. The sole edit target was `head-guide-key4.png`; references were `style-ref-r26.png` (style only), `beard-map-key4.png` (placement only), and rejected attempt 2 (moustache shape only). The exact prompt is appended under **Attempt 3** in `out/PROMPTS-bd.md`. It explicitly requested the compensated central bottom row y582–591, the requested gap y592–611, and the intended final bottom edge y601, with the original mouth bar y602–611 untouched. bd has no chin beard.

## Measurements

Coordinates are inclusive, origin at the top-left of the full 1536×1024 image. Exact RGB comparisons use the original key4 guide. Approximate moustache bounds use pixels with RGB channel spread below 45, blue ≥ green, and red < 240 inside the mouth regions. These bounds are diagnostic, not exact segmentation: the generated texture and off-palette colours make a single exact silhouette boundary unavailable.

| Check | Measured result | Verdict |
| --- | --- | --- |
| Canvas and views | 1536×1024; front, right-facing side and back remain in the expected order and approximately the guide positions. | Canvas/order pass; exact preservation fails. |
| Front mouth bar x268–307, y602–611 | All 400 pixels differ from the guide; zero remain #967800. 384/400 meet the approximate hair classifier. At (288,607), source #967800 became #201118. | Fail: moustache/outline covers the bar. |
| Side mouth bar x828–847, y602–611 | All 200 pixels differ; zero remain #967800. 188/200 meet the approximate hair classifier. At (838,607), source #967800 became #3e363b. | Fail: bar is covered. |
| Main moustache bottom must end at y601 | Approximate hair pixels in front central columns x268–307 reach y614; side bar columns x828–847 also reach y614. | Fail: central lower edge is about 13 pixels too low. The requested upward correction did not resolve the previous error. |
| Mouth gap must stay at y602–611 | The apparent front opening remains below the moustache, around y615–621. At (288,617), source yellow #fadc00 became dark yellow-brown #8f6800. | Fail: opening is too low, and is not the original olive mouth bar. |
| Turned-down ends outside front bar columns | Thick paired moustache and downturned ends are visually present, with approximate overall front hair bounds x242–333, y585–627. | Shape broadly matches bd, but the central body still covers the bar between the ends. |
| Side must remain within original face profile | 111 approximate hair pixels lie over original magenta outside the side dummy, within x848–858, y592–613. Example (853,607): original #ff00ff became #190d11. | Fail: protrudes beyond the profile. |
| Brow bars: front x248–277 / x298–327, side x798–827, all y532–541 | Each 300-pixel bar has 300 changed pixels and zero exact #967800 pixels. | Fail: visually present but recoloured. |
| Eye squares: front x248–277 / x298–327, side x798–827, all y552–581 | Each 900-pixel square has 900 changed pixels and zero exact #967800 pixels. | Fail: visually present but recoloured. |
| Uncovered dummy pixels unchanged | All 100,500 original non-magenta dummy pixels differ. The uncovered back dummy alone contains 32,400 changed source pixels. At (1248,502), source #fadc00 became #fbd504; at (288,682), source olive #967800 became #a77901. | Fail: the whole dummy was re-rendered, including yellow regions and necks. |
| Flat #ff00ff background | All 1,472,364 original background pixels differ. At (0,0), #ff00ff became #f20fef. | Fail: background colour and flatness changed. |
| Exact hair palette and 10×10 blocks | Output has 28,084 unique RGB colours versus 8 in the source. None of the five allowed hair/outline RGB values occurs exactly. Original flat cell x278–287, y482–491 contains 53 output colours. Approximate hair boundaries include x242, y585 and y614, off the required x=8 mod 10 / y=2 mod 10 grid boundaries. | Fail: texture, colour drift and softened/nonuniform pixel edges. |
| Moustache only | No obvious added chin beard, cheek beard, head hair, body, clothes, props or new facial features. Back has no visible moustache. | Design category passes visually; back pixels still fail preservation. |

The requested y612 chin-beard top and y642 jaw / y760 maximum length are not applicable to bd, because this design contains no chin beard. The map's lower grey band was not intentionally drawn as a beard.

## Raw-file integrity

The copied `out/bd.png` and the image tool's raw PNG have the same SHA-256:

`fc832e64b425d86452d68fca727dedb6979cd06fc96cb0437e6f377ab2bd1f22`

This is a retained failed attempt, not an accepted production sheet. Main weaknesses: the moustache still overlaps both mouth landmarks; every landmark and uncovered dummy region is recoloured; the side silhouette protrudes; and palette/grid/background fidelity fails.

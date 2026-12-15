# tb — half-orc ornament, Attempt 2

**Result: fails the strict requirements; not accepted as a production-ready sheet.** Exactly one built-in image-tool attempt was made in this run. `out/tb.png` is the unmodified raw PNG copied from the tool output, with no resizing, palette snapping, compositing or cleanup. No retry was made. Attempt 1 and its prompt remain preserved.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full including its hair section. BRIEF9 takes precedence for ornament design and palette; the user's instructions take precedence for the single attempt and `out/` destination. Inputs, in order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map only). The exact prompt is appended under “Attempt 2” in PROMPTS-tb.md.

Raw size: 1536 × 1024, RGB. SHA-256: `a3f1fcb2c987a18c48ff0d8ef79be4fd2c03c846f39608c8b50dd841f67bc051`.

## Measurement method

Coordinates are zero-based and inclusive on the raw output. Pixel preservation and exact-colour counts compare decoded RGB values directly with the guide. Approximate fang bounds use blue pixels (B > R + 25, B > G + 10, G > 30) and dark pixels (all channels < 100) in small mouth-adjacent regions. These thresholds do not capture every softened edge pixel. The side-fang bounds exclude unrelated dark profile pixels starting at y=617. Measurements did not modify the image.

## BRIEF9: size, placement, blue palette and outline

The requested fangs are 10 × 20 px, at the mouth bar's outer ends. To leave all mouth-bar pixels intact, the prompt requested front footprints x=268–277 and x=298–307, y=582–601, and the visible side fang x=838–847, y=582–601. Each would touch the mouth bar at y=602 from above.

| Fang | Measured blue + dark bounds | Size | Difference from requested top-left |
| --- | --- | --- | --- |
| Front left | x=258–271, y=598–616 | 14 × 19 px | 10 px left, 16 px down |
| Front right | x=306–318, y=598–616 | 13 × 19 px | 8 px right, 16 px down |
| Side | x=818–831, y=598–616 | 14 × 19 px | 20 px left, 16 px down |

Blue interiors are x=261–267, y=601–613 (left), x=309–315, y=601–613 (right), and x=821–827, y=601–613 (side): bounding boxes only 7 × 13 px. They read as small rectangular tabs, with little upward fang taper. The front pair is approximately centred but is not pixel-exact mirror symmetry: the two outer widths differ. Comparing the front mouth region x=250–277, y=590–624 with the guide-compatible reflection x′=575−x gives 979 differing RGB pairs out of 980. Texture drift contributes to this result; it is not solely a shape-asymmetry measure. The guide's paired block footprints are centred on the pixel boundary x=288 (pixel-centre coordinate 287.5).

The drawings overlap the original mouth landmark: the front left threshold bounds intersect it at x=268–271, y=602–611; the right at x=306–307, y=602–611; the side at x=828–831, y=602–611. They also extend below the bar to y=616. The side fang is visibly attached to the head, without a magenta gap, but is too far left and too low. The back has no visible fang, as expected.

The colour appearance improved to blue rather than lavender, but exact palette compliance still fails. **None** of #183080, #2848c0, #6088f0, #a8c0ff or outline #24161f occurs anywhere in the output. Examples:

| Coordinate | Output RGB | Finding |
| --- | --- | --- |
| (264,604) | (75,154,246), #4b9af6 | Blue, outside allowed palette |
| (264,610) | (71,165,248), #47a5f8 | Blue, outside allowed palette |
| (312,604) | (82,165,248), #52a5f8 | Blue, outside allowed palette |
| (824,604) | (92,157,229), #5c9de5 | Blue, outside allowed palette |
| (264,598), left top outline | (43,32,11), #2b200b | Brownish dark, not #24161f |
| (818,607), side left outline | (29,6,2), #1d0602 | Brownish dark, not #24161f |
| (830,607), side right outline | (41,18,8), #291208 | Brownish dark, not #24161f |

The named rejected lavender values #8878e8 and #c8b8f8 also occur zero times. Visually, all three fangs have surrounding dark contours, but these contours are roughly 2–4 px thick, vary in colour, and have softened edges. They do not satisfy the crisp full exact-colour outline rule.

There is a geometric tension in the specification: a 10 px-wide overall fang cannot contain a visible blue interior plus a full surrounding outline made of 10 px blocks. The prompt retained both requirements and explicitly required a full outline, rather than waiving it as in Attempt 1. The output's finer outline satisfies neither strict grid nor exact palette. No silent enlargement or postprocessing was used to resolve this tension.

## BRIEF8: landmark preservation

The olive landmarks remain visually recognizable, but almost all their pixels were recoloured. No coloured face features from the placement map were visibly copied.

| Landmark | Required rectangle | Changed pixels |
| --- | --- | --- |
| Front left brow | x=248–277, y=532–541 | 299 / 300 |
| Front right brow | x=298–327, y=532–541 | 300 / 300 |
| Side brow | x=798–827, y=532–541 | 300 / 300 |
| Front left eye square | x=248–277, y=552–581 | 900 / 900 |
| Front right eye square | x=298–327, y=552–581 | 900 / 900 |
| Side eye square | x=798–827, y=552–581 | 899 / 900 |
| Front mouth | x=268–307, y=602–611 | 399 / 400 |
| Side mouth | x=828–847, y=602–611 | 198 / 200 |

There is no new hair or fringe, so the hair-specific forehead cutoff at y=521 is not a restriction on these mouth ornaments. The shared requirement for untouched visible brow bars and eye squares fails independently of ornament placement.

## Dummy, background, geometry and grid

The most serious failure is whole-sheet re-rendering. The original guide has eight exact flat colours; the output has 25,507 distinct RGB colours and visible texture on the dummy.

- 1,572,727 / 1,572,864 image pixels differ from the guide.
- 1,572,127 pixels outside the three requested fang footprints differ.
- 99,763 / 99,900 source dummy pixels outside those footprints differ. Those footprints are the prompt targets, not a segmentation of the misplaced output fangs.
- All 1,472,364 original background pixels differ. The output contains zero exact #FF00FF pixels.
- The entire back column x=1020–1475, y=0–1023 should be unchanged; 466,906 / 466,944 pixels differ.
- The front neck sample x=268–307, y=672–711 changes all 1,600 pixels and contains 106 output colours instead of one flat olive.
- All 98,304 pixels at y=960–1023 differ because the background was recoloured. There is no visible new ornament or body there.

| Uncovered pixel | Guide RGB | Output RGB |
| --- | --- | --- |
| (288,492), front crown | (250,220,0) | (248,217,6) |
| (288,692), neck | (150,120,0) | (159,124,1) |
| (250,535), brow mark | (150,120,0) | (139,105,2) |
| (250,555), eye mark | (150,120,0) | (156,117,2) |
| (280,605), exposed mouth centre | (150,120,0) | (142,114,0) |
| (1248,502), back skull | (250,220,0) | (246,213,1) |
| (260,467), original olive outline | (110,90,0) | (135,89,8) |
| (0,0), background | (255,0,255) | (242,13,241) |
| (1200,1000), background | (255,0,255) | (251,4,250) |

The outline sample at (260,467) shows a shift toward orange-brown, violating the instruction to preserve the original olive outline. The existing guide colour boundaries are approximately recognizable, but exact shape and registration are not preserved. A rough yellow/olive threshold (G > 40 and B < 100) gives front bounds x=189–387, y=462–720; side x=679–876, y=462–730; back x=1149–1346, y=462–720. The guide's corresponding overall dummy extents are front x=188–387, y=462–721; side x=678–877, y=462–731; back x=1148–1347, y=462–721. Threshold bounds are approximate because the generated edges are softened.

All visible ornament geometry stays within the requested front x=60–515 and side x=545–1000 columns; no fang crosses cuts x=528 or x=1008. Front/right-facing side/back order and canvas size are retained.

The hard 10 × 10 grid fails. Fang top y=598 and blue top y=601 are off the prescribed y=2 modulo 10 grid; fill widths are 7 px, and the outlines use finer detail. The nominal block x=258–267, y=602–611 contains 99 distinct RGB colours instead of a single flat colour. Fine texture and antialiasing affect both dummy and ornaments.

Scope is otherwise restrained: two front fangs, one visible profile fang, no visible rear fang, and no new face, hair, beard, horns, ears, body, clothes, shoulders, text or props. These successes do not overcome the preservation, palette, placement, symmetry and grid failures. The requested raw result is retained with this rejection assessment; no further attempt was authorized in this run.

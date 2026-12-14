# hl — Attempt 4

**Rejected against BRIEF8 and the user's stricter attempt-4 requirements.** Exactly ONE built-in image-tool edit was made. `out/hl.png` is the raw result, byte-identical to the tool's PNG: no resizing, palette snapping, compositing or cleanup. No retry was made. A duplicate is retained at `out/rejected/hl-attempt4.png`.

Both BRIEF8.md and BRIEF6-hair.md were read in full. Inputs were `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), and `out/rejected/hl-attempt3.png` (bowl shape only). The exact prompt was appended under **Attempt 4** in `out/PROMPTS-hl.md`. It requested y501 as the lowest front fringe pixel over x238–337, and no side hair right of x768 below y501.

## Measurement method

Coordinates are zero-based, inclusive, on the raw 1536×1024 image. Pillow compared original RGB values without modifying either image. Rectangle change counts and quoted pixel values are exact. Hair-edge estimates use a conservative grey/dark colour classifier (channel spread under 65, blue over 15, green under 235); textured edges and colour contamination mean these estimates are not exact semantic boundaries. Direct samples independently demonstrate the failures.

The source guide itself contains eight flat colours, including several yellow/olive regions. Preservation means copying each source pixel, not flattening the whole source into a single yellow.

## Fringe height — failed

- Front requested limit: y501 over x238–337, exposing y502–531. All **3,000/3,000** pixels in that required exposed strip changed. At (288,507), source RGB (250,220,0) became grey (146,144,148); at (288,517), it became (92,81,85). These are hair inside the requested clearance.
- BRIEF8 forbids hair at or below y521 in x238–337. Definite dark hair remains at (243,527), RGB (30,4,15), and (333,537), RGB (50,8,21). Sampled lower hair edges are approximately y529 at x263, y528 at x293 and x323, and y538 at x333. The fringe is still about 2–4 art blocks below the requested y501 at these columns; the intended compensation did not work.
- Side requested limit: all hair right of x768 ends by y501. At (803,517), output RGB is (131,123,121); at (843,517), it is (120,128,129): both remain hair below that limit. Sampled lower edges are approximately y538 at x773, y529 at x783, and y528 at x843. BRIEF8's weaker side exclusion also fails: hair persists right of x788 below y520.

## Locked landmark rectangles — failed

All **4,200/4,200** landmark pixels differ from the guide's #967800. Front brow bars have largely been painted yellow rather than preserved as olive bars. Eyes and mouths remain recognizable as marks but their colours changed.

| Landmark | Inclusive coordinates | Changed / total |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 300 / 300 |
| Front right brow | x298–327, y532–541 | 300 / 300 |
| Side brow | x798–827, y532–541 | 300 / 300 |
| Front left eye | x248–277, y552–581 | 900 / 900 |
| Front right eye | x298–327, y552–581 | 900 / 900 |
| Side eye | x798–827, y552–581 | 900 / 900 |
| Front mouth | x268–307, y602–611 | 400 / 400 |
| Side mouth | x828–847, y602–611 | 200 / 200 |

Examples, all originally RGB (150,120,0): front brow (253,537) became (251,203,0); front brow (303,537) became (250,201,0); side brow (803,537) became (204,151,0); front eye (253,557) became (158,106,0); side eye (803,557) became (155,103,0); front mouth (273,607) became (161,108,0); side mouth (833,607) became (147,102,0).

## Exposed dummy and side profile — failed

- The tool again re-rendered the dummy. Uncovered neck pixels, all originally (150,120,0), became (167,111,1) at (288,687), (168,112,1) at (768,697), and (169,113,1) at (1248,687). Their altered colours and texture are not attributable to hair coverage.
- Hair projects forward of the original side forehead. At y497, the guide ends at x837; (843,497) was magenta but is now dark hair RGB (26,2,16), six pixels forward. At y507, the guide ends at x847; (848,507) is now dark outline RGB (45,5,28), also outside the original profile. Approximate right hair edges reach x844 at y492 and x851 at y501, versus guide x837.
- The side hair appears connected to the forehead without a visible detached magenta slit, but this does not compensate for the overhang and low fringe.

## Shape and coverage

- The compact rounded bowl, small crown tuft, visible lock divisions and crown-down highlight bands remain recognizable. Tips are uneven and stepped, though the fringe still reads comparatively blunt. Exact symmetry about x288 is not established; the generated edges are irregular.
- Side rear locks extend toward y600–610 visually, below the intended mid-ear level near y562. The full back-skull coverage rule still fails: uncovered yellow/olive remains at (1233,637), RGB (194,146,0), and (1248,632), RGB (192,140,6), where hair should cover the lower back skull.
- Front/right-facing side/back order and approximate guide placement remain. No body, clothes, accessory or extra design was added; all hair remains above y960. Exact dummy geometry/pixel preservation cannot be claimed.

## Canvas, palette and grid

- **Dimensions pass:** 1536×1024.
- **Background fails:** zero exact #FF00FF pixels. Most common output colour is RGB (252,5,250), occurring 605,295 times; background is shifted and non-flat.
- **Palette fails:** 39,038 distinct RGB colours. 1,572,861 of 1,572,864 pixels fall outside the union of the original guide colours and the five permitted hair/outline colours.
- **Uniform 10×10 blocks fail:** all 442 fully hair-classified guide-grid cells tested contained multiple RGB values. Nominal chunky shapes have textured interiors and softened edges, not exact flat blocks.

Raw PNG SHA-256: `a25e1aae542187cb31e588f709ed512dbceb602ee583a2514830d8423e6a09be`.

The result is retained for review, not accepted as a compliant hair layer. The main failures remain low fringe, forward side overhang, erased/recoloured landmarks, and wholesale changes to protected dummy/background pixels.

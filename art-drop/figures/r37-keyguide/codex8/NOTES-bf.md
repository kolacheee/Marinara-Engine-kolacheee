# bf — Attempt 2

**Does not pass BRIEF8.** Exactly ONE built-in image-tool attempt was made in this run. The raw result is saved as `out/bf.png`, without resizing, palette snapping, compositing, cleanup, or any pixel modification. No retry was made. Attempt 1 remains in `out/rejected/bf-attempt1.png`.

Inputs: `head-guide-key4.png` (edit target), `style-ref-r26.png` (style only), `beard-map-key4.png` (placement only). Both requested briefs were read in full. Only bf was worked on. The exact prompt is appended under “Attempt 2” in `out/PROMPTS-bf.md`, including the requested upward compensation: commanded moustache bottom y591, commanded gap y592–611, beard top y612.

## Measurement method

Coordinates are zero-based, inclusive, on the raw 1536×1024 output. Exact preservation counts compare RGB pixels directly with `head-guide-key4.png`. Shape boundaries below use nearest-colour classification against guide colours and the permitted beard palette; these are approximate semantic boundaries, not claims of exact palette compliance. The output has extensive colour drift. Pillow was used for read-only inspection; the existing `check8.py` could not run because NumPy is unavailable, so equivalent relevant measurements were made without NumPy.

## Critical placement failures

| Check | Required | Observed |
|---|---|---|
| Front mouth bar | x268–307, y602–611, unchanged #967800 | 0/400 pixels preserved; 0/400 exact #967800. Covered by moustache. At (283,607), RGB is (171,172,177), instead of (150,120,0). |
| Side mouth bar | x828–847, y602–611, unchanged #967800 | 0/200 pixels preserved; 0/200 exact #967800. At (833,607), RGB is (208,207,208). |
| Front moustache | Nominal y582–601; compensated command bottom y591 | At x283 and x288, classified beard runs y592–620, covering the entire required mouth-bar height. The upward correction failed. |
| Front mouth opening / chin top | Mouth y602–611; chin starts y612 | At x283 and x288, the dummy-colour opening is y621–641 and chin beard starts y642: approximately 30 px too low for the chin top. At (283,627), the opening is (170,127,1), not exact guide olive. |
| Side mouth opening / chin top | Mouth y602–611; chin starts y612 | At x833, beard runs y592–630, opening y631–641, then chin beard y642–719. Opening again too low. At (833,637), RGB (160,114,7) replaces a source magenta pixel, showing a changed lower profile as well. |

## Fork and silhouette

- The fork is visibly stronger than rejected attempt 1: two long pointed front prongs, with a substantial central notch, rather than a shallow division. Approximate front tip columns are x248–257 and x318–327, ending at y740. This is about 20 px below the requested y720, although still above the BRIEF8 maximum y760.
- At x288, the beard ends around y690 before the central exposed neck area y691–719. The visible notch is centred near x288 but its opening begins later than the prompt's suggested y672. The upper beard stays joined above the terminal split.
- Side view also has two outlined prongs, the longer at approximately x798–807 ending y740, and another near x843 ending y730. This reads as a fork but has different tip heights in profile.
- Cheek/jaw growth, a connected hanging beard, and the general front/side/back order are present. No head hair, body, shoulders, clothes, props, added facial features, or text. No hair projects in front of the forehead. Back view has no added beard, but its source colours are not preserved.
- Front silhouette is roughly balanced about x288; exact pixel symmetry is not established and the raster contains unequal colour variation.

## Protected marks and dummy preservation: fail

Brow/eye marks remain visually recognizable and are not visibly covered by beard, but nearly every pixel has been recoloured. Exact RGB matches within each required rectangle:

| Mark | Rectangle | Preserved / total |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 1 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Side eye | x798–827, y552–581 | 1 / 900 |

For example, brow pixel (253,537) changes from (150,120,0) to (146,109,1), and eye pixel (253,557) changes to (148,108,0). This violates the untouched-mark rule even where their shapes remain recognizable.

Among source non-magenta pixels in the uncovered front upper-head region x188–387, y462–581, only 1/18,800 pixels is preserved. Among the back dummy's source non-magenta pixels within x1148–1347, y462–722, only 1/32,400 is preserved. Examples: (283,497) changes from (255,240,60) to (254,231,61); (1243,497) changes from (255,240,60) to (253,231,63); back neck (1243,687) changes from (150,120,0) to (161,119,1). The source already has multiple flat yellow blocks; the failure is that their exact values and flatness were changed, not merely that the output contains several yellows.

## Canvas, background and pixel style

- Dimensions remain 1536×1024; head placement and view order appear broadly retained. Exact source shapes cannot be certified because edges and colours were re-rendered.
- Background is not flat #FF00FF: only 1 pixel in the entire output is exactly that colour. At (0,0), source (255,0,255) becomes (243,14,241).
- The image contains 38,589 distinct RGB colours, far beyond the supplied guide palette plus five permitted beard colours. The 10×10 moustache block x248–257, y602–611 alone contains 65 distinct colours. Fine texture and softened/shifted edges violate the flat-colour, hard-edged, exact 10×10 grid requirement. Overall chunky clusters and grey highlight locks do resemble the style reference, but this is not palette- or grid-clean production art.

## Raw-file verification

`out/bf.png` and the built-in tool's original PNG have identical SHA-256:

`d326feed5946c4d6fdffa0497cde650a6f56fa388f1218b4dafba28a22c0a6fd`

The requested output is retained at `out/bf.png` for review despite these failures. It has not been accepted as compliant or corrected after generation.


## Accepted by the round runner (Claude), after measuring

Chosen: attempt 2 of 4 (the clearest fork: two pointed tips with a V notch below the chin, moustache, cheeks and jaw covered, within y760). FAILS the mouth-bar rule in all four attempts: the moustache lies on the mouth bar and the visible gap is one block lower; the placement map, bias compensation and fresh redraws did not fix it. Dummy re-rendered with highlights.

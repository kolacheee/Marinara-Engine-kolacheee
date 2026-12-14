# bb — Attempt 2 review

**FAIL: this raw result does not meet BRIEF8.md.** Exactly one built-in image-tool attempt was made in this run. No retry, resizing, palette snapping, compositing, or cleanup was performed. Both requested briefs were read in full. Only bb was requested. The raw output is saved as `out/bb.png`; the exact prompt is appended under `Attempt 2` in `out/PROMPTS-bb.md`.

Inputs: `head-guide-key4.png` as edit target, `style-ref-r26.png` as style-only reference, and `out/rejected/bb-attempt1.png` as beard-shape-only reference. The rejected attempt was not the edit target. The original guide and references remain unchanged.

Image dimensions: 1536 × 1024. SHA-256: `54b26223263b0bd482a963e82360aa825879c7aacbb4f2b49e73e395a06cf695`.

## Measurement method

Coordinates are zero-based original-resolution image pixels; ranges are inclusive. Pillow read pixels without modifying the image. Exact preservation counts compare RGB values directly with `head-guide-key4.png`.

For approximate beard extents and row occupancy, pixels were classified as magenta-like when R−G > 60 and B−G > 60, yellow/olive-like when R−B > 35 and G−B > 20, and beard-like otherwise. Large four-connected components were measured in the front, side and back regions. This is a diagnostic heuristic, not a perfect semantic mask; softened boundaries and colour drift introduce ambiguity. Exact landmark comparisons do not depend on that heuristic.

The guide itself contains eight flat colours, including pre-existing yellow highlight blocks and olive shading blocks. Preserving it means preserving those original pixels exactly, not flattening or recolouring them. The generated output fails that requirement.

## Mouth and moustache — FAIL

The prompt explicitly required the moustache one block higher than natural placement, its lowest row including outline at y592–601, the original mouth bar exposed at y602–611, and chin beard starting at y612. The tool did not obey these coordinates.

| Check | Required | Measured result |
|---|---|---|
| Front mouth bar | x268–307, y602–611, untouched #967800 | 0/400 original pixels preserved; all 400 classify as beard-like. Fully covered by moustache. |
| Side mouth bar | x828–847, y602–611, untouched #967800 | 0/200 original pixels preserved; all 200 classify as beard-like. Fully covered by moustache. |
| Moustache lower edge | Lowest row y592–601 | Both mouth-width strips remain entirely beard-like through y602–621. The moustache extends at least two block rows too low. |
| Front opening | Original bar at y602–611 | Misplaced yellow/olive opening at y622–642: 399/400 yellow/olive pixels in y622–631 and 400/400 in y632–641. |
| Side opening | Original bar at y602–611 | Misplaced opening around y622–642: 176/200 yellow/olive pixels in y622–631 and 190/200 in y632–641. |
| Chin start | y612 | At the mouth strips, y612–621 still belongs to the moustache, followed by the misplaced opening. The full front and side strip widths resume beard-like coverage at y643. |

Examples: front (283,607) is RGB (133,132,135), and side (833,607) is (210,210,207), instead of the original (150,120,0). Front (283,617) is the dark moustache edge (22,2,13); (283,627) is (237,188,1), and (283,637) is (166,124,0), in the misplaced opening. Side (833,637) is newly invented olive (161,121,0) where the guide was magenta.

## Tip height and beard design — FAIL / partial visual success

The major front beard-like component spans approximately x189–385, y583–778; the side component spans x719–865, y582–778. Both tips therefore reach **y778**, 38 pixels below the requested y740 endpoint and 18 below the hard y760 limit. Bottom component samples are (278,778) in front and (808,778) at the side. The front measurement region contains 554 beard-like pixels below y760; the side contains 389. The previous rejected image measured y796, so the new result is shorter, but still too long.

The result retains the rejected attempt's broad flowing grey locks, full moustache and connected long beard. It hangs in front of the neck below jaw y642 without shoulder cutouts or a straight clipped bottom. However, the point remains fairly sharp rather than softly rounded. The front silhouette is roughly centered about x288, but the internal locks are visibly asymmetric rather than mirrored.

The same general beard is recognizable in front and side. The back has small protruding lower side masses, approximately x1159–1207, y591–661 and x1287–1334, y592–662, with the back skull remaining bald. No body, shoulders, clothes, props, scalp hair or newly drawn facial features were added. There is no separate hair mass standing in front of the side forehead or upper face. These visual successes do not overcome the pixel preservation failures.

## Protected landmarks — FAIL

The brows and eyes remain visually olive and clear of beard, but every protected landmark was recoloured. Mouth marks are covered as well.

| Landmark | Required rectangle | Exact original pixels retained |
|---|---|---:|
| Front left brow | x248–277, y532–541 | 0/300 |
| Front right brow | x298–327, y532–541 | 0/300 |
| Side brow | x798–827, y532–541 | 0/300 |
| Front left eye | x248–277, y552–581 | 0/900 |
| Front right eye | x298–327, y552–581 | 0/900 |
| Side eye | x798–827, y552–581 | 0/900 |
| Front mouth | x268–307, y602–611 | 0/400 |
| Side mouth | x828–847, y602–611 | 0/200 |

## Uncovered dummy and background — FAIL

The tool re-rendered the dummy, introducing texture and colour shifts despite explicit instructions to preserve every uncovered original pixel.

| Uncovered test region | Exact original pixels retained |
|---|---:|
| Front upper head x238–337, y492–531 | 0/4,000 |
| Side upper head x718–817, y492–531 | 0/4,000 |
| Back crown x1218–1277, y482–531 | 0/3,000 |

Representative RGB changes:

- Front head (263,507): (255,240,60) → (254,231,70).
- Side head (753,507): (250,220,0) → (253,211,3).
- Back head (1253,507): (250,220,0) → (249,207,3).
- Back neck (1243,687): (150,120,0) → (170,123,2).
- Exposed side neck (743,697): (150,120,0) → (169,128,0).
- Background (0,0): (255,0,255) → (242,15,239).

None of the 1,472,364 originally magenta pixels retain exact #FF00FF. That total includes legitimate beard additions, but the uncovered corner independently proves background recolouring. Canvas size and view order remain correct; exact head geometry cannot be accepted as preserved because the source pixels were re-rendered.

## Palette and grid — FAIL

The output contains 43,779 distinct RGB colours. Exact allowed beard-colour counts across the full image are: #3a3a40: 0; #6e6e78: 0; #a4a4ae: 0; #d8d8e0: 0; outline #24161f: 3. This fails the four-grey-plus-outline palette.

Blocks look chunky at a distance but are textured and softened, not uniform 10 × 10 cells. On the guide grid x=8+10k, y=2+10k, sample cells contain:

- x268–277, y602–611: 89 colours.
- x278–287, y702–711: 94 colours.
- x748–757, y672–681: 100 colours.
- Uncovered dummy x248–257, y502–511: 19 colours.

Each should be one flat colour. The prompt also repeated the requested exact y740 endpoint alongside the guide grid; y740 lies inside the grid row y732–741. This one-pixel specification tension cannot explain the measured y778 endpoint or the other failures.

The raw image remains the requested one-attempt deliverable, **not an accepted compliant beard layer**. No further attempt was made.

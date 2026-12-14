# hl — Attempt 1 review

**Result: fails the strict briefs.** Retained as `out/hl.png` because this run explicitly permits exactly one image-tool attempt. No retry, resizing, palette snapping, compositing, repainting, or cleanup was performed. Only hl was generated. The built-in image tool edited `head-guide-key4.png` with `style-ref-r26.png` attached as style-only reference. The exact submitted prompt is in `PROMPTS-hl.md`, under “Attempt 1”.

## Raw file and measurement method

- PNG, 1536 × 1024, matching the required canvas dimensions. Byte-for-byte copy of the tool output, verified against its original file.
- SHA-256: `70af5f0a3a5fc13eea260525bfbb2a5900868b2de061f0b39b922f13abdf7417`.
- Coordinates below are zero-based original image pixels; all ranges are inclusive. RGB values and exact-match counts were read directly with Pillow, without modifying either image.
- The supplied guide itself contains multiple flat yellow/olive colour blocks, rather than one uniform head colour. Its eight colours include background #ff00ff, main yellow #fadc00, highlight #fff03c, and olive #967800. Preservation was therefore measured against the actual source pixel at each coordinate. Existing source shading does not justify adding new shading or shifting colours.

## Landmark preservation — FAIL

The marks remain recognizable but are not pixel-identical. Only 11 of the 4,200 required landmark pixels retain their source RGB value #967800.

| Landmark | Required rectangle | Exact source pixels retained |
| --- | --- | ---: |
| Front left brow | x 248–277, y 532–541 | 1 / 300 |
| Front right brow | x 298–327, y 532–541 | 0 / 300 |
| Side brow | x 798–827, y 532–541 | 1 / 300 |
| Front left eye square | x 248–277, y 552–581 | 0 / 900 |
| Front right eye square | x 298–327, y 552–581 | 0 / 900 |
| Side eye square | x 798–827, y 552–581 | 1 / 900 |
| Front mouth bar | x 268–307, y 602–611 | 5 / 400 |
| Side mouth bar | x 828–847, y 602–611 | 3 / 200 |

Examples: front brow (258,536) changed from (150,120,0) to (154,117,0); side eye (808,562) changed from (150,120,0) to (152,114,0); side mouth (838,606) changed from (150,120,0) to (142,113,0). Human eyes or other face features were not deliberately added, but the dummy landmarks were re-rendered.

## Uncovered dummy and background — FAIL

- Exposed front face rectangle x 238–337, y 582–631 retains only 5 / 5,000 original pixels. At (288,590), source yellow (250,220,0) became (251,217,2).
- Exposed side face (818,590) changed from (250,220,0) to (252,213,1).
- Each of three exposed neck sample rectangles retains 0 / 2,000 source pixels: front x 258–307, side x 738–787, back x 1218–1267, all y 672–711. At (288,690), source olive (150,120,0) became (154,114,0). The output visibly adds tonal texture to the necks and heads.
- There are **zero exact #ff00ff pixels** in the output. At (0,0), source (255,0,255) became (243,14,239); the most frequent output colour is (252,3,250). Thus even the apparently magenta background was changed.

## Forehead clearance and side profile — FAIL

- BRIEF8 prohibits hair at y >= 521 within front x 238–337. Definite dark hair/outline pixels occur at (240,525) = (30,13,19), (300,525) = (41,5,15), and (330,525) = (49,23,36). The fringe does not maintain the required clear block above the brows.
- In the side view, hair is prohibited at x > 788 and y >= 521. At (820,525), dark hair/outline is (33,9,17). This violates the side forehead clearance.
- Hair also extends in front of the original side forehead contour. At y = 465, the guide ends at x = 807, but (820,465) contains grey hair (160,152,164), 13 pixels farther forward. At y = 495, the guide ends at x = 837, but (845,495) contains hair (126,123,128), 8 pixels farther forward. At (858,512), source background was replaced by dark outline (24,9,14), beyond the original x = 857 contour.
- The side hair looks connected to the head; no large detached strip or magenta gap is apparent. This visual observation does not excuse the measured overhang and clearance failures.

## Coverage, design, symmetry, pixel grid — mixed / FAIL

- The rounded short cut, crown tuft, ragged lock tips and downward highlight strands are present in all three views. It reads as locks rather than a completely smooth helmet. The front is approximately bowl-shaped; the side has longer low tips, making its mid-ear length less consistent.
- The back does **not** cover the whole back of the skull. Yellow remains below its ragged edge, including (1248,610), (1238,625), and (1248,635). The rectangle x 1218–1277, y 612–631 visibly remains yellow/olive rather than hair. This is a coverage failure even though the lower skull also has colour drift.
- Front symmetry is not exact. The mirrored block-centre pair (240,500) / (335,500), using the guide's x = 288 boundary axis, contains (201,201,206) / (62,56,64). Highlight and lock treatment differs substantially across the centre.
- The hair has a chunky stepped appearance, but edges and interior colours are textured/softened at image-pixel scale. The 10×10 hair block x 278–287, y 442–451 contains 78 distinct colours; a solid art-pixel block should have one. Exact grid and hard-edge requirements fail.
- The complete image contains 40,192 distinct RGB colours. **Zero pixels match any of the five permitted hair/outline colours exactly** (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0, #24161f). The prescribed palette fails despite the broadly grey appearance.
- Canvas size and front/side/back order are retained. The head and neck silhouettes appear in approximately the original locations, but pixel-perfect preservation cannot be claimed. No body, shoulders, clothes, accessory, ground, or labels were added. Hair stays well above y = 960. No major holes inside the main hair masses are visible.

This raw result is a failed precision attempt, not a production-ready hair layer. The principal failures are global recolouring/re-rendering, altered landmarks, insufficient fringe clearance, forward side overhang, exposed back skull, and non-exact palette/grid.

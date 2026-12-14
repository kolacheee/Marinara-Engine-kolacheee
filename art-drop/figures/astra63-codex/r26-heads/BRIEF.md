# Grid-native heads for the r26 town sprites

Draw a set of character heads (face, eyes, hair) entirely in code, directly on the final pixel grid, with no
reduction step anywhere. These heads will be joined onto existing bodies, so position and size are pinned.

Python with numpy, Pillow and SciPy: `.venv/bin/python`. Work only inside this folder.

## Method (required)

Use the method described in `method/METHOD-astra63-faces-hair.md` and shown in `method/draw.py`: 8-bit
palette-indexed layers, integer polygons/lines/points, 4-tone ramps per material, a 1 px ink contour added per
part from its own mask, binary alpha, layers stacked by mask paste. `method/` is a METHOD reference only: do not
reuse its head, eye or hair drawings. Its short, chunky proportions and saturated colours were rejected; do not
carry them over.

## Grid and position (pinned)

- Each view is a 96x128 window (transparent). The neck pivot (centre of the neck base) is at window (48, 88).
- `ref/guide-front.png`, `ref/guide-side.png`, `ref/guide-back.png` are the bald mannequin at exactly this grid
  (also at 5x in `ref/guide-*-5x.png`). The skull spans rows 54 to about 86 and is about 40 to 44 px wide.
  Your face shape must match the guide's skull and neck position within 1 px, so it fits the existing bodies.
  Hair may extend anywhere in the window.
- Views: front, side facing right, back. Each is its own drawing, not a rotation.

## Layers per head and view (palette-indexed PNG)

- `face`: ONE closed shape including the skull, ears, jaw, chin and a neck stub down to row 100, 8 px each side
  of x 48. It contains nose, mouth and cheek shading. There must be no seam between chin and neck.
- `eyes` and `eyes_blink` (empty for the back view).
- `hair_front` (fringe, sides, everything in front of the face) and `hair_rear` (behind the head and neck).
  Brows go in `eyes` using hair colours.
- Use the same slot numbering and `ramps.json` layout as `method/ramps.json`, and write the slot table into
  `out/NOTES.md`. Earthy, muted ramps as in the style reference, 4 tones per material, at least 6 skin tones
  from very fair to very dark, 8 or more hair colours (children: none grey or white), 5 iris colours.

## Designs (fresh)

6 adults and 3 children:
- adults: one elder with a beard, one with a bun, one with a bob, plus three more of your own (vary length,
  texture and parting: e.g. flowing shoulder locks, curls, swept short);
- children: same skull size as the guide, rounder cheeks, bigger eyes, youthful styles.

Style reference only, `ref/style-ref-r26.png` (do not copy its characters): flowing locks with clear clumps and
light edges, thick brows, eyes with whites, a two-tone iris, a pupil and a glint, about 5 to 6 px wide on this
grid, warm upper-left light, coloured dark contours, small nose and mouth marks, expressive but grounded adult
faces (not chibi, not anime-huge eyes on adults).

## Verifier (`out/verify.py`, must pass)

For every head x view x layer: each layer is one closed silhouette (or empty), the 1 px ink contour is closed,
the jaw and neck stub are continuous (no transparent pixel between chin and row 100 inside the neck columns),
the face matches the guide skull within 1 px, and every combination with 6 skin tones stacks without holes
(face + eyes + hair_front + hair_rear on top of the guide's shoulders).

## Deliverables in `out/`

- `heads/<id>/<view>/<layer>.png` plus `ramps.json`, `draw_heads.py`, `verify.py`.
- `heads-sheet.png`: every head in all 3 views at 4x, composited on the guide body in varied skin/hair colours,
  on mid grey; plus a row at 1x at true size.
- `NOTES.md`: method, slot table, and an honest list of weaknesses.

Inspect every head and view at 4x yourself before finishing, and redraw anything that looks off-model,
asymmetric when it should not be, noisy, flat, or that loses pixels. Quality matters more than speed.

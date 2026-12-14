# Grid-native heads, round 2: the r26 look

Draw character heads (face, eyes, hair) entirely in code, directly on the final pixel grid, with no reduction
step anywhere. They will be joined onto existing bodies, so position and size are pinned.
Python with numpy, Pillow and SciPy: `.venv/bin/python`. Work only inside this folder.

A first round had perfect execution (no artifacts, clean joins) but the wrong style: round, soft, same-template
faces, hair hugging the skull. This round must hit the TARGET LOOK below.

## Target look

`ref/target-look.png` shows the look to reach (style only: make new characters, do not copy these designs).
`ref/style-ref-r26.png` is the approved full-figure style (also style only). Study them closely at full size:
- **Faces:** adult jaws narrow to a pointed chin; cheeks never wider than the skull guide; NO shared face
  template: vary jaw, brow angle, eye shape and mouth per character, with expression (smirk, open mouth,
  heavy lids, a grin with teeth on a child).
- **Eyes:** crisp white, two-tone iris, pupil and glint, under thick dark brows and a dark lash line on top.
  Children have bigger eyes.
- **Hair:** big silhouettes that break well outside the skull (8 to 16 px), flowing asymmetric locks, spikes
  and curls, with dark creases between locks and ONE broad highlight band across the hair mass. Long hair
  may fall over the shoulders to row 120.
- **No** cheek blush blobs, **no** nose shadow wedge down the middle of the face. Nose and mouth are a few
  small marks.
- Earthy r26 ramps, 4 tones per material, warm upper-left light, dark coloured contours.

## Method (required)

As in `method/METHOD-astra63-faces-hair.md`: 8-bit palette-indexed layers, integer polygons/lines/points,
4-tone ramps, a 1 px ink contour per part from its own mask, binary alpha, mask-paste stacking. No resizing of
any layer, ever. Slot layout and `ramps.json` format: `method/ramps.json` and `method/slot-table.md`.
Assembly conventions: `method/assembly.md`. `method/verify.py` is the previous verifier; adapt it.

## Grid and position (pinned)

- Each view is a 96x128 window. Neck pivot (centre of the neck base) at window (48, 88).
- `ref/guide-front.png`, `ref/guide-side.png`, `ref/guide-back.png` (5x copies `ref/guide-*-5x.png`) are the bald
  mannequin at exactly this grid. The skull spans rows 54 to about 86. Your face must match the guide skull's
  top, back and sides within 1 px (the jaw may be narrower than the guide), and the neck must sit where the
  guide's neck is.
- Views: front, side facing right, back, each its own drawing.

## Layers per head and view (palette-indexed PNG)

`face` (ONE closed shape: skull, ears, jaw, chin and a neck stub down to row 100, 8 px each side of x 48; no seam
between chin and neck), `eyes`, `eyes_blink` (empty in back view), `hair_front`, `hair_rear`. Brows in `eyes`
with hair or dark colours. Include the slot table in `out/NOTES.md`.

## Designs (fresh, 9 heads)

6 adults: an elder with a beard, one with a bun, one with a bob, plus three of your own (e.g. flowing waves,
wild spikes, swept fringe). 3 children: same skull, rounder cheeks, bigger eyes, youthful hair, no grey.
Spread skin tones from very fair to very dark across the set.

## Verifier (`out/verify.py`, must pass)

Every layer one closed silhouette or empty, closed 1 px ink, jaw and neck stub continuous to row 100, face
within 1 px of the guide skull (except a narrower jaw), every head stacks with 6 skin tones on the guide's
shoulders without holes, open and blink.

## Deliverables in `out/`

`heads/<id>/<view>/<layer>.png`, `ramps.json`, `draw_heads.py`, `verify.py`, `heads-sheet.png` (every head, all
views, at 4x on the guide body, plus a 1x row), `faces-zoom.png` (the 9 front faces at 6x on a dark slate
background like the target), `NOTES.md` (method, slot table, honest weaknesses).

Before finishing, put your `faces-zoom.png` next to `ref/target-look.png` and judge it harshly: same pointed
adult jaws, same eye construction, same hair volume and highlight band, individual expressions. Redraw any head
that falls short, and check every side and back view as hard as the front. Quality matters more than speed.

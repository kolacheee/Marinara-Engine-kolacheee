# QC: r39 ear layers (ea, eb, ec, ed)

Checked against BRIEF9-ornaments.md (opening paragraph and Ears section) and `head-guide-key4.png`.
Keying reproduced from heads.py (`is_bg`, `is_key`, and the cell sampling in `lattice.sample` with the
`load_head_key` parameters: views at x0 = 48/528/1008, 480x800 window from y192, 5 px cells, anchor (x0+242, 634)).
NOTES-*.md verdicts ignored.

Reference from the guide (block origins x≡8, y≡2):
- FRONT ear bumps: left x188-207 y532-591 (outermost column x188-197, y542-581); right is its mirror, x368-387.
- BACK ear bumps: x1148-1157 and x1338-1347, y552-581.
- SIDE: the guide has no ear. The back of the skull is the outline at x678 (y512-581); the head centre is x768.
- Eye squares y552-581 (top edge y552).

Images in this folder (checker = removed, faint grid = 10 px block lines):
- `<id>-keyed-all-2x.png` and `<id>-keyed-{front,side,back}-4x.png`: pixels that survive is_bg/is_key.
- `<id>-pipeline-cells-6x.png`: what `load_head_key` samples, before the largest-component step. Cyan = olive
  (dummy-coloured) cells that survived.
- `<id>-pipeline-cells-strictolive-6x.png`: the same with the widened olive key proposed below.

## Problem shared by eb, ec and ed: the dummy outline survives the key

The model re-rendered the dummy's dark-olive outline as an orange-brown, median about rgb(128,82,3) (the guide
uses (95,75,0), (110,90,0) and (150,120,0)). Its g/r ratio is about 0.64, below the 0.68 that `is_key` requires, so
the outline is kept as layer. The guide itself keys to 0 pixels, so this comes from the redraw.

Olive cells that survive cell sampling:

| sheet | front: stray / fused to an ear | side: stray / fused | back: stray / fused |
|---|---|---|---|
| ea | 20 / 0 | 29 / 1 | 21 / 0 |
| eb | 77 / 31 | 84 / 6 | 48 / 59 |
| ec | 73 / 55 | 30 / 105 | 60 / 54 |
| ed | 52 / 61 | 53 / 38 | 69 / 21 |

In eb, ec and ed the outline remains as an almost closed ring around the head and neck. Parts of the ring are
joined to the ear components, so even the largest-component step keeps them. In ec SIDE, the largest component is
the ear plus the whole back and top of the head outline.

**Integrator fix, tested on all four sheets:** also key out low-blue olive:
`is_key(a) | ((b < .2*g) & (g > .5*r) & (g < 1.1*r) & (r > 60))`.
None of the ear colours meet this test (their blue is ≥ 0.73·g). With it, the ring disappears and the ears stay
intact (see `*-strictolive-6x.png`). What is left is 1-4 cell specks along the old outline, which a "drop components
under ~8 cells" filter removes. Masking out the guide's dummy-outline cells would work as well.

## ea "elf": ACCEPT WITH FIXES (minor, integrator side only)
- Design: matches the brief. Long pointed ears go up and outward. Tips are at y453 (front x118-129 and x434-449;
  back x1079-1096 and x1394-1409), about 10 blocks above the eye-square top (y552) and well outside the head outline.
  Root to tip is about 16 blocks, roughly 3x the dummy ear. All three views use the same design (side tip x620 y453).
- Alignment: the front and back ears cover the bump rows y532-591 and overlap the head outline (900-1100 px each), so
  there is no magenta gap. The root edge against the head has no outline, which is fine for a layer.
- Symmetry (front, blocks): the right ear is 1 block narrower than the mirrored left one. The right outer edge and
  tip end at x449, where the mirror of the left ear would end at x457, and the top rows are shifted 1 block toward the
  head. There are 22 one-block edge mismatches in front and 18 in back. It reads as a pair. Optional fix: mirror the
  left ear onto the right in front and back.
- Keying: clean. Specks: about 20 olive cells (1-5 cells each) along the former head outline in each view, plus a
  sub-cell yellow fleck at about x210 y546 that the sampler drops. One olive cell sits inside the side-view ear at
  about x673 y572; recolour it to the neighbouring skin. No holes inside the ears (0 enclosed empty cells), no gaps
  in the outline, nothing on the face, nothing below y960.
- Grid: on grid. Colour edges fall at x≡8-0 and y≡2-3.

## eb "low elf": ACCEPT WITH FIXES
- Design: matches the brief. The ears point sideways and slightly down. Front tips are at x92 and x482, y582-595;
  back tips at x1052 and x1441. The tip is at the bottom edge of the eye squares (y552-581), so it is about 1 block
  low but within "at eye height, slightly down". Length is about 12 blocks, about 2.5x. The side view matches (tip
  x584 y591-605).
- Alignment: the ears span y532-610 over the bump, with no gap. Front symmetry is good: 6 block mismatches, and 3 of
  those are dummy-outline remnants at the neck.
- Keying: the dummy-outline ring survives (see the table above). Olive cells are fused to the ear roots at front
  x203-228 y532-627, back x1158-1203 y532-627, and side x708-723 y552-627. The side ear root also ends in a straight
  vertical brown seam at x708-715. Fix: use the widened olive key above. After it, a one-cell brown column at each
  root (about x208 and x368 in front, x715 in side) still remains; repaint it to skin or outline.
- Art quality: this is the softest sheet. Colour edges spread over every x and y residue, so the edges are not on
  the 10 px grid. The top outline steps in half blocks (5 px) and the edges are anti-aliased (qc/eb-keyed-front-4x.png).
  At the game's 5 px cells this becomes a slightly jagged outline. It is acceptable, but it breaks the "hard 10x10
  blocks" rule. If the owner holds to that rule strictly, redo this sheet.

## ec "half-elf": ACCEPT WITH FIXES
- Design: matches the brief. It is the dummy ear with a short pointed tip at the top outside corner, reaching 1.5
  blocks past the bump (front x173 vs the bump at x188, and x402 vs x387; back x1133 and x1362). The size is right
  and the design is the same in all views.
- Alignment: the ears sit exactly on the bumps (front y531-601, back y541-600) and overlap the head by about
  1300 px each. Symmetry: 2 block mismatches in front and 4 in back, all remnants rather than ear.
- Keying: this sheet has the worst outline survival. Fused olive cells: 55 in front, 105 in side, 54 in back, at
  front x203-218 y507-537 above the left ear and the mirrored position above the right ear, and in side along
  x678-713. A brown block from the dummy outline sits on top of the front right ear at about x368 y512-531. There are
  also slivers of the eye squares on the face (x249-253 y554-580, x298-299 y556-560, x799-808 y554-580) and of the
  brow (x799-813 y532-538), each 1-5 px wide. Fix: use the widened olive key, then drop specks.
- Grid: x edges are somewhat off grid (spread over residues 0, 6, 7 and 9), and y is on grid (1-2). Acceptable at
  this size.

## ed "goblin": ACCEPT WITH FIXES
- Design: matches the brief. The ears are very wide and leaf-like, standing out sideways: front x69-228 and
  x347-504, about 16 blocks wide, y508-631. They are about 12 blocks tall against an 18-block head (y462-641).
  "Nearly as tall as the head side" is met loosely. The side view matches (y503-641).
- Alignment: the ears cover the bumps and overlap the head, with no gap. Symmetry is good: 9 block mismatches in front
  and 5 in back, all single edge blocks.
- Keying: the ring survives. Fused olive cells: 61 in front (ear roots at x208-228 y587-627 and the tip at about
  x88-93 y542-547), 38 in side (x688-728 along the root), 21 in back. In the side view the ear root is cut by a
  straight vertical edge at about x728 where the dummy outline was redrawn over the ear. The edge has no outline, so
  it reads as the ear meeting the skull, which is OK. Fix: use the widened olive key, then drop specks.
- Grid: about 1 px off (x≡7-9, y≡1-2). Fine.

## SIDE view placement (all four sheets)
The guide shows no side ear. All four sheets put the ear on the back rim of the skull: the roots end at x715-737,
4-6 blocks in from the back outline at x678, and most of the ear sticks out behind the head (ea x620-737, eb
x584-715, ec x662-728, ed x584-737). The ear is rooted on the head and the placement is consistent across the set,
so it is plausible for this chibi style. A realistic profile ear would sit about 2-4 blocks further forward
(about x740-780). This is not a defect, but if the game's side hair covers x678-740, most of the root will be hidden
behind the hair.

## Pipeline notes for the integrator
1. **The largest-component step drops one ear.** `load_head_key` keeps only the largest 8-connected cell component
   per view. In FRONT and BACK the two ears are separate components of nearly equal size (ea 268/244, eb 258/248,
   ec 159/100, ed 525/491 cells in front). Each sheet would lose one whole ear in front and in back: 265, 349, 184
   and 567 cells are dropped in front. SIDE is fine (one ear). For ear layers, keep the two largest components, or
   every component above about 20 cells, after applying the widened olive key. Without that key, ring fragments of
   24-35 cells (eb, ec, ed) would pass a size filter too.
2. **The two darker skin tones are classed as lip.** `heads.classify` labels #a16353 and #673333 as class 12 (lip):
   warm, g < 0.62·r, lum < 150. That is 30-50% of the ear cells (for example ed front: 457 skin, 315 lip, 244 dark).
   As a result:
   - these cells are not re-toned as skin;
   - `key_fit.trim` sets class 12 to 0 in the whole BACK view and below the pivot, so back-view ears would lose their
     shading cells and get holes (eb back 164 cells, ed back 292).

   Force class 1 (skin) for warm cells in ear layers, or exempt this layer from the lip rules.
3. Nothing is drawn below y960 or above y400 on any sheet, and no art falls outside the 480x800 view windows.

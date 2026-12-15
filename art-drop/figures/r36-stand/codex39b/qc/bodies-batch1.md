# QC: body-type outfits, batch 1 (tall-o2, tall-o6, short-o4, short-o7, slim-o1, slim-o5)

Independent check of the 24 sheets in `out/`, measured against `bodytypes/body-guide-<type>-*.png`, with the
design references in `codex36/` and `codex38o/`. I ignored the NOTES verdicts. Coordinates are image pixels on
the 1536x1024 canvas. 1 art px = 8 image px. A positive feet dy means the sheet's sole is lower than the guide's.

Method (scripts in `qc/`: `qc.py`, `prof.py`, `crop.py`, `feet.py`; raw numbers in `qc/_metrics.json`):
non-magenta masks of each sheet and guide, cut into the guide's figure cells; per-cell bboxes; head and neck
pixel diff against the guide; uncovered guide pixels; enclosed magenta holes; components and specks; feet
soles; outer-edge profiles by zone; skin components (hands); loose-cloth block XOR between frames; palette
distance. I also measured the six accepted standard-body reference sheets against the standard guide
(`r38-outfits/r36-stand/body-guide-stand.png`) to get a **baseline**. Some deviations exist in the accepted
references too, and I only flag a sheet where it goes clearly past that baseline:
- shoulder tops sit 21-41 px (median) below the guide's raised shoulder pads, and the upper arms are 3-16 px inside the guide;
- lower arms and hands sit within about 4 px of the guide;
- feet are within -5 to +11 px;
- 0.42-0.70 of figure blocks are non-flat (raw, unsnapped image-model output).

Every sheet passes these checks: no stray specks (each cell is one connected component), nothing touching a
cell edge or the canvas edge, no frame shift (head centroid within 2.7 px in every cell), no magenta holes in
solid cloth. The only enclosed magenta is between arm and torso and between the legs in side-view passing frames
(see `holes-lowerbody.png`), and it is correct. Hands are bare skin in every cell.

## Verdicts

| sheet | verdict |
|---|---|
| tall-o2-stand | ACCEPT |
| tall-o2-walk2-side | ACCEPT |
| tall-o2-walk2-front | **REDO** |
| tall-o2-walk2-back | ACCEPT WITH FIXES |
| tall-o6-stand | **REDO** |
| tall-o6-walk2-side | ACCEPT |
| tall-o6-walk2-front | **REDO** |
| tall-o6-walk2-back | **REDO** |
| short-o4-stand | **REDO** |
| short-o4-walk2-side | ACCEPT |
| short-o4-walk2-front | ACCEPT WITH FIXES |
| short-o4-walk2-back | ACCEPT WITH FIXES |
| short-o7-stand | ACCEPT |
| short-o7-walk2-side | ACCEPT WITH FIXES |
| short-o7-walk2-front | ACCEPT WITH FIXES |
| short-o7-walk2-back | ACCEPT WITH FIXES |
| slim-o1-stand | **REDO** |
| slim-o1-walk2-side | ACCEPT |
| slim-o1-walk2-front | **REDO** |
| slim-o1-walk2-back | **REDO** |
| slim-o5-stand | ACCEPT WITH FIXES (owner decision on shoulders) |
| slim-o5-walk2-side | ACCEPT |
| slim-o5-walk2-front | ACCEPT WITH FIXES |
| slim-o5-walk2-back | **REDO** |

Totals: 7 ACCEPT, 8 ACCEPT WITH FIXES, 9 REDO.

"Paste guide head" below means: copy the guide's pixels back for the head and neck rows of every cell
(tall: y 240-383, short: y 328-455, slim: y 280-415; this is the guide's own head and neck, where the outfits put
no cloth). It is an exact, mechanical repair, because the head must be the bald guide head.

## Per sheet

### tall-o2 (frock coat)
- **stand: ACCEPT.** Head and neck match the guide (400-690 px changed of about 14k, only edge anti-aliasing;
  centroid shift 0.5 px). Feet dy -1 / -1 / +7. Hands bottom at y 644 against the guide's 639. Upper sleeves
  are 1 art px inside the guide's shoulder pads (x 80-87 and 296-303, y 384-560), as in the accepted o2 reference.
  The design matches codex36/o2: same pieces, colours and sides. The tall body shows only as the head sitting
  16 px higher, which is all the tall guide differs by.
- **walk2-side: ACCEPT.** Feet dy 0..+8. Head untouched. The coat tails trail back on frames 1/3 and settle on
  2/4: loose-cloth XOR of 277-340 blocks between neighbouring frames, and the hem trim centroid swings
  -95 / -54 / -129 / -41 px.
- **walk2-front: REDO.** Legs and arms are stretched. The soles are 45-59 px (6-7 art px) **below** the guide's
  feet in all 4 frames (planted feet +58/+59, others +45/+46). The hands are 3-4 art px below the guide's hands
  (frames 1/3: hand bottoms y 652-657 against the guide's arm ending at about y 622; see
  `tall-o2-walkfront-hands.png`). The head is fine and the coat motion is good. It cannot be fixed by shifting.
- **walk2-back: ACCEPT WITH FIXES.** The head was redrawn: 1500-1870 px changed per cell, centroid shift up to
  2.0 px, left side 1 art px narrower and the crown tip missing (`tall-o2-walkback-c1-head.png`).
  Fix: paste guide head. Feet dy -3..+5 (one lifted foot +15). Coat hem sways.

### tall-o6 (tunic and scarf)
- **stand: REDO.** The legs are stretched: the soles sit at y 946 against the guide's 887 (+59 px front/side,
  +67 px back, 7-8 art px). The hands are 2 art px below the guide's hands (`tall-o6-hands.png`). The figure is
  taller than the tall mannequin. Because this is the design reference for the walks, redo it first.
- **walk2-side: ACCEPT.** Feet dy -3..+8. The scarf ends stream back on frames 1/3 (accent centroid -38 / +5 /
  -30 / +9 px) and the hem moves (XOR 369-398 blocks).
- **walk2-front: REDO.** Soles are 40-50 px (5-6 art px) below the guide in every frame. The hands are 1-2 art
  px low.
- **walk2-back: REDO.** Soles are 36-47 px (4.5-6 art px) below the guide in every frame. Same stretched-leg
  problem.
- The design is consistent across views: the pouch is on the character's right hip in front, back and side,
  and the scarf ends hang at the front.

### short-o4
- **stand: REDO.** The shoulders have dropped. The vest and shirt start 39 px (median) below the guide's shoulder
  line, up to 67 px at the outer shoulder, and the upper arms are 17 px inside the guide. This leaves a long
  bare neck and about 2500 uncovered guide px per side at x 80-161 / 222-303, y 456-553 (front; the back view is
  the same; `short-o4-stand-front.png`). The accepted o4 reference has 24 px, and this outfit's own walk sheets
  have 15-26 px, so the standing sheet reads differently from the walks. Everything else is fine: head, hands,
  feet dy -5..+3, rope coil on the character's right in all views.
- **walk2-side: ACCEPT.** Feet dy 0..+2, head untouched, arms on the guide.
- **walk2-front: ACCEPT WITH FIXES.** The head was redrawn: 1114-1852 px changed, centroid shift up to 1.9 px.
  Fix: paste guide head. Feet dy -7..+10. Hands on the guide, at most 1 art px low.
- **walk2-back: ACCEPT WITH FIXES.** There is almost no secondary motion. Loose-cloth XOR between frames is only
  13-24 blocks (side view: 80-130), and the only loose piece, the rope coil, moves at most 12 px (1.5 art px)
  between frames. Fix: swing the coil (about x 600-640 in each frame cell, y 700-790) 2 art px left on frame 1
  and 2 art px right on frame 3, so it meets the 2-3 art px rule. Head (489-880 px changed) and feet (dy -7..+1)
  are fine.

### short-o7 (pinafore)
- **stand: ACCEPT.** Shoulder drop of 34 px median is within the o7 reference's 21-36. Hands on the guide.
  Feet dy -1 / -1 / +7. Head 590-720 px changed (edges only). The design matches codex38o/o7.
- **walk2-side: ACCEPT WITH FIXES.** The head was slightly redrawn (about 1000-1100 px changed, centroid
  1.1 px). Fix: paste guide head. The front boot on frames 1 and 3 sits 9-10 px (1 art px) above the guide's
  sole; drop it 1 art px (x 64-151 / 832-919, y 840-887). The skirt motion is good (XOR 337-378 blocks).
- **walk2-front: ACCEPT WITH FIXES.** On frames 1 and 3 the lifted foot is drawn 23 px (3 art px) lower than the
  guide's lifted foot (frame 1 x 112-159, frame 3 x 992-1039). Fix: raise that boot 3 art px; the skirt hides
  the shin. Planted feet dy 0..+7. The skirt sways (XOR 100-133).
- **walk2-back: ACCEPT WITH FIXES.** The head was redrawn: 1326-1771 px changed, centroid up to 1.9 px. Fix:
  paste guide head. The lifted feet sit 26-34 px (3-4 art px) low on frames 1, 3 and 4 (frame 1 x 144-167,
  frame 3 x 984-1007, frame 4 x 1272-1311; `short-o7-walkback-feet.png`). Fix: raise them 3-4 art px.

### slim-o1 (wayfarer)
- **stand: REDO.** The arms and hands sit 2 art px inside the guide on both sides: outer edge -19 px at the
  upper arm and -16 px at the forearm and hand (accepted reference: -1..+3 px). Hand x is 111-132 and
  250-272, against guide arms reaching 88 and 295. The shoulders are 50 px (median) below the guide's shoulder
  line, up to 89 px. About 4300 uncovered guide px per arm, at x 88-151 and 232-295, y 416-655
  (`slim-o1-stand-front.png`). The figure is slimmer than the slim mannequin, and the hands are not where the
  guide's hands are. The design is consistent (pouch on the left hip, sash ends on the right, strap from the
  right shoulder).
- **walk2-side: ACCEPT.** Feet dy -1..+6. The cape and sash ends trail back on frames 1/3 (XOR 205-218).
- **walk2-front: REDO.** The boots sit 19-27 px (2.5-3.5 art px) below the guide's soles in every frame
  (`slim-o1-walkfront-feet.png`). The arms are 2 art px inside the guide, as on the stand sheet
  (`slim-o1-hands.png`).
- **walk2-back: REDO.** The arms are 2 art px inside the guide (-16 px). The head was redrawn: 1423-2188 px
  changed, shifted left about 1 art px with a narrower left edge (`slim-o1-walkback-c3-head.png`). The shoulders
  are 40-62 px below the guide.

### slim-o5 (gown)
- **stand: ACCEPT WITH FIXES (owner decision).** The shoulders slope much more than the guide's: 70-72 px
  median drop (up to 104), with upper arms 20 px inside. The accepted o5 reference has 35-41 px, so this is about
  4 art px more (`slim-o5-stand-front.png`). It reads as a slim body, and the walk sheets slope the same way,
  but it is outside the shoulder pin. If you want the pin kept, square the shoulders: fill the green wedge at
  x 88-159 / 225-295, y 416-500 (and x 856-927 / 993-1063 on the back view). Head, feet (dy 0 / 0 / +8) and
  hands (within 1 art px) are fine. The design matches codex38o/o5: corded belt with two tassels on the front,
  plain band on the back, embroidered hem and cuffs.
- **walk2-side: ACCEPT.** Feet dy -4..0. Strong hem swing (XOR 472-510 blocks), and the tassels swing.
- **walk2-front: ACCEPT WITH FIXES.** The head was redrawn: 1448-1952 px changed, centroid up to 1.5 px. Fix:
  paste guide head. Feet dy +7..+15 (at most 2 art px, borderline). The tassels swing ±10 px and the hem sways
  (XOR 115-253).
- **walk2-back: REDO.** The hands are 3 art px below the guide's hands in all four frames: hand bottoms at y
  666-676 against the guide's hands ending at about y 647-650 (`slim-o5-walkback-hands.png`). The lifted feet
  are 16-30 px low and the planted feet +8. The arms are lengthened, so this cannot be fixed by shifting.

## Cross-cutting notes
- **Top defects:**
  1. Stretched legs, with soles 5-8 art px under the guide, on tall-o6 stand, walk2-front and walk2-back, and on
     tall-o2 walk2-front.
  2. Arms and hands off the guide: slim-o1 arms 2 art px inward on the stand, front and back sheets; hands
     3 art px low on slim-o5 walk2-back and tall-o2 walk2-front.
  3. Redrawn heads on 6 sheets (tall-o2 back, short-o4 front, short-o7 side and back, slim-o1 back, slim-o5
     front). Pasting the guide head fixes these, except slim-o1 back, which is REDO anyway.
  4. Dropped shoulders, past the reference baseline, on short-o4 stand and on all slim-o5 sheets.
- **Body type in the clothes:** slim reads as narrow and short reads as compact on all their sheets. The tall
  guide is only 2 art px taller than the standard body, so tall-o2 is close to a copy of the o2 reference
  (IoU 0.90), which is expected. tall-o6 overdoes "tall" by stretching the legs.
- **Palette:** no sheet introduces a foreign family. The accent greens drift towards lime (#78c040 to #78c060
  in 79-317 blocks, on slim-o1, slim-o5 and tall-o6), the same drift as the accepted o5 and o1 references.
  These snap to the accent family in the normal palette and grid snap.
- **Blur and grid:** 0.38-0.71 of figure blocks are non-flat. That is the same range as the accepted references
  (0.42-0.70), since these are raw outputs that still need the usual grid snap. The weakest grid lock is on
  short-o4-stand, short-o4-walk2-front and slim-o1-walk2-back; it is not a separate defect.
- `qc/_v-<id>-*.png` are overview strips. Each one stacks the guide, the sheet, and an overlay in which the
  guide's outline is drawn in green over the sheet (stand strips add the reference as a fourth row). The defect
  crops use green for guide pixels the sheet leaves uncovered and yellow for sheet pixels outside the guide.

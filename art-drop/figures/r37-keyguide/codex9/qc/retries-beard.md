# QC: r39 retry sheets (ta attempt 3, tb attempt 2, rd attempt 2, bg attempt 3)

I used the same method as `qc/tusks-horns.md`: the guide `head-guide-key4.png`, the 96x160-cell sampler from
`load_head_key`, and both keys (`is_key`, and the wide key `is_key | ((b<.2g)&(g>.5r)&(g<1.1r)&(r>60))`). I did not
use the NOTES-*.md verdicts. One thing has changed since the first QC pass: the integrator in
`r36-stand/split.py` now has `ornament()`. It calls `load_head_key(parts=True)`, keeps every blue piece with at
least 3 blue cells plus the dark outline that touches it, and moves tusks down 2 cells (1 block). Beards still go
through `hair()`, which keeps only the largest piece. I simulated that **current** code as well as the old checks.

Scripts (run from r39-round9 with `~/art-tools/venv/bin/python -I`):
- `qc/qc_retries.py`: the qc_ornaments checks on ta1-3, tb1-2 and rd1-2. Writes `qc/<tag>-keyed-*-4x.png`,
  `qc/<tag>-pipeline-cells-6x.png` and `qc/retries-metrics.json`.
- `qc/qc_retries_pipe.py`: simulates the current `split.ornament` / `split.hair`. Writes
  `qc/<tag>-current-pipeline-6x.png`; colour = kept cell, red = cell removed by the integrator.
- `qc/qc_beard.py`: beard measurements. Writes `qc/bg{1,2,3}-keyed-{front,side,back}-3x.png`. Orange lines are
  y582, y612, y642 and y841.

Tags: ta3 = out/ta.png, ta2/ta1 = rejected; tb2 = out/tb.png, tb1 = rejected; rd2 = out/rd.png, rd1 = rejected;
bg3 = out/bg.png, bg2/bg1 = rejected. I looked at every image named in this file.

## Integrator issues found while checking these sheets (code fixes, not art fixes)

1. **`classify` still drops pale highlights.** These are pale blues with saturation 0.25-0.29, for example
   (187,207,248). They are classed 2 (hair), and `ornament()` keeps only class 5 + 9, so those cells are
   **deleted**, together with any outline cap more than 2 cells away from blue. In ta3 the left tusk loses its top
   2 cells and its outline cap (holes at x238-252 y592-607). Relaxing the blue test for ornament layers
   (`b>1.15r & b>1.05g & sat>.15`) fixes this in every sheet. The alternative is the per-sheet repaints below.
2. **The 3-blue-cell minimum drops tb2's left fang** in the front view: it has only 2 blue cells. For tusk layers,
   lower the minimum to 1 blue cell, or keep pieces of at least 4 cells that contain any blue.
3. **Beards: `split.hair()` keeps only the largest piece.** bg3's back view has two separate braids
   (14911 px and 14613 px), and the **right braid is dropped**. bg2 has the same problem. For `bg`, use
   `parts=True`.
4. **Tusk roll.** ta3 is drawn 1 block lower than ta1: tips at y592, feet at y612-631, which already line up with
   the faces' mouths at y612-621. With the 2-cell roll, the feet end up below the face mouth (y622-641) and the
   tips only 1 block above it. Use roll 0 for ta3. Keep roll 2 for tb1, whose fangs are drawn at y592-611.

## ta "orc tusks" attempt 3: ACCEPT WITH FIXES. Keep attempt 3.
- **Design.** Two thick boot-shaped tusks. The feet sit just outside and below the ends of the mouth bar, and the
  tips curve up and slightly outward. Front: left x230-268, right x309-352, y592-631 (4 blocks tall, about 2 blocks
  of fill). Side: one tusk at x788-821 y592-631, 1 block behind the mouth bar. Back: empty, which is correct.
- **Marks.** Mouth bar: 0 px covered in front and side, so the side mouth stays visible (attempt 1 hid 190/200).
  The tips end at y592, one full block below the eye squares (attempt 1 touched y581). Nothing reaches the brow
  bars.
- **Symmetry.** 3 block mismatches. The right tusk reaches about 6 px further out (x352 against a mirrored x346).
  Both tusks stay inside the guide head outline.
- **After keying (both keys).** No holes. No red or lip colour on the tusks. Wide key: the only stray cells are an
  olive speck at x333-340 y622-631 on the right tusk's lower outer corner and a brown speck outside the left tusk
  at x228-232 y617-621. The integrator drops both, but the first one leaves a small gap in the outline corner.
- **Pipeline.** Both tusks are kept by `ornament()` with both keys. The pale tips are lost (integrator point 1).
- **Fixes:**
  1. Repaint the pale tip pixels to #a8c0ff: front x239-248 y597-607 (84 px), x332-341 y597-605 (47 px), side
     x795-802 y597-606 (37 px). Not needed if integrator point 1 is done.
  2. Repaint x333-340 y622-631 to #24161f.
  3. Use tusk roll 0 for this sheet (integrator point 4).
  4. Optional: mirror the left front tusk onto the right (x → 575−x) for exact symmetry.
- **Compared with earlier attempts.** Attempt 3 is clearly the best. Attempt 1 has tips touching the eye squares,
  a side tusk covering 190/200 px of the mouth bar, and olive/mauve remnants. Attempt 2 painted a red/orange lip
  strip on and below the mouth bar (21-29 lip-class cells per view), which is fused to the tusk bases.

## tb "half-orc fangs" attempt 2: not better. Keep attempt 1 (ACCEPT WITH FIXES: recolour).
- **tb2 colour** is now blue instead of lavender, but the shape got worse. Each fang is 13x19 px, mostly a thick
  dark outline: the **blue fill is only 7x13 px, about half a block wide and 1 block tall**. The brief asks for a
  1x2-block fang. The fangs sit at front x258-270 and x306-317, side x818-830, y598-616, centred on the mouth bar's
  outer ends (50/400 and 30/200 mark px covered). Symmetry is perfect, and there is no stray or warm colour.
- **tb2 in the pipeline.** The left front fang has only 2 blue cells, so `ornament()` **drops it** (integrator
  point 2). Even when kept, a fang is 1 cell of blue inside a dark ring, which is a speck at game size.
- **tb1 geometry matches the brief.** The fill is 1 block wide and 2 blocks tall, at front x258-270 and x304-317
  and side x817-829, y592-611. They rise 1 block above the bar, and the 1-block roll puts them on the faces'
  mouths. Front symmetry: 0 mismatches. Its faults are all colour. The fill is lavender (#8878e8 / #c8b8f8), so the
  pale top cells are classed hair and dropped (8 cells). The outline is a thin brown-black.
- **Fix (tb1):** in each fang (front x258-270 and x304-317, side x817-829), repaint the top fill block (y592-601)
  to #a8c0ff and the lower block (y602-611) to #6088f0, and make the 1-block outline ring #24161f. That is 6 fill
  blocks in total. Apply integrator point 1, or the pale tops still drop.
- If attempt 2 is preferred for its blue: widen each fill to 10x20 px (front x261-270 / x306-315, side x821-830,
  y597-616), which is a redraw of all three fangs.

## rd "crown" attempt 2: ACCEPT WITH FIXES. Keep attempt 2.
- **Design.** Two tall horns. They start at the head top and bow outward, then the tips turn back up. That is a
  lyre shape, still clearly "rising upward and outward" (roots about x250-320, tips x207-356). Front: left
  x176-285, right x288-394, y276-499, about 21 blocks tall against a head of about 18. The roots sit on and in the
  skull top, far above the brow bars, with no gap. Side: two overlapping horns, x705-829 y274-490. Back:
  x1136-1354. The design is the same in all views, nothing reaches y192, and nothing crosses a window.
- **Symmetry: still the main fault.** The tips are now level (y276 both; attempt 1 had y254 against y245). But
  the **right horn sits about 1 block too close to the centre** in both front and back. The XOR of the left half
  against the mirrored right half falls from 3585 px to 1585-1735 px when the right horn moves 5-10 px outward.
  Block mismatches: 39 (attempt 1: 59).
- **After keying (both keys).** No enclosed holes (attempt 1 had a 1-block hole in the side). In the side view
  there is a small open notch between the two roots at x799-807 y474-481, where the skull shows through. That is
  harmless.
- **Pipeline.** Both horns are kept in every view with both keys. Hair-class cells: 1 per view (attempt 1 had
  58 per view, so the pale-tip problem is gone). Single lost cells: front x353-357 y282-286 (outline cell at the
  right tip), side x733-737 y317-321 (outline), back x1308-1312 y317-321 (pale fill). Each leaves a 1-cell notch or
  hole.
- **Fixes:**
  1. Mirror the left horn onto the right: front x → 575−x, back x → 2495−x. The horns are separate pieces, so this
     is a clean flip. It also replaces the two lost right-horn cells.
  2. Side: repaint x733-737 y317-321 to #24161f.
- **Compared with attempt 1.** Attempt 2 is better: level tips, almost no hair-class cells, no side hole, fewer
  stray pieces (attempt 1 had 4-8 detached tip fragments in side/back). Attempt 1's straighter horns follow
  "slightly outward" a bit more literally, but they need more repair.

## bg "dwarf beard" attempt 3: ACCEPT WITH FIXES. Keep attempt 3 (attempt 2 is the better drawing but breaks the hard rules).
- **Hard rules met.** The mouth bar stays visible: 9/400 front and 11/200 side px covered. Eye squares and brow
  bars: 0 grey px. Nothing above y582 in the face columns. The moustache is one block row at y592-601 (front
  x228-277 and x298-348; centre gap x278-297), plus darker sideburn columns x228-237 and x338-347 at y582-601.
  That is inside the allowed y582-601. No view crosses a window. Front symmetry: 5 block mismatches; the left edge
  is 1 block wider at x168-177 y632-671.
- **Design.** It reads as a huge full beard splitting into two braids with blue rings (front rings x208-366
  y761-792). It is blockier than attempt 2 and the moustache is thin, but it is clean 10 px blocks on the grid.
  Off-palette: 7% of pixels.
- **Defects:**
  1. **Too long.** In all three views the tips reach **y852**: 12 rows past y840 (333 / 452 / 341 px).
  2. **Chin opening too tall.** Front: bare from y602 to y631 over x258-317 (2 extra blocks under the bar). Row
     y632-641 x258-316 is a **brown band** (about (116,101,73), 535 px). The integrator classes it as skin and drops
     it, so the grey chin effectively starts at **y642, not y612**. Side: row y622-631 is empty across the whole
     face front (x788-868), and x808-837 y617-641 is brown-grey (dropped).
  3. **Side view: the beard hangs behind the neck.** 4720 grey px sit at x670-717 y592-740, behind the side neck
     (x718-808) and the jaw line. In profile that reads as hair at the nape, not a beard in front of the neck.
     Attempt 2 has the same fault, smaller (2363 px).
  4. **Warm-tinted greys** that `classify` calls skin and drops, leaving holes: front x328-337 y622-631; side
     x778-787 y597-631 and x698-711 y592-601.
  5. **Yellow remnants in the moustache ends:** front x218-227 y592-601 (70 px, with a 15 px see-through hole at
     x219-222 y594-600) and x346-354 y592-601.
  6. **Outline gaps** where the outline is magenta-tinted (dropped): front x188-197 y692-711 and x378-387 y692-696;
     back x1143-1147 y612-621.
  7. Back view: correct idea (only the two braids show, beside the neck). The braids overlap the neck by about
     1 block each side at y612-641, which is minor. The integrator drops the right braid (integrator point 3).
- **Fixes:**
  1. Remove the bottom block row of every braid tip (y842-852) and close each tip with #24161f at y832-841.
  2. Front: fill x258-317 y612-641 with beard grey (#a4a4ae / #6e6e78), leaving the bar y602-611 open.
     Side: fill x808-857 y612-641 the same way, following the chin profile. If the faces' mouths (drawn at
     y612-621) should show through, fill from y622 instead; that is an owner decision, because the rule says from
     y612.
  3. Side: delete everything at x<718, y592-740, and close the back edge of the beard with #24161f along x718.
  4. Snap every beard pixel to the 4 greys / #24161f / the blue ramp. That fixes points 4 and 5 and the brown band.
  5. Repaint the outline gaps in defect 6 to #24161f.
  6. Integrator: use `parts=True` for `bg` (integrator point 3).
- **Compared with attempt 2.** Attempt 2 is the nicer drawing: curled moustache and woven braids. But it covers
  **400/400 front and 200/200 side mouth-bar px**. Its moustache runs down to y631, and its mouth opening is an
  enclosed hole at x262-314 y624-649, 2 blocks too low. The side has a 685 px see-through hole at x719-757
  y695-724. Its front and side tips also pass y840 (y854 / y849). Fixing it means redrawing the moustache and the
  mouth area, which is more work than the fixes above. Attempt 1 is worst: it covers the whole mouth bar and runs
  to y891.

## Summary
| sheet | verdict | keep | main points |
|---|---|---|---|
| ta | ACCEPT WITH FIXES | attempt 3 | clean, mouth bars free, clear of the eyes; repaint the pale tips to #a8c0ff, 1 corner speck, tusk roll 0 |
| tb | ACCEPT WITH FIXES | attempt 1 | tb2 fill is half size and its left fang is dropped; recolour tb1's 6 lavender blocks to the blue ramp |
| rd | ACCEPT WITH FIXES | attempt 2 | right horn about 1 block inward in front and back (mirror the left horn); 1 side outline cell |
| bg | ACCEPT WITH FIXES | attempt 3 | tips to y852; chin bare until y642; side mass behind the neck; brown/yellow remnants; right back braid dropped |

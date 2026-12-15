# QC: r39 tusk and horn layers (ta, tb, ra, rb, rc, rd, re)

I checked each sheet against BRIEF9-ornaments.md (the opening paragraph and the Tusks and Horns sections) and
`head-guide-key4.png`. I did not use the NOTES-*.md verdicts. The keying copies heads.py: `is_bg`, `is_key`, the
cell sampler `lattice.sample` with the `load_head_key` parameters (5 px cells, 96x160 window from x 48/528/1008,
y192, anchor x0+242, y634), `classify`, and then the largest-component step. I ran every check twice: once with
`is_key` and once with the wider key from qc/ears.md, `is_key | ((b<.2g)&(g>.5r)&(g<1.1r)&(r>60))`.

Script: `qc/qc_ornaments.py` (run it from r39-round9 with `~/art-tools/venv/bin/python -I`). Numbers are in
`qc/tusks-horns-metrics.json`.
Images (I looked at all of them):
- `<id>-keyed-{front,side,back}-4x.png`: the left half is the `is_key` result, the right half the wide key.
  Checker = removed. Grey lines = 10 px blocks (x≡8, y≡2). Cyan = the brow bars, eye squares and mouth bar.
  Green = x288.
- `<id>-pipeline-cells-6x.png`: what `load_head_key` sees, in 5 px cells. The top row uses `is_key`, the bottom row
  the wide key. Red = cells that the largest-component step throws away.

## Defects shared by all seven sheets (fix these in the integrator, not in the art)

1. **Two-piece ornaments lose one piece.** After keying, the two tusks, fangs or horns are separate components in
   the front and back views. `load_head_key` keeps only the largest component, so with the wide key **one tusk or
   horn is dropped in the front and back views of every sheet**: ta, tb, ra, rb, rc, rd and re (component sizes in
   cells: ta 44/43, tb 12/12, ra 693/674, rb 85/80, rc 64/64, rd 607/601, re 419/407). With plain `is_key` the
   result is worse: the surviving dummy-outline ring is sometimes the largest component. Then tb's fangs are
   dropped in all three views, and ta's back view keeps a 40-cell ring arc. In the side views the ornament is one
   piece, and only the wide key keeps it cleanly.
   **Fix:** for ornament layers, use the wide key and keep every component of at least 8 cells, or keep every
   component that contains blue (`cls==5`) cells, instead of only the largest. Then drop components under 8 cells.
   That also removes the 1-3 cell dummy specks, which matters for empty views: ta and tb have an empty back view,
   and today the largest-component rule keeps a 3-cell (ta) or 2-cell (tb) speck there.
2. **`classify` splits the blue family badly.**
   - The tone breaks (70, 120) put both #6088f0 and #a8c0ff into tone 3, so the 4-step ramp drops to 3 steps.
   - The redrawn highlights are paler than #a8c0ff, about rgb(180,205,253) with saturation 0.26-0.29. Desaturated
     mauve-grey shading, about (135,140,175), also appears. Both fail `sat>.3` and are classed **2 (hair)**, so they
     would be recoloured with the hair ramp. Cells classed as hair inside an ornament: rd 58 per view, re 8-26,
     rb side 25, rb front/back 4-6, tb 8 of about 24 fang cells, ra and rc 1-3.
   - Plum outline edge cells with lum 52-80 (for example (61,34,73)) are also classed as hair instead of 9 (dark).
   **Fix (pick one):** snap ornament layers to the 5 palette colours before `classify`; or, for ornament layers,
   relax blue to `b>1.15r & b>1.05g & sat>.15` and add a third tone break near lum 170.
3. **Dummy remnants that survive even the wide key.** The side-view nose block at x868-877 y572-581 is
   orange-brown, about (160,75,30), and survives on every sheet. Ear-outline strips survive at front x216-228
   y590-611 and x188-191 y542-580. These are isolated, so the component filter in point 1 removes them. Remnants
   that touch an ornament are listed under each sheet.
4. **Grid and softness.** No sheet sits exactly on the x≡8 / y≡2 grid. The drawn grid drifts by up to half a block,
   which `lattice.fit_lines` absorbs; the cell images come out crisp for ta, tb, rb, rc and rd. ra and re have soft,
   anti-aliased shading blobs inside the outline: painterly rather than hard blocks. In cells this shows as
   stair-stepped tone patches, not holes. Acceptable, but it is the weakest point of ra and re.
5. Nothing crosses a view window, nothing is below y960, and nothing is drawn away from the head. Apart from
   tb (see below), the colours are the blue family plus a plum-black outline (about #380828 and #280818, close
   to #24161f). The share of pixels more than 45 RGB away from the palette is 2-12% (ta 15-24%); these are
   in-between blues from re-rendering, not drift. No cyan drift was found anywhere.

## ta "orc tusks": ACCEPT WITH FIXES
- **Design.** Two tusks rise from the outer ends of the mouth bar. Front left: x240-268 y582-625. Front right:
  x307-337 y581-625. The mouth bar is x268-307. Each is 2 blocks of fill plus outline, and they curve slightly
  outward, as the brief asks. Their height is 4.5 blocks (y581-625), a little over the brief's 3-4.
- **Symmetry.** Front mirror symmetry is perfect: 0-1 block mismatches.
- **Views.** Side: one tusk at x808-846 y572-625. Back: empty, which is correct because tusks are hidden from
  behind.
- **Alignment.** The tusks touch the head with no gap and nothing floats.
- **Defects:**
  - Front: the tusk tips reach y581-582. That is the bottom row of the eye squares, so the tips touch the eyes
    with no clearance.
  - Side: the tusk covers 190 of the 200 px of the side mouth bar (x828-847 y602-611), so the mouth disappears in
    profile.
  - Mauve-brown and olive remnants are fused into the tusks: front x260-263 y592-601 (97,36,60), x314-317
    y593-601, and bottom edge x310-319 y622-625; side x837-842 y611-621 (134,53,16) and x826-836 y622-624.
    In cells, 2-4 of these per tusk are classed 12 (lip).
- **Fixes:**
  - Delete the top block row of both front tusks (y582-591). The tips then end at y592, one block below the eye
    squares, and the tusks become 3.5 blocks tall.
  - Side view: move the tusk 1 block back (x-10) so the front half of the mouth bar (x838-847) stays visible.
    This one is optional; profile overlap is plausible.
  - Repaint the remnant pixels listed above to #24161f (on edges) or #2848c0 (inside).
  - Apply integrator point 1, or the right tusk is lost.

## tb "half-orc fangs": ACCEPT WITH FIXES (colour repaint)
- **Design.** Size and placement are exactly to the brief: 1 block wide, 2 blocks tall, at the outer ends of the
  mouth bar. Front: x258-270 and x304-317, y592-611, rising 1 block above the mouth bar. Front symmetry is
  perfect (0 block mismatches). Side: one fang at x817-829 y592-611, at the back end of the mouth bar, the mouth
  corner, which is correct. Back: empty, which is correct.
- **Colour.** **Purple drift.** The fill is lavender: #8878e8 and #c8b8f8 (r > g, so the hue has moved toward
  violet). #183080 and #2848c0 are not used at all. The outline is brown-black, about #180808, and only 2-3 px
  thin, so it is not a full block. In cells, 8 of the roughly 24 fang cells are classed 2 (hair). In the side view
  the thin outline vanishes entirely at 5 px cells, leaving a 2x2 lavender fang with no outline.
- **Fixes:**
  - Repaint each fang (4 blocks in front, 2 in side): fill the top block with #a8c0ff and the lower block with
    #6088f0, darkest pixel #2848c0, and give it a #24161f outline 1 block wide on the outer side. Or simply recolour
    the lavender to the nearest blues and widen the outline to at least 5 px.
  - Apply integrator point 1: with `is_key` the fangs are dropped in all views, and with the wide key the right
    one is dropped.

## ra "ram": ACCEPT WITH FIXES
- **Design.** Thick ridged horns curl back and down around the sides of the head. Roots are on the top corners of
  the skull, well above the brow bars. Front: x122-261 and x313-455, y439-624. The tips end at y590-622 just below
  the ear bumps, which counts as beside the ears. Side: x623-792 y435-624, one horn curling back to the jaw.
  Back: x1085-1400. The design is the same in all three views, nothing covers the brow bars, eyes or mouth, and
  there is no gap to the head.
- **Size consequences.** The horns are very large (14x18 blocks each). They hide the ear bumps and the head sides
  from the temples down, so any ear layer (ea to ed) would sit under them. This is inherent to the design.
- **Symmetry.** Front: 14 block mismatches out of 150 (no shift needed). Back: 33, which drops to 7 if the right
  horn moves 1 block outward, so the right back horn sits 1 block too close to the centre.
- **Defects:**
  - Soft painterly shading inside the outline (shared point 4).
  - The outline is a magenta-leaning plum #380828.
  - An orange-brown ear-outline remnant is fused to the left front horn at x191-199 y534-540 (155,77,46).
- **Fixes:**
  - Back view: move the right horn 1 block outward, or mirror the left back horn onto the right.
  - Repaint x191-199 y534-540 to the horn outline colour.
  - Apply integrator points 1 and 2.

## rb "swept": ACCEPT WITH FIXES
- **Design.** Side: a long smooth horn from the temple sweeping straight back to x582, about 10 blocks past the
  back of the skull at x678. It stays inside the side window (x≥528). Front and back: foreshortened stubs on the
  upper corners of the skull. Front: x192-237 and x337-382, y466-532. Back: x1152-1197 and x1297-1341. That is the
  correct look for horns pointing away from the viewer, and the views agree.
- **Symmetry.** Front: 6 block mismatches. Back: 5.
- **Alignment.** The roots touch the head with no gap.
- **Defect.** In the side view, the root at the front end hooks down to y551 (blue blocks at x768-787 y532-551).
  That is beside the brow bar and level with the top of the eye square, below the "above the brow bars" rule. It
  also does not match the front view, where the root ends at y532.
- **Fixes:**
  - Side view: delete the hooked root blocks at x768-787 y532-551 and close the outline along y531, so the root
    ends above the brow bars.
  - Snap the pale highlights (180,205,253) to #a8c0ff (integrator point 2).
  - Apply integrator point 1.

## rc "nubs": ACCEPT WITH FIXES
- **Design.** Two short stubby horns on the forehead corners. Front: x213-252 and x318-355, y472-521. The bottom
  edge is 1 block above the brow bars (y532), and the roots sit on the corner steps of the head outline with no gap.
- **Size.** The nubs are larger than the brief: 3 blocks of fill plus outline, 5 block rows in all, against
  "2 blocks tall". They read as nubs, but they are about 1 block too tall.
- **Views.** Side: x798-842 y474-516, above the side brow bar. Back: x1169-1207 and x1288-1322, y462-511.
  The design is the same in all views.
- **Symmetry.** Front: 6 block mismatches. The right nub is 1 block narrower and sits 1 block closer to the centre.
  Back: 1 mismatch.
- **Defects.** Brown remnants touch the side nub at x807-811 y473-479 and along x808-826 y516.
- **Fixes:**
  - Optional: remove one interior block row (y492-501) from each nub in all views and move the cap down, giving
    2 blocks of fill.
  - Front: mirror the left nub onto the right.
  - Repaint the side remnants to #24161f.
  - Apply integrator point 1.

## rd "crown": ACCEPT WITH FIXES
- **Design.** Two tall horns rise from the top of the head, leaning slightly outward. Front: x181-261 and
  x301-387, y249-493. That is about 21 blocks above the head top (y463), against a head about 18 blocks tall:
  "as tall as the head" within reason. The roots are embedded about 3 blocks into the skull top, far above the
  brow bars, with no gap. Side: two overlapping horns, x695-817 y252-498. Back: x1143-1344.
  The design is the same in all views, and nothing reaches the window top (y192).
- **Symmetry.** **Poor.** Front: 56 block mismatches. The right horn is 1 block closer to the centre than the
  mirror of the left (12 mismatches after that shift), and its tip is 1 block higher (y249 against y260). Back: 30.
- **Side defects:**
  - A 1-block magenta hole is enclosed between the two horns at x749-757 y295-305; it shows as an empty cell in
    the pipeline image.
  - Mauve-grey off-palette blocks sit on the near horn's right edge at about x798-805 y262-272 and x790-797
    y315-322.
- **Colour.** The pale tips are below the blue saturation threshold: 25-35 hair-class cells per horn.
- **Fixes:**
  - Mirror the left horn onto the right in the front and back views. Both are separate pieces, so this is a clean
    flip about x288 / x1248.
  - Side view: fill the hole at x749-757 y295-305 with #24161f, and repaint the mauve blocks to #24161f or
    #6088f0.
  - Apply integrator points 1 and 2. Point 2 matters most here.

## re "antlers": ACCEPT WITH FIXES
- **Design.** Small branching antlers. Each has a main beam and three tines (upper-left, upper-right, and a long
  outward lower tine). Front: x152-252 and x311-412, y333-486. Roots are embedded about 2 blocks into the skull
  top, above the brow bars, with no gap. Side: two overlapping antlers, x635-837 y325-485. Back: x1105-1382.
  The design is the same in all views.
- **Gaps between tines.** The dark wedges between tines are filled with outline. The thin magenta-tinted slivers
  visible at 4x are outline pixels blended with the backdrop, not holes; there are 0 enclosed holes in pixels or
  cells.
- **Symmetry.** Front: 40 block mismatches, which drop to 4 if the right antler moves 1 block outward; it is
  1 block too close to the centre. Back: 18.
- **Defects:**
  - Soft shading inside the outline (shared point 4).
  - Brown remnants touch the roots at side x728-732 y461-468 and back x1208-1212 y481-485 (visible as a brown
    cell at the side root in the pipeline image).
- **Fixes:**
  - Front: shift the right antler 1 block outward, or mirror the left onto the right.
  - Repaint the two root remnants to #24161f.
  - Apply integrator points 1 and 2.

## Summary
| sheet | verdict | main issues |
|---|---|---|
| ta | ACCEPT WITH FIXES | tips touch the eye squares (trim top row); side tusk hides the mouth bar; olive/mauve remnants fused to the tusk bases |
| tb | ACCEPT WITH FIXES | lavender (purple drift) fill and a thin brown-black outline: repaint 6 blocks in palette |
| ra | ACCEPT WITH FIXES | back right horn 1 block inward; ear remnant fused at x191-199 y534-540; soft shading |
| rb | ACCEPT WITH FIXES | side root hooks below the brow-bar top (x768-787 y532-551) |
| rc | ACCEPT WITH FIXES | nubs about 1 block taller than the brief; front right nub 1 block inward |
| rd | ACCEPT WITH FIXES | front/back asymmetry (mirror the left horn); 1-block hole and mauve blocks in the side view |
| re | ACCEPT WITH FIXES | front right antler 1 block inward; brown remnants at the roots |

No sheet needs a redo. Every sheet needs integrator points 1 and 2 (keep both pieces; classify the blue family
correctly), or one horn or tusk disappears from the front and back views and the pale tips turn into hair colour.

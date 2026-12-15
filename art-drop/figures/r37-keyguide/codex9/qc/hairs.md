# QC: r39 race hairstyles (hn, ho, hp, hq, hr; hr attempt 2 for comparison)

I checked each sheet against BRIEF9-ornaments.md (the opening paragraph and "Race hairstyles"), BRIEF6-hair.md and
the "Hair: stop above the brow bars" section of BRIEF8.md. I did not use the NOTES-*.md verdicts.

Script: `qc/qc_hairs.py`. Run it from r39-round9 with `~/art-tools/venv/bin/python -I qc/qc_hairs.py`. It reuses
`qc_ornaments.py` for the keys (game `is_key` and the wide key), `classify` and the `lattice.sample` call from
`load_head_key`. It then emulates the hair path exactly: `load_head_key` keeps only the largest component, then
`split.hair` keeps classes 2 and 5 plus dark cells within 2 cells of them. The numbers are in `qc/hairs-metrics.json`.

Images (I looked at all of them):
- `<id>-hair-keyed-{front,side,back}-3x.png`: the left half uses `is_key`, the right half the wide key.
  - Checker = removed. Grey lines = every 50 px.
  - Cyan = the brow bars, eye squares and mouth bar. Orange = the hairline limit (front: box x238-337 y521-531;
    side: the y521 line right of x789). Green = x288. Red line = y960. Red dots = the guide head outline.
- `<id>-hair-pipeline-5x.png`: what the game ends up with, in 5 px cells. The top row uses `is_key`, the bottom row
  the wide key. Red = cells the game throws away, either by the largest-component step or by the `split.hair` filter.

## Shared findings (all sheets)

- **Nothing crosses a view window.** Only hn has anything below y960 (see hn). No hair covers a brow bar or an eye
  square. Over the eye columns (x248-327), the front hair's lower edge is at most y515, so every sheet passes the
  y521 rule there:

  | sheet | lowest hair row |
  |---|---|
  | hn | 497 / 506 |
  | ho | 491 |
  | hp | 484 |
  | hq | 479 (bald crown) |
  | hr | 504 / 515 |
- **Dummy outline remnants.** The redrawn dummy outline survives `is_key` as orange-brown, and some of it survives
  even the wide key as a thin dark-red or brown line. It runs round the face profile, the neck and the ears. In
  every sheet `split.hair` drops nearly all of it, because it is classed skin or is dark but not next to hair. The
  few cells it keeps are listed per sheet.
- **Lock tips lose their last outline cell.** At the very tips, the outline is blended with magenta, for example
  (109,4,85). `classify` reads it as warm, so class 1 (skin), and `split.hair` drops it. That leaves a 1-cell nick
  at most lock tips (the red cells at the tips in every pipeline image). It is cosmetic and best fixed in the
  integrator: before the warm test, class magenta blends (r≈b, g low, lum<90) as 9 (dark).
- **Grid and softness are the same on every sheet.** The blocks are 10 px, but the drawn grid drifts off the
  x≡8 / y≡2 phase, and `lattice.fit_lines` absorbs the drift. Inside the locks the shading is soft: 53-62% of the
  colour steps between neighbouring hair pixels are gentle (15-60 in summed RGB difference), not hard block edges.
  The 5 px cells still come out clean. This is a style weakness, not a defect.
- **Colours.** Hair is the four greys plus a plum-black outline; rings and bands are blue. Only 1.4-9% of pixels are
  more than 45 RGB from the palette (ho front 15%, because its crest is small and has a magenta-fringed outline).
  There is no yellow, gold or skin in the hair.

## hn "elf braids": ACCEPT WITH FIXES

- **Design: matches.**
  - Long straight hair with a centre parting (a notch at the top of the parting in the front and back views).
  - A thin braided band runs from the temples round to the back, where it joins at a blue clasp (back
    x1160-1180 y500-530; side x624-630 y441-470).
  - The ears are left FREE in all three views, with open windows in the hair: front x158-195 and x380-410 y543-591,
    side y~500-600, back x1125-1147 and x1349-1372 y547-600.
  - The three views agree.
- **Pipeline: OK.** Each view is one component and nothing is dropped. The back view is solid, with no holes or
  yellow showing.
- **Defects:**
  1. **The side-view forehead lock hangs below the limit and in front of the profile.** The front lock hooks down
     over the forehead front edge to y539 at x849-869. The guide profile is at x857, so the lock stands about
     1 block in front of the face. Blocks (848,522), (858,522), (848,532) and (858,532) violate the "nothing right
     of x788 at or below y521" rule.
     **Fix:** delete hair at x848-877 y522-541, close the outline along y511-521, and keep the lock end at or left
     of x857.
  2. **A back-view tip goes below y960** (x1234-1252 y960-969). **Fix:** move that tip up 1 block, or trim it to
     end at y959.
  3. **The front is asymmetric** (80 of 768 blocks mismatch). The right curtain's inner edge lies on the cheek at
     x328-337 from y521 to y641, while the left curtain stops at x237. This is outside the eye columns, so it is
     allowed, but it is 1 block off the mirror. **Fix:** erase the right curtain at x328-337 y512-631 and re-outline
     it, or widen the left curtain by 1 block.
  4. **Remnants the game keeps:** dark-brown dummy ear-bottom cells at front x178-198 and x378-398 y590-596, kept as
     dark because they touch the hair. **Fix:** delete them or repaint them #24161f.
     Remnants the game drops anyway, cleanup optional: the neck-bottom line x244-326 y695-721 and the ear-outline
     strips x157-162, x192-195 and x404-408 y548-580.

## ho "orc crest": ACCEPT WITH FIXES

- **Design: matches.**
  - Sides shaved, with the dummy showing.
  - The side view has a thick crest from the forehead (front end x818-840 y470-497, touching the forehead) over the
    crown and down the back of the skull. It ends in a tail tied with a blue band (side x668-700 y620-640) down to
    y741.
  - The back view shows the crest strip, the band (x1216-1250 y~620-640) and the tail to y754.
  - The crest lies on the skull with no magenta gap.
- **Pipeline: OK** with the wide key: 1 component in the front and back views. The side view drops only 1-3 cell
  specks.
- **Defects:**
  1. **The crest height differs between views.** Its top is at y370 in the front view, y387 in the back and y400 in
     the side. The front spike is 3 blocks taller than the side crest and reads as a horn. **Fix:** cut the front tip
     down to y≈400 (delete x258-297 y370-399 and re-outline), to match the side and back.
  2. **The front crest sits about half a block left of x288.** Its base is x248-317 and its tip x268-288 (16 of 66
     blocks mismatch). Optional: centre it.
  3. **Pipeline nick:** the side crest's front outline column (x838 y447-492) is magenta-tinted and dropped.
     **Fix:** repaint it #24161f.
  4. **A brown remnant cell is kept** at the front crest base, x258-262 y487-492. **Fix:** repaint it #24161f.

## hp "dwarf braids": ACCEPT WITH FIXES

- **Design: matches.**
  - Thick hair swept back, covering the ears.
  - Heavy braids with blue rings: front, 2 braids with 2 rings each down to y767; side, 2 braids; back, 3 braids
    with 5 rings down to y777.
  - The forehead is clear (lowest hair over the eye columns is y484). The back view is solid.
  - The side front lock touches the forehead at x838-855 y450-497. It bulges up to 1.5 blocks past the guide's
    rounded forehead corner, which is hair volume above the forehead, not a gap. Acceptable.
- **Symmetry:** 32 of 518 blocks mismatch in the front view. Good.
- **Defects:**
  1. **Each ring loses its glint cell in the game.** The ring highlights are brighter than lum 232 and nearly
     unsaturated, so `classify` reads them as 10 (white), and `split.hair` drops them. Result: a 1-cell hole in
     the middle of every ring (4 in front, 3 in the side view, 5 in back; red cells in the pipeline image).
     **Fix:** repaint the glint centres #a8c0ff, or in the integrator class 10 cells inside or next to class 5 as 5.
  2. **Remnant cells are kept as dark** at side x838-848 y490-500 (the forehead tip of the front lock) and side
     x718-722 y630-635. **Fix:** repaint them #24161f or delete them.
  3. Cosmetic: the braid lobes are soft, smeared blobs; the softest shading of the five sheets.

## hq "gnome tuft": ACCEPT WITH FIXES (integrator fix required, otherwise one puff vanishes)

- **Design: matches.**
  - Two round fluffy puffs at the sides: front x131-235 and x340-441, y448-595.
  - The crown is bald (the dummy shows), and the hair is short.
  - The back view has a nape band joining the puffs. The side view shows one puff behind and above the ear.
  - Front symmetry is very good (5 of 199 blocks mismatch).
  - The forehead is untouched. The puffs reach down to about ear level (y590), slightly lower than "above the
    ears", but they leave the ears mostly free.
- **Defects:**
  1. **PIPELINE: the right puff is dropped in the front view.** The bald crown separates the two puffs, so with
     either key the front view has 2 components (452 and 419 cells). The largest-component rule throws away the
     right puff: 276 hair cells, the solid red blob in `hq-hair-pipeline-5x.png`.
     **Fix (integrator):** load hq with `parts=True` (keep pieces of 6 cells or more), or keep every component that
     contains class 2. Bridging the puffs in the art would break the bald-crown design.
  2. **The back-view nape band has no outline along its top edge**, where it meets the bald crown (about
     x1176-1313, the curved edge y530-583). The other edges are outlined. **Fix:** add a 1-block #24161f outline
     along that edge.
  3. **Remnants:** a heavy brown ring of dummy outline survives `is_key` all round the head and neck. The wide key
     and `split.hair` remove it, and none of it is kept next to the hair. No action needed if the wide key is used.

## hr "tiefling mane" (attempt 3, out/hr.png): ACCEPT WITH FIXES

- **Design: matches.**
  - Thick wild hair falling well past the neck (to y861), solid back view with no holes.
  - The forehead is clear: the lowest hair over the eye columns is y504-515.
  - The side front lock touches the forehead at about x836-846 down to y513, with no gap.
  - Pipeline: 1 component per view. Only tip-outline cells are dropped (64, 31 and 22 cells).
- **Defects:**
  1. **The horn gaps are not where the brief puts them and are not symmetric.** The brief asks for 2-block gaps
     above the outer ends of the brow bars, x≈238-257 and x318-337. The front view instead has two notches open to
     the forehead: left x212-244 y482-512, right x328-352 y487-512.
     - The left notch is about 1.5 blocks too far out.
     - The pair is not mirrored: the mirror of the left notch would be x331-363.
     - In the side view there is a matching notch at x768-808 y487-505. The back view has none, which is correct.

     **Fix:** make them mirror images about x287.5 and centre them on the brow ends: free x238-257 and x318-337,
     y482-511; refill the outer part of the left notch (x212-237) with hair.
     Note: as drawn, the notches happen to fit the rc nubs (x213-252 and x318-355 in tusks-horns.md) quite well.
     If the owner prefers to fit rc, only the right notch needs widening 1 block outward (to x≈363).
  2. Minor: below y652 the right hair overlaps the neck by about half a block (from x322). The left side stops at
     x246.
  3. The front is very asymmetric (180 of 948 blocks), which is acceptable for a "wild" mane except for the horn
     gaps above.

### hr attempt 3 vs attempt 2 (out/hr-attempt2-keep.png): attempt 3 is better

- Both have the same hairline and the same horn-notch layout (attempt 2: left x212-244, right x328-352 in the front
  view; its side notch is narrower).
- **Attempt 2 loses hair in the game.** Large near-black shadow areas under the chin and along the back hem are
  classed dark and are not next to grey hair, so `split.hair` drops them: 290 cells in front, 200 in the side view
  and 182 in back. Attempt 3 drops 64, 31 and 22, almost all of them tip-outline cells. Those drops leave red holes
  in the hair below the chin and at the bottom of the back mass (`hr-attempt2-keep-hair-pipeline-5x.png`).
- In attempt 2 the side-view hair runs to the window edge at x528, and the front-view hair is wider (x67-468).
- Attempt 2's hairline over the eye columns is the same (y504/515). Its side-view front lock reaches the same depth.
- Keep attempt 3.

## Summary

| sheet | verdict | top defects |
|---|---|---|
| hn | ACCEPT WITH FIXES | side forehead lock below y521 and in front of the profile (x848-877 y522-541); back tip at y960-969; right curtain 1 block onto the cheek |
| ho | ACCEPT WITH FIXES | front crest 3 blocks taller than the side (trim to y≈400); 2 outline/remnant cells |
| hp | ACCEPT WITH FIXES | ring glints classed white and dropped (1-cell hole per ring); 2 kept remnant cells |
| hq | ACCEPT WITH FIXES | **front right puff dropped by the largest-component rule (use parts=True)**; no outline on the top edge of the back nape band |
| hr | ACCEPT WITH FIXES | horn notches off-target and not mirrored (left x212-244, right x328-352; target x238-257 / x318-337); better than attempt 2 |

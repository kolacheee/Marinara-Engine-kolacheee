# QC16 body-type results

Checked on a fresh build (rebased onto 910e21f8, with the neck sweep and BRIEF15 in), every changed cell compared before/after enlarged.

## Fixed in the drawing (Codex redraw, only the faulty frames spliced in; prompts in codex39b/qc16/)
- #1 curvy-e2 walk frame 1: clasp and collar
- #4 curvy-o3 walk frame 3: far-arm puff sleeve
- #6 curvy-o6 walk frame 3: scarf length
- #10 gnome-g1 walk frames 1 and 3: arms
- #11 short-o4 walk frames 1, 3, 4: sleeves and vest side
- #16 muscular-o8 stand front: neckerchief knot no longer smears over the shoulder
- #5 heavy-o3 walk frame 3: bare far arm given the white puff sleeve
- #15 heavy-o9 walk frame 3: bare far arm given a rolled shirt sleeve
- #18 muscular-r1 stand side and walk frames 2, 4: far-arm skin bumps removed from the coat front
- #19, #20 short-o4: vest side (same redraw as #11)
- #23 slim-o1 walk: one clasp, not two
- #26 slim-o5 stand side (and codex38o o5 stand side): rope belt
- #30, #31 tall-o6 walk frames 1, 3, 4: scarf

## Fixed in the loader (r34.py)
- #3 curvy-e2 walk frames 3-4: far foot drawn in the darkest skin tone came out maroon; FOOT_LIFT
- #12, #24 SIDE_DROP for slim-o5, gnome-g1, slim-o1
- #13, #21 blue boot leak on o7 / short-o7 / gnome-g2; BOOT_LEAK
- #14 heavy-o9 yellow streaks; FLAT_STREAK
- #22 slim-e1 pink shoulder squares (coat highlight tones) and skin flecks; TONE_CAP, SKIN_FLECK
- #27, #29, #35 tall-o2 / tall-t1 white and hole specks; SPECK_CELLS
- #28, #32, #34 tall stretch comb teeth; longer_legs picks its stretch row per image
- #33 tall-o6 walk coat colour matched to the stand; frame 2, drawn darker, lifted (COAT_LIFT)

## Already fixed by the neck sweep / not reproducible
- #2, #7, #8 (dwarf-d1 neck now sits right), #9, #17, #25, #36

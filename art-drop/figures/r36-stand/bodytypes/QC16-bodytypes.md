# QC16: body-type items from the 12-16 whole-sheet QC (sheet built at fork fe66bc6d, before the laptop's neck sweep)

Coordinates are pixels inside each 192x256 cell of bodytypes.png. Before fixing an item, re-check it on a fresh build: the neck sweep may already have fixed it. Necks were swept separately.

## Sheet 1: body types (/tmp/bt_qc.png)

1. bt | row 0 curvy-e2 | cell 3 (walk 1) | neck/collar | Gold neck clasp is missing (cells 4, 5 and 6 have it). The neck skin runs down into the coat with no collar, so the neck reads long and thick | medium | /tmp/qc/bt_r0c3_neck_noclasp.png
2. bt | row 0 | cell 3 | front edge of chest, about x107 y144 | 1-px dark spur sticks out of the coat outline | low
3. bt | row 0 | cells 5, 6 vs 3, 4 | far (back) foot | Far foot is drawn dark maroon in cells 5-6 but skin-coloured in cells 3-4. The colour flickers across the walk cycle | medium | /tmp/qc/bt_r0c5c6_farfoot.png, /tmp/qc/bt_r0c6_farfoot.png
4. bt | row 1 curvy-o3 | cell 8 (walk 3) | far arm swinging forward from the chest | Far arm is a flat dark-maroon stick in the bodice colour, with no puff sleeve. It comes out of the front of the bodice over the laces | medium | /tmp/qc/bt_r1c8_arm.png
5. bt | row 7 heavy-o3 | cell 8 | far arm | Same dark-maroon sleeveless far arm as row 1 cell 8 | medium | /tmp/qc/bt_r7c8_arm.png
6. bt | row 2 curvy-o6 | cell 8 vs 4, 6, 7, 9 | front scarf tail | Scarf tail on the chest is much shorter than in the other side and walk frames, so it jumps in length | medium | /tmp/qc/bt_r2c8_scarf.png (compare /tmp/qc/bt_r2c6_scarf_ref.png)
7. bt | row 3 dwarf-d1 | cell 0 (front) | neck | Neck is as wide as the face, with no jaw/neck separation, so the face seems to run straight into the collar | medium | /tmp/qc/bt_r3c0_neck.png
8. bt | row 3 dwarf-d1 | cells 1, 3-6 (side and walk) | neck | Tall, thick skin column (about 12 px wide, 8-10 px tall) between chin and collar | medium | /tmp/qc/bt_r3c1_neck.png, /tmp/qc/bt_r3c4_neck.png
9. bt | row 4 dwarf-d2 | cell 0 (front) | top of left (viewer-left) shoulder puff, about x60-66 y166 | Dark 1-2 px spur/tick sticks up out of the shoulder outline, with a small gap | low | /tmp/qc/bt_r4c0_shoulder.png
10. bt | row 5 gnome-g1 | cell 3 (walk 1) | forward-swinging arm | Arm is far too long and thick (about 25 px of forearm on a tiny gnome torso), with no elbow and a rounded stump for a hand. It reaches past the hip line like a sausage | high | /tmp/qc/bt_r5c3_arm.png
11. bt | row 5 gnome-g1 | cell 5 (walk 3) | far arm | Far arm comes out of the front of the chest/vest instead of the shoulder and is drawn over the vest | medium | /tmp/qc/bt_r5c5_arm.png
12. bt | row 5 gnome-g1 | cell 0 (front) and cells 1, 3-6 (side) | neck | Front neck is as wide as the face. Side views have a long diagonal skin wedge from chin to collar, so the neck looks long | medium | /tmp/qc/bt_r5c0_neck.png, /tmp/qc/bt_r5c4_neck.png
13. bt | row 6 gnome-g2 | cell 6 | sole of front boot | Line of blue pixels along the boot sole | low | /tmp/qc/bt_r6c6_boot.png
14. bt | row 8 heavy-o9 | cells 3, 5 | viewer-left boot | Bright yellow vertical streak on one boot only (the other boot and the standard body have none). It reads as a stray highlight | low | /tmp/qc/bt_r8c3_boot.png
15. bt | row 8 heavy-o9 | cell 8 | far arm swinging forward | Shaded far arm has no rolled sleeve and comes straight out of the shirt front | low
16. bt | row 10 muscular-o8 | cell 3 (front) | collar/scarf at right (viewer-right) shoulder | Orange scarf smears out over the right shoulder, with a yellow spike sticking up (about x117 y140). It is asymmetric and messy compared with the standard body | medium | /tmp/qc/bt_r10c3_collar.png
17. bt | row 10 muscular-o8 | cell 5 (back) | right side of the neck, below the hair (about x100-110 y118-130) | A 1-px dark diagonal strand trails from the hair down to the scarf, leaving a background gap (a 7-px enclosed hole) | medium | /tmp/qc/bt_r10c5_neck.png
18. bt | row 11 muscular-r1 | cells 1, 4, 6 (side and walk) | front edge of torso, chest to belly | Skin-coloured bumps (the far arm/hand) poke out beyond the coat outline at the front of the torso and read as lumps | medium | /tmp/qc/bt_r11c1_torso.png, /tmp/qc/bt_r11c4_torso.png, /tmp/qc/bt_r11c6_torso.png
19. bt | row 12 short-o4 | cells 6, 8 | shoulder sleeve and torso | White sleeve is a garbled blob with broken dark outline fragments inside it (resampling mush). White specks are scattered on the torso, and the brick back-pattern of the vest shows on the side of the body | medium | /tmp/qc/bt_r12c6_torso.png, /tmp/qc/bt_r12c8_sleeve.png
20. bt | row 12 short-o4 | cell 9 | sleeve | Stray dark diagonal line and skin-coloured pixels inside the white sleeve. Cell 7 (the matching pose) is clean | medium | /tmp/qc/bt_r12c9_sleeve.png
21. bt | row 13 short-o7 | cells 0, 1, 2 (standard body) | boots, outer edges and soles | Bright blue pixels (trouser colour leaking under the skirt) on both boots | medium | /tmp/qc/bt_r13c0_boots.png, /tmp/qc/bt_r13c1_boot.png
22. bt | row 14 slim-e1 | cells 0, 2, 3 | tops of both shoulders | Pale pinkish square patches on the shoulder tops that read as skin showing through the coat | low | /tmp/qc/bt_r14c2_shoulders.png
23. bt | row 15 slim-o1 | cells 6, 7, 8, 9 (walk) | cape clasp at the throat | Gold clasp is drawn twice, as two squares side by side. Cell 4 (side standing) and the standard body have one | medium | /tmp/qc/bt_r15c6_clasp.png, /tmp/qc/bt_r15c8_clasp.png
24. bt | row 15 slim-o1 | cells 4, 6-9 | neck | Neck noticeably long (about 10 px chin to cape) | low
25. bt | row 16 slim-o5 | cell 0 (and cell 1) | neckline, left and right of the neck | Stray white 1-px specks | low | /tmp/qc/bt_r16c0_neck.png
26. bt | row 16 slim-o5 | cell 4 (side standing) vs 6-9 (walk) | waist | Rope belt with tassels is missing in the side standing view but present in every walk frame (also missing in cell 1, the standard side) | medium | /tmp/qc/bt_r16c4_nobelt.png (compare /tmp/qc/bt_r16c6_belt_ref.png)
27. bt | row 17 tall-o2 | cell 3 (front) | right (viewer-right) coat shoulder edge, about x115-118 y140-145 | White vertical 1x3 sliver and a notched outline on the coat edge | low | /tmp/qc/bt_r17c3_shoulder.png
28. bt | row 17 tall-o2 | cells 8, 9 (walk) | coat hem and boot tops | Thin horizontal 1-px streaks (orange lining and dark lines) stick out of the hem like comb teeth, a stretch/resample artifact | medium | /tmp/qc/bt_r17c8_hem.png, /tmp/qc/bt_r17c9_hem.png
29. bt | row 17 tall-o2 | cell 9 | under the chin, beside the jabot | Stray white pixel on the jaw/neck | low | /tmp/qc/bt_r17c9_neck.png
30. bt | row 18 tall-o6 | cells 6, 8 (walk) | hair braid | Extra orange/gold blobs on the braid above the hair tie, so the tie looks doubled. Cells 7 and 9 have a single tie | medium | /tmp/qc/bt_r18c6_braid.png, /tmp/qc/bt_r18c8_braid.png
31. bt | row 18 tall-o6 | cell 9 | scarf | Scarf billows forward as a big gold blob in front of the chest, inconsistent with cell 7, which hangs straight | medium | /tmp/qc/bt_r18c9_scarf.png
32. bt | row 18 tall-o6 | cells 7, 9 (walk) | far (back) boot | Ragged boot outline with 1-px horizontal spurs and blue specks at the toe | medium | /tmp/qc/bt_r18c7_boot.png, /tmp/qc/bt_r18c9_boot.png
33. bt | row 18 tall-o6 | cells 3-9 vs standard cells 0-2 | coat | Coat is a noticeably lighter tan-brown than the same outfit's maroon on the standard body (rows 2/18, cells 0-2) | low
34. bt | row 19 tall-t1 | cells 4, 6 (walk) | far boot | Horizontal 1-px streak spurs and orange-smeared buckles. Cell 6 also has a 4-px fragment floating detached near the far boot (about x85 y219) | medium | /tmp/qc/bt_r19c4_boot.png, /tmp/qc/bt_r19c6_boot.png, /tmp/qc/bt_r19c6_detached.png
35. bt | row 19 tall-t1 | cells 0, 1 | coat/leg gap, about x77 y218 (cell 0) and x83 y217 (cell 1) | 1-px background holes inside the figure | low
36. bt | rows 0, 1, 2 (curvy standard + curvy) | cells 1, 4 (side) | neck | Side-view neck is a wide skin trapezoid under the chin (about 16 px wide). It reads thick | low

## Sheet 2: mobility (/tmp/mob_qc.png)

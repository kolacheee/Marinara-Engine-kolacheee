# QC: body-type outfits, batch 2 (heavy-o9, heavy-o3, muscular-o8, muscular-o4, curvy-o3, curvy-o6)

This is an independent check of the 24 sheets in `out/`. I measured each one against `bodytypes/body-guide-<type>-*.png`
and compared it with the design references (`codex36/o3, o4`, `codex38o/o6, o8, o9`). I ignored the NOTES verdicts.
The method and baseline are the same as in `bodies-batch1.md`. Coordinates are image px on the 1536x1024 canvas,
and 1 art px = 8 image px. A positive dy means the sheet is lower than the guide.

Scripts in `qc/`: `qc2.py` runs `qc.py`'s analysis on this batch and writes `_metrics2.json`. `prof2.py` writes the
shoulder and edge profiles (`_prof2.txt`). `motion2.py` measures loose-cloth motion: blocks that change between
neighbouring frames outside both guide bodies. `handb.py` gives each hand's bottom relative to the guide.
`strip2.py` makes the overview strips `_v-<id>-*.png` (guide / sheet / sheet with the guide outline in green; the stand
strips add the design reference as a 4th row). `hands2.py` makes the full-width arm bands `_h-<id>.png`. `heads2.py`
makes the head diffs `_head-*.png`. In the defect crops (made with `crop.py` and `feet.py`), green marks guide pixels
the sheet leaves uncovered and yellow marks sheet pixels outside the guide.

Checks that every sheet passes:
- **Specks:** each cell is one connected component. The only exceptions are two 1-px specks, listed below.
- **Cell edges:** nothing touches a cell edge or the canvas edge.
- **Frame shift:** none.
- **Holes:** there are no magenta holes inside solid cloth. The enclosed magenta that the tools found is in places
  where magenta belongs:
  - between the arm and a narrow waist (curvy, muscular-o4 stand),
  - between tie ends (muscular-o8 side),
  - between the legs in passing frames,
  - 1-art-px notches at the jaw and shoulder corner, where the guide is magenta too and the collar closes them
    from below (heavy-o3 front, curvy-o3 front/back).
- **Hands:** bare skin everywhere.
- **Palette:** no foreign colour family. The off-palette pixels are the usual lime drift in the green accent (about
  #60d860 to #78c060, on the o3 kerchief and the o6 scarf), grey creases in the o9 smock (about #606060) and dark
  magenta anti-aliasing at the edges. All of these snap in the normal palette and grid pass.
- **Grid:** 0.34-0.64 of the figure blocks are non-flat. That is the same range as the accepted references
  (raw output that still needs the usual snap).
- **Shoulders:** the shoulder drop is within the baseline on every sheet except curvy-o6 (see below). Heavy,
  muscular and curvy all fill the shoulders better than batch 1 did.

"Paste guide head" means: copy the guide's pixels back for rows y 240-407 of every cell. These are the head and
neck rows, and no outfit in this batch puts cloth above y 410.

## Verdicts

| sheet | verdict |
|---|---|
| heavy-o9-stand | ACCEPT WITH FIXES |
| heavy-o9-walk2-side | ACCEPT WITH FIXES |
| heavy-o9-walk2-front | ACCEPT |
| heavy-o9-walk2-back | ACCEPT WITH FIXES |
| heavy-o3-stand | ACCEPT |
| heavy-o3-walk2-side | **REDO** |
| heavy-o3-walk2-front | ACCEPT |
| heavy-o3-walk2-back | ACCEPT WITH FIXES |
| muscular-o8-stand | ACCEPT WITH FIXES |
| muscular-o8-walk2-side | ACCEPT |
| muscular-o8-walk2-front | **REDO** |
| muscular-o8-walk2-back | ACCEPT WITH FIXES |
| muscular-o4-stand | ACCEPT WITH FIXES |
| muscular-o4-walk2-side | ACCEPT WITH FIXES |
| muscular-o4-walk2-front | **REDO** |
| muscular-o4-walk2-back | ACCEPT WITH FIXES |
| curvy-o3-stand | ACCEPT |
| curvy-o3-walk2-side | ACCEPT |
| curvy-o3-walk2-front | ACCEPT WITH FIXES |
| curvy-o3-walk2-back | ACCEPT WITH FIXES |
| curvy-o6-stand | ACCEPT WITH FIXES (owner decision on shoulders) |
| curvy-o6-walk2-side | ACCEPT |
| curvy-o6-walk2-front | ACCEPT WITH FIXES |
| curvy-o6-walk2-back | ACCEPT WITH FIXES |

Totals: 7 ACCEPT, 14 ACCEPT WITH FIXES, 3 REDO.

Two defects recur in this batch:
1. **Hands 2 art px low on the stand sheets** of heavy-o9, muscular-o8, muscular-o4 and curvy-o6. The forearms are
   too long, and the hand bottoms sit +16..+24 px below the guide's hands. The accepted references are within 4 px.
2. **Forward foot drawn planted on front and back walks.** In contact frames the guide draws the forward foot 2-5
   art px higher than the back foot (perspective). Several sheets put both feet on the same line, so that leg is too
   long.

## Per sheet

### heavy-o9 (farmer)
The design matches codex38o/o9: white smock with rolled sleeves, cyan braces crossed at the back with metal
clips, blue breeches, green stockings, red clogs, and the cloth in the right back pocket in every view. The heavy
body reads well: the belly is round under the smock and the breeches are full at the hips.
- **stand: ACCEPT WITH FIXES.** The hands are 2-3 art px below the guide's hands (front left +16, front right +7,
  back +14/+24; `heavy-o9-stand-hands.png`, `heavy-o9-stand-hand-L.png`). They also sit about 1 art px outside the
  guide. Fix: move each fist up 2 art px, shortening the forearm by cutting the 2 skin rows above the fist. The
  fists are at x 33-90 and 288-351 (front, the right one only 1 art px) and x 801-857 and 1055-1119 (back),
  y 600-672. Feet dy -1..+7. The head is untouched: about 90 px changed, all at the edges.
- **walk2-side: ACCEPT WITH FIXES.** On frame 2 the planted clog is 2 art px low (sole y 878 against 863) and sits
  about 1 art px behind the guide's toe (`heavy-o9-walkside-c2-legs.png`). Fix: move the clog at x 546-640,
  y 835-880 up 16 px. Delete the 1-px speck at (642,682). Everything else is fine:
  - the arms follow the guide, including frame 3's forward far forearm and the near arm inside the torso
    (`heavy-o9-walkside-c3.png`);
  - the pocket cloth streams back strongly on frames 1/3 and hangs on frames 2/4 (motion 196-277 blocks);
  - the other feet are at dy -3..+8.
- **walk2-front: ACCEPT.** Feet dy -1..0. The hands are on the guide (0-1 art px high). The head is untouched. The
  smock motion is modest (52-90 blocks) but visible. The cloth tip shows at the hip on frame 2 only, which is fine.
- **walk2-back: ACCEPT WITH FIXES** (`heavy-o9-walkback-feet.png`). On frame 3 the right (forward) clog is drawn
  planted: its sole is at y 880 against the guide's 837, which is 5 art px low. Fix: move the clog at x 984-1049,
  y 840-882 up 40 px, so the stocking gets shorter. On frame 4 the left clog is 21 px low. Fix: move x 1242-1307,
  y 830-867 up 24 px. The hands are on the guide (+0..+8). The head is fine (430-536 px changed, edges only). The
  pocket cloth swings from side to side.

### heavy-o3 (market dress)
The design matches codex36/o3: green kerchief, red laced bodice, puffed white sleeves, white apron with a back bow,
blue skirt, and a cyan pouch on the character's right in front, back and side. The heavy body shows as a full
bodice, a wide skirt and broad hips.
- **stand: ACCEPT.** The hands are on the guide (`_hs-heavy-o3.png`). Feet dy -8..+7. The shoulder drop is 10 px.
  The head is untouched.
- **walk2-side: REDO.** The arms are wrong in 2 of the 4 frames:
  - On frame 3, the far forearm and hand that the guide swings forward (x 1040-1100, y 540-600) are missing. The
    apron is drawn there instead (`heavy-o3-walkside-c3-arm.png`).
  - On frame 1, the near forearm points steeply down. The hand ends at about (277,650) against the guide's hand
    at (332,637), so it is about 7 art px back (`heavy-o3-walkside-c1-arm.png`).
  - On frame 2, the planted shoe is 3 art px low (dy +23), and on frame 4 it is 1 art px high
    (`heavy-o3-walkside-feet.png`).

  The skirt, apron and bow motion are very good (342-401 blocks), so keep that in the retry. A missing limb cannot
  be fixed by shifting.
- **walk2-front: ACCEPT.** Feet dy -2..0. The hands sit at most 1-2 art px high and slightly inward. The skirt sways
  and the pouch swings. The bare shins under the lifted hem on frames 2/4 are acceptable.
- **walk2-back: ACCEPT WITH FIXES.** The head was redrawn: 1250-1769 px changed, centroid up to 1.3 px, with a
  smoothed outline and shading (`_head-heavy-o3-walk2-back.png`). Fix: paste guide head. Feet dy -3..+1. The bow
  ends and the pouch swing.

### muscular-o8 (smith)
The design matches codex38o/o8: blue short-sleeved tunic, leather apron with a neck strap and belt, wrist guards,
red trousers, boots, and a green neck cloth with its knot on the right. The back shows the apron ties as long
ribbons. The muscular body reads well: thick bare forearms, broad shoulders filling the sleeves, and a wide chest.
- **stand: ACCEPT WITH FIXES.** The hands are 2 art px low (+16/+17 on all four; `_hs-muscular-o8.png`). Fix: move
  the fists below the wrist guards up 16 px, together with the wrist guards. They are at x 62-96 and 287-321 (front)
  and x 830-865 and 1056-1089 (back), y 620-672. Feet dy -1..+7. The shoulder drop is 16-28 px, which is fine.
- **walk2-side: ACCEPT.** Feet dy -1..+11. The arms follow the guide, including the forward far arm on frame 3. The
  apron hem swings and the ties trail (150-218 blocks). The small enclosed gaps are between the tie ends and between
  the apron and the arm, and they are correct (`muscular-o8-walkside-c1-holes.png`).
- **walk2-front: REDO.** The arms and the forward leg are lengthened (`muscular-o8-walkfront-c1.png`):
  - The hands are 3-4 art px below the guide's hands on frames 1/3 (+23..+35) and 2 art px low on frames 2/4.
  - The forward foot is drawn planted, 3 art px low: frame 1 left foot +23, frame 3 right foot +25.

  This cannot be fixed by shifting. The apron motion is fine (94-125 blocks), and so is the head (650-770 px
  changed, edges only).
- **walk2-back: ACCEPT WITH FIXES** (`muscular-o8-walkback-feet.png`).
  - The head was redrawn (1379-2305 px changed, centroid up to 1.8 px; `_head-muscular-o8-walk2-back.png`). Fix:
    paste guide head.
  - On frame 1 the left (forward) boot is drawn planted: sole y 880 against 837, 5 art px low. Fix: move x 110-195,
    y 790-880 up 40 px.
  - On frame 4 the left boot is +17. Fix: move x 1247-1320, y 830-865 up 16 px.
  - Optional: lower the lifted right boot on frame 1 by 2 art px (it is -13).
  - Delete the 1-px speck at (859,623).
  - The hands are fine (+5..+7) and the tie ribbons swing.

### muscular-o4 (quilted vest)
The design matches codex36/o4: red quilted vest, green neckerchief, white rolled sleeves, cyan wristbands, belt with
a buckle, blue trousers and boots, and the rope coil on the character's right in front and back. The arms are thick
and the shoulders broad.
- **stand: ACCEPT WITH FIXES.** The fists are 2.5 art px low (+20; `_hs-muscular-o4.png`). Fix: move the fists
  below the wristbands up 16-24 px, together with the bands. They are at x 40-110 and 275-344 (front) and x 808-870
  and 1045-1112 (back), y 600-680. Feet dy -1..+7. The waist is 1 art px inside the guide, which leaves magenta
  between arm and torso; that is acceptable.
- **walk2-side: ACCEPT WITH FIXES.** The head was slightly redrawn (697-1030 px changed, centroid up to 0.9 px).
  Fix: paste guide head. Feet dy -2..+12. The arms follow the guide. The neckerchief ends and the vest tail flutter,
  and the coil swings (211-268 blocks).
- **walk2-front: REDO** (`muscular-o4-walkfront-c3.png`):
  - The hands are 2-3 art px low on frames 1/3 (+21/+23) and 1.5 art px low on frames 2/4.
  - On frame 3 the forward right leg is drawn planted, 3 art px low (+24) and about 1.5 art px left of the guide.
  - A red vest flap hangs at the right hip in every frame. It is not in the stand design, where the vest ends at the
    belt (`_mo4-front-full.png` against `_mo4-stand-front.png`).
- **walk2-back: ACCEPT WITH FIXES.** The secondary motion is weak, the same problem as short-o4's back sheet: 14-53
  blocks. The coil moves only 4 px between frames 2 and 3 (coil bbox x 233-274 / 603-659 / 991-1036 / 1397-1435,
  y 610-675). Fix: move the coil on frame 3 2 art px right (+16 px) and on frame 1 1 art px left, so it swings to
  opposite sides on the contact frames. The head, hands (-9) and feet (-2..+6) are fine.

### curvy-o3 (market dress)
The design matches codex36/o3, with the pouch on the character's right in every view. The curvy body reads well:
full bust (bodice and side profile), narrow laced waist, full hips and a bustled skirt.
- **stand: ACCEPT.** The hands are on the guide (-2..-6; `_hs-curvy-o3.png`). Feet dy 0..+8. The head is untouched.
  The magenta between the arm and the narrow waist is correct.
- **walk2-side: ACCEPT.** Feet dy -9..0. The arms follow the guide, including the forward far arm on frame 3. The
  skirt, apron and kerchief ends swing well (213-272 blocks).
- **walk2-front: ACCEPT WITH FIXES.** The head was redrawn: 1620-2128 px changed, centroid up to 2.0 px, with a
  reshaped jaw outline (`_head-curvy-o3-walk2-front.png`). Fix: paste guide head. Feet dy -6..+4. The hands are at
  most 1-2 art px high. The skirt sways left on frame 1 and right on frame 3.
- **walk2-back: ACCEPT WITH FIXES.** On frame 2 the right shoe is 3 art px low (sole y 872 against 845;
  `curvy-o3-walkback-feet.png`). Fix: move the shoe at x 596-641, y 840-876 up 24 px; the skirt hides the shin. The
  other feet are -6..+10, and the hands (-7..-11) and head are fine. The bow ends swing.

### curvy-o6 (tunic and scarf)
The design matches codex38o/o6: red side-slit tunic, green scarf with both ends down the front, belt with a pouch on
the character's right, blue leggings, and fold-top cyan boots. The curvy body reads well: narrow waist, full hips,
and the bust in the side view.
- **stand: ACCEPT WITH FIXES (owner decision on shoulders).**
  - The hands are 2 art px low (+16/+17) and thin, 3 art px wide against the guide's 4-5 (`_hs-curvy-o6.png`). Fix:
    move the hands up 16 px. They are at x 80-103 and 279-303 (front) and x 849-872 and 1048-1071 (back),
    y 628-672.
  - The shoulders slope much more than the guide's: median drop 40-44 px, up to 88, with the upper arms 16 px inside
    (`curvy-o6-stand-front.png`). That is at the top of the reference baseline (21-41 / -3..-16), and the codex38o/o6
    reference slopes the same way. If you want the shoulder pin kept, fill the green wedge at x 72-120 and 260-311,
    y 410-500 (and x 840-890 and 1030-1079 on the back view).
  - Feet dy -2..+6. The head is untouched.
- **walk2-side: ACCEPT.** Feet dy 0..+6. The hands and arms are on the guide. The scarf ends stream back on frames
  1/3 and the tunic flaps (131-151 blocks).
- **walk2-front: ACCEPT WITH FIXES.** The forward boot is drawn planted, 2.5 art px low, on frame 1 (left, +21) and
  frame 3 (right, +22) (`curvy-o6-walkfront-feet.png`). Fix: move frame 1's boot at x 110-185, y 770-885 and
  frame 3's boot at x 970-1040, y 770-885 up 24 px. The hands are within 1 art px. The scarf ends swing and the
  tunic flaps part over the forward leg. The shoulders slope like the stand sheet (median 21-37).
- **walk2-back: ACCEPT WITH FIXES.** The head was redrawn: 911-2346 px changed, centroid up to 1.9 px on frame 3
  (`_head-curvy-o6-walk2-back.png`). Fix: paste guide head. Feet dy -7..+1 and hands -7. The tunic flaps flare left
  on frame 1 and right on frame 3.

## Cross-cutting
- **Body types:** all six outfits show their body type in the clothes, not only in the mannequin under them.
  - heavy: round smock and bodice, full breeches and skirt;
  - muscular: thick forearms and sleeves filled at the shoulder;
  - curvy: bust, cinched waist, wide hips and skirt.
- **Design consistency:** consistent across views and frames, and with the references. The only extra piece is the
  red vest flap on muscular-o4 walk2-front, which is REDO anyway.
- **REDOs:**
  - heavy-o3 walk2-side: missing far arm on frame 3 and wrong forearm on frame 1.
  - muscular-o8 walk2-front: hands 3-4 art px low, forward legs 3 art px long.
  - muscular-o4 walk2-front: hands 2-3 art px low, forward leg 3 art px long and offset, extra vest flap.

  For the retries, say explicitly: "the forward foot in contact frames is higher than the back foot, exactly as in
  the guide" and "hands end where the guide's hands end".

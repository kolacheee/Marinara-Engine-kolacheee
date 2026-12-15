# QC: race outfits on body types, batch 3 (dwarf-d1, dwarf-d2, gnome-g1, gnome-g2, muscular-r1, slim-e1, curvy-e2, tall-t1)

This is an independent check of the 32 sheets in `out/`. I measured each sheet against
`bodytypes/body-guide-<type>-*.png`. For these new designs, the stand sheet is the design reference for its walks,
and I also checked each design against its description in BRIEF10. I ignored the NOTES verdicts. The method and
baseline are the same as in `bodies-batch1.md` and `bodies-batch2.md`, and I only flag a sheet where it is clearly
worse than the accepted references. Coordinates are image px on the 1536x1024 canvas, and 1 art px = 8 image px.
A positive dy means the sheet is lower than the guide.

## Scripts and images in `qc/`

Scripts:
- `qc3.py` runs `qc.py` on this batch and writes `_metrics3.json`.
- `prof3.py` writes the shoulder and edge profiles to `_prof3.txt`.
- `motion3.py` writes loose-cloth motion to `_motion3.txt`.
- `handb3.py` writes hand bottoms to `_handb3.txt`.
- `soles3.py` gives the x-range and sole y of each foot, for the sheet and the guide, on the front and back walks.
- `heads3.py` is `heads2.py` with head rows for each body type.
- `strip3.py` makes the overview strips.

Images:
- `_v-<id>-*.png`: overview strips (guide / sheet / sheet with the guide outline in green).
- `_f-<id>-front|back.png`: feet (guide / sheet / overlay).
- `_h-<id>.png`: arm and hand bands (stand, side, front, back), with the guide outline in green.
- `_head-*.png`: head diffs (red = changed).
- Defect crops, named per defect below.

In the overlays, green marks guide pixels the sheet leaves uncovered, and yellow marks sheet pixels outside the guide.

## Checks that every sheet passes
- **Cell edges:** nothing touches a cell edge or the canvas edge.
- **Specks:** each cell is one connected component. The only exceptions are listed under muscular-r1.
- **Frame shift:** none (head centroid within 2.4 px).
- **Holes:** there is no magenta inside solid cloth. The enclosed magenta that the tools found is in places where
  magenta belongs:
  - between the arm and the waist,
  - between the legs and between a lifted boot and the other leg (the guide has the same gap there, see
    `tall-t1-walkside-c4-hole.png`),
  - the 1-art-px jaw notch closed by a collar or mantle (`muscular-r1-walkfront-c1-neckhole.png`).

  The one real hole is listed under muscular-r1 walk2-side.
- **Palette:** no foreign colour family. The off-palette pixels are the usual lime and olive drift in the green
  accent (sashes, capes, the d2 hem band, the r1 mantle, the e1 leaf trim) and dark magenta anti-aliasing. All of
  these snap in the normal pass.
- **Grid:** 0.43-0.69 of the figure blocks are non-flat, the same as the references. curvy-e2 is much flatter
  (0.15-0.42) and already almost on the grid, which is fine.
- **Body types:** the clothes show every body type.
  - dwarf: big head, broad trunk and stubby legs; d1 has a bulky quilted tunic and massive boots, and d2 a wide
    heavy skirt.
  - gnome: small, round and short-legged.
  - muscular: bare thick arms and broad shoulders.
  - slim: narrow everywhere.
  - curvy: bust in the side views, cinched belt and full hips.
  - tall: long coat on the tall frame.
- **Designs:** each design matches BRIEF10, and front, side, back and the walk frames are consistent with each
  other. The exceptions are two missing items on stand back views (d2 keys, g1 wrench), listed below.
- **Neck:** the high collars (slim-e1, tall-t1, curvy-e2), the r1 mantle and the d1 hood cover part of the neck
  rows. That is the design's close neckline, not a redrawn neck.

"Paste guide head" means: copy the guide's pixels back for the HEAD rows only (not the neck, which carries
collars). The rows are:
- gnome: y 488-599 on front and back, 488-607 on side;
- muscular and slim: y 280-391 (side 280-399).

## Verdicts

| sheet | verdict |
|---|---|
| dwarf-d1-stand | ACCEPT |
| dwarf-d1-walk2-side | ACCEPT |
| dwarf-d1-walk2-front | ACCEPT WITH FIXES |
| dwarf-d1-walk2-back | ACCEPT WITH FIXES |
| dwarf-d2-stand | ACCEPT WITH FIXES |
| dwarf-d2-walk2-side | ACCEPT |
| dwarf-d2-walk2-front | ACCEPT WITH FIXES |
| dwarf-d2-walk2-back | ACCEPT WITH FIXES |
| gnome-g1-stand | ACCEPT WITH FIXES |
| gnome-g1-walk2-side | ACCEPT WITH FIXES |
| gnome-g1-walk2-front | ACCEPT WITH FIXES |
| gnome-g1-walk2-back | ACCEPT WITH FIXES |
| gnome-g2-stand | ACCEPT WITH FIXES |
| gnome-g2-walk2-side | ACCEPT WITH FIXES |
| gnome-g2-walk2-front | ACCEPT WITH FIXES |
| gnome-g2-walk2-back | ACCEPT WITH FIXES |
| muscular-r1-stand | ACCEPT WITH FIXES |
| muscular-r1-walk2-side | ACCEPT WITH FIXES |
| muscular-r1-walk2-front | ACCEPT WITH FIXES |
| muscular-r1-walk2-back | ACCEPT |
| slim-e1-stand | ACCEPT WITH FIXES (owner decision on shoulders) |
| slim-e1-walk2-side | ACCEPT |
| slim-e1-walk2-front | ACCEPT |
| slim-e1-walk2-back | ACCEPT WITH FIXES |
| curvy-e2-stand | ACCEPT WITH FIXES (owner decision on shoulders) |
| curvy-e2-walk2-side | ACCEPT |
| curvy-e2-walk2-front | ACCEPT |
| curvy-e2-walk2-back | ACCEPT WITH FIXES |
| tall-t1-stand | ACCEPT |
| tall-t1-walk2-side | ACCEPT |
| tall-t1-walk2-front | ACCEPT WITH FIXES |
| tall-t1-walk2-back | ACCEPT |

Totals: 11 ACCEPT, 21 ACCEPT WITH FIXES, 0 REDO. Every fix is a mechanical shift, paste or copy. None of them needs
new drawing, except the two curvy-e2 hands, which are pasted from the guide.

Three defects recur in this batch:
1. **Redrawn heads on both gnomes** (all 8 sheets), on muscular-r1-stand, slim-e1-stand and slim-e1-walk2-back.
   887-2915 px changed per cell, with the outline shifted or smoothed and the centroid moved up to 2.4 px. The fix
   is to paste the guide head.
2. **The forward foot on front/back walks is drawn too low**, level or nearly level with the back foot, so that leg
   is too long. This happens on 9 sheets; the fixes list the exact boots.
3. **Weak secondary motion where a bag or tool hangs static**: the g2 satchel in front and back, the g1 wrench in
   back.

## Per sheet

### dwarf-d1 (miner)
The design matches BRIEF10:
- red quilted tunic to mid-thigh;
- teal leather apron-belt with a big gold buckle and rivets;
- short blue trousers tucked into massive teal boots with gold iron toes;
- green hooded shoulder cape pushed back;
- gold arm rings.

It is the same in every view and frame.
- **stand: ACCEPT.** Feet dy -4 / -8 / +4. Hands -8 / 0 (1 art px high at most). The shoulder drop is 11-12 px,
  only the cape's round corner (`dwarf-d1-stand-front.png`). The head is untouched (23-64 px changed).
- **walk2-side: ACCEPT.** Feet dy -4..+8. The arms follow the guide. The tunic skirt and the cape flare back on
  frames 1/3 (motion 124-167 blocks). The head is fine (384-445 px changed, edges only).
- **walk2-front: ACCEPT WITH FIXES** (`_f-dwarf-d1-front.png`). On frame 1 the forward left boot is drawn planted:
  its sole is at y 886, level with the right boot, where the guide has 871 against 879. Fix: move the boot at
  x 79-159, y 820-886 up 16 px. Frame 3 is right (880 against 887). The lifted feet on frames 2/4 are +7. The hands
  are within 1 art px. The apron and tunic sway (39-80 blocks). The head is fine.
- **walk2-back: ACCEPT WITH FIXES** (`_f-dwarf-d1-back.png`). The forward boot is 1.5-2 art px too low in every
  frame. The order of the feet is right, but the height gap is only 8-17 px against the guide's 24-32. Fix:
  - frame 1: move the left boot at x 98-168, y 800-870 up 16 px;
  - frame 2: move the right boot at x 605-678, y 800-872 up 16 px;
  - frame 3: move the right boot at x 977-1046, y 800-866 up 8 px;
  - frame 4: move the left boot at x 1234-1309, y 800-873 up 16 px.

  The planted feet are 0..+2. The hands are -6..-15 (frame 3's right hand is 2 art px high, acceptable). The tunic
  hem and the cape sway (50-84 blocks). The head is fine.

### dwarf-d2 (matron)
The design matches BRIEF10:
- long red wool dress;
- broad green embroidered hem band;
- teal laced corset-belt;
- puffed red short sleeves over long white under-sleeves;
- gold key ring at the character's right hip;
- bare toes under the hem.

The keys are in front, side and back walk.
- **stand: ACCEPT WITH FIXES.** The back view has no key ring, but walk2-back shows it on the character's right hip.
  Fix: copy the key ring from walk2-back frame 3 (x 1014-1062, y 678-755) to the same place on the stand's back
  view. Everything else is fine:
  - feet dy 0;
  - hands on the guide (`_h2-dwarf-d2-back.png`, 2nd row);
  - shoulders exactly on the guide;
  - the head is untouched (45-51 px).
- **walk2-side: ACCEPT.** Feet dy -4..+7. The arms follow the guide. The skirt swings (88-108 blocks) and the keys
  swing.
- **walk2-front: ACCEPT WITH FIXES** (`_f-dwarf-d2-front.png`). The lower body is 2 art px too long. The planted
  toes are at y 894-902 against the guide's 879-887 (+14/+15), and the lifted feet are +20. On frame 1 the forward
  foot is level with the back foot. Fix, in each cell:
  1. Cut out the key ring (x 92-157 / 492-543 / 880-942 / 1257-1310, y 671-767).
  2. Delete the skirt rows y 728-743 and move everything below up 16 px. The hands end above y 720, so they are not
     affected.
  3. Paste the key ring back where it was.
  4. Then move frame 1's left toes (x 48-130, y 880-894) up 8 px into the hem.

  The hands are fine (-6..-8). The skirt and hem band sway (78-92 blocks). The head is fine.
- **walk2-back: ACCEPT WITH FIXES** (`_f-dwarf-d2-back.png`).
  - The planted heels are +9/+10 (frame 4 +17).
  - The forward heels on frames 2 and 4 are nearly level with the back heel: y 879 against 855 (+24) on frame 2,
    and 882 against 855 (+27) on frame 4.

  Fix, in each cell:
  1. Delete the rows y 760-767 and move everything below up 8 px. The keys end at y 759.
  2. Then move frame 2's right heel (x 600-680, y 860-879) and frame 4's left heel (x 1234-1300, y 860-882) up
     16 px into the hem.

  The hands are on the guide. The keys swing (bbox x 272 / 656 / 1014 / 1425). The head is untouched.

### gnome-g1 (tinker)
The design matches BRIEF10:
- patched red waistcoat with many small pockets;
- rolled white shirt sleeves;
- short blue trousers;
- green striped stockings;
- teal curled-toe shoes;
- teal tool belt with gold tools on the character's right.

The figure reads as a gnome.
- **stand: ACCEPT WITH FIXES.**
  - The head was redrawn: 1325-1530 px changed, with the outline shifted (`_head-gnome-g1-stand.png`). Fix: paste
    guide head.
  - The back view has no tool, but walk2-back shows a wrench on the belt at the character's right
    (`gnome-g1-stand-back-belt.png`). Fix: copy the wrench from walk2-back frame 3 (x 1003-1021, y 714-737) onto
    the stand back's belt on the viewer's right, at about the same x and y.

  Feet dy +7 / -1 / +8. The hands are on the guide (`_h-gnome-g1.png`). The shoulder drop is 30-36 px, which is
  fine.
- **walk2-side: ACCEPT WITH FIXES.** The head was redrawn (1051-1369 px, centroid up to 1.2 px;
  `_head-gnome-g1-walk2-side.png`). Fix: paste guide head. Feet dy -4..+2. The arms follow the guide, including the
  forward arm on frames 1/3. The waistcoat tails flare on frames 1/3 (35-47 blocks, modest but visible).
- **walk2-front: ACCEPT WITH FIXES** (`_f-gnome-g1-front.png`).
  - Fix: paste guide head (887-1281 px changed, centroid up to 1.3 px).
  - On frames 1 and 3 the forward shoe is drawn planted at y 885, level with the back shoe. The guide has 871
    against 879. Fix: move frame 1's left shoe at x 108-170, y 840-885 and frame 3's right shoe at x 978-1040,
    y 840-885 up 16 px.

  The lifted feet on frames 2/4 are +8. The hands are on the guide. The hanging pocket flap at the hip swings.
- **walk2-back: ACCEPT WITH FIXES** (`_f-gnome-g1-back.png`).
  - On frame 1 the left (forward) shoe is planted at y 883, level with the right one. The guide has it at 855.
    Fix: move the shoe at x 112-180, y 830-883 up 24 px.
  - The head was redrawn on frame 3 (1244 px, centroid 0.9 px). Fix: paste guide head on all 4 frames.

  Frames 2-4 feet are -1..+7, and the hands are fine. The motion is weak (18-33 blocks): the wrench hangs static
  (x 240 / 624 / 1003 / 1392, which is the same offset in every cell). Optional: move the wrench (about
  18x23 px, y 707-737) 8 px left on frame 1 and 8 px right on frame 3.

### gnome-g2 (gardener)
The design matches BRIEF10:
- round red smock dress with a big front pocket;
- green scalloped short cape;
- teal boots;
- small teal satchel on the character's right, with its strap from the left shoulder.

It is consistent in all views.
- **stand: ACCEPT WITH FIXES.** The head was redrawn (1164-1191 px, outline shifted). Fix: paste guide head. Feet
  dy +3 / -5 / +3. The hands are on the guide. The shoulder drop is 25-31 px, which is fine.
- **walk2-side: ACCEPT WITH FIXES.** The head was redrawn (1288-1641 px, centroid up to 1.2 px). Fix: paste guide
  head. Feet dy -4..0. The arms follow the guide. The cape, hem and satchel swing well (102-117 blocks).
- **walk2-front: ACCEPT WITH FIXES** (`_f-gnome-g2-front.png`).
  - The head was redrawn: 1809-2533 px, centroid up to 1.5 px (`_head-gnome-g2-walk2-front.png`). Fix: paste
    guide head.
  - On frame 3 the forward right boot is planted at y 884 against the back boot's 885; the guide has 871 against
    879. Fix: move the boot at x 975-1030, y 835-884 up 16 px.
  - The lifted boots on frames 2/4 are 2 art px low (872 against 855). Fix: move x 502-548 (frame 2) and
    x 1368-1415 (frame 4), y 830-872, up 16 px.
  - The satchel is static: x 99-100 in every cell. Fix: move the satchel at x 100-202, y 650-777 16 px left on
    frame 1 and 16 px right on frame 3.

  The hands are on the guide.
- **walk2-back: ACCEPT WITH FIXES** (`_head-gnome-g2-walk2-back.png`).
  - The head was clearly redrawn: 1859-2915 px, centroid up to 2.4 px. Fix: paste guide head.
  - The motion is the weakest in the batch (11-20 blocks). The satchel hangs at the same place in all 4 frames
    (bbox x 189-269 / 571-646 / 959-1040 / 1341-1423, y 667-770). Fix: move it 16 px left on frame 1 and 16 px
    right on frame 3.
  - Optional: the forward boots are +10/+11 (frames 1/3: x 137-183 and 968-1015, y 820-866; frames 2/4: x 586-647
    and 1273-1333, y 820-873). Move them up 8 px.

### muscular-r1 (orc warrior-smith)
The design matches BRIEF10:
- sleeveless red hide jerkin with bone toggles and a ragged hem;
- teal belt with a gold plate in front (plain in back);
- white-wrapped forearms;
- loose blue trousers cross-bound with cyan cord at the shins;
- teal boots with white fur trim;
- green fur mantle on the character's right shoulder in every view.

Thick arms and broad shoulders show the muscular body.
- **stand: ACCEPT WITH FIXES.** The head was redrawn: 1086-1350 px changed, with the outline redrawn
  (`_head-muscular-r1-stand.png`). Fix: paste guide head, rows y 280-391 only; the mantle covers the neck. Feet
  dy 0 / 0 / +8. The hands are on the guide (-1/-2). The shoulders are fine. On the side view the boot toe is
  1 art px short of the guide's toe top (`muscular-r1-stand-side-foot.png`), which is acceptable.
- **walk2-side: ACCEPT WITH FIXES.** There is a 1-art-px magenta pocket inside the outline beside a bone toggle on
  frame 1, at x 248-255, y 504-513 (`muscular-r1-walkside-c1-speck.png`). Fix: fill it with the outline colour.
  Feet dy -4..+2. The arms follow the guide: the near arm is at the hip and the far arm forward on frame 1
  (`muscular-r1-walkside-c1-arm.png`). The mantle and the jerkin tails stream back strongly (248-263 blocks). The
  head is fine.
- **walk2-front: ACCEPT WITH FIXES** (`muscular-r1-walkfront-c1.png`).
  - On frames 1/3 the fists are 1.5-2 art px low (+11..+15). Fix: move the fists below the wraps up 16 px. They are
    at x 55-100 and 281-325 (frame 1) and x 825-869 and 1050-1088 (frame 3), y 610-660.
  - The forward boot is 19 px low against the back boot's 9. Fix: move frame 1's left boot at x 94-169,
    y 820-882 and frame 3's right boot at x 979-1056, y 820-882 up 16 px.
  - Delete the 4-px speck at (1430-1432, 721-722).

  The upper arm on the viewer's right sits 1-2 art px inside the guide at the shoulder top, under the baseline
  limit. The jerkin rags swing (75-108 blocks). The head is fine.
- **walk2-back: ACCEPT.** The forward feet are higher than the back feet as in the guide: frame 1 at 839 against
  887, frame 3 the same. Feet dy -4..+8. The hands are -8. The head is fine (522-710 px). The motion is modest
  (18-47 blocks), but the ragged hem tips change side between frames 1 and 3.

### slim-e1 (elf ranger)
The design matches BRIEF10:
- long fitted red coat split into leaf-shaped panels to the knee, front and back;
- high collar;
- green embroidered leaf trim;
- slim blue trousers;
- tall soft teal boots;
- green sash with its ends on the character's left.
- **stand: ACCEPT WITH FIXES (owner decision on shoulders)** (`slim-e1-stand-front.png`).
  - The head was redrawn (1158-1382 px). Fix: paste guide head.
  - The shoulders slope far more than the guide's: median drop 56-80 px, and the upper arms are 13-17 px
    (2 art px) inside. The hands are 1 art px inside. This is the same case as slim-o5 in batch 1. It reads as a
    slim body, and the walks match it. If the pin must hold, fill the green wedge at x 88-151 / 229-295,
    y 416-560 (and x 856-919 / 998-1063 on the back view).

  Hands -5..-9. Feet dy -2 / -2 / +6.
- **walk2-side: ACCEPT.** The head is untouched (33-127 px). Feet dy -1..0. The panels and the sash ends trail
  (101-119 blocks).
- **walk2-front: ACCEPT.** The forward foot is above the back foot (857 against 883; the guide has 863 against
  879). The hands are +10 on frames 1/3 (1 art px, at the limit) and -6 on frames 2/4. The panels part over the
  forward leg (17-69 blocks). The head is fine (594-755 px). The shoulders are as on the stand sheet.
- **walk2-back: ACCEPT WITH FIXES** (`_f-slim-e1-back.png`).
  - The head was redrawn: 1593-2851 px, centroid up to 1.3 px (`_head-slim-e1-walk2-back.png`). Fix: paste guide
    head.
  - On frame 1 the left (forward) boot is 4 art px low: sole y 873 against 839. Fix: move the boot at
    x 128-179, y 780-873 up 32 px, shortening the trouser leg.

  Frames 2-4 feet are 0..+1, and the hands are fine. The panels flare left on frame 1 and right on frame 3.

### curvy-e2 (elf robe)
The design matches BRIEF10:
- layered red robe with long pointed hanging sleeves;
- blue under-gown;
- teal belt with green leaves;
- gold collar clasp;
- hem in points.

It shows the curvy body (bust in front and side, cinched belt, full hips).
- **stand: ACCEPT WITH FIXES (owner decision on shoulders)** (`curvy-e2-stand-front.png`). The robe shoulders slope
  2 art px below the guide's all the way to the elbow: median drop 52-58 px, upper arms -16 px. That is past
  curvy-o6 (40-44), but the walks are drawn the same way. If the pin must hold, fill the green band at
  x 72-151 / 232-311, y 416-575 (and x 840-914 / 1000-1079 on the back). The hands are on the guide, at x 80-107
  against the guide's 80-115. Feet dy 0. The head is untouched.
- **walk2-side: ACCEPT.** Feet dy 0. The arms follow the guide, including the far forward arm on frames 1/3. The
  sleeves and the pointed hem stream back strongly (198-226 blocks).
- **walk2-front: ACCEPT.** The feet match the guide exactly, and the forward foot is higher. On frames 2/4 the
  hands sit 1.5-2 art px high (-12..-18) inside the sleeve mouths (`_h-curvy-e2.png`). This is acceptable;
  optionally move them down 8 px. The sleeves and hem sway (79-97 blocks).
- **walk2-back: ACCEPT WITH FIXES.** On frame 1 the right hand and on frame 3 the left hand are missing. The
  sleeve end is drawn where the guide's (shaded) hand is (`curvy-e2-walkback-c1-hand.png`,
  `curvy-e2-walkback-c3-hand.png`). Fix: paste the guide's hand pixels over the sleeve end at x 262-312,
  y 545-600 (frame 1) and x 838-890, y 555-600 (frame 3). Feet dy -2..0. The other hands are on the guide. The
  hem swings (119-194 blocks).

### tall-t1 (tiefling wanderer)
The design matches BRIEF10:
- long dark-red coat with a high collar and an asymmetric front with gold buckles;
- wrapped green sash;
- fitted blue trousers;
- buckled teal boots;
- a split in the back hem (back view and walks).
- **stand: ACCEPT.** The head is fine (431-612 px, edges). Feet dy +1..+9. The hands are -3..-5. The shoulder drop
  is 20-22 px.
- **walk2-side: ACCEPT.** Feet dy -2..0. The arms follow the guide. The coat tails and the sash ends stream
  (164-206 blocks).
- **walk2-front: ACCEPT WITH FIXES** (`_f-tall-t1-front.png`).
  - On frames 1/3 the back (planted) boot is 2 art px low: y 886 against 871. The forward boot is right (863).
    Fix: move frame 1's right boot at x 198-260, y 830-886 and frame 3's left boot at x 890-949, y 830-886 up
    16 px.
  - The hands are +11/+12 on frames 1/3. Optional: move them up 8 px; they are at x 87-112 / 271-295 and
    855-880 / 1039-1063, y 600-640.

  The coat flaps part (68-130 blocks). The head is fine.
- **walk2-back: ACCEPT.** The forward feet are higher as in the guide. The planted feet are 0/+8. The hands are
  fine. The coat hem flares to alternate sides (75-93 blocks).

## For any retry or fixing pass
- Paste the guide head on every gnome sheet. The gnome outputs consistently re-render the head.
- Use the guide's foot heights on front/back walks: the forward foot in contact frames must be higher than the back
  foot by the guide's amount, 1-4 art px depending on the frame.
- Hanging bags and tools (g2 satchel, g1 wrench) must swing between contact frames.

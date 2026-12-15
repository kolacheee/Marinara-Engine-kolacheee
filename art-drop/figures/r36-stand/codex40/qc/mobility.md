# QC: r40 mobility sheets (out40/)

This is an independent check of the 32 sheets in `out40/`. I measured each one against its `mobility/mob-guide-*.png`
guide, using BRIEF11, BRIEF8 and `../r34-outfits/BRIEF.md`. The outfit sheets were also compared with
`codex36/o2-o4-stand.png` and `codex38o/o7-stand.png`, and I ignored the NOTES verdicts.

The method and baseline are the ones from `bodies-batch1..3.md`. Coordinates are image px on the 1536x1024 canvas,
and 1 art px = 8 px. A positive dy means the sheet is lower than the guide. "Frame n" / "cell n" counts from the left.

## Scripts and images in `qc/`
Scripts:
- `mobcommon.py`: sheet list, placeholder colours, cell split.
- `mob.py`: writes `_mob.txt`. It checks for orange left, prop holes against the guide orange, pixels outside the
  guide, mannequin blocks changed away from the prop, cloth holes, specks and edges.
- `mobor.py`: writes `_mobor.txt`. This is the true placeholder test: it finds pixels whose nearest colour, among
  palette + skin + placeholder, is a placeholder colour.
- `mobfam.py`: writes `_mobfam.txt`. It takes the prop pixels by colour (cyan/gold/blue) and gives their bbox
  against the guide orange, plus the pixels more than 1 art px outside it.
- `mobpeg.py`: peg ground contact.
- `mobspoke.py`: wheel spoke angles.
- `mobpin.py` (writes `_mobpin.json`), `mobprof.py` (writes `_mobprof.txt`) and `mobmotion.py`: feet, hands, head,
  shoulder profile, and cloth motion on the outfit sheets. The REF rows are the baseline: the accepted o2/o3/o4/o7
  stands measured on the standard guide.
- `mobhand.py`: writes `_hand-<sheet>.png`, which shows the hand on the cane in every cell.
- `mobstrip.py`: writes the `_m-<sheet>.png` overview strips (guide / sheet / sheet with the guide outline in green).

Images: the defect crops are `mob-*.png` (guide | sheet | overlay). In the overlays, green marks guide pixels the
sheet leaves bare, and yellow marks sheet pixels outside the guide.

## Checks that every sheet passes
- **No placeholder orange left.** `mobor.py` finds no placeholder-coloured cluster on any sheet. The "orange" hits
  of a simple hue test are all something else, and all of them snap to the right family:
  - gold shading drift (#c08010-#d8a038, hue 36-45) on ferrules, buckles, the arm plates and the chair rims;
  - warm highlights of the red coat (o2, #f06048), the pinafore bib (o7, #f07050) and the brick vest (o4, #d85038).

  The only real remnant is a 1 art px strip of placeholder dark red on arm-walk2-front (see that sheet).
- **Cell edges:** nothing is cut off at a cell edge. seat-o3-push-side frame 1 reaches x 0, but the guide's arm
  does too.
- **Specks:** each cell is one component.
- **Grid and palette:** raw output, 0.35-0.66 non-flat blocks, the same as earlier batches. One snapping hazard:
  the chair tyres are purple-greys (#382838-#483848), which sit between the outline colour and skin #673333.
  Snap them to the outline/dark family by hand, not to the nearest colour.
- **Design consistency:** each prop has the same design in all its views and frames, and so does each outfit:
  - cane: cyan shaft and crook, gold band, gold ferrule;
  - peg: cyan cuff with 2 straps and square gold buckles, turned shaft, gold cap;
  - arm: cyan elbow cuff with a stud, riveted gold plates, wrist ring, jointed fingers;
  - chair: cyan frame, blue sling, gold rims, dark tyres;
  - each outfit matches its reference sheet, with every piece present in every view.

  The exception is the chair wheel, whose spoke count differs between chair-stand and chair-push-side.
- **Heads:** untouched on every sheet, except the two seat sheets listed below. The 11-12k "changed" px on the seated
  side cells are torso rows that the head detector mis-assigned. The head itself is unchanged
  (`mob-seat-o4-push-side-c2-head.png`).
- **Prop-only mannequins:** 0-14 blocks change away from the prop on the cane and peg sheets. These are edge and
  tone noise. The exceptions are listed per sheet.

## Recommended global step (prop-only sheets)
Re-paste the guide's mannequin pixels everywhere outside the guide orange dilated by 1 art px. This restores the
mannequin exactly. It also removes the small tone changes and the cuff and knob overhangs listed below, so it is
the cheapest way to clear most items.

For the outfit cane sheets, re-paste the guide's exact orange cane, but not where skin now covers it (the hand on
the handle).

## Verdicts

| sheet | verdict |
|---|---|
| cane-stand | ACCEPT |
| cane-walk2-side | ACCEPT |
| cane-walk2-front | ACCEPT WITH FIXES |
| cane-walk2-back | ACCEPT WITH FIXES |
| peg-stand | ACCEPT WITH FIXES |
| peg-walk2-side | ACCEPT WITH FIXES |
| peg-walk2-front | ACCEPT WITH FIXES |
| peg-walk2-back | ACCEPT |
| arm-stand | ACCEPT WITH FIXES |
| arm-walk2-side | ACCEPT WITH FIXES |
| arm-walk2-front | ACCEPT WITH FIXES |
| arm-walk2-back | ACCEPT WITH FIXES |
| chair-stand | **REDO** (side view; front/back usable) |
| chair-push-side | **REDO** |
| chair-push-front | ACCEPT WITH FIXES |
| chair-push-back | ACCEPT |
| cane-o2-stand | ACCEPT |
| cane-o2-walk2-side | ACCEPT |
| cane-o2-walk2-front | ACCEPT WITH FIXES |
| cane-o2-walk2-back | ACCEPT WITH FIXES |
| cane-o7-stand | ACCEPT WITH FIXES (owner decision on shoulders) |
| cane-o7-walk2-side | ACCEPT |
| cane-o7-walk2-front | ACCEPT WITH FIXES |
| cane-o7-walk2-back | ACCEPT |
| seat-o3-stand | ACCEPT |
| seat-o3-push-side | ACCEPT WITH FIXES |
| seat-o3-push-front | ACCEPT |
| seat-o3-push-back | ACCEPT WITH FIXES |
| seat-o4-stand | ACCEPT WITH FIXES |
| seat-o4-push-side | ACCEPT WITH FIXES |
| seat-o4-push-front | ACCEPT |
| seat-o4-push-back | ACCEPT |

Totals: 13 ACCEPT, 17 ACCEPT WITH FIXES, 2 REDO.

## Per sheet

### Cane (prop only)
In front and back views, the guide hides the crook behind the hand. The sheets draw a small crook knob next to the
hand instead. It reads well and is the same in every frame, but it sits 2 art px outside the guide silhouette.
Keep it or trim it; the global re-paste trims it.

- **cane-stand: ACCEPT.**
  - The prop covers the orange in all 4 views, and the hand closes over the handle.
  - The back-view ferrule is 1 art px longer and 3 art px wide (x 1064-1103, y 848-870), which is within tolerance
    (`mob-cane-stand-back-tip.png`).
  - The back knob is at x 1056-1063, y 616-631.
- **cane-walk2-side: ACCEPT.** The prop covers the orange, and the ferrule sits on the guide tip
  (`mob-cane-walk2-side-c4-tip.png`). Frame 3 has two cosmetic changes (`mob-cane-walk2-side-c3.png`):
  - The crook is a cyan bar painted over the near arm (body blocks at x 960-975, y 504-591).
  - The shaft is 1 art px wider, and the tip is 10 px lower (y 881 against 871).

  The global re-paste clears the arm part.
- **cane-walk2-front: ACCEPT WITH FIXES.**
  - Frame 3's tip is drawn 2 art px too long (y 869 against the guide's 855, where the cane is lifted). Fix: move
    the ferrule block x 816-856, y 840-871 up 16 px and clear y 856-871 to magenta.
  - The knobs are at x 89-104 / 474-488 / 857-872 / 1242-1256, y 608-631 (`_hand-cane-walk2-front.png`).
- **cane-walk2-back: ACCEPT WITH FIXES.**
  - Frame 3's tip is 12 px low (y 859 against 847). Fix: move x 1060-1108, y 832-862 up 8 px.
  - The knobs are at x 272-294 / 656-679 / 1041-1063 / 1425-1447, y 592-631 (`_hand-cane-walk2-back.png`).

### Peg leg (prop only)
The peg is 2-3 art px wide with magenta beside it, as BRIEF11 intends. The cuff is at most 1 art px wider than the
leg. Ground contact (`mobpeg.py`) is within 1 art px on every planted frame, except where noted.

- **peg-stand: ACCEPT WITH FIXES** (`mob-peg-stand-side-foot.png`). In the side view, the orange lower leg hid the
  far lower leg. The sheet replaced it with magenta, so the figure stands on the peg alone and the far foot is gone.
  The guide's skin toe at x 608-639, y 824-839 was also erased: a mannequin change outside the prop.

  Fix: paste `mobility/mob-guide-arm-stand.png` (the same mannequin, with bare legs) at x 544-647, y 720-887 into
  the side cell, only where the sheet is magenta, so the peg stays in front. Then shade the pasted leg one step
  darker (#dfab7d to #a16353, #ecc69f to #dfab7d), so it reads as the far leg.

  The front and back views are fine (`mob-peg-stand-front.png`).
- **peg-walk2-side: ACCEPT WITH FIXES** (`mob-peg-walk2-side-c1.png`).
  - Frame 1: the trailing peg's cap ends at y 863, but the guide toe is on the ground at 887, so the peg floats
    3 art px above the ground. Fix: lengthen the shaft along its axis by 2 art px:
    1. Move the cap block (x 56-100, y 836-870) down 16 px and left 8 px.
    2. Fill the gap with shaft tones #168a96/#30bcc8 and outline.
  - Frames 2-4 are fine (frame 4 support -8).
- **peg-walk2-front: ACCEPT WITH FIXES** (`mob-peg-walk2-front-c1.png`).
  - Frame 1: the forward (lifted) peg is drawn 2 art px too long. The cap is at y 878, level with the planted foot
    (879), where the guide tip is at 863. Fix: delete the shaft rows y 830-845 at x 119-167 and move everything below
    up 16 px.
  - The other frames are within 1 art px.
- **peg-walk2-back: ACCEPT.** The planted frames 1 and 4 are at -8 and 0. On the lifted frames 2 and 3, the peg ends
  2 art px above the guide's toe. That is right, because a peg has no foot.

### Metal arm (prop only)
The design is consistent. The orange is fully covered: no orange is left anywhere, and the only placeholder colour
left is the dark-red strip on arm-walk2-front. Two habits break "same size as the orange, no larger":
1. **The cuff sits on the upper arm**, 1.5-4 art px above the orange (stand side: 35 px). It reads as an elbow
   strap. Treat it as an owner decision; the global re-paste trims it.
2. **The metal hand overshoots the orange bottom by 2-3 art px** on the sheets below, so the prosthetic arm is
   longer than the real one. The fix is always: move the hand block up by the stated px, then restore the guide
   pixels in the rows it leaves.

- **arm-stand: ACCEPT WITH FIXES** (`mob-arm-stand-front.png`, `mob-arm-stand-side.png`). Hand overshoot is +12 /
  +16 / +12. Move these hand blocks up:

  | view | x | y | move up |
  |---|---|---|---|
  | front | 72-135 | 616-668 | 8 px |
  | side | 548-628 | 628-680 | 16 px |
  | back | 1018-1080 | 616-668 | 8 px |
- **arm-walk2-side: ACCEPT WITH FIXES** (`mob-arm-walk2-side-c3.png`, `mob-arm-walk2-side-c4.png`).
  - Frame 3: the metal ends in a stub at y 640, 2 art px short. The orange hand area (x 896-920, y 640-656) was
    painted as skin, so a flesh blob hangs under the metal. Fix: extend the gold stub down to y 655 over that area,
    in the yellow family with outline.
  - Frame 4: there is a dark-magenta 1 art px column between the forearm and the back (x 1384-1391, y 552-590).
    Paint it #24161f.
  - Frames 1/2/4 are within 1 art px.
- **arm-walk2-front: ACCEPT WITH FIXES** (`mob-arm-walk2-front-c1.png`).
  - Frame 1: the hand is +19. Move x 75-136, y 612-662 up 16 px.
  - Frame 3: the hand is +22. Move x 843-899, y 612-666 up 16 px.
  - Placeholder dark-red remnants (#a6231a), a 1x3 art px strip between the forearm and the torso: frame 1 at
    x 111-119, y 591-615, and frame 3 at x 880-887, y 596-617. Paint them #24161f.
- **arm-walk2-back: ACCEPT WITH FIXES.**
  - Frame 2: the hand is +15. Move x 637-690, y 612-670 up 16 px.
  - Frame 4: the hand is +13. Move x 1405-1458, y 612-668 up 16 px.
  - Frames 1 and 3 are fine: frame 1 is the arm swung forward, and only the cuff and a short hand show, as in the
    guide.

### Wheelchair (prop only)
- **chair-stand: REDO** (side view; front and back are usable) (`mob-chair-stand-side.png`).
  - Side view:
    - The big wheel is smaller and sits higher and further left than the guide's wheel. Its tyre ends at y 875,
      12 px above the guide ground (887).
    - The mannequin's hip and thigh were reshaped: 44 blocks changed, and 516 px of body lost at x 496-518,
      y 465-495.
    - The wheel has about 12 spokes, against 8 on the push sheet.
  - Front view: a footplate bar spans the gap between the feet (x 164-219, y 829-859, 1520 px outside the guide).
    The guide has two separate plates.
  - Back view: fine.
- **chair-push-side: REDO** (`mob-chair-push-side-c1.png`, `mob-chair-push-side-c2.png`,
  `mob-chair-push-side-c1-sling.png`). The chair does not match the guide, so seat-o3/o4 bodies composited on it will
  not line up:
  - In every frame:
    - The wheel and frame are 1.5-3 art px off. 4366-4759 px of guide silhouette are uncovered (not only between
      the spokes), and 1091-1506 px are outside.
    - Tyres and casters end at y 873, 14 px above the guide ground.
    - The wheel top and the seat are painted over the guide's thighs (x 534-592, y 641-678 in frame 2, and the
      matching spot in every other frame).
  - The mannequin was redrawn:
    - frame 1: arm lost, 1886 px at x 12-72, y 528-601;
    - frame 4: 509 px lost at x 1264-1295, y 473-503;
    - 43-104 changed blocks per frame.
  - Frame 1 has a stray gold curl where the hand should grip the rim (x 52-95, y 633-668).
  - Magenta-purple holes in the sling: x 111-129, y 568-591 (frame 1) and x 1260-1279, y 573-591 (frame 4).
  - The spokes alternate between two angles (frames 1 = 3, and 2 = 4, about 10 deg apart), so the wheel wobbles
    instead of rolling. With 8 spokes, a 1/8 turn looks like no motion at all, so ask for steps of about 11 deg
    (1/32 turn) per frame.
- **chair-push-front: ACCEPT WITH FIXES** (`mob-chair-push-front-c1.png`).
  - The footplate bar joins the two plates across the gap between the feet. Fix: clear x 169-214 / 553-598 /
    937-982 / 1321-1366, y 836-854 to magenta (782 px each), keeping the plate ends under the feet.
  - Frames 1/4 also lighten the right upper arm's shading (x 296-335, y 504-535; x 1488-1503, y 536-559). The
    global re-paste fixes it (`mob-chair-push-front-c1-hand.png`).
- **chair-push-back: ACCEPT.** The prop covers the orange and nothing is outside the guide. Hands are on the rims,
  and only shading noise along the arms changed.

### Cane outfits (o2 frock coat, o7 pinafore)
The orange cane is kept on 95-100% of its pixels. Every change is the hand closing over the handle, which BRIEF11
asks for, except one break on cane-o7-walk2-front. No cloth covers the cane, and the right hand holds the handle
in every cell (`_hand-cane-o2-*.png`, `_hand-cane-o7-*.png`). Motion: 31-98 blocks on side and front, the same as
the earlier walks.

- **cane-o2-stand: ACCEPT.**
  - The design is the o2 reference: lapels, cravat, buttoned blue waistcoat, gold buckle, white cuffs, green hem,
    cyan boots, two back buttons.
  - Feet 0/-1/+8.
  - Shoulder drop: front 41/36, back 35/50, against the reference's 24/40. That is about 1 art px past baseline on
    the back right only (`mob-cane-o2-stand-front.png`, `mob-cane-o2-stand-shoulders.png`).
- **cane-o2-walk2-side: ACCEPT.** Feet -8..+4. The coat tails swing (75-85 blocks).
- **cane-o2-walk2-front: ACCEPT WITH FIXES** (`mob-cane-o2-walk2-front-c1-feet.png`).
  - Frame 1: the forward left boot is drawn planted (sole y 882), where the guide lifts it to 863. Fix: move the
    boot x 112-176, y 776-884 up 16 px and clear the bottom rows.
  - Frame 3's right boot is +11 (optional: up 8 px).
- **cane-o2-walk2-back: ACCEPT WITH FIXES** (`mob-cane-o2-walk2-back-c3-hand.png`).
  - Frame 3: the far hand (viewer's left) is almost hidden by the cuff, with only 2 rows of hand left. Fix:
    1. Move the cuff x 846-900, y 544-584 up 8 px.
    2. Paste the guide's hand (skin pixels only) at x 852-890, y 568-600.
  - The hem barely moves between frames 2-3-4 (15-16 blocks). Acceptable for a long coat; note it only.
- **cane-o7-stand: ACCEPT WITH FIXES (owner decision on shoulders)** (`mob-cane-o7-stand-shoulders.png`).
  - The design matches o7: green shawl with a gold button, frilled white collar, rolled sleeves, red pinafore with
    a pocket, teal boots.
  - The shawl sits low. Shoulder drop is front 50/35 and back 35/52, against the reference's 21/36. The upper arms
    are 1-2 art px inside.
  - If you want the pin kept, fill the green wedge with shawl, or accept it as you did for slim-o5.
  - Feet 0/+8.
- **cane-o7-walk2-side: ACCEPT.** The skirt sways (65-98 blocks).
- **cane-o7-walk2-front: ACCEPT WITH FIXES.**
  - Frame 1: the forward left boot is drawn planted, +22 (`mob-cane-o7-walk2-front-c1-feet.png`). Fix: move
    x 104-168, y 816-886 up 16 px.
  - Frame 1: the cane's right outline breaks, and its 1 px jog moved up 3 art px (x 80-87, y 716-740;
    `mob-cane-o7-walk2-front-c1-cane.png`). Fix: re-paste the guide cane.
- **cane-o7-walk2-back: ACCEPT.** Frames 2-4 add a 1-2 art px dark-red crook nub left of the hand, at about
  x 668-680 / 1052-1064 / 1435-1447, y 614-630 (`_hand-cane-o7-walk2-back.png`). It is cosmetic; clear it if the
  cane is later swapped for the prop.

Small placeholder-coloured paint outside the guide cane, which the re-paste does not remove (clear it to
magenta or to the hand):
- cane-o2-stand front: 1 art px of orange beside the hand at x 56-63, y 600-639.
- cane-o7-stand back: the tip is extended at x 1079-1093, y 848-859.

### Seated outfits (o3 market dress, o4 vest)
Both designs match their references:
- o3: green knotted shawl, red bodice laced in gold, white puffed sleeves, white apron, blue skirt, cyan pouch on
  a strap, white back bow.
- o4: red brick vest, green neckerchief, rolled white sleeves, cyan wrist guards, gold belt buckle, rope coil on
  the right hip, blue trousers, cyan boots.

The skirt and apron fold over the knees, and in front view the hem ends just above the ankles, not below the shins
(`mob-seat-o3-stand-front-hem.png`). Feet are within -10..+12. Seated cloth motion is small (1-158 blocks), which
fits pushing while seated.

- **seat-o3-stand: ACCEPT.**
- **seat-o3-push-side: ACCEPT WITH FIXES** (`mob-seat-o3-push-side-c1-arm.png`,
  `mob-seat-o3-push-side-c4-arm.png`). In frames 1 and 4, the guide shows both arms reaching back. The sheet drops
  the far (darker) forearm and hand:
  - frame 1: 1573 px at x 0-63, y 547-607;
  - frame 4: 1479 px at x 1152-1206, y 531-583.

  Fix: paste the guide pixels there (bare skin) wherever the sheet is magenta.
- **seat-o3-push-front: ACCEPT.**
- **seat-o3-push-back: ACCEPT WITH FIXES.** The head outline is re-rendered and about 1 px low, with the ears
  changed (968-1010 px per cell, `mob-seat-o3-pushback-c1-head.png`). Fix: paste the guide head rows y 352-463 in
  each cell.
- **seat-o4-stand: ACCEPT WITH FIXES.**
  - Back view: the head was redrawn (897 px). Paste the guide head at x 880-1039, y 352-463.
  - The back-view boots are +12 (optional: move x 870-1050, y 840-895 up 8 px).
  - The shoulder drop of 15/21 is fine.
- **seat-o4-push-side: ACCEPT WITH FIXES** (`mob-seat-o4-push-side-c4-arm.png`).
  - Frame 4: one arm is drawn instead of the guide's two overlapping arms. 1566 px are bare at x 1178-1271,
    y 549-639, and 545 px at x 1152-1200, y 512-575. Fix: paste the guide pixels where the sheet is magenta, then
    carry the cyan wrist guard across the pasted wrist.
  - Frame 1: 296 px at x 64-87, y 501-519. Same fix.
- **seat-o4-push-front: ACCEPT.**
- **seat-o4-push-back: ACCEPT.**

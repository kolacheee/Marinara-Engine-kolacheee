# QC17 results: body-type (bt) lines

Before: the a59e4e1 build. After: this commit. Every changed cell (53) was checked before and after, enlarged.
The mobility sheet renders unchanged.

Redraws were done by Codex image edit, one per sheet. Only the faulty frames or views were spliced into the sheet.
The prompts are in `codex39b/qc17/`.

| # | Item | Fix | Result |
|---|------|-----|--------|
| 1 | curvy-e2 side: neck clasp missing | loader: the sheet draws the clasp, but its dark gold was read as skin (`CLASP`) | fixed |
| 2 | curvy-e2 c4/c6 buckle sliver behind arm | - | open (low) |
| 3 | curvy-o3/heavy-o3 far puff sleeve over the bodice | redraw: curvy-o3 walk (all frames), heavy-o3 walk frame 3 | fixed on curvy-o3; heavy-o3 frame 3 sleeve is smaller but still at the bodice edge |
| 4 | blue cuff band pops | redraw: curvy-o3 and heavy-o3 stand side and walk frames | fixed |
| 5 | curvy-o3 c4 stray white pixel | curvy-o3 stand side redraw | fixed |
| 6 | dwarf-d1 neck wide | - | open (face-layer neck, needs its own pass) |
| 7 | dwarf-d1 buckle past the torso | redraw: stand side, walk frames 2 and 4 | buckle moved inside |
| 8-9 | dwarf-d2 grommets outside the bodice / lone grommet | redraw of walk frames 2 and 4. Only the grommets were taken: the redraw's pink sleeves read as skin | grommets on the bodice in c4/c6; c3 keeps its single grommet, partly behind the swinging arm |
| 10 | gnome-g1 c3 arm blob | redraw of walk frame 1: angled arm with a fist | fixed |
| 11 | gnome-g1 hands cut off at the vest hem | redraw: stand side and walk frames 2-4 (chained edit) | fixed |
| 12 | gnome-g1 c5 wrench missing | walk redraw | fixed. The new sheets pushed the walk metal share over the hue-drift threshold, which turned the wrench and sock stripes vest red, so gnome-g1 metal is now exempt (`HARMONISE_KEEP`) |
| 13 | gnome-g1 c3/c5 grey flecks at the far shoulder | - | open (low) |
| 14 | gnome-g2 c1 orange fleck | - | open (low) |
| 15 | heavy-o9 rag jump | redraw of walk frames 1 and 3: the rag hangs | fixed |
| 16 | muscular-o4 sleeve bleed | loader: cloth patches ringed by the white sleeve become sleeve (`SLEEVE_BLEED`) | fixed |
| 16 | muscular-o8 bleed (c3-c5) | - | open: the class map looks clean, so this needs a closer look |
| 17-18 | muscular-o4 c8 white line, c6 fleck | - | open (low) |
| 19 | muscular-o8 neckerchief spur | - | open (low) |
| 20-21 | muscular-r1 c3 nub, c5 dark buckle | redraw of walk frames 1 and 3 | fixed; the c5 buckle is gold, matching c4/c6 |
| 22 | short-o4 side bandana clipped | stand side redraw (two runs: the first turned it gold) | bandana knotted at the neck |
| 23 | short-o4 c9 sleeve seams | walk frame 4 redraw, plus the loader: a strip of white shirt between the sleeve outline and the vest becomes vest (`BOX_RECLASS`) | the vertical seam is gone; a short diagonal crease line remains |
| 24 | short-o7 c8 bare near shin | redraw of walk frame 3: grey sock | fixed |
| 25 | short-o7 c6 white fleck | - | open (low) |
| 26 | slim-e1 front shoulder slab (high) | stand redraw: rounded shoulders with outline. Only the rows above the sash were taken: the redraw's brighter boots made every walk frame's boots speckled through tone matching | fixed. `TONE_CAP` is kept |
| 27 | tall-o2 c3 white shoulder flecks | loader: tiny white specks take the darkest colour beside them (`WHITE_SPECK`) | fixed |
| 28 | tall-o2 c6 grey cuff blob | redraw of walk frame 1 | fixed |
| 29 | tall-o6 c5 orange fleck | - | open (low) |
| 30 | tall-t1 floating speck | `longer_legs` drops cut-off scraps | speck fixed; the 1-px hem column remains |

## Renders

These are in `~/Downloads/figure-samples/r39-bodies/qc/qc17/` (not in the repo):

- `bt-before-a59e4e1.png`, `bt-after.png`;
- `cells/` (every changed cell, before and after);
- `z*.png` (enlarged crops).

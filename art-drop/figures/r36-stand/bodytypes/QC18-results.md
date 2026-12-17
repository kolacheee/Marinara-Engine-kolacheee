# QC18: leftovers from QC17

Every changed cell was compared before (288e8bd) and after, enlarged. The mobility sheet is unchanged.

| item | what was wrong | fix | result |
|---|---|---|---|
| dwarf-d1 neck (side) | the throat ran straight down from the chin, so the neck looked as wide as the jaw | loader `_throat` (`THROAT_BACK`): in profile views the neck front is set 3 art px behind the chin, outlined, with the chin underside outlined | fixed in stand side and all 4 walk frames |
| dwarf-d1 neck (front) | measured: the neck is already narrower than the jaw | none | left as drawn |
| muscular-o8 neckerchief spur | a 4x4 gold-and-outline spur below the knot | `CLEAR_BOX` | removed |
| muscular-o8 sleeves | speckled tones in the shirt | `TONE_SMOOTH`: each shirt pixel takes the commonest tone around it | evenly shaded; no colour bleed was found in the class map |
| curvy-o3 walk frame 1 pouch | the hip pouch was skirt blue | Codex redraw of the frame, pouch only spliced in (prompt in `codex39b/qc18/`); the loader then makes it leather, since the tan read as skin | tan leather like frames 2-4 |
| heavy-o3 walk frame 3 | a blue pixel of the far sleeve cuff peeked past the bodice edge | `BOX_RECLASS` to outline | gone |
| short-o4 walk frame 4 | a diagonal crease band across the sleeve | `BOX_RECLASS` flattens the band to one tone | gone |
| #2 curvy-e2 walk 1 and 3 | gold, blue and leather flecks between the braid and the arm, plus a blue fleck in the pouch buckle | `BOX_RECLASS` | gone |
| #13 gnome-g1 walk 2 | grey bits of the far sleeve left of the vest | `BOX_RECLASS` to vest | gone |
| #14 gnome-g2 stand side | orange fleck by the braid band | could not find a fleck that is not part of the drawing (the band and the vest collar meet there) | open |
| #17 muscular-o4 walk 3 | a white line between the vest and the far arm | `BOX_RECLASS` to vest | gone |
| #18 muscular-o4 walk 1 | white fleck at the top of the shoulder; the QC17 sleeve-bleed fix had also turned the vest strip at the sleeve edge white | `BOX_RECLASS`; `SLEEVE_BLEED` now leaves strips fenced off by outline alone | gone; the strip is vest again |
| #25 short-o7 walk 1 | white fleck at the back of the skirt | `BOX_RECLASS` to vest | gone |
| #29 tall-o6 stand back | the gold collar peeked out round the braid as an orange cross | `BOX_RECLASS` to vest | gone |
| tall-t1 hem column | a 1-px column hanging below the coat hem in walk 1 | `BOX_RECLASS` + `CLEAR_BOX` | gone |

Side effect: replacing the blue pouch shifts the curvy-o3 walk sheet's tone matching slightly, so a few single skirt pixels on fold edges change shade in all 4 frames. The folds read the same.

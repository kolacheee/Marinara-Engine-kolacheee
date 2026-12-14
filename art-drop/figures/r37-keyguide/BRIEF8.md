# r37 round 8: landmark guide (faces, hair and beards drawn to the same marks)

Why: faces were drawn with their brows anywhere from 2 to 5 art pixels above the eyes, and hair was drawn on a
featureless dummy, so a hairline that clears the brows on one face cuts through them on another. The new guide
`head-guide-key4.png` is `head-guide-key3.png` with DARK OLIVE marks painted on the yellow head:
- BROW BARS: front x 248-277 and 298-327, side x 798-827, rows y 532-541 (one block tall, three wide).
- EYE SQUARES: front x 248-277 and 298-327, side x 798-827, rows y 552-581 (three by three blocks).
- MOUTH BAR: front x 268-307, side x 828-847, rows y 602-611.
The marks are the same dark olive as the neck stub (#967800). Everything else is as in key guide 3.

All earlier rules still hold: faces follow `BRIEF6-faces.md` + the face rules of `BRIEF7.md`, hair follows
`BRIEF6-hair.md` (read them in full), but EDIT `head-guide-key4.png` instead of `head-guide-key3.png`.

## Faces: draw the features ON the marks
- Brows sit exactly on the brow bars (same rows, same columns; at most one block thick). A raised brow may lift
  ONE block above its bar, nothing more. No brow outside these rows.
- Eyes fill the eye squares. The TOP row of each square is the upper lid / lash line (dark #24161f). Below it the
  IRIS fills the whole square width: 3 blocks wide, 2 blocks tall, pure green #20c040, with one dark pupil block in
  the middle of the iris's top row and one white glint block (#ffffff) in the iris's top-left corner, identical in
  both eyes. Eye white (#ffffff) only as ONE block column on the OUTER side of each iris (front view) / on the
  side toward the nose in the side view. No white between iris and the nose bridge in the front view.
- The mouth sits on the mouth bar's rows, centred on it; it may be narrower than the bar, at most one block wider
  on each side. An open mouth may reach one block below the bar.
- Paint over every mark: no olive may remain on the face. The neck stub is painted as before.
- Front view symmetric about x = 288 (the marks are). Keep each face within the yellow shape + at most one block.
- Age and character come from the face shape, brows, lids, lines and mouth, NOT from blocky dark cheek shadows:
  no hollow-cheek blocks, no dark cheek patches; cheek modelling uses the shadow tone #a16353 only, in small calm
  shapes.

Redraw these eight people on key guide 4 (same people as before, so the game keeps them; descriptions from the
earlier briefs, repeated here): fa, fb, fc, fe, kb (descriptions in BRIEF6-faces.md), fg, fh, kc (BRIEF7.md).
For fh: age shows in sparse brows, deep-set lids, forehead lines and lines beside the mouth, NOT in cheek hollows.
Save as `out/<id>.png` in this round's folder.

## Hair: stop above the brow bars
- The brow bars and eye squares stay visible and untouched in hair sheets (they are part of the dummy).
- Unless the design says the fringe covers the brows, the hair's lower edge over the forehead stays at least ONE
  block above the top of the brow bars (nothing of the hair at or below y = 521 between x 238 and 337 in the front
  view, or right of x = 788 at those rows in the side view). Temples and sideburns may come lower at the sides of
  the face, outside the eye columns.
- A fringe that covers the brows covers them COMPLETELY and stops on the eye squares' top row, never lower.
- Front view symmetric about x = 288 unless the design is asymmetric on purpose (side parting, swept fringe).
- Hair lies ON the head: in the side view the hair's front edge touches the forehead along its whole length (no
  magenta, no gap, no band or fringe standing off the skull).

Redraw on key guide 4:
- hj "halo" (new drawing): a huge round mass of tight spiral curls, far wider and taller than the head, pushed back
  from the forehead by a broad cloth band (blue). The band runs straight across the forehead, level and centred on
  x = 288 in the front view, and in the side view it lies flat on the skull from the forehead over the crown (it
  does not stick up). The curls touch the head all the way round. Ears covered. Forehead clear above the brows.
- hk "wings" (new drawing): two short stiff PLAITS standing out sideways at ear height, each ending in a small bow
  (blue). Draw each plait as 3 or 4 fat overlapping lobes that alternate left/right (a herringbone of lobes, each
  lobe a curved highlight on one side and shadow on the other), clearly hair, never a chain of links or a
  checkerboard. Soft wispy fringe that stays above the brow bars. Ears covered.
- hl "cap" (new drawing): a rounded bowl cut covering the skull to mid-ear, made of visible locks: the lower edge
  of the fringe and the sides is ragged (small pointed lock tips of different lengths), with highlight strands
  running from the crown down, a small tuft on the crown. Not a smooth shell, not a helmet. Fringe above the brow
  bars.

## Beards (new layer)
Beards are their own layer, laid over any man's face (under the hair). Draw ONLY the beard on key guide 4, like
the hair sheets: the dummy and its marks stay untouched, no face, no head hair. Colours as hair (four greys
#3a3a40 #6e6e78 #a4a4ae #d8d8e0, outline #24161f).
- A beard never covers the eye squares or the brow bars, and it leaves the mouth bar visible: the moustache sits
  directly ABOVE the mouth bar (rows 582-601 at most), the chin beard starts directly BELOW it (from row 612).
  A design "covering the mouth" is not allowed.
- Beards follow the jaw: they grow from the cheeks below the eye squares (sideburn line at the ears) down over the
  jaw and chin. Below the jaw line (y 642) a beard hangs down IN FRONT of the neck as one unbroken shape with
  outlined tips; it may go down to y 760 at most. In the side view it follows the profile of the jaw and chin.
  In the back view only what sticks out past the head's outline shows (usually nothing but sideburn tips).
- Designs:
  - ba "short full": close, even beard over cheeks, jaw and chin with a matching moustache, about one block thick
    beyond the jaw line.
  - bb "long": full beard falling well below the chin to a rounded point near y 740, with a full moustache.
  - bc "goatee": moustache joined to a small pointed chin beard, cheeks clear.
  - bd "moustache": a thick moustache only, ends turned down past the corners of the mouth bar.
  - be "chinstrap": a narrow band of beard along the jaw from ear to ear, no moustache.
  - bf "forked": medium beard split into two points below the chin, with a moustache.

## Order and checks
Batch A: fa, fe, hj, ba (check the marks are respected before going on). Batch B: fb, fc, fg, fh, kb, kc. Batch C:
hk, hl, bb, bc, bd, be, bf. Up to three image runs in parallel. Before accepting each sheet measure it (pixel
coordinates) against the rules above: brows on the bars, iris 3 wide x 2 tall green in both eyes, glint/pupil
identical, mouth on the bar, chin on the jaw line, no olive left (faces) / marks untouched (hair, beards), hair
lower edge above y 521 over the eye columns, side-view hair touching the forehead. Retry (max 4 attempts) on any
failure; keep rejected attempts in `out/rejected/`, write `out/NOTES-<id>.md` with honest weaknesses.

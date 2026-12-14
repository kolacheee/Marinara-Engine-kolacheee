# r34 walk, second pass: cloth that moves

The first walk sheets (`codex/<id>-walk-*.png`) keep the outfit consistent, but the cloth is frozen: coat tails,
cape, sash ends and cuffs sit in the same place in all four frames, so the walk looks like a stiff doll sliding.
Redraw the three walk sheets per outfit with real secondary motion. Everything in BRIEF.md still applies
(guide poses pinned, bald head and neck untouched, colour families, 8x8 block pixel art, magenta background,
no noise or speckle: flat clean clusters).

Attach for each edit: the walk guide (edit target), your finished `<id>-idle.png` (design reference) and
`style-ref-r26.png` (style only).

Frames on each sheet are: 1 contact (one leg forward), 2 passing, 3 contact (other leg forward), 4 passing.

## Motion to draw (differences between frames must be at least 2 to 3 art pixels, clearly visible)
Side view (walking to the right):
- Frames 1 and 3 (contact, widest stride): loose cloth trails BEHIND the body. Coat tails / jacket hem flare
  back and lift, the cape streams back off the shoulders, sash ends swing back.
- Frames 2 and 4 (passing, body at its highest): cloth settles and hangs down, then overshoots slightly forward.
- Coat front panels open around the forward thigh and close on the passing frames.
Front and back views:
- Hem, coat tails and cape sway sideways toward the trailing leg: left on frame 1, centred on 2, right on 3,
  centred on 4. Sash ends and pouch swing the same way, one frame late.
- The hem lifts over the forward knee and drops over the back leg.
- The far (back) leg and far arm are clearly darker (one full tone down) so the legs read apart.
- A lifted foot stays attached to its leg: draw the shin and foreshortened boot, never a floating foot.

Keep the silhouette of the body, the feet positions and the hands pinned to the guide; only the loose cloth moves.
o2 only: the coat was a little speckled; use larger flat clusters, no single stray pixels.

Save as `out/<id>-walk2-side.png`, `-walk2-front.png`, `-walk2-back.png` for o1 and o2 (six sheets). Compare the
four frames of each sheet against each other before accepting: if the cloth does not visibly change, redo it.
Keep rejected attempts in `out/rejected/`. Write `out/NOTES-walk2.md` with honest weaknesses.

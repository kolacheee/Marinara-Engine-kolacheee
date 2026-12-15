# BRIEF12: tall and short bodies get their height from the legs (owner pin 12-15 10:15 UTC)

Owner: "Necks for tall models are still very weird. The neck size shouldn't change between heights, increase leg length instead."

guide_body.py now scales tall (1.07) and short (0.90) in the LEGS only: torso, neck, shoulders and arms keep the
standard length and ride up/down on longer/shorter legs (dwarf and gnome unchanged). New guides are in
bodytypes/body-guide-{tall,short}-{stand,walk-side,walk-front,walk-back}.png, their head pivots in
bodytypes/body-guide-meta-legs.json (tall pivot y 59, short 65; standard 62).

Redraw, same designs and rules as BRIEF10 / codex39b (edit the new guide, colour families, idle first then walk2 with
the stand sheet attached as design reference):
- tall-o2, tall-o6, tall-t1, short-o4, short-o7: stand, walk2-side, walk2-front, walk2-back
Deliver to codex39b/ under the same names (old ones move to codex39b/rejected/). After that the cloud copies
body-guide-meta-legs.json's tall/short entries into out/body-guide-meta.json and the new guides into out/.
Check: the bare neck between jaw and collar is as long as on the standard body (o2 vs tall-o2 side by side).

# BRIEF13: wheelchair poses redrawn on a fixed seated guide (owner pins 12-15 10:50 UTC)

Owner: "Neck+shoulder+arms area still looks weird for wheelchair sprites" and "some chin artifacting as well".

Cause was the GUIDE, not the drawing: the seated mannequin's hands were placed ~13 cm behind the push rims (a bug in
mobility.py), so the arms folded back and up and hunched the shoulders to the chin; the drawings followed it and lost
the neck. Fixed guides (same canvas, cells and pixel scale) are in `mobility/seat2/`:
- at rest (`seat-stand`, `chair-stand`) the hands lie on the thighs, elbows under the shoulders, neck as long as on
  the standing body;
- push frames grip the rims lower and further forward; the wheels are a little smaller (radius .21 instead of .235),
  closer to the hips and 2 cm further forward.

Redraw (same designs, same colour families and rules as BRIEF11 steps 2 and 6; edit the NEW guide, not the old sheet):
1. Chair prop only: `seat2/mob-guide-chair-stand.png`, `-chair-push-side.png`, `-chair-push-front.png`,
   `-chair-push-back.png` -> `codex40/chair-stand.png`, `codex40/chair-push-side.png`, ... (attach the old
   `codex40/chair-stand.png` as DESIGN reference only). Spokes turn ~1/8 per push frame; hands grip the rims where
   the mannequin's hands are.
2. Seated outfits o3 and o4 on `seat2/mob-guide-seat-stand.png` and `seat2/mob-guide-seat-push-*.png` ->
   `codex40/seat-o3-stand.png`, `codex40/seat-o3-push-side.png`, ... and the same for o4 (design reference:
   codex36/o3-stand.png, codex36/o4-stand.png). Stand sheet first, then the push sheets with it attached.
   NECK: the bare neck between jaw and collar must be as long as on the standing outfit (2-4 art px of skin); the
   collar/scarf stays BELOW it, nothing of the collar above the jaw line, no chin resting on the collar.
   ARMS: both arms visible where the guide shows them; at rest the near forearm and hand lie on the thigh in side view.

Old sheets move to `codex40/rejected/`. Commit and push after each step. When done, the cloud copies
`mobility/seat2/*` (guides + mob-meta.json + mob-masks.npz) into `mobility/` and `out/`.
Check per sheet: no orange left, prop inside its silhouette +-1 px, neck visible in every frame, same design across
views and frames, nothing cut off at the cell edges.

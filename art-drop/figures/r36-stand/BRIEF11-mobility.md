# r40 mobility: cane, wheelchair, peg leg, metal arm

New guides are in `mobility/` (same canvas, cells, head size and pixel scale as every body guide so far). Every
prop is shown as a flat ORANGE placeholder silhouette built from a 3D model, so its size, angle and what it hides
are already right. Paint OVER the orange: the finished prop must cover the orange silhouette (1 px either way is
fine) and no orange may be left. Keep the same pixel-art style as our outfits (style-only reference: the r26 sheet
and any finished codex38o stand sheet), 1 px dark outline, 4 tones per colour family, light from the upper left.

Colour families as always: main red, second blue, accent green, leather/wood CYAN, metal YELLOW, white/cloth GREY,
dark outline. Mannequin, head and neck stay bald and untouched in every sheet below.

## A. Prop-only sheets (mannequin stays bare, paint ONLY the prop)
1. Cane: `mob-guide-cane-stand.png`, `-cane-walk-side.png`, `-cane-walk-front.png`, `-cane-walk-back.png`.
   A plain walking cane: wooden shaft (cyan family), curved crook handle (cyan), small metal ferrule at the tip and a
   thin metal band under the handle (yellow). The right hand closes around the handle (fingers over it, skin).
   Save as `codex40/cane-stand.png`, `codex40/cane-walk2-side.png`, ... (same names for front/back).
2. Wheelchair: `mob-guide-chair-stand.png`, `-chair-push-side.png`, `-chair-push-front.png`, `-chair-push-back.png`.
   A simple old-world wooden-and-iron wheelchair: two big spoked wheels with dark tyres (dark family) and iron push
   rims (yellow), wooden frame and arm-less side rails (cyan), canvas seat and back sling (blue, second family),
   small front caster wheels, a footplate. Keep the spokes, but turn them a little (about 1/8 turn) from frame to
   frame in the push sheets so the wheels roll forward. Hands grip the push rims where the mannequin's hands are.
   Where the guide shows the body in front of the chair (thighs over the seat, the far wheel behind the legs), keep
   the body in front. Save as `codex40/chair-stand.png`, `codex40/chair-push-side.png`, etc.
3. Peg leg: `mob-guide-peg-stand.png`, `-peg-walk-side.png`, `-peg-walk-front.png`, `-peg-walk-back.png`.
   The orange part is the right lower leg + foot. Replace it with a turned wooden peg (cyan), narrower than the leg
   (2-3 art px wide), a leather cuff with two straps and a metal buckle just below the knee (cyan + yellow), a small
   metal cap at the ground. Where the peg is narrower than the orange, paint backdrop MAGENTA (the leg is gone
   there). Save as `codex40/peg-stand.png`, `codex40/peg-walk2-side.png`, etc.
4. Metal arm: `mob-guide-arm-stand.png`, `-arm-walk-*.png`. The orange part is the right forearm + hand. Paint a
   jointed metal prosthetic forearm and hand (yellow family, riveted plates, visible wrist and finger joints), with
   a leather strap cuff at the elbow (cyan). Same size as the orange, no larger. Save as `codex40/arm-stand.png`,
   `codex40/arm-walk2-side.png`, etc.

## B. Outfits on the new poses (attach the design's existing stand sheet as DESIGN reference)
All rules of `BRIEF8-outfits.md` apply (colour families, pose and feet pinned, bald head and neck, bare hands,
cloth moves, close neckline). Order per outfit: stand sheet first, then the motion sheets with it attached.
5. Cane pose, on `mob-guide-cane-*.png`: o2 (codex36/o2-stand.png) and o7 (codex38o/o7-stand.png). Leave the
   orange cane exactly as it is (do not paint it, do not cover it with cloth); the right hand holds its handle.
   Save `codex40/cane-o2-stand.png`, `codex40/cane-o2-walk2-side.png`, ... and the same for o7.
6. Seated pose, on `mob-guide-seat-stand.png` and `mob-guide-seat-push-*.png` (the person sits on an invisible
   chair; the chair is drawn separately in step 2): o3 (codex36/o3-stand.png) and o4 (codex36/o4-stand.png).
   Skirts and coat tails fold over the knees and hang down at the front of the seat edge; nothing hangs below the
   lowest point of the mannequin's shins in front view. Save `codex40/seat-o3-stand.png`,
   `codex40/seat-o3-push-side.png`, ... and the same for o4.

Check each sheet against its guide before accepting (no orange left, prop inside its silhouette +-1 px, same design
across views and frames, nothing cut off at the cell edges). Retry up to 3 times. Commit and push to the fork
branch after each group (1-2, 3-4, 5, 6).

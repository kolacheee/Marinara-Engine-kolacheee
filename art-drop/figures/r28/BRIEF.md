# Round 28: 8-frame walk cycle for the layered body (image edits only)

Files here: out/base.png is the approved base sheet (6 figures in one row on flat #FF00FF: (1) front three-quarter standing, (2) side standing, (3)-(6) a side-view walk facing right). ref/ holds the approved layer sheets made on that base (hair-short, hair-long, hair-tied, outfit-a, outfit-b). The owner said the walk looks wrong: the arms sit in the same place in walk frames (3) and (4), and the 4 frames are only half a stride, so the loop jumps.

Goal: a full 8-frame walk cycle split over two sheets, each made by IMAGE EDIT (attach the image named as the one to edit; never generate a sheet from scratch). In every edit keep figures (1) and (2) and every head exactly where they are (same head size, face and position in each slot), same body, same scale, same ground line, same style, flat #FF00FF. Only limbs (and the slight body bob) change.

Arm rule for every walk frame: arms swing OPPOSITE to the legs, and every frame must advance the swing (no two consecutive frames with the arms in the same place). Relaxed town walk, small steps, no marching, no knee raised toward the hip.

1. out/walk1.png = edit of out/base.png. Slots (3)-(6) become the first half of the stride, near leg leading:
   (3) contact: near leg forward heel down, far leg back on its toes; arms at full opposite swing (far arm forward, near arm back).
   (4) down: weight on the near leg, body slightly lower, far leg starting to lift; arms moving back toward the body (about two thirds of the swing).
   (5) passing: far foot just off the ground beside the near support leg, body highest; both arms hanging near the sides.
   (6) up: far leg swinging forward past the near leg, near leg pushing off; arms starting the other swing (near arm a little forward, far arm a little back).
2. out/walk2.png = edit of out/walk1.png. Slots (3)-(6) become the second half, the mirror of the first half with the FAR leg leading: (3) contact far leg forward, near leg back, arms full swing the other way (near arm forward, far arm back); (4) down; (5) passing with the near foot just off the ground; (6) up, near leg swinging forward. Frame (6) of walk2 must lead naturally into frame (3) of walk1, and (6) of walk1 into (3) of walk2.
   Before saving, view walk1 (3)-(6) then walk2 (3)-(6) as one sequence and redraw (up to 3 attempts each) if any two neighbouring frames repeat the arms or the legs jump.
3. Layers. For EACH of walk1.png and walk2.png make five separate edits of that sheet, each adding ONLY one thing to all six figures and leaving every other pixel unchanged, matching the design, colours and shading of the matching ref/ sheet (use the ref sheet only as the design reference; the image to edit is the walk sheet):
   out/walk1-hair-short.png, out/walk1-hair-long.png, out/walk1-hair-tied.png, out/walk1-outfit-a.png, out/walk1-outfit-b.png, and the same five for walk2.
   Outfits must cover the legs completely: trousers from the waist down into the boots, no bare skin or grey undergarment on the torso or legs; sleeves follow the new arm positions. Outfit B's trousers must be a cloth colour clearly different from skin (as in ref/edit-outfit-b.png).
   Up to 3 attempts per layer; keep the one where heads, hands and the uncovered body stay in place.
4. Do not process any image (no keying, resizing, recolouring, cropping). Write out/NOTES.md with each prompt, attempts and choices. Then write the word done into DONE.

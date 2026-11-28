# Round 27 proof of concept: layered sprites

Style reference: style-ref/r26-style.png (approved by the owner). Use it for STYLE only: proportions (~3 heads, big stylised hair, slim legs), 4-tone shading lit from the upper left, clean clusters, selective dark outline, crisp pixel art on flat magenta. Do not copy its five characters.

A. Base sheet. ONE image-tool call: ONE base body (an adult woman, slimmer feminine build, narrower shoulders, slight hips; still about 3 heads tall with the same r26 proportions and finish) drawn SIX times in a single row, left to right: (1) front three-quarter standing, (2) side view facing right standing, (3)-(6) side view facing right walking: contact, passing, contact with the other leg, passing; a relaxed town walk with the lifted foot only slightly off the ground in the passing frames (no high knee lift). Bald, wearing a plain fitted grey sleeveless vest that covers the whole torso (no bare midriff) and plain fitted grey shorts to mid-thigh (no briefs or bra-top), neutral face with clear eyes, arms slightly away from the torso in the standing poses, all six on one ground line, same scale, well separated, flat #FF00FF background, nothing else. Skin a single warm medium tone (4 shades), eyes a clear medium brown. Save as out/base.png. Redraw (up to 3 attempts) if the figures differ in size or look like different people, or the walk poses are not clearly a 4-frame walk.

B. Layers by IMAGE EDIT of out/base.png (attach base.png as the image to edit; never generate a layer from scratch). Five separate edits; each adds ONLY one thing to ALL SIX figures and leaves every other pixel unchanged (same poses, faces, positions, sizes, background):
  1. out/edit-hair-short.png: short stylised hair with clear clumps, single neutral mid-brown (4 shades).
  2. out/edit-hair-long.png: long hair past the shoulders, same mid-brown.
  3. out/edit-hair-tied.png: hair tied up in a bun or high tail, same mid-brown.
  4. out/edit-outfit-a.png: a long-sleeved shirt-tunic that FULLY covers the grey undergarment top (no grey visible on the torso), hem at mid-thigh, belted, plus trousers and boots (one main muted cloth colour plus a belt).
  5. out/edit-outfit-b.png: a long coat with tails worn OVER a long-sleeved shirt and full-length trousers, with a scarf and boots, so no bare skin or grey undergarment shows on the torso or legs.
  Every edit prompt says: "Edit only by adding X to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel."
  If an edit visibly moves, resizes or redraws a body or face, retry that edit (up to 3 attempts) and keep the one that changed the least.
C. out/NOTES.md: the prompts, which attempts you kept and why, and honest observations on whether the edits kept the base fixed.
Do NO keying, resizing, diffing or recolouring yourself; that is done separately. Work only inside this folder; the only images you may attach are style-ref/r26-style.png and your own images from this run.

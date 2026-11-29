# Round 28 hair redo: hair drawn in neutral grey so it can be separated from skin

The current hair edits (out/walk1-hair-*.png, out/walk2-hair-*.png) are good in SHAPE, but they also repainted parts of the face: forehead skin, the eyebrows (moved), the hairline skin. That leaves marks when the skin colour changes. Redo them as follows.

For each sheet k in (walk1, walk2) and each style s in (short, long, tied): make out/{k}-hair-{s}-grey.png as an IMAGE EDIT of out/{k}.png (attach out/{k}.png as the image to edit, and attach out/{k}-hair-{s}.png ONLY as the reference for the hairstyle shape).
- Same hairstyle shape, volume, locks and position as the reference, on all six figures.
- Paint the hair ONLY in neutral cool greys: 4-5 tones from a dark charcoal outline to a light grey highlight, with no warm, brown, orange or skin tint at all (a hair tie may be a dark grey too).
- The hair must cover the whole scalp out to the head outline: no strip of bald scalp between the hair and the outline.
- Do NOT touch the face: forehead, eyebrows (same place, same shape), eyes, ears, cheeks, nose, mouth, neck and body stay exactly as in out/{k}.png. Where the hair (a fringe or long locks) passes over the face or ears, draw grey hair over it; everywhere else the face pixels stay unchanged.
- Same flat #FF00FF background, same figure positions and sizes.

Up to 3 attempts per image; keep the attempt where the face is unchanged (compare eyebrows and forehead with out/{k}.png) and the hair shape matches the reference. Do not process images (no keying, resizing or recolouring). Append prompts and choices to out/NOTES.md, then write the word done into DONE-grey.

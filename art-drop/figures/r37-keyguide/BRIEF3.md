# r37 test 2: heads drawn on a key-colour mannequin 3 (head and neck only, jaw line marked)

`head-guide-key3.png` (1536x1024, magenta background) shows one bald head on a neck stub three times: FRONT view,
SIDE view facing right, BACK view. There is no body on purpose. The HEAD is BRIGHT YELLOW: that is the part you
paint. The NECK is DARK OLIVE: it is only a marker, it gets deleted automatically, and it must stay untouched. The
line where bright yellow meets dark olive is the JAW LINE: the chin and jaw end exactly there, never lower.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per material,
hair in big flowing locks with highlight bands, small dark eyes with thick brows, dark outline). Do NOT copy its
characters, hairstyles or faces.

## The job (one head design per run)

Use the image tool to EDIT `head-guide-key3.png`: draw the same character's head onto all three heads.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three heads exactly where they are (same size,
  same position). Do not add a body, shoulders, clothes, props or a ground.
- PAINT OVER the bright yellow HEAD completely: skull, face, ears and jaw become skin or hair. The face keeps the
  size of the yellow head: the chin sits ON the jaw line (where the olive neck starts), not below it, even for a
  long face. Close the chin and jaw with a dark outline.
- Do NOT paint the dark olive NECK: no skin, no shading, no shadow under the chin. Only hair may cover it.
- HAIR IS DRAWN COMPLETE. There is no body in the way, so long hair hangs freely as one whole unbroken shape with
  no gaps or cut-outs where shoulders would be: in the front view it simply continues down left and right of the
  neck, in the back view it covers the neck and continues down as one solid mass, in the side view it falls behind
  the neck. At the nape the hair either covers the olive neck or ends in a clean outlined edge above it.
- No yellow, gold or olive anywhere in your drawing.
- Pixel art on the guide's grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing, no gradients.
  Keep every pixel block the same size across the whole drawing, face included.
- Front: full face (eyes, brows, nose hint, mouth) with personality. Side: profile facing right with one eye, brow,
  nose and mouth. Back: hair only. The three views must be the same hairstyle seen from three sides.
- Hair must be big and stylised: at least 1.4x the head width, clear locks, with a 1-art-pixel dark outline.
- Colours, so the layers can be recoloured later:
  - skin: 4 tones #ecc69f (light), #dfab7d (base), #a16353 (shadow), #673333 (deep shadow, sparingly);
  - hair: neutral greys only, 4 tones (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0);
  - iris: pure green #20c040; eye white #ffffff; lashes, brows and all outlines #24161f; lips #a04848;
  - any hair accessory (band, tie): pure blues only (#183080, #2848c0, #6088f0).
  Nothing else.

## Designs
- t5 "cascade": very long, thick, wavy hair with a side parting, one heavy wave falling across the temple, the
  rest pouring down past where the shoulders would be to mid-back in broad overlapping waves, ends curling out.
  Face: adult woman, soft oval face, straight calm brows, a small closed smile.
- t6 "curtain": straight collar-length hair parted in the middle and hanging like curtains beside a LONG narrow
  face, cut blunt and even all round at the nape. Face: adult man, long nose, hollow cheeks, one brow slightly
  raised, thin serious mouth. Remember: long face or not, the chin stops at the jaw line.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the mannequins, adds a body or shoulders, leaves yellow inside the head, paints skin on the olive neck, puts the chin below the jaw line, leaves gaps in the hair, changes the view order, or
blurs the pixels, try again (keep rejected attempts in `out/rejected/`). Write `out/NOTES-<id>.md` with honest
weaknesses.

# r37 test: heads drawn on a key-colour mannequin

`head-guide-key.png` (1536x1024, magenta background) shows one bald mannequin three times: FRONT view, SIDE view
facing right, BACK view. The mannequin is painted in flat YELLOW tones on purpose: yellow means "not drawn yet".
Whatever is still yellow afterwards is deleted automatically, so the yellow must never be used for anything else.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per material,
hair in big flowing locks with highlight bands, small dark eyes with thick brows, dark outline). Do NOT copy its
characters, hairstyles or faces.

## The job (one head design per run)

Use the image tool to EDIT `head-guide-key.png`: draw the same character's head onto all three mannequins.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three mannequins exactly where they are (same
  size, same position). Do not add clothes, props or a ground.
- PAINT OVER the yellow head completely: every yellow pixel of the head (skull, face, ears, jaw) becomes skin or
  hair. Paint the NECK in skin too, from the jaw down to where the neck meets the shoulders, with a dark outline
  on both sides of the neck. In the back view paint the back of the neck in skin the same way.
- LEAVE the shoulders, chest and arms yellow exactly as they are: do not repaint, shade or outline them. Hair that
  falls over the shoulders is drawn on top of the yellow.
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
- t1 "tucked": straight chin-length hair with a middle-left parting, the left side tucked behind the ear, the right
  side falling forward past the jaw, a short low tail at the nape tied with a ribbon. Face: adult, narrow chin,
  level brows, thoughtful closed-mouth look with the eyes glancing slightly to one side.
- t2 "crop": short thick curls piled on top, cropped close at the temples and nape, one curl dropping onto the
  forehead. Face: adult, broad square jaw, heavy brows, wide friendly grin showing teeth.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the mannequins, repaints the yellow shoulders, leaves yellow inside the head or neck, changes the view order, or
blurs the pixels, try again (keep rejected attempts in `out/rejected/`). Write `out/NOTES-<id>.md` with honest
weaknesses.

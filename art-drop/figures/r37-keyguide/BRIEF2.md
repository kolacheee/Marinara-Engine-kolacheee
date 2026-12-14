# r37 test 2: heads drawn on a key-colour mannequin (neck stays yellow)

`head-guide-key2.png` (1536x1024, magenta background) shows one bald mannequin three times: FRONT view, SIDE view
facing right, BACK view. The mannequin is painted in flat YELLOW tones on purpose: yellow means "not drawn yet".
Whatever is still yellow afterwards is deleted automatically, so the yellow must never be used for anything else.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per material,
hair in big flowing locks with highlight bands, small dark eyes with thick brows, dark outline). Do NOT copy its
characters, hairstyles or faces.

## The job (one head design per run)

Use the image tool to EDIT `head-guide-key2.png`: draw the same character's head onto all three mannequins.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three mannequins exactly where they are (same
  size, same position). Do not add clothes, props or a ground.
- PAINT OVER the yellow HEAD only: every yellow pixel of the skull, face, ears and jaw becomes skin or hair. The
  head ENDS at the jaw: close the chin and jaw with a dark outline. In the side view close the jaw and the back of
  the skull the same way; in the back view the head ends at the hairline or the base of the skull.
- Do NOT paint the neck. The NECK, shoulders, chest and arms stay yellow exactly as they are: no skin on the neck,
  no shading, no outline, no shadow under the chin. The neck is added later by another layer. Only hair (and a
  hair accessory) may hang down over the yellow neck and shoulders.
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
- t3 "mane": a long wild mane swept back from the forehead in thick wind-blown locks that fan out wide behind the
  ears and down past the shoulders, two loose strands in front of the ears, a narrow band across the forehead.
  Face: adult woman, pointed chin, arched brows, a confident half-smile, eyes looking straight ahead.
- t4 "shag": a heavy layered shag: a thick fringe swept to one side over one brow, choppy layers flaring out at
  the cheeks and flicking up at the ends, ragged at the nape. Face: adult man, long face with a soft jaw, low calm
  brows, closed relaxed mouth, tired but kind eyes.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the mannequins, repaints the yellow shoulders, leaves yellow inside the head, paints skin on the neck, changes the view order, or
blurs the pixels, try again (keep rejected attempts in `out/rejected/`). Write `out/NOTES-<id>.md` with honest
weaknesses.

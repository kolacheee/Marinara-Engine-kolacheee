# r33 heads: drawn hair and faces over the 3D base

`head-guide.png` (1536x1024, magenta background) shows one bald mannequin three times: FRONT view, SIDE view
facing right, BACK view. Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the
Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per
material, hair in big flowing locks with highlight bands, small dark eyes with thick brows, dark outline).
Do NOT copy its characters, hairstyles or faces.

## The job (one head design per run)

Use the image tool to EDIT `head-guide.png`: draw the same character's hair and face onto all three mannequins.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three mannequins exactly where they are
  (same size, same position, bodies unchanged below the chin). Do not add clothes, props or a ground.
- Pixel art on the guide's grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing, no gradients.
- Front: full face (eyes, brows, nose hint, mouth) with personality. Side: profile facing right with one eye,
  brow, nose and mouth. Back: hair only. The three views must be the same hairstyle seen from three sides.
- Hair must be big and stylised: at least 1.4x the head width, clear locks, with a 1-art-pixel dark outline.
- Colours, so the layers can be recoloured later:
  - skin: only the guide's skin colours;
  - hair: neutral greys only, 4 tones (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0);
  - iris: pure green #20c040; eye white #ffffff; lashes, brows and all outlines #24161f; lips #a04848;
  - any hair accessory (band, tie): pure blues only (#183080, #2848c0, #6088f0).
  Nothing else.

## Designs
- h1 "windswept": short tousled hair swept toward the viewer's right, a long fringe partly over one brow,
  a few flying locks at the crown and nape. Face: young adult, calm confident half-smile.
- h2 "braid": centre parting with a headband, long hair gathered into one thick braid that falls over the
  character's left shoulder to the chest, loose strands framing the face. Face: warm smile, soft brows.
- h3 "waves": big wavy shoulder-length hair with a side parting, lots of volume, one lock curling by the
  cheek. Face: sharp brows, wry smirk.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or
resizes the mannequins, changes the view order, or blurs the pixels, try again (keep rejected attempts in
`out/rejected/`). Write `out/NOTES-<id>.md` with honest weaknesses.

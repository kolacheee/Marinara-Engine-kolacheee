# r37 split round, part A: BALD FACES (hair comes from separate sheets)

`head-guide-key3.png` (1536x1024, magenta background) shows one bald head on a neck stub three times: FRONT view,
SIDE view facing right, BACK view. There is no body on purpose. The HEAD is BRIGHT YELLOW and the NECK stub is DARK
OLIVE. Both are placeholders that you paint over. The line where bright yellow meets dark olive is the JAW LINE: the
chin and jaw end exactly there, never lower.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how it is drawn (chunky pixel clusters, 4 tones per material,
small dark eyes with thick brows, dark outline). Do NOT copy its characters or faces.

In the game any hairstyle is laid over any face, so this sheet shows the person COMPLETELY BALD: no hair, no beard,
no stubble, no hat. Only brows and lashes.

## The job (one face design per run)

Use the image tool to EDIT `head-guide-key3.png`: draw the same bald person onto all three heads.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three heads exactly where they are (same size,
  same position). Do not add a body, shoulders, clothes, props or a ground.
- PAINT OVER the bright yellow HEAD completely with skin: the whole skull up to the very top, forehead, face, ears
  and jaw. The skull keeps exactly the yellow shape (same top, same sides, same back of the head). The jaw and chin
  may be a little narrower than the yellow shape where the design says so, never wider, and the chin sits ON the
  jaw line (where the olive neck starts), not below it. Close the whole head with a dark outline.
- PAINT the dark olive NECK stub as the neck, in the same skin tones as the face. It takes exactly the place of the
  stub: same position, same width, same length, straight bottom edge. Do not widen or lengthen it and do not add
  shoulders. A clear shadow band right under the jaw and chin, lighter lower down, dark outline down both sides, no
  outline across the bottom edge. The neck is plain: no dot, dimple, crease or line on it.
- FRONT view: the face is symmetric about the head's centre line (x = 288 in the image): both eyes the same size
  and shape, the same distance from the centre, irises the same width, pupils centred, looking straight ahead. Nose
  and mouth on the centre line. Both ears the same.
- SIDE view: profile facing right with one eye, brow, nose, mouth and one ear. BACK view: the bald back of the head
  with both ears and the neck, no face.
- Keep the skull shading calm and simple (it will mostly be covered by hair): base tone with one soft highlight
  area, no shiny white spot, no veins or wrinkles on the skull.
- No yellow, gold or olive anywhere in your drawing.
- Pixel art on the guide's grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing, no gradients.
  Keep every pixel block the same size across the whole drawing.
- Colours, so the layers can be recoloured later:
  - skin: 4 tones #ecc69f (light), #dfab7d (base), #a16353 (shadow), #673333 (deep shadow, sparingly);
  - brows: neutral greys #3a3a40 and #6e6e78 (they take the hair colour later);
  - iris: pure green #20c040; eye white #ffffff; lashes and all outlines #24161f; lips #a04848.
  Nothing else.

## Designs (every one must look like a different person)
- fa: woman of about twenty. Soft oval face, large round eyes with long lashes, thin arched brows, small nose,
  small closed smile.
- fd: man of about twenty-five. Square jaw as wide as the guide, thick straight brows, keen narrow eyes, broad
  confident grin showing teeth.
- fb: woman of about forty. High cheekbones, chin clearly narrower than the guide, one brow raised, almond eyes,
  wry closed mouth, fine lines beside the mouth.
- fe: man of about forty-five. Long lean face with a narrow chin, tired hooded eyes with bags under them, low
  brows, straight thin mouth.
- fc: woman of about seventy. Soft sagging cheeks, crow's feet, small gentle eyes, thin lips in a kind smile.
- ff: man of about seventy. Broad heavy face, big nose, bushy brows, deep creases from nose to mouth, down-turned
  mouth.
- ka: boy of about eight. Round face, big eyes, freckles across the nose, small nose, wide gap-toothed grin, soft
  chin.
- kb: girl of about seven. Round cheeks, very large eyes, tiny nose, small open surprised mouth, soft chin.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the heads, adds a body or shoulders, draws any hair or beard, leaves yellow or olive anywhere, makes the head larger
than the yellow shape, makes the neck wider or longer than the stub, puts the chin below the jaw line, makes the two
eyes of the front view differ, changes the view order, or blurs the pixels, try again (keep rejected attempts in
`out/rejected/`). Write `out/NOTES-<id>.md` with honest weaknesses.

# r37 split round, part B: HAIR ONLY (faces come from separate sheets)

`head-guide-key3.png` (1536x1024, magenta background) shows one bald head on a neck stub three times: FRONT view,
SIDE view facing right, BACK view. There is no body on purpose. The HEAD is BRIGHT YELLOW and the NECK stub is DARK
OLIVE. Here they are a dummy that STAYS: you draw a hairstyle ON the dummy, like a wig on a wig stand.
Every art pixel is a 10x10 block of image pixels. The sprites are for a game in the Octopath Traveler (HD-2D) look.

`style-ref-r26.png` is a STYLE-ONLY reference: copy how its hair is drawn (chunky pixel clusters, 4 tones, big
flowing locks with highlight bands, dark outline). Do NOT copy its hairstyles or characters.

In the game this hairstyle is laid over many different bald faces, so the sheet must contain the hair and NOTHING
else.

## The job (one hairstyle per run)

Use the image tool to EDIT `head-guide-key3.png`: draw the same hairstyle onto all three dummy heads.
- Keep the canvas 1536x1024, the flat #FF00FF background, and the three heads exactly where they are (same size,
  same position). Do not add a body, shoulders, clothes, props or a ground.
- Draw ONLY hair (and the hair accessory if the design has one). No face: no eyes, brows, nose, mouth, ears, skin
  or beard. Every part of the dummy that the hair does not cover stays EXACTLY as it is: flat bright yellow head,
  flat dark olive neck, unchanged, no shading, no outline added around it.
- The hair covers the skull the way real hair does: the whole top and back of the head, down to a clear hairline
  on the forehead and temples. No yellow may show through above the hairline. In the BACK view the hair covers the
  whole back of the skull. Hair may cover the ears or leave them free (free ears = yellow stays there).
- HAIR IS DRAWN COMPLETE. There is no body in the way, so long hair hangs freely as one whole unbroken shape with
  no gaps or cut-outs where shoulders would be: in the front view it continues down left and right of the neck, in
  the back view it covers the neck and continues down as one solid mass, in the side view it falls behind the neck.
  Long hair ends in drawn, outlined tips; it never stops in a straight cut line. Keep all hair above y = 960.
- Hair is big and stylised: clearly wider than the head (unless the design says short), clear locks, 4 grey tones,
  a 1-art-pixel dark outline around the hair and where it lies on the dummy.
- The three views must be the same hairstyle seen from three sides.
- Pixel art on the guide's grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing, no gradients.
  Keep every pixel block the same size across the whole drawing.
- Colours, so the layers can be recoloured later:
  - hair: neutral greys only, 4 tones (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0); outline #24161f;
  - hair accessory (band, tie, pin): pure blues only (#183080, #2848c0, #6088f0).
  Nothing else. No new yellow, gold, olive, skin or green.

## Hairstyles
- ha "wedge": a chin-length cut, blunt and thick at the ends, flaring out wide at jaw height, with a heavy fringe
  swept to one side over the forehead. Ears covered.
- hd "tuft": short hair, tousled and spiky on top with tufts pointing up and forward, short at the sides and nape.
  Ears free.
- hb "rope": hair pulled back smooth from the forehead into one very thick braid that hangs straight down the back
  to below the neck stub, tied near the end with a band; two short loose locks at the temples. Ears free.
- hc "tide": loose wavy hair with a side parting, falling well past the neck on both sides in broad waves, much
  wider than the head. Ears covered.
- he "comb": medium hair combed straight back from the forehead with a clear widow's peak, ending in flicked-out
  tips at the nape. Ears free.
- hf "knot": hair gathered into a big round knot on top of the head held by a pin, sides drawn up tight, a few
  short wisps at the nape. Ears free.
- hg "veil": very long dead-straight hair with a straight short fringe, hanging like a curtain down the back and
  in two flat panels in front of the ears to below the neck stub. Ears covered.
- hh "puffs": two round puffs of curls high on the sides of the head tied with bands, short curly fringe. Ears
  free.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the heads, adds a body or shoulders, draws a face or ears or skin, repaints or shades the yellow or olive dummy,
leaves yellow showing above the hairline, leaves gaps in the hair, cuts long hair off in a straight line, changes
the view order, or blurs the pixels, try again (keep rejected attempts in `out/rejected/`). Write
`out/NOTES-<id>.md` with honest weaknesses.

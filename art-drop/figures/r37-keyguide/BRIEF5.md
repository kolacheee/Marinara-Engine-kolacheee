# r37 round: heads drawn on a key-colour mannequin 5 (head and neck painted together)

`head-guide-key3.png` (1536x1024, magenta background) shows one bald head on a neck stub three times: FRONT view,
SIDE view facing right, BACK view. There is no body on purpose. The HEAD is BRIGHT YELLOW and the NECK stub is DARK
OLIVE. Both are placeholders that you paint over. The line where bright yellow meets dark olive is the JAW LINE: the
chin and jaw end exactly there, never lower.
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
- PAINT the dark olive NECK stub as the character's neck, in the same skin tones as the face. It takes exactly the
  place of the stub: same position, same width, same length, straight bottom edge. Do not widen or lengthen it and
  do not add shoulders. Shade it like the face: a clear shadow band right under the jaw and chin, lighter lower
  down, dark outline down both sides, no outline across the bottom edge. The neck is plain: no dot, dimple, crease
  or line on it. Hair or a beard may hang over it.
- HAIR IS DRAWN COMPLETE. There is no body in the way, so long hair hangs freely as one whole unbroken shape with
  no gaps or cut-outs where shoulders would be: in the front view it simply continues down left and right of the
  neck, in the back view it covers the neck and continues down as one solid mass, in the side view it falls behind
  the neck. At the nape the hair either covers the neck or ends in a clean outlined edge above it; below that edge the back of the neck is skin.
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

## Designs (fresh characters; every one must look like a different person)
Adults:
- n1 "crown": a thick braid wrapped round the head like a crown, loose wisps at the temples, a small knot at the
  back. Face: middle-aged woman, round cheeks, laugh lines, warm closed smile.
- n2 "sweep": sides cropped very short, the long top swept hard to one side so it falls over one eye and flares out
  past the ear. Face: young man, sharp jaw, lopsided smirk, a small scar through one brow.
- n3 "tails": two long high tails tied with ribbons that swing out wide and down past the neck, a blunt straight
  fringe. Face: young woman, large bright eyes, open cheerful mouth.
- n4 "beard": bald crown with a bushy ring of hair standing out at the sides and back, a huge bushy beard and
  moustache that hide the mouth and hang down over the neck (beard in the hair greys). Face: old man, big nose,
  heavy brows, kind squinting eyes.
- n5 "cloud": a big round cloud of tight curls much wider than the face, held back by a wide band across the
  hairline. Face: adult woman, full lips, calm half-lidded confident look.
- n6 "tail": long straight hair with a centre parting, pulled into one low tail that hangs down the back, two long
  strands left loose in front of the ears. Face: adult man, narrow eyes, stern thin mouth, strong nose.
Children (same head size on the guide, but a rounder face, bigger eyes, small nose, soft chin that still stops at
the jaw line):
- c1 "mop": a messy mushroom mop that covers the brows, one cowlick sticking up at the back. Face: boy of about
  eight, freckles, gap-toothed grin.
- c2 "plaits": two short stiff plaits sticking out sideways with small bows, a wispy fringe. Face: girl of about
  seven, round cheeks, small surprised mouth.
- c3 "bowl": a neat bowl cut with one stray tuft on top. Face: small child, very large eyes, shy closed smile.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt moves or resizes
the mannequins, adds a body or shoulders, leaves yellow inside the head, leaves olive on the neck, makes the neck wider or longer than the stub, puts the chin below the jaw line, leaves gaps in the hair, changes the view order, or
blurs the pixels, try again (keep rejected attempts in `out/rejected/`). Write `out/NOTES-<id>.md` with honest
weaknesses.

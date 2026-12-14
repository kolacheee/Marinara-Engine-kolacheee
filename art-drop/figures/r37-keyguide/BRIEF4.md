# r37 test 4: paint the neck onto a finished head

`codex3/t5.png` and `codex3/t6.png` (1536x1024, magenta background) each show one finished pixel-art head three
times: FRONT view, SIDE view facing right, BACK view. Under each head there is a DARK OLIVE neck stub. It is a
placeholder: the neck has not been painted yet. `style-ref-r26.png` is a STYLE-ONLY reference for how skin is shaded.

## The job (one file per run)

Use the image tool to EDIT the given file: paint the olive neck stub as the character's NECK.
- The neck takes exactly the place of the olive stub: same position, same width, same length, straight bottom edge.
  Do not widen it, do not lengthen it, do not add shoulders, a collar, clothes or a body.
- Skin colours are the ones already used on that character's face (same 4 tones). Shade it like the face: a clear
  shadow band right under the jaw and chin, lighter lower down. Dark outline (#24161f) down both sides of the neck.
  No outline across the bottom edge.
- Front view: neck seen from the front under the chin. Side view: neck in profile under the jaw and skull. Back
  view: back of the neck; where hair already covers the stub, leave the hair exactly as it is.
- CHANGE NOTHING ELSE. Face, hair, eyes, outlines, positions, sizes and the magenta background stay pixel for pixel
  as they are. No olive, yellow or gold may remain anywhere.
- Pixel art on the existing grid: blocks of 10x10 image pixels, hard edges, no blur, no anti-aliasing.

Save the raw result as `out/<id>.png` (no shrinking, no palette snapping, no cleanup). If an attempt changes the
head or hair, moves anything, adds shoulders or a body, leaves olive, or makes the neck wider or longer than the
stub, try again (keep rejected attempts in `out/rejected/`). Write `out/NOTES-<id>.md` with honest weaknesses.

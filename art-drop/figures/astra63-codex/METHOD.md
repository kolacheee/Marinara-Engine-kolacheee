# Why the Codex (GPT-6.3-Astra) faces and hair lose no pixels

Source: fork branch `claude/project-thread-g9e5r4`, folder `art-drop/figures/astra63-codex/`.
The drawing code is in `draw.py` (head() line 98, eyes() 138, hair styles 180 to 460, figure() 1111). The checks are in `verify.py`.

## The method in one line

Every pixel is placed on the final 96x128 grid by code. Nothing is drawn large and then reduced, so there is no reduction step that could drop a chin, forehead or strand.

## Pixel grid and colour

- Each layer is an 8-bit **palette-indexed** image (`Image.new('L', (96,128))`). A pixel's value is a palette slot, not a colour. Slot 0 is transparent, 1 is the ink (contour), skin uses 2 to 5, hair 6 to 9, irises 10 and 11, and so on (`layers/ramps.json`).
- Each material has 4 tones (edge/shadow, body, lit, highlight). Recolouring swaps the ramp behind the slots, so shading never shifts between skin tones or hair colours.
- Alpha is binary (slot 0 or not), and there's no anti-aliasing anywhere.

## Heads

- `head()` draws the face as a few **integer polygons** relative to a head anchor (hx, hy): the shadow tone first, then the body tone, then lit planes (cheek and forehead light from the upper left), then single pixels for the nose and mouth. Front, side and back are separate drawings, not rotations.
- Ears are small polygons placed with a mirror sign (s = -1 or 1), so both sides match exactly.
- Children get a few extra pixels (freckles, a shorter mouth) on the same head.

## Eyes (`eyes()`)

- The eyes are drawn **line by line at fixed pixel positions**: brow (in the hair colour), lid line in ink, sclera, a 3-pixel ink column for the pupil, a 2-pixel iris colour under it, and a 1-pixel glint on the lit side.
- The left eye is the right eye mirrored, so both are always the same size.
- There are two shapes, `keen` and `round` (round raises the lid one row). The blink frame replaces the eye with a closed lid line.

## Hair

- Each style is a stack of polygons from dark to light: H (shadow mass), H+1 (body), H+2 (lit locks), H+3 (a few highlight pixels). Strands are separate small polygons, each with its own light edge, so the locks read as clumps, not noise.
- Long styles are split into a **rear layer** (behind the body) and a **front layer** (fringe and sides). `hair()` returns both, so a coat collar can sit between them.
- On side views the face side is **trimmed with a rectangle** (`b(0,...)`) before the front lock is drawn, so hair never covers the eye.
- Walk frames move the ponytails and the hair fall by a whole-pixel sway, never by resampling.

## Outlines and compositing

- Each part (each arm, leg, trunk, outfit, head, hair) is drawn on its own layer, and then `edge()` adds a **1-pixel ink contour around that part only**. The contour comes from a 4-neighbour test on the part's own mask, so it is always one pixel wide and closed.
- Parts are stacked bottom to top with a binary mask paste (`over()`). Order for the front view: rear hair, legs, trunk, arms, outfit, arms again (wrists above the sleeve), head, eyes, front hair.
- **The head is drawn after the neck and collar, as one closed shape that includes the chin and neck stub.** There is never a seam to stitch, so the chin, neck and forehead can't lose pixels at a join.

## Checks that catch losses (`verify.py`)

For all 1,512 combinations of outfit, hair, eyes, view and frame:
- The neck and jaw run continuously (no transparent or background pixel between the chin and the collar).
- The silhouette is one connected shape, and the shoes stay separate.
- The feet sit on the baseline (row 124).
- The saved layers match what the drawing code produces, and the atlas, roster and GIF match the composer.

## What to take for the r26 look

Keep the r36 bodies, outfits and poses. Replace only the head stage with grid-native heads drawn this way, at r26 head size (about 23 px per head unit, around 4 heads tall) and with the earthy r26 ramps. Then run a neck/jaw continuity check like `verify.py` on every frame. The Codex proportions (about 3 heads) and its saturated palette are the parts she rejected, so don't carry those over.

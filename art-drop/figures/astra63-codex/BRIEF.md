# Your own prototype: layered town NPC sprites

You are building your own prototype of the townsfolk (NPC) sprites for an HD-2D fantasy town (pixel-art
characters standing in a 3D-rendered town, seen from a high three-quarter camera, like an HD-2D JRPG).
Choose your own method. You can draw with your image generation tool, write code (Python in `.venv/bin/python`
has numpy, Pillow and SciPy), or combine both. Work only inside this folder.

## Style

`ref/style-ref-r26.png` is the approved LOOK, attached as a style-only reference: its pixel density, chunky
clean clusters, warm earthy palette with a few saturated accents, coloured dark contours, upper-left light,
expressive faces with real eyes, rich costume detail (buttons, belts, sashes, folds, cuffs).
Do NOT copy those five characters: no matching hairstyles, outfits, colour schemes or props. Every design
you make must be fresh. Ignore its magenta background.

## Requirements

1. **Layers.** Each NPC is composed from separate layers: body (bare skin), eyes, hair, and clothing
   (at least top/bottom/shoes or a full outfit). Skin, hair, eyes and clothes must be recolourable
   (palette ramps of about 4 tones per material, swapped by code), so one set of layers yields many
   different townsfolk. Players will later pick these same layers in character creation.
2. **Variety.** At least 4 hairstyles, 2 eye shapes or colours, 4 adult outfits and 2 child outfits,
   with 6 skin tones from very fair to very dark, all of which must look good.
3. **Adults and children.** Children get their own shorter, younger body (not a scaled-down adult) and
   their own outfits. No grey or white hair on children.
4. **Views and frames.** Front, side (facing right; left is a mirror) and back. Per view: an idle frame in a
   neutral relaxed stance (arms hanging naturally, feet under the hips, not a hand-on-hip pose, not a soldier
   at attention), an idle breathing frame, a blink frame (front and side), and a 4-frame walk cycle
   (contact, passing, contact, passing with the other leg). Feet must stay separate and readable in every frame.
5. **Size.** Each frame is a 96x128 art-pixel cell, feet resting on row 124, adult figure about 92 px tall,
   children about 70 to 76 px. Draw big and display small: work at whatever large size helps, but the final art
   must be clean pixel art on that exact grid (hard edges, no blur, no anti-aliasing, no dithering noise,
   binary alpha), at most about 32 colours per character.
6. **Must survive the town camera.** In town these sprites are shown at roughly 45 to 60 screen pixels tall,
   so faces, hair silhouettes and outfit colour blocks must still read at that size.

## Deliverables (all in `out/`)

- `layers/`: the layer art, one PNG per layer per view/frame (or per-layer sheets), plus the palette ramps.
- `compose.py`: builds a character from layer choices and colours.
- `folk.png`: an atlas of 20 looks (15 adults + 5 children, random combinations). Each look is a block of
  7 columns x 3 rows of 192x256 cells (the 96x128 art upscaled 2x, nearest neighbour). Columns:
  idle, idle-breathe, blink, walk1, walk2, walk3, walk4. Rows: front, side (facing right), back.
  Looks are packed 5 per atlas row, left to right, top to bottom (atlas 6720 x 3072). Transparent background.
  Feet on the same row in every cell.
- `roster.png`: all 20 looks, front idle, at 3x on a mid grey background, plus a second row showing one adult
  and one child in all three views and all walk frames.
- `walk.gif`: a few looks walking in each view at 3x.
- `NOTES.md`: your method, how layers and colours work, and an honest list of weaknesses.

Before you finish, inspect your own output at 1x and at 3x: check every face, every view, every walk frame and
every skin tone. Fix anything broken (missing pixels at the neck or chin, merged feet, layer gaps, hair that
loses pixels, misaligned layers between frames) rather than describing it. Quality matters more than speed.

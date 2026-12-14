# r34 outfits: drawn clothes over the 3D base poses

Field sprites for a game in the Octopath Traveler 2 (HD-2D) look. The owner finds 3D-shaded bodies dated
("RuneScape / Baldur's Gate" look) and wants MODERN hand-pixelled art: flat confident colour shapes, crisp
clusters, deliberate folds, small readable details, one consistent light from the upper left, dark outline.

Guides (1536x1024, flat #FF00FF background, every art pixel is an 8x8 block of image pixels):
- `body-guide-idle.png`: one bald mannequin standing: FRONT, SIDE facing right, BACK.
- `body-guide-walk-side.png`, `-walk-front.png`, `-walk-back.png`: 4 walk frames each (contact, passing,
  contact, passing). The darker limbs are the far-side limbs.

`style-ref-r26.png` is a STYLE-ONLY reference for finish and costume richness. Do NOT copy its characters or
their exact outfits.

## The job
Use the image tool to EDIT a guide: dress every mannequin on it in the SAME outfit.
- Keep canvas size, background, and each mannequin's pose, size and position exactly. Feet stay where they are.
  Clothes may extend a little outside the body (coat tails, cape, cuffs, boots), nothing else moves.
- Leave the HEAD and NECK bald and untouched (heads are added separately). No hair, no face, no hat.
- Hands stay bare skin unless the design says gloves. No props in the hands, no ground, no shadow on the floor.
- Pixel art on the 8x8 block grid, hard edges, no blur, no gradients, no dithering noise.
- Every frame on a sheet must show the identical outfit: same pieces, same colours, same details in the same
  places, only moved with the pose. In walk frames cloth should swing naturally (coat tails, cape, sash ends).
- Colours are coded so the layers can be recoloured later. Use ONLY these families, 4 tones each (dark to light):
  - main garment: reds  #6a1414 #a82424 #d84040 #f08080
  - second garment (trousers, shirt, waistcoat): blues  #14246a #2440a8 #4068d8 #88a8f0
  - accent (cape, sash, scarf, trim): greens  #145a1c #249838 #40c858 #90e8a0
  - leather (boots, belts, straps, pouches, gloves): cyans  #0c4a52 #168a96 #30bcc8 #88e0e8
  - metal (buckles, buttons, clasps): yellows  #6a5a0c #b09818 #e0c830 #f8ec90
  - white cloth (cravat, cuffs, shirt frills): #8a8a94 #b8b8c0 #dcdce0 #f8f8f8
  - skin: only the guide's skin colours.  Outlines and darkest creases: #24161f.
  Nothing else. The odd colours are intentional; judge the drawing by its shapes and shading.

## Designs
- o1 "wayfarer": hip-length belted jacket (main) with rolled sleeves over a shirt (second), short shoulder
  cape pinned with a clasp that hangs to the mid-back (accent), sash with two hanging ends at one hip
  (accent), slim trousers (second), cuffed ankle boots, a diagonal satchel strap with a pouch at the hip,
  metal buckle and clasp.
- o2 "frock coat": knee-length open coat with wide lapels and big turned-back cuffs (main, cuffs white),
  buttoned waistcoat (second) with metal buttons, white cravat, wide belt with a metal buckle, trousers
  (second), heeled boots to mid-calf, trim along the coat hem (accent).

## Order of work
1. Do the idle sheet first: `out/<id>-idle.png`.
2. Then the three walk sheets, each as an edit of its guide WITH your finished idle sheet attached as the design
   reference: `out/<id>-walk-side.png`, `-walk-front.png`, `-walk-back.png`.
Save raw results (no shrinking, palette snapping or cleanup). Keep rejected attempts in `out/rejected/`.
Write `out/NOTES-<id>.md` with honest weaknesses.

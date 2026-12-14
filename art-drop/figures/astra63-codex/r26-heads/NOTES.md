# r26 town heads

[View the contact sheet](heads-sheet.png) · [Browse the layers](heads/) · [Palette ramps](ramps.json)

Each group on the sheet reads front, right profile, back. The three chips beside a name show the lit skin, lit hair and light iris colours. The bottom row repeats all 27 views in reading order at 1×. Its first 96×128 cell starts at (216, 1320). The 4× previews use columns 6–89 and rows 22–121 of the same composites. Only the preview margins and lower torso are cropped.

| ID | Design | Skin | Hair | Iris |
|---|---|---|---|---|
| bram | Elder with receding waves and a forked beard | sand | pewter | tide |
| ines | Rolled high bun, brass stick and temple curls | umber | coffee | amber |
| nell | Flared bob, blunt fringe and paired slides | alabaster | damson | fern |
| rhea | Deep side part and shoulder waves | copper | russet | fern |
| oren | Dense curls and short nape | ebony | mulberry | amber |
| silas | Swept crop and upturned forelock | ochre | midnight | tide |
| pip | Child with a double cowlick | sand | straw | river |
| tess | Child with high puffs and a curled fringe | umber | chestnut | river |
| lark | Child with parted bangs and tied plaits | copper | walnut | earth |

## Assembly

Each file in `heads/<id>/<view>/` is a full 96×128 indexed PNG. Use the same origin for every part. Coordinates are zero-based, increasing right and down. Register the neck at **(48, 88)**. The uninterrupted neck reaches row 100 across columns 40–56 inclusive.

1. Paste `hair_rear` behind the body. An empty file means that view needs no separate underlayer.
2. Place the body without the old head. The sheet keeps the guide’s shoulder islands at rows 88–91 and the body from row 92 down. It remaps the original five opaque colours to slots 1–5.
3. Paste `face`, then **one** of `eyes` or `eyes_blink`. Both eye files are transparent in back view.
4. Overlap the end of the neck with the collar. For the mannequin, paste the opaque guide pixels again from row 92 down. This hides the stub’s bottom outline.
5. Paste `hair_front` last. It includes Bram’s beard, the visible hair in back view and any locks that cross the collar.

Keep indices unchanged until after stacking, then select one palette for the whole character. If the renderer works in RGBA, apply the same palette to every part before compositing. Use nearest-neighbour sampling.

## Slot table

`ramps.json` gives each group a numeric `start` and named lists under `ramps`. Read each list in ascending slot order. Skin and hair have four steps from shadow through body and light to highlight. The smaller groups retain the method’s slot widths. The sheet uses six skin ramps, nine of the ten hair ramps and all five iris pairs. Reserve pewter for adults.

| Indices | Group | Contents |
|---|---|---|
| 0 | transparent | Only transparent index |
| 1 | ink | Fixed deep aubergine, contours, pupils and lids |
| 2–5 | skin | Six ramps from alabaster to ebony |
| 6–9 | hair | Ten ramps, also used for brows and facial hair |
| 10–11 | iris | Five dark and light pairs |
| 12–14 | linen | Fixed three-step ramp, slot 14 for whites and glints |
| 15–17 | metal | Shadow, brass and glint for pins and ties |
| 18–21 | coat | Reserved for the body |
| 22–25 | trim | Reserved for the body |
| 26–28 | trousers | Reserved for the body |
| 29–32 | leather | Reserved for the body |
| 33–255 | unused | No sprite pixels assigned |

When fitting existing clothes, keep the body’s wardrobe colours in slots 18–32. The included wardrobe choices only reserve these addresses.

## Drawing and checks

`draw_heads.py` plots integer spans, polygons, lines and points in an 8-bit index buffer at final size. Skull spans were measured against the three native guides. Each view has its own drawing. Paired facial features use mirrored coordinates about the centre between columns 47 and 48. Children share the skull registration and have rounder cheeks and taller, wider eyes. Locks use a dark mass, lit planes and narrow warm accents from the upper left.

Each part receives its own one-pixel exterior ink rim from its four neighbours. The composer pastes through a binary mask. No generated layer is resized. Only the large sheet cells are enlarged.

Run from the folder containing `BRIEF.md`. The two scripts use NumPy, Pillow and SciPy and read the native guides in `ref/`.

```sh
.venv/bin/python -B out/draw_heads.py
.venv/bin/python -B out/verify.py
```

The verifier reloads 135 PNGs and checks the palette, alpha, connected interiors, closed ink, empty layers, guide edges, neck coverage, eye details and blink differences. It measures each skull edge against the guide’s central run from row 54 through 91. Maximum deviation is one pixel. It rebuilds 324 shoulder composites across nine heads, three views, two eye states and six skin tones. It also checks the sheet against the saved layers at both scales.

## Editing limits

- Each eye layer carries the matching skin from the forehead down to the jaw. This gives both eyes and brows a single closed silhouette with the ink following the head and chin. Keep it paired with its own face. If you edit a cheek, nose or mouth directly in just the face PNG, the eye backing can cover the change. Edit `face()` and rebuild to propagate it to both frames.
- The guide leaves little room for differences in jaw shape or age. At 1×, the children’s proportions read most clearly from the eyes, cheeks and hair. The one-pixel iris accents are subtle on dark palettes.
- Bram’s moustache obscures much of his mouth. In profile, the near plait and puff hide their far counterparts. Those overlaps are fixed in the drawings.
- The collision checks use the supplied mannequin. A tall coat collar or large shoulder piece may need different overlap with the beard, braids or long waves.

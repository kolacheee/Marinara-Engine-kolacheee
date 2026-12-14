# Townsfolk

Open [the roster](roster.png) for the twenty front idles. The lower strip shows looks 1 and 20, each walking towards the camera, right and away. [The walking preview](walk.gif) loops looks 1, 8, 7, 2, 17 and 20 in that order. The durations are 160, 140, 160 and 140 ms. Both previews show each art pixel as a 3×3 square on mid grey.

## Make a character

Run these examples from the folder containing `BRIEF.md`. The composer needs Python and Pillow. It reads the saved layers directly.

```sh
.venv/bin/python out/compose.py --help
.venv/bin/python out/compose.py --age child --style page --eyes round \
  --outfit petal --skin chestnut --hair flax --iris leaf \
  --coat iris --trim parchment --trousers sea --leather cherry -o out/child.png
.venv/bin/python out/compose.py --look 5 --view left --frame walk2 --scale 3 -o out/step.png
```

With no view specified, the output is a full 672×384 RGBA sheet at native scale. Use `--look 1` through `--look 20` to start with a saved recipe and override any choices. In Python, each entry in [looks.json](looks.json) can be passed directly to `compose(**recipe)`. Use `cell(sheet, 'side', 'blink')` to extract a single pose. The optional `left` view mirrors the right-facing profile.

## Choices

| Part | Options |
| --- | --- |
| Hair silhouette | `quiff` swept forelock, `page` pinned bob, `coils` short curls, `knot` high bun, `ties` low bunches, `mane` long waves |
| Eyes | `keen` or `round`, with five iris colours |
| Skin | `porcelain`, `peach`, `honey`, `umber`, `chestnut`, `ebony` |
| Adult outfits | `duffle` hood and toggles, `post` courier satchel and scarf, `harvest` laced bodice and woven hem, `vesper` split robe with a wind rose |
| Child outfits | `patch` crossed braces and patched breeches, `petal` scalloped collar and embroidered apron |

The hair palette has nine ramps. Only adults can select `pearl`. The child body has narrower shoulders, a shorter torso, shorter arms and legs, and its own stride and wrist positions. The large head and the freckled cheeks help keep the children recognizable in the crowd.

## Drawing and layer order

I drew shapes, contour steps, folds and highlights with integer coordinates in [draw.py](draw.py). The light comes from above left. Each hairstyle has distinct drawings for the three views. The pose code places shoulders, elbows, wrists, hips, knees and ankles, then draws the clothing around those points. In profile, the far leg is darker and the passing foot lifts behind the planted foot. From the front and back, the advancing leg changes depth through the height and shading of the boots. The contact frames lower the torso and the passing frames lift it.

Each PNG in [layers/adult](layers/adult) or [layers/child](layers/child) is a palette-indexed 7×3 sheet. Stack the following layers with normal alpha compositing, bottom first.

1. For `mane` or `ties`, use the matching `under_*.png` for hair behind the body.
2. `body.png` supplies the bare base, face, neck and hands.
3. One `outfit_*.png` supplies the full outfit, shoes and accessories. The visible skin is cut out so it comes from the body, even when a hand crosses the coat.
4. One `eyes_*.png` includes the lids, brows, whites and irises.
5. The matching `hair_*.png` finishes the silhouette and fringe.

[ramps.json](layers/ramps.json) maps each material to a starting palette index and named lists of colours from shadow to highlight. Index 0 is transparent. The opaque slots are ink 1, skin 2–5, hair 6–9, irises 10–11, linen 12–14, brass 15–17, main fabric 18–21, trim 22–25, trousers or stockings 26–28 and leather 29–32. Brows use hair colours. The eyes share ink and the lightest linen with the rest of the sprite. Keep slot positions intact when editing indexed PNGs. To add a dye, add a named ramp of the same length to that material in the JSON file.

## Atlas and rebuild

[folk.png](folk.png) is 6720×3072 with binary transparency. Each look occupies 1344×768. Looks run left to right, five across, with 15 adults followed by five children. For zero-based look number `i`, column `f` and row `v`, the pixel origin is `((i % 5) * 1344 + f * 192, (i // 5) * 768 + v * 256)`. Crop 192×256. Each texel in the original 96×128 cell becomes a 2×2 square. The bottom of the grounded sole is on art row 124, atlas cell rows 248–249, counting from zero.

- Columns run idle, breathe, blink, walk1, walk2, walk3, walk4. The back blink repeats idle.
- Rows run front, right-facing side, back.
- The walk alternates contact, passing, opposite contact and opposite passing.

```sh
.venv/bin/python out/compose.py --build
.venv/bin/python out/verify.py
```

The build shuffles balanced pools of layer choices and coordinated dye pairs. The selected seed, 10325, gives 20 different hair and outfit pairings. A different `--seed` with `--build` replaces the atlas, previews and saved recipes. To regenerate all the indexed art and the original palette file from the drawing source, run `.venv/bin/python out/draw.py` before building. This overwrites manual edits to those layers and ramps. Drawing also needs NumPy. Verification needs NumPy and SciPy.

## Checks and limitations

I reviewed all 420 cells at 1× and 3×, then checked reduced previews at town scale. The included verifier checks 1,512 combinations of outfit, hairstyle, eye shape, view and frame. It checks the baseline, shoe separation, connected silhouettes, continuous neck and jaw, and agreement between the saved layers and the drawing source. It also compares the atlas, roster and each decoded GIF frame with the composer output. The supplied looks use 30–32 opaque colours each. Including motion and hairstyle, heights range from 89 to 96 pixels for adults and 70 to 76 for children.

- Each age has one build. The characters share a face structure, and the complete outfits keep sleeves, footwear and accessories together.
- The four-step loop has a pronounced bob. Skirts hide much of the knee movement. Long hair covers part of the collar and back embroidery.
- Mirroring the profile also reverses the satchel, hairpins and lighting.
- Small iris colours, freckles and stitches can disappear at 45–60 pixels. The reduced-size checks used a neutral background. The actual town camera, lighting and texture filtering still need an in-engine check.

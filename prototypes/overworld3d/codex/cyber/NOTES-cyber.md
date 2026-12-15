# Set B — cyberpunk textures

Delivered 14 native-size RGB textures, three review sheets, one deterministic Python generator, and this inventory. Only `cyber/` and `gen/cyber_textures.py` were written. All generated filenames use `cyber_`; this notes filename is the explicitly requested exception. No commits, pushes, branches, dependency installs, app changes, or concept art.

## Generation and verification

Run from the clone root:

```sh
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/cyber_textures.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/cyber_textures.py --check
```

The generator writes only its 17 named PNGs under `cyber/`; it does not overwrite this notes file. `--check` rebuilds in memory, compares all stored PNG pixels and formats, and writes nothing. Python 3.15.2, Pillow 13.0.0, numpy 2.5.5 were used. No random seed is needed: all geometry and wear marks are authored integer coordinates. The script works independently of the current working directory.

Verified requested sizes and RGB format, explicit palette membership, pixel-identical opposite edges on all five repeatable maps, exact 1-pixel neon halos, no solid 2x2 neon tube blocks, and exactly 25 illuminated windows in the 100-window megablock. Independent rebuilds matched pixel-for-pixel. In-memory negative controls proved that the validator rejects a broken edge, extra halo pixel, off-palette color, altered lit-window count, and wrong dimensions. `--check` also verified the three review sheets against their generated pixels.

Inspected all three reference screenshots before drawing, plus the plaster, terracotta roof, wallstone, rusty corrugated metal and concrete textures. Reviewed the outputs at 8x nearest-neighbour beside `plaster_cream.png`, `roof_terra.png` and `corr_rust.png`, and as repeated grids. Reduced puddle reflections to three tones after the first visual pass; added sparse roof scuffs and a few unlit container windows. No blur, antialiasing, resampling, gradients or noise dither are used in native textures. Review sheets use nearest-neighbour enlargement; crops of existing reference artwork are clearly labelled.

Repository application checks (`pnpm install`, `pnpm check`, browser smoke, CodeRabbit) were not run for this isolated texture delivery. No application files or dependencies changed, and running the installation workflow would exceed the requested write scope.

## Decisions and remaining uncertainties

- Building scale: megablock has ten storeys in 64 pixels; container stack has five in 32 pixels. Storeys alternate 6–7 pixels, with 3x2-pixel window panes. At 24 texels per world unit, the tile footprints are 2.667 x 2.667 units and 2.667 x 1.333 units respectively, giving an average 0.267-unit storey.
- Physical materials use short, cool-shadow / warmer-light ramps. A composite facade contains multiple materials, so its total palette exceeds six colors: the 3–6-tone limit is applied per material, not to the whole composite. Color counts appear in the inventory below. Ambient surfaces stay muted; warm and cyan windows provide the accents.
- `facade_mega`, `facade_stack`, `grate`, `asphalt_wet`, and `roof_tech` repeat on both axes with exactly matching boundary pixels. Structural joints may become two pixels wide across the join. Opposite-edge equality is authored, not produced by blurring, mirroring or stretching.
- Six neon signs use invented geometric glyphs, not words or brands. Each has a literal black background, a hard 1-pixel halo and a 1-pixel tube with tiny brighter joints. Hologram subjects are a profile portrait, a bottle and a high-top shoe; each uses cyan/magenta scanlines.
- Neon and hologram images are single panels and should clamp on both axes. Holograms are opaque RGB on black, since alpha was not requested for Set B. If transparent holographic planes were intended instead, that needs a later variant.
- Roof hardware is drawn orthographically from above. Circular shapes are dish mounting bases, not perspective dishes. Roof units have only 1-pixel edge accents; no baked cast shadows.
- Still unverified: application of these files to actual 3D meshes, final UV orientation/repeat values at 24 texels per unit, and bloom/emission balance under the prototype lighting. No runtime integration or separate emissive masks are included. Review images are visual inspection aids, not runtime textures.

## File inventory

Paths are relative to `prototypes/overworld3d/codex/`. Sizes are exact bytes; dimensions are native pixels. This inventory includes itself. If the generator is edited or rerun with a different Pillow version, refresh byte sizes before merging these notes.

| File | Dimensions | Bytes | Colors | Description |
| --- | --- | ---: | ---: | --- |
| `cyber/cyber_facade_mega.png` | 64x64 | 767 | 11 | Megablock, 100 windows / 25 lit, service vents and cables. |
| `cyber/cyber_facade_stack.png` | 64x32 | 851 | 17 | Five rows of patched, corrugated container homes. |
| `cyber/cyber_neon_pink.png` | 32x16 | 259 | 4 | Pink abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_neon_cyan.png` | 32x16 | 274 | 4 | Cyan abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_neon_amber.png` | 32x16 | 268 | 4 | Amber abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_neon_green.png` | 32x16 | 262 | 4 | Green abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_neon_violet.png` | 32x16 | 286 | 4 | Violet abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_neon_red.png` | 32x16 | 270 | 4 | Red abstract tube glyphs; black-backed single sign. |
| `cyber/cyber_holo_ad_face.png` | 32x48 | 534 | 7 | Cyan profile portrait with magenta hair and scanlines; single. |
| `cyber/cyber_holo_ad_bottle.png` | 32x48 | 526 | 7 | Cyan product bottle, magenta label and scanlines; single. |
| `cyber/cyber_holo_ad_shoe.png` | 32x48 | 476 | 7 | Cyan high-top shoe, magenta sole and scanlines; single. |
| `cyber/cyber_grate.png` | 32x32 | 209 | 5 | Steel floor grating with open dark slots and bolted supports. |
| `cyber/cyber_asphalt_wet.png` | 64x64 | 599 | 8 | Dark road, stepped puddles, restrained cyan / warm glints. |
| `cyber/cyber_roof_tech.png` | 64x64 | 1000 | 11 | Top-down membrane roof, AC fans, ducts, pipes and dish bases. |
| `cyber/cyber_review_surfaces_x8.png` | 1624x900 | 19133 | — | All five surfaces at 8x beside labelled plaster, roof and rust reference crops. |
| `cyber/cyber_review_signs_x8.png` | 848x812 | 9012 | — | Six neon signs and three holographic advertisements at 8x. |
| `cyber/cyber_review_tiling.png` | 1624x1140 | 32959 | — | Five repeated surfaces at 4x plus plaster/roof reference crops at 8x. |
| `gen/cyber_textures.py` | — | 23524 | — | Deterministic Pillow/numpy generator, palette constants, review sheets and read-only validation. |
| `cyber/NOTES-cyber.md` | — | 7027 | — | Complete inventory, regeneration commands, decisions and verification limits. |

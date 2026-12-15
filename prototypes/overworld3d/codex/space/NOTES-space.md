# Set C: space opera

Completed only Set C. There are 16 delivery textures, seven review PNGs, one
validation JSON, one generator and this note: 26 files. All texture basenames use
`space_` as requested; `NOTES-space.md` is the explicitly requested exception.
No commits, pushes, branches, shared notes or engine integration changes were made.

## Reproduce

Run from the clone root with the supplied environment:

```bash
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/space_generate.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/space_generate.py --check
```

The first command overwrites only this generator's 24 named PNG/JSON outputs in
`codex/space/`. It does not update this inventory. The second command writes nothing.
The `-B` flag prevents Python cache files. Tested with NumPy 2.5.5 and Pillow 13.0.0.
Seeds and palettes live in the generator. No downloaded art, image tool, blur,
anti-aliasing or dithering was used for the textures. Review-sheet labels may use
font anti-aliasing; all enlarged texture pixels use nearest-neighbour sampling.

## Decisions and reference review

- Inspected `assets/m/plaster_cream.png`, `roof_terra.png`, `wallstone.png`,
  `corr_rust.png`, `concrete.png`, and all three `codex/shots-ref/` screenshots
  before generating. Cream, terracotta, slate and subdued teal tie the set to
  those references. The material review includes 32x32 reference crops at x8.
- Every delivery texture has at most six distinct RGB/RGBA entries. Nebulae and
  the ring use three visible colours/alpha levels plus fully clear pixels.
  Terrain boundaries select flat colours directly; there are no smooth colour
  gradients or baked sunlight on the delivery textures.
- Planets use 128x64 equirectangular maps, north at image top. Longitude endpoints
  match exactly. Both polar edge rows are uniform and share a material, so even
  the requested top/bottom match holds without a seam or a fan of noisy pole pixels.
  Desert poles are pale salt; rocky worlds use their base rock at both poles.
- Hull faces use one-pixel details and 2x2 windows for the stated 24-texel density.
  Light and dark hulls share panel geometry. Star brightness uses exactly three
  colours, with four deliberately rare 2x2 stars and very faint stepped dust.
- The 128x8 ring is an annulus strip: U goes around the planet, V goes radially
  outward. Its transparent inner/outer rows match, with a transparent division
  between its two main bands. Alpha values are 0, 72, 128 and 168.
- Nebula A is teal; B is dusty violet/rose. Alpha values are 0, 56, 100 and 140.
  Both repeat in U and V. Transparent RGB is zero; checkerboards appear only in
  review sheets. The actual texture PNGs retain straight RGBA transparency.
- Visual revisions replaced overly regular ice fissures, reduced dust contrast,
  made nebula wisps more continuous and corrected review-sheet overlaps.

## Validation and remaining uncertainty

- `--check` passed for all 16 textures: exact inventory, required dimensions/modes,
  3-6 palette entries, exact U/V edge equality, uniform pole rows, alpha levels,
  and equality with a fresh in-memory build.
- A second generation reproduced all 24 generated PNG/JSON files byte-for-byte.
  In-memory negative controls confirmed rejection of wrong dimensions, modes,
  extra palette colours and broken seams. A connected-component check confirmed
  157 isolated one-pixel stars and four complete 2x2 squares.
- Inspected all seven review sheets, including x8 flat maps, repeated surfaces,
  alpha over checker/sky, reference swatches and four sphere views per planet.
  Lighting on `space_review_spheres.png` exists only in that preview.
- Not tested inside the running engine: actual UV orientation, exposure, bloom,
  transparency sorting and readability at the final camera distance still need
  an integration pass. Use nearest-neighbour texture filtering. Hull lights and
  lava are colour maps; glowing emission requires material configuration.
- Ring UV orientation was not specified in the brief, so the convention above is
  the chosen assumption. Preview sphere lighting is illustrative, not the exact
  engine lighting. Tiny stars and fissures can disappear if heavily minified.
- Repository-wide `pnpm install`/`pnpm check` were not run because they write
  outside the two allowed folders; validation was scoped to these art assets.

## File inventory

Paths are relative to this note. Sizes are exact bytes at handoff; PNG dimensions
are width x height. Files beginning `space_review_` are inspection sheets, not
runtime textures. The note's own byte count includes this inventory.

| File | Bytes | Dimensions / mode | Description |
| --- | ---: | --- | --- |
| `space_planet_terran.png` | 1269 | 128 x 64 RGB | Olive continents, teal shelf seas, dry interiors and cream polar ice. |
| `space_planet_desert.png` | 1488 | 128 x 64 RGB | Ochre dune belts, terracotta basins, cool rock and pale salt poles. |
| `space_planet_ice.png` | 1922 | 128 x 64 RGB | Pale ice provinces with thin blue fractures along spherical plates. |
| `space_planet_lava.png` | 2303 | 128 x 64 RGB | Charcoal crust with branching terracotta, orange and warm gold lava rifts. |
| `space_planet_barren.png` | 1538 | 128 x 64 RGB | Muted stone provinces and twelve spherical impact craters with narrow rims. |
| `space_planet_gas_a.png` | 970 | 128 x 64 RGB | Warm cream, ochre and dusty rose gas bands with two oval storms. |
| `space_planet_gas_b.png` | 964 | 128 x 64 RGB | Cool slate, teal and cream gas bands with violet storm eyes. |
| `space_planet_ocean.png` | 1026 | 128 x 64 RGB | Deep blue ocean, teal shallows, tiny sand islands and polar ice. |
| `space_ring.png` | 137 | 128 x 8 RGBA | Transparent radial ring bands with a clear division; U angle, V radius. |
| `space_hull_light.png` | 322 | 32 x 32 RGB | Warm light metal panels, one-pixel seams/bevels/rivets and a service hatch. |
| `space_hull_dark.png` | 316 | 32 x 32 RGB | Slate metal version of the light hull, sharing the same panel layout. |
| `space_hull_lights.png` | 294 | 32 x 32 RGB | Dark hull with two warm window strips; each window is 2x2 pixels. |
| `space_solar.png` | 157 | 32 x 16 RGB | Indigo solar cells with thin steel busbars and panel separators. |
| `space_starfield.png` | 1554 | 128 x 128 RGB | Black-navy sky, very faint dust, 157 single-pixel stars and four 2x2 stars. |
| `space_nebula_a.png` | 1811 | 128 x 128 RGBA | Teal wisps with three discrete colour/alpha levels and transparent voids. |
| `space_nebula_b.png` | 2334 | 128 x 128 RGBA | Dusty violet and rose wisps with three discrete colour/alpha levels. |
| `space_review_planets_1.png` | 38088 | 2108 x 1140 RGB | Unlit x8 maps for terran, desert, ice and lava planets. |
| `space_review_planets_2.png` | 30044 | 2108 x 1140 RGB | Unlit x8 maps for barren, both gas giants and ocean planets. |
| `space_review_spheres.png` | 65213 | 1180 x 950 RGB | All eight maps sampled on spheres at four longitudes; preview-only lighting. |
| `space_review_materials.png` | 32770 | 1220 x 1110 RGB | x8 hull/solar/ring comparison with reference crops and a 2x2 hull repeat. |
| `space_review_starfield.png` | 23516 | 1596 x 1160 RGB | x8 starfield inspection and a 2x2 repeat at x2. |
| `space_review_nebula_a.png` | 43528 | 1596 x 1160 RGB | x8 teal nebula on checker, 2x2 repeat and compositing over the starfield. |
| `space_review_nebula_b.png` | 48384 | 1596 x 1160 RGB | x8 violet nebula on checker, 2x2 repeat and compositing over the starfield. |
| `space_validation.json` | 4359 | JSON | Dimensions, modes, palette counts, edge results and SHA-256 hashes of raw pixels. |
| `../gen/space_generate.py` | 19079 | Python | Deterministic NumPy/Pillow generator, review sheets and read-only --check validation. |
| `NOTES-space.md` | 7961 | Markdown | Set C inventory, byte sizes, reproduction commands, decisions and verification limits. |

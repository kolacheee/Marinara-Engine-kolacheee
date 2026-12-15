# Set C: space opera

16 delivery textures with the plain names from `BRIEF-textures.md`, 35 review
PNGs, `space_validation.json`, this note, and the sole generator
`../gen/space_generate.py`. Review PNGs are inspection aids, not runtime assets.

All writes in this round were confined to `codex/space/` and
`codex/gen/space_generate.py`. No commits, pushes, branch changes, engine changes,
or edits to another set or shared notes were made.

## Reproduce

Run from the clone root with the supplied environment:

```bash
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/space_generate.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/space_generate.py --check
```

The first command regenerates the 16 textures, 35 reviews and validation JSON.
The second writes nothing and compares all 52 generated files, including PNG
encoding and JSON contents, byte-for-byte with a fresh in-memory build. It also
rejects missing or unexpected PNG/JSON files, including old prefixed deliveries.
The note is maintained separately. `-B` prevents Python cache files.

The small isometric compositor is included in the same generator to keep all
space code in one owned file. To regenerate just the requested box sheet:

```bash
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/space_generate.py --box-only
```

Verified with NumPy 2.5.5 and Pillow 13.0.0. The palettes and seeds are in the
script. Delivery pixels use direct palette selection at native resolution, with
no blur, anti-aliasing, dithering or baked scene lighting. Review labels may use
font anti-aliasing; all texture enlargements and projected UV samples use nearest
neighbour sampling.

## Polish round

This section records round 1. Its hull/solar descriptions and 21-lit-window count
are superseded by **Polish round 2** below; the planet and sky work is unchanged.

### Review and changes

Inspected all three `codex/shots-ref/` screenshots. Rendered and visually inspected
every texture at x8 alongside x8 crops of `plaster_cream.png` and `roof_terra.png`,
and every texture tiled 3x3 at x4. Re-inspected the revised textures, repeats,
planet spheres, box projections and nebula/starfield composites after generation.

The weakest six of sixteen were `hull_light`, `hull_dark`, `hull_lights`,
`planet_ice`, `nebula_a` and `nebula_b`. All six were revised, plus three related
improvements discovered during the review:

| Texture(s) | Problem observed | Final change |
| --- | --- | --- |
| `hull_light`, `hull_dark` | High-contrast continuous bevels looked like oversized masonry; the large repeated central hatch drew too much attention. | Lower-contrast single-pixel joints, short bevel accents, smaller offset service plates and shared deck geometry. Light metal is warmer and closer to the plaster reference. |
| `hull_lights` | Window rows were 16 texels apart, which gave a two-storey box only one window row. | Five decks per 32-texel repeat: pitches 6, 7, 6, 6, 7. Windows remain 2x2; 21 are lit and four are unlit, breaking the uniform marquee pattern. |
| `planet_ice` | Complete straight-edged plate outlines made the sphere look like a polygon ball. | Bent, fewer plate boundaries, quieter dark fissures and broad frost regions that interrupt the outlines. Checked at four longitudes. |
| `nebula_a`, `nebula_b` | Repeated diagonal ribbons made the tiling obvious. | Warped branching clouds with smaller wisps and voids. A second iteration reduced the broad bright blobs; the brightest level occupies about 5% of each map. Kept three visible colour/alpha levels. |
| `solar` | Bright doubled grid bars overwhelmed the hull at small scale. | Fine blue cell joints, a restrained single-pixel busbar and sparse connectors. Rechecked as the roof of both light and dark hull boxes. |
| `planet_lava` | The same straight plate construction made rifts overly geometric. | Applied the curved plate construction, with fewer, less rigid boundaries and broad cooled crust. |
| `planet_ocean` | The previous island threshold produced no sand pixels, contrary to the earlier inventory description. | Lowered the threshold to expose a small sand island within the shallow shelf; the world remains overwhelmingly ocean. |

The terran, desert, barren and gas maps, ring and starfield retained their pixels
after review. Their broad landforms, restrained colours, intentional gas bands,
radial ring bands and sparse stars read well for their intended use.

All sixteen deliveries were renamed without `space_`; the prefixed PNGs and
seven superseded review sheets were removed. The generator, labels and validation
manifest now refer to the plain delivery names. Nothing outside this set needs
to be edited to reproduce it.

### On-model scale check

`review_on_box.png` shows all three hulls on two visible faces with a textured
top, beside the plaster/terracotta reference box. Light and dark hull boxes use
`solar` on top; the windowed hull uses `hull_dark` as its roof. Set C has no
separate roof asset, so these are the chosen station roof materials.

The top row is approximately the overview screenshot's building scale: a
24x18-texel footprint and 13-texel wall height, corresponding to 1x0.75 world
units and two storeys at 24 texels/unit. Enlarged x4 copies, taller boxes showing
a full 32-texel wall repeat, and offset-UV examples expose detail and wrapping.
Exactly three face light levels are used: 1.00, 0.80 and 0.60. Lighting exists only
in this preview. The final windowed boxes clearly show two rows at two-storey
height, and the solar grid no longer overpowers the faces.

### Validation results

- Passed `--check` for the exact 16-texture inventory, required dimensions/modes,
  3-6 distinct RGB/RGBA entries, identical left/right and top/bottom edges,
  uniform planet pole rows, four alpha levels and zero RGB in clear pixels.
- Added a runnable scale regression to the generator: measures the rendered
  window pixels, checks five decks with cyclic 6-7-texel spacing, and checks
  each lit window is exactly 2x2. The JSON records the measured result.
- A second complete disk generation preserved all 52 generated files
  byte-for-byte. `--check` also verifies fresh encoded PNG and JSON bytes, not
  just raw pixel equality. The JSON lists every PNG's role, dimensions, byte
  length and SHA-256, plus raw pixel hashes for deliveries.
- In-memory negative controls rejected wrong dimensions, wrong mode, excessive
  palette entries, broken U and V seams, nonuniform poles, nonzero transparent
  RGB, three-pixel-wide/tall windows and a missing deck.
- Independent connected-component inspection confirmed 157 isolated one-pixel
  stars and four complete 2x2 stars.
- Reviewed the generator diff and ran scoped `git diff --check`. Repository-wide
  `pnpm install`/`pnpm check` were not run because their writes are outside the
  two allowed locations; verification was scoped to these Python/art outputs.

### Decisions and remaining uncertainty

- Hull scale inconsistency is resolved. All hulls share the same 6-7-texel deck
  rhythm; no space facade retains the old 16-texel window pitch.
- Planets are 128x64 equirectangular maps, north at the top. Longitude endpoints
  match; both polar edge rows are uniform and share a material. The horizontal
  bands in their repeated review sheets are the intentional polar regions of a
  complete globe, not a texture intended to cover a flat floor. On spheres,
  each map should wrap once around longitude and once from pole to pole.
- Ring UV orientation was unspecified. Retained the explicit convention:
  U around the planet, V from inner to outer radius, with clear inner/outer rows
  and a clear division between bands. Alpha is 0, 72, 128 and 168. This still
  needs to agree with the eventual annulus mesh's UVs.
- Nebula alpha is 0, 56, 100 and 140, with straight RGBA and zero clear-pixel RGB.
  The checkerboard is review-only. Exact U/V matching is verified, but a repeated
  128x128 sky pattern will still be recognizable over a large enough area.
- Not tested in the running engine. Actual UV orientation, exposure, bloom,
  transparency sorting and readability at the final camera distance remain an
  integration check. Use nearest-neighbour filtering. Hull lights and lava are
  colour maps; emission requires material configuration. Very small stars and
  fissures can disappear when minified. Box/sphere lighting is illustrative,
  not a claim about the engine's exact lighting or camera.

## Polish round 2

### Review and changes

The reviewer was right: round 1's shallow courses and staggered vertical joints
still read as stone bricks, particularly on the tall boxes. Replaced that layout
in `hull_light`, `hull_dark` and `hull_lights`. All changes remain in this folder
and `../gen/space_generate.py`; no commits or pushes were made.

- **Hull plating:** fixed major seam axes at x/y 2 and 20, with smaller service
  plates subdividing the same grid. The largest plate is 17x17 texels; plates
  now span multiple decks instead of forming a course per storey. Recessed
  seams are one texel wide. Sparse rivet rows, clipped-corner access hatches
  with hinges/latches, a vent grille, two small fittings, a short diagonal
  warning tab and a small stencil make the surface read as equipment casing.
- **Metal colours:** pale blue-grey for `hull_light`, gunmetal for `hull_dark`.
  Both use six flat colours with blue recesses and warmer silver highlights;
  the old beige light-hull palette is gone.
- **Lit hull:** continuous framed strips retain five decks at cyclic pitches
  6, 7, 6, 6, 7. Each strip has ten lit 2x2 panes with one-texel interior
  mullions and a three-texel frame at the repeat joint: 50 lit panes total.
  The first redesign cut the large hatch with glazing; a second iteration
  replaced it with a narrow service panel and fittings between the strips.
- **Solar:** aligned clipped-corner photovoltaic cells, thin internal fingers,
  one bus line per cell and a common collector. Removed the broad horizontal
  colour bands after the first iteration so the roof reads as cells rather
  than overlapping shingles. Five flat indigo/blue/steel tones.

Regenerated and personally inspected `review_on_box.png`, all three hull x8
reference sheets and 3x3 repeat sheets, plus both solar sheets. Inspected the
first redesign, corrected the clipped hatch/solar details, and inspected the
final versions. The small, enlarged, tall and offset-UV boxes now read as
station machinery and metal cladding; no running-bond masonry remains. The
solar cells remain visibly gridded on both light and dark station roofs.

### Validation

- Regeneration and read-only `--check` pass for all 16 textures, 35 reviews
  and 52 generated PNG/JSON files, including encoded byte equality, palette
  limits, dimensions/modes, exact U/V edges, poles and transparency.
- Extended the runnable hull check to measure two continuous one-texel major
  seams per axis, large plate spacing, all ten panes per strip and one-texel
  interior frames. Existing deck-pitch and 2x2-window checks still pass.
  `space_validation.json` records the measured axes and updated window count.
- Nine in-memory negative controls reject a shifted plate seam, an extra
  masonry course, a missing pane, a three-texel-wide window, a missing deck,
  broken U/V seams, wrong dimensions, and the previous round's actual hull.
- All twelve unrelated delivery textures remain byte-identical to their
  previous versions. Repeated disk generation preserves all 52 generated
  files byte-for-byte; `--box-only` agrees with the full build.
- Reviewed the scoped diff and passed scoped `git diff --check`. No temporary
  test files remain. Repository-wide install/check commands were not run:
  their writes exceed the two authorized paths, and this pass changes only
  the Python art generator and its outputs.

These are texture/preview checks, not an engine run. Final UVs, lighting,
emission and minification still need the integration check noted above.

## Delivery inventory

Paths are relative to this note. Exact PNG byte sizes and hashes are generated
in `space_validation.json` to avoid a manually maintained size inventory.

| File | Dimensions / mode | Description |
| --- | --- | --- |
| `planet_terran.png` | 128x64 RGB | Olive continents, teal shelf seas, dry interiors and cream polar ice. |
| `planet_desert.png` | 128x64 RGB | Ochre dune belts, terracotta basins, cool rock and pale salt poles. |
| `planet_ice.png` | 128x64 RGB | Pale ice provinces with curved, partly frost-covered blue fractures. |
| `planet_lava.png` | 128x64 RGB | Charcoal crust with curved terracotta, orange and warm gold rifts. |
| `planet_barren.png` | 128x64 RGB | Muted stone provinces and twelve spherical impact craters. |
| `planet_gas_a.png` | 128x64 RGB | Cream, ochre and dusty rose gas bands with oval storms. |
| `planet_gas_b.png` | 128x64 RGB | Slate, teal and cream bands with violet storm eyes. |
| `planet_ocean.png` | 128x64 RGB | Deep ocean, teal shallows, a small sand island and polar ice. |
| `ring.png` | 128x8 RGBA | Transparent radial bands with a clear division; U angle, V radius. |
| `hull_light.png` | 32x32 RGB | Pale blue-grey grid plates, rivets, access hatch, vents, fittings and warning tab. |
| `hull_dark.png` | 32x32 RGB | Gunmetal sharing the light hull's large plate grid and mechanical details. |
| `hull_lights.png` | 32x32 RGB | Dark plating, five continuous framed strips, 50 lit 2x2 panes and 6-7-texel deck pitch. |
| `solar.png` | 32x16 RGB | Clipped-corner indigo photovoltaic cells with fine fingers, bus lines and collector. |
| `starfield.png` | 128x128 RGB | Navy sky, faint dust, 157 one-pixel and four 2x2 stars. |
| `nebula_a.png` | 128x128 RGBA | Teal branching clouds and wisps with three visible ink/alpha levels. |
| `nebula_b.png` | 128x128 RGBA | Dusty violet/rose clouds and wisps with three visible ink/alpha levels. |

## Review and support files

For **each of the sixteen delivery basenames above**, the generator writes:

- `review_<basename>.png`: the entire texture at x8 beside both reference crops
  at the same x8 texel scale; alpha shown over a checkerboard.
- `review_tiled_<basename>.png`: a seamless 3x3 repeat at x4, without seam guides.

The remaining named files are:

| File | Purpose |
| --- | --- |
| `review_on_box.png` | Isometric hull/roof and reference comparison at small scale, enlarged, tall and offset-UV views. |
| `review_spheres.png` | All eight planet maps at four longitudes, preview-only three-step lighting. |
| `review_sky.png` | Both nebulae composited over the starfield at x4. |
| `space_validation.json` | Delivery checks, measured hull scale and complete generated PNG manifest with hashes. |
| `../gen/space_generate.py` | Deterministic generator, review/box compositor and read-only `--check`. |
| `NOTES-space.md` | Reproduction, polish decisions, validation, inventory and integration limits. |

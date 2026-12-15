# Set A — modern texture handoff

Completed 2026-12-15. All 20 requested modern textures are included. There are 30 files in this handoff: 20 runtime PNGs, seven review PNGs, one manifest, one generator and this note. Only `codex/modern/` and `codex/gen/modern_generate.py` were written. All names use `modern_` except this explicitly requested `NOTES-modern.md`. No branches, commits, pushes, shared notes, runtime integration or other sets were changed.

## Rebuild and check

From the clone root, using the supplied environment (Pillow 13.0.0, NumPy 2.5.5):

```bash
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/modern_generate.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/modern_generate.py --check
```

The first command recreates the 20 textures, seven review sheets and manifest in `modern/`. It does not update this manually maintained note. The second command validates in memory and against the saved runtime PNGs without writing. `-B` prevents Python cache files. Generation uses integer rectangles, wrapping coordinates, explicit palettes and fixed placements; it has no random source, image-generation dependency or external downloads.

## Decisions and uncertainties

- Inspected all three `shots-ref/` screenshots, the material dimensions/palettes, and the original plaster, terracotta/brown roof, concrete, corrugated rust and wallstone textures. Compared every finished texture at exactly x8 with 32x32 source crops of `plaster_cream.png` and `roof_terra.png`. The original reference files are untouched.
- Muted cream, slate blue, warm brick, sage and ochre were chosen to sit beside the existing houses. Shadows lean cooler and lights warmer. Each material uses 3–6 approved tones; combined facades/shopfront/parking naturally use more colours because they contain several materials. `modern_manifest.json` lists those materials, palette hex values, actual colour counts, dimensions, byte sizes and SHA-256 hashes.
- All runtime maps are opaque RGB PNGs. They contain flat orthographic pixel artwork with no antialiasing, resampling, blur, continuous gradients or noise dither. Tiny gravel/grass/aggregate marks are deliberately placed clusters. The previews include labels and are review artifacts, not runtime maps.
- Use nearest-neighbour sampling. All textures repeat in both directions except `modern_shopfront.png`, which is a single 64x16 face intended to clamp. Tile joins preserve the natural pattern period: opposite border pixels are not mechanically duplicated, which would double the lap-siding rows, mortar or seams. All 19 repeatable textures were visually checked in unmasked 3x3 neighbourhoods. Repeating asphalt patches remain recognizable on very large expanses; their contrast was reduced after review.
- **Scale conflict in the brief:** the explicit brick facade requirement of two 16-texel storeys in a 64x32 image cannot also represent a 0.26-world-unit storey at 24 texels/unit (6.24 texels). Kept the explicit 16px brick layout. Office and concrete facades use 8px storey modules, the closest divisor of 32 to the general 6–7px guidance. These preserve storey alignment across repeat boundaries; glazing variation repeats over the full 32px height. All ordinary window panes are 3px wide (store displays are intentionally larger). This is an integration decision to revisit if exact global density is mandatory.
- At 24 texels/unit, the brick storey would be about 0.667 units and office/concrete storeys about 0.333 units. Mapping those to a 0.26-unit model storey instead requires about 61.54 and 30.77 source texels/unit respectively. Keep the 24-texel scale for plain building surfaces and choose facade UV scaling explicitly. The facade brickwork uses 4x2 courses, while the standalone brick materials use 8x4 courses, to fit the sash details.
- `modern_parking.png` has 16px bay pitch, opposed 20px-deep rows sharing a boundary baseline and a 25px clear aisle. Bay dividers continue across repeats; no arrows, words or road centre lines are baked in.
- `modern_car_paint.png` intentionally uses three neutral greys rather than a hue-shifted ramp so tinting stays clean. Its body is uniform; only a one-pixel panel seam and adjacent bevel differ. Crop columns 2–15 if a completely unbroken body is preferred.
- Office lit panes are warm diffuse colour only (six of 64 panes), with no separate emissive mask. Actual night emission, bloom, UV orientation and appearance under the diorama camera/lighting have **not** been tested in the running prototype. No model or loader files were changed.

## Verification

- Generator and read-only `--check`: passed all 20 inventory/dimension/RGB/palette assertions and saved-pixel comparisons.
- Pattern checks passed for two-pixel siding, brick course pitch, parking dividers/baseline/clear aisle, blank shop sign and neutral clean car body.
- Two consecutive complete generations produced byte-identical hashes for all 28 generated files, including previews and manifest. Independently checked every runtime PNG against its manifest dimensions, byte size, SHA-256 and colour count.
- In-memory negative controls confirmed that validation rejects an unapproved colour, a broken parking divider at a repeat boundary and a mark on the blank sign. No temporary test files were created.
- Visually inspected all x8 sheets and all repeat sheets. Revised the asphalt repair shape/contrast and container relief after inspection, then rechecked the affected sheets.
- Did not run `pnpm install`, `pnpm check`, application build or external review: this is an isolated art handoff, and those workflows can write outside the two authorized folders. The Python generator checks and visual asset review cover this deliverable; in-engine review remains outstanding.

## Files

Paths below are relative to this `modern/` directory. Sizes are bytes on disk; PNG dimensions are source pixels (or full review-sheet pixels).

| File | Dimensions | Bytes | Description |
| --- | --- | ---: | --- |
| `modern_siding_white.png` | 32×32 | 139 | Horizontal lap siding; exactly two texels per board. |
| `modern_siding_blue.png` | 32×32 | 139 | Horizontal lap siding; exactly two texels per board. |
| `modern_siding_yellow.png` | 32×32 | 139 | Horizontal lap siding; exactly two texels per board. |
| `modern_brick_red.png` | 32×32 | 272 | Staggered modern 8x4 brick courses with one-pixel mortar. |
| `modern_brick_brown.png` | 32×32 | 275 | Staggered modern 8x4 brick courses with one-pixel mortar. |
| `modern_facade_brick.png` | 64×32 | 533 | Two 16px storeys, eight 3px-wide sash panes per storey, cream frames and sills. |
| `modern_facade_office.png` | 64×32 | 400 | Curtain wall; 3px glass, 1px mullions; six of 64 panes lit warm. |
| `modern_facade_concrete.png` | 64×32 | 306 | Concrete apartments with ribbon glazing and alternating railed balconies. |
| `modern_shopfront.png` | 64×16 | 342 | Single storefront: blank sign, sage awning stub, display glazing and central door. |
| `modern_shingles_grey.png` | 32×32 | 337 | Staggered asphalt shingle strips with small tab cutouts. |
| `modern_shingles_brown.png` | 32×32 | 345 | Staggered asphalt shingle strips with small tab cutouts. |
| `modern_roof_flat.png` | 64×64 | 458 | Membrane roof, offset roll seams, two repairs and sparse gravel. |
| `modern_asphalt.png` | 64×64 | 447 | Muted road aggregate with a stepped resurfacing patch. |
| `modern_sidewalk.png` | 32×32 | 197 | Four 16px concrete slabs, expansion joints and restrained wear. |
| `modern_parking.png` | 64×64 | 527 | Repeating opposed white parking bays and a clear central aisle. |
| `modern_lawn.png` | 64×64 | 452 | Faint 16px mowing bands and a few clipped grass clusters. |
| `modern_container_red.png` | 32×16 | 132 | Shipping-container side, vertical 4px ribs and a top rail. |
| `modern_container_blue.png` | 32×16 | 127 | Shipping-container side, vertical 4px ribs and a top rail. |
| `modern_container_green.png` | 32×16 | 127 | Shipping-container side, vertical 4px ribs and a top rail. |
| `modern_car_paint.png` | 16×16 | 89 | Clean neutral tintable body panel with a one-pixel joint and bevel. |
| `modern_preview_surfaces_x8.png` | 1120×1540 | 40530 | Nearest-neighbour x8 comparison sheet with original plaster and roof reference crops. |
| `modern_preview_facades_x8.png` | 1120×940 | 30361 | Nearest-neighbour x8 comparison sheet with original plaster and roof reference crops. |
| `modern_preview_ground_x8.png` | 1120×1440 | 29404 | Nearest-neighbour x8 comparison sheet with original plaster and roof reference crops. |
| `modern_preview_repeat_1.png` | 1216×1336 | 25927 | 3x3 unmasked tile neighbourhoods at x2 for inspecting wrap joins. |
| `modern_preview_repeat_2.png` | 1216×1336 | 30181 | 3x3 unmasked tile neighbourhoods at x2 for inspecting wrap joins. |
| `modern_preview_repeat_3.png` | 1216×1336 | 23715 | 3x3 unmasked tile neighbourhoods at x2 for inspecting wrap joins. |
| `modern_preview_repeat_4.png` | 1216×496 | 9354 | 3x3 unmasked tile neighbourhoods at x2 for inspecting wrap joins. |
| `modern_manifest.json` | — | 11808 | Runtime asset inventory, palettes, repeat modes, storey sizes and integrity hashes. |
| `../gen/modern_generate.py` | — | 20682 | Deterministic NumPy/Pillow generator, review sheets and runnable validation. |
| `NOTES-modern.md` | — | 9509 | Handoff inventory, decisions, validation results and remaining scale/integration uncertainties. |

# Set A — modern texture handoff

Polished 2026-12-15. All 20 requested delivery textures now use the brief's plain names. The handoff contains 20 runtime PNGs, 24 review PNGs, `manifest.json`, `validation.json`, this note, and `../gen/modern_generate.py`. The prefixed delivery PNGs and superseded review sheets/manifest were removed.

All writes were limited to `codex/modern/` and `codex/gen/modern_generate.py`. No commits, index changes, pushes, branch changes, shared notes, other generators, or runtime integration were made.

## Rebuild and check

From the clone root, using the supplied NumPy/Pillow environment:

```bash
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/modern_generate.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/modern_generate.py --check
```

Generation creates all 46 generated files and immediately renders every PNG again in memory to verify byte identity. `--check` regenerates every PNG and both JSON files in memory, compares their exact bytes with disk, checks the inventory and structural assertions, and rejects leftover `modern_*.png` files. It writes nothing. The note is maintained manually. `-B` prevents Python cache files. The generator uses fixed integer placements and explicit palettes; it has no random source, image-generation dependency, or downloads.

`manifest.json` records dimensions, mode, palettes, material assignments, actual colour counts, repeat modes, storey sizes, byte sizes, and SHA-256 hashes. `validation.json` records the successful assertions, per-axis seam measurements, second-render result, and hashes for all 44 PNGs plus the manifest. The validation report itself is also byte-compared by `--check`.

## Polish round

Reviewed all three reference screenshots and every original texture at x8 beside 32x32 crops of `plaster_cream.png` and `roof_terra.png`. Generated and visually inspected all 20 maps in unmasked 3x3 neighbourhoods at x4. The shopfront repeat is explicitly diagnostic: it remains a single face, not a tiling asset.

The weakest group was seven textures: both shingles, asphalt, parking, flat roof, office facade, and concrete facade. Improved those seven, then improved the brick facade after inspecting the first box render: **eight of twenty textures changed visually**.

| Texture | What changed and why |
| --- | --- |
| `shingles_grey.png`, `shingles_brown.png` | Replaced the diagonal colour progression with deliberately varied courses. Reduced contrast and replaced identical bright notches on every tab with sparse mineral flecks. Roofs now read as shingle courses rather than diagonal bands or repeated teeth. |
| `asphalt.png`, `parking.png` | Removed the outlined badge-like repair. Added two quieter repairs of different proportions with short tar-seam fragments, reduced aggregate glints, and softened the palette. The parking markings remain continuous and its central aisle stays clear. |
| `roof_flat.png` | Narrowed membrane rolls from 32 to 16 texels, offset their end seams, softened seam contrast, and replaced outlined repairs with filled patches. Shifted its gravel placements away from the road's pattern. The roof reads as membrane rather than giant paving slabs. |
| `facade_office.png` | Replaced four 8px floors with five 6/7px floors, kept 3px panes, thinned floor joints, and reduced the systematic reflection pattern. Six of eighty panes are warmly lit. |
| `facade_concrete.png` | Uses the same floor boundaries as the office; glazing stays 3px wide. Repositioned balcony rails/posts and slabs to retain their silhouette within the shorter storeys. |
| `facade_brick.png` | Changed its underlying brickwork from 4x2 to 8x4 courses, matching the standalone brick materials. This removes the noisy miniature mortar pattern seen on the first box render. Its explicit two 16px storeys, sash windows, frames, and sills remain. |

Re-inspected the revised x8 sheets, the eight changed x4 repeat images, and the final box sheet. The twelve unchanged maps were already reviewed at both scales. All palettes retain the muted cream, slate, brick, sage, and ochre relationship to the existing houses. No extra wear/noise was added to the clean siding, containers, or tintable car panel merely to make them busier.

The small box compositor is part of `modern_generate.py` (`box_image` and `on_boxes`). It creates `review_on_box.png`: two visible wall faces and a textured top, nearest-neighbour sampling, and three constant face-light levels (100% roof, 84% front, 67% side). It covers all twelve building/container wall maps, all three roofs, the car panel, and a reference plaster/terracotta box. Each appears at native approximate screenshot scale and x2 inspection scale. Normal footprints are 32x20 texels at 24 texels/world unit; plain two-storey boxes are 13 texels tall. Facade boxes expose all 32 texture rows, making the intentional brick scale exception visible. The single shopfront maps its entire face to each wall; its horizontal UV density is consequently different. No extra windows, outlines, props, blur, or bloom disguise the source textures.

## Scale decisions and remaining uncertainties

- **Fixed:** office and concrete now share storey boundaries at rows 0, 6, 13, 19, 26, and 32. The cyclic heights are `[6, 7, 6, 7, 6]`, averaging 6.4 texels (0.267 world units at 24 texels/unit). Every floor lies within the brief's 6–7 texel target, including the wrap. Their ordinary panes remain 3px wide. A one-pixel difference between floors is necessary to fill 32 rows; both facades use the same sequence.
- **Fixed:** facade brickwork and standalone brickwork now share an 8x4 course size.
- **Deliberately retained brief exception:** `facade_brick.png` must show two 16-texel storeys. At the general 24-texel density that is 0.667 world units per floor, not 0.26. The box sheet displays that difference honestly. Mapping each brick floor to 0.26 units would require about 61.54 source texels/unit vertically. Its UV choice remains an integration decision; silently shrinking the explicit 16px layout would violate the brief.
- `shopfront.png` remains the explicitly requested 64x16 single ground-floor face, with a blank sign band and large display windows. Map the complete face with clamp sampling; do not infer a 6px vertical repeat or tile it up a tower. Its final model dimensions/UVs remain integration work.
- All runtime textures are opaque RGB diffuse maps. Warm office panes have no separate emissive mask. Actual engine UV orientation, camera calibration, lighting, night emission, and bloom have **not** been tested. The software boxes are a scale/palette check, not an engine screenshot.
- Asphalt repairs are now subdued but remain recognizable if one deliberately studies large repeated expanses. Architecture, seams, mowing bands, and parking bay rhythms intentionally repeat. No runtime variation system was added.
- `car_paint.png` deliberately retains three neutral greys for clean tinting. Columns 0–1 hold a one-pixel joint and bevel; columns 2–15 are an unbroken neutral body.

## Verification

- Passed inventory, exact size, RGB, palette membership, and 3–6-tone checks for each single-material map. Composite facades/shopfront/parking combine several separately limited materials.
- Passed structural guards for siding pitch, brick mortar, office/concrete floor alignment, 3px office panes, shingle courses, container ribs, membrane laps, lawn stripes, clear asphalt boundaries, parking dividers/baseline/aisle, blank shop sign, and neutral car body.
- Passed both-axis wrap-contrast checks on all 19 repeatable textures and visually inspected their x4 repeats. Opposite edge pixels are **not universally duplicated**: that would double mortar, roof seams, parking lines, and siding rows. Seam validation checks continuity of the repeating construction, not literal border equality. The contrast statistic is a screening check, supplemented by material-specific guards and visual inspection.
- Five in-memory negative controls were rejected: an unapproved colour, a missing parking divider at the wrap, a marked shop sign, a damaged concrete floor boundary, and a corrupted lawn edge. The lawn control exposed a gap in the contrast-only check; an explicit lawn wrap/stripe guard was added and all five controls then passed. No temporary test files were retained.
- Two complete consecutive generations produced identical hashes for all 46 generated files, including all review images and both JSON reports. The read-only `--check` also passed. Independently checked runtime hashes, sizes, palettes, and colour counts against the manifest.
- No application dependency install, build, external review, or runtime tests were run: this isolated asset task allows writes only in the modern output folder and its generator. The generator, asset checks, and visual inspection cover this delivery. In-engine review remains outstanding.

## Delivery files

All paths below are relative to `modern/`. Exact byte sizes and hashes are in the manifest.

| File | Dimensions | Purpose |
| --- | --- | --- |
| `siding_white.png` | 32x32 | Cream-white horizontal lap siding; 2 texels/board. |
| `siding_blue.png` | 32x32 | Slate-blue horizontal lap siding; 2 texels/board. |
| `siding_yellow.png` | 32x32 | Muted ochre horizontal lap siding; 2 texels/board. |
| `brick_red.png` | 32x32 | Staggered 8x4 warm red brick courses. |
| `brick_brown.png` | 32x32 | Staggered 8x4 brown brick courses. |
| `facade_brick.png` | 64x32 | Two 16px storeys; eight 3px sash windows per floor. |
| `facade_office.png` | 64x32 | Five aligned 6/7px floors; 80 curtain-wall panes, six lit. |
| `facade_concrete.png` | 64x32 | Five aligned 6/7px floors; ribbon glazing and balconies. |
| `shopfront.png` | 64x16 | Single storefront, blank sign, sage awning, displays and door. |
| `shingles_grey.png` | 32x32 | Muted asphalt shingles, staggered four-pixel courses. |
| `shingles_brown.png` | 32x32 | Warm asphalt shingles, staggered four-pixel courses. |
| `roof_flat.png` | 64x64 | Membrane roof, 16px roll seams, subdued repairs and gravel. |
| `asphalt.png` | 64x64 | Road aggregate, two low-contrast repairs, short tar seams. |
| `sidewalk.png` | 32x32 | Four concrete slabs with expansion joints. |
| `parking.png` | 64x64 | White 16px-pitch bays, opposed rows, clear 25px aisle. |
| `lawn.png` | 64x64 | Faint 16px mowing bands and clipped grass clusters. |
| `container_red.png` | 32x16 | Muted red container side with 4px ribs. |
| `container_blue.png` | 32x16 | Muted blue container side with 4px ribs. |
| `container_green.png` | 32x16 | Sage container side with 4px ribs. |
| `car_paint.png` | 16x16 | Neutral tintable panel with narrow joint and bevel. |

Review files:

- `review_surfaces_x8.png`, `review_facades_x8.png`, `review_ground_x8.png`: every texture at x8, alongside both original reference crops.
- `review_repeat_<texture-name>_x4.png`: one file for each of the 20 names above, showing a complete unmasked 3x3 repeat at x4.
- `review_on_box.png`: 17 labelled box examples at native scale and x2, with three-step face lighting.
- `manifest.json`, `validation.json`: generated inventory and verification evidence.
- `../gen/modern_generate.py`: the only generator/compositor script for this set.
- `NOTES-modern.md`: this handoff and polish record.

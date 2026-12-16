# Set A — modern texture handoff

Polished 2026-12-15; brick scale corrected in round 2 on 2026-12-16. All 20 requested delivery textures now use the brief's plain names. The handoff contains 20 runtime PNGs, 24 review PNGs, `manifest.json`, `validation.json`, this note, and `../gen/modern_generate.py`. The prefixed delivery PNGs and superseded review sheets/manifest were removed.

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
| `facade_brick.png` | Round 1 changed its underlying brickwork from 4x2 to 8x4 courses and retained the brief's two 16px storeys. Both scale choices are superseded by round 2 below. |

Re-inspected the revised x8 sheets, the eight changed x4 repeat images, and the final box sheet. The twelve unchanged maps were already reviewed at both scales. All palettes retain the muted cream, slate, brick, sage, and ochre relationship to the existing houses. No extra wear/noise was added to the clean siding, containers, or tintable car panel merely to make them busier.

The small box compositor is part of `modern_generate.py` (`box_image` and `on_boxes`). It creates `review_on_box.png`: two visible wall faces and a textured top, nearest-neighbour sampling, and three constant face-light levels (100% roof, 84% front, 67% side). It covers all twelve building/container wall maps, all three roofs, the car panel, and a reference plaster/terracotta box. Each appears at native approximate screenshot scale and x2 inspection scale. Normal footprints are 32x20 texels at 24 texels/world unit; plain two-storey boxes are 13 texels tall. Facade boxes expose all 32 texture rows at the same density. The single shopfront maps its entire face to each wall; its horizontal UV density is consequently different. No extra windows, outlines, props, blur, or bloom disguise the source textures.

## Polish round 2

Corrected `facade_brick.png` to **four 7-texel storeys plus a 4-texel top cornice**, retaining its 64x32 RGB dimensions. This follows the current request, superseding the older brief's explicit 16px-storey exception. At 24 texels/unit, each floor is approximately 0.292 units tall, within the requested 6–7 texel range and close to the office/concrete floors' 0.267-unit average.

The red/brown wall uses staggered 4x1 brick clusters. Alternating brick tones imply mortar at one-texel course height; full mortar rows would overwhelm this scale. Each floor has eight sash windows with 2-texel-wide upper/lower panes, pale jambs and headers, a meeting rail, and projecting cream sills. A darker brick string course separates floors. The cornice has a pale cap, small dentils, and a one-texel underside shadow. Existing palettes are unchanged.

Horizontal tiling uses the entire face. For vertical floor repetition, use source rectangle **`[0, 4, 64, 7]` in x/y/width/height texels**, or any of the four identical strips starting at rows 4, 11, 18, and 25. The cornice occupies `[0, 0, 64, 4]` and belongs only at the top. These regions and `repeat: "x/storey"` are recorded in the manifest; repeating the full 32 rows vertically would deliberately repeat the cornice too.

Regenerated and visually inspected `review_facades_x8.png` beside the reference crops, `review_repeat_facade_brick_x4.png`, and `review_on_box.png` at native and x2 scale. The brick block now reads as four compact floors beside the five-floor office/concrete blocks, with small sash windows and visible warm masonry. The x4 review retains the full-face 3x3 diagnostic and adds six repeats of the isolated storey below it, exposing both horizontal joins and the intended vertical floor join. Box captions no longer describe the obsolete scale exception.

Validation passed for inventory, dimensions, RGB, palette membership, horizontal full-face wrap, both storey wrap axes, four identical 7px floors, one-texel brick courses, sash frames/panes/rails, sills, string courses, and the cornice cap. Eight in-memory negative controls were rejected: the original 16px-storey PNG, a damaged repeated floor, missing upper sash, missing meeting rail, broken sill, broken string course, two-texel brick courses, and an incorrect repeat rectangle. No temporary test files were retained.

Two consecutive complete generations were byte-identical across all **46 generated files**; the read-only `--check` passed. Independently verified all runtime dimensions, modes, palettes, colour counts, byte sizes, and hashes against the manifest, and all 45 hashes in `validation.json`. The other 19 runtime textures remain byte-identical to their prior versions. Only the brick texture, its three review images, the two reports, the generator, and these notes changed. No application install/build or engine test was run because writes are restricted to this asset set and its generator; actual engine UVs and lighting remain unverified. No commits or pushes were made.

## Scale decisions and remaining uncertainties

- **Fixed:** office and concrete now share storey boundaries at rows 0, 6, 13, 19, 26, and 32. The cyclic heights are `[6, 7, 6, 7, 6]`, averaging 6.4 texels (0.267 world units at 24 texels/unit). Every floor lies within the brief's 6–7 texel target, including the wrap. Their ordinary panes remain 3px wide. A one-pixel difference between floors is necessary to fill 32 rows; both facades use the same sequence.
- **Fixed in round 2:** brick facade floors are 7 texels tall, with 4x1 implied-mortar brick courses. The standalone brick maps retain their original 8x4 courses. The facade's 4px cornice is separate from its vertical storey repeat; source regions are documented above and in the manifest.
- `shopfront.png` remains the explicitly requested 64x16 single ground-floor face, with a blank sign band and large display windows. Map the complete face with clamp sampling; do not infer a 6px vertical repeat or tile it up a tower. Its final model dimensions/UVs remain integration work.
- All runtime textures are opaque RGB diffuse maps. Warm office panes have no separate emissive mask. Actual engine UV orientation, camera calibration, lighting, night emission, and bloom have **not** been tested. The software boxes are a scale/palette check, not an engine screenshot.
- Asphalt repairs are now subdued but remain recognizable if one deliberately studies large repeated expanses. Architecture, seams, mowing bands, and parking bay rhythms intentionally repeat. No runtime variation system was added.
- `car_paint.png` deliberately retains three neutral greys for clean tinting. Columns 0–1 hold a one-pixel joint and bevel; columns 2–15 are an unbroken neutral body.

## Verification

- Passed inventory, exact size, RGB, palette membership, and 3–6-tone checks for each single-material map. Composite facades/shopfront/parking combine several separately limited materials.
- Passed structural guards for siding pitch, brick mortar, office/concrete floor alignment, 3px office panes, shingle courses, container ribs, membrane laps, lawn stripes, clear asphalt boundaries, parking dividers/baseline/aisle, blank shop sign, and neutral car body.
- Passed both-axis wrap-contrast checks on 18 full-face repeatable textures and the brick facade's storey region, plus the complete brick face's horizontal wrap, and visually inspected their x4 repeats. Opposite edge pixels are **not universally duplicated**: that would double mortar, roof seams, parking lines, and siding rows. Seam validation checks continuity of the repeating construction, not literal border equality. The contrast statistic is a screening check, supplemented by material-specific guards and visual inspection.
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
| `facade_brick.png` | 64x32 | Four 7px storeys plus a 4px cornice; eight sash windows per floor with 2px panes, pale frames/sills and string courses. |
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
- `review_repeat_<texture-name>_x4.png`: one file for each of the 20 names above, showing a complete unmasked 3x3 repeat at x4. The brick facade also shows six repeats of its isolated 7px storey.
- `review_on_box.png`: 17 labelled box examples at native scale and x2, with three-step face lighting.
- `manifest.json`, `validation.json`: generated inventory and verification evidence.
- `../gen/modern_generate.py`: the only generator/compositor script for this set.
- `NOTES-modern.md`: this handoff and polish record.

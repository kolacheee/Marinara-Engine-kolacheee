# Round 3 visual judgement

Self-review: **47 PASS / 3 WEAK / 0 FAIL**. All 19 explicitly revised textures
receive PASS in this review; 31 other PNGs are byte-for-byte preserved.
These are fresh subjective grades, not a reconstruction of the earlier
30/17/3 per-file grades, which were not supplied.

Every file was inspected as a complete 3 x 3 repeat at x8, using nearest-neighbour
proofs in [x8-tiled](x8-tiled/). The paired wall sheets show the same x8 texels.
The [reference sheet](round3-references.png), `x8-<kit>.png` comparisons and
`x8-ground/` views place native texels beside medieval plaster and cobble.
A PASS means the material and construction remain readable, the joins do not
introduce an accidental seam, and decoration does not dominate its repeat.
WEAK means the material reads, but a conspicuous repeated detail still draws attention.
FAIL would mean a wrong material read or a dominant unrelated silhouette.
This is a texture-sheet review, not validation under the live town's lighting.

The three residual WEAK entries are untouched assets not named for revision:
cyber felt, cyber broken ground and scrap concrete. Their repetition is recorded
rather than changing possible earlier PASS assets without their individual grades.
The named round-three defects are resolved, including all three earlier FAILs.
Structural folds, joints, roof courses and manufactured fittings intentionally repeat;
none of these files can provide stochastic tile variation on its own.

A polish round changed seven of the 19 revised files after the first x8 inspection:
all three kawara roofs plus space white panels, concrete, hydro and broken ground.
It made course bottoms rounder, preserved white-panel fasteners, introduced a real
concrete form joint, varied taller foliage, and removed the remaining broken-ground
slab clusters. See [before/final comparison](round3-polish.png) and
[hash/change evidence](round3-polish.json). The original and intermediate PNGs are
kept in `round3-before/` and `round3-first-pass/`.

| File and x8 3x3 proof | Round 3 | Grade | Visual finding |
| --- | --- | --- | --- |
| [modern/paint_cream.png](x8-tiled/modern-paint_cream.png) | Revised | PASS | Quiet connected trowel grain; no isolated crack or loss silhouette. |
| [modern/paint_white.png](x8-tiled/modern-paint_white.png) | Revised | PASS | Soft white render; the bright dash and decorative damage are gone. |
| [modern/siding_yellow.png](x8-tiled/modern-siding_yellow.png) | Preserved | PASS | Four-texel boards and nail details read as lap siding. |
| [modern/siding_blue.png](x8-tiled/modern-siding_blue.png) | Preserved | PASS | Clear board overlaps; restrained wear stays within the blue ramp. |
| [modern/concrete.png](x8-tiled/modern-concrete.png) | Preserved | PASS | Form joints and tie holes establish cast concrete; oil marks remain subordinate. |
| [modern/concrete_dark.png](x8-tiled/modern-concrete_dark.png) | Preserved | PASS | Darker forms retain joint and tie-hole readability without a dominant decal. |
| [modern/felt.png](x8-tiled/modern-felt.png) | Revised | PASS | Continuous roll seams and fine gravel; the repeating dark glyph is removed. |
| [modern/asphalt.png](x8-tiled/modern-asphalt.png) | Preserved | PASS | Aggregate, repairs and narrow cracks provide road texture without noisy dithering. |
| [modern/asphalt_light.png](x8-tiled/modern-asphalt_light.png) | Preserved | PASS | Lane dashes and the drain have a road function; aggregate stays secondary. |
| [modern/slabs.png](x8-tiled/modern-slabs.png) | Preserved | PASS | Readable small pavement units, modest face variation and restrained edge wear. |
| [modern/slabs_big.png](x8-tiled/modern-slabs_big.png) | Preserved | PASS | Larger flags remain distinct from the small slabs; repeat joins read as joints. |
| [cyber/concrete.png](x8-tiled/cyber-concrete.png) | Revised | PASS | Quiet cool formwork; conduit and cabinet-like stamps are gone. |
| [cyber/concrete_mauve.png](x8-tiled/cyber-concrete_mauve.png) | Revised | PASS | Mauve formwork remains legible; no decorative hardware repeat. |
| [cyber/panel.png](x8-tiled/cyber-panel.png) | Preserved | PASS | Bolts, weld and saddle details read as purposeful metal construction. |
| [cyber/panel_light.png](x8-tiled/cyber-panel_light.png) | Preserved | PASS | Unequal metal sections and sparse fittings give useful form without noise. |
| [cyber/corrugated.png](x8-tiled/cyber-corrugated.png) | Revised | PASS | Continuous folds dominate; narrow plum runoff replaces the repeated blob. |
| [cyber/felt.png](x8-tiled/cyber-felt.png) | Preserved | WEAK | The untouched dark hooked repair remains recognizable once per 32-texel tile. |
| [cyber/asphalt_wet.png](x8-tiled/cyber-asphalt_wet.png) | Preserved | PASS | Puddles and restrained colored glints read as wet ground; the road base stays dark. |
| [cyber/asphalt.png](x8-tiled/cyber-asphalt.png) | Preserved | PASS | Dark aggregate and repairs retain enough range to read at enlargement. |
| [cyber/slabs.png](x8-tiled/cyber-slabs.png) | Preserved | PASS | Dark staggered pavement has clear joints and restrained face marks. |
| [cyber/broken.png](x8-tiled/cyber-broken.png) | Preserved | WEAK | The untouched pale broken fragment remains a conspicuous accent every 128 texels. |
| [space/panel_white.png](x8-tiled/space-panel_white.png) | Revised | PASS | Added subdivisions and cool face variation give the white cassettes visible form. |
| [space/panel_blue.png](x8-tiled/space-panel_blue.png) | Preserved | PASS | Inset hatch, panel seams and rivets read as manufactured hab construction. |
| [space/panel_lilac.png](x8-tiled/space-panel_lilac.png) | Preserved | PASS | Narrow and wide cassettes with a restrained ID strip; clean material hierarchy. |
| [space/panel_steel.png](x8-tiled/space-panel_steel.png) | Preserved | PASS | Service vent and rivets give the steel panels a clear function. |
| [space/concrete.png](x8-tiled/space-concrete.png) | Revised | PASS | Horizontal form joint and lower-face value change replace the flat brush-stamp read. |
| [space/panel.png](x8-tiled/space-panel.png) | Preserved | PASS | Traction embossing and the drainage strip identify a walkable metal roof. |
| [space/deck.png](x8-tiled/space-deck.png) | Preserved | PASS | Riveted plates, traction marks and a sparse access hatch read as a deck. |
| [space/deck_light.png](x8-tiled/space-deck_light.png) | Preserved | PASS | Walkway plates, interrupted guide stripe and grilles remain orderly and legible. |
| [space/slabs.png](x8-tiled/space-slabs.png) | Preserved | PASS | Cool large flags have clear joints and quiet surfaces appropriate to the space kit. |
| [space/broken.png](x8-tiled/space-broken.png) | Revised | PASS | Unequal fractures replace the 64-grid knot/plate cluster; no hardware focal stamp remains. |
| [space/hydro.png](x8-tiled/space-hydro.png) | Revised | PASS | Taller, denser, varied shoots fill the beds while rims, pipe and walkways remain readable. |
| [scrap/corrugated_grey.png](x8-tiled/scrap-corrugated_grey.png) | Revised | PASS | Grey folds carry two thin unequal rust runs; no repeated patch/blob cluster. |
| [scrap/corrugated_rust.png](x8-tiled/scrap-corrugated_rust.png) | Revised | PASS | Long brown vertical corrosion, small steel scars and orange flecks; no hatted figures. |
| [scrap/corrugated_blue.png](x8-tiled/scrap-corrugated_blue.png) | Revised | PASS | Blue folds dominate and sparse narrow rust stays within the troughs. |
| [scrap/concrete.png](x8-tiled/scrap-concrete.png) | Preserved | WEAK | The untouched lower-corner loss and stain cluster repeat conspicuously on each form. |
| [scrap/corrugated.png](x8-tiled/scrap-corrugated.png) | Revised | PASS | Roof folds, lap and narrow runoff replace the dense blob-and-patch pattern. |
| [scrap/dry.png](x8-tiled/scrap-dry.png) | Preserved | PASS | Cracked earth, stones and sparse stalks read clearly; broad fault repetition is visible but subdued. |
| [scrap/dry_grass.png](x8-tiled/scrap-dry_grass.png) | Preserved | PASS | Yellow-olive tufts are visible against the earth; fewer fissures distinguish it from dry dirt. |
| [scrap/broken.png](x8-tiled/scrap-broken.png) | Preserved | PASS | Dirt-filled faults and broken edges read as concrete; small rebar accents stay secondary. |
| [scrap/broken_light.png](x8-tiled/scrap-broken_light.png) | Preserved | PASS | Lighter concrete retains distinct dirt joints and subtle broken faces. |
| [eastern/paint_cream.png](x8-tiled/eastern-paint_cream.png) | Revised | PASS | Quiet limewash with no exposed-brick dots and no white dash. |
| [eastern/paint_ochre.png](x8-tiled/eastern-paint_ochre.png) | Revised | PASS | Soft ochre trowel grain replaces the polka-dot brick patches. |
| [eastern/shoji.png](x8-tiled/eastern-shoji.png) | Preserved | PASS | Eight-texel wood lattice and quiet paper fibers remain clear and grid-true. |
| [eastern/brick_grey.png](x8-tiled/eastern-brick_grey.png) | Preserved | PASS | Small staggered grey bricks retain mortar, bevel and restrained face variation. |
| [eastern/tile_dark.png](x8-tiled/eastern-tile_dark.png) | Revised | PASS | Aligned six-texel convex covers, uninterrupted troughs and bottom-only rounded course lips. |
| [eastern/tile_slate.png](x8-tiled/eastern-tile_slate.png) | Revised | PASS | Cool aligned kawara columns replace fish scales; eight-texel courses remain legible. |
| [eastern/tile_brown.png](x8-tiled/eastern-tile_brown.png) | Revised | PASS | Warm brown kawara retains its palette character with the same continuous column geometry. |
| [eastern/slabs_big.png](x8-tiled/eastern-slabs_big.png) | Preserved | PASS | Large stone flags have restrained chipping and enough face variation. |
| [eastern/slabs.png](x8-tiled/eastern-slabs.png) | Preserved | PASS | Varied smaller stone courses avoid a rigid tiny-brick grid and retain worn edges. |

Automated checks are separate: 50 RGB PNGs, exact sizes, deterministic bytes,
source palette/call agreement, independent 3x3 renders and UV-shift agreement,
19 changed / 31 preserved hashes, uninterrupted kawara troughs, thin rust,
and denser foliage with unchanged hydro service geometry. Revised files use
3–6 colors; preserved files retain their existing palettes of up to eight.
See [validation.json](validation.json) and run the generator with `--check`.

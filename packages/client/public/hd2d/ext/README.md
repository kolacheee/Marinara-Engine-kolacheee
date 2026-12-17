# Exterior pixel materials

50 RGB PNG diffuse maps for the five non-medieval town kits. Walls and roofs are
32 x 32 at 32 texels per world unit (about eight texels per storey). Ground maps
are 128 x 128 across four board cells (32 texels per cell). Use nearest-neighbour
sampling, repeat in both axes and sRGB, matching the existing canvas materials.

Regenerate from the repository root:

```sh
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/ext_textures.py
/home/kolache/art-tools/venv/bin/python -B prototypes/overworld3d/codex/gen/ext_textures.py --check
```

The generator uses only numpy, Pillow and the Python standard library. It draws
integer motifs with per-kit/per-material seeds: no blur, antialiasing, image generation,
noise dithering or large lighting gradients. The nine round-four revisions use
five or six colors. All 41 other textures retain their round-three PNG bytes
and palettes (up to eight colors), including both optional repair candidates.
Original source palette anchors remain present; the requested crest highlights,
damp/crack shades and small material accents extend those palettes. Bevels are
one texel; scratches, joints, corrosion and repairs are material marks rather
than baked scene lighting. All files are opaque RGB, with no alpha channel.

The following is the complete asset inventory. `ground.*` and `mats.*` identify
the selected kit slot in the read-only `packages/client/src/lib/hd2d/extkits.js`.
Every filename is relative to this directory; the kit and name form its path.

| Kit | Name | Size | What it is | Selected slot and original call/colors |
| --- | --- | --- | --- | --- |
| modern | [paint_cream.png](modern/paint_cream.png) | 32 x 32 | Cream render; trowel blobs, broken damp band and one hairline crack | `mats.plaster_cream` — `G.paint('#e6dfcf', '#ddd6c6', '#eee8da')` |
| modern | [paint_white.png](modern/paint_white.png) | 32 x 32 | White render; aperiodic plaster grain, damp edge and one offset hairline crack | `mats.plaster_white` — `G.paint('#f0eee8', '#e6e4de', '#f8f6f0')` |
| modern | [siding_yellow.png](modern/siding_yellow.png) | 32 x 32 | Yellow lap siding; four-texel boards | `mats.plaster_ochre` — `G.siding('#e4d6a8', '#d8ca9c', '#b8aa80')` |
| modern | [siding_blue.png](modern/siding_blue.png) | 32 x 32 | Blue lap siding; four-texel boards | `mats.plaster_rose` — `G.siding('#c8d4dc', '#bcc8d0', '#98a4ac')` |
| modern | [concrete.png](modern/concrete.png) | 32 x 32 | Cast concrete panels, form seams and tie holes | `mats.ashlar` — `G.concrete('#bdb9b0', '#b0aca4', '#a09c94', true)` |
| modern | [concrete_dark.png](modern/concrete_dark.png) | 32 x 32 | Dark cast concrete panels | `mats.ashlar_dark` — `G.concrete('#8e8a84', '#84807a', '#76726c', true)` |
| modern | [felt.png](modern/felt.png) | 32 x 32 | Bitumen rolls with bonded gravel | `mats.roof_flat` — `G.felt('#5a5a5c', '#646466', '#4c4c4e')` |
| modern | [asphalt.png](modern/asphalt.png) | 128 x 128 | Road aggregate, repair patches and hairline cracks | `ground.setts` — `G.asphalt('#4a4a4e', '#424246', '#56565a')` |
| modern | [asphalt_light.png](modern/asphalt_light.png) | 128 x 128 | Worn lane dashes, drain grille and resurfaced asphalt | `ground.cobble` — `G.asphalt('#525256', '#4a4a4e', '#5e5e62')` |
| modern | [slabs.png](modern/slabs.png) | 128 x 128 | Concrete pavement; 16-texel slabs | `ground.pave` — `G.slabs('#b8b4ac', '#aca8a0', '#8a8680')` |
| modern | [slabs_big.png](modern/slabs_big.png) | 128 x 128 | Concrete pavement; 32-texel slabs | `ground.path` — `G.slabs('#a8a49c', '#9c988f', '#807c74', 32)` |
| cyber | [concrete.png](cyber/concrete.png) | 32 x 32 | Cool cast panels; form seams, tie holes and quiet cement grain | `mats.plaster_cream` — `G.concrete('#62646e', '#5a5c66', '#4e505a', true)` |
| cyber | [concrete_mauve.png](cyber/concrete_mauve.png) | 32 x 32 | Mauve cast panels; form seams and fine cement grain | `mats.plaster_rose` — `G.concrete('#6a5e6a', '#625662', '#544854', true)` |
| cyber | [panel.png](cyber/panel.png) | 32 x 32 | Bolted gunmetal wall plates | `mats.plaster_ochre` — `G.panel('#4e525e', '#5a5e6a', '#3a3e48')` |
| cyber | [panel_light.png](cyber/panel_light.png) | 32 x 32 | Lighter bolted wall plates | `mats.plaster_white` — `G.panel('#70747e', '#7c808a', '#5a5e68')` |
| cyber | [corrugated.png](cyber/corrugated.png) | 32 x 32 | Four-texel folded steel; lifted cool crests and two-texel plum corrosion with bright cores | `mats.brick_old` — `G.corr('#4a4e56', '#3e424a', '#5a3a4a')` |
| cyber | [felt.png](cyber/felt.png) | 32 x 32 | Dark membrane roof and gravel | `mats.roof_flat` — `G.felt('#2e3036', '#383a42', '#26282e')` |
| cyber | [asphalt_wet.png](cyber/asphalt_wet.png) | 128 x 128 | Wet road; shallow puddles and restrained glints | `ground.setts` — `G.asphalt('#26282e', '#22242a', '#30323a')` |
| cyber | [asphalt.png](cyber/asphalt.png) | 128 x 128 | Dark asphalt with fine aggregate and repairs | `ground.cobble` — `G.asphalt('#2c2e34', '#26282e', '#34363e')` |
| cyber | [slabs.png](cyber/slabs.png) | 128 x 128 | Dark 16-texel pavement slabs | `ground.pave` — `G.slabs('#4a4c56', '#42444e', '#2a2c34')` |
| cyber | [broken.png](cyber/broken.png) | 128 x 128 | Fractured concrete with dark dirt joints | `ground.dirt` — `G.broken('#3e3c40', '#36343a', '#2a282c')` |
| space | [panel_white.png](space/panel_white.png) | 32 x 32 | White hab panels; unequal subdivisions, cool face variation and fasteners | `mats.plaster_white` — `G.panel('#eef0f2', '#f8f8fa', '#c0c6cc')` |
| space | [panel_blue.png](space/panel_blue.png) | 32 x 32 | Full-height blue hab cassettes; one inset access hatch | `mats.plaster_ochre` — `G.panel('#d8dee6', '#e6eaf0', '#a8b2bc')` |
| space | [panel_lilac.png](space/panel_lilac.png) | 32 x 32 | Full-height lilac hab cassettes with a small recessed ID strip | `mats.plaster_rose` — `G.panel('#dcd8e4', '#e8e4ee', '#aca8b8')` |
| space | [panel_steel.png](space/panel_steel.png) | 32 x 32 | Full-height steel hab cassettes; one louvred service vent | `mats.ashlar` — `G.panel('#b8c0c8', '#c8ced4', '#8a929c')` |
| space | [concrete.png](space/concrete.png) | 32 x 32 | Cool cast concrete; form-panel joints and restrained cement grain | `mats.stone` — `G.concrete('#b0b8c0', '#a8b0b8', '#98a0a8')` |
| space | [panel.png](space/panel.png) | 32 x 32 | Walkable roof plate, traction embossing and drainage channel | `mats.roof_flat` — `G.panel('#a8b0b8', '#b8c0c8', '#7a828c')` |
| space | [deck.png](space/deck.png) | 128 x 128 | Riveted 32-texel deck plates and traction grooves | `ground.setts` — `G.deck('#8a929c', '#828a94', '#5a626c')` |
| space | [deck_light.png](space/deck_light.png) | 128 x 128 | Service walkway plates, drainage grilles and interrupted guide stripe | `ground.cobble` — `G.deck('#9aa2ac', '#929aa4', '#6a727c')` |
| space | [slabs.png](space/slabs.png) | 128 x 128 | Cool 32-texel concrete flags | `ground.pave` — `G.slabs('#c4ccd4', '#b8c0c8', '#8a929c', 32)` |
| space | [broken.png](space/broken.png) | 128 x 128 | Broken warm concrete; irregular fractures without repeated hardware clusters | `ground.dirt` — `G.broken('#8a7e74', '#7e7268', '#6a6058')` |
| space | [hydro.png](space/hydro.png) | 128 x 128 | Two troughs at 32-texel pitch; dense tall shoots, return pipe and grating | `ground.field` — `G.hydro()`; embedded colors: `#7a828c`, `#3a4048`, `#5aa84a`, `#78c860`, `#c0e8ff`, `#6a727c` |
| scrap | [corrugated_grey.png](scrap/corrugated_grey.png) | 32 x 32 | Grey salvaged sheet; four-texel ribs, high lap seam, rust runs and one rivet row | `mats.plaster_cream` — `G.corr('#8c8e8a', '#7c7e7a', '#8a6a4e')` |
| scrap | [corrugated_rust.png](scrap/corrugated_rust.png) | 32 x 32 | Rusty folded metal; bright crests, seam/rivet runoff and three bare-steel flecks | `mats.plaster_ochre` — `G.corr('#8a6a4a', '#7a5a3e', '#5a3e28')` |
| scrap | [corrugated_blue.png](scrap/corrugated_blue.png) | 32 x 32 | Blue salvaged sheet; strong ribs, low lap seam, rust runs and one offset patch | `mats.plaster_rose` — `G.corr('#5e7a8a', '#526e7e', '#7a5a42')` |
| scrap | [concrete.png](scrap/concrete.png) | 32 x 32 | Weathered cast concrete panels | `mats.plaster_white` — `G.concrete('#9a968c', '#8e8a80', '#7a766c', true)` |
| scrap | [corrugated.png](scrap/corrugated.png) | 32 x 32 | Salvaged shed sheet; strong ribs, middle lap seam and one low rivet row | `mats.roof_terra` — `G.corr('#7a6a5c', '#6a5a4e', '#8a5a3a')` |
| scrap | [dry.png](scrap/dry.png) | 128 x 128 | Dry cracked dirt, small stones and dead stalks | `ground.field` — `G.dry('#7a6248', '#6a5440', '#4e3e2e')`; embedded stalk `#8a7a50` |
| scrap | [dry_grass.png](scrap/dry_grass.png) | 128 x 128 | Olive soil; 42 clustered yellow-olive grass tufts and fewer fissures | `ground.grass` — `G.dry('#8a7a58', '#7a6a4a', '#5e5038')`; embedded stalk `#8a7a50` |
| scrap | [broken.png](scrap/broken.png) | 128 x 128 | Broken grey concrete with dirt in fractures | `ground.setts` — `G.broken('#6e6a64', '#646058', '#4e4a42')` |
| scrap | [broken_light.png](scrap/broken_light.png) | 128 x 128 | Light broken concrete and exposed dirt | `ground.pave` — `G.broken('#8a8478', '#7e786c', '#5e584c')` |
| eastern | [paint_cream.png](eastern/paint_cream.png) | 32 x 32 | Cream lime plaster; damp band, hairline crack and lower-left exposed brick | `mats.plaster_cream` — `G.paint('#ece6d8', '#e2dccc', '#f2ece0')` |
| eastern | [paint_ochre.png](eastern/paint_ochre.png) | 32 x 32 | Ochre lime plaster; damp band, hairline crack and upper-right exposed brick | `mats.plaster_ochre` — `G.paint('#e0cfa8', '#d6c49c', '#e8d8b4')` |
| eastern | [shoji.png](eastern/shoji.png) | 32 x 32 | Paper screen; dark wood lattice at eight texels | `mats.shoji; shutter_g/b/r, stained, shoji_lit` — `G.shoji()`; embedded colors: `#f2ead8`, `#4a2e1e` |
| eastern | [brick_grey.png](eastern/brick_grey.png) | 32 x 32 | Small grey bricks in staggered eight-texel courses | `mats.brick` — `G.slabs('#6e6c6a', '#62605e', '#4a4846', 8)` |
| eastern | [tile_dark.png](eastern/tile_dark.png) | 32 x 32 | Charcoal kawara; continuous convex columns and eight-texel courses | `mats.roof_terra` — `G.tile('#5e6066', '#4a4c52', '#3a3c42')` |
| eastern | [tile_slate.png](eastern/tile_slate.png) | 32 x 32 | Slate kawara; dark troughs between continuous cover-tile columns | `mats.roof_slate` — `G.tile('#565a62', '#44484e', '#34383e')` |
| eastern | [tile_brown.png](eastern/tile_brown.png) | 32 x 32 | Brown kawara; aligned convex columns with rounded course bottoms | `mats.roof_brown` — `G.tile('#62605c', '#4e4c48', '#3c3a36')` |
| eastern | [slabs_big.png](eastern/slabs_big.png) | 128 x 128 | Large 32-texel stone flags | `ground.setts` — `G.slabs('#8e8a84', '#84807a', '#5e5a54', 32)` |
| eastern | [slabs.png](eastern/slabs.png) | 128 x 128 | Hand-dressed flags; varied nominal 22-texel courses and chipped edges | `ground.cobble` — `G.slabs('#9a968e', '#908c84', '#6a665e', 16)` |

`G.hydro()` embeds `#7a828c` deck, `#3a4048` trough recess, `#5aa84a`
and `#78c860` shoots, `#c0e8ff` rim and `#6a727c` deck wear. These are now
its complete six-color palette. `G.shoji()` embeds `#f2ead8` paper and `#4a2e1e` wood; its four
additional paper/wood shades are recorded in the validation manifest.
`G.dry()` also embeds `#8a7a50`, retained as an earth/stalk accent.
The visible dry-grass blades now use `#b0a060` with dark `#6a613b` stalks.

## Mapping decisions and integration limits

The requested filenames cover fewer variants than the source. These choices
are explicit so the integration thread does not silently recolor another slot:

- `space/panel_white` selects `mats.plaster_white`, not the slightly darker
  `mats.plaster_cream` (`#e4e8ec`, `#f0f2f4`, `#b8c0c8`). `panel_steel` selects
  `mats.ashlar`; the blue steel `brick`, `brick_old` and dark `ashlar_dark`
  palettes are distinct and have no requested equivalents.
- `cyber/broken` selects `ground.dirt`; `ground.field` uses the different
  `G.broken('#4a4a4e', '#424246', '#2e2e32')`. `cyber/slabs` selects the
  16-texel `pave`, not the 32-texel `path` with the same colors.
- `space/slabs` selects `ground.pave`; `ground.path` instead uses
  `G.slabs('#aab2bc', '#a0a8b2', '#7a828c', 32)`.
- `scrap/corrugated` selects the pitched `roof_terra` palette. The other pitched
  roof palettes and `roof_flat` (`#7a5e46`, `#6a5240`, `#5a3a24`) differ.
  `scrap/broken` selects `setts`, and `broken_light` selects `pave`; `cobble`
  instead uses `G.broken('#7a7064', '#6e6458', '#54493e')`.
- `eastern/brick_grey` keeps the exact `G.slabs(..., 8)` wall palette but draws
  staggered 8 x 4 brick courses at the requested 32 x 32 wall resolution;
  the old canvas is 128 x 128. The integration must retain 32 texels/unit.
- Extra parapet, stone, plaster, trim and alternate roof variants, including
  `PITCH` covers and eastern `roof_thatch`, are outside the 50-file request.
  No supplied image should be assumed to reproduce their different palettes.
- Round 2 deliberately extends the original palette range: road neutrals span
  about 44 luminance levels, wet puddles add restrained cyan/magenta glints,
  rust adds orange and bare steel, and brown clay uses a warm brown body while
  retaining the original grey-brown anchors as wear. These are diffuse marks;
  roughness, metalness, lighting and emission remain the integration's concern.
- Eastern small flags use varied courses averaging 22 texels rather than the
  original rigid 16-texel grid, as requested by the street-scale review.
- Every 32 x 32 wall/roof necessarily repeats after 32 texels. Vent/hatch details
  occur on selected panels, not every panel; each file has independent marks.
  Ground wear is placed across the entire 128 x 128 field, with 16 distinct
  32 x 32 blocks in every ground file. No extra alternate textures are supplied.

## Round-four review and validation

Only the nine mandatory PNGs, generator, this README and `review.png` change.
The brief calls them ten files, but items 1–4 name nine textures; neither optional
texture (`scrap/concrete`, `cyber/broken`) is changed. All 41 other PNGs are pinned
by SHA-256 against the unchanged round-three `validation.json` manifest.

`prototypes/overworld3d/codex/ext/review.png` contains all 50 textures grouped by
kit, each tiled 2 x 2 at exactly 4x. The nine revisions were also inspected as
complete 3 x 3 repeats at exactly 8x beside the medieval plaster/cobble references.
Those x8 views were rendered in memory; no historical review files were overwritten.
The existing `x8-*`, `tile-*`, `round3-*` and `validation.json` files describe
prior rounds, not the current nine revisions. The old 47 PASS / 3 WEAK / 0 FAIL
self-score is superseded by the independent round-three review: 41 / 8 / 1.
No new whole-set artistic score is inferred from numeric checks.

`--check` rebuilds all 50 images in memory and verifies RGB mode, dimensions,
source palette/call agreement, 3–6 tones on revisions, independent 3 x 3 geometry,
shifted UV origins, deterministic PNG bytes, and exact README/review-sheet output.
It checks the 41 preserved SHA-256 hashes, plaster std 6–8, damp/crack/brick marks,
crest-to-trough separation, lap seams, bright plum cores and the absence of long
dark rust gaps. Existing ground, kawara and hydro regression checks also remain.
It writes nothing. Normal generation writes only the nine revised textures,
README and review sheet; it does not refresh historical evidence.

### Measurements

Population standard deviation is measured over every native texel, using
`Y = 0.2126 R + 0.7152 G + 0.0722 B` on 0–255 RGB values (no gamma linearization).
Repeating 3 x 3 and scaling by nearest-neighbour gives the same distribution.
Pillow `convert("L")` std is also shown: the independent review did not supply its
exact luminance formula. Rib separation is median crest-column Y minus median
trough-column Y; the ~40-level target is distinct from whole-image std 35.

| Texture | Round 3 Y std | Round 4 Y std | Pillow L std | Crest minus trough Y |
| --- | ---: | ---: | ---: | ---: |
| `modern/paint_cream.png` | 3.62 | 6.30 | 6.18 | — |
| `modern/paint_white.png` | 3.49 | 6.10 | 6.15 | — |
| `cyber/corrugated.png` | 7.99 | 16.45 | 16.37 | 44.14 |
| `scrap/corrugated_grey.png` | 10.03 | 15.16 | 15.11 | 39.99 |
| `scrap/corrugated_rust.png` | 15.48 | 19.07 | 19.34 | 48.26 |
| `scrap/corrugated_blue.png` | 8.27 | 15.57 | 15.49 | 39.99 |
| `scrap/corrugated.png` | 9.42 | 14.80 | 14.77 | 39.99 |
| `eastern/paint_cream.png` | 3.81 | 7.46 | 7.27 | — |
| `eastern/paint_ochre.png` | 4.25 | 7.82 | 7.87 | — |

### Visual judgement and limits

The rust sheet has one-texel `#b08a60` crests at four-texel pitch; its darkest
brown is confined to the horizontal lap and rivets. Orange-brown runoff descends
from both, and three small grey flecks expose metal. Grey/blue/roof sheets restore
~40 Y levels between crest and trough, with different lap/accent positions:
high lap/rivet row, low lap/offset patch, and middle lap/low rivet row respectively.
Cyber crests use `#6a6e78`; two-texel plum streaks contain `#7a4a5e` cores.

Paint retains the aperiodic round-three blobs, with a broken bottom damp band and
one fine crack at a different location in each file. Only eastern paint exposes
brick in a roughly 6 x 4 corner patch. No bright-white dash was introduced.
The polish pass removes regularly spaced damp-band teeth, strengthens the blue
sheet's ribs and confines bare-metal flecks to three spots on the rusty sheet.

These are texture-space checks, not a live-town lighting approval. At 32 x 32,
each crack, patch and damp band necessarily repeats once per world unit. The
bottom band remains visible in 3 x 3 repeats by design; isolated damage would
need variation in the integration. Rust remains predominantly brown to preserve
the kit palette, so its metal read still warrants an in-scene check. The optional
concrete stain and broken-ground cluster repetition remain unchanged.

Only assets, this README and the generator are revised. Runtime wiring is owned
by the separate integration thread; runtime code is untouched, with no installs
or git mutations.

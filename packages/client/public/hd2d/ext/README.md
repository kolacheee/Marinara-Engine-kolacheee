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
noise dithering or large lighting gradients. All 19 round-three revisions use 3–6
colors. The 31 preserved round-two files retain their existing palettes (up to
eight colors), honoring the instruction to leave the other textures unchanged.
Source palette anchors are preserved exactly; stronger cool shadows, warm bevels and
material accents are listed in `prototypes/overworld3d/codex/ext/validation.json`. Bevels are
one texel; scratches, joints, corrosion and repairs are material marks rather
than baked scene lighting. All files are opaque RGB, with no alpha channel.

The following is the complete asset inventory. `ground.*` and `mats.*` identify
the selected kit slot in the read-only `packages/client/src/lib/hd2d/extkits.js`.
Every filename is relative to this directory; the kit and name form its path.

| Kit | Name | Size | What it is | Selected slot and original call/colors |
| --- | --- | --- | --- | --- |
| modern | [paint_cream.png](modern/paint_cream.png) | 32 x 32 | Cream render; quiet three-tone trowel grain without decals | `mats.plaster_cream` — `G.paint('#e6dfcf', '#ddd6c6', '#eee8da')` |
| modern | [paint_white.png](modern/paint_white.png) | 32 x 32 | White render; soft plaster grain without bright dashes or cracks | `mats.plaster_white` — `G.paint('#f0eee8', '#e6e4de', '#f8f6f0')` |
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
| cyber | [corrugated.png](cyber/corrugated.png) | 32 x 32 | Four-texel folded steel; sparse narrow plum wear in the troughs | `mats.brick_old` — `G.corr('#4a4e56', '#3e424a', '#5a3a4a')` |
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
| scrap | [corrugated_grey.png](scrap/corrugated_grey.png) | 32 x 32 | Grey corrugated sheet; two thin rust runs and lap fasteners | `mats.plaster_cream` — `G.corr('#8c8e8a', '#7c7e7a', '#8a6a4e')` |
| scrap | [corrugated_rust.png](scrap/corrugated_rust.png) | 32 x 32 | Rust-brown corrugation; long vertical streaks, orange flecks and small bare-steel scars | `mats.plaster_ochre` — `G.corr('#8a6a4a', '#7a5a3e', '#5a3e28')` |
| scrap | [corrugated_blue.png](scrap/corrugated_blue.png) | 32 x 32 | Blue corrugated sheet; sparse vertical rust streaks | `mats.plaster_rose` — `G.corr('#5e7a8a', '#526e7e', '#7a5a42')` |
| scrap | [concrete.png](scrap/concrete.png) | 32 x 32 | Weathered cast concrete panels | `mats.plaster_white` — `G.concrete('#9a968c', '#8e8a80', '#7a766c', true)` |
| scrap | [corrugated.png](scrap/corrugated.png) | 32 x 32 | Corrugated shed roof; sheet lap and thin rust runs | `mats.roof_terra` — `G.corr('#7a6a5c', '#6a5a4e', '#8a5a3a')` |
| scrap | [dry.png](scrap/dry.png) | 128 x 128 | Dry cracked dirt, small stones and dead stalks | `ground.field` — `G.dry('#7a6248', '#6a5440', '#4e3e2e')`; embedded stalk `#8a7a50` |
| scrap | [dry_grass.png](scrap/dry_grass.png) | 128 x 128 | Olive soil; 42 clustered yellow-olive grass tufts and fewer fissures | `ground.grass` — `G.dry('#8a7a58', '#7a6a4a', '#5e5038')`; embedded stalk `#8a7a50` |
| scrap | [broken.png](scrap/broken.png) | 128 x 128 | Broken grey concrete with dirt in fractures | `ground.setts` — `G.broken('#6e6a64', '#646058', '#4e4a42')` |
| scrap | [broken_light.png](scrap/broken_light.png) | 128 x 128 | Light broken concrete and exposed dirt | `ground.pave` — `G.broken('#8a8478', '#7e786c', '#5e584c')` |
| eastern | [paint_cream.png](eastern/paint_cream.png) | 32 x 32 | Cream lime plaster; quiet limewash texture, no exposed-brick decals | `mats.plaster_cream` — `G.paint('#ece6d8', '#e2dccc', '#f2ece0')` |
| eastern | [paint_ochre.png](eastern/paint_ochre.png) | 32 x 32 | Ochre lime plaster; soft trowel grain, no exposed-brick decals | `mats.plaster_ochre` — `G.paint('#e0cfa8', '#d6c49c', '#e8d8b4')` |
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

## Review and validation

`prototypes/overworld3d/codex/ext/review.png` groups every material by kit,
with an actual 2 x 2 repeat at 4x (no thumbnail rescaling). `x8-<kit>.png`
compares native texels with 32 x 32 crops of medieval `plaster_cream.png` and
`cobble.png`. Ground crops are labelled; `x8-ground/` shows every ground image
in full at 8x next to the same references. `tile-<kit>-*.png` shows every
complete material tiled 3 x 3, including whole 128 x 128 ground maps.
`x8-tiled/<kit>-<name>.png` additionally provides every complete texture tiled
3 x 3 at exactly 8x; open at 100% to inspect individual texels and joins.

`--check` rebuilds all 50 textures in memory, checks RGB/dimensions, 3–6 colors
for revised textures (up to eight for preserved ones), exact source anchors
and source-call agreement, compares independent
3 x 3 geometry renders and shifted UV origins with repeated pixels, and checks
byte-for-byte deterministic PNG output against every delivered file. It writes
nothing. It also rejects duplicate 32-texel ground blocks and shorter exact
periods, checks asphalt neutral range and visible grass pigment. Round-three
checks pin the other 31 PNG hashes, reject wide rust blobs and interrupted kawara
troughs, and verify denser hydro foliage with unchanged service geometry.
`validation.json` records per-file palettes, luminance statistics and hashes.
These numerical checks prove file contracts, not artistic quality.

Round 3 changes exactly 19 requested textures; the other 31 PNGs remain
byte-for-byte identical to the round-two input. This includes the explicitly
requested updates to the previously passing `eastern/tile_brown` and `space/hydro`.
The affected paint walls are quiet three-color bases with no brick losses,
cracks or bright white dashes. Cyber concrete has no conduit/label stamps;
modern felt has no dark glyph. Corrugation uses narrow vertical wear, and the
rust-brown sheet has no blob or repair-plate silhouettes. Space concrete has
actual form joints, white panels have face variation and subdivisions, hydro
plants are taller and denser, and space broken ground has irregular faults
without the paired knot/plate motif. Kawara uses continuous six-texel convex
covers, dark troughs and eight-texel courses with rounded bottom lips.

A second x8 polish pass improves seven of those 19 textures: all three kawara
roofs, space white panels, concrete, hydro and broken ground. `round3-before/`
and `round3-before.json` preserve the input PNGs and hashes; `round3-first-pass/`
and its manifest preserve the intermediate pass. `round3-polish.png` and
`round3-polish.json` record the final comparison and unchanged files.
`round3-judgement.md` records the visual re-judgement at x8 tiled 3 x 3;
its grades are subjective and separate from the automated contract checks.
The current self-review is 47 PASS, 3 WEAK, 0 FAIL. The remaining weak reads
are the unchanged `cyber/felt` repair glyph, `cyber/broken` bright fragment,
and `scrap/concrete` damage cluster. None was named for revision in this round;
their original bytes are preserved because the earlier per-file grades were
not supplied and previously passing files must stay unchanged.
`round3-kawara-study.png` compares the course profiles. Earlier round-one/two
checkpoints and `polish.*` remain historical evidence, not the current review.

A 32 x 32 repeat cannot place one unique decal per four tiles. These revised
walls therefore omit distinct decals; larger isolated damage needs a separate
placement/variation system in the integration. Structural seams, folds and
roof courses intentionally repeat. Ground still repeats at 128 texels.

Only assets, this README, the generator and review evidence are delivered.
The runtime has not been wired or visually tested in the live town; the separate
integration thread owns material assignment and final in-scene verification.

# Codex brief: textures for modern, cyberpunk and space-opera worlds in the 3D Overworld

The 3D Overworld prototype (this folder, `prototypes/overworld3d`) draws the world map as a small HD-2D diorama
(Octopath Traveler style): low-poly 3D models covered in crisp pixel-art textures, nearest-neighbour filtering, tilted
camera, bloom and tilt-shift. Fantasy, eastern and post-apocalyptic settlements exist. We now need modern, cyberpunk and
space-opera settings. Look at `assets/m/*.png` (house plasters, roof tiles, wallstone, corr_rust, concrete) and the
screenshots in `codex/shots-ref/` for the scale, palette and finish to match.

## Rules (every texture)
- Pixel art, grid-true: every pixel deliberate, no anti-aliasing, no blur, no gradients wider than 3 steps, no noise
  dither. Hue-shifted ramps (shadows cooler, lights warmer), 3 to 6 tones per material.
- Flat orthographic face, no perspective, no baked directional shading beyond 1-pixel bevels (the 3D lights it).
- Tileable: left/right edges match, and top/bottom match unless the file says "single" (facades tile horizontally and
  per storey vertically).
- World density: 24 texels per world unit on buildings; one storey is ~0.26 units = 6-7 texels. Windows 2-3 texels wide.
- Make them by writing a Python (numpy + PIL) generator script, not with the image tool: the image tool cannot keep a
  pixel grid. Keep the scripts in `codex/gen/` so we can re-run and tweak them. You MAY use the image tool for concept
  art (see below) and to look at your own output scaled up x8 to judge it.
- Judge your own output harshly at x8 next to `assets/m/plaster_cream.png` and `roof_terra.png`: if it would look out of
  place on those houses' street, redo it.

## Set A: modern (write to `codex/modern/`)
32x32 unless noted. `siding_white`, `siding_blue`, `siding_yellow` (horizontal lap siding, 1 board = 2 texels);
`brick_red`, `brick_brown` (modern brick, mortar lines); `facade_brick` 64x32 (2 storeys of a brick block: sash windows
with frames, 1 storey = 16 texels); `facade_office` 64x32 (glass curtain wall: blue-grey glass panes with mullions,
a few lit); `facade_concrete` 64x32 (60s concrete apartment block, ribbon windows, balconies); `shopfront` 64x16 single
(ground floor: big display windows, door, awning stub, sign band blank); `shingles_grey`, `shingles_brown` (asphalt
shingle roof); `roof_flat` 64x64 (gravel/membrane flat roof with seams); `asphalt` 64x64 (road surface, fine aggregate,
patch seams), `sidewalk` 32x32 (concrete slabs), `parking` 64x64 (asphalt with white bay lines, tiles both ways),
`lawn` 64x64 (mown lawn, stripe faint), `container_red/blue/green` 32x16 (shipping container side, ribs), `car_paint`
16x16 (just a clean body panel, will be tinted).

## Set B: cyberpunk (write to `codex/cyber/`)
`facade_mega` 64x64 (dark megablock: tiny window grid, 1/4 lit warm/cyan, vents, cables), `facade_stack` 64x32 (stacked
container homes, patched, lit windows), `neon_*` 32x16 single: 6 neon signs (pink, cyan, amber, green, violet, red)
with simple glyph shapes (not real words, not real brands), each on black with the tubes 1 texel wide and a 1-texel glow
halo; `holo_ad` 32x48 single x3 (holographic billboard, cyan/magenta, simple face/product silhouettes, scanlines);
`grate` 32x32 (metal floor grating), `asphalt_wet` 64x64 (dark asphalt with puddle glints), `roof_tech` 64x64 (roof
with AC units, pipes, dish bases seen from above).

## Set C: space opera (write to `codex/space/`)
Planets are spheres seen at overworld scale: equirectangular 128x64 maps: `planet_terran`, `planet_desert`,
`planet_ice`, `planet_lava`, `planet_barren`, `planet_gas_a`, `planet_gas_b` (bands), `planet_ocean`; `ring` 128x8
(planet ring strip, alpha in PNG); `hull_light`, `hull_dark` 32x32 (spaceship/station hull panels, rivets, panel lines);
`hull_lights` 32x32 (hull with window strip, lit); `solar` 32x16 (solar panel); `starfield` 128x128 (tileable black-navy
sky with 1-px stars in 3 brightnesses, a few 2x2 stars, very faint dust); `nebula_a`, `nebula_b` 128x128 (tileable
nebula wisps, RGBA with alpha, pixel-stepped not smooth).

## Concept art (optional but wanted): `codex/concept/`
Use the image tool for 3 paintings of an HD-2D diorama world map at the same camera angle as our screenshots: (1) a
modern coastal town with suburbs, downtown, harbour cranes, highways and farmland; (2) a cyberpunk megacity at night
in a wasteland, megablocks, stacks, neon, an arcology; (3) a space-opera star map as a diorama: planets on a dark
plane, asteroid fields, nebula clouds, stations, glowing hyperspace lanes. These are ideas for me, not textures.

## Delivery
Commit only under `prototypes/overworld3d/codex/` as author `kolacheee <113030175+kolacheee@users.noreply.github.com>`,
no co-author or tool trailers, on branch `claude/project-thread-il0kcm` of the fork
(`kolacheee/Marinara-Engine-kolacheee`); `git pull --rebase` before each push. Push after each set (A, B, C, concept)
so work can start on it while you continue. Write `codex/NOTES.md` listing every file and anything you are unsure of.

# Concept painting prompts

Mode: built-in image generation, one new painting per prompt. Local screenshots and material textures were inspected before drafting these prompts. These are composition and mood studies, not tileable production textures.

## Final camera refinements

Each initial painting below was followed by one image edit. The final PNG is the edited result. Image 1 was the initial generated painting; image 2 was the named local screenshot under `../shots-ref/`. The screenshots guided the camera, not the new subject matter.

### concept_modern_coastal_town.png

Camera reference: `05-wuxia-city.png`.

```text
Use case: precise-object-edit. Image 1 is the modern coastal concept to revise. Image 2 is ONLY the authoritative camera and coarse material reference from the existing 3D Overworld, not a subject to copy.
Make one focused correction to image 1: raise the viewing camera to the steep overhead tilted orthographic view of image 2. Look DOWN onto the map from much higher, with roofs and the ground plan dominant, shorter projected vertical facades, and much less front-on architecture. Match image 2's camera elevation closely (roughly 60 degrees down from the horizontal). Keep no horizon and continuous terrain filling the whole wide 16:9 canvas.
Keep the same modern coastal town content and organization: sheltered teal bay, river, suburbs, compact brick and glass downtown, harbour cranes and cargo ship, container yards, highway and bridge, farmland. Preserve warm afternoon lighting, cream/ochre/rust/slate palette, miniature scale and HD-2D pixel-textured low-poly appearance. Keep all required districts in the frame and legible, with a broadly sharp middle band. Do not copy fantasy architecture or walls from image 2. No text, UI, logos, border or watermark.
```

### concept_cyberpunk_wasteland_megacity.png

Camera reference: `07-scrap-town.png`.

```text
Use case: precise-object-edit. Image 1 is the cyberpunk megacity concept to revise. Image 2 is ONLY the authoritative high tilted camera and coarse material reference from the existing 3D Overworld, not a subject to copy.
Make one focused correction to image 1: raise the viewing camera to the steep overhead tilted orthographic view of image 2. Look DOWN onto the map from much higher, with roofs, arcology terrace plans and the ground plan dominant, shorter projected vertical facades, and much less front-on architecture. Match image 2's camera elevation closely (roughly 60 degrees down from the horizontal). Keep no horizon and continuous terrain filling the whole wide 16:9 canvas.
Keep the same cyberpunk city content and organization: rectangular dark megablocks with sparse amber/cyan windows, rusty container home stacks around the perimeter, abstract neon glyph signs and two holographic silhouettes, wet roads, elevated links, one massive planted terraced arcology with a warm central luminous spine, and visible barren wasteland around the city. Preserve blue-black night atmosphere, cool shadows, localized neon bloom, miniature scale and HD-2D pixel-textured low-poly appearance. Keep the whole urban footprint and surrounding wasteland in the frame and legible, with a broadly sharp middle band. Do not copy the flat daytime scrap settlement from image 2. No text, UI, logos, border or watermark.
```

### concept_space_opera_star_map.png

Camera reference: `05-wuxia-city.png`.

```text
Use case: precise-object-edit. Image 1 is the space-opera star-map concept to revise. Image 2 is ONLY the authoritative high tilted camera reference from the existing 3D Overworld, not a subject to copy.
Make one focused correction to image 1: orient the implied dark world-map plane and all stations, asteroid belts, navigation rings and planet rings for the steep overhead tilted orthographic view of image 2. Look DOWN onto the plane from much higher, with the tops of orbital stations and asteroid forms dominant. Match image 2's camera elevation closely (roughly 60 degrees down from the horizontal). Circular navigation rings and station rings on the plane should be broad ellipses, not nearly edge-on. The gas giant's ring should visibly open wider in this raised-camera view. Keep the same planets' recognizable surface patterns and spherical volumes. The terrain in image 2 is a camera reference only: absolutely do not add land, sea, buildings, trees or a board rim.
Preserve the same seven planetary nodes, their relative arrangement, the existing sparse branching network of cyan lanes and its one amber alternative, three orbital stations with solar arrays, chunky asteroid fields, blue-violet and subdued magenta pixel-stepped nebula wisps, sparse stars, midnight navy plane and generous negative space. Keep all nodes in the wide 16:9 frame. Planets hover just over the implied plane with navigation rings, not on pedestals. Keep the miniature HD-2D pixel-textured low-poly appearance, restrained luminous bloom and slight edge-only tilt-shift. Lanes should attach visibly to the navigation rings, curve around obstacles and stay legible. No horizon, text, UI, logos, border or watermark.
```

## Initial generation prompts

## concept_modern_coastal_town.png

```text
Use case: stylized-concept.
Asset type: landscape concept painting for the 3D Overworld prototype, an HD-2D miniature world map; an idea for a game environment, not a texture sheet.
Composition and camera: wide 16:9 landscape, ideally 1536x864 or larger. Match a high tilted orthographic game camera looking down approximately 55 degrees below horizontal, showing lots of roof area and the front and right faces of tiny buildings. No horizon, sky, vanishing point, dramatic low camera, or floating cutaway island. Ground/map fills the entire frame. Moderate diagonal plan alignment. Everything reads at miniature overworld scale, with a coherent navigable layout.
Style and finish: simple low-poly 3D forms wrapped in crisp, coarse, deliberately clustered pixel-art materials, nearest-neighbour appearance, tiny 2-3 texel-wide windows. Restrained HD-2D depth, warm highlights and cool shadows, selective subtle bloom, slight tilt-shift confined to the far top and near bottom edges, broad sharp middle band. Material ramps look limited to 3-6 hues. Strong small silhouettes and clear spatial hierarchy; painterly atmosphere must not dissolve the pixel texture. No photorealism, glossy toy plastic, smooth clay, detailed photographic surfaces, grain/noise overlay, or overcomplicated greebles.
Reference observations: the existing dioramas use cream plaster, ochre, brick-red terracotta, desaturated slate, grey-beige stone/concrete, rusty corrugated metal, olive greens, dark teal water with short pale pixel glints. Settlements occupy the middle of continuous terrain, paths and rivers connect beyond the frame, tree canopies are chunky low-poly volumes. Adapt these materials to the requested setting.
Text: no captions, labels, UI, logos, watermark, signature or readable words.
Primary request: paint a modern coastal town world map, showing suburbs, downtown, harbour cranes, highways and farmland together in one coherent diorama.
Scene and layout: a sheltered dark-teal coastal bay and short river estuary, a compact modest downtown of brick mid-rises and a few blue-grey glass offices near the waterfront; surrounding low detached houses in cream, faded blue and pale yellow siding, grey and brown pitched shingle roofs and small green gardens. Readable streets connect all districts. A working harbour with two or three unmistakable gantry cranes, piers, warehouses, ribbed red/blue/green shipping containers and a small cargo ship sits on the bay. A divided asphalt highway curves through the outskirts and crosses the river on a simple bridge, with a sensible junction into town. Rectangular gold and muted green farm fields border the outer suburb; a tree belt separates farms from the road. Keep roads narrow at world-map scale and buildings small enough that the distinct districts and surrounding terrain read at once. Allow generous calm water and fields to balance the town density.
Lighting and mood: clear warm late-afternoon light, cool blue-grey shadows, muted greens and ochres, restrained pale warm window accents. Welcoming and grounded, contemporary rather than futuristic. Every required district should be recognizable at thumbnail size.
```

## concept_cyberpunk_wasteland_megacity.png

```text
Use case: stylized-concept.
Asset type: landscape concept painting for the 3D Overworld prototype, an HD-2D miniature world map; an idea for a game environment, not a texture sheet.
Composition and camera: wide 16:9 landscape, ideally 1536x864 or larger. Match a high tilted orthographic game camera looking down approximately 55 degrees below horizontal, showing lots of roof area and the front and right faces of tiny buildings. No horizon, sky, vanishing point, dramatic low camera, or floating cutaway island. Ground/map fills the entire frame. Moderate diagonal plan alignment. Everything reads at miniature overworld scale, with a coherent navigable layout.
Style and finish: simple low-poly 3D forms wrapped in crisp, coarse, deliberately clustered pixel-art materials, nearest-neighbour appearance, tiny 2-3 texel-wide windows. Restrained HD-2D depth, warm highlights and cool shadows, selective subtle bloom, slight tilt-shift confined to the far top and near bottom edges, broad sharp middle band. Material ramps look limited to 3-6 hues. Strong small silhouettes and clear spatial hierarchy; painterly atmosphere must not dissolve the pixel texture. No photorealism, glossy toy plastic, smooth clay, detailed photographic surfaces, grain/noise overlay, or overcomplicated greebles.
Reference observations: the existing dioramas use cream plaster, ochre, brick-red terracotta, desaturated slate, grey-beige stone/concrete, rusty corrugated metal, olive greens, dark teal water with short pale pixel glints. Settlements occupy the middle of continuous terrain, paths and rivers connect beyond the frame, tree canopies are chunky low-poly volumes. Adapt these materials to the requested setting.
Text: no captions, labels, UI, logos, watermark, signature or readable words.
Primary request: paint a cyberpunk megacity at night embedded in a barren wasteland, with dark megablocks, stacked container homes, neon streets and one unmistakable arcology.
Scene and layout: a compact dense urban core occupies the central region of a broad map, surrounded on all visible sides by readable dusty desaturated brown-grey wasteland with sparse broken infrastructure and roads continuing beyond frame. Several imposing rectangular megablocks have coarse grids of tiny windows, roughly one quarter lit warm amber or cyan. A lower outer belt of irregular rusty patched container stacks forms lived-in dense districts. One monumental terraced arcology with broad stepped shoulders, integrated dark planted terraces and a glowing central spine anchors the city; it is visibly a self-contained complex, distinct from the ordinary towers. Ground streets and a few elevated links connect districts and extend into the wastes. Rooftops show simple AC boxes, pipes and dishes at low-poly scale. Small hot-pink, cyan, amber, green, violet and red neon glyph signs accent a few alleys; glyphs are abstract geometric marks, never readable words or brands. A few simple cyan/magenta holographic billboard silhouettes. Dark wet asphalt has short pixel glints and localized reflections.
Lighting and mood: blue-black night, restrained cobalt ambient fill keeps the wasteland and building masses legible. Warm window dots contrast against cyan and sparse magenta accents. Small localized bloom around emissive details only; do not smother the whole city in luminous fog. Do not frame this as a street-level skyline or endless city carpet; the city's shape in the wasteland is essential. Calm negative space around the density.
```

## concept_space_opera_star_map.png

```text
Use case: stylized-concept.
Asset type: landscape concept painting for the 3D Overworld prototype, an HD-2D miniature world map; an idea for a game environment, not a texture sheet.
Composition and camera: wide 16:9 landscape, ideally 1536x864 or larger. Match a high tilted orthographic game camera looking down approximately 55 degrees below horizontal, showing lots of roof area and the front and right faces of tiny buildings. No horizon, sky, vanishing point, dramatic low camera, or floating cutaway island. Ground/map fills the entire frame. Moderate diagonal plan alignment. Everything reads at miniature overworld scale, with a coherent navigable layout.
Style and finish: simple low-poly 3D forms wrapped in crisp, coarse, deliberately clustered pixel-art materials, nearest-neighbour appearance, tiny 2-3 texel-wide windows. Restrained HD-2D depth, warm highlights and cool shadows, selective subtle bloom, slight tilt-shift confined to the far top and near bottom edges, broad sharp middle band. Material ramps look limited to 3-6 hues. Strong small silhouettes and clear spatial hierarchy; painterly atmosphere must not dissolve the pixel texture. No photorealism, glossy toy plastic, smooth clay, detailed photographic surfaces, grain/noise overlay, or overcomplicated greebles.
Reference observations: the existing dioramas use cream plaster, ochre, brick-red terracotta, desaturated slate, grey-beige stone/concrete, rusty corrugated metal, olive greens, dark teal water with short pale pixel glints. Settlements occupy the middle of continuous terrain, paths and rivers connect beyond the frame, tree canopies are chunky low-poly volumes. Adapt these materials to the requested setting.
Text: no captions, labels, UI, logos, watermark, signature or readable words.
Primary request: paint a space-opera star map as an HD-2D diorama: small planet spheres arranged above a continuous dark map plane, asteroid fields, nebula clouds, orbital stations and glowing hyperspace lanes.
Scene and layout: the plane is deep midnight navy with sparse tiny white and pale blue star specks. Establish a coherent navigable network of approximately seven clearly separated planetary nodes at miniature scale: a blue-green terran sphere, a warm ochre desert sphere, a pale cyan ice sphere, a charcoal lava sphere with sparse orange seams, a muted grey barren moon, a larger banded gas giant with a thin flat ring tilted in the SAME world plane perspective, and a deep blue ocean sphere. Planets have simple faceted rounded silhouettes and coarse pixel-cluster surface patterns; they hover a little above the implied dark plane, with restrained grounding glows, not on physical pedestals. Different sizes create hierarchy without one planet dominating the frame. Two or three small recognizable orbital stations, with light/dark panelled hulls and blue solar arrays, sit near nodes. Uneven belts of tiny chunky low-poly asteroids create route obstacles. Sparse blue-violet and subdued magenta nebula patches are low layered cloud volumes with pixel-stepped wispy contours, allowing plenty of dark negative space. Thin glowing cyan hyperspace lanes lie on the plane and connect planetary nodes in a small branching navigable graph; one warm amber alternative branch adds hierarchy. Lanes curve gently around asteroid fields, remain distinct, and visibly terminate at nodes or small orbital navigation rings.
Lighting and mood: soft cool ambient illumination, warm cream highlights on sunward planet surfaces, subtle controlled emissive bloom on lanes and station lights; broad sharp central band with slight edge tilt-shift. This is a miniature strategy overworld viewed from above at a tilt, not a cinematic astronomical panorama, flat infographic, solar-system orbital diagram, or physical board with a visible rim. Keep objects, route topology and obstacles easy to read.
```


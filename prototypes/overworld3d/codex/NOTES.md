# Codex texture deliveries: index

Four Codex runs made these in parallel, one per set. Each set's folder has its own notes file listing every file with its size,
description, decisions and open questions:

| Set | Folder | Notes | Generator |
| --- | --- | --- | --- |
| A modern | `modern/` | `modern/NOTES-modern.md` (+ `manifest.json`, `validation.json`) | `gen/modern_generate.py` |
| B cyberpunk | `cyber/` | `cyber/NOTES-cyber.md` (+ `validation.json`) | `gen/cyber_textures.py` |
| C space opera | `space/` | `space/NOTES-space.md` (+ `space_validation.json`) | `gen/space_generate.py` |
| Concept art | `concept/` | `concept/NOTES-concept.md` (+ `concept_prompts.md`) | image tool |

Naming: delivery textures use the plain names from the brief (`modern/siding_white.png`, `cyber/neon_pink.png`,
`space/planet_ice.png`). `review_*` PNGs are review sheets, not textures; each set has `review_on_box.png` showing its
textures on isometric boxes next to the existing plaster/terracotta house for scale.

Polish rounds (see each set's notes): weakest textures reworked after x8 and 3x3-tiled review; space hulls redesigned as
plated hull (they read as masonry before) and solar as a cell grid.

Open points the runs flagged:
- UV scale, in-engine lighting and bloom are unverified in the prototype (all sets).
- Modern: `facade_brick` keeps the brief's 16-texel storeys, so it reads about twice as tall per storey as the 6-7-texel
  office/concrete facades; scale it down on the model or regenerate it at 7-texel storeys if that looks wrong in engine.
- Cyber: palette limit applied per material, so composite facades exceed 6 colours; holo ads have opaque black backgrounds.
- Concept: camera matched to `shots-ref/` by eye, not calibrated.

# Codex texture deliveries: index

Four Codex runs made these in parallel, one per set. Each set's folder has its own notes file listing every file with its size,
description, decisions and open questions:

| Set | Folder | Notes | Generator |
| --- | --- | --- | --- |
| A modern | `modern/` | `modern/NOTES-modern.md` (+ `modern_manifest.json`) | `gen/modern_generate.py` |
| B cyberpunk | `cyber/` | `cyber/NOTES-cyber.md` | `gen/cyber_textures.py` |
| C space opera | `space/` | `space/NOTES-space.md` (+ `space_validation.json`) | `gen/space_generate.py` |
| Concept art | `concept/` | `concept/NOTES-concept.md` (+ `concept_prompts.md`) | image tool |

Naming: every file carries its set as a prefix (`modern_siding_white.png`, `cyber_neon_pink.png`, `space_planet_ice.png`)
so the parallel runs could not clash; the names after the prefix follow the brief. `*_preview_*` / `*_review_*` PNGs are
x8 review sheets, not textures.

Open points the runs flagged:
- UV scale, in-engine lighting and bloom are unverified in the prototype (all sets).
- Modern: brick facade uses 16-texel storeys as the brief said; office and concrete facades use 8-texel storeys.
- Cyber: palette limit applied per material, so composite facades exceed 6 colours; holo ads have opaque black backgrounds.
- Concept: camera matched to `shots-ref/` by eye, not calibrated.

# Concept art handoff

Scope: only the three concept paintings requested in the brief. All deliverables are in `prototypes/overworld3d/codex/concept/`. No texture sets, generator scripts, application code, shared `codex/NOTES.md`, branches, commits or pushes were created or changed by this task.

## Files

Sizes are exact on-disk bytes. The images use the image tool's native 1672 x 941 output (approximately 16:9), without resampling or conversion.

| File | Size | Format / dimensions | Description |
| --- | ---: | --- | --- |
| `concept_modern_coastal_town.png` | 3,370,852 bytes | 1672 x 941, RGB PNG | Warm coastal town with suburbs, brick/glass downtown, harbour cranes and cargo ship, highway bridge and farmland. |
| `concept_cyberpunk_wasteland_megacity.png` | 3,440,843 bytes | 1672 x 941, RGB PNG | Night megacity with dark megablocks, container stacks, neon streets, a planted terraced arcology and surrounding wasteland. |
| `concept_space_opera_star_map.png` | 2,073,726 bytes | 1672 x 941, RGB PNG | Seven planetary nodes over a dark plane, three orbital stations, asteroid belts, stepped nebula wisps and cyan/amber hyperspace lanes. |
| `concept_prompts.md` | 15,845 bytes | Text | Complete initial generation prompts and the final screenshot-guided camera refinement prompts. |
| `NOTES-concept.md` | 4,351 bytes | Text | This inventory, decisions, validation and remaining uncertainties. |

## References and decisions

- Inspected all three screenshots first: `01-overview.png`, `05-wuxia-city.png`, and `07-scrap-town.png` under `../shots-ref/`.
- Inspected `plaster_cream.png`, `roof_terra.png`, `wallstone.png`, `corr_rust.png`, and `concrete.png` under `../../assets/m/` before generation. Used their cream, terracotta, slate/stone and rust material families as the starting point.
- Used the built-in image generation tool for all paintings. Each scene received an initial generation and one focused camera edit. The final images replace only this task's own initial drafts; there are exactly three delivered paintings.
- The first passes were too shallow. The final edits used the Wuxia screenshot as the direct camera reference for modern/space and the scrap-town screenshot for cyberpunk. The final views show more roofs, terrace plans and station tops, with no horizon or floating terrain slab.
- Modern: warm afternoon, compact downtown, readable suburban/farm transition and a working port rather than a skyline dominating the whole map.
- Cyberpunk: a large planted stepped arcology is the primary landmark; lower patched homes and surrounding wastes make the urban footprint readable. Night lighting stays bright enough to inspect materials and routes.
- Space: seven distinct planets, three stations, a sparse connected cyan lane graph and one amber alternative. Broad planet/station rings help establish the tilted dark map plane. Planet sizes and distances are compositional, not astronomical.
- Kept the paintings free of labels, real brands, signatures and UI. Full prompts, including all final edits, are in `concept_prompts.md`.

## Validation and uncertainties

- Visually inspected all generated and revised paintings for required scene content, framing and material style. Verified the three final files with Pillow `verify()` and full image decoding using `/home/kolache/art-tools/venv/bin/python`; confirmed PNG, RGB, 1672 x 941. Final copies were checked byte-for-byte against the selected image-tool outputs.
- The camera is visually matched to the screenshots, not numerically calibrated against the prototype camera. Small perspective and detail-density differences remain possible.
- These are illustrative HD-2D concept paintings. They are not tileable textures, do not guarantee a strict pixel grid or 24 texels per world unit, and include generated lighting/bloom. Building proportions, road junction geometry, lane endpoints and material complexity still need production interpretation.
- No in-engine placement or performance validation was performed. No dependency installation, package build, `pnpm check`, or code review was run: this task changes only art and its handoff text, and those workflows could write outside the user's allowed directories.
- No unanswered decision blocked delivery. The only filename without the `concept_` prefix is the explicitly requested `NOTES-concept.md`.

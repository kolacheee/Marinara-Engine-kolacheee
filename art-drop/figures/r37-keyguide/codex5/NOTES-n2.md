# n2 "sweep" — result notes

## Status

Four built-in image-tool edit attempts were made, reaching the requested limit. **None fully passed BRIEF5.md.** Attempt 4 is the selected best available raw result in `out/n2.png`, not a claim of exact compliance. It has a relatively compact face and clear swept top with cropped nape. Attempts 1–3 are retained unchanged in `out/rejected/n2-attempt-1.png` through `n2-attempt-3.png`.

Each call used the original `head-guide-key3.png` as edit target and attached `style-ref-r26.png` as style-only reference. Only n2 was worked on.

## What the selected result achieves

- 1536×1024 canvas; front, right-facing side and back in the requested order.
- Recognizable young man with an eye-covering swept grey top, broad highlight bands, green visible eye, brow scar and asymmetric smile.
- Three head-and-neck views with no body, shoulders, clothes, props, ground or text.
- Yellow and olive placeholders are visually painted over. Neck shading is darker beneath the jaw and lighter below, with no added neck ornament.
- Hair is wide and visually continuous; the back has a cropped nape above skin.

## Remaining weaknesses

- Exact guide registration failed. The front chin remains around y655–665 rather than ending at y641. The face/jaw silhouettes and proportions are not preserved exactly.
- Neck silhouettes moved and changed width. Approximate non-magenta spans at y700: front x239–323 versus guide x248–327; side x713–805 versus x718–807; back x1200–1288 versus x1208–1287. These output measurements use a broad color threshold because the edges are softened.
- Pixels are not exact uniform 10×10 squares on the guide grid. Fine edge blending and smaller details remain, especially around the face and scar.
- The palette and background are not exact. The PNG contains 49,261 distinct RGB colors; only 13 of 1,572,864 pixels exactly match any permitted palette entry (including background and optional blues). The most frequent background color is RGB (252,3,250), not #FF00FF. Slight background variation and softened boundaries remain.
- Hair greys drift in hue, and skin tones differ from the requested hexadecimal values. Thus four-tone-per-material recolorability is not met.
- The swept top is clear, but the sides could read more decisively as very short cropped hair. Exact correspondence of the asymmetrical sweep between views is imperfect.

## Attempt review

1. Rejected: front jaw below guide boundary, fine/soft pixels, shaggy sides, changed neck silhouettes.
2. Rejected: clearer cropped sides, but front chin still low; neck placement/width and pixel grid drift.
3. Rejected: jaw even lower, altered neck proportions, fine/soft pixels and overly long side locks.
4. Selected fallback: relatively compact face and clear nape, but the geometry, grid and palette failures above persist. No fifth attempt was made.

## Raw-output verification

`out/n2.png` is a byte-for-byte copy of the built-in output:
`/home/kolache/.codex/generated_images/01a27600-dd3a-7200-a3d2-cd00536f1f91/exec-e687e2e5-db63-465f-a93b-0c6a1c87d314.png`

Byte equality was checked. No shrinking, palette snapping, cleanup, cropping, resampling, or other image postprocessing was performed. Pillow was used only to inspect dimensions, colors and sample coordinates. Exact prompts and input roles are recorded in `PROMPTS-n2.md`.

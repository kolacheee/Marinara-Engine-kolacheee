# hd — Attempt 2

Exactly one built-in image-tool edit was made in this run. The edit target was `head-guide-key3.png`; `style-ref-r26.png` was attached as a style-only reference. Only hd (short, tousled, spiky tuft hair) was requested. The exact submitted prompt is appended under `Attempt 2` in `PROMPTS-hd.md`; Attempt 1 is preserved.

`hd.png` is a byte-for-byte copy of the raw tool output, verified against the generated file. No resizing, palette snapping, cleanup, or other image modification was performed. Dimensions: 1536 × 1024. SHA-256: `76cd2d3dde17ad15b84a88f777c816b40b0433ed5fb587776ddbf3846967fa18`.

## What worked

- The back-view yellow strip is visually gone: continuous hair covers the central back skull down to the neck. A read-only check of x=1190–1299, y=600–641 found zero yellow-like pixels (R>170, G>140, B<100). This regional check is not a guarantee of every boundary pixel.
- The spiky, tousled top remains prominent. All three views show short grey hair with chunky locks and highlight bands, with yellow lateral ear areas visible.
- The sheet retains front, right-facing side, and back order at approximately the original positions. No body, shoulders, clothes, props, labels, or facial features were added. Hair stays above y=960.

## Honest weaknesses

- The nape does NOT end precisely at the requested y=641 boundary. At x=1240, dark hair-edge pixels extend through approximately y=647; olive resumes around y=648. In the source, this column is already olive at y=642. The dark lower edge therefore overlaps the top of the original neck by several pixels. The strict requirement against a dark line across the olive dummy is not fully met.
- The tool repainted and textured exposed dummy pixels. At (280,690), the neck changed from RGB (150,120,0) to (159,122,2). At (280,580), the yellow head changed from (255,240,60) to (254,220,10). Exact dummy preservation failed.
- The output has 34,890 distinct RGB colors. No pixels are exactly #FF00FF; the most common background color is RGB (252,3,250). Hair is not restricted to the specified four greys and outline.
- Large pixel clusters are present, but fills have texture and edges have softened transitions. The image does not meet the strict flat, uniform 10×10 block, no-antialiasing requirement.
- The back has a fairly horizontal dark terminal edge. The side has a relatively heavy descending rear lock, and the front fringe is heavy. Short-nape shape and consistent forward tuft direction could be clearer.
- Exact head geometry preservation cannot be claimed from this generated result, even though overall scale and placement look close.

The supplied guide already contains several yellow and olive tones. The prompt explicitly asked to preserve those existing pixels, rather than flatten them; the tool did not preserve them.

This is an imperfect raw result, not a fully compliant asset. It is retained at the requested `out/hd.png` path. No second tool call or corrective edit was made, honoring the one-attempt limit. The earlier rejected file at `out/rejected/hd-before-attempt2.png` was left unchanged.

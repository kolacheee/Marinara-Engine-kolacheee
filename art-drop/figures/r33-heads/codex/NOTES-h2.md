> Reviewer note (added after the run): Codex saved no h2 itself. out/h2.png is its unchanged candidate rejected/h2-c-2.png, picked on review: bodies 0 px offset in all three views, braid on the correct shoulder in each view. Its exact-palette and soft-edge failures described below still apply, as they do to h1 and h3.

# h2 edit attempts — rejected

No compliant final image was produced. No `out/h2.png` was created, because the brief requires rejecting blurred or altered-base results. All three raw generated PNGs were copied unchanged to `out/rejected/h2-c-1.png`, `h2-c-2.png`, and `h2-c-3.png`. No resizing, cleanup, palette snapping, or compositing was performed.

## Method

Used the built-in image tool to edit `head-guide.png`, with `style-ref-r26.png` supplied as a style-only reference on every attempt. Only design h2 was requested. No repo files or other designs were edited.

## Comparison with the guide

The guide is 1536×1024, with six exact colors. Its bald heads begin at y462. Its bottom occupied row is y831, with the bottom edge at y832 (the request describes this approximately as y830). Original sprite bounds are front x118–457, side x678–877, back x1078–1417. Blocks follow x=8 modulo 10 and y=2 modulo 10.

All outputs retained 1536×1024 and the correct front / right-facing side / back order. Visual braid placement improved: front viewer-right, side behind the shoulder, back viewer-left. Hair has more volume than a tight cap, although the stylized flicks remain somewhat bushy and the side/back locks do not form a completely consistent three-dimensional hairstyle.

However:
- Attempt 1 has 71,008 distinct colors. The magenta and body shading were globally changed; edges are softened.
- Attempt 2 has 73,936 colors, only 8 exact #FF00FF pixels, and dominant background #FC03FA. It avoids the earlier 10-pixel downward displacement, but a thresholded lower silhouette reaches y832 in the front rather than the guide's y831, and the side reaches x707 rather than x708. Every pixel differs in the exposed lower-body sample rectangles.
- Attempt 3 has 82,212 colors, only 8 exact #FF00FF pixels, and dominant background #FC03FA. Exposed lower-body samples differ at 9,000/9,000 front pixels, 2,500/2,500 side pixels, and 9,999/10,000 back pixels. Rectangles use y782–831 inclusive and x118–297, x738–787, x1218–1417 respectively. These comparisons include all pixels in the rectangles, including surrounding background where applicable.
- None preserves the flat four-color hair palette or truly solid 10×10 blocks. The tool repainted pixels despite explicit preservation instructions.

These are failed candidates, not production-ready sprites. Exact original body preservation could not be established for any attempt, and their visible blur independently requires rejection. No unauthorized postprocessing was used to conceal the failures.

## Final prompt (built-in image tool)

Precisely edit head-guide.png, the FIRST image. Treat it as a locked pixel-art canvas. Preserve the existing background and all existing body pixels exactly. 1536x1024. Do not repaint or re-render the image. Only add the following hair and face pixels over the existing three heads. Second image style-ref-r26.png is STYLE ONLY for large flowing hair locks and highlight clusters, never its characters.
h2 hairstyle: centre parting, blue headband, long hair with real volume at least 1.4x bald head width, loose locks falling past cheeks and ears, a few loose face framing strands, gathered into one thick plaited braid. Warm smile, soft brows. Not a round bushy helmet and not a tight cap.
LEFT FRONT: braid over viewer's RIGHT shoulder onto chest.
MIDDLE SIDE facing RIGHT: braid on FAR shoulder HIDDEN behind shoulder, never visible in front of chest. One profile eye and smile.
RIGHT BACK: braid over viewer's LEFT shoulder. Hair only, no face.
Keep ALL bodies exactly located and same size as original, with lower cutoffs precisely through y831, edge y832, original bald head tops y462. Do not shift them down by 10 pixels. Preserve body shades, silhouettes, arms, shoulders and necks wherever not covered by hair.
Use flat HARD blocks on the existing 10x10 grid: x=8 mod10 and y=2 mod10. No blur, no texture, no gradients, no anti-aliasing. Do not create small pixels.
BACKGROUND EXACT #FF00FF. HAIR EXACTLY FOUR FLAT COLORS #3a3a40 #6e6e78 #a4a4ae #d8d8e0. New outlines, eyebrows, lashes #24161f. Blue headband and tie #183080 #2848c0 #6088f0 only. Eyes #20c040 and #ffffff. Lips #a04848. Keep guide skin colors unaltered. No other colors. No clothing, ground, props or text. Pixel-perfect preservation of original base outside the face/hair edit is the highest priority.


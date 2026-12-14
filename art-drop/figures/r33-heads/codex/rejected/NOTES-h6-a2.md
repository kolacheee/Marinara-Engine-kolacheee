# h6 — curtain bob

Saved `out/h6.png` as a byte-for-byte copy of the second built-in image-tool result. No resizing, cleanup, palette snapping, or other image processing was performed. Canvas size is 1536×1024. This is a raw draft with substantial specification failures, not an exact compliant sprite sheet.

## Observed strengths

- New straight bob with a heavy brow-covering fringe, outward-flicking ends, grey locks and highlight bands; distinct from the windswept, braid and waves designs.
- Correct FRONT / right-facing SIDE / BACK order, with a broadly consistent haircut across views.
- Flat unimpressed mouth; green front eyes with small white glints. No accessories or facial hair.
- A strip of neck remains visible, although the front neck is short and dark and the silhouette still feels somewhat stiff.

## Honest weaknesses

- The bodies were redrawn and shifted downward. Their bottom edge is approximately y=867 instead of the guide's y=832. Positions and body pixels are not preserved exactly.
- The background is visibly magenta but is not flat #FF00FF: only 2 pixels have that exact value; the top-left pixel is #F10EF0. The most common background color is #FB04F9.
- The file contains 49,105 RGB colors, so the four-grey hair palette, guide skin palette, and other exact color restrictions are not satisfied. Fine texture and color variation are present.
- Block sizes and edges do not consistently follow the guide's exact 10×10 grid. Some edges and fills have softened, irregular or textured pixels.
- The eyes visually approximate green irises and glints, but exact 2×2–3×2 art-pixel geometry, one grid-aligned white glint, and dark rims are not reliably achieved.
- The front hair ends approach the shoulder level; the requested chin-length cut reads slightly longer at the sides. The side fringe projects prominently.

## Attempts and provenance

The first result moved the bodies and introduced texture. It is preserved unchanged at `out/rejected/h6-attempt1.png`. The brief's single retry also failed strict preservation requirements; that raw retry is the requested `out/h6.png`.

Mode: built-in image tool, editing `head-guide.png`, with `style-ref-r26.png` supplied as a style-only reference. No repo files or other designs were edited.

Final prompt:

> Edit the FIRST image, head-guide.png: change hair and faces only. Preserve its exact 1536x1024 canvas and every original pixel below y=652; bodies end at y=832, do not move or redraw them. Preserve perfectly flat #FF00FF background. Second image is drawing STYLE ONLY; do not copy characters or texture. Draw h6: straight chin-length bob with blunt heavy fringe hiding brows and outward-flicked ends, big clean locks and highlight bands, at least 1.4x head width. Same bob FRONT left, SIDE facing right middle, BACK right. Narrow unimpressed green eyes, flat mouth, subtle nose; back hair only. Keep the existing neck visible, hair ends beside jaw, never across neck. No beard or accessories. Each front eye is a dark-rimmed solid #20c040 iris 2x2 to 3x2 art pixels with ONE white glint, no large whites. Hair only #3a3a40 #6e6e78 #a4a4ae #d8d8e0, outlines #24161f, lips #a04848, original skin palette. Exact hard 10x10 pixel blocks aligned with guide, flat fills, absolutely no texture, blur, gradients or antialiasing. Keep all mannequin positions and sizes identical to FIRST image.

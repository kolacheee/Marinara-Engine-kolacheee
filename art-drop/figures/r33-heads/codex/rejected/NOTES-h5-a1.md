# h5 — bun

Saved `out/h5.png` is the second raw built-in image-tool output, copied byte-for-byte without resizing, cleanup, palette snapping, or compositing. Canvas is 1536×1024. Only h5 files were written; repo/ and all other designs were left untouched.

## Design review

- High messy bun, blue ribbon, two loose side locks, fringe, rounded face, and open smile are present.
- Views remain front (left), right-facing side (middle), and back (right), at approximately the guide's positions and scale.
- Neck skin and the gaps beside it remain visible. Hair does not form a solid jaw-to-shoulder mass.
- This is a new bun design rather than a reprise of h1–h3.

## Honest weaknesses — not a strictly compliant production sprite

- **Background is not flat #FF00FF.** Only 9 of 1,572,864 image pixels are exactly #FF00FF. The most frequent color is #FB03FA; the top-left pixel is #EF0CF0. The apparently magenta field contains variation.
- **Palette is not exact.** The RGB output contains 70,055 distinct colors, rather than only the brief's prescribed colors. Hair reads grey and ribbon reads blue, but their shades are not constrained to the specified hex values.
- **The 10×10 grid is not strictly obeyed.** There are uneven blocks, sub-grid details, softened boundaries, and color variation within nominally flat areas.
- **Bodies are not preserved pixel-for-pixel.** The lower image region at y≥700 differs from the original guide. Gross silhouettes and placement look close, but unchanged mannequin pixels and exact registration cannot be claimed.
- **Eye specification remains imperfect.** Green eyes have white highlights, but the white areas are irregular and cannot be called exactly one 10×10 glint cell per eye. Iris geometry is not an exact 2×2 or 3×2 art-pixel rectangle.
- Fringe is broader and heavier than “wispy.” The front side locks are relatively short. Bun, ribbon, and pulled-up sections vary in shape across views; the side bun is more rear-heavy and the back ribbon placement is not a precise turnaround match.
- Smile reads open and cheerful, but the side mouth is rather square. Hair width relative to the bare head is not consistently 1.4× in every view.

The first attempt was rejected for texture/grid and eye issues and retained unchanged as `out/rejected/h5-attempt-1.png`. One retry was made as requested by the roster. The second is the delivered raw attempt, with the remaining failures disclosed here rather than corrected through prohibited post-processing.

## Method and final prompt

Built-in image tool, editing `head-guide.png`, with `style-ref-r26.png` supplied as a style-only reference.

```text
Edit image 1 head-guide.png ONLY, applying original h5 "bun" hair and face to its existing three heads. Image 2 style-ref-r26.png is ONLY for broad locks and chunky highlight shapes, never for character designs, texture or layout.
MOST IMPORTANT: This is a crisp low-resolution sprite sheet displayed at 10x nearest-neighbor scale. Every art pixel must be an EXACTLY flat solid 10x10 image-pixel square matching the source guide's grid. No painterly texture within blocks, no dithering, no color noise, no antialiasing, no blurred outlines, no small pixels or sub-grid details. Flat #FF00FF background everywhere. Keep guide's 1536x1024 canvas. Keep ALL body pixels unchanged; same mannequin locations, scale, silhouettes, bottom cutoffs. Only draw the new heads over the guide. FRONT left, SIDE facing right middle, BACK right. Don't shift, resize or redraw bodies.
Only h5: hair pulled UP into a large high messy BUN tied with a BLUE RIBBON, with two narrow long side locks in front of ears and a few thin separated fringe wisps. Original design distinct from windswept short hair, braid and shoulder-length waves. Bun and updo consistent in all three views. Large locks outlined by one 10x10 art pixel, using broad flat highlight bands. Hair silhouette 1.4x the bare head width. Front round cheeks and bright open smile; side right profile one eye, eyebrow, nose and smile; back only hair. Preserve head size.
Eye correction is critical: front eyes are small SOLID GREEN rectangles 2x2 or 3x2 ART pixels each, surrounded by dark outline; replace just ONE green cell in each eye with ONE 10x10 white glint square. No separate eye whites or sclera. Green makes up most of the eye interior. Side eye same rule. Brows #24161f. Nose subtle, happy open mouth with #a04848 lip pixels and #24161f interior.
Keep the original neck visibly exposed. Side locks must be thin and OUTSIDE the central neck and jaw-to-shoulder gaps; shoulders unchanged. No hair covering the nape, no beard or neck-filling mass.
Exact flat palette: hair only #3a3a40 #6e6e78 #a4a4ae #d8d8e0; outlines/brows/lashes #24161f; ribbon only #183080 #2848c0 #6088f0; iris #20c040; single eye glints #ffffff; lips #a04848. Skin only guide colors #dfab7d #a16353 #ecc69f #673333 and original outline #211314. Preserve original body colors exactly. No extra colors. NO large glossy white patches in eyes. No text. OUTPUT RAW 1536x1024 image.
```


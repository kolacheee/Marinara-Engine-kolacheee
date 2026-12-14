
## Attempt 1

```text
Use case: precise-object-edit.
Edit the FIRST attached image, head-guide-key3.png, as the actual base image. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: study its chunky hair clusters, large flowing locks, highlight bands and dark outline, but do not copy any hairstyle, character, face, clothing, layout or colors from it.

Create ONLY hairstyle hf, "knot": hair gathered into a big ROUND KNOT ON TOP OF THE HEAD, held by a visible hairpin; sides drawn up tight; a few SHORT wisps at the nape; ears free. Show the SAME hairstyle in all three existing views: left FRONT, center SIDE facing RIGHT, right BACK. A substantial round coiled bun sits at the crown in each view, with broad curved locks and clean highlight bands describing the gathered hair. The hairpin uses only the pure-blue accessory palette. Keep the tight sides clear of the existing yellow ear areas; do not draw ears.

INVARIANTS: Keep the original 1536x1024 canvas, flat #FF00FF background, original head and neck sizes, exact positions and view order. Do not recenter, move, enlarge, shrink or reinterpret the dummy heads. Draw hair over the supplied dummy as a wig on a wig stand. All source pixels not covered by new hair or its pin must stay EXACTLY unchanged. The source has yellow and olive color variations: retain them exactly wherever exposed; do not repaint, flatten, shade, outline or improve the dummy. Do not add any new yellow, gold, olive, skin or green pixels. Do not draw any face, eyes, brows, nose, mouth, ears or beard. No body, shoulders, clothes, props other than the hairpin, ground, labels, text or borders.

COVERAGE: Hair must cover the entire top and back of each skull down to a clear forehead and temple hairline. No yellow scalp may show through ABOVE the hairline, between the topknot and scalp hair, or through gaps in the hairstyle. In the BACK view cover the WHOLE back of the skull with hair, leaving only the existing free ear areas exposed to the sides. The knot joins continuously to the swept-up scalp hair. Short nape wisps end in deliberately drawn outlined tips. Keep every hair pixel above y=960. The topknot silhouette is big and stylized, while the sides remain tight to the head.

PIXEL STYLE: Octopath Traveler HD-2D sprite hair, using the second image only as a rendering-style reference. Use chunky pixel clusters, four grey tones, broad curved locks and stepped highlight bands. Draw on the FIRST image's existing grid: each art pixel is a uniform 10x10 block of image pixels, aligned to the guide's grid. One-art-pixel (10 image pixels) dark outline around the hair and along its contact with the dummy, but NO outline added around exposed dummy areas. Hard square stepped edges only, with no blur, antialiasing, gradients, texture, tiny subpixels or soft lighting.

EXACT NEW-COLOR PALETTE: Hair fills only #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline only #24161f. Hairpin only #183080, #2848c0, #6088f0. Background remains opaque #FF00FF, not transparency. Preserve existing exposed source colors without alteration.

Return one edited sheet with these three views, preserving the original canvas and dummy geometry. Hair and hairpin are the only additions.
```

# h4 — elder

## Delivery
- `out/h4.png` is the second built-in image-tool edit, copied byte-for-byte from its generated PNG. No resizing, cleanup, palette snapping, compositing or other image processing was performed.
- Canvas verified: 1536 × 1024.
- First attempt retained as `out/rejected/h4-attempt1.png`. One retry was made from the original guide, as directed by the roster.
- Edit target: `head-guide.png`. Style-only reference: `style-ref-r26.png`.
- Only h4 output files were written; repo/ and other designs were not modified.
- SHA-256: `1916e87a1aadb5ad7f6de62d66546f8f382d9edac543cecc8be87098194e4cf4`.

## Honest weaknesses — not a fully compliant production asset
- The background is visibly magenta but is NOT flat exact #FF00FF. Only 4 pixels are exactly #FF00FF. The most common RGB colour is (250, 4, 250).
- The output has 64,954 distinct RGB colours. It therefore fails the restricted palette; hair, beard, skin and blue tie colours are approximations with additional shades.
- The image imitates coarse pixel art, but edges and fills have interpolation/texture and do not consistently follow the original uniform 10×10 block grid. Some facial detail is smaller than one art pixel.
- The three figures remain in the correct front / right-facing side / back order and broadly retain their original placement and scale. However, the tool repainted the bodies instead of preserving exact pixels. Of 99,000 original non-background body pixels in rows 682–831, only 54 are byte-identical. Approximate silhouette bounds in that region differ by one pixel at the front right edge and profile left edge.
- Front neck exposure is only a thin skin band beneath the beard. The profile neck is clearer, but the back tail extends onto the upper torso and covers much of the central neck. The requested jaw-to-shoulder clearance is not fully achieved.
- Eyes read primarily green with small white highlights and less sclera than the first attempt, but exact 2×2–3×2 art-pixel geometry, one uniform 10×10 white glint and exact iris colour are not met.
- Heavy brows read rather stern; the face is not as weathered or gently tired as requested. The moustache and beard are fairly short and full, but the exposed mouth is broad.
- Recession, swept-back grey locks and a blue-tied short tail are recognisable. Front and profile hair are somewhat narrower than the requested 1.4× width; the back sweep is more strongly V-shaped than the other views suggest.
- The first attempt was rejected for colour texture, excessive eye whites and weak front neck clearance. The retry improved the receding silhouette and green-eye construction but did not solve the strict raster requirements. The saved deliverable is the raw retry, not a claim that every constraint passed.

## Tool and final prompt
Built-in image_gen image-edit mode, with both local reference paths supplied. The following is the complete final prompt:

```text
Use case: precise-object-edit. EDIT INPUT IMAGE 1, head-guide.png. Input image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, big flowing locks, highlight bands, thick brows and dark outline. Do not copy its characters, faces or hairstyles.

Create ONLY design h4 "elder": same middle-aged to elderly man in FRONT (left), SIDE profile facing RIGHT (middle), BACK (right). Receding swept-back hair with broad exposed forehead and receded temples, swept locks gathered in a SHORT tail at the nape, tied with a small pure-blue tie. Full SHORT beard and moustache fitted tightly to the jaw, weathered face, heavy brows, kind tired eyes. This is a new distinct design: no youthful windswept fringe, braid, headband, side-parted shoulder-length waves or copied reference character.

LOCK the original 1536x1024 canvas, flat exact #FF00FF background, mannequin size, position, order and all body pixels below the chin. Original heads are centered near x288,768,1248 and y557; original bodies end y831. Preserve that placement and the large empty magenta space above. Do not zoom, recenter, resize, move, extend or redraw the bodies. Only add the hair and facial features to their heads.

CRITICAL NECK VISIBILITY: beard must finish at the jaw, not extend down the neck. Leave a clearly visible band of original skin between jaw/beard and shoulders. No beard or side hair filling the jaw-to-shoulder gap. Keep tail short, above shoulder level, with neck visibly exposed in side and back views.

Pixel art on the guide's actual 10x10 image-pixel block grid (x boundaries at 8 mod 10, y boundaries at 2 mod 10). All features, curves and highlights use whole chunky 10x10 blocks, hard stair-step edges, NO blur, antialiasing, soft gradients, subpixel details or speckle. Hair has big stylised swept locks and broad highlight bands, at least 1.4x the original head width, with a one-art-pixel dark outline. Volume should extend sideways/upwards without increasing skull or face size.

Palette strictly: hair AND beard AND moustache use only #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; outlines/lashes/brows #24161f. Keep skin in guide colours only (#dfab7d, #ecc69f, #a16353, #673333; preserve original body outlines #211314). Iris #20c040, glints #ffffff, lips #a04848, accessory tie only blues #183080 #2848c0 #6088f0. No other colours.

Front eyes: EACH eye is a solid dark-rimmed green iris approx 2x2 to 3x2 ART pixels, with exactly ONE white glint art pixel, no separate large whites and no white sclera. Make both pupils look forward naturally. Front has full face, heavy brows, restrained nose hint, mouth in the moustache. Side has one eye with same eye rule, brow, nose and mouth facing RIGHT. Back shows only hair, no facial features. All three are the same receding swept-back hairstyle and short nape tail viewed correctly from three angles. No clothes, labels, props, floor, ground, extra characters or additional designs. Return the raw 1536x1024 image.

RETRY QUALITY CORRECTION — use the ORIGINAL GUIDE as the edit target again. Render this as a flat indexed-colour sprite sheet, not a textured illustration of pixel art. The background must be one uniform exact RGB(255,0,255) everywhere, with no noise, texture, gradients or colour drift. Every 10x10 art block must be a uniform flat colour and every boundary must be razor sharp. Preserve original guide body pixels exactly.
The short beard must be confined to the lower face and end around y632, leaving original neck skin clearly exposed below it through y662. Shorten facial-hair silhouette as needed to show that neck. The back tail must also stop above the shoulders and not cover the whole neck. Avoid bushy outward-curled sides: use broad smooth backward-swept locks, receded temples, a high bald forehead and a small nape tail.
ABSOLUTELY NO WHITE SCLERA: each front eye is a small dark rectangular rim containing solid #20c040 green and exactly one 10x10 white glint block. No white blocks beside or beneath the iris. Same rule for the one profile eye. Eye construction must be clean chunky grid blocks, not miniature detailed eyes.
```


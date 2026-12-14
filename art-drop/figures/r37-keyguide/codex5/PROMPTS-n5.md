# Prompts — n5 cloud

Built-in image tool; four edit attempts. Each used the original guide as edit target and the style image as a style-only reference. Attempt 2 was selected as the closest result after reviewing all four; it still has deviations documented in NOTES-n5.md.

Inputs in order:
1. `/home/kolache/Downloads/figure-samples/r37-round5/head-guide-key3.png` — edit target.
2. `/home/kolache/Downloads/figure-samples/r37-round5/style-ref-r26.png` — style-only reference.

Every call used these two paths in `referenced_image_paths` and `transparent_background: false`. No generated image was reused as input. No resizing, palette snapping, cleanup, compositing or other postprocessing was performed.

## Attempt 1 — rejected: out/rejected/n5-attempt-1.png

```text
Use case: style-transfer. EDIT image 1, head-guide-key3.png, IN PLACE. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, 4 flat tones per material, sculpted hair locks with highlight bands, thick brows, small dark eyes, dark outline, Octopath Traveler HD-2D sprite style. Do not copy its characters, hairstyles, faces, bodies or clothes.

Create n5 "cloud" ONLY: the same adult woman in three views: left FRONT, center SIDE facing RIGHT, right BACK. A BIG ROUND CLOUD OF TIGHT CURLS much wider than the face, held back by a WIDE BLUE BAND ACROSS THE HAIRLINE. Big sculpted curl clusters with crisp highlight bands. Front full face with full muted-red lips and a calm half-lidded confident expression, thick dark brows, green irises, nose hint. Side one half-lidded eye, brow, profile nose and full lips. Back hair only. Same round curly hairstyle seen from three sides. Hair at least 1.4x skull width, outlined in one 10px art-pixel dark outline. Not wavy straight hair, not a bun, not flowing long straight locks.

LOCKED GUIDE GEOMETRY: Keep canvas exactly 1536x1024 and all existing empty space, flat #FF00FF background. Heads stay exactly where they are, same size, with large empty upper canvas. Front skull/ears x188–388, y462–642, centered x288; right-facing side skull x678–878, y462–652; back skull x1148–1348, y462–642. Hair expands around the skulls, never enlarge or relocate the skull/face to fill the canvas. PAINT OVER ALL BRIGHT YELLOW HEAD pixels with skin or hair. Chin and jaw stop exactly at the original yellow/olive boundary, front y642, side y652, NEVER lower. Close the chin and jaw with a dark outline on this boundary. Do not lengthen faces.

PAINT ALL DARK OLIVE NECK pixels with skin matching the face. Preserve exact original stub silhouette: front x248–328 bottom y722, side x718–808 bottom y732, back x1208–1288 bottom y722. Same location, width, length and straight bottom edge. A clear shadow band directly under jaw/chin and lighter lower down; dark outlines only down neck sides, NO outline across bottom. Plain neck: no dots, dimples, creases or lines. No shoulders, body, clothes, props, ground or text. Hair may cover the neck. At nape hair either covers the neck or ends in a clean outlined edge above it, with skin below. Hair complete and connected, no gaps or shoulder-shaped cut-outs. Front hair continues either side of neck, back hair is a solid continuous mass, side hair falls behind neck.

PIXEL GRID: match guide's uniform 10x10 image-pixel art blocks everywhere including face and eyes. Guide grid edges align x=8 modulo 10 and y=2 modulo 10. Crisp hard square stepped edges, no blur, antialiasing, gradients, texture, fine subpixel details or smooth curves.
EXCLUSIVE PALETTE: skin #ecc69f #dfab7d #a16353 #673333 (last sparingly); hair neutral greys ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lashes, brows and ALL outlines #24161f; lips #a04848; hairband pure blues ONLY #183080 #2848c0 #6088f0. Background #FF00FF. NO YELLOW, GOLD OR OLIVE anywhere. Paint all placeholders away.
Return the edited image only, preserving mannequin geometry above all.
```

## Attempt 2 — selected raw result: out/n5.png

```text
EDIT the FIRST attached image, head-guide-key3.png. Preserve its anatomical shapes and positions exactly. The SECOND attached image style-ref-r26.png is ONLY a rendering-style reference, not a subject or composition reference.

Design n5 CLOUD: adult woman with full lips and calm half-lidded confident green eyes; enormous ROUND cloud of TIGHT CURLS held off forehead by a WIDE BLUE HAIRBAND. Grey hair, big chunky sculpted curl clusters with light bands, dark outline. Same character: FRONT left, right-facing PROFILE center, BACK right. Back hair only; no facial features. Do not copy reference characters.

MOST IMPORTANT: RECOLOR THE GUIDE FACE IN PLACE. Do not move the face down to make room for hair. The original front yellow head is y462–642 and x188–388 including ears. Chin outline MUST occupy y632–642 at center x288, not y670. Put eyes at y542–562, nose y582, full lips y602–612. Put forehead and band higher, band across y482–512. The face must retain original head width. Profile keeps its guide shape, nose projection and jaw line y652. Back original head stays x1148–1348 y462–642. All hair grows OUTWARD from these fixed skulls, not downward pushing the face. Keep all original empty upper canvas.

RECOLOR ALL OLIVE NECK skin in its ORIGINAL place with its ORIGINAL exact contour. Front stub x248–328 bottom y722, starts immediately under original jaw at y642. Profile stub x718–808 bottom y732 starts y652. Back x1208–1288 bottom y722. No wider, longer, shorter or shifted neck. Straight bottom WITHOUT bottom outline. Dark side outlines, a simple flat shadow band under jaw, lighter lower neck. Neck has NO dots, lines, crease, dimple or jewellery. Paint all yellow, gold and olive away.

Use a VERY COARSE 10x10 pixel grid, including facial features. Think a 154 by 102 pixel sprite sheet displayed at 10x scale. Every individual art pixel is a uniform 10x10 image-pixel square: eyes built of only a few big squares, lips only a few squares. No smaller squares, no smoothing, no antialiasing, no noise or gradients. Match guide grid origin x8 y2 modulo 10. A single art-pixel outline is TEN image pixels thick. Chunky Octopath Traveler HD-2D style, four SOLID tones per material. Tight curls depicted with coarse squared spiral clusters, not finely shaded balls.

Hair at least 1.4x skull width. All hair complete and connected with no gaps or shoulder cutouts. At nape it either covers neck or ends with clean outline above visible skin. No body, shoulders, clothes, props, ground, text.
EXACT canvas 1536x1024. EXACT flat background #FF00FF. EXCLUSIVE colors: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; lashes brows outlines #24161f; lips #a04848; blue band #183080 #2848c0 #6088f0. No yellow gold olive or any other colors. Return only the edited image.
```

## Attempt 3 — rejected: out/rejected/n5-attempt-3.png

```text
Edit head-guide-key3.png, the FIRST attachment, in place; do not redraw its geometry. SECOND attachment style-ref-r26.png is STYLE ONLY, for chunky pixel clusters, four flat tones per material, sculpted locks with highlight bands, thick brows, dark outline. Do not copy its characters, faces or hairstyles.

Paint design n5 "cloud": adult woman with full lips and calm half-lidded confident look. Enormous ROUND CLOUD OF TIGHT GREY CURLS much wider than face, held back with a WIDE BLUE BAND across hairline. Coarse connected curl clusters. Left full FRONT face with green eyes, thick brows, nose hint, full lips. Middle SIDE profile facing RIGHT with one eye, brow, nose, mouth. Right BACK: hair only. Same character and hairstyle from all three sides. Hair width at least 1.4x original head width, outlined with one art pixel.

Preserve EXACT 1536x1024 canvas and flat solid #FF00FF. Do not center or rescale the composition. Original front skull x188–388 y462–642, side x678–878 y462–652, back x1148–1348 y462–642. Hair expands beyond these skull bounds. Paint every yellow head pixel away. CHIN MUST STAY ON ORIGINAL YELLOW/OLIVE BOUNDARY: front bottom y642, side bottom y652. Front chin dark outline is row y632–641. Front mouth row y602–611, eyes y542–561. No lowered or narrowed face.

Neck: paint original dark olive shapes in skin, preserve EVERY original contour and position. Front neck x248–327, top at jaw y642, bottom row y712–721. Side x718–807, under jaw y652, bottom row y722–731. Back x1208–1287 bottom y722, covered by the curly hair or showing skin below a clean outlined nape edge. Neck outline only sides, no bottom border. Exactly same width and length as guide; no shoulders, flaring or extension. Flat shadow directly below chin; lighter plain lower neck; no dimple dot crease or line.
Hair complete and continuous without gaps or cutouts for shoulders. Back cloud is one solid hair mass, side curls fall behind neck; front curls extend either side of neck.

CRITICAL PIXEL GRID: Use EXACTLY the guide's 10x10 image-pixel square blocks throughout. Not 12px or 13px or tiny pixels. Front neck is EIGHT art pixels wide including side outlines, and EIGHT art pixels tall. The face is about TWENTY art pixels wide including ears and EIGHTEEN art pixels tall. A straight front neck side has 10px outline. Every shape and facial feature uses this SAME grid. Only hard-edged squares and flat fills. No antialiasing, interpolation, blur, painterly shading, texture or gradients.

Use ONLY these exact hexadecimal colors: skin #ecc69f #dfab7d #a16353 #673333; neutral greys for hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; pure green iris #20c040; eye white #ffffff; lashes brows outlines #24161f; full lips #a04848; blue band #183080 #2848c0 #6088f0; background #FF00FF. No yellow gold olive or leftover guide colors. No body, shoulders, clothes, props, ground or text. Return just the raw edited image.
```

## Attempt 4 — rejected: out/rejected/n5-attempt-4.png

```text
EDIT IMAGE 1 IN PLACE: head-guide-key3.png. Image 2 style-ref-r26.png is style-only reference for chunky square pixel clusters, 4 tones per material, sculpted hair highlights, thick brows, dark outline. Do not copy its characters or hairstyles.

Paint exactly the existing yellow heads and olive necks without shifting or resizing their anatomy. Yellow/olive border is the JAW LINE: chin ends there, never lower. Keep the entire neck stub the exact same width, length and position, paint it skin with dark side outlines, a clear shadow band right beneath jaw and lighter lower down. Straight neck bottom, NO bottom outline. No neck dots, dimples, creases or lines. All yellow and olive must be painted away.

Design n5 "cloud" only: adult woman, full lips, calm HALF-LIDDED confident look. Hair is a big ROUND CLOUD OF TIGHT CURLS much wider than face, held back with a WIDE BLUE BAND ACROSS HAIRLINE. Grey hair with four tones, big chunky squared curls. Hair silhouette at least 1.4x head width. Same hairstyle all three views: FRONT left with two eyes, thick brows, nose hint and lips; SIDE middle facing RIGHT with one eye, brow, nose and lips; BACK right with hair only. Hair complete unbroken shapes, no gaps or cutouts for shoulders. Nape hair either covers neck or ends cleanly outlined above visible skin.

Keep original 1536x1024 canvas, flat #FF00FF background, same head sizes and locations, blank space above. NO body, shoulders, clothes, props, ground or text.
KEY GEOMETRY: front head centered x288 ends y642, front neck ends y722; side head ends y652, neck ends y732; back centered x1248. Front neck spans x248–328. The head's chin outline sits ON the original jaw line, not below. Forehead and band must sit HIGH enough to fit face INSIDE the yellow head, never lower the chin to fit the face.

STRICT coarse PIXEL ART using the existing guide's uniform 10x10 image-pixel square blocks everywhere, face included. ONE block thick dark outlines. All edges crisp and square. No small detail pixels, blur, anti-aliasing, gradients or noise. Exact solid palette ONLY:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye white #ffffff;
lashes brows and outlines #24161f; lips #a04848;
band blues #183080 #2848c0 #6088f0.
NO yellow, gold or olive anywhere. Return just the edited image.
```


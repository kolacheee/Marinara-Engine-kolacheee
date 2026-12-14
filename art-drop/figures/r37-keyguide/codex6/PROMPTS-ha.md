

## Attempt 1

Use case: precise-object-edit.
Create ONE edited sprite sheet for hairstyle ha "wedge" only.

INPUT ROLES:
Image 1, head-guide-key3.png, is the EDIT TARGET. Paint hair onto its three existing bald dummy heads, like wigs on wig stands.
Image 2, style-ref-r26.png, is STYLE-ONLY: use its chunky pixel clusters, four-tone hair shading, broad flowing locks, highlight bands and dark hair outline. Do not copy any of its hairstyles, characters, faces, clothing, bodies, poses, or layout.

PRESERVE THE EDIT TARGET:
Keep the exact 1536x1024 canvas and opaque flat #FF00FF background. Keep all three dummy heads at their exact original sizes and positions, with the original left-to-right order FRONT, SIDE facing right, BACK. Do not recenter, enlarge, move, crop or otherwise redraw the dummies. Preserve every exposed original yellow head pixel and dark olive neck pixel exactly, including the source's existing color blocks; do not shade, flatten, recolor or outline those exposed areas. The original dummy is retained beneath the hair.

HAIRSTYLE ha "wedge":
The same chin-length cut seen consistently from front, right-facing side, and back. Thick blunt ends, flaring clearly outward and wide at jaw height, with a heavy fringe swept to one side over the forehead. Ears completely covered with hair. Strong wedge silhouette, broad locks, clearly wider than the head. No accessory. Do not use any other hairstyle.
Hair must cover the whole top and back of each skull down to a clear forehead/temple hairline: absolutely no yellow holes or yellow peeking through above the hairline. In the back view cover the entire yellow back of the skull with a continuous solid hair mass. The chin-length side panels frame the front dummy and terminate at jaw height in thick, fully drawn, outlined ends. Side view keeps the original right-facing exposed yellow profile and has the wedge hair falling behind the jaw/upper neck. Hair is complete and unbroken, with no gaps or imaginary shoulder cutouts. Keep all hair above y=960.

PIXEL ART AND COLORS:
Octopath Traveler / HD-2D sprite hair rendering, adapted strictly to the guide's coarse pixel grid. Every art pixel is a uniform 10x10 image-pixel block aligned with the guide's existing pixel grid. Crisp hard square edges, no anti-aliasing, blur, soft shading, gradients, texture noise, or subpixel details. Use big coherent hair locks and highlight bands, not thin individual strands.
Hair uses only these four neutral grey tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline hair with #24161f, one art pixel (10 image pixels) thick, including the boundary where hair lies on the dummy. No additional hair colors. No new yellow, gold, olive, skin, green or blue pixels.

DRAW ONLY THE HAIR over the retained dummy. Add no eyes, eyebrows, nose, mouth, ears, skin, beard, face details, body, shoulders, clothes, props, ground, labels, text, borders, extra sprites or decorations. Do not change any original pixels outside the new hair silhouette. Return the complete edited 1536x1024 image.

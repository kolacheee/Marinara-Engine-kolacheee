# Prompts — n6 tail

Built-in image tool; edit mode; 4 attempts, no CLI or post-processing.

Every call used these two local image attachments in this order:
1. `head-guide-key3.png` — edit target.
2. `style-ref-r26.png` — style-only reference.

`transparent_background: false` for all calls. All outputs were requested at the guide's 1536×1024 size in the prompt. Attempt 2 is copied unchanged to `out/n6.png` as the closest available result; none fully met the brief. All four raw attempts are retained under `out/rejected/` because each failed strict acceptance.

## Attempt 1

```text
Use case: style-transfer. EDIT THE FIRST INPUT IMAGE, head-guide-key3.png. Produce design n6 "tail" only. The SECOND INPUT style-ref-r26.png is STYLE ONLY: chunky pixel clusters, 4 tones per material, big flowing hair locks with highlight bands, small dark eyes with thick brows, dark outline. Do not copy its characters, hairstyles, faces, bodies or composition.

Keep the FIRST image's exact 1536x1024 canvas, flat #FF00FF background, extensive empty margin, and the same three head placements, scale, and FRONT / RIGHT-FACING SIDE / BACK order. Paint the existing yellow heads and olive neck stubs, rather than composing a new sheet. No text. No body, shoulders, clothes, props, ground.

Subject in all three views is the SAME adult man: long straight neutral-grey hair with a clear centre parting, drawn back into ONE LOW ponytail hanging down the back, and exactly two long loose strands in front of the ears. Big stylized hair, at least 1.4 times the guide head width, distinct flowing locks and highlight bands, one-art-pixel dark outline. No high ponytail, no braid, no bun. A small pure-blue low tie is allowed. Front face: narrow green eyes, heavy brows, stern thin closed mouth and strong nose, adult masculine personality. Side: right-facing profile, one narrow eye, brow, strong nose and thin closed mouth. Back: hair only. The three views show the same hairstyle from three sides.

GEOMETRY IS LOCKED to image 1. Head silhouettes including ears occupy approximately: FRONT x188..387 y462..641, SIDE x678..877 y462..651, BACK x1148..1347 y462..641. Hair expands around these; do not enlarge or move the face/skull. Front chin MUST end at y641, at the exact yellow/olive junction, and side chin MUST end at y651. Close chin and jaw with a dark outline at that junction, never below. Replace every yellow/gold placeholder pixel, including old edge pixels, with allowed skin, hair or outline.

Paint ALL olive neck pixels with the face skin palette. The front and back neck stubs are exactly x248..327 and x1208..1287 down to y721, with their original narrower upper junction; side neck x718..807 down to y731. Retain the original precise neck silhouette, position, width, length and straight bottom; do not widen or extend neck. A clear shadow band immediately under jaw/chin, lighter skin lower down, dark outline on both vertical sides, NO outline across bottom, NO dot/dimple/crease/line on neck. Hair can cover neck. Front long loose strands continue uninterrupted either side of neck; back hair covers neck and continues into one whole continuous solid low tail; side tail hangs behind neck. No shoulder-shaped gaps or cutouts in hair. At nape hair covers neck or ends with a clean outlined edge above skin.

PIXEL CONSTRUCTION: every art pixel is a hard-edged 10x10 image-pixel square matching the first guide grid (grid origin x8,y2). Face details use the same chunky grid as all hair and outlines. No fine subpixel details, blur, anti-aliasing, gradients, texture, glows or dithering.

EXCLUSIVE PALETTE (besides background #FF00FF): skin exactly #ecc69f #dfab7d #a16353 #673333 (deepest sparingly); hair exactly neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848; hair tie only pure blues #183080 #2848c0 #6088f0. Nothing else. No yellow, gold or olive anywhere in the drawing. Retain the source canvas and mannequin registration exactly.
```

## Attempt 2

```text
EDIT image 1 (head-guide-key3.png) IN PLACE for n6 "tail". Image 2 is ONLY a pixel drawing style reference. Preserve image 1 canvas 1536x1024 and exact flat #FF00FF backdrop, three original head sizes/positions and FRONT, RIGHT SIDE, BACK order. Keep all empty canvas around them.

Most critical: the heads must stay the size of the yellow shapes. FRONT chin and jaw end EXACTLY at y642 where the olive neck begins, SIDE chin ends at y652. Do not lengthen faces below those lines. Front head original extent x188-388 y462-642, side x678-878 y462-652, back x1148-1348 y462-642. Paint every yellow head pixel including ears and old outlines. Paint all olive neck as skin within EXACTLY its existing silhouette, with straight original bottom at y722 front/back and y732 side. Front neck x248-328, side x718-808, back x1208-1288. Outline jaw and neck sides in dark ink; NO bottom-neck outline, neck marks, widened/lengthened neck, shoulders or body.

Same adult male with narrow eyes, thick brows, strong nose and stern thin mouth, long STRAIGHT grey hair CENTRE PARTED, pulled smoothly into ONE LOW ponytail, and TWO LONG straight loose strands in front of ears. No swept wavy haircut, curled tips or short bob. Hair is big, at least 280px wide around the 200px heads, but face stays same yellow-guide size. Tail is LONG, reaching about y840, hanging behind the neck in profile, continuous mass covering neck in back view. Front loose strands hang straight either side of neck to about y800. Hair is complete and unbroken, no gaps for imaginary shoulders. Back hair only. Front full face with narrow green eyes; right-facing profile one eye, nose and mouth.

Style reference supplies ONLY chunky locks with highlight bands, four tones per material, thick brows and dark outline. DO NOT copy its characters or hairstyles. Use true coarse pixel art: every visible art pixel a solid 10x10 image pixel block, consistent face and hair, hard staircase edges, 10px outline, no antialiasing/blur/gradients/tiny details.

Only these exact colours: background #FF00FF; skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; outlines/lashes/brows #24161f; thin lips #a04848; low hair tie blue #183080 #2848c0 #6088f0. No other colours. Eliminate all yellow/gold/olive placeholders. Neck clear shadow band just below jaw, lighter plain skin lower down. No text, clothes, props, ground.
```

## Attempt 3

```text
Edit the first image, the yellow-head / olive-neck guide, for design n6 only. Second image is strictly a style reference for chunky pixel clusters, 4-tone shading and large hair locks. DO NOT recreate any reference person.

Preserve EXACT 1536x1024 canvas, #FF00FF background and three original mannequin locations: front, right-facing side, back. Paint over the yellow and olive WITHOUT moving or resizing the heads or neck stubs. The yellow/olive boundary is a hard limit: chin and jaw end there, never extend the face into olive. Front chin bottom y641, side chin bottom y651. Front head centred x288, side x778, back x1248. Original skull begins y462 in all views. Skin neck stays precisely within existing olive area, front x248..327 bottom y721; side x718..807 bottom y731; back x1208..1287 bottom y721. Do not extend or widen neck. Strong flat shadow directly under jaw, lighter plain skin lower down. Dark outline closes jaw and runs down neck sides, but NEVER across neck bottom. No neck crease, dot or dimple.

Same adult MAN in all views: narrow eyes, thick brows, strong nose, stern THIN mouth. Long straight neutral-grey hair, centre parting, drawn into one LOW ponytail hanging freely down back to around y830. Two long straight locks loose in front of ears reaching y790. Hair at crown/sides must be BIG: minimum 280px width around each 200px guide head; broaden the HAIR ONLY, keep head/face original guide size. Hair should have broad flat highlight bands, not waves/curls. One continuous tail, no shoulder-shaped cutouts or gaps. In back view hair completely hides neck. Side tail behind neck, profile faces right. Front full face, side one eye, back hair only.

Draw on the guide's 10x10 image pixel grid, beginning x8,y2. EVERY art pixel is a 10px square, including eyes/mouth/hair highlights. Exactly 10px thick stair-step outlines. All edges CRISP. No antialiasing, soft edges, subpixel marks or gradients. Match the guide's coarse pixel scale, not smaller detailed pixels.

Use ONLY flat colours: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites #ffffff; outline/lashes/brows #24161f; lips #a04848; ponytail tie #183080 #2848c0 #6088f0. Background #FF00FF. Remove EVERY original yellow, gold and olive pixel. No body, shoulders, clothes, props, floor, labels or text. This is repainting three tiny registered heads on their original large empty canvas, NOT a reframed or enlarged portrait sheet.
```

## Attempt 4

```text
EDIT head-guide-key3.png (first image) directly. The second image, style-ref-r26.png, is STYLE ONLY. Keep the first image as the composition; paint over its yellow and olive placeholders. This is design n6 "tail" only.

Highest priority is registration: keep original canvas 1536x1024, solid #FF00FF background, same small head sizes, same positions, same FRONT / RIGHT-FACING SIDE / BACK views. Do NOT move heads upward or make faces bigger. All faces occupy the exact original yellow shapes. The chin ends precisely at the yellow/olive junction, NEVER below. Draw a dark line closing chin and jaw there. Every yellow and olive placeholder pixel including outlines must be repainted.

Draw one adult man, narrow eyes, stern thin mouth and strong nose. Long straight neutral-grey hair with centre parting, pulled into ONE LOW TAIL hanging down the back, two long strands loose in front of ears. Hair big and stylized at least 1.4x head width, with large flowing STRAIGHT locks and broad highlight bands, 1-art-pixel dark outline. Keep the head itself original size; hair may extend beyond it. Front has two straight long strands beside neck, side has single low tail behind neck, back has continuous hair covering neck and continuing down into the one solid tail. The tail tie sits low at nape, not high on head. No braid, beard or bob. The exact same hairstyle in three views. Full face on front, one eye/brow/nose/mouth on right-facing side, hair only on back.

Repaint the olive neck stub as plain skin matching face. EXACT original silhouette, width, length and position with straight bottom. Shadow band directly under jaw and lighter lower down. Dark outline both sides, NO outline across bottom. No neck dot/dimple/crease/line. Never add shoulders, body, clothes, props or ground. Hair may overlap neck but must remain whole, uninterrupted, no shoulder-shaped cutouts.

Use the original guide's coarse pixel scale: hard 10x10 image pixel blocks everywhere, face included. Crisp square clusters, no antialiasing, no blur, no gradients. Reference 2 provides only chunky pixel cluster rendering, four-tone shading, thick brows, small eyes, dark outline and big hair locks, not any character, hairstyle or face.

Only this palette: skin #ecc69f #dfab7d #a16353 #673333 (deepest sparingly); hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848; hair tie only #183080 #2848c0 #6088f0. Background #FF00FF. Nothing else. NO yellow, gold or olive. No text. Return the original composition with the three small head-and-neck placeholders painted in place, maintaining large empty upper and lower margins.
```


# c2 prompts

Tool: built-in image_gen, edit mode. Four attempts total; no CLI fallback.

Every call used these inputs in this order:
1. `/home/kolache/Downloads/figure-samples/r37-round5/head-guide-key3.png` — edit target.
2. `/home/kolache/Downloads/figure-samples/r37-round5/style-ref-r26.png` — style-only reference.

`transparent_background: false`. Each attempt restarted from the original guide. Exact prompts follow. Attempt 2 is copied unchanged to `out/c2.png` as the closest result; all four failed strict checks and are retained under `out/rejected/`.

## Attempt 1

Use case: style-transfer. EDIT IMAGE 1, head-guide-key3.png; do not generate a different composition. IMAGE 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four tones per material, large flowing locks with highlight bands, thick brows, dark outline. Do not copy its characters, faces, hairstyles, bodies or palette.

Create ONLY design c2 "plaits": the same girl of about seven in FRONT / right-facing SIDE / BACK views, in the existing left-to-right order. Two SHORT STIFF BRAIDED PLAITS stick out sideways, with small blue bows; wispy fringe. Child's rounded cheeks, bigger green eyes, small nose, soft chin, small surprised O mouth. Front full face with eyes/brows/nose/mouth; profile one eye/brow/nose/mouth; back hair only.

Preserve the exact 1536x1024 canvas, flat #FF00FF background, and all three existing head and neck positions and sizes. The huge blank upper region stays blank. Existing head bounds approximately front x188–388 y462–642, side x678–878 y462–652, back x1148–1348 y462–642. Paint onto these heads, do not relocate, enlarge or shrink the skull or face. Hair can expand beyond skull: total hair silhouette at least 1.4 times head width, achieved by the outward plaits and a full cap of hair. Paint over ALL yellow/gold pixels including original outline. The chin ends exactly at the existing yellow/olive jaw boundary, NEVER below it. Close jaw/chin with a dark outline. Keep child faces full guide head size.

Paint over ALL dark olive neck with skin, retaining exact stub shape, width, length and straight lower edge. Front stub bounds x248–328 to y722; side x718–808 to y732; back x1208–1288 to y722 (coordinates approximate guide boundaries; actual input edges are authoritative). Shade neck with clear shadow band directly under jaw then lighter skin below. Dark outlines on neck sides only, no bottom outline, no dot, crease, dimple or line on neck. At nape hair ends in clean dark outlined edge with skin below, or covers neck naturally. No body, shoulders, clothing, props, ground or text.

Draw authentic coarse pixel art using the guide's consistent 10x10 image-pixel square blocks, aligned to its existing grid (x=8 modulo 10, y=2 modulo 10). All features including eyes and mouth use this same coarse block scale. Hard edges only: no blur, antialiasing, gradients, thin lines, fine pixels or texture. One art-pixel (10 image-pixel) outline. Hair in clear interwoven chunky locks with broad highlight bands, same short sideways plaits from every angle, contiguous complete hair shapes without shoulder-shaped cutouts.

STRICT palette only: background #FF00FF; skin #ecc69f #dfab7d #a16353 #673333 (last sparingly); neutral-grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye whites #ffffff; lashes/brows/ALL outlines #24161f; lips #a04848; bows ONLY blue #183080 #2848c0 #6088f0. No other colors. No yellow, gold or olive anywhere. Return just the edited image at original canvas dimensions.

## Attempt 2

EDIT the FIRST attached image directly. The second image is ONLY a pixel-art rendering-style reference, never a layout, face, or hairstyle template. This is a strict guide repaint, not a new sprite-sheet composition.

ABSOLUTE PRIORITY: preserve the guide's geometric head, jaw and neck landmarks. Canvas 1536x1024. Do not shift the face downward to make room for hair. Draw hair ABOVE and OUTSIDE the existing skull; face remains inside original yellow area. Front chin bottom y642, side chin bottom y652, back hair nape boundary around y642. Front neck bottom y722, side bottom y732, back bottom y722. No art below those neck bottoms. Front neck x248..327, side neck x718..807, back neck x1208..1287, preserving the original stepped tops. Do NOT widen, lengthen or move any stub. Keep exact source neck silhouette and replace olive with skin. Front head centered x288; side x778; back x1248. Preserve source head size and placement.

Draw c2 "plaits", one girl about seven, FRONT, SIDE facing RIGHT, BACK. Round child cheeks, large but COARSE BLOCK green eyes, tiny nose and a small surprised O mouth. Two SHORT STIFF plaits sticking out sideways, each with a small BLUE bow at tip; wispy fringe, not an adult swooping hairstyle. Clearly braided chunky interlocking locks. Same hair across three views; back no face. Hair breadth at least 280 image pixels including sideways plaits. Big simple locks and broad highlight bands.

EXACTLY 10x10 image-pixel art blocks everywhere including face and bows. Think approximately 20 blocks wide for each bald head, 18 blocks tall, only a few blocks per eye. No details smaller than 10x10. All vertical steps x=8 modulo 10, horizontal steps y=2 modulo 10. Dark outline 10px thick. NO antialiasing, fine pixel rendering, blur, gradients or texture. Large discrete flat color clusters.

Completely repaint all yellow/gold/olive, including old outline. Skin FOUR colors #ecc69f #dfab7d #a16353 #673333; neutral grey hair FOUR colors #3a3a40 #6e6e78 #a4a4ae #d8d8e0; all outlines brows lashes #24161f; green iris #20c040; eye whites #ffffff; lips #a04848; blue bows #183080 #2848c0 #6088f0. Background remains exact solid #FF00FF. ONLY these colors.
Close jaw with dark outline AT the original yellow-to-olive boundary. Neck: dark sides, straight bottom with NO bottom outline, smooth plain skin with broad shadow directly under jaw and lighter lower portion, no dots/lines/creases/dimples. Hair nape ends in a clean outlined edge above skin neck. Complete continuous hair, no gaps or cutouts.
No body, shoulders, clothes, props, ground, text. Keep huge empty upper canvas. Return only raw edited image.

## Attempt 3

Edit head-guide-key3.png (first image) in place. Apply style-ref-r26.png (second image) as rendering style only. Make c2 only: girl age seven, two short stiff grey plaits projecting sideways with little blue bows, wispy fringe, round cheeks, big green eyes, tiny nose and surprised little O mouth. Same girl front / right profile / back.

CRITICAL: THE YELLOW SHAPE IS THE ENTIRE FACE AND SKULL, NOT JUST THE TOP OF THE HEAD. Keep her chin at the BOTTOM OF YELLOW, above the olive. Never draw her face over the olive. Do not shift her face down. Completely recolor the olive as a plain skin neck in EXACTLY the existing shape. Retain the original 80px front/back neck width and 90px side neck width, and original bottom positions. The front head's chin is at y632–641 and her neck occupies y642–721. The side chin is y642–651 and neck ends y731. Back neck ends y721. Do not cover the neck with a lower face. Dark jaw outline goes on the original yellow/olive junction. Preserve all head centers, sizes, ear positions, profile nose position. Add hair outside and over upper skull; plaits can extend sideways.

1536x1024 unchanged solid #FF00FF canvas. Blank upper half stays blank. Coarse 10x10 image pixel blocks, matching input guide grid. Every feature uses these exact same large blocks. Each eye only about 3x3 blocks. Thick brows. 1-block dark outline. Big locks and broad highlight bands in four hair tones. No thin/fine detail, no AA, no blur, no gradients. Hair including plaits width at least 1.4x head width. All hair shapes complete with no gaps.

Exact colors only: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; eye white #ffffff; outlines/lashes/brows #24161f; lips #a04848; blue bows #183080 #2848c0 #6088f0. Background #FF00FF. Paint all yellow/gold/olive away. Neck has dark side outlines, a plain broad shadow band right below jaw and lighter skin below, no bottom outline, no lines/dots/creases/dimples. Nape hair ends cleanly above neck. Front full face, side exactly one eye and profile nose/mouth, back hair only. No shoulders, body, clothes, props, floor, text. Do not copy reference hairstyles or faces. Deliver original-size raw edit.

## Attempt 4

Paint directly over the three colored mannequins in image 1, preserving their silhouette and exact positioning. Image 2 is STYLE ONLY, for chunky locks, four-tone shading, thick brows, dark outline. Do not copy its faces, hairstyles or bodies.

This is design c2 "plaits": a girl about seven with two short stiff plaits sticking out sideways, small blue bows, wispy fringe, round cheeks, large green eyes, small nose, small surprised mouth. Same character front, right-facing side, back. Original 1536x1024 canvas, flat #FF00FF. Maintain huge blank upper part.

Repaint the yellow head IN PLACE as skin and hair. All facial features must fit WITHIN the yellow head. Put her eyes HIGHER in the original head so the mouth and chin fit above the neck: front eyes around y552, mouth around y602, chin at y632–641. Front jaw outline is at y632–641, NEVER at y662 or y682. Side jaw ends at y651. Do not lengthen the face. Keep exact original head size and original ears. Hair may expand beyond the top/sides. Her neck is the olive stub, NOT any part of her face. Simply recolor each original olive stub with skin, preserving exact original silhouette and bottom edge: front x248–327, bottom y721; side x718–807, bottom y731; back x1208–1287, bottom y721. Neck side outlines only, no bottom outline, broad shadow under jaw, lighter lower down, plain with no crease/dot/dimple/line. No shoulders or body.

Use ONLY perfectly square flat 10x10 image pixel blocks on original guide grid, INCLUDING all facial details. 10px is minimum stroke/feature size. Chunky low-resolution pixel art, NOT high-resolution pixel-like illustration. Hard edges, no antialiasing, gradients, blur, mottling or small stray pixels. Render the entire image as if on a coarse ~154x102 grid enlarged tenfold, but preserve given 1536x1024 canvas. One-block dark outline. Wide stylized hair at least 1.4x original head width, clear short braided locks, broad highlights. Wispy fringe of a few simple chunky tips. Plaits project mostly horizontally; hair all connected, no cutouts. Back shows only hair over skull with clean nape edge and skin neck below; side one eye/brow/nose/mouth; front full child face.

STRICT color palette: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; white #ffffff; outlines lashes brows #24161f; lips #a04848; blue bows #183080 #2848c0 #6088f0; background #FF00FF. No other colors. No yellow/gold/olive remains, including old outline. No clothes, props, floor, text. Raw edit only.

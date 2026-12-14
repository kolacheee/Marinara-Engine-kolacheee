# c1 rerun prompts

Mode: built-in image tool, edit. Every call used `head-guide-key3.png` as edit target and `style-ref-r26.png` as style-only reference, with `transparent_background: false`.

Four attempts total. None passed exact geometry requirements. Attempt 3 was copied unchanged to `out/c1.png` as the closest candidate. All four raw outputs are retained under `out/rejected/`. See `NOTES-c1.md` for defects.

## Attempt 1

```text
Use case: precise-object-edit.
EDIT image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel clusters, four flat tones per material, flowing broad hair locks with highlight bands and a dark outline. Do not copy its people, faces, hairstyles, bodies or composition.

Create design c1 "mop" only: the SAME boy of about eight in the three existing views, FRONT, right-facing SIDE profile, BACK, in that exact order. Keep the 1536x1024 canvas and perfectly flat #FF00FF background. Retain all original head positions, scale, skull/face proportions, ears, jaw contours and neck footprints. No text, body, shoulders, clothes, props or ground.

CRITICAL GEOMETRY: paint directly on the yellow head, preserving its full round size and soft child chin. The front chin and its closing dark outline STOP at y=641, exactly where yellow meets olive. Put the chin outline INSIDE the final yellow row y=632..641. Never extend the face or a wide skin block to y=670. Below y=641 there is ONLY the narrow original front neck stub. Preserve the side guide's actual stepped jaw boundary, whose bottom is y=651, and original back head boundary y=641. Do not lower or enlarge any jaw. Front head centered x=288, side x=768, back x=1248; bald heads begin y=462. The front head spans x=188..387 including ears and its lowest jaw row spans x=238..337: use that rounded taper, not a flat wide square jaw.

NECK IS EXACTLY THE ORIGINAL STUB, fully repainted in skin. Front upper stub x=258..317 y=642..661, lower stub x=248..327 y=662..721. Back upper stub x=1218..1277 y=642..661, lower x=1208..1287 y=662..721. Side upper stub x=728..797 y=652..661, lower x=718..807 y=662..731. Respect these exact widths and endpoints. These are thin short stubs, NOT jaw extensions. Clear flat skin-shadow band immediately beneath jaw, lighter skin below. Dark outlines only down the neck's sides. NO outline across bottom, NO horizontal crease or line across neck, NO dot or dimple. Straight skin bottom edges at y=721 front/back and y=731 side. No art below stub endpoints.

HAIR: big rounded MUSHROOM MOP, a domed cap with an EVEN ROUNDED lower edge, at least 1.4 times the yellow head width (about 280 image pixels wide). Gentle irregular broad curved locks inside the silhouette make it messy, not spikes or shag. Exactly one cowlick rises at the back, consistent across views; otherwise rounded dome and continuous rounded edge. Full neutral grey hair with broad highlight bands and 10-pixel dark outer outline. The hair sits above and around the original skull; do NOT squash, shrink or lower the face to make room. Fringe may cover eyebrows but leave ample full round face for open eyes, freckles, small nose and cheerful gap-toothed grin. Keep eyes around y=542..561, freckles around y=572..581, grin around y=592..611, rounded chin terminating y=641. Childlike larger eyes but still chunky readable pixels, dark thick brows partly hidden by fringe, pure green iris, tiny nose hint. One eye, brow, nose and grin visible in right-facing side profile. BACK is hair only over the head, with plain skin neck below the clean outlined nape. Hair ends above the exposed stub, with no gaps or cutouts.

STRICT PIXEL ART: every art pixel is a uniform 10x10 image-pixel block on the source guide's grid (x boundaries at 8 mod 10, y boundaries at 2 mod 10), including face details. Crisp square clusters, hard edges, no blur, no antialiasing, no gradients, no fine subpixel details. Octopath Traveler HD-2D sprite drawing style, flat palette.
Only these colors:
skin #ecc69f #dfab7d #a16353 #673333 (last sparingly);
hair neutral greys #3a3a40 #6e6e78 #a4a4ae #d8d8e0;
iris #20c040; eye whites and teeth #ffffff;
lashes, brows and ALL outlines #24161f; lips #a04848;
background #FF00FF.
Paint every yellow/olive guide pixel completely, including original outlines, using that palette. No yellow, gold or olive anywhere. No accessories required. Return the raw 1536x1024 edited image.
```

## Attempt 2

```text
Edit the FIRST image in place. SECOND image is drawing-style reference ONLY. Preserve first image's 1536x1024 canvas, flat #FF00FF, three head and neck shapes at their EXACT existing positions. Paint yellow head shapes with skin/hair and olive neck shapes with skin. Do not move or stretch these shapes.

c1: SAME eight-year-old freckled boy, front / right profile / back. ROUND mushroom mop, a smooth large dome with an even curved rim, broad grey locks and highlight bands, ONE little cowlick at rear. Not shaggy, not spiky, not pointed bangs. Hair is 280px wide around each original skull. Front and profile: open green eyes, brows under fringe, tiny nose, freckles, gap-toothed grin, full round child face.

MOST IMPORTANT: The FRONT face must remain entirely within the ORIGINAL YELLOW HEAD, with rounded chin and its dark outline at y=632..641, NEVER LOWER. Keep a full-height round face by putting fringe near y=522, eyes near y=542, freckles near y=572, grin near y=592. Do NOT move features down. No wide skin at y=642 or below.
Neck must be painted EXACTLY over olive stub. Front: x=258..317 y=642..661, then x=248..327 y=662..721. Back: x=1218..1277 y=642..661, then x=1208..1287 y=662..721. Side: x=728..797 y=652..661, then x=718..807 y=662..731. NOTHING below those endpoints. Jaw outline lies ABOVE the stub; under it put a clear SKIN SHADOW BAND. Plain neck below, no line or crease on it, side outlines only, no outline across bottom. Follow original side-profile jaw boundary exactly, bottom y=651. Back hair clean nape edge above stub.
No body/shoulders/clothes/props/text. Do not copy reference characters or hairstyles.

10x10 image-pixel blocks EVERYWHERE including eyes and freckles. Crisp stair steps, flat colors, NO antialiasing, gradients, blur, or small detail. Dark outlines 10px.
Use ONLY: skin #ecc69f #dfab7d #a16353 #673333; hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; iris #20c040; whites/teeth #ffffff; outlines/brows #24161f; lips #a04848; background #FF00FF. Completely eliminate yellow and olive guide colors.
Treat the original yellow head outline and olive neck outline as immutable masks for the face and neck. Only the mushroom hair extends outside the original head, upward and sideways. Return the raw 1536x1024 edit.
```

## Attempt 3

```text
Precisely edit head-guide-key3.png (FIRST image). It is an alignment template, not a loose reference. Repaint its three existing bald heads as the SAME freckled eight-year-old boy c1 "mop" in front, right profile, back views. SECOND image is style-only: chunky pixel shading and bold dark contours. Do not copy its characters.

PRESERVE THE FIRST IMAGE'S FACE AND NECK SILHOUETTES PIXEL FOR PIXEL. The chin is already drawn for you: trace the bottom yellow boundary exactly with a 10px dark outline. Change colors inside that head only, and draw hair upward/outward. Do not translate any part of the face downward. Do not let hair push the face lower. Front chin bottom is y641, NOT y670. The face is a full round child face within the original yellow head from y462 to y641. Place the fringe higher, around y512..522; eyes y532..551, freckles y562..581, gap-toothed grin y592..611. Leave softly rounded cheeks and chin below the grin. Front head center x288, profile x768, back x1248. No face rescaling.

Repaint olive into neck skin IN PLACE with exactly the original olive pixel footprint, every existing border and endpoint unchanged. Front and back neck finish at y721; profile neck finishes at y731. Below jaw y641 in front, only the narrow olive stub footprint may contain any skin or outlines; every magenta pixel alongside this stub remains magenta. Front neck x258..317 until y661, then x248..327 through y721. Back analogous x1218..1277 then x1208..1287. Side x728..797 then x718..807. Clear skin shadow band just under the jaw, lighter lower neck, dark side outlines, straight bottom with NO outline. No horizontal line, crease, dots or dimple on neck. No shoulders/body/clothes.

Big ROUND MUSHROOM MOP: broad dome of grey hair, 280px wide, smooth curved even lower rim like a mushroom cap, gentle broad interlocking locks, exactly ONE small rear cowlick. Do not make shaggy spikes. Hair may cover the thick brows, never the green eyes. Full round face, freckles and happy gap-toothed grin. Back shows only round hair mass ending above the skin neck. All three are the same haircut.

Canvas exactly 1536x1024. Background exactly solid #FF00FF. Everything drawn in crisp UNIFORM 10x10 image pixel blocks on guide grid, including facial features. Four flat tones per material, no antialiasing/gradients/blur/small pixels.
Exclusive palette: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites and teeth #ffffff; outlines/lashes/brows #24161f; lips #a04848; magenta background #FF00FF. Paint out every yellow/gold/olive guide pixel. No text or accessories.
The top priority is exactly tracing the existing jaw and neck geometry, not redrawing them in new positions.
```

## Attempt 4

```text
EDIT FIRST IMAGE IN PLACE: head-guide-key3.png. Use SECOND image style-ref-r26.png only for its chunky pixel-art drawing technique, never its characters. Final canvas 1536x1024 with untouched solid #FF00FF background.

Draw c1 "mop" only, same eight-year-old boy on all three original heads: FRONT, right-facing PROFILE, BACK. Round child face, green eyes, small nose, freckles, clearly gap-toothed grin. Thick brows may be covered by the hair. Neutral-grey mushroom mop: big round dome 280px wide, EVEN ROUNDED RIM, rounded broad locks, one single cowlick at the back. Hair extends upward and sideways, never pushes the face down. Make plenty of room for the face by raising the fringe to the original forehead, NOT by enlarging or lowering the jaw.

ABSOLUTE PRIORITY — EXACT GEOMETRY:
The yellow head is a stencil. Paint inside it. Outline its existing edge exactly, especially the chin. Front jaw's FINAL row is y632–641 and must be dark outlined there. NO skin outside the yellow head except the original olive neck stencil. A face ending around y660 or y670 is a FAILED result. Eyes belong at y532–551, freckles y562–581, grin y592–611, with a round soft chin above y641.
The olive neck is another stencil. Paint EXACTLY that shape skin. Do not shift it or widen it even one block. Front: x258–317 y642–661, x248–327 y662–721. Back: x1218–1277 y642–661, x1208–1287 y662–721. Profile: x728–797 y652–661, x718–807 y662–731. Clear shadow band directly under jaw, lighter lower down, 10px dark SIDE outlines, no line or crease on neck, no line on straight bottom. Preserve all original magenta outside these stubs below jaw level. Front/back end y721, side y731. Profile follows original jaw ending y651.
The original head is tall and round, not squeezed into a short slit under hair. Keep original head size and placement: x288 / x768 / x1248. No resizing or translation. Back head shows hair only; nape ends cleanly above neck.

Crisp art made exclusively of uniform 10x10 image-pixel square blocks, including every facial detail and outline. Use source grid x=8 modulo 10, y=2 modulo 10. Large flat clusters and highlight bands, no antialiasing/gradients/blur/textures.
Only use: skin #ecc69f #dfab7d #a16353 #673333; neutral grey hair #3a3a40 #6e6e78 #a4a4ae #d8d8e0; irises #20c040; eye whites and teeth #ffffff; outlines/lashes/brows #24161f; lips #a04848; background #FF00FF. Completely repaint yellow/gold/olive, including guide outlines. No bodies, shoulders, clothes, props, accessories, ground, text.
COPY the guide's jaw and stub silhouette exactly; decorate it. Output the raw edit.
```


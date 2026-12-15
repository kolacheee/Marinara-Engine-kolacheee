# ho — orc crest, Attempt 1

## Result and provenance

**Fails strict acceptance.** The raw result depicts three grey crests with blue ties and tails, but it does not preserve the guide pixels, landmark colours, original outlines, exact palette, or hard 10×10 blocks. This is the single image-tool attempt authorized for this run. No retry or cleanup was performed.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full (including the hair section). Applied BRIEF9's shaved-sides exception to the generic requirement to cover the full skull. The user's one-attempt limit and out/ destination supersede the briefs' retry and codex9/ instructions.

Used the built-in image tool with head-guide-key4.png as the edit target, style-ref-r26.png second as style-only reference, and feature-map-key4.png third as the placement map. The exact submitted prompt is in PROMPTS-ho.md under “Attempt 1”.

out/ho.png is a byte-for-byte copy of the tool's PNG, with no resizing, palette snapping, compositing, cleanup, or re-encoding. It is RGB, 1536×1024. SHA-256 of both the generated source and saved copy: `584cfd1ffe9f3f6c2b790009c420f7aa05ba82bbb6fe78a171d4d7cdfd8b696b`.

## Measurement method

Coordinates below are zero-based, inclusive unless explicitly described as a crop boundary. Exact colour and equality checks used Pillow on the raw PNG and original guide. Bounding boxes use an approximate hair/tie colour mask: abs(R−G)<45, B>=G−15, excluding bright magenta (R>180, B>180, G<80). Because the result is textured and off-palette, those boxes describe the visible layer approximately; they are not exact recovered layer masks. No mask was applied to the saved image.

## BRIEF9 design and layout

- The front, right-facing side, and back order is retained. The sheet has only heads/neck stubs plus hair and ties; no body, clothing, beard, horns, tusks, or rendered facial features were added. The placement map's green eyes were not copied.
- The intended tall crest and rear tied tail are recognizable, with broad swept locks and tapered tail ends. Approximate added-layer bounds: front x172–387/y339–818, side x569–877/y350–808, back x1147–1348/y340–818.
- Those bounds fit the required columns (front x60–515, side x545–1000, back x1020–1475). The mask detects zero hair/tie pixels outside them, including the cut corridors around x528 and x1008, and zero at y>=960. There is substantial bottom clearance.
- Shaved skull is visible, especially beside the back crest around (1180,560) and (1320,570), but it was repainted. There are no explicit stubble dots. The front top reads as a broad swept crest/cap rather than a narrow central strip: its upper silhouette spans roughly x172–387, as wide as or wider than the original front head. The side view likewise has a large backward sweep. This weakens the consistency of the shaved-sides design across views.
- The back view has one central tie and tail. The front shows blue tie ends flanking the neck, and a broad tail below it (approximately x195–367/y642–818). The side tail is approximately x569–697/y642–808. These read as a rear tail, but its width and tie visibility are not tightly matched across views. The front upper locks are visibly asymmetric despite BRIEF8's symmetry requirement for this design.
- Tail tips taper and are outlined, with no obvious straight bottom cut or shoulder cut-outs. The front neck occludes the rear tail; the raw flattened image cannot establish continuity behind the neck.

## BRIEF8 landmarks: colour preservation fails at every mark

The marks remain recognizable and visually unobscured, but **zero pixels in each original landmark rectangle retain #967800**. The coordinates explicitly supplied in the prompt were:

| Landmark | Original inclusive rectangle | Exact #967800 pixels retained |
| --- | --- | --- |
| Front left brow | x248–277, y532–541 | 0 / 300 |
| Front right brow | x298–327, y532–541 | 0 / 300 |
| Front left eye | x248–277, y552–581 | 0 / 900 |
| Front right eye | x298–327, y552–581 | 0 / 900 |
| Front mouth | x268–307, y602–611 | 0 / 400 |
| Side brow | x798–827, y532–541 | 0 / 300 |
| Side eye | x798–827, y552–581 | 0 / 900 |
| Side mouth | x828–847, y602–611 | 0 / 200 |

Examples of frequent replacement RGB values: front left brow (121,92,1), front left eye (133,99,1), side brow (129,98,0), side eye (137,103,1). These are colour shifts, not permitted new hair covering the marks.

## Forehead clearance and side contact

- Within the front forehead span x238–337, the detected upper hair ends at y508, above the y521 exclusion boundary. No detected hair occupies that span from y521 through y630. This clears the actual brow and eye area.
- A literal check through the lower face to y641 finds 130 approximate hair/tie pixels at x238–337/y631–641, associated with the tie/tail near the jaw. Therefore the unrestricted wording “nothing at or below y521” is not fully met within that strip, even though the forehead itself is clear. The tail also continues below the neck in the central columns, as the design requires.
- In the side front span x>=788 (within the side column), upper hair ends around y498 and no hair/tie is detected at or below y521. The side brow/eye/mouth area remains exposed.
- Visually, the side crest root meets the crown/forehead near x788–837/y472–498 without an obvious magenta slit. This is a visual contact check, not proof of an exact overlay on the original contour, since the base has been regenerated.

## Critical precision failures

The source guide already contains several flat yellow and olive regions. The requirement was to preserve those original pixels, not add or remove their existing modelling. Only **2 of 1,572,864 image pixels** match the original image exactly. Across the approximately exposed original dummy mask, **74,096 of 74,098 pixels changed**. These counts exclude approximate hair coverage but cannot distinguish every boundary artifact.

Specific uncovered-pixel comparisons (source → result, RGB):

| Coordinate | Region | Source → result |
| --- | --- | --- |
| (288,560) | Front exposed head | (250,220,0) → (251,214,0) |
| (350,580) | Front head shadow | (225,195,0) → (245,209,1) |
| (280,680) | Front neck | (150,120,0) → (150,113,2) |
| (768,550) | Side exposed head | (250,220,0) → (251,220,16) |
| (758,690) | Side neck | (150,120,0) → (153,116,1) |
| (1180,560) | Back shaved skull | (250,220,0) → (249,214,0) |
| (188,560) | Front exposed olive outline | (110,90,0) → (104,79,7) |
| (218,500) | Front original olive outline | (110,90,0) → (248,212,2) |
| (848,550) | Side exposed olive outline | (110,90,0) → (91,68,2) |
| (868,575) | Side nose outline | (110,90,0) → (114,55,14) |
| (1148,560) | Back exposed olive outline | (110,90,0) → (109,84,12) |
| (10,10) | Background | (255,0,255) → (251,4,250) |

The point at (218,500) also demonstrates a local contour change: an original outline pixel became yellow rather than hair. The nose-edge result at (868,575) is reddish/orange-brown, explicitly contrary to the required original olive outline. Exact head silhouette preservation therefore fails even though gross head placements remain similar.

Palette and grid failures:

- The PNG has **57,493 unique RGB colours**. There are **zero exact pixels** for each requested hair fill (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0), outline (#24161f), or tie fill (#183080, #2848c0, #6088f0).
- There are **zero exact #ff00ff pixels**. The most common background colour is (251,4,250), and the background varies throughout, including the view-cut corridors.
- A guide-aligned 10×10 hair block at x278–287/y382–391 contains 54 colours; an exposed dummy block x278–287/y552–561 also contains 54 colours; background block x8–17/y2–11 contains 21 colours. The result has internal texture and softened edges rather than flat hard 10×10 blocks. The one-block dark outlines are approximate visually, not exact grid-aligned #24161f outlines.

The raw image is retained as requested, but it should not be treated as a compliant interchangeable game layer. The principal failures are base/mark preservation, outline recolouring and contour drift, exact palette/grid compliance, and the inconsistent breadth of the crest across views.

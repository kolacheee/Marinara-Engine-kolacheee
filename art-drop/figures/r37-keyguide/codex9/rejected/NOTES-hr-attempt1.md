# hr — tiefling mane — Attempt 1

## Status

**Does not pass the briefs' strict acceptance rules.** Saved as the requested raw single attempt, not an accepted production layer. Exactly one built-in image-tool call was made; no retry, resize, palette snapping, compositing, or cleanup was performed. Only hr was requested and assessed. User instructions override the briefs' retry and destination instructions.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and BRIEF8.md in full (including the entire hair section). BRIEF9 governs the horn-root openings. Inputs were, in order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement only). The exact submitted prompt is in PROMPTS-hr.md under Attempt 1.

The source guide itself contains several flat yellow and olive tones. Preservation was interpreted as retaining those actual source pixels, not replacing them with a single newly flattened colour.

## Raw file and method

- Raw output: `out/hr.png`, RGB PNG, **1536 × 1024**. Canvas dimensions pass.
- Copied byte-for-byte from the tool's generated output; both files have SHA-256 `9b0378b543ae674832d759ea6cbd80499a2d0a8a4997a5ae2b1b5210f6c8334a`.
- Coordinates below are zero-based, inclusive, in the unscaled raw image.
- Exact RGB comparisons use the original guide. Bounds described as approximate use a neutral/dark pixel classifier: R < 225, max(R,G,B) − min(R,G,B) < 65, B ≥ R − 12. It can also include recoloured brow marks; it is not an authoritative layer mask. Root-window yellow counts use R > 170, G > 130, B < 100 and describe visible yellow-like pixels, not preserved source pixels.

## BRIEF9 design and layout

The result visibly reads as a thick wild grey mane with broad curling/spiky locks and pointed ends, in front, right-facing side, and back order. It falls well below the neck. No horns, accessories, body, shoulders, clothing, beard, or new ears are visible. The same general mane is recognizable across views. However, the face landmarks have been redrawn, especially the darkened brows, so this is not a clean hair-only edit.

Approximate hair/outline bounds:

| View | Output bounds | Allowed column | Assessment |
| --- | --- | --- | --- |
| Front | x 72–458, y 394–887 | x 60–515 | Contained |
| Side | x 544–891, y 394–887 | x 545–1000 | One detected edge pixel outside at (544,747) |
| Back | x 1043–1437, y 394–901 | x 1020–1475 | Contained |

No detected neutral hair pixels cross x=528 or x=1008, or reach y≥960. The mane is wider than each original 200-pixel head and its tips are irregular rather than horizontally cropped. Front hair falls beside the neck; side hair hangs behind the neck; back hair visually covers the skull and neck as a continuous mass, except for the intended root openings. No shoulder-shaped cut-outs are apparent. Front silhouette is roughly balanced, but individual locks are not exact mirror copies about x=288.

### Horn-root openings: fail exact fit

The prompt made the two-block requirement explicit as 20×20 windows above the outer brow ends. The output shows yellow root openings, but their boundaries do not match those windows and they do not preserve the source pixels. The two front windows are not equally clear; the side and back-left windows are substantially obstructed.

| Window | Required coordinates | Yellow-like pixels / 400 | Pixels exactly matching guide / 400 |
| --- | --- | --- | --- |
| Front left | x 238–257, y 482–501 | 342 | 0 |
| Front right | x 318–337, y 482–501 | 372 | 0 |
| Side visible root | x 798–817, y 482–501 | 180 | 0 |
| Back left | x 1198–1217, y 482–501 | 101 | 0 |
| Back right | x 1278–1297, y 482–501 | 285 | 0 |

Examples of blocked roots: (808,490) changes from source RGB (255,240,60) to (29,4,43); (1208,490) changes from (255,240,60) to (9,2,20). These are dark hair/outline pixels where exposed skull was requested. Thus the openings are suggestive rather than reliable two-block horn sockets.

## BRIEF8 landmark preservation: fail

Every required landmark rectangle has **zero pixels exactly matching the guide**. All source marks were #967800, RGB (150,120,0).

| Mark | Coordinates | Exact matches |
| --- | --- | --- |
| Front left brow | x 248–277, y 532–541 | 0 / 300 |
| Front right brow | x 298–327, y 532–541 | 0 / 300 |
| Side brow | x 798–827, y 532–541 | 0 / 300 |
| Front left eye | x 248–277, y 552–581 | 0 / 900 |
| Front right eye | x 298–327, y 552–581 | 0 / 900 |
| Side eye | x 798–827, y 552–581 | 0 / 900 |
| Front mouth | x 268–307, y 602–611 | 0 / 400 |
| Side mouth | x 828–847, y 602–611 | 0 / 200 |

The marks remain recognizable but are recoloured and shifted at their edges. At (258,536), the front brow becomes (41,29,37), nearly the hair outline colour, rather than olive. At y=531 the front dark brow runs are approximately x=246–273 and x=296–323, and the side brow x=798–826, already above the mandated y=532 start. No green irises or white eye glints from the placement map appear, but the darker brow rendering is still an unauthorized face alteration.

### Forehead clearance and side contact: fail

- Front: dark hair edge at **(337,521)** is RGB (47,10,46), replacing guide (250,220,0). At y=521 the right hair edge occupies x=336–357, intruding into protected x=238–337. It therefore fails the prohibition on hair at/below y=521 in that zone.
- Side: at y=521 neutral/dark hair occurs at x=788–790 and x=845–887, including the protected region right of x=788. The swept front lock continues down to approximately y=563 instead of clearing the brow-height face zone.
- Side contact: a thin magenta slit separates the forward hanging lock from the profile. At y=551, x=856–858 has RGB (248,4,250), (255,5,253), and (194,4,190), followed by dark hair at x=859. Source x=856–857 belongs to the skull. Similar magenta pixels occur x=856–858 at y=561. This directly fails the no-gap requirement, even though no magenta was detected over the original upper skull in the narrower y=462–531 check.

## Dummy, outline, background, and pixel rendering: fail

Only **1 of 1,572,864** output pixels exactly equals the corresponding guide pixel. Hair-covered pixels are legitimately different, but the following uncovered samples independently prove widespread repainting:

| Coordinate | Original RGB | Output RGB | Region |
| --- | --- | --- | --- |
| (288,522) | (250,220,0) | (251,218,4) | Exposed forehead |
| (308,566) | (150,120,0) | (140,104,1) | Eye mark |
| (288,606) | (150,120,0) | (132,104,1) | Mouth mark |
| (288,690) | (150,120,0) | (159,122,2) | Exposed front neck |
| (758,690) | (150,120,0) | (159,122,1) | Exposed side neck |
| (868,576) | (110,90,0) | (116,61,16) | Uncovered side nose outline |
| (100,100) | (255,0,255) | (250,4,250) | Background |
| (0,0) | (255,0,255) | (236,12,241) | Background |

The nose-outline sample has shifted from dark olive to brown, explicitly violating the user's outline constraint. All 2,500 sampled exposed front-neck pixels at x=258–307,y=662–711 differ from the source; all 2,000 sampled side-neck pixels at x=738–787,y=672–711 also differ. This is not a pixel-preserving wig overlay.

The result has **65,067 distinct RGB colours**. None of the five exact allowed hair/outline colours (#3a3a40, #6e6e78, #a4a4ae, #d8d8e0, #24161f) occurs anywhere. All 310,606 approximately classified hair/outline pixels are off-palette. None of the 1,472,364 original background positions remains exact #FF00FF; some are legitimately covered by hair, but the untouched-background samples above show the background itself was regenerated.

The art looks pixelated from a distance, but edges and fills contain interpolation/noise instead of constant 10×10 blocks. On the specified grid x=8+10n,y=2+10n, **all 2,464** complete 10×10 cells lying inside the approximate hair mask contain multiple RGB values. Thus the strict hard-block, flat-fill, four-tone, one-block-outline requirements fail. No corrective processing was applied.

## Disposition

Kept the sole raw result at the requested destination with these failures documented. It should not be treated as compliant or ready for game-layer extraction. No additional attempt was made, as explicitly required.

# rd — crown horns — Attempt 1

## Outcome

**Fails strict acceptance.** The raw result depicts paired blue crown horns on front, right-facing side and back dummy heads, but re-renders the dummy, landmarks and background. It also fails the exact palette, hard 10×10 block and front symmetry requirements. Saved as requested despite these failures; exactly one built-in image-tool attempt, no retry and no postprocessing.

Read BRIEF9-ornaments.md and BRIEF6-hair.md in full, and all of BRIEF8.md, including the complete hair section. BRIEF9 controls ornament content and blue palette; the user's one-attempt limit and out/ paths override the briefs' retry/output instructions. Hair coverage requirements do not imply adding hair to this ornament sheet.

Inputs, in order: head-guide-key4.png (edit target), style-ref-r26.png (style only), feature-map-key4.png (placement map only). The exact submitted prompt is in PROMPTS-rd.md under Attempt 1.

## Preservation audit

Coordinates below are zero-based and inclusive. Direct RGB comparisons use the original guide at identical coordinates, with no registration or resizing. The supplied guide itself already has multiple flat yellow/olive clusters; preserving those original pixel values was required. Flattening or reinterpreting them would also be a failure.

Output is RGB, **1536×1024**, matching the guide. However, **1,572,856 of 1,572,864 pixels differ** from the guide. This count includes legitimate horn additions, so the protected-region checks below demonstrate the actual preservation failures separately.

All eight landmark rectangles remain recognisable and visually uncovered by horns, but **all 4,200 landmark pixels changed**. Each should be exactly #967800 / RGB(150,120,0):

| Protected mark | Original rectangle | Changed pixels | Output RGB at rectangle's top-left |
|---|---|---:|---|
| Front left brow | x248–277, y532–541 | 300/300 | (149,122,12) |
| Front right brow | x298–327, y532–541 | 300/300 | (131,102,7) |
| Side brow | x798–827, y532–541 | 300/300 | (140,107,9) |
| Front left eye square | x248–277, y552–581 | 900/900 | (155,123,8) |
| Front right eye square | x298–327, y552–581 | 900/900 | (157,120,6) |
| Side eye square | x798–827, y552–581 | 900/900 | (149,115,11) |
| Front mouth | x268–307, y602–611 | 400/400 | (156,127,5) |
| Side mouth | x828–847, y602–611 | 200/200 | (136,109,5) |

Below y502, where no intentional horn belongs, original non-magenta dummy pixels changed as follows: front **28,599/28,600**, side **30,899/30,900**, back **28,200/28,200**. This is a clear failure of the user's most important precision requirement, independent of how horn boundaries are classified.

Examples of uncovered dummy recolouring:

| Coordinate | Guide RGB | Raw result RGB |
|---|---|---|
| (288,512), front forehead | (250,220,0) | (251,215,1) |
| (238,512), existing front highlight | (255,240,60) | (253,233,63) |
| (288,682), front neck | (150,120,0) | (160,120,1) |
| (768,682), side neck | (150,120,0) | (161,122,2) |
| (1248,682), back neck | (150,120,0) | (162,122,2) |

The background also has colour variation: (0,0) is (238,13,240), (100,100) is (250,3,249), and (800,960) is (250,3,251), instead of (255,0,255). All **98,304 pixels at y960–1023 changed**. No intentional object is drawn there, but the area is not preserved flat magenta.

## BRIEF9 design and BRIEF8 placement

- **Content/view order: visually satisfied.** Two tapered horns rise upward and outward on front/back; overlapping paired horns appear in the right-facing profile. No added face, hair, beard, body, clothes, replacement ears, text or crown band. The coloured face-map features were not copied. Head placement and scale look close, but edge/colour re-rendering prevents claiming exact preservation.
- **Height: too tall.** The original front/back skull is y462–641, 180 pixels tall. Approximate front left horn bounds are x177–266, y254–490 (237 pixels high); right x297–387, y245–490 (246 pixels high), about 1.32× and 1.37× head height. They exceed the requested “as tall as the head” and the prompt's roughly 180–200-pixel guidance. The side pair reaches approximately y245–499, a combined 255-pixel vertical span versus a 190-pixel side skull. Horn boundaries are approximate because the raw image has soft/noisy edge colours.
- **Front symmetry: fails.** The left tip starts around y254 and the right around y245, a roughly 9-pixel discrepancy. Leftmost x177 would mirror to x398 about the guide axis x288 (pixel mapping 575−x), but the right horn reaches only about x387. The overall silhouette is approximately 11 pixels off that mirror relation.
- **Forehead clearance: visually satisfied.** Intentional horn bases end around y490 in front/back and y499 in side, above y521. They do not occupy the front protected forehead strip x238–337 at/below y521 or the side facial strip right of x788 at those rows. This does not excuse the independent recolouring of those regions.
- **Roots on skull: visually satisfied at sampled contacts.** The side horns overlap the upper skull; there is no visible magenta separation. At x758, horn colour at y499 is (22,1,16), immediately followed by yellow (235,188,4) at y500. At x778, the same transition is (30,10,18) to (246,221,70); at x788, (26,4,20) to (242,213,68). These show direct contact at three root columns, not a proof of every boundary pixel. The two horn bases are heavily overlapping in profile, making their individual attachment shapes less distinct.

## Palette and block audit

The blue-family appearance is broadly correct, but **exact colours fail**. The output contains **50,904 distinct RGB colours**, compared with eight in the original guide. Across the entire result, exact #183080 occurs twice; #2848c0, #6088f0, #a8c0ff and outline #24161f occur zero times. Highlights are pale and desaturated rather than the specified exact light blue.

The guide grid is x=8+10n, y=2+10n. Nominal 10×10 cells are not flat: x208–217/y372–381 contains 18 colours, x338–347/y372–381 contains 26, and x748–757/y412–421 contains 21. Even the neck cell x288–297/y682–691 contains 16 colours, and background cell x98–107/y102–111 contains 10. These variations and softened edge pixels fail the hard uniform-block/no-antialiasing requirement. The outline looks approximately one art pixel thick in places but is not a consistent exact 10-pixel #24161f contour.

## Raw-file integrity

out/rd.png is a byte-for-byte copy of the tool's raw PNG; no resizing, palette snapping, cleanup, compositing or corrective edits were performed. The source and saved copy share SHA-256:

`b443cdbc5a7b4e3dad74e1b85e24185417a7f174add6a2771deee6d7bf8a3871`

This is the sole attempt, retained at the requested destination and not accepted as a compliant production layer.


## Accepted by the round runner (Claude), after measuring and an independent QC pass (qc/tusks-horns.md)

Attempt 1 (provisional; a retry is running for symmetry). Tall horns rising up and slightly out, about 1.2x the head height. Weaknesses: most asymmetric sheet (right horn 1 block nearer the centre, tip 1 block higher); 1-block magenta hole between the side horns at x749-757 y295-305; greyish off-palette blocks near x790-805.

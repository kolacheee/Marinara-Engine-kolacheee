# ba — Attempt 1 review

## Result and provenance

Made exactly **one** built-in image-tool edit, using `head-guide-key4.png` as the edit target and `style-ref-r26.png` as a style-only reference. Read both BRIEF8.md and BRIEF6-hair.md in full. Only design ba was requested. The user's one-attempt limit overrides the briefs' retry instructions.

`ba.png` is the raw returned PNG, copied without resizing, palette snapping, cleanup, compositing or re-encoding. It is RGB, **1536 × 1024**. Its SHA-256 matches the tool's source file byte-for-byte:

`75d9cab90ba7cf3881e5cd1e33e91b26377e3e16a20fff8f2fbd9394d02408ff`

**This attempt fails BRIEF8's strict acceptance rules.** It is retained as the requested raw result, not a compliant finished sheet. No second attempt was made. The exact submitted prompt is in `PROMPTS-ba.md` under `Attempt 1`.

## Landmark measurements

Coordinates below are original image pixels, zero-based and inclusive. Each rectangle was compared directly to the same rectangle in the guide, without alignment, scaling or color correction. Every guide landmark pixel is #967800; no output pixel within these rectangles retained that exact color.

| Landmark | Required rectangle | Pixels changed from guide | Finding |
| --- | --- | --- | --- |
| Front left brow | x 248–277, y 532–541 | 300 / 300 | Visually present, recolored; fails untouched rule. |
| Front right brow | x 298–327, y 532–541 | 300 / 300 | Visually present, recolored; fails untouched rule. |
| Side brow | x 798–827, y 532–541 | 300 / 300 | Visually present, recolored; fails untouched rule. |
| Front left eye | x 248–277, y 552–581 | 900 / 900 | Visually present, recolored; fails untouched rule. |
| Front right eye | x 298–327, y 552–581 | 900 / 900 | Visually present, recolored; fails untouched rule. |
| Side eye | x 798–827, y 552–581 | 900 / 900 | Visually present, recolored; fails untouched rule. |
| Front mouth | x 268–307, y 602–611 | 400 / 400 | Covered by the dark moustache/outline. |
| Side mouth | x 828–847, y 602–611 | 200 / 200 | Covered/altered by the dark moustache/outline. |

For example, both (273,607) and (833,607), originally olive mouth-bar pixels, became RGB (50,24,36). The brows and eyes are not visibly covered by the beard, but their exact preservation still fails: (253,537) became (156,119,0), and (253,557) became (163,121,0).

## Placement, length and shape

- **Moustache too low.** BRIEF8 allows it only at y 582–601, directly above the mouth bar. At front (273,597) and side (833,597), output remains yellow-like: (255,216,0) and (248,204,2). Instead, dark horizontal bands appear at y 602–611, with grey moustache fill at y 612–621. The apparent mouth openings are displaced to about y 622–631, roughly 20 pixels below the required y 602–611 opening. At (273,627), the output is yellow (250,203,0), while (273,617) is grey (101,99,115).
- **Chin beard alignment fails.** Although there is beard at y 612, it is part of the misplaced moustache band. The central yellow opening below that band interrupts the intended chin coverage directly beneath the true mouth bar. The lower chin mass resumes around y 632.
- **Too deep for ba.** Approximate beard bounds, including dark outline: front x 210–366, y 582–671; side x 719–846, y 582–671. With the jaw line at y 642, both extend through 30 image rows starting at y 642, about three art blocks, rather than about one block to y 651. Measured dark pixels at (293,667) and (793,667) are (44,18,36) and (52,17,29). The absolute maximum y 760 is respected.
- The front and side form connected short lower-face masses and generally follow the jaws. The back has no visible beard, which is appropriate when nothing protrudes behind the head. No head hair, body, shoulders, clothes, props, added facial features, labels or extra designs are visible. View order is preserved and the overall heads remain in approximately the same locations.
- **Symmetry is imperfect.** At guide-grid block centers in front x 198–377, y 582–671, 20 of 81 mirrored color-class pairs differ across the guide's x = 288 boundary (pixel mapping x → 575−x). This includes shading differences, not just silhouette differences. The lowest front row includes a grey block at x 318–327 without an equivalent opposite block. Exact symmetric geometry/color is not achieved.
- The chunky silhouette broadly resembles pixel art, but the beard has layered horizontal grey bands and a relatively smooth bowl shape rather than clearly articulated compact locks. Its lower edge is broad and nearly flat. Front and side read as related beards, but the strict fitting failures prevent interchangeability with the face sheets.

## Dummy, background, palette and grid preservation

- **Dummy repainted throughout.** In the front upper region x 188–387, y 462–581, 18,799 / 18,800 original non-magenta pixels changed; in the side upper region x 678–877, y 462–581, 18,900 / 18,900 changed. These regions are above the beard. In the back region x 1148–1347, y 462–731, all 32,400 original non-magenta pixels changed despite no beard being added there. Example: back-head (1243,507) changed from (250,220,0) to (248,209,4).
- **Uncovered neck changed.** All 3,200 pixels in front x 248–327, y 682–721 changed. Side neck (763,697) changed from (150,120,0) to (164,120,1). This is unrelated to legitimate beard overlay.
- **Background not flat #FF00FF.** Only 1 of 1,472,364 pixels that were magenta in the guide remains exactly #FF00FF. This comparison includes locations where an expanded beard may legitimately overlay background, but the failure also occurs far from the sprites: (10,10) changed from (255,0,255) to (252,4,249).
- **Palette fails.** The raw result contains 33,549 distinct RGB colors. Exact requested-color counts across the full output: #3a3a40 = 0 pixels; #6e6e78 = 2; #a4a4ae = 0; #d8d8e0 = 0; outline #24161f = 0. The output approximates the grey palette but does not use it exactly, and it introduces textured color variations across the original dummy/background.
- **Uniform hard 10×10 blocks fail.** The nominal beard block x 268–277, y 632–641 contains 84 distinct colors instead of one flat color. Edges and fills show smoothing/texture. Therefore coarse grid alignment does not establish compliance with the no-blur/no-antialiasing rule.

## Measurement method and limits

Used Pillow for read-only inspection, exact RGB comparisons and byte hashes. The supplied `check8.py` could not run because NumPy is unavailable; direct measurements above were completed with Pillow and the Python standard library instead. No image was modified during inspection.

Beard bounding boxes are approximate color segmentation, not exact palette matches: pixels were classified as beard-like when |R−G| < 45, B ≥ G−3, |B−R| < 60 and R < 240, within each head region at y 450–779. This separates near-neutral grey/dark beard from yellow/olive and magenta, but may omit warm edge pixels. Symmetry uses nearest guide/beard palette classes at 10-pixel grid centers; it is a structural diagnostic, not a claim of exact colors. Landmark, dummy, palette and hash counts are exact. Visual checks supplement those measurements.

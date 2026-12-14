# hg — veil — Attempt 2

Exactly ONE built-in image-tool edit was made in this run. The edit target was `head-guide-key3.png`; `style-ref-r26.png` was attached as a style-only reference. Only hairstyle hg was requested. The exact prompt is appended under `Attempt 2` in `PROMPTS-hg.md`.

`hg.png` is the raw output, copied byte-for-byte from the tool's generated PNG. No resizing, palette snapping, cleanup, compositing or re-encoding was performed. Dimensions: 1536 × 1024. SHA-256: `08853dc5a86c3c185481943ad4812b9c40d8e5972f2b190f57e8e4ab6599abfa`. The copy was verified against the source bytes.

## Length — primary correction

- The prompt targeted finished tips at y=930–939, with every hair pixel strictly above y=950.
- Measured dark/grey hair bounds end at y=932 in front, side and back. A broader non-magenta threshold includes edge pixels through y=933 in all three views. These are threshold-based measurements, not exact semantic segmentation.
- All 113,664 pixels in rows y=950–1023 classify as magenta-like background; no visible hair or dark/grey pixels occur in that strip. The length correction appears successful in all three views, with complete drawn tips and consistent lowest endpoints.

## What worked visually

- The design retains the short straight fringe, covered ears, two long flat front panels, and a solid back curtain covering the skull and neck.
- The views remain front, right-facing side, back, with broadly similar placement to the guide.
- Hair extends well below the neck stubs, with stepped outlined tips rather than a straight cropped hem. No obvious shoulder cutouts, body, clothes, accessory or added facial features appear.
- The back curtain is continuous, with no obvious exposed yellow or olive holes.

## Honest weaknesses and brief violations

- Exact background preservation failed. The most common RGB color is (252, 3, 250), not #FF00FF. None of the 614,400 pixels in the top 400 rows exactly matches #FF00FF; neither does any pixel in the bottom y=950–1023 strip. That strip is visually magenta but not the specified exact color.
- The image contains 30,262 distinct RGB colors, rather than the prescribed limited palette. Hair shading and outlines approximate the requested colors and include texture and soft color variation.
- The exposed dummy was repainted. Interior sample rectangles on the front face (2,000 pixels), front neck (1,800), side face (1,200) and side neck (525) each have zero exact pixel matches to the guide. The front face looks simplified and squarer, and the neck appearance changes. Exact preservation of head geometry cannot be claimed.
- Pixel clusters look coarse and broadly consistent, but edges and fills are softened and do not strictly maintain hard-edged uniform 10 × 10 blocks or exact 10-pixel outlines.
- The lower silhouette widens slightly in steps and the ends taper irregularly. The hair reads as straight overall, but is not perfectly flat or parallel throughout. A dark rear hair mass is visible between the two front panels below the exposed neck.
- Highlight bands suggest the reference style, but their textured fills violate the requested four-tone treatment. The result is not fully compliant with the game's exact palette/grid and dummy-preservation requirements.

The guide itself has existing yellow/olive shading despite the brief describing flat dummy colors. The prompt explicitly asked to preserve those original pixels wherever exposed; the tool did not.

The previous rejected image remains at `rejected/hg-before-attempt2.png`; its notes were preserved as `rejected/NOTES-hg-before-attempt2.md`. No second image call or corrective edit was made, in accordance with the user's one-attempt limit. The imperfect raw Attempt 2 result remains at the requested `out/hg.png`.

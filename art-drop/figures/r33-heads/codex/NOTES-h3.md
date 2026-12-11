# h3 — waves

Saved `out/h3.png` as an unchanged byte-for-byte copy of the second built-in image-tool edit. No resizing, cleanup, palette snapping, or other pixel edits were performed. SHA-256: `09c827bb1cd3c78fe564a179dd4104117b08aa5c0bf751265cdda01bc832ebee`.

## Result and weaknesses

- Canvas is 1536×1024. View order is front, right-facing side, back. Broad placement and body scale look close to the guide, but exact preservation was not achieved.
- The hair has a side part, large waves, shoulder-length ends and a cheek curl. The three views are broadly coherent, but the sweep and individual locks are not a precise turnaround.
- The face has sharp brows and a raised mouth corner; the broad smile reads more cheerful than a restrained wry smirk.
- The output is not strict 10×10-grid pixel art. Edge softness, sub-grid details and color variation remain, especially around the hair and facial features.
- The exact palette requirement failed: the image contains 62,312 distinct RGB colors. Hair has many near-grey shades instead of only the four specified greys. Skin and feature colors also drift.
- Background looks magenta but is not flat #FF00FF. There are 12 pixels exactly matching #FF00FF; the most common RGB color is (251, 3, 250).
- Bodies were repainted despite preservation instructions. In the lower-body band y=742–831, 57,989 of 58,000 original non-background pixels differ from the guide. This count includes color changes and does not by itself quantify geometric drift. Exact same-position/same-size compliance cannot be claimed.
- This is a raw generated candidate, not an asset satisfying every technical constraint. The first attempt was rejected for softened edges and preservation/palette failures and is retained unchanged at `out/rejected/h3-attempt-1.png`. The retry still has the weaknesses above.

## Method

Built-in image tool, with `head-guide.png` as the edit target and `style-ref-r26.png` as a style-only reference. Only h3 was requested. No files in `repo/` or other designs were edited.

## Final edit prompt

Use case: precise-object-edit. EDIT IMAGE 1 head-guide.png, do not create a new composition. Image 2 style-ref-r26.png is STYLE ONLY: use its chunky pixel clusters, flowing lock shapes, banded highlights, dark outlines and expressive small eyes; do not copy any of its characters, hairstyles, faces, clothes or poses.

Deliver ONLY design h3 "waves": same new character in FRONT (left), SIDE facing RIGHT (middle), BACK (right). Big wavy shoulder-length hair, side parting, lots of volume (at least 1.4 times the original bald head width), clearly separated large flowing wavy locks with highlight bands, and one lock curling by the cheek. Front face has sharp thick brows, small green eyes, a nose hint and a wry asymmetrical smirk; right-facing profile has exactly one eye, sharp brow, nose and smirking mouth. Back is hair only. These are consistent orthographic views of the same hairstyle, not three different designs.

STRICT PRESERVATION: Canvas exactly 1536x1024. Keep flat opaque background exactly #FF00FF. Preserve the existing three mannequins at their exact original coordinates and exact original size, with original bodies unchanged below the chin. Hair may overlap shoulders as needed, but no body redrawing, shifting, resizing, clothes, props, floor, text or labels. Keep the large empty magenta space above. Original head centers approximately x=288,768,1248 and y=552; existing bodies end at y=831. Do not zoom, recenter or enlarge sprites.

Grid: every art pixel is a hard flat 10x10 image-pixel square matching the guide's existing grid (x boundaries at 8 mod 10, y boundaries at 2 mod 10). All outlines 1 art pixel thick, crisp square steps. No blur, no antialiasing, no gradients, no fine sub-grid detail.
Hair fills use ONLY these four exact hex tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. All outlines, lashes and brows #24161f. Skin only original guide skin tones. Iris #20c040, whites #ffffff, lips #a04848. No accessories needed. Edit only hair and facial features, preserving everything else in image 1 exactly.

Critical correction for this attempt: the output must look like an unfiltered low-resolution pixel sprite enlarged by exactly 10 with nearest-neighbor, NOT a painted approximation of pixel art. Each grid cell must be one completely uniform color, including background. No texture, grain, soft pixels, color variation, compression-like shading or tiny details. Background RGB must be (255,0,255) everywhere outside the sprites. Hair uses EXACTLY FOUR flat grey paint colors as specified, not near-grey colors. Skin exact colors from guide are #dfab7d, #a16353, #ecc69f, #673333; preserve original body outline #211314 where already present. Keep every original body pixel below y=732 exactly intact: original silhouette, shading, arm placement and torso width. Place new hair and face on the original guide without repainting the full image. Use large simple wave clusters, not many fine curls. The original source image is the authoritative geometry and pixel grid.

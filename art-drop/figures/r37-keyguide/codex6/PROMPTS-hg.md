# Attempt 1

Built-in image tool. Edit target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`.

```text
Use case: precise-object-edit.
Edit image 1, head-guide-key3.png. Image 2, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, four-tone hair shading, broad highlight bands and dark outlines. Do not copy any character, hairstyle, face, clothing, pose or composition from image 2.

Create ONLY hairstyle hg "veil" on the three existing dummy heads in image 1: the SAME very long DEAD-STRAIGHT hair in FRONT view at left, SIDE view facing RIGHT in the middle, BACK view at right. Short straight horizontal fringe across the forehead. Ears completely covered. Hair hangs like a straight curtain down the back, and as two flat long panels in front of the ears extending well below the neck stub. No waves, curls, braids, buns, parting, swept fringe, ties, pins or other accessories.

Preserve image 1's exact 1536x1024 canvas, flat #FF00FF background, head sizes, head positions and view order. Do not recenter, enlarge, shrink or shift the heads. Draw the hair ON the existing dummy like a wig on a wig stand. All original dummy pixels not occluded by hair must remain EXACTLY unchanged, including the existing yellow head and dark olive neck pixels; do not repaint, flatten, shade, recolor or outline the exposed dummy. No new yellow, gold, olive, skin or green pixels. Do not add any face, eyes, brows, nose, mouth, ears, skin or beard. No body, shoulders, clothing, props, ground, labels, text or watermark.

The hair must cover the entire top and back of each skull down to a definite short straight fringe hairline and temple coverage. No yellow holes or yellow showing through above the hairline. Back view: cover the entire back of the skull and neck with one solid uninterrupted hair curtain. Front view: two broad dead-straight flat hair panels continue uninterrupted down both sides of the exposed dummy neck, ears covered. Side view: retain the existing right-facing yellow profile, cover the ear area with a long straight panel, and let the full long hair mass fall behind the neck. No shoulder-shaped gaps, cutouts, holes or missing segments. Hair is clearly wider than the head, bold and stylized, and long enough to end well below the neck stub. Keep every hair pixel above y=960. Finish each panel and the back curtain with complete outlined, stepped tapered lock tips at slightly varied heights; do not truncate the long hair at a straight horizontal cut line. Keep the lengths and silhouette consistent across the three views.

Render Octopath Traveler / HD-2D-inspired chunky pixel-art hair using the guide's exact 10x10 image-pixel art-block grid. Every art pixel is a uniform 10x10 hard-edged square, same size throughout, aligned with the guide. Make large coherent straight vertical locks, broad discrete highlight bands, and a one-art-pixel (10 image pixels) outline around all hair edges and wherever hair meets the dummy. Use ONLY these four hair tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Use #24161f for the hair outline. No extra hair colors, tiny subpixels, fine strands, blur, antialiasing, gradients, texture, lighting effects or shadows on the dummy or background.

Return one edited sheet, keeping all exposed guide pixels and background unchanged.
```


# Attempt 2

Built-in image tool. Edit target: `head-guide-key3.png`. Style-only reference: `style-ref-r26.png`. `transparent_background: false`. Exactly one image-tool call for this run.

```text
Use case: precise-object-edit. Make one edited pixel-art hairstyle sheet.
INPUT 1, head-guide-key3.png, is the EDIT TARGET. INPUT 2, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, four-tone shading, large coherent locks, broad highlight bands and dark outlines. Do not copy its characters, hairstyles, faces, clothing or composition.

Draw ONLY hairstyle hg "veil" on the three existing dummy heads: FRONT at left, SIDE facing RIGHT in the middle, BACK at right. Same very long DEAD-STRAIGHT hairstyle in all views: a SHORT STRAIGHT HORIZONTAL FRINGE, two broad FLAT FRONT PANELS in front of and covering the ears, and an uninterrupted straight CURTAIN DOWN THE BACK COVERING THE NECK. Front panels and curtain extend well below the neck stub. No waves, curls, braids, buns, swept bangs, parting, accessories or outward-curled tips.

HIGHEST PRIORITY: LENGTH. Every single hair pixel, INCLUDING the full dark outlines of every drawn tip, MUST end ABOVE y=950 on the 1536x1024 canvas, in ALL THREE views. Aim for the lowest finished tip at y=930 through y=939, leaving at least 84 complete rows of untouched magenta below it. The entire strip y=950 through y=1023 must be pure untouched background. Do NOT let the side or back hang lower than the front. Shorten the lower curtain slightly to achieve this, without moving or resizing the heads. Keep the hair very long, reaching roughly 200 pixels below the existing neck stubs, but finish it safely before y=950. Draw complete outlined stepped tapered tips at subtly varied heights around y=900 through y=939. Do not crop or cut off the hair, and do not end it with a single straight horizontal cutoff. These coordinates refer to the full input canvas with y=0 at its top.

Preserve the exact 1536x1024 canvas, flat #FF00FF background, existing head positions, head sizes, orientation and view order. Do not recenter, enlarge, shrink or shift the dummies. Draw hair ON the existing heads like wigs on stands. Preserve EVERY existing dummy pixel wherever hair does not cover it, including the existing bright yellow head and dark olive neck pixels. Do not repaint, simplify, recolor, flatten, shade or add outlines to exposed dummy areas. The existing guide's pixel colors are invariants even where it already has shading. No new yellow, gold, olive, skin or green. No face, eyes, brows, nose, mouth, ears, skin or beard. No body, shoulders, clothes, props, ground, text, labels or watermark.

Cover the entire top and back of each skull down to a clear short straight fringe hairline and the temples. No yellow may show through above the hairline. Ears covered by hair. FRONT: two flat broad straight panels hang uninterrupted beside the exposed face and neck, finishing in drawn tips well below the neck. SIDE: keep the original right-facing yellow profile unchanged where exposed; long straight hair covers the ear area and falls behind the neck as a complete mass with outlined tips. BACK: completely cover the back skull AND neck with one solid uninterrupted hair curtain; no yellow or olive holes. No shoulder-shaped gaps, cutouts, split back curtain or missing segments. Hair clearly wider than the head, bold and stylized, with consistent width, length and lock arrangement across all three views.

Render Octopath Traveler / HD-2D-inspired chunky pixel-art HAIR on the guide's uniform grid of 10x10 image-pixel art blocks. Same block size throughout, hard square edges, large straight vertical locks, broad discrete highlight bands, and a one-art-pixel (10 image pixels) dark outline around the hair and where it meets the dummy. Use ONLY four neutral hair tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0; outline #24161f. No other hair colors, tiny subpixels, fine strands, blur, anti-aliasing, gradients, texture, lighting effects or shadows on the dummy or background.

Return one edited sheet. Preserve all exposed guide pixels and background exactly. Final length check: the lowest outlined tips in FRONT, SIDE and BACK must ALL be above y=950; target y=930-939, with the bottom margin intact.
```


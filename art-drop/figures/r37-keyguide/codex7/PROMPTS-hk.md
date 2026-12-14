# Attempt 1

Built-in image tool edit. Input 1: `head-guide-key3.png` (edit target). Input 2: `style-ref-r26.png` (style-only reference). `transparent_background: false`.

```text
Use case: precise-object-edit.
Asset type: game hairstyle overlay sprite sheet, hairstyle hk "wings" ONLY.

EDIT INPUT IMAGE 1, head-guide-key3.png. It is the actual base canvas, not just a reference. INPUT IMAGE 2, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, four-tone hair shading, broad lock highlights and dark outline. Do not copy its characters, hairstyles, faces, clothes, poses, or layout.

Keep the exact 1536x1024 canvas and flat #FF00FF background. Keep all three existing dummy heads at their exact original size and position, in the same left-to-right order: FRONT, SIDE facing RIGHT, BACK. Do not enlarge, move, rotate, reinterpret, or redraw the dummy heads. Add only hair and its bows over the original guide, like a wig on a wig stand. Every original yellow head pixel and dark olive neck pixel that is not covered by hair must remain exactly unchanged. The guide already has yellow/olive color variations: preserve those original pixels; do not add shading, recolor them, flatten them, or add outlines around exposed dummy areas.

The one hairstyle is hk "wings": TWO SHORT STIFF BRAIDS standing out SIDEWAYS at EAR HEIGHT, each ending in a SMALL BOW, with a SOFT WISPY FRINGE stopping ABOVE where the brows would be. EARS COVERED. Make the braids unmistakably interwoven, with several broad alternating chunky braid segments, projecting outward like short stiff wings rather than hanging pigtails, loose locks, horns, or buns. Both bows use blue only. The fringe is delicate stepped wisps of hair high on the forehead, not a heavy low fringe; leave generous exposed yellow forehead below it. The skull hair is compact and complete, flowing into the two lateral braids. The overall silhouette is wider than the head due to the two braids.

Show this SAME hairstyle consistently from all three views. Front: one braid projects from each side at ear level, with a blue bow at each outer tip, and the short wispy fringe above the brow zone. Right-facing side: show the same compact skull coverage, high fringe and covered ear; show the lateral braid with correct side-view foreshortening and its small bow, with the far braid naturally occluded as appropriate. Do not turn the side view toward the camera. Back: cover the ENTIRE back of the yellow skull with hair down to the nape, showing the same pair of short lateral braids and blue terminal bows. No exposed yellow skull in the back view.

Cover the entire top and back of each skull down to a clear forehead/temple hairline. No yellow holes above the hairline, and no magenta gaps separating hair from the head. Hair must remain one connected plausible wig form with complete outlined braid tips. Keep every hair pixel above y=960, with ample surrounding magenta. This is short hair: do not introduce long hanging hair panels or a long back braid.

Pixel-art rendering: match the guide's 10x10 image-pixel art blocks and its existing grid alignment. Each art pixel is a uniform solid square; use hard, stair-stepped edges, chunky clusters and a one-art-pixel dark outline around hair and where hair overlays the dummy. Use exactly four hair tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outline color: #24161f. Bow/accessory colors only: #183080, #2848c0, #6088f0. Use broad clear highlight bands and coherent locks in the Octopath Traveler HD-2D sprite style of input 2, but without lighting effects, blur, anti-aliasing, gradients, texture noise, or subpixel detail. Add no new yellow, gold, olive, green, skin color, or other colors.

No face drawing whatsoever: no eyes, brows, nose, mouth, ears, skin or beard. Preserve only the dummy shapes already present beneath the hair. No body, shoulders, clothing, props, ground, shadows on the background, text, labels, borders, extra views, or other designs. Return ONE edited sheet, retaining the original composition and all untouched guide pixels.
```

# h2 — braid: raw image notes

Saved `out/h2.png` is the unchanged raw output from attempt 2, using the built-in image tool. Both input files were supplied: `head-guide.png` as the edit target and `style-ref-r26.png` as a style-only reference. No resizing, cleanup, palette snapping, compositing, or image re-encoding was performed. Byte equality with the tool's saved PNG was verified.

## Result and weaknesses

- Canvas is exactly 1536×1024. View order is front, right-facing side, back.
- The centre part, blue headband, loose framing strands, grey braid over the character's left shoulder (viewer right in front), and smiling face are present.
- **This is not a fully compliant production sprite.** It is the closest of three raw attempts, retained without repairs as requested.
- Background is visibly magenta but is NOT flat #FF00FF. Only 5 pixels in the entire image are exact #FF00FF; the empty top 350 rows contain 167 distinct RGB colors. The upper-left pixel is #F20DF0.
- The image contains 66,009 distinct RGB colors. Hair visually reads grey, but the four exact hair tones are not enforced. Skin and accessory colors also drift.
- The coarse pixel look is approximate. Fine irregular edges, softened transitions, and within-block color variations violate the exact solid 10×10 block grid and hard-edge requirement.
- Bodies were repainted despite preservation instructions. Their placement and bottom alignment are closer to the guide than attempts 1 and 3, but exact body geometry and source pixels are not preserved. All 5,740 pixels in a lower-left front arm sample (x118–187, y750–831) differ from the guide, including color drift.
- The front braid's interwoven construction is somewhat muddy; the side braid is thinner and more vertically stacked. Cross-view consistency is approximate.
- Brows read fairly heavy/angular rather than especially soft. Hair highlight bands have unwanted mottling.
- Attempts 1 and 3 displaced the bodies vertically and are preserved in `out/rejected/h2-attempt-1.png` and `out/rejected/h2-attempt-3.png`. A copy of attempt 2 was saved in `out/rejected/h2-attempt-2.png` before the last retry; it is identical to the selected output.

## Verification

Raw output SHA-256: `f65c66cc260a886a63f9401b2f4613df2b39fc39ae75419d0cf23210fb28aa65`.

Only h2 output files and its rejected attempts were written. The `repo/` directory and other designs were not touched.

## Prompt used for the selected output

```text
Use case: precise-object-edit. Edit the FIRST input image, head-guide.png, in place. The SECOND input, style-ref-r26.png, is STYLE ONLY: borrow chunky pixel clusters, big flowing hair locks with highlight bands, expressive small dark eyes and dark outlines. DO NOT copy any reference character, hairstyle, face, clothing, pose or composition.

Create ONLY design h2 "braid": the SAME character in all three existing views. Centre-parted voluminous hair with a simple blue headband, loose face-framing strands, and long hair gathered into ONE thick interwoven braid falling over the CHARACTER'S LEFT shoulder to the chest (viewer RIGHT in the front view). Warm smile and soft brows. Front full face with two eyes, brows, nose hint and mouth. Middle true SIDE profile facing RIGHT, one eye/brow, nose and smiling mouth. Right BACK view shows hair only, no face. Maintain anatomically consistent braid routing across views: in back view the braid gathers toward image-left shoulder and passes forward, not a second long braid hanging down the back.

CRITICAL PRESERVATION: Use the first image as the fixed canvas, exactly 1536x1024. Preserve the existing mannequins' size, positions, proportions, silhouettes, and order exactly: FRONT left, SIDE facing right middle, BACK right. Preserve every body pixel below the chin except where the new braid/loose hair naturally overlays it. No shifting, scaling, recentering, cropping, body redraw, clothes, props, floor, labels or text. Keep all existing empty space including the large magenta area above the heads. Keep the backdrop flat exact #FF00FF. Heads remain centered at approximately x288, x768, x1248, original crown y462, original chin around y652; bodies end y832. Hair can extend around existing heads, but never move or enlarge heads or bodies.

PIXEL TECHNIQUE: Match the first image's exact coarse grid: each art pixel is a solid 10x10 image-pixel square, aligned with guide grid (x edges at 8 mod 10, y edges at 2 mod 10). Hard orthogonal stair-step edges, no antialiasing, blur, subpixel marks, textures, gradients, or little detailed pixels. Hair silhouette at least 1.4x original head width, with large clearly separated locks and a one-art-pixel (10 image pixels) outline.

STRICT PALETTE: Hair fills use ONLY these four neutral greys: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. All hair/face outlines, lashes and brows #24161f. Skin uses only existing guide skin colors. Iris #20c040, whites #ffffff, lips #a04848. Headband and braid tie use only #183080, #2848c0, #6088f0. Background #FF00FF. No other colors. Return the raw edited 1536x1024 image.
RETRY WITH STRICT SOURCE PRESERVATION. The previous output redrew the bodies, lowered their bottom edges to y854, added texture and fine uneven pixels. Correct that in this fresh edit of the ORIGINAL first input. Original body bottoms MUST remain y832, original shoulders y632, chin y652. Do not redraw the existing body at all: retain all original pixels outside hair and facial additions. In particular arms, waist, chest skin shading and all body contours remain identical. Pixel art must look like the EXACT hard 10x10 rectangular block shapes in the first input, NOT the smaller textured rendering of the second input. Every newly drawn hair and face pixel must also be exactly a flat 10x10 block. Reduce face and braid detail to fit that coarse grid. Use modest rounded centre-parted volumes, not a flaring swept hairstyle from reference characters. Simple headband, thick one-sided braid, soft brows and a small warm smile. Exact source canvas and flat magenta preserved.
```


# h6 “curtain” — generation blocked

## Status

No image was produced. `out/h6.png` could not be saved because the built-in image tool rejected both attempts at the output moderation stage, reporting the “sexual” category. The second attempt explicitly clarified that this was a nonsexual wooden mannequin game-art edit. No rejected image files were returned to preserve.

Request IDs:
- `0403e53e-9182-4b8b-93fb-32af2b1619c2`
- `e619d54d-3670-42ce-8ee9-f141c5223379`

## Weaknesses / verification limits

- The requested h6 artwork remains undelivered.
- Without an output image, canvas dimensions, background color, mannequin preservation, grid alignment, four-tone hair palette, eye glints, exposed necks and consistency across views could not be checked.
- No resizing, cleanup, palette snapping or other image processing was performed.
- No other design files or files in `repo/` were changed.

## Tool and final submitted prompt

Built-in image generation tool, editing `head-guide.png` with `style-ref-r26.png` as a style-only reference.

```text
This is a nonsexual game-art production edit of a neutral wooden artist mannequin template. All three are adult-proportioned wooden modeling mannequins, with no anatomical detail to add. The requested work concerns only hair and eyes. Keep the existing wooden mannequin bodies exactly as provided. 

Use case: precise-object-edit. Edit the FIRST image, head-guide.png, directly. The SECOND image, style-ref-r26.png, is STYLE ONLY: use its chunky pixel clusters, broad hair highlight bands and dark outlines, but copy none of its characters, hairstyles, faces, clothes or composition.

Create ONLY design h6 "curtain": one original character shown in exactly the guide's three views. Straight CHIN-LENGTH BOB, thick blunt horizontal heavy fringe hiding the eyebrows completely, straight substantial side panels, ends flick OUTWARD at jaw height. Not waves, not windswept, not a braid, not a bun. Broad stylized hair volume at least 1.4 times the original bald head width, clear large locks and one-art-pixel dark outline. Straight vertical locks with broad stepped highlight bands, smooth blunt fringe. Face: narrow eyes and a flat unimpressed mouth. Front face has two eyes, a tiny nose hint and horizontal mouth; side profile faces RIGHT with one visible eye, nose and mouth; back shows hair only. Same bob structure and length in all three views. No beard or accessories.

CRITICAL preservation: output canvas exactly 1536x1024. Keep flat opaque #FF00FF background and the original three mannequins at EXACTLY their original locations, sizes and poses, including the large empty upper portion of the canvas. FRONT left, SIDE facing right middle, BACK right. Do not recenter or zoom. Preserve all body pixels below the chin, shoulders, arms, torso, neck, and silhouette unchanged. Draw only hair and facial features over the head regions. Keep the exposed skin neck clearly visible below the jaw and above shoulders in every view: bob ends finish around jaw level and flare outward, no hair filling the jaw-to-shoulder gap or draping onto shoulders. Back bob hem must also leave a visible nape.

Pixel art: every art pixel is a hard-edged 10x10 image-pixel square aligned to the guide's existing block grid (edges at x=8 mod 10, y=2 mod 10). All features, outlines and highlights follow that chunky resolution. No tiny subpixel details, blur, anti-aliasing, gradients, texture, speckle or dithering.
Hair fill ONLY these FOUR grey tones: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Outlines and eyelash rims #24161f. Skin only existing guide skin colors. Iris #20c040. White glint #ffffff. Lips #a04848.
Each FRONT eye: a solid green dark-rimmed iris approximately 2x2 to 3x2 ART pixels, with exactly ONE white glint art pixel, no separate eye whites. Keep eyes narrow and unimpressed, not wide or cheerful. Hair fringe hides brows; do not draw eyebrows floating over fringe. Side eye likewise compact green with a single white glint. Mouth flat, no smile. No text, labels, clothes, props, floor, extra figures or ornament. Preserve the guide, change only its heads.
```


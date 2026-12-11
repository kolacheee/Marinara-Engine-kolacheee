# h2 — raw image edit

Saved `out/h2.png` unchanged from the built-in image tool. SHA-256 comparison confirmed the copy matches the generated source. No resizing, cleanup, recolouring, palette snapping or compositing was performed.

## Status: does not fully meet the brief

Three edits were attempted from head-guide.png, each with style-ref-r26.png supplied as a style-only reference. The first two are preserved in out/rejected/h2-attempt-1.png and out/rejected/h2-attempt-2.png. Both moved the bodies down approximately 30 pixels. The selected third attempt has less vertical displacement but remains unsuitable as an exact overlay.

## What reads correctly

- Canvas is 1536 × 1024.
- View order is front, right-facing side, back.
- Grey hair, blue headband, front centre-part suggestion, warm smile.
- Front braid is on the viewer's right.
- Side view has no braid hanging in front of the chest.

## Honest weaknesses

- Bodies were redrawn and shifted rather than retained exactly. The lower body edge appears approximately 10 pixels below the guide. The side body is not unchanged: 25,198 of 25,200 pixels differ in the comparison rectangle x=700..839, y=652..831 (this includes colour drift and background).
- Background is visibly magenta but is NOT flat exact #FF00FF. All 614,400 pixels in the top 400 rows differ from #FF00FF. The most common colour there is #FC03F9.
- The image contains 67,618 RGB colours, so the strict four-grey hair palette and all other exact palette restrictions are not achieved.
- Pixel edges have soft colour variation and small details; this is not a clean, uniform 10×10 block-grid asset.
- The crown is slimmer than a bushy hairstyle, but the side/back mass still has a rounded cap-like reading. The long hair swept tightly toward the nape could be clearer.
- The front centre part is suggested, but the headband interrupts its readability.
- The back braid travels toward the viewer's left but then hangs visibly down the back, rather than clearly disappearing over the left shoulder toward the chest.
- Brows are fairly heavy for the requested soft expression.

No repo/ files or other designs' files were changed.

## Tool and final prompt

Built-in image generation/editing tool. Edit target: head-guide.png. Style-only reference: style-ref-r26.png.

```text
Edit head-guide.png (first image) IN PLACE. Second image style-ref-r26.png is STYLE ONLY, do not copy characters. Output 1536x1024.
Keep the first image as the base raster. Preserve its solid #FF00FF background and all three existing mannequin bodies EXACTLY, byte-for-byte, with their original bottom at y831. Do not redraw, relocate, rescale or extend the bodies or necks. Change ONLY bald heads by adding hair and facial features, plus the single front/back shoulder braid. FRONT left, SIDE facing right middle, BACK right, same locations and scale as first image.
h2: LONG grey hair lying very FLAT on skull, clear CENTRE PART in front, blue headband, slim face-framing strands. Smooth long locks sweep back into nape, then one thick interwoven braid. No helmet, bob, puffiness or ball.
Front: warm smile, soft brows. Braid over character LEFT shoulder = viewer RIGHT, ending on chest. Side: we see character RIGHT side; braid lies over invisible FAR shoulder, so NO visible braid at all, and no hair below chin/body. Preserve entire side torso exactly. Back: one braid from nape across viewer LEFT shoulder.
Match first image's coarse hard-edged 10x10 pixel blocks exactly; no smaller marks, blur, texture, antialiasing or gradients. Match second image only in stylized highlight bands and expressive face. Hair fills strictly #3a3a40 #6e6e78 #a4a4ae #d8d8e0. Outlines/brows/lashes #24161f. Skin only first image skin palette; eyes #20c040 and #ffffff; lips #a04848. Band/tie only #183080 #2848c0 #6088f0. Background pure #FF00FF. Do not add clothes, props, labels. Copy ALL unedited pixels from first image; keep original body positions, not 30px lower.
```


# Prompts for t6

Tool: built-in image editing tool (`image_gen`). Four attempts, all starting from the original target.

Inputs attached to every call, in order:
1. `codex3/t6.png` — edit target.
2. `style-ref-r26.png` — style-only reference for skin shading.

`transparent_background: false` on every call. No CLI/API fallback and no postprocessing. Attempt 2 was selected as the closest raw result; none fully satisfied the pixel-preservation requirements.

## Attempt 1

```text
Use case: precise-object-edit.
EDIT image 1, codex3/t6.png, at its original 1536x1024 size. Image 2, style-ref-r26.png, is STYLE ONLY for the blocked skin shading. Do not copy its people, clothing, composition, or palette.

Paint only the three DARK OLIVE neck placeholders under the existing finished front, right-facing side, and back heads as actual skin necks. Replace every olive/yellow/gold placeholder pixel, including olive edge strips. Each neck must occupy exactly its original stub silhouette: identical position, width, length and straight bottom edge. The front stub is approximately x248–327 ending at y721; side x718–807 ending at y731; back x1208–1287 ending at y721. Do not extend these shapes. Hair overlapping a stub remains exactly unchanged.

Use only the same four skin tones already on this character's face. Use a clear dark skin shadow band immediately under the chin/jaw or back hairline, and lighter skin lower down, with hard stepped shading like the existing face and style reference. Add dark #24161f outline down the two side edges of each neck, INSIDE the existing stub footprint. NO outline across any neck bottom. Front neck is front-facing; side neck is profile under jaw/skull; back neck is the nape.

ABSOLUTE INVARIANTS: Everything outside those olive placeholder pixels must stay pixel-for-pixel identical to image 1. Preserve every face, hair strand/block, eye, mouth, head outline, position, size, and the solid magenta background. Do not redraw, retouch, rescale or move the heads. Keep the existing 10x10 image-pixel art grid, hard block edges, no blur, no antialiasing. No shoulders, collar, clothes, body, text, or extra objects. No olive, yellow, or gold may remain. Return only the edited original canvas.
```

## Attempt 2

```text
Use case: precise-object-edit.
EDIT image 1, codex3/t6.png, at its original 1536x1024 size. Image 2, style-ref-r26.png, is STYLE ONLY for the blocked skin shading. Do not copy its people, clothing, composition, or palette.

Paint only the three DARK OLIVE neck placeholders under the existing finished front, right-facing side, and back heads as actual skin necks. Replace every olive/yellow/gold placeholder pixel, including olive edge strips. Each neck must occupy exactly its original stub silhouette: identical position, width, length and straight bottom edge. The front stub is approximately x248–327 ending at y721; side x718–807 ending at y731; back x1208–1287 ending at y721. Do not extend these shapes. Hair overlapping a stub remains exactly unchanged.

Use only the same four skin tones already on this character's face. Use a clear dark skin shadow band immediately under the chin/jaw or back hairline, and lighter skin lower down, with hard stepped shading like the existing face and style reference. Add dark #24161f outline down the two side edges of each neck, INSIDE the existing stub footprint. NO outline across any neck bottom. Front neck is front-facing; side neck is profile under jaw/skull; back neck is the nape.

ABSOLUTE INVARIANTS: Everything outside those olive placeholder pixels must stay pixel-for-pixel identical to image 1. Preserve every face, hair strand/block, eye, mouth, head outline, position, size, and the solid magenta background. Do not redraw, retouch, rescale or move the heads. Keep the existing 10x10 image-pixel art grid, hard block edges, no blur, no antialiasing. No shoulders, collar, clothes, body, text, or extra objects. No olive, yellow, or gold may remain. Return only the edited original canvas.

Precision correction for this attempt: the original lower neck rectangles have inclusive bounds FRONT x248..327, bottom y720; SIDE x718..806, bottom y730; BACK x1208..1287, bottom y720. Treat those original borders as a hard edit mask. The source is not to be regenerated: retain its original pixels outside the olive regions, including magenta RGB values and the detailed gray hair. The previous attempt moved neck edges 1–4 pixels and altered head/background pixels; those changes are forbidden. Match the original dimensions exactly, change only olive to skin or dark side outlines, and preserve the original straight bottoms without any extra row.
```

## Attempt 3

```text
Use case: precise-object-edit. Make a strictly local recolor of the original first attached image (codex3/t6.png, 1536x1024). The second image is a style-only reference for skin shading.

The only allowed edit region is the visible olive neck-stub pixels underneath the three gray-haired heads. Paint these as skin necks, matching the face's four existing skin tones, with a clear shadow band at the very top under the jaw/chin/hair and lighter skin below. Use #24161f for vertical side outlines inside the old olive edge strips. No bottom outline. Preserve the hair that occludes the stubs.

LOCK ALL OTHER PIXELS. Use the actual first input as the underlying image. Do not reinterpret, resample, or recreate it. All existing head, face, hair, eye, outline and magenta-background pixels must be identical. Match original neck silhouettes exactly: front lower rectangle x248 through327 ending at y720 inclusive; side x718 through806 ending at y730 inclusive; back x1208 through1287 ending at y720 inclusive. Follow the source's visible olive footprint above these rectangles up to the existing chin/hair. No width/height adjustment by even 1 pixel. Hard-edged blocks on existing 10x10 grid. Remove all olive/yellow/gold placeholders. No shoulders, collars, clothing, body, blur, antialiasing, extra objects, or text. The completed output must be the same original picture with only olive stub pixels repainted.
```

## Attempt 4

```text
Use case: precise-object-edit. Make a strictly local recolor of the original first attached image (codex3/t6.png, 1536x1024). The second image is a style-only reference for skin shading.

The only allowed edit region is the visible olive neck-stub pixels underneath the three gray-haired heads. Paint these as skin necks, matching the face's four existing skin tones, with a clear shadow band at the very top under the jaw/chin/hair and lighter skin below. Use #24161f for vertical side outlines inside the old olive edge strips. No bottom outline. Preserve the hair that occludes the stubs.

LOCK ALL OTHER PIXELS. Use the actual first input as the underlying image. Do not reinterpret, resample, or recreate it. All existing head, face, hair, eye, outline and magenta-background pixels must be identical. Match original neck silhouettes exactly: front lower rectangle x248 through327 ending at y720 inclusive; side x718 through806 ending at y730 inclusive; back x1208 through1287 ending at y720 inclusive. Follow the source's visible olive footprint above these rectangles up to the existing chin/hair. No width/height adjustment by even 1 pixel. Hard-edged blocks on existing 10x10 grid. Remove all olive/yellow/gold placeholders. No shoulders, collars, clothing, body, blur, antialiasing, extra objects, or text. The completed output must be the same original picture with only olive stub pixels repainted.

Final precision instruction: conserve the original raster, including all subtle pixel color variation. Only replace olive neck-stub pixels. Avoid the prior failures of redrawing the gray hair/face and extending front/back neck bottoms downward or shortening the profile neck. The side neck must reach its ORIGINAL bottom y730; front/back must stop at original y720. Repaint existing stubs without any geometric change, using four flat face-matched skin tones and exact #24161f lateral outlines. Keep every other input pixel untouched.
```


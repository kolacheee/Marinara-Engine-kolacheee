# h6 — curtain bob

Saved image: `out/h6.png`.

## Status

**Does not pass the brief's strict acceptance requirements.** This is the second returned image from this run, preserved unchanged. It is not a verified production-ready sprite.

## What reads correctly

- Canvas is 1536×1024.
- Views remain front / right-facing side / back.
- New straight bob design with heavy fringe, separate vertical locks, highlight bands and outward-flicked tips; no braid, bun, or short windswept design.
- Front mouth reads flat and unimpressed.
- A thin strip of neck is visible in front and side, but the back nape remains too obscured.
- No accessories or facial hair.

## Weaknesses and checks

- **Guide pixels were not preserved.** In the original mannequin body area from y672 through y831, only 31 of 105,400 non-magenta guide pixels match exactly. Shoulders, jaw/neck junctions, body shading and silhouettes were redrawn. The front/back shoulder tops appear lower than the guide.
- **Bottom cutoff is not exact.** A color-threshold inspection finds front and side bodies ending around y830 rather than the guide's y831; the back has a residual pixel at y831. This threshold is approximate because of softened edges. The large previous 36-pixel shift is not apparent, but exact positioning still fails.
- **Background is not flat #FF00FF.** There are zero exact RGB (255,0,255) pixels. The most common color is (250,4,250), with many nearby variations.
- **Palette is not restricted.** The image contains 55,836 distinct RGB colors, including many extra skin, hair and outline shades. The four-grey hair palette and exact green/white eye colors are not enforced.
- **Grid is not exact.** Softened edges and small color variations break the uniform 10×10 blocks. No cleanup or palette snapping was performed.
- **Eyes fail the specified construction.** Front eyes read as thin green/white slits rather than clearly dark-rimmed 2×2 to 3×2 irises with one isolated glint; white blocks sit toward their inner edges. Side has a similar white/green strip.
- Locks are clearer than a smooth helmet, but tip splits remain limited and back highlights are somewhat patchy. Side/back length is not perfectly consistent.

## Attempts and provenance

- Used the built-in image tool to edit `head-guide.png`, attaching `style-ref-r26.png` as STYLE ONLY.
- First call returned no image because the safety system rejected it. A clarification identifying the guide as abstract wooden artist mannequins allowed generation.
- First returned image failed body preservation, palette and edge requirements; retained unchanged as `out/rejected/h6-current-attempt1.png`.
- Retried once following the briefs. The second returned image still fails the constraints and is saved as the requested `out/h6.png` so the raw result is available for inspection.
- Copied directly from `/home/kolache/.codex/generated_images/01a27266-d7a0-7f12-9e41-96f8ffc5a863/exec-5fd5e5cd-5d23-4773-a273-8bf0df1c6c51.png`. SHA-256 comparison confirmed byte-identical copy.
- No resizing, image cleanup, recoloring, palette snapping, compositing or other postprocessing. No changes to `repo/` or other designs' files.

## Final image-tool prompt

```text
Precisely edit the FIRST attached image, head-guide.png. It is a nonsexual pixel-art sheet of three abstract wooden artist mannequins. SECOND image is drawing STYLE ONLY; do not copy any of its characters or clothing.

STRICT SOURCE PRESERVATION is the priority. Keep original image pixels unchanged everywhere except hair and face regions. Output 1536x1024. Do not redraw the wooden torso, arms, shoulders, neck, jaw contours, or background. No global translation or rescaling. Original shoulders begin at y632, original chins end at y651, original body cutoff is y831; retain these EXACT coordinates, shapes and original pixel colors. Front x288, profile x768, back x1248. Empty space above and below is intentional. All pixels from y672 downward MUST be identical to original guide. Background stays EXACT solid #FF00FF. Do not introduce texture, noise, color variation, antialiasing or blur.

Draw ONLY h6 "curtain": straight chin-length bob, heavy BLUNT fringe hiding brows, outwards-flicked split ends. Front left, side FACING RIGHT middle, back right. Same hair across views. New design, no waves, braid, bun, or short swept hair. At least 1.4x bald head width. Separate straight chunky locks using dark channels and crisp stepped highlight bands, a few split tips. Hair ends alongside chin, leaving original neck strip under jaw clearly exposed; never extend hair over neck or shoulder pixels.

Front has narrow green eyes and flat unimpressed mouth. Each eye solid #20c040 green iris 2x2 to 3x2 art pixels, rim #24161f, ONE white #ffffff glint art pixel, no separate eye whites. Side one matching eye, nose hint, flat mouth. Back hair only. Lips #a04848. No facial hair or accessories.

EXACT pixel grid: each art pixel is a uniform 10x10 image-pixel square, matching original grid x=8+10n,y=2+10n; hard staircase edges. Hair ONLY #3a3a40 #6e6e78 #a4a4ae #d8d8e0 and 1-art-pixel outline #24161f. Skin only original guide shades #dfab7d #ecc69f #a16353 #673333; retain original body outline #211314. Absolutely no smooth rendering, gradients, extra colors or subpixel detail. Preserve source torso and magenta pixels directly.
```


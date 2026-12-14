# Prompts — hb

## Attempt 1

Built-in image tool edit. Input 1: `head-guide-key3.png` (edit target). Input 2: `style-ref-r26.png` (style-only reference). `transparent_background: false`.

Exact prompt:

```text
Use case: precise-object-edit.
Edit the FIRST attached image, head-guide-key3.png. The SECOND attached image, style-ref-r26.png, is STYLE ONLY: borrow its chunky pixel clusters, four-tone hair shading, broad flowing locks, highlight bands and dark outlines. Do not copy any reference character, hairstyle, face, clothing, pose or body.

Create ONLY hairstyle hb, "rope", on the three existing yellow dummy heads: hair pulled back smoothly from the forehead into ONE very thick braid hanging straight down the back to below the neck stub, with a pure-blue band tied near its end and two short loose locks at the temples. Ears stay free. This is the same hairstyle viewed FRONT at left, SIDE FACING RIGHT at center, BACK at right. Keep this exact view order. Do not introduce any other hairstyle.

Preserve the first image as the underlying canvas: exactly 1536x1024, solid #FF00FF background, identical head and neck positions, scale, silhouettes and orientation. Add hair as an overlay on these existing dummies, like wigs on stands. Every original yellow or dark-olive pixel not hidden by hair must remain exactly unchanged. Although the guide already contains some yellow/olive shading, preserve those original pixels; do not redraw, flatten, shade, recolor or outline any exposed dummy region. Do not add any yellow, gold, olive, skin or green pixels. Do not create ears: retain only the original exposed yellow ear shapes.

Hair construction: a smooth pulled-back cap covering the entire top and rear skull, a clear forehead/temple hairline, and two short loose temple locks, leaving the ears free. No yellow holes above the hairline. In BACK view, cover the ENTIRE rear skull with hair, leaving no exposed yellow skull within the cap. Gather into a broad, heavy, clearly interwoven rope braid with alternating chunky plait segments and large highlight bands. In SIDE view the single braid descends vertically behind the neck; in BACK view it descends centrally from the gathered hair, covering the neck and continuing well below the neck stub. In FRONT view keep the braid correctly behind the head and neck, with its lower length visible below the stub and any visible edges beside it; do not turn it into twin braids or drape it across the face. Keep all visible hair continuous, with no gaps or imaginary shoulder cutouts. Tie each view's braid with the same blue band near the lower end; finish with a short tapered, fully outlined hair tassel, never a flat chopped-off line. All hair, band and tips must remain above y=960. Make the hair large and stylized, with a silhouette wider than the skull where appropriate and a particularly thick braid.

Pixel-art medium: Octopath Traveler inspired HD-2D sprite hair, but rendered strictly as hard-edged, uniformly sized 10x10 image-pixel art blocks aligned to the guide's existing grid. One art pixel equals 10x10 image pixels throughout all three views. Use large readable lock clusters and stepped contours, not tiny detailed strands. No blur, antialiasing, gradients, soft lighting, texture noise or subpixel detail. Outline hair with a one-art-pixel (10 image pixels) dark contour, including where hair meets the dummy.
Hair fill palette ONLY: #3a3a40, #6e6e78, #a4a4ae, #d8d8e0. Hair outline ONLY: #24161f.
Band palette ONLY: #183080, #2848c0, #6088f0.
Background remains exactly #FF00FF, opaque.

Add ONLY the hair and its blue band. No facial features: no eyes, eyebrows, nose, mouth, drawn ears, skin or beard. No body, shoulders, clothes, props, floor, ground, captions, labels, extra panels or decorative elements. Retain the supplied dummy's existing silhouette, including its side-view protrusion, without interpreting it into a new facial feature. Keep the three original heads and neck stubs exactly where they are, at their original size. Produce one edited sheet.
```

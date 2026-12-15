# ea edit notes

- Used the built-in image tool for exactly ONE attempt, with ea-in.png as the edit target and style-ref-r26.png as style-only reference.
- out/ea.png is the raw tool output, copied byte-for-byte without retouching, compositing, resizing, palette correction, or other image postprocessing. SHA-256: a1cd8063de4d574c601bb92af542e6ce9e07a389196277bb93adfe386102121a.
- Input and output are both 1536 × 1024.

## Result and weaknesses

The back-view ears now visually read as broad, smooth peach outer surfaces without obvious inner cups or folds. Lower edges have darker shading. However, several shade steps and slight tonal variation remain; the requested strictly flat two-tone treatment and exact 10×10 block grid are not guaranteed.

The strict pixel-preservation requirement FAILED. RGB comparison against ea-in.png found 1,559,576 changed pixels out of 1,572,864, including 487,314 in FRONT (x 48–527) and 486,535 in SIDE (x 528–1007). Much of this is subtle colour drift, but front/side sprites, yellow heads, and background are not pixel-for-pixel unchanged. There are 1,523,579 changed pixels outside conservative rectangles containing the back ears. Also, 4,355 source near-black pixels (all RGB channels <65) inside those rectangles changed, so exact outline preservation failed. Overall placement and silhouettes look similar at full-sheet scale, but exact outline geometry, size, and registration are not established.

The supplied source itself is not a perfectly flat #FF00FF background: it contains zero exact (255,0,255) pixels and its top-left pixel is (238,14,240). The raw result also does not provide flat #FF00FF; its top-left pixel is (241,16,240). Neither source nor output was corrected, to preserve the requested raw output and one-attempt limit.

No second attempt was made. This is a visually useful candidate, but it does not meet the strict sprite-layer pixel invariants.

## Exact tool prompt

Use case: precise-object-edit. Edit target: image 1, ea-in.png (1536x1024 game sprite layer). Image 2, style-ref-r26.png, is STYLE ONLY: chunky pixel-art flat clusters; do not copy any characters or other content. Make a strictly localized edit ONLY to the two ears of the RIGHTMOST/BACK view within x=1008..1487. FRONT x=48..527 and SIDE x=528..1007 are entirely locked. In BACK we see the outer BACK of BOTH ears. Repaint only their skin interiors as smooth outer ear backs: broad soft lighter peach skin faces made of hard-edged flat pixel clusters, with just ONE slightly darker skin tone along the lower edge and where each ear joins the yellow head. Remove all inner-ear hollow/cup/fold shapes and all dark interior shading. Retain the existing skin colours. Exactly preserve each back ear's silhouette, size, position, and existing 1 px near-black outline. Preserve the same 10x10 pixel-art block grid, hard edges, flat clusters. Do not smooth or antialias. Absolutely everything outside those two back ear skin interiors must remain pixel-for-pixel identical to image 1: front and side views, all yellow placeholder head pixels including the back head, the magenta #FF00FF background, outlines and blank margins. Keep original 1536x1024 canvas and registration. Do not redesign, move, crop, resize, add text or add objects. Output the full edited source image.


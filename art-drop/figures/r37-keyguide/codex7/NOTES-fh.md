# fh — Attempt 2

Read `BRIEF6-faces.md` and `BRIEF7.md` in full. Made exactly ONE built-in image-tool edit attempt in this run, with `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. Requested only design fh. The exact submitted prompt is appended under `Attempt 2` in `out/PROMPTS-fh.md`.

## Raw output

- `out/fh.png`: PNG, RGB, 1536×1024, opaque.
- Copied byte-for-byte from the tool output and verified identical. No resizing, palette snapping, cleanup, compositing or other image modification.
- SHA-256: `3071d00b55df4513173a2691a32a037fc0d71b725bdd34b535adeae5cc6ecad4`.
- No retry: the user's exactly-one-attempt instruction takes precedence over the briefs' retry rule. This is the raw attempt, not a fully compliant production asset.

## Iris correction: improved dimensions, still fails exact requirements

Read-only pixel measurements used a loose green detector (G > 60, G > 1.35×R, G > 1.35×B) within each eye. These measurements describe green-like colours, not exact palette compliance. Coordinates below are inclusive.

| Iris | Green-like bounding box | Width × height | Green-like pixel count |
| --- | --- | --- | --- |
| Front, image-left | (249, 558)–(268, 578) | 20×21 | 259 |
| Front, image-right | (308, 558)–(327, 578) | 20×21 | 300 |
| Side | (806, 558)–(825, 578) | 20×21 | 278 |

- The green regions now span approximately two blocks in both dimensions, rather than a single narrow column. However, each bounding box includes dark pupil/shadow pixels: it is NOT a solid 20×20 pure-green patch.
- **The front eyes are not identical.** Their green pixel counts and internal green/dark arrangements differ visibly. Their measured green bounds mirror about x=288.5 rather than exactly x=288. Exact eye symmetry, identical pupils and precise centring were not achieved.
- **There are zero exact #20c040 pixels.** The eyes use several darker and varying greens. Thus the strict pure-green 2×2-block requirement remains unsatisfied despite improved apparent iris size.

## Other weaknesses and rule failures

- **Exact palette and flat background failed.** There are 34,431 distinct RGB colours. Only 67 pixels match any prescribed colour, all #ffffff; all other prescribed colours have zero exact matches. The most common background colour is #fa04fa (421,065 pixels), not #FF00FF. The background and skin have fine colour variation.
- **Uniform 10×10 grid failed.** The image looks chunky, but edges are softened and clusters contain texture and intermediate colours. Forehead lines and some ear/face details are smaller than one block. It is not strict hard-edged pixel art with uniform blocks.
- **Jaw boundary failed.** Visually the front chin/outline reaches roughly y=660, below the guide's front jaw boundary y=642. The side chin also hangs into the original neck area. This shortens the visible neck below the chin.
- **Registration is approximate.** Full head-plus-neck bounding boxes, using a loose magenta-background threshold (R>220, G<60, B>220), are listed below with exclusive right/bottom coordinates. They do not prove exact contour preservation.

| View | Guide bounds | Output bounds |
| --- | --- | --- |
| Front | (188, 462, 388, 722) | (190, 463, 387, 724) |
| Side | (678, 462, 878, 732) | (680, 463, 874, 724) |
| Back | (1148, 462, 1348, 722) | (1149, 463, 1346, 724) |

- The side neck ends about eight image pixels above the guide bottom; front/back bottoms extend about two pixels lower. Skull, ear, nose and neck steps also vary locally. Exact neck footprints and silhouettes were not maintained.
- Front eyes visually occupy about four blocks including the white/outer eye regions, rather than the specified maximum of three. Brow and socket bands read as heavy continuous bars rather than sparse elderly brows; their separation and one-block thickness are not consistently clear.
- The thin flat mouth is closed, but its lip stripe is rather thick. Forehead lines, long nose and hollow cheeks suggest an older man, though the face remains fairly smooth and angular and may read younger than seventy.
- The neck shading includes several visible horizontal tonal bands. The lower neck is not as plain and cleanly shaded as requested.

## What worked visually

- Correct front / right-facing side / back order, original canvas size, large empty upper area, and approximately the guide's positions and scale.
- Completely bald and clean-shaven; no body, shoulders, clothes, props or hat. No obvious yellow or olive placeholder regions remain.
- Lower faces taper toward the chin; no conspicuous jowls or widened square jaw.
- Long nose, hollow cheeks, forehead lines and pressed-flat mouth communicate the intended design reasonably well.
- Back view has no facial features. Skull highlights are restrained in shape. Neck bottoms visually have no dark closing outline.

Observations combine visual inspection and read-only pixel measurements. No corrective edits were applied.

## Reviewer check (accepted on attempt 2 of 4)
- Head size vs yellow guide: bounding box +6..+9 px each side, +9 px top; lower-face rows 8-9 px outside the yellow; jaw narrows to the chin.
- Irises 19-20 x 20 px in both eyes, centred. Brows about one block thick in front and side.
- Weaknesses: the cheek creases in the side view read as muddy blotches; the side-view ear is faint; the forehead lines are a little heavy for "fine wrinkles".
- Attempt 1 rejected: irises only about one block wide and different in the two eyes.

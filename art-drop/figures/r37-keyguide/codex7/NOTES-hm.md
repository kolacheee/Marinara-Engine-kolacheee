# hm — drape: Attempt 1

Read BRIEF6-hair.md and BRIEF7.md in full. Applied the hair rules and only the hm design. Used the built-in image tool once, editing head-guide-key3.png with style-ref-r26.png attached strictly as a style reference. The exact submitted prompt is in PROMPTS-hm.md under Attempt 1.

## Saved result

- `hm.png` is the raw tool output, copied byte-for-byte. No resizing, palette snapping, cleanup, compositing, or retouching was performed.
- Output dimensions are 1536 × 1024, matching the guide.
- SHA-256: `7bfeb8bfdb940081e889fd03112116bb1b32aab034d5513d2ec2f757ce44c792`.
- Exactly one image-tool attempt was made. The user's one-attempt limit overrides the brief's retry instruction. This is the sole delivered attempt, not a fully compliant production asset.

## What reads correctly

- The views remain front, right-facing side, and back, in their original broad locations.
- The front has a clear middle part and two straight curtains, wider than the head, covering the ears. The side and back broadly agree with this hairstyle.
- The back skull is covered by a continuous hair mass; there are no obvious yellow holes or shoulder-shaped cut-outs.
- The hair has broad grey clusters, highlights, dark outlines, and stepped ends. All hair is comfortably above y=960.
- No body, shoulders, clothes, accessory, text, or new facial features are visible.

## Honest weaknesses and rule failures

1. **The background is not preserved.** Only one output pixel is exactly #FF00FF. The most common output color is RGB (252, 3, 250), with many nearby variations instead of the required flat magenta.
2. **The required palette is not met.** The RGB output contains 31,533 distinct colors, versus 8 in the source. None of the five exact required hair/outline colors occurs in the output. The grey appearance is approximate and contains tonal noise and soft transitions.
3. **The exposed dummy was repainted.** Read-only pixel comparison found changes in all 2,000 pixels of the exposed front-neck sample [258,308) × [672,712), and all 1,500 pixels of the exposed side-neck sample [738,788) × [682,712). The yellow face also looks softened and reinterpreted. The source itself already contains yellow/olive tonal blocks; these were supposed to remain exactly as supplied wherever exposed.
4. **Exact head geometry is not established.** Broad placement is similar, but visible dummy contours appear subtly altered. Do not treat this as a verified registered overlay for the source heads.
5. **The strict 10 × 10 grid is not met visually.** The image reads as pixel art at normal size, but block edges and highlight regions show softness, inconsistent block widths, and sub-block tonal variation. The hair outline is not reliably one guide art pixel thick.
6. **The front curtains run below the original chin.** They read somewhat longer than the requested chin-length cut. The rear remains longer, but the silhouette leans toward a longer bob.
7. **The center part has a conspicuous notch in the crown silhouette.** This makes two small raised lobes, especially on the back view, rather than a completely smooth rounded crown. The back highlights are also patchier than the requested smooth vertical curtain treatment.

The saved image has deliberately been left raw despite these failures. No second attempt was made and no corrected version was substituted.

## Reviewer check (accepted on attempt 1 of 4)
- Centre part, two curtains framing the face, ears covered, longer at the back, clearly wider than the head; hairline at y~505-527; no magenta between hair and head; nothing below y=960.
- Weaknesses: the curtains are very smooth and blocky with few locks, close to a helmet shape; the back view is one plain mass with a faint part notch at the top.

# hk — wings — Attempt 1

Read BRIEF6-hair.md and BRIEF7.md in full. Made exactly one built-in image-tool edit attempt, using head-guide-key3.png as the edit target and style-ref-r26.png as a style-only reference. The exact submitted prompt is in PROMPTS-hk.md under Attempt 1. No retries were made, following the explicit one-attempt limit.

## Saved result

- `hk.png` is the raw tool output, copied byte-for-byte, with no resizing, palette snapping, cleanup, compositing, or re-encoding.
- Dimensions: 1536 × 1024, matching the guide.
- SHA-256: `eaaac4a3742782ca408fb087fbe0fd9b0d42f12b0cd0d4f6dcd69a42daa45f4f`.

## What reads correctly

- Front, right-facing side, and back views remain in the requested order and broadly retain the original placement.
- The front and back show two short horizontal braided extensions with blue bows at the ends. Ears are covered; the back skull is fully covered.
- No body, shoulders, clothing, added facial features, labels, or props appear. All hair ends well above y=960.

## Honest weaknesses and rule failures

- **Exposed dummy pixels were repainted.** The yellow head and olive neck colors/textures are not preserved exactly. Read-only comparisons of three exposed 50 × 40 neck patches found 2,000/2,000 changed pixels in each. A front-face patch at x=248..327, y=552..611 had 4,799/4,800 changed pixels. The guide already contained yellow/olive shading; this result also alters those existing pixels rather than preserving them.
- **The exact palette and flat background fail.** The raw image has 55,364 unique RGB colors. Its most frequent background-like color is #FB04FA, not #FF00FF. Of 1,572,864 pixels, 1,572,854 lie outside the union of the specified hair/accessory/background palette and the original guide colors. These figures are exact-color checks, not perceptual judgments.
- **Pixel blocks are not uniformly flat 10 × 10 squares.** The silhouette looks stepped, but internal texture, softened edges, and subtle color variation violate the hard-edge, no-blur, no-antialiasing requirement. Exact guide-grid registration is not established.
- **The fringe is too heavy.** The front fringe forms substantial pointed locks, and the side fringe is a broad swept mass. It is less soft and wispy than specified; the side fringe also drops farther toward the nominal brow region than desired.
- **The braids are somewhat mechanical.** Their interweaving reads as a checker-like pattern inside horizontal bars rather than clearly flowing, alternating locks. The bows have long vertical shapes and may read more like ties than small bow loops.
- **Side-view consistency is imperfect.** Its braid remains a pronounced horizontal extension rather than convincingly foreshortening the same lateral braid shown in the front/back views. The far braid is not visible, which is plausible occlusion, but does not resolve the near-braid projection issue.
- The heads look approximately aligned with the guide, but exact geometry preservation cannot be claimed after the observed repainting. This is a raw single-attempt deliverable, not a fully compliant production overlay.

No second attempt or corrective processing was performed. The sole result remains at the requested `out/hk.png` path.

## Reviewer check (accepted on attempt 1 of 4)
- Fringe wisps end at y<=543 over the face centre (one wisp tip at x~228 reaches y=553, beside the temple). Braids stand out at ear height with blue bows; ears covered; back skull covered; nothing below y=960; no magenta between hair and head.
- Weaknesses: the braids are drawn as a checkerboard pattern that reads more like chain or rope than plaited hair; the exposed dummy keeps the guide's soft shading, including a faint lighter patch in the middle of the face (same as the guide, not a drawn face).

# t6 — curtain, round 2

## Status

Four built-in image-tool edit attempts were made, reaching the requested maximum. **No attempt passed the exact chin/jaw requirement or all of BRIEF3.md.** Attempt 2 is saved as `out/t6.png` because its jaw placement came closest to the user's highest-priority constraint. It is a raw failed result, not a fully compliant deliverable.

Only t6 was worked on. Each attempt edited the original guide with the requested style-only reference. Exact prompts are recorded in `PROMPTS-t6.md`.

## Priority jaw check

The guide requires the bottom of the front chin/jaw outline at **y=641**, and the right-profile chin/jaw outline at **y=651**.

In selected attempt 2, read-only pixel inspection at front x=280 found skin through approximately y=643, dark jaw pixels y=644–652, and the neck beginning around y=653. Thus the sampled front chin is about **11 pixels too low**. At profile x=810, the dark jaw occupies approximately y=648–656, about **5 pixels too low**. These are sampled-column observations, not proof of the complete jaw contour. The exact boundary requirement remains failed.

## Other observed weaknesses

- Exposed olive necks were re-rendered, rather than preserved exactly. Of 12,900 original front/profile neck pixels checked, zero were exactly unchanged. Some pixels may legitimately be covered by hair, but visible neck colors also changed.
- Background is not the required flat #FF00FF. Most frequent RGB value is (252, 3, 250).
- Restricted palette and four tones per material were not followed exactly: 32,214 unique RGB colors are present.
- Edges and fills have unwanted softness and color variation; the strict uniform hard 10×10 block grid is not preserved.
- Selected hair is roughly the head width rather than at least 1.4×. Back hair ends above the bottom of the olive neck, leaving a visible neck strip instead of the requested complete covering mass.
- The selected face is slender with a long nose and serious mouth. Raised brow and hollow cheeks are visible but simplified. Hair is center-parted and mostly straight with blunt ends; consistency of lock shading varies among views.

## What was retained

- 1536×1024 canvas, front / right-facing profile / back order and broadly original placement.
- Adult male design, neutral-grey curtain hair, facial features in front and profile, hair-only back head.
- No body, shoulders, clothes, props, floor or text.
- No obvious unpainted bright-yellow head areas.

## Attempt record

1. `rejected/t6-r2-attempt-1.png`: both chins substantially below jaw boundaries, short visible necks, back neck strip; broad but uneven hair.
2. `rejected/t6-r2-attempt-2.png`: closest jaw placement, still too low; undersized hair, exposed back neck, palette/grid/neck preservation failures. Selected raw output.
3. `rejected/t6-r2-attempt-3.png`: chins too low; hair became wavy with uneven ends; palette/grid/neck preservation failures.
4. `rejected/t6-r2-attempt-4.png`: chins too low, hair too narrow, exposed back neck; palette/grid/neck preservation failures.

All four are rejected against the strict brief; the selected attempt is also retained in the rejected directory.

## Raw-file verification

No shrinking, palette snapping, cleanup, compositing or other image modification was performed. `out/t6.png` is a byte-for-byte copy of attempt 2.

Original generated file:
`/home/kolache/.codex/generated_images/01a275a4-207a-72a2-9388-17d8edba8241/exec-2e4c6e9e-7836-4b1c-95d3-ac47b335dbb2.png`

SHA-256 of selected result and rejected attempt 2:
`52995c7bcb725c85fb8e01fb957524b3c36ae203c268ec96c064f456e78c3b5e`

`out/round1/t6.png` was not edited. Its SHA-256 before and after this run remained:
`ee4e319932633fdaf8aa8d179ba0bbf1bcc0abe7d19dd88bfa8731b5762db89c`.

# hh — puffs — Attempt 1

Exactly one built-in image-tool edit was made, using `head-guide-key3.png` as the edit target and `style-ref-r26.png` as a style-only reference. The exact prompt is in `PROMPTS-hh.md` under `Attempt 1`. No retry was made: the user's one-attempt limit takes precedence over the brief's retry instruction.

`hh.png` is the raw tool output, copied byte-for-byte without resizing, palette snapping, cleanup, or re-encoding. Verified dimensions: 1536 × 1024; RGB PNG. SHA-256: `1d2b8db229ff7049ed523b178f900b2002b8c845f4a0560b22cbbcf578260a2a`.

## What reads correctly

- Front, right-facing side, and back remain in the requested left-to-right order, with approximately the guide's placement and scale.
- The design has two high rounded curly puffs, blue attachment bands, and a short curly fringe. The side view shows the far puff partially behind the near one.
- The back skull appears fully covered, and the front/back yellow ear projections remain visible. There are no added facial features, bodies, shoulders, clothing, labels, or props.
- The hair has chunky curl shapes and dark outlines and remains well above y=960.

## Honest weaknesses / failed constraints

- **The dummy was not preserved pixel-for-pixel.** All pixels changed in each of four sampled exposed regions: front lower head `(238,562)–(338,622)` (6,000/6,000), front neck `(258,672)–(308,712)` (2,000/2,000), side neck `(738,682)–(788,722)` (2,000/2,000), and back neck `(1218,672)–(1268,712)` (2,000/2,000). These measurements establish repainting/color drift; they do not prove every head moved.
- **Background is not flat #FF00FF.** The most frequent RGB color is `(252,3,250)`, with many neighboring magentas. This fails the exact chroma-key requirement.
- **Palette is not restricted to the specified colors.** The output contains 51,886 unique RGB colors, including intermediate grays and blues and variations in the dummy and background.
- **Pixels are not strict uniform 10×10 blocks.** Visible edge softness, texture, and finer subdivisions undermine the guide's clean grid and hard-edge requirement. Outline thickness also varies. No exact grid compliance is claimed.
- **Exact silhouette registration is not verified.** Overall placement is close visually, but exposed head/ear/neck boundaries appear locally changed. This is not a validated interchangeable game overlay.
- **Ear visibility in profile is weak.** The center view's side hair descends low over the rear side of the skull, and a clearly exposed ear is not readable there. The ears-free requirement is therefore not convincingly met across all views.
- The puffs read as compact bundled spiral locks, somewhat closer to curled buns than airy curl puffs. The back scalp uses broad horizontal bands, so curl treatment is not entirely consistent across views.
- The source guide itself contains yellow/olive shading despite the brief describing it as flat. The prompt explicitly asked to preserve those original pixels, without adding shading or flattening them. The output nevertheless altered them.

The requested raw result is retained at `out/hh.png` despite these failures. No correction, rejected replacement, or second image-tool attempt was made.

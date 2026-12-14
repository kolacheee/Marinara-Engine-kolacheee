# r34 roster: review notes (h4-h6, o3, o4)

Codex runs on 2026-12-14, 02:28-02:42 UTC. Files are the raw image-tool output: not resized, not palette-snapped, not cleaned up.
Codex's own notes for each sheet are next to it (`NOTES-o3*.md`, `NOTES-o4*.md`, `../../r33-heads/codex/NOTES-h4..h6.md`).
Every result was checked by eye against `BRIEF-roster.md` and with `measure.py` (registration against the guide).
Every prompt also asked for a visible neck, after the owner's note that the figures look neckless and stiff.

## Heads (`../../r33-heads/codex/`)
| id | result | notes |
|----|--------|-------|
| h4 elder | passed first time | Registration exact (dx=dy=0). Receding swept-back hair, short tail with a blue tie, full short beard and moustache, heavy brows. Eyes are green blocks with one glint. The front neck is only a thin band under the beard. The face reads stern more than kind and tired. |
| h5 bun | passed after one redo | a1 had a white sliver beside a dark green iris, and the ribbon bow was on the side in front but centred at the back. a2 has a brighter iris and a consistent ribbon (band in front, bow at the back). The left eye still has a 1-pixel white sliver beside the glint. The side locks hang to the shoulders but the neck stays visible. |
| h6 curtain | passed on the 3rd run | Run 1 got no image back (the image tool refused the bare mannequin as sexual content: a false positive). Run 2 moved the whole picture 36 px down, so I rejected it. Run 3: registration exact, blunt fringe hides the brows, ends flick out, clearer locks. The eyes are 2x1 green with a white pixel beside them rather than a glint inside. The neck strip is small. |

## Outfits (`codex/`)
| sheet | result | notes |
|-------|--------|-------|
| o3 idle | passed | Bodice, puff sleeves, full skirt, apron with a back bow, shawl knotted low, pouch on a cord, flat shoes. The "lacing" is three yellow clasps, not crossed laces. The front near hand ends a little short of the guide hand. |
| o3 walk2 side | passed | The skirt flares back on contact frames and settles on passing frames. The bow ends trail. Feet stay attached. |
| o3 walk2 front | passed | The skirt and apron hem tilt with the stride and the pouch swings. A lifted foot peeks under the hem (reads fine under a skirt). Feet sit 8-16 px off the guide because the hem covers them. |
| o3 walk2 back | passed | The bow ends swing a different way in each frame and the skirt sways. The far arm is darker. |
| o4 idle | passed | Open quilted vest, rolled sleeves, neckerchief kept below the neck, belt with a big buckle, rope loop at the right hip, wrist wraps, baggy trousers, low boots. The back quilting reads as a brick wall. |
| o4 walk2 side | passed | The vest flaps back on contact frames, the neckerchief flicks, and the rope swings. |
| o4 walk2 front | passed | The vest panels open and shut and the neckerchief ends swing. The rope stays at the right hip. |
| o4 walk2 back | passed after one redo | a2 (`rejected/o4-walk2-back-a2.png`): the rope slid from the right hip to the middle of the back. The redo keeps the rope at the right hip and adds a little hem flare. **Mismatch:** it uses vertical quilted channels, while the idle and front sheets use a grid, so this sheet needs a quilting fix (or the others need one) before use. |

## Common weaknesses (all sheets)
- No sheet is on the exact palette or the 8x8/10x10 grid (40k-90k colours, about 80-90% uniform blocks). The background is near-#FF00FF, not exact. This still needs the usual snap and palette lock.
- Heads and necks on the outfit sheets are repainted, not pixel-identical, though the head tops register exactly.
- **Neck:** the guides themselves have a very short neck (front: about 1-2 art pixels between jaw and shoulders). The prompts kept collars and hair off it, but the stiff, neckless look the owner noticed comes from the mannequin proportions. Fixing it means lengthening the neck in the guides/3D base (a body-guide change), not the drawn layers.

## Rejected attempts (`rejected/`)
`o3-idle-attempt1`, `o4-idle-attempt1`, `o3-walk2-{side,front,back}-a1`, `o4-walk2-{side,front}-a1`: Codex's own first tries, which it redid.
`o4-walk2-back-a1-previous-1` (Codex's first try), `o4-walk2-back-a2` (my rejection: rope moved), `o4-walk2-back-a1` (Codex's discarded try within the redo).
Heads: `h4-attempt1`, `h5-attempt-1`, `h5-a1` (my rejection), `h5-a2` (Codex's discarded try within the redo), `h6-attempt1` and `h6-current-attempt1` (Codex's discarded tries), `h6-a2-shifted` (my rejection: moved 36 px), `NOTES-h6-a1-refused.md`.

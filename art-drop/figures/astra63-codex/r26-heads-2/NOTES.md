# Nine heads for the 96 × 128 guide

[Front portraits at 6×](faces-zoom.png) · [Turnarounds at 4× and 1×](heads-sheet.png) · [Palette](ramps.json)

Read the portraits left to right, then down. The turnaround sheet uses the same order, with front, right profile and back grouped together for each character. The last row contains the 27 complete windows at native size.

Widths below count every opaque pixel in the front and back `face` layers, including the outline, before hair or a beard covers the jaw.

| ID | Character | Jaw | Row 78 | Row 86 | Skin | Hair | Iris |
|---|---|---|---:|---:|---|---|---|
| ves | Adult with a rolling crest, long waves and a raised brow | Tapered | 28 | 10 | umber | russet | fern |
| orin | Elder with a furrowed brow, split moustache and bound beard | Square | 36 | 22 | copper | pewter | tide |
| linn | Adult with a flared bob, two clips and heavy lids | Tapered | 26 | 10 | alabaster | midnight | amber |
| sable | Adult with a knotted bun, diagonal brass pin, loose ringlet and a quiet smile | Tapered | 24 | 10 | ebony | damson | amber |
| kit | Adult with swept spikes, slanted lids and a crooked smile | Square | 36 | 20 | sand | straw | tide |
| nell | Adult with a shoulder braid, lifted brows and parted lips | Tapered | 28 | 10 | ochre | coffee | river |
| pip | Child with a double cowlick, freckles and a gap-toothed grin | Round | 36 | 14 | sand | chestnut | fern |
| miri | Child with two puffs and a surprised expression | Round | 36 | 16 | umber | raven | river |
| fenn | Child with a side ponytail and a lopsided smile | Round | 36 | 14 | alabaster | walnut | earth |

## Jaw and neck revision

The neck is **eight skin pixels across** in all 27 views. This replaces the wider neck in the original brief and assembly reference. The pivot, palette, slot assignments, layer order and expressions stay the same. Each eye frame carries the revised facial outline so the jaw stays still during a blink.

The front and back share each character's cheek and jaw widths. In profile, the shadow under the ear follows the jaw. Orin and Kit keep a broad lower corner, the four tapered adults slope towards the chin, and the children's chins turn up sooner.

I checked all 27 views at 4× with open eyes, closed eyes and the hair hidden. Sable's cheek clears her loose curl. Nell's narrower neck exposed a gap behind the braid in back view. Five shadow pixels and their outline in `hair_rear` close it. The braid itself and all other hair layers are unchanged.

## Hair across views

- **Ves** has a rounded crown with a part just left of centre in the back view. Four waves fan out from it. Their bends fall at different heights, and the longest curl changes shoulders on screen as she turns.
- **Orin** has a raised forelock above long, swept silver locks. Dark curved creases divide a single arc of light. Shorter tufts turn under at the nape.
- **Sable** has a narrow join between the upswept temple and nape locks and the knot. The brass pin passes behind a loop of hair, with both ends visible. The pin head and loose ringlet trade sides between front and back.
- **Linn** has flared outer tips and longer sections at the centre of the bob. **Nell** has a longer sweep across the back of the head that tucks under the near section at the top of the plait.
- **Kit** has long, pointed spikes. **Pip** has rounder, hooked curls below the double cowlick. **Miri** has two sets of curls rising towards the cuffs. **Fenn** has one sweep into the side ponytail, with the tie visible in profile and from behind.

## Assembly

Each file in `heads/<id>/<view>/` uses the full window. The views are `front`, `side` and `back`. Keep the common origin and register the neck at **(48, 88)**. Coordinates start at zero in the upper left.

1. Paste `hair_rear` behind the body. Some views have an empty underlayer.
2. Place the headless body. The previews preserve both shoulder islands at rows 88–91 and every opaque guide pixel from row 92 down.
3. Paste `face`. The skin continues unbroken from the chin through row 100 in columns **44–51**. The jaw outline ends at row 87. Rows **88–100** have a single ink pixel on each side at **43** and **52**. The closing stroke spans 44–51 on row 101, hidden under the collar.
4. Paste either `eyes` or `eyes_blink` from the same head and view. Both files are empty in back view. Elsewhere each includes the matching facial skin to the chin, so its one closed ink outline follows the jaw. Changing frames changes only the eye region. Pip's teeth stay visible.
5. Overlap the lower neck with the collar. The mannequin reuses its opaque body pixels from row 92 down.
6. Paste `hair_front` last. It includes the visible back hair, Orin's beard, Nell's braid and the metal ornaments.

Stack by nonzero index, then apply one palette to the whole figure. When using RGBA, apply the same palette to all pieces first. To change complexion, replace slots 2–5 everywhere, including the eye frame and body.

## Drawing method

`draw_heads.py` draws each view directly on an 8-bit index plane with integer coordinates. The skull runs follow the guide. Individual jaw runs, light planes, eye glyphs, brow polygons and mouth marks give each face its expression. The front eye pair reads the same lid pattern from opposite directions. Catchlights stay on the lit side. The profile uses a single eye, its own brow and a separately drawn head and hair silhouette.

Hair polygons build from a shadow mass through the lit locks, with the brightest tone concentrated in a band across the crown. Each `lock()` clips its shading to its own polygon. The order of the locks determines which ends tuck underneath. The pin in `knot()` is drawn between two loops before the layer receives its contour. In the source, a vertex such as `3961` means (39, 61), and `31105` means (31, 105). A slash starts another stroke. A negative paint number in a lock selects a line in the corresponding positive slot.

Each part receives its own one-pixel exterior contour using the four orthogonal neighbours of the finished mask. The PNGs use indexed colour, 8 bits per pixel and binary transparency. Only the finished RGB proofs repeat pixels for display. No sprite layer is resized or reduced. The two style images supply visual direction only.

## Slot table

In `ramps.json`, each group's `start` is the index of its first colour. Read the arrays in increasing slot order. Skin and hair progress from shadow to body, light and highlight.

| Slots | Group | Use |
|---|---|---|
| 0 | transparent | Only transparent index |
| 1 | ink | Fixed deep aubergine contours, lids, pupils and dark accents |
| 2–5 | skin | Six ramps from alabaster to ebony, including nose and lip marks |
| 6–9 | hair | Ten ramps for locks, brows and facial hair. Pewter is reserved for adults |
| 10–11 | iris | Five dark and light pairs |
| 12–14 | linen | Fixed three-step ramp. Slot 14 supplies the whites, glints and teeth |
| 15–17 | metal | Shadow, brass and glint for pins and ties |
| 18–21 | coat | Reserved for the body |
| 22–25 | trim | Reserved for the body |
| 26–28 | trousers | Reserved for the body |
| 29–32 | leather | Reserved for the body |
| 33–255 | unused | No sprite pixels assigned |

## Rebuild and verify

Run both commands from the folder containing `BRIEF.md`. The scripts use the sibling `ref/` guides, and the verifier also checks the slot layout against `method/ramps.json`.

```sh
.venv/bin/python out/draw_heads.py
.venv/bin/python out/verify.py
```

The verifier reloads 135 PNGs and compares them with the drawings. It checks slot use, binary alpha, connected fills, exterior ink, closed contours, registration, neck continuity, the visible eyes and the blink. For every view it measures the hair's largest upward or lateral extension beyond the bald guide's bounding box, including ears. This ranges from 11 to 16 pixels across the set.

Every face pixel, including ink, must lie inside the guide. The crown, temples, upper ears and back of the profile stay within one pixel of its edge. The verifier checks the neck on every row through 100, including the portion hidden by the body.

For tapered adults it checks a maximum of 28 pixels at row 78 and 8–10 pixels at row 86 on the front and back. It also checks the facial outlines in both eye frames. In profile, the back of the skull shares those rows with the jaw, so the verifier measures how far the chin projects past column 51 at row 86. It checks that the jaw recedes from the nose to the chin and that the projection matches the jaw type.

The verifier independently assembles 324 guide combinations across nine heads, three views, two eye states and six skin ramps. It also checks the pixels in both proofs.

## Visual limits

- At 1×, the shadowed creases at Sable's nape and between Miri's curls are subtle. Sable's pin is foreshortened in profile, with only a short tip visible above the fringe.
- The fixed skull and neck make the children's profiles closer in size to the adults' than their front expressions suggest. The larger eyes and shorter jaws carry most of the age difference.
- Linn's narrow eyes leave little space for iris colour at 1×. Orin's moustache conceals his mouth, so his brows and lids carry his expression.
- The front close-ups crop at row 111. The full braid through row 120 is visible on the turnaround sheet.
- The shoulder checks use the supplied mannequins. A high costume collar may cover more of the jaw or sit behind more of the braid than the plain guide does.

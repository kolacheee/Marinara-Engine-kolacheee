# gnome-g2

## stand

- Exactly one built-in image-tool edit attempt. Edit target: `bodytypes/body-guide-gnome-stand.png`; style-only attachment: `../r34-outfits/style-ref-r26.png`. Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full.
- Saved `gnome-g2-stand.png` as a byte-identical copy of the raw tool output. No resizing, palette snapping, cleanup, compositing or other image modification. Canvas is 1536 × 1024, matching the guide. Exact prompt is recorded in `PROMPTS-gnome-g2.md` under `gnome-g2 stand, attempt 1`.
- The requested design is readable: round red smock with one large front pocket, short green scalloped cape, cyan boots and a small cyan satchel. Front, right-facing side and back views are present, with compact gnome proportions. Heads remain bald and featureless; hands are bare. No held props, floor or floor shadow are visible. Figures are fully contained with clear margins.

### Weaknesses

- This is not a strict guide-preserving result. The heads have been repainted and their contours/shading changed. Comparing the guide's non-magenta pixels in head-region boxes found 15,358/15,360 changed in front, 16,704/16,704 in side, and 15,358/15,360 in back. These counts include colour changes and do not by themselves measure geometric displacement.
- The close cape neckline crowds or covers the base-of-neck region. The whole original neck cannot be certified untouched.
- Hands sit visibly lower than the guide, especially in the side view, and their shapes have changed. Arm and sleeve silhouettes also drift. Boot placement is approximately aligned, but contours and soles are redrawn, so exact pinned feet are not achieved.
- The output is not restricted to the specified palette: it contains 67,756 unique RGB colours. Its most common background colour is #FC04FA, not #FF00FF; the background contains tonal variation. Exact #24161f outline use is not assured.
- The 8×8 block requirement fails: none of the 24,576 canvas-aligned 8×8 blocks is perfectly uniform. Outlines and shading contain smaller details, softened transitions and fine colour variation. The result is visually pixel-styled but is not clean, grid-exact flat-cluster art.
- The satchel and diagonal strap are broadly coherent across views, but the strap emerges around different cape areas and the satchel flap/fastening changes shape. Cape scallops also vary somewhat between views. These are consistency weaknesses, even allowing for perspective.
- The smock hem hides much of the boot shafts, so their knee height is less clear than requested.

Retained as the requested raw single attempt, with these failures documented; no retry was made.

Raw output SHA-256: `fea7ff8a7211854ce27954dc5cbe644c0c128b6dc82458e6f41513e7becb015e`.

## walk side

- Exactly one built-in image-tool edit attempt, using `bodytypes/body-guide-gnome-walk-side.png` as the edit target, `out/gnome-g2-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. Read all five requested briefs in full.
- Saved `gnome-g2-walk2-side.png` as a byte-identical copy of the raw result. Canvas: 1536 × 1024. No resizing, palette snapping, cleanup, compositing or other image modification; no retry.
- Four right-facing frames retain the recognisable red smock, green scalloped cape, cyan boots and rear-side cyan satchel with yellow fastening. The cape and smock visibly trail back in contact frames and settle in passing frames, with outline differences exceeding 16–24 image pixels between contact and passing phases. Frame 4's front hem projects farther forward than frame 2's. This is visibly animated cloth rather than four identical frozen silhouettes, though not a complete guarantee of every requested phase difference.
- Bare hands and bald, featureless heads remain visible. Boots appear connected to their legs; feet retain differing elevations rather than a single common baseline. No held props, ground or floor shadow; figures stay inside all four cells with clear margins.

### Weaknesses

- Exact guide preservation fails. Heads and necks are repainted, with altered outlines and shading; the cape crowds/covers the neck base. In each cell's y=480–631 head-region box, original non-magenta pixels changed in 17,728/17,728, 17,408/17,408, 17,599/17,600 and 17,407/17,408 positions respectively. These counts include colour changes, not just geometric displacement.
- Arms broadly follow the guide's gestures, but hands and sleeve contours are redrawn. In frame 2 the exposed hand spreads farther left than the guide hand, and the hands in several frames appear thicker. Exact arm, hand-endpoint and shoulder pinning cannot be accepted.
- Sole contours and foot shapes drift. Approximate foreground bottom rows are 884, 871, 871 and 883, compared with guide bottom rows 887, 871, 871 and 887. These output bounds use a magenta-exclusion threshold because the background is not exact magenta; they are not an exact sole-mask measurement. Frames 1 and 4 therefore visibly fall short of the guide's lowest sole row rather than matching it. The lifted boots remain attached, but their shapes are altered.
- Far-limb darkening is inconsistent: the rear boot in frame 1 is bright cyan rather than an unambiguous full tone darker; the passing poses also do not clearly preserve the guide's near/far hierarchy. Sleeve and cape overlap obscures some far-arm separation.
- The front patch pocket is smaller than the stand reference and reads prominently on the visible side of the smock in contact frames. Its placement and large front-pocket proportions are not faithfully preserved. Cape scallop shapes/count and satchel construction vary somewhat between frames. The movement is readable, but garment details are not strictly identical.
- The generated image contains 92,502 unique RGB colours, violating the exact coded palette. Its most common background colour is #FC03FA, not #FF00FF, with additional background variation. Exact #24161f outlines are not reliably retained.
- None of the 24,576 canvas-aligned 8×8 blocks is perfectly uniform. There are softened edges, fine colour variation and small shading details; this is pixel-styled imagery, not the required exact block-grid art with wholly flat clean clusters.

Retained as the requested raw single attempt with these failures documented.

Raw output SHA-256: `ebe4df20ea85dc70d9b2bea259d5c6fd0a90d961df032de149661133026ca117`.


## walk front

- Exactly one built-in image-tool edit attempt was made using `bodytypes/body-guide-gnome-walk-front.png` as the edit target, `out/gnome-g2-stand.png` as the design reference and `../r34-outfits/style-ref-r26.png` as style only. All five requested briefs were read in full and all three input images inspected.
- The image tool failed with HTTP 400, `moderation_blocked`, at the output moderation stage; the reported category was `sexual`. Request ID: `90615181-7f35-4dfe-8fab-4d9a35695ca9`. This is the tool's reported classification, not a finding about the requested costume sheet.
- No image was returned, so there is no raw result to save as `gnome-g2-walk2-front.png`. No substitute, image modification or retry was made. The requested sheet remains incomplete.
- Weaknesses/QC: no output exists to inspect; outfit consistency, secondary motion, head/neck preservation, shoulder/arm/hand/sole pinning, attached lifted feet, far-limb darkening, palette, 8x8 grid, background and cell margins could not be evaluated.
- The exact submitted prompt is appended to `PROMPTS-gnome-g2.md` under `gnome-g2 walk front, attempt 1`.


### Attempt 2

- Read BRIEF10-bodies.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full; inspected all three input images. Made exactly ONE built-in image-tool edit attempt in this run. This attempt returned an image successfully.
- Edit target: `bodytypes/body-guide-gnome-walk-front.png`; DESIGN reference: `out/gnome-g2-stand.png`; STYLE ONLY: `../r34-outfits/style-ref-r26.png`. Exact submitted prompt is recorded under `gnome-g2 walk front, attempt 2` in `PROMPTS-gnome-g2.md`.
- Saved `gnome-g2-walk2-front.png`, 1536 × 1024, as a byte-identical copy of the raw tool output. No resizing, palette snapping, cleanup, compositing or other image modification. No second call or retry.
- Four front-facing frames show the red smock with large front pocket, green scalloped cape, cyan boots, and cyan satchel with yellow fastening on image-left; the strap rises to image-right. Figures fit inside all four cells. Hands are bare and empty, heads bald; no ground or floor shadow. Lifted boots appear connected to their legs.
- The smock hem has clear sideways motion: an image-left flare in frame 1, image-right flare in frame 3, and settling contours in the passing frames. The main outfit and accessory sides remain recognisable.

#### Weaknesses / QC

- Exact head and neck preservation fails. Heads were repainted, with smoother contours and changed shading; small isolated darker marks also appear near the lower face area. Comparing original non-magenta pixels in each cell's y=480–631 box found 18,048/18,048, 17,920/17,920, 18,048/18,048 and 17,919/17,920 changed. These counts include colour changes, not just geometric displacement. The cape crowds the neck base, so the whole neck is not untouched.
- Arms and hands are redrawn rather than exactly pinned. Hands extend lower than the guide, especially in the contact frames; sleeve and shoulder contours drift. The neckline is close, but exact shoulder-line and hand-endpoint preservation is not achieved.
- Feet and leg lengths are not exact. Approximate output foreground bottom is y=885 in all four frames; the actual supplied guide bottoms are y=879, 887, 879, 887. Thus the contact frames extend below their own guide bottoms and the passing frames end above theirs. Output bounds use a magenta-exclusion threshold, not an exact sole mask. The requested y=887 ceiling does not justify moving any individual foot. Contact feet retain unequal elevations, but the differences are reduced and boot silhouettes are changed; passing lifted boots also extend too low. Exact sole rows and leg-length pinning fail.
- Far-limb darkening is not consistently a full coded tone. In frame 3 the image-left boot is darker, but the guide's far leg is image-right. Sleeve shading likewise does not reliably follow the alternating guide hierarchy.
- The cape is largely repeated with only small contour changes, and the satchel stays almost fixed. A clear one-frame-delayed satchel swing is absent. Smock movement is visible, but the required 2–3-art-pixel secondary motion across all four phases and all loose elements is not reliably achieved. Passing-frame cape outlines are particularly similar. Pocket, boot and scallop shapes vary slightly.
- Palette/background requirements fail: 95,878 unique RGB colours; most common colour is #FC04FA, and only one pixel is exact #FF00FF. Near-black #24161f outlines are not reliably retained. Fine tonal variation, softened edges and small shading details prevent clean exact flat clusters.
- Only 1 of 24,576 canvas-aligned 8×8 blocks is perfectly uniform. The image is pixel-styled but does not meet the exact 8×8 block grid requirement.

Retained unchanged as the requested single raw attempt, not certified as passing QC.

Raw output SHA-256: `f2a1d46c227d5b782732f38e902105600776a1a69fd8cf6b45dd79263eb935b0`.


## walk back

- Exactly one built-in image-tool edit attempt, using `bodytypes/body-guide-gnome-walk-back.png` as the edit target, `out/gnome-g2-stand.png` as the DESIGN reference and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full and all three images inspected.
- Saved `gnome-g2-walk2-back.png` as a byte-identical copy of the raw tool output, verified against the source bytes. Canvas: 1536 × 1024. No resizing, palette snapping, cleanup, compositing or other image modification. Exact submitted prompt appears in `PROMPTS-gnome-g2.md` under `gnome-g2 walk back, attempt 1`. No retry.
- Four back-facing frames retain the recognisable round red smock, green scalloped cape, cyan boots and cyan satchel with yellow fastening on image-right. The diagonal strap retains its back-view direction, and the front pocket is correctly hidden. Heads are bald and featureless, hands bare, boots visibly connected to legs. No held props, ground or floor shadow. Figures remain fully inside their cells.

### Weaknesses

- Exact head/neck preservation fails. Head contours and shading were repainted. Original non-magenta pixels changed at every tested location in each cell's y=480–631 head-region box: 18,752/18,752, 18,432/18,432, 18,752/18,752 and 18,432/18,432. These counts include colour changes and do not alone measure geometric drift. The close cape neckline crowds/covers the neck base, so the whole neck is not untouched.
- Arm and hand pinning fails, especially the shortened/raised far arm of the contact guide poses: the output substitutes more nearly symmetrical hanging arms. Frame 1's image-right hand and frame 3's image-left hand extend visibly below their guide positions. Hands, sleeves and shoulder contours are redrawn. The garment's roughly correct shoulder height does not establish exact shoulder-line preservation.
- Feet retain unequal elevations and stay connected, but boot contours and lifted-foot positions differ from the guide; lifted boots in contact frames extend lower than the original raised feet. Matching overall figure bottoms does not establish exact sole alignment or exact leg lengths. A magenta-exclusion foreground measurement gives y=879 as the lowest occupied row in every frame of BOTH this supplied guide and the output, rather than the requested y=887. This documents the actual file measurement, not permission to move individual soles; exact per-foot guide pinning still fails visually.
- The smock hem alternates its raised side between contact frames and settles in passing frames, giving some visible motion. However, the cape is almost frozen across all four frames. Passing frames 2 and 4 have very similar cloth outlines, and a distinct one-frame-delayed satchel swing is not evident. The required 2–3-art-pixel secondary motion across all four phases is not achieved reliably.
- Far-limb darkening is not consistently one full coded tone: boots use broadly similar cyan values with local shading, and sleeves do not clearly preserve the guide's alternating near/far hierarchy. Satchel size/flap, scallop shapes and sleeve details also vary slightly between frames.
- Exact colour restrictions fail: 90,468 unique RGB colours; most common background colour #FC04FA, with zero exact #FF00FF pixels. Outline colour #24161f is not reliably preserved. The image has fine tonal variation and softened edges rather than only the specified flat coded colours.
- Zero of 24,576 canvas-aligned 8×8 blocks is perfectly uniform. The output is pixel-styled but does not meet the exact 8×8 hard-edged, clean flat-cluster requirement.

Retained as the requested raw single attempt with these failures documented; not certified as passing QC.

Raw output SHA-256: `e381d6650ee4a5d9d3d5aa55efda09d5cb4b81c85d1aff546600a697ad717a1e`.


## Accepted by the round runner (Claude)

Stand, side and back attempt 1; front walk attempt 2 (attempt 1 returned no image: the image tool output check blocked it, a refusal on an ordinary clothed sprite). Checked by eye against the guide and measured (check.py: soles within 2 art px of the guide in every figure).


## Independent QC pass (qc/bodies-batch3.md)

No redo. Accept with the small fixes listed for gnome-g2 in qc/bodies-batch3.md (paste-guide-head, forward-boot raises, hand/speck touch-ups; exact coordinates there).

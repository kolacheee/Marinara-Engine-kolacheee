# fa — Attempt 1 review

Exactly one built-in image-tool edit was made, using `head-guide-key4.png` as the edit target and `style-ref-r26.png` as style-only reference. Only fa was requested. BRIEF8 took precedence over BRIEF6-faces and BRIEF7. The user's single-attempt instruction took precedence over the briefs' retry instructions. No retry was made.

`fa.png` is the unmodified raw tool output, copied byte-for-byte: no resizing, palette snapping, cleanup, or re-encoding. SHA-256: `e2a3856ec6bbf82721b3566ff2ce63291617edf1b9265c07b99814019c2a916c`. The exact submitted prompt is in `PROMPTS-fa.md`, under Attempt 1.

**Result: fails the exact production rules.** The overall bald young-woman concept and view layout are present, but the landmark registration, iris construction, pixel grid and palette are not compliant. Kept at the requested `out/fa.png` as the sole raw result, not represented as an accepted sheet.

## Measurement method

All coordinates below are inclusive, zero-based pixels of the raw 1536×1024 output; no rescaling was used. Exact colour counts are literal RGB counts. Because the output has extensive colour variation, feature bounds are approximate semantic measurements from colour thresholds, checked against the visible output. Green: G > 100, G > 1.4R, G > 1.3B; white: all channels > 220; dark: all channels < 80. Brow regions use channel spread < 35 and mean intensity 55–160. Lip regions use R > 120, 35 < G < 125, B > 0.75G, R > 1.45G, B < 0.8R. Small isolated components under six pixels were ignored. These thresholds locate rendered features; they do not imply exact palette compliance.

## BRIEF8 landmarks

| Check | Required coordinates / construction | Observed result |
| --- | --- | --- |
| Front brows | x248–277 and x298–327, y532–541; one block thick | Approximate grey components x238–274, y530–538 and x302–343, y530–538. Both are shifted, unevenly wide and outside their bar columns. They are mostly flat rather than gently arched. Fail. |
| Side brow | x798–827, y532–541 | Grey component x788–836, y530–538. Too wide and too high. Fail. |
| Upper lids | Front x248–277 / x298–327 and side x798–827, y552–561, #24161f | Dark lash structures start around y550. At y557 the front-left dark run extends through x238–274, while the right starts at x305 and extends beyond the required square. The side covers x798–827 at y557 but is not the exact required colour. Fail. |
| Front irises | Full 30×20 footprints x248–277 / x298–327, y562–581, #20c040 except prescribed glint and pupil | Green components x247–274, y561–582 and x305–333, y565–582. At y577 their green runs are x247–274 and x305–333. The right iris is displaced rightward; both footprints and heights are wrong. No exact #20c040 pixels exist. Fail. |
| Side iris | x798–827, y562–581, three blocks wide by two tall | Green component x805–827, y562–582; at y577 it is only x805–827 (23 pixels wide), because white occupies the left part of the mandated square. Fail. |
| Glints | Front x248–257 / x298–307, y562–571, identical 10×10 top-left blocks | At y562 left glint is approximately x248–254; right glint x306–312. The right detached glint component spans x306–312, y560–565. These are small, misplaced and not identical 10×10 blocks. Side detached glint is x806–812, y560–564 rather than x798–807, y562–571. Fail. |
| Pupils | Front x258–267 / x308–317; side x808–817, all y562–571, single central dark block | At y566 dark iris runs are x256–274, x314–332 and x814–826 respectively. Dark areas cover too much of the upper iris, extend rightward, and continue into y572. Fail. |
| Front white columns | Only outside irises: x238–247 and x328–337, alongside y562–581 | At y577 white is x239–246 on the left and x334–341 on the right. Correct general outside placement, but wrong width/position; the right column extends past x337. No obvious separate nose-side white column in front. Partial visual match, exact failure. |
| Side white column | Toward the nose, right of iris: x828–837 | White instead occupies approximately x797–804, y560–582, on the ear side. At y577 x828–837 is skin. Fail. |
| Front closed mouth | Centred on x268–307, confined to y602–611; horizontal allowance x258–317 | Lip component x261–314, y604–618. Horizontally centred and within allowed width, but the smile drops seven rows below y611. The extra lower row is permitted only for an open mouth, whereas fa requires a closed smile. Fail. |
| Side mouth | Centred on x828–847, y602–611; horizontal allowance x818–857 | Lip component x817–845, y603–615. Extends four rows too low and about one pixel beyond the allowed left limit; shifted left. Fail. |
| No olive on face or neck | Every mark painted over; no #967800 | Zero exact #967800 pixels. All seven original yellow/gold/olive guide colours also have zero exact matches. No visible olive landmark residue. Pass for removal, despite replacement-palette failure. |

## Shape, neck and character

- **Canvas and views:** RGB PNG, exactly 1536×1024. Front / right-facing side / back order preserved. All three are bald; no body, shoulders, clothes, props, hair, beard or stubble. The back has no facial features. Visually reads as a young woman with a small nose and closed smile, although brows are flatter and eyes more rectangular than the requested thin arches and large round eyes.
- **Overall registration:** using non-magenta pixels (excluding R > 220, G < 50, B > 220), head-plus-neck bounds are front x189–386, y462–719; side x678–877, y462–729; back x1149–1346, y462–719. Guide bounds are front x188–387, y462–721; side x678–877, y462–731; back x1148–1347, y462–721. Placement is close but not exact. No detected foreground pixel falls more than 10 pixels outside the full guide silhouette. Ear outer extents stay within the guide extents. This silhouette test includes the neck and does not establish exact head/jaw fidelity.
- **Front symmetry:** irises differ in bounds and position (left x247–274 versus right x305–333), brow widths differ, and shading is asymmetric. The identical-eye / symmetry requirement about x=288 fails, independently of the intentionally same-side glint rule.
- **Jaw and chin:** jaw tapers rather than bulging. At front centre x288, skin continues through y642, with RGB (249,196,134), and changes into the neck shadow at y643, RGB (161,94,66). This places the visible transition about one row below the intended head end y641 / jaw boundary y642. A continuous dark jaw outline is not present at this central junction. Side jaw/neck shading blends through the guide's stepped junction; exact side chin registration is not established by the pixel colours and should not be claimed as passed. Back centre has a shading transition around y642–643 rather than a crisp exact boundary.
- **Necks:** below y662 the rendered front neck occupies x247–328, ending y719, versus guide x248–327 ending y721. Side occupies x718–807 ending y729, versus guide ending y731. Back occupies x1207–1289 ending y719, versus guide x1208–1287 ending y721. Thus front/back necks are slightly too wide and all three are about two rows short under the threshold measurement. Side outlines and a shadow band below the jaw are visible; lower necks are plain, with no added dimple/dot/crease and no obvious dark outline across the bottom. Exact geometry still fails.
- **Cheeks and skull:** no conspicuous hollow-cheek blocks or separate dark cheek patches; shading is mostly calm along the rim/jaw. However, cheek shading is not the exact required #a16353. Skull highlight is broad, with no white shine, veins or wrinkles, but its texture/colour variation violates the flat-tone pixel-art rule.

## Palette, background and pixel-grid failures

- The output contains **29,770 unique RGB colours**, not the specified 11-colour palette including background. Exact counts: #ffffff = 65 pixels; #24161f = 1 pixel. All nine other allowed colours, including #FF00FF, #20c040, the four skin colours, both brow greys and #a04848, occur **zero** times.
- The background looks magenta but is neither flat nor #FF00FF. Most common colour is (250,4,250), occurring 420,405 times. At (0,0) it is (238,15,239). This violates the solid-background requirement across the canvas.
- Uniform hard-edged 10×10 blocks are not preserved. Example guide-aligned 10×10 patches contain 81 distinct colours at x248–257,y532–541 (brow), 90 at x248–257,y572–581 (iris), 61 at x278–287,y482–491 (skull). Even the background patch x0–9,y0–9 has 52 colours. Edges have intermediate colour fringes and internal variation rather than exact constant blocks. Eye and brow boundaries also drift off the guide's x≡8, y≡2 modulo-10 grid.

These are substantive failures, especially the iris/glint/pupil geometry, side white placement, low closed smile, strict palette and block-grid requirements. They are recorded without correcting the raw image or making a second tool attempt.

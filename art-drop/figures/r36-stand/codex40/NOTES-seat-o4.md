## stand

- Exactly one built-in image-tool edit attempt, using `mobility/mob-guide-seat-stand.png` as the edit target, `codex36/o4-stand.png` as DESIGN reference and `../r34-outfits/style-ref-r26.png` as STYLE ONLY. All five requested briefs were read in full. Only section B, outfit o4, seated stand was attempted.
- Saved `seat-o4-stand.png` as a byte-for-byte copy of the raw tool output. SHA-256 comparison confirmed identical bytes. No resizing, palette snapping, retouching or other image cleanup. Canvas remains 1536x1024. The exact submitted prompt is in `PROMPTS-seat-o4.md` under `seat-o4 stand, attempt 1`.
- The three views remain front, right-facing side and back, with recognisable seated silhouettes, bare hands, bald heads and no chair or ground. The outfit broadly matches: red quilted vest, rolled white shirt sleeves, green neckerchief, blue trousers, cyan belt/wristbands/boots/hip loops and yellow front buckle. Hip loops remain on the reference's anatomical right side. No obvious clipping at the view-cell edges; hanging accessories stay above the front-view shins.

Weaknesses — this raw attempt does not meet the strict preservation and pixel specifications:

- Heads and necks were redrawn instead of preserved. Head outlines and shading differ visibly. Within representative head rectangles, guide foreground pixels changed at 15,616/15,616 pixels (front), 16,703/16,704 (side), and 16,128/16,128 (back). These counts measure exact RGB preservation, not only geometry.
- Hands and feet are not pinned exactly. Front hands appear lower and more compact, the profile hand is flattened into a short horizontal shape, and back boots extend lower than the guide feet. Clothing changes the torso and limb silhouettes beyond a perfectly registered overlay.
- Outfit details are approximate rather than exact: quilting panel arrangement and proportions, sleeve folds, boot shapes and hanging-loop geometry have been reinterpreted. The side-view loop is broader and swings farther toward the front of the thigh than in the standing design. The green tie is enlarged in the front view.
- Palette and backdrop fail exact colour requirements: the RGB output has 103,202 distinct colours. Only 2 of 1,572,864 pixels are exactly #FF00FF. The most frequent background-like colour is RGB (252, 3, 251), with several nearby variants. Skin and outline colours also drift; the image does not use only the permitted four tones per clothing family.
- Pixel finish is visually blocky but not a true flat 8x8 grid: all 24,576 aligned 8x8 blocks contain multiple RGB values. Fine texture and softened edges remain, and the outline is not a consistently exact one-art-pixel #24161f stroke.
- Preserved as the requested single raw attempt, not accepted as fully compliant. No second image-tool call was made.


## Accepted by the round runner (Claude): stand

Attempt 1, checked by eye against the seated guide (body, arms and feet on the guide; seat-o4 orange-count hits are its red vest bricks, no placeholder).


## side

- Exactly one built-in image-tool edit attempt for BRIEF11 section B, outfit o4, seated push side. Read BRIEF11-mobility.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached mobility/mob-guide-seat-push-side.png as the EDIT TARGET, out40/seat-o4-stand.png as DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY.
- Saved seat-o4-push-side.png as a byte-for-byte copy of the raw output, with no resizing, palette correction, retouching or cleanup. Canvas is 1536x1024. SHA-256: 2d821b91249f78e0f214224cdbdc004917fc296d70e8767d2f586c39dbc17f16. Exact submitted prompt appended to PROMPTS-seat-o4.md under `seat-o4 side, attempt 1`.
- Four right-facing seated push frames remain recognisable. Outfit families and major pieces broadly follow the supplied design: red quilted vest, rolled white sleeves, green neckerchief, blue trousers, cyan belt/wristbands/boots/right-hip loops and yellow front buckle. Hands are bare; heads are bald. No chair, ground or added prop. Hip loops and green ends visibly change between frames, with loops higher/back in frame 1 and lower in frames 2 and 4.

Weaknesses — this raw attempt does not meet all strict requirements:

- Heads and necks are redrawn, not untouched. The head rendering has softened shading and changed outlines. In sampled rectangles at y=336..495 and each cell's x=96..255, all guide foreground pixels differ in exact RGB: 19,072/19,072, 19,584/19,584, 18,816/18,816 and 19,392/19,392. These rectangles include small neck/shoulder areas; the counts establish failed exact preservation, not a pure geometric displacement measure.
- Hands, sleeve/arm contours and boots drift from the guide. Frame 1's rear arm/hand silhouette is reinterpreted; frame 4's hand extends farther left. Boot shapes replace the guide's foot contours rather than preserving exact foot geometry. Body registration is approximate, despite broadly matching the seated positions.
- The fourth frame's backward hand crosses slightly into the third 384-pixel cell. A near-magenta-excluding foreground check finds foreground touching the third cell's right edge and fourth cell's left edge. Thus strict cell isolation fails and slicing at x=1152 would cut that hand. The overall canvas has no obvious clothing cut off at its outer boundary.
- Design fidelity is approximate: rectangular vest quilting, cuffs, boot proportions and nested loop shapes are reinterpreted. A green rear neckerchief tail appears in frames 1 and 3 that is not visible in the supplied seated side design. Yellow front buckles are more prominent than in that design's profile. The near hand obscures much of the hip-loop structure in frame 3.
- Motion is visible in the neckerchief and leather loops, but the trouser silhouette and folds remain nearly repeated. A consistent 2-3-art-pixel displacement of loose cloth across every adjacent frame is not established; sleeve changes largely track the arm pose. Rear green tails also change the apparent scarf construction instead of simply preserving and moving the reference pieces.
- Exact palette and background fail: 95,394 distinct RGB colours; only 20 of 1,572,864 pixels are exactly #FF00FF. Most common background colour is RGB (252, 2, 250). The requested four exact tones per family, original skin colours and exact outline colour are not maintained.
- The finish looks blocky at normal view but is not a true flat 8x8 grid: all 24,576 aligned 8x8 blocks contain multiple RGB values. Fine texture and softened edges remain; the outline is not consistently a one-art-pixel #24161f stroke.
- Preserved as the requested single raw attempt, not certified fully compliant. No retry or second image-tool call was made.


## front

- Exactly one built-in image-tool edit attempt for BRIEF11 section B, outfit o4, seated push front. Read BRIEF11-mobility.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached mobility/mob-guide-seat-push-front.png as EDIT TARGET, out40/seat-o4-stand.png as DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY.
- Saved seat-o4-push-front.png as a byte-for-byte copy of the raw output, verified against the source. No resizing, palette correction, retouching or cleanup. Canvas remains 1536x1024. SHA-256: 3cd2eed867b3ab908c3e0b10839ea506006f5efcb8e69a7f818365ef8dd28a7a. Exact submitted prompt appended to PROMPTS-seat-o4.md under `seat-o4 front, attempt 1`.
- All four front push frames remain present, with bare hands, bald heads, no chair, no ground and no added prop. Major outfit pieces broadly match the design: red quilted vest, rolled white shirt sleeves, green neckerchief, blue trousers, cyan belt/wristbands/boots/right-hip loops and yellow front buckle. Loops stay on viewer-left, the wearer's right. The scarf ends visibly sway left, down, right, down; hip loops also change silhouette. Hanging accessories stay above the shin bottoms.
- No apparent clipping at cell edges. A foreground check excluding near-magenta pixels gives local bounds (x_min,y_min,x_max,y_max) of (16,328,367,847), (16,328,368,847), (16,328,367,847), (16,328,368,847) in the four 384-pixel cells.

Weaknesses — the raw attempt does not meet all strict requirements:

- Heads and necks are redrawn rather than untouched. Head silhouettes, highlights and shading follow the rendered design more than the original guide. In head rectangles y=328..463 and local x=104..279, changed exact RGB values occur on 16,379/16,384, 16,639/16,640, 16,379/16,384 and 16,384/16,384 guide foreground pixels. These counts establish failed exact preservation, not a pure geometric displacement measure.
- Hands, arms and feet are only approximately registered. Hand shapes have been redrawn, cuffs alter the wrist transitions, and boots widen/reshape the guide feet. The sheet broadly follows the four arm poses but does not preserve the underlying mannequin pixel-for-pixel.
- Outfit details are reinterpreted: quilting panel arrangement, shirt opening, rolled sleeve folds, boot shapes and nested hip-loop geometry differ from the supplied design. The scarf ends are enlarged and rearranged for motion. Exact construction and detail counts are not guaranteed across frames.
- Secondary motion is clearest in the scarf and hip loops. Trouser outlines and most folds repeat closely; sleeve changes largely follow the arm poses. The requested 2-3-art-pixel movement is not established for all loose cloth between every pair of frames, and the precise one-frame lag of the loops is uncertain.
- Exact palette and background fail: 132,746 distinct RGB colours; only 14 of 1,572,864 pixels are exactly #FF00FF. Most common colour is RGB (251,3,250). Clothing, skin and outline colours drift beyond the permitted exact tones.
- The image looks blocky but is not a true flat 8x8 grid: all 24,576 aligned 8x8 blocks contain multiple RGB values. Fine texture and softened edges remain; the outline is not consistently an exact one-art-pixel #24161f stroke.
- Preserved as the requested single raw attempt, not certified fully compliant. No retry or second image-tool call was made.


## back

- Exactly one built-in image-tool edit attempt for BRIEF11 section B, outfit o4, seated push back. Read BRIEF11-mobility.md, BRIEF8-outfits.md, BRIEF.md, ../r34-outfits/BRIEF.md and ../r34-outfits/BRIEF-walk2.md in full. Attached mobility/mob-guide-seat-push-back.png as EDIT TARGET, out40/seat-o4-stand.png as DESIGN reference, and ../r34-outfits/style-ref-r26.png as STYLE ONLY.
- Saved seat-o4-push-back.png as a byte-for-byte copy of the raw tool output, verified against the source. No resizing, palette correction, retouching or cleanup. Canvas remains 1536x1024. SHA-256: 7e9d0f48d23c4ab85f3b7031a3af903493a03f2107888370863fbe5e1c5ced86. Exact submitted prompt appended to PROMPTS-seat-o4.md under `seat-o4 back, attempt 1`.
- All four back-facing push frames remain present, with bald heads, bare hands, no chair, no ground and no added prop. Major outfit pieces broadly match the seated design: red quilted vest back, rolled white sleeves, green rear neck band, blue trousers, plain cyan rear belt, cyan wristbands, boots and hip loops. Loops remain on viewer-right, the wearer's right; no front buckle or scarf ends were added to the back.
- No apparent clipping at cell edges. A foreground check excluding near-magenta pixels gives local bounds (x_min,y_min,x_max,y_max) of (16,352,367,823), (16,352,366,823), (16,352,367,823) and (17,351,367,822) in the four 384-pixel cells.

Weaknesses — this raw attempt does not meet all strict requirements:

- Heads and necks are redrawn rather than untouched. The result uses softer shading and different outline rendering. Within head rectangles y=352..495 and local x=104..279, all 17,280 guide foreground pixels differ in exact RGB in each of the four frames. These counts establish failed exact pixel preservation, not a pure geometric displacement measure.
- Body registration is approximate: the four arm poses are recognisable, but hands and wrist transitions have been reinterpreted, and boots reshape the guide feet. The dressed hips and trousers are broader than the mannequin. Exact body, hand and foot preservation is not achieved.
- Outfit details are approximate rather than exact: vest panel arrangement, sleeve folds, boot shapes and nested hip-loop geometry differ from the supplied design. The loops read as a more compact cluster than the longer nested loops of the design reference's back view.
- Secondary motion is weak. The third frame's hip loops appear somewhat farther right, and some sleeve/trouser clusters vary, but much of the vest hem, trouser silhouette and loop shape repeats. Clear 2-3-art-pixel movement of loose cloth between successive frames is not established, and the specified delayed loop swing is not reliably readable. Sleeve differences largely follow the arm poses.
- Exact palette and background fail: 108,340 distinct RGB colours; only 29 of 1,572,864 pixels are exactly #FF00FF. Most common colour is RGB (251,3,250). Clothing, skin and outline colours drift beyond the permitted exact tones.
- The image looks blocky but is not a true flat 8x8 grid: all 24,576 aligned 8x8 blocks contain multiple RGB values. Fine texture and softened edges remain; the outline is not consistently an exact one-art-pixel #24161f stroke.
- Preserved as the requested single raw attempt, not certified fully compliant. No retry or second image-tool call was made.


## Accepted by the round runner (Claude): walk/push sheets

All attempt 1, checked by eye against the guides and measured with orange.py (no orange placeholder left on prop sheets beyond gold/skin edge hits; outfit sheets keep the orange cane untouched as section B asks).

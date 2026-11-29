# Round 27 layered sprite proof of concept

## Method

Built-in image tool. Reference images were inspected at their native 1744 × 902 size. Body A was used for proportions, scale and placement only; r26-style was used for style only. All delivered images are unprocessed tool outputs copied into this folder. No keying, resizing, image diffing or recolouring was performed.

## Base attempts

### Attempt 1

Saved as `attempts/base-1.png`. Inspected at full size before any layer edits. Consistent identity and overall scale, full torso coverage and low, relaxed arms. Rejected: iris/pupil separation is weak; the fourth walk pose repeats the near leg forward, and the passing foot trails too far behind.

Prompt:

```text
Use case: identity-preserve. Asset: a pixel-art base sprite sheet.
Input 1 body-a-base.png is a PROPORTION, SCALE, CANVAS AND PLACEMENT reference only. Input 2 r26-style.png is STYLE ONLY, do not copy any of its five characters. Create a new adult woman base sheet by redrawing the body reference as ONE consistent slimmer feminine adult woman shown SIX times. Match body A's exact 1744 x 902 canvas, approximately 630 px standing figure height, head size, roughly 3-head proportions, limb length, six horizontal figure centers and ground baseline around y=772. Narrower shoulders, slim feminine build, slight hips. Do not copy body A's eyes or marching poses.
Style: crisp pixel art, clean stepped clusters, selective dark outline, four-tone shading lit upper left, flat solid #FF00FF background, no texture, no writing, no ground marks. Single warm medium skin tone with 4 shades. Bald, neutral face, plain fitted grey sleeveless vest covering the ENTIRE torso, no bare midriff, plain grey fitted shorts to MID-THIGH, bare feet. Same woman, face, scale and anatomy in all six.
CRITICAL EYES: EACH visible eye must clearly contain four distinct elements: white sclera, a medium-brown COLOURED IRIS RING visibly surrounding a SMALL dark central pupil, plus a tiny white highlight. The brown iris must be clearly larger than the dark pupil and remain visibly brown around it. No solid dark eye mass. Do not use reference eyes.
Six well-separated figures in ONE row from left to right:
1 front three-quarter standing, arms slightly away from torso.
2 side view facing RIGHT standing, arms slightly away.
3 side RIGHT walk CONTACT: short relaxed step, front heel lands, back heel raised with toe touching baseline; near leg forward and near arm gently back, hands down by thighs.
4 side RIGHT walk DOWN: weight settling onto front leg, support knee mildly flexed, pelvis/head slightly lower, rear foot starts release. Small low arm swing.
5 side RIGHT walk PASSING: support leg nearly straight, swing foot passes beside support ankle just off ground, swing knee only slightly bent and never raised toward hip; body highest by a tiny amount.
6 side RIGHT walk UP/OPPOSITE CONTACT: opposite leg reaches ahead for the next short step, other toes leave behind, opposite gentle arm swing.
Walk must read as a NATURAL RELAXED TOWN WALK. Small comfortable steps, low feet, slight vertical bob, arms relaxed with soft elbows mostly down, arms counter-swing opposite legs. NO running, NO marching, NO high knees, NO elbows bent at 90 degrees. Common ground line, with lifted foot only just above it. Match the reference standing stature and head scale exactly without copying its gait. Nothing else in image.
```

### Attempt 2

Prompt:

```text
Use case: identity-preserve. Asset: a pixel-art base sprite sheet.
Input 1 body-a-base.png is a PROPORTION, SCALE, CANVAS AND PLACEMENT reference only. Input 2 r26-style.png is STYLE ONLY, do not copy any of its five characters. Create a new adult woman base sheet by redrawing the body reference as ONE consistent slimmer feminine adult woman shown SIX times. Match body A's exact 1744 x 902 canvas, approximately 630 px standing figure height, head size, roughly 3-head proportions, limb length, six horizontal figure centers and ground baseline around y=772. Narrower shoulders, slim feminine build, slight hips. Do not copy body A's eyes or marching poses.
Style: crisp pixel art, clean stepped clusters, selective dark outline, four-tone shading lit upper left, flat solid #FF00FF background, no texture, no writing, no ground marks. Single warm medium skin tone with 4 shades. Bald, neutral face, plain fitted grey sleeveless vest covering the ENTIRE torso, no bare midriff, plain grey fitted shorts to MID-THIGH, bare feet. Same woman, face, scale and anatomy in all six.
CRITICAL EYES: EACH visible eye must clearly contain four distinct elements: white sclera, a medium-brown COLOURED IRIS RING visibly surrounding a SMALL dark central pupil, plus a tiny white highlight. The brown iris must be clearly larger than the dark pupil and remain visibly brown around it. No solid dark eye mass. Do not use reference eyes.
Six well-separated figures in ONE row from left to right:
1 front three-quarter standing, arms slightly away from torso.
2 side view facing RIGHT standing, arms slightly away.
3 side RIGHT walk CONTACT: short relaxed step, front heel lands, back heel raised with toe touching baseline; near leg forward and near arm gently back, hands down by thighs.
4 side RIGHT walk DOWN: weight settling onto front leg, support knee mildly flexed, pelvis/head slightly lower, rear foot starts release. Small low arm swing.
5 side RIGHT walk PASSING: support leg nearly straight, swing foot passes beside support ankle just off ground, swing knee only slightly bent and never raised toward hip; body highest by a tiny amount.
6 side RIGHT walk UP/OPPOSITE CONTACT: opposite leg reaches ahead for the next short step, other toes leave behind, opposite gentle arm swing.
Walk must read as a NATURAL RELAXED TOWN WALK. Small comfortable steps, low feet, slight vertical bob, arms relaxed with soft elbows mostly down, arms counter-swing opposite legs. NO running, NO marching, NO high knees, NO elbows bent at 90 degrees. Common ground line, with lifted foot only just above it. Match the reference standing stature and head scale exactly without copying its gait. Nothing else in image.
REDRAW CORRECTIONS, highest priority: The previous attempt failed because the pupil filled the iris and the final walking pose repeated the same leading leg. Make the visible iris a CLEAR MEDIUM CHESTNUT BROWN circle/ring, at least 3 pixel-art cells wide, with a pupil ONLY one cell in its center. A white sclera remains visible on both sides, and a single white highlight sits at upper left within the iris. This applies to BOTH eyes in figure 1 and the visible eye in each other figure. The iris MUST NOT be very dark brown.
Maintain a slow relaxed walk: figure 5 swing foot must be just beside the support ankle, no trailing foot far behind. Figure 6 is the OPPOSITE leg contact: FAR/darker leg extended gently FORWARD to the right, NEAR/lighter leg trailing to the left, NEAR arm gently FORWARD, FAR arm gently BACK. Figure 3 has near/light leg ahead and near arm back; figure 6 MUST visibly invert that. Keep all hands low near the hips and thighs. Four walk phases must be distinguishable and low-stepping.
```

Attempt 2 was saved as `attempts/base-2.png` and inspected at native size. Brown iris colour became more visible, but the final pose still repeated the leading leg. Not selected.

### Attempt 3 — selected as `base.png`

Input: `attempts/base-2.png` from this run. Inspected again at full native size before any hair or outfit edits. This attempt retains consistent adult feminine identity, scale, full vest coverage and low arms. Eyes show white sclera, brown iris colour, a smaller dark pupil and small bright highlight marks, strongest in the front three-quarter face; profile-eye highlights and the surrounding brown ring are subtle at native size rather than uniformly clear.

The walk is improved over the supplied proportion reference's high-knee march: feet remain low, arms swing low and the down pose has a slight body dip. **It does not fully meet the requested natural four-phase walk.** Figure 6 changes the arm swing but does not convincingly reverse the leading leg; this can read as same-side arm/leg motion. The passing phase remains somewhat tucked behind the support ankle and down/passing are too similar. I kept attempt 3 for the best eye separation and more distinct final arm pose after the three-attempt base limit, not because it passes every gait requirement. Figure 5's highest position is also not clearly distinct from the contact height. There was no animation playback test.

Prompt:

```text
Use case: identity-preserve. Correct this base sprite sheet, preserving its 1744x902 canvas, six figure positions, baseline, identical adult feminine identity, bald heads, neutral faces, grey full-length sleeveless vests and mid-thigh shorts, warm medium skin and crisp four-shade pixel-art style on solid #FF00FF. This is the final base redraw, no hair or additional clothing.
Correct two specific defects:
1. ALL SEVEN VISIBLE EYES: white sclera surrounding a clearly visible MEDIUM BROWN iris ring, SMALL dark pupil in the center, tiny WHITE SPECULAR HIGHLIGHT on the brown iris at upper left. Make each iris/pupil/highlight legible. The iris is a medium brown donut around a small black pupil. Do not fill most of iris with pupil.
2. NATURAL WALK, especially final figure: The current last pose wrongly repeats figure 3. On FIGURE 6 ONLY, swap which leg is in front: light/near leg goes BACK toward LEFT, its heel lifted and toes on ground; shaded/far leg goes FORWARD toward RIGHT with its heel contacting ground. Near/light ARM swings gently FORWARD toward RIGHT, with hand low around hip height; far/shaded arm swings BACK toward LEFT. The final pose should have the NEAR wrist to the RIGHT of the hip and the NEAR ankle to the LEFT of the hip. Keep small relaxed steps and low feet, not a march.
Figure 3 remains near leg forward/right and near arm back/left.
Figure 4 DOWN phase: near support leg forward/right, gently flexed to lower body slightly, far leg beginning to leave ground behind; arms passing naturally low.
Figure 5 PASSING phase: nearly straight support leg, swing foot just beside support ankle just above ground, knee slightly bent. Head subtly higher.
Keep figures 1 and 2 standing. All figures same head size, same stature allowing tiny walk bob, all on one common baseline. No long strides, no high knees, no running, no raised fists, no added props.
```

## Five independent layer edits

Each edit attached only `out/base.png` as its edit target. No layer was generated from scratch or from a previously dressed/haired variant. Each output was visually inspected at its native displayed size. No clear face/body repositioning or resizing was observed that warranted a retry; all five retained their first attempt.

### edit-hair-short.png

Kept attempt 1. Short, chunky brown locks on all six figures; eyes remain exposed. No obvious shift or resizing of faces, limbs or figure positions in native-size visual inspection. The new hair uses smoother internal curves than the base's coarser clusters.

Exact prompt:

```text
Edit only by adding short stylised hair with clear clumps, single neutral mid-brown (4 shades) to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. Edit target: the attached out/base.png. This is an additive sprite-layer proof of concept, not a redesign. Preserve exact 1744x902 canvas and all six figure locations. Preserve every exposed face, all eye whites/medium-brown iris rings/small dark pupils/highlights, expression, ears, skin shading, anatomy, gesture, silhouette where uncovered, and every foot location. Preserve crisp pixel clusters, selective dark outlines, four-shade upper-left lighting and solid #FF00FF background. Do not correct or reinterpret any pose. No text or extra objects. Only pixels occluded by the requested addition may change; all other pixels must remain identical. 
A short feminine pixie hairstyle with chunky sculpted locks on all six heads. Keep eyes and faces fully visible. Hair shape follows each head's original orientation; no hat, accessories or outfit changes.
```

### edit-hair-long.png

Kept attempt 1. Long brown hair extends past shoulders, with substantial back/shoulder occlusion appropriate to the addition. Exposed faces, lower bodies and pose locations appear stable. More flowing, finely shaded locks than the approved reference's large clusters.

Exact prompt:

```text
Edit only by adding long hair past the shoulders, single neutral mid-brown (4 shades) to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. Edit target: the attached out/base.png. This is an additive sprite-layer proof of concept, not a redesign. Preserve exact 1744x902 canvas and all six figure locations. Preserve every exposed face, all eye whites/medium-brown iris rings/small dark pupils/highlights, expression, ears, skin shading, anatomy, gesture, silhouette where uncovered, and every foot location. Preserve crisp pixel clusters, selective dark outlines, four-shade upper-left lighting and solid #FF00FF background. Do not correct or reinterpret any pose. No text or extra objects. Only pixels occluded by the requested addition may change; all other pixels must remain identical. 
Long, clearly clumped stylised hair extending past the shoulders on all six figures. Keep all visible facial features unchanged, eyes fully visible. No accessories or outfit changes.
```

### edit-hair-tied.png

Kept attempt 1. Swept-back brown hair and high buns on all six figures. Faces, eyes, bodies and baseline appear stable; scalp pixels are intentionally covered. No obvious pose change.

Exact prompt:

```text
Edit only by adding hair tied up in a bun, single neutral mid-brown (4 shades) to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. Edit target: the attached out/base.png. This is an additive sprite-layer proof of concept, not a redesign. Preserve exact 1744x902 canvas and all six figure locations. Preserve every exposed face, all eye whites/medium-brown iris rings/small dark pupils/highlights, expression, ears, skin shading, anatomy, gesture, silhouette where uncovered, and every foot location. Preserve crisp pixel clusters, selective dark outlines, four-shade upper-left lighting and solid #FF00FF background. Do not correct or reinterpret any pose. No text or extra objects. Only pixels occluded by the requested addition may change; all other pixels must remain identical. 
Clearly clumped stylised hair swept back into a high bun on all six heads. Same bun hairstyle at appropriate front three-quarter/profile angles. Keep eyes and faces fully visible. No accessories or outfit changes.
```

### edit-outfit-a.png

Kept attempt 1. Muted green long-sleeved belted tunics, trousers and boots on all six figures. Torso undergarments are fully covered; hems reach approximately mid-thigh, sleeves reach wrists and legs are fully clothed. Bald heads, eyes and hands appear in the base locations. Clothing and boots change silhouettes as intended. Garment shading is finer and less strictly clustered than the base.

Exact prompt:

```text
Edit only by adding a belted long-sleeved shirt-tunic with a mid-thigh hem, plus full-length trousers and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. Edit target: the attached out/base.png. This is an additive sprite-layer proof of concept, not a redesign. Preserve exact 1744x902 canvas and all six figure locations. Preserve every exposed face, all eye whites/medium-brown iris rings/small dark pupils/highlights, expression, ears, skin shading, anatomy, gesture, silhouette where uncovered, and every foot location. Preserve crisp pixel clusters, selective dark outlines, four-shade upper-left lighting and solid #FF00FF background. Do not correct or reinterpret any pose. No text or extra objects. Only pixels occluded by the requested addition may change; all other pixels must remain identical. 
All six bald figures wear the same muted moss-green cloth tunic and trousers, with a simple brown belt and brown boots. Tunic completely covers the grey vest: NO grey undergarment visible anywhere on torso. Sleeves reach wrists, tunic hem at mid-thigh, trousers fully cover legs to boots. One main muted cloth colour, four-tone shading. Keep faces, bald heads, hands and every pose unchanged; garment follows existing arms and legs exactly. No hair, weapons or other accessories.
```

### edit-outfit-b.png

Kept attempt 1. Long blue-grey coat tails, ivory shirt cuffs, ochre scarves, dark trousers and brown boots on all six. No visible bare torso/legs or grey vest/shorts. Heads, exposed hands and broad limb trajectories appear stable. Shirt is mostly concealed by coat/scarf, with cuffs visible. Coat tails add silhouette area; boots replace bare-foot contours. New garment shading is finer than the original pixel clusters.

Exact prompt:

```text
Edit only by adding a long coat with tails over a long-sleeved shirt and full-length trousers, with a scarf and boots to all six figures. Keep every body, face, pose, position, size, colour and the background exactly the same pixel for pixel.
Use case: identity-preserve. Edit target: the attached out/base.png. This is an additive sprite-layer proof of concept, not a redesign. Preserve exact 1744x902 canvas and all six figure locations. Preserve every exposed face, all eye whites/medium-brown iris rings/small dark pupils/highlights, expression, ears, skin shading, anatomy, gesture, silhouette where uncovered, and every foot location. Preserve crisp pixel clusters, selective dark outlines, four-shade upper-left lighting and solid #FF00FF background. Do not correct or reinterpret any pose. No text or extra objects. Only pixels occluded by the requested addition may change; all other pixels must remain identical. 
All six bald figures wear the same muted blue-teal long tailored coat with split tails over a fully covering long-sleeved ivory shirt, charcoal full-length trousers, a muted ochre scarf and brown boots. Absolutely no bare skin or grey undergarment visible on torso or legs; only original head/neck where not scarf-covered and original hands remain exposed. Coat tails follow each existing pose. Keep heads, faces, hands, leg angles and foot locations unchanged. No hair, weapons or extra accessories.
```

## Limits of this proof of concept

- Deliverables are full edited sheets, not extracted transparent layers, as requested.
- All six selected PNGs retain the 1744 × 902 canvas. This checks file dimensions only, not pixel equality or precise figure registration.
- Visual inspection suggests the edits preserve the base well outside the additions, but **pixel-for-pixel preservation is unverified**. No image diffs, palette counting, background keying, resizing, recolouring, compositing or manual pixel repairs were performed.
- The requested four-shade palettes and exact flat #FF00FF background were included in prompts; they were not mathematically validated. Some generated addition edges/shading look finer or smoother than strict, palette-locked pixel art.
- The unresolved base gait and subtle profile-eye highlights are inherited by all five layer edits. These outputs therefore complete the requested attempt-limited experiment and file set, but should not be treated as a fully approved walk animation or guaranteed production-ready layers.



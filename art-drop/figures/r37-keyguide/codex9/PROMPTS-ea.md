
## Attempt 1

Built-in image tool; edit target: `head-guide-key4.png`; style-only reference: `style-ref-r26.png`; third image, placement map: `feature-map-key4.png`. `transparent_background=false`.

```text
Use case: precise-object-edit. Make ONE ears-only sprite sheet, design ea "elf".
INPUT ROLES AND PRIORITY:
Image 1 head-guide-key4.png is the EDIT TARGET. Edit this exact image; preserve its canvas, positions and all pixels outside the new ear layer.
Image 2 style-ref-r26.png is STYLE ONLY: chunky HD-2D/Octopath-like pixel clusters, restrained four-tone modelling and dark outlines. Do not copy its characters, hair, faces, clothes or composition.
Image 3 feature-map-key4.png is a PLACEMENT MAP ONLY. Its coloured blocks show exactly where future brows, eyes and mouth go. The ear layer must fit around those exact places. DO NOT COPY ITS COLOURS OR FEATURES. Image 1 remains the edit target.

OUTPUT: same 1536x1024 canvas, opaque flat #ff00ff background. Three existing dummy heads in unchanged order and location: FRONT, SIDE FACING RIGHT, BACK. Draw ONLY the ea ears onto these dummies; no text, labels, extra designs, face, hair, beard, body, clothes, props or ground. Nothing at or below y=960.

EA DESIGN: long slender pointed elf ears sweeping UP AND BACK, about THREE TIMES the dummy ear length. Tips well above the eye squares' top y=552 and outside the skull outline. Replace each dummy ear at its existing attachment; grow the ear outward from that root. Draw the WHOLE ear, including parts that would later be hidden by hair. These are skin ears, not horns, leaves, hair or jewellery. Use all four skin tones #ecc69f #dfab7d #a16353 #673333 and outline #24161f ONLY for the new ear layer. These four tones shade the same ears, not four extra heads or four rows. One-art-pixel (10 image pixels) outline around the ears and at their overlap on the dummy. Four flat clustered tones, minimal readable inner-ear fold, no gradients or extra colours.

EXACT GEOMETRY (zero-based image coordinates, inclusive ranges):
The guide grid is 10x10 image pixels with block boundaries x=8+10n, y=2+10n. Follow this grid rigidly, no sub-block pixels, blur, anti-aliasing or soft edges.
Front ear roots are at the existing side protrusions around x=188-217 and x=358-387, y=542-591. Replace those ear shapes and attach continuously to the head; long tips sweep upward/outward, approximately toward x=128-137 and x=438-447, y=472-481. Mirror the front ear silhouettes about the head centre x=288 (boundary axis between columns 287 and 288). Keep the face interior clear.
Side view faces RIGHT, so BACKWARD is LEFT. Place the visible ear root on the lateral skull around x=708-737,y=552-591 and sweep the pointed tip upward and backward toward x=638-647,y=472-481, outside the rear skull contour. The root and full attachment lie ON and overlap the skull: no magenta slit, detached floating ear, or gap between ear and head.
Back ear roots are at existing side protrusions around x=1148-1177 and x=1318-1347,y=542-591; matching long upward/outward tips around x=1088-1097 and x=1398-1407,y=472-481. Same ear anatomy seen from behind, with simpler rear modelling, not front-facing ear interiors.

LOCKED LANDMARKS: All of these rectangles must remain EXACTLY original flat dark olive #967800, completely visible and unmodified:
Front brow bars x=248-277 and x=298-327,y=532-541.
Side brow bar x=798-827,y=532-541.
Front eye squares x=248-277 and x=298-327,y=552-581.
Side eye square x=798-827,y=552-581.
Front mouth bar x=268-307,y=602-611.
Side mouth bar x=828-847,y=602-611.
Keep the central forehead/feature area clear: add nothing at or below y=521 between x=238-337 on the front head, or in the side facial region right of x=788. Ear attachments may extend lower only at the sides, outside the eye columns. No face features over the olive marks.

CRITICAL PIXEL PRESERVATION: Do NOT re-render, repaint, recolour, resize, move, outline or shade the dummy. Every original pixel that the ear layer does not physically cover must remain pixel-for-pixel identical to Image 1, including all yellow head blocks, existing highlight/shadow blocks, olive neck blocks, skull contours, and dark olive landmark marks. The source already contains flat yellow and olive colour blocks: preserve their exact original RGB values and locations, do not flatten them into a new colour or add highlights. Only the new ears can replace underlying source pixels. The rest of the canvas is locked. No new yellow or olive. No skin anywhere except the ears. Preserve the source background exactly. This is a local layer edit, not a redrawing of the sheet.

```

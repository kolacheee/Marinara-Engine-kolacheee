# 3D Overworld prototype

Standalone three.js prototype of the Overworld in HD-2D style, built from real worldgen output.

Run: `ln -s ../../packages/client/node_modules/three three` (once), then `python3 -m http.server 8790` here and open
`http://localhost:8790/index.html?world=fantasy-21`.

URL params: `world` (file in worlds/), `x`,`y` (world cell to look at), `d` (camera distance), `pitch`, `season` (0-3),
`night=1`, `ice=1`, `hq=0`. Drag / wheel / WASD to move.

- `tools/dump.ts <kit> <seed> <out>`: dump a generated world (looks, places, roads, rivers) via tsx.
- `tools/tex_ow.py assets`: ground texture atlas (73 layers); `tools/tex_models2.py assets`: eastern/scrap model textures.
- `tools/shot.cjs "<query>" out.png`: screenshot (swiftshader); `tools/eval.cjs "<query>" "<expr>"`: inspect `__W`.

Code: `js/worldmap.js` (heights, coasts, rivers, roads, footprints), `terrain.js` (ground shader), `water.js`, `trees.js`,
`props.js` (fields, bridges, ruins, landmarks...), `settlements.js` (street plans, houses), `decor.js` (castles,
churches, walls, ports, mills), `styles.js` (eastern and scrap settlement styles), `kit.js` (piece builders).

# Overworld model remakes (Opus 5.6 comparison)

Eight Overworld models rebuilt to compare with the current ones. Nothing here is used by the game.

| Remake | File | Replaces |
| --- | --- | --- |
| `castle`, `church`, `windmill` | `remake/medieval.js` | same names in `decor.js` |
| `abbey` | `remake/medieval.js` | `abbey` in `sites.js` |
| `pagoda` | `remake/others.js` | `pagoda` in `styles.js` |
| `bunker` | `remake/others.js` | `bunker` in `sites.js` |
| `arcology` | `remake/others.js` | `arcology` in `cyber.js` |
| `wheel` | `remake/others.js` | `wheel` in `space.js` |

Each function takes the same arguments as the one it replaces and fills the same `Kit`, with the game's own textures.
`remake/kit6.js` holds the extra piece builders. They are 4.5 to 25 times heavier in triangles than the current models
(the pagoda is the heaviest at 15,708), and frame rates have not been measured. Only the castle and churches have been
checked inside a map.

# The drawn people

How the townsfolk, the default party and the human foes are made. Every piece (body, clothes, head, hair, hat, ears,
wings, weapon) is posed as simple 3D solids on one skeleton, drawn over by NovelAI, then read back into colour families,
so the game can dye skin, hair and cloth per person.

1. `w3/wardrobe.py`, `heads3d.py`, `extra3d.py`, `gear3d.py`: the solids. `bases.py`, `hbase.py` render them.
2. `w3/run.py`, `hrun.py`, `xrun.py`: the drawings, read back into families (`maps/`, `hmaps/`).
3. `w3/looks3.py`: who lives in each setting (`looks/*.json`). A new person is one line here.
4. `w3/bake3.py <out> <looks.json> [ids]`: puts a look together. `w3/show.py` shows it in the game's own colours.
5. `pack.py`: writes the light into each drawing (`w3/light.py`: which side of a piece faces the sun, + 76 or + 152 on the palette number) and writes `packages/client/public/hd2d/assets/people`. `w3/heroes.py`: the party and foe sheets.

The colours of each setting and people are in `packages/client/src/lib/hd2d/people.js` (CLOTH, RACE).
The drawn layers (32 MB, in the project files under `overworld3d/people-src`) are not in the repository. The scripts expect them next to the code, under `/home/user/ow/spr`.

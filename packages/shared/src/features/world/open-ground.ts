// ──────────────────────────────────────────────
// Open ground inside a town: an orchard, a village green, a churchyard or a yard its maker added has no house to go
// into. Until its maker draws a map for it, the party walks on one laid out from its words (Sonnet builder playtest,
// 2027-01-01: an orchard and a village green were furnished with a sofa and a kitchen).
// ──────────────────────────────────────────────
import { worldStream } from "./compile.js";
import type { GameWorld } from "./game-world.js";
import { worldOpenAir } from "./interior.js";
import type { WorldPlaceMap } from "./place-maps.js";
import type { WorldPlaceLook } from "./place-looks.js";

type Layout = "rows" | "trees" | "stones" | "paved";

// The first whose words the place's name or description says. What no row says (a bridge, a pier, a flight of stairs) has
// no ground to lay out here.
const GROUNDS: ReadonlyArray<[RegExp, WorldPlaceLook, Layout]> = [
  [/\b(?:orchards?|vineyards?)\b/iu, "orchard", "rows"],
  [/\b(?:cemeter(?:y|ies)|graveyards?|churchyards?)\b/iu, "graveyard", "stones"],
  [/\b(?:groves?)\b/iu, "wood", "trees"],
  [
    /\b(?:greens?|commons?|lawns?|gardens?|parks?|meadows?|pastures?|paddocks?|fields?|fairgrounds?|playgrounds?|clearings?|campsites?|camps?|river ?banks?)\b/iu,
    "park",
    "trees",
  ],
  [
    /\b(?:\w*yards?|lots?|car ?parks?|squares?|plazas?|market ?places?|cloisters?|promenades?|crossroads|piers?|docks?|dockside|wharf|wharves|quays?|quaysides?|jett(?:y|ies)|moorings?|landings?|wells?|fountains?)\b/iu,
    "park",
    "paved",
  ],
];

// What the description says stands there, by the words the 3D view draws a prop from (the client's prop-words.js).
const STANDS: ReadonlyArray<[RegExp, string]> = [
  [/\bwells?\b/iu, "a well"],
  [/\bstatues?\b/iu, "a statue"],
  [/\b(?:standing stones?|milestones?|monoliths?|obelisks?|memorial stones?)\b/iu, "a standing stone"],
  [/\bscarecrows?\b/iu, "a scarecrow"],
  [/\bpumpkins?\b/iu, "a pumpkin"],
  [/\b(?:carts?|wagons?)\b/iu, "a cart"],
  [/\bhay\b/iu, "hay bales"],
  [/\b(?:barrels?|casks?)\b/iu, "a barrel"],
  [/\b(?:crates?|boxes)\b/iu, "crates"],
  [/\bbaskets?\b/iu, "a basket"],
  [/\b(?:tables?|stalls?|trestles?)\b/iu, "a table"],
  [/\b(?:lanterns?|lamps?|lamp ?posts?)\b/iu, "a lantern"],
  [/\b(?:camp ?fires?|bonfires?|fire ?pits?)\b/iu, "a campfire"],
  [/\b(?:scrap|junk|heaps?|piles?|rubble)\b/iu, "a heap of junk"],
  [/\b(?:boulders?|rocks?)\b/iu, "a boulder"],
];
const CORNERS = [
  [4, 9],
  [13, 9],
  [6, 4],
  [11, 4],
  [3, 6],
  [14, 6],
] as const;

const laid = new WeakMap<GameWorld["world"], Map<string, WorldPlaceMap | null>>();

/** The ground of an open-air place inside a settlement, or null for a building, a site of its own out in the land, and a
 *  place the world drew by itself. */
export function worldOpenGround(game: GameWorld, placeId: string): WorldPlaceMap | null {
  let known = laid.get(game.world);
  if (!known) laid.set(game.world, (known = new Map()));
  let map = known.get(placeId);
  if (map === undefined) known.set(placeId, (map = layOut(game, placeId)));
  return map;
}

function layOut(game: GameWorld, placeId: string): WorldPlaceMap | null {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place || place.rank !== undefined || !place.byHand || place.drawn || place.dungeon) return null;
  let town = game.world.places.find((each) => each.id === place.parentId);
  while (town && town.rank === undefined) town = game.world.places.find((each) => each.id === town!.parentId);
  if (!town || town.hold || town.at.x !== place.at.x || town.at.y !== place.at.y) return null;
  const open = worldOpenAir(place.name, place.note);
  const ground = open ? GROUNDS.find(([words]) => words.test(open)) : undefined;
  if (!ground) return null;
  const [, look, layout] = ground;
  const random = worldStream(game.seed, "open-ground", placeId);
  const [width, height] = [18, 14];
  const entry = { x: Math.floor(width / 2), y: height - 2 };
  const cells = Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => (x === 0 || y === 0 || x === width - 1 || y === height - 1 ? "#" : ".")),
  );
  const free = (x: number, y: number) => Math.abs(x - entry.x) > 1 || y < entry.y - 2;
  const stand = (x: number, y: number) => {
    if (free(x, y)) cells[y]![x] = "#";
  };
  const names = [layout === "stones" ? "a headstone" : "a bench"];
  const props: NonNullable<WorldPlaceMap["props"]> = [];
  const put = (slot: number, x: number, y: number) => {
    if (cells[y]![x] === "." && free(x, y))
      props.push({ tile: `dn_prop${slot}` as (typeof props)[number]["tile"], x, y });
  };
  // Rows with a way between them, now and then a gap.
  if (layout === "rows") {
    for (let y = 2; y < height - 3; y += 3) for (let x = 2; x < width - 2; x += 3) if (random() > 0.1) stand(x, y);
    put(0, 7, 4);
  } else if (layout === "stones") {
    for (let y = 2; y < height - 3; y += 2) for (let x = 2; x < width - 2; x += 2) if (random() > 0.2) put(0, x, y);
  } else if (layout === "trees") {
    // A tree in the middle with a bench either side, and a few more round the edge.
    stand(entry.x, 6);
    for (const [x, y] of [
      [2, 2],
      [6, 2],
      [12, 2],
      [15, 3],
      [2, 7],
      [15, 8],
      [3, 11],
      [14, 11],
    ] as const)
      if (random() > 0.25) stand(x, y);
    put(0, entry.x - 2, 6);
    put(0, entry.x + 2, 6);
  } else {
    put(0, 3, 3);
    put(0, 14, 3);
    if (random() > 0.5) stand(3, 10);
    if (random() > 0.5) stand(14, 10);
  }
  const said = STANDS.filter(([words]) => words.test(`${place.name} ${place.note ?? ""}`)).slice(0, CORNERS.length);
  for (const [index, [, name]] of said.entries()) {
    names.push(name);
    const [x, y] = CORNERS[index]!;
    put(index + 1, x, y);
  }
  return {
    id: "m999",
    place: placeId,
    look,
    words: {
      floor: layout === "paved" ? "paving stones" : "grass",
      wall: layout === "paved" ? "a low hedge" : look === "graveyard" ? "a low stone wall" : "trees and hedges",
      props: names,
    },
    width,
    height,
    ground: cells.map((row) => row.join("")).join(""),
    entry,
    props,
  };
}

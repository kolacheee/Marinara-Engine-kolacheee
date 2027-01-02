// A world's edit layer: the hand edits kept with a world, applied after its seeded
// compile so every reader of the world (the Game Master's prompt, the World tab, the overworld, towns,
// the atlas) sees the edited world. A world stays its seed, kit and brief plus this small layer: the
// ground painted cell by cell, compiled places renamed or moved, places added, drawn people renamed,
// people added, tactical boards painted for places, towns laid out by hand, and places taken away.
//
// A layer is checked strictly when it is saved (an unknown place, a cell off the map, a name another
// place has is refused with the reason), and again when its world is read: one that does not fit (written
// around the editor's route) is not applied at all, so a stored layer never makes a world unreadable or
// breaks what the check keeps (one name per place).
import { WORLD_ANIMAL_FIGURES, WORLD_BEAST_FIGURES, WORLD_PEOPLE_FIGURES, worldBeastFigure } from "./animal-figures.js";
import { worldMapFoesSchema } from "./dungeon-foe-schema.js";
import { worldMapHasThings, worldMapThingShapes } from "./made-dungeon.js";
import { z } from "zod";
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { promptSafeText } from "../../schemas/prompt-safe-text.js";
import {
  WORLD_PROSPERITIES,
  compileLinks,
  worldTerrainEntries,
  type CompiledWorld,
  type WorldPlace,
} from "./compile.js";
import { WORLD_BATTLEFIELDS_MAX, worldBattlefieldIssues, worldBattlefieldMapSchema } from "./battlefield-maps.js";
import { WORLD_FURNITURE, WORLD_INTERIOR_USES } from "./furniture.js";
import { WORLD_PLACE_LOOKS } from "./place-looks.js";

/** The most places a layer adds, people it renames or adds, and compiled places it changes. */
export const WORLD_EDITS_MAX_ADDED = 200;
export const WORLD_EDITS_MAX_PEOPLE = 500;
/** The most pieces of furniture a building's rooms hold by hand. */
export const WORLD_INTERIOR_EDIT_PIECES = 256;
/** Towns laid out freely (`editsVersion` 3): what a cell of a town's painted ground may be
 *  ("." as laid out, s street, q square, o open ground kept clear, t a tree, w a well, f a field, p a path,
 *  ~ water, b a bridge, h a hedge or fence), which of them a walk crosses, the sides a placed building's door
 *  opens on, and a town's decorations (a pack's eight props, drawn only: never in the way). */
export const WORLD_TOWN_GROUND = ".sqotwfp~bh";
export const WORLD_TOWN_WALKABLE = ".sqofpb";
export const WORLD_TOWN_DOOR_SIDES = Object.freeze(["s", "w", "e"] as const);
export const WORLD_TOWN_PROPS = Object.freeze([
  "town_prop0",
  "town_prop1",
  "town_prop2",
  "town_prop3",
  "town_prop4",
  "town_prop5",
  "town_prop6",
  "town_prop7",
] as const);
export const WORLD_TOWN_DECO_MAX = 256;
/** What a 3D town can be made as by hand (town-hd2d.ts's spec): what it grew up round, and a castle-age city's trade.
 *  Then the most pieces put down in one. */
export const WORLD_TOWN_BASES = Object.freeze(["market", "road", "bridge", "port", "fishing", "mining"] as const);
export const WORLD_TOWN_TRADES = Object.freeze(["", "cloth", "tanning"] as const);
/** What an old town's houses are built of, where its maker says: thatch over timber frames, stone under slate, brick
 *  under tile. */
export const WORLD_TOWN_HOUSES = Object.freeze(["thatch", "stone", "brick"] as const);
export const WORLD_TOWN_PIECES_MAX = 256;
/** Maps made by hand for places (`editsVersion` 3): a cell is "#" wall, "." floor or "~"
 *  liquid (a cave's water, a crypt's ooze, a station's coolant: the map's pack says), at most WORLD_MAP_MAX
 *  cells across and down; props are a dungeon pack's eight (`dn_prop5` the way out), drawn only. */
export const WORLD_MAP_MAX = Object.freeze({ width: 64, height: 48 });
export const WORLD_MAPS_MAX = 16;
export const WORLD_MAP_PROPS = Object.freeze([
  "dn_prop0",
  "dn_prop1",
  "dn_prop2",
  "dn_prop3",
  "dn_prop4",
  "dn_prop5",
  "dn_prop6",
  "dn_prop7",
  // Objects of the maker's own, by the names in `words.props` from the ninth on (Capability API 1.981).
  "dn_prop8",
  "dn_prop9",
  "dn_prop10",
  "dn_prop11",
  "dn_prop12",
  "dn_prop13",
  "dn_prop14",
  "dn_prop15",
  "dn_prop16",
  "dn_prop17",
  "dn_prop18",
  "dn_prop19",
] as const);
export const WORLD_MAP_PROPS_MAX = 256;
/** A site's lock on the overworld, as its creator sets it (a cave, mine or ruin outside any town; Engine's
 *  overworld sites): hidden (off the map until the Game Master reveals it), sealed (shown, closed until
 *  revealed) or open (never locked, even when the story names it). */
export const WORLD_SITE_LOCKS = Object.freeze(["hidden", "sealed", "open"] as const);
/** Spots on a hand-made map where people stand, by the hour. */
export const WORLD_MAP_SPOTS_MAX = 32;
export const WORLD_MAP_SPOT_PEOPLE_MAX = 8;
/** The largest ground a world has (the world scale's 96 by 64 cells). */
const MAX_CELLS = 96 * 64;

const ref = z.string().max(40);
const placeId = z.string().min(1).max(16);
/** A hand map's own words for the Game Master (Capability API 1.357). */
export const worldMapWordsSchema = z
  .object({
    floor: promptSafeText(80).optional(),
    wall: promptSafeText(80).optional(),
    liquid: promptSafeText(80).optional(),
    props: z.array(promptSafeText(60).nullable()).max(WORLD_MAP_PROPS.length).optional(),
  })
  .strict();
export type WorldMapWords = z.infer<typeof worldMapWordsSchema>;
const placeName = promptSafeText(60).refine((value) => value.trim().length > 0, "A name cannot be blank");
const personName = promptSafeText(40).refine((value) => value.trim().length > 0, "A name cannot be blank");
const cell = z.object({ x: z.number().int().min(0).max(255), y: z.number().int().min(0).max(255) }).strict();

const foeWords = (max: number) =>
  promptSafeText(max).refine((value) => !value.includes('"'), "Text cannot contain double quotes");

/** What a maker's shop asks for a thing, against the price of an everyday good: money differs from ruleset to ruleset. */
export const WORLD_GOOD_COSTS = Object.freeze({ cheap: 0.25, ordinary: 1, costly: 8, precious: 40 } as const);
export const WORLD_PLACE_SELLS_MAX = 16;
/** What a place inside a settlement sells, in the maker's words (Capability API 1.955). Without a cost, the ruleset's own
 *  price for the thing holds, or an ordinary one. */
export const placeSells = z
  .array(z.object({ name: placeName, cost: z.enum(["cheap", "ordinary", "costly", "precious"]).optional() }).strict())
  .min(1)
  .max(WORLD_PLACE_SELLS_MAX)
  .optional();
export type WorldPlaceGood = NonNullable<z.infer<typeof placeSells>>[number];
/** Who holds a mine, a ruin or a camp, in the maker's words, and who leads them (Capability API 1.955): the Engine puts
 *  them in the rooms it draws there. A live test's "bandits in the old mine" got no enemies at all (2026-12-31). */
export const placeFoes = z
  .object({ who: foeWords(80), boss: foeWords(60).optional() })
  .strict()
  .optional();
export type WorldPlaceFoes = NonNullable<z.infer<typeof placeFoes>>;

/** The 3D figures a maker can choose for somebody. */
export const WORLD_FIGURES = ["human", ...WORLD_PEOPLE_FIGURES, ...WORLD_ANIMAL_FIGURES, ...WORLD_BEAST_FIGURES] as [
  string,
  ...string[],
];

export const worldEditsSchema = z
  .object({
    /** 3 when the layer lays towns out freely, holds maps of places or sites'
     *  locks, 2 when it
     *  holds rooms drawn by hand, so an older Engine refuses it; 1 otherwise. */
    editsVersion: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    /** The ground as painted: one character per cell, "." where it is as compiled, else the base-36
     *  index of a kit terrain class. */
    ground: z
      .string()
      .max(MAX_CELLS)
      .regex(/^[.0-9a-z]*$/, "The painted ground must use one of . 0-9 a-z for each cell")
      .optional(),
    /** Compiled places renamed, moved, described or given goods to sell (the last two: Capability API 1.955). */
    places: z
      .array(
        z
          .object({
            id: placeId,
            name: placeName.optional(),
            at: cell.optional(),
            note: promptSafeText(240).optional(),
            sells: placeSells,
            foes: placeFoes,
            /** Nobody lives in this settlement any more, or somebody does again (Capability API 1.959). */
            abandoned: z.boolean().optional(),
          })
          .strict(),
      )
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
    /** Compiled settlements and places in them taken off the map, with what is inside them. */
    removed: z.array(placeId).max(WORLD_EDITS_MAX_PEOPLE).optional(),
    /** The settlement a game starts at, in place of the one the compile picked. */
    start: placeId.optional(),
    /** When a new game begins: the day of the year (0 the first day of spring, 90 of summer, 180 of autumn, 270 of winter)
     *  and the hour, each left to the story's own words where it is not said (Capability API 1.956). */
    begins: z
      .object({ day: z.number().int().min(0).max(359).optional(), hour: z.number().int().min(0).max(23).optional() })
      .strict()
      .optional(),
    /** A cozy world: no foes on the road or underground, no weapons shown, no war, and the Game Master starts no fight
     *  (Capability API 1.951). Foes a maker drew on a map by hand stay. */
    cozy: z.literal(true).optional(),
    /** Only what the maker named or made: the settlements, places and residents the Engine would add are left out
     *  (Capability API 1.955). */
    onlyMade: z.literal(true).optional(),
    /** Places added by hand: `e<n>` ids, in the order they were added (a place's parent before it). */
    added: z
      .array(
        z
          .object({
            id: z.string().regex(/^e\d{1,4}$/, "An added place's id must be e followed by a number"),
            name: placeName,
            layer: ref,
            parentId: placeId.optional(),
            at: cell,
            size: ref.optional(),
            tags: z.array(ref).max(4).optional(),
            note: promptSafeText(240).optional(),
            sells: placeSells,
            foes: placeFoes,
            abandoned: z.boolean().optional(),
            culture: ref.optional(),
            prosperity: z.enum(WORLD_PROSPERITIES).optional(),
            /** A place kept when the world was grown again (reroll.ts): the seed and id it was first drawn from. */
            drawn: z
              .object({ seed: z.number().int().min(0).max(0xffffffff), id: placeId })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .max(WORLD_EDITS_MAX_ADDED)
      .optional(),
    /** Drawn people renamed, by id (`<placeId>-<n>`). */
    people: z
      .array(z.object({ id: z.string().min(1).max(24), name: personName }).strict())
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
    /** People added by hand to a place: `<placeId>-e<n>` ids. */
    addedPeople: z
      .array(
        z
          .object({
            id: z
              .string()
              .regex(
                /^[a-z0-9]{1,16}-e\d{1,4}$/,
                "An added person's id must be the place's id followed by -e and a number",
              ),
            placeId,
            /** The place inside their settlement where they are found: the inn they keep (Capability API 1.951). */
            at: placeId.optional(),
            name: personName,
            role: promptSafeText(40).optional(),
            /** The group they lead, by its name in the brief (Capability API 1.884). */
            leads: z.string().min(1).max(80).optional(),
            /** Who they are in the maker's words, in place of what would be drawn for them: a woman or a man, how many
             *  years old, how they look ("gaunt, with a grey plait"), and how they carry themselves and speak. */
            sex: z.enum(["woman", "man"]).optional(),
            /** What they are when not human, in the maker's words: "fox", "ancient oak spirit" (Capability API 1.890). */
            species: promptSafeText(40).optional(),
            years: z.number().int().min(1).max(2000).optional(),
            look: promptSafeText(400).optional(),
            manner: promptSafeText(400).optional(),
            /** What they are after, and what they hide and when they would admit it. Told to the Game Master, never to
             *  the player (Capability API 1.951). */
            wants: promptSafeText(400).optional(),
            secret: promptSafeText(400).optional(),
            /** No human figure is drawn for them: a dragon, or a voice in a machine. */
            noFigure: z.literal(true).optional(),
            /** Which 3D figure stands for them, in place of what their species and looks say: "human", a people
             *  (`WORLD_PEOPLE_FIGURES`) or an animal in clothes (`WORLD_ANIMAL_FIGURES`; Capability API 1.955)
             *  or one that is only an animal (`WORLD_BEAST_FIGURES`; 1.961). */
            figure: z.enum(WORLD_FIGURES).optional(),
          })
          .strict(),
      )
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
    /** Who the player's character is in this world, for a game without a persona (Capability API 1.955). With a persona,
     *  only their part in the story is told. */
    player: z
      .object({
        /** What the story calls them. */
        name: personName.optional(),
        /** Their part in the story: "the messenger of Mulberry Hollow, on their first delivery". */
        role: promptSafeText(400).optional(),
        sex: z.enum(["woman", "man"]).optional(),
        species: promptSafeText(40).optional(),
        years: z.number().int().min(1).max(2000).optional(),
        look: promptSafeText(400).optional(),
        figure: z.enum(WORLD_FIGURES).optional(),
      })
      .strict()
      .optional(),
    /** Tactical boards painted for places: `b<n>` ids. */
    battlefields: z.array(worldBattlefieldMapSchema).max(WORLD_BATTLEFIELDS_MAX).optional(),
    /** Towns laid out by hand: buildings moved between the town's lots (a lot by its
     *  top-left corner and its width, as two lots can share a corner), in turn, and its ground painted: "." as laid out, else s street, q square, o open ground, t a
     *  tree, w a well. Checked against the town when saved (`worldTownEditIssues`). */
    towns: z
      .array(
        z
          .object({
            settlement: placeId,
            moves: z
              .array(
                z
                  .object({
                    building: z.string().min(1).max(16),
                    x: z.number().int().min(0).max(255),
                    y: z.number().int().min(0).max(255),
                    w: z.number().int().min(1).max(16),
                  })
                  .strict(),
              )
              .max(WORLD_EDITS_MAX_PEOPLE)
              .optional(),
            /** Buildings placed anywhere free, after the moves (a placed building's move is dropped):
             *  its top-left cell, its size its own, and the side its door opens on (south by default). */
            place: z
              .array(
                z
                  .object({
                    building: z.string().min(1).max(16),
                    x: z.number().int().min(0).max(255),
                    y: z.number().int().min(0).max(255),
                    door: z.enum(WORLD_TOWN_DOOR_SIDES).optional(),
                  })
                  .strict(),
              )
              .max(WORLD_EDITS_MAX_PEOPLE)
              .optional(),
            ground: z
              .string()
              // The biggest town, a city's 52 by 36 cells.
              .max(52 * 36)
              .regex(/^[.sqotwfp~bh]*$/, "A town's painted ground must use one of . s q o t w f p ~ b h for each cell")
              .optional(),
            /** Decorations: a pack's props anywhere clear, drawn only. */
            deco: z
              .array(
                z
                  .object({
                    tile: z.enum(WORLD_TOWN_PROPS),
                    x: z.number().int().min(0).max(255),
                    y: z.number().int().min(0).max(255),
                  })
                  .strict(),
              )
              .max(WORLD_TOWN_DECO_MAX)
              .optional(),
            /** How the 3D town is built; what is left out stays as the world says. `draw`: another laying-out of the same
             *  town. */
            plan: z
              .object({
                draw: z.number().int().min(1).max(99991).optional(),
                size: z.enum(["village", "town", "city"]).optional(),
                basis: z.enum(WORLD_TOWN_BASES).optional(),
                ground: z.enum(["hill", "flat"]).optional(),
                planted: z.boolean().optional(),
                walled: z.boolean().optional(),
                trade: z.enum(WORLD_TOWN_TRADES).optional(),
                cathedral: z.boolean().optional(),
                university: z.boolean().optional(),
                /** What its houses are built of, in a town of the old settings. */
                houses: z.enum(WORLD_TOWN_HOUSES).optional(),
                /** A fair stands on its square all year: flags, straw men, turnip lanterns. */
                fair: z.boolean().optional(),
                /** It stands on posts over water, its streets walks of boards (villages and towns, no city). */
                stilts: z.boolean().optional(),
              })
              .strict()
              .optional(),
            /** Where buildings stand in the 3D town: at a door of it ("b12" a planned building, "p40" a house), or beside
             *  what the words say (another building's name, the church, the market). */
            stands: z
              .array(
                z
                  .object({
                    building: z.string().min(1).max(16),
                    door: z
                      .string()
                      .regex(/^[bp]\d{1,6}$/)
                      .optional(),
                    near: promptSafeText(60).optional(),
                  })
                  .strict(),
              )
              .max(WORLD_EDITS_MAX_PEOPLE)
              .optional(),
            /** Pieces put down in the 3D town: a prop's name (a built-in's, or an asset pack's own), where in town-wide
             *  cells, and which way it is turned, in degrees. */
            pieces: z
              .array(
                z
                  .object({
                    piece: z.string().regex(/^[a-z0-9][a-z0-9_-]{0,47}$/),
                    x: z.number().min(0).max(2000),
                    y: z.number().min(0).max(2000),
                    turn: z.number().int().min(0).max(359).optional(),
                  })
                  .strict(),
              )
              .max(WORLD_TOWN_PIECES_MAX)
              .optional(),
          })
          .strict(),
      )
      .max(WORLD_EDITS_MAX_ADDED)
      .optional(),
    /** Buildings' rooms furnished by hand: a building's furniture in place of the pieces
     *  its rooms were laid out with, for rooms of the size they were laid out at (the walls never move).
     *  Checked against the rooms when saved (`worldInteriorEditIssues`). */
    interiors: z
      .array(
        z
          .object({
            settlement: placeId,
            building: z.string().min(1).max(16),
            width: z.number().int().min(3).max(64),
            height: z.number().int().min(3).max(64),
            /** What the rooms were furnished as when furnished (a home, a tavern ...). */
            use: z.enum(WORLD_INTERIOR_USES).optional(),
            /** Rooms drawn by hand (`editsVersion` 2): the walls, floor and doorways, one character per
             *  cell ("#" wall, "." floor, "d" a doorway between rooms, "D" the way out), in place of the
             *  laid-out rooms, at their own size (at most WORLD_HAND_ROOM_MAX each way). */
            ground: z
              .string()
              .max(64 * 64)
              .regex(/^[#.dD]*$/, "Hand-drawn rooms must use one of # . d D for each cell")
              .optional(),
            furniture: z
              .array(
                z
                  .object({
                    x: z.number().int().min(0).max(63),
                    y: z.number().int().min(0).max(63),
                    kind: z.enum(WORLD_FURNITURE),
                  })
                  .strict(),
              )
              .max(WORLD_INTERIOR_EDIT_PIECES),
          })
          .strict(),
      )
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
    /** Maps made by hand for places: when a place has one, entering it opens this map
     *  instead of a generated one. Checked when saved (`worldMapEditIssues`). */
    maps: z
      .array(
        z
          .object({
            id: z.string().regex(/^m\d{1,3}$/, "A map's id must be m followed by a number"),
            place: placeId,
            /** The image pack the map is drawn from (a cave, crypt or station set), by its id; the game's own
             *  pack when none is named. */
            pack: z
              .string()
              .max(80)
              .regex(/^[a-z0-9][a-z0-9_/-]*$/, "A pack's id must use only lowercase letters, digits, _ - and /")
              .optional(),
            /** Its own words for the Game Master (Capability API 1.357): what its floor, walls and liquid
             *  are, and each prop slot 0..7 (null for a slot left unsaid), so a map drawn from a pack of
             *  its own (a corn maze, a flooded orchard) reads as what it is. */
            words: worldMapWordsSchema.optional(),
            /** How it looks in 3D when it is no cave, crypt or station (place-looks.ts); left out, its words say. */
            look: z.enum(WORLD_PLACE_LOOKS).optional(),
            width: z.number().int().min(4).max(WORLD_MAP_MAX.width),
            height: z.number().int().min(4).max(WORLD_MAP_MAX.height),
            /** One character per cell, row by row: "#" wall, "." floor, "~" liquid. */
            ground: z
              .string()
              .max(WORLD_MAP_MAX.width * WORLD_MAP_MAX.height)
              .regex(/^[#.~]*$/, "A map's ground must use one of # . ~ for each cell"),
            /** Where the party steps in. */
            entry: cell,
            props: z
              .array(
                z
                  .object({
                    tile: z.enum(WORLD_MAP_PROPS),
                    x: z.number().int().min(0).max(255),
                    y: z.number().int().min(0).max(255),
                  })
                  .strict(),
              )
              .max(WORLD_MAP_PROPS_MAX)
              .optional(),
            /** Where people stand: a named spot, who stands there, and the hours (from, up to but not
             *  including to; all day when left out). */
            spots: z
              .array(
                z
                  .object({
                    id: z.string().regex(/^s\d{1,2}$/, "A spot's id must be s followed by a number"),
                    x: z.number().int().min(0).max(255),
                    y: z.number().int().min(0).max(255),
                    name: personName,
                    people: z
                      .array(z.string().regex(/^[a-z0-9]{1,16}-e?\d{1,4}$/, "A person's id"))
                      .max(WORLD_MAP_SPOT_PEOPLE_MAX)
                      .optional(),
                    from: z.number().int().min(0).max(23).optional(),
                    to: z.number().int().min(1).max(24).optional(),
                  })
                  .strict(),
              )
              .max(WORLD_MAP_SPOTS_MAX)
              .optional(),
            /** Its locked doors, hidden traps and chests (Capability API 1.889, made-dungeon.ts). */
            ...worldMapThingShapes,
            /** Its foes, the way each walks and how far it sees (Capability API 1.890, dungeon-foes.ts). */
            foes: worldMapFoesSchema.optional(),
          })
          .strict(),
      )
      .max(WORLD_MAPS_MAX)
      .optional(),
    /** Sites locked or opened by hand (`editsVersion` 3): a place outside any town and its lock. Checked when
     *  saved (`worldSiteEditIssues`). */
    sites: z
      .array(z.object({ place: placeId, lock: z.enum(WORLD_SITE_LOCKS) }).strict())
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
    /** Level bands set by hand (region spawns, `editsVersion` 3): a settlement and the levels of the foes of
     *  the land nearest it, low to high. Checked when saved (`worldBandEditIssues`). */
    bands: z
      .array(
        z
          .object({
            place: placeId,
            low: z.number().int().min(1).max(30),
            high: z.number().int().min(1).max(30),
          })
          .strict()
          .refine((band) => band.high >= band.low, { message: "A band's high level is below its low one" }),
      )
      .max(WORLD_EDITS_MAX_PEOPLE)
      .optional(),
  })
  .strict();
export type WorldEdits = z.infer<typeof worldEditsSchema>;

/** The Capability API minor a shipped world's edits need: an older Engine refuses keys it does not know, and the world with
 *  them. 1.982 for texts on a map made by hand, 1.981 for the text on a chest's item and for objects of a maker's own, 1.980 for a camel, 1.961 for an animal chosen as a figure, 1.960 for a park's look, 1.959 for an abandoned settlement, 1.956 for when a game begins, 1.955 for the player's character, a figure chosen by hand, what a place sells and for who holds it, 1.951 for a cozy world and for what added people want, hide and where they are found, 1.890 for its foes, 1.889 for a map's doors, traps and chests, 1.884 for a town's size, houses, fair and stilts and for how somebody looks, 1.883 for the rest of a 3D town. */
export function worldEditsCapabilityMinor(edits: WorldEdits | null | undefined): number {
  const towns = edits?.towns ?? [];
  if (edits?.maps?.some((map) => map.texts?.length)) return 982;
  if (
    edits?.maps?.some(
      (map) =>
        map.chests?.some((chest) => chest.holds?.some((each) => each.text)) ||
        (map.words?.props?.length ?? 0) > 8 ||
        map.props?.some((prop) => /\d\d|[89]$/u.test(prop.tile)),
    )
  )
    return 981;
  if ([edits?.player, ...(edits?.addedPeople ?? [])].some((person) => person?.figure?.endsWith("camel"))) return 980;
  if ([edits?.player, ...(edits?.addedPeople ?? [])].some((person) => worldBeastFigure(person?.figure))) return 961;
  if (edits?.maps?.some((map) => map.look === "park")) return 960;
  if ([...(edits?.places ?? []), ...(edits?.added ?? [])].some((place) => place.abandoned !== undefined)) return 959;
  if (edits?.begins) return 956;
  if (
    edits?.onlyMade ||
    edits?.player ||
    edits?.addedPeople?.some((person) => person.figure) ||
    edits?.added?.some((place) => place.sells || place.foes) ||
    edits?.places?.some((place) => place.sells || place.note || place.foes)
  )
    return 955;
  if (edits?.cozy || edits?.addedPeople?.some((person) => person.wants || person.secret || person.at)) return 951;
  if (edits?.maps?.some((map) => map.foes?.length) || edits?.addedPeople?.some((person) => person.species)) return 890;
  if (edits?.maps?.some(worldMapHasThings)) return 889;
  if (
    towns.some(
      ({ plan }) => plan && (plan.size || plan.houses || plan.fair !== undefined || plan.stilts !== undefined),
    ) ||
    edits?.addedPeople?.some(
      (person) => person.sex || person.years || person.look || person.manner || person.leads || person.noFigure,
    )
  )
    return 884;
  return towns.some((town) => town.plan || town.stands?.length || town.pieces?.length) ||
    edits?.maps?.some((map) => map.look)
    ? 883
    : 0;
}
export type WorldEditsInput = z.input<typeof worldEditsSchema>;

/** True for a person added by hand (`<placeId>-e<n>`); drawn people are `<placeId>-<n>`. */
export const worldPersonByHand = (id: string) => /-e\d+$/.test(id);

/** A layer as saved: `editsVersion` 3 when it lays towns out freely (placed buildings, decorations, the new
 *  ground kinds) or holds maps of places or sites' locks, 2 when it holds rooms drawn by hand, so an older Engine refuses
 *  it rather than misreading it; 1 otherwise, so a layer without them stays readable by older Engines. */
export function worldEditsVersioned(edits: WorldEdits): WorldEdits {
  const freeTowns = edits.towns?.some(
    (each) =>
      each.place?.length ||
      each.deco?.length ||
      each.plan ||
      each.stands?.length ||
      each.pieces?.length ||
      /[fp~bh]/.test(each.ground ?? ""),
  );
  const version =
    freeTowns || edits.maps?.length || edits.sites?.length || edits.bands?.length
      ? 3
      : edits.interiors?.some((each) => each.ground !== undefined)
        ? 2
        : 1;
  return edits.editsVersion === version ? edits : { ...edits, editsVersion: version };
}

/** True when a layer changes nothing. */
export function worldEditsEmpty(edits: WorldEdits | null | undefined): boolean {
  return (
    !edits ||
    (!edits.ground?.replace(/\./g, "") &&
      !edits.places?.length &&
      !edits.removed?.length &&
      !edits.start &&
      !edits.begins &&
      !edits.cozy &&
      !edits.onlyMade &&
      !edits.player &&
      !edits.added?.length &&
      !edits.people?.length &&
      !edits.addedPeople?.length &&
      !edits.battlefields?.length &&
      !edits.towns?.length &&
      !edits.interiors?.length &&
      !edits.maps?.length &&
      !edits.sites?.length &&
      !edits.bands?.length)
  );
}

/** The places taken away: the ones named, and everything inside them. */
export function worldPlacesGone(places: readonly WorldPlace[], removed: readonly string[] | undefined): Set<string> {
  const gone = new Set(removed);
  // (a place is listed after the one it is in)
  if (gone.size) for (const place of places) if (place.parentId && gone.has(place.parentId)) gone.add(place.id);
  return gone;
}

/** The settlements and places the Engine drew that a world of only its maker's own (`edits.onlyMade`) leaves out: those
 *  the description never named and no edit speaks of. The start stays when nothing else would be left to start at. */
export function worldPlacesUndrawn(world: CompiledWorld, kit: WorldKit, edits: WorldEdits): string[] {
  if (!edits.onlyMade) return [];
  const settlements = kit.layers.findIndex((layer) => layer.settlements);
  const byId = new Map(world.places.map((place) => [place.id, place]));
  const kept = new Set<string>();
  const keep = (id: string | null | undefined) => {
    for (let at = id; at && !kept.has(at); at = byId.get(at)?.parentId) kept.add(at);
  };
  for (const place of world.places) if (place.named) keep(place.id);
  keep(edits.start);
  for (const each of edits.places ?? []) keep(each.id);
  for (const each of edits.added ?? []) keep(each.parentId);
  for (const each of edits.addedPeople ?? []) for (const id of [each.placeId, each.at]) keep(id);
  for (const each of [...(edits.towns ?? []), ...(edits.interiors ?? [])]) keep(each.settlement);
  for (const list of [edits.battlefields, edits.maps, edits.sites, edits.bands])
    for (const each of list ?? []) keep(each.place);
  if (
    !world.places.some((place) => place.depth === settlements && kept.has(place.id)) &&
    !edits.added?.some((each) => kit.layers[settlements]?.id === each.layer)
  )
    keep(world.startId);
  return world.places.filter((place) => place.depth >= settlements && !kept.has(place.id)).map((place) => place.id);
}

const nameKey = (name: string) => name.trim().replace(/\s+/g, " ").toLowerCase();

/**
 * Why a layer cannot be kept with this world, or nothing when it can: checked against the world as
 * compiled, before any edit. Drawn people are checked by their id's place and number, since they are
 * drawn rather than stored.
 */
export function checkWorldEdits(
  kit: WorldKit,
  world: CompiledWorld,
  edits: WorldEdits,
  castSize: (place: WorldPlace, parent: WorldPlace | undefined) => number,
): string[] {
  const issues: string[] = [];
  const inside = (at: { x: number; y: number }) => at.x < world.width && at.y < world.height;
  if (edits.ground !== undefined && edits.ground.length > 0) {
    if (edits.ground.length !== world.width * world.height) {
      issues.push(`The painted ground has ${edits.ground.length} cells; this world has ${world.width * world.height}.`);
    } else if ([...edits.ground].some((char) => char !== "." && parseInt(char, 36) >= world.terrain.length)) {
      issues.push("The painted ground uses a terrain this world's kit does not have.");
    }
  }
  const byId = new Map(world.places.map((place) => [place.id, place]));
  const names = new Map(world.places.map((place) => [place.id, place.name]));
  const seen = new Set<string>();
  for (const edit of edits.places ?? []) {
    if (!byId.has(edit.id)) issues.push(`No place "${edit.id}" to change.`);
    else if (seen.has(edit.id)) issues.push(`Place "${edit.id}" is changed twice.`);
    seen.add(edit.id);
    if (edit.at && !inside(edit.at)) issues.push(`Place "${edit.id}" is moved off the map.`);
    if (edit.name) names.set(edit.id, edit.name.trim());
  }
  const settlementsDepth = kit.layers.findIndex((layer) => layer.settlements);
  for (const id of edits.removed ?? []) {
    const place = byId.get(id);
    if (!place) issues.push(`No place "${id}" to take away.`);
    else if (place.depth < settlementsDepth)
      issues.push(`"${place.name}" holds settlements, so it cannot be taken away.`);
  }
  const gone = worldPlacesGone(world.places, [...(edits.removed ?? []), ...worldPlacesUndrawn(world, kit, edits)]);
  for (const id of gone) {
    byId.delete(id);
    names.delete(id);
  }
  const added = new Map<string, { depth: number; parentId?: string }>();
  for (const add of edits.added ?? []) {
    const depth = kit.layers.findIndex((layer) => layer.id === add.layer);
    const parent = add.parentId ? (byId.get(add.parentId) ?? added.get(add.parentId)) : undefined;
    if (byId.has(add.id) || added.has(add.id)) issues.push(`Place "${add.id}" is added twice.`);
    if (depth < 0) issues.push(`"${add.name}": no layer "${add.layer}" in this kit.`);
    else if (depth === 0 && add.parentId) issues.push(`"${add.name}": a place in the outermost layer has no parent.`);
    else if (depth > 0 && parent?.depth !== depth - 1) {
      issues.push(`"${add.name}": its parent must be a place in the next layer out.`);
    }
    if (!inside(add.at)) issues.push(`"${add.name}" is off the map.`);
    if (add.size !== undefined && (depth !== settlementsDepth || !kit.sizes.some((size) => size.id === add.size))) {
      issues.push(`"${add.name}": "${add.size}" is not a settlement size of this kit.`);
    }
    for (const tag of add.tags ?? []) {
      if (!kit.placeTags.some((entry) => entry.id === tag)) issues.push(`"${add.name}": no place tag "${tag}".`);
    }
    names.set(add.id, add.name.trim());
    if (add.culture && !kit.cultures.some((each) => each.id === add.culture))
      issues.push(`"${add.name}": no culture "${add.culture}" in this kit.`);
    if (depth >= 0) added.set(add.id, { depth, parentId: add.parentId });
  }
  if (![...byId.values(), ...added.values()].some((place) => place.depth === settlementsDepth))
    issues.push("A world needs at least one settlement.");
  if (edits.start && (byId.get(edits.start) ?? added.get(edits.start))?.depth !== settlementsDepth)
    issues.push("The game must start at a settlement on the map.");
  // Every place keeps a name of its own: the Game Master and the ledger find places by name.
  const taken = new Map<string, string>();
  // A renamed place still answers to its old name, so no other place may take it.
  for (const edit of edits.places ?? []) {
    const original = byId.get(edit.id);
    if (edit.name && original && nameKey(edit.name) !== nameKey(original.name)) {
      taken.set(nameKey(original.name), edit.id);
    }
  }
  for (const [id, name] of names) {
    const key = nameKey(name);
    if (taken.has(key) && taken.get(key) !== id) issues.push(`Two places would be called "${name}".`);
    taken.set(key, id);
  }
  const peopleSeen = new Set<string>();
  let edited: Map<string, WorldPlace> | undefined;
  const editedPlace = (id: string) =>
    (edited ??= new Map(applyWorldEdits(kit, world, edits).places.map((place) => [place.id, place]))).get(id);
  for (const edit of edits.people ?? []) {
    const match = /^(.+)-(\d+)$/.exec(edit.id);
    const kept = match && edits.added?.find((add) => add.id === match[1] && add.drawn);
    const place = match ? (byId.get(match[1]!) ?? (kept && editedPlace(match[1]!))) : undefined;
    if (
      !match ||
      !place ||
      Number(match[2]) < 1 ||
      Number(match[2]) >
        castSize(place, place.parentId ? (byId.get(place.parentId) ?? editedPlace(place.parentId)) : undefined)
    ) {
      issues.push(`No person "${edit.id}" to rename.`);
    }
    if (peopleSeen.has(edit.id)) issues.push(`Person "${edit.id}" is renamed twice.`);
    peopleSeen.add(edit.id);
  }
  for (const person of edits.addedPeople ?? []) {
    const place = byId.get(person.placeId) ?? added.get(person.placeId);
    if (!place) issues.push(`"${person.name}": no place "${person.placeId}".`);
    else if (place.depth < settlementsDepth)
      issues.push(`"${person.name}": people live in a settlement or in a place inside one.`);
    if (person.at && (byId.get(person.at) ?? added.get(person.at))?.parentId !== person.placeId)
      issues.push(`"${person.name}": the place they are found at must be inside the place they live in.`);
    if (!person.id.startsWith(`${person.placeId}-e`))
      issues.push(`"${person.name}": the id must start with the place's id.`);
    if (peopleSeen.has(person.id)) issues.push(`Person "${person.id}" is added twice.`);
    if (person.leads && edits.addedPeople?.some((each) => each !== person && each.leads === person.leads))
      issues.push(`"${person.leads}" is led by two people.`);
    peopleSeen.add(person.id);
  }
  const battlefieldsSeen = new Set<string>();
  for (const map of edits.battlefields ?? []) {
    if (!byId.has(map.place) && !added.has(map.place)) issues.push(`"${map.name}": no place "${map.place}".`);
    if (battlefieldsSeen.has(map.id)) issues.push(`Battlefield "${map.id}" is listed twice.`);
    battlefieldsSeen.add(map.id);
    for (const issue of worldBattlefieldIssues(map)) issues.push(`"${map.name}": ${issue}`);
  }
  return [...new Set(issues)].slice(0, 20);
}

/** The world with its edit layer applied: anything that no longer fits is skipped. */
export function applyWorldEdits(
  kit: WorldKit,
  world: CompiledWorld,
  edits: WorldEdits | null | undefined,
): CompiledWorld {
  if (worldEditsEmpty(edits)) return world;
  const { width } = world;
  const inside = (at: { x: number; y: number }) => at.x >= 0 && at.y >= 0 && at.x < width && at.y < world.height;
  let ground = world.ground;
  if (edits!.ground && edits!.ground.length === ground.length) {
    ground = Array.from(ground, (compiled, index) => {
      const painted = edits!.ground![index]!;
      return painted === "." || parseInt(painted, 36) >= world.terrain.length ? compiled : painted;
    }).join("");
  }
  let relink = ground !== world.ground;

  const gone = worldPlacesGone(world.places, [...(edits!.removed ?? []), ...worldPlacesUndrawn(world, kit, edits!)]);
  const places = world.places.filter((place) => !gone.has(place.id)).map((place) => ({ ...place }));
  if (gone.size) relink = true;
  const byId = new Map(places.map((place) => [place.id, place]));
  for (const edit of edits!.places ?? []) {
    const place = byId.get(edit.id);
    if (!place) continue;
    const name = edit.name?.trim();
    if (name && name !== place.name) {
      place.aliases = [...(place.aliases ?? []), place.name];
      place.name = name;
    }
    if (edit.at && inside(edit.at) && (edit.at.x !== place.at.x || edit.at.y !== place.at.y)) {
      place.at = { x: edit.at.x, y: edit.at.y };
      relink = true;
    }
    if (edit.note) place.note = edit.note;
    if (edit.sells) place.sells = edit.sells;
    if (edit.foes) place.foes = edit.foes;
    if (edit.abandoned === false) delete place.abandoned;
    else if (edit.abandoned && place.rank !== undefined) place.abandoned = true;
  }
  const settlementsDepth = kit.layers.findIndex((layer) => layer.settlements);
  for (const add of edits!.added ?? []) {
    const depth = kit.layers.findIndex((layer) => layer.id === add.layer);
    const parent = add.parentId ? byId.get(add.parentId) : undefined;
    if (depth < 0 || byId.has(add.id) || !inside(add.at)) continue;
    if (depth === 0 ? add.parentId : parent?.depth !== depth - 1) continue;
    const settlement = depth === settlementsDepth;
    const rank = Math.max(
      0,
      kit.sizes.findIndex((size) => size.id === add.size),
    );
    const place: WorldPlace = {
      id: add.id,
      name: add.name.trim(),
      layer: add.layer,
      depth,
      parentId: parent?.id ?? null,
      at: { x: add.at.x, y: add.at.y },
      culture: add.culture ?? parent?.culture ?? kit.cultures[0]?.id ?? world.places[0]?.culture ?? "",
      ...(settlement ? { size: kit.sizes[rank]!.id, rank, prosperity: add.prosperity ?? ("modest" as const) } : {}),
      ...(settlement && add.abandoned ? { abandoned: true as const } : {}),
      tags: [...(add.tags ?? [])],
      ...(add.note ? { note: add.note } : {}),
      ...(add.sells ? { sells: add.sells } : {}),
      ...(add.foes ? { foes: add.foes } : {}),
      named: true,
      byHand: true,
      ...(add.drawn ? { drawn: add.drawn } : {}),
    };
    places.push(place);
    byId.set(place.id, place);
    if (settlement) relink = true;
  }

  const terrain = worldTerrainEntries(kit);
  const links = relink
    ? compileLinks(
        kit,
        Uint8Array.from(ground, (char) => parseInt(char, 36)),
        world.terrain.map((id) => terrain.find((entry) => entry.id === id) ?? { kind: "open" }),
        width,
        places.filter((place) => place.depth === settlementsDepth),
        // A world whose roads follow the land (generator 8) lays them again the same way.
        world.generatorVersion >= 8 && world.rivers
          ? {
              rivers: new Set(world.rivers.flatMap((river) => river.path.slice(0, -1))),
              crossOnly: world.generatorVersion >= 10,
              lanes: world.generatorVersion >= 12,
            }
          : undefined,
      )
    : world.links;
  const start = [edits!.start, world.startId].find((id) => id && byId.get(id)?.depth === settlementsDepth);
  const startId = start ?? places.find((place) => place.depth === settlementsDepth)?.id ?? world.startId;
  return { ...world, ground, places, links, startId };
}

/** The world's place a name is, by its name or a name it went by, ignoring case and spacing. */
export function worldPlaceNamed<T extends { name: string; aliases?: string[] }>(
  places: readonly T[],
  name: string | undefined,
): T | undefined {
  if (!name) return undefined;
  const key = nameKey(name);
  return (
    places.find((place) => nameKey(place.name) === key) ??
    places.find((place) => place.aliases?.some((alias) => nameKey(alias) === key))
  );
}

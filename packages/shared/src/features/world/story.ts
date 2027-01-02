// A world's story script: the flags, standing directions, events and cutscenes a creator
// writes for a world, played by the Engine. No code: data the Engine checks against the world it names
// and walks, as it does a kit. What the story did is folded from the replies, as the world's ledger is,
// so a swipe or regeneration takes back what its reply tripped.
import { z } from "zod";
import { promptSafeText } from "../../schemas/prompt-safe-text.js";
import { gameIntroSchema } from "./game-intro.js";
import { worldOutInTheLand, worldTripDays, type GameWorld } from "./game-world.js";
import { worldTrip } from "./sites.js";
import { WORLD_DEED_KINDS, readWorldLedger, type WorldDeed, type WorldLedgerEntry } from "./ledger.js";
import { worldPlaceNamed } from "./edits.js";
import { worldAddedPersonNamed, worldCast, worldPersonLook, type WorldPerson } from "./people.js";
import { worldPlaceMap, worldPlaceMapReach } from "./place-maps.js";
import { WORLD_TOWN_SPOT_MAX, worldTown } from "./town.js";
import { WORLD_SEASONS, worldSeason, type WorldSeason, type WorldTravelMeans } from "./overworld.js";
import { storyAsPlayed, storyQuestIssueText, storyQuestIssues } from "./story-quests.js";
import {
  STORY_ASKED,
  STORY_FAILED,
  STORY_PASSED,
  storyBranchIssueText,
  storyBranchIssues,
  storyCheckFlag,
  storyOptionFlag,
  storyOptionTaken,
} from "./story-branches.js";
import {
  storyChangeKind,
  storyChangeNames,
  storyChangeShapes,
  storyChangeTold,
  type StoryChange,
} from "./story-changes.js";

export const STORY_VERSION = 1;
export const STORY_MAX = Object.freeze({
  /** 64 before Capability API 1.353, which room for companions' approval, quests and secrets raised. */
  flags: 256,
  directions: 64,
  /** 128 before Capability API 1.349, which room for companions' scenes raised. */
  events: 256,
  cutscenes: 64,
  actions: 32,
  conditions: 8,
  /** What people know, each brought in as it holds (Capability API 1.348), and how many a turn. */
  knowledge: 600,
  knowledgeKeys: 8,
  knowledgeATurn: 12,
  /** Of those, kept for the companions only travelling along, however crowded the scene. */
  knowledgeTravelling: 2,
  pages: 40,
  beats: 20,
  /** The characters of the beats the Game Master is told with its own events, in every turn's prompt. */
  gmBeatChars: 16_000,
  /** The most segments a clock has (Capability API 1.342). */
  clockSegments: 12,
  /** Set-piece fights and endings a script names (Capability API 1.343). */
  fights: 32,
  fightCreatures: 12,
  endings: 16,
  /** Quests a maker writes, and the steps of one. */
  quests: 64,
  questSteps: 12,
  /** Ways a quest can fail besides its time running out (1.887). */
  questFails: 6,
  /** Ways it can end besides its last step (1.888). */
  questOutcomes: 6,
  /** Choices, the options of one, skill checks and twists (1.889). */
  choices: 64,
  choiceOptions: 6,
  checks: 64,
  twists: 16,
});
/** The expressions a cutscene's speaker can wear: the Game Master's own list. */
export const STORY_EXPRESSIONS = Object.freeze([
  "neutral",
  "happy",
  "sad",
  "angry",
  "surprised",
  "scared",
  "disgusted",
  "thinking",
  "laughing",
  "crying",
  "blushing",
  "smirk",
  "embarrassed",
  "determined",
  "confused",
  "sleepy",
] as const);
/** A cutscene page spoken by the game's player. */
export const STORY_PLAYER = "player";
/** What a fight can end in, as the combat recap says it. */
export const STORY_FIGHT_OUTCOMES = Object.freeze(["victory", "defeat", "flee"] as const);

const id = z.string().regex(/^[a-z0-9_-]{1,40}$/, "An id must be 1 to 40 lowercase letters, digits, _ or -");
/** Shorter, as the flag and events made from a quest are named after it. */
const questId = z.string().regex(/^[a-z0-9_-]{1,24}$/, "A quest's id is 1 to 24 lowercase letters, digits, _ or -");
/** Shorter still, as an option's flag is named after its choice and itself. */
const branchId = z.string().regex(/^[a-z0-9_-]{1,16}$/, "This id is 1 to 16 lowercase letters, digits, _ or -");
/** How hard a skill check is, in the game's own rules: a step of its ladder, or the number itself. */
export const STORY_DIFFICULTIES = Object.freeze(["easy", "medium", "hard", "very_hard"] as const);
/** Whose check it is: the player's, the party's best at it, or everyone's, which half of them have to pass. */
export const STORY_CHECK_WHO = Object.freeze(["player", "best", "everyone"] as const);
const checkShape = {
  skill: promptSafeText(60).refine((value) => !value.includes('"'), "Text cannot contain double quotes"),
  difficulty: z.union([z.enum(STORY_DIFFICULTIES), z.number().int().min(-100).max(1000)]),
  who: z.enum(STORY_CHECK_WHO).optional(),
  /** What is tried, for the Game Master to lead up to. */
  what: promptSafeText(200).optional(),
};
/** A name written into a tag (a group, a background): one line, no brackets or quotes. */
const tagWord = (max: number) =>
  promptSafeText(max).refine((value) => !value.includes('"'), "Text cannot contain double quotes");
const value = z.union([z.boolean(), z.number().finite()]);
const flagCondition = z.object({ flag: id, is: z.enum(["=", "!=", ">", ">=", "<", "<="]), value }).strict();
/** Whether a person of the world travels with the party (Capability API 1.349), by person id. */
const partyCondition = z.object({ party: z.string().min(1).max(40), is: z.enum(["in", "out"]) }).strict();
/** The largest party a story names by its size (Capability API 1.360); a variant's open range holds any
 *  larger. */
export const STORY_PARTY_LIMIT = 32;
/** How many the party is, its companions who never fight left out (Capability API 1.360). */
const partySizeCondition = z
  .object({
    partySize: z
      .object({
        is: z.enum(["=", "!=", ">", ">=", "<", "<="]),
        value: z.number().int().min(1).max(STORY_PARTY_LIMIT),
      })
      .strict(),
  })
  .strict();
const hourOfDay = z.number().int().min(0).max(23);
/** What the world is like now (Capability API 1.888): the hour (from one to before another, over midnight when the
 *  first is later), the season where the party is, how a group regards the party (-100 to 100), and what the party
 *  carries between them (by a ruleset's item id or by name). What a game does not know never holds. */
const hoursCondition = z.object({ hours: z.object({ from: hourOfDay, to: hourOfDay }).strict() }).strict();
const seasonCondition = z.object({ season: z.enum(WORLD_SEASONS), is: z.enum(["=", "!="]) }).strict();
const standingCondition = z
  .object({ standing: tagWord(80), is: z.enum([">=", "<"]), value: z.number().int().min(-100).max(100) })
  .strict();
const itemCondition = z
  .object({ item: z.string().trim().min(1).max(120), is: z.enum([">=", "<"]), count: z.number().int().min(1).max(999) })
  .strict();
const singleCondition = z.union([
  flagCondition,
  partyCondition,
  partySizeCondition,
  hoursCondition,
  seasonCondition,
  standingCondition,
  itemCondition,
]);
/** Holds when any one of its conditions does (Capability API 1.358): an either-or in one list. */
const anyCondition = z.object({ any: z.array(singleCondition).min(2).max(STORY_MAX.conditions) }).strict();
const conditions = z
  .array(z.union([singleCondition, anyCondition]))
  .max(STORY_MAX.conditions)
  .optional();
/** What sets a companion's scene off (Capability API 1.349): one of them happens at most once a turn,
 *  the one with the highest `priority`, so scenes never pile up. */
export const STORY_QUIET_TRIGGERS = Object.freeze(["rest", "travel", "idle"] as const);

/** How near a spot in town the party has to come, in cells, when its event doesn't say. */
export const STORY_SPOT_NEAR = 2;

const storyHours = z.number().int().min(1).max(100_000);
const storyTurns = z.number().int().min(1).max(10_000);

const trigger = z.union([
  z.object({ on: z.literal("start") }).strict(),
  z.object({ on: z.literal("arrive"), place: z.string().min(1).max(120) }).strict(),
  z.object({ on: z.literal("meet"), person: z.string().min(1).max(140) }).strict(),
  z.object({ on: z.literal("day"), day: z.number().int().min(0).max(1_000_000) }).strict(),
  z.object({ on: z.literal("turn"), turn: z.number().int().min(1).max(1_000_000) }).strict(),
  /** A fight ends in `outcome`: any fight, or (Capability API 1.358) the script's fight `fight`, or (1.890) the one with
   *  the enemies `foe` of a map made by hand. */
  z
    .object({
      on: z.literal("fight"),
      outcome: z.enum(STORY_FIGHT_OUTCOMES),
      fight: id.optional(),
      foe: z
        .object({ place: z.string().min(1).max(120), thing: z.string().regex(/^f\d{1,2}$/u) })
        .strict()
        .optional(),
    })
    .strict(),
  /** The party leaves a place, and every place inside it (Capability API 1.358). */
  z.object({ on: z.literal("leave"), place: z.string().min(1).max(120) }).strict(),
  /** A fight broke this prop (Capability API 1.316), by its label: an oil jar, the mill's sluice gate. */
  z.object({ on: z.literal("broke"), prop: z.string().trim().min(1).max(40) }).strict(),
  z
    .object({
      on: z.literal("deed"),
      deed: z.enum(Object.keys(WORLD_DEED_KINDS) as [WorldDeed, ...WorldDeed[]]).optional(),
      place: z.string().min(1).max(120).optional(),
    })
    .strict(),
  z.object({ on: z.literal("flags") }).strict(),
  z.object({ on: z.literal("gm") }).strict(),
  /** The party rests (Capability API 1.349): a rest the Game Master's sheet tags took last reply, of the
   *  ruleset's rest `rest` (its id or label, as `short` or `long`) or any. */
  z.object({ on: z.literal("rest"), rest: z.string().min(1).max(40).optional() }).strict(),
  /** The party sets out from one place for another this turn (1.349), from `from` or to `to` when given. */
  z
    .object({
      on: z.literal("travel"),
      from: z.string().min(1).max(120).optional(),
      to: z.string().min(1).max(120).optional(),
    })
    .strict(),
  /** Nothing has happened for `turns` replies (1.349): no story event, no walk and no fight. */
  z.object({ on: z.literal("idle"), turns: z.number().int().min(1).max(50) }).strict(),
  /** Its conditions have held this long without a break (1.887): so many hours of the game's clock, or so many of the
   *  Game Master's replies. The Engine counts from the turn they first hold. */
  z.object({ on: z.literal("lasts"), hours: storyHours }).strict(),
  z.object({ on: z.literal("lasts"), turns: storyTurns }).strict(),
  /** The player takes an option of a choice (1.889), and a skill check comes out. */
  z.object({ on: z.literal("chosen"), choice: branchId, option: branchId }).strict(),
  z.object({ on: z.literal("rolled"), check: questId, result: z.enum(["pass", "fail"]) }).strict(),
  /** The party walks onto a cell of a place's hand-made map, or comes to a spot of a settlement's 3D town: x and y
   *  in cells of the whole town, within `near` cells of it (Capability API 1.886; STORY_SPOT_NEAR when left out).
   *  `place` says which: a settlement never has a hand-made map. From the top-left, 0-based. */
  /** The party opens a door or a chest of a place's hand-made map (1.889): by its id on the map. */
  z.object({ on: z.literal("opened"), place: z.string().min(1).max(120), thing: z.string().min(1).max(4) }).strict(),
  z
    .object({
      on: z.literal("step"),
      place: z.string().min(1).max(120),
      x: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
      y: z.number().int().min(0).max(WORLD_TOWN_SPOT_MAX),
      near: z.number().int().min(1).max(20).optional(),
    })
    .strict(),
]);

const worldDeed = z
  .object({
    deed: z.enum(Object.keys(WORLD_DEED_KINDS) as [WorldDeed, ...WorldDeed[]]),
    place: z.string().min(1).max(120).optional(),
    group: tagWord(80).optional(),
    with: tagWord(80).optional(),
    who: tagWord(80).optional(),
  })
  .strict();

/** An item the story gives (Capability API 1.343): one of the ruleset's by its id (`catalog/entry`), or
 *  any other by its name, made as the Game Master's own would be. */
const storyGive = z
  .object({
    /** From 1.370 also a bare entry id (`fennicks-hymnal`), given from whichever catalog of the game's
     *  ruleset has it, or a list of alternatives, the first the ruleset offers given: one script for
     *  two rulesets. */
    item: z.union([z.string().min(1).max(120), z.array(z.string().min(1).max(120)).min(1).max(8)]),
    count: z.number().int().min(1).max(99).optional(),
    /** Whose bag: a party member by name; the player's when left out. */
    who: tagWord(80).optional(),
    /** For an item by name: what it is, as the Game Master's proposal says it. */
    summary: tagWord(200).optional(),
  })
  .strict();

/** An action, with its own conditions (Capability API 1.358): done only when they hold as the event
 *  reaches it, so one event can branch. */
const act = <T extends z.ZodRawShape>(shape: T) => z.object({ ...shape, if: conditions }).strict();

const actionWritten = z.union([
  act({ set: id, value }),
  act({ add: id, amount: z.number().finite() }),
  act({ tell: promptSafeText(600) }),
  act({ cutscene: id }),
  act({ show: id }),
  act({ world: worldDeed }),
  act({ give: storyGive }),
  /** Takes an item from the party (Capability API 1.888), as the Game Master's own remove would: what is handed over. */
  act({ take: storyGive.omit({ summary: true }) }),
  /** Pays the party (Capability API 1.888), in the game's own coins: "12 silver". */
  act({ earn: z.object({ amount: tagWord(60), who: tagWord(80).optional() }).strict() }),
  /** Starts one of the script's fights (Capability API 1.343). */
  act({ fight: id }),
  /** Puts the party at a place of the world, by id (Capability API 1.343). */
  act({ move: z.string().min(1).max(120) }),
  /** Opens a place outside the towns that was closed or hidden, by id (Capability API 1.884): the same as the
   *  Game Master's own reveal, without waiting for it. */
  act({ open: z.string().min(1).max(120) }),
  /** Ends the game with one of the script's endings (Capability API 1.343). */
  act({ ending: id }),
  /** Cues one of its Experience's tracks over the place's music, or (null) hands back to the place's
   *  (Capability API 1.345). */
  act({ music: id.nullable() }),
  /** Takes one of its Experience's companions into the party, or lets one go, by their person id
   *  (Capability API 1.347). */
  act({ recruit: z.string().min(1).max(40) }),
  act({ dismiss: z.string().min(1).max(40) }),
  /** Holds a place (and every place inside it), or the whole world without one, at a season whatever the
   *  day; `null` lets it go back to the script's own (Capability API 1.351). */
  act({
    season: z
      .object({
        place: z.string().min(1).max(120).optional(),
        to: z.enum(WORLD_SEASONS).nullable(),
        /** Over every season inside it, the script's own and every other hold (Capability API 1.361): an
         *  ending's turned year. `to: null` with `over` lets it go and gives them back. */
        over: z.literal(true).optional(),
      })
      .strict(),
  }),
  /** Puts a condition on each of the party, or takes it off, or moves a track of each one's sheet
   *  (Capability API 1.368): Rime Edge's cold that no rest heals. The Engine's own sheet command,
   *  applied with the reply it is delivered with. */
  act({
    sheet: z.union([
      z.object({ condition: z.string().trim().min(1).max(40), state: z.enum(["on", "off"]) }).strict(),
      z
        .object({
          track: z.string().trim().min(1).max(40),
          by: z.number().int().min(-10).max(10),
          upTo: z.number().int().min(-1000).max(1000).optional(),
        })
        .strict(),
      /** Adds to a number of each one's sheet for good (1.888): experience points. */
      z
        .object({ field: z.string().trim().min(1).max(40), by: z.number().int().min(-1_000_000).max(1_000_000) })
        .strict(),
    ]),
  }),
  /** Puts one of the script's choices to the player, and has one of its skill checks rolled (1.889). */
  act({ choose: branchId }),
  act({ check: questId }),
  /** Has the Game Master leave signs of one of the script's twists, and brings it out (1.889). */
  act({ hint: questId }),
  act({ reveal: questId }),
  /** What the Game Master's own tags do to the world and its people (1.889, story-changes.ts). */
  act(storyChangeShapes.sky),
  act(storyChangeShapes.pass),
  act(storyChangeShapes.heal),
  act(storyChangeShapes.harm),
  act(storyChangeShapes.injure),
  act(storyChangeShapes.death),
  act(storyChangeShapes.bond),
  act(storyChangeShapes.regard),
  act(storyChangeShapes.prices),
  act(storyChangeShapes.home),
  act(storyChangeShapes.service),
  act(storyChangeShapes.tale),
  act(storyChangeShapes.grudge),
  act(storyChangeShapes.war),
  act(storyChangeShapes.danger),
  act(storyChangeShapes.unlock),
  act(storyChangeShapes.clear),
]);
/** Named, so what holds actions is written out by this name and not as every action there is. */
export interface StoryActionSchema extends z.ZodType<z.infer<typeof actionWritten>, z.input<typeof actionWritten>> {}
const action: StoryActionSchema = actionWritten;

/** A quest's or a step's time limit (1.887): what the Game Master is told and what happens when it runs out. */
const questLimitMore = { tell: promptSafeText(600).optional(), do: z.array(action).max(24).optional() };
const questLimit = z.union([
  z.object({ hours: storyHours, ...questLimitMore }).strict(),
  z.object({ turns: storyTurns, ...questLimitMore }).strict(),
]);

/** A story's sheet action as the party's own sheet command (1.368). */
function storySheetTag(
  sheet:
    | { condition: string; state: "on" | "off" }
    | { track: string; by: number; upTo?: number }
    | { field: string; by: number },
) {
  const clean = (text: string) => text.replace(/["[\]]/g, "");
  if ("field" in sheet) return `[sheet: who="party" op="advance" field="${clean(sheet.field)}" by="${sheet.by}"]`;
  return "condition" in sheet
    ? `[sheet: who="party" op="condition" condition="${clean(sheet.condition)}" state="${sheet.state}"]`
    : `[sheet: who="party" op="track" track="${clean(sheet.track)}" by="${sheet.by}"${sheet.upTo !== undefined ? ` upto="${sheet.upTo}"` : ""}]`;
}

/** The largest party a story fight's variants were written for in 1.356; larger, or an open range
 *  (`{ "min": 7 }`), needs 1.360. */
export const STORY_PARTY_MAX = 6;

/** What a story fight changes of one of its creatures (1.363), and whom its actions call (1.371). */
const fightAdjustShape = {
  legendaryResistance: z.number().int().min(0).max(10).optional(),
  maxHp: z.number().int().min(1).max(100_000).optional(),
  /** A creature action that calls (1.325) calls another creature in this fight (1.371): by the action's id
   *  or name, the creature by bestiary id. */
  calls: z
    .array(z.object({ action: z.string().min(1).max(80), creature: z.string().min(1).max(200) }).strict())
    .min(1)
    .max(8)
    .optional(),
};
function fightAdjustChanges(each: { legendaryResistance?: number; maxHp?: number; calls?: unknown[] }): boolean {
  return each.legendaryResistance !== undefined || each.maxHp !== undefined || !!each.calls?.length;
}

const fightCreatures = z
  .array(
    z
      .object({
        /** A bestiary creature: its id (`catalog/entry`) or its name in the game's ruleset. */
        creature: z.string().min(1).max(200),
        count: z.number().int().min(1).max(20).default(1),
        /** What this one is called in the fight, when not the creature's own name. */
        name: tagWord(60).optional(),
        /** The creature as this fight has it (Capability API 1.363): its Legendary Resistance and its
         *  health, in place of its stat block's, without a creature of its own. */
        adjust: z
          .object({
            ...fightAdjustShape,
            /** The same again from a party level up (1.371), each over the last: the highest level any of
             *  the party has reached, as the Experience's companion sheets count it. */
            levels: z
              .array(
                z
                  .object({ from: z.number().int().min(1).max(30), ...fightAdjustShape })
                  .strict()
                  .refine(fightAdjustChanges, { message: "A level's adjustment must change something" }),
              )
              .max(8)
              .refine((levels) => levels.every((each, index) => index === 0 || each.from > levels[index - 1]!.from), {
                message: "Each level in an adjustment must be higher than the one before",
              })
              .optional(),
          })
          .strict()
          .refine((each) => fightAdjustChanges(each) || !!each.levels?.length, {
            message:
              "An adjustment must change the creature's Legendary Resistance, its health or which creatures its actions call",
          })
          .optional(),
      })
      .strict(),
  )
  .min(1)
  .max(STORY_MAX.fightCreatures);
const fightBoard = z.string().regex(/^b\d{1,4}$/, "A battlefield must be b followed by a number");

const page = z
  .object({
    /** A person of the world by id, or `player` (the game's player, named at play); none for narration.
     *  A world's story is played with any party, so its party members are not speakers. */
    speaker: z.string().min(1).max(140).optional(),
    expression: z.enum(STORY_EXPRESSIONS).optional(),
    text: promptSafeText(600),
    /** Shown only when these hold as the scene is shown (Capability API 1.358): a group scene's lines for
     *  the companions travelling with the party. */
    if: conditions,
  })
  .strict();

export const storyScriptSchema = z
  .object({
    storyVersion: z.literal(STORY_VERSION),
    flags: z
      .array(
        z
          .object({
            id,
            kind: z.enum(["bool", "number"]),
            initial: value,
            /** The Game Master may set it with a story tag. */
            gm: z.literal(true).optional(),
            note: promptSafeText(200).optional(),
            /** A number flag's bounds (Capability API 1.358): every set and add, the Game Master's too, is
             *  kept within them. */
            min: z.number().finite().optional(),
            max: z.number().finite().optional(),
            /** A quest objective in the journal: open until the flag is true (or at its goal). */
            quest: z
              .object({
                title: promptSafeText(80),
                text: promptSafeText(300),
                goal: z.number().int().min(1).max(1_000_000).optional(),
                /** Kept out of the journal until an event shows it. */
                hidden: z.literal(true).optional(),
                /** What a quest of `quests` is made into (story-quests.ts): the flag counts its steps, 0 before it
                 *  begins, one past the last when it is done, below 0 when it has failed. */
                steps: z.array(promptSafeText(200)).min(1).max(STORY_MAX.questSteps).optional(),
                main: z.literal(true).optional(),
                /** People and a place of the world, by id: whose own quest it is, who asked, where it leads. */
                companion: z.string().min(1).max(40).optional(),
                from: z.string().min(1).max(40).optional(),
                place: z.string().min(1).max(120).optional(),
                /** The events that end it when its time is up (1.887), so the log can say how long is left. */
                limits: z.array(id).optional(),
                /** Its steps as they are played (1.888): the number the flag has when each opens, whether the quest
                 *  can end without it, the flag of its own that says it is done (or missed, below 0), and its count. */
                parts: z
                  .array(
                    z
                      .object({
                        open: z.number().int(),
                        optional: z.literal(true).optional(),
                        flag: id.optional(),
                        counter: id.optional(),
                        times: z.number().int().optional(),
                      })
                      .strict(),
                  )
                  .optional(),
                /** The flag that says which of its other endings it had, counted from 1, and what each is called. */
                ended: z
                  .object({ flag: id, titles: z.array(promptSafeText(80)) })
                  .strict()
                  .optional(),
                /** The number the player's giving it up adds to. */
                drop: id.optional(),
              })
              .strict()
              .optional(),
            /** A clock the player sees (Capability API 1.342): a number flag drawn as a circle of segments,
             *  one filled per point, full at `segments`. The Game Master is told when it fills. */
            clock: z
              .object({
                title: promptSafeText(80),
                segments: z.number().int().min(2).max(STORY_MAX.clockSegments),
                /** What happens when it fills, as the player reads it. */
                full: promptSafeText(200),
                /** Kept out of sight until an event shows it. */
                hidden: z.literal(true).optional(),
              })
              .strict()
              .optional(),
            /** What a choice and a skill check are made into (1.889, story-branches.ts). */
            choice: z
              .object({
                text: promptSafeText(300).optional(),
                options: z.array(z.object({ id: branchId, text: promptSafeText(120) }).strict()),
              })
              .strict()
              .optional(),
            check: z.object(checkShape).strict().optional(),
          })
          .strict(),
      )
      .max(STORY_MAX.flags)
      .default([]),
    directions: z
      .array(z.object({ id, text: promptSafeText(600), if: conditions }).strict())
      .max(STORY_MAX.directions)
      .default([]),
    /** Places held at a season whatever the day (Capability API 1.351): a place and every place inside it,
     *  the nearest holding one deciding; one without a place holds the whole world. */
    seasons: z
      .array(z.object({ place: z.string().min(1).max(120).optional(), season: z.enum(WORLD_SEASONS) }).strict())
      .max(64)
      .default([]),
    /** What people know and say, as it holds (Capability API 1.348): about themselves, others and the
     *  setting, changing as the story moves. Each is told to the Game Master on a turn its conditions hold
     *  and its person is in the scene (named, or travelling with the party), or, without a person, one of
     *  its keys is. */
    /** What being in a place does to the party over time (Capability API 1.362): every `hours` hours it
     *  spends there (and inside it) while `if` holds, its tracks move and its conditions go on, for each
     *  of the party. Noonfield's light outside a fight. */
    /** Where death is held (Capability API 1.366), the showcase's valley: while the party is in `place` (or
     *  inside it; the whole world without one) and `if` holds, a fight there is fought on Held Ground
     *  (1.323): whoever reaches no health is felled instead, `condition` goes on them, and each one with a
     *  sheet moves its `marks` tracks (a mark of Owing). The first that holds is the one. */
    heldGround: z
      .array(
        z
          .object({
            id,
            place: z.string().min(1).max(120).optional(),
            label: promptSafeText(80).optional(),
            condition: z.string().trim().min(1).max(40).optional(),
            marks: z
              .array(
                z.object({ track: z.string().trim().min(1).max(40), by: z.number().int().min(-10).max(10) }).strict(),
              )
              .min(1)
              .max(4)
              .optional(),
            if: conditions,
            /** For the Game Master, while it holds. */
            tell: promptSafeText(300).optional(),
            /** What letting it go does to a fight still running (Capability API 1.369): the felled die
             *  (`"die"`, as when left out) or go down dying (`"down"`), and with `owing` each felled
             *  character's marks on `track` each cost a dying save, with `bonus` (a number, or a story
             *  number flag's value: Debts Settled) added. */
            release: z
              .object({
                felled: z.enum(["die", "down"]).optional(),
                owing: z
                  .object({
                    track: z.string().trim().min(1).max(40).optional(),
                    bonus: z.union([z.number().int().min(-20).max(20), z.object({ flag: id }).strict()]).optional(),
                  })
                  .strict()
                  .optional(),
              })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .max(8)
      .default([]),
    exposures: z
      .array(
        z
          .object({
            id,
            place: z.string().min(1).max(120),
            label: promptSafeText(80).optional(),
            hours: z.number().int().min(1).max(48),
            tracks: z
              .array(
                z
                  .object({
                    track: z.string().trim().min(1).max(40),
                    by: z.number().int().min(-10).max(10),
                    /** Where the move stops (1.364): never past it, and never moving one already beyond it. */
                    upTo: z.number().int().min(-1000).max(1000).optional(),
                  })
                  .strict(),
              )
              .min(1)
              .max(4)
              .optional(),
            applies: z.array(z.string().trim().min(1).max(40)).min(1).max(4).optional(),
            /** A save each of the party makes each time it bites (1.364), rolled by the Engine off their own
             *  sheets: only those who fail it take its tracks and conditions. `against` is what the save is
             *  made against, so an item's modifier narrowed to it (a straw hat against `noon_light`) counts.
             *  The same shape as a fight board's light rule `save` (1.321). */
            save: z
              .object({
                save: z.string().trim().min(1).max(40),
                difficulty: z.number().int().min(0).max(1000),
                against: z
                  .object({
                    conditions: z.array(z.string().trim().min(1).max(40)).min(1).max(8).optional(),
                    damage: z.array(z.string().trim().min(1).max(40)).min(1).max(8).optional(),
                  })
                  .strict()
                  .optional(),
              })
              .strict()
              .optional(),
            /** A shade carried lit by any of the party (a Lantern of Dusk, an item whose light `shade`s)
             *  keeps it off, as `if` not holding does (1.365). */
            sparedByShade: z.literal(true).optional(),
            if: conditions,
            /** For the Game Master, each time it bites. */
            tell: promptSafeText(300).optional(),
          })
          .strict()
          .refine((each) => !!each.tracks || !!each.applies, {
            message: "An exposure must change a track or apply a condition",
          }),
      )
      .max(16)
      .default([]),
    knowledge: z
      .array(
        z
          .object({
            id,
            /** Whose it is: a person of the world, by id. */
            person: z.string().min(1).max(40).optional(),
            /** Words that bring it in (with a person, as well as their being there). */
            keys: z.array(z.string().trim().min(1).max(60)).min(1).max(STORY_MAX.knowledgeKeys).optional(),
            text: promptSafeText(800),
            if: conditions,
          })
          .strict(),
      )
      .max(STORY_MAX.knowledge)
      .default([]),
    events: z
      .array(
        z
          .object({
            id,
            when: trigger,
            if: conditions,
            repeat: z.literal(true).optional(),
            /** The Game Master may trip it with a story tag. */
            gm: z.literal(true).optional(),
            note: promptSafeText(200).optional(),
            /** Among rest, travel and idle events that could happen on one turn, the highest goes (1.349). */
            priority: z.number().int().min(-100).max(100).optional(),
            do: z.array(action).min(1).max(STORY_MAX.actions),
          })
          .strict(),
      )
      .max(STORY_MAX.events)
      .default([]),
    cutscenes: z
      .array(
        z.discriminatedUnion("kind", [
          z
            .object({
              id,
              kind: z.literal("pages"),
              /** A background as a Game Master's [bg:] names one: installed, or generated. */
              background: z
                .string()
                .max(120)
                .regex(/^backgrounds:[a-z0-9:_-]+$/i, "A background must be a backgrounds: tag")
                .optional(),
              pages: z.array(page).min(1).max(STORY_MAX.pages),
            })
            .strict(),
          z
            .object({
              id,
              kind: z.literal("beats"),
              beats: z.array(promptSafeText(600)).min(1).max(STORY_MAX.beats),
            })
            .strict(),
        ]),
      )
      .max(STORY_MAX.cutscenes)
      .default([]),
    /** The Game Master's intro message (Capability API 1.339): exactly the game's first message
     *  (`"defined"`) or guidance for the one the Game Master writes (`"guided"`); `locked` keeps a player
     *  from changing it at setup. */
    intro: gameIntroSchema.optional(),
    /** Set-piece fights (Capability API 1.343): who is fought, and where when a board is painted for it. */
    fights: z
      .array(
        z
          .object({
            id,
            name: promptSafeText(80),
            creatures: fightCreatures,
            /** A board painted by hand in the world (`b<n>`), fought on instead of the one where it starts. */
            battlefield: fightBoard.optional(),
            /** For the Game Master: how it comes about. */
            note: promptSafeText(300).optional(),
            /** The fight for parties of other sizes (Capability API 1.356): the first whose `party` holds the
             *  party's size (its player characters and the companions travelling with it) is fought, with
             *  its own creatures (and board and note, when it gives them); else the fight as above. */
            variants: z
              .array(
                z
                  .object({
                    party: z.union([
                      z.number().int().min(1).max(STORY_PARTY_LIMIT),
                      z
                        .object({
                          min: z.number().int().min(1).max(STORY_PARTY_LIMIT),
                          /** Left out, any party from `min` up (1.360). */
                          max: z.number().int().min(1).max(STORY_PARTY_LIMIT).optional(),
                        })
                        .strict()
                        .refine(
                          (range) => range.max === undefined || range.min <= range.max,
                          "A party's min cannot be above its max",
                        ),
                    ]),
                    creatures: fightCreatures,
                    battlefield: fightBoard.optional(),
                    note: promptSafeText(300).optional(),
                  })
                  .strict(),
              )
              .min(1)
              .max(STORY_PARTY_LIMIT)
              .optional(),
          })
          .strict(),
      )
      .max(STORY_MAX.fights)
      .default([]),
    /** Who can travel with the party from the first turn, by person id: every one of them, or those `optional` the
     *  player keeps when setting the game up. */
    companions: z
      .array(z.object({ person: z.string().min(1).max(40), optional: z.literal(true).optional() }).strict())
      .max(STORY_PARTY_MAX)
      .default([]),
    /** Quests as a maker writes them: when each begins, its steps in turn, and what doing it brings. Played as flags
     *  and events made from them (story-quests.ts), so all else a script does can read and move them too. */
    quests: z
      .array(
        z
          .object({
            id: questId,
            title: promptSafeText(80),
            summary: promptSafeText(300),
            /** Part of the main questline. */
            main: z.literal(true).optional(),
            /** A companion's own quest, by their person id: it waits until they travel with the party. */
            companion: z.string().min(1).max(40).optional(),
            from: z.string().min(1).max(40).optional(),
            place: z.string().min(1).max(120).optional(),
            /** Quests that must be done first: a questline is quests that each wait for the one before. From 1.887 one
             *  may be waited for until it has `failed`, or is `over` either way. */
            after: z
              .array(
                z.union([
                  questId,
                  z
                    .object({
                      quest: questId,
                      is: z.enum(["done", "failed", "over"]),
                      /** Only when it ended with this one of its outcomes (1.888). */
                      outcome: questId.optional(),
                    })
                    .strict(),
                ]),
              )
              .min(1)
              .max(STORY_MAX.conditions)
              .optional(),
            if: conditions,
            /** What sets it off once all that holds; at once when left out. */
            begins: trigger.optional(),
            /** What happens as it begins (1.887). */
            onBegin: z.array(action).max(24).optional(),
            /** How long the party has for all of it, from when it begins (1.887); it fails when that is over. */
            limit: questLimit.optional(),
            steps: z
              .array(
                z
                  .object({
                    /** What to do, as the quest log says it. */
                    text: promptSafeText(200),
                    /** What finishes it; `gm` leaves it to the Game Master. */
                    done: trigger,
                    if: conditions,
                    /** For the Game Master, as it is finished. */
                    tell: promptSafeText(600).optional(),
                    /** What happens as it is finished (1.887). */
                    do: z.array(action).max(24).optional(),
                    /** How long the party has for this step, from when it is the step to do (1.887). */
                    limit: questLimit.optional(),
                    /** Open together with the step before it, in any order (1.888). */
                    together: z.literal(true).optional(),
                    /** The quest can be done without it (1.888): open until the quest is over. */
                    optional: z.literal(true).optional(),
                    /** How many times `done` has to happen (1.888); with `gm`, the Game Master counts. */
                    times: z.number().int().min(2).max(999).optional(),
                  })
                  .strict(),
              )
              .min(1)
              .max(STORY_MAX.questSteps),
            /** Done when the last step is. */
            reward: z.array(action).max(24).optional(),
            /** What else makes it fail, each on its own (one before 1.887), and what that one brings. */
            fails: z
              .array(
                z
                  .object({
                    on: trigger,
                    if: conditions,
                    tell: promptSafeText(600).optional(),
                    do: z.array(action).max(24).optional(),
                  })
                  .strict(),
              )
              .min(1)
              .max(STORY_MAX.questFails)
              .optional(),
            /** Other ways it can be done (1.888), each with its own reward in place of `reward`: from the moment the quest
             *  begins, or only on its last step. */
            outcomes: z
              .array(
                z
                  .object({
                    id: questId,
                    title: promptSafeText(80),
                    on: trigger,
                    if: conditions,
                    last: z.literal(true).optional(),
                    tell: promptSafeText(600).optional(),
                    do: z.array(action).max(24).optional(),
                  })
                  .strict(),
              )
              .min(1)
              .max(STORY_MAX.questOutcomes)
              .optional(),
            /** The player may give it up in the quest log (1.888), which is failing it. */
            drop: z.literal(true).optional(),
            /** It can be taken on again so many hours after it was done (1.888), and after it was lost with `lost`. */
            again: z
              .object({ hours: storyHours, lost: z.literal(true).optional() })
              .strict()
              .optional(),
            /** What happens when it fails, whichever way (1.887). */
            onFail: z.array(action).max(24).optional(),
          })
          .strict(),
      )
      .max(STORY_MAX.quests)
      .default([]),
    /** Choices the player is given (1.889): shown as the game's own choices are, until one is taken. An option with
     *  conditions is offered only while they hold. */
    choices: z
      .array(
        z
          .object({
            id: branchId,
            /** What it is about, for the Game Master to lead up to. */
            text: promptSafeText(300).optional(),
            options: z
              .array(
                z
                  .object({
                    id: branchId,
                    text: promptSafeText(120).refine((value) => !/["“”|]/u.test(value), "An option has no quotes or |"),
                    if: conditions,
                    /** What comes of it: for the Game Master, and by the Engine. */
                    tell: promptSafeText(600).optional(),
                    do: z.array(action).max(24).optional(),
                  })
                  .strict(),
              )
              .min(2)
              .max(STORY_MAX.choiceOptions),
          })
          .strict(),
      )
      .max(STORY_MAX.choices)
      .default([]),
    /** Skill checks the Engine rolls by the game's own rules (1.889), and what comes of each result. */
    checks: z
      .array(
        z
          .object({
            id: questId,
            ...checkShape,
            pass: z
              .object({ tell: promptSafeText(600).optional(), do: z.array(action).max(24).optional() })
              .strict()
              .optional(),
            fail: z
              .object({ tell: promptSafeText(600).optional(), do: z.array(action).max(24).optional() })
              .strict()
              .optional(),
          })
          .strict(),
      )
      .max(STORY_MAX.checks)
      .default([]),
    /** What the players don't know (1.889): kept from the Game Master too until it is hinted at, then brought out. */
    twists: z
      .array(z.object({ id: questId, truth: promptSafeText(400), hint: promptSafeText(150).optional() }).strict())
      .max(STORY_MAX.twists)
      .default([]),
    /** The endings the game can have (Capability API 1.343): a title, a scene and the epilogue. */
    endings: z
      .array(
        z
          .object({
            id,
            title: promptSafeText(80),
            cutscene: id.optional(),
            epilogue: promptSafeText(2000),
          })
          .strict(),
      )
      .max(STORY_MAX.endings)
      .default([]),
  })
  .strict();
export type StoryScript = z.infer<typeof storyScriptSchema>;
export type StoryScriptInput = z.input<typeof storyScriptSchema>;
export type StoryEvent = StoryScript["events"][number];
export type StoryFlag = StoryScript["flags"][number];
export type StoryAction = StoryEvent["do"][number];
export type StoryCondition = NonNullable<StoryEvent["if"]>[number];
export type StoryCutscene = StoryScript["cutscenes"][number];
export type StoryFight = StoryScript["fights"][number] & {
  /** The party size it was chosen for, when a variant of it was (1.356). */
  forParty?: number;
};
export type StoryEnding = StoryScript["endings"][number];
/** A `catalog/entry` item or creature id, as a ruleset's catalogs name their entries. */
const STORY_REF = /^[a-z][a-z0-9_]{0,39}\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function storyIsRef(value: string): boolean {
  return STORY_REF.test(value);
}

const STORY_BARE_ENTRY = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** A bare catalog entry id (1.370), given from whichever catalog of the game's ruleset has it. */
export function storyIsBareEntry(value: string): boolean {
  return STORY_BARE_ENTRY.test(value);
}

/** The items a give names, its alternatives in order (1.370). */
export function storyGiveItems(give: { item: string | readonly string[] }): readonly string[] {
  return typeof give.item === "string" ? [give.item] : give.item;
}

/** Whether a give names the ruleset's own items, by id or bare entry id, so the game's book is read. */
export function storyGivesById(written: StoryScript): boolean {
  const story = storyAsPlayed(written);
  return story.events.some((event) =>
    event.do.some(
      (action) =>
        ("give" in action && storyGiveItems(action.give).some((item) => storyIsRef(item) || storyIsBareEntry(item))) ||
        ("take" in action && storyGiveItems(action.take).some((item) => storyIsRef(item) || storyIsBareEntry(item))),
    ),
  );
}

/** A person of the world by their id (`<place id>-<n>`, or `-e<n>` for one added by hand). */
export function storyPerson(game: GameWorld, personId: string): WorldPerson | undefined {
  const match = /^(.+)-e?\d+$/.exec(personId);
  return match ? worldCast(game, match[1]!).find((person) => person.id === personId) : undefined;
}

/** A list's conditions one by one, an `any` group's each in it (1.358). */
export function storyConditionsFlat(list: StoryEvent["if"]): Array<Exclude<StoryCondition, { any: unknown }>> {
  return (list ?? []).flatMap((condition) => ("any" in condition ? condition.any : [condition]));
}

/** Every list of conditions a script has: its events', their actions', its directions', what people
 *  know's and its scenes' pages'. */
function storyConditionLists(story: StoryScript): Array<StoryEvent["if"]> {
  return [
    ...story.exposures.map((exposure) => exposure.if),
    ...story.heldGround.map((held) => held.if),
    ...story.events.flatMap((event) => [event.if, ...event.do.map((action) => action.if)]),
    ...story.directions.map((direction) => direction.if),
    ...story.knowledge.map((known) => known.if),
    ...story.cutscenes.flatMap((cutscene) => (cutscene.kind === "pages" ? cutscene.pages.map((page) => page.if) : [])),
  ];
}

/** A number kept within its flag's bounds (1.358). */
function storyBounded(flag: Pick<StoryFlag, "min" | "max"> | undefined, value: number): number {
  return Math.min(flag?.max ?? Infinity, Math.max(flag?.min ?? -Infinity, value));
}

const NEEDS_GROUP: readonly WorldDeed[] = [
  "help",
  "hinder",
  "befriend",
  "set_against",
  "ally",
  "betray",
  "take",
  "destroy",
  "crown",
];
const NEEDS_PLACE: readonly WorldDeed[] = ["improve", "damage", "take", "fall"];

/**
 * A story script, checked against the world it is for: every flag, cutscene, place, person and group
 * it names is there, its values fit their flags, and only what it declares the Game Master's is.
 * Strict, as a kit is: a script that does not fit is refused whole, with the reasons.
 */
/** The beats a `gm` event's scenes have, each scene once: told to the Game Master with the event, to
 *  narrate as it marks it. */
function gmEventBeats(event: StoryEvent, cutscenes: ReadonlyMap<string, StoryScript["cutscenes"][number]>) {
  const ids = new Set(event.do.flatMap((action) => ("cutscene" in action ? [action.cutscene] : [])));
  return [...ids].flatMap((id) => {
    const scene = cutscenes.get(id);
    return scene?.kind === "beats" ? scene.beats : [];
  });
}

export function checkStoryScript(
  game: GameWorld,
  input: unknown,
): { ok: true; story: StoryScript } | { ok: false; issues: string[] } {
  const parsed = storyScriptSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      issues: parsed.error.issues.slice(0, 20).map((issue) => `${issue.path.join(".") || "story"}: ${issue.message}`),
    };
  }
  const written = parsed.data;
  const issues: string[] = storyQuestIssues(written);
  const story = storyAsPlayed(written);
  // What its actions and triggers name, before a choice or a check is made into flags and events.
  issues.push(
    ...storyBranchIssues(written, [
      ...storyAsPlayed({ ...written, choices: [], checks: [], twists: [] }).events,
      ...written.choices.flatMap((choice) =>
        choice.options.map((option) => ({
          id: storyOptionFlag(choice.id, option.id),
          when: { on: "flags" as const },
          do: option.do ?? [],
        })),
      ),
      ...written.checks.flatMap((check) =>
        (["pass", "fail"] as const).map((result) => ({
          id: `${storyCheckFlag(check.id)}-${result}`,
          when: { on: "flags" as const },
          do: check[result]?.do ?? [],
        })),
      ),
    ]),
  );
  const unique = (list: Array<{ id: string }>, what: string) => {
    const seen = new Set<string>();
    for (const item of list) {
      if (seen.has(item.id)) issues.push(`Two ${what} are called "${item.id}".`);
      seen.add(item.id);
    }
  };
  unique(story.flags, "flags");
  unique(story.directions, "directions");
  unique(story.knowledge, "knowledge entries");
  unique(story.events, "events");
  unique(story.cutscenes, "cutscenes");
  unique(story.fights, "fights");
  unique(story.endings, "endings");
  const fightIds = new Set(story.fights.map((fight) => fight.id));
  const endingIds = new Set(story.endings.map((ending) => ending.id));
  const boards = new Set((game.edits?.battlefields ?? []).map((board) => board.id));

  const flags = new Map(story.flags.map((flag) => [flag.id, flag]));
  const cutscenes = new Set(story.cutscenes.map((cutscene) => cutscene.id));
  const places = new Set(game.world.places.map((place) => place.id));
  const groups = new Set(game.brief.groups.map((group) => group.name.toLowerCase()));
  const fits = (flag: StoryFlag, given: boolean | number) =>
    flag.kind === "bool" ? typeof given === "boolean" : typeof given === "number";
  const flagOf = (flagId: string, where: string) => {
    const flag = flags.get(flagId);
    if (!flag) issues.push(`${where}: no flag "${flagId}".`);
    return flag;
  };
  const checkConditions = (list: StoryEvent["if"], where: string) => {
    for (const condition of storyConditionsFlat(list)) {
      if ("party" in condition) {
        personOk(condition.party, where);
        continue;
      }
      if ("standing" in condition) groupOk(condition.standing, where);
      if (!("flag" in condition)) continue;
      const flag = flagOf(condition.flag, where);
      if (!flag) continue;
      if (!fits(flag, condition.value)) issues.push(`${where}: "${flag.id}" is a ${flag.kind} flag.`);
      if (flag.kind === "bool" && condition.is !== "=" && condition.is !== "!=") {
        issues.push(`${where}: a yes-or-no flag can only be compared with = or !=.`);
      }
    }
  };
  const placeOk = (placeId: string, where: string) => {
    if (!places.has(placeId)) issues.push(`${where}: no place "${placeId}" in this world.`);
  };
  const personOk = (personId: string, where: string) => {
    const person = storyPerson(game, personId);
    if (!person) issues.push(`${where}: no person "${personId}" in this world.`);
    else if (!person.named) issues.push(`${where}: "${personId}" has no name the story can know them by.`);
  };
  const groupOk = (name: string | undefined, where: string) => {
    if (name !== undefined && !groups.has(name.toLowerCase())) issues.push(`${where}: no group "${name}".`);
  };

  for (const flag of story.flags) {
    const where = `Flag "${flag.id}"`;
    if (!fits(flag, flag.initial)) issues.push(`${where}: its starting value is not a ${flag.kind}.`);
    if (flag.quest?.companion) personOk(flag.quest.companion, where);
    if (flag.quest?.from) personOk(flag.quest.from, where);
    if (flag.quest?.place) placeOk(flag.quest.place, where);
    if (flag.quest?.steps && flag.kind !== "number") issues.push(`${where}: only a number counts steps.`);
    if (flag.quest?.goal !== undefined && flag.kind !== "number")
      issues.push(`${where}: only a number flag can have a goal.`);
    if (flag.clock && flag.kind !== "number") issues.push(`${where}: only a number flag can be a clock.`);
    if (flag.min !== undefined || flag.max !== undefined) {
      if (flag.kind !== "number") issues.push(`${where}: only a number flag can have a min or a max.`);
      else if (flag.min !== undefined && flag.max !== undefined && flag.min > flag.max)
        issues.push(`${where}: its min is above its max.`);
      else if (typeof flag.initial === "number" && storyBounded(flag, flag.initial) !== flag.initial)
        issues.push(`${where}: its starting value is outside its min and max.`);
    }
  }
  for (const direction of story.directions) checkConditions(direction.if, `Direction "${direction.id}"`);
  const heldSeasons = new Set<string>();
  for (const held of story.seasons) {
    if (held.place) placeOk(held.place, `Season of "${held.place}"`);
    if (heldSeasons.has(held.place ?? "*")) issues.push(`Two seasons are set for "${held.place ?? "the world"}".`);
    heldSeasons.add(held.place ?? "*");
  }
  const heldIds = new Set<string>();
  for (const held of story.heldGround) {
    const where = `Held ground "${held.id}"`;
    if (heldIds.has(held.id)) issues.push(`${where}: its id is used twice.`);
    heldIds.add(held.id);
    if (held.place !== undefined) placeOk(held.place, where);
    const bonus = held.release?.owing?.bonus;
    if (bonus && typeof bonus === "object" && story.flags.find((flag) => flag.id === bonus.flag)?.kind !== "number")
      issues.push(`${where}: its release's bonus names "${bonus.flag}", which is not a number flag in the script.`);
    checkConditions(held.if, where);
  }
  const exposureIds = new Set<string>();
  for (const exposure of story.exposures) {
    const where = `Exposure "${exposure.id}"`;
    if (exposureIds.has(exposure.id)) issues.push(`${where}: its id is used twice.`);
    exposureIds.add(exposure.id);
    placeOk(exposure.place, where);
    checkConditions(exposure.if, where);
  }
  for (const known of story.knowledge) {
    const where = `Knowledge "${known.id}"`;
    checkConditions(known.if, where);
    if (known.person) personOk(known.person, where);
    else if (!known.keys) issues.push(`${where}: it needs a person or keys so that it can come up.`);
  }
  for (const event of story.events) {
    const where = `Event "${event.id}"`;
    checkConditions(event.if, where);
    const when = event.when;
    if (when.on === "gm" && !event.gm) issues.push(`${where}: the Game Master triggers it, so it must set gm.`);
    if (when.on === "arrive" || when.on === "leave") placeOk(when.place, where);
    if (when.on === "fight" && when.fight && !fightIds.has(when.fight))
      issues.push(`${where}: no fight "${when.fight}".`);
    if (when.on === "fight" && when.foe) {
      const issue = storyFoeIssue(game, when.foe.place, when.foe.thing);
      if (issue) issues.push(`${where}: ${issue}`);
    }
    if (when.on === "travel") {
      if (when.from) placeOk(when.from, where);
      if (when.to) placeOk(when.to, where);
    }
    if (when.on === "meet") personOk(when.person, where);
    if (when.on === "deed" && when.place) placeOk(when.place, where);
    // Only what stands on one of the world's battlefields can be broken (1.316).
    if (when.on === "broke") {
      const label = when.prop.trim().toLowerCase();
      const painted = (game.edits?.battlefields ?? []).some((map) =>
        (map.props ?? []).some((prop) => prop.label.trim().toLowerCase() === label),
      );
      if (!painted) issues.push(`${where}: no battlefield of this world has a prop called "${when.prop}".`);
    }
    if (when.on === "step") {
      const issue = storyStepIssue(game, when);
      if (issue) issues.push(`${where}: ${issue}`);
    }
    if (when.on === "opened") {
      const issue = storyThingIssue(game, when.place, when.thing);
      if (issue) issues.push(`${where}: ${issue}`);
    }
    event.do.forEach((action, index) => checkConditions(action.if, `${where}, action ${index + 1}`));
    for (const action of event.do) {
      if ("set" in action) {
        const flag = flagOf(action.set, where);
        if (flag && !fits(flag, action.value)) issues.push(`${where}: "${flag.id}" is a ${flag.kind} flag.`);
      } else if ("add" in action) {
        const flag = flagOf(action.add, where);
        if (flag && flag.kind !== "number") issues.push(`${where}: you can only add to a number flag.`);
      } else if ("show" in action) {
        const flag = flagOf(action.show, where);
        if (flag && !flag.quest && !flag.clock)
          issues.push(`${where}: "${flag.id}" is not a quest objective or a clock to show.`);
      } else if ("cutscene" in action) {
        if (!cutscenes.has(action.cutscene)) issues.push(`${where}: no cutscene "${action.cutscene}".`);
        const scene = story.cutscenes.find((each) => each.id === action.cutscene);
        const person = when.on === "meet" && event.repeat ? storyPerson(game, when.person) : undefined;
        if (scene && person?.named) {
          const name = person.name.toLowerCase();
          const texts = scene.kind === "pages" ? scene.pages.map((page) => page.text) : scene.beats;
          const speaks = scene.kind === "pages" && scene.pages.some((page) => page.speaker === person.id);
          if (speaks || texts.some((text) => text.toLowerCase().includes(name))) {
            issues.push(`${where}: its own scene names ${person.name}, so the meeting would trigger again every turn.`);
          }
        }
      } else if (storyChangeKind(action)) {
        const change = action as StoryChange;
        const named = storyChangeNames(change);
        if ("unlock" in change) {
          const issue = storyThingIssue(game, change.unlock.place, change.unlock.thing);
          if (issue) issues.push(`${where}: ${issue}`);
        }
        for (const place of named.places) placeOk(place, where);
        for (const person of named.people) personOk(person, where);
        if ("war" in change && "sides" in change.war) {
          const lands = new Set(game.world.places.map((place) => place.name.toLowerCase()));
          const powers = new Set([...game.brief.groups, ...game.brief.peoples].map((each) => each.name.toLowerCase()));
          const sides = change.war.sides.map((side) => side.toLowerCase());
          for (const [index, side] of sides.entries())
            if (!lands.has(side) && !powers.has(side))
              issues.push(`${where}: no land, group or people "${change.war.sides[index]}".`);
          if (sides.some((side) => lands.has(side)) && !sides.every((side) => lands.has(side)))
            issues.push(`${where}: a war is between two lands or between two groups.`);
        }
        if ("bond" in change && change.bond.a === change.bond.b)
          issues.push(`${where}: a bond is between two different companions.`);
        // Prices are a town's, and so is a home.
        const town = "prices" in change ? change.prices.place : "home" in change ? change.home.place : undefined;
        if (town && places.has(town) && game.world.places.find((place) => place.id === town)?.rank === undefined)
          issues.push(`${where}: "${town}" is no town or village.`);
        if (event.repeat && when.on === "flags" && "death" in change)
          issues.push(`${where}: somebody can only die once.`);
      } else if ("fight" in action) {
        if (!fightIds.has(action.fight)) issues.push(`${where}: no fight "${action.fight}".`);
        if (event.repeat && when.on === "fight")
          issues.push(`${where}: it starts a new fight every time a fight ends.`);
      } else if ("ending" in action) {
        if (!endingIds.has(action.ending)) issues.push(`${where}: no ending "${action.ending}".`);
      } else if ("season" in action) {
        if (action.season.place) placeOk(action.season.place, where);
      } else if ("recruit" in action) {
        personOk(action.recruit, where);
      } else if ("dismiss" in action) {
        personOk(action.dismiss, where);
      } else if ("move" in action) {
        placeOk(action.move, where);
        if (event.repeat && when.on === "arrive")
          issues.push(`${where}: it moves the party every time the party arrives.`);
      } else if ("open" in action) {
        placeOk(action.open, where);
      } else if ("take" in action) {
        if (storyGiveItems(action.take).some((item) => !item.trim())) issues.push(`${where}: take needs an item.`);
      } else if ("give" in action) {
        if (storyGiveItems(action.give).some((item) => !item.trim())) issues.push(`${where}: give needs an item.`);
      } else if ("world" in action) {
        const deed = action.world;
        if (NEEDS_GROUP.includes(deed.deed) && !deed.group) issues.push(`${where}: ${deed.deed} needs a group.`);
        if (NEEDS_PLACE.includes(deed.deed) && !deed.place) issues.push(`${where}: ${deed.deed} needs a place.`);
        if ((deed.deed === "befriend" || deed.deed === "set_against") && !deed.with) {
          issues.push(`${where}: ${deed.deed} needs a second group (with).`);
        }
        if (deed.deed === "crown" && !deed.who) issues.push(`${where}: crown needs the new leader (who).`);
        if (deed.place) placeOk(deed.place, where);
        if (
          when.on === "deed" &&
          event.repeat &&
          (!when.deed || when.deed === deed.deed) &&
          (!when.place || when.place === deed.place)
        ) {
          issues.push(`${where}: it performs the same deed that triggers it, so it would repeat every turn.`);
        }
        groupOk(deed.group, where);
        groupOk(deed.with, where);
        // As the world's ledger answers it: a kind of change the kit has off is always refused.
        if (!game.kit.change.kinds[WORLD_DEED_KINDS[deed.deed]].on) {
          issues.push(
            `${where}: this kit turns "${WORLD_DEED_KINDS[deed.deed]}" changes off, so ${deed.deed} never happens.`,
          );
        }
        if (deed.with && deed.group && deed.with.toLowerCase() === deed.group.toLowerCase()) {
          issues.push(`${where}: ${deed.deed} needs two different groups.`);
        }
      }
    }
  }
  for (const fight of story.fights) {
    for (const board of [fight.battlefield, ...(fight.variants ?? []).map((variant) => variant.battlefield)]) {
      if (board && !boards.has(board))
        issues.push(`Fight "${fight.id}": no battlefield "${board}" painted in this world.`);
    }
    // Each size of party has one variant at most.
    const sizes = new Set<number>();
    for (const variant of fight.variants ?? []) {
      const [min, max] = storyPartyRange(variant.party);
      for (let size = min; size <= Math.min(max, STORY_PARTY_LIMIT + 1); size++) {
        if (sizes.has(size)) issues.push(`Fight "${fight.id}": two variants are for a party of ${size}.`);
        sizes.add(size);
      }
    }
  }
  for (const ending of story.endings) {
    if (ending.cutscene && !cutscenes.has(ending.cutscene)) {
      issues.push(`Ending "${ending.id}": no cutscene "${ending.cutscene}".`);
    }
  }
  for (const cutscene of story.cutscenes) {
    if (cutscene.kind !== "pages") continue;
    cutscene.pages.forEach((page, index) => {
      if (page.speaker && page.speaker !== STORY_PLAYER) personOk(page.speaker, `Cutscene "${cutscene.id}"`);
      checkConditions(page.if, `Cutscene "${cutscene.id}", page ${index + 1}`);
    });
  }
  // The Game Master is told its own events' beats on every turn, so they are kept to a prompt's share.
  const scenes = new Map(story.cutscenes.map((cutscene) => [cutscene.id, cutscene]));
  const gmBeatChars = story.events
    .filter((event) => event.gm)
    .reduce((sum, event) => sum + gmEventBeats(event, scenes).reduce((chars, beat) => chars + beat.length, 0), 0);
  if (gmBeatChars > STORY_MAX.gmBeatChars) {
    issues.push(
      `The Game Master's own events have ${gmBeatChars} characters of beats, which are sent on every turn. Keep them to ${STORY_MAX.gmBeatChars} or fewer.`,
    );
  }
  const unique20 = [
    ...new Set(issues.map((issue) => storyBranchIssueText(written, storyQuestIssueText(written, issue)))),
  ].slice(0, 20);
  return unique20.length ? { ok: false, issues: unique20 } : { ok: true, story: written };
}

/**
 * Why a step event's cell is not one the party can walk onto, or null. A place's cell is floor of its hand-made map
 * that a walk from its entry reaches; a place with no hand-made map has no cells to name (its generated map's cells
 * change with its layout). A town's spot is only asked to have a town: its streets are laid out where it is drawn.
 */
export function storyStepIssue(game: GameWorld, step: { place: string; x: number; y: number }): string | null {
  const place = game.world.places.find((each) => each.id === step.place);
  if (!place) return `no place "${step.place}" in this world.`;
  const cell = `column ${step.x + 1}, row ${step.y + 1}`;
  if (place.rank !== undefined) {
    if (!worldTown(game, place.id)) return `${place.name} has no town.`;
    return null;
  }
  const map = worldPlaceMap(game, place.id);
  if (!map) return `${place.name} has no hand-made map, so its cells cannot be used.`;
  if (step.x >= map.width || step.y >= map.height)
    return `${cell} is outside ${place.name}'s map (${map.width} by ${map.height}).`;
  if (!worldPlaceMapReach(map).has(step.y * map.width + step.x))
    return `${cell} of ${place.name}'s map is not floor that can be reached from the map's entry.`;
  return null;
}

/** What is wrong with a door or chest a script names, or null. */
export function storyThingIssue(game: GameWorld, placeId: string, thing: string): string | null {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place) return `no place "${placeId}" in this world.`;
  const map = worldPlaceMap(game, placeId);
  if ([...(map?.doors ?? []), ...(map?.chests ?? []), ...(map?.texts ?? [])].some((each) => each.id === thing))
    return null;
  return `${place.name} has no door, chest or text "${thing}" on a map made by hand.`;
}

/** What is wrong with the enemies of a map a script names, or null. */
function storyFoeIssue(game: GameWorld, placeId: string, foe: string): string | null {
  const place = game.world.places.find((each) => each.id === placeId);
  if (!place) return `no place "${placeId}" in this world.`;
  if (worldPlaceMap(game, placeId)?.foes?.some((each) => each.id === foe)) return null;
  return `${place.name} has no enemies "${foe}" on a map made by hand.`;
}

/** How near a step event's cell the party has to come: its spot in a town, or the very cell of a map. */
const stepNear = (game: GameWorld, when: { place: string; near?: number }) =>
  game.world.places.find((each) => each.id === when.place)?.rank === undefined ? 0 : (when.near ?? STORY_SPOT_NEAR);
function storyStepReached(
  game: GameWorld,
  when: { place: string; x: number; y: number; near?: number },
  step: { x: number; y: number },
): boolean {
  return Math.hypot(step.x - when.x, step.y - when.y) <= stepNear(game, when);
}

/** The spots of a settlement's 3D town where the story waits for the party now: an event's that has not happened (or
 *  happens again), its conditions met. Only where, never what: the player's own client watches for them. */
export function storyTownSpots(
  story: StoryScript,
  game: GameWorld,
  state: StoryState,
  settlementId: string,
  party?: StoryParty,
): Array<{ x: number; y: number; near: number }> {
  if (state.ended) return [];
  return story.events.flatMap((event) => {
    const { when } = event;
    if (when.on !== "step" || when.place !== settlementId) return [];
    if (state.fired[event.id] && event.repeat !== true) return [];
    if (!storyConditionsHold(event.if, state.flags, party)) return [];
    return [{ x: when.x, y: when.y, near: stepNear(game, when) }];
  });
}

// What the story did: folded from the answered [story:] tags of the replies

/** One answered story tag: the event it tripped (none for a flag the Game Master set), what it set,
 *  and the objectives it showed. Recorded in the tag, so a script changed later never rewrites it. */
export interface StoryLedgerEntry {
  event?: string;
  /** Tripped by the Engine (on what it saw), not by the Game Master's own tag. */
  by?: "engine";
  set: Array<[string, boolean | number]>;
  show: string[];
  /** The script's fight it started (1.343). */
  fight?: string;
  /** The script's ending it ended the game with (1.343). */
  ending?: string;
  /** The track it cued, or null when it handed back to the place's music (1.345). */
  music?: string | null;
  /** The seasons it held places at (1.351), by place id (`*` the whole world); null lets one go. */
  seasons?: Array<[string, WorldSeason | null]>;
  /** Which of its event's actions were done (1.358), by place in the list, when some have conditions. */
  acts?: number[];
  /** The item use whose story cost it recorded (1.359), by the spend's id. */
  spend?: string;
  /** An exposure it kept (1.362): since when (game minutes) the party has been in its place, null when it
   *  left, and how many times it has bitten since. */
  exposure?: { id: string; since: number | null; bitten: number };
  /** The held ground the party came onto (1.366), by id, or null when it left it. */
  held?: string | null;
  /** A `lasts` event whose conditions began to hold (1.887), or stopped (no `since`). */
  lasts?: { id: string; since?: StoryMoment };
}

/** A moment of the game: the number of the reply being written, and the game's clock in minutes when it is known. */
export interface StoryMoment {
  turn: number;
  clock?: number;
}

// A body never holds "[", so a tag opener repeated without a "]" is read in one pass.
const STORY_TAG = /\[story:([^[\]]*)\]/gi;

function attributes(body: string): Map<string, string> {
  const values = new Map<string, string>();
  // A name starts only where a word does, so a long run of letters with no "=" is read once, not from each letter.
  for (const match of body.matchAll(/\b([a-z]+)\s*=\s*"([^"]*)"/gi)) values.set(match[1]!.toLowerCase(), match[2]!);
  return values;
}

/** A recorded value: `true`/`false` or a number. */
const readValue = (text: string): boolean | number | undefined =>
  text === "true"
    ? true
    : text === "false"
      ? false
      : text.trim() !== "" && Number.isFinite(Number(text))
        ? Number(text)
        : undefined;

/** Every story tag answered ok in these replies, oldest first. */
export function readStoryLedger(replies: readonly string[]): StoryLedgerEntry[] {
  const entries: StoryLedgerEntry[] = [];
  for (const reply of replies) {
    for (const match of reply.matchAll(STORY_TAG)) {
      const values = attributes(match[1] ?? "");
      if (values.get("result") !== "ok") continue;
      const set: Array<[string, boolean | number]> = [];
      for (const pair of (values.get("set") ?? "").split(";")) {
        const [flag, raw] = pair.split("=");
        const read = raw === undefined ? undefined : readValue(raw);
        if (flag && read !== undefined) set.push([flag.trim(), read]);
      }
      const show = (values.get("show") ?? "")
        .split(";")
        .map((each) => each.trim())
        .filter(Boolean);
      const event = values.get("event")?.trim();
      const fight = values.get("fight")?.trim();
      const ending = values.get("ending")?.trim();
      const music = values.get("music");
      const seasons = (values.get("seasons") ?? "").split(";").flatMap((pair): Array<[string, WorldSeason | null]> => {
        const [place, season] = pair.split("=").map((each) => each?.trim());
        if (!place) return [];
        if (!season) return [[place, null]];
        return (WORLD_SEASONS as readonly string[]).includes(season) ? [[place, season as WorldSeason]] : [];
      });
      const acts = values.has("acts")
        ? (values.get("acts") ?? "")
            .split(";")
            .filter((each) => /^\d{1,2}$/.test(each.trim()))
            .map((each) => Number(each.trim()))
        : undefined;
      const spend = values.get("spend")?.trim();
      const exposureId = values.get("exposure")?.trim();
      const since = values.get("since")?.trim();
      const bitten = Number(values.get("bitten") ?? 0);
      const exposure =
        exposureId && (since === "" || (since !== undefined && /^\d{1,12}$/u.test(since)))
          ? {
              id: exposureId,
              since: since ? Number(since) : null,
              bitten: Number.isInteger(bitten) && bitten >= 0 ? bitten : 0,
            }
          : undefined;
      const held = values.get("held");
      const lastsId = values.get("lasts")?.trim();
      const turn = values.get("turn")?.trim() ?? "";
      const lasts = lastsId
        ? {
            id: lastsId,
            ...(/^\d{1,9}$/u.test(turn)
              ? {
                  since: {
                    turn: Number(turn),
                    ...(since && /^\d{1,12}$/u.test(since) ? { clock: Number(since) } : {}),
                  },
                }
              : {}),
          }
        : undefined;
      entries.push({
        ...(held !== undefined ? { held: held.trim() || null } : {}),
        ...(exposure ? { exposure } : {}),
        ...(lasts ? { lasts } : {}),
        ...(spend ? { spend } : {}),
        ...(acts ? { acts } : {}),
        ...(music !== undefined ? { music: music.trim() || null } : {}),
        ...(seasons.length ? { seasons } : {}),
        ...(event ? { event } : {}),
        ...(fight ? { fight } : {}),
        ...(ending ? { ending } : {}),
        ...(values.get("by") === "engine" ? { by: "engine" } : {}),
        set,
        show,
      });
    }
  }
  return entries;
}

export interface StoryState {
  flags: Record<string, boolean | number>;
  /** How many times each event has tripped. */
  fired: Record<string, number>;
  /** The hidden objectives shown so far. */
  shown: string[];
  /** The ending the game has had, once it has (1.343): the story trips nothing after it. */
  ended?: string;
  /** The track the story last cued, while it holds (1.345). */
  music?: string;
  /** The seasons the story holds places at now (1.351), by place id (`*` the whole world). */
  seasons?: Record<string, WorldSeason>;
  /** The exposures running now (1.362): since when the party has been in each one's place, and how many
   *  times it has bitten. */
  exposures?: Record<string, { since: number; bitten: number }>;
  /** The held ground the party is on (1.366), by id. */
  held?: string;
  /** Since when each `lasts` event's conditions have held (1.887). */
  lasting?: Record<string, StoryMoment>;
}

/** The story as its ledger left it: each flag's value (a recorded value the script no longer fits is
 *  skipped), the events tripped and the objectives shown. */
export function storyState(story: StoryScript, ledger: readonly StoryLedgerEntry[]): StoryState {
  const kinds = new Map(story.flags.map((flag) => [flag.id, flag.kind]));
  const declared = new Map(story.flags.map((flag) => [flag.id, flag]));
  const flags: StoryState["flags"] = Object.fromEntries(story.flags.map((flag) => [flag.id, flag.initial]));
  const fired: StoryState["fired"] = {};
  const shown = new Set<string>();
  let ended: string | undefined;
  let music: string | null = null;
  const seasons: Record<string, WorldSeason> = {};
  const exposures: NonNullable<StoryState["exposures"]> = {};
  let held: string | null = null;
  const lasting: NonNullable<StoryState["lasting"]> = {};
  for (const entry of ledger) {
    if (entry.lasts?.since) lasting[entry.lasts.id] = entry.lasts.since;
    else if (entry.lasts) delete lasting[entry.lasts.id];
    if (entry.music !== undefined) music = entry.music;
    if (entry.held !== undefined) held = entry.held;
    if (entry.exposure) {
      if (entry.exposure.since === null) delete exposures[entry.exposure.id];
      else exposures[entry.exposure.id] = { since: entry.exposure.since, bitten: entry.exposure.bitten };
    }
    for (const [place, season] of entry.seasons ?? []) {
      if (season) seasons[place] = season;
      else delete seasons[place];
    }
    if (entry.event) fired[entry.event] = (fired[entry.event] ?? 0) + 1;
    if (entry.ending && !ended && story.endings.some((ending) => ending.id === entry.ending)) ended = entry.ending;
    for (const [flag, given] of entry.set) {
      const kind = kinds.get(flag);
      if (kind === "bool" && typeof given === "boolean") flags[flag] = given;
      // A number recorded before its flag had bounds (or under looser ones) reads within today's.
      else if (kind && kind !== "bool" && typeof given === "number")
        flags[flag] = storyBounded(declared.get(flag), given);
    }
    for (const flag of entry.show) if (kinds.has(flag)) shown.add(flag);
  }
  return {
    flags,
    fired,
    shown: [...shown],
    ...(ended ? { ended } : {}),
    ...(music ? { music } : {}),
    ...(Object.keys(seasons).length ? { seasons } : {}),
    ...(Object.keys(exposures).length ? { exposures } : {}),
    ...(held && story.heldGround.some((each) => each.id === held) ? { held } : {}),
    ...(Object.keys(lasting).length ? { lasting } : {}),
  };
}

/** A quest objective the story shows the player: open until its flag is true, or its
 *  number reaches the goal. */
export interface StoryObjective {
  flag: string;
  title: string;
  text: string;
  done: boolean;
  /** A number objective with a goal: how far along it is. */
  progress?: { at: number; goal: number };
  /** Of a quest with steps: that it failed, and whose it is, by person id. */
  failed?: true;
  /** It failed because its time ran out. */
  late?: true;
  main?: true;
  companion?: string;
  from?: string;
  place?: string;
  summary?: string;
  /** What there is to do now, when it is more than one thing or something counted (1.888): the steps open together, the
   *  optional ones, and what of them is done or missed. */
  goals?: StoryGoal[];
  /** The needed steps behind the party, in order. */
  past?: string[];
  /** Which of its other endings it had, by title (1.888). */
  outcome?: string;
  /** The number the player's giving it up adds to (1.888). */
  drop?: string;
  /** How long the party has left (1.887): minutes of the game's clock, and replies of the Game Master's. */
  left?: StoryTimeLeft;
}
export interface StoryGoal {
  text: string;
  state: "open" | "done" | "missed";
  optional?: true;
  /** Of something counted: how many so far, of how many. */
  at?: number;
  times?: number;
}
export interface StoryTimeLeft {
  minutes?: number;
  turns?: number;
}

/** How long until a `lasts` event trips, counting from `since`; null when that can't be told. */
function storyLastsLeft(when: StoryEvent["when"], since: StoryMoment, now: StoryMoment): StoryTimeLeft | null {
  if (when.on !== "lasts") return null;
  // Set in the reply numbered `since.turn`: the player has as many turns of their own after it, all of the last one too.
  if ("turns" in when) return { turns: Math.max(0, since.turn + when.turns + 1 - now.turn) };
  if (now.clock === undefined) return null;
  // Begun before the game had a time (its opening): none of it is gone yet.
  if (since.clock === undefined) return { minutes: when.hours * 60 };
  return { minutes: Math.max(0, since.clock + when.hours * 60 - now.clock) };
}

/** The least time any of a quest's limits leaves it now. */
function storyQuestLeft(
  story: StoryScript,
  state: StoryState,
  limits: readonly string[] | undefined,
  now: StoryMoment | undefined,
): StoryTimeLeft | undefined {
  if (!now || !limits) return undefined;
  const left: StoryTimeLeft = {};
  for (const id of limits) {
    const event = story.events.find((each) => each.id === id);
    const since = state.lasting?.[id];
    const one = event && since ? storyLastsLeft(event.when, since, now) : null;
    if (one?.minutes !== undefined) left.minutes = Math.min(one.minutes, left.minutes ?? Infinity);
    if (one?.turns !== undefined) left.turns = Math.min(one.turns, left.turns ?? Infinity);
  }
  return left.minutes === undefined && left.turns === undefined ? undefined : left;
}

/** Whether a failed quest failed because its time ran out. */
const storyQuestLate = (story: StoryScript, state: StoryState, flag: string, limits: readonly string[] | undefined) =>
  story.events.some(
    (event) =>
      limits?.includes(event.id) &&
      (state.fired[event.id] ?? 0) > 0 &&
      event.do.some((action) => "set" in action && action.set === flag),
  );

/** The time a quest has left, for the Game Master. */
function storyLeftText({ minutes, turns }: StoryTimeLeft): string {
  const hours = minutes === undefined ? 0 : Math.ceil(minutes / 60);
  const days = Math.floor(hours / 24);
  const some = (n: number, what: string) => (n ? [`${n} ${what}${n === 1 ? "" : "s"}`] : []);
  return [
    ...(minutes === undefined
      ? []
      : [[...some(days, "day"), ...some(hours % 24, "hour")].join(" and ") || "less than an hour"]),
    // Counted with the reply being written, as the player's own turn after it is their last.
    ...(turns === undefined
      ? []
      : [
          turns > 1 ? `${turns - 1} more ${turns === 2 ? "reply" : "replies"} after this one` : "none after this reply",
        ]),
  ].join(", or ");
}

/** A quest's steps as they stand while it is at `value`: what is open, and what of its open stage and its optional
 *  steps is done or missed. */
function storyGoals(quest: NonNullable<StoryFlag["quest"]>, state: StoryState, value: number): StoryGoal[] {
  const over = value < 1 || value > quest.steps!.length;
  return (quest.parts ?? []).flatMap((part, index) => {
    if (over || (part.optional ? value < part.open : value !== part.open)) return [];
    const own = part.flag ? Number(state.flags[part.flag]) || 0 : 0;
    return [
      {
        text: quest.steps![index]!,
        state: own > 0 ? ("done" as const) : own < 0 ? ("missed" as const) : ("open" as const),
        ...(part.optional ? { optional: true as const } : {}),
        ...(part.counter && part.times
          ? { at: Math.min(part.times, Number(state.flags[part.counter]) || 0), times: part.times }
          : {}),
      },
    ];
  });
}

/** The objectives the player can see: every quest flag, but a hidden one only once the story shows it. `now` is the
 *  moment of the reply to come, for how long a quest has left. */
export function storyObjectives(story: StoryScript, state: StoryState, now?: StoryMoment): StoryObjective[] {
  return story.flags.flatMap((flag) => {
    if (!flag.quest || (flag.quest.hidden && !state.shown.includes(flag.id))) return [];
    const value = state.flags[flag.id];
    const { steps, main, companion, from, place } = flag.quest;
    if (steps) {
      const step = Number(value) || 0;
      const left = storyQuestLeft(story, state, flag.quest.limits, now);
      const { parts, ended, drop } = flag.quest;
      const goals = storyGoals(flag.quest, state, step);
      // The steps the quest cannot be done without, and how many of them are.
      const needed = (
        parts ?? steps.map((_, index) => ({ open: index + 1 }) as NonNullable<typeof parts>[number])
      ).filter((part) => !part.optional);
      const met = needed.filter(
        (part) => step > part.open || (step === part.open && !!part.flag && Number(state.flags[part.flag]) > 0),
      ).length;
      const past = steps.filter((_, index) => {
        const part = parts?.[index] ?? { open: index + 1 };
        return !part.optional && step > part.open;
      });
      const first =
        goals.find((goal) => goal.state === "open" && !goal.optional) ?? goals.find((goal) => !goal.optional);
      const outcome = ended && step > steps.length ? ended.titles[Number(state.flags[ended.flag]) - 1] : undefined;
      return [
        {
          flag: flag.id,
          title: flag.quest.title,
          text: first?.text ?? steps[step - 1] ?? flag.quest.text,
          done: step > steps.length,
          ...(needed.length > 1 ? { progress: { at: step < 0 ? 0 : met, goal: needed.length } } : {}),
          ...(goals.length > 1 || goals.some((goal) => goal.times) ? { goals } : {}),
          ...(past.length ? { past } : {}),
          ...(outcome ? { outcome } : {}),
          ...(drop && step >= 1 && step <= steps.length ? { drop } : {}),
          ...(step < 0 ? { failed: true as const } : {}),
          ...(step < 0 && storyQuestLate(story, state, flag.id, flag.quest.limits) ? { late: true as const } : {}),
          ...(main ? { main } : {}),
          ...(companion ? { companion } : {}),
          ...(from ? { from } : {}),
          ...(place ? { place } : {}),
          ...(left ? { left } : {}),
          summary: flag.quest.text,
        },
      ];
    }
    const goal = flag.kind === "number" ? (flag.quest.goal ?? 1) : undefined;
    const at = Number(value) || 0;
    return [
      {
        flag: flag.id,
        title: flag.quest.title,
        text: flag.quest.text,
        done: goal === undefined ? value === true : at >= goal,
        ...(goal !== undefined && flag.quest.goal !== undefined ? { progress: { at: Math.min(at, goal), goal } } : {}),
      },
    ];
  });
}

/** The objectives as `state` has them, with what the party has done since the last reply marked at once. `ahead` is the
 *  story as the next turn will find it. A quest that moved on is only `reached`: its next step, its reward and a failure
 *  are the next reply's to tell. */
export function storyObjectivesAhead(
  story: StoryScript,
  state: StoryState,
  ahead: StoryState,
  now?: StoryMoment,
): Array<StoryObjective & { reached?: true }> {
  const later = new Map(storyObjectives(story, ahead, now).map((quest) => [quest.flag, quest]));
  const stepOf = (at: StoryState, flag: string) => Number(at.flags[flag]) || 0;
  return storyObjectives(story, state, now).map((quest) => {
    const next = later.get(quest.flag);
    if (!next || quest.done || quest.failed || next.failed) return quest;
    const stepped = !!story.flags.find((flag) => flag.id === quest.flag)?.quest?.steps;
    const reached = next.done || (stepped && stepOf(ahead, quest.flag) > stepOf(state, quest.flag));
    if (!reached)
      return {
        ...quest,
        text: next.text,
        ...(next.goals ? { goals: next.goals } : {}),
        ...(next.progress ? { progress: next.progress } : {}),
      };
    return {
      ...quest,
      reached: true as const,
      ...(quest.goals
        ? {
            goals: quest.goals.map((goal) =>
              goal.optional || goal.state !== "open"
                ? goal
                : { ...goal, state: "done" as const, ...(goal.times ? { at: goal.times } : {}) },
            ),
          }
        : {}),
    };
  });
}

/** The tracks a script cues (1.345), for its Experience's music to have. */
export function storyMusicCues(written: StoryScript): string[] {
  const story = storyAsPlayed(written);
  return [
    ...new Set(
      story.events.flatMap((event) =>
        event.do.flatMap((action) => ("music" in action && action.music !== null ? [action.music] : [])),
      ),
    ),
  ];
}

/** The companions a script has join by itself, by person id. */
export function storyCompanionsBrought(written: StoryScript): string[] {
  return storyAsPlayed(written).events.flatMap((event) =>
    event.do.flatMap((action) => ("recruit" in action ? [action.recruit] : [])),
  );
}

/** The companions a script recruits or dismisses (1.347), by person id, for its Experience's people to have. */
export function storyCompanionsNamed(written: StoryScript): string[] {
  const story = storyAsPlayed(written);
  return [
    ...new Set(
      story.events.flatMap((event) =>
        event.do.flatMap((action) =>
          "recruit" in action ? [action.recruit] : "dismiss" in action ? [action.dismiss] : [],
        ),
      ),
    ),
  ];
}

/** The Capability API minor a script needs: 1.980 for money the party pays, 1.890 for a fight with a map's own enemies, 1.889 for choices, skill checks, twists and what it does to the world and its people, 1.888 for what a quest can hold since and for conditions on the world, 1.887 for time limits and what a quest's beginning, steps and failing bring, 1.886 for a spot of a town, 1.884 for opening a place, 1.879 for quests and starting companions, 1.370 for gives of alternatives, 1.369 for held ground's release, 1.368 for sheet actions, 1.366 for held ground, 1.365 for exposures spared by a shade, 1.364 for exposure saves and stops, 1.363 for fight adjusts,
 *  1.362 for exposures, 1.361 for holds over everything inside, 1.360 for party size conditions and variants for parties above
 *  six, 1.358 for its reach, 1.356 for fight variants, 1.353 for more than 64 flags, 1.351 for held seasons, 1.349 for rest, travel and idle events, party conditions and more
 *  than 128 events, 1.348 for knowledge, 1.347 for companions, 1.345 for music cues, 1.343 for fights, endings and its give, move, fight and
 *  ending actions, 1.342 for clocks, else 0 (any Engine with stories reads it). */
export function storyCapabilityMinor(written: StoryScript): number {
  const story = storyAsPlayed(written);
  if (
    story.events.some((event) =>
      event.do.some((action) => "earn" in action && /^\s*[-\u2212]/u.test(action.earn.amount)),
    )
  )
    return 980;
  if (story.events.some((event) => event.when.on === "fight" && event.when.foe)) return 890;
  if (
    written.choices.length ||
    written.checks.length ||
    written.twists.length ||
    story.events.some((event) => event.when.on === "opened" || event.do.some((action) => storyChangeKind(action)))
  )
    return 889;
  if (
    written.quests.some(
      (quest) =>
        quest.outcomes ||
        quest.drop ||
        quest.again ||
        quest.steps.some((step) => step.together || step.optional || step.times) ||
        quest.after?.some((each) => typeof each !== "string" && each.outcome),
    ) ||
    story.events.some((event) =>
      event.do.some((action) => "take" in action || "earn" in action || ("sheet" in action && "field" in action.sheet)),
    ) ||
    storyConditionLists(story).some(storyReadsWorld)
  )
    return 888;
  if (
    story.events.some(({ when }) => when.on === "lasts") ||
    written.quests.some(
      (quest) =>
        quest.fails ||
        quest.onBegin ||
        quest.onFail ||
        quest.steps.some((step) => step.do) ||
        quest.after?.some((each) => typeof each !== "string"),
    )
  )
    return 887;
  // A spot of a town: `near`, or a cell no older town had.
  if (story.events.some(({ when }) => when.on === "step" && (when.near !== undefined || when.x > 255 || when.y > 255)))
    return 886;
  if (written.events.some((event) => event.do.some((action) => "open" in action))) return 884;
  if (written.quests.length || written.companions.length) return 879;
  const acts = story.events.some((event) =>
    event.do.some((action) => "give" in action || "move" in action || "fight" in action || "ending" in action),
  );
  const partyConditions = [
    ...story.events.flatMap((event) => event.if ?? []),
    ...story.directions.flatMap((direction) => direction.if ?? []),
    ...story.knowledge.flatMap((known) => known.if ?? []),
  ].some((condition) => "party" in condition);
  const lists = storyConditionLists(story);
  const fightLists = story.fights.flatMap((fight) => [
    fight.creatures,
    ...(fight.variants ?? []).map((variant) => variant.creatures),
  ]);
  if (fightLists.some((list) => list.some((each) => each.adjust?.calls || each.adjust?.levels))) return 371;
  if (
    story.events.some((event) =>
      event.do.some(
        // A lone word is a name to an older Engine, so only a list needs 1.370.
        (action) => "give" in action && typeof action.give.item !== "string",
      ),
    )
  )
    return 370;
  if (story.heldGround.some((held) => held.release)) return 369;
  if (story.events.some((event) => event.do.some((action) => "sheet" in action))) return 368;
  if (story.heldGround.length) return 366;
  if (story.exposures.some((exposure) => exposure.sparedByShade)) return 365;
  if (story.exposures.some((exposure) => exposure.save || exposure.tracks?.some((moved) => moved.upTo !== undefined)))
    return 364;
  if (fightLists.some((list) => list.some((each) => each.adjust))) return 363;
  if (story.exposures.length) return 362;
  if (story.events.some((event) => event.do.some((action) => "season" in action && action.season.over))) return 361;
  if (
    lists.some((list) => storyConditionsFlat(list).some((condition) => "partySize" in condition)) ||
    story.fights.some(
      (fight) =>
        (fight.variants?.length ?? 0) > STORY_PARTY_MAX ||
        fight.variants?.some((variant) => storyPartyRange(variant.party)[1] > STORY_PARTY_MAX),
    )
  )
    return 360;
  if (
    lists.some((list) => list?.some((condition) => "any" in condition)) ||
    story.events.some(
      (event) =>
        event.when.on === "leave" ||
        (event.when.on === "fight" && event.when.fight !== undefined) ||
        event.do.some((action) => action.if !== undefined),
    ) ||
    story.cutscenes.some((cutscene) => cutscene.kind === "pages" && cutscene.pages.some((page) => page.if)) ||
    story.flags.some((flag) => flag.min !== undefined || flag.max !== undefined)
  )
    return 358;
  if (story.fights.some((fight) => fight.variants?.length)) return 356;
  if (story.flags.length > 64) return 353;
  if (story.seasons.length || story.events.some((event) => event.do.some((action) => "season" in action))) return 351;
  if (
    partyConditions ||
    story.events.length > 128 ||
    story.events.some(
      (event) => (STORY_QUIET_TRIGGERS as readonly string[]).includes(event.when.on) || event.priority !== undefined,
    )
  )
    return 349;
  if (story.knowledge.length) return 348;
  if (storyCompanionsNamed(story).length) return 347;
  if (story.events.some((event) => event.do.some((action) => "music" in action))) return 345;
  if (acts || story.fights.length || story.endings.length) return 343;
  return story.flags.some((flag) => flag.clock) ? 342 : 0;
}

/** A clock the player sees (Capability API 1.342): its segments, how many are filled, and whether it is full. */
export interface StoryClock {
  flag: string;
  title: string;
  segments: number;
  filled: number;
  full: boolean;
  /** What happens when it fills. */
  text: string;
}

/** The clocks the player can see: every clock flag, but a hidden one only once the story shows it. */
export function storyClocks(story: StoryScript, state: StoryState): StoryClock[] {
  return story.flags.flatMap((flag) => {
    if (!flag.clock || (flag.clock.hidden && !state.shown.includes(flag.id))) return [];
    const at = Math.floor(Number(state.flags[flag.id]) || 0);
    const filled = Math.max(0, Math.min(flag.clock.segments, at));
    return [
      {
        flag: flag.id,
        title: flag.clock.title,
        segments: flag.clock.segments,
        filled,
        full: filled >= flag.clock.segments,
        text: flag.clock.full,
      },
    ];
  });
}

/** The clocks full in `after` that were not in `before`. */
function clocksFilled(story: StoryScript, before: StoryState["flags"], after: StoryState["flags"]) {
  return story.flags.filter(
    (flag) =>
      flag.clock &&
      (Number(after[flag.id]) || 0) >= flag.clock.segments &&
      !((Number(before[flag.id]) || 0) >= flag.clock.segments),
  );
}

/** The places of the quests the party is on, those of later steps too, and of steps done: the Game Master tells the
 *  whole quest, and the party may go ahead of its log (live playtest, 2026-12-31: sent to a cave still shut). The story keeps a
 *  place it names shut until the Game Master opens it (`worldSiteLocks`), but never one a quest asks the party to go into. */
export function storyQuestPlaces(story: StoryScript, replies: readonly string[]): Set<string> {
  const quests = new Set(story.flags.filter((flag) => flag.quest).map((flag) => flag.id));
  const state = quests.size ? storyState(story, readStoryLedger(replies)) : null;
  const places = new Set<string>();
  for (const event of story.events) {
    const { when } = event;
    const place = when.on === "fight" ? when.foe?.place : "place" in when ? when.place : undefined;
    if (!state || !place || when.on === "leave") continue;
    const asked = (event.if ?? []).filter((each) => "flag" in each && quests.has(each.flag));
    const underWay = asked.some((each) => "flag" in each && Number(state.flags[each.flag]) >= 1);
    if (asked.length && (state.fired[event.id] || underWay)) places.add(place);
  }
  return places;
}

/** Whether every condition holds for these flag values. */
export function storyConditionsHold(
  list: StoryEvent["if"],
  flags: StoryState["flags"],
  /** Who travels with the party, by person id (1.349), and how many it is (1.360); a party condition
   *  holds only when it is known. */
  party?: StoryParty,
): boolean {
  const holds = (condition: Exclude<StoryCondition, { any: unknown }>): boolean => {
    if ("party" in condition) return party !== undefined && party.has(condition.party) === (condition.is === "in");
    const facts = party?.facts;
    if ("hours" in condition) {
      const { from, to } = condition.hours;
      const hour = facts?.hour;
      if (hour === undefined) return false;
      return from < to ? hour >= from && hour < to : hour >= from || hour < to;
    }
    if ("season" in condition)
      return facts?.season !== undefined && (facts.season === condition.season) === (condition.is === "=");
    if ("standing" in condition) {
      if (!facts?.standing) return false;
      const key = condition.standing.toLowerCase();
      const now = Object.entries(facts.standing).find(([group]) => group.toLowerCase() === key)?.[1] ?? 0;
      return condition.is === ">=" ? now >= condition.value : now < condition.value;
    }
    if ("item" in condition) {
      if (!facts?.items) return false;
      const key = condition.item.trim().toLowerCase();
      const held = facts.items.reduce(
        (sum, item) =>
          item.name.trim().toLowerCase() === key || item.item === key || item.item?.endsWith(`/${key}`)
            ? sum + item.count
            : sum,
        0,
      );
      return condition.is === ">=" ? held >= condition.count : held < condition.count;
    }
    const { is, value: wanted } = "partySize" in condition ? condition.partySize : condition;
    const current = "partySize" in condition ? party?.partySize : flags[condition.flag];
    if (current === undefined) return false;
    switch (is) {
      case "=":
        return current === wanted;
      case "!=":
        return current !== wanted;
      case ">":
        return Number(current) > Number(wanted);
      case ">=":
        return Number(current) >= Number(wanted);
      case "<":
        return Number(current) < Number(wanted);
      case "<=":
        return Number(current) <= Number(wanted);
    }
  };
  return (list ?? []).every((condition) => ("any" in condition ? condition.any.some(holds) : holds(condition)));
}

/** Who travels with the party, by person id (1.349), and how many it is when known (1.360). */
export type StoryParty = ReadonlySet<string> & {
  readonly partySize?: number;
  readonly facts?: StoryFacts;
  /** Who travels along is known, so somebody a story sends away who isn't here cannot leave. */
  readonly known?: boolean;
};

/** What the world is like for a story's conditions (1.888); what is left out is not known, and holds for nothing. */
export interface StoryFacts {
  /** The hour of the game's day, 0 to 23. */
  hour?: number;
  season?: WorldSeason;
  /** How each group the party has dealt with regards it. */
  standing?: Readonly<Record<string, number>>;
  /** What the party carries, all of them together: the item's name, and its ruleset id when it is one of the ruleset's. */
  items?: ReadonlyArray<{ name: string; item?: string; count: number }>;
}

/** Whether a list of conditions reads what the world is like (1.888), which changes with no tag of the story's. */
function storyReadsWorld(list: StoryEvent["if"]): boolean {
  return storyConditionsFlat(list).some(
    (condition) => "hours" in condition || "season" in condition || "standing" in condition || "item" in condition,
  );
}

/** The people of the world who travel with the party, by person id: its members' names, matched to the
 *  world's named people (1.349); with how many the party is, when given (1.360). */
export function storyPartyOf(
  game: GameWorld,
  story: StoryScript,
  names: readonly string[] | undefined,
  partySize?: number,
  facts?: StoryFacts,
): StoryParty {
  const wanted = new Set((names ?? []).map((name) => name.trim().toLowerCase()).filter(Boolean));
  const ids: Set<string> & { partySize?: number; facts?: StoryFacts; known?: boolean } = new Set<string>();
  if (facts) ids.facts = facts;
  if (partySize !== undefined) ids.partySize = partySize;
  if (names) ids.known = true;
  if (!wanted.size) return ids;
  const named = new Set<string>();
  for (const list of storyConditionLists(story))
    for (const condition of storyConditionsFlat(list)) if ("party" in condition) named.add(condition.party);
  for (const known of story.knowledge) if (known.person) named.add(known.person);
  for (const event of story.events) for (const action of event.do) if ("dismiss" in action) named.add(action.dismiss);
  for (const personId of named) {
    const person = storyPerson(game, personId);
    if (person?.named && wanted.has(person.name.trim().toLowerCase())) ids.add(personId);
  }
  return ids;
}

/** The story a game keeps (`gameStory`), as it was written, or null: one that no longer fits its world is not
 *  played at all. For a maker and a file; play reads {@link gameStoryFromMetadata}. */
export function gameStoryWritten(
  metadata: Record<string, unknown> | null | undefined,
  game: GameWorld | null,
): StoryScript | null {
  if (!game || !metadata || metadata.gameStory == null) return null;
  const checked = checkStoryScript(game, metadata.gameStory);
  return checked.ok ? checked.story : null;
}

/** The story as it is played: its quests made into the flags and events that run them. */
export function gameStoryFromMetadata(
  metadata: Record<string, unknown> | null | undefined,
  game: GameWorld | null,
): StoryScript | null {
  const story = gameStoryWritten(metadata, game);
  const chosen = metadata?.gameStartCompanions;
  return story && storyAsPlayed(story, Array.isArray(chosen) ? chosen : undefined);
}

// Playing a story: one evaluation a turn, before the Game Master's reply

/** What a fight ended in, read off the combat recap the player's message carries. */
export function storyFightOutcome(playerMessage: string | null | undefined): StoryFightOutcome | null {
  if (!playerMessage || !/\[combat_result\]/i.test(playerMessage)) return null;
  const outcome = /^OUTCOME:\s*(VICTORY|DEFEAT|FLEE)\b/im.exec(playerMessage)?.[1]?.toLowerCase();
  return (STORY_FIGHT_OUTCOMES as readonly string[]).includes(outcome ?? "") ? (outcome as StoryFightOutcome) : null;
}
export type StoryFightOutcome = (typeof STORY_FIGHT_OUTCOMES)[number];

/** What a fight broke (1.316), read off the combat recap the player's message carries: its labels. */
export function storyFightBroken(playerMessage: string | null | undefined): string[] {
  if (!playerMessage || !/\[combat_result\]/i.test(playerMessage)) return [];
  // Only the Engine's recap says what broke: it is the message's last block, after anything the player wrote.
  const lower = playerMessage.toLowerCase();
  const start = lower.lastIndexOf("[combat_result]");
  const end = lower.indexOf("[/combat_result]", start);
  const recap = playerMessage.slice(start, end < 0 ? undefined : end);
  // Read line by line, not with one regex over the recap: a long run of blanks after "Broken:" must stay cheap.
  const found = recap.split("\n").find((one) => one.slice(0, 7).toLowerCase() === "broken:");
  const line = found?.slice(7) ?? "";
  return line
    .split(";")
    .map((label) => label.trim())
    .filter(Boolean);
}

/** An event a quest's step was made into. */
const QUEST_STEP_EVENT = /^quest-.+-(?!begins$)[a-z\d-]+$/u;
const ANIMAL =
  /\b(?:rat|mite|tick|beetle|spider|bat|wolf|hound|dog|boar|bear|snake|viper|adder|serpent|leech|centipede|scorpion|crow|raven|hawk|owl|lynx|ooze|slime|jelly|toad|frog|crab|eel|wasp|fly|worm|ant|gnawer|swarm)e?s?$/iu;
/** The player's words for going up to somebody, with who it is after them. */
const WENT_UP_TO =
  /\b(?:(?:go|walk|step|head|come)(?:s|es)?\s+(?:up|over|back)?\s*to|(?:talk|speak|chat)(?:s|ing)?\s+(?:to|with)|approach(?:es)?|greet(?:s)?|ask(?:s)?|question(?:s)?|(?:sit|sits)\s+down\s+(?:with|beside|next to)|turn(?:s)?\s+to)\s+(?:the\s+|old\s+|young\s+)?(\p{Lu}(?:\p{L}{1,3}\.\s)?[^\n.,!?;:]*)/gu;
/** The enemies placed by hand that a quest's step names, where its maker tied it to no enemy of the map: "Slay Brontes the
 *  cyclops" with "Brontes the Cyclops" in the cave. Any other fight ended the game (Sonnet builder playtest, 2027-01-02). */
function foesMeant(
  story: StoryScript,
  event: StoryEvent,
  game: GameWorld,
): Array<{ place: string; thing: string; words: string[] }> {
  const when = event.when;
  if (when.on !== "fight" || when.outcome !== "victory" || when.fight || when.foe) return [];
  const [, questId, step] = /^(quest-.+)-(\d+)$/u.exec(event.id) ?? [];
  const text = story.flags.find((each) => each.id === questId)?.quest?.steps?.[Number(step) - 1];
  if (!text) return [];
  const said = new Set(text.toLowerCase().split(/[^\p{L}]+/u));
  return (game.edits?.maps ?? []).flatMap((map) =>
    (map.foes ?? []).flatMap((foe) => {
      const words = (foe.name ?? "")
        .toLowerCase()
        .split(/[^\p{L}]+/u)
        .filter((word) => word.length > 3);
      return foe.id && words.some((word) => said.has(word)) ? [{ place: map.place, thing: foe.id, words }] : [];
    }),
  );
}

/** Whether a won fight was only with animals that happened on the party, where its quest waits for a fight with those who
 *  hold its place: three ticks in the nave were not the raiders' guard (Sonnet builder playtest, 2027-01-01). */
function strayFight(
  story: StoryScript,
  event: StoryEvent,
  world: Pick<StoryTurnWorld, "game" | "player" | "foe">,
): boolean {
  const named = foesMeant(story, event, world.game);
  if (named.length) {
    const won = (/^Defeated:\s*(.+)$/imu.exec(world.player ?? "")?.[1] ?? "").toLowerCase();
    return !named.some(
      (each) =>
        (each.place === world.foe?.place && each.thing === world.foe.thing) ||
        (!world.foe && each.words.some((word) => won.includes(word))),
    );
  }
  const flag = story.flags.find((each) => each.quest?.place && event.id.startsWith(`${each.id}-`));
  const foes = flag && world.game.world.places.find((each) => each.id === flag.quest!.place)?.foes;
  const beaten = foes && /^Defeated:\s*(.+)$/imu.exec(world.player ?? "")?.[1];
  if (!beaten) return false;
  const quest = flag.quest!;
  const meant = [foes.who, foes.boss, quest.title, quest.text, ...(quest.steps ?? [])].join(" ").toLowerCase();
  return beaten.split(/,\s*/u).every((each) => {
    const name = each
      .replace(/\s*\([^)]*\)/gu, "")
      .replace(/\s+\d+$/u, "")
      .trim();
    const last = ANIMAL.exec(name)?.[0]?.toLowerCase();
    return !!last && !new RegExp(`\\b${last.replace(/s$/u, "")}`, "u").test(meant);
  });
}

/** The world as a story turn reads it. */
export interface StoryTurnWorld {
  game: GameWorld;
  /** The Game Master's replies before this one in the whole game (earlier sessions' tags carried in first). */
  replies: readonly string[];
  /** How many there were (a session's carry counts the replies it stands for). */
  repliesBefore: number;
  /** The latest of them with anything in it (at a session's start, the last one of the session before),
   *  whose Game Master story tags are delivered this turn. */
  latest: string | null;
  /** What the walk and the visit this turn tells add to the world's ledger (their tags go before the
   *  reply), so an arrival they bring counts this very turn. */
  told: readonly WorldLedgerEntry[];
  /** The places the story's world has added (the Game Master's new places), so the party can be in one. */
  added?: ReadonlyArray<{ id: string; name: string; parentId: string }>;
  /** The world's day as this reply finds it, the walk's days included. */
  day: number;
  /** What this turn's player message says a fight ended in. */
  fight: StoryFightOutcome | null;
  /** The game tells its fights in the story (`narrated` combat style): the Engine starts and settles none. */
  narratedFights?: boolean;
  /** The game's clock, in minutes from its start (1.362), for what being in a place does over time. */
  clock?: number;
  /** Whether any of the party carries a shade lit (1.365), for an exposure `sparedByShade`. */
  shade?: boolean;
  /** What items' uses spent of story numbers in fights (1.359); those not yet recorded are, this turn. */
  spends?: readonly StorySpend[];
  /** What this turn's player message says a fight broke (1.316), by label. */
  broke?: readonly string[];
  /** The player's name, for a page the player speaks. */
  playerName?: string;
  /** The cells this turn's walk went over (a town visit's path, a map walk's path, the end cell included):
   *  a step event on one of them trips. */
  steps?: ReadonlyArray<{ place: string; x: number; y: number }>;
  /** The enemies of a hand-made map that the fight that ended was with (1.890). */
  foe?: { place: string; thing: string } | null;
  /** The doors and chests of hand-made maps the party opened since the last turn (1.889). */
  opened?: ReadonlyArray<{ place: string; thing: string }>;
  /** Every door and chest that stands open there, and every foe that is beaten, whenever that was: what a quest asks for
   *  is done when it was done before the quest came to it (Sonnet builder playtest, 2027-01-01). */
  done?: ReadonlyArray<{ place: string; thing: string }>;
  /** The game's ruleset items by id, for the items the story gives by id (1.343). */
  item?: StoryItemLabel;
  /** Rolls a skill check by the game's own rules (1.889). Left out, a check asked for waits. */
  roll?: (check: StoryCheckAsked) => StoryCheckRolled;
  /** Who travels with the party, by name (1.349): its party conditions hold by them. */
  party?: readonly string[];
  /** How many the party is (1.356): its player characters and the companions travelling with it. A
   *  story fight is started in its variant for this size. */
  partySize?: number;
  /** The hour, what groups think of the party and what it carries (1.888); the season is the turn's own to say. */
  facts?: Omit<StoryFacts, "season">;
  /** The player's message this turn, read with the latest reply for who and what is in the scene (1.348). */
  player?: string | null;
}

/** A skill check as the story asks for it (1.889). */
export type StoryCheckAsked = NonNullable<StoryFlag["check"]>;
export interface StoryCheckRolled {
  passed: boolean;
  /** The roll as the player sees it: its answered tags. */
  record?: string;
  /** The roll in words, for the Game Master. */
  said: string;
}

/** An option the player can take now (1.889): of a choice that is open, its own conditions met. */
export interface StoryOptionOpen {
  /** The choice's flag, and the event that plays the option. */
  choice: string;
  event: string;
  text: string;
}
export function storyOptionsOpen(
  story: StoryScript,
  flags: StoryState["flags"],
  party?: StoryParty,
): StoryOptionOpen[] {
  return story.flags.flatMap((flag) => {
    if (!flag.choice || flags[flag.id] !== STORY_ASKED) return [];
    return flag.choice.options.flatMap((option) => {
      const event = story.events.find((each) => each.id === `${flag.id}-${option.id}`);
      return event && storyConditionsHold(event.if, flags, party)
        ? [{ choice: flag.id, event: event.id, text: option.text }]
        : [];
    });
  });
}

/** The options the player is shown after a reply (1.889): the first open choice's, one choice at a time. */
export function storyChoiceShown(story: StoryScript, state: StoryState, party?: StoryParty): string[] {
  // A skill check asked for with it is rolled and told first (Sonnet builder playtest, 2027-01-01: the accusation had to
  // be made before the check of who lied was known).
  if (state.ended || story.flags.some((flag) => flag.check && state.flags[flag.id] === STORY_ASKED)) return [];
  const open = storyOptionsOpen(story, state.flags, party);
  return open.filter((option) => option.choice === open[0]!.choice).map((option) => option.text);
}

/** Whether a choice the Game Master's own reply brought about waits one reply: what its maker has told before it (a twist
 *  revealed, a scene) only reaches the Game Master with the next, so the truth came after the player had chosen (Sonnet
 *  builder playtest, 2027-01-02). */
export function storyChoiceWaits(story: StoryScript, reply: string): boolean {
  return readStoryLedger([reply]).some((entry) => {
    const event = entry.by !== "engine" && entry.event && story.events.find((each) => each.id === entry.event);
    if (!event) return false;
    const acts = event.do.filter((_, index) => !entry.acts || entry.acts.includes(index));
    // (what comes of a quest's open step is told to the Game Master beforehand, story-quests.ts: "Who should have the
    // book?" came a whole reply late for it, Sonnet builder playtest, 2027-01-02)
    const known = /^quest-.+-\d+$/u.test(event.id);
    const asks = acts.findIndex(
      (action) =>
        "set" in action &&
        action.value === STORY_ASKED &&
        story.flags.some((flag) => flag.id === action.set && flag.choice),
    );
    return acts.slice(0, Math.max(0, asks)).some((action) => ("tell" in action && !known) || "cutscene" in action);
  });
}

/** The question the shown choice asks, where its maker wrote one: the player only saw its answers (Sonnet builder playtest,
 *  2027-01-01). */
export function storyChoiceQuestion(story: StoryScript, state: StoryState, party?: StoryParty): string | undefined {
  if (!storyChoiceShown(story, state, party).length) return undefined;
  const first = storyOptionsOpen(story, state.flags, party)[0]!.choice;
  const text = story.flags.find((flag) => flag.id === first)?.choice?.text?.trim();
  // ("Zahra offers to guide you for 30 fals." stands over its answers as well as a question does)
  return text && /[.?!…]$/u.test(text) ? text : undefined;
}

export interface StoryTurn {
  /** The events this turn trips, in order. */
  tripped: string[];
  /** The Engine's own sheet commands this turn (1.362): what the places the party has been in did to it,
   *  applied with the reply's. */
  sheet: string;
  /** What the story does to the party's health this turn (1.889), as the Game Master's own `[mend:]` and `[hurt:]`, and
   *  `[harm:]` for health it costs: applied with the reply's. */
  body?: string;
  /** The hours it lets pass this turn (1.889). */
  hours?: number;
  /** Put before the reply: the trips' answered tags, the scenes shown as written, the world deeds. */
  prepend: string;
  /** The scenes shown as written, as the player sees them: told to the Game Master to follow on, and
   *  kept as written by any rewrite. */
  shown: string[];
  /** Those a reply can show as soon as it is written (`storyScenesAhead`): of an event it brought about itself. */
  ahead: string[];
  /** What the story asks of the Game Master this turn. */
  tells: string[];
  /** As `StoryTurnWorld.narratedFights`. */
  narratedFights?: boolean;
  /** Scenes for the Game Master to narrate this turn, each a list of beats. */
  beats: string[][];
  /** The story after this turn's trips: what the Game Master is told of its flags and directions. */
  state: StoryState;
  /** The reply this turn writes, and the game's clock at it (1.887). */
  now?: StoryMoment;
  /** The clocks that filled since the latest reply was written, by it or this turn's trips (1.342). */
  filled: Array<{ flag: string; title: string; text: string }>;
  /** Who of the world travels with the party, by person id (1.349). */
  party: string[];
  /** How many the party is, when known (1.360). */
  partySize?: number;
  /** What the world was like for its conditions (1.888). */
  facts?: StoryFacts;
  /** The season where the party is, and whether the story holds it there (1.351). */
  season: { season: WorldSeason; held: boolean };
  /** What people know that holds and is in the scene this turn (1.348), for the Game Master. */
  knowledge: Array<{ who?: string; text: string }>;
  /** The held ground this turn let go of (1.369), with what letting it go does to a fight still running
   *  on it: the server hands it to the fight director's release. */
  released?: StoryHeldGroundRelease;
  /** The exposures that bit this turn with a save (1.364): the Engine rolls each one for every member of
   *  the party off their sheet, then `storyExposureSaveOutcome` says what the failures cost. */
  saves: StoryExposureSave[];
}

/** Who travels with the party as a turn found it, for conditions read after it. */
export function storyTurnParty(turn: Pick<StoryTurn, "party" | "partySize" | "facts">): StoryParty {
  return Object.assign(new Set(turn.party), { partySize: turn.partySize, facts: turn.facts });
}

/** What letting held ground go does to a fight still running on it (1.369), its bonus read off the story. */
export interface StoryHeldGroundRelease {
  id: string;
  label?: string;
  felled: "die" | "down";
  owing?: { track?: string; bonus?: number };
}

/** What letting this held ground go does, its bonus read off these flags (1.369). */
function storyHeldGroundRelease(
  gone: StoryScript["heldGround"][number],
  flags: StoryState["flags"],
): StoryHeldGroundRelease {
  const bonus = gone.release?.owing?.bonus;
  const bonusNow = typeof bonus === "object" ? Number(flags[bonus.flag] ?? 0) || 0 : bonus;
  return {
    id: gone.id,
    ...(gone.label ? { label: gone.label } : {}),
    felled: gone.release?.felled ?? "die",
    ...(gone.release?.owing
      ? {
          owing: {
            ...((gone.release.owing.track ?? gone.marks?.[0]?.track)
              ? { track: gone.release.owing.track ?? gone.marks![0]!.track }
              : {}),
            ...(bonusNow !== undefined ? { bonus: bonusNow } : {}),
          },
        }
      : {}),
  };
}

/**
 * Whether what happened in a fight still running lets its held ground go there and then (1.369): the
 * story numbers its items' uses spent (1.359), the props it broke (1.316) and the `flags` events those
 * set off, as the next story turn will record them, read against the held ground's conditions. The
 * release when it no longer holds, else null. The party has not moved, so its place still holds.
 */
export function storyHeldGroundReleaseInFight(
  story: StoryScript,
  ledger: readonly StoryLedgerEntry[],
  fight: { spends?: readonly StorySpend[]; broken?: readonly string[]; party?: StoryParty },
): StoryHeldGroundRelease | null {
  const state = storyState(story, ledger);
  const held = state.held ? story.heldGround.find((each) => each.id === state.held) : undefined;
  if (!held) return null;
  const flags = { ...state.flags };
  storySpendsDue(story, ledger, fight.spends, flags);
  const fired = { ...state.fired };
  const broken = new Set((fight.broken ?? []).map((label) => label.trim().toLowerCase()));
  // A few passes, so a flags event set off by another's numbers is counted, as turns would.
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (const event of story.events) {
      if (!event.repeat && (fired[event.id] ?? 0) > 0) continue;
      const when = event.when;
      const happens =
        (when.on === "broke" && broken.has(when.prop.trim().toLowerCase())) || (when.on === "flags" && !event.repeat);
      if (!happens || !storyConditionsHold(event.if, flags, fight.party)) continue;
      fired[event.id] = (fired[event.id] ?? 0) + 1;
      if (applyActions(story, event, flags, fight.party).set.length) moved = true;
    }
    if (!moved) break;
  }
  // What the world is like (1.888) held as the fight began, and stays so while it lasts.
  const ownIf = held.if?.filter((condition) => !storyReadsWorld([condition]));
  return storyConditionsHold(ownIf, flags, fight.party) ? null : storyHeldGroundRelease(held, flags);
}

/** What Held Ground means, for the Game Master (1.366). In a game that tells its fights in the story, no
 *  fight of the Engine's keeps it. */
export function storyHeldGroundText(held: StoryScript["heldGround"][number], narratedFights = false): string {
  return `${held.label ?? "Held Ground"}: nobody dies here. Anyone who drops to zero health in a fight is felled instead (out of it, stable, never dying), and gets up again later unless reaped${held.condition ? `. Felled characters are ${held.condition}` : ""}${held.marks?.length ? `; each felled character takes ${held.marks.map((mark) => `${mark.by} ${mark.track}`).join(" and ")}` : ""}.${narratedFights ? "" : " The Engine applies this in fights."}`;
}

/** The held ground a fight is fought on, from what the story recorded (1.366): what the fight director
 *  takes as its `heldGround` (1.323). Null when death is not held where the party is. */
export function storyHeldGroundNow(
  story: StoryScript,
  state: Pick<StoryState, "held">,
): { label?: string; condition?: string; marks?: Array<{ track: string; by: number }> } | null {
  const held = state.held ? story.heldGround.find((each) => each.id === state.held) : undefined;
  if (!held) return null;
  return {
    ...(held.label ? { label: held.label } : {}),
    ...(held.condition ? { condition: held.condition } : {}),
    ...(held.marks ? { marks: held.marks.map((mark) => ({ ...mark })) } : {}),
  };
}

/** One exposure's bites this turn, owed a save by each of the party (1.364). */
export interface StoryExposureSave {
  exposure: string;
  /** What it is called in a tell. */
  label: string;
  /** How many times it bit since the last reply: a save for each. */
  times: number;
  hours: number;
  save: string;
  difficulty: number;
  against?: { conditions?: string[]; damage?: string[] };
  tracks: Array<{ track: string; by: number; upTo?: number }>;
  applies: string[];
  tell?: string;
}

/** What one member's saves came to: how many of `times` they failed, and the totals they rolled. */
export interface StoryExposureSaveRoll {
  who: string;
  failed: number;
  totals: number[];
}

const sheetValue = (value: string) => value.replace(/["[\]]/g, "");

/** What an exposure's saves cost the party (1.364): for each member who failed any, their tracks moved by
 *  each failure (stopped where `upTo` says) and its conditions put on; and the tell for the Game Master. */
export function storyExposureSaveOutcome(
  bite: StoryExposureSave,
  rolls: readonly StoryExposureSaveRoll[],
): { sheet: string[]; tell: string } {
  const sheet: string[] = [];
  for (const roll of rolls) {
    if (roll.failed <= 0) continue;
    const who = sheetValue(roll.who);
    for (const moved of bite.tracks)
      sheet.push(
        `[sheet: who="${who}" op="track" track="${sheetValue(moved.track)}" by="${moved.by * roll.failed}"${moved.upTo !== undefined ? ` upto="${moved.upTo}"` : ""}]`,
      );
    for (const condition of bite.applies)
      sheet.push(`[sheet: who="${who}" op="condition" condition="${sheetValue(condition)}" state="on"]`);
  }
  const each = rolls.map(
    (roll) =>
      `${roll.who} ${roll.failed === 0 ? "saved" : roll.failed === roll.totals.length ? "failed" : `failed ${roll.failed} of ${roll.totals.length}`} (${roll.totals.join(", ")})`,
  );
  const tell = `${bite.label} has affected the party ${bite.times === 1 ? "one more time" : `${bite.times} more times`} since the last reply (every ${bite.hours} hour${bite.hours === 1 ? "" : "s"} there), and the Engine rolled each member's ${bite.save} save against ${bite.difficulty}${bite.times === 1 ? "" : " each time"}: ${each.length ? each.join("; ") : "nobody had a sheet to roll on"}. ${sheet.length ? "The Engine has marked the effects on the sheets of those who failed." : "Nobody failed."}${bite.tell ? ` ${bite.tell}` : ""}`;
  return { sheet, tell };
}

const STORY_TRIPS_A_TURN = 32;
const recordValue = (value: boolean | number) => String(value);

/** The tag a trip is recorded in: what it set and showed, so the fold never replays the script. */
function storyRecord(
  entry: {
    event?: string;
    flag?: string;
    set: Array<[string, boolean | number]>;
    show: string[];
    fight?: string;
    ending?: string;
    music?: string | null;
    seasons?: Array<[string, WorldSeason | null]>;
    acts?: number[];
    spend?: string;
    exposure?: { id: string; since: number | null; bitten: number };
    held?: string | null;
    lasts?: StoryLedgerEntry["lasts"];
  },
  by?: "engine",
) {
  const parts = [
    ...(entry.event ? [`event="${entry.event}"`] : []),
    ...(entry.held !== undefined ? [`held="${entry.held ?? ""}"`] : []),
    ...(entry.exposure
      ? [`exposure="${entry.exposure.id}" since="${entry.exposure.since ?? ""}" bitten="${entry.exposure.bitten}"`]
      : []),
    ...(entry.lasts
      ? [`lasts="${entry.lasts.id}" since="${entry.lasts.since?.clock ?? ""}" turn="${entry.lasts.since?.turn ?? ""}"`]
      : []),
    ...(entry.spend ? [`spend="${entry.spend}"`] : []),
    ...(entry.flag ? [`flag="${entry.flag}"`] : []),
    ...(entry.fight ? [`fight="${entry.fight}"`] : []),
    ...(entry.ending ? [`ending="${entry.ending}"`] : []),
    ...(entry.music !== undefined ? [`music="${entry.music ?? ""}"`] : []),
    ...(entry.seasons?.length
      ? [`seasons="${entry.seasons.map(([place, season]) => `${place}=${season ?? ""}`).join(";")}"`]
      : []),
    ...(entry.set.length
      ? [`set="${entry.set.map(([flag, value]) => `${flag}=${recordValue(value)}`).join(";")}"`]
      : []),
    ...(entry.show.length ? [`show="${entry.show.join(";")}"`] : []),
    ...(entry.acts ? [`acts="${entry.acts.join(";")}"`] : []),
    ...(by ? [`by="${by}"`] : []),
    `result="ok"`,
  ];
  return `[story: ${parts.join(" ")}]`;
}

/** An event's flag changes and reveals against these flag values (applied to them). A sum that is no
 *  longer a number a record can hold is left as it was; a number is kept within its flag's bounds (1.358).
 *  An action with conditions is done only when they hold as the event reaches it, its earlier actions
 *  done (1.358): which were done is recorded, and `done` is the event with only them. */
function applyActions(story: StoryScript, event: StoryEvent, flags: StoryState["flags"], party?: StoryParty) {
  const declared = new Map(story.flags.map((flag) => [flag.id, flag]));
  const set: Array<[string, boolean | number]> = [];
  const show: string[] = [];
  let fight: string | undefined;
  let ending: string | undefined;
  let music: string | null | undefined;
  const seasons: Array<[string, WorldSeason | null]> = [];
  let branches = event.do.some((action) => action.if !== undefined);
  const joined = new Set<string>();
  const acts: number[] = [];
  for (const [index, action] of event.do.entries()) {
    if (action.if && !storyConditionsHold(action.if, flags, party)) continue;
    // Somebody who never joined cannot leave: the player was asked to remove a stranger from the party (Sonnet builder
    // playtest, 2027-01-01).
    if ("dismiss" in action && party?.known && !party.has(action.dismiss) && !joined.has(action.dismiss)) {
      branches = true;
      continue;
    }
    if ("recruit" in action) joined.add(action.recruit);
    acts.push(index);
    if ("music" in action) music = action.music;
    if ("season" in action)
      seasons.push([`${action.season.place ?? "*"}${action.season.over ? STORY_SEASON_OVER : ""}`, action.season.to]);
    if ("fight" in action) fight ??= action.fight;
    if ("ending" in action) ending ??= action.ending;
    if ("set" in action) {
      const flag = declared.get(action.set);
      const value = typeof action.value === "number" ? storyBounded(flag, action.value) : action.value;
      flags[action.set] = value;
      set.push([action.set, value]);
    } else if ("add" in action && declared.get(action.add)?.kind === "number") {
      const next = storyBounded(declared.get(action.add), Number(flags[action.add] ?? 0) + action.amount);
      if (!Number.isFinite(next)) continue;
      flags[action.add] = next;
      set.push([action.add, next]);
    } else if ("show" in action) {
      show.push(action.show);
    }
  }
  return {
    set,
    show,
    done: branches ? { ...event, do: acts.map((index) => event.do[index]!) } : event,
    ...(branches ? { acts } : {}),
    ...(fight ? { fight } : {}),
    ...(ending ? { ending } : {}),
    ...(music !== undefined ? { music } : {}),
    ...(seasons.length ? { seasons } : {}),
  };
}

/** The label of a ruleset item by its id, while the game's ruleset offers it (1.343). */
export type StoryItemLabel = (ref: string) => string | undefined;

/** An item the story gives, as an inventory tag for the reply's inventory to answer like the Game
 *  Master's; or why it cannot be given: an id the game's ruleset does not offer. */
function storyGiveTag(
  give: Extract<StoryAction, { give: unknown }>["give"],
  label: StoryItemLabel | undefined,
  does: "add" | "remove" = "add",
) {
  const items = storyGiveItems(give);
  // The first the ruleset offers (1.370): an id, or a bare entry id in whichever catalog has it; else the
  // first by name. A lone bare id the ruleset has not is a name.
  const found = items.find((each) => (storyIsRef(each) || storyIsBareEntry(each)) && label?.(each));
  const byName =
    items.find((each) => !storyIsRef(each) && !storyIsBareEntry(each)) ?? items.find((each) => !storyIsRef(each));
  const named = found ? label!(found) : byName?.trim();
  if (!named) return { refused: items.join("|"), tag: undefined };
  const clean = (text: string) => text.replace(/["[\]]/g, "");
  const parts = [
    `action="${does}"`,
    `item="${clean(named)}"`,
    `count="${give.count ?? 1}"`,
    ...(give.who ? [`who="${clean(give.who)}"`] : []),
    ...(give.summary && !found ? [`summary="${clean(give.summary)}"`] : []),
    // The Experience's own gift: an item only a checked source may add is still given by it.
    ...(does === "add" ? [`source="story"`] : []),
  ];
  return { tag: `[inventory: ${parts.join(" ")}]`, refused: undefined };
}

/** What an event's give, move and fight actions put in the reply, as tags its own pipeline answers. */
function storyActionTags(
  game: GameWorld,
  event: StoryEvent,
  label: StoryItemLabel | undefined,
  player: string | undefined,
): { tags: string[]; refusedItems: string[] } {
  const tags: string[] = [];
  const refusedItems: string[] = [];
  for (const action of event.do) {
    if ("give" in action) {
      const given = storyGiveTag(action.give, label);
      if (given.tag) tags.push(given.tag);
      else if (given.refused) refusedItems.push(given.refused);
    } else if ("take" in action) {
      const taken = storyGiveTag(action.take, label, "remove");
      if (taken.tag) tags.push(taken.tag);
      else if (taken.refused) refusedItems.push(taken.refused);
    } else if ("earn" in action) {
      const clean = (text: string) => text.replace(/["[\]]/g, "");
      const who = action.earn.who ? ` who="${clean(action.earn.who)}"` : "";
      // "-30 fals" is paid (1.980): it was refused, and the guide came along for nothing (Sonnet builder playtest, 2027-01-02).
      const amount = clean(action.earn.amount).trim();
      const paid = /^[-\u2212]\s*(?=\d)/u.exec(amount)?.[0];
      tags.push(`[inventory: action="${paid ? "pay" : "earn"}" amount="${amount.slice(paid?.length ?? 0)}"${who}]`);
    } else if ("move" in action) {
      const place = game.world.places.find((each) => each.id === action.move);
      if (place) tags.push(`[place: name="${place.name.replace(/["[\]]/g, "")}"]`);
    } else if ("open" in action) {
      const place = game.world.places.find((each) => each.id === action.open);
      if (place) tags.push(`[map: reveal name="${place.name.replace(/["[\]]/g, "")}"]`);
    } else if ("fight" in action) {
      tags.push("[state: combat]");
    } else if ("recruit" in action || "dismiss" in action) {
      // The party's own tag, answered as the Game Master's is: the Experience's companion joins with its sheet.
      const person = storyPerson(game, "recruit" in action ? action.recruit : action.dismiss);
      if (person?.named) {
        const change = "recruit" in action ? "add" : "remove";
        tags.push(`[party_change: character="${person.name.replace(/["[\]]/g, "")}" change="${change}"]`);
      }
    } else if (storyChangeKind(action)) {
      const { tag } = storyChangeTold(game, action as StoryChange, (id) => storyPerson(game, id), player);
      if (tag) tags.push(tag);
    }
  }
  return { tags, refusedItems };
}

/** A story fight's opponents, one by one (1.343): each creature as many times as it counts, called by its
 *  own name in the fight (numbered when there are several), `creature` the bestiary's name for it (`label`
 *  reads an id; a creature by name is its own). An id the bestiary doesn't have is refused, never made
 *  up: its opponents are left out and the id is listed in `refused`, for the caller to report. */
export function storyFightRoster(
  fight: StoryFight,
  label: (creature: string) => string | undefined = () => undefined,
): { opponents: StoryFightOpponent[]; refused: string[] } {
  const refused = new Set<string>();
  const opponents = fight.creatures.flatMap((each) => {
    const creature = storyIsRef(each.creature) ? label(each.creature) : each.creature;
    if (creature === undefined) {
      refused.add(each.creature);
      return [];
    }
    const base = each.name ?? creature;
    return Array.from({ length: each.count }, (_, index) => ({
      name: each.count > 1 ? `${base} ${index + 1}` : base,
      creature,
      ...(each.adjust ? { adjust: structuredClone(each.adjust) } : {}),
    }));
  });
  return { opponents, refused: [...refused] };
}

/** One opponent of a story fight, as its roster names it (1.343), with how the fight adjusts it (1.363). */
export interface StoryFightOpponent {
  name: string;
  creature: string;
  adjust?: StoryFightAdjust;
}

/** What a story fight changes of a creature (1.363, 1.371), with what it changes from a party level up. */
export interface StoryFightAdjustAt {
  legendaryResistance?: number;
  maxHp?: number;
  calls?: Array<{ action: string; creature: string }>;
}
export interface StoryFightAdjust extends StoryFightAdjustAt {
  levels?: Array<StoryFightAdjustAt & { from: number }>;
}

/** A creature's adjust for a party this high (1.371): each level reached laid over the last, a call to
 *  the same action replaced. A party level not known reads the creature's own adjust alone. */
export function storyFightAdjustAt(
  adjust: StoryFightAdjust,
  partyLevel: number | null | undefined,
): StoryFightAdjustAt {
  const at: StoryFightAdjustAt = {
    ...(adjust.legendaryResistance !== undefined ? { legendaryResistance: adjust.legendaryResistance } : {}),
    ...(adjust.maxHp !== undefined ? { maxHp: adjust.maxHp } : {}),
    ...(adjust.calls ? { calls: adjust.calls.map((call) => ({ ...call })) } : {}),
  };
  for (const level of adjust.levels ?? []) {
    if (!partyLevel || partyLevel < level.from) break;
    if (level.legendaryResistance !== undefined) at.legendaryResistance = level.legendaryResistance;
    if (level.maxHp !== undefined) at.maxHp = level.maxHp;
    for (const call of level.calls ?? []) {
      const same = (each: { action: string }) => each.action.trim().toLowerCase() === call.action.trim().toLowerCase();
      at.calls = [...(at.calls ?? []).filter((each) => !same(each)), { ...call }];
    }
  }
  return at;
}

/** How a story fight adjusts an opponent, for the Game Master (1.363): "Legendary Resistance 1, 40 HP". */
export function storyFightAdjustText(adjust: StoryFightAdjust | undefined): string {
  if (!adjust) return "";
  const said = (at: StoryFightAdjustAt) =>
    [
      ...(at.legendaryResistance !== undefined ? [`Legendary Resistance ${at.legendaryResistance}`] : []),
      ...(at.maxHp !== undefined ? [`${at.maxHp} HP`] : []),
      ...(at.calls ?? []).map((call) => `${call.action} calls ${call.creature}`),
    ].join(", ");
  return [said(adjust), ...(adjust.levels ?? []).map((level) => `from party level ${level.from}: ${said(level)}`)]
    .filter(Boolean)
    .join("; ");
}

/** The sizes a variant is for, lowest and highest (an open range's highest is any). */
function storyPartyRange(party: number | { min: number; max?: number }): [number, number] {
  return typeof party === "number" ? [party, party] : [party.min, party.max ?? Number.POSITIVE_INFINITY];
}

/** The fight as a party this size fights it (1.356): its variant for the size, else itself. */
export function storyFightForParty(fight: StoryFight, size: number | null | undefined): StoryFight {
  if (!size || !fight.variants?.length) return fight;
  const variant = fight.variants.find((each) => {
    const [min, max] = storyPartyRange(each.party);
    return size >= min && size <= max;
  });
  if (!variant) return fight;
  return {
    ...fight,
    creatures: variant.creatures,
    ...(variant.battlefield ? { battlefield: variant.battlefield } : {}),
    ...(variant.note ? { note: variant.note } : {}),
    forParty: size,
  };
}

/** An ending as the player is shown it (1.343). */
export function storyEndingOf(
  story: StoryScript,
  id: string,
): { id: string; title: string; epilogue: string } | undefined {
  const ending = story.endings.find((each) => each.id === id);
  return ending ? { id: ending.id, title: ending.title, epilogue: ending.epilogue } : undefined;
}

/** The script's fight a reply started (1.343): the latest one its story tags recorded. */
export function storyFightIn(story: StoryScript, reply: string | null | undefined): StoryFight | null {
  if (!reply) return null;
  const id = readStoryLedger([reply])
    .flatMap((entry) => (entry.fight ? [entry.fight] : []))
    .at(-1);
  return story.fights.find((fight) => fight.id === id) ?? null;
}

/** A matcher for a person's full name, whole words only. */
function fullName(name: string): RegExp {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, "iu");
}

/** A person's words without the quotation marks their writer put around them, which the line has already (Sonnet builder
 *  playtest, 2026-12-31: they showed as a second pair). */
const cutsceneSays = (text: string): string =>
  text
    .trim()
    .replace(/^["“]([^"“”]*)["”]$/u, "$1")
    // One line of the story: a line break would end it.
    .replace(/\s*\n\s*/g, " ")
    // A quotation inside the line keeps its double marks, as curly ones: straight ones would end the line.
    .replace(/"([^"]*)"/g, "“$1”")
    .replace(/"/g, "'");

/** A scene shown as written, in the narration's own grammar: narration lines as they are, a person's
 *  words as their line with their expression. Names are the world's, never the script's, and keep no
 *  brackets. */
function storyPages(
  game: GameWorld,
  cutscene: Extract<StoryCutscene, { kind: "pages" }>,
  playerName: string | undefined,
  /** The flags and who travels with the party as it is shown: a page with conditions only while they
   *  hold (1.358). */
  flags: StoryState["flags"],
  party: StoryParty,
): string {
  const lines = cutscene.background ? [`[bg: ${cutscene.background}]`] : [];
  for (const page of cutscene.pages) {
    if (page.if && !storyConditionsHold(page.if, flags, party)) continue;
    const speaker =
      page.speaker === STORY_PLAYER
        ? playerName?.trim()
        : page.speaker
          ? storyPerson(game, page.speaker)?.name
          : undefined;
    const name = speaker?.replace(/[[\]":]/g, "").trim();
    if (!name) {
      lines.push(page.text);
      continue;
    }
    lines.push(`[${name}] [main] [${page.expression ?? "neutral"}]: "${cutsceneSays(page.text)}"`);
  }
  return lines.join("\n\n");
}

/** A world deed an event does, as a world tag for the world's ledger to answer like the Game Master's. */
function storyWorldTag(game: GameWorld, deed: Extract<StoryAction, { world: unknown }>["world"]): string {
  const place = deed.place ? game.world.places.find((each) => each.id === deed.place)?.name : undefined;
  const parts = [
    `deed="${deed.deed}"`,
    ...(deed.group ? [`group="${deed.group}"`] : []),
    ...(deed.with ? [`with="${deed.with}"`] : []),
    ...(place ? [`place="${place.replace(/["[\]]/g, "")}"`] : []),
    ...(deed.who ? [`who="${deed.who}"`] : []),
  ];
  return `[world: ${parts.join(" ")}]`;
}

/** What an item's use spent of a story number in a fight (Capability API 1.359): kept with the game until
 *  a turn records it, by its id, so it is recorded once whatever is regenerated. */
export interface StorySpend {
  id: string;
  flag: string;
  add: number;
  /** What was used, for the Game Master. */
  label?: string;
  /** Nothing an item did: the player gave a quest up (1.888). Not told. */
  quiet?: true;
}

/** The spends these replies have not recorded yet, each as the record it is written as, applied to the
 *  flags in order (each kept within its flag's bounds). */
export function storySpendsDue(
  story: StoryScript,
  ledger: readonly StoryLedgerEntry[],
  spends: readonly StorySpend[] | undefined,
  flags: StoryState["flags"],
): Array<{ spend: StorySpend; record: string; entry: StoryLedgerEntry }> {
  const recorded = new Set(ledger.flatMap((entry) => (entry.spend ? [entry.spend] : [])));
  const declared = new Map(story.flags.map((flag) => [flag.id, flag]));
  const due: Array<{ spend: StorySpend; record: string; entry: StoryLedgerEntry }> = [];
  for (const spend of spends ?? []) {
    const flag = declared.get(spend.flag);
    if (recorded.has(spend.id) || flag?.kind !== "number") continue;
    recorded.add(spend.id);
    const next = storyBounded(flag, Number(flags[spend.flag] ?? 0) + spend.add);
    if (!Number.isFinite(next)) continue;
    flags[spend.flag] = next;
    const entry: StoryLedgerEntry = { set: [[spend.flag, next]], show: [], spend: spend.id, by: "engine" };
    due.push({ spend, entry, record: storyRecord({ flag: spend.flag, ...entry }, "engine") });
  }
  return due;
}

/** The bodies of the `[sheet: ...]` tags in a reply, read in one pass: a regex here backtracks on unclosed tags. */
function sheetTagBodies(text: string): string[] {
  const opening = /\[sheet:/gi;
  const bodies: string[] = [];
  for (let found = opening.exec(text); found; found = opening.exec(text)) {
    const end = text.indexOf("]", opening.lastIndex);
    // No later tag can close either.
    if (end < 0) break;
    bodies.push(text.slice(opening.lastIndex, end));
    opening.lastIndex = end + 1;
  }
  return bodies;
}

/** What a reply itself can bring about, with nothing the player does after it. */
const STORY_TOLD_TRIGGERS: ReadonlySet<StoryEvent["when"]["on"]> = new Set([
  "arrive",
  "leave",
  "meet",
  "deed",
  "flags",
  "gm",
]);

/**
 * The scenes this reply has brought about (the party came to the place, met the person, or the Game Master marked the
 * event), to be shown at its end. They used to wait for the next turn, so an arrival's scene played after the party had
 * been told of the place and had moved on (Sonnet builder playtest, 2026-12-31). The next turn still trips the event and
 * does everything else it does; `storyTurn` sees that the scene has been shown.
 */
export function storyScenesAhead(
  story: StoryScript,
  world: Omit<StoryTurnWorld, "latest" | "told" | "fight">,
  reply: string,
): string[] {
  if (!story.cutscenes.some((cutscene) => cutscene.kind === "pages")) return [];
  return storyTurn(story, {
    ...world,
    replies: [...world.replies, reply],
    repliesBefore: world.repliesBefore + 1,
    latest: reply,
    told: [],
    fight: null,
  }).ahead.filter((pages) => !reply.includes(pages));
}

/** Whether a place of the world lies out in the land by the settlement it belongs to, and not in it. */
function worldOutInTheLandOf(game: GameWorld, placeId: string, settlementId: string): boolean {
  const place = game.world.places.find((each) => each.id === placeId);
  const town = game.world.places.find((each) => each.id === settlementId);
  return !!place && town?.rank !== undefined && worldOutInTheLand(place, town);
}

/** A sentence that names somebody who isn't there: awaited, missed, written or talked about (Sonnet builder playtest,
 *  2027-01-01: "Word in the lane is that Rupert Vane has not yet come down" counted as meeting Vane). */
const SPOKEN_OF_ONLY = new RegExp(
  [
    String.raw`(?:\bnot|n['’]t|\bnever)\s+(?:yet\s+|been\s+|even\s+)*(?:c[ao]me|arrived?|appear(?:ed)?|shown?|returned?|seen|here|there|in\b|home|among|present|down|back)`,
    String.raw`\bno (?:sign|trace|word|sight) of\b|\bnowhere to be (?:seen|found)\b|\b(?:is|are|was|were|remains?) (?:away|absent|missing|gone|elsewhere|expected)\b`,
    // what is still to come ("Kagami will wait at Fox Bridge, seven days hence" on a notice met nobody: Sonnet builder
    // playtest, 2027-01-01)
    String.raw`\b(?:will|shall) (?:be )?(?:wait(?:ing)?|meet|stand|come|arrive|return|fight|face|there|here)\b`,
    String.raw`\b(?:hours?|days?|nights?|weeks?) (?:hence|from now)\b`,
    String.raw`\bword (?:is|has it|in the)\b|\brumou?rs?\b|\b(?:they|people|locals|villagers|folk) say\b|\b(?:is|are) said to\b`,
  ].join("|"),
  "iu",
);
/** A name as what is asked for, looked for or spoken of: "asks about Rupert Vane" puts nobody there, while in "Vane waits
 *  for you" the one waiting stays. */
const ONLY_NAMED =
  /\b(?:(?:letter|note|message|portrait|photograph|picture|painting|statue|name|thought|memory|mention|news|talk|orders?|signature) (?:from|of|by)|signed by|belong(?:s|ed) to|(?:look(?:s|ed|ing)?|search(?:es|ed|ing)?|wait(?:s|ed|ing)?|ask(?:s|ed|ing)?|send(?:s|ing)?|sent) (?:for|after|about)|(?:speaks?|spoke|talks?|talked|tells?|told|thinks?|thought|hears?|heard) (?:\w+ )?(?:of|about)|mention(?:s|ed|ing)?|remembers?)\s+(?:\p{Ll}[\p{L}'’]*\s+){0,2}\p{Lu}[\p{L}'’-]*(?:\s+\p{Lu}[\p{L}'’-]*)*/gu;

/**
 * This turn of a story: what the Game Master tripped in the latest reply is delivered (its scenes and
 * what it asks), then the events the Engine sees happen trip, in the script's order, each once unless
 * it repeats, at most once a turn, 32 at most. The replies are read in order, so the story knows where
 * the party is and when it came in, when each event last happened, and what the latest reply named and
 * did. Deterministic: a regeneration of the same reply finds the same turn.
 */
export function storyTurn(story: StoryScript, world: StoryTurnWorld): StoryTurn {
  const { game } = world;
  const events = new Map(story.events.map((event) => [event.id, event]));
  const cutscenes = new Map(story.cutscenes.map((cutscene) => [cutscene.id, cutscene]));

  // Where places are: the world's (by any name they went by) and the ones the story added.
  const parents = new Map<string, string | null | undefined>(
    game.world.places.map((place) => [place.id, place.parentId]),
  );
  for (const added of world.added ?? []) parents.set(added.id, added.parentId);
  const placeOf = (name: string): string | null =>
    worldPlaceNamed(game.world.places, name)?.id ??
    world.added?.find((place) => place.name.trim().toLowerCase() === name.trim().toLowerCase())?.id ??
    null;
  const inside = (placeId: string | null, target: string) => {
    for (let at = placeId ?? undefined, hops = 0; at && hops < 64; hops++) {
      if (at === target) return true;
      const up = parents.get(at) ?? undefined;
      // A tomb two hours out in the land is not at the oasis it belongs to (Sonnet builder playtest, 2027-01-02: "arrive at
      // the oasis" was done by going to the tomb).
      if (up === target && worldOutInTheLandOf(game, at, up)) return false;
      at = up;
    }
    return false;
  };

  // The replies in order, then this turn's walk and visit: where the party was, and when it came into
  // each place an event waits for; when each event last happened; whether a repeating flags event's
  // conditions have been false since.
  const facts: StoryFacts = { ...world.facts };
  const party = storyPartyOf(game, story, world.party, world.partySize, facts);
  const targets = new Set(story.events.flatMap((event) => (event.when.on === "arrive" ? [event.when.place] : [])));
  const rising = story.events.filter((event) => event.repeat && event.when.on === "flags");
  let at: string | null = game.world.startId ?? null;
  const cameIn = new Map<string, number>();
  for (const target of targets) if (inside(at, target)) cameIn.set(target, -1);
  // When the party last left each place a leave event waits for (1.358).
  const exits = new Set(story.events.flatMap((event) => (event.when.on === "leave" ? [event.when.place] : [])));
  const wentOut = new Map<string, number>();
  const goTo = (next: string | null, index: number) => {
    for (const target of targets) if (inside(next, target) && !inside(at, target)) cameIn.set(target, index);
    for (const place of exits) if (inside(at, place) && !inside(next, place)) wentOut.set(place, index);
    at = next;
  };
  const lastHappened = new Map<string, number>();
  const ledger: StoryLedgerEntry[] = [];
  let flagsSoFar = storyState(story, []).flags;
  const risen = new Map(rising.map((event) => [event.id, !storyConditionsHold(event.if, flagsSoFar, party)]));
  // Since which reply a quest has waited for its meetings and deeds. One from before does not count: the keeper met on
  // the first day would take the lamp while the party still stood in the cave with it (live playtest, 2026-12-31).
  const awaited = story.events.filter(
    (event) => (event.when.on === "meet" || event.when.on === "deed") && QUEST_STEP_EVENT.test(event.id),
  );
  const awaitedSince = new Map<string, number>();
  const awaitFrom = (index: number) => {
    for (const event of awaited) {
      if (!storyConditionsHold(event.if, flagsSoFar, party)) awaitedSince.delete(event.id);
      else if (!awaitedSince.has(event.id)) awaitedSince.set(event.id, index);
    }
  };
  awaitFrom(0);
  // Where this turn's walk set out from and came to (1.349).
  let setOutFrom: string | null = null;
  // The flags as they stood before the Game Master's own tags in the latest reply, so a clock they or this
  // turn's trips fill is told once.
  let flagsBeforeLatest = flagsSoFar;
  const segments = [
    ...world.replies.map((reply) => ({ world: readWorldLedger([reply]), reply })),
    { world: world.told, reply: "" },
  ];
  segments.forEach((segment, index) => {
    if (world.latest !== null && index < world.replies.length && segment.reply === world.latest) {
      // Its Engine trips were told in the turn they happened; only the Game Master's own are news.
      const engine = readStoryLedger([segment.reply]).filter((entry) => entry.by === "engine");
      flagsBeforeLatest = storyState(story, [...ledger, ...engine]).flags;
    }
    if (index === world.replies.length) setOutFrom = at;
    for (const entry of segment.world) {
      if (entry.at === undefined) continue;
      goTo(placeOf(entry.at), index);
    }
    const entries = readStoryLedger([segment.reply]);
    if (!entries.length) return;
    ledger.push(...entries);
    for (const entry of entries) if (entry.event) lastHappened.set(entry.event, index);
    flagsSoFar = storyState(story, ledger).flags;
    awaitFrom(index);
    for (const event of rising) {
      if (entries.some((entry) => entry.event === event.id)) risen.set(event.id, false);
      if (!storyConditionsHold(event.if, flagsSoFar, party)) risen.set(event.id, true);
    }
  });

  // What items' uses spent in fights since (1.359), recorded first, so this turn's events read it.
  const spent = storySpendsDue(story, ledger, world.spends, { ...storyState(story, ledger).flags });
  ledger.push(...spent.map((each) => each.entry));
  const state = storyState(story, ledger);
  // Where this turn leaves the party, before its own moves.
  facts.season = storySeasonAt(story, state.seasons, game, at, world.day).season;
  const flags = { ...state.flags };
  const fired = { ...state.fired };
  const shownFlags = new Set(state.shown);
  const prepend: string[] = [];
  const shown: string[] = [];
  const ahead: string[] = [];
  const tells: string[] = [];
  const beats: string[][] = [];
  const tripped: string[] = [];
  prepend.push(...spent.map((each) => each.record));
  for (const { spend, entry } of spent) {
    // A quest given up is its own event's to tell (1.888).
    if (spend.quiet) continue;
    const flag = story.flags.find((each) => each.id === spend.flag);
    const name = flag?.clock?.title ?? flag?.quest?.title ?? spend.flag;
    tells.push(
      `${spend.label ? `Using ${spend.label}` : "An item's use"} ${spend.add < 0 ? "cost the party" : "gave the party"} ${Math.abs(spend.add)} of ${name}; ${name} is now ${entry.set[0]![1]}.`,
    );
  }
  // What being where the party is has done to it since it came (1.362), on the game's clock.
  const sheet: string[] = [];
  /** Tags on the party's own health (1.889), and the hours the story lets pass. */
  const body: string[] = [];
  let hours = 0;
  const saves: StoryExposureSave[] = [];
  if (world.clock !== undefined && story.exposures.length) {
    const running = { ...(state.exposures ?? {}) };
    for (const exposure of story.exposures) {
      const now = running[exposure.id];
      const there =
        inside(at, exposure.place) &&
        storyConditionsHold(exposure.if, flags, party) &&
        !(exposure.sparedByShade && world.shade);
      let record: { id: string; since: number | null; bitten: number } | null = null;
      if (there && !now) record = { id: exposure.id, since: world.clock, bitten: 0 };
      else if (!there && now) record = { id: exposure.id, since: null, bitten: 0 };
      else if (there && now) {
        const due = Math.floor(Math.max(0, world.clock - now.since) / (exposure.hours * 60)) - now.bitten;
        if (due > 0) {
          record = { id: exposure.id, since: now.since, bitten: now.bitten + due };
          const place = game.world.places.find((each) => each.id === exposure.place)?.name ?? exposure.place;
          if (exposure.save) {
            // A save is rolled off each member's own sheet, which only the Engine's sheet pass has.
            saves.push({
              exposure: exposure.id,
              label: exposure.label ?? `Being in ${place}`,
              times: due,
              hours: exposure.hours,
              save: exposure.save.save,
              difficulty: exposure.save.difficulty,
              ...(exposure.save.against ? { against: exposure.save.against } : {}),
              tracks: exposure.tracks ?? [],
              applies: exposure.applies ?? [],
              ...(exposure.tell ? { tell: exposure.tell } : {}),
            });
          } else {
            for (const moved of exposure.tracks ?? [])
              sheet.push(
                `[sheet: who="party" op="track" track="${moved.track}" by="${moved.by * due}"${moved.upTo !== undefined ? ` upto="${moved.upTo}"` : ""}]`,
              );
            for (const condition of exposure.applies ?? [])
              sheet.push(`[sheet: who="party" op="condition" condition="${condition}" state="on"]`);
            tells.push(
              `${exposure.label ?? `Being in ${place}`} has affected the party ${due === 1 ? "one more time" : `${due} more times`} since the last reply (every ${exposure.hours} hour${exposure.hours === 1 ? "" : "s"} there), and the Engine has recorded the effect on each of their sheets.${exposure.tell ? ` ${exposure.tell}` : ""}`,
            );
          }
        }
      }
      if (!record) continue;
      ledger.push({ exposure: record, by: "engine", set: [], show: [] });
      prepend.push(storyRecord({ exposure: record, set: [], show: [] }, "engine"));
    }
  }
  // Whether death is held where the party is (1.366), recorded as it comes and goes.
  let released: StoryHeldGroundRelease | undefined;
  if (story.heldGround.length) {
    const holding =
      story.heldGround.find(
        (each) => (each.place === undefined || inside(at, each.place)) && storyConditionsHold(each.if, flags, party),
      ) ?? null;
    const was = storyState(story, ledger).held ?? null;
    if ((holding?.id ?? null) !== was) {
      const gone = was ? story.heldGround.find((each) => each.id === was) : undefined;
      if (gone) released = storyHeldGroundRelease(gone, flags);
      ledger.push({ held: holding?.id ?? null, by: "engine", set: [], show: [] });
      prepend.push(storyRecord({ held: holding?.id ?? null, set: [], show: [] }, "engine"));
      const before = was ? story.heldGround.find((each) => each.id === was) : undefined;
      tells.push(
        holding
          ? `${storyHeldGroundText(holding, world.narratedFights)}${holding.tell ? ` ${holding.tell}` : ""}`
          : `${before?.label ?? "Held Ground"} no longer applies here: characters can die normally again.`,
      );
    }
  }
  // The recap of a story fight fought in its variant for the party's size names the variant (1.356).
  if (world.fight) {
    const ended = storyFightIn(story, world.latest);
    const as = ended ? storyFightForParty(ended, world.partySize) : null;
    if (as?.forParty) {
      tells.push(
        `The fight that just ended was the story's "${as.name}", in its version for a party of ${as.forParty}: ${as.creatures.map((each) => `${each.count} ${each.name ?? each.creature}`).join(", ")}.`,
      );
    }
  }

  // (said right after it is lost, so the story leaves a way back to it)
  if (world.fight === "defeat" || world.fight === "flee") {
    const lost = storyFightIn(story, world.latest);
    if (lost && story.events.some((event) => event.do.some((action) => "fight" in action && action.fight === lost.id)))
      tells.push(
        `The party hasn't won "${lost.name}". If a quest needs it won, leave its enemies where they are: the party can come back and fight them again.`,
      );
  }

  /** An event's scenes, asks and deeds: by the Engine this turn, or as the Game Master marked it last
   *  reply, whose deeds went with its tag and whose beats it was told to narrate as it marked it. */
  const fights = new Map(story.fights.map((fight) => [fight.id, fight]));
  const endings = new Map(story.endings.map((ending) => [ending.id, ending]));
  const showScene = (id: string, byEngine: boolean, early = false) => {
    const cutscene = cutscenes.get(id);
    if (cutscene?.kind === "pages") {
      const pages = storyPages(game, cutscene, world.playerName, flags, party);
      // A scene all of whose pages are held back by their conditions shows nothing.
      if (pages.replace(/^\[bg: [^\]]*\]/u, "").trim()) {
        if (early) ahead.push(pages);
        // The reply that brought it about has shown it already.
        if (early && world.latest?.includes(pages)) {
          tells.push(
            "The scene at the end of your last reply has been shown to the player as the story's writer wrote it. Continue from it and do not tell it again.",
          );
          return;
        }
        prepend.push(pages);
        shown.push(pages);
      }
    } else if (cutscene?.kind === "beats" && byEngine) beats.push([...cutscene.beats]);
  };
  const deliver = (event: StoryEvent, byEngine: boolean) => {
    if (byEngine) {
      const { tags, refusedItems } = storyActionTags(game, event, world.item, world.playerName);
      prepend.push(...tags);
      for (const item of refusedItems) {
        prepend.push(`[story: event="${event.id}" give="${item}" result="refused" reason="unknown-item"]`);
      }
    }
    for (const action of event.do) {
      if ("move" in action && byEngine) {
        // Where the party is from here on this turn, so an arrival the move brings trips now.
        goTo(action.move, now);
        const place = game.world.places.find((each) => each.id === action.move);
        if (place) tells.push(`The story has moved the party to ${place.name}. Describe how they get there.`);
      } else if ("open" in action && byEngine) {
        const place = game.world.places.find((each) => each.id === action.open);
        if (place) tells.push(`${place.name} is open to the party now, and on its map. Let them learn of it.`);
      } else if ("fight" in action && byEngine) {
        // A fight the Game Master's own trip started is in its reply already (`[state: combat]`), and
        // fought by the time its trip is delivered: it is not told as starting again.
        const set = fights.get(action.fight);
        const fight = set ? storyFightForParty(set, world.partySize) : undefined;
        if (fight) {
          tells.push(
            `The story starts the fight "${fight.name}"${fight.forParty ? ` (its version for a party of ${fight.forParty})` : ""} now${fight.note ? ` (${fight.note})` : ""}. Lead straight into the fight. ${world.narratedFights ? "Its opponents are" : "The Engine starts the fight with these opponents"}: ${fight.creatures.map((each) => `${each.count} ${each.name ?? each.creature}`).join(", ")}.`,
          );
        }
      } else if (("recruit" in action || "dismiss" in action) && byEngine) {
        const person = storyPerson(game, "recruit" in action ? action.recruit : action.dismiss);
        if (person?.named) {
          tells.push(
            "recruit" in action
              ? `${person.name} joins the party now. Describe how they start travelling with the party.${worldAddedPersonNamed(game, person.name) ? ` Who they are: ${worldPersonLook(person)}` : ""}`
              : `${person.name} leaves the party now. Describe how they part ways.`,
          );
        }
      } else if ("ending" in action) {
        const ending = endings.get(action.ending);
        if (ending) {
          if (ending.cutscene) showScene(ending.cutscene, byEngine);
          tells.push(
            `The story ends here with "${ending.title}". This is the game's last reply: close it with this epilogue, in your own words: ${ending.epilogue}`,
          );
        }
      }
    }
    for (const action of event.do) {
      // On the reply this turn writes, by the Engine or a turn after the Game Master marked it (1.368).
      if ("sheet" in action) sheet.push(storySheetTag(action.sheet));
      else if (storyChangeKind(action)) {
        const change = action as StoryChange;
        const told = storyChangeTold(game, change, (id) => storyPerson(game, id), world.playerName);
        if (told.body) body.push(told.body);
        if ("pass" in change && "hours" in change.pass) hours += change.pass.hours;
        // Days the Game Master's own trip let pass are behind the party already.
        if (told.tell && (byEngine || !("pass" in change && "days" in change.pass))) tells.push(told.tell);
      }
    }
    for (const action of event.do) {
      if ("tell" in action) tells.push(action.tell);
      else if ("cutscene" in action)
        showScene(action.cutscene, byEngine, !byEngine || STORY_TOLD_TRIGGERS.has(event.when.on));
      else if ("world" in action && byEngine) prepend.push(storyWorldTag(game, action.world));
    }
  };

  // What the Game Master tripped last reply: its scenes and asks arrive now (its deeds went with it).
  for (const entry of world.latest ? readStoryLedger([world.latest]) : []) {
    const event = entry.event ? events.get(entry.event) : undefined;
    // Only the actions its trip did, when some have conditions (1.358).
    const acts = entry.acts;
    if (event && entry.by !== "engine")
      deliver(acts ? { ...event, do: event.do.filter((_, index) => acts.includes(index)) } : event, false);
  }

  // What the latest reply named and did, for the events that happen again each time.
  const latestDeeds = world.latest ? readWorldLedger([world.latest]) : [];
  const deedMatches = (entry: WorldLedgerEntry, deed: string | undefined, placeId: string | undefined) =>
    entry.deed !== undefined &&
    (!deed || entry.deed === deed) &&
    (!placeId || (entry.place !== undefined && placeOf(entry.place) === placeId));
  const named = (personId: string, texts: readonly string[]) => {
    const person = storyPerson(game, personId);
    if (!person?.named) return false;
    const matcher = fullName(person.name);
    return texts.some((text) => matcher.test(text));
  };

  /** Whether somebody was in a reply, not only talked of: they spoke in it, or the telling itself names them. */
  const metIn = (personId: string, texts: readonly string[]) => {
    if (
      named(
        personId,
        texts.map((text) =>
          text
            .replace(/"[^"\n]*"|“[^”\n]*”|«[^»\n]*»|「[^」\n]*」/gu, " ")
            // (a title is no end of a sentence: nobody ever met "Mr. Pettifer", Sonnet builder playtest, 2027-01-01)
            .split(/(?<=[.!?…])(?<!\b(?:mrs?|ms|mx|dr|st|sgt|lt|capt|col|gen|prof|rev|hon|sr|jr|\p{L})\.)\s+|\n+/iu)
            .filter((sentence) => !SPOKEN_OF_ONLY.test(sentence))
            .map((sentence) => sentence.replace(ONLY_NAMED, " "))
            .join("\n")
            .replace(/\p{Lu}[\p{L}-]*['’]s(?=\s+\p{Ll})/gu, " "),
        ),
      )
    )
      return true;
    // They spoke by a part of their name: [Lucio] [main]: "...".
    const parts = (storyPerson(game, personId)?.name ?? "").toLowerCase().split(/\s+/u);
    return texts.some((text) =>
      [...text.matchAll(/^\s*\[([^\]:=]+)\]\s*\[/gmu)].some(([, speaker]) =>
        speaker!
          .trim()
          .toLowerCase()
          .split(/\s+/u)
          .every((word) => parts.includes(word)),
      ),
    );
  };

  const turnNumber = world.repliesBefore + 1;
  const now = segments.length - 1;
  const moment: StoryMoment = {
    turn: turnNumber,
    ...(world.clock !== undefined ? { clock: Math.max(0, Math.floor(world.clock)) } : {}),
  };
  const lasting = { ...(state.lasting ?? {}) };
  // A rest the Game Master's sheet tags took last reply (1.349), of this rest or any.
  const restedLast = (rest: string | undefined) =>
    sheetTagBodies(world.latest ?? "").some((body) => {
      if (!/\bop="rest"/i.test(body) || !/\bresult="ok"/i.test(body)) return false;
      const took = /\brest="([^"]*)"/i.exec(body)?.[1]?.trim().toLowerCase();
      return !rest || took === rest.trim().toLowerCase();
    });
  // How many replies in a row, up to the latest, nothing has happened in: no story event, walk or fight.
  let quietFor = 0;
  for (let index = world.replies.length - 1; index >= 0; index--) {
    const reply = world.replies[index]!;
    if (
      readStoryLedger([reply]).length ||
      readWorldLedger([reply]).some((entry) => entry.at !== undefined) ||
      /\[state:\s*combat\]/i.test(reply)
    )
      break;
    quietFor++;
  }
  // The options the player has taken (1.889): with this turn's message, of a choice that was open to them; or as the
  // Game Master marked it in the latest reply, when they did it in other words.
  const chosen = new Set<string>();
  const answered = new Set<string>();
  for (const option of storyOptionsOpen(story, flags, party)) {
    if (answered.has(option.choice) || !storyOptionTaken(world.player, option.text)) continue;
    answered.add(option.choice);
    chosen.add(option.event);
  }
  for (const entry of world.latest ? readStoryLedger([world.latest]) : [])
    if (entry.event && entry.by !== "engine" && events.get(entry.event)?.when.on === "chosen") chosen.add(entry.event);
  const rolled = new Map<string, "pass" | "fail">();
  const awaitedIds = new Set(awaited.map((event) => event.id));
  /** The replies a meeting or a deed may have happened in: for a quest's, those since it has waited for it. */
  const repliesFor = (event: StoryEvent) =>
    awaitedIds.has(event.id) ? world.replies.slice(awaitedSince.get(event.id) ?? Infinity) : world.replies;
  /** What a quest's step waits for lies behind the party already. */
  const doneBefore = (event: StoryEvent, { place, thing }: { place: string; thing: string }) =>
    !fired[event.id] &&
    /^quest-.+-\d+$/u.test(event.id) &&
    (world.done ?? []).some((each) => each.place === place && each.thing === thing);
  /** The check a quest's step waits for was thrown, now or before the quest came to it. */
  const rolledBefore = (event: StoryEvent, { check }: { check: string }) =>
    !fired[event.id] &&
    /^quest-.+-\d+$/u.test(event.id) &&
    [STORY_PASSED, STORY_FAILED].includes(Number(flags[storyCheckFlag(check)]));
  /** A step that waits for a check to succeed, after it failed: nothing would ever throw it again, so the quest goes on
   *  at a cost, unless its maker wrote what a failure leads to (Sonnet builder playtest, 2027-01-01: one failed roll and
   *  the quest stood still for good). */
  const atACost = (event: StoryEvent): boolean => {
    const when = event.when;
    if (when.on !== "rolled" || when.result !== "pass" || !rolledBefore(event, when)) return false;
    if (flags[storyCheckFlag(when.check)] !== STORY_FAILED) return false;
    return !story.events.some(
      (other) =>
        other.when.on === "rolled" &&
        other.when.check === when.check &&
        other.when.result === "fail" &&
        (other.id.startsWith("quest-") || other.do.some((act) => !("tell" in act) && !("show" in act))),
    );
  };
  /** A step open now that waits for this fight to be won. */
  const toWin = (fight: string) =>
    story.events.some(
      (other) =>
        !fired[other.id] &&
        other.when.on === "fight" &&
        other.when.outcome === "victory" &&
        !other.when.foe &&
        (other.when.fight === fight || (!other.when.fight && /^quest-.+-\d+$/u.test(other.id))) &&
        storyConditionsHold(other.if, flags, party),
    );
  /** One that began a fight a step still has to win: it begins it again when the party comes back. Lost once, the quest
   *  stood still for good (Sonnet builder playtest, 2027-01-02). */
  const refight = (event: StoryEvent) =>
    !world.fight && event.do.some((action) => "fight" in action && toWin(action.fight));
  /** The party went up to them this turn, by the map's own "Talk to" or in the player's words: they have met before the
   *  reply tells it, so a check or a scene of the meeting comes with it and not a turn late (the same playtest). */
  const wentUpTo = (personId: string) => {
    const person = storyPerson(game, personId);
    if (!person?.named || !world.player || world.fight) return false;
    const first = person.name.split(/\s+/u)[0]!;
    // (words for somebody in another town are no meeting)
    if (at && !inside(at, person.placeId) && !inside(person.placeId, at)) return false;
    return [...world.player.matchAll(WENT_UP_TO)].some(([, who]) => {
      const words = who!.toLowerCase();
      return (
        words.startsWith(person.name.toLowerCase()) ||
        (first.length > 2 && words.split(/[^\p{L}'’-]+/u)[0] === first.toLowerCase())
      );
    });
  };
  const matches = (event: StoryEvent): boolean => {
    const times = fired[event.id] ?? 0;
    const when = event.when;
    switch (when.on) {
      case "start":
        return world.repliesBefore === 0 && times === 0;
      case "turn":
        return turnNumber >= when.turn && times === 0;
      case "day":
        // (the game's clock counts the days: nights slept and days skipped are no days of a walk, and a finale on day 21 never
        // came, Sonnet builder playtest, 2027-01-01)
        return Math.max(world.day, Math.floor((world.clock ?? 0) / 1440)) >= when.day && times === 0;
      case "arrive":
        // The party is there now, or went in and out again since the last turn (a vault looked into on the way to the shop
        // had been entered, and its quest step was lost); again only once it has come in since it last happened.
        return (
          (inside(at, when.place) || cameIn.get(when.place) === now) &&
          (times === 0 ||
            ((event.repeat === true || refight(event)) &&
              (cameIn.get(when.place) ?? -2) > (lastHappened.get(event.id) ?? now)))
        );
      case "meet":
        return times === 0
          ? metIn(when.person, repliesFor(event)) || (!event.repeat && wentUpTo(when.person))
          : event.repeat === true
            ? metIn(when.person, world.latest ? [world.latest] : [])
            : wentUpTo(when.person) && refight(event);
      case "deed":
        return times === 0
          ? repliesFor(event).some((reply) =>
              readWorldLedger([reply]).some((entry) => deedMatches(entry, when.deed, when.place)),
            )
          : event.repeat === true && latestDeeds.some((entry) => deedMatches(entry, when.deed, when.place));
      case "fight":
        // With a fight named (1.358), only when the fight that ended is that one: the one the latest reply
        // started.
        return (
          (when.outcome === "victory" &&
            (when.foe ? [when.foe] : foesMeant(story, event, game)).some((foe) => doneBefore(event, foe))) ||
          (world.fight === when.outcome &&
            (event.repeat || times === 0) &&
            (!!when.fight || !!when.foe || when.outcome !== "victory" || !strayFight(story, event, world)) &&
            (!when.fight || storyFightIn(story, world.latest)?.id === when.fight) &&
            (!when.foe || (world.foe?.place === when.foe.place && world.foe.thing === when.foe.thing)))
        );
      case "leave":
        // Left in the latest reply or this turn (a walk, or the story's own move), and not back in since.
        return (
          (times === 0 || event.repeat === true) &&
          !inside(at, when.place) &&
          (wentOut.get(when.place) ?? -2) >= world.replies.length - 1
        );
      case "broke":
        return (
          (world.broke ?? []).some((label) => label.trim().toLowerCase() === when.prop.trim().toLowerCase()) &&
          (event.repeat === true || times === 0)
        );
      case "flags":
        return (
          times === 0 ||
          (event.repeat === true && (storyReadsWorld(event.if) ? !lasting[event.id] : risen.get(event.id) === true))
        );
      case "gm":
        return false;
      case "chosen":
        return (times === 0 || event.repeat === true) && chosen.has(storyOptionFlag(when.choice, when.option));
      case "rolled":
        return (
          ((times === 0 || event.repeat === true) && rolled.get(storyCheckFlag(when.check)) === when.result) ||
          (rolledBefore(event, when) &&
            (flags[storyCheckFlag(when.check)] !== STORY_FAILED || when.result === "fail")) ||
          atACost(event)
        );
      case "rest":
        return (times === 0 || event.repeat === true) && restedLast(when.rest);
      case "travel":
        return (
          (times === 0 || event.repeat === true) &&
          setOutFrom !== null &&
          at !== null &&
          setOutFrom !== at &&
          (!when.from || inside(setOutFrom, when.from)) &&
          (!when.to || inside(at, when.to))
        );
      case "idle":
        return (
          (times === 0 || event.repeat === true) &&
          quietFor >= when.turns &&
          world.told.every((entry) => entry.at === undefined)
        );
      case "step":
        // Walked onto this turn: once, or each turn the walk goes over it when it repeats.
        return (
          (times === 0 || event.repeat === true) &&
          (world.steps ?? []).some((step) => step.place === when.place && storyStepReached(game, when, step))
        );
      case "opened":
        return (
          ((times === 0 || event.repeat === true) &&
            (world.opened ?? []).some((each) => each.place === when.place && each.thing === when.thing)) ||
          doneBefore(event, when)
        );
      case "lasts": {
        const since = lasting[event.id];
        const left = since ? storyLastsLeft(when, since, moment) : null;
        return (times === 0 || event.repeat === true) && (left?.minutes === 0 || left?.turns === 0);
      }
    }
  };

  const thisTurn = new Set<string>();
  const held: Record<string, WorldSeason> = { ...(state.seasons ?? {}) };
  // A game that has had its ending trips nothing more.
  let ended = state.ended;
  // A rest, a trip or a quiet spell sets off one scene a turn at most: the highest priority's (1.349).
  const quiet = (event: StoryEvent) => (STORY_QUIET_TRIGGERS as readonly string[]).includes(event.when.on);
  let quietTripped = false;
  const ready = (event: StoryEvent) =>
    !thisTurn.has(event.id) &&
    !(quietTripped && quiet(event)) &&
    storyConditionsHold(event.if, flags, party) &&
    matches(event);
  for (let pass = 0; !ended && pass < STORY_TRIPS_A_TURN && tripped.length < STORY_TRIPS_A_TURN; pass++) {
    // The skill checks asked for are rolled as they are met (1.889), each once a turn, so what comes of them does too.
    for (const flag of world.roll ? story.flags : []) {
      if (!flag.check || flags[flag.id] !== STORY_ASKED || rolled.has(flag.id)) continue;
      const roll = world.roll!(flag.check);
      flags[flag.id] = roll.passed ? STORY_PASSED : STORY_FAILED;
      rolled.set(flag.id, roll.passed ? "pass" : "fail");
      prepend.push(
        storyRecord({ flag: flag.id, set: [[flag.id, flags[flag.id]!]], show: [] }, "engine"),
        ...(roll.record ? [roll.record] : []),
      );
      tells.push(
        `The Engine has rolled the ${flag.check.skill} check${flag.check.what ? ` (${flag.check.what})` : ""}: ${roll.said}. The player has seen the roll. It has ${roll.passed ? "succeeded" : "failed"}: tell the attempt and that result, and roll nothing for it yourself.`,
      );
    }
    let next = story.events.find(ready);
    if (next && quiet(next)) {
      next = story.events
        .filter((event) => quiet(event) && ready(event))
        .reduce((best, event) => ((event.priority ?? 0) > (best.priority ?? 0) ? event : best));
      quietTripped = true;
    }
    if (!next) break;
    if (atACost(next))
      tells.push(
        "The check has failed, and the quest goes on all the same: they get through at a cost you choose (time, noise, an injury, something broken or owed). Tell that cost; don't tell it as a success.",
      );
    thisTurn.add(next.id);
    tripped.push(next.id);
    fired[next.id] = (fired[next.id] ?? 0) + 1;
    const { done, ...record } = applyActions(story, next, flags, party);
    for (const flag of record.show) shownFlags.add(flag);
    for (const [place, season] of record.seasons ?? []) {
      if (season) held[place] = season;
      else delete held[place];
    }
    prepend.push(storyRecord({ event: next.id, ...record }, "engine"));
    deliver(done, true);
    if (record.ending) ended = record.ending;
  }

  // Since when each `lasts` event's conditions have held (1.887), as this turn leaves them; one that trips again and
  // again counts from its last time.
  for (const event of story.events) {
    // A repeating one on what the world is like waits until that has stopped before it happens again (1.888).
    if (event.when.on !== "lasts" && !(event.repeat && event.when.on === "flags" && storyReadsWorld(event.if)))
      continue;
    const holds = !ended && (event.repeat === true || !fired[event.id]) && storyConditionsHold(event.if, flags, party);
    const before = lasting[event.id];
    // One begun before the game had a time counts from the first time it has.
    const untimed = before && before.clock === undefined && moment.clock !== undefined;
    if (holds && before && !untimed && !(event.when.on === "lasts" && thisTurn.has(event.id))) continue;
    if (!holds && !before) continue;
    // (the first time told may come after a long rest: counted from it, the days slept cost nothing, Sonnet builder
    // playtest, 2027-01-01; the game itself begins on the first morning)
    const since = untimed ? { ...before, clock: moment.clock! >= 2 * 1440 ? 1440 + 8 * 60 : moment.clock } : moment;
    if (holds) lasting[event.id] = since;
    else delete lasting[event.id];
    prepend.push(storyRecord({ lasts: { id: event.id, ...(holds ? { since } : {}) }, set: [], show: [] }, "engine"));
  }

  const { exposures: exposuresNow, held: heldNow } = storyState(story, ledger);
  return {
    tripped,
    ...(body.length ? { body: body.join(" ") } : {}),
    ...(hours ? { hours } : {}),
    sheet: sheet.join(" "),
    saves,
    ...(released ? { released } : {}),
    prepend: prepend.length ? `${prepend.join("\n\n")}\n\n` : "",
    shown,
    ahead,
    tells,
    ...(world.narratedFights ? { narratedFights: true } : {}),
    beats,
    state: {
      flags,
      fired,
      shown: [...shownFlags],
      ...(ended ? { ended } : {}),
      ...(Object.keys(held).length ? { seasons: held } : {}),
      ...(exposuresNow ? { exposures: exposuresNow } : {}),
      ...(heldNow ? { held: heldNow } : {}),
      ...(Object.keys(lasting).length ? { lasting } : {}),
    },
    now: moment,
    filled: clocksFilled(story, flagsBeforeLatest, flags).map((flag) => ({
      flag: flag.id,
      title: flag.clock!.title,
      text: flag.clock!.full,
    })),
    party: [...party],
    ...(party.partySize !== undefined ? { partySize: party.partySize } : {}),
    facts,
    season: storySeasonAt(story, held, game, at, world.day),
    knowledge: storyKnowledgeHere(story, game, flags, party, [world.latest, world.player]),
  };
}

/** The season at a place (1.351): the one the story holds it, or the nearest place it is inside, at (its
 *  events' first, then the script's own), else the one it holds the whole world at, else the day's. */
/** What marks a place's season hold as over everything inside it (1.361), after its place id. */
const STORY_SEASON_OVER = "!";

export function storySeasonAt(
  story: StoryScript,
  held: Readonly<Record<string, WorldSeason>> | undefined,
  game: GameWorld,
  placeId: string | null | undefined,
  day: number,
): { season: WorldSeason; held: boolean } {
  const parents = new Map(game.world.places.map((place) => [place.id, place.parentId]));
  const own = new Map(story.seasons.map((each) => [each.place ?? "*", each.season]));
  // A hold over everything inside it (1.361) beats every season there, the outermost first.
  const over = held?.[`*${STORY_SEASON_OVER}`];
  if (over) return { season: over, held: true };
  let outermost: WorldSeason | undefined;
  for (let at = placeId ?? null, hops = 0; at && hops < 64; at = parents.get(at) ?? null, hops++) {
    outermost = held?.[`${at}${STORY_SEASON_OVER}`] ?? outermost;
  }
  if (outermost) return { season: outermost, held: true };
  for (let at = placeId ?? null, hops = 0; at && hops < 64; at = parents.get(at) ?? null, hops++) {
    const season = held?.[at] ?? own.get(at);
    if (season) return { season, held: true };
  }
  const world = held?.["*"] ?? own.get("*");
  return world ? { season: world, held: true } : { season: worldSeason(day, game.kit.calendar.start), held: false };
}

/** Every place the story holds at a season now (1.351), with that season: each place whose own, or a place
 *  it is inside, or the world's, is held (and `*` when the world's is). Empty when the story holds none, so the day's season stands. */
export function storyPlaceSeasons(
  story: StoryScript,
  held: Readonly<Record<string, WorldSeason>> | undefined,
  game: GameWorld,
): Record<string, WorldSeason> {
  if (!story.seasons.length && !Object.keys(held ?? {}).length) return {};
  const seasons: Record<string, WorldSeason> = {};
  for (const place of game.world.places) {
    const at = storySeasonAt(story, held, game, place.id, 0);
    if (at.held) seasons[place.id] = at.season;
  }
  const world = storySeasonAt(story, held, game, null, 0);
  if (world.held) seasons["*"] = world.season;
  return seasons;
}

/** The season each cell of the world is held at (1.351), row by row: the one of the place it lies nearest
 *  (among the places no other is inside), null where that place is not held. Null when nothing is. */
export function worldSeasonCells(
  game: GameWorld,
  seasons: Readonly<Record<string, WorldSeason>> | undefined,
): Array<WorldSeason | null> | null {
  if (!seasons || !Object.keys(seasons).length) return null;
  const { width, height, places } = game.world;
  const parents = new Set(places.flatMap((place) => (place.parentId ? [place.parentId] : [])));
  const leaves = places.filter((place) => !parents.has(place.id));
  if (!leaves.some((place) => seasons[place.id])) return null;
  const cells: Array<WorldSeason | null> = new Array(width * height).fill(null);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      let best = Infinity;
      let season: WorldSeason | null = null;
      for (const place of leaves) {
        const far = (place.at.x - x) ** 2 + (place.at.y - y) ** 2;
        if (far < best) {
          best = far;
          season = seasons[place.id] ?? null;
        }
      }
      cells[y * width + x] = season;
    }
  return cells;
}

/** Those seasons as the 3D map draws them: 0 spring, 1 summer, 2 autumn, 3 winter. */
export function worldSeasonNumbers(
  game: GameWorld,
  seasons: Readonly<Record<string, WorldSeason>> | undefined,
): Array<number | null> | null {
  return worldSeasonCells(game, seasons)?.map((season) => (season ? WORLD_SEASONS.indexOf(season) : null)) ?? null;
}

/** What people know that holds now and is in the scene (1.348): an entry whose conditions hold, whose
 *  person is named in these texts or travels with the party, and, when it has keys, one of them is said;
 *  a turn's worth at most, ranked (1.361): the people the scene names first, then what its words bring in, then
 *  those only travelling along, each rank shared out person by person; those travelling along keep two
 *  entries however crowded the scene. */
export function storyKnowledgeHere(
  story: StoryScript,
  game: GameWorld,
  flags: StoryState["flags"],
  party: StoryParty,
  texts: ReadonlyArray<string | null | undefined>,
): Array<{ who?: string; text: string }> {
  const said = texts.filter((text): text is string => Boolean(text?.trim()));
  const here = new Map<string, string | null>();
  const personHere = (personId: string) => {
    if (!here.has(personId)) {
      const person = storyPerson(game, personId);
      const matcher = person?.named ? fullName(person.name) : null;
      here.set(
        personId,
        person?.named && (party.has(personId) || said.some((text) => matcher!.test(text))) ? person.name : null,
      );
    }
    return here.get(personId) ?? null;
  };
  // What holds, ranked (1.361): the people the scene names first, then what its words bring in, then the
  // companions who are only travelling along; within each, shared out person by person.
  const named = (personId: string) => {
    const person = storyPerson(game, personId);
    return Boolean(person?.named && said.some((text) => fullName(person.name).test(text)));
  };
  const held: Array<{ index: number; rank: number; person?: string; who?: string; text: string }> = [];
  for (const [index, known] of story.knowledge.entries()) {
    if (!storyConditionsHold(known.if, flags, party)) continue;
    const who = known.person ? personHere(known.person) : undefined;
    if (known.person && !who) continue;
    if (known.keys && !known.keys.some((key) => said.some((text) => fullName(key).test(text)))) continue;
    const rank = !known.person ? 1 : named(known.person) ? 0 : 2;
    held.push({
      index,
      rank,
      ...(known.person ? { person: known.person } : {}),
      ...(who ? { who } : {}),
      text: known.text,
    });
  }
  held.sort((a, b) => a.rank - b.rank || a.index - b.index);
  const chosen = new Set<number>();
  const queuesOf = (rank: number) => {
    const queues = new Map<string, number[]>();
    for (const entry of held) {
      if (entry.rank !== rank) continue;
      const key = entry.person ?? `#${entry.index}`;
      queues.set(key, [...(queues.get(key) ?? []), entry.index]);
    }
    return queues;
  };
  // Each person's entries in turn, so no one takes the rest's share.
  const share = (queues: Map<string, number[]>, upTo: number) => {
    while (chosen.size < upTo && [...queues.values()].some((queue) => queue.length)) {
      for (const queue of queues.values()) {
        if (chosen.size >= upTo) break;
        const next = queue.shift();
        if (next !== undefined) chosen.add(next);
      }
    }
  };
  // The companions travelling along keep a small share however crowded the scene, then rank by rank.
  const travelling = queuesOf(2);
  share(travelling, STORY_MAX.knowledgeTravelling);
  share(queuesOf(0), STORY_MAX.knowledgeATurn);
  share(queuesOf(1), STORY_MAX.knowledgeATurn);
  share(travelling, STORY_MAX.knowledgeATurn);
  return held
    .filter((entry) => chosen.has(entry.index))
    .sort((a, b) => a.index - b.index)
    .map(({ who, text }) => ({ ...(who ? { who } : {}), text }));
}

/**
 * The Game Master's own story tags in a reply, answered in place against the story as this turn left
 * it: an event the script made its own, its conditions met, not yet tripped unless it repeats; a flag
 * the script made its own, set or added to with a value of its kind. Anything else is refused with the
 * reason, as world tags are. A trip's world deeds go in right after its tag, for the world's ledger to
 * answer; its scenes and asks come at the start of the next reply.
 */
export function applyStoryTags(
  content: string,
  story: StoryScript,
  game: GameWorld,
  before: StoryState,
  /** The events this turn has already tripped: at most once a turn, as the Engine's own. */
  thisTurn: readonly string[] = [],
  /** The game's ruleset items by id, for the items a trip gives (1.343). */
  item?: StoryItemLabel,
  /** Who travels with the party, by person id (1.349). */
  party?: StoryParty,
  /** The player's name, whose a home is that the story gives (1.889). */
  player?: string,
): string {
  let ended = before.ended;
  const flags = { ...before.flags };
  const fired = { ...before.fired };
  const tripped = new Set(thisTurn);
  const events = new Map(story.events.map((event) => [event.id, event]));
  const declared = new Map(story.flags.map((flag) => [flag.id, flag]));
  return content.replace(STORY_TAG, (_whole, body: string) => {
    const values = attributes(body);
    const eventId = values.get("event")?.trim();
    const flagId = values.get("flag")?.trim();
    const refuse = (reason: string) =>
      `[story: ${eventId ? `event="${eventId.replace(/["[\]]/g, "")}"` : `flag="${(flagId ?? "").replace(/["[\]]/g, "")}"`} result="refused" reason="${reason}"]`;
    if (eventId) {
      const event = events.get(eventId);
      if (!event) return refuse("unknown-event");
      if (!event.gm) return refuse("not-yours");
      if (ended) return refuse("ended");
      if (!event.repeat && (fired[event.id] ?? 0) > 0) return refuse("done");
      if (tripped.has(event.id)) return refuse("this-turn");
      if (!storyConditionsHold(event.if, flags, party)) return refuse("conditions");
      fired[event.id] = (fired[event.id] ?? 0) + 1;
      tripped.add(event.id);
      const { done, ...record } = applyActions(story, event, flags, party);
      if (record.ending) ended = record.ending;
      const deeds = done.do.flatMap((action) => ("world" in action ? [storyWorldTag(game, action.world)] : []));
      const { tags, refusedItems } = storyActionTags(game, done, item, player);
      return [
        storyRecord({ event: event.id, ...record }),
        ...deeds,
        ...tags,
        ...refusedItems.map(
          (refused) => `[story: event="${event.id}" give="${refused}" result="refused" reason="unknown-item"]`,
        ),
      ].join("");
    }
    if (flagId) {
      const flag = declared.get(flagId);
      if (!flag) return refuse("unknown-flag");
      if (!flag.gm) return refuse("not-yours");
      const raw = values.get("value");
      const add = values.get("add");
      let next: boolean | number | undefined;
      if (add !== undefined) {
        const amount = Number(add);
        next =
          flag.kind === "number" && add.trim() !== "" && Number.isFinite(amount)
            ? Number(flags[flag.id] ?? 0) + amount
            : undefined;
      } else if (raw !== undefined) {
        const read =
          flag.kind === "bool" ? (raw === "true" ? true : raw === "false" ? false : undefined) : readValue(raw);
        next = typeof read === (flag.kind === "bool" ? "boolean" : "number") ? read : undefined;
      }
      if (next === undefined || (typeof next === "number" && !Number.isFinite(next))) return refuse("unreadable");
      // Kept within its bounds (1.358).
      if (typeof next === "number") next = storyBounded(flag, next);
      flags[flag.id] = next;
      return storyRecord({ flag: flag.id, set: [[flag.id, next]], show: [] });
    }
    return refuse("unreadable");
  });
}

/** Every story tag in a reply refused: a game with no story to answer them, so a tag
 *  that looks answered can never count later. */
export function refuseStoryTags(content: string): string {
  return content.replace(STORY_TAG, (_whole, body: string) => {
    const values = attributes(body);
    const id = (values.get("event") ?? values.get("flag") ?? "").replace(/["[\]]/g, "");
    const key = values.has("event") ? "event" : "flag";
    return `[story: ${id ? `${key}="${id}" ` : ""}result="refused" reason="no-story"]`;
  });
}

/** The story as the Game Master is told it once, with the world: how to write its tags, and what of the
 *  script is its own, with the beats it narrates as it marks a moment (told after the moment, they would
 *  only tell it again; a beats scene an Engine event shares is so known from the start). Nothing else
 *  of the script (the Engine's events and every other scene stay unknown until they happen). Empty
 *  when the script gives the Game Master nothing. */
export function storyScriptPromptText(story: StoryScript, personName?: (id: string) => string | undefined): string {
  // An option of a choice is told while the choice is open.
  const events = story.events.filter((event) => event.gm && event.when.on !== "chosen");
  const flags = story.flags.filter((flag) => flag.gm);
  const asks = new Map(story.flags.map((flag) => [flag.id, flag]));
  /** What marking a moment has the Engine put to the player next, so the reply stops at it. */
  const after = (event: StoryEvent) =>
    event.do.flatMap((action) => {
      const flag = "set" in action && action.value === STORY_ASKED ? asks.get(action.set) : undefined;
      return flag?.choice
        ? [
            `  The Engine then gives the player a choice${flag.choice.text ? ` (${flag.choice.text})` : ""}: end your reply where they have to choose, and write no choices yourself.`,
          ]
        : flag?.check
          ? [
              `  The Engine then rolls ${/^[aeiou]/iu.test(flag.check.skill) ? "an" : "a"} ${flag.check.skill} check${flag.check.what ? ` (${flag.check.what})` : ""}: end your reply as it is tried, before anyone knows how it goes.`,
            ]
          : [];
    });
  if (!events.length && !flags.length) return "";
  const cutscenes = new Map(story.cutscenes.map((cutscene) => [cutscene.id, cutscene]));
  /** Who offers the quest a moment begins and what it asks, so the Game Master can have it offered (Sonnet builder
   *  playtest, 2027-01-02: told the title only, nobody in the scene knew of it). */
  const offers = (event: StoryEvent) =>
    event.do.flatMap((action) => {
      const shown = "show" in action ? action.show : undefined;
      const quest = shown ? asks.get(shown)?.quest : undefined;
      if (!quest || !event.do.some((each) => "set" in each && each.set === shown)) return [];
      const giver = quest.from ? personName?.(quest.from) : undefined;
      return [`  ${giver ? `${giver} offers this quest. ` : ""}What it asks: ${quest.text}`];
    });
  return [
    "This world has a story script. When the story reaches one of these moments, mark it with a story tag. The Engine answers the tag in place, and refuses anything else.",
    ...(events.length
      ? [
          'Moments you can trigger, with [story: event="<id>"]:',
          ...events.flatMap((event) => {
            const beats = gmEventBeats(event, cutscenes);
            return [
              `- ${event.id}${event.note ? `: ${event.note}` : ""}`,
              ...offers(event),
              ...after(event),
              ...(beats.length
                ? [
                    "  When you mark this moment, also narrate the following in your own words, beat by beat:",
                    ...beats.map((beat) => `  - ${beat}`),
                  ]
                : []),
            ];
          }),
        ]
      : []),
    ...(flags.length
      ? [
          'Story values you may set, with [story: flag="<id>" value="<value>"] (or add="<number>" for a number):',
          ...flags.map(
            (flag) =>
              `- ${flag.id} (${flag.kind === "bool" ? "true or false" : "a number"})${flag.note ? `: ${flag.note}` : ""}`,
          ),
        ]
      : []),
  ].join("\n");
}

/** What a quest has the party do now, for the Game Master. */
function storyGoalsText(quest: StoryObjective): string {
  if (!quest.goals) return quest.text;
  return quest.goals
    .map(
      (goal) =>
        `${goal.optional ? "(optional) " : ""}${goal.text}${goal.times ? ` (${goal.at} of ${goal.times} so far)` : ""}${goal.state === "open" ? "" : ` [${goal.state}]`}`,
    )
    .join(" / ");
}

/** After how many replies at one step of a quest nothing new may stand in its way. */
const STORY_STEP_STUCK = 5;

/** How long the way is from where the party is to each place its open quests still send it to, by the map. Untold, the
 *  Game Master made a trip of twenty hours one of three (live playtest, 2026-12-31). */
export function storyQuestTripsText(
  story: StoryScript,
  turn: Pick<StoryTurn, "state" | "now">,
  game: GameWorld,
  hereId: string | undefined,
  /** Where the party stands when it walked out into the land (map cells). */
  at?: { x: number; y: number } | null,
  /** What the party can travel by. */
  means?: WorldTravelMeans | null,
): string {
  if (!hereId || turn.state.ended) return "";
  const here = game.world.places.find((each) => each.id === hereId);
  // Out in the land, the way left is the share of it that is still ahead (live playtest, 2026-12-31: a mine an hour from
  // the landing was told as the four hours it is from the village).
  const left = (to: { x: number; y: number }, days: number) => {
    const whole = here ? Math.hypot(here.at.x - to.x, here.at.y - to.y) : 0;
    return at && whole > 0 ? (days * Math.hypot(at.x - to.x, at.y - to.y)) / whole : days;
  };
  const open = storyObjectives(story, turn.state, turn.now).filter((each) => !each.done && !each.failed);
  const ids = new Set(
    story.events.flatMap((event) => {
      if (turn.state.fired[event.id]! > 0 || !open.some((quest) => event.id.startsWith(`${quest.flag}-`))) return [];
      if (event.when.on === "arrive" && "place" in event.when) return [event.when.place];
      // Somebody to meet is where they live (live playtest, 2027-01-01: no time was told for a captain two towns on).
      const met = event.when.on === "meet" ? storyPerson(game, event.when.person) : undefined;
      return met ? [met.at ?? met.placeId] : [];
    }),
  );
  const crosses = new Map(game.kit.travel.map((way) => [way.id, way]));
  const ways = [...ids].flatMap((id) => {
    const place = game.world.places.find((each) => each.id === id);
    const trip = place && worldTrip(game, hereId, id, means);
    if (!place || !trip?.days) return [];
    const town = place.rank === undefined && game.world.places.find((each) => each.id === place.parentId);
    // By boat to another island: "over land" was told of it (Sonnet builder playtest, 2027-01-01).
    const boats = new Set(
      trip.legs.flatMap((leg) => {
        const way = crosses.get(leg.way);
        return way?.crosses === "water" ? [way.label] : [];
      }),
    );
    return [
      `${place.name}${town ? ` (${worldOutInTheLandOf(game, place.id, town.id) ? "out in the land by" : "in"} ${town.name})` : ""} ${worldTripDays(game.kit, left(place.at, trip.days))}${boats.size ? ` (partly by ${[...boats].join(" and ")})` : ""}`,
    ];
  });
  return ways.length
    ? `By the map, from here: ${ways.join("; ")}. A trip there takes that long on the game's clock, unless the party has something faster.`
    : "";
}

/** How far a reply may go while a quest of the story is on, said last of all before the Game Master writes: told among the
 *  quests alone, one reply still took the party home, lit the lamp and closed the session (live playtest, 2026-12-31). */
export function storyPaceNotice(story: StoryScript, turn: StoryTurn, replies: readonly string[] = []): string | null {
  if (turn.state.ended) return null;
  const quest = storyObjectives(story, turn.state, turn.now).find((each) => each.summary && !each.done && !each.failed);
  if (!quest) return null;
  // (live playtest, 2026-12-31: eight replies of sneaking through a mine, each with one more guard in it)
  const moved = replies.reduce((last, text, at) => (text.includes(`[story: event="${quest.flag}-`) ? at : last), -1);
  const stuck = moved >= 0 && replies.length - 1 - moved >= STORY_STEP_STUCK;
  return `${stuck ? `The party has been at "${quest.title}" for ${replies.length - 1 - moved} replies without getting any further: if the player goes on towards it now, what they try gets them there in this reply, with no new guard, creature, door or delay in the way. ` : ""}This reply takes the party no further than one step of a quest. If it travels, the reply ends as it arrives, with the people there turning to it; if it meets someone, it ends on their first words to it. Let no more hours pass after that. Nobody else does a step for the party, the player's character says and does nothing the player has not said, and nothing of a later step or of the story's ending is told yet. One obstacle takes one check: failed, it costs the party something (time, noise, a wound, a thing lost) and the way on opens all the same, or another way shows, and it is not rolled for again. End on something the player can answer, never on a check alone. Do not write [session_end].`;
}

/** How many of the quests that are over the Game Master is reminded of, the latest. */
const STORY_QUESTS_OVER = 8;

/** What a quest still gives the party by itself: given by the Game Master too, one book was carried twice, under two names
 *  (live playtest, 2026-12-31). */
function storyGiftsAhead(story: StoryScript, state: StoryState, flag: string): string {
  const gifts = new Set(
    story.events.flatMap((event) =>
      event.id.startsWith(`${flag}-`) && !(state.fired[event.id]! > 0)
        ? event.do.flatMap((action) => ("give" in action ? storyGiveItems(action.give).slice(0, 1) : []))
        : [],
    ),
  );
  return gifts.size
    ? ` The Engine itself puts ${[...gifts].map((item) => `"${item}"`).join(", ")} in the party's inventory at its moment of this quest: never give it yourself, nor the same thing by another name.`
    : "";
}

/** What the quest's open steps bring to light once they are done. Told only after it, the Game Master had already made up
 *  what a search found (Sonnet builder playtest, 2027-01-01). */
function storyStepsAhead(story: StoryScript, turn: StoryTurn, flag: string, party: StoryParty): string {
  const ahead = story.events.flatMap((event) => {
    const step = new RegExp(`^${flag}-\\d+$`, "u").test(event.id);
    if (!step || turn.state.fired[event.id] || !storyConditionsHold(event.if, turn.state.flags, party)) return [];
    const first = event.do.find((action) => "tell" in action);
    // (the first of a step with no message of its maker's is the Engine's own)
    return first && "tell" in first && !first.tell.startsWith('In the quest "') ? [first.tell.trim()] : [];
  });
  return ahead.length
    ? ` What comes of this step once they have done it, for you to tell then and not to give away before: ${ahead.join(" / ")}`
    : "";
}

/** What the story says to the Game Master this turn: its values (hidden from the player), the standing
 *  directions in force, what it asks now, the scene just shown, any scene to narrate now, and which of
 *  its own moments are not open now. */
export function storyTurnPromptText(
  story: StoryScript,
  turn: StoryTurn,
  /** What a person of the world is called, by id: who gives each quest is told with it. */
  nameOf: (personId: string) => string | undefined = () => undefined,
): string {
  const lines: string[] = [];
  // What the quests keep of their own is told with them.
  const kept = story.flags.filter((flag) => flag.quest?.steps);
  const asked = story.flags.filter((flag) => flag.choice);
  const values = story.flags
    .filter(
      (flag) =>
        !flag.quest?.steps &&
        !kept.some((quest) => flag.id.startsWith(`${quest.id}-`)) &&
        // What was chosen, rolled and hinted at is told as it happens.
        !flag.choice &&
        !flag.check &&
        !asked.some((choice) => flag.id.startsWith(`${choice.id}-`)) &&
        !story.directions.some((direction) => direction.id === flag.id),
    )
    .map((flag) => {
      const value = turn.state.flags[flag.id];
      return `${flag.id} = ${typeof value === "boolean" ? (value ? "yes" : "no") : value}`;
    });
  if (values.length) lines.push(`Story values (the player never sees these): ${values.join(", ")}.`);
  const party = storyTurnParty(turn);
  const directions = story.directions.filter((direction) => storyConditionsHold(direction.if, turn.state.flags, party));
  if (directions.length)
    lines.push("Follow these directions while they apply:", ...directions.map((direction) => `- ${direction.text}`));
  if (turn.shown.length) {
    lines.push(
      "Just before your reply, the player was shown this scene as written. Carry on from it; do not repeat it:",
      ...turn.shown,
    );
  }
  for (const scene of turn.beats) {
    lines.push("Narrate this scene now, in your own words, beat by beat:", ...scene.map((beat) => `- ${beat}`));
  }
  const quests = storyObjectives(story, turn.state, turn.now).filter(
    (quest) => quest.summary && !quest.done && !quest.failed,
  );
  if (quests.length)
    lines.push(
      "Quests of the story the party is on. The Engine keeps them in the quest log and says when a step is done, so never open a plot thread for them and never tell one as finished before that; keep the way to each step open:",
      ...quests.map(
        (quest) =>
          `- ${quest.main ? "Main quest " : ""}"${quest.title}" (${quest.summary}).${quest.from && nameOf(quest.from) ? ` ${nameOf(quest.from)} gives the party this quest.` : ""} Now: ${storyGoalsText(quest)}${storyStepsAhead(story, turn, quest.flag, party)}${storyGiftsAhead(story, turn.state, quest.flag)}${quest.left ? ` Time left: ${storyLeftText(quest.left)}. Let the party feel it, and let time pass at its true pace; the Engine says when it is up.` : ""}`,
      ),
    );
  // What is over stays over: a companion who walked out for good was offered to the party again the next turn (Sonnet
  // builder playtest, 2026-12-31).
  const over = storyObjectives(story, turn.state, turn.now)
    .filter((quest) => quest.summary && (quest.done || quest.failed))
    .slice(-STORY_QUESTS_OVER);
  if (over.length)
    lines.push(
      "Quests that are over. What came of them holds from now on: never undo it, offer it again or bring back somebody who left because of it:",
      ...over.map((quest) => {
        const last = story.events
          .filter((event) => event.id.startsWith(`${quest.flag}-`) && (turn.state.fired[event.id] ?? 0) > 0)
          .filter((event) =>
            event.do.some(
              (action) =>
                "set" in action &&
                action.set === quest.flag &&
                Number(action.value) === Number(turn.state.flags[quest.flag]),
            ),
          )
          .at(-1);
        const told = (last?.do ?? [])
          .flatMap((action) => ("tell" in action ? [action.tell.trim()] : []))
          .filter((tell) => !/^The quest ".*" is done\b/u.test(tell))
          .join(" ");
        return `- "${quest.title}": ${quest.failed ? "lost" : (quest.outcome ?? "done")}.${told ? ` ${told}` : ""}`;
      }),
    );
  const clocks = story.flags.filter((flag) => flag.clock);
  if (clocks.length) {
    lines.push(
      `Clocks the story keeps: ${clocks
        .map(
          (flag) =>
            `${flag.clock!.title} ${Math.max(0, Math.min(flag.clock!.segments, Math.floor(Number(turn.state.flags[flag.id]) || 0)))}/${flag.clock!.segments}`,
        )
        .join(", ")}.`,
    );
  }
  for (const clock of turn.filled ?? []) {
    lines.push(`The clock "${clock.title}" has just filled. Make this happen now: ${clock.text}`);
  }
  if (turn.season.held) {
    lines.push(`It is ${turn.season.season} here, whatever the date, because the story sets the season.`);
  }
  // Every turn it holds, not only the one it began (1.366): a fight can start on any of them.
  const held = turn.state.held ? story.heldGround.find((each) => each.id === turn.state.held) : undefined;
  if (held) {
    const meaning = storyHeldGroundText(held, turn.narratedFights);
    if (!turn.tells.some((tell) => tell.startsWith(meaning))) lines.push(meaning);
  }
  if (turn.knowledge.length) {
    lines.push(
      "What people here know and can say if the topic comes up (in their own words, never all at once):",
      ...turn.knowledge.map((known) => `- ${known.who ? `${known.who}: ` : ""}${known.text}`),
    );
  }
  if (turn.tells.length) lines.push("The story asks you to do this now:", ...turn.tells.map((tell) => `- ${tell}`));
  const options = turn.state.ended ? [] : storyOptionsOpen(story, turn.state.flags, party);
  const shownNow = options.filter((option) => option.choice === options[0]!.choice);
  if (shownNow.length) {
    const about = story.flags.find((flag) => flag.id === shownNow[0]!.choice)?.choice?.text?.replace(/[\s.]+$/u, "");
    lines.push(
      `The player has a choice to make${about ? `: ${about}${/[?!]$/u.test(about) ? "" : "."}` : "."} The Engine shows it under your reply, so lead the scene to it, end where they have to choose, and never write a [choices:] tag or choose for them:`,
      ...shownNow.map((option) => `- ${option.text}`),
      ...(() => {
        // One that isn't open was asked for and nothing said why not (Sonnet builder playtest, 2027-01-01).
        const flag = story.flags.find((each) => each.id === shownNow[0]!.choice);
        const shut = (flag?.choice?.options ?? []).filter(
          (option) => !shownNow.some((open) => open.event === `${flag!.id}-${option.id}`),
        );
        return shut.length
          ? [
              `Not open to them, because the party lacks something it takes (proof, an item, an ally): ${shut.map((option) => `"${option.text}"`).join(", ")}. Never name these yourself. If the player tries one, let the people there ask for what is missing, in a general way.`,
            ]
          : [];
      })(),
      `Only when the player's message already does one of these in their own words, mark it with [story: event="<id>"] and tell what they do: ${shownNow.map((option) => `${option.event} (${option.text})`).join(", ")}.`,
    );
  }
  const ended = turn.state.ended ? story.endings.find((ending) => ending.id === turn.state.ended) : undefined;
  if (ended && !turn.tripped.length) {
    lines.push(`The story has ended ("${ended.title}"). Do not mark any more story moments.`);
  }
  // Its own moments it cannot mark now (done, held back by their conditions, or the Engine's this turn),
  // so it never marks, and tells the beats of, a moment the Engine would refuse. Only the marking is
  // closed: a scene the Engine asks for this turn is still told, even one such a moment shares.
  const closed = story.events.filter(
    (event) =>
      event.gm &&
      event.when.on !== "chosen" &&
      (turn.tripped.includes(event.id) ||
        (!event.repeat && (turn.state.fired[event.id] ?? 0) > 0) ||
        !storyConditionsHold(event.if, turn.state.flags, party)),
  );
  if (closed.length) {
    lines.push(`Story moments you cannot mark now: ${closed.map((event) => event.id).join(", ")}.`);
  }
  return lines.join("\n");
}

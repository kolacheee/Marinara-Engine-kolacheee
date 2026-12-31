// ──────────────────────────────────────────────
// What a ruleset asks of the world itself (Capability API 1.880; the owner, 2026-12-26: "build the things for
// V20 as well as anything missing for other popular TTRPG"). All of it is optional and belongs to no one system:
//
//   clock      what happens to a sheet as the sun rises or sets: a vampire's nightly blood, motes at dawn
//   daylight   who the sun harms, and how much
//   feeding    a pool that is filled by going out for it: hunting for blood, a Garou's meditation, a ghoul's dose
//   secret     something the world must not notice, and what comes of it when it does: the Masquerade, the Veil, Heat
//   court      who rules a town in secret, its offices and houses, and the peace of its neutral ground
// ──────────────────────────────────────────────
import { z } from "zod";
import { promptSafeText } from "./prompt-safe-text.js";

const id = z
  .string()
  .max(64)
  .regex(/^[a-z][a-z0-9_-]*$/, "An id is lower-case letters, digits, _ and -");
const label = promptSafeText(60);

/** Whom a rule is for, read off one field of the sheet; everybody without it. */
const who = z
  .object({ field: id, is: z.array(z.string().min(1).max(60)).min(1).max(24) })
  .strict()
  .optional();

/** When on the clock a rule plays. The sun's hours are those of the place and the season. */
export const RULESET_WORLD_HOURS = ["sunrise", "noon", "sunset", "midnight"] as const;
export type RulesetWorldHour = (typeof RULESET_WORLD_HOURS)[number];
/** Or as a new session of the game begins (Capability API 1.954): Fate points come back to Refresh. */
export const RULESET_WORLD_TURNS = [...RULESET_WORLD_HOURS, "session"] as const;

export const RULESET_WORLD_CLOCK_MAX = 8;
/** How noticed a secret can become. */
export const RULESET_SECRET_MAX = 10;

const harm = z
  .object({
    /** A wound track with the kind of wound, or a pool. */
    track: id.optional(),
    kind: id.optional(),
    pool: id.optional(),
    amount: z.number().int().min(1).max(50),
  })
  .strict()
  .refine((one) => (one.track === undefined) !== (one.pool === undefined), "Harm marks one track or one pool")
  .refine((one) => (one.track === undefined) === (one.kind === undefined), "Harm on a track names its kind");

const wayToFeed = z
  .object({
    id,
    label,
    /** The skill it is rolled with, and how hard: the ruleset's own difficulty number, and the target each die
     *  must reach where it counts dice. */
    skill: id,
    /** Others it may be rolled with instead, for somebody whose sheet refuses the first untrained. */
    or: z.array(id).min(1).max(4).optional(),
    dc: z.number().int().min(-100).max(1000).optional(),
    threshold: z.number().int().min(2).max(100).optional(),
    /** What a success brings: so many, and dice on top. */
    gain: z
      .object({
        flat: z.number().int().min(0).max(100).default(0),
        dice: z
          .object({ count: z.number().int().min(1).max(10), sides: z.number().int().min(2).max(100) })
          .strict()
          .optional(),
      })
      .strict()
      .refine((gain) => gain.flat > 0 || !!gain.dice, "A success brings something"),
    /** Only in a settlement of at least so many people. */
    people: z.number().int().min(1).max(10_000_000).optional(),
    /** Out on the land, away from any settlement. */
    wild: z.literal(true).optional(),
    /** How far a failure shows the ruleset's secret (0: it never does). */
    shows: z.number().int().min(0).max(5).default(1),
    text: promptSafeText(160).optional(),
  })
  .strict();

export const rulesetWorldSchema = z
  .object({
    clock: z
      .array(
        z
          .object({
            at: z.enum(RULESET_WORLD_TURNS),
            /** The ruleset's own rest it plays on the sheet. */
            rest: id,
            who,
            label: label.optional(),
          })
          .strict(),
      )
      .min(1)
      .max(RULESET_WORLD_CLOCK_MAX)
      .optional(),
    /** What a night's sleep of the party plays on the sheets, for whom it is one (Capability API 1.885). */
    night: z
      .array(z.object({ rest: id, who, label: label.optional() }).strict())
      .min(1)
      .max(RULESET_WORLD_CLOCK_MAX)
      .optional(),
    daylight: z
      .object({
        label,
        who,
        harm,
        /** Minutes under the open sky for each time it harms. */
        every: z.number().int().min(1).max(1440).default(10),
        /** What the Game Master is told: what cover does, how they sleep by day. */
        text: promptSafeText(400).optional(),
      })
      .strict()
      .optional(),
    feeding: z
      .object({
        /** What it is called on the button: "Hunt", "Meditate". */
        label,
        who,
        pool: id,
        minutes: z.number().int().min(5).max(720).default(120),
        /** Only between sunset and sunrise. */
        night: z.literal(true).optional(),
        ways: z.array(wayToFeed).min(1).max(8),
        /** A state the sheet is put in as the pool stands: the first line its value is at or under. */
        low: z
          .object({
            state: id,
            steps: z
              .array(z.object({ at: z.number().int().min(0).max(1000), value: id }).strict())
              .min(1)
              .max(5),
            /** Above every line. */
            otherwise: id,
          })
          .strict()
          .optional(),
        text: promptSafeText(400).optional(),
      })
      .strict()
      .optional(),
    secret: z
      .object({
        /** "The Masquerade", "The Veil", "Heat". */
        label,
        /** Days for one step of what was noticed to be forgotten. */
        fades: z.number().int().min(1).max(365).default(7),
        /** What happens in a town this noticed, lowest first. */
        stages: z
          .array(
            z
              .object({ at: z.number().int().min(1).max(RULESET_SECRET_MAX), label, text: promptSafeText(240) })
              .strict(),
          )
          .min(1)
          .max(5),
        /** What gives it away, and what covers it up. */
        text: promptSafeText(400).optional(),
      })
      .strict()
      .optional(),
    court: z
      .object({
        /** "Prince", and what the court is called: "the Kindred of the city". */
        ruler: label,
        label,
        /** The other offices, the most important first. */
        offices: z.array(label).max(8).default([]),
        /** Whose a district can be: clans, tribes, gangs. */
        houses: z.array(label).max(24).default([]),
        /** What they call one ("clan"). */
        house: label.optional(),
        /** Neutral ground, and where it is likely kept. */
        sanctuary: z
          .object({ label, at: z.array(promptSafeText(40)).min(1).max(8) })
          .strict()
          .optional(),
        /** The smallest settlement that has one. */
        people: z.number().int().min(1).max(10_000_000).default(20_000),
        /** Unknown to everybody else: never in the Journal until met. */
        hidden: z.literal(true).optional(),
        /** Its customs: whom a newcomer must see, what is owed. */
        text: promptSafeText(400).optional(),
      })
      .strict()
      .optional(),
  })
  .strict()
  .refine((world) => Object.values(world).some((part) => part !== undefined), "World rules name at least one");

export type RulesetWorld = z.infer<typeof rulesetWorldSchema>;
export type RulesetWorldWho = z.infer<typeof who>;

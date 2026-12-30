// Who a Choose Your Action fight is against, and where: read out of the story by the game's own model, from the kinds the
// ruleset has. One small question at the start of a fight; every turn after it is the Engine's.
import {
  COMBAT_TEMPERAMENTS,
  CYA_PLACE_OPENINGS,
  cyaFoeKinds,
  type CyaOpening,
  type CyaRulesetFoe,
  type GameDifficulty,
  type RulesetCya,
  type RulesetDefinition,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { ChatMessage } from "../llm/base-provider.js";

const FOES_MAX = 8;
const ALLIES_MAX = 3;
const said = z.string().trim().min(1).max(80);
const looks = z.string().trim().min(3).max(160).optional().catch(undefined);
/** (Sonnet GURPS playtest, 2026-12-26: a heavyset sergeant of sixty was drawn young and slim, a man as a woman.) */
const LOOKS =
  '"looks": what they look like as the story has it, in a dozen words beginning with man, woman or creature: "man of sixty, heavyset, gray hair, police uniform"';
const ARMED =
  '"armed": the weapons the story gives them on any page, each named exactly and on its own ("snub-nosed revolver", "rapier"), left out only where it names none';
const castSchema = z.object({
  foes: z
    .array(
      z.object({
        kind: z.string(),
        name: said.optional(),
        place: z.number().optional(),
        armed: z.array(said).max(3).optional().catch(undefined),
        looks,
        temper: z
          .string()
          .transform((word) => word.trim().toLowerCase())
          .pipe(z.enum(COMBAT_TEMPERAMENTS))
          .optional()
          .catch(undefined),
      }),
    )
    .min(1),
  allies: z
    .array(z.object({ kind: z.string(), name: said, armed: z.array(said).max(3).optional().catch(undefined), looks }))
    .optional()
    .catch(undefined),
  scene: z.string().trim().max(400).optional().catch(undefined),
  places: z.array(said).max(6).optional().catch(undefined),
  openings: z
    .array(
      z.object({
        label: said,
        kind: z.string().optional(),
        place: z.number().optional(),
        hidden: z.boolean().optional(),
      }),
    )
    .max(6)
    .optional()
    .catch(undefined),
});

export interface CyaCast {
  foes: CyaRulesetFoe[];
  allies?: CyaRulesetFoe[];
  scene?: string;
  zones?: string[];
  openings: CyaOpening[];
}

/** What stands or lies about in open country, where the land is all that is known of a place. */
const LAND: Record<string, Array<[string, string]>> = {
  forest: [
    ["cover", "Thick trees"],
    ["footing", "Roots and wet leaves"],
  ],
  mountains: [
    ["height", "Loose rock on the slope"],
    ["drop", "A steep drop"],
  ],
  hills: [["height", "The crest of the hill"]],
  swamp: [["footing", "Sucking mud"]],
  marsh: [["footing", "Sucking mud"]],
  desert: [["footing", "Soft sand"]],
  snow: [["footing", "Deep snow"]],
  wasteland: [["cover", "Broken ground"]],
  plains: [["cover", "Tall grass"]],
  grass: [["cover", "Tall grass"]],
  farmland: [["cover", "A field wall"]],
};
export const cyaLandOpenings = (look: string | undefined): CyaOpening[] =>
  Object.entries(LAND)
    .find(([land]) => look?.includes(land))?.[1]
    .map(([kind, label], at) => ({ id: `place${at + 1}`, kind, label })) ?? [];

/** How much of an even fight the foes come to, by the game's difficulty, in percent. An even one is lost about as often as won. */
const FIGHT_SIZE: Readonly<Record<GameDifficulty, readonly [number, number]>> = {
  casual: [25, 40],
  normal: [40, 60],
  hard: [60, 80],
  brutal: [85, 110],
};
function cyaFightSize(difficulty: GameDifficulty, party?: number): string {
  const [low, high] = FIGHT_SIZE[difficulty];
  // Where a danger only has a threat, the total is told as one: nobody has to work out percentages.
  const share = (percent: number) => (party ? `${Math.round((percent * party) / 10) / 10}` : `${percent}%`);
  return `This game is played on ${difficulty}: choose kinds so that everybody together comes to between ${share(low)} and ${share(high)}${party ? "" : " of an even fight"}.`;
}

export function cyaCastPrompt(
  definition: RulesetDefinition,
  cya: RulesetCya,
  story: ReadonlyArray<{ role: string; content: string }>,
  party: readonly string[],
  /** Foes already settled: only the place is asked for. */
  settled?: readonly CyaRulesetFoe[],
  note?: string,
  /** How many of each kind would be an even fight for this party, by id. */
  even?: Readonly<Record<string, number>>,
  difficulty: GameDifficulty = "normal",
): ChatMessage[] {
  const match = (id: string) => {
    const count = even?.[id];
    if (count !== undefined && count < 0.05) return ", far too strong for this party";
    return count === undefined ? "" : `, even at ${count < 10 ? Math.round(count * 10) / 10 : Math.round(count)}`;
  };
  const kinds = [
    ...cya.foes.grades.map((one) => ({ one, threat: match(one.id) })),
    ...cya.foes.creatures.map((one) => ({ one, threat: even ? match(one.id) : `, threat ${one.threat}` })),
  ].map(({ one, threat }) => `- ${one.id}: ${one.label}${threat}${one.text ? ` (${one.text})` : ""}`);
  const zones = cya.zones
    ? `"places": two to five short names of the spots of this scene, in a row from where the party stands to the far end`
    : "";
  return [
    {
      role: "system",
      content: [
        `You set up a fight for a game of ${definition.name}. Read the story and answer with one JSON object and nothing else.`,
        ...(settled?.length
          ? [
              `Its foes are settled: ${settled.map((one) => one.name ?? one.kind).join(", ")}. Write "foes" with one entry for each, in this order: {"kind": ${[...new Set(settled.map((one) => `"${one.kind}"`))].join(" or ")}, "name": their name as given here${cya.weapons ? `, ${ARMED}` : ""}, ${LOOKS}}.`,
            ]
          : [
              `"foes": who the party fights, one entry each, at most ${FOES_MAX}: {"kind": an id from the list below, "name": what the story calls them${zones ? ', "place": the number of their spot, from 1' : ""}${cya.weapons ? ", " + ARMED : ""}, "temper": how they fight, one word of ${COMBAT_TEMPERAMENTS.join(", ")}, ${LOOKS}}. Take everybody on the last page who comes at the party, those who only now rise or step out included and each of them counted, and nobody of an earlier page who is not there now. Pick the kind that fits what each one is; for a person with no kind of their own, the grade that fits how capable they are. ${
                even
                  ? 'How strong they are is checked against this party as it stands: "even at 4" means that four of that kind together would be an even fight for the whole party. Shares add up: one of a kind that is even at 4 and one that is even at 2 make three quarters of an even fight.'
                  : `Threat is measured beside one member of the party, and adds up: for these ${party.length} a total of ${party.length} is an even fight.`
              } ${cyaFightSize(difficulty, even ? undefined : party.length)} Never leave out anybody the story has: where there are many of them, or where the total would be too high, give them weaker kinds that still fit, and the stronger kind only to whoever leads them. Where the total would be too low, give stronger kinds that still fit, or let more of them come if the story leaves room for it. Go past that only for a foe the story has plainly shown to be too strong for the party.`,
            ]),
        `Kinds:\n${kinds.join("\n")}`,
        `"allies": whoever else of the story fights at the party's side right now, at most ${ALLIES_MAX}: {"kind": an id from the list, "name": what the story calls them${cya.weapons ? ', "armed": as above' : ""}, "looks": as above}. Never one of the party, never one of the foes, and nobody who only watches, hides or has gone. Usually there is nobody: leave it out then.`,
        `"scene": where it happens, in one sentence.`,
        ...(zones ? [`${zones}.`] : []),
        `"openings": up to four things of the place that could be used in the fight: {"label": two to five words, "kind": one of ${CYA_PLACE_OPENINGS.join(", ")}${zones ? ', "place": the number of its spot' : ""}, "hidden": true if nobody has noticed it yet}. Only what the story has or what must be there.`,
        ...(note ? [note] : []),
      ].join("\n"),
    },
    {
      role: "user",
      content: [
        `The party: ${party.join(", ")}.`,
        "The story so far, the latest last:",
        ...story.map((one) => `${one.role === "user" ? "PLAYER" : "GAME MASTER"}: ${one.content.slice(-3500)}`),
      ].join("\n\n"),
    },
  ];
}

/** Reads the model's answer against the kinds the ruleset has. Null where it names no foe there is. */
export function readCyaCast(
  cya: RulesetCya,
  answer: unknown,
  settled?: readonly CyaRulesetFoe[],
  party: readonly string[] = [],
): CyaCast | null {
  const read = castSchema.safeParse(answer);
  if (!read.success) return settled?.length ? { foes: [...settled], openings: [] } : null;
  const taken = new Set(party.map((name) => name.trim().toLowerCase()));
  const kinds = cyaFoeKinds(cya);
  const plain = (words: string) =>
    words
      .toLowerCase()
      .replace(/[^a-z0-9]+/gu, " ")
      .trim();
  const kindOf = (kind: string) => kinds.find((one) => one.id === kind || plain(one.label) === plain(kind));
  const { scene, places, openings } = read.data;
  const zone = (place: number | undefined) =>
    cya.zones && place && place >= 1 && place <= (places?.length ?? 0) ? `zone${Math.round(place)}` : undefined;
  const foes = settled?.length
    ? settled.map((one, at) => {
        // Who they are stays; what the story says of their weapons and looks is added.
        const said =
          read.data.foes.find((foe) => foe.name && one.name && plain(foe.name) === plain(one.name)) ??
          (read.data.foes.length === settled.length ? read.data.foes[at] : undefined);
        return {
          ...one,
          ...(!one.arms?.length && said?.armed?.length ? { arms: said.armed } : {}),
          ...(!one.looks && said?.looks ? { looks: said.looks } : {}),
        };
      })
    : read.data.foes.slice(0, FOES_MAX).flatMap(({ kind, name, place, armed, looks, temper }) => {
        const found = kindOf(kind);
        return found
          ? [
              {
                kind: found.id,
                ...(name ? { name } : {}),
                ...(zone(place) ? { at: zone(place)! } : {}),
                ...(armed?.length ? { arms: armed } : {}),
                ...(looks ? { looks } : {}),
                ...(temper ? { temper } : {}),
              },
            ]
          : [];
      });
  if (!foes.length) return null;
  for (const foe of foes) if (foe.name) taken.add(foe.name.toLowerCase());
  const allies = (read.data.allies ?? []).flatMap(({ kind, name, armed, looks }) => {
    const found = kindOf(kind);
    if (!found || taken.has(name.toLowerCase())) return [];
    taken.add(name.toLowerCase());
    return [{ kind: found.id, name, ...(armed?.length ? { arms: armed } : {}), ...(looks ? { looks } : {}) }];
  });
  return {
    foes,
    ...(allies.length ? { allies: allies.slice(0, ALLIES_MAX) } : {}),
    ...(scene ? { scene } : {}),
    ...(cya.zones && (places?.length ?? 0) > 1 ? { zones: places! } : {}),
    openings: (openings ?? []).slice(0, 4).map((one, at) => ({
      id: `place${at + 1}`,
      kind: (CYA_PLACE_OPENINGS as readonly string[]).includes(one.kind ?? "") ? one.kind! : "place",
      label: one.label,
      ...(zone(one.place) ? { at: zone(one.place)! } : {}),
      ...(one.hidden ? { hidden: true } : {}),
    })),
  };
}

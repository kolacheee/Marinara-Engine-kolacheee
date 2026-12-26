// Who a Choose Your Action fight is against, and where: read out of the story by the game's own model, from the kinds the
// ruleset has. One small question at the start of a fight; every turn after it is the Engine's.
import {
  CYA_PLACE_OPENINGS,
  cyaFoeKinds,
  type CyaOpening,
  type CyaRulesetFoe,
  type RulesetCya,
  type RulesetDefinition,
} from "@marinara-engine/shared";
import { z } from "zod";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createConnectionsStorage } from "../storage/connections.storage.js";
import { createLLMProvider } from "../llm/provider-registry.js";
import type { ChatMessage } from "../llm/base-provider.js";
import { resolveStoredChatOptions } from "../generation/generation-parameters.js";
import { withConnectionThinkingHeadroom } from "../generation/agent-generation-parameters.js";
import { parseJSON } from "./combat-encounter-blueprint.js";
import { resolveGameConnection } from "./connection.service.js";

const FOES_MAX = 8;
const said = z.string().trim().min(1).max(80);
const castSchema = z.object({
  foes: z.array(z.object({ kind: z.string(), name: said.optional(), place: z.number().optional() })).min(1),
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

export function cyaCastPrompt(
  definition: RulesetDefinition,
  cya: RulesetCya,
  story: ReadonlyArray<{ role: string; content: string }>,
  party: readonly string[],
  /** Foes already settled: only the place is asked for. */
  settled?: readonly CyaRulesetFoe[],
  note?: string,
): ChatMessage[] {
  const kinds = [
    ...cya.foes.grades.map((one) => ({ one, threat: "" })),
    ...cya.foes.creatures.map((one) => ({ one, threat: `, threat ${one.threat}` })),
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
              `Its foes are settled: ${settled.map((one) => one.name ?? one.kind).join(", ")}. Leave "foes" as [{"kind":"${settled[0]!.kind}"}].`,
            ]
          : [
              `"foes": who the party fights, one entry each, at most ${FOES_MAX}: {"kind": an id from the list below, "name": what the story calls them${zones ? ', "place": the number of their spot, from 1' : ""}}. Take exactly those the story says are there. Pick the kind that fits what each one is; for a person with no kind of their own, the grade that fits how capable they are. Threat is measured beside one member of the party: 1 is an even fight.`,
              `Kinds:\n${kinds.join("\n")}`,
            ]),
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
export function readCyaCast(cya: RulesetCya, answer: unknown, settled?: readonly CyaRulesetFoe[]): CyaCast | null {
  const read = castSchema.safeParse(answer);
  if (!read.success) return settled?.length ? { foes: [...settled], openings: [] } : null;
  const kinds = cyaFoeKinds(cya);
  const plain = (words: string) =>
    words
      .toLowerCase()
      .replace(/[^a-z0-9]+/gu, " ")
      .trim();
  const { scene, places, openings } = read.data;
  const zone = (place: number | undefined) =>
    cya.zones && place && place >= 1 && place <= (places?.length ?? 0) ? `zone${Math.round(place)}` : undefined;
  const foes = settled?.length
    ? [...settled]
    : read.data.foes.slice(0, FOES_MAX).flatMap(({ kind, name, place }) => {
        const found = kinds.find((one) => one.id === kind || plain(one.label) === plain(kind));
        return found
          ? [{ kind: found.id, ...(name ? { name } : {}), ...(zone(place) ? { at: zone(place)! } : {}) }]
          : [];
      });
  if (!foes.length) return null;
  return {
    foes,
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

export async function askCyaCast(
  db: DB,
  chatId: string,
  prompt: ChatMessage[],
): Promise<{ ok: true; answer: unknown } | { ok: false; error: string }> {
  const chat = await createChatsStorage(db).getById(chatId);
  if (!chat) return { ok: false, error: "Chat not found." };
  const { conn, baseUrl } = await resolveGameConnection(createConnectionsStorage(db), null, chat);
  const provider = createLLMProvider(
    conn.provider,
    baseUrl,
    conn.apiKey,
    conn.maxContext,
    conn.openrouterProvider,
    conn.maxTokensOverride,
    conn.claudeFastMode === "true",
    conn.treatAsLocalEndpoint === "true",
    conn.defaultParameters,
    conn.id,
  );
  const stored = resolveStoredChatOptions(conn.defaultParameters, conn.provider, conn.model);
  // A short list needs no long thought: whatever the connection thinks at, this thinks little.
  const thinks = !!stored.reasoningEffort && stored.reasoningEffort !== "none";
  const effort = thinks ? ("low" as const) : stored.reasoningEffort;
  const result = await provider.chatComplete(prompt, {
    model: conn.model,
    ...stored,
    ...(effort !== undefined ? { reasoningEffort: effort } : {}),
    enableThinking: thinks,
    maxTokens: withConnectionThinkingHeadroom({
      provider: conn.provider,
      model: conn.model ?? "",
      maxTokens: 2000,
      reasoningEffort: thinks ? "low" : null,
      maxTokensOverride: conn.maxTokensOverride,
    }),
  });
  logger.info(
    "[game/cya:cast] chatId=%s model=%s finish=%s chars=%d",
    chatId,
    conn.model ?? "",
    result.finishReason,
    result.content?.length ?? 0,
  );
  try {
    return { ok: true, answer: parseJSON(result.content ?? "") };
  } catch {
    return { ok: false, error: "The model's answer could not be read." };
  }
}

// The reason text is shared so the client-side reply checkup (diagnoseReply) can reuse it.
export { GENERIC_EMPTY_RESPONSE_MESSAGE, describeEmptyModelResponse } from "@marinara-engine/shared";

/** Endings that mean a reply was cut off, stopped, blocked or handed to a tool before it was finished. */
const UNFINISHED_FINISH_REASONS = new Set(["length", "abort", "error", "content_filter", "refusal", "tool_calls"]);

/**
 * Whether a reply ended before it was finished. Any other ending counts as finished: OpenAI's "stop",
 * Anthropic's own "end_turn" or "stop_sequence" (passed through as is), or none at all. Callers that asked for a
 * format judge the reply by whether it has that format, not by how the provider named its ending.
 */
export function replyUnfinished(finishReason: string | null | undefined): boolean {
  return !!finishReason && UNFINISHED_FINISH_REASONS.has(finishReason);
}

/**
 * The output budget that actually went to the provider. Routes compute
 * max_tokens before the connection-level override is applied; the provider
 * caps it on the way out (BaseLLMProvider.applyMaxTokensCap). Quote the capped
 * number, or "16 of 4096" is what the user reads when 16 is what was sent.
 */
export function sentOutputBudget(
  maxTokens: number | null | undefined,
  maxTokensOverride: number | null | undefined,
): number | undefined {
  if (typeof maxTokens !== "number" || !Number.isFinite(maxTokens) || maxTokens <= 0) return undefined;
  if (typeof maxTokensOverride === "number" && Number.isFinite(maxTokensOverride) && maxTokensOverride > 0) {
    return Math.min(maxTokens, Math.floor(maxTokensOverride));
  }
  return maxTokens;
}

/** A provider's summary of the model's thoughts: a bold title on a line of its own, then the model on what it is doing
 *  ("**Examining hidden discoveries**\n\nI am analyzing ..."). No story, however the reply ended. */
const THOUGHT_SUMMARY =
  /^\s*\*\*[^*\n]{3,120}\*\*[ \t]*\n\s*(?:[^\n]{0,160}\b)?(?:I(?:'m|’m|'ve|’ve|'ll|’ll| am| have| will| need| think)|my)\b/iu;

/** Nothing but the titles of a thought summary, one after the other: "**Reads the ledger****Works the cord loose**".
 *  (Call of Cthulhu playtest, 2026-12-30: two replies of these were shown as the story.) */
const TITLES_ONLY = /^[\s\u200b]*(?:\*\*[^*\n]{3,120}\*\*[\s\u200b]*)+(?:\*\*[^*\n]{0,120})?$/u;

/** A model planning out loud: what it says to itself before it writes, never how a story opens. */
const PLANNING_OPENER =
  /^\s*(?:(?:ok(?:ay)?|alright|hmm|right|so)[,.]?\s+)?(?:let me (?:look|think|check|see|start|analy[sz]e|plan|parse|review|consider|work|figure)\b|(?:we|i) (?:need|have) to (?:write|respond|continue|produce|resolve|narrate|figure|generate|output)\b|the (?:user|player) (?:wants|asks|asked|is asking|has (?:declared|asked|chosen|sent|said))\b)/iu;

/** Text that ends like a finished sentence, line or tag, in any script. */
const ENDS_FINISHED = /[\p{P}\p{S}]\s*$/u;

/**
 * Whether a reply with no visible text should show its provider thinking as the reply instead.
 *
 * Some OpenAI-compatible providers put the assistant's answer in the reasoning field. Conversation
 * mode recovers that only when reasoning was not requested. Game Mode requests reasoning by
 * default, so it recovers too, but only from a reply that finished: one cut off mid-thought (most
 * often a reasoning model that spent its whole output budget thinking) holds real thinking, and
 * showing it would put the Game Master's plan in the narration box. Thinking the model tagged
 * inline is never an answer, so Game Mode recovers only from the provider's reasoning field.
 */
export function thinkingOnlyReplyPromotable(args: {
  chatMode: string;
  reasoningRequested: boolean;
  finishReason: string | null | undefined;
  providerThinking: string;
}): boolean {
  if (args.chatMode === "conversation") return !args.reasoningRequested;
  if (args.chatMode !== "game") return false;
  return (
    !replyUnfinished(args.finishReason) &&
    args.providerThinking.trim().length > 0 &&
    !THOUGHT_SUMMARY.test(args.providerThinking) &&
    !TITLES_ONLY.test(args.providerThinking) &&
    !PLANNING_OPENER.test(args.providerThinking) &&
    // A provider that names no ending says nothing about whether it was cut off, so the text has to.
    // (gemini-4-hydrogen, 2026-12-29: 15,000 characters of planning that stopped mid-tag were shown as the story.)
    (!!args.finishReason || ENDS_FINISHED.test(args.providerThinking))
  );
}

import type {
  GenerationFallbackAgent,
  GenerationFallbackNotice,
  GenerationFallbackNotifier,
} from "@marinara-engine/shared";
import { createAsyncContext } from "../../platform/async-context.js";
export type { GenerationFallbackNotice, GenerationFallbackNotifier } from "@marinara-engine/shared";

export const GENERATION_FALLBACK_HEADER = "X-Marinara-Fallback-Used";

const fallbackNotifierContext = createAsyncContext<GenerationFallbackNotifier>();
const fallbackAgentsContext = createAsyncContext<GenerationFallbackAgent[]>();
const fallbackStartContext = createAsyncContext<() => void>();

export function runWithGenerationFallbackNotifier<T>(notifier: GenerationFallbackNotifier, callback: () => T): T {
  return fallbackNotifierContext.run(notifier, callback);
}

/** Names the agents a request runs for, so a fallback inside it says whose request failed over (#10017). */
export function runWithFallbackAgents<T>(agents: GenerationFallbackAgent[], callback: () => T): T {
  return fallbackAgentsContext.run(agents, callback);
}

export function currentFallbackAgents(): GenerationFallbackAgent[] | undefined {
  return fallbackAgentsContext.getStore();
}

/**
 * Hears that a request made inside `callback` goes to its fallback, because its first connection failed. The notifier
 * above does not hear every one: a provider built with a notifier of its own reports there instead.
 */
export function runWithFallbackListener<T>(onFallbackStart: () => void, callback: () => T): T {
  return fallbackStartContext.run(onFallbackStart, callback);
}

/** The first connection is given up, and its fallback is asked next. */
export function markFallbackStart(): void {
  fallbackStartContext.getStore()?.();
}

export async function notifyGenerationFallback(notice: GenerationFallbackNotice): Promise<void> {
  await fallbackNotifierContext.getStore()?.(notice);
}

export function encodeGenerationFallbackNotice(notice: GenerationFallbackNotice): string {
  return encodeURIComponent(JSON.stringify(notice));
}

/** The last fallback notice of each request (keyed by its reply), so an empty reply can say why the primary failed
 *  before the fallback also returned nothing (playtest, 2026-12-23: three turns read only "empty response" while the
 *  primary had said nothing for 90 s). */
const lastNotices = new WeakMap<object, GenerationFallbackNotice>();
export function rememberFallbackNotice(request: object, notice: GenerationFallbackNotice): void {
  lastNotices.set(request, notice);
}

const FAILURE_WORDS: Record<string, string> = {
  rate_limit: "it hit a rate limit",
  auth: "the key was refused",
  not_found: "the model was not found",
  timeout: "it timed out",
  network: "the connection failed",
  server: "the provider had a server error",
  empty: "it returned nothing",
  error: "it returned an error",
};

/** "claude (model) failed: The model said nothing for 90 s. The fallback, gem (model), then returned nothing." */
export function fallbackEmptyReason(request: object): string | undefined {
  const notice = lastNotices.get(request);
  const failed = notice?.failed;
  if (!notice || !failed) return undefined;
  const name = (n?: string, m?: string) => [n, m && m !== n ? `(${m})` : ""].filter(Boolean).join(" ") || "The primary";
  const why =
    failed.detail?.trim() ||
    `${FAILURE_WORDS[failed.reason] ?? "it failed"}${failed.status ? ` (${failed.status})` : ""}`;
  return `${name(failed.connectionName, failed.model)} failed: ${why.replace(/[.\s]*$/, ".")} The fallback, ${name(notice.connectionName, notice.model)}, then returned nothing. Try again, or pick another connection for this chat in Chat settings.`;
}

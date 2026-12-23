import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { COMPANY_WARNING_TITLE, type GameCompany } from "@marinara-engine/shared";

/** Says aloud what befell the company's places since the game was opened: a break-in, a permit run out, a job stopped,
 *  someone about to leave or starving.
 *  The journal keeps them all, but nobody looks there for a theft they don't know of. */
export function useCompanyNewsToasts(chatId: string, company: unknown, journal: unknown) {
  const told = useRef<{ chatId: string; seen: Set<string> } | null>(null);
  useEffect(() => {
    const entries = (
      journal as { entries?: Array<{ timestamp?: string; title?: string; content?: string }> } | undefined
    )?.entries;
    if (!company && !entries) return;
    const news: Array<{ day: number | string; text: string }> = [
      ...((company as GameCompany | undefined)?.news ?? []).filter((one) => !one.work),
      ...(entries ?? [])
        .filter((one) => one.title === COMPANY_WARNING_TITLE && one.content)
        .map((one) => ({ day: one.timestamp ?? "", text: one.content! })),
    ];
    const keyOf = (one: { day: number | string; text: string }) => `${one.day}|${one.text}`;
    if (told.current?.chatId !== chatId) {
      told.current = { chatId, seen: new Set(news.map(keyOf)) };
      return;
    }
    const seen = told.current.seen;
    const fresh = news.filter((one) => !seen.has(keyOf(one)));
    for (const one of fresh) seen.add(keyOf(one));
    // a long absence can bring several at once: the latest three, the rest are in the journal
    for (const one of fresh.slice(-3)) toast.info(one.text, { duration: 8000 });
  }, [chatId, company, journal]);
}

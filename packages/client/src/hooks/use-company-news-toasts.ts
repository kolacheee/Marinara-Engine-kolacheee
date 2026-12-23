import { useEffect, useRef } from "react";
import { toast } from "sonner";
import type { GameCompany } from "@marinara-engine/shared";

/** Says aloud what befell the company's places since the game was opened: a break-in, a permit run out, a job stopped.
 *  The journal keeps them all, but nobody looks there for a theft they don't know of. */
export function useCompanyNewsToasts(chatId: string, company: unknown) {
  const told = useRef<{ chatId: string; seen: Set<string> } | null>(null);
  useEffect(() => {
    if (!company) return;
    const news = ((company as GameCompany).news ?? []).filter((one) => !one.work);
    const keyOf = (one: { day: number; text: string }) => `${one.day}|${one.text}`;
    if (told.current?.chatId !== chatId) {
      told.current = { chatId, seen: new Set(news.map(keyOf)) };
      return;
    }
    const seen = told.current.seen;
    const fresh = news.filter((one) => !seen.has(keyOf(one)));
    for (const one of fresh) seen.add(keyOf(one));
    // a long absence can bring several at once: the latest three, the rest are in the journal
    for (const one of fresh.slice(-3)) toast.info(one.text, { duration: 8000 });
  }, [chatId, company]);
}

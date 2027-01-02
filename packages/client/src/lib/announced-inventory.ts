// What a turn did to the bags is announced as its reply is read. A page loaded again reads the reply again, so what
// was announced is kept for the tab.
const KEY = "marinara:announced-inventory";

interface Announced {
  turn: string;
  said: string[];
}

export function createAnnouncedInventory(storage: () => Pick<Storage, "getItem" | "setItem">) {
  const stored = (): Announced => {
    try {
      const read = JSON.parse(storage().getItem(KEY) ?? "null") as Announced | null;
      if (typeof read?.turn === "string" && Array.isArray(read.said)) return { turn: read.turn, said: [...read.said] };
    } catch {
      // Without storage every reading announces.
    }
    return { turn: "", said: [] };
  };
  let earlier: Announced | undefined;
  let now: Announced | undefined;
  /** Of a turn's updates, those not announced before the page was last loaded; they are kept as announced. */
  return <T>(turn: string, updates: readonly T[]): T[] => {
    earlier ??= stored();
    if (now?.turn !== turn) now = { turn, said: earlier.turn === turn ? [...earlier.said] : [] };
    const fresh = updates.filter((update) => {
      const at = earlier!.turn === turn ? earlier!.said.indexOf(JSON.stringify(update)) : -1;
      if (at >= 0) earlier!.said.splice(at, 1);
      return at < 0;
    });
    now.said.push(...fresh.map((update) => JSON.stringify(update)));
    try {
      storage().setItem(KEY, JSON.stringify(now));
    } catch {
      // As above.
    }
    return fresh;
  };
}

export const notYetAnnounced = createAnnouncedInventory(() => window.sessionStorage);

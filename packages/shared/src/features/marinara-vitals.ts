// Wounds a Classic fighter carries between fights, kept on their game card (moved here from the server so the
// company can mend its reserves too).

/** What a Classic fighter carries out of a fight (owner 12-21: HP stays as it is until the member is healed or
 *  rests): kept on their game card as what they are down from their most, so a level gained between keeps the
 *  wound and not a stale total. No entry: whole. */
export interface MarinaraVitals {
  hpLost: number;
  mpLost: number;
}

export function readMarinaraVitals(card: Record<string, unknown> | undefined): MarinaraVitals | null {
  const raw = card?.marinaraVitals as Partial<MarinaraVitals> | undefined;
  if (!raw || typeof raw !== "object") return null;
  const hpLost = Math.max(0, Math.round(Number(raw.hpLost) || 0));
  const mpLost = Math.max(0, Math.round(Number(raw.mpLost) || 0));
  return hpLost || mpLost ? { hpLost, mpLost } : null;
}

/** A card with its vitals set (or taken off when whole). */
export function withMarinaraVitals<T extends Record<string, unknown>>(card: T, vitals: MarinaraVitals | null): T {
  const { marinaraVitals: _old, ...rest } = card as T & { marinaraVitals?: unknown };
  return (vitals && (vitals.hpLost > 0 || vitals.mpLost > 0) ? { ...rest, marinaraVitals: vitals } : rest) as T;
}

/** A rest's worth of recovery on every card: "full" makes them whole, "half" gives back half of what each is down. */
export function restMarinaraVitals(
  cards: readonly Record<string, unknown>[],
  rest: "full" | "half",
): Record<string, unknown>[] | null {
  let touched = false;
  const next = cards.map((card) => {
    const vitals = readMarinaraVitals(card);
    if (!vitals) return card;
    touched = true;
    return withMarinaraVitals(
      card,
      rest === "full" ? null : { hpLost: Math.floor(vitals.hpLost / 2), mpLost: Math.floor(vitals.mpLost / 2) },
    );
  });
  return touched ? next : null;
}

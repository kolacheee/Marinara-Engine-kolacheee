// Wounds a Classic fighter carries between fights, kept on their game card (moved here from the server so the
// company can mend its reserves too).

/** What a Classic fighter carries out of a fight (owner 12-21: HP stays as it is until the member is healed or
 *  rests): kept on their game card as what they are down from their most, so a level gained between keeps the
 *  wound and not a stale total. No entry: whole. */
export interface MarinaraVitals {
  hpLost: number;
  mpLost: number;
  /** Of `hpLost`, what starving took: off the most they can have until they are fed (owner 12-19). */
  starved?: number;
}

export function readMarinaraVitals(card: Record<string, unknown> | undefined): MarinaraVitals | null {
  const raw = card?.marinaraVitals as Partial<MarinaraVitals> | undefined;
  if (!raw || typeof raw !== "object") return null;
  const hpLost = Math.max(0, Math.round(Number(raw.hpLost) || 0));
  const mpLost = Math.max(0, Math.round(Number(raw.mpLost) || 0));
  const starved = Math.min(hpLost, Math.max(0, Math.round(Number(raw.starved) || 0)));
  return hpLost || mpLost ? { hpLost, mpLost, ...(starved ? { starved } : {}) } : null;
}

/** Vitals after a healing: what starving took stays gone, whatever heals. */
export function healedMarinaraVitals(was: MarinaraVitals, to: { hpLost: number; mpLost: number }): MarinaraVitals {
  const starved = was.starved ?? 0;
  return { ...was, hpLost: Math.max(starved, to.hpLost), mpLost: Math.max(0, to.mpLost) };
}

/** Days without food on a Classic fighter with this much health (owner 12-19): each day takes 5% of it for every day
 *  starved so far, off their most as well, and never their last hit point. Null when there is nothing left to take. */
export function starveMarinaraVitals(
  was: MarinaraVitals | null,
  maxHp: number,
  days: { starved: number; new: number },
): MarinaraVitals | null {
  let amount = 0;
  for (let day = Math.max(1, days.starved - days.new + 1); day <= days.starved; day++)
    amount += Math.ceil(maxHp * 0.05 * day);
  const hpLost = was?.hpLost ?? 0;
  amount = Math.min(amount, Math.max(0, maxHp - hpLost - 1));
  return amount > 0
    ? { hpLost: hpLost + amount, mpLost: was?.mpLost ?? 0, starved: (was?.starved ?? 0) + amount }
    : null;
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
      healedMarinaraVitals(
        vitals,
        rest === "full"
          ? { hpLost: 0, mpLost: 0 }
          : { hpLost: Math.floor(vitals.hpLost / 2), mpLost: Math.floor(vitals.mpLost / 2) },
      ),
    );
  });
  return touched ? next : null;
}

// A party that is bound, caged or locked in (Sonnet fantasy playtest, 2026-12-25: tied up after a lost fight, it walked
// about the cell and fought with the weapons it had lost). The Game Master says so in each reply while it lasts, and the
// newest reply alone decides, so nobody stays held because a word was forgotten.
const HELD = /\[held:\s*(?:by\s*=\s*)?"?([^"\]]{1,80}?)"?\s*\]/iu;

/** Who or what holds the party, by the newest reply; none when it is free to go. */
export function partyHeldBy(reply: string | null | undefined): string | undefined {
  const who = HELD.exec(reply ?? "")?.[1]?.trim();
  return who && !/^(?:no|none|nobody|free|false)$/iu.test(who) ? who : undefined;
}

/** For the Game Master, wherever a scene could end with the party held. */
export const PARTY_HELD_PROMPT =
  'While the party is bound, caged or locked in and cannot walk off, end the reply with [held: "by whom or what"], again in every reply for as long as it lasts: the map then keeps it where it is, and what it does is told in words. Leave the tag out in the reply that frees it.';

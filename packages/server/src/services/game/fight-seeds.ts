// A fight begun again from the save of its own start is the same fight: the same board, and the same order of turns.
// The seed is kept between the save taking the lost fight away and the screen beginning it anew, a moment later.
const seeds = new Map<string, number>();
const keyOf = (chatId: string, anchor: string) => `${chatId}\n${anchor}`;

export function keepFightSeed(chatId: string, anchor: string, savedFight: string): void {
  try {
    const { seed } = JSON.parse(savedFight) as { seed?: unknown };
    if (typeof seed !== "number") return;
    seeds.set(keyOf(chatId, anchor), seed);
    // Only the newest few are ever asked for.
    if (seeds.size > 50) seeds.delete(seeds.keys().next().value!);
  } catch {
    // A fight that cannot be read is begun with a seed of its own.
  }
}

/** The kept seed of the fight that began at this message, once. */
export function takeFightSeed(chatId: string, anchor: string): number | undefined {
  const key = keyOf(chatId, anchor);
  const seed = seeds.get(key);
  seeds.delete(key);
  return seed;
}

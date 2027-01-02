import {
  marinaraClass,
  marinaraPartyFighter,
  readMarinaraCardProgression,
  readMarinaraVitals,
  type MarinaraCardProgression,
} from "@marinara-engine/shared";
import type { GameMenuCard, StoredMenuCard } from "./game-menu-types";

const HP = /^(hp|health|hit points?|vitality)$/i;
const MP = /^(mp|mana|magic|energy|sp)$/i;
const STAMINA = /^(stamina|st)$/i;

/** `open`: an amount with no top worth saying. `label`: what a ruleset calls it, where the words of the menu would not fit. */
export type MemberBar = { kind: "hp" | "mp" | "st"; value: number; max: number; label?: string; open?: boolean };

/** A member's health, magic and stamina: a Classic fighter's from their class and wounds, anyone else's from their card. */
export function memberBars(card: GameMenuCard | undefined, stored?: StoredMenuCard, fighting = false): MemberBar[] {
  const own = [...(card?.stats ?? []), ...(card?.gameCard?.rpgStats?.pools ?? [])];
  const progression = stored ? readMarinaraCardProgression(stored.marinara) : null;
  if (progression && !fighting) {
    const fighter = marinaraPartyFighter(card?.title ?? "", card?.title ?? "", progression);
    const vitals = readMarinaraVitals(stored);
    return [
      {
        kind: "hp",
        value: Math.max(0, fighter.maxHp - (vitals?.hpLost ?? 0)),
        // (what hunger took off the most is off it in a fight too: 30 here and 16 there, space playtest, 2027-01-02)
        max: Math.max(1, fighter.maxHp - (vitals?.starved ?? 0)),
      },
      { kind: "mp", value: Math.max(0, fighter.maxMp - (vitals?.mpLost ?? 0)), max: fighter.maxMp },
      { kind: "st", value: fighter.maxStamina, max: fighter.maxStamina },
    ];
  }
  const found: MemberBar[] = [];
  for (const [kind, pattern] of [
    ["hp", HP],
    ["mp", MP],
    ["st", STAMINA],
  ] as const) {
    const stat = own.find((each) => pattern.test(each.name.trim()));
    if (stat) found.push({ kind, value: stat.value, max: stat.max ?? stat.value });
    else if (kind === "hp" && card?.gameCard?.rpgStats?.hp)
      found.push({ kind, value: card.gameCard.rpgStats.hp.value, max: card.gameCard.rpgStats.hp.max });
  }
  return found;
}

/** What is left of a card's stats once the bars have been taken out. */
export function memberAttributes(card: GameMenuCard | undefined): Array<{ name: string; value: string }> {
  const shown = (card?.stats ?? []).filter(
    (stat) => ![HP, MP, STAMINA].some((pattern) => pattern.test(stat.name.trim())),
  );
  const names = new Set(shown.map((stat) => stat.name.trim().toLowerCase()));
  return [
    ...shown,
    ...(card?.gameCard?.rpgStats?.attributes ?? []).filter((each) => !names.has(each.name.trim().toLowerCase())),
  ].map((stat) => ({
    name: stat.name,
    value: "max" in stat && stat.max ? `${stat.value}/${stat.max}` : String(stat.value),
  }));
}

/** A class the Game Master copied from the sheet's own ids: "get_of_fenris" is "Get of Fenris", "brujah" is "Brujah"
 *  (Sonnet Werewolf and V20 playtests, 2026-12-27). */
const inWords = (name: string) =>
  /^[a-z\d]+(?:_[a-z\d]+)*$/u.test(name)
    ? name
        .split("_")
        .map((word, at) => (at && /^(?:of|the|and|in|to)$/u.test(word) ? word : word[0]!.toUpperCase() + word.slice(1)))
        .join(" ")
    : name;

/** "Lancer" and 8, wherever the game keeps them. A first fight gives a story's netrunner a class to fight as: both are
 *  told ("Netrunner · Channeler"), so nobody's title is swapped for another. */
export function memberClass(
  card: GameMenuCard | undefined,
  progression: MarinaraCardProgression | null | undefined,
  stored?: StoredMenuCard | null,
): { name?: string; level?: number } {
  const told = inWords(card?.gameCard?.class?.trim() || (typeof stored?.class === "string" ? stored.class.trim() : ""));
  if (!progression) return { name: told || undefined, level: card?.level };
  const fights = marinaraClass(progression.activeClass)?.label ?? progression.activeClass;
  const same = !told || told.toLowerCase().includes(fights.toLowerCase());
  return { name: same ? told || fights : `${told} · ${fights}`, level: progression.level };
}

// Injuries that last (the owner, 2026-12-25: a bad arm, a scar, weeks to heal). One who goes down in a Classic fight may
// come out of it with something a night's sleep doesn't mend: a stat is lower until it has healed, a healer's care
// halves what is left of it, and a bad one can leave a scar, which costs nothing and is there for good. The Game
// Master gives one with `[hurt: …]` when the story does the damage. Kept on the game card beside the wounds.
import { normalizeCharacterLookupName } from "../utils/character-lookup-name.js";
import { isJsonRecord } from "../utils/json-record.js";
import { readGmTagAttributes } from "../utils/skill-check-tag.js";
import type { MarinaraStat } from "./marinara-classes.js";

export const GAME_HURT_PARTS = ["arm", "hand", "leg", "ribs", "head"] as const;
export type GameHurtPart = (typeof GAME_HURT_PARTS)[number];
export interface GameHurt {
  part: GameHurtPart;
  /** The story's own words for it ("a broken wrist"); absent, the plain ones. */
  what?: string;
  /** The day it happened and the day it is healed. */
  day: number;
  until: number;
  /** A healer has seen to it. */
  cared?: true;
  /** What it leaves behind, for good ("a pale scar across the left arm"), told once it has healed. */
  scar?: string;
}

/** What each part costs while it heals. */
export const GAME_HURT_STAT: Record<GameHurtPart, MarinaraStat> = {
  arm: "strength",
  hand: "skill",
  leg: "speed",
  ribs: "defense",
  head: "magic",
};
export const GAME_HURT_PCT = 0.15;
export const GAME_HURT_WORDS: Record<GameHurtPart, string> = {
  arm: "a broken arm",
  hand: "a crushed hand",
  leg: "a badly twisted knee",
  ribs: "cracked ribs",
  head: "a blow to the head that still swims",
};
const SCARS: Record<GameHurtPart, string> = {
  arm: "a long scar down one arm",
  hand: "a crooked, scarred hand",
  leg: "a scar over one knee",
  ribs: "a scar across the ribs",
  head: "a scar through one eyebrow",
};
/** The most anyone carries at once, and the most scars that are told. */
const MOST = 2;
const MOST_SCARS = 4;
/** The chance of one for somebody who is down when a fight ends. */
export const GAME_HURT_CHANCE: Record<string, number> = { casual: 0.15, normal: 0.3, hard: 0.4, brutal: 0.5 };

type Card = Record<string, unknown>;
const cut = (text: string | undefined, most: number) => text?.replace(/\s+/gu, " ").trim().slice(0, most) || undefined;

function kept(card: Card | undefined): GameHurt[] {
  if (!Array.isArray(card?.gameHurts)) return [];
  return card.gameHurts.flatMap((raw): GameHurt[] => {
    if (!isJsonRecord(raw)) return [];
    const [day, until] = [Number(raw.day), Number(raw.until)];
    if (!GAME_HURT_PARTS.includes(raw.part as GameHurtPart) || !Number.isFinite(day) || !Number.isFinite(until))
      return [];
    return [
      {
        part: raw.part as GameHurtPart,
        ...(typeof raw.what === "string" && raw.what ? { what: raw.what } : {}),
        day,
        until,
        ...(raw.cared === true ? { cared: true as const } : {}),
        ...(typeof raw.scar === "string" && raw.scar ? { scar: raw.scar } : {}),
      },
    ];
  });
}

/** What still hurts on this day, and the scars of what has healed. */
export function gameHurts(card: Card | undefined, day: number): { hurts: GameHurt[]; scars: string[] } {
  const all = kept(card);
  return {
    hurts: all.filter((hurt) => hurt.until > day),
    scars: all.filter((hurt) => hurt.until <= day && hurt.scar).map((hurt) => hurt.scar!),
  };
}

const write = <T extends Card>(card: T, hurts: readonly GameHurt[], day: number): T => {
  const { gameHurts: _old, ...rest } = card as T & { gameHurts?: unknown };
  const healing = hurts.filter((hurt) => hurt.until > day);
  const scars = hurts.filter((hurt) => hurt.until <= day && hurt.scar).slice(-MOST_SCARS);
  return (healing.length || scars.length ? { ...rest, gameHurts: [...scars, ...healing] } : rest) as T;
};

/** The card with one more injury. The same part hurt again starts over; past the most anybody carries, nothing. */
export function withGameHurt<T extends Card>(card: T, hurt: GameHurt, day: number): T {
  const all = kept(card);
  const active = all.filter((each) => each.until > day && each.part !== hurt.part);
  if (active.length >= MOST) return card;
  return write(card, [...all.filter((each) => each.until <= day || each.part !== hurt.part), hurt], day);
}

/** What somebody down at a fight's end came out of it with, or nothing. `random` draws from 0 to 1. */
export function rollGameHurt(difficulty: string, day: number, random: () => number, lost = false): GameHurt | null {
  // nobody drags them clear of a fight that was lost
  const chance = (GAME_HURT_CHANCE[difficulty] ?? GAME_HURT_CHANCE.normal!) * (lost ? 1.5 : 1);
  if (random() >= chance) return null;
  const part = GAME_HURT_PARTS[Math.floor(random() * GAME_HURT_PARTS.length)] ?? "arm";
  const days = 7 + Math.floor(random() * 15);
  return { part, day, until: day + days, ...(days >= 14 && random() < 0.5 ? { scar: SCARS[part] } : {}) };
}

/** The share of a stat somebody's injuries leave them (1: all of it). */
export const gameHurtShare = (hurts: readonly GameHurt[], stat: MarinaraStat): number =>
  hurts.some((hurt) => GAME_HURT_STAT[hurt.part] === stat) ? 1 - GAME_HURT_PCT : 1;

/** A fighter's numbers as their injuries leave them: what the next fight starts with and the Status page shows. */
export function applyGameHurts(stats: Record<MarinaraStat, number>, hurts: readonly GameHurt[]): void {
  for (const hurt of hurts) {
    const stat = GAME_HURT_STAT[hurt.part];
    stats[stat] = Math.round(stats[stat] * gameHurtShare([hurt], stat));
  }
}

const TAG = /\[hurt:([^[\]]*)\]/giu;

/** The cards after a reply's `[hurt: who= part= what= days= scar=]`, `care="yes"` and `healed="yes"`. A retelling of
 *  the same turn does not hurt the same part twice, nor count one healer's care twice. Null when nothing changed. */
export function gameHurtsTold(cards: readonly Card[], reply: string, day: number): Card[] | null {
  let next = [...cards];
  let touched = false;
  for (const [, body] of reply.matchAll(TAG)) {
    const values = new Map(
      readGmTagAttributes(body ?? "").map((attribute) => [
        attribute.key.trim().toLowerCase(),
        attribute.rawValue
          .trim()
          .replace(/^["']|["']$/gu, "")
          .trim(),
      ]),
    );
    const who = normalizeCharacterLookupName(values.get("who") ?? "");
    if (!who) continue;
    const named = (values.get("part") ?? "").toLowerCase();
    const part = GAME_HURT_PARTS.find((each) => each === named);
    const yes = (key: string) => /^(?:yes|true|1)$/iu.test(values.get(key) ?? "");
    next = next.map((card) => {
      if (typeof card.name !== "string") return card;
      const name = normalizeCharacterLookupName(card.name);
      if (name !== who && name.split(/\s+/u)[0] !== who) return card;
      if (yes("care") || yes("healed")) {
        let changed = false;
        const all = kept(card).map((hurt) => {
          if (hurt.until <= day || (part && hurt.part !== part)) return hurt;
          if (yes("healed")) {
            changed = true;
            return { ...hurt, until: day };
          }
          if (hurt.cared) return hurt;
          changed = true;
          return { ...hurt, cared: true as const, until: day + Math.max(1, Math.ceil((hurt.until - day) / 2)) };
        });
        if (!changed) return card;
        touched = true;
        return write(card, all, day);
      }
      if (!part) return card;
      const days = Math.max(3, Math.min(60, Math.round(Number(values.get("days")) || 14)));
      const what = cut(values.get("what"), 60);
      const scar = cut(values.get("scar"), 80);
      const hurt = { part, day, until: day + days, ...(what ? { what } : {}), ...(scar ? { scar } : {}) };
      const after = withGameHurt(card, hurt, day);
      if (after !== card) touched = true;
      return after;
    });
  }
  return touched ? next : null;
}

/** The injuries and scars of the party, for the Game Master. Empty when there are none. */
export function gameHurtsText(cards: readonly Card[], day: number): string {
  return cards
    .flatMap((card) => {
      const { hurts, scars } = gameHurts(card, day);
      if (typeof card.name !== "string" || (!hurts.length && !scars.length)) return [];
      return [
        `${card.name}: ${[
          ...hurts.map(
            (hurt) =>
              `${hurt.what ?? GAME_HURT_WORDS[hurt.part]} (${hurt.part}, ${hurt.until - day} more day${hurt.until - day === 1 ? "" : "s"}${hurt.cared ? ", seen to by a healer" : ", nobody has seen to it"})`,
          ),
          ...scars.map((scar) => `${scar}, long healed`),
        ].join("; ")}`,
      ];
    })
    .join("\n");
}

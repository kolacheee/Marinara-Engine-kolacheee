// Classic Marinara at a fight's start (combat overhaul): every party member fights
// with the class progression kept on their game card, made the first time they fight from their card and
// the temperament kept there; every opponent is read as a tier and an archetype, and the fight is kept
// within the game's encounter budget unless the story wrote it.

import {
  awardMarinaraXp,
  createMarinaraCardProgression,
  marinaraClassBlock,
  marinaraEnemyFamily,
  marinaraEnemyFamilyByName,
  marinaraDrawnAs,
  marinaraEnemyName,
  marinaraFoeAiHints,
  applyGameHurts,
  gameHurts,
  rollGameHurt,
  withGameHurt,
  type GameHurt,
  marinaraFoeXp,
  marinaraJoinHands,
  marinaraRandom,
  marinaraRollRareEncounter,
  scaleMarinaraXp,
  MARINARA_CLASSES,
  type MarinaraBestiarySetting,
  type MarinaraEncounterDifficulty,
  type MarinaraEncounterFoe,
  type MarinaraEnemyTier,
  type MarinaraFightGrowth,
  gameCardTemperament,
  marinaraFoeFighters,
  marinaraPartyFighter,
  normalizeCharacterLookupName,
  normalizeGameDifficulty,
  type MarinaraCardClassic,
  partyTemperamentFallback,
  readMarinaraCardProgression,
  type Combatant,
  type MarinaraCardProgression,
  type MarinaraFighter,
  type MarinaraFoeBrief,
  type MarinaraPartyTemperament,
  type MarinaraDamageType,
  marinaraAddCompanion,
  marinaraApplyCompanions,
  healedMarinaraVitals,
  readMarinaraVitals,
  restMarinaraVitals,
  withMarinaraVitals,
  type MarinaraVitals,
} from "@marinara-engine/shared";
import { gameCardFor } from "./party-temperament.service.js";
import { marinaraCombatant, type MarinaraDirectorState } from "./marinara-director.service.js";

export interface MarinaraFightStart {
  party: Combatant[];
  enemies: Combatant[];
  fighters: MarinaraFighter[];
  /** The game's cards with new progressions written on, where any was made. */
  cards: Record<string, unknown>[] | null;
  notes: string[];
  /** Opponents the story wrote that the budget keeps out, by name: the fight says so as it opens. */
  stayedOut: string[];
}

export { readMarinaraVitals, restMarinaraVitals, withMarinaraVitals, type MarinaraVitals };

const MEND_TAG = /\[mend:([^\]]*)\]/gi;

/** How long a rest the reply tells took, in minutes, when it says nothing of the time itself (playtests: a night at the
 *  inn healed everyone and the clock stood still). A whole party healed by a rest slept: from evening or the small
 *  hours to seven in the morning, by day eight hours; half healed is an hour's breather. 0 for any other healing. */
export function marinaraRestMinutes(content: string, clock: { hour: number; minute: number }, asked = ""): number {
  const mends = [...content.matchAll(MEND_TAG)].map(([, body]) => body ?? "");
  // The player asked to rest and the reply mends somebody: the rest happened, however few points it gave back
  // ("We rest for a while", and one member mended by 6, left the clock standing in both 12-23 replays).
  const askedRest =
    mends.length > 0 &&
    /\b(?:rest(?:s|ed|ing)?|sleep(?:s|ing)?|camp|nap|breather|catch (?:our|my) breath)\b/i.test(asked);
  const party = mends.filter((body) => !/who\s*=/i.test(body) || /who\s*=\s*"(?:party|all|everyone)"/i.test(body));
  if (!party.length) return askedRest ? 60 : 0;
  const told = content.replace(/\[[^\]]*\]/g, " ");
  if (
    !askedRest &&
    !/\b(?:rest(?:s|ed|ing|ful)?|sle(?:ep|eps|eping|pt)|camp(?:s|ed)?|beds?|nap|night|dawn|wak(?:e|es|ing)|woke|breather)\b/i.test(
      told,
    )
  )
    return 0;
  if (party.some((body) => /amount\s*=\s*"half"/i.test(body))) return 60;
  if (party.some((body) => /amount\s*=\s*"(?!full")/i.test(body))) return askedRest ? 60 : 0;
  const now = clock.hour * 60 + clock.minute;
  return now >= 18 * 60 ? 31 * 60 - now : now < 5 * 60 ? 7 * 60 - now : 8 * 60;
}

/** The Game Master's `[mend: who="party|Name" amount="full|half|N"]` lines (owner 12-21: wounds carried between
 *  Classic fights stay until a member is healed or rests): a rest or healing told in the story heals the cards,
 *  and the lines leave the reply. N is hit points back. */
export function applyMarinaraMendTags(
  cards: readonly Record<string, unknown>[],
  content: string,
): { cards: Record<string, unknown>[] | null; content: string } {
  const tags = [...content.matchAll(MEND_TAG)];
  if (!tags.length) return { cards: null, content };
  let next: Record<string, unknown>[] = [...cards];
  let touched = false;
  for (const [, body] of tags) {
    const attr = (key: string) => new RegExp(`${key}\\s*=\\s*"([^"]*)"`, "i").exec(body ?? "")?.[1]?.trim() ?? "";
    const who = attr("who") || "party";
    const amount = (attr("amount") || "full").toLowerCase();
    const whole = /^(party|all|everyone)$/i.test(who);
    const key = normalizeCharacterLookupName(who);
    next = next.map((card) => {
      if (!whole && (typeof card.name !== "string" || normalizeCharacterLookupName(card.name) !== key)) return card;
      const vitals = readMarinaraVitals(card);
      if (!vitals) return card;
      touched = true;
      const points = Number(amount);
      const healed =
        amount === "full"
          ? healedMarinaraVitals(vitals, { hpLost: 0, mpLost: 0 })
          : amount === "half"
            ? healedMarinaraVitals(vitals, {
                hpLost: Math.floor(vitals.hpLost / 2),
                mpLost: Math.floor(vitals.mpLost / 2),
              })
            : Number.isFinite(points) && points > 0
              ? healedMarinaraVitals(vitals, {
                  hpLost: Math.max(0, vitals.hpLost - Math.round(points)),
                  mpLost: vitals.mpLost,
                })
              : vitals;
      return withMarinaraVitals(card, healed);
    });
  }
  return { cards: touched ? next : null, content: content.replace(MEND_TAG, "").replace(/[ \t]+\n/g, "\n") };
}

/** A lost fight is lived through: whoever the telling leaves at nothing wakes with a quarter of their health (Sonnet
 *  fantasy playtest, 2026-12-25: captured and awake at 0 HP). Null when nobody needed it. */
export function wakenMarinaraParty(cards: readonly Record<string, unknown>[]): Record<string, unknown>[] | null {
  let touched = false;
  const next = cards.map((card) => {
    const progression = readMarinaraCardProgression(card.marinara);
    const vitals = readMarinaraVitals(card);
    if (!progression || !vitals || typeof card.name !== "string") return card;
    const least = Math.floor(marinaraPartyFighter(card.name, card.name, progression).maxHp * 0.75);
    if (vitals.hpLost <= least) return card;
    touched = true;
    return withMarinaraVitals(card, healedMarinaraVitals(vitals, { hpLost: least, mpLost: vitals.mpLost }));
  });
  return touched ? next : null;
}

/** What the Engine keeps of a fight's own unit on the Classic Marinara one it becomes. */
function kept(unit: Combatant): Partial<Combatant> {
  const {
    id: _id,
    name: _n,
    side: _s,
    hp: _h,
    maxHp: _mh,
    mp: _m,
    maxMp: _mm,
    attack: _a,
    defense: _d,
    speed: _sp,
    level: _l,
    skills: _sk,
    statusEffects: _st,
    ...rest
  } = unit as Combatant & { statusEffects?: unknown };
  return rest;
}

/** A place's roster as the fight's foes: named as the setting names them, lettered where they repeat. */
function placeBriefs(foes: readonly MarinaraEncounterFoe[], setting: MarinaraBestiarySetting): MarinaraFoeBrief[] {
  const names = foes.map((foe) => {
    if (foe.name) return foe.name;
    const family = marinaraEnemyFamily(foe.familyId);
    return (family && marinaraEnemyName(family, setting, foe.level)) ?? foe.familyId;
  });
  const seen = new Map<string, number>();
  return foes.map((foe, index) => {
    const name = names[index]!;
    const repeats = names.filter((one) => one === name).length > 1;
    const nth = (seen.get(name) ?? 0) + 1;
    seen.set(name, nth);
    return {
      id: `place-${index + 1}`,
      name: repeats ? `${name} ${String.fromCharCode(64 + nth)}` : name,
      ...(foe.tier === "boss" ? { boss: true } : {}),
      marinara: {
        family: { familyId: foe.familyId, tier: foe.tier, level: foe.level },
        ...(foe.placed === "foe" ? {} : { region: true }),
      },
    };
  });
}

export function marinaraFightStart(input: {
  gameId: string;
  cards: readonly Record<string, unknown>[];
  party: readonly Combatant[];
  enemies: readonly Combatant[];
  difficulty: string;
  /** A story's own fight keeps every opponent it wrote. */
  storyFight: boolean;
  /** The game's bestiary setting, for bestiary foes. */
  setting?: MarinaraBestiarySetting | null;
  /** The fight's own difficulty for bestiary foes. */
  encounter?: MarinaraEncounterDifficulty;
  /** A chance encounter: now and then a rare treasure foe turns up in it. */
  chance?: boolean;
  /** The story found a rare treasure foe here. */
  treasure?: boolean;
  /** Seeds the rare encounter roll. */
  seed?: string;
  /** The Classic picks on the party's library cards, by lookup name, for a progression made now. */
  classic?: ReadonlyMap<string, MarinaraCardClassic>;
  /** The ammunition types the party's bags hold, for its Marksmen's bows and guns. */
  ammo?: readonly MarinaraDamageType[];
  /** The party owns wounding ammunition (Serrated): its Marksmen's pierce shots wound. */
  woundingAmmo?: boolean;
  /** Room players' characters whose player isn't here, by lookup name: they sit this fight out. */
  away?: ReadonlySet<string>;
  /** The game's day, for the injuries that have not healed yet. */
  day?: number;
  /** Those of the party who are close (game-bonds.ts), by name, the closest pair first: they can strike together. */
  close?: ReadonlyArray<{ a: string; b: string }>;
  /** The foes the place itself holds (a dungeon area's roster): they are the fight's foes, at their own
   *  levels, in place of those the setup wrote. Never in a story's own fight. */
  placeFoes?: readonly MarinaraEncounterFoe[];
  /** A group a maker placed where the game has no bestiary to build it from: the setup wrote them, and all fight. */
  placedGroup?: { count?: number; level?: number; tier?: MarinaraEnemyTier };
}): MarinaraFightStart {
  const named = input.cards.filter(
    (card): card is Record<string, unknown> & { name: string } =>
      typeof card.name === "string" && Boolean(card.name.trim()),
  );
  const made = new Map<string, MarinaraCardProgression>();
  const fresh: Array<Record<string, unknown>> = [];
  const party: Combatant[] = [];
  const fighters: MarinaraFighter[] = [];
  const keepers: Array<{ fighter: MarinaraFighter; progression: MarinaraCardProgression; member: Combatant }> = [];
  for (const member of input.party) {
    const card = gameCardFor(named, member.name);
    let progression = readMarinaraCardProgression(card?.marinara);
    if (card && progression?.fallen) continue;
    if (card && input.away?.has(normalizeCharacterLookupName(card.name))) continue;
    if (!progression) {
      const temperament = (gameCardTemperament(card)?.initial ??
        partyTemperamentFallback(input.gameId, card?.name ?? member.name)) as MarinaraPartyTemperament;
      progression = createMarinaraCardProgression({
        gameId: input.gameId,
        card: (card ?? { name: member.name }) as Parameters<typeof createMarinaraCardProgression>[0]["card"],
        temperament,
        classic: input.classic?.get(normalizeCharacterLookupName(card?.name ?? member.name)),
      });
      // One with no game card (a summoned beast) fights with a progression drawn for this fight alone,
      // save the player: a game whose setup wrote no card for them gets one now, so their level, XP and
      // skills carry from fight to fight and the Party pane shows them (Codex play 5: Lv 1 and blank HP
      // in the pane beside a Lv 3 fighter on the board, skills changing between fights).
      if (card) made.set(normalizeCharacterLookupName(card.name), progression);
      else if (member.id.startsWith("persona:") && member.name.trim())
        fresh.push({ name: member.name.trim(), marinara: progression });
    }
    const fighter = marinaraPartyFighter(member.id, member.name, progression);
    // An injury that has not healed lowers what it is to (game-hurts.ts).
    applyGameHurts(fighter.stats, gameHurts(card, input.day ?? 1).hurts);
    if (input.ammo?.length && fighter.archetype === "marksman") fighter.ammoOwned = [...input.ammo];
    if (input.woundingAmmo && fighter.archetype === "marksman") fighter.ammoWounds = true;
    fighters.push(fighter);
    keepers.push({ fighter, progression, member });
  }
  // Tamed companions (Tracker): their keeper's stat, and with Bond the party's, before anyone is shown.
  marinaraApplyCompanions(keepers);
  // Wounds carried from the last fight (owner 12-21): a fighter starts where they were left, never below 1 HP.
  for (const { fighter, member } of keepers) {
    const vitals = readMarinaraVitals(gameCardFor(named, member.name));
    if (!vitals) continue;
    fighter.hp = Math.max(1, fighter.maxHp - vitals.hpLost);
    // Going hungry lowers the most they can have, so nothing in the fight heals it back (owner 12-19).
    if (vitals.starved) fighter.maxHp = Math.max(1, fighter.maxHp - vitals.starved);
    fighter.mp = Math.max(0, fighter.maxMp - vitals.mpLost);
  }
  for (const pair of input.close ?? []) {
    const [a, b] = [pair.a, pair.b].map((name) =>
      fighters.find((one) => normalizeCharacterLookupName(one.name) === normalizeCharacterLookupName(name)),
    );
    if (a && b && a !== b) marinaraJoinHands(a, b);
  }
  for (const { fighter, member } of keepers) party.push(marinaraCombatant(fighter, kept(member)));
  const partyAverageHp = fighters.length ? fighters.reduce((sum, one) => sum + one.maxHp, 0) / fighters.length : 20;
  // A place's own foes stand in for the bestiary foes the setup wrote (dungeon spawns): what the GM may not
  // swap, at the levels the world gave them.
  const placed =
    input.setting && input.placeFoes?.length && !input.storyFight ? placeBriefs(input.placeFoes, input.setting) : null;
  // One the Game Master only named after a creature of the setting is that creature.
  const { level: placedLevel, tier: placedTier } = input.placedGroup ?? {};
  const written = (input.enemies as unknown as MarinaraFoeBrief[]).map((one) => {
    const foe =
      placedLevel || placedTier
        ? {
            ...one,
            marinara: {
              ...one.marinara,
              ...(placedLevel ? { level: placedLevel } : {}),
              ...(placedTier ? { tier: placedTier } : {}),
            },
          }
        : one;
    if (!input.setting || foe.marinara?.family || foe.combatClass || foe.aiHints?.named) return foe;
    const family = marinaraEnemyFamilyByName(foe.name, input.setting);
    if (!family) return foe;
    const { tier, level, region, levelOffset } = foe.marinara ?? {};
    return {
      ...foe,
      marinara: {
        ...(region ? { region } : {}),
        ...(levelOffset !== undefined ? { levelOffset } : {}),
        family: { familyId: family.id, ...(tier ? { tier } : {}), ...(level !== undefined ? { level } : {}) },
      },
    };
  });
  const partyLevel = Math.max(1, ...fighters.map((one) => one.level));
  const foes = marinaraFoeFighters({
    foes: placed ?? written,
    partyLevels: fighters.map((one) => one.level),
    partyAverageHp,
    difficulty: input.difficulty,
    keepAll: input.storyFight,
    // Two men stepped out and one fought (Sonnet 1920s playtest, 2026-12-24): too many are each weaker, not fewer,
    // up to two more than the party has (four outlaws told and three on the board: playtest N112, 2027-01-02), and a crowd
    // that big hits softer. A bigger one and the land's own foes still come in the number that fits.
    // Those the world's maker placed all fight: the party saw them standing there.
    keepNumber: placed
      ? (input.placeFoes ?? []).filter((foe) => foe.placed).length
      : Math.max(fighters.length + 2, input.placedGroup?.count ?? 0),
    // Made for a higher level than the party's they are as hard as they were made. At the party's own, two weak ones
    // beat a hero alone every time (live playtest, 2026-12-31).
    ...((
      placed
        ? input.placeFoes!.some((foe) => foe.placed === "foe" || (foe.placed === "level" && foe.level <= partyLevel))
        : input.placedGroup
          ? (input.placedGroup.level ?? 0) <= partyLevel
          : written.length > fighters.length + 1
    )
      ? { soften: true }
      : {}),
    ...(input.setting ? { setting: input.setting } : {}),
    ...(input.encounter ? { encounter: input.encounter } : {}),
  });
  // (two bandits stood in the cave's hall and one fought, with no word of the other: Sonnet playtest, 2027-01-01)
  const stayedOut = (placed ?? input.enemies).filter((foe) => foes.left.includes(foe.id)).map((foe) => foe.name);
  // A rare treasure foe: about 1 chance encounter in 32, or when the story found one.
  // Never in a story's own fight.
  if (input.setting && !input.storyFight && (input.chance || input.treasure)) {
    const levels = fighters.map((one) => one.level);
    const level = levels.length ? levels.reduce((sum, one) => sum + one, 0) / levels.length : 1;
    const rolled = marinaraRollRareEncounter({
      setting: input.setting,
      party: { level, size: Math.max(1, levels.length), ...(input.difficulty === "brutal" ? { brutal: true } : {}) },
      random: marinaraRandom(`${input.gameId}:${input.seed ?? ""}:rare`),
      ...(input.treasure ? { force: true } : {}),
    });
    if (rolled) {
      const letters = "ABC";
      const briefs: MarinaraFoeBrief[] = rolled.map((foe, index) => {
        const family = marinaraEnemyFamily(foe.familyId);
        const name = (family && marinaraEnemyName(family, input.setting!, foe.level)) ?? foe.familyId;
        return {
          id: `treasure-${index + 1}`,
          name: rolled.length > 1 ? `${name} ${letters[index]}` : name,
          marinara: { family: { familyId: foe.familyId, tier: foe.tier, level: foe.level } },
        };
      });
      const extra = marinaraFoeFighters({
        foes: briefs,
        partyLevels: levels,
        partyAverageHp,
        difficulty: input.difficulty,
        keepAll: true,
        setting: input.setting,
      });
      foes.fighters.push(...extra.fighters);
      foes.notes.push(`A rare encounter: ${briefs.map((one) => one.name).join(", ")}.`, ...extra.notes);
    }
  }
  const byId = new Map(input.enemies.map((unit) => [unit.id, unit]));
  const enemies = foes.fighters.map((fighter) => {
    const unit = byId.get(fighter.id);
    const extra: Partial<Combatant> = unit ? kept(unit) : {};
    // A bestiary foe fights with its family's mind and one of its temperaments, unless the story gave one.
    const family = fighter.familyId
      ? marinaraFoeAiHints(fighter.familyId, marinaraRandom(`${input.seed ?? input.gameId}:${fighter.id}:temperament`))
      : undefined;
    if (family && !extra.aiHints?.temperament) extra.aiHints = { ...extra.aiHints, ...family };
    // One with a name of its own is drawn as what it is.
    const kind = fighter.familyId ? marinaraEnemyFamily(fighter.familyId) : undefined;
    if (kind && input.setting && !extra.drawnAs) {
      const { drawnAs } = marinaraDrawnAs(kind, input.setting, fighter.level);
      if (!drawnAs) extra.foeKind ??= "person";
      else if (!fighter.name.toLowerCase().startsWith(drawnAs.toLowerCase())) extra.drawnAs = drawnAs;
    }
    return marinaraCombatant(fighter, extra);
  });
  // Easy games soften bosses: hits on them can't be walled off or dodged as often.
  if (normalizeGameDifficulty(input.difficulty) === "casual")
    for (const fighter of foes.fighters) if (fighter.tier === "boss") fighter.easyFloors = true;
  fighters.push(...foes.fighters);
  const cards =
    made.size || fresh.length
      ? [
          ...input.cards.map((card) => {
            const progression =
              typeof card.name === "string" ? made.get(normalizeCharacterLookupName(card.name)) : undefined;
            return progression ? { ...card, marinara: progression } : card;
          }),
          ...fresh,
        ]
      : null;
  return { party, enemies, fighters, cards, notes: foes.notes, stayedOut };
}

/**
 * What a fight's end gives the party: a won fight pays each
 * beaten foe's XP (its tier's), half shared evenly by everyone who fought and half by the share of
 * damage, healing and support each gave; each share is scaled by the foe's level against theirs, with
 * the catch-up for those below the party's average. A foe that surrendered or fled counts as beaten. A lost or fled fight pays nothing. Under
 * permadeath, one down when a won or fled fight ends is gone; a lost fight is left to the story.
 */
export function marinaraFightEnd(input: {
  state: MarinaraDirectorState;
  outcome: string;
  cards: readonly Record<string, unknown>[];
  seed: number;
  permadeath: boolean;
  /** The day and the game's difficulty: whoever is down at the end may have an injury that lasts. */
  hurts?: { day: number; difficulty: string };
}): { growth: MarinaraFightGrowth[]; cards: Record<string, unknown>[] | null } {
  const party = input.state.fighters.filter((one) => one.side === "party");
  const foes = input.state.fighters.filter((one) => one.side !== "party");
  // Foes that left a won fight alive (surrendered, fled) were driven off: they pay as the beaten do,
  // save a treasure foe, which got away with its windfall.
  const left = (input.state.left ?? []).filter((one) => one.side !== "party" && !one.windfall);
  const named = input.cards.filter(
    (card): card is Record<string, unknown> & { name: string } =>
      typeof card.name === "string" && Boolean(card.name.trim()),
  );
  const beaten = input.outcome === "victory" ? [...foes.filter((foe) => foe.hp <= 0), ...left] : [];
  const shareOf = (id: string) => {
    const credit = input.state.credit[id];
    return credit ? credit.damage + credit.support : 0;
  };
  const total = party.reduce((sum, one) => sum + shareOf(one.id), 0);
  const average = party.length ? party.reduce((sum, one) => sum + one.level, 0) / party.length : 1;
  const growth: MarinaraFightGrowth[] = [];
  const changed = new Map<string, MarinaraCardProgression>();
  // What each one leaves the fight down by, kept until they are healed or rest (owner 12-21). One knocked
  // out gets up with 1 HP when the fight is over.
  const wounds = new Map<string, MarinaraVitals>();
  const hurts = new Map<string, GameHurt>();
  for (const fighter of party) {
    const card = gameCardFor(named, fighter.name);
    const progression = readMarinaraCardProgression(card?.marinara);
    if (!card || !progression) continue;
    const starved = readMarinaraVitals(card)?.starved ?? 0;
    wounds.set(normalizeCharacterLookupName(card.name), {
      ...(starved ? { starved } : {}),
      hpLost: starved + Math.max(0, fighter.maxHp - Math.max(1, Math.round(fighter.hp))),
      mpLost: Math.max(0, fighter.maxMp - Math.max(0, Math.round(fighter.mp))),
    });
    const share = 0.5 / party.length + (total > 0 ? (0.5 * shareOf(fighter.id)) / total : 0.5 / party.length);
    const xp = beaten.reduce(
      (sum, foe) =>
        sum +
        scaleMarinaraXp({
          // A treasure foe pays its windfall: that many standard foes' XP at its level.
          base: (foe.windfall ? marinaraFoeXp({ tier: "standard" }) * foe.windfall.xp : marinaraFoeXp(foe)) * share,
          level: progression.level,
          foeLevel: foe.level,
          partyAverageLevel: average,
        }),
      0,
    );
    const fell = input.permadeath && fighter.hp <= 0 && input.outcome !== "defeat";
    // A beast this fighter tamed joins their stable, or waits on a release when it is full (Tracker). Kept
    // even when the fight is then lost: once Tame lands, the beast is theirs.
    const beast = [...(input.state.left ?? [])].reverse().find((one) => one.tamedBy === fighter.id && one.tameable);
    const companion = beast?.tameable
      ? {
          id: `${beast.tameable.familyId ?? "beast"}-${beast.id}-${input.seed}`,
          name: beast.tameable.name,
          stat: beast.tameable.stat,
          ...(beast.tameable.familyId ? { familyId: beast.tameable.familyId } : {}),
          level: beast.level,
          tier: beast.tier ?? "standard",
        }
      : undefined;
    // Down when it ended: some come out of it with something a night's sleep doesn't mend.
    const hurt =
      input.hurts && !fell && fighter.hp <= 0
        ? rollGameHurt(
            input.hurts.difficulty,
            input.hurts.day,
            marinaraRandom(`${input.seed}:hurt:${normalizeCharacterLookupName(card.name)}`),
            input.outcome === "defeat",
          )
        : null;
    if (hurt && withGameHurt(card, hurt, input.hurts!.day) !== card)
      hurts.set(normalizeCharacterLookupName(card.name), hurt);
    const hurtNow = hurts.get(normalizeCharacterLookupName(card.name));
    if (!xp && !fell && !companion && !hurtNow) continue;
    const awarded = xp
      ? awardMarinaraXp(progression, xp, marinaraRandom(`${input.seed}:growth:${card.name}`))
      : { progression, levelUps: [] };
    const grown: MarinaraCardProgression = {
      ...progression,
      ...awarded.progression,
      ...(fell ? { fallen: true } : {}),
    };
    const next = companion ? marinaraAddCompanion(grown, companion) : grown;
    changed.set(normalizeCharacterLookupName(card.name), next);
    const active = next.activeClass;
    growth.push({
      name: fighter.name,
      xp,
      level: next.level,
      classId: active,
      classLevel: next.classLevels[active] ?? 1,
      levelUps: awarded.levelUps,
      ...(MARINARA_CLASSES.some(
        (def) => def.from === active && next.classLevels[def.id] === undefined && !marinaraClassBlock(next, def.id),
      )
        ? { promotionReady: true }
        : {}),
      ...(fell ? { fallen: true } : {}),
      ...(hurtNow ? { hurt: { part: hurtNow.part, days: hurtNow.until - hurtNow.day } } : {}),
      ...(companion ? { tamed: companion.name } : {}),
      ...(companion && next.pendingCompanion?.id === companion.id ? { stableFull: true } : {}),
    });
  }
  const vitalsMoved = input.cards.some((card) => {
    const key = typeof card.name === "string" ? normalizeCharacterLookupName(card.name) : "";
    if (!wounds.has(key)) return false;
    const was = readMarinaraVitals(card),
      now = wounds.get(key)!;
    return (was?.hpLost ?? 0) !== now.hpLost || (was?.mpLost ?? 0) !== now.mpLost;
  });
  const cards =
    changed.size || vitalsMoved || hurts.size
      ? input.cards.map((card) => {
          const key = typeof card.name === "string" ? normalizeCharacterLookupName(card.name) : "";
          const next = changed.get(key);
          const hurt = hurts.get(key);
          const whole = next ? { ...card, marinara: next } : card;
          const grown = hurt ? withGameHurt(whole, hurt, input.hurts!.day) : whole;
          return wounds.has(key) ? withMarinaraVitals(grown, wounds.get(key)!) : grown;
        })
      : null;
  return { growth, cards };
}

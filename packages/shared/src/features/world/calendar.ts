// The setting's calendar (the owner, 2026-12-25: festivals on set days, birthdays, crops that need their season). A year
// has 360 days and four seasons; play begins on the first day of spring, or on the date the setup tells
// (`calendar.start`). Festivals come from the setting's family, its faiths and each settlement's own fair, birthdays from
// the person's name and the game's seed, so nothing is stored.
import type { WorldKit } from "../../schemas/world-kit.schema.js";
import { worldKitArtFamily, worldKitWordsFamily } from "./art-family.js";
import { worldPlaceNamed } from "./edits.js";
import type { GameWorld } from "./game-world.js";
import { worldGatherHash } from "./gather.js";
import { WORLD_SEASONS, WORLD_SEASON_DAYS, WORLD_YEAR_DAYS, worldSeason, type WorldSeason } from "./overworld.js";

type Kit = Pick<WorldKit, "id" | "family" | "calendar" | "variant">;
type Dated = { kit: Kit; seed: number };

export interface WorldDate {
  /** The month's name, and how long it is; left out where the setting names none. */
  month?: string;
  /** The day of the month, or of the season where there are no months. */
  day: number;
  season: WorldSeason;
}
export interface WorldFestival {
  name: string;
  /** What people do, for the Game Master and the calendar. */
  what: string;
  /** Only this settlement keeps it. */
  placeId?: string;
  /** It is kept somewhere else than here: where. */
  away?: string;
}

/** Day of the year (0 the first day of spring) of a game day. */
const yearDay = (kit: Kit, day: number) =>
  (((Math.floor(day) - 1 + (kit.calendar.start ?? 0)) % WORLD_YEAR_DAYS) + WORLD_YEAR_DAYS) % WORLD_YEAR_DAYS;

/** The day of the year its first month begins: a January stands two months before spring. */
const firstMonth = (kit: Kit) => (/^jan/iu.test(kit.calendar.months?.[0] ?? "") ? 300 : 0);

export function worldDate(kit: Kit, day: number): WorldDate {
  const at = yearDay(kit, day);
  const season = worldSeason(at + 1);
  const months = kit.calendar.months ?? [];
  if (!months.length) return { day: (at % WORLD_SEASON_DAYS) + 1, season };
  const length = WORLD_YEAR_DAYS / months.length;
  const since = (at - firstMonth(kit) + WORLD_YEAR_DAYS) % WORLD_YEAR_DAYS;
  const month = Math.floor(since / length);
  return { month: months[month]!, day: since - Math.ceil(month * length) + 1, season };
}

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
/** The day of the week, 0 for Monday, in settings that count our months; a game begins on a Monday (Sonnet slice-of-life
 *  playtest, 2026-12-25: day 1 a Monday and day 22 a Saturday). */
export const worldWeekday = (kit: Kit, day: number): number | undefined =>
  firstMonth(kit) ? (((Math.floor(day) - 1) % 7) + 7) % 7 : undefined;

/** The game days a month (or season) around `day` runs from and to. */
export function worldMonthSpan(kit: Kit, day: number): { from: number; to: number } {
  const [date, start] = [worldDate(kit, day), Math.floor(day)];
  const from = start - date.day + 1;
  let to = start;
  while (worldDate(kit, to + 1).day !== 1) to++;
  return { from, to };
}

const ORDINAL = (n: number) =>
  `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th")}`;
/** A date in words for the Game Master: "March 12, spring", "the 12th day of spring". */
export function worldDateSaid(kit: Kit, day: number): string {
  const date = worldDate(kit, day);
  if (!date.month) return `the ${ORDINAL(date.day)} day of ${date.season}`;
  return firstMonth(kit) ? `${date.month} ${date.day}` : `the ${ORDINAL(date.day)} day of the ${date.month}`;
}

/** The day of the year a setup says the story starts on ("October 1926", "on 3 March", "winter"), for `calendar.start`;
 *  undefined when it names none. */
export function worldCalendarStartTold(kit: Kit, told: string): number | undefined {
  const months = kit.calendar.months ?? [];
  const length = WORLD_YEAR_DAYS / Math.max(1, months.length);
  let found: { at: number; start: number } | undefined;
  months.forEach((name, index) => {
    const word = name.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
    // "May" and "March" are also other words: a month counts beside a number, or after a word that sets a time
    // ("It is a grey January" too: Sonnet builder playtest, 2027-01-01, it began in March)
    const said = new RegExp(
      `(?:\\b(\\d{1,2})(?:st|nd|rd|th)?(?:\\s+(?:day\\s+)?of(?:\\s+the)?)?\\s+${word}\\b)|(?:\\b${word}\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!\\d))|(?:\\b${word},?\\s+\\d{4}\\b)|(?:\\b(?:in|during|of|early|mid|late|it is|it's)[\\s-]+(?:the\\s+)?${word}\\b)|(?:\\b(?:an?|one|this|the)\\s+[a-z]+\\s+${word}\\b)|(?:\\b(?:one|this)\\s+${word}\\b)`,
      "u",
    ).exec(told);
    if (!said || (found && found.at <= said.index)) return;
    const day = Math.min(length, Math.max(1, Number(said[1] ?? said[2] ?? 1)));
    found = { at: said.index, start: (firstMonth(kit) + Math.floor(index * length) + day - 1) % WORLD_YEAR_DAYS };
  });
  if (found) return found.start;
  const season = (
    /\b(?:in|during|it is|it's|early|mid|late|deep|one|a|this)[\s-]+(?:the\s+)?(?:\w+\s+)?(spring|summer|autumn|fall|winter)\b/iu.exec(
      told,
    ) ??
    // "Arkham, autumn 1926", "a cold winter night", "Chicago. Winter."
    /\b(spring|summer|autumn|fall|winter)(?:,? (?:of )?\d{4}\b| (?:night|evening|morning|afternoon|day)\b)|(?:^|[.,;:(]\s*)(spring|summer|autumn|winter)(?=\s*(?:[.,;)]|$))/imu.exec(
      told,
    )
  )
    ?.slice(1)
    .find(Boolean)
    ?.toLowerCase();
  // "in fall" alone; "the fall" is also a disaster's name
  if (!season || (season === "fall" && !/\b(?:in|early|mid|late|this)[\s-]+fall\b|\bfall,? \d{4}\b/iu.test(told)))
    return undefined;
  return (
    WORLD_SEASONS.indexOf((season === "fall" ? "autumn" : season) as WorldSeason) * WORLD_SEASON_DAYS +
    WORLD_SEASON_DAYS / 3
  );
}

/** The day of the year a world's own description begins on, where the only season it speaks of is the one it is set in:
 *  "Autumn is ending early and the first snow is days away" (Sonnet builder playtest, 2027-01-01: it began in spring). */
export function worldCalendarStartDescribed(kit: Kit, told: string): number | undefined {
  const start = worldCalendarStartTold(kit, told);
  if (start !== undefined) return start;
  const season = (name: string) => WORLD_SEASONS.indexOf(name as WorldSeason) * WORLD_SEASON_DAYS;
  if (
    /\b(?:before|until|till) (?:the )?(?:first )?(?:snows?|winter)\b|\bfirst snows?\b[^.!?]{0,40}\b(?:days?|weeks?) away\b/iu.test(
      told,
    )
  )
    return season("winter") - WORLD_SEASON_DAYS / 9;
  const ending =
    /\b(spring|summer|autumn|winter) (?:is |has )?(?:end(?:s|ing|ed)|nearly over|almost over|dying)\b|\b(?:end|last days|last weeks) of (?:the )?(spring|summer|autumn|winter)\b/iu.exec(
      told,
    );
  const ended = (ending?.[1] ?? ending?.[2])?.toLowerCase();
  if (ended) return season(ended) + WORLD_SEASON_DAYS - WORLD_SEASON_DAYS / 9;
  // (one that is still to come, or comes each year, is not the one the story is in)
  const named = [
    ...told.matchAll(
      /(?<!\b(?:before|until|till|by|next|last|every|each|coming|all|always|eternal|endless)\s(?:the\s)?)\b(spring|summer|autumn|winter)\b/giu,
    ),
  ].map((each) => each[1]!.toLowerCase());
  return new Set(named).size === 1 && named[0] !== "spring" ? season(named[0]!) + WORLD_SEASON_DAYS / 3 : undefined;
}

/** A kit whose year stands where the setup says play begins. A kit that says so itself keeps its own; what the world's
 *  maker chose (`edits.begins`) comes before both. */
export function worldKitStarted<T extends Kit>(kit: T, told: string, held?: WorldSeason, chosen?: number): T {
  if (chosen !== undefined) return { ...kit, calendar: { ...kit.calendar, start: chosen } };
  if (kit.calendar.start !== undefined) return kit;
  // A world it is always autumn in begins in autumn, whatever date the setup tells.
  const start = held ? WORLD_SEASONS.indexOf(held) * WORLD_SEASON_DAYS : worldCalendarStartTold(kit, told);
  return start ? { ...kit, calendar: { ...kit.calendar, start } } : kit;
}

/** The words of a game's setup that may say when the story starts. */
export const setupCalendarText = (setup: { setting?: string; playerGoals?: string }, preferences?: string) =>
  [setup.setting, setup.playerGoals, preferences].filter((each) => typeof each === "string").join("\n");

// ── Festivals ──

type Feast = readonly [day: number, name: string, what: string];
/** [day of the year, name, what is done], the first day of spring being 0 (March 1 where the year has our months). */
const FEASTS: Record<string, readonly Feast[]> = {
  fantasy: [
    [12, "Seed Blessing", "seed is blessed in the fields, and the first furrow is ploughed with ribbons on the oxen"],
    [60, "May Crowning", "dancing round the pole, flower crowns, a king and queen of the day chosen by the crowd"],
    [111, "Midsummer Fires", "bonfires on the hills, couples jump the embers, music until dawn"],
    [151, "First Loaf", "the first bread of the new grain is shared, and strangers are given a piece"],
    [203, "Harvest Home", "a long supper in the open, contests of strength, the last sheaf carried in"],
    [239, "Night of Lights", "candles in the windows for the dead, and nobody is turned from a door"],
    [291, "Midwinter Feast", "gifts, a great roast, evergreen over the doors, quarrels put aside"],
    [333, "Candle Night", "the end of the dark weeks: a procession with candles, sweet cakes"],
  ],
  wuxia: [
    [0, "Spring Festival", "the new year: firecrackers, red paper, visits to elders, debts settled"],
    [14, "Lantern Festival", "painted lanterns and riddles in the streets, sweet dumplings"],
    [34, "Tomb Sweeping Day", "graves are swept, offerings burned, kites flown"],
    [124, "Dragon Boat Festival", "boat races, rice parcels, herbs hung at the door against evil"],
    [186, "Night of Sevens", "the two star lovers meet: wishes, needlework, meetings by moonlight"],
    [194, "Ghost Festival", "food and paper money for the wandering dead, floating lights on the water"],
    [224, "Mid-Autumn Festival", "the full moon, mooncakes, families together, poems and wine"],
    [248, "Double Ninth", "climbing high places, chrysanthemum wine, respect shown to the old"],
    [277, "Winter Solstice", "families gather over hot dumplings on the longest night"],
  ],
  japan: [
    [2, "Doll Festival", "dolls on red steps, peach blossom and sweet white sake for the daughters of the house"],
    [32, "Blossom viewing", "mats under the cherry trees, sake, songs and poems"],
    [65, "Boys' Festival", "iris leaves on the eaves, carp streamers and helmets set out for the sons"],
    [127, "Star Festival", "wishes on paper strips tied to bamboo, for the two stars that meet tonight"],
    [165, "Obon", "lanterns light the dead home, dancing in a ring, and the lights set out on the river"],
    [194, "Moon viewing", "pampas grass and rice dumplings on the veranda under the full moon"],
    [
      233,
      "Autumn shrine festival",
      "the god is carried through the streets on young shoulders, with drums and new sake",
    ],
    [299, "Great Cleaning", "houses swept and debts settled, and the temple bell struck a hundred and eight times"],
    [306, "New Year", "pine and bamboo at the gate, rice cakes, the first visit to the shrine"],
    [339, "Bean-throwing night", "roasted beans thrown at the door: demons out, good luck in"],
  ],
  korea: [
    [35, "Hansik", "cold food and no fires, and the graves of the family put in order"],
    [95, "Dano", "swings and wrestling, hair washed in iris water, fans given as gifts"],
    [165, "Baekjung", "a day of rest for the farmhands, with wrestling and rice wine"],
    [194, "Chuseok", "new rice cakes, rites for the ancestors, and a ring dance under the full moon"],
    [233, "Village rite", "offerings to the guardian spirit at the village posts, and the food shared out"],
    [295, "Dongji", "red bean porridge on the longest night, some of it dabbed at the door against ghosts"],
    [335, "Seollal", "the new year: deep bows to the elders, rice cake soup, yut played on a mat"],
    [350, "First Full Moon", "nuts cracked for luck, kites cut loose, fires run along the field banks"],
  ],
  norse: [
    [45, "Sigrblot", "the summer offering, for good luck on the season's voyages"],
    [111, "Midsummer", "fires on the headlands, ale, and wedding feasts"],
    [125, "The Thing", "free folk gather to hear the law, settle quarrels and trade"],
    [185, "Harvest ale", "the first barley is brewed and the hall is open to neighbors"],
    [225, "Winter Nights", "the slaughtered beasts are feasted on, and the ancestors remembered behind closed doors"],
    [295, "Yule", "twelve nights of ale, oaths sworn on the boar, and a log that must not go out"],
    [335, "Thorrablot", "a feast of the winter's stores, with songs against the cold"],
  ],
  arabian: [
    [20, "Nowruz", "the spring new year: gardens visited, green herbs on the table, old quarrels ended"],
    [70, "Night of Lamps", "lamps in every window, sweets for the children, recitation until late"],
    [120, "Rising of the river", "boats with drums and lanterns as the water reaches its mark"],
    [170, "Feast of Breaking the Fast", "new clothes, alms for the poor, dates and honey cakes at every door"],
    [235, "Return of the caravans", "the great market of the year, with storytellers and camel races"],
    [240, "Feast of Sacrifice", "a sheep for every house that can, and a third of it for the poor"],
    [330, "Birthday of the Prophet", "processions, verses, and sugar figures for the children"],
  ],
  pirate: [
    [40, "Blessing of the Fleet", "the priest goes out in a boat, and every crew wants a drop of the water"],
    [90, "Turtle season", "turtle on every spit, and the beaches full of fires"],
    [150, "Governor's Day", "cannon salutes, a parade, and good pickings for cutpurses"],
    [210, "Storm Supper", "the last of the hurricane months is drunk out of sight"],
    [245, "All Souls", "candles set afloat for those the sea has kept"],
    [294, "Christmas", "roast pig, rum punch, and truce between crews in harbor"],
    [350, "Carnival", "masks, drums and dancing in the streets until the rum is gone"],
  ],
  frontier: [
    [40, "Easter Sunday", "church in clean collars, and a picnic by the creek"],
    [65, "Spring roundup", "branding, roping contests and a dance in the livery barn"],
    [125, "Fourth of July", "speeches, horse races, firecrackers, and too much whiskey"],
    [200, "County fair", "prize cattle, pies, and a shooting match"],
    [239, "Halloween", "apple bobbing, pranks, and an outhouse on somebody's roof"],
    [267, "Thanksgiving", "turkey or whatever was shot, and a place set for strangers"],
    [294, "Christmas Day", "hymns, oranges for the children, and a fiddler"],
    [299, "New Year's Eve", "pistols fired at the sky at midnight"],
  ],
  victorian: [
    [25, "Lady Day", "rents fall due, and servants and tenants move house"],
    [40, "Easter Monday", "fairs on the commons and excursion trains to the sea"],
    [60, "May Day", "chimney sweeps dance, and milkmaids carry garlands"],
    [156, "August Bank Holiday", "shops shut, brass bands play, and the parks are full"],
    [239, "Halloween", "apples, nuts on the hearth, and ghost stories"],
    [244, "Guy Fawkes Night", "bonfires, straw guys wheeled through the streets, and fireworks"],
    [294, "Christmas Day", "goose, plum pudding, and carols in the snow or the fog"],
    [295, "Boxing Day", "boxes of coins for servants and tradesmen, and the pantomime"],
    [299, "New Year's Eve", "church bells at midnight, and a dark-haired guest first over the doorstep"],
  ],
  modern: [
    [16, "St Patrick's Day", "green everywhere, parades, full pubs"],
    [40, "Spring fair", "stalls, flowers, rides and egg hunts for the children"],
    [60, "May Day", "a day off work, marches and picnics"],
    [111, "Midsummer weekend", "open-air concerts and late barbecues"],
    [207, "Harvest festival", "a street market, produce shows, cider"],
    [239, "Halloween", "costumes, pumpkins, parties, children at the doors"],
    [293, "Christmas Eve", "shops shut early, families gather, lights in every street"],
    [294, "Christmas Day", "presents and a long meal; almost everything is shut"],
    [299, "New Year's Eve", "parties and fireworks at midnight"],
    [343, "Valentine's Day", "flowers, cards and booked-out restaurants"],
  ],
  jazz_age: [
    [16, "St Patrick's Day", "a parade, fiddles, and drink that is not officially there"],
    [40, "Easter parade", "new hats and new coats walked down the avenue"],
    [60, "May Day", "marches, speeches and picnics"],
    [111, "Midsummer ball", "bands on the lawns, dancing until the milk carts come"],
    [207, "County fair", "prize animals, pies, a wheel and a brass band"],
    [239, "Halloween", "masks, apple bobbing, pranks"],
    [250, "Armistice Day", "two minutes' silence, poppies, old soldiers in a row"],
    [294, "Christmas Day", "church, presents and a goose for those who can"],
    [299, "New Year's Eve", "champagne from under the counter, streamers, the countdown"],
  ],
  wasteland: [
    [6, "Seed Swap", "seeds and cuttings change hands, and a bad seed is remembered for years"],
    [47, "First Rain", "every pot and sheet is put out, children dance in it once it has been tested"],
    [111, "Long Day", "nobody works in the heat; stories and shared water in the shade"],
    [170, "Fall Day", "the day the old world ended: names read out, engines silent until dusk"],
    [215, "Store Count", "the winter stores are counted in the open, and everyone eats their fill once"],
    [291, "Long Night", "one great fire, no one sleeps alone, old songs from before"],
  ],
  scifi: [
    [20, "Launch Day", "the first ships out are remembered: model rockets, free drinks at the docks"],
    [75, "Founders' Day", "speeches, open airlocks, old hull plates polished"],
    [130, "Exchange Week", "crews swap goods and stories on every concourse"],
    [180, "Remembrance of the Lost", "running lights are dimmed for ships that never came in"],
    [235, "First Contact Night", "costumes and food of every people aboard"],
    [299, "Turning", "the standard year turns over: a countdown on every channel"],
  ],
};
const familyOf = (kit: Kit) => {
  // A setting with words of its own keeps its own days (Sonnet builder playtest, 2027-01-01: Spring Festival and its
  // firecrackers in Samurai Japan).
  const own = worldKitWordsFamily(kit);
  if (own && own !== worldKitArtFamily(kit) && FEASTS[own]) return own;
  const family = worldKitArtFamily(kit) ?? "fantasy";
  // a city of the near future still keeps our holidays; a kit's months tell
  if (family !== "fantasy" && family !== "wuxia" && family !== "jazz_age" && firstMonth(kit)) return "modern";
  return FEASTS[family] ? family : "fantasy";
};
const keyOf = (text: string) => [...text].reduce((sum, each) => (sum * 31 + each.codePointAt(0)!) % 1_000_003, 7);
/** A day of the year for a name, clear of the first fortnight of play. */
const dayFor = (game: Dated, name: string, salt: number) =>
  Math.floor(worldGatherHash(game.seed, keyOf(name), salt) * WORLD_YEAR_DAYS);

const isIn = (places: GameWorld["world"]["places"], id: string, within: string) => {
  let at = places.find((place) => place.id === id);
  while (at && at.id !== within) at = places.find((place) => place.id === at!.parentId);
  return Boolean(at);
};
/** The feasts a setting has by itself, for a maker: their names, and the day of the season each falls on. */
export const worldSettingFestivals = (kit: Kit) =>
  FEASTS[familyOf(kit)]!.map(([day, name, what]) => ({
    name,
    what,
    season: worldSeason(day + 1),
    day: (day % WORLD_SEASON_DAYS) + 1,
  }));

/** The festivals on a game day: the setting's, its faiths' high days, and the fair of each settlement (`placeId`: only
 *  that one's, beside the common ones). */
export function worldFestivalsOn(
  game: Pick<GameWorld, "kit" | "seed" | "brief" | "world" | "edits">,
  day: number,
  placeId?: string | null,
): WorldFestival[] {
  const at = yearDay(game.kit, day);
  // A world of only its maker's own keeps no day they never made, and a cozy one none for the dead (Sonnet builder
  // playtest, 2026-12-31).
  const setting =
    game.brief.ownFestivals || game.edits?.onlyMade
      ? []
      : FEASTS[familyOf(game.kit)]!.filter(
          ([on, name, what]) =>
            on === at &&
            !(game.edits?.cozy && /\b(?:dead|graves?|ghosts?|tomb|armistice|the lost)\b/iu.test(`${name} ${what}`)),
        ).map(([, name, what]) => ({ name, what }));
  const own = (game.brief.festivals ?? []).flatMap((feast): WorldFestival[] => {
    if (WORLD_SEASONS.indexOf(feast.season) * WORLD_SEASON_DAYS + feast.day - 1 !== at) return [];
    const kept = feast.place === undefined ? undefined : worldPlaceNamed(game.world.places, feast.place);
    // Kept in one place, in the town that place is in (a festival at the harbor is the town's: Sonnet builder playtest,
    // 2027-01-01), or in every town of a land. Anywhere else it is known of, and where it is kept.
    if (
      feast.place !== undefined &&
      (!kept || !placeId || !(isIn(game.world.places, placeId, kept.id) || isIn(game.world.places, kept.id, placeId)))
    )
      return [{ name: feast.name, what: feast.what ?? "people there keep the day", away: kept?.name ?? feast.place }];
    return [
      {
        name: feast.name,
        what: feast.what ?? "people leave their work and keep the day",
        ...(kept ? { placeId: placeId! } : {}),
      },
    ];
  });
  const faiths = (game.brief.faiths ?? [])
    .filter((faith) => dayFor(game, faith.name, 211) === at)
    .map((faith) => ({ name: `High day of ${faith.name}`, what: `those who keep ${faith.name} gather and give alms` }));
  const town = game.world.places.find((place) => place.id === placeId && place.rank !== undefined);
  const fair =
    town && !game.edits?.onlyMade && dayFor(game, town.id, 223) === at
      ? [
          {
            name: `${town.name} Fair`,
            what: "traders, contests and music; people come in from around",
            placeId: town.id,
          },
        ]
      : [];
  return [...setting, ...own, ...faiths, ...fair];
}

/** The day of the year (0 the first of spring) somebody was born on. */
export const worldBirthday = (game: Dated, name: string, written?: PeopleWritten) =>
  worldBirthdayWritten(game.kit, written?.get(name.trim().toLowerCase()) ?? []) ??
  dayFor(game, name.trim().toLowerCase(), 227);
export const worldHasBirthday = (game: Dated, name: string, day: number, written?: PeopleWritten) =>
  worldBirthday(game, name, written) === yearDay(game.kit, day);

/** What is written of people, by their names in lower case. */
export type PeopleWritten = ReadonlyMap<string, readonly string[]>;
const MONTHS = "march|april|may|june|july|august|september|october|november|december|january|february".split("|");
/** The birthday a card states ("Birthday: Spring 6", "born on 14 March"), as a day of the year; undefined when none is.
 *  (Playtest, 2026-12-25: the calendar kept two others than the cards had.) */
export function worldBirthdayWritten(kit: Kit, texts: readonly string[]): number | undefined {
  for (const text of texts)
    for (const [, said] of text.matchAll(/\b(?:birth ?day|date of birth|birth ?date|born on)\b([^\n.;]{2,48})/giu)) {
      const own = /\d/u.test(said!) && kit.calendar.months?.length ? worldCalendarStartTold(kit, said!) : undefined;
      const [, before, word, after] =
        new RegExp(
          `(?:(\\d{1,2})(?:st|nd|rd|th)?(?: day)?(?: of)?(?: the)? )?\\b(${MONTHS.join("|")}|spring|summer|autumn|fall|winter)\\b(?:,? (?:day )?(?:the )?(\\d{1,2})(?!\\d))?`,
          "iu",
        ).exec(said!) ?? [];
      const day = Number(before ?? after);
      if (word && day >= 1) {
        const month = MONTHS.indexOf(word.toLowerCase());
        const season = WORLD_SEASONS.indexOf((/^fall$/iu.test(word) ? "autumn" : word.toLowerCase()) as WorldSeason);
        const length = month < 0 ? WORLD_SEASON_DAYS : WORLD_YEAR_DAYS / 12;
        return (month < 0 ? season : month) * length + Math.min(length, day) - 1;
      }
      if (own !== undefined) return own;
    }
  return undefined;
}

export interface WorldCalendarDay {
  day: number;
  festivals: WorldFestival[];
  birthdays: string[];
}
/** A month for the journal: its name and season, the game days it runs from and to, and what is on them. */
export interface GameWorldCalendarMonth extends WorldDate {
  from: number;
  to: number;
  today: number;
  /** The day of the week `from` falls on, 0 for Monday, in settings that count our months. */
  weekday?: number;
  days: WorldCalendarDay[];
}
/** Every day from one to another with something on it. */
export function worldCalendarDays(
  game: Pick<GameWorld, "kit" | "seed" | "brief" | "world" | "edits">,
  span: { from: number; to: number },
  who: { names: readonly string[]; placeId?: string | null; written?: PeopleWritten },
): WorldCalendarDay[] {
  const out: WorldCalendarDay[] = [];
  for (let day = span.from; day <= span.to; day++) {
    const festivals = worldFestivalsOn(game, day, who.placeId);
    const birthdays = who.names.filter((name) => worldHasBirthday(game, name, day, who.written));
    if (festivals.length || birthdays.length) out.push({ day, festivals, birthdays });
  }
  return out;
}

/** The Game Master's lines on the date, and what the next days bring. */
export function worldCalendarLines(
  game: Pick<GameWorld, "kit" | "seed" | "brief" | "world" | "edits">,
  day: number,
  who: { names: readonly string[]; placeId?: string | null; written?: PeopleWritten },
): string {
  const days = worldCalendarDays(game, { from: day, to: day + 10 }, who);
  const said = (each: number) => {
    const weekday = worldWeekday(game.kit, each);
    return `${weekday === undefined ? "" : `${WEEKDAYS[weekday]}, `}${worldDateSaid(game.kit, each)}`;
  };
  const today = days.find((each) => each.day === day);
  const ahead = days
    .filter((each) => each.day > day)
    .flatMap((each) => {
      const when = `in ${each.day - day} day${each.day - day === 1 ? "" : "s"} (${said(each.day)})`;
      return [
        ...each.festivals.map((feast) => `${feast.name}${feast.away ? ` in ${feast.away}` : ""} ${when}`),
        ...each.birthdays.map((name) => `${name}'s birthday ${when}`),
      ];
    });
  return [
    `Today is ${said(day)}, day ${day} of the game. The Engine keeps this calendar: say no other date, and make up no other festival day.`,
    ...(today?.festivals ?? []).map((feast) =>
      feast.away
        ? `Today is ${feast.name} in ${feast.away}: ${feast.what}. It isn't kept here.`
        : `Today is ${feast.name}: ${feast.what}. It shows wherever people live, and food is cheaper in the streets.`,
    ),
    ...(today?.birthdays ?? []).map(
      (name) =>
        `Today is ${name}'s birthday. Those close to them know it, and they notice who remembers and who does not; they may not say so.`,
    ),
    ...(ahead.length ? [`Coming up: ${ahead.join("; ")}. People prepare and talk of it as it nears.`] : []),
  ].join("\n");
}

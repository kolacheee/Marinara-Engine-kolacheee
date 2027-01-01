import { lastGamePlace, partyHeldBy, readToldFoes, toldFoeOne } from "@marinara-engine/shared";
import { readStoredText, writeStoredText } from "./stored-settings";

/** Where in a town a turn left the party, by what was written. */
export interface TownTold {
  /** The place the reply's own tag names, which wins. */
  place?: string;
  /** The size that tag tells it with, of a settlement's. */
  size?: string;
  /** Else the building it put on the map, then the one the player said they go to. */
  toward: string[];
  /** What kind of building those, or the place, are, when the name doesn't say. */
  kind?: string;
  /** The buildings the reply gave a spot in the town ([world: fact="stands"]), when the player was on their way. */
  stands?: string[];
  /** The player said they go in there. */
  inside: boolean;
  /** The player said they go out of where they stood. */
  leaving: boolean;
  /** Where the session before left the party, and no reply of this one told a place yet. */
  begins?: true;
}

const LEAVING =
  /\b(?:leaves?|leaving|exits?|(?:go|goes|step|steps|walk|walks|head|heads) (?:back )?(?:out|outside))\b/iu;
const GOING =
  /\b(?:(?:go|goes|going|walk|walks|head|heads|return|returns|hurry|hurries|cross|move|way|continue|set (?:out|off)|make|carry|carries|bring|brings|take|takes|lead|leads|follow|follows|duck|slip|step)\b(?: [\p{L}\p{N}]+){0,4}? (?:to|toward|towards|for|into|inside)|enters?|visits?) (?:the |our |my |an? )?([\p{L}'’& -]+?)(?= (?:and|to|where|with|for|before|in|on|at|through|here|there|down|across|near|by|beside|besides|behind|opposite|next|off|along|under|above|around|past|just|close|outside|within|between|from|that|which|who|whose|toward|towards|into|onto|over|beyond|until|after|as|while|but|or|so|then) |[,.;:!?…]|$)/giu;
const INSIDE =
  /\b(?:inside|into|enters?|indoors)\b|\b(?:go|goes|walk|walks|step|steps|follow|follows|head|heads|duck|slip)(?: (?:them|him|her|it|me|us))? in\b/iu;
/** What is only planned or asked about is not done yet, nor is what the sentence says after it. */
const NOT_YET = /\b(?:tomorrow|later|if|unless|should|could|would|might|when|don't|do not|won't|not)\b/iu;

/** Where a reply's last picture is set, when it names a building or a quarter: "[bg: Temple Row, Brightwater Reach, grey
 *  dawn]". Most replies that stay in a town have that and no place tag (playtest, 2026-12-25). */
function scenePlace(reply: string) {
  const name = [...reply.matchAll(/\[bg:\s*([^\],]+)/giu)].at(-1)?.[1]?.trim();
  return name &&
    /^(?:the )?\p{Lu}/u.test(name) &&
    /\s\p{Lu}[^\s]*$/u.test(name) &&
    (TOLD_BUILDING.test(name) || QUARTER.test(name))
    ? name
    : undefined;
}

/** What kind of building a name with no kind in it is, by the reply's last picture or a sentence that names it: "The
 *  Copper Kettle" is an inn (Sonnet fantasy playtest, 2026-12-25: it was drawn as a merchant's house, with no counter). */
export function kindTold(name: string, reply: string): string | undefined {
  const first = houseFirst(name);
  if (first) return first;
  // (a boat shed on the river was a furnished house with strangers in it: Sonnet Werewolf playtest, 2026-12-27)
  if (/\bboat[- ]?(?:shed|house)$/iu.test(itself(name))) return "warehouse";
  if (/\bball ?room$/iu.test(name.trim())) return "mansion";
  if (TOLD_BUILDING.test(name.trim())) return undefined;
  if (TOLD_BUILDING.test(itself(name))) return TOLD_BUILDING.exec(itself(name))![0];
  if (SAINTS.test(name.trim())) return "church";
  const kindIn = (text: string) => {
    for (const word of text.matchAll(/[\p{L}'’-]+/gu)) {
      const upTo = text.slice(0, word.index + word[0].length);
      if (/\b(?:common|tap|bar) ?room$/iu.test(upTo)) return "inn";
      const kind = TOLD_BUILDING.exec(upTo)?.[0];
      if (kind) return kind;
    }
    return undefined;
  };
  const picture = [...reply.matchAll(/\[(?:bg|ambient):\s*([^\]]+)\]/giu)].map((each) => each[1]).join("; ");
  const own = bare(itself(name)).split(/\s+/u).at(-1)!;
  const told = reply
    .replace(/\[[^\]]*\]/gu, " ")
    .split(/(?<=[.!?…])\s+|\n+/u)
    .filter((sentence) => bare(sentence).includes(own))
    .map(kindIn)
    .find(Boolean);
  return told ?? (picture ? kindIn(picture) : undefined);
}

export function townTold(reply: string, said: string): TownTold {
  // Bound or locked in, nobody gets where they wanted to: "Enter the cave dungeon there" was taken for a house of the
  // town (Sonnet wuxia playtest, 2027-01-01).
  const asked = partyHeldBy(reply) ? "" : said;
  const tag = lastGamePlace([reply]);
  // Out of the town by the story's word, whatever its name sounds like: "Heron Bank", a river bank, was gone into as a
  // bank of the town (Pathfinder playtest N56, 2026-12-31).
  if (tag?.out) return { toward: [], inside: false, leaving: true };
  const scene = tag?.name ? undefined : scenePlace(reply);
  const mapped = [...reply.matchAll(/\[map_update:[^\]]*?\bnew_location\s*=\s*"([^"]+)"/giu)].at(-1)?.[1];
  const done = asked
    .replace(/"[^"]*"|“[^”]*”/gu, " ")
    .split(/(?<=[.!?…])\s+/u)
    .filter((sentence) => !sentence.trim().endsWith("?"))
    .map((sentence) => {
      const clauses = sentence.split(/(?<=[,;:])\s+/u);
      const planned = clauses.findIndex((clause) => NOT_YET.test(clause));
      return (planned < 0 ? clauses : clauses.slice(0, planned)).join(" ");
    })
    .join(" ");
  // "into town to a lunch counter" goes to the lunch counter
  // (nor is "we step shoulder to shoulder" a way to anywhere: Sonnet Old-School playtest, 2026-12-27)
  const going = [
    ...done
      .replace(/\b(\p{L}+) (?:to|by) \1\b/giu, " ")
      .replace(/\b(?:in)?to (?:the )?(?:town|city|village) (?=(?:in)?to )/giu, "")
      .matchAll(GOING),
  ]
    .at(-1)?.[1]
    ?.replace(/ (?:(?:my|your|him|her|them|our)sel(?:f|ves)|alone|together|first|again|now)$/iu, "")
    // "to the warehouse door on Goose Island" goes to the warehouse (Sonnet V20 playtest, 2026-12-27)
    .replace(/(\p{L}) (?:(?:front|back|side|main) )?(?:door(?:step|way)?|entrance|threshold)$/iu, "$1");
  // "I go to a locksmith" is answered with the shop's name and its spot, and no place tag (Sonnet modern playtest,
  // 2026-12-25: the party ended up in somebody's living room).
  const stands = going
    ? [...reply.matchAll(/\[world:[^\]]*\bfact\s*=\s*"stands"[^\]]*\]/giu)].flatMap(
        ([body]) => /\bname\s*=\s*"([^"]+)"/iu.exec(body)?.[1]?.trim() || [],
      )
    : [];
  const unkind = stands[0] ?? tag?.name;
  const kind = unkind ? kindTold(unkind, reply) : undefined;
  return {
    ...(kind ? { kind } : {}),
    ...(stands.length ? { stands } : {}),
    ...(tag?.name ? { place: tag.name } : scene && !stands.length ? { place: scene } : {}),
    ...(tag?.name && tag.size ? { size: tag.size } : {}),
    toward: [mapped, going].flatMap((name) => (name?.trim() ? [name.trim()] : [])),
    inside: INSIDE.test(done.replace(/\b(?:out|back) into\b/giu, " ")),
    leaving: !tag?.newDay && (LEAVING.test(done) || (!!going && isElsewhere(going))),
  };
}

/** A place's name without where it is: "Rail-yard warehouse, Back of the Yards", "Alley behind the rail-yard warehouse",
 *  "Ca' Dolfin, the ballroom". (Sonnet GURPS and Fate playtests, 2026-12-27: the map stayed on the screen, or a shop.) */
const itself = (name: string) =>
  name
    .trim()
    .split(/,\s/u)[0]!
    .replace(
      /(\S)\s+(?:behind|beside|below|under|above|outside|near|opposite|next to|in front of|across from|off|by the|(?:just |due )?(?:north|south|east|west|north-?east|north-?west|south-?east|south-?west) of)\s.+$/iu,
      "$1",
    );
/** Streets, squares and bridges whose own word stands first, as in Italy, France and Spain. */
const STREET_FIRST =
  /^(?:the |an? )?(?:calle|campo|campiello|piazza|piazzetta|piazzale|plaza|rue|viale|corso|fondamenta|riva|ponte|pont|avenida|quai|rambla|place (?:de|du|des)|via (?=\p{Lu}))(?!\p{L})/iu;
/** And houses named so, with what each is. */
const HOUSE_FIRST: ReadonlyArray<readonly [string, RegExp]> = [
  ["mansion", /^(?:the )?(?:palazz[oi]|palais|ca['’]|casa|villa|schloss|ch[aâ]teau|hacienda) ?\p{Lu}/iu],
  [
    "inn",
    /^(?:the )?(?:osteria|locanda|trattoria|taverna|gasthaus|auberge|posada|cantina|h[oô]tel|caff[eè]|caf[eé]) \S/iu,
  ],
  ["theatre", /^(?:the )?(?:teatro|th[eé][aâ]tre) \S/iu],
  ["church", /^(?:the )?(?:basilica|chiesa|[eé]glise|iglesia|cath[eé]drale|duomo|santuario) \S/iu],
];
const houseFirst = (name: string) => HOUSE_FIRST.find(([, said]) => said.test(name.trim()))?.[0];
const isQuarterName = (name: string) => QUARTER.test(name) || STREET_FIRST.test(name.trim());

/** Buildings a story goes to that every town may have. Not a square, a gate or the docks, which are no building. */
const TOLD_BUILDING =
  /\b(?:clinic|yamen|magistrate'?s|godowns?|granary|strongroom|counting ?house|treasury|headquarters|residence|mansion|manor|villa|monastery|abbey|pagoda|dormitory|surgery|infirmary|hospital|apothecary|pharmacy|hall|courthouse|town ?house|post|post office|office|shop|store ?room|store ?house|store|diner|cafe|café|bar|(?:brew|gastro)?pub|saloon|tavern|inn|alehouse|teahouse|hotel|hostel|temple|church|chapel|shrine|library|archive|school|academy|workshop|smithy|forge|garage|warehouses?|bakery|bakehouse|bank|exchange|museum|theat(?:er|re)|barracks|precinct|bathhouse|parlou?r|salon|studio|barbershop|bookshop|bookstore|drugstore|tearoom|restaurant|canteen|cantina|lounge|casino|arcade|gym|dojo|lab|laboratory|embassy|consulate|registry|agency|bureau|depot|brewery|greenhouse|orphanage|boarding ?house|guild ?hall|guild ?house|laund(?:ry|romat)|launderette|supermarket|grocer(?:y|'s)?|butcher'?s|cinema|court|prison|jail|morgue|dentist'?s|pawnshop|barber'?s|tailor'?s|florist(?:'?s)?|flowers|drugs|outfitters?|haberdashery|speakeasy|night ?club|club|gallery|observatory|\p{L}*[\p{L}'’] house|(?:pump|light|glass|power|gate|boat|store|ware|bunk)house|sheds?|hangar|tower|mill|stables?|lunch(?:eon)? ?(?:counter|room)|soda fountain|estate|palazzo|ball ?room|opera ?house|opera|villa|townhouse|penthouse)$/iu;
/** A saint's own house, its kind left out: "Saint Brendan's". (Sonnet Call of Cthulhu playtest, 2026-12-26: the party
 *  stayed at the butchers' market while the story was in there.) "St. Albans" is a town. */
const SAINTS = /^(?:the )?(?:saint|st\.?|san|santa|sainte|sankt) [\p{L} -]+['’]s$/iu;
/** Somebody's own house or business, by the name alone: "O'Malley's". */
const OWNERS = /^(?:the )?(?:\p{Lu}[\p{L}.'’-]*\s)*\p{Lu}[\p{L}'’-]+['’]s$/u;
/** What people go into, or up to, that is no building of a town; nor is what a fist goes into (Sonnet Call of Cthulhu
 *  playtest, 2026-12-26: "Big man's face" was a house with bunk beds). */
const NO_BUILDING =
  /\b(?:gates?|streets?|alley|lane|road|square|plaza|park|garden|fields?|market|docks?|harbou?r|wharf|wharves|quays?|piers?|bridge|woods?|forest|caves?|caverns?|mines?|pit|crypts?|tombs?|barrow|cairn|ruins?|dungeon|sewers?|tunnels?|lair|den|camp|tent|car|cab|taxi|bus|truck|van|wagon|cart|carriage|ship|boat|shuttle|train|water|river|lake|hills?|mountains?|valley|town|city|village|country(?:side)?|wilds?|north|south|east|west|them|crowd|fight|battle|night|rain|dark(?:ness)?|cold|light|rooms?|door(?:way)?|altar|nave|aisle|window|hearth|throne|desk|corner|ladder|hole|fray|mist|fog|smoke|guardian|thicket|undergrowth|clearing|walls?|wolves|wolf|platform|balcony|corridor|cellar|basement|attic|yards?|stairs|upstairs|downstairs|counter|table|bed|back|front|work|sleep|action|cover|position|shadows?|trees|bushes|line|queue|ground|floor|faces?|eyes?|hands?|fists?|arms?|mouth|jaw|ribs|chest|body|corpse|smile|gaze|voice|grip|(?:my|your|him|her|them|our|your)sel(?:f|ves)|alone|together|(?:gentle|police|fisher|door|watch)?(?:man|woman|men|women)|boys?|girls?|child(?:ren)?|gendarmes?|officers?|sergeant|constable|captain|inspector|detective|guards?|soldiers?|sailors?|stranger|clerk|driver|porter|waiter|waitress|barkeep|bartender|keeper|innkeeper|shopkeeper|owner|doctor|nurse|priest|merchant|smith|foreman|others?|group|party)$/iu;
/** Walls with no roof, out in the land: "The Ruined Chapel" was drawn as a town's church with a red carpet (Sonnet Trophy
 *  Dark playtest, 2026-12-27). A ruined shop or house is one of a town's. */
const LONE_RUIN =
  /\b(?:ruined|ruins? of|roofless|overgrown|drowned|sunken|collapsed|fallen|forsaken|desecrated)\b.*\b(?:chapel|church|shrine|temple|abbey|monastery|priory|sanctuary|keep|castle|fort|fortress|tower|watchtower|mill)\b|\b(?:chapel|church|shrine|temple|abbey|monastery|priory|castle|keep|tower) ruins?$/iu;

/** What stands by a road or on a ridge: a burned caravan and a watchtower a day out were told with the town's street on
 *  the screen (Sonnet D&D playtest, 2026-12-27). */
const OUT_THERE =
  /\b(?:caravan|camp|bivouac|way-?shrine|mile-?shrine|milestone|watch-?tower|beacon|standing stones?|cairn|barrow|burial mound|ambush(?: (?:site|spot))?|bend|hollow|dell|glade|narrows|gulch|gully|ridge|hide-?out|toll-?(?:fort|house|gate)|hill-?fort)$/iu;

/** Whether a place the player goes to is a building of the town: one of a kind towns have, or any common name for a thing
 *  the player says they go into (a laundromat, Sonnet modern playtest, 2026-12-25). */
export const isToldBuilding = (name: string, inside: boolean) =>
  !isAboard(name) &&
  !LONE_RUIN.test(name) &&
  (TOLD_BUILDING.test(name) || (inside && /(?:^|\s)\p{Ll}[\p{L}'’-]{3,}$/u.test(name) && !NO_BUILDING.test(name)));

/** Whether a name is something that drives about, not a house: "In Ray's car" was drawn as somebody's front room
 *  (Sonnet GURPS playtest, 2026-12-26). A boat or a train can be a place of its own and stays one. */
export const isAboard = (name: string) =>
  /\b(?:car|cab|taxi(?:cab)?|sedan|coupe|pickup|truck|van|jeep|limousine|limo|ambulance|squad car|cruiser|motorcar|automobile|carriage|coach|cart|motorbike|motorcycle|minivan|station wagon|back ?seat)$/iu.test(
    name.trim(),
  );

/** "The Old Mill on the River Road" stands out in the land, whatever kind of building it is (Sonnet Pathfinder playtest,
 *  2026-12-27: three hours away, and the town's streets on the screen). */
const BY_THE_ROAD = /\b(?:on|along|off|beside|by) the (?:[\w'’-]+ ){0,2}(?:road|track|trail|highway)$/iu;

/** Whether the name a reply's place tag gives is a building of the town it left the party in, by a kind or by its owner
 *  ("Dr. Szabo's rooms"), not a quarter, a road or another place of the world. (Sonnet 1920s playtest, 2026-12-25: every
 *  shop was tagged as a place, and the party was left at the last door or on the map.) */
export function isTaggedBuilding(name: string, worldPlaces: ReadonlyArray<string>) {
  if (worldPlaces.some((place) => bare(place) === bare(name))) return false;
  if (isAboard(name) || BY_THE_ROAD.test(name.trim()) || LONE_RUIN.test(name) || OUT_THERE.test(itself(name)))
    return false;
  // "Alley behind the warehouse" is the alley
  const own = itself(name);
  if (own !== name.trim() && isQuarterName(own)) return false;
  if (STREET_FIRST.test(own)) return false;
  if (houseFirst(name) || TOLD_BUILDING.test(own)) return true;
  if (TOLD_BUILDING.test(name) || SAINTS.test(name.trim()) || OWNERS.test(name.trim())) return true;
  return /\p{L}['’]s?\s+\p{L}/u.test(name) && (!NO_BUILDING.test(name) || /\b(?:rooms?|counter)$/iu.test(name));
}

const isTownSize = (size: string | undefined, townSize: string | undefined) =>
  !!size && !!townSize && size.toLowerCase().replace(/[\s-]+/gu, "_") === townSize;

/** A name like a sign over a door, told as part of the town: "The Lantern", "The Bell & Crown". */
const SIGN_NAME = /^[Tt]he (?:\p{Lu}[\p{L}'’-]+)(?: (?:&|and) (?:the )?\p{Lu}[\p{L}'’-]+| \p{Lu}[\p{L}'’-]+)?$/u;

/** Whether the player went into the place the tag names, a name that says no kind and is nowhere else: "We step into the
 *  Lantern & Plane" (Sonnet looks check, 2026-12-25: the inn stood empty as "Inn", with its people nowhere). */
export const isEnteredByName = (told: TownTold, worldPlaces: ReadonlyArray<string>, townSize?: string) =>
  !!told.place &&
  // Or told with the town's own size, and as a building: "Blue Lantern" is a speakeasy of Chicago (Sonnet GURPS playtest,
  // 2026-12-27: the story was inside, and the map on the screen).
  ((told.inside && !told.size && told.toward.some((name) => bare(name) === bare(told.place!))) ||
    (!!told.kind && isTownSize(told.size, townSize)) ||
    // told with the town's size and from inside: "The Lantern", an inn the story sat in (playtest N38, 2026-12-31: the
    // view stood out in the rain)
    ((told.inside || SIGN_NAME.test(told.place.trim())) && isTownSize(told.size, townSize))) &&
  !worldPlaces.some((place) => bare(place) === bare(told.place!)) &&
  !isQuarterName(itself(told.place)) &&
  !NO_BUILDING.test(itself(told.place)) &&
  !isAboard(told.place) &&
  !isToldOutside(told);

const QUARTER =
  /(?:\b(?:piers?|jetty|jetties|quays?|docks?|dockside|harbou?r|wharf|wharves|waterfront|riverside|square|plaza|markets?|bazaar|gates?|streets?|lane|alley|row|avenue|boulevard|walk|terrace|steps|bridge|park|gardens?|yards?|courtyard|ward|quarter|district|borough|block|sprawl|slums?|heights|end|gap|decks?|stacks?|levels?|landing|catwalks?|gantry|concourse|terraces|canal|embankment|promenade|alleyway)|\p{Ll}(?:side|gate|town|yards?|market))$/iu;
/** Open ground and works that a big city has inside it, though a village's lie out in the land. (Sonnet Werewolf playtest,
 *  2026-12-27: "Riverbank" and "Coke Works" in Pittsburgh, and the map stayed at the scrapyard.) */
const CITY_GROUND =
  /\b(?:river ?(?:bank|front)|shore(?:line|front)?|lake ?front|lots?|works|(?:slag|scrap) ?heap|dump|landfill|(?:power|chemical|water|treatment|processing) plant|refinery|quarry|underpass|overpass|viaduct|playground|cemetery|graveyard|churchyard|overlook|(?:storm )?drain|culvert|boardwalk|intersection|corner|junction|tracks|sidings|spillway|lock|(?:construction|building) site|ball ?park|campus)$/iu;
const BIG_TOWNS = new Set(["city", "metropolis"]);
/** Whether the place a reply's tag names is a part of the town the party is in, out of doors: by its kind of name, or told
 *  with the town's own size though the world knows no such place. (Sonnet post-apocalyptic playtest, 2026-12-25: "Council
 *  Pier", "Canvas Row" and "Lowside", each told as a city, and the party stayed where it stood.) */
export function isToldQuarter(told: TownTold, townSize: string | undefined, worldPlaces: ReadonlyArray<string>) {
  if (!told.place || worldPlaces.some((place) => bare(place) === bare(told.place!))) return false;
  if (isTownSize(told.size, townSize)) return true;
  if (townSize && BIG_TOWNS.has(townSize) && CITY_GROUND.test(itself(told.place))) return true;
  return isQuarterName(itself(told.place)) && !/\b(?:road|way|trail)\b/iu.test(told.place);
}

/** What a house has of its own: "to the bar" of the inn the party is in is no other building. */
const IN_THE_HOUSE =
  /^(?:(?:front|back|tap|common|main|great|dining|big|long) ?)?(?:bar|hall|room|office|lounge|parlou?r|store ?room|shop|counter|kitchen|study|bedroom|cellar|basement|attic|landing|hallway|stairs)$/iu;
export const isInTheHouse = (name: string) => IN_THE_HOUSE.test(bare(name));
/** Whether going there takes the party out of the building it is in: to another building, a quarter or the open land,
 *  not up to somebody. (Sonnet company playtest, 2026-12-25: "go to the carter by the fire" put the party in the street.) */
const isElsewhere = (name: string) =>
  !isInTheHouse(name) &&
  (TOLD_BUILDING.test(name) ||
    QUARTER.test(name) ||
    OPEN_LAND.test(name) ||
    /\b(?:town|city|village|outskirts|station)$/iu.test(name));

const OPEN_LAND =
  /\b(?:steppes?|(?:south|north|east|west|coast|mountain|forest|caravan|pilgrim|old|open|trade) ?road|highway|roadside|trail|crossroads|wilds?|wilderness|wastes?|wasteland|forest(?: edge)?|tree ?line|woods?|lake|lakeshore|river|ford|hills?|foothills|mountains?|pass|plains?|prairie|desert|dunes|marsh(?:es)?|swamp|bog|moors?|cliffs?|valley|canyon|ravine|gorge|glacier|tundra|jungle|campsite|clearing|countryside|badlands|salt flats?|scrub|scrubland|brush|bush|outback)$/iu;
/** Whether a reply's tag leaves the party out in the land, with no town round it. (Sonnet post-apocalyptic playtest,
 *  2026-12-25: out on the steppe the screen still showed the town's streets.) */
export const isToldOutside = (told: TownTold) =>
  told.place
    ? // (a watchtower told with a village's size is no village: Sonnet D&D playtest, 2026-12-27)
      (!told.size && (OPEN_LAND.test(itself(told.place)) || LONE_RUIN.test(told.place))) ||
      OUT_THERE.test(itself(told.place))
    : // Or the player said they go there and the reply tags no place ("I walk into the forest": Sonnet Trophy Dark
      // playtest, 2026-12-27, told among the trees with the market on the screen).
      told.leaving && told.toward.some((name) => FAR_OUT.test(name) || LONE_RUIN.test(name));
/** Land that no town has inside it, unlike a river or a hill. */
const FAR_OUT = /\b(?:forest|woods|wood|moors?|marsh(?:es)?|swamp|bog|jungle|wilds|wilderness|desert|mountains)$/iu;

const followedKey = (chatId: string) => `marinara-game-town-followed:${chatId}`;
/** The last turn each game's town has followed, so one told while the map was shown is followed when the town opens.
 *  It is kept over a reload: the turn a page was loaded again on was never followed (Sonnet V20 playtest, 2026-12-27:
 *  told on a riverbank, and a jeweler's street on the screen). */
export const followedTurns = {
  get: (chatId: string) => readStoredText(followedKey(chatId)) || undefined,
  has: (chatId: string) => !!readStoredText(followedKey(chatId)),
  set: (chatId: string, turn: string) => writeStoredText(followedKey(chatId), turn),
};

/** The place an earlier turn told that no town was open to follow: the reply that went to the riverbank was fought at once,
 *  and the one after the fight had no tag (Sonnet V20 playtest, 2026-12-28: the opening street on the screen). `turns` are
 *  the replies before the latest, oldest first. */
export function placeMissed(turns: ReadonlyArray<{ key: string; reply: string }>, followed: string | undefined) {
  const from = turns.findIndex((turn) => turn.key === followed);
  if (from < 0) return undefined;
  return turns.slice(from + 1).findLast((turn) => lastGamePlace([turn.reply])?.name)?.reply;
}

/** The turn whose people the party has walked away from over the map, by game: they are not in the next town. */
export const peopleLeft = new Map<string, string>();

/** Who speaks and is nobody to walk up to. */
const NO_ONE =
  /^(?:you|narrator|narration|system|gm|game master|everyone|everybody|all|both|unknown|\?+)$|\b(?:voices?|crowd|chorus|radio|intercom|announcer|broadcast|tannoy|loudspeaker|letter|note|sign|phone|terminal|computer|recording|message)\b/iu;
/** Words that say somebody is heard and not there. */
const FAR_OFF =
  /\b(?:over|on|through|from|down) (?:the|your|her|his|their|a) (?:[\p{L}]+ )?(?:phone|line|radio|comms?|comlink|intercom|speaker|loudspeaker|screen|handset|receiver|earpiece|hologram|link)\b|\b(?:voice|line) (?:crackles|buzzes)\b|\b(?:calls|rings|phones) (?:you|back)\b/iu;
/** Who a fight's recap in the player's message says was beaten, killed or gone. One who gave up is still there to talk to. */
export function foesOut(message: string): string[] {
  const start = message.lastIndexOf("[combat_result]");
  if (start < 0) return [];
  return message
    .slice(start)
    .split("\n")
    .flatMap((line) => {
      if (/^(?:Defeated|Fled the fight):/u.test(line)) return line.slice(line.indexOf(":") + 1).split(/,\s*/u);
      if (!line.startsWith("Against:")) return [];
      return line
        .slice("Against:".length)
        .split("; ")
        .filter((foe) => /\((?:beaten|killed|overcome|got away|paid off|left\))/u.test(foe));
    })
    .map((foe) => foe.replace(/\s*\(.*$/u, "").trim())
    .filter(Boolean);
}
/** Those a reply has speak, who stand before the party when it ends: not the party itself, a crowd, or a voice on the line. */
export function peopleTold(reply: string, party: ReadonlyArray<string>, most = 4, asked = ""): string[] {
  const own = new Set(party.flatMap((name) => [bare(name), bare(name).split(/\s+/u)[0]!]));
  // Whoever the party fights is nobody to walk up to: "Talk to Lean Bandit" was offered in the market while the ambush was
  // told (Sonnet D&D playtest, 2026-12-27).
  const kindOf = (name: string) => bare(name).split(/\s+/u).at(-1)!;
  const plain = (name: string) => name.replace(/\s*\([^)]*\)/gu, "").trim();
  const foes = new Set(
    readToldFoes(reply).flatMap(({ name, count }) =>
      (count ?? 1) > 1 ? [kindOf(toldFoeOne(plain(name)))] : [bare(plain(name)), kindOf(plain(name))],
    ),
  );
  // Nor whoever that very fight left beaten: "Talk to Cultist with Hatchet" stood beside his body (Sonnet Call of Cthulhu
  // playtest, 2026-12-28). One who speaks in a later reply has come round.
  for (const name of foesOut(asked)) foes.add(bare(name));
  const found = new Map<string, string>();
  // Who spoke before the party went on to another place stayed there (Sonnet company playtest, 2026-12-25: the smith who
  // waved them off at the gate stood in the town they walked to).
  const places = [...reply.matchAll(/\[place:[^\]]*\bname\s*=\s*"([^"]*)"[^\]]*\]/giu)];
  const last = places.at(-1);
  const left = last && places.some(([, name]) => name !== last[1]);
  const lines = (left ? reply.slice(last.index) : reply).split(/\n+/u);
  lines.forEach((line, i) => {
    const said =
      /^\s*\[([^\]:]+)\]\s*\[(?:main|side|extra|whisper(?::[^\]]+)?)\]/iu.exec(line) ??
      /^\s*\[([^\]:]+)\]\s*(?:\[[^\]]+\])?\s*:/iu.exec(line);
    const name = said?.[1]?.trim();
    if (!name || own.has(bare(name)) || found.has(bare(name)) || NO_ONE.test(name)) return;
    if (foes.has(bare(name)) || foes.has(kindOf(name))) return;
    const before = lines.slice(0, i).findLast((each) => each.trim() && !/^\s*\[/u.test(each)) ?? "";
    if (FAR_OFF.test(before.slice(-240)) || FAR_OFF.test(line.replace(/["“][^"”]*["”]/gu, " "))) return;
    found.set(bare(name), name);
  });
  return [...found.values()].slice(-most);
}

const STREET =
  /\b(?:alley(?:way)?|back ?street|street|lane|square|plaza|market ?place|courtyard|rooftop|quay|wharf|promenade)\b/iu;
const ROOM =
  /\b(?:room|hall|medbay|clinic|shop|store|office|bar|tavern|inn|house|cellar|kitchen|workshop|warehouse|temple|chapel)\b/iu;
/** A fight's place, as told, is out in a town's streets: "a service alley beside the medbay", not "a room off the alley"
 *  (Sonnet space playtest, 2026-12-25: a fight in an alley was drawn in the medbay next to it). */
export function toldInTheStreet(place: string): boolean {
  const street = place.search(STREET);
  const room = place.search(ROOM);
  return street >= 0 && (room < 0 || street < room);
}

const bare = (name: string) =>
  name
    .trim()
    .toLowerCase()
    .replace(/^(?:the|an?) /u, "");

/** A room let in somebody else's house, by its words, and that house: "the eaves room at the Tallow Lantern". */
export function lodgingHouse(words: string): string | undefined {
  const house =
    /\b(?:rooms?|bunks?|beds?|berths?|capsules?|cots?|pods?|garrets?|attics?|lofts?|cubicles?|suites?|lodgings?)\b.*? (?:at|in|above|over|of) (?:the )?(\p{Lu}[^,;]*)$/u
      .exec(words.trim())?.[1]
      ?.trim();
  return house && !QUARTER.test(house) && !/['’]s$/u.test(house) ? house : undefined;
}

/** What a bed or a room is in, whatever it is called: "a bunk in the garrison barracks". */
const ROOM_IN =
  /^(?:\p{L}+ )?(?:rooms?|bunks?|beds?|berths?|capsules?|cots?|pods?|garrets?|attics?|lofts?|cubicles?|suites?|lodgings?|quarters)\b.*? (?:at|in|above|over|of) (?:the )?(.+)$/u;
/** Which of a town's named doors these words mean: "the Lantern Temple" is the "Temple in Old Ward", "the church" the
 *  "Parish church". */
export function townDoorNamed(name: string, doors: ReadonlyArray<readonly [key: string, words: string]>) {
  const asked = bare(name);
  if (!asked) return undefined;
  const words = doors.map(([key, said]) => [key, bare(said), bare(said).split(" in ")[0]!] as const);
  return (words.find(([, said]) => said === asked) ??
    words.find(([, , short]) => short === asked) ??
    words.find(([, , short]) => ` ${asked}`.endsWith(` ${short}`) || ` ${short}`.endsWith(` ${asked}`)) ??
    // "Spinner's back storeroom" is in Spinner's
    words.find(([, , short]) => /['’]s$/u.test(short) && asked.startsWith(`${short} `)) ??
    // the barracks a bunk is in (Sonnet army playtest, 2026-12-26: the party's own barracks moved from quarter to quarter)
    words.find(([, said]) => ` ${ROOM_IN.exec(said)?.[1] ?? ""}`.endsWith(` ${asked}`)))?.[0];
}

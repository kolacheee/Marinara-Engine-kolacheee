// The setting kit a player's own words ask for. A Vampire game in "Chicago, 1998" was built on the fantasy kit, with
// trail rations, crypts and days of walking, because the setup page starts on that one and the player had only written
// what they wanted (Sonnet V20 playtest, 2026-12-26).
import { worldYearTold } from "./earth-asked.js";
import { worldCityNames, worldEarthFold } from "./real-cities.js";

/** Kits told by their own words, the most particular first. */
const TOLD: ReadonlyArray<readonly [kit: string, words: RegExp]> = [
  ["joseon_korea", /\b(?:joseon|chos[oŏ]n|goryeo|koryo|hanok|yangban|hwarang|(?:feudal|historical|ancient|old|medieval) korea\w*|korean (?:kingdom|dynasty|history|period|folklore|historical)|three kingdoms of korea|dokkaebi|gumiho|kumiho)\b/iu],
  ["feudal_japan", /\b(?:samurai|shogun(?:ate|s)?|ronin|feudal japan\w*|sengoku|edo[- ](?:period|era|japan)|daimyos?|bushido|tokugawa)\b/iu],
  ["wuxia_xianxia", /\b(?:wuxia|xianxia|jianghu|murim|cultivators?|martial sects?|qi cultivation)\b/iu],
  ["derelict_space", /\b(?:derelict (?:space ?)?(?:station|ship|spaceship|freighter|hulk)s?|space horror|(?:abandoned|dead|dark) (?:space )?station|(?:survival|cosmic) horror (?:in|on|aboard) (?:a |the )?(?:space ?)?(?:station|ship)|alien (?:loose|aboard) (?:on|aboard) (?:a |the )?ship|dead space)\b/iu],
  ["victorian", /\b(?:victorian(?: era| england| london| gothic| times| setting)?|gaslight|gaslamp (?:fantasy|london|city)|steampunk|penny dreadfuls?|jack the ripper|sherlock holmes|(?:18[4-9]\d)s? london)\b/iu],
  ["norse_saga", /\b(?:vikings?|norse(?: saga| mythology| setting| gods)?|northmen|jarls?|valhalla|longships?|skalds?|viking age)\b/iu],
  ["arabian_nights", /\b(?:arabian nights|(?:thousand and one|1001) nights|djinn|genies?|sultans?|viziers?|aladdin|sinbad|ali baba|desert (?:kingdom|city|cities) of (?:domes|minarets))\b/iu],
  ["cyberpunk", /\b(?:cyberpunk|cyberware|megacorps?|megacorporations?|netrunners?|neon[- ]lit future)\b/iu],
  ["nuclear_winter", /\b(?:nuclear winter|frozen (?:wasteland|apocalypse|ruins)|eternal winter after the (?:bombs|war))\b/iu],
  [
    "drowned_world",
    /\b(?:drowned (?:world|city|cities|earth)|(?:the )?seas? (?:rose|have risen)|flooded (?:world|earth|apocalypse)|waterworld)\b/iu,
  ],
  [
    "wild_west",
    /\b(?:wild west|old west|western (?:frontier|town|setting|game)|(?:the )?frontier (?:town|days|west)|cowboys?|gunslingers?|outlaws? (?:and|&) (?:sheriffs?|lawmen)|sheriffs? (?:and|&) outlaws?|spaghetti western|deadwood|tombstone|wagon trains?|(?:18[6-9]\d)s? (?:frontier|west))\b/iu,
  ],
  [
    "gothic_horror",
    /\b(?:gothic (?:horror|fantasy)|dark gothic|grimdark gothic|gothic (?:vampire|monster) hunt\w*|cursed (?:domain|realm|land)s? of (?:dread|mist|fog)|monster hunters? in (?:a |the )?(?:cursed|haunted) (?:land|countryside|realm))\b/iu,
  ],
  [
    "small_town_horror",
    /\b(?:small[- ]town (?:horror|mystery|nightmare)|(?:haunted|cursed|fog-?bound|foggy) (?:small |little )?town|town (?:where|with) (?:people|kids|children) (?:go|keep going|went) missing)\b/iu,
  ],
  [
    "zombie_outbreak",
    /\b(?:zombie (?:apocalypse|outbreak|plague|survival|hordes?|world|uprising)s?|walking dead|the dead (?:rose|rise|walk)|undead (?:outbreak|plague|apocalypse)|infected hordes?|outbreak survivors?)\b/iu,
  ],
  [
    "post_apocalyptic",
    /\b(?:post[- ]?apocalyp\w*|after the (?:bombs|collapse|end of the world)|nuclear winter|wasteland(?:s|ers?)?|vault dwellers?)\b/iu,
  ],
  [
    "space_opera",
    /\b(?:space opera|space ?(?:ship|station|port|farer)s?|star ?ships?|galax(?:y|ies)|galactic|interstellar|star systems?|alien worlds?|science[- ]fiction|sci-?fi)\b/iu,
  ],
  ["pirate_isles", /\b(?:pirates?|buccaneers?|privateers?|golden age of piracy|age of sail|corsairs?|caribbean (?:pirates?|seas?|islands?)|tortuga|jolly roger)\b/iu],
];
/** Things only a science-fiction world has, where no fantasy word stands beside them: a drowned colony world with
 *  lasers was built as a medieval town with copper coins (Sonnet Genesys playtest, 2026-12-26). */
const FUTURE =
  /\b(?:planet(?:s|ary|side|fall)?|off-?world(?:ers?)?|terraform\w*|colony (?:worlds?|ships?|domes?)|colonists?|orbital|asteroids?|hyper ?space|warp drives?|far future|distant future|androids?|robots?|lasers?|blasters?|plasma|railguns?|hover(?:craft|cars?|bikes?)|exo-?suits?|holograms?|cryo\w*|fusion (?:reactors?|cores?|plants?)|(?:22|23|24|25|26)(?:nd|rd|th|st) century)\b/iu;
const FANTASY =
  /\b(?:fantasy|medieval|middle ages|kingdoms?|elves|elven|dwarves|dwarven|orcs?|wizards?|dragons?|sword and sorcery|knights?|feudal|realm of)\b/iu;
const SUPERNATURAL =
  /\b(?:vampires?|kindred|werewol(?:f|ves)|garou|world of darkness|urban fantasy|supernatural|paranormal|demon hunters?|monster hunters?|witches|occult|ghosts?)\b/iu;
/** Settings that are our own world with something else in it, whatever else is said of them. */
const OUR_NIGHTS = /\b(?:world of darkness|urban fantasy|modern nights?)\b/iu;
const TWENTIES =
  /\b(?:roaring twenties|jazz age|prohibition|speakeas(?:y|ies)|the twenties|art deco|interwar|between the wars)\b/iu;
const MODERN =
  /\b(?:modern[- ]day|present[- ]day|modern (?:nights?|times|city|world)|contemporary|(?:our|today)(?:'s|’s)? (?:own )?(?:world|day)|smartphones?|internet)\b/iu;

/** Rules for any world, which may name several as examples ("3 for knights, 10 for starships") and ask for none (Sonnet
 *  GURPS playtest N43, 2026-12-31: choosing them turned a fantasy game into a space opera). */
const ANY_AGE = /\bany (?:\w+ (?:and|or) )?(?:settings?|places?|genres?|eras?)\b/iu;

/** The kit some words ask for, or null where they do not say. */
function kitTold(text: string): string | null {
  if (!text.trim()) return null;
  for (const [kit, words] of TOLD)
    if (words.test(text))
      return ["post_apocalyptic", "zombie_outbreak", "nuclear_winter", "drowned_world"].includes(kit) && FANTASY.test(text) ? "high_fantasy" : kit;
  const strange = SUPERNATURAL.test(text);
  const year = worldYearTold(text);
  const modern = strange ? "modern_supernatural" : "modern_day";
  const future = FUTURE.test(text) && !FANTASY.test(text) && !MODERN.test(text);
  if (year !== undefined && year >= 1890 && (year < 2060 || !future))
    return year < 1946 ? "the_1920s" : year < 2060 ? modern : "cyberpunk";
  if (future && !strange) return "space_opera";
  if (year !== undefined) return null;
  if (TWENTIES.test(text)) return "the_1920s";
  if (OUR_NIGHTS.test(text)) return "modern_supernatural";
  if (MODERN.test(text)) return modern;
  if (FANTASY.test(text)) return "high_fantasy";
  // A city everybody knows, with nothing said of an age, is the city of today.
  const folded = ` ${worldEarthFold(text).replace(/[^a-z0-9]+/gu, " ")} `;
  return worldCityNames().some((city) => folded.includes(` ${city} `)) ? modern : null;
}

/** The starter kit the player's words ask for, else the one their ruleset is written for, else null. */
export function worldKitAsked(text: string, ruleset?: string | null): string | null {
  const theirs = ruleset && !ANY_AGE.test(ruleset) ? kitTold(ruleset) : null;
  const told = kitTold(text);
  // A year of our time, in a game whose rules are of vampires, is one with vampires in it.
  if (told === "modern_day" && theirs === "modern_supernatural") return theirs;
  return told ?? theirs;
}

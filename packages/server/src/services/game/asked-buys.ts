// What the player said they pay on a roll, put on the check the reply asks for. The Game Master told an aspect being
// invoked and left it out of the check, so nothing was paid and nothing was gained (Sonnet Fate playtest, 2026-12-29).
import {
  createSkillCheckTagRegex,
  parseSkillCheckTagBody,
  rulesetEntryNameColumn,
  rulesetEntryNamed,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "@marinara-engine/shared";

const PAYS =
  "(?:spend(?:ing)?|us(?:e|ing)|burn(?:ing)?|pay(?:ing)?|invok(?:e|ing)|call(?:ing)? (?:up)?on|push(?:ing)?)(?!\\p{L})";
/** Words before it that make a payment none: "I won't spend", "should I use". */
const HOLDS = /(?<!\p{L})(?:not|never|without|no|cannot|instead of|rather than|should)(?!\p{L})|n['’]t(?!\p{L})/iu;
/** And these where they are about the payment itself: "I keep running and spend" keeps nothing back. */
const KEEPS = /(?<!\p{L})(?:keep(?:ing)?|sav(?:e|ing))(?!\p{L})/iu;
const named = (text: string, word: string) => new RegExp(`(?<!\\p{L})${word}`, "iu").test(text);

const endsWith = (line: string, words: string) =>
  line
    .toLowerCase()
    .replace(/[\s"”.*]+$/u, "")
    .endsWith(words);

/** Whether they say they pay it: a word for paying shortly before its name, in a sentence that does not take it back. */
function pays(said: string, words: readonly string[], whole: string): boolean {
  if (!words.length) return false;
  const paying = new RegExp(`(?<!\\p{L})${PAYS}(?:\\s+\\S+){0,4}\\s+${whole}(?!\\p{L})`, "iu");
  // "Push yourself" begins with its own.
  const itself = words.length > 1 && new RegExp(`^${PAYS}$`, "iu").test(words[0]!) ? words[0]! : null;
  return said.split(/[.!?;,\n]+|(?<!\p{L})but(?!\p{L})/iu).some((clause) => {
    const at = paying.exec(clause)?.index ?? (itself ? clause.search(new RegExp(`(?<!\\p{L})${itself}`, "iu")) : -1);
    if (at < 0 || !words.every((word) => named(clause, word))) return false;
    const before = clause.slice(0, at);
    return !HOLDS.test(before) && !KEEPS.test(before.split(/(?<!\p{L})(?:and|then)(?!\p{L})/iu).at(-1)!);
  });
}

/** The purchase the player's words ask for, by its id: every longer word of its name, and that it is being paid. */
export function askedBuy({ resolution }: RulesetDefinition, said: string): string | null {
  const buy = resolution.buys?.find(({ label }) => {
    // The choice the game itself offered after a failure: "Pay 1 Stamina to roll Stealth again (Second Wind)".
    const offered = `(${label.toLowerCase()})`;
    if (said.split("\n").some((line) => /\d/u.test(line) && !HOLDS.test(line) && endsWith(line, offered))) return true;
    const words = label.match(/\p{L}{4,}/gu) ?? [];
    return pays(said, words, words[0] ?? "");
  });
  return buy?.id ?? null;
}

/** The points they say they spend for a sure success, as `spend=` has them: "I spend a point of Willpower". The ones that
 *  buy dice may be for something else (blood for speed, or to heal), so those stay the Game Master's to write. */
export function askedSpend({ resolution, sheet }: RulesetDefinition, said: string): string | null {
  if (resolution.kind !== "dice-pool") return null;
  for (const offer of resolution.spend ?? []) {
    if (!("successes" in offer) || !offer.successes) continue;
    const label = sheet.live.pools.find(({ id }) => id === offer.pool)?.label ?? offer.pool;
    const words = label.match(/\p{L}{4,}/gu) ?? [];
    if (pays(said, words, words.join("\\s+"))) return `${offer.pool}:${offer.amount}`;
  }
  return null;
}

/** The reply with it on the first check of the player's own that isn't rolled yet and names no purchase. */
export function withAskedBuy(content: string, definition: RulesetDefinition, said: string, player: string): string {
  const buy = askedBuy(definition, said);
  // (a sheet command that takes the points has paid for something else, or for this)
  const spend = askedSpend(definition, said);
  const taken =
    spend &&
    [...content.matchAll(/\[sheet:[^\]]*\bop\s*=\s*"?(?:spend|use)\b[^\]]*\]/giu)].some(([tag]) =>
      named(tag, spend.split(":")[0]!),
    );
  if (!buy && (!spend || taken)) return content;
  const own = player.trim().toLowerCase();
  let done = false;
  return content.replace(createSkillCheckTagRegex(), (tag: string, body: string | undefined) => {
    if (done) return tag;
    const who = parseSkillCheckTagBody(body ?? "", { bare: true })
      ?.who?.trim()
      .toLowerCase();
    if (who && who !== own && who !== "player" && !own.startsWith(`${who} `)) return tag;
    // Where the reply did not forget it, nothing is added to another check.
    if (/\s(?:buy|spend)\s*=/iu.test(tag)) {
      done = true;
      return tag;
    }
    if (/\s(?:total|result|rolls)\s*=/iu.test(tag)) return tag;
    done = true;
    return tag.replace(/\s*\]$/u, buy ? ` buy="${buy}"]` : ` spend="${spend}"]`);
  });
}

/** A reply in which the power is held back: kept for later, without anybody to use it on, or waiting to hear on whom. */
const HELD_BACK =
  /(?<!\p{L})(?:unspent|unused|uncast|(?:no|not|without) (?:a |any )?(?:valid |clear )?targets?|(?:nobody|no one|nothing|no foe|no enemy) (?:is |here |there |in )*(?:sight|range|reach|here|to (?:cast|use|aim|direct|target))|(?:is|are|remains?|stays?|still) (?:still )?(?:prepared|ready|held)|(?:do(?:es)?n['’]t|do(?:es)? not|have ?n['’]t|have not|has ?n['’]t|has not) (?:yet )?(?:cast|spend|spent|use|used|release|released)|(?:who|whom|what|where|which)(?: \p{L}+){0,2} (?:do|will|would|should) you (?:want|wish|like|mean|direct|aim|target|cast|use))(?!\p{L})/iu;

/**
 * The reply with the power the player says they use paid for, where it tells the use and left it off: "you draw on the
 * last of your Gnosis", and the sheet kept it (Sonnet Werewolf playtests N45 and N49, 2026-12-31). On the player's own
 * check where the power helps one, else as a sheet command. Told as something else, or refused, it is left alone.
 */
export function withAskedUse(
  content: string,
  definition: RulesetDefinition,
  build: RulesetSheetBuild,
  catalogs: RulesetCatalogEntriesById,
  said: string,
  player: string,
): string {
  const prose = content.replace(/\[[^\]]*\]/gu, " ").toLowerCase();
  for (const { list } of definition.combat?.abilities ?? []) {
    const rows = build.lists?.[list];
    const declared = definition.sheet.lists.find((one) => one.id === list);
    const column = declared && rulesetEntryNameColumn(definition, declared);
    if (!Array.isArray(rows) || !column) continue;
    for (const row of rows) {
      const name = (row as Record<string, unknown> | null)?.[column];
      if (typeof name !== "string" || !name.trim()) continue;
      const words = name.match(/\p{L}{4,}/gu) ?? [];
      if (!words.length || !pays(said, words, words[0]!)) continue;
      const found = rulesetEntryNamed(definition, build, catalogs, name);
      const mechanics = found.ok ? found.entry.mechanics : undefined;
      const pools = (mechanics?.cost ?? []).map(
        ({ pool }) => definition.sheet.live.pools.find(({ id }) => id === pool)?.label ?? pool,
      );
      if (!mechanics || !pools.length) continue;
      const lower = name.trim().toLowerCase();
      // Paid for already, by its name or out of its pool.
      const paid = [...content.matchAll(/\[(?:sheet|skill_check):[^\]]*\]/giu)].some(
        ([tag]) =>
          tag.toLowerCase().includes(lower) ||
          (/\s(?:spend|buy|use)\s*=|\bop\s*=\s*"?(?:spend|use)\b/iu.test(tag) &&
            (mechanics.cost ?? []).some(
              ({ pool }, at) => named(tag, pool) || tag.toLowerCase().includes(pools[at]!.toLowerCase()),
            )),
      );
      if (paid) return content;
      const own = player.trim().toLowerCase();
      if (mechanics.check) {
        let done = false;
        const checked = content.replace(createSkillCheckTagRegex(), (tag: string, body: string | undefined) => {
          const who = parseSkillCheckTagBody(body ?? "", { bare: true })
            ?.who?.trim()
            .toLowerCase();
          if (done || (who && who !== own && who !== "player" && !own.startsWith(`${who} `))) return tag;
          if (/\s(?:use|buy|spend|total|result|rolls)\s*=/iu.test(tag)) return tag;
          done = true;
          return tag.replace(/\s*\]$/u, ` use="${name.trim()}"]`);
        });
        // (the check it helps is the use of it, whether or not the words around it say so: playtest N52)
        if (done) return checked;
      }
      // (the tester's Sleep and Magic Missile with nobody in sight cost their slots, playtest N65)
      if (HELD_BACK.test(prose)) return content;
      if (!prose.includes(lower) && !pools.some((pool) => prose.includes(pool.toLowerCase()))) return content;
      return `${content.trimEnd()}\n[sheet: who="${player.trim()}" op="use" name="${name.trim()}"]`;
    }
  }
  return content;
}

/** The telling turns the player's own detail down. */
const TURNED_DOWN =
  /(?<!\p{L})(?:(?:you|that|this|it) (?:cannot|can['’]t|can not|could not|couldn['’]t|(?:do|does|did)(?:n['’]t| not) (?:fit|hold|work))|(?:is|are|was)(?:n['’]t| not) (?:possible|allowed|true)|(?:you|he|she|they) (?:still )?(?:keep|keeps|retain|retains) (?:\p{L}+ ){0,3}points?|points? (?:still )?(?:stays?|remains?) (?:\p{L}+ ){0,2}(?:yours|unspent|with you|in (?:your|his|her|their) (?:pocket|hands?|purse))|(?:declaration|detail|claim)(?: is| was)? (?:fails|failed|refused|declined|denied|rejected|does not|doesn['’]t))(?!\p{L})/iu;

/**
 * The reply with the point the player says they spend taken, where it is spent on no roll: a detail of the world declared
 * for a Fate point was granted, and the point stayed (Fate playtest N69, 2026-12-31). For the tracks a ruleset's purchases
 * are paid from, and once the checks are rolled: what buys a roll something is taken there.
 */
export function withAskedPoint(content: string, definition: RulesetDefinition, said: string, player: string): string {
  if (/(?<!\p{L})(?:invok|re-?roll|roll again)|\+\s*\d/iu.test(said)) return content;
  const paidFrom = new Set((definition.resolution.buys ?? []).flatMap(({ track }) => (track ? [track] : [])));
  for (const { id, label } of definition.sheet.live.tracks) {
    if (!paidFrom.has(id)) continue;
    const words =
      label
        .toLowerCase()
        .replace(/s$/u, "")
        .match(/\p{L}+/gu) ?? [];
    if (words.length < 2 || !pays(said, words, `${words.join("\\s+")}s?`)) continue;
    const told = [...content.matchAll(/\[(?:sheet|skill_check):[^\]]*\]/giu)].some(
      ([tag]) =>
        /\s(?:bought|buy)\s*=/iu.test(tag) || named(tag, id) || tag.toLowerCase().includes(label.toLowerCase()),
    );
    const prose = content.replace(/\[[^\]]*\]/gu, " ");
    if (told || !prose.trim() || HELD_BACK.test(prose) || TURNED_DOWN.test(prose)) return content;
    return `${content.trimEnd()}\n[sheet: who="${player.trim()}" op="track" track="${id}" by="-1"]`;
  }
  return content;
}

/**
 * A win's experience given to one of those who fought is given to the others as well: the Game Master wrote the player's
 * and forgot the companion's (Sonnet Pathfinder playtest, 2027-01-01). `said` is the fight's recap, which names them.
 */
export function withSharedEarnings(
  content: string,
  definition: RulesetDefinition,
  said: string,
  cards: readonly string[],
): string {
  const asked = /^Experience: this win earns .*? to each party member who fought \(([^)]+)\)/mu.exec(said);
  const field = asked && /field="([^"]+)"/u.exec(said.slice(asked.index))?.[1];
  if (!asked || !field) return content;
  const fought = asked[1]!.split(", ");
  const owner = definition.sheet.fields.find((one) => one.label === field);
  const names = [field, owner?.id].flatMap((name) => (name ? [name.toLowerCase()] : []));
  const key = (name: string) => name.trim().toLowerCase();
  const given = [...content.matchAll(/\[sheet:[^\]]*\]/giu)].flatMap(([tag]) => {
    const part = (word: string) => new RegExp(`\\s${word}="([^"]*)"`, "iu").exec(tag)?.[1] ?? "";
    return key(part("op")) === "advance" && names.includes(key(part("field"))) && Number(part("by")) > 0
      ? [{ tag, who: part("who") }]
      : [];
  });
  // (more than one of them with something: the Game Master shared it out, and who got nothing got nothing)
  if (given.length !== 1 || !fought.some((name) => key(name) === key(given[0]!.who))) return content;
  const { tag, who } = given[0]!;
  const left = fought.filter((name) => key(name) !== key(who) && cards.some((card) => key(card) === key(name)));
  if (!left.length) return content;
  return content.replace(tag, () =>
    [tag, ...left.map((name) => tag.replace(`"${who}"`, () => `"${name}"`))].join("\n"),
  );
}

/**
 * One roll that is paid for, where the reply wrote its check twice: both were rolled and both were charged, so one point
 * of Willpower cost two (Sonnet V20 playtest, 2026-12-30). The one a branch hangs on stays, or else the first.
 */
export function withPaidCheckOnce(content: string, player: string): string {
  const own = player.trim().toLowerCase();
  const checks = [...content.matchAll(createSkillCheckTagRegex())].flatMap((match) => {
    const tag = parseSkillCheckTagBody(match[1] ?? "", { bare: true });
    if (!tag) return [];
    const who = tag.who?.trim().toLowerCase() ?? "";
    // (written with quotes or without)
    const paid = /\s(spend|buy)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s"'\]]+))/iu.exec(match[0]);
    const pays = paid ? ` ${paid[1]}="${paid[2] ?? paid[3] ?? paid[4]}"` : undefined;
    const branch = /\sbranch\s*=\s*["']?([^"'\s\]]+)/iu.exec(match[0])?.[1]?.toLowerCase() ?? "";
    const key = [tag.skill, tag.withAbility, tag.dc, tag.difficulty, who === "player" || who === own ? "" : who]
      .map((part) => String(part ?? "").toLowerCase())
      .join("|");
    return [{ key, pays, at: match.index, tag: match[0], branch }];
  });
  // Two branches are two rolls; a check without one is the first branch's, written again.
  for (const check of checks)
    check.branch ||= checks.find(({ key, branch }) => key === check.key && branch)?.branch ?? "";
  const edits = checks.flatMap((one, index) => {
    const same = checks.filter(({ key, branch }) => key === one.key && branch === one.branch);
    const pays = same.find((other) => other.pays)?.pays;
    if (same.length < 2 || !pays) return [];
    const kept = same.find(({ tag }) => /\sbranch\s*=/iu.test(tag)) ?? same[0]!;
    if (kept !== checks[index]) return [{ ...one, text: "" }];
    return one.pays ? [] : [{ ...one, text: one.tag.replace(/\s*\]$/u, `${pays}]`) }];
  });
  return edits.reduceRight(
    (text, { at, tag, text: put }) => text.slice(0, at) + put + text.slice(at + tag.length),
    content,
  );
}

// ──────────────────────────────────────────────
// What a foe of the story is armed with. A bestiary's creature brings its own weapons, so a man told of with a tire
// iron swung the creature's baseball bat, and one with a road flare had a shotgun (Sonnet V20 playtest, 2026-12-27).
// The creature's nearest weapon takes the name of the told one and keeps its numbers.
// ──────────────────────────────────────────────
import type { RulesetCatalogEntriesById, RulesetDefinition } from "../../schemas/ruleset.schema.js";

import type { RulesetCombatAction, RulesetCombatant } from "./types.js";

type Arm = "fire" | "longGun" | "gun" | "bow" | "blade" | "axe" | "pole" | "blunt";

/** The words for a weapon, by what it is. The first kind that fits is meant: a torch is no club. */
const ARMS: ReadonlyArray<readonly [Arm, RegExp]> = [
  ["fire", /^(?:torch|flare|firebrand|molotov)(?:e?s)?$/u],
  ["longGun", /^(?:shotgun|rifle|carbine|musket|blunderbuss|smg)s?$/u],
  [
    "gun",
    /^(?:pistol|revolver|handgun|sidearm|derringer|gun|nailgun|machinegun|minigun|autocannon|cannon|turret|blaster|laser)s?$/u,
  ],
  ["bow", /^(?:bow|longbow|shortbow|crossbow|sling)s?$/u],
  [
    "blade",
    /^(?:kni(?:fe|ves)|(?:dagger|sword|shortsword|longsword|greatsword|machete|blade|razor|cleaver|sabre|saber|katana|scimitar|rapier|shiv|stiletto|bayonet|falchion|cutlass|sickle)(?:e?s)?)$/u,
  ],
  ["axe", /^(?:picks?|pickaxes?|axes?|hatchets?|handaxes?|greataxes?|battleaxes?)$/u],
  [
    "pole",
    /^(?:spear|longspear|shortspear|trident|stake|halberd|pike|pitchfork|glaive|javelin|harpoon|polearm|lance|scythe)s?$/u,
  ],
  [
    "blunt",
    /^(?:bat|club|iron|crowbar|pipe|wrench|hammer|warhammer|mace|staff|stick|chain|cudgel|baton|nightstick|truncheon|flail|greatclub|maul|morningstar|quarterstaff|poker|cane|mallet|sledge|sledgehammer|shovel|spade|bottle)s?$/u,
  ],
];
const MELEE: readonly Arm[] = ["blunt", "blade", "axe", "pole"];

/** The weapon a few words end in or name, and those words up to it: "a rusty tire iron" is "Rusty tire iron". */
function armIn(words: string): { arm: Arm; name: string; word: string } | undefined {
  const parts = words
    .trim()
    .split(/\s+/u)
    .map((one) => one.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ""));
  for (let at = 0; at < parts.length; at++) {
    const word = parts[at]!.toLowerCase();
    const arm = ARMS.find(([, said]) => said.test(word))?.[0];
    if (!arm) continue;
    // "Pick a pocket" is no weapon, nor is a lock pick.
    if (/^picks?$/u.test(word) && (at < parts.length - 1 || /^lock$/iu.test(parts[at - 1] ?? ""))) continue;
    // "Iron" alone is a metal, as in an iron ring.
    if (word === "iron" && !/^(?:tire|tyre|branding|fire|soldering)$/iu.test(parts[at - 1] ?? "")) continue;
    const said = parts
      .slice(Math.max(0, at - 2), at + 1)
      .filter((one) => !/^(?:an?|the|his|her|their|its|two|three|both|and|or|with|of|in|big|old)$/iu.test(one))
      .join(" ");
    return { arm, word, name: said.charAt(0).toUpperCase() + said.slice(1) };
  }
  return undefined;
}

/** The weapon a few words name, and whether it shoots: "his old service revolver". Undefined where they name none. */
export function rulesetArmNamed(words: string): { name: string; shoots: boolean } | undefined {
  const told = armIn(words);
  return told && { name: told.name, shoots: ["gun", "longGun", "bow"].includes(told.arm) };
}

/**
 * Which of these weapons a foe that fought with `blows` could have carried: those of the same word (a revolver for a
 * revolver), otherwise those of the same kind. None for one that fought with claws.
 */
export function rulesetArmsLike<T extends { name: string }>(blows: readonly string[], weapons: readonly T[]): T[] {
  const carried = blows.flatMap((one) => armIn(one) ?? []);
  const named = weapons.flatMap((weapon) => {
    const arm = armIn(weapon.name);
    return arm ? [{ weapon, arm }] : [];
  });
  const same = named.filter(({ arm }) => carried.some((one) => one.word === arm.word));
  const alike = same.length ? same : named.filter(({ arm }) => carried.some((one) => one.arm === arm.arm));
  return alike.map((one) => one.weapon);
}

/** What the story says a foe carries: by its name first ("ghoul with a tyre iron"), then by the blows written for it. */
export function rulesetToldArm(
  name: string,
  blows: readonly string[] = [],
): { arm: Arm; name: string; word: string; named: boolean; shoots?: boolean } | undefined {
  const said =
    /\s(?:with|carrying|holding|swinging|wielding)\s+(.+)$/iu.exec(name)?.[1] ?? /\(([^()]+)\)\s*$/u.exec(name)?.[1];
  const own = said ? armIn(said) : undefined;
  if (own) return { ...own, named: true };
  // A torchman or a knife-woman: the kind is told, and what exactly it is stays the creature's own where it has one.
  const trade = /(?:^|\s)(torch|axe|knife|spear|sword|bow|gun|club|rifle)s?-?(?:man|men|woman|women|bearer|bearers)\b/iu
    .exec(name)?.[1]
    ?.toLowerCase();
  // "Pistol guard", "stun baton guard": the weapon stands before the one who carries it.
  const carrier = /^(.+?)[\s-]+(?:guard|soldier|trooper|thug|goon|bandit|raider|cultist|officer|enforcer)s?\b/iu.exec(
    name,
  )?.[1];
  const kind = (trade && armIn(trade)) || (carrier && armIn(carrier));
  if (kind) return { ...kind, named: true };
  for (const blow of blows) {
    const arm = armIn(blow);
    if (arm)
      return { ...arm, named: false, shoots: blows.some((one) => /^(?:gun|longGun|bow)$/.test(shotIn(one) ?? "")) };
  }
  return undefined;
}

/** A gun used as a club, or a blade on the end of one. */
const HELD = /\b(?:whip|butt|bash|stock|smash|jab|bayonet)\b/iu;
/** Words for a shot or a throw, where the weapon itself goes unnamed. */
const SHOT = /\b(?:shoots?|shots?|gunfire|gunshot|volley|snipes?|suppressive|arrows?|bolts?)\b/iu;
const THROW = /\b(?:throws?|thrown|hurls?|hurled|flings?|spits?|tosse[sd]|toss|darts?|shuriken)\b/iu;

type Shot = "fire" | "longGun" | "gun" | "bow" | "thrown";

/** What kind of shot an action's name says it is, if it is one. */
function shotIn(name: string): Shot | undefined {
  if (HELD.test(name)) return undefined;
  if (THROW.test(name)) return "thrown";
  const arm = armIn(name)?.arm;
  if (arm === "longGun" || arm === "gun" || arm === "bow") return arm;
  return SHOT.test(name) && !arm ? "gun" : undefined;
}

/** How far each kind of shot goes, in cells, where the ruleset has none of its own to lend. */
const CELLS: Record<Exclude<Shot, "fire">, { normal: number; long: number }> = {
  longGun: { normal: 20, long: 40 },
  gun: { normal: 10, long: 20 },
  bow: { normal: 12, long: 30 },
  thrown: { normal: 4, long: 8 },
};

/**
 * Gives a made-up foe's guns and bows their range. Its writer names a blow "Nail gun burst" and says nothing of how far
 * it goes, and it walked up to everybody before it fired (Sonnet Genesys playtest, 2026-12-27). The range is that of the
 * nearest weapon in the ruleset's own bestiary.
 */
export function rulesetRangeAsNamed(
  definition: RulesetDefinition,
  bestiary: RulesetCatalogEntriesById,
  foe: RulesetCombatant,
): void {
  const perCell = definition.combat?.distance?.perCell;
  if (!perCell) return;
  for (const action of foe.actions) {
    if (action.range || action.area || action.reaction || action.save || !action.damage) continue;
    const shot = shotIn(action.label);
    if (!shot || shot === "fire") continue;
    const lent = Object.values(bestiary)
      .flat()
      .flatMap((entry) => entry.creature?.actions ?? [])
      .find((one) => one.range && shotIn(one.name) === shot)?.range;
    const cells = (distance: number) => Math.max(1, Math.floor(distance / perCell));
    const normal = typeof lent === "number" ? lent : lent?.normal;
    const long = typeof lent === "object" ? lent.long : undefined;
    action.range =
      normal === undefined
        ? { ...CELLS[shot] }
        : { normal: cells(normal), ...(long !== undefined ? { long: cells(long) } : {}) };
    delete action.reach;
  }
}

const blowArm = (action: RulesetCombatAction) =>
  action.damage && !action.reaction ? armIn(action.label)?.arm : undefined;

/**
 * The told weapon as a new action, for a creature that has no weapon like it: guards with stun batons and a pistol were
 * all fought as a monster with "Bone spurs" (Sonnet Werewolf playtest, 2026-12-27). It hits and hurts as the creature's
 * own best attack does and takes its place, and something blunt still hurts the way its fist does.
 */
function armOfItsOwn(
  definition: RulesetDefinition,
  foe: RulesetCombatant,
  told: { arm: Arm; name: string; named: boolean },
): RulesetCombatAction | undefined {
  const average = (action: RulesetCombatAction) =>
    action.damage ? (action.damage.count * (action.damage.sides + 1)) / 2 + action.damage.flat : 0;
  const plain = foe.actions
    .filter(
      (action) =>
        action.kind === "attack" && action.damage && !action.range && !action.area && !action.uses && !action.use,
    )
    .sort((a, b) => average(b) - average(a));
  const fist = told.arm === "blunt" ? plain.find((action) => action.bare) : undefined;
  const like = plain.find((action) => !action.bare) ?? plain[0];
  if (!like) return undefined;
  const { bare: _bare, ...rest } = structuredClone(like);
  if (rest.damage && fist?.damage && fist !== like) rest.damage.type = fist.damage.type;
  const action: RulesetCombatAction = { ...rest, id: "told-arm", label: told.name };
  if (["gun", "longGun", "bow"].includes(told.arm) && definition.combat?.distance?.perCell) {
    action.range = { ...CELLS[told.arm as "gun" | "longGun" | "bow"] };
    delete action.reach;
  }
  // Where the story says what the foe swings, the monster's own blow (a man's "Bone spurs") makes way for it. One told with a gun
  // keeps it for close quarters.
  const partOfAnother = foe.actions.some(
    (one) => one !== like && JSON.stringify(one).includes(JSON.stringify(like.id)),
  );
  if (MELEE.includes(told.arm) && !like.bare && !partOfAnother) foe.actions = foe.actions.filter((one) => one !== like);
  foe.actions.push(action);
  return action;
}

/**
 * Leaves a foe the story calls unarmed without its creature's weapons: an unarmed thug came with the knife of its bestiary
 * entry (Sonnet V20 playtest, 2026-12-31). One that could then strike nobody keeps them.
 */
export function rulesetDisarmAsTold(foe: RulesetCombatant): void {
  const left = foe.actions.filter((action) => action.bare || !blowArm(action));
  if (left.some((action) => action.kind === "attack" && action.damage && !action.reaction)) foe.actions = left;
}

/** What is thrown once and gone: nobody has one the story never spoke of. */
const SPARE = /\b(?:grenades?|flashbangs?|dynamite|bombs?|explosives?|molotovs?|satchel charges?)\b/iu;

const SHORT_BLADE = /\b(?:knife|knives|dagger|dirk|stiletto|shiv|switchblade|kukri)\b/iu;

/**
 * Puts the told weapon in a foe's hands: its nearest weapon takes the name, and where the foe's own name says what it
 * carries, its other weapons are left behind. A foe with nothing alike gets the weapon beside what it has.
 */
export function rulesetArmAsTold(
  definition: RulesetDefinition,
  foe: RulesetCombatant,
  told: NonNullable<ReturnType<typeof rulesetToldArm>>,
  /** Everything the story gave it, in its own words. */
  words = "",
): void {
  const armed = foe.actions.filter((action) => blowArm(action));
  const like = (kinds: readonly Arm[]) => armed.find((action) => kinds.includes(blowArm(action)!));
  const same = armed.find((action) => action.label.toLowerCase().includes(told.word.replace(/s$/u, "")));
  const near =
    same ??
    like([told.arm]) ??
    (told.arm === "fire" || MELEE.includes(told.arm)
      ? like(MELEE)
      : told.arm === "bow"
        ? undefined
        : like(["gun", "longGun"])) ??
    armOfItsOwn(definition, foe, told);
  if (!near) return;
  near.told = true;
  // (a guard told with a club opened with the gas grenade of his bestiary entry: live Werewolf playtest, 2027-01-01)
  if (!SPARE.test(`${told.name} ${words}`))
    foe.actions = foe.actions.filter(
      (action) => action === near || !(action.uses || action.use) || !SPARE.test(action.label),
    );
  // "A knife" may be the creature's own better-named one, but a machete is a machete.
  const trade =
    told.name.toLowerCase() === told.word &&
    /^(?:knife|gun|pistol|rifle|club|blade|sword|axe|bow|spear|staff)$/u.test(told.word) &&
    blowArm(near) === told.arm &&
    // (a cutpurse told with a knife swung the scimitar of its bestiary entry: live playtest, 2027-01-01)
    (!/^(?:knife|sword)$/u.test(told.word) || (told.word === "knife") === SHORT_BLADE.test(near.label));
  if (!same && !trade) near.label = told.name;
  if (told.arm === "fire" && blowArm(near) === "fire" && !same && near.damage) {
    const fire = definition.combat?.damageTypes?.find((type) => type.toLowerCase() === "fire");
    // A burning thing hurts by its fire, not its weight: half the dice of the club it stands in for.
    if (fire)
      near.damage = {
        ...near.damage,
        type: fire,
        count: Math.ceil(near.damage.count / 2),
        flat: Math.ceil(near.damage.flat / 2),
      };
  }
  // Told with a blow of its own and no gun, it has none: four hunters with a stake, a bat and a flare all fired the
  // shotguns of their bestiary entry (Sonnet V20 playtest, 2026-12-27).
  if (!told.named) {
    if (told.shoots || !MELEE.includes(blowArm(near)!)) return;
    // A bow stays with whoever fights with the creature's own blade.
    const left = same ? ["gun", "longGun"] : ["gun", "longGun", "bow"];
    foe.actions = foe.actions.filter((action) => !left.includes(blowArm(action) ?? ""));
    return;
  }
  // (never by its damage: a pistol whose id is "silver" stayed for its own silver)
  const others = JSON.stringify(foe.actions.map(({ id: _id, label: _label, damage: _damage, ...rest }) => rest));
  foe.actions = foe.actions.filter(
    (action) => action === near || !blowArm(action) || others.includes(JSON.stringify(action.id)),
  );
}

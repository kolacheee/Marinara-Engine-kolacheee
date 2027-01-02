// What somebody who joins a game on a ruleset brings along: the weapons and armor the story says they have, out of the
// ruleset's own items, into their bag and into their hands. (Sonnet Old-School playtest, 2027-01-01: a hired "spearman
// and shield bearer" fought with bare hands.)
import {
  applyGameInventoryOps,
  gameInventoryBagKey,
  rulesetStartingGearEquips,
  type GameInventoryEngineOp,
  type RulesetDefinition,
  type RulesetItemBook,
  type RulesetItemBookEntry,
  type RulesetStartingGearAdd,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { commitGameInventoryChange } from "./game-inventory.service.js";
import { withWeaponInHand } from "./game-starting-gear.service.js";

/** Names told to choose from, things taken of them, and shots for a weapon that needs them. */
const NAMES_MAX = 120;
const GEAR_MAX = 5;
const SHOTS = 20;

/** The plain weapons and armor of the book: nothing rare, nothing the Game Master made up. */
export function newcomerGearChoices(definition: RulesetDefinition, book: RulesetItemBook): RulesetItemBookEntry[] {
  const plain = definition.items?.rarities?.[0]?.id;
  return book.entries
    .filter(({ entry, slots }) => {
      const item = entry.item;
      return (
        !!item &&
        (!!item.attack || Object.values(slots ?? {}).some((count) => count > 0)) &&
        (item.rarity === undefined || item.rarity === plain)
      );
    })
    .slice(0, NAMES_MAX);
}

/** The named things in the newcomer's bag, worn and in hand. One kind of thing they were handed already is not given
 *  again. Returns what went in. */
export async function giveNewcomerGear(
  db: DB,
  chatId: string,
  holder: string,
  named: unknown,
  definition: RulesetDefinition,
  book: RulesetItemBook,
): Promise<string[]> {
  const choices = newcomerGearChoices(definition, book);
  const key = (name: unknown) =>
    String(name ?? "")
      .trim()
      .toLowerCase();
  const wanted = (Array.isArray(named) ? named : []).slice(0, GEAR_MAX).flatMap((name) => {
    const found = choices.find((one) => key(one.name) === key(name));
    return found ? [found] : [];
  });
  const picked = [...new Set(wanted)];
  if (!picked.length) return [];
  const shots = picked.flatMap(({ entry }) => {
    const tag = entry.item?.attack?.ammo?.tag;
    const found = tag
      ? book.entries.find(
          (one) =>
            !one.entry.item?.attack &&
            one.entry.item?.tags?.includes(tag) &&
            (one.entry.item.rarity === undefined || one.entry.item.rarity === definition.items?.rarities?.[0]?.id),
        )
      : undefined;
    return found ? [found] : [];
  });
  const committed = await commitGameInventoryChange<string[]>(db, chatId, (stacks) => {
    const bag = gameInventoryBagKey(holder);
    const held = new Set(
      stacks.flatMap((stack) =>
        gameInventoryBagKey(stack.holder) === bag && stack.item
          ? (book.itemOf(stack.item)?.entry.item?.category ?? [])
          : [],
      ),
    );
    const news = picked.filter(({ entry }) => !held.has(entry.item!.category));
    const adds: RulesetStartingGearAdd[] = [
      ...news.map((one) => ({
        item: one.item,
        name: one.name,
        count: 1,
        ...(one.entry.item!.attack ? {} : { equip: true as const }),
      })),
      ...(news.some(({ entry }) => entry.item!.attack?.ammo)
        ? [...new Set(shots)].map((one) => ({ item: one.item, name: one.name, count: SHOTS }))
        : []),
    ];
    const ops: GameInventoryEngineOp[] = adds.map(({ item, name, count }) => ({
      op: "add",
      name,
      item,
      count,
      holder,
    }));
    const added = applyGameInventoryOps(stacks, ops, undefined, book);
    const ids = added.results.map((result) => (result?.ok ? result.id : undefined));
    const worn = applyGameInventoryOps(added.stacks, rulesetStartingGearEquips(adds, ids), undefined, book);
    return {
      stacks: withWeaponInHand(
        worn.stacks,
        // (one they were handed already comes into their hand as well)
        [
          ...stacks.filter((stack) => gameInventoryBagKey(stack.holder) === bag),
          ...adds.map((add, index) => ({ item: add.item, id: ids[index] })),
        ],
        holder,
        book,
      ),
      journal: added.journal,
      value: adds.flatMap((add, index) => (ids[index] ? [add.name] : [])),
    };
  });
  return committed?.value ?? [];
}

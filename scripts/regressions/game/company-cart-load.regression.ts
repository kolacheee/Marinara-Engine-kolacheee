// A cart takes the store's goods, not what the people staying behind work with or eat (playtest, 2026-12-22: a cart
// sent with the stash's goods took the farmer's hoe, and the farm stopped).
import assert from "node:assert/strict";
import { companyCartLoad, type GameCompany } from "../../../packages/shared/src/index.js";

const stash = {
  items: [
    { id: "hoe", name: "Hoe", quantity: 1 },
    { id: "pick", name: "Pickaxe", quantity: 1 },
    { id: "barley", name: "Barley", quantity: 400 },
    { id: "bread", name: "Trail rations", quantity: 20 },
    { id: "planks", name: "Timber planks", quantity: 9 },
    { id: "ward", name: "Pilgrim's ward", quantity: 3 },
  ],
  money: 0,
  orders: [{ kind: "keep" as const, item: "Pilgrim's ward", count: 3 }],
};
const company = {
  buildings: [],
  stashes: { town: stash },
  members: {
    farmer: { since: 0, wagePerDay: 0, morale: 50, job: { kind: "farm" } },
    seller: { since: 0, wagePerDay: 0, morale: 50, job: { kind: "sell" } },
  },
  supplies: [],
  currency: [],
} as unknown as GameCompany;
const farmer = { id: "farmer", name: "Ada", card: null, post: { kind: "place" as const, placeId: "town" } };
const load = (staying: (typeof farmer)[]) =>
  companyCartLoad({ company, placeId: "town", staying, food: ["Trail rations"], capacity: 12 });

const kept = load([farmer]);
const names = (stacks: { name: string; quantity: number }[]) => stacks.map((s) => `${s.name} ${s.quantity}`).sort();
assert.deepEqual(names(kept.cargo), ["Barley 400", "Timber planks 9", "Trail rations 6"]);
assert.deepEqual(names(kept.left), ["Hoe 1", "Pickaxe 1", "Pilgrim's ward 3", "Trail rations 14"]);
// Nobody staying: everything but what an order keeps goes, and the stash's stacks are left whole.
const all = load([]);
assert.deepEqual(names(all.left), ["Pilgrim's ward 3"]);
assert.equal(all.cargo.length, 5);
assert.deepEqual(stash.items.length, 6, "the stash itself is untouched");
// No more than the cart holds.
assert.equal(companyCartLoad({ company, placeId: "town", staying: [], food: [], capacity: 2 }).cargo.length, 2);
console.info("company cart load: ok");

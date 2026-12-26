// The player's company colours, and the colours given to one member's gear by hand, which always win.
import assert from "node:assert/strict";
import {
  companyContext,
  gameCompanyColors,
  gameMemberGear,
  gameMemberGearWith,
  worldColorWord,
} from "../../../packages/shared/src/index.js";
import { companyActionSchema } from "../../../packages/server/src/services/game/game-company.service.js";
import { inCompanyGear, withGear } from "../../../packages/client/src/lib/party-gear.js";
import { splitGear } from "../../../packages/client/src/lib/hd2d/folk3d/colours.js";
import { companion } from "../../../packages/client/src/lib/hd2d/folk3d/companion.js";
import { TAILOR } from "../../../packages/client/src/lib/hd2d/folk3d/folk.js";

const colors = { main: "#34599a", second: "#d2a640" };
assert.equal(gameCompanyColors({}), undefined);
assert.equal(gameCompanyColors({ gameCompanyColors: { main: "blue", second: "#d2a640" } }), undefined);
assert.deepEqual(gameCompanyColors({ gameCompanyColors: { ...colors, main: "#34599A" } }), colors);

let meta: Record<string, unknown> = { gameCompanyColors: colors };
meta = { ...meta, gameMemberGear: gameMemberGearWith(meta, " Mira ", { colors: { top: "#ff0000", hat: "#ffffff" } }) };
assert.deepEqual(gameMemberGear(meta, "mira"), { colors: { top: "#ff0000" } });
assert.equal(gameMemberGear(meta, "constructor"), undefined);
meta = { ...meta, gameMemberGear: gameMemberGearWith(meta, "Bram", { colors: {}, plain: true }) };
assert.deepEqual(Object.keys(meta.gameMemberGear as object), ["mira", "bram"]);
assert.deepEqual(Object.keys(gameMemberGearWith(meta, "Mira", { colors: {} })), ["bram"], "nothing left is taken off");

const { SLOT } = TAILOR;
const drawn = (name: string, look = {}) => companion("high_fantasy", name, inCompanyGear(look, meta, name));
const plain = (name: string, look = {}) => companion("high_fantasy", name, look);
for (const name of ["Ansel", "Tove", "Ilse"]) {
  const worn = drawn(name, { topColor: "#123456" });
  assert.ok(worn.col.includes(colors.main), `${name} wears the company's main colour, whatever the card says`);
  assert.deepEqual(worn.parts, plain(name, { topColor: "#123456" }).parts, "the clothes stay the same");
}
assert.equal(drawn("Mira").col[SLOT.top], "#ff0000", "a colour picked for one member wins over the company's");
assert.deepEqual(drawn("Bram").col, plain("Bram").col, "somebody in their own clothes keeps them");

// a card's own figure carries the same on its address
const sheet = withGear("data:image/png;base64,AAAA", inCompanyGear({}, meta, "Mira"));
const [png, dye] = splitGear(sheet);
assert.equal(png, "data:image/png;base64,AAAA");
assert.deepEqual(dye, { colours: { ...colors, full: true }, gear: { top: "#ff0000" } });
assert.equal(withGear("a.png", inCompanyGear({}, {}, "Mira")), "a.png");

assert.equal(companyActionSchema.safeParse({ action: "colors", colors }).success, true);
assert.equal(companyActionSchema.safeParse({ action: "colors", colors: null }).success, true);
assert.equal(companyActionSchema.safeParse({ action: "colors", colors: { ...colors, main: "red" } }).success, false);
const gear = { action: "gear", member: "Mira", gear: { colors: { top: "#ff0000" } } };
assert.equal(companyActionSchema.safeParse(gear).success, true);
assert.equal(companyActionSchema.safeParse({ ...gear, gear: { colors: { hat: "#ff0000" } } }).success, false);
assert.match(worldColorWord("#34599a"), /blue/);
// The Game Master is told whose clothes the player chose by hand.
const said = companyContext({ ...meta, gameCharacterCards: [{ name: "Mira" }, { name: "Bram" }] }, () => undefined);
assert.ok(
  said.some((line) => /^Mira wears a \w*\s?red top: the player chose it\.$/u.test(line)),
  said.join("\n"),
);
assert.ok(said.some((line) => /^Bram wears their own clothes/u.test(line)));
console.info("company gear colors: ok");

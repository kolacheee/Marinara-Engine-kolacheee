import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  inspectPartySpritePng,
  parsePartySprite,
  partySpriteDimensions,
  PARTY_SPRITE_MAX_BYTES,
  validatePartySpritePixels,
} from "../../packages/shared/src/utils/party-sprite.js";
import { characterDataSchema } from "../../packages/shared/src/schemas/character.schema.js";
import {
  cardFromPersona,
  independentCardFields,
  personaFromCard,
} from "../../packages/shared/src/utils/authored-card.js";
import { personaCreateInputSchema } from "../../packages/shared/src/schemas/persona.schema.js";
import { findPartySpriteMember, partySpriteMemberSheets } from "../../packages/client/src/lib/party-sprite-member.js";

const bytes = readFileSync(new URL("../../packages/client/public/party-sprites/commoner.png", import.meta.url));
const sprite = { version: 1 as const, png: `data:image/png;base64,${bytes.toString("base64")}` };
assert.deepEqual(inspectPartySpritePng(bytes), { width: 144, height: 384 });
assert.deepEqual(parsePartySprite(sprite), sprite);
for (const bad of [
  undefined,
  null,
  {},
  [],
  { ...sprite, version: 2 },
  { version: 1, png: "https://example.com/a.png" },
  { version: 1, png: "data:image/svg+xml;base64,AA==" },
  { version: 1, png: "data:image/png;base64,broken" },
])
  assert.equal(parsePartySprite(bad), null);
assert.equal(inspectPartySpritePng(new Uint8Array(PARTY_SPRITE_MAX_BYTES + 1)), "size");
assert.equal(inspectPartySpritePng(bytes.subarray(0, 25)), "png");
const huge = Buffer.from(bytes);
huge.writeUInt32BE(100_000, 16);
assert.equal(inspectPartySpritePng(huge), "dimensions");
for (let scale = 1; scale <= 4; scale++) assert.ok(partySpriteDimensions(144 * scale, 384 * scale));
for (const [w, h] of [
  [48, 96],
  [144, 383],
  [288, 384],
  [720, 1920],
  [0, 0],
])
  assert.equal(partySpriteDimensions(w!, h!), false);
const pixels = new Uint8ClampedArray(144 * 384 * 4);
assert.equal(validatePartySpritePixels(144, 384, pixels), "frames");
for (let row = 0; row < 4; row++)
  for (let col = 0; col < 3; col++) pixels[((row * 96 + 48) * 144 + col * 48 + 24) * 4 + 3] = 255;
assert.equal(validatePartySpritePixels(144, 384, pixels), null);
pixels.fill(255);
assert.equal(validatePartySpritePixels(144, 384, pixels), "transparency");
assert.equal(validatePartySpritePixels(144, 384, pixels.subarray(1)), "png");
// Character schema and persona projections are the actual stored-card boundaries, not a bespoke exporter.
const card = characterDataSchema.parse({
  name: "Sprite bearer",
  extensions: { partySprite: sprite, foreign: { untouched: true } },
});
const roundTrip = characterDataSchema.parse(JSON.parse(JSON.stringify(card)));
assert.deepEqual(roundTrip.extensions.partySprite, sprite);
assert.deepEqual(roundTrip.extensions.foreign, { untouched: true });
const persona = personaFromCard(card);
assert.deepEqual(persona.personaStats?.partySprite, sprite);
const personaJson = personaCreateInputSchema.parse(JSON.parse(JSON.stringify(persona)));
assert.deepEqual(personaJson.personaStats?.partySprite, sprite);
assert.deepEqual(cardFromPersona(persona).extensions.partySprite, sprite);
assert.deepEqual(independentCardFields(persona).personaStats?.partySprite, sprite);
const cleared = cardFromPersona({ ...persona, personaStats: { ...persona.personaStats!, partySprite: null } }, card);
assert.equal(cleared.extensions.partySprite, null);
for (const value of [undefined, { version: 99, foreign: true }]) {
  const old = characterDataSchema.parse({ name: "Foreign", extensions: { partySprite: value } });
  assert.equal(parsePartySprite(old.extensions.partySprite), null);
}
const members = [
  { id: "a", name: "Ada" },
  { id: "b", name: "Ada" },
  { id: "c", name: "Bryn" },
];
assert.equal(findPartySpriteMember(members, "b", "Ada"), members[1]);
assert.equal(findPartySpriteMember(members, "fight-1", " ada "), null);
assert.equal(findPartySpriteMember(members, "fight-2", " BRYN "), members[2]);
assert.equal(findPartySpriteMember(members, "fight-3", "Unknown"), null);
// The exact same resolution feeds boards and ordered map figures. Missing/invalid sheets keep
// their slots, including the leader: the Overworld must not borrow the first equipped follower.
const validated = new Map([
  ["b", sprite.png],
  ["c", "second-validated-sheet"],
]);
const sheetFor = (id: string, name: string) => {
  const member = findPartySpriteMember(members, id, name);
  return member ? (validated.get(member.id) ?? null) : null;
};
assert.deepEqual(partySpriteMemberSheets(members, sheetFor), [null, sprite.png, "second-validated-sheet"]);
assert.equal(partySpriteMemberSheets(members, sheetFor)[0], null);
assert.deepEqual(partySpriteMemberSheets([members[2]!, members[0]!, members[1]!], sheetFor), [
  "second-validated-sheet",
  null,
  sprite.png,
]);
assert.deepEqual(partySpriteMemberSheets([members[1]!], sheetFor), [sprite.png]);
assert.deepEqual(partySpriteMemberSheets([], sheetFor), []);
assert.deepEqual(
  partySpriteMemberSheets(members, () => null),
  [null, null, null],
);
assert.deepEqual(
  partySpriteMemberSheets(
    [
      { id: "combat-ada", name: "Ada" },
      { id: "combat-bryn", name: " BRYN " },
    ],
    sheetFor,
  ),
  [null, "second-validated-sheet"],
);
// Clearing, removal, or validation failure cannot leave the previous member's art in a slot.
validated.delete("b");
assert.deepEqual(partySpriteMemberSheets(members, sheetFor), [null, null, "second-validated-sheet"]);
assert.deepEqual(partySpriteMemberSheets([members[0]!], sheetFor), [null]);
process.stdout.write("Party sprite validation, projection, identity and ordered scene-list regressions passed.\n");

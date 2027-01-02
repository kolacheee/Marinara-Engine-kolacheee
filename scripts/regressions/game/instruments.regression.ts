import assert from "node:assert/strict";
import {
  WORLD_INSTRUMENT_RECIPE,
  worldInstrumentItem,
  worldInstrumentNamed,
  worldInstrumentRecipes,
  worldInstruments,
  worldInstrumentShopGoods,
} from "../../../packages/shared/src/features/world/instruments.js";
import { WORLD_STARTER_KITS } from "../../../packages/shared/src/features/world/starter-kits.js";
import { worldGatherYields, worldRecipes } from "../../../packages/shared/src/features/world/gather.js";
import { worldGoodsWorth } from "../../../packages/shared/src/features/world/market.js";
import { worldKitMeal } from "../../../packages/shared/src/features/world/tools.js";
import { worldWareTrade } from "../../../packages/shared/src/features/world/shop-wares.js";
import type { GameWorld } from "../../../packages/shared/src/features/world/game-world.js";

for (const kit of WORLD_STARTER_KITS) {
  const game = { kit } as unknown as GameWorld;
  const keys = worldInstruments(kit);
  assert(keys.length >= 8, `${kit.id}: ${keys.length} instruments`);
  const recipes = worldRecipes(game);
  // everything an instrument is made of is found on the setting's land or made from it
  const had = new Set([
    ...worldGatherYields(game).flatMap((each) => [each.item, each.rare]),
    ...recipes.map((recipe) => recipe.output.item),
  ]);
  const mine = recipes.filter((recipe) => recipe.id.startsWith(WORLD_INSTRUMENT_RECIPE));
  assert.equal(mine.length, worldInstrumentRecipes(kit).length);
  assert.equal(new Set(recipes.map((recipe) => recipe.id)).size, recipes.length, `${kit.id}: two recipes of one id`);
  assert(mine.some((recipe) => !recipe.source) && mine.some((recipe) => recipe.source === "town"), kit.id);
  for (const recipe of mine)
    for (const input of recipe.inputs) assert(had.has(input.item), `${kit.id}/${recipe.id}: no ${input.item}`);
  // making one pays, and buying one to sell it again never does
  const worth = worldGoodsWorth(game);
  const shop = worldInstrumentShopGoods(kit);
  if (kit.shop?.length) assert(shop.length > 0 && shop.some((good) => good.from === 0), kit.id);
  const meal = worldKitMeal(kit);
  for (const good of shop) {
    const sells = worth.get(good.name)!;
    assert(sells > 0, `${kit.id}/${good.name}: no worth`);
    assert(sells < good.price / meal, `${kit.id}/${good.name}: sells for ${sells}, costs ${good.price / meal}`);
  }
  for (const key of keys) {
    assert.equal(worldInstrumentNamed(worldInstrumentItem(key)), key);
    assert.equal(worldWareTrade(worldInstrumentItem(key)), "music");
  }
}
for (const [name, key] of [
  ["Grandmother's violin", "violin"],
  ["Battered acoustic guitar", "guitar"],
  ["War horn", "horn"],
  ["Snare drum", "drum"],
  ["Oil-can guitar", "canguitar"],
  ["Masterwork lute", "lute"],
] as const)
  assert.equal(worldInstrumentNamed(name), key, name);
for (const name of [
  "Drinking horn",
  "Oil drum",
  "Prize bass",
  "Bass",
  "Mechanical keyboard",
  "Unicorn horn",
  "Longbow",
])
  assert.equal(worldInstrumentNamed(name), undefined, name);
console.info("Instruments for sale and to make passed");

// A player's MIDI file is read note by note, and a file that isn't one is refused.
{
  const { readMidi } = await import("../../../packages/client/src/lib/hd2d/band-songs.js");
  const tune = [60, 62, 64, 65, 67];
  // 480 ticks a beat, at the default 120 beats a minute: every note lasts half a second.
  const track = tune.flatMap((note) => [0, 0x90, note, 100, 0x83, 0x60, 0x80, note, 0]).concat([0, 0xff, 0x2f, 0]);
  const word = (text: string) => [...text].map((letter) => letter.charCodeAt(0));
  const file = [...word("MThd"), 0, 0, 0, 6, 0, 0, 0, 1, 1, 0xe0, ...word("MTrk"), 0, 0, 0, track.length, ...track];
  const song = readMidi(Uint8Array.from(file)) as { melody: Array<{ t: number; m: number }> };
  assert.deepEqual(
    song.melody.map((note) => [note.m, Math.round(note.t * 100)]),
    tune.map((note, at) => [note, at * 50]),
  );
  assert.throws(() => readMidi(new Uint8Array(40)), /not a MIDI file/);
}

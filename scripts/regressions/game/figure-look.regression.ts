// A party member's 3D figure wears what their card says (packages/client/src/lib/figure-look.ts).
import assert from "node:assert/strict";
import { withWeapon } from "../../../packages/client/src/lib/drawn-as.js";
import { equippedWeapon } from "../../../packages/client/src/lib/equipped-weapon.js";
import { setUnarmedWorld } from "../../../packages/client/src/lib/unarmed-world.js";
import { figureLook, figureLookQuery } from "../../../packages/client/src/lib/figure-look.js";
import {
  cardLook,
  companionLook,
  femByName,
  foeLook,
  foeWords,
  lookTold,
  nameLook,
  tell,
  toldFem,
  namesTold,
  spokenName,
  toldLook,
} from "../../../packages/client/src/lib/told-look.js";

const medic = figureLook(
  "A tired paramedic in her thirties. She has dark brown hair in a messy bun, brown eyes and wears a grey hoodie over black jeans.",
);
assert.deepEqual(medic, {
  fem: true,
  hair: "messybun",
  hairColor: "#5a3a28",
  eyes: "#5a3a28",
  top: "hoodie",
  topColor: "#8a8a90",
  bottom: "jeans",
  bottomColor: "#2a2a30",
});
const marcus = figureLook(
  "Marcus is a stocky old man with a short grey beard and a navy baseball cap. He wears a red flannel shirt.",
);
assert.equal(marcus.fem, false);
assert.equal(marcus.old, true);
assert.equal(marcus.build, "wide");
assert.equal(marcus.beard, "full");
assert.equal(marcus.hat, "ballcap");
assert.equal(marcus.hatColor, "#2c3a5e");
assert.equal(marcus.top, "flannel");
assert.equal(marcus.topColor, "#b03a34");
assert.equal(marcus.hair, undefined, "a short beard is no short hair");
const recruit = figureLook("Young, heavyset, a flat cap over short hair, nicotine-stained fingers");
assert.deepEqual([recruit.hat, recruit.hair, recruit.build], ["flatcap", "bob", "wide"]);
assert.equal(figureLook("He never wears a hat and has no beard.").hat, undefined);
assert.equal(figureLook("He never wears a hat and has no beard.").beard, undefined);
assert.equal(figureLookQuery(""), "");
assert.equal(figureLookQuery("Loves rainy days."), "");
// Clothes of other settings than today's (Sonnet wuxia playtest, 2026-12-23: every companion wore the same white top).
const lin = figureLook(
  "A lean young swordsman with long black hair tied back. He dresses in grey-blue and indigo and carries a jian.",
);
assert.deepEqual(
  [lin.fem, lin.topColor, lin.bottomColor, lin.arm, lin.build],
  [false, "#5c7088", "#34406e", "jian", "slim"],
);
const bai = figureLook(
  "She has near-black hair in a braid and wears a crimson jacket over loose trousers, with a satchel.",
);
assert.deepEqual(
  [bai.top, bai.topColor, bai.hair, bai.hairColor, bai.extras],
  ["jacket", "#7a2a36", "plait", "#2c2630", ["satchel"]],
);
const ox = figureLook("Big Ox is a huge man with a shaven head and a wooden staff.");
assert.deepEqual([ox.build, ox.hair, ox.arm], ["huge", "none", "staff"]);
assert.deepEqual(
  [figureLook("A clean-shaven man in white robes.").hair, figureLook("A man in white robes.").top],
  [undefined, "robe"],
);
assert.equal(figureLook("He has blue eyes and brown hair.").topColor, undefined);
// (Sonnet playtests, 2026-12-24)
assert.deepEqual(figureLook("Mustached Batter"), { beard: "tache", fem: false, arm: "bat" });
assert.equal(figureLook("Corin is a short brown-haired man who guards her sister. She taught him.").fem, false);
const thug = foeLook("Scarred Gray Hat", ["Two men step out, a lean one with a scarred chin."]);
assert.equal(thug?.fem, false, "told as two men");
assert.equal(toldFem("Zella", ['A thin young man looks up.\n\n[Zella] [main]: "Late."']), false);
assert.equal(toldFem("Mira", ["Mira nods to him. She smiles."]), true);
// three foes told in one sentence each keep their own words (Sonnet playtest, 2026-12-24)
const trio = [
  "Three figures step out of the fog. Gorran is a bald, heavyset man in a leather apron with a cudgel, Sella has short white hair, a red coat and two knives, and Dunn, a blond young man, wears a green tunic and holds a crossbow.",
];
const [gorran, sella, dunn] = ["Gorran", "Sella", "Dunn"].map((name) => foeLook(name, trio)!);
assert.deepEqual([gorran!.hair, gorran!.arm, gorran!.build, gorran!.top], ["none", "club", "wide", undefined]);
assert.deepEqual([sella!.top, sella!.arm, sella!.extras], ["coat", "dirk", undefined]);
assert.deepEqual([dunn!.top, dunn!.arm, dunn!.build, dunn!.hair], ["tunic", "crossbow", undefined, undefined]);
assert.notEqual(dunn!.hairColor, sella!.hairColor);
assert.equal(dunn!.old, undefined);
const apart = [
  "Gorran blocks the road. He is bald and wears a leather apron. Beside Gorran, Sella draws two knives. A blond young man named Dunn aims a crossbow, his green tunic torn.",
];
assert.equal(foeLook("Gorran", apart)?.hair, "none");
assert.equal(foeLook("Gorran", apart)?.arm, undefined);
assert.equal(foeLook("Sella", apart)?.arm, "dirk");
assert.deepEqual([foeLook("Dunn", apart)?.top, foeLook("Dunn", apart)?.arm], ["tunic", "crossbow"]);
assert.equal(foeLook("Gorran", ["Gorran shoves Sella, who wears a red coat."])?.top, undefined);
assert.match(toldLook("Vell", ["Vell wears an ink-stained Exchequer coat."]), /Exchequer coat/);
const brenna = lookTold(
  "She is a veteran of the northern wars.",
  tell("Brenna", ["Brenna, her red hair in a braid, lifts her spear."]),
);
assert.deepEqual([brenna.hair, brenna.arm], ["plait", "spear"]);
// An attacker the story never names is who it says (Sonnet post-apocalyptic playtest, 2026-12-24).
assert.equal(foeLook("Rust Jackal", ["An attacker drops from the gantry. He swings a chain at Mara."])?.fem, false);
assert.equal(foeLook("Rust Jackal", ["The stranger lowers her hood and draws a knife."])?.fem, true);
assert.equal(foeLook("Rust Jackal", ["The stranger nods. Mara grips her spear."])?.fem, undefined);
assert.equal(figureLookQuery("", { name: "Pipe Wrench" }, "post_apocalyptic"), '{"arm":"pipe"}');
assert.equal(figureLookQuery("", { name: "Leather armor, Bow" }, "high_fantasy"), '{"arm":"bow"}');
assert.equal(
  figureLookQuery("", { name: "Scrap Rebar Blade", kind: "longblade" }, "post_apocalyptic"),
  '{"arm":"cleaver"}',
);
// Trousers, boots, belts and panels keep their own colours (Sonnet space opera playtest, 2026-12-25).
const dax = figureLook("A man with a tall teal mohawk, a long dark red coat and black trousers.");
assert.deepEqual(
  [dax.hair, dax.top, dax.topColor, dax.bottom, dax.bottomColor],
  ["mohawk", "coat", "#7a2a36", "trousers", "#2a2a30"],
);
const ione = figureLook("She wears a white flight suit with orange shoulder panels and grey boots.");
assert.deepEqual(
  [ione.top, ione.topColor, ione.trimColor, ione.shoeColor],
  ["jumpsuit", "#e6e2d8", "#c46a34", "#8a8a90"],
);
assert.equal(figureLook("She wears a purple jumpsuit with a yellow belt.").beltColor, "#d0a040");
assert.equal(figureLook("He pants for breath.").bottom, undefined);
assert.equal(figureLook("A balding clerk.").hair, "bald");
const livia = figureLook(
  toldLook("Livia", ['Behind the counter, a heavyset, bald woman looks up. She waves you over.\n[Livia]: "Papers."']),
);
assert.deepEqual([livia.fem, livia.build, livia.hair], [true, "wide", "none"]);
assert.equal(toldLook("Livia", ['A heavyset man leaves. You step up to the desk.\n[Livia]: "Papers."']), "");

// Sashes and belts are drawn in their own colour, and a hood doesn't colour the shirt (Sonnet fantasy playtest, 2026-12-25).
const monk = figureLook("A bearded man in grey robes with a blue sash.");
assert.deepEqual([monk.beard, monk.belt, monk.beltColor], ["full", "sash", "#40618f"]);
assert.equal(figureLook("A crimson sash across his chest.").belt, "chestsash");
assert.equal(figureLook("She wears a white shirt with a yellow belt.").belt, "belt");
const hooded = figureLook("She wears a hood of green wool over auburn hair.");
assert.deepEqual(
  [hooded.hat, hooded.hatColor, hooded.hairColor, hooded.topColor],
  ["hood", "#5a8458", "#a5522c", undefined],
);
const borran = figureLook(
  "Sex: male. Hair: bald head with a long iron-grey beard in two braids. Clothes: a rust-red padded gambeson, a steel breastplate, black trousers.",
);
assert.deepEqual([borran.hair, borran.beard, borran.top, borran.topColor], ["none", "long", "cuirass", "#8f4a34"]);
assert.equal(figureLook("She wears a grey coat and tall black boots.").height, undefined);
assert.equal(figureLook("A priest in a blue robe with a white tabard.").frontColor, "#e6e2d8");
// Before their first fight somebody holds what their class will give them, not a stranger's bow.
assert.equal(equippedWeapon(undefined, [], "high_fantasy", { card: { class: "Knight" } })?.kind, "spear");
assert.equal(
  equippedWeapon(undefined, [], "high_fantasy", { card: { class: "Knight" }, tree: "marksman" })?.kind,
  "bow",
);
assert.equal(equippedWeapon(undefined, [], "high_fantasy"), undefined);
// A broadsword in hand is a sword, not the first weapon of the class.
{
  const held = equippedWeapon(
    undefined,
    [{ name: "Bog-iron Broadsword (Standard)", quantity: 1, equipped: true } as never],
    "high_fantasy",
    { card: { class: "Smith-Warden" } },
  );
  assert.equal(JSON.parse(figureLookQuery("A tall woman.", held, "high_fantasy")).arm, "sword");
}
// A hoodie's hood hangs down its back, and a raincoat is a coat of its own (Sonnet modern playtest, 2026-12-25).
const boxer = figureLook(
  "A man, very tall. Hair: short curly black hair. Clothes: a red hooded sweatshirt and khaki cargo trousers.",
);
assert.deepEqual([boxer.top, boxer.topColor, boxer.hat, boxer.hair], ["hoodie", "#b03a34", undefined, "coily"]);
const courier = figureLook(
  "A woman, short and slim. Hair: short platinum-blonde bob. Clothes: a bright yellow raincoat and dark blue jeans.",
);
assert.deepEqual(
  [courier.height, courier.hairColor, courier.top, courier.topColor],
  ["short", "#e6d8b4", "raincoat", "#e6c238"],
);
assert.equal(figureLook("A woman in a green raincoat with the hood up.").hat, "hood");

// Told people are drawn as themselves (five Sonnet story games, 2026-12-25): the card's own list of hair and clothes...
const vera = figureLook(
  "Vera Quill is a woman, short and wiry. Hair: jet black, a sharp chin-length bob with a straight fringe. Clothes: a crimson red drop-waist dress, a long black coat and black strapped shoes.",
);
assert.deepEqual(
  [vera.hair, vera.hairColor, vera.top, vera.topColor, vera.bottom, vera.bottomColor],
  ["bob", "#2c2630", "coat", "#2a2a30", "underdress", "#b03a34"],
);
const rosco = figureLook(
  "A man, stocky. Hair: ginger red, short and slicked straight back, with a ginger moustache. Clothes: a tan three-piece suit and a bottle-green bow tie.",
);
assert.deepEqual(
  [rosco.hair, rosco.beard, rosco.top, rosco.bottomColor, rosco.extras],
  ["slick", "tache", "threepiece", rosco.topColor, ["bowtie"]],
);
const bram = figureLook(
  "Sex: male. Hair: curly fiery-red hair and a short thick red beard. Clothes: a forest-green padded gambeson. He carries a war hammer; his sister still serves, and he dreads meeting her.",
);
assert.deepEqual([bram.fem, bram.hair, bram.top, bram.arm], [false, "curls", "gambeson", "hammer"]);
const mae = figureLook("A broad woman in pearls who speaks in a rasp and keeps a cigarette she never lights.");
assert.deepEqual([mae.fem, mae.build, mae.extras], [true, "wide", ["pearls"]]);
// ...what a fight was told of a foe...
assert.equal(foeWords("🗡️") + foeWords("https://x.test/a.png") + foeWords("/api/avatars/knight.png"), "");
const wenna = foeLook("Ser Wenna Ironholt", [], foeWords("red-haired woman knight in pale grey plate"));
assert.deepEqual([wenna?.fem, wenna?.hairColor, wenna?.top], [true, "#a5522c", "plate"]);
// ...and what the game's own card or a name says of who somebody is.
assert.equal(cardLook("Short dark hair.", { extra: { key: "female, Bram's sister" } }).fem, true);
assert.equal(femByName("Sir Aldous"), false);
assert.match(companionLook("Mae", "A broad woman in pearls."), /"fem":true/);
// What somebody does makes no animal of them, and their class or trade says what they go dressed as (N98, 2027-01-01).
for (const said of ["Ysolde actually does.", "Ysolde ducks.", "She has to duck.", "Ysolde swallows."])
  assert.equal(figureLook(said).race, undefined, said);
assert.equal(figureLook("An old badger in a green waistcoat.").animal, "badger");
assert.equal(cardLook("A broad-shouldered ex-soldier, careful and dry.").calling, "fighter");
assert.equal(cardLook("A former soldier.", { class: "Magic-User" }).calling, "mage");
assert.equal(cardLook("A quiet baker.").calling, undefined);
// Nobody walks a modern street with a sword from their class.
assert.equal(equippedWeapon(undefined, [], "the_1920s", { card: { class: "Blade" } }), undefined);

// whoever a sentence shows by another name is not the one who speaks after it
assert.doesNotMatch(
  JSON.stringify(
    toldLook("Anselm", [
      'A thin old woman in a red shawl, Sable Wynn, waits beside him.\n[Anselm] [main] [happy]: "You came after all."',
    ]),
  ) ?? "",
  /"fem":true|woman|shawl/u,
);

// A Sonnet high fantasy game (2026-12-25): cloaks and shawls have a colour of their own...
const elowen = figureLook(
  "Sex: female. Hair: long silver-white braid. Clothes: a deep crimson travelling cloak, brown leather bracers, a charcoal tunic and black riding boots.",
);
assert.equal(elowen.extras?.includes("cloak"), true);
assert.notEqual(elowen.cloakColor, undefined);
assert.notEqual(elowen.cloakColor, elowen.topColor);
// ...a foe's picture and words say who it is, article or not...
const dancer = foeLook(
  "Rosai dancer",
  [],
  foeWords("\u{1F57A} gold-haired barefoot fae youth in loose white linen, no shadow"),
);
assert.deepEqual([dancer?.fem, dancer?.hairColor !== undefined, dancer?.top], [false, true, "shirt"]);
// ...and whoever goes by no name is the last one the text brought in, and has a name once they say it.
const millwife = "Millwife of the unmapped holding";
const yard = `The gate stands open. In the yard of the largest cottage, a broad woman in a sacking apron has stopped dead with a bucket in each hand. The geese go quiet.\n[${millwife}] [main] [determined]: "Bring the big lad inside." Her voice cracks once. "Gerra Hollin. That's my name. You can have it for nothing."`;
const gerra = figureLook(toldLook(millwife, [yard]));
assert.deepEqual([gerra?.fem, gerra?.build], [true, "wide"]);
assert.equal(spokenName(millwife, [yard]), "Gerra Hollin");
assert.equal(spokenName("Gerra", [yard]), undefined);

// A Sonnet modern day game (2026-12-25): leather is a colour only where none is told, a vest goes over the hoodie...
const nadia = figureLook("Sex: female. Clothes: a bright red leather jacket, a white t-shirt and black jeans.");
assert.deepEqual([nadia.top, nadia.topColor], ["bomber", "#b03a34"]);
const ines = figureLook(
  "Clothes: a teal hoodie, a purple puffer vest, grey cargo shorts and orange high-top trainers.",
);
assert.deepEqual([ines.top, ines.topColor], ["puffervest", figureLook("a purple shirt").topColor]);
assert.equal(ines.underColor, figureLook("a teal hoodie").topColor);
// ...and what the story shows of somebody stays theirs through the lines before they speak.
const rosa = figureLook(
  toldLook("Rosa Delgado", [
    'The café is warm. A woman in her fifties runs it, grey streak through her dark curls, sleeves shoved up. She pulls the pencil from behind her left ear. The kettle ticks.\n[Rosa Delgado] [main] [neutral]: "You took your time."',
  ]),
);
assert.deepEqual([rosa.hair, rosa.hairColor, rosa.hairStreak !== undefined], ["curls", "#2c2630", true]);

// A Sonnet space opera game (2026-12-25): what is worn below, the colour of a part, a visor...
const juno = figureLook("Clothes: a white flight jacket with orange shoulder panels, a dark grey shirt.");
assert.deepEqual(
  [juno.topColor, juno.trimColor, juno.underColor, juno.extras],
  ["#e6e2d8", "#c46a34", "#44444c", ["shoulders", "undershirt"]],
);
assert.equal(figureLook("Clothes: a teal utility vest over a mustard-yellow shirt.").underColor, "#d0a040");
const ilse = figureLook("Clothes: a long crimson coat, a black high-necked top, black trousers and tan boots.");
assert.deepEqual([ilse.top, ilse.topColor, ilse.underColor], ["coat", "#7a2a36", "#2a2a30"]);
assert.equal(figureLook("A bun on top of her head.").top, undefined);
// ...and a man who says his name is the one the story knew before.
const minder = [
  "Across the hall the orange-visored minder has moved. He is on the bench.",
  "[Merriweather's minder] [main] [amused]: \"Gods, I like you, Vance. Name's Duro. House rules: three dice.\"",
];
assert.deepEqual(namesTold(minder), [["Duro", "Merriweather's minder"]]);
assert.equal(figureLook(toldLook("Merriweather's minder", minder)).hat, "visor");

// A Sonnet fantasy company game (2026-12-25): a leather work apron, and two men called Ivo.
const elsbeth = figureLook("Clothes: a forest-green wool tunic, a brown leather work apron, tan trousers.");
assert.deepEqual([elsbeth.extras, elsbeth.apronColor, elsbeth.bottom], [["workapron"], "#6a4a34", "trousers"]);
const ivos = ["Ivo Barrow", "Ivo Hartwood"];
const lane = [
  "Ivo waves, a red scarf on. Ivo Barrow climbs down in a green coat. Ivo grins under his blue hat. Ivo Hartwood, a bearded man, spits.",
  "Ivo laughs under a black cap.",
];
const [barrow, hartwood] = ivos.map((each) => tell(each, lane, undefined, false, ivos).words.join(" "));
assert.match(barrow!, /green coat.*blue hat/u);
assert.doesNotMatch(barrow!, /red scarf|bearded|black cap/u);
assert.match(hartwood!, /bearded.*black cap/u);
assert.doesNotMatch(hartwood!, /red scarf|green coat|blue hat/u);

// A second fantasy company game (2026-12-25): age and sex reach everybody told of, and what "He" goes on to wear.
const widow = figureLook("A broad, flour-dusted widow who runs the Tallow Lantern.");
assert.deepEqual([widow.fem, widow.build], [true, "wide"]);
assert.equal(figureLook("A stooped, white-knuckled old master joiner of the guild.").old, true);
const merrow = figureLook(
  toldLook("Hesketh Merrow", [
    'The office is warm. A tall man in his fifties stands by the fire. He wears a fine charcoal coat, his silver hair is brushed back neatly.\n[Hesketh Merrow] [main]: "Welcome."',
  ]),
);
assert.deepEqual([merrow.fem, merrow.height, merrow.top, merrow.hairColor], [false, "tall", "coat", "#a8a4a4"]);
assert.equal(foeLook("Small Saboteur", [])?.height, "small");
// A Sonnet high fantasy game (2026-12-25): a big smith whose class starts with a spear, and a thug known by his master.
const warden = figureLook("A big, gentle old smith, slow to speak. Clothes: tan trousers.");
assert.deepEqual([warden.build, warden.smith, warden.bottom], ["strong", true, "trousers"]);
const starter = equippedWeapon(undefined, [], "high_fantasy", { card: { class: "Smith-Warden" } });
assert.equal(JSON.parse(figureLookQuery(warden, starter, "high_fantasy")).arm, "hammer");
assert.equal(JSON.parse(figureLookQuery(warden, { name: "Iron Spear" }, "high_fantasy")).arm, "spear");
assert.equal(figureLook("A woman in a big hat, a friend of the smith").build, undefined);
// A name is no weapon, and nobody of a cozy world carries one.
assert.equal(figureLook("Jonah Pike, a butler in a black coat").arm, undefined);
assert.equal(figureLook("a sentry with a long pike").arm, "spear");
setUnarmedWorld(true);
const calm = JSON.parse(figureLookQuery("a guard with a sword", { name: "Iron Spear" }, "high_fantasy"));
assert.deepEqual([calm.arm, calm.unarmed], [undefined, true]);
setUnarmedWorld(false);
const hired = figureLook(nameLook("Dace's man"));
assert.deepEqual([hired.fem, hired.top, hired.build], [false, "vest", "strong"]);
// A Sonnet company game (2026-12-25): the fight's own reply shows a foe before anybody says her name.
const lantern = [
  "Mara lifts the lantern.\n[Mara]: \"It's the small one from the wall.\"\nIn the lantern light it's a wiry young woman with a cropped head and a cudgel. She swings the cudgel loose.",
];
const dace = foeLook("Dace", lantern, "🏮", ["Mara"], ["Dace", "Dace's man"])!;
assert.deepEqual([dace.fem, dace.build, dace.hair, dace.arm], [true, "slim", "crop", "club"]);
assert.equal(foeLook("Dace", lantern, "", [], ["Dace", "Corrin"])?.hair, undefined); // which of the two, nobody said
assert.equal(foeLook("Dace", ["Dace, a bald man, waits by a wall. It's a tall woman who speaks."])?.fem, false);
assert.equal(foeLook("Dace", ["It's a tall woman, Mara, who speaks."])?.height, undefined);
// Two Sonnet modern playtests (2026-12-25): clothes that were drawn as a knit dress, or in denim blue.
const worn = (clothes: string) => {
  const { top, topColor, underColor, bottom } = figureLook(`Sex: female. Clothes: ${clothes}.`);
  return [top, topColor, underColor, bottom];
};
const colour = (word: string) => figureLook(`Clothes: a ${word} shirt.`).topColor;
assert.deepEqual(worn("a mustard cardigan over a white t-shirt, dark blue jeans"), [
  "cardigan",
  colour("mustard"),
  colour("white"),
  "jeans",
]);
assert.deepEqual(worn("a red denim jacket over a black top, a black knee-length skirt and black ankle boots"), [
  "bomber",
  colour("red"),
  colour("black"),
  "skirt",
]);
assert.deepEqual(worn("a navy peacoat over a grey jumper, black trousers"), [
  "peacoat",
  colour("navy"),
  colour("grey"),
  "trousers",
]);
assert.equal(figureLook("Clothes: a denim jacket.").topColor, colour("blue"));
assert.equal(figureLook("Sex: male. Hair: short black dreadlocks.").hair, "shortlocs");
// told by their work alone, foes come in working clothes, with what they were told to hold
const burly = foeLook("Corin Vess", [], "burly labourer, wet sleeves, iron bar")!;
assert.deepEqual([burly.top, burly.arm, burly.build], ["vest", "pipe", "strong"]);
assert.equal(foeLook("Odo", [], "tall neat man in a grey coat, linen cloth in hand, brass rod")?.top, "coat");
// a plait is hair, an hourglass on a belt is no figure, and the words may call somebody under sixty old
const liesl = figureLook("a woman, 59 years old, gaunt and aged by illness, a long grey plait");
assert.deepEqual([liesl.hair, liesl.old, liesl.build], ["plait", true, "slim"]);
assert.equal(figureLook("a man, a brass hourglass at the belt").build, undefined);
// What a foe fights with is in its hand, claws are not, and a weapon the story told of stays (V20 playtest, 2026-12-28).
assert.equal(withWeapon({}, "Wolf claws").look?.arm, "none");
assert.equal(withWeapon({}, "Fire axe").look?.arm, "axe");
assert.equal(withWeapon({ look: { arm: "bat" } }, "Knife").look?.arm, "bat");
// one who shoots is drawn with what he shoots, not the maul the story gave him (Genesys playtest, 2026-12-29)
assert.equal(figureLook("a foreman with a nail gun").arm, "pistol");
assert.equal(withWeapon({ look: { arm: "hammer" } }, "Nail gun").look?.arm, "pistol");
assert.equal(withWeapon({ look: { arm: "rifle" } }, "Bayonet").look?.arm, "rifle");
assert.deepEqual(figureLook("a shaved-headed kid in a red Bulls jersey"), {
  hair: "none",
  top: "tee",
  topColor: "#b03a34",
});
assert.equal(figureLook("a man from New Jersey").top, undefined);
// A police uniform has its cap and its color, and a mourning dress is a plain dark one (Sonnet builder playtest, 2027-01-01).
const constable = figureLook("Male, 52, heavy, walrus moustache, navy police uniform with brass buttons");
assert.deepEqual([constable.top, constable.build, constable.mature], ["uniform", "wide", true]);
assert.deepEqual(
  [figureLook("a black mourning dress").top, figureLook("a black mourning dress").topColor],
  ["soberdress", "#2a2a30"],
);

// A companion called Rook is nobody's bird (whole space game, 2027-01-02); who is told as one still is.
assert.equal(cardLook("Rook, a tall spacer with a crooked nose. Rook.", undefined, "Rook Saye").race, undefined);
assert.equal(cardLook("Badger, an old badger in a waistcoat.", undefined, "Badger").animal, "badger");

console.log("figure-look: ok");

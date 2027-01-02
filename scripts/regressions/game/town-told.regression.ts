/** Which building a turn takes the party to in the 3D town (Sonnet fantasy playtest, 2026-12-24). */
import assert from "node:assert/strict";
import {
  followedTurns,
  placeMissed,
  isEnteredByName,
  isTaggedBuilding,
  isToldBuilding,
  isToldOutside,
  lodgingHouse,
  isToldQuarter,
  kindTold,
  foesOut,
  peopleTold,
  toldInTheStreet,
  townDoorNamed,
  townTold,
} from "../../../packages/client/src/lib/town-told.js";
import { toldDoor } from "../../../packages/client/src/lib/hd2d/town-index.js";

const doors = [
  ["b1", "Guildhall"],
  ["b2", "Parish church in Old Ward"],
  ["b3", "Temple in Old Ward"],
  ["b4", "The Gilded Goose"],
] as const;
const at = (reply: string, asked: string) => {
  const told = townTold(reply, asked);
  return [
    told.place ?? null,
    told.toward.map((name) => townDoorNamed(name, doors)).find(Boolean) ?? null,
    told.leaving,
  ];
};
const here = '[place: name="Hollin" size="hamlet" result="ok"]';
assert.deepEqual(at(`Orla looks up. [map_update: new_location="Guildhall" connected_to="Gate"]`, "I wave."), [
  null,
  "b1",
  false,
]);
assert.deepEqual(at(here, "We go to the parish church and look for the priest."), ["Hollin", "b2", true]);
assert.deepEqual(at("Rain.", "We nod to Hesta and leave the bakehouse, out into the rain."), [null, null, true]);
// A river bank told as outside the town is no bank to go into (playtest N56).
assert.deepEqual(at(`[place: name="Heron Bank" out="yes" result="ok"]`, "We go to Heron Bank."), [null, null, true]);
assert.deepEqual(at("Rain.", "Tomorrow we go to the Guildhall."), [null, null, false]);
assert.deepEqual(at("Rain.", 'I say "go to the Guildhall" and sit down.'), [null, null, false]);
assert.deepEqual(at("Rain.", "We make our way back to the church."), [null, "b2", true]);
const asked = (words: string) => {
  const told = townTold("Rain.", words);
  return [told.toward.at(-1) ?? null, told.inside];
};
// A shop the reply gives a name and a spot is where the player was going (Sonnet modern playtest, 2026-12-25).
const cobbler = '[world: fact="stands" name="Pell\'s Heel & Key" in="Calderport" near="the bakery" result="ok"]';
assert.deepEqual(townTold(cobbler, "We go to a cobbler near the market.").stands, ["Pell's Heel & Key"]);
const tied = townTold('The knots hold.\n[held: "Du Fang\'s bandits"]', "I slip out and go to the market.");
assert.deepEqual([tied.toward, tied.leaving], [[], false], "a held party gets nowhere by its own words");
assert.equal(townTold(cobbler, "I ask Obi who mends shoes round here.").stands, undefined);
// The Game Master tags a shop as the place (Sonnet 1920s playtest, 2026-12-25).
for (const name of [
  "Wolak's Flowers",
  "Pell's Drugs",
  "Dr. Szabo's rooms",
  "Dot's Lunch Counter",
  "Mae’s office",
  "The Blue Club",
])
  assert.equal(isTaggedBuilding(name, ["Port Garland", "Sullivan's Rest"]), true, name);
for (const name of ["Sullivan's Rest", "Port Garland", "Lincoln Square", "Karr's Road", "Old Ward", "Harbour District"])
  assert.equal(isTaggedBuilding(name, ["Port Garland", "Sullivan's Rest"]), false, name);
assert.equal(asked("We go into town to a lunch counter and order coffee.")[0], "lunch counter");
assert.equal(isToldBuilding("lunch counter", true), true);
assert.equal(isToldBuilding("big man's face", true), false);
// A person walked up to is no building (Sonnet Fate playtest, 2026-12-26: "Older gendarme myself" stood in the street).
assert.equal(asked("I go straight to the older gendarme myself.")[0], "older gendarme");
assert.equal(asked("I go to the guildhall alone.")[0], "guildhall");
assert.equal(isToldBuilding("older gendarme", true), false);
// A part of a room is no building (Trophy Dark, "Go to the altar", 2026-12-27).
assert.equal(isToldBuilding("altar", true), false);
for (const name of ["Ray's car", "In Ray's car", "the back seat", "Frank's pickup"])
  assert.equal(isTaggedBuilding(name, []) || isToldBuilding(name, true), false, name);
assert.equal(isTaggedBuilding("Big man's face", []), false);
for (const name of ["Saint Brendan's", "O'Malley's", "Delmonico’s"])
  assert.equal(isTaggedBuilding(name, []), true, name);
assert.equal(isTaggedBuilding("St. Albans", []), false);
assert.equal(isTaggedBuilding("Saint Brendan's", ["Saint Brendan's"]), false);
assert.equal(kindTold("Saint Brendan's", "Saint Brendan's is dark at this hour."), "church");
assert.deepEqual(asked("We lift her and carry her to the clinic on Clinic Row… I follow them in."), ["clinic", true]);
assert.deepEqual(asked("I walk to the trading post and go inside."), ["trading post", true]);
assert.deepEqual(asked("We go to the council hall and walk inside, quietly."), ["council hall", true]);
assert.deepEqual(asked("I go into the Rag hall."), ["Rag hall", true]);
assert.deepEqual(asked("We head to the gate."), ["gate", false]);
// what somebody asks inside is no plan, and the building's words end before "here" and "that" (Sonnet cyberpunk playtest)
assert.deepEqual(
  asked(
    "We leave the vaults and go to the Halvorsen liaison office here in Redcap Hollow, walk in through the front door, and Vesper asks what 'adopting' the air would cost.",
  ),
  ["Halvorsen liaison office", true],
);
assert.deepEqual(
  asked(
    "We cross Grid 2 to a little backstreet ripperdoc's surgery, step inside, and Dax asks what a Stim Patch costs.",
  ),
  ["little backstreet ripperdoc's surgery", true],
);
assert.deepEqual(
  asked(
    "We give the man the slip and go to a corner shop that never shuts, step inside, and Vesper buys one Ration Bar.",
  ),
  ["corner shop", true],
);
// what the building stands beside is not its name (Sonnet space playtest, 2026-12-25)
assert.deepEqual(
  asked("We go to a seed store beside the landing field, step inside, and Dax buys a bag of lentil seed."),
  ["seed store", true],
);
assert.deepEqual(asked("We go to a tattoo parlour on the Ring Walk, step inside, and Suri buys a temporary tattoo."), [
  "tattoo parlour",
  true,
]);
assert.deepEqual(asked("If we have time, we go to the church."), [null, false]);
// a building the town has no name for gets a door of its kind, else a house, always the same one
{
  const lots = Array.from({ length: 20 }, (_, n) => ({ key: `p${n}`, plot: n, street: "main", dist: "rich" }));
  const index = { spec: { seed: 1 }, greats: [{ key: "b9", type: "hospital" }], lots } as never;
  assert.equal(toldDoor(index, "clinic", new Set()), "b9");
  const post = toldDoor(index, "trading post", new Set());
  assert.match(post ?? "", /^p/);
  assert.equal(toldDoor(index, "trading post", new Set()), post);
  assert.notEqual(toldDoor(index, "trading post", new Set([post!])), post);
  assert.match(toldDoor(index, "little backstreet ripperdoc's surgery", new Set(["b9"])) ?? "", /^p/);
  assert.match(toldDoor(index, "tattoo parlour", new Set()) ?? "", /^p/);
  // A room of somebody's house is a house in a side street, not a school (Sonnet Call of Cthulhu playtest, 2026-12-28).
  const lane = { key: "p30", plot: 30, street: "lane", dist: "common" };
  const town = { spec: { seed: 1 }, greats: [{ key: "b8", type: "school" }], lots: [...lots, lane] } as never;
  assert.equal(toldDoor(town, "Professor's study", new Set()), "p30");
  assert.notEqual(toldDoor(town, "tattoo parlour", new Set()), "p30");
  for (const [name, inside, is] of [
    ["gate", true, false],
    ["trading post", false, true],
    ["laundromat", false, true],
    ["the glassworks", true, true],
    ["the glassworks", false, false],
    ["Bettany Rook", true, false],
    ["the old mine", true, false],
    ["Haulers' Guild Liaison Office", false, true],
  ] as const)
    assert.equal(isToldBuilding(name, inside), is, name);
}
assert.equal(townDoorNamed("The Lantern Temple", doors), "b3");
assert.equal(townDoorNamed("the Gilded Goose", doors), "b4");
assert.equal(townDoorNamed("Thornwick Hale", doors), undefined);
assert.equal(townDoorNamed("Barracks", [["p7", "a bunk in the garrison barracks"]]), "p7", "the house a bunk is in");
assert.equal(townDoorNamed("Barracks", [["p7", "a bunk in the garrison"]]), undefined);
assert.equal(townDoorNamed("Old Pell's net shed", [["p4", "Pell's Net Shed"]]), "p4");
assert.equal(townDoorNamed("Pell's Net Shed", [["p4", "Old Pell's net shed"]]), "p4");
assert.equal(toldInTheStreet("A narrow service alley beside the Deck 11 medbay, lit by one strip"), true);
assert.equal(toldInTheStreet("The back room of a tavern on Tanner Street"), false);
assert.equal(toldInTheStreet("A cramped cargo hold"), false);
// those the reply has speak stand by the party; not the party, a crowd, or a voice on the line
{
  const reply = `Sable Wynn sets the ledger down.
[Sable Wynn] [main] [worried]: "They came at night."
[Dana] [main] [calm]: "How many?"
[Crowd] [side]: "Shame!"
[Old Hob]: "Three of them."
[Sable Wynn] [side] [tired]: "Four."
Your radio wakes. Over the radio, a tired woman reads out numbers.
[Marta Ilves] [side] [flat]: "Seven. Nine."
[place: name="The Counting House"]`;
  assert.deepEqual(peopleTold(reply, ["Dana Reed", "Kolya"]), ["Sable Wynn", "Old Hob"]);
  assert.deepEqual(peopleTold("Rain. Nobody speaks.", ["Dana"]), []);
  // nor to whom that fight has just beaten; one who gave up can be talked to
  assert.deepEqual(
    peopleTold(
      reply,
      ["Dana"],
      undefined,
      "[combat_result]\nOUTCOME: VICTORY\nDefeated: Old Hob, Thug\n[/combat_result]",
    ),
    ["Sable Wynn"],
  );
  assert.deepEqual(
    foesOut(
      "[combat_result]\nAgainst: Sable Wynn (gave up and is alive); Old Hob (killed); Thug (still there: Hurt 2/5)",
    ),
    ["Old Hob"],
  );
  // nobody walks up to whoever they fight
  assert.deepEqual(peopleTold(`${reply}\n[state: combat] [foes: Sable Wynn (3 of 9 health left); 2 thugs]`, ["Dana"]), [
    "Old Hob",
  ]);
}
// a ward, a pier or a row told as if it were a city is a part of the town the party is in
for (const [name, size, is] of [
  ["Council Pier", "city_state", true],
  ["Lowside", "city state", true],
  ["Hubcap Hill", "city_state", true],
  ["Canvas Row", undefined, true],
  ["Lantern Market", undefined, true],
  ["Tiretown", "city_state", false],
  ["Quiet Lake", undefined, false],
  ["The steppe road", undefined, false],
] as const)
  assert.equal(
    isToldQuarter({ place: name, size, toward: [], inside: false, leaving: false }, "city_state", ["Tiretown"]),
    is,
    name,
  );
for (const [place, size, is] of [
  ["The open steppe", undefined, true],
  ["Quiet Lake", undefined, true],
  ["The south road", undefined, true],
  ["Quiet Lake", "village", false],
  ["Canvas Row", undefined, false],
  ["Mill Road", undefined, false],
] as const)
  assert.equal(isToldOutside({ place, size, toward: [], inside: false, leaving: false }), is, place);
// a turn that names its scene only in the picture's words
assert.equal(townTold("[bg: Temple Row, Brightwater Reach, grey dawn]\\nBells.", "").place, "Temple Row");
assert.equal(townTold("[bg: a quiet street, night]\\nRain.", "").place, undefined);
assert.equal(townTold("[bg: Hollin's Mill, low cottage interior, firelit]", "").place, "Hollin's Mill");
assert.equal(isTaggedBuilding("The Pump House", []), true);
assert.equal(isTaggedBuilding("Pell's Net Shed", []), true);
assert.equal(isTaggedBuilding("Old Mill on the River Road", []), false);
assert.equal(isToldQuarter({ place: "Canton Piers", toward: [], inside: false, leaving: false }, "city", []), true);
assert.equal(townTold('[place: name="Council Pier" size="city_state" result="ok"]', "").size, "city_state");
// A lone ruin is no building of the town, and a walk into the woods leaves it (Sonnet Trophy Dark playtest, 2026-12-27).
{
  const ruin = townTold('Moss covers the altar. [map: place="The Ruined Chapel"]', "We enter the ruined chapel.");
  assert.equal(isTaggedBuilding("The Ruined Chapel", ["Thornwick"]), false);
  assert.equal(isToldBuilding("ruined chapel", true), false);
  assert.equal(isToldBuilding("ruined library", true), true);
  for (const place of ["Burned Caravan by the Mile-Shrine", "The Ridge Watchtower"]) {
    assert.equal(isTaggedBuilding(place, ["Vellacourt"]), false, place);
    assert.equal(isToldOutside({ ...ruin, place }), true, place);
  }
  assert.equal(isTaggedBuilding("The mill by the river", ["Vellacourt"]), true);
  assert.equal(isToldOutside({ ...ruin, place: "The Ruined Chapel" }), true);
  for (const place of ["The Ambush Bend", "The Holly Hollow", "The Old Toll-Fort"])
    assert.equal(isToldOutside({ ...ruin, place }), true, place);
  assert.equal(isToldOutside({ ...ruin, place: "The Ridge Watchtower", size: "hamlet" }), true);
  // (Sonnet D&D playtest, 2026-12-27: the caravan road stayed on the screen)
  assert.equal(isToldOutside({ ...ruin, place: "The forest north of the road" }), true);
  assert.equal(isToldOutside({ ...ruin, place: "The house north of the forest" }), false);
  assert.equal(isToldOutside(townTold("The trees close over the path.", "I walk into the forest.")), true);
  assert.equal(isToldOutside(townTold("The water is brown.", "I walk down to the river.")), false);
  assert.equal(isToldOutside(townTold("Smoke and song.", "I go into the tavern.")), false);
}
// A big city's riverbank and works are open ground inside it (Sonnet Werewolf playtest, 2026-12-27).
for (const name of ["Riverbank", "Hazelwood Coke Works", "Vacant lot behind the diner", "Storm drain"]) {
  const told = townTold(`[place: name="${name}" result="ok"]`, "We go down there.");
  assert.equal(isToldQuarter(told, "metropolis", ["Pittsburgh"]), true, name);
  assert.equal(isToldQuarter(told, "village", ["Hollin"]), false, name);
}
assert.equal(kindTold("Old Boat Shed, below the Glenwood Bridge", "Water laps."), "warehouse");
console.log("town-told: ok");

// A guild's exchange is gone to by name, and a back room is in the house whose room it is (Sonnet space playtest).
{
  const told = townTold(
    '[place: name="Ox" size="capital_world" result="ok"]',
    "We walk together to the Guild Exchange, go inside, and find the desk of the broker.",
  );
  assert.ok(told.inside && told.toward.some((name) => isToldBuilding(name, true)));
  const doors = [["p4", "Spinner's"]] as const;
  assert.equal(townDoorNamed("Spinner's back storeroom", doors), "p4");
  assert.equal(townDoorNamed("Spinner's cantina", doors), "p4");
  assert.equal(townDoorNamed("Temple Row", [["p5", "Temple"]]), undefined);
}

// A name that says no kind takes it from the telling.
assert.equal(kindTold("The Copper Kettle", "The Kettle is a low, warm inn on Cask Lane."), "inn");
assert.equal(kindTold("Spinner's", "It is loud. [bg: low-ceilinged dockside cantina, smoky booths]"), "cantina");
assert.equal(kindTold("Guildhall", "The guildhall is a hall."), undefined);
assert.equal(kindTold("The Copper Kettle", "[ambient: rain on shutters, low tavern murmur, a fire popping]"), "tavern");

// ── Up to somebody in the room is not out of it; a rented room is in its inn ──
{
  const leaves = (asked: string) => townTold("She looks up.", asked).leaving;
  assert.ok(!leaves("I shrug off the hand of cards and go to the carter by the fire."));
  assert.ok(!leaves("I walk to the bar."));
  assert.ok(leaves("I go to the smithy."));
  assert.ok(leaves("I head to Shut Row."));
  assert.ok(leaves("I step outside."));
  assert.equal(lodgingHouse("the eaves room at the Tallow Lantern"), "Tallow Lantern");
  assert.equal(lodgingHouse("a room in Old Ward"), undefined);
  assert.equal(lodgingHouse("the Corder wheelwright's shop on Shut Row"), undefined);
}

// Who spoke in the place the party went on from is not in the next one.
{
  const say = (name: string) => `\n[${name}] [main] [neutral]: "Go on."\n`;
  const trip = `${say("Bram")}[place: name="The road"]\nHedges.\n[place: name="Stormhallow"]${say("Tamsin")}`;
  assert.deepEqual(peopleTold(trip, []), ["Tamsin"]);
  assert.deepEqual(peopleTold(`${say("Bram")}[place: name="Greystane"]`, []), ["Bram"]);
}

// "Shoulder to shoulder" is no way to a place called "shoulder".
assert.deepEqual(townTold("They come on.", "We step shoulder to shoulder and hold the doorway.").toward, []);

// The way to something is no part of a place's name, and a container yard no building (Sonnet Genesys playtest, 2026-12-27:
// a shop called "Old container yards toward the wrecked drone").
{
  const told = townTold("Rust everywhere.", "We head down into the old container yards toward the wrecked drone.");
  assert.deepEqual(told.toward, ["old container yards"]);
  assert.equal(isToldBuilding("old container yards", true), false);
  const gap = { place: "Crane Gap", toward: [], inside: false, leaving: false };
  assert.equal(isToldQuarter(gap, "arcology", []), true);
}

// The street, square, bridge or house a tag names, wherever it says that is (Sonnet GURPS and Fate playtests, 2026-12-27).
{
  const at = (place: string, size?: string, reply = "They talk.") => {
    const told = townTold(`${reply} [place: name="${place}"${size ? ` size="${size}"` : ""} result="ok"]`, "We go on.");
    if (isTaggedBuilding(place, ["Venice"]) || isEnteredByName(told, ["Venice"], "metropolis"))
      return `building ${told.kind ?? "by name"}`;
    return isToldQuarter(told, "metropolis", ["Venice"]) ? "street" : "elsewhere";
  };
  assert.equal(at("Ca' Dolfin, the ballroom"), "building mansion");
  assert.equal(at("Palazzo Moro", "town"), "building mansion");
  assert.equal(at("Rail-yard warehouse, Back of the Yards", "metropolis"), "building warehouse");
  assert.equal(
    at("The Blue Lantern, Near North Side", "metropolis", "The Blue Lantern is a speakeasy."),
    "building speakeasy",
  );
  assert.equal(at("Alley behind the rail-yard warehouse", "metropolis"), "street");
  assert.equal(at("A calle behind Ca' Dolfin, San Polo"), "street");
  assert.equal(at("Glassblowers' Bridge"), "street");
  assert.equal(at("Ponte de la Malvasia, behind Rialto"), "street");
  assert.equal(at("Campo Santo Stefano", "small_town"), "street");
  assert.equal(at("Venice", "metropolis"), "elsewhere");
  // an inn's sign told with the town's size is the inn (playtest N38, 2026-12-31)
  assert.equal(at("The Lantern", "metropolis"), "building by name");
  assert.equal(at("The Bell & Crown", "metropolis"), "building by name");
  assert.equal(at("Murano", "small_town"), "elsewhere");
}

// An inn whose name says no kind is gone into by its name, and its common room says it is an inn.
{
  const told = townTold(
    '[place: name="Lantern & Plane" result="ok"][bg: a low-beamed common room, smoke-blackened rafters] It smells of wet wool.',
    "We step into the Lantern & Plane and ask the oldest people we can find there.",
  );
  assert.ok(isEnteredByName(told, ["Verrowdale"]));
  assert.equal(told.kind, "inn");
}

// A place told in a reply that led straight into a fight is followed after it, once.
{
  const turns = [
    { key: "a", reply: '[place: name="Loop" result="ok"] Snow.' },
    { key: "b", reply: '[place: name="North Branch riverbank" result="ok"] It comes out of the trees.' },
    { key: "c", reply: "The fight begins." },
  ];
  assert.equal(townTold(placeMissed(turns, "a")!, "").place, "North Branch riverbank");
  assert.equal(placeMissed(turns, "b"), undefined);
  assert.equal(placeMissed(turns, undefined), undefined);
}

// A door of a building is that building; and which turn was followed is kept over a reload.
assert.deepEqual(townTold("Snow.", "We walk to the warehouse door on Goose Island.").toward, ["warehouse"]);
{
  const kept = new Map<string, string>();
  const before = globalThis.localStorage;
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (key: string) => kept.get(key) ?? null, setItem: (key: string, to: string) => kept.set(key, to) },
  });
  assert.equal(followedTurns.has("one"), false);
  followedTurns.set("one", "turn-1");
  assert.equal(followedTurns.get("one"), "turn-1");
  assert.equal(followedTurns.get("two"), undefined);
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: before });
}

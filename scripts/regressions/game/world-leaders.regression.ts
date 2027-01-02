/**
 * The setting's own leaders and keepers, in every setting (the owner, 2027-01-02: lorebooks that list the leaders of
 * kingdoms and the like, and other posts such as the pastor of the church or the owner of the tavern).
 *
 *   - Every kit has a kind of group for a house of worship and one for an inn or tavern, so the lore's church and
 *     tavern are never left out of the world.
 *   - A group the setting gives a leader is led by them in the world's past and present; the world never makes up
 *     another in their place, and nobody steps down on their own in play.
 *   - The people the setting names live in the group's seat (a realm's in its capital) with the work the group gives
 *     them; a church or tavern's people work in a house of its name in the town, furnished as what it is.
 *   - They look as the setting describes them, to the Game Master and in 3D.
 *   - The Game Master hears the leader and named members.
 */
import assert from "node:assert/strict";

import {
  worldBriefWithLorePeople,
  worldHeldLinesAt,
  worldTownHeld,
  WORLD_STARTER_KITS,
  checkWorldBrief,
  compileGameWorld,
  parseWorldKit,
  worldCast,
  worldGroupHouse,
  worldHistory,
  worldOverviewPromptText,
  worldPersonSheet,
  worldPresent,
  worldRoleHinted,
  worldToldFoes,
  worldToldPersonNamed,
  worldFightTemperamentHinted,
  worldHabitsOf,
  worldTown,
  worldTownWhere,
  type GameWorld,
  gameWorldFromSnapshot,
  worldSnapshot,
  worldSnapshotWithBrief,
} from "../../../packages/shared/src/index.js";

const RULER = "Queen Maren Ostrava";
const COUNSEL = "Lord Tobin Vael";
const PASTOR = "Father Aldo Brenn";
const OWNER = "Old Meg Harlan";
const HAND = "Pip Sorrel";

// Titles and the lore's words say what a named member does.
for (const [name, look, role] of [
  ["Dr. Hong", "a virologist hunting a cure", "scientist"],
  ["Dr. Hong", undefined, "doctor"],
  ["CPT Andrés Hartley", undefined, "captain"],
  ["Sgt. Ruiz", "a former marine", "sergeant"],
  ["MSGT Cole", undefined, "sergeant"],
  ["1Lt Park", undefined, "lieutenant"],
  ["SN Ortiz", undefined, "sailor"],
  ["Jo Park", "keeps the trucks running as the group's mechanic", "mechanic"],
  ["General Store Sam", undefined, undefined],
  ["Mara", "quiet, keeps to herself", undefined],
  ["Daniela Lopes", "social butterfly, athletic, Haven's best scavenger", "scavenger"],
] as const)
  assert.equal(worldRoleHinted(name, look), role, `${name}: hinted role`);

// A told day read into hours (the owner, 2027-01-02: a lore description should shape the schedule).
const ANCHOR = [{ id: "w1", name: "The Rusty Anchor" }];
for (const [text, want] of [
  [
    "up before dawn to pray; spends every evening at the Rusty Anchor",
    { early: true, morning: "worship", evening: "w1" },
  ],
  ["works the night shift at the gate", { night: true }],
  ["a reclusive old hermit", { recluse: true, evening: "home" }],
  ["a drunkard", { evening: "tavern" }],
  ["never leaves the church", { stays: true }],
  ["lives in the old mill by the river", undefined],
  ["sleeps till noon, drinks at the tavern most nights", { late: true, evening: "tavern" }],
  ["a night owl who gambles till dawn", { owl: true }],
  ["a stout grey-haired woman in her sixties with an eyepatch", undefined],
  ["cocky; outgoing; friendly; usually stuck inside Haven's base", { stays: true }],
  ["usually not allowed to leave Vanguard's base", { stays: true }],
  ["imprisoned in the Snake Pit", { stays: true }],
] as const)
  assert.deepEqual(worldHabitsOf(text, ANCHOR), want, `habits of "${text}"`);

// How a lore person fights when hired: their personality first (the first trait that says), then their trade.
for (const [person, want] of [
  [{ role: "member of Haven", look: "nurse before the apocalypse" }, "supportive"],
  [{ role: "member of Haven", look: "nurse before the apocalypse", manner: "sarcastic, kind-hearted" }, "protective"],
  [{ role: "captain" }, "coordinated"],
  [{ role: "scientist of Haven", manner: "genius, uncoordinated, abrasive" }, "methodical"],
  [{ role: "scavenger of Haven" }, "opportunistic"],
  [{ role: "member of SERPENTES", look: "marine sergeant before", manner: "unhinged, violent, sadistic" }, "reckless"],
  [{ role: "leader of SERPENTES", manner: "ruthless, cunning, pragmatic" }, "cruel"],
  [{ role: "baker", temperament: "hot-tempered" }, "reckless"],
  [{ role: "baker", temperament: "hot-tempered", told: true }, undefined],
  [{ role: "loner", manner: "weary" }, undefined],
] as const)
  assert.equal(worldFightTemperamentHinted(person), want, `${JSON.stringify(person)} fights as ${want}`);

let kits = 0;
for (const input of WORLD_STARTER_KITS) {
  const parsed = parseWorldKit(input);
  assert.ok(parsed.ok, input.id);
  const kit = parsed.kit;
  const what = kit.id;
  const worship = kit.groupKinds.find((kind) => worldGroupHouse({ name: "", kind: kind.id }) === "worship");
  const drink = kit.groupKinds.find((kind) => worldGroupHouse({ name: "", kind: kind.id }) === "drink");
  assert.ok(worship, `${what}: a kind of group for a church or temple (${kit.groupKinds.map((k) => k.id).join(", ")})`);
  assert.ok(drink, `${what}: a kind of group for an inn or tavern (${kit.groupKinds.map((k) => k.id).join(", ")})`);
  const power = kit.groupKinds.find((kind) => !worldGroupHouse({ name: "", kind: kind.id }))!;
  const settlements = kit.layers.find((layer) => layer.settlements)!;
  const top = kit.layers[0]!;
  assert.notEqual(top.id, settlements.id, `${what}: a land above its settlements`);
  const biggest = kit.sizes.at(-1)!.id;
  const checked = checkWorldBrief(kit, {
    briefVersion: 1,
    premise: "x",
    places: [
      { name: "Aldmark", layer: top.id, tags: [] },
      { name: "Ashby", layer: settlements.id, parent: "Aldmark", size: biggest, tags: [] },
      {
        name: "Wending",
        layer: settlements.id,
        parent: "Aldmark",
        size: kit.sizes[Math.min(2, kit.sizes.length - 1)]!.id,
        tags: [],
      },
      { name: "Calder", layer: settlements.id, parent: "Aldmark", tags: [] },
    ],
    groups: [
      {
        name: "The Crown of Aldmark",
        kind: power.id,
        seat: "Aldmark",
        note: "rules the land",
        leader: RULER,
        members: [COUNSEL, "Dr. Elna Quill", "Dr. Ivo Venn", "Tam Orrin"],
        looks: [
          { name: COUNSEL, look: "a gaunt old lord", held: "a prisoner in the palace cells" },
          { name: "Dr. Elna Quill", look: "a wiry woman, the crown's biomedical scientist" },
          // (a trade told only as a job, never in the looks: a scientist all the same, not the doctor "Dr." hints)
          {
            name: "Dr. Ivo Venn",
            look: "a stooped man with ink-stained hands",
            job: "biomedical scientist before the war",
          },
          // (a prisoner's trade gives no room where they are held)
          { name: "Tam Orrin", look: "a thin young man", job: "nurse", held: "a prisoner in the palace cells" },
        ],
      },
      {
        name: "St. Brigid's",
        kind: worship.id,
        seat: "Wending",
        leader: PASTOR,
        looks: [
          {
            name: PASTOR,
            look: "a tall, thin young man with red hair and freckles",
            habits: "up before dawn to pray; spends every evening at the Rusty Anchor",
            manner: "gentle; devout; secretly doubts his faith",
          },
        ],
      },
      {
        name: "The Rusty Anchor",
        kind: drink.id,
        seat: "Wending",
        leader: OWNER,
        members: [HAND],
        looks: [
          { name: OWNER, look: "a stout grey-haired woman in her sixties with an eyepatch" },
          {
            name: HAND,
            look: "a skinny lad, the tavern's cook",
            habits: "sleeps in the back room and never leaves the inn",
            manner: "cocky, outgoing, friendly",
            wants: "hates kitchen duty and would rather be out hunting",
            kin: "grandson of Old Meg",
            ties: [{ name: OWNER, how: "grandmother" }],
            aka: ["Pipkin"],
            hire: true,
          },
        ],
      },
    ],
    loners: [
      {
        name: "TSgt Daisy Blake",
        seat: "Wending",
        look: "a tall, athletic woman with short blonde hair and blue eyes",
        manner: "independent, disciplined, jaded",
        wants: "refuses to join any group; insists on being called Blake",
        aka: ["Blake"],
      },
    ],
    placeNames: [
      {
        culture: kit.cultures[0]!.id,
        names: ["Ashby", "Wending", "Calder", "Ravel", "Brennock", "Sallow", "Dunmere", "Orrin", "Tamsk", "Vell"],
      },
    ],
  });
  assert.ok(checked.ok, `${what}: ${JSON.stringify(!checked.ok && checked)}`);
  assert.equal(checked.brief.groups.length, 3, `${what}: the lore's three groups are kept`);
  const inputs = { kit, seed: 101, grounding: "expand" as const, brief: checked.brief, generatorVersion: 9 };
  const world = { ...inputs, world: compileGameWorld(inputs) } as GameWorld;
  const place = (name: string) => world.world.places.find((each) => each.name === name)!;

  // Leaders as told, in the past and after two years of play.
  const history = worldHistory(world);
  assert.equal(history.leaders["The Crown of Aldmark"]?.name, RULER, `${what}: the realm's ruler is the lore's`);
  assert.equal(history.leaders["St. Brigid's"]?.name, PASTOR, `${what}: the church's priest is the lore's`);
  assert.equal(history.leaders["The Rusty Anchor"]?.name, OWNER, `${what}: the tavern's owner is the lore's`);
  const ledger = [{ at: "Calder" }, ...Array.from({ length: 26 }, () => ({ days: "28" }))] as unknown as Parameters<
    typeof worldPresent
  >[1];
  const present = worldPresent(world, ledger);
  for (const [group, leader] of [
    ["The Crown of Aldmark", RULER],
    ["St. Brigid's", PASTOR],
    ["The Rusty Anchor", OWNER],
  ])
    assert.equal(present.leaders[group]?.name, leader, `${what}: ${leader} still leads ${group} after two years`);

  // The people: the ruler and counsel in the capital, the pastor, owner and hand in Wending.
  const capital = worldCast(world, place("Ashby").id);
  const ruler = capital.find((each) => each.name === RULER);
  assert.ok(ruler, `${what}: ${RULER} lives in the capital`);
  assert.equal(ruler.group, "The Crown of Aldmark");
  assert.equal(ruler.sex, "woman", `${what}: a queen is a woman`);
  assert.ok(
    capital.some((each) => each.name === COUNSEL && each.group === "The Crown of Aldmark"),
    `${what}: ${COUNSEL} lives in the capital`,
  );
  const town = worldCast(world, place("Wending").id);
  const pastor = town.find((each) => each.name === PASTOR);
  const owner = town.find((each) => each.name === OWNER);
  assert.ok(
    pastor && owner && town.some((each) => each.name === HAND),
    `${what}: the church's and tavern's people live in Wending`,
  );
  assert.equal(pastor.sex, "man", `${what}: a father is a man`);
  // As the setting describes them: their looks told in place of drawn ones, and what they say of sex and age.
  assert.equal(owner.look, "a stout grey-haired woman in her sixties with an eyepatch", `${what}: the owner's looks`);
  assert.equal(owner.sex, "woman", `${what}: the owner is told as a woman`);
  assert.equal(owner.age, "old", `${what}: a woman in her sixties is old`);
  assert.ok(worldPersonSheet(kit, owner).includes("eyepatch"), `${what}: the Game Master hears her looks`);
  assert.ok(!worldPersonSheet(kit, owner).includes(owner.hair), `${what}: no drawn hair beside told looks`);
  assert.equal(worldToldPersonNamed(world, OWNER)?.id, owner.id, `${what}: she is found by name`);
  assert.equal(worldToldPersonNamed(world, PASTOR)?.look, "a tall, thin young man with red hair and freckles");
  assert.equal(new Set(town.map((each) => each.name)).size, town.length, `${what}: nobody drawn shares their names`);
  for (const drawn of [...town, ...capital].filter(
    (each) => ![RULER, COUNSEL, PASTOR, OWNER, HAND].includes(each.name),
  ))
    assert.ok(
      !/^(?:Maren|Tobin|Aldo|Meg|Pip)\b/.test(drawn.name.replace(/^\S+\s/, "")),
      `${what}: ${drawn.name} shares a told first name`,
    );
  // What the lore hints they do (the owner, 2027-01-02: "Dr. Hong" plays a scientist).
  assert.equal(town.find((each) => each.name === HAND)?.role, "cook at The Rusty Anchor", `${what}: the hand cooks`);
  assert.equal(capital.find((each) => each.name === COUNSEL)?.role, "member of The Crown of Aldmark");
  console.log(`${what}: ${ruler.role} / ${pastor.role} / ${owner.role}`);

  // Their houses in the town.
  const laid = worldTown(world, place("Wending").id);
  assert.ok(laid, `${what}: Wending has a town`);
  const church = laid.buildings.find((each) => each.name === "St. Brigid's");
  const tavern = laid.buildings.find((each) => each.name === "The Rusty Anchor");
  assert.ok(church?.people.includes(pastor.id), `${what}: the pastor works in St. Brigid's`);
  assert.ok(tavern?.people.includes(owner.id), `${what}: the owner works in The Rusty Anchor`);
  assert.equal(church.use, "worship", `${what}: St. Brigid's is furnished as a church`);
  assert.ok(
    tavern.use && /tavern|inn|cafe|restaurant/.test(tavern.use),
    `${what}: The Rusty Anchor is furnished as ${tavern.use}`,
  );

  // Their day as the lore tells it: the pastor up to pray before dawn and at the tavern of an evening; the hand never leaves
  // the inn; the owner, told no day, keeps a tavern's hours.
  const where = (id: string, hour: number) => worldTownWhere(laid, id, hour, 3);
  const hand = town.find((each) => each.name === HAND)!;
  assert.equal(where(pastor.id, 5.5), church.id, `${what}: the pastor prays before dawn`);
  assert.equal(where(pastor.id, 10), church.id, `${what}: the pastor works in the church by day`);
  assert.equal(where(pastor.id, 19), tavern.id, `${what}: the pastor spends the evening at the Anchor`);
  assert.equal(where(pastor.id, 23), laid.homeOf[pastor.id] ?? "square", `${what}: the pastor sleeps at home`);
  assert.equal(where(hand.id, 3), tavern.id, `${what}: the hand never leaves the inn`);
  assert.equal(where(owner.id, 15), tavern.id, `${what}: the owner keeps the tavern`);
  assert.ok(
    worldPersonSheet(kit, pastor).includes("their day: up before dawn"),
    `${what}: the Game Master hears his day`,
  );
  // Foes the setting names fight as who they are; other names are nobody of the setting's.
  const foes = worldToldFoes(world, ["Pipkin (wounded)", "TSgt Daisy Blake", "Viper"]);
  assert.deepEqual(
    foes.map(({ name, person, kind }) => [name, person.name, kind]),
    [
      ["Pipkin (wounded)", HAND, "human"],
      ["TSgt Daisy Blake", "TSgt Daisy Blake", "soldier"],
    ],
    `${what}: the setting's people among the foes`,
  );
  // A trait the lore calls secret is the Game Master's alone.
  assert.equal(pastor.manner, "gentle, devout", `${what}: the pastor's manner keeps no secret`);
  assert.equal(pastor.secret, "secretly doubts his faith", `${what}: the secret is kept apart`);
  assert.ok(worldPersonSheet(kit, pastor).includes("secret the player must find out in play: secretly doubts"));
  // How the lore says they behave and what they want: the Game Master plays them by it, never by a drawn temperament.
  const handSheet = worldPersonSheet(kit, hand);
  assert.ok(handSheet.includes("cocky, outgoing, friendly"), `${what}: the Game Master hears his manner`);
  assert.ok(!handSheet.includes(hand.temperament), `${what}: no drawn temperament beside a told one`);
  assert.ok(handSheet.includes("wants: hates kitchen duty"), `${what}: the Game Master hears what he wants`);

  // Kin, other names, captivity and work as told: no drawn household beside them.
  assert.equal(hand.family, "grandson of Old Meg", `${what}: the hand's kin as told`);
  assert.deepEqual(hand.ties, [`${OWNER} (grandmother)`], `${what}: the hand's ties`);
  assert.deepEqual(owner.ties, [`${HAND} (who calls them grandmother)`], `${what}: the owner learns of the tie`);
  assert.ok(worldPersonSheet(kit, owner).includes(`bound to ${HAND}`), `${what}: the Game Master hears the tie`);
  assert.equal(owner.family, undefined, `${what}: no drawn household for a told person`);
  assert.equal(worldToldPersonNamed(world, "Pipkin")?.id, hand.id, `${what}: found by another name`);
  assert.ok(hand.told && hand.hire && owner.told && !owner.hire, `${what}: only the hand looks for work`);
  const counsel = capital.find((each) => each.name === COUNSEL)!;
  assert.equal(counsel.held, "a prisoner in the palace cells", `${what}: the counsel is held`);
  assert.ok(worldPersonSheet(kit, counsel).includes("held captive: a prisoner"), `${what}: the Game Master knows`);
  const court = worldTown(world, place("Ashby").id);
  // A scientist of the crown gets a lab of the crown's where the capital has none.
  const quill = capital.find((each) => each.name === "Dr. Elna Quill")!;
  assert.equal(quill.role, "scientist of The Crown of Aldmark", `${what}: the doctor is a scientist`);
  const lab = court?.buildings.find((each) => each.people.includes(quill.id));
  assert.ok(
    lab && /laboratory$/.test(lab.name ?? "") && lab.about === "laboratory",
    `${what}: she works in ${lab?.name}`,
  );
  assert.equal(lab.use, "study", `${what}: the lab is furnished as a study`);
  // What the capital's buildings hold (the owner, 2027-01-02): the counsel in a cell where he is kept, by the crown; a lab
  // outside a zombie world holds no specimens unless the lore says so.
  const cell = court!.buildings
    .flatMap((each) => (each.held ?? []).map((held) => ({ each, held })))
    .filter(({ held }) => held.person === counsel.id);
  assert.equal(cell.length, 1, `${what}: the counsel is held in one building`);
  assert.deepEqual(
    [cell[0]!.held.hold, cell[0]!.held.by],
    ["cell", "The Crown of Aldmark"],
    `${what}: in a cell, by the crown`,
  );
  assert.equal(
    cell[0]!.each.id,
    court!.workOf[counsel.id] ?? court!.homeOf[counsel.id],
    `${what}: where his day keeps him`,
  );
  assert.equal(
    lab.held?.find((each) => each.hold === "cage")?.what,
    kit.id === "zombie_outbreak" ? "infected" : undefined,
    `${what}: a zombie world's lab holds an infected; another holds no specimens the lore never told`,
  );
  assert.ok(
    worldHeldLinesAt(world, place("Ashby").id).some((line) =>
      line.includes(`${COUNSEL}: held prisoner by The Crown of Aldmark`),
    ),
    `${what}: the Game Master hears it`,
  );
  if (kits === 0) {
    // the lore's words: a count and a creature, or none at all
    const town = {
      buildings: [{ ...lab, held: undefined }],
      people: [{ ...quill, told: true as const, habits: "keeps two caged wolves as test subjects" }],
    };
    assert.deepEqual(
      worldTownHeld(world, town).get(lab.id)?.[0],
      { kind: "creature", what: "wolves", count: 2, hold: "cage" },
      "two caged wolves",
    );
    town.people[0]!.habits = "keeps no test subjects, only samples in books";
    assert.equal(worldTownHeld(world, town).get(lab.id), undefined, "a lab the lore says holds none");
    // a zombie lore played with another kit: its premise makes the lab hold an infected all the same
    town.people[0]!.habits = "";
    const zombieLore = {
      ...world,
      brief: { ...world.brief, premise: "Seattle two years after the zombie outbreak" },
    } as GameWorld;
    assert.equal(
      worldTownHeld(zombieLore, town)
        .get(lab.id)
        ?.find((each) => each.hold === "cage")?.what,
      "infected",
      "a zombie premise in another kit",
    );
  }
  const venn = capital.find((each) => each.name === "Dr. Ivo Venn")!;
  assert.equal(venn.role, "scientist of The Crown of Aldmark", `${what}: a job told apart makes the trade`);
  assert.equal(venn.job, "biomedical scientist before the war", `${what}: the job is kept`);
  assert.ok(worldPersonSheet(kit, venn).includes("trade: biomedical scientist"), `${what}: the Game Master hears it`);
  assert.ok(lab.people.includes(venn.id), `${what}: he works in the same lab`);
  const tam = capital.find((each) => each.name === "Tam Orrin")!;
  const tamWork = court?.buildings.find((each) => each.id === court.workOf[tam.id]);
  assert.ok(!tamWork || tamWork.about !== "infirmary", `${what}: a held nurse gets no infirmary`);
  if (court)
    for (const hour of [3, 12, 19])
      assert.equal(
        worldTownWhere(court, counsel.id, hour, 3),
        court.workOf[counsel.id] ?? court.homeOf[counsel.id] ?? "square",
        `${what}: a prisoner stays put at ${hour}`,
      );

  // A loner the setting names lives in the town, in no group, as it describes her.
  const blake = worldToldPersonNamed(world, "Blake");
  assert.equal(blake?.name, "TSgt Daisy Blake", `${what}: the loner is found by her other name`);
  assert.equal(blake.placeId, place("Wending").id, `${what}: the loner lives in Wending`);
  assert.equal(blake.group, undefined, `${what}: the loner is in no group`);
  assert.equal(blake.role, "sergeant", `${what}: her title gives her role`);
  assert.equal(blake.sex, "woman", `${what}: she is told as a woman`);
  assert.ok(worldPersonSheet(kit, blake).includes("refuses to join any group"), `${what}: the Game Master hears it`);

  // What the Game Master hears.
  const overview = worldOverviewPromptText(world);
  assert.ok(
    overview.includes(`led by ${RULER}`) && overview.includes(COUNSEL),
    `${what}: the overview tells the ruler and counsel`,
  );
  assert.ok(
    overview.includes(`led by ${PASTOR}`) && overview.includes(`led by ${OWNER}`),
    `${what}: the overview tells the keepers`,
  );
  // The lore edited while the game is played: a person's description, a new member and a new loner reach the
  // world's people, and the groups and their leaders stay as the world's past has them.
  const edited = worldBriefWithLorePeople(world.brief, {
    groups: [
      {
        ...world.brief.groups.find((group) => group.name === "St. Brigid's")!,
        leader: "Someone Else",
        members: ["Sister Agna"],
        looks: [{ name: PASTOR, look: "a stooped old man with a white beard", manner: "stern; devout" }],
      },
    ],
    loners: [{ name: "Old Hessa", seat: "Calder", look: "a hermit in a grey shawl", wants: "to be left alone" }],
  });
  assert.deepEqual(edited.changed.sort(), [PASTOR, "Old Hessa", "Sister Agna"].sort(), `${what}: the edited people`);
  const churchNow = edited.brief.groups.find((group) => group.name === "St. Brigid's")!;
  assert.equal(churchNow.leader, PASTOR, `${what}: a leader the lore changes mid-game stays the world's`);
  assert.ok(churchNow.members?.includes("Sister Agna"), `${what}: a new member is added`);
  assert.equal(edited.brief.groups.length, 3, `${what}: no group is added or lost`);
  assert.ok(
    edited.brief.loners?.some((each) => each.name === "TSgt Daisy Blake"),
    `${what}: loners not read are kept`,
  );
  // A second reading names people by a short form of their name, rewords a line, and shortens where a prisoner is
  // held: nobody is added twice, and nothing the world had is lost (the laptop test, 2027-01-02).
  const crown = world.brief.groups.find((group) => group.name === "The Crown of Aldmark")!;
  const reread = worldBriefWithLorePeople(world.brief, {
    groups: [
      {
        ...crown,
        members: ["Quill", COUNSEL],
        looks: [
          { name: "Dr. Quill", look: "a wiry woman, the crown's biomedical scientist", aka: ["Dr. Elna Quill"] },
          { name: COUNSEL, look: "a gaunt old lord", held: "palace cells" },
        ],
      },
    ],
  });
  const crownNow = reread.brief.groups.find((group) => group.name === "The Crown of Aldmark")!;
  assert.deepEqual(crownNow.members, crown.members, `${what}: a short name adds no second member`);
  assert.equal(crownNow.looks?.length, crown.looks?.length, `${what}: a short name adds no second look`);
  assert.equal(
    crownNow.looks?.find((each) => each.name === COUNSEL)?.held,
    "a prisoner in the palace cells",
    `${what}: a shorter line keeps the longer one`,
  );
  assert.ok(!reread.changed.includes(COUNSEL), `${what}: a prisoner told the same way has not changed`);
  const reworld = { ...world, brief: edited.brief } as GameWorld;
  const pastorNow = worldToldPersonNamed(reworld, PASTOR);
  // A game kept as a snapshot shows the new reading too, not the people it froze when it was made.
  if (kits === 0) {
    const frozen = gameWorldFromSnapshot(worldSnapshotWithBrief(worldSnapshot(world), edited.brief));
    assert.ok(
      worldToldPersonNamed(frozen, PASTOR)?.look?.includes("white beard"),
      `${what}: the snapshot's people are drawn again`,
    );
    assert.ok(worldToldPersonNamed(frozen, "Old Hessa"), `${what}: a new loner reaches a snapshot game`);
  }
  assert.ok(pastorNow?.look?.includes("white beard"), `${what}: the new look reaches the person`);
  assert.equal(
    worldBriefWithLorePeople(edited.brief, { groups: [churchNow] }).changed.length,
    0,
    `${what}: reading the same lore again changes nothing`,
  );
  // Kin the lore orders by age keep that order, and kin words say a man or a woman (the laptop test, 2027-01-02).
  if (kits === 0) {
    const kinWorld = {
      ...world,
      brief: {
        ...world.brief,
        groups: world.brief.groups.map((group) =>
          group.name !== "The Rusty Anchor"
            ? group
            : {
                ...group,
                looks: [
                  { name: OWNER, look: "a stout woman in her twenties" },
                  { name: HAND, look: "a skinny figure with ink-stained hands", kin: "younger brother of " + OWNER },
                ],
              },
        ),
      },
    } as GameWorld;
    const [owner, hand] = [worldToldPersonNamed(kinWorld, OWNER)!, worldToldPersonNamed(kinWorld, HAND)!];
    const ages = ["young", "in their prime", "middle-aged", "old"];
    assert.ok(ages.indexOf(hand.age) <= ages.indexOf(owner.age), `${what}: a younger brother is not older`);
    assert.equal(hand.sex, "man", `${what}: "brother" says a man`);
  }
  // A group's base wins over its seat: its people live in the town it is based in, where its compound is drawn.
  const based = {
    ...world,
    brief: {
      ...world.brief,
      groups: world.brief.groups.map((group) =>
        group.name === "The Rusty Anchor" ? { ...group, base: "the Calder" } : group,
      ),
    },
  } as GameWorld;
  assert.equal(
    worldToldPersonNamed(based, OWNER)?.placeId,
    place("Calder").id,
    `${what}: the keeper lives at the base`,
  );
  kits++;
}
console.log(`world-leaders: ok (${kits} kits)`);

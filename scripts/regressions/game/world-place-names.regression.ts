/** Automatic setup names and generator compatibility, without a model, app server or real storage.
 * Storage and generation are boundaries; the writer, prompts, validators, compiler and world loader are real.
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { runNamedCases } from "../fixtures/named-cases.js";
import {
  WORLD_GENERATOR_VERSION,
  WORLD_STARTER_KITS,
  WORLD_SCALES,
  compileWorld,
  compileGameWorld,
  parseWorldKit,
  worldBriefSchema,
  worldOverviewPromptText,
  worldWhereYouAreText,
  worldGeneratorReads,
  type GameSetupConfig,
  type WorldBrief,
} from "../../../packages/shared/src/index.js";

const kits = WORLD_STARTER_KITS.map((raw) => {
  const parsed = parseWorldKit(raw);
  assert.ok(parsed.ok);
  return parsed.kit;
});
const kit = kits.find((one) => one.id === "high_fantasy")!;
const empty = () => worldBriefSchema.parse({ briefVersion: 1, premise: "A quiet year." });
const recipe = (brief = empty(), generatorVersion = WORLD_GENERATOR_VERSION) => ({
  seed: 213,
  generatorVersion,
  grounding: "expand" as const,
  brief,
});
const setup = (): GameSetupConfig => ({
  genre: "Fantasy",
  setting: "The city Cloud-Gate trades with the town Reedhaven.",
  tone: "Hopeful",
  difficulty: "normal",
  playerGoals: "Visit Reedhaven",
  gmMode: "standalone",
  rating: "sfw",
  partyCharacterIds: [],
  worldKit: kit,
  world: recipe(),
  activeLorebookIds: ["book"],
});
const rows = [
  { id: "tower", lorebookId: "other-book", name: "Ferenport", content: "Ferenport is a port town.", enabled: true },
  { id: "harbor", lorebookId: "book", name: "Istravel", content: "Istravel is a coastal city.", enabled: true },
  { id: "person", lorebookId: "book", name: "Mara", content: "Mara is a sailor, not a place.", enabled: true },
  { id: "disabled", lorebookId: "book", name: "Forbidden", content: "Forbidden is a town.", enabled: false },
];
const state = {
  requests: [] as Array<{ messages: Array<{ role: string; content: string }>; options: Record<string, unknown> }>,
  connections: [] as string[],
  fail: false,
  malformed: false,
  snapshot: null as unknown,
  logs: [] as unknown[][],
};
// regression-layout: source-path Bundle the real service entrypoints with in-memory I/O boundaries; no source-text assertions.
const requireShared = createRequire(new URL("../../../packages/shared/package.json", import.meta.url));
const root = fileURLToPath(new URL("../../../", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "place-names-"));
(globalThis as any).__placeNamesRegression = { state, rows };
const fixtures: Record<string, string> = {
  "game-generation-runtime.js": `
    const {state} = globalThis.__placeNamesRegression;
    export const GAME_SETUP_DEFAULT_OUTPUT_TOKENS = 8192;
    export const mergeStoredGenerationParameters = (a,b) => ({...a,...b});
    export const resolveConnection = async (_,id) => { state.connections.push(id); return {conn:{model:'game-model',provider:'custom'},baseUrl:'unused',defaultGenerationParameters:{reasoningEffort:'high'}}; };
    export const createGameMainProvider = async () => ({});
    export const gameGenOptions = (model, options, parameters) => ({...options,...parameters,model});
    export const runGameChatComplete = async (_,messages,options) => {
      state.requests.push({messages:structuredClone(messages),options});
      const names = messages[0].content.includes('Write place names');
      if (names && state.fail) throw new Error('offline');
      if (names && state.malformed) return {content:'not JSON'};
      if (!names) {
        const user = messages[1].content;
        const places = [];
        if (user.includes('[entry tower]')) places.push({name:'Ferenport',layer:'settlement',lore:['tower']});
        if (user.includes('[entry harbor]')) places.push({name:'Istravel',layer:'settlement',size:'city',lore:['harbor']});
        if (user.includes('Cloud-Gate')) places.push({name:'Cloud-Gate',layer:'settlement',size:'city',lore:['game-setup']});
        if (user.includes('Reedhaven')) places.push({name:'Reedhaven',layer:'settlement',size:'village',lore:['game-setup']});
        return {content:JSON.stringify({places})};
      }
      const culture = JSON.parse(messages[0].content.match(/Return only (.*)\\./)[1].replace('[...]','[]')).placeNames[0].culture;
      const syllables = ['Bral','Cev','Dun','Ef','Gor','Hes','Iv','Jor','Kel','Lum'];
      const pool = Array.from({length:40},(_,i) => culture + syllables[i%10] + ['a','en','is','or'][Math.floor(i/10)]);
      return {content:JSON.stringify({placeNames:[{culture,names:[...pool,'ISTRAVEL']}]})};
    };`,
  "connections.storage.js": `export const createConnectionsStorage = () => ({});`,
  "lorebooks.storage.js": `
    const {rows}=globalThis.__placeNamesRegression;
    export const createLorebooksStorage = () => ({
      listEntriesByLorebooks: async ids => rows.filter(r=>ids.includes(r.lorebookId)),
      withActiveSwipes: async rows => rows,
      listEligibleEntriesByIds: async ids => rows.filter(r=>r.enabled && ids.includes(r.id)),
    });`,
  "logger.js": `const {state}=globalThis.__placeNamesRegression; export const logger={warn(){},debug(){}}; export const logDebugOverride=(...args)=>state.logs.push(args);`,
  "output-token-limits.js": `export const clampGenerationMaxOutputTokens = x => x.maxTokens;`,
  "runtime-config.js": `export const getChatGenerationTimeoutMs = () => 1000;`,
  "initial-game-setup.js": `export const formatInitialGameGmConnectionError = () => ({statusCode:502,message:'offline'});`,
  "game-chat-records.js": `export const parseJSON = JSON.parse;`,
  "game-request-results.js": `export class GameRouteRefusal { constructor(status,body){this.status=status;this.body=body;} }`,
  "game-world-snapshots.storage.js": `const {state}=globalThis.__placeNamesRegression; export const createGameWorldSnapshotsStorage = () => ({get: async()=>state.snapshot, put:async(_,s)=>{state.snapshot=s;}});`,
};
const outfile = join(dir, "services.mjs");
await build({
  stdin: {
    contents: `export { createWorldWriting } from './packages/server/src/services/game/world-writing.service.ts'; export { loadGameWorld, saveGameWorldSnapshot } from './packages/server/src/services/game/game-world.service.ts';`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  platform: "node",
  format: "esm",
  outfile,
  plugins: [
    {
      name: "io-boundaries",
      setup(build) {
        build.onResolve({ filter: /.*/ }, (args) => {
          const name = args.path.split("/").at(-1)!;
          if (fixtures[name]) return { path: name, namespace: "fixture" };
          if (args.path === "@marinara-engine/shared")
            return { path: pathToFileURL(join(root, "packages/shared/src/index.ts")).href, external: true };
          if (args.path === "zod") return { path: pathToFileURL(requireShared.resolve("zod")).href, external: true };
          return undefined;
        });
        build.onLoad({ filter: /.*/, namespace: "fixture" }, (args) => ({
          contents: fixtures[args.path]!,
          loader: "js",
        }));
      },
    },
  ],
});
const { createWorldWriting, loadGameWorld, saveGameWorldSnapshot } = await import(pathToFileURL(outfile).href);
const writer = createWorldWriting({});
const reset = () => {
  state.requests.length = 0;
  state.connections.length = 0;
  state.logs.length = 0;
  state.fail = false;
  state.malformed = false;
  state.snapshot = null;
};
const enrich = (config = setup(), options = {}) =>
  writer.ensureWorldPlaceNames(
    config,
    {
      connectionId: "own-game-connection",
      generationParameters: { reasoningEffort: "medium" },
      debugMode: true,
      ...options,
    },
    () => new AbortController().signal,
  ) as Promise<WorldBrief>;
const compiled = (brief: WorldBrief) => compileWorld({ kit, ...recipe(brief) });

try {
  await runNamedCases([
    {
      name: "lore and player setup become fixed map places before model pools; GM sees compiled names",
      async run() {
        reset();
        const brief = await enrich();
        const world = compiled(brief);
        for (const name of ["Istravel", "Cloud-Gate", "Reedhaven"]) {
          const place = world.places.find((p) => p.name === name);
          assert.ok(place?.named, name);
          assert.equal(place.layer, "settlement");
        }
        assert.deepEqual(world.places.find((p) => p.name === "Istravel")?.lore, ["harbor"]);
        assert.ok(!world.places.some((p) => ["Mara", "Forbidden"].includes(p.name)));
        assert.ok(!state.requests[0]!.messages[1]!.content.includes("Forbidden"));
        assert.equal(state.requests.length, 1 + kit.cultures.length);
        assert.ok(state.connections.every((id) => id === "own-game-connection"));
        for (const request of state.requests.slice(1)) {
          assert.equal(request.options.reasoningEffort, "medium");
          assert.match(request.messages[0]!.content, /40 to 120/);
          assert.match(request.messages[1]!.content, /Istravel.*Cloud-Gate.*Reedhaven/);
        }
        assert.ok(state.logs.some((args) => args[0] === true && String(args.at(-1)).includes("Reserved names")));
        const pool = new Set(brief.placeNames.flatMap((group) => group.names));
        assert.ok(
          world.places.some((p) => pool.has(p.name)),
          "model names reach compiled places",
        );
        assert.ok(!pool.has("ISTRAVEL"));
        const game = { kit, ...recipe(brief), world: compileGameWorld({ kit, ...recipe(brief) }) };
        assert.match(worldOverviewPromptText(game), /Cloud-Gate/);
        const location = game.world.places.find((place) => place.name === "Reedhaven")!;
        assert.match(worldWhereYouAreText(game, { place: location }), /Reedhaven/);
        assert.ok(!location.lore?.includes("game-setup"), "setup text must not create a phantom lore entry link");
      },
    },
    {
      name: "selected lore entries work alone and alongside whole books",
      async run() {
        reset();
        const config = setup();
        config.activeLorebookIds = [];
        config.activeLorebookEntryIds = ["harbor"];
        assert.ok(compiled(await enrich(config)).places.some((p) => p.name === "Istravel"));
        reset();
        config.activeLorebookIds = ["book"];
        config.activeLorebookEntryIds = ["tower"];
        const combined = compiled(await enrich(config));
        assert.ok(combined.places.some((place) => place.name === "Istravel"));
        assert.ok(combined.places.some((place) => place.name === "Ferenport"));
      },
    },
    {
      name: "model error and malformed pools preserve canon and use unique seeded names",
      async run() {
        for (const failure of ["fail", "malformed"] as const) {
          reset();
          state[failure] = true;
          const brief = await enrich();
          assert.equal(brief.placeNames.length, 0);
          const world = compiled(brief);
          assert.ok(world.places.some((p) => p.name === "Istravel"));
          assert.equal(new Set(world.places.map((p) => p.name.toLowerCase())).size, world.places.length);
          assert.ok(world.places.every((p) => !/^(settlement|town|realm|province|quarter) \d/i.test(p.name)));
          assert.equal(state.requests.length, 1 + kit.cultures.length, "one pool call per culture, no retry");
        }
      },
    },
    {
      name: "all kit families and scales have deterministic unique fallback names, without moving terrain",
      run() {
        assert.equal(WORLD_GENERATOR_VERSION, 13);
        const exhausted = compiled({ ...empty(), placeNames: [{ culture: kit.cultures[0]!.id, names: ["Vellisar"] }] });
        assert.ok(exhausted.places.some((place) => place.name === "Vellisar"));
        assert.equal(new Set(exhausted.places.map((place) => place.name.toLowerCase())).size, exhausted.places.length);
        assert.ok(exhausted.places.every((place) => !/^(settlement|town|realm|province|quarter) \d/i.test(place.name)));
        for (const kit of kits)
          for (const scale of WORLD_SCALES) {
            const input = { kit: { ...kit, scale }, ...recipe() };
            const world = compileWorld(input);

            assert.equal(new Set(world.places.map((p) => p.name.toLowerCase())).size, world.places.length);
            assert.ok(world.places.every((p) => !new RegExp(`^${kit.layers[p.depth]!.label} \\d`).test(p.name)));
            if (scale === kit.scale) assert.deepEqual(compileWorld(input), world);
            // (the pirate islands are laid out as islands since generator 13)
            if (scale === kit.scale && kit.variant !== "pirate") {
              const old = compileWorld({ ...input, generatorVersion: 10 });
              assert.equal(old.ground, world.ground);
              assert.deepEqual(
                old.places.map((p) => p.at),
                world.places.map((p) => p.at),
              );
            }
            // Samurai Japan shares the wuxia family but names its places in Japanese
            if (kit.family === "wuxia" && kit.variant === "japanese") assert.doesNotMatch(world.places[0]!.name, /^(Qing|Yun|Bai|Long|Tian|Bei|Dong|Xi)[a-z]/);
            // Joseon Korea names its places in Korean (Pyeongnae, Geum-gol), not the wuxia kit's Chinese
            if (kit.family === "wuxia" && kit.variant === "korean") assert.match(world.places[0]!.name, /^(Han|Cheong|Dong|Seo|Nam|Buk|Song|Gyeong|Jeon|Hwa|Pyeong|Gang|An|Yang|Sin|Cheon|Geum|Baek)/);
            if (kit.family === "wuxia" && kit.variant !== "japanese" && kit.variant !== "korean")
              assert.match(
                world.places[0]!.name,
                /^(Qing|Yun|Bai|Jin|Long|Shan|Hai|Yue|Feng|Tian|Lin|Nan|Bei|Dong|Xi|He)/,
              );
            if (kit.id === "cyberpunk")
              assert.match(world.places[0]!.name, / (Ward|Block|District|Stack|Hub|Loop|Grid|Spire)$/);
            if (kit.id === "space_opera")
              assert.match(world.places[0]!.name, / (Station|Colony|Anchorage|Outpost|Relay|Haven|Array|Reach)$/);
          }
      },
    },
    {
      name: "legacy recipe and snapshot loads keep the committed pre-change world exactly",
      async run() {
        reset();
        assert.ok(worldGeneratorReads(10));
        const old = compileWorld({ kit, ...recipe(empty(), 10) });
        assert.equal(
          createHash("sha256").update(JSON.stringify(old)).digest("hex"),
          "35b83915dbd7d145a9042596f4727cf98f2d5b0facade4182f4b51557720080b",
        );
        const metadata = { gameWorld: recipe(empty(), 10), gameWorldKit: kit };
        const loaded = await loadGameWorld({}, "old-recipe", metadata);
        assert.deepEqual(loaded.world.places, old.places);
        await saveGameWorldSnapshot({}, "old-recipe", metadata);
        const saved = await loadGameWorld({}, "old-recipe", metadata);
        assert.deepEqual(saved.world.places, old.places);
        // Snapshot is authoritative even if metadata's seed changes.
        const changed = await loadGameWorld({}, "old-recipe", {
          ...metadata,
          gameWorld: { ...metadata.gameWorld, seed: 999 },
        });
        assert.deepEqual(changed.world.places, old.places);
      },
    },
    {
      name: "existing pools, old recipes, snapshots, edits, stories and strict worlds are preserved",
      async run() {
        for (const mode of ["pool", "legacy", "snapshot", "edits", "story"] as const) {
          reset();
          const config = setup();
          if (mode === "pool")
            config.world!.brief = { ...empty(), placeNames: [{ culture: kit.cultures[0]!.id, names: ["Vellisar"] }] };
          if (mode === "legacy") config.world!.generatorVersion = 10;
          if (mode === "edits") config.world!.edits = {} as any;
          if (mode === "story") config.story = {} as any;
          const brief = await enrich(config, { preserveWorld: mode === "snapshot" });
          assert.deepEqual(brief, config.world!.brief);
          assert.equal(state.requests.length, 0);
        }
        reset();
        const config = setup();
        config.world!.grounding = "strict";
        const brief = await enrich(config);
        assert.equal(state.requests.length, 1);
        assert.deepEqual(
          compileWorld({ kit, ...recipe(brief), strict: true })
            .places.filter((place) => place.named)
            .map((p) => p.name)
            .sort(),
          ["Cloud-Gate", "Istravel", "Reedhaven"].sort(),
        );
      },
    },
  ]);
} finally {
  delete (globalThis as any).__placeNamesRegression;
  rmSync(dir, { recursive: true, force: true });
}

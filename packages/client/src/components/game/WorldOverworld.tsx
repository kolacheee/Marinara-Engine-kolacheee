// ──────────────────────────────────────────────
// Game: the overworld (worldgen W8)
// The game's world drawn as a pixel overworld: its ground, ways and settlements, and the party, which
// walks from settlement to settlement along the world's ways. It runs on the game's clock as Pixelforge's
// world does: while it is in front and the game waits on the player, a game minute passes every five real
// seconds, and a walk passes its days. The next turn tells the Game Master where the party walked.
// ──────────────────────────────────────────────
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { OnlineShop, ShopGoods, ShopSell } from "./ShopCounter";
import { DoorOpen, Footprints, Hammer, MapPin, Skull, Sparkles, Tent, X } from "lucide-react";
import { useTranslation as useUiTranslation } from "react-i18next";
import { useSettingWords } from "../../hooks/use-setting-words";
import { toast } from "sonner";
import {
  worldSites,
  worldTrip,
  worldLinkBy,
  worldWayNeeds,
  type WorldTravelMeans,
  type GameWorld,
  type TilePack,
  type WorldPlace,
  environmentHeldCells,
  worldSeasonCells,
  worldWeatherBlocks,
  worldRoamGrid,
  worldRoamOpen,
  worldRoamSteps,
  worldGatherNodes,
  worldWaystones,
  worldWaystoneStep,
  worldWaystoneWords,
  worldWaystonesOpen,
  worldTransportLines,
  worldTransportTrip,
  worldTransportFare,
  worldHomeSaid,
  worldTripFare,
  worldMeansWithoutFares,
  WORLD_FARE_WAY,
  worldWayVehicle,
  worldRecipes,
  worldGoodsEffects,
  worldTownJobs,
  worldTownTaste,
  worldRichesTold,
  worldSpecialOrder,
  worldRecipesUnknown,
  worldOrderStacks,
  normalizeGameInventoryStacks,
  worldTownWork,
  worldSeenBits,
  worldPlaceReach,
  type WeatherType,
  type WorldSeason,
  gameLifeSkillKey,
  gameLifeSkillLevel,
  gameLifeSkillTeacher,
  gameRecipeWork,
  type GameLifeSkill,
} from "@marinara-engine/shared";
import {
  loadOverworldWeatherArt,
  overworldCellWeather,
  type OverworldWeatherArt,
  type OverworldWeatherScene,
  overworldWeatherIcon,
} from "./overworld-weather";
import {
  gameKeys,
  useDungeonEnter,
  useOverworld,
  useOverworldAct,
  type OverworldLevelUp,
  type OverworldState,
  useOverworldCraft,
  useOverworldRoam,
  useOverworldWalk,
  useOverworldWaystone,
  useOverworldHire,
  useSaveWorldBand,
} from "../../hooks/use-game";
import { chatKeys, useChat } from "../../hooks/use-chats";
import { useQueryClient } from "@tanstack/react-query";
import { useOverworldClock, type OverworldClockHandle } from "../../hooks/use-overworld-view";
import { useGameStateStore } from "../../stores/game-state.store";
import { OVERWORLD_TILE } from "../../lib/overworld-paint";
import { cn } from "../../lib/utils";
import { GAME_SECTION_CLASS } from "../../lib/chat-widget-colors";
import { useHd2dPrebuild } from "../../hooks/use-hd2d-prebuild";
import type { Overworld3dApi } from "../../lib/overworld3d/scene";
import { Overworld3dView } from "./Overworld3dView";

/** What the game screen can ask of the overworld: send the real time it has passed so far. */
export type WorldOverworldHandle = OverworldClockHandle;

interface WorldOverworldProps {
  chatId: string;
  game: GameWorld;
  tilePack?: TilePack | null;
  /** Changes after each turn, so where the party is is read again. */
  turnKey: string | null;
  /** The story is offering its choices over the map. */
  choosing?: boolean;
  /** The game's clock, as the chat has it. */
  time: { day: number; hour: number; minute: number } | null;
  /** The clock runs: the overworld is in front and the game waits on the player. */
  clockRunning: boolean;
  canWalk: boolean;
  /** Opens the town the party is in (worldgen W8b). */
  onEnterTown?: () => void;
  /** The weather where the party is, as the chat has it (a scene may have set it); drawn over its block. */
  partyWeather?: WeatherType | null;
  /** Weather drawn on the map (the player's weather effects setting). */
  weatherEffects?: boolean;
  handleRef?: MutableRefObject<WorldOverworldHandle | null>;
  /** Sends a player turn (free roaming: a meeting in the wild is told, and fought, at once). */
  onSendTurn?: (text: string) => void;
}

type Point = { x: number; y: number };

/** Cells a second the party walks on screen, and the shortest and longest a walk is shown for. */
const WALK_CELLS_PER_SECOND = 6;
const WALK_SHORTEST_MS = 1200;
const WALK_LONGEST_MS = 6000;
/** The days of the story a second of walking takes by the keys, and when the party walks itself into a town. */
const ROAM_DAYS_A_SECOND = 0.06;
const WALK_IN_DAYS_A_SECOND = 0.2;
const daysOfFood = (supplies: OverworldState["supplies"]) => {
  const food = supplies?.find((supply) => supply.use === "day" && supply.perUse);
  return food?.perUse ? food.held / food.perUse : null;
};

const centre = (place: WorldPlace): Point => ({
  x: place.at.x * OVERWORLD_TILE + OVERWORLD_TILE / 2,
  y: place.at.y * OVERWORLD_TILE + OVERWORLD_TILE / 2,
});

/** The Danger view's bands, lowest foe level and colour: the same steps as overworld3d/danger.js draws. */
const DANGER_KEY: ReadonlyArray<readonly [number, readonly [number, number, number]]> = [
  [1, [70, 170, 90]],
  [5, [190, 190, 70]],
  [10, [220, 140, 50]],
  [16, [200, 70, 60]],
  [24, [150, 70, 170]],
];

export function WorldOverworld({
  chatId,
  game,
  tilePack,
  turnKey,
  choosing,
  time,
  clockRunning,
  canWalk,
  onEnterTown,
  handleRef,
  partyWeather = null,
  weatherEffects = true,
  onSendTurn,
}: WorldOverworldProps) {
  const { t: localizeUi } = useUiTranslation();
  const { t, i18n } = useSettingWords();
  const { data: overworld } = useOverworld(chatId, turnKey, true);
  // supplies gone: none held and a use already missed (the map's warning), and what a rest would want and lacks
  const outOf = (overworld?.supplies ?? [])
    .filter((supply) => supply.held === 0 && supply.short > 0)
    .map((supply) => supply.label);
  const restOut = (overworld?.supplies ?? [])
    .filter((supply) => supply.held === 0 && (supply.use === "rest" || supply.use === "day"))
    .map((supply) => supply.label);
  const walkMutation = useOverworldWalk();
  const roamMutation = useOverworldRoam();
  // Who does the gathering and crafting (life skills): the one picked, or whoever is best at each task.
  const [askedWorker, setAskedWorker] = useState("");
  const workers = overworld?.workers ?? [];
  // (someone picked who has since gone to the reserve is no longer asked)
  const worker = workers.some((each) => each.name === askedWorker) ? askedWorker : "";
  const makerOf = (skill: GameLifeSkill) => {
    const levelled = workers.map((each) => ({ name: each.name, level: gameLifeSkillLevel(each.skills[skill]) }));
    const maker =
      levelled.find((each) => each.name === worker) ??
      levelled.reduce<(typeof levelled)[number] | undefined>(
        (best, each) => (best && best.level >= each.level ? best : each),
        undefined,
      );
    if (!maker) return undefined;
    const book = Object.fromEntries(workers.map((each) => [gameLifeSkillKey(each.name), each.skills]));
    const names = workers.map((each) => each.name);
    return { ...maker, teacher: gameLifeSkillTeacher(book, maker.name, names, skill)?.name };
  };
  const tellLevel = useCallback(
    (up?: OverworldLevelUp) => {
      if (up)
        toast.success(
          t("game.overworld3d.levelUp", {
            name: up.name,
            skill: t(`game.lifeSkills.${up.skill}`),
            level: up.level,
          }),
        );
    },
    [t],
  );
  const actMutation = useOverworldAct();
  const stoneMutation = useOverworldWaystone();
  // Waystones (fork): the stone whose network panel is open (the one the party stands at).
  const [stoneAt, setStoneAt] = useState<string | null>(null);
  const craftMutation = useOverworldCraft();
  const { data: chatDetail } = useChat(chatId);
  const [craftOpen, setCraftOpen] = useState(false);
  // Danger view (region spawns, ported from the 2D map): the land's level bands over the map, and a band
  // editor on each settlement's card.
  const [dangerView, setDangerView] = useState(false);
  const [bandDraft, setBandDraft] = useState<{ place: string; low: string; high: string } | null>(null);
  const saveBand = useSaveWorldBand();
  const queryClient = useQueryClient();
  const enterMutation = useDungeonEnter();

  const containerRef = useRef<HTMLDivElement>(null);
  const walkChipRef = useRef<HTMLSpanElement>(null);
  /** The 3D scene's handle, once it is drawn, and the card's pin on it. */
  const [scene3d, setScene3d] = useState<Overworld3dApi | null>(null);
  const cardPinRef = useRef<HTMLDivElement | null>(null);
  /** The scene a walk's frames move the party in (a new one may be swapped in mid-walk, at nightfall). */
  const scene3dRef = useRef<Overworld3dApi | null>(null);
  scene3dRef.current = scene3d;
  const [selected, setSelected] = useState<string | null>(null);
  const [placesOpen, setPlacesOpen] = useState(false);
  /** Where the view looks, in world pixels; none: at the party. */
  const [walking, setWalking] = useState(false);
  const walkingRef = useRef(false);

  const { world, kit } = game;
  const byId = useMemo(() => new Map(world.places.map((place) => [place.id, place])), [world]);
  /** Where the party arrives, for the game's header: it named the town left behind until the next turn. */
  const placeNamed = useCallback(
    (id: string | null | undefined) => {
      const name = id ? byId.get(id)?.name : undefined;
      return name ? { location: name } : {};
    },
    [byId],
  );
  const here = overworld?.here ?? null;
  // HD-2D towns (fork): the cities near the party made ahead, so entering one is quick.
  useHd2dPrebuild(game, here, overworld?.walk?.to ?? null);
  const ruined = useMemo(() => new Set(overworld?.ruined ?? []), [overworld?.ruined]);
  // The world's sites (a cave, a mine, a ruin out in the world), gone to and into as settlements are.
  // A hidden site is not drawn or listed until the Game Master reveals it; a sealed one is, but closed.
  const hiddenKey = (overworld?.hidden ?? []).join(",");
  const siteIds = useMemo(() => {
    const hidden = new Set(hiddenKey ? hiddenKey.split(",") : []);
    return new Set(
      worldSites(game)
        .map((place) => place.id)
        .filter((id) => !hidden.has(id)),
    );
  }, [game, hiddenKey]);
  const sealed = (id: string) => overworld?.locked?.[id] === "sealed";
  // Fast travel only by what the party can take (fork): the server reads what it carries.
  const meansKey = overworld?.means?.join(",");
  const means = useMemo<WorldTravelMeans | null>(
    () => (meansKey === undefined ? null : { ways: new Set(meansKey ? meansKey.split(",") : []), kit: kit.travel }),
    [meansKey, kit],
  );
  // Settlements and sites nearest the party first, by the days the way takes; those no way reaches last.
  const settlements = useMemo(() => {
    const days = (place: WorldPlace) =>
      place.id === here ? -1 : here ? (worldTrip(game, here, place.id, means)?.days ?? Infinity) : 0;
    return world.places
      .filter((place) => place.rank !== undefined || siteIds.has(place.id))
      .map((place) => ({ place, days: days(place) }))
      .sort((a, b) => a.days - b.days || a.place.name.localeCompare(b.place.name));
  }, [game, here, means, siteIds, world]);

  // ── The clock (Pixelforge's): a game minute every five real seconds while the overworld waits ──
  const { flush } = useOverworldClock(chatId, clockRunning, () => walkingRef.current, handleRef);

  // The places the story holds at a season of their own (1.351): each cell drawn in its nearest place's.
  const seasonsKey = JSON.stringify(overworld?.seasons ?? {});
  const heldCells = useMemo(
    () => worldSeasonCells(game, JSON.parse(seasonsKey) as Record<string, WorldSeason>),
    [game, seasonsKey],
  );

  // ── The weather over the map (art round 16): each block's own, the Game Master's holds over it ──
  const [weatherArt, setWeatherArt] = useState<OverworldWeatherArt | null>(null);
  useEffect(() => {
    if (!weatherEffects) return;
    let live = true;
    void loadOverworldWeatherArt().then((art) => live && setWeatherArt(art));
    return () => {
      live = false;
    };
  }, [weatherEffects]);
  const weatherDay = time?.day;
  // Read again each quarter hour of the game's clock: the systems drift a few km in that time.
  const weatherHour = time ? time.hour + Math.floor(time.minute / 15) / 4 : undefined;
  const weatherBlocks = useMemo(
    () =>
      weatherEffects && weatherDay !== undefined && weatherHour !== undefined
        ? worldWeatherBlocks(game, weatherDay, weatherHour, heldCells)
        : null,
    [game, heldCells, weatherDay, weatherEffects, weatherHour],
  );
  const weathersKey = JSON.stringify(overworld?.weathers ?? {});
  const heldWeatherCells = useMemo(
    () => environmentHeldCells(game, JSON.parse(weathersKey) as Record<string, WeatherType>),
    [game, weathersKey],
  );

  // ── The view: where it looks, kept inside the world ──
  const homeAt = here ? byId.get(here) : undefined;
  // The weather where the party stands, in the corner: the sheet's 24 px icon drawn at twice its size.
  const weatherIcon =
    weatherArt && partyWeather ? weatherArt.frames[overworldWeatherIcon(partyWeather, time?.hour ?? 12)] : null;
  const weatherBadge = weatherArt && partyWeather && weatherIcon && (
    <div
      className="pointer-events-none flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 py-0.5 pl-1 pr-2.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md"
      data-component="WorldOverworld.Weather"
      role="status"
    >
      <span
        aria-hidden
        className="block shrink-0"
        style={{
          width: weatherIcon[2] * 2,
          height: weatherIcon[3] * 2,
          backgroundImage: `url(${weatherArt.image.src})`,
          backgroundPosition: `${-weatherIcon[0] * 2}px ${-weatherIcon[1] * 2}px`,
          backgroundSize: `${weatherArt.image.naturalWidth * 2}px ${weatherArt.image.naturalHeight * 2}px`,
          imageRendering: "pixelated",
        }}
      />
      {t(`game.combat.weather.type.${partyWeather}`)}
    </div>
  );
  // The walk's frames draw with the latest view (the screen may turn mid-walk) and stop with the overworld.
  const frameRef = useRef<number | null>(null);
  const arrivalRef = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      arrivalRef.current?.();
    },
    [],
  );

  /** Shows a settlement: chosen, and in view. */
  const choose = useCallback(
    (id: string | null) => {
      setSelected(id);
      const place = id ? byId.get(id) : undefined;
      if (place) scene3d?.glideTo(place.id);
    },
    [byId, scene3d],
  );
  // ── The 3D scene: where the party stands, which places a click picks, the chosen one and its card ──
  const roamAt = overworld?.at ?? null;
  useEffect(() => {
    // while the party roams, the scene is ahead of what the Engine last kept: it is not put back
    if (!scene3d || walkingRef.current || roamBusyRef.current || Date.now() - roamedRef.current < 3000) return;
    if (roamAt) {
      scene3d.setParty(roamAt.x, roamAt.y);
      scene3d.glideTo([roamAt.x, roamAt.y]);
      return;
    }
    if (!homeAt) return;
    const spot = scene3d.spotOf(homeAt.id) ?? [homeAt.at.x, homeAt.at.y];
    scene3d.setParty(spot[0], spot[1]);
    scene3d.glideTo(homeAt.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene3d, homeAt, roamAt?.x, roamAt?.y]);
  // ── Free roaming (3D): WASD steps sent to the Engine in batches, one at a time ──
  const canRoam = kit.scale !== "sector";
  const roamOptions = useMemo(() => {
    if (!canRoam) return null;
    const grid = worldRoamGrid(game);
    return {
      open: (x: number, y: number) => worldRoamOpen(game, { x, y }),
      road: (x: number, y: number) => {
        const [cx, cy] = [Math.round(x), Math.round(y)];
        return cx >= 0 && cy >= 0 && cx < grid.width && cy < grid.height && grid.road[cy * grid.width + cx] === 1;
      },
      // Cells a second. A cell is hours of walking, half a day on the biggest maps and three times that in the
      // mountains: a tap of a key was fourteen hours (Sonnet fantasy playtest, 2026-12-24). So the hours go by evenly.
      speed: (x: number, y: number, self: boolean) => {
        // what the Engine will charge for this ground: a town's streets are a cell an hour, not a day's road
        const step = worldRoamSteps(game, { x, y }, [{ x: x + 0.01, y }]);
        const days = "error" in step ? grid.perCell : step.days / 0.01;
        return Math.min(self ? 1.2 : 0.6, (self ? WALK_IN_DAYS_A_SECOND : ROAM_DAYS_A_SECOND) / days);
      },
    };
  }, [canRoam, game]);
  const roamBusyRef = useRef(false);
  const roamedRef = useRef(0);
  const roamQueueRef = useRef<Array<{ x: number; y: number }>>([]);
  const walkInRef = useRef<string | null>(null);
  /** The days of food as the walk last left them, to stop it at the last meal. */
  const roamFoodRef = useRef<number | null>(null);
  useEffect(() => {
    if (roamBusyRef.current) return;
    roamFoodRef.current = daysOfFood(overworld?.supplies);
  }, [overworld?.supplies, time]);
  const met = Boolean(overworld?.walk?.met);
  const roamHeld = met || !canWalk || walking;
  useEffect(() => scene3d?.haltRoam(roamHeld), [scene3d, roamHeld]);
  // Exploration: a light fog over the land the party has not seen (the Engine keeps what it has).
  const seen = overworld?.seen ?? null;
  useEffect(() => {
    if (!scene3d) return;
    scene3d.setSeen(world.width, world.height, seen ? worldSeenBits(seen, world.width, world.height) : null);
  }, [scene3d, seen, world.width, world.height]);
  const bands = overworld?.bands ?? null;
  const bandCells = bands?.cells ?? null;
  useEffect(() => {
    if (!scene3d) return;
    if (!dangerView || !bandCells || bandCells.length !== world.width * world.height) {
      scene3d.setDanger(world.width, world.height, null);
      return;
    }
    const levels = new Uint8Array(bandCells.length);
    for (let i = 0; i < bandCells.length; i++) levels[i] = parseInt(bandCells[i]!, 36) || 0;
    scene3d.setDanger(world.width, world.height, levels);
  }, [scene3d, dangerView, bandCells, world.width, world.height]);
  // Gathering (gameplay plan): the world's nodes, those taken shown bare until they grow back. A take is the
  // Engine's to resolve from data; the party's own spot goes with it, since its last steps may still be on the way.
  const takenKey = (overworld?.nodesTaken ?? []).join(",");
  const gatherNodes = useMemo(() => {
    if (!canRoam) return [];
    const taken = new Set(takenKey ? takenKey.split(",") : []);
    return worldGatherNodes(game).map((node) => ({ ...node, taken: taken.has(node.id) }));
  }, [canRoam, game, takenKey]);
  // On a star map the place the party is at is worked from the card (mined, salvaged, surveyed): no walking up to it.
  const orbitNode = useMemo(() => {
    if (canRoam || !here) return null;
    const place = game.world.places.find((each) => each.id === here);
    const node =
      place && worldGatherNodes(game).find((each) => Math.hypot(each.at.x - place.at.x, each.at.y - place.at.y) < 0.01);
    if (!node) return null;
    return { ...node, taken: (takenKey ? takenKey.split(",") : []).includes(node.id) };
  }, [canRoam, game, here, takenKey]);
  // Waystones (fork, waystones.ts): wild stones drawn among the nodes, lit once on the party's network.
  const attunedKey = (overworld?.waystones ?? []).join(",");
  const stoneNodes = useMemo(() => {
    if (!canRoam) return [];
    const attuned = new Set(attunedKey ? attunedKey.split(",") : []);
    return worldWaystones(game)
      .filter((stone) => !stone.town)
      .map((stone) => ({
        id: stone.id,
        kind: "waystone",
        at: stone.at,
        item: stone.name,
        lit: stone.known || attuned.has(stone.id),
      }));
  }, [attunedKey, canRoam, game]);
  const mapNodes = useMemo(() => [...gatherNodes, ...stoneNodes], [gatherNodes, stoneNodes]);
  const stonesOpen = useMemo(
    () => worldWaystonesOpen(game, attunedKey ? attunedKey.split(",") : []),
    [attunedKey, game],
  );
  const stoneAct = useCallback(
    async (target: string, to?: string) => {
      try {
        await flush();
        const spot = scene3dRef.current?.partyAt();
        const stoneTown = to ? worldWaystones(game).find((stone) => stone.id === to)?.town : undefined;
        const res = await stoneMutation.mutateAsync({
          chatId,
          target,
          ...(to ? { to } : {}),
          ...(spot ? { at: { x: spot[0], y: spot[1] } } : {}),
        });
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted, ...placeNamed(stoneTown) });
        if (to) {
          // the party is put down where the Engine now keeps it
          roamedRef.current = 0;
          setStoneAt(null);
          setSelected(null); // the card of the town left behind closes (it stayed until a reload)
          const dest = stonesOpen.find((stone) => stone.id === to);
          toast.success(t("game.overworld3d.waystoneWent", { name: dest?.name ?? "" }));
        } else {
          setStoneAt(target);
          const stone = worldWaystones(game).find((each) => each.id === target);
          if (stone && !stone.known && !(overworld?.waystones ?? []).includes(target))
            toast.success(t("game.overworld3d.waystoneAttuned", { name: stone.name }));
        }
      } catch (error) {
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      }
    },
    [chatId, flush, game, overworld?.waystones, placeNamed, stoneMutation, stonesOpen, t],
  );
  const onGather = useCallback(
    async (node: { id: string; kind?: string }) => {
      if (node.kind === "waystone") return stoneAct(node.id);
      try {
        await flush();
        const spot = scene3dRef.current?.partyAt();
        const res = await actMutation.mutateAsync({
          chatId,
          target: node.id,
          ...(worker ? { by: worker } : {}),
          ...(spot ? { at: { x: spot[0], y: spot[1] } } : {}),
        });
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted });
        toast.success(
          res.found
            ? t("game.overworld3d.gatheredFound", { count: res.count, item: res.item, found: res.found })
            : t("game.overworld3d.gathered", { count: res.count, item: res.item }),
          res.by ? { description: res.by } : undefined,
        );
        tellLevel(res.levelUp);
      } catch (error) {
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      }
    },
    [actMutation, chatId, flush, t, stoneAct, worker, tellLevel],
  );
  // What the party holds, by item name (all bags), for the recipes' counts.
  const stacks = useMemo(() => {
    const raw = (chatDetail?.metadata as Record<string, unknown> | string | undefined) ?? {};
    const meta = (typeof raw === "string" ? JSON.parse(raw || "{}") : raw) as Record<string, unknown>;
    return normalizeGameInventoryStacks(meta.gameInventory);
  }, [chatDetail?.metadata]);
  const held = useMemo(() => {
    const counts = new Map<string, number>();
    for (const stack of stacks)
      counts.set(stack.name.toLowerCase(), (counts.get(stack.name.toLowerCase()) ?? 0) + stack.quantity);
    return counts;
  }, [stacks]);
  // A ruleset's own recipes (1.870) where it declares any, else the setting's.
  const rulesetRecipes = overworld?.recipes;
  const allRecipes = useMemo(
    // (a star map too: the party rests and makes things aboard, and works the places it stops at for the inputs)
    () => rulesetRecipes ?? worldRecipes(game),
    [game, rulesetRecipes],
  );
  // The ones it knows how to make (market.ts); the rest are found, bought or taught.
  const { recipes, toFind } = useMemo(() => {
    const unknown = worldRecipesUnknown(
      allRecipes,
      stacks.map((stack) => stack.name),
    );
    // what the party has the goods for comes first, so a long list still opens on what it can make
    const ready = (recipe: (typeof allRecipes)[number]) =>
      recipe.inputs.every((input) => (held.get(input.item.toLowerCase()) ?? 0) >= input.count) ? 0 : 1;
    const known = allRecipes.filter((recipe) => !unknown.includes(recipe)).sort((a, b) => ready(a) - ready(b));
    return { recipes: known, toFind: unknown.length };
  }, [allRecipes, held, stacks]);
  // What the made goods do (world data, as the item names are).
  const goodsEffects = useMemo(() => worldGoodsEffects(game), [game]);
  // The gathering orders the town the party stands in posts this week (gather.ts).
  const today = time?.day ?? null;
  const townJobs = useMemo(
    () => (selected && selected === here && today !== null ? worldTownJobs(game, selected, today) : []),
    [canRoam, game, here, selected, today],
  );
  // What a settlement's land is rich and poor in, of what can be found near it (riches.ts).
  const landTold = useMemo(() => {
    const place = selected && world.places.find((each) => each.id === selected);
    if (!place || place.rank === undefined) return [];
    const near = worldGatherNodes(game).filter(
      (node) => Math.hypot(node.at.x - place.at.x, node.at.y - place.at.y) <= 8,
    );
    return worldRichesTold(game, place.at, new Set(near.map((node) => node.item)));
  }, [game, selected, world]);
  // What that town wants and has plenty of this season, and its special order for a made thing (market.ts).
  // "Short of drops, flares and lamps, and pays well for them", not "drops, flares, lamps, and pays well for it"
  const tasteList = (goods: string[]) =>
    new Intl.ListFormat(i18n.resolvedLanguage ?? i18n.language, { type: "conjunction" }).format(goods);
  const townTaste = useMemo(
    () => (selected && selected === here && today !== null ? worldTownTaste(game, selected, today, allRecipes) : null),
    [allRecipes, game, here, selected, today],
  );
  const townOrder = useMemo(
    () =>
      selected && selected === here && today !== null ? worldSpecialOrder(game, selected, today, allRecipes) : null,
    [allRecipes, game, here, selected, today],
  );
  // The day's paid shift in that town (gather.ts worldTownWork): an income besides the gathering orders.
  const townWork = useMemo(
    () => (selected && selected === here && today !== null ? worldTownWork(game, selected, today) : null), // on a sector map too (loop panel r2)
    [canRoam, game, here, selected, today],
  );
  // What the shift pays the party, near enough to choose by: the server pays each member the shift's rate in days
  // of food, and a night's rooms cost each half a day's (Codex playtest 21: a shift named its hours and no pay).
  const workPay =
    townWork && overworld?.lodging && overworld.fares
      ? worldHomeSaid(Math.max(1, Math.round(overworld.lodging.price * 2 * townWork.rate)), overworld.fares.family)
      : "";
  // the server takes on hands only from 6:00 to 17:00 (loop panel r3: the button stayed on at night)
  const workClosed = !!time && (time.hour < 6 || time.hour >= 17);
  const craft = useCallback(
    async (
      body:
        | { kind: "craft"; recipe: string; by?: string }
        | { kind: "camp"; rooms?: boolean }
        | { kind: "job"; job: string }
        | { kind: "work" }
        | { kind: "buy" | "order"; item: string; count: number }
        | { kind: "collect" }
        | { kind: "sell"; goods: string; count: number },
    ) => {
      try {
        await flush();
        const spot = scene3dRef.current?.partyAt();
        const res = await craftMutation.mutateAsync({
          chatId,
          body,
          ...(spot ? { at: { x: spot[0]!, y: spot[1]! } } : {}),
        });
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted });
        // A line that names who did it ("Aldric made 1 × Tent pegs at camp") takes no "The party" before it.
        toast.success(
          t(/^\p{Lu}/u.test(res.line) ? "game.overworld3d.doneBy" : "game.overworld3d.done", { what: res.line }),
        );
        tellLevel(res.levelUp);
        // set upon in the night: the Game Master is asked at once, as a roam's meeting is
        if (res.met) {
          setCraftOpen(false);
          onSendTurn?.(t("game.overworld.ambushTurn"));
        }
      } catch (error) {
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      }
    },
    [chatId, craftMutation, flush, onSendTurn, t, tellLevel],
  );
  // The weather over the 3D map, cell by cell as the 2D map drew it: holds, the party's own block, the blocks.
  const partyCell = roamAt ? [Math.floor(roamAt.x), Math.floor(roamAt.y)] : homeAt ? [homeAt.at.x, homeAt.at.y] : null;
  useEffect(() => {
    if (!scene3d) return;
    if (!weatherBlocks) return scene3d.setWeather(null);
    const { width, height } = world;
    const sky: OverworldWeatherScene = {
      width,
      height,
      blocks: weatherBlocks,
      held: heldWeatherCells,
      party: partyCell && partyWeather ? { x: partyCell[0]!, y: partyCell[1]!, weather: partyWeather } : null,
    };
    const types = Array.from({ length: width * height }, (_, i) =>
      overworldCellWeather(sky, i % width, Math.floor(i / width)),
    );
    scene3d.setWeather({ width, height, types });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the party's cell, not its array
  }, [scene3d, weatherBlocks, heldWeatherCells, partyWeather, world, partyCell?.[0], partyCell?.[1]]);
  const sendRoam = useCallback(async () => {
    if (roamBusyRef.current || !roamQueueRef.current.length) return;
    const path = roamQueueRef.current;
    roamQueueRef.current = [];
    roamBusyRef.current = true;
    roamedRef.current = Date.now();
    try {
      await flush();
      // the card's Walk in goes on through the night; a walk by the keys stops at nightfall
      const untilNight = !(walkInRef.current && scene3dRef.current?.walkingItself());
      const res = await roamMutation.mutateAsync({ chatId, path, untilNight });
      // the answer can come seconds later on a slow server: the scene is not put back to an older spot meanwhile
      roamedRef.current = Date.now();
      const snapshot = useGameStateStore.getState().current;
      if (snapshot?.chatId === chatId) useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted });
      for (const name of res.discovered ?? []) toast(t("game.overworld3d.discovered", { name }));
      const [foodWas, food] = [roamFoodRef.current, daysOfFood(res.supplyChips)];
      if (food !== null) roamFoodRef.current = food;
      const foodGone = foodWas !== null && foodWas >= 1 && food !== null && food < 1;
      if (res.met) {
        roamQueueRef.current = [];
        scene3dRef.current?.haltRoam(true, [res.at.x, res.at.y]);
        onSendTurn?.(t("game.overworld.ambushTurn"));
      } else if (res.nightfall || foodGone) {
        // Holding a key ran two days and all the food away with nothing said (Sonnet fantasy playtest, 2026-12-24).
        roamQueueRef.current = [];
        toast(t(foodGone ? "game.overworld3d.roamFoodGone" : "game.overworld3d.roamNight"));
        scene3dRef.current?.stopRoam([res.at.x, res.at.y]);
      } else if (!roamQueueRef.current.length) {
        // stopped by a place: its card, to go in
        // the town the card's Walk in was for, else the place the Engine says the party stopped by
        const aimed = walkInRef.current ? byId.get(walkInRef.current) : undefined;
        const near = aimed ?? (res.walk.to ? byId.get(res.walk.to) : undefined);
        const arrived = !!near && Math.hypot(near.at.x - res.at.x, near.at.y - res.at.y) <= worldPlaceReach(near);
        if (arrived || !scene3dRef.current?.walkingItself()) walkInRef.current = null;
        if (arrived && near) choose(near.id);
      }
    } catch (error) {
      // the Engine did not take the steps: the party goes back to where it last stood
      roamQueueRef.current = [];
      toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      await queryClient.invalidateQueries({ queryKey: gameKeys.overworld(chatId) });
      roamedRef.current = 0;
    } finally {
      roamBusyRef.current = false;
      roamedRef.current = Date.now();
    }
    if (roamQueueRef.current.length) void sendRoam();
    else {
      void queryClient.invalidateQueries({ queryKey: gameKeys.overworld(chatId) });
      void queryClient.invalidateQueries({ queryKey: chatKeys.detail(chatId) });
      void queryClient.invalidateQueries({ queryKey: ["game-company", chatId] });
    }
  }, [byId, chatId, choose, flush, onSendTurn, queryClient, roamMutation, t]);
  const onRoam = useCallback(
    (path: Array<[number, number]>) => {
      const points = path.map(([x, y]) => ({ x, y }));
      const queue = roamQueueRef.current;
      // a batch while one is on its way joins the next (its first point is the last one's end)
      roamQueueRef.current = queue.length ? [...queue, ...points.slice(1)] : points;
      if (roamQueueRef.current.length > 60) roamQueueRef.current = roamQueueRef.current.slice(-60);
      void sendRoam();
    },
    [sendRoam],
  );
  useEffect(() => scene3d?.setPickable(settlements.map(({ place }) => place.id)), [scene3d, settlements]);
  useEffect(() => {
    scene3d?.setSelected(selected);
    scene3d?.pin(cardPinRef.current, selected);
  }, [scene3d, selected]);
  const pick3d = useCallback(
    (id: string | null) => {
      if (walkingRef.current) return;
      if (id) choose(id === selected ? null : id);
      else setSelected(null);
    },
    [choose, selected],
  );

  // ── Walking ──
  const route = useMemo(
    () => (here && selected && selected !== here ? worldTrip(game, here, selected, means) : null),
    [game, here, means, selected],
  );
  // The fare a trip's public legs cost (worldTripFare, as the Engine charges it), and whether the purses hold it.
  const fares = overworld?.fares;
  const tripFare = route && fares ? worldTripFare(kit, route.legs, fares.everyday, fares.members ?? 1).fare : 0;
  const tripBroke = tripFare > 0 && fares?.purse !== undefined && fares.purse < tripFare;
  // The same trip by the party's own ways, paying no fare, where one makes it (Codex playtest 4).
  const footRoute = useMemo(
    () =>
      route && tripFare > 0 && here && selected
        ? worldTrip(game, here, selected, worldMeansWithoutFares(kit, means))
        : null,
    [game, here, kit, means, route, selected, tripFare],
  );
  // Transport lines for hire (fork): each line with an office here and at the chosen place, its days and fare.
  const hireMutation = useOverworldHire();
  const hireOptions = useMemo(() => {
    if (!here || !selected || selected === here) return [];
    return worldTransportLines(game).flatMap((line) => {
      const trip = worldTransportTrip(game, line, here, selected);
      if (!trip) return [];
      const fares = overworld?.fares;
      const fare = fares ? worldTransportFare(line, trip.days, fares.everyday) : 0;
      return [{ line, days: trip.days, fareSaid: fares && fare ? worldHomeSaid(fare, fares.family) : "" }];
    });
  }, [game, here, overworld?.fares, selected]);
  const hire = useCallback(
    async (line: string, to: string) => {
      try {
        await flush();
        const res = await hireMutation.mutateAsync({ chatId, line, to });
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId)
          useGameStateStore.getState().setGameState({ ...snapshot, time: res.formatted, ...placeNamed(to) });
        roamedRef.current = 0;
        setSelected(null);
        toast.success(t("game.overworld3d.hired", { name: byId.get(to)?.name ?? "" }));
      } catch (error) {
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
      }
    },
    [byId, chatId, flush, hireMutation, placeNamed, t],
  );
  // What the party would need to get there, when only its means close the way (a ship, a flying sword).
  const routeNeeds = useMemo(() => {
    if (route || !means || !here || !selected || selected === here) return undefined;
    const open = worldTrip(game, here, selected);
    const closed = open?.legs.find((leg) => !worldLinkBy(leg, means));
    return closed ? worldWayNeeds(kit, closed.way) : undefined;
  }, [game, here, kit, means, route, selected]);
  const startWalk = useCallback(
    async (to: string, onFoot?: boolean) => {
      if (!canWalk || walkingRef.current) return;
      // Under way from the first click, so a second one while the clock is sent starts nothing.
      walkingRef.current = true;
      await flush();
      let result;
      try {
        result = await walkMutation.mutateAsync({ chatId, to, ...(onFoot ? { onFoot } : {}) });
      } catch (error) {
        walkingRef.current = false;
        toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
        return;
      }
      // Along each leg's road where it is laid along the land (generator 8), else straight between places.
      const points: Array<{ x: number; y: number }> = [];
      result.route.path.forEach((id, index) => {
        const place = byId.get(id);
        if (!place) return;
        const before = index > 0 ? result.route.path[index - 1] : undefined;
        const link = before
          ? world.links.find(
              (each) => (each.from === before && each.to === id) || (each.from === id && each.to === before),
            )
          : undefined;
        if (link?.path) {
          const cells = link.from === id ? [...link.path].reverse() : link.path;
          for (const cell of cells.slice(1, -1))
            points.push({
              x: (cell % world.width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
              y: Math.floor(cell / world.width) * OVERWORLD_TILE + OVERWORLD_TILE / 2,
            });
        }
        // in 3D a place stands where the scene built it (a town's square), which may be off its cell's middle
        const spot = scene3d?.spotOf(id);
        points.push(
          spot ? { x: (spot[0] + 0.5) * OVERWORLD_TILE, y: (spot[1] + 0.5) * OVERWORLD_TILE } : centre(place),
        );
      });
      const lengths = points
        .slice(1)
        .map((point, index) => Math.hypot(point.x - points[index]!.x, point.y - points[index]!.y));
      const total = lengths.reduce((sum, length) => sum + length, 0);
      const duration = Math.min(
        WALK_LONGEST_MS,
        Math.max(WALK_SHORTEST_MS, (total / OVERWORLD_TILE / WALK_CELLS_PER_SECOND) * 1000),
      );
      const fromDay = time?.day ?? 1;
      const fromMinutes = time ? time.hour * 60 + time.minute : 8 * 60;
      walkingRef.current = true;
      setWalking(true);
      setSelected(null);
      scene3dRef.current?.follow(true);
      const started = performance.now();
      // The clock as the walk left it, shown once the party arrives (or the overworld closes first).
      arrivalRef.current = () => {
        arrivalRef.current = null;
        const snapshot = useGameStateStore.getState().current;
        if (snapshot?.chatId === chatId) {
          useGameStateStore
            .getState()
            .setGameState({ ...snapshot, time: result.formatted, ...placeNamed(result.walk.to) });
        }
      };
      const frame = (now: number) => {
        const progress = Math.min(1, (now - started) / duration);
        let along = progress * total;
        let at = points[0]!;
        for (let index = 0; index < lengths.length; index++) {
          const length = lengths[index]!;
          if (along <= length || index === lengths.length - 1) {
            const share = length === 0 ? 1 : Math.min(1, along / length);
            const [a, b] = [points[index]!, points[index + 1]!];
            at = { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share };
            break;
          }
          along -= length;
        }
        scene3dRef.current?.follow(true);
        scene3dRef.current?.setParty(at.x / OVERWORLD_TILE - 0.5, at.y / OVERWORLD_TILE - 0.5);
        if (walkChipRef.current) {
          const day = fromDay + Math.floor((fromMinutes + result.route.days * 24 * 60 * progress) / (24 * 60));
          walkChipRef.current.textContent = t("game.overworld.walking", { day });
        }
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(frame);
          return;
        }
        frameRef.current = null;
        walkingRef.current = false;
        setWalking(false);
        scene3dRef.current?.follow(false);
        arrivalRef.current?.();
      };
      frameRef.current = requestAnimationFrame(frame);
    },
    [byId, canWalk, chatId, flush, placeNamed, scene3d, t, time, walkMutation, world],
  );

  const tripText = (days: number) =>
    days < 1
      ? t("game.overworld.tripHours", { count: Math.max(1, Math.round(days * 24)) })
      : t("game.overworld.tripDays", { count: Math.round(days * 2) / 2 });
  const sizeLabel = (place: WorldPlace) =>
    kit.sizes.find((entry) => entry.id === place.size)?.label ?? place.size ?? "";
  const placeWords = (place: WorldPlace) =>
    siteIds.has(place.id)
      ? t("game.overworld.siteWords")
      : [sizeLabel(place), ...(ruined.has(place.id) ? [t("game.overworld.ruined")] : [])].join(", ");
  const walkedTo = overworld?.walk ? byId.get(overworld.walk.to) : undefined;
  // Said for a while after each walk, not for days of camping and work since (Sonnet village playtest, 2026-12-23).
  const walkKey = overworld?.walk ? JSON.stringify(overworld.walk) : null;
  const [walkTold, setWalkTold] = useState<string | null>(null);
  useEffect(() => {
    if (!walkKey || walking) return;
    const timer = setTimeout(() => setWalkTold(walkKey), 12_000);
    return () => clearTimeout(timer);
  }, [walkKey, walking]);
  // How the party went, when it was not on its own feet (Codex playtest 17: a paid rail trip said "Walked to
  // Kilbride"): the public lines it paid for and the means it owns (a motorcar, a ship), never a plain way.
  const walkedBy = useMemo(() => {
    const ridden = [...new Set(overworld?.walk?.ways ?? [])]
      .map((id) => kit.travel.find((way) => way.id === id))
      .filter((way) => way && (way.needs?.length || WORLD_FARE_WAY.test(`${way.id} ${way.label}`)));
    return ridden.map((way) => way!.label).join(", ");
  }, [kit, overworld?.walk?.ways]);
  const chosen = selected ? byId.get(selected) : undefined;

  return (
    <>
      <div
        ref={containerRef}
        className="absolute inset-0 z-0 overflow-clip bg-black"
        role="region"
        aria-label={t("game.overworld.region")}
        data-component="WorldOverworld"
      >
        <Overworld3dView
          game={game}
          tilePack={tilePack}
          time={time}
          party={roamAt ?? (homeAt ? homeAt.at : null)}
          onApi={setScene3d}
          onPick={pick3d}
          roam={roamOptions}
          onRoam={onRoam}
          nodes={mapNodes}
          onGather={canRoam ? onGather : undefined}
          hidden={overworld?.hidden}
          ruined={overworld?.ruined}
          towns={overworld?.towns}
          townPlaced={overworld?.townPlaced}
        />
        {/* The settlements as buttons for the keyboard and screen readers (the 3D map is a picture to them):
          the same choice as a click on the map, the scene turning to each one focused. */}
        <ul className="sr-only" aria-label={t("game.overworld.region")}>
          {settlements.map(({ place }) => {
            const words = placeWords(place);
            return (
              <li key={place.id}>
                <button
                  type="button"
                  onClick={() => choose(selected === place.id ? null : place.id)}
                  onFocus={() => scene3d?.glideTo(place.id)}
                  aria-pressed={selected === place.id}
                  aria-label={
                    place.id === here && !walking
                      ? t("game.overworld.settlementHere", { name: place.name, size: words })
                      : t("game.overworld.settlement", { name: place.name, size: words })
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
      {/* Above the narration: the card, the places and what the walk is doing. Clicks pass between them. */}
      <div className="pointer-events-none absolute inset-0 z-[25] overflow-clip" data-component="WorldOverworld.Chrome">
        {chosen && (
          <div
            // In 3D the scene keeps the card on the chosen place's spot each frame, standing above it.
            ref={cardPinRef}
            data-game-section="world-card"
            className={cn(
              GAME_SECTION_CLASS,
              "pointer-events-auto absolute z-10 max-h-[calc(100%-8rem)] w-64 -translate-x-1/2 overflow-y-auto rounded-xl border border-white/15 bg-black/80 p-3 text-xs text-white/85 shadow-xl backdrop-blur-md",
              "-translate-y-full",
            )}
            style={{ marginTop: -28 }}
            data-component="WorldOverworld.Card"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="break-words text-sm font-semibold text-white">{chosen.name}</div>
                <div className="text-white/55">{placeWords(chosen)}</div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded p-0.5 text-white/50 hover:text-white"
                aria-label={t("game.overworld.close")}
              >
                <X size={12} />
              </button>
            </div>
            {bands?.settlements[chosen.id] && !dangerView && (
              <div className="mt-1 text-white/55" data-component="WorldOverworld.BandChip">
                {t("game.overworld.bandTitle", {
                  low: bands.settlements[chosen.id]!.low,
                  high: bands.settlements[chosen.id]!.high,
                })}
              </div>
            )}
            {landTold.length > 0 && !dangerView && (
              <div className="mt-1 text-white/60" data-component="WorldOverworld.Land">
                {t("game.overworld3d.land", {
                  goods: landTold
                    .map((each) =>
                      t(`game.overworld3d.land_${each.amount}_${each.quality ?? "common"}`, { item: each.item }),
                    )
                    .join(", "),
                })}
              </div>
            )}
            {dangerView && bands?.settlements[chosen.id] && (
              <BandEditor
                band={bands.settlements[chosen.id]!}
                draft={bandDraft?.place === chosen.id ? bandDraft : null}
                onDraft={(low, high) => setBandDraft({ place: chosen.id, low, high })}
                saving={saveBand.isPending}
                onSave={(band) =>
                  saveBand.mutate(
                    { chatId, place: chosen.id, band, edits: game.edits as Record<string, unknown> | undefined },
                    {
                      onSuccess: () => {
                        setBandDraft(null);
                        void queryClient.invalidateQueries({ queryKey: gameKeys.overworld(chatId) });
                        toast.success(t("game.overworld.bandSaved", { name: chosen.name }));
                      },
                      onError: (error) =>
                        toast.error(
                          error instanceof Error && error.message ? error.message : t("game.overworld.bandSaveFailed"),
                        ),
                    },
                  )
                }
              />
            )}
            {chosen.id === here &&
            roamAt &&
            Math.hypot(chosen.at.x - roamAt.x, chosen.at.y - roamAt.y) > worldPlaceReach(chosen) ? (
              <>
                <div className="mt-2 text-white/60">
                  {t(canRoam ? "game.overworld.roamCloser" : "game.overworld3d.onTheWay")}
                </div>
                {/* loop panel r2: a step short of a town, nothing on the card took the party in but the keys */}
                {canRoam && (
                  <button
                    type="button"
                    disabled={roamHeld || !scene3d}
                    onClick={() => {
                      // To the place itself, which the Engine measures "at the town" from, not the middle of its drawn
                      // houses: those can lie past its reach (playtest, 2026-12-23: Walk into Longling ended "in the
                      // wild near Longling").
                      if (scene3d?.roamTo([chosen.at.x, chosen.at.y])) walkInRef.current = chosen.id;
                    }}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-700/80 px-3 py-1.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
                    data-component="WorldOverworld.WalkIn"
                  >
                    {t("game.overworld3d.walkIn", { name: chosen.name })}
                  </button>
                )}
              </>
            ) : chosen.id === here ? (
              <>
                <div className="mt-2 text-white/60">{t("game.overworld.here")}</div>
                {orbitNode && (
                  <button
                    type="button"
                    disabled={orbitNode.taken || actMutation.isPending}
                    onClick={() => void onGather(orbitNode)}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 font-semibold text-white/90 hover:bg-white/10 disabled:opacity-40"
                    data-component="WorldOverworld.OrbitTake"
                  >
                    {orbitNode.taken
                      ? t("game.overworld3d.orbitTaken")
                      : t(`game.overworld3d.orbit_${orbitNode.kind}`, { item: orbitNode.item })}
                  </button>
                )}
                {siteIds.has(chosen.id) && !canWalk && (
                  <p className="mt-2 text-xs text-white/60">{t("game.overworld3d.waitNarration")}</p>
                )}
                {siteIds.has(chosen.id) ? (
                  <button
                    type="button"
                    disabled={!canWalk || walking || enterMutation.isPending}
                    onClick={() =>
                      enterMutation.mutate(
                        { chatId, place: chosen.id },
                        {
                          onSuccess: () => setSelected(null),
                          onError: (error) =>
                            toast.error(
                              error instanceof Error && error.message ? error.message : t("game.overworld.enterFailed"),
                            ),
                        },
                      )
                    }
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    <DoorOpen size={13} />
                    {t("game.overworld.enter", { name: chosen.name })}
                  </button>
                ) : (
                  onEnterTown && (
                    <button
                      type="button"
                      disabled={walking}
                      onClick={onEnterTown}
                      className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      <DoorOpen size={13} />
                      {t("game.overworld.enter", { name: chosen.name })}
                    </button>
                  )
                )}
                {stonesOpen.some((stone) => stone.town === chosen.id) && (
                  <button
                    type="button"
                    disabled={walking || stoneMutation.isPending || roamHeld}
                    onClick={() => setStoneAt(`t${chosen.id}`)}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-sky-300/40 bg-sky-900/40 px-3 py-1.5 text-xs font-semibold text-sky-50 hover:bg-sky-900/70 disabled:opacity-40"
                    data-component="WorldOverworld.TownStone"
                  >
                    <Sparkles size={13} />
                    {t("game.overworld3d.waystoneUse", {
                      name: stonesOpen.find((stone) => stone.town === chosen.id)!.name,
                    })}
                  </button>
                )}
                {chosen.id === here && (overworld?.supplyShop?.length ?? 0) > 0 && (
                  <div className="mt-2 border-t border-white/10 pt-2" data-component="WorldOverworld.SupplyShop">
                    <div className="mb-1 flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-white/80">{t("game.overworld3d.supplyShop")}</span>
                      {overworld?.supplyPurse && (
                        <span className="text-[0.65rem] text-white/50">
                          {t("game.overworld3d.supplyPurse", { purse: overworld.supplyPurse.said })}
                        </span>
                      )}
                    </div>
                    {!canWalk && (
                      <p className="mb-1 text-[0.65rem] italic text-white/50">{t("game.overworld3d.waitNarration")}</p>
                    )}
                    <ShopGoods
                      overworld={overworld!}
                      held={held}
                      disabled={craftMutation.isPending || roamHeld}
                      waiting={canWalk ? undefined : t("game.overworld3d.waitNarration")}
                      onBuy={(item, count) => void craft({ kind: "buy", item, count })}
                    />
                    {(overworld?.shopBuys?.offers.length ?? 0) > 0 && (
                      <details className="mt-1.5" data-component="WorldOverworld.ShopSell">
                        <summary className="cursor-pointer font-semibold text-white/80">
                          {t("game.overworld3d.shopSellTitle")}
                        </summary>
                        <ShopSell
                          overworld={overworld!}
                          disabled={craftMutation.isPending || roamHeld}
                          waiting={canWalk ? undefined : t("game.overworld3d.waitNarration")}
                          onSell={(goods, count) => void craft({ kind: "sell", goods, count })}
                        />
                      </details>
                    )}
                    {overworld?.onlineShop && (
                      <details className="mt-1.5" data-component="WorldOverworld.OnlineShop">
                        <summary className="cursor-pointer font-semibold text-white/80">
                          {t("game.overworld3d.online.title")}
                        </summary>
                        <OnlineShop
                          overworld={overworld}
                          held={held}
                          disabled={craftMutation.isPending || roamHeld}
                          waiting={canWalk ? undefined : t("game.overworld3d.waitNarration")}
                          onOrder={(item, count) => void craft({ kind: "order", item, count })}
                          onCollect={() => void craft({ kind: "collect" })}
                        />
                      </details>
                    )}
                  </div>
                )}
                {townWork && (
                  <div
                    className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-2"
                    data-component="WorldOverworld.Work"
                  >
                    <span
                      className={
                        (overworld?.jobsDone ?? []).includes(townWork.id)
                          ? "text-white/40 line-through"
                          : "text-white/80"
                      }
                    >
                      {t("game.overworld3d.workShift", { label: townWork.label, hours: townWork.hours })}
                      {workPay && (
                        <span className="block text-white/55">{t("game.overworld3d.workPay", { pay: workPay })}</span>
                      )}
                      {(overworld?.jobsDone ?? []).includes(townWork.id) ? (
                        <span className="ml-1 inline-block no-underline">{t("game.overworld3d.workDone")}</span>
                      ) : (
                        workClosed && <span className="block text-white/55">{t("game.overworld3d.workHours")}</span>
                      )}
                    </span>
                    <button
                      type="button"
                      disabled={
                        (overworld?.jobsDone ?? []).includes(townWork.id) ||
                        workClosed ||
                        craftMutation.isPending ||
                        roamHeld
                      }
                      title={workClosed ? t("game.overworld3d.workHours") : undefined}
                      onClick={() => void craft({ kind: "work" })}
                      className="shrink-0 rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
                    >
                      {t("game.overworld3d.work")}
                    </button>
                  </div>
                )}
                {overworld?.lodging && selected === here && (
                  <div
                    className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-2"
                    data-component="WorldOverworld.Lodging"
                  >
                    <span className="text-white/80">
                      {overworld.lodging.home
                        ? t("game.overworld3d.lodgingHome", { home: overworld.lodging.home })
                        : t("game.overworld3d.lodging", { price: overworld.lodging.said })}
                    </span>
                    <button
                      type="button"
                      disabled={craftMutation.isPending || roamHeld}
                      onClick={() => void craft({ kind: "camp", rooms: true })}
                      className="shrink-0 rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
                    >
                      {overworld.lodging.home
                        ? t("game.overworld3d.restHome")
                        : overworld.supplyPurse !== undefined && overworld.supplyPurse.value < overworld.lodging.price
                          ? t("game.overworld3d.sleepRough")
                          : t("game.overworld3d.lodge")}
                    </button>
                  </div>
                )}
                {townJobs.length > 0 && (
                  <div className="mt-2 border-t border-white/10 pt-2" data-component="WorldOverworld.Jobs">
                    <div className="mb-1 font-semibold text-white/80">{t("game.overworld3d.jobs")}</div>
                    <ul className="flex flex-col gap-1">
                      {townJobs.map((job) => {
                        const have = held.get(job.item.toLowerCase()) ?? 0;
                        const done = (overworld?.jobsDone ?? []).includes(job.id);
                        return (
                          <li key={job.id} className="flex items-center justify-between gap-2">
                            <span className={done ? "text-white/40 line-through" : ""}>
                              {t("game.overworld3d.jobBring", { count: job.count, item: job.item, have })}
                              {overworld?.orderPays?.[job.id] && (
                                <span className="block text-white/55">
                                  {t("game.overworld3d.orderPay", { pay: overworld.orderPays[job.id] })}
                                </span>
                              )}
                            </span>
                            <button
                              type="button"
                              disabled={done || have < job.count || craftMutation.isPending || roamHeld}
                              onClick={() => void craft({ kind: "job", job: job.id })}
                              className="shrink-0 rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
                            >
                              {t("game.overworld3d.handIn")}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
                {townOrder &&
                  (() => {
                    const done = (overworld?.jobsDone ?? []).includes(townOrder.id);
                    const ready = !!worldOrderStacks(stacks, townOrder);
                    return (
                      <div className="mt-2 border-t border-white/10 pt-2" data-component="WorldOverworld.SpecialOrder">
                        <div className="mb-1 font-semibold text-white/80">{t("game.overworld3d.specialOrder")}</div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={done ? "text-white/40 line-through" : ""}>
                            {t("game.overworld3d.specialOrderLine", {
                              count: townOrder.count,
                              item: townOrder.item,
                              quality: t(
                                townOrder.quality === "masterwork"
                                  ? "game.overworld3d.orderMasterwork"
                                  : townOrder.quality === "fine"
                                    ? "game.overworld3d.orderFine"
                                    : "game.overworld3d.orderSound",
                              ),
                              day: townOrder.until,
                            })}
                            {overworld?.orderPays?.[townOrder.id] && (
                              <span className="block text-white/55">
                                {t("game.overworld3d.orderPay", { pay: overworld.orderPays[townOrder.id] })}
                              </span>
                            )}
                          </span>
                          <button
                            type="button"
                            disabled={done || !ready || craftMutation.isPending || roamHeld}
                            onClick={() => void craft({ kind: "job", job: townOrder.id })}
                            className="shrink-0 rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
                          >
                            {t("game.overworld3d.handIn")}
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                {townTaste && (townTaste.wants.length > 0 || townTaste.plenty.length > 0) && (
                  <div
                    className="mt-2 border-t border-white/10 pt-2 text-white/60"
                    data-component="WorldOverworld.Taste"
                  >
                    {townTaste.wants.length > 0 && (
                      <div>
                        {t("game.overworld3d.townWants", {
                          goods: tasteList(townTaste.wants),
                          count: townTaste.wants.length,
                        })}
                      </div>
                    )}
                    {townTaste.plenty.length > 0 && (
                      <div>
                        {t("game.overworld3d.townPlenty", {
                          goods: tasteList(townTaste.plenty),
                          count: townTaste.plenty.length,
                        })}
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : sealed(chosen.id) ? (
              <div className="mt-2 text-white/60">{t("game.overworld.sealed")}</div>
            ) : route ? (
              <>
                <div className="mt-2">{tripText(route.days)}</div>
                {/* a trip longer than the food carried says so before setting out: the outOf chip only shows once
                    the food has already run out on the road */}
                {(() => {
                  const food = overworld?.supplies?.find((supply) => supply.use === "day" && supply.perUse);
                  if (!food?.perUse) return null;
                  const fed = Math.floor(food.held / food.perUse);
                  if (fed >= Math.ceil(route.days)) return null;
                  return (
                    <div className="text-amber-200" data-component="WorldOverworld.FoodShort">
                      {t("game.overworld3d.foodShortTrip", {
                        count: fed,
                        food: food.label,
                        trip: tripText(route.days),
                      })}
                    </div>
                  );
                })()}
                <div className="text-white/55">
                  {(() => {
                    const ways = [
                      ...new Set(
                        route.legs.map((leg) => kit.travel.find((way) => way.id === leg.way)?.label ?? leg.way),
                      ),
                    ].join(", ");
                    // a way the world named with its own preposition ("on foot") is not said "By on foot" (Sonnet
                    // post-apocalyptic playtest, 2026-12-23)
                    return /^(on|by|via|aboard|in)\s/i.test(ways)
                      ? t("game.overworld.tripWays", { ways: ways.charAt(0).toUpperCase() + ways.slice(1) })
                      : t("game.overworld.tripBy", { ways });
                  })()}
                </div>
                {tripFare > 0 && overworld?.fares && (
                  <div
                    className={tripBroke ? "text-amber-200/90" : "text-white/55"}
                    data-component="WorldOverworld.Fare"
                  >
                    {t(tripBroke ? "game.overworld3d.tripFareBroke" : "game.overworld3d.tripFare", {
                      fare: worldHomeSaid(tripFare, overworld.fares.family),
                    })}
                  </div>
                )}
                <button
                  type="button"
                  disabled={!canWalk || walking || walkMutation.isPending || tripBroke}
                  onClick={() => void startWalk(chosen.id)}
                  className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                  <Footprints size={13} />
                  {/* A trip by a paid line or the party's own vehicle is ridden, not walked (Codex playtests 15 and
                      19: "Walk there" took the rail fare, and said so for a bought motorbike). */}
                  {(() => {
                    const ridden = [
                      ...new Set(
                        route.legs
                          .map((leg) => kit.travel.find((way) => way.id === leg.way))
                          .filter((way) => way && (way.needs?.length || WORLD_FARE_WAY.test(`${way.id} ${way.label}`)))
                          .map(
                            (way) =>
                              worldWayVehicle(
                                kit,
                                way!.id,
                                stacks.map((stack) => stack.name),
                              ) ?? way!.label,
                          ),
                      ),
                    ].join(", ");
                    if (tripFare > 0) return t("game.overworld3d.rideThere", { ways: ridden });
                    return ridden ? t("game.overworld3d.goBy", { ways: ridden }) : t("game.overworld.walk");
                  })()}
                </button>
                {footRoute && (
                  <button
                    type="button"
                    disabled={!canWalk || walking || walkMutation.isPending}
                    onClick={() => void startWalk(chosen.id, true)}
                    className="mt-1.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:bg-white/10 disabled:opacity-40"
                    data-component="WorldOverworld.OnFoot"
                  >
                    <Footprints size={13} />
                    {t("game.overworld3d.walkOnFoot", { time: tripText(footRoute.days) })}
                  </button>
                )}
              </>
            ) : routeNeeds ? (
              <div className="mt-2 text-white/60" data-component="WorldOverworld.Needs">
                {t("game.overworld.needsWay", { needs: routeNeeds })}
              </div>
            ) : (
              <div className="mt-2 text-white/60">{t("game.overworld.noWay")}</div>
            )}
            {chosen.id !== here && hireOptions.length > 0 && (
              <div className="mt-2 border-t border-white/10 pt-2" data-component="WorldOverworld.Hire">
                {hireOptions.map(({ line, days, fareSaid }) => (
                  <button
                    key={line.id}
                    type="button"
                    disabled={walking || hireMutation.isPending || roamHeld}
                    onClick={() => void hire(line.id, chosen.id)}
                    className="mt-1 flex w-full items-center justify-between gap-2 rounded-lg border border-white/20 px-2.5 py-1.5 text-left text-xs hover:bg-white/10 disabled:opacity-40"
                  >
                    <span className="font-semibold">{t("game.overworld3d.hireTake", { line: line.word })}</span>
                    <span className="text-white/60">
                      {fareSaid
                        ? t("game.overworld3d.hireCost", { days: tripText(days), fare: fareSaid })
                        : tripText(days)}
                    </span>
                  </button>
                ))}
                {/* Why pay for a slower ride (Codex playtest 21): nothing on the road meets a party in a line's care. */}
                <div className="mt-1 text-white/55">{t("game.overworld3d.hireSafe")}</div>
              </div>
            )}
          </div>
        )}

        {/* The places, nearest first: the same choice as the map, by keyboard or for a place off screen. */}
        {/* Only its own buttons take a press: the empty part of the column lay over the choices' close button. */}
        {/* Put aside while the story offers choices: its lists opened over them (company playtest, 2026-12-23). */}
        <div
          className={cn(
            "pointer-events-none absolute right-3 top-14 z-10 flex flex-col items-end gap-1.5 *:pointer-events-auto",
            choosing && "invisible",
          )}
        >
          {weatherBadge}
          {/* a supply that has run out, on the map itself: running short was only a line in the story */}
          {outOf.length > 0 && (
            <div
              className="whitespace-nowrap rounded-full bg-red-950/85 px-3 py-1 text-xs font-semibold text-red-100 shadow-lg"
              data-component="WorldOverworld.OutOf"
            >
              {t("game.overworld3d.outOf", { names: outOf.join(", ") })}
            </div>
          )}
          <button
            type="button"
            onClick={() => setPlacesOpen((open) => !open)}
            className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white"
            aria-expanded={placesOpen}
          >
            <MapPin size={13} />
            {t("game.overworld.places")}
          </button>
          {recipes.length > 0 && (
            <button
              type="button"
              onClick={() => {
                // fresh counts each time it opens (the inventory may have changed in another panel)
                if (!craftOpen) void queryClient.invalidateQueries({ queryKey: chatKeys.detail(chatId) });
                setCraftOpen((open) => !open);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white"
              aria-expanded={craftOpen}
            >
              <Hammer size={13} />
              {t("game.overworld3d.craft")}
            </button>
          )}
          {bands && (
            <button
              type="button"
              onClick={() => setDangerView((on) => !on)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-3 py-1.5 text-xs font-semibold text-white/85 shadow-lg backdrop-blur-md transition-colors hover:bg-black/80 hover:text-white",
                dangerView && "border-rose-400/60 text-rose-100",
              )}
              aria-pressed={dangerView}
              data-component="WorldOverworld.Danger"
            >
              <Skull size={13} />
              {t("game.overworld.danger")}
            </button>
          )}
          {/* what the wash means (Sonnet company playtest, 2026-12-23: no key said what the colours were) */}
          {bands && dangerView && (
            <div
              className="w-52 rounded-xl border border-white/15 bg-black/80 p-2 text-xs text-white/85 shadow-xl backdrop-blur-md"
              data-component="WorldOverworld.DangerKey"
            >
              <div className="mb-1 text-white/70">{t("game.overworld3d.dangerKey")}</div>
              {DANGER_KEY.map(([from, rgb], index) => {
                const next = DANGER_KEY[index + 1]?.[0];
                return (
                  <div key={from} className="flex items-center gap-2">
                    <span className="inline-block h-3 w-3 rounded-sm" style={{ background: `rgb(${rgb.join(",")})` }} />
                    {next
                      ? t("game.overworld3d.dangerLevels", { from, to: next - 1 })
                      : t("game.overworld3d.dangerLevelsUp", { from })}
                  </div>
                );
              })}
            </div>
          )}
          {stoneAt && (
            <div
              className="w-72 rounded-xl border border-sky-300/30 bg-black/80 p-2 text-xs text-white/85 shadow-xl backdrop-blur-md"
              data-component="WorldOverworld.Waystones"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-semibold text-sky-100">
                  {worldWaystones(game).find((stone) => stone.id === stoneAt)?.name ?? ""}
                </span>
                <button
                  type="button"
                  onClick={() => setStoneAt(null)}
                  className="rounded p-0.5 text-white/60 hover:bg-white/10 hover:text-white"
                  aria-label={t("game.overworld3d.waystoneClose")}
                >
                  <X size={12} />
                </button>
              </div>
              {stonesOpen.filter((stone) => stone.id !== stoneAt).length === 0 ? (
                <div className="text-white/55">{t("game.overworld3d.waystoneNone")}</div>
              ) : (
                <ul className="flex max-h-64 flex-col gap-1 overflow-y-auto">
                  {(() => {
                    // nearest first, each with its time and toll (a step costs hours by the distance and a toll)
                    const from =
                      stonesOpen.find((each) => each.id === stoneAt) ??
                      worldWaystones(game).find((each) => each.id === stoneAt);
                    const base = worldWaystoneWords(game)?.minutes ?? 60;
                    const fares = overworld?.fares;
                    return stonesOpen
                      .filter((stone) => stone.id !== stoneAt)
                      .map((stone) => ({
                        stone,
                        d: from ? Math.hypot(stone.at.x - from.at.x, stone.at.y - from.at.y) : 0,
                        step: from ? worldWaystoneStep(game, from.at, stone.at, base, fares?.everyday ?? 0) : null,
                      }))
                      .sort((a, b) => a.d - b.d);
                  })().map(({ stone, step }) => (
                    <li
                      key={stone.id}
                      className="flex items-center justify-between gap-2 rounded px-1 py-0.5 hover:bg-white/5"
                    >
                      <span className="min-w-0">
                        <span className="block">{stone.name}</span>
                        {step && (
                          <span className="block text-[0.65rem] text-white/50">
                            {tripText(step.minutes / (24 * 60))}
                            {step.toll && overworld?.fares
                              ? localizeUi("ui.characters.characterversionhistorypanel.value1", {
                                  value1: t("game.overworld3d.waystoneToll", {
                                    toll: worldHomeSaid(step.toll, overworld.fares.family),
                                  }),
                                })
                              : ""}
                          </span>
                        )}
                      </span>
                      <button
                        type="button"
                        disabled={stoneMutation.isPending || roamHeld}
                        onClick={() => void stoneAct(stoneAt, stone.id)}
                        className="shrink-0 rounded border border-sky-200/40 px-2 py-0.5 text-[0.65rem] hover:bg-sky-200/15 disabled:opacity-35"
                      >
                        {t("game.overworld3d.waystoneGo")}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {craftOpen && recipes.length > 0 && (
            <div
              className="w-72 rounded-xl border border-white/15 bg-black/80 p-2 text-xs text-white/85 shadow-xl backdrop-blur-md"
              data-component="WorldOverworld.Craft"
            >
              {(overworld?.supplies?.length ?? 0) > 0 && (
                <div className="mb-2 flex flex-wrap gap-1" data-component="WorldOverworld.Supplies">
                  {overworld!.supplies!.map((supply) => (
                    <span
                      key={supply.id}
                      title={supply.names.join(", ")}
                      className={`rounded border px-1.5 py-0.5 text-[0.65rem] ${
                        supply.short > 0 && supply.held === 0
                          ? "border-red-400/50 bg-red-900/40 text-red-100"
                          : supply.held === 0 || supply.short > 0
                            ? "border-amber-300/40 bg-amber-900/30 text-amber-100"
                            : "border-white/15 bg-white/5 text-white/80"
                      }`}
                    >
                      {supply.label} {supply.held}
                    </span>
                  ))}
                </div>
              )}
              {/* In a town with rooms to let the rest is taken there: the button says so and does it, rather than
                  sitting greyed with the price only in its hover title (playtest, 2026-12-23). */}
              <button
                type="button"
                disabled={craftMutation.isPending || roamHeld}
                onClick={() =>
                  void craft(canRoam && overworld?.lodging ? { kind: "camp", rooms: true } : { kind: "camp" })
                }
                className="mb-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-700/80 px-3 py-1.5 font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
              >
                <Tent size={13} />
                {canRoam && overworld?.lodging
                  ? overworld.lodging.home
                    ? t("game.overworld3d.restHome")
                    : overworld.supplyPurse !== undefined && overworld.supplyPurse.value < overworld.lodging.price
                      ? t("game.overworld3d.sleepRough")
                      : t("game.overworld3d.lodgeFor", { price: overworld.lodging.said })
                  : canRoam
                    ? t("game.overworld3d.camp")
                    : t("game.overworld3d.restAboard")}
              </button>
              {restOut.length > 0 && (
                <div className="-mt-1 mb-2 text-center text-[0.65rem] text-amber-200/90">
                  {t("game.overworld3d.campPoor", { names: restOut.join(", ") })}
                </div>
              )}
              {workers.length > 1 && (
                <label className="mb-2 flex items-center justify-between gap-2 text-[0.6875rem] text-white/70">
                  {t("game.overworld3d.worker")}
                  <select
                    value={worker}
                    onChange={(event) => setAskedWorker(event.target.value)}
                    className="min-w-0 flex-1 rounded border border-white/20 bg-black/60 px-1.5 py-0.5 text-white"
                    data-component="WorldOverworld.Worker"
                  >
                    <option value="">{t("game.overworld3d.workerBest")}</option>
                    {workers.map((each) => (
                      <option key={each.name} value={each.name}>
                        {each.name}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <ul className="flex max-h-[45vh] flex-col gap-1 overflow-y-auto">
                {recipes.map((recipe) => {
                  const work = gameRecipeWork(recipe);
                  const maker = makerOf(work.skill);
                  const enough = recipe.inputs.every(
                    (input) => (held.get(input.item.toLowerCase()) ?? 0) >= input.count,
                  );
                  return (
                    <li key={recipe.id} className="rounded-lg px-2 py-1.5 hover:bg-white/5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-white">
                          {recipe.output.count > 1
                            ? localizeUi("ui.game.worldoverworld.value1", { value1: recipe.output.count })
                            : ""}{" "}
                          {recipe.output.item}
                        </span>
                        <button
                          type="button"
                          disabled={!enough || craftMutation.isPending || roamHeld}
                          onClick={() =>
                            void craft({ kind: "craft", recipe: recipe.id, ...(worker ? { by: worker } : {}) })
                          }
                          className="rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
                        >
                          {t("game.overworld3d.make")}
                        </button>
                      </div>
                      <div className="text-[0.65rem] text-white/55">
                        {recipe.station === "camp"
                          ? t(canRoam ? "game.overworld3d.atCamp" : "game.overworld3d.atAboard")
                          : t("game.overworld3d.atWorkshop")}
                        {recipe.station === "camp" || recipe.station === "town" ? null : (
                          <> ({t(`game.company.station.${recipe.station}`)})</>
                        )}
                        {" · "}
                        {recipe.inputs
                          .map((input) => `${input.count} × ${input.item} (${held.get(input.item.toLowerCase()) ?? 0})`)
                          .join(", ")}
                      </div>
                      {maker && (
                        <div className="text-[0.65rem] text-white/55">
                          {t("game.overworld3d.maker", {
                            name: maker.name,
                            skill: t(`game.lifeSkills.${work.skill}`),
                            level: maker.level,
                          })}
                          {maker.teacher ? <> {t("game.lifeSkills.taught", { name: maker.teacher })}</> : null}
                        </div>
                      )}
                      {goodsEffects[recipe.output.item] && (
                        <div className="text-[0.65rem] italic text-white/45">{goodsEffects[recipe.output.item]}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
              {toFind > 0 && (
                <div className="mt-1.5 border-t border-white/10 pt-1.5 text-white/55">
                  {t("game.overworld3d.recipesToFind", { count: toFind })}
                </div>
              )}
            </div>
          )}
          {placesOpen && (
            <ul
              className="max-h-[45vh] w-60 overflow-y-auto rounded-xl border border-white/15 bg-black/80 p-1 text-xs text-white/85 shadow-xl backdrop-blur-md"
              aria-label={t("game.overworld.places")}
            >
              {settlements.map(({ place, days }) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => {
                      choose(place.id);
                      setPlacesOpen(false);
                    }}
                    className="flex w-full items-baseline justify-between gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-white/10"
                  >
                    {/* the kind beside the name (Sonnet company playtest, 2026-12-23: choosing where to go meant
                        opening each card to see a hamlet from a city) */}
                    <span className="min-w-0 break-words">
                      <span className="font-medium text-white">{place.name}</span>
                      {placeWords(place) ? (
                        <span className="ml-1 text-[0.625rem] text-white/50">{placeWords(place)}</span>
                      ) : null}
                    </span>
                    <span className="shrink-0 text-[0.625rem] text-white/50">
                      {place.id === here
                        ? t(
                            roamAt && Math.hypot(place.at.x - roamAt.x, place.at.y - roamAt.y) > worldPlaceReach(place)
                              ? "game.overworld3d.nearest"
                              : "game.overworld.youAreHere",
                          )
                        : Number.isFinite(days)
                          ? tripText(days)
                          : ""}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {walking && (
          <div className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            <span ref={walkChipRef} />
          </div>
        )}
        {!walking && met && (
          <div
            className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 max-w-[60%] -translate-x-1/2 rounded-full bg-red-950/80 px-3 py-1 text-center text-xs font-semibold text-white shadow-lg"
            role="status"
          >
            {t("game.overworld.ambushed")}
          </div>
        )}
        {!walking && !met && walkedTo && walkTold !== walkKey && (
          <div
            className="pointer-events-none absolute left-1/2 top-16 max-sm:top-28 z-10 max-w-[60%] -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 text-center text-xs text-white/85 shadow-lg"
            role="status"
          >
            {overworld?.walk?.by
              ? t("game.overworld3d.waystoneTold", { name: walkedTo.name })
              : overworld?.walk?.at &&
                  !(
                    walkedTo.rank !== undefined &&
                    Math.hypot(walkedTo.at.x - overworld.walk.at.x, walkedTo.at.y - overworld.walk.at.y) <=
                      worldPlaceReach(walkedTo)
                  )
                ? `${overworld.walk.days >= 1 / 24 ? `${t("game.overworld3d.roamedFor", { time: tripText(overworld.walk.days) })} ` : ""}${t("game.overworld.roamed", { name: walkedTo.name })}`
                : walkedBy
                  ? t("game.overworld3d.travelledBy", { name: walkedTo.name, ways: walkedBy })
                  : t("game.overworld.walked", { name: walkedTo.name })}
          </div>
        )}
      </div>
    </>
  );
}

/** A settlement's level band on the danger view's card: the band as it stands, where it came from, and the
 *  creator's own to set or take back (saved in the world's edits; the story's `[danger:]` band still wins). */
function BandEditor({
  band,
  draft,
  onDraft,
  saving,
  onSave,
}: {
  band: { low: number; high: number; from: "map" | "edit" | "story"; map: { low: number; high: number } };
  draft: { low: string; high: string } | null;
  onDraft: (low: string, high: string) => void;
  saving: boolean;
  onSave: (band: { low: number; high: number } | null) => void;
}) {
  const { t } = useSettingWords();
  const low = draft?.low ?? String(band.low);
  const high = draft?.high ?? String(band.high);
  const lowNumber = Math.round(Number(low));
  const highNumber = Math.round(Number(high));
  const valid =
    Number.isFinite(lowNumber) &&
    Number.isFinite(highNumber) &&
    lowNumber >= 1 &&
    highNumber <= 30 &&
    highNumber >= lowNumber;
  const from =
    band.from === "story"
      ? t("game.overworld.bandFromStory")
      : band.from === "edit"
        ? t("game.overworld.bandFromEdit")
        : t("game.overworld.bandFromMap");
  const input =
    "w-12 rounded border border-white/20 bg-black/40 px-1.5 py-0.5 text-center text-xs text-white outline-none focus:border-white/60";
  return (
    <div className="mt-2 rounded-lg border border-white/10 bg-white/5 p-2" data-component="WorldOverworld.Band">
      <div className="font-semibold text-white">
        {t("game.overworld.bandTitle", { low: band.low, high: band.high })}
      </div>
      <div className="text-white/55">{from}</div>
      {band.from === "story" && <div className="mt-1 text-white/55">{t("game.overworld.bandStoryNote")}</div>}
      <div className="mt-2 flex items-center gap-1.5">
        <label className="flex items-center gap-1 text-white/70">
          {t("game.overworld.bandLow")}
          <input
            type="number"
            min={1}
            max={30}
            value={low}
            onChange={(event) => onDraft(event.target.value, high)}
            onKeyDown={(event) => event.stopPropagation()}
            className={input}
          />
        </label>
        <label className="flex items-center gap-1 text-white/70">
          {t("game.overworld.bandHigh")}
          <input
            type="number"
            min={1}
            max={30}
            value={high}
            onChange={(event) => onDraft(low, event.target.value)}
            onKeyDown={(event) => event.stopPropagation()}
            className={input}
          />
        </label>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <button
          type="button"
          disabled={!valid || saving}
          onClick={() => onSave({ low: lowNumber, high: highNumber })}
          className="rounded-lg bg-[var(--primary)] px-2.5 py-1 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          {t("game.overworld.bandSave")}
        </button>
        {band.from === "edit" && (
          <button
            type="button"
            disabled={saving}
            onClick={() => onSave(null)}
            className="rounded-lg border border-white/20 px-2.5 py-1 text-xs text-white/80 hover:bg-white/10 disabled:opacity-40"
          >
            {t("game.overworld.bandReset", { low: band.map.low, high: band.map.high })}
          </button>
        )}
      </div>
    </div>
  );
}

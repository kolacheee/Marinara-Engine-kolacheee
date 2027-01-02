// ──────────────────────────────────────────────
// Game: the HD-2D town (fork). A settlement of a fantasy game opens as a walkable 3D town or city, made by
// the town generator (lib/hd2d) from the settlement's spec (worldTownHd2dSpec). The world's own town (its
// named places, hall, workplaces, homes and people) is placed on fitting 3D buildings; walking through a
// door is a town visit, told on the next turn as the 2D town's are, and a building the world never named
// is told by its own words. Where the party stands is kept with the game, and the town's layout is given
// to the Game Master while the party walks it.
// ──────────────────────────────────────────────
import { useGameModeStore } from "../../stores/game-mode.store";
import {
  followedTurns,
  isEnteredByName,
  isInTheHouse,
  isTaggedBuilding,
  isToldBuilding,
  isToldOutside,
  isToldQuarter,
  lodgingHouse,
  peopleLeft,
  townDoorNamed,
  type TownTold,
} from "../../lib/town-told";
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { EXOTIC_WEATHER_KINDS } from "./overworld-weather";
import { ArrowDownToLine, Dices, DoorOpen, Lock, Loader2, Music, Package, ShoppingBag } from "lucide-react";
import { GamePlaces, usePersonSheets } from "./GameHud";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { toast } from "sonner";
import { useGameStateStore } from "../../stores/game-state.store";
import {
  GAME_PERFORM_MINUTES,
  WORLD_TOWN_SPOT,
  companyBuildingId,
  type BuildingLayout,
  companyBuildingShape,
  companyBusinessMusic,
  WORLD_TOWN_HD2D_CELLS_PER_MINUTE,
  dungeonSetForPlace,
  worldCityQuarter,
  worldCityQuarters,
  worldKitArtFamily,
  worldKitVariant,
  worldInteriorByHand,
  worldTownPeoples,
  worldTownTones,
  worldPlaceMap,
  worldHomeIsTenancy,
  worldTownBelow,
  worldDrawnSeason,
  worldFestivalsOn,
  worldTownHd2dSpec,
  worldShopNeverShuts,
  worldTownWhere,
  type GameWorld,
  type WeatherType,
  type WorldHome,
  type WorldTownHd2dSpot,
  worldOutInTheLand,
  worldPlaceByName,
  worldSettlementOf,
  COMPANY_ANIMAL_SPECS,
  type CompanyAnimal,
} from "@marinara-engine/shared";
import {
  townHomeAsk,
  townHomeStore,
  useTownHomeStore,
  type TownHomeStore,
  useOverworld,
  useTown,
  useTownHd2dSave,
  useTownDistrict,
  useTownHome,
  useTownVisit,
  useDungeonEnter,
  useTownDead,
  type TownHomeQuote,
  type TownState,
} from "../../hooks/use-game";
import { ApiError } from "../../lib/api-client";
import { useEndHome } from "../../hooks/use-end-home";
import { useGameCompany } from "../../hooks/use-game-company";
import { Hd2dRoomsPanel } from "./Hd2dRoomsPanel";
import { Hd2dBuildPanel } from "./Hd2dBuildPanel";
import { readRecipe } from "../../lib/hd2d/folk3d/recipe.js";
import { useGameBerths } from "../../hooks/use-game-berths";
import { useOverworldClock, type OverworldClockHandle } from "../../hooks/use-overworld-view";
import { usePartyWalkers } from "./PartySpriteArt";
import type { Hd2dBuildState } from "../../lib/hd2d/town-scene";
import type { FigureLook } from "../../lib/figure-look";
import { weakDevice } from "../../lib/weak-device";
import type {
  Hd2dCompany,
  Hd2dDoor,
  Hd2dTownApi,
  Hd2dTownOptions,
  Hd2dVenueDoor,
  Hd2dWhere,
} from "../../lib/hd2d/town-scene";
import type { Hd2dTownIndex } from "../../lib/hd2d/town-index";
import { instrumentName } from "../../lib/hd2d/folk3d/instrument-names";
import { useGameAssetManifest } from "../../hooks/use-game-assets";
import { createTownMusic } from "../../lib/hd2d/town-music";
import { setRealCity } from "../../lib/hd2d/real-cities.js";
import { useChat } from "../../hooks/use-chats";
import { useSettingWords } from "../../hooks/use-setting-words";
import { gameKeysFree } from "../../hooks/use-game-keys";
import { Key } from "./menu/parts";
import { assetPacksReady } from "../../lib/asset-packs.js";
import { GAME_CHECKPOINT_LOADED_EVENT } from "../../lib/game-checkpoint-events";
import { readStoredJson, removeStoredValue, writeStoredJson } from "../../lib/stored-settings";
import { useCarried, useShopTrade } from "../../hooks/use-shop-trade";
import { GameShop, SHOP_WORDS, shopGoodsFor } from "./ShopCounter";
import { MusicWindow, type Performance } from "./MusicWindow";
import { OverworldWorkBar } from "./OverworldWorkBar";
import { useMusicMove } from "../../hooks/use-game-company";
import { useOverworldWorkStore } from "../../stores/overworld-work.store";
import type { SongRequest } from "../../lib/hd2d/town-music";
import { songTitle } from "../../lib/hd2d/user-songs";
import { TavernGames } from "./TavernGames";
import { useNarrationCover } from "../../hooks/use-narration-cover";

interface Hd2dTownViewProps {
  chatId: string;
  game: GameWorld;
  turnKey: string | null;
  /** Where the latest turn left the party. */
  told?: TownTold | null;
  /** Who or what holds the party, when it can't walk off. */
  held?: string | null;
  /** Those the last turn had speak, and what is known of their looks. */
  people?: ReadonlyArray<{ name: string; about?: FigureLook }>;
  /** Those the world's maker wrote, by their id there, without whoever travels with the party; `at` the building they
   *  were placed in. */
  residents?: ReadonlyArray<{ id: string; at?: string; name: string; about?: FigureLook; lore?: true }>;
  time: { day: number; hour: number; minute: number } | null;
  /** The hour the sky shows where the light is held, whatever the clock says (always night). */
  skyHour?: number | null;
  clockRunning: boolean;
  canWalk: boolean;
  /** Where the party stood in each settlement's 3D town, as the game keeps it. */
  spots: WorldTownHd2dSpot[];
  /** The weather where the party is, as the chat has it (a scene may have set it). */
  partyWeather?: WeatherType | null;
  /** The party is out in space or in a sealed habitat, where there is no sky. */
  partyInSpace?: boolean;
  /** The party is on an ice world (an ice-cap climate): its ground lies under snow all year. */
  partyIceWorld?: boolean;
  /** (fork) What an alien sky's rain or snow is made of here: acid, ash or methane (world climate `exotic`). */
  partyExotic?: "acid" | "ash" | "methane" | null;
  /** Weather drawn in the town (the player's weather effects setting). */
  weatherEffects?: boolean;
  handleRef?: MutableRefObject<OverworldClockHandle | null>;
  onLeave: () => void;
  /** Sends a player turn: the party came to a spot its story waits at. */
  onSendTurn?: (text: string) => void;
  /** The walking dead of a dead city caught the party; the fight with them is set and should start. */
  onCaught?: () => void;
}

/** The town's textures, sprites and models (public/hd2d, fork only). */
const ASSETS = "/hd2d/assets/";
/** How often the party's spot is kept while it walks. */
const SAVE_EVERY_MS = 6000;
/** Stations listed in Fast travel: those nearest the party. */
const STATIONS_SHOWN = 8;

const SCENE_CSS = `
.hd2d-host{position:absolute;inset:0;overflow:hidden;background:#0b0c10}
.hd2d-host canvas{display:block;touch-action:none}
.hd2d-where{display:none;position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:3;max-width:calc(100% - 32px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:rgba(22,19,24,.82);color:#efe8de;border:1px solid rgba(255,255,255,.12);border-radius:999px;padding:5px 14px;font:600 13px/1.3 system-ui,sans-serif;pointer-events:none}
.hd2d-where small{font-weight:400;color:#a49a8e;margin-left:8px}
.hd2d-sky{position:absolute;left:50%;top:5.75rem;transform:translateX(-50%);width:min(560px,50%);height:auto;pointer-events:none;z-index:2}
@media (max-width:639px){.hd2d-sky{display:none}}
.hd2d-fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:5}
.hd2d-prompt{position:absolute;left:50%;bottom:max(34%,calc(var(--hd2d-cover,0px) + 10px));transform:translateX(-50%);z-index:6}
.hd2d-tap{display:none}
.hd2d-busy{position:absolute;inset:0;display:grid;place-items:center;color:#d8cfc4;background:#0b0c10;font:15px system-ui,sans-serif;z-index:4;transition:opacity .3s}
.hd2d-busy.off{opacity:0;pointer-events:none}
`;

/** The scene's season from the world's: the town generator draws summer, autumn and winter. */
const sceneSeason = (season: string | undefined) => (season === "autumn" || season === "winter" ? season : "summer");

const openCompanyPage = () => useGameMenuStore.getState().open("company");

/** The inn a rented room is in. (Sonnet company playtest, 2026-12-25: a room at the Tallow Lantern was a house of its
 *  own, and the inn was only "Inn".) */
const lodgingOf = (home: WorldHome) =>
  (home.how === "rented" || home.how === "provided") && !home.key && (home.kind ?? "home") === "home"
    ? lodgingHouse(home.words)
    : undefined;
/** The party's property that is a building in the town: a stall and a field stand out of doors, in no house, and a room
 *  at an inn is in the inn. */
const housed = (homes: readonly WorldHome[] | undefined, at = -1, count = 99) =>
  (homes ?? []).filter(
    (home) =>
      home.kind !== "stall" &&
      home.kind !== "field" &&
      !lodgingOf(home) &&
      (at < 0 || (districtOfKey(home.key) < count ? districtOfKey(home.key) : 0) === at), // a district the city has since lost: the first
  );
/** The district of a giant city a home's house is in, by its key ("p12d3" is plot 12 of the fourth district); a home
 *  found before the city had districts, or with no house yet, is in the first. */
const districtOfKey = (key: string | undefined) => {
  const m = key?.match(/d(\d+)$/u);
  return m ? Number(m[1]) : 0;
};

/** What the party's company has here, for the scene: its buildings by their doors, and what it keeps out of doors. */
/** A business the company runs here, as the town draws it. */
type BusinessScene = {
  words: string;
  trade: string;
  served?: number;
  hands?: number;
  music?: "none" | "player" | "stage";
  staff?: Array<{ name: string; sheet: string; job: "serve" | "cook" | "guard" }>;
  baths?: string[];
  bathSizes?: Partial<Record<string, string>>;
  bathFor?: Partial<Record<string, string>>;
};
const companyScene = (
  town: TownState | null | undefined,
  homeWords: ReadonlyMap<string, string>,
  /** The business each company building runs, by its words, in the setting's words ("Bar and grill"). */
  business: ReadonlyMap<string, BusinessScene> = new Map(),
  /** The giant city's district drawn, as its place in the list (-1: a town of one piece). */
  at = -1,
  count = 99,
  /** The pens each company building keeps, and its herds, by its words. */
  farms: ReadonlyMap<
    string,
    { pens: Partial<Record<string, number>>; herds: ReadonlyArray<{ kind: string; count: number }> }
  > = new Map(),
  /** Build mode: each building's room uses and names, by its words. */
  layouts: ReadonlyMap<string, BuildingLayout> = new Map(),
  /** Who sleeps in each building, room by room, by its words. */
  sleepers: ReadonlyMap<string, Array<Array<{ name: string; about?: string }>>> = new Map(),
): Hd2dCompany => {
  const homes = town?.homes ?? [];
  const byWords = new Map(housed(homes, at, count).map((home) => [home.words, home]));
  return {
    rooms: [...homeWords].flatMap(([key, words]) => {
      const home = byWords.get(words);
      const trade = business.get(words);
      return home
        ? [
            [
              key,
              {
                kind: home.kind ?? "home",
                stations: home.stations ?? [],
                ...(layouts.get(words) ? { layout: layouts.get(words) } : {}),
                ...(sleepers.get(words)?.length ? { sleepers: sleepers.get(words) } : {}),
                ...(trade
                  ? {
                      business: trade.words,
                      trade: trade.trade,
                      ...(trade.served ? { served: trade.served } : {}),
                      ...(trade.hands ? { hands: trade.hands } : {}),
                      ...(trade.music && trade.music !== "none" ? { music: trade.music } : {}),
                      ...(trade.staff?.length ? { staff: trade.staff } : {}),
                      ...(trade.baths?.length ? { baths: trade.baths } : {}),
                      ...(trade.bathSizes ? { bathSizes: trade.bathSizes } : {}),
                      ...(trade.bathFor ? { bathFor: trade.bathFor } : {}),
                    }
                  : {}),
              },
            ] as const,
          ]
        : [];
    }),
    pieces: [
      ...Array.from({ length: town?.carts ?? 0 }, () => "cart" as const),
      ...homes.flatMap((home) => (home.kind === "stall" || home.kind === "field" ? [home.kind] : [])),
      ...[...byWords.keys()].flatMap((words) => {
        const farm = farms.get(words);
        if (!farm) return [];
        // each pen built, at most two of a kind, with the animals of its herds shown in it in turn
        return Object.entries(farm.pens).flatMap(([pen, built]) => {
          const kept = farm.herds.filter(
            (h) => h.count > 0 && COMPANY_ANIMAL_SPECS[h.kind as CompanyAnimal]?.pen === pen,
          );
          return Array.from({ length: Math.min(2, built ?? 0) }, (_, i) => {
            const shown: string[] = [];
            let left = kept.map((h) => Math.max(0, h.count - i * 5));
            for (let n = 0; n < 5 && left.some((c) => c > 0); n++)
              kept.forEach((h, k) => {
                if (left[k]! > 0 && shown.length < 5) {
                  shown.push(h.kind);
                  left = left.map((c, j) => (j === k ? c - 1 : c));
                }
              });
            return shown.length ? `${pen}|${shown.join(",")}` : pen;
          });
        });
      }),
    ],
  };
};

/** Houses people live in, by the story's words for them (DWELLING in lib/hd2d/town-index.js). */
const LIVED_IN =
  /\b(cottage|cabin|hut|farmhouse|homestead(?!\s+(?:works|mills?|plant|yards?|street|avenue|bridge|police|library|park|pier|district))|homes?|dwelling|bedroom|sick-?room|apartment|flat)\b/iu;

/** Houses where people sit down to dice and cards. */
const TAVERN_WORDS =
  /\b(inns?|taverns?|(?:brew|gastro)?pubs?|bars?|saloons?|alehouses?|teahouses?|cantinas?|casinos?|speakeas\w*|lounges?|clubs?|gambling|wine ?house)\b/iu;

/** The words for what is at hand in the scene; the scene puts the key before them. */
function townPrompt(t: ReturnType<typeof useSettingWords>["t"], id: string, name: string | null): string {
  switch (id) {
    case "below":
      return t("game.town3d.near.below", { name });
    case "door":
      return t("game.town3d.near.door", { name });
    case "doorOpen":
      return t("game.town3d.near.doorOpen", { name });
    case "doorShut":
      return t("game.town3d.near.doorShut", { name });
    case "doorLocked":
      return t("game.town3d.near.doorLocked", { name });
    case "doorSealed":
      return t("game.town3d.near.doorSealed", { name });
    case "doorPicking":
      return t("game.town3d.near.doorPicking");
    case "cellar":
    case "hatch":
      return t("game.town3d.near.cellar");
    case "stairsUp":
      return t("game.town3d.near.up");
    case "stairsDown":
      return t("game.town3d.near.down");
    case "stall":
      return t("game.town3d.near.stall");
    case "stallShut":
      return t("game.town3d.near.stallShut");
    case "own_cart":
      return t("game.town3d.near.cart");
    case "own_field":
      return t("game.town3d.near.field");
    case "own_stall":
      return t("game.town3d.near.ownStall");
    case "guard":
      return t("game.town3d.near.guard");
    case "guest":
      return t("game.town3d.near.guest", { name });
    default:
      return t("game.town3d.near.talk");
  }
}

/** Someone in town in the story's words: their work, and what they are at when the party comes up to them. */
function townsperson(who: Parameters<NonNullable<Hd2dTownOptions["onTalk"]>>[0]): string {
  const child = who.kind === "child";
  if (who.doing === "sleep") return child ? "a sleeping child" : "someone asleep";
  const job: Record<string, string> = {
    keeper: "a shopkeeper",
    clerk: "one of the staff",
    tavern: "one of the house's people",
    market: "a trader",
    watch: "a watchman on patrol",
    old: "an elderly local",
    scavenge: "a scavenger",
    grow: "one of the growers",
    musician: "a musician",
  };
  const doing: Record<string, string> = {
    meal: "having a meal",
    cook: "cooking",
    pray: "at prayer",
    lessons: child ? "at lessons" : "teaching",
    play: "playing",
    tavern: "with a drink",
    shopping: "out shopping",
    stroll: "out for a stroll",
    visit: "on a visit",
    sit: "sitting down for a while",
    chores: "at their chores",
    family: "with their family",
    work: who.staff ? "at work" : "on the way about their work",
    serve: "serving guests",
    // after the fall (owner 2027-01-02): scavenging runs into the ruins, sorting the haul, tending crops, and trouble out there
    scavenge: "out on a scavenging run in the ruins",
    sort: "sorting through the day's haul",
    tend: "tending the crops",
    pinned: "pinned down by the walking dead in the ruins and shouting for help",
    stranded: "hurt and stranded out in the ruins, calling for help",
  };
  const name = child ? "a child" : ((who.staff || who.kind === "person" ? job[who.job ?? ""] : null) ?? "a local");
  const plays = who.plays ? `playing the ${instrumentName(who.plays)}` : null;
  // How the figure on screen looks, so the story tells the person the player sees (owner's question 2027-01-01).
  const looks = who.looks ? `(${who.looks})` : null;
  // In a dead city: the survivor group they are with, and how it treats outsiders (owner 2027-01-02).
  const group = who.group ? `of ${who.group}` : null;
  return [name, looks, plays, group, who.job === "watch" ? null : doing[who.doing ?? ""], who.lives ? "at home" : null]
    .filter(Boolean)
    .join(" ");
}

/** The building the party is in, and where its door stands, for a town drawn anew around it or a game opened again. */
interface PartyWithin {
  settlementId: string;
  key: string;
  c: number;
  x: number;
  y: number;
}
/** Doors the story gave a building the town had no name for: [door, words], by game and town. */
const toldDoorsKey = (chatId: string, settlementId: string) => `marinara-game-town-told:${chatId}:${settlementId}`;
/** Each door the story gave a name to: its key, the name, and what kind of building was meant. */
function readToldDoors(chatId: string, settlementId: string): Array<[key: string, name: string, kind?: string]> {
  const kept = readStoredJson(toldDoorsKey(chatId, settlementId));
  return Array.isArray(kept)
    ? kept.filter(
        (each): each is [string, string, string?] => Array.isArray(each) && each.every((x) => typeof x === "string"),
      )
    : [];
}
/** What stands behind them, for the rooms they get: "Pell's Heel & Key" says nothing of a cobbler's. */
const toldVenues = (doors: ReturnType<typeof readToldDoors>) =>
  doors.map(([key, name, kind]) => [key, kind ? `${name} ${kind}` : name] as const);
const withinKey = (chatId: string) => `marinara-game-town-within:${chatId}`;
function readPartyWithin(chatId: string): PartyWithin | null {
  const kept = readStoredJson(withinKey(chatId)) as Partial<PartyWithin> | null | undefined;
  return kept &&
    typeof kept.settlementId === "string" &&
    typeof kept.key === "string" &&
    [kept.c, kept.x, kept.y].every(Number.isFinite)
    ? (kept as PartyWithin)
    : null;
}

export function Hd2dTownView({
  chatId,
  game,
  turnKey,
  people,
  residents,
  told = null,
  held: heldBy = null,
  time,
  skyHour,
  clockRunning,
  canWalk,
  spots,
  partyWeather = null,
  partyInSpace = false,
  partyIceWorld = false,
  partyExotic = null,
  weatherEffects = true,
  handleRef,
  onLeave,
  onSendTurn,
  onCaught,
}: Hd2dTownViewProps) {
  const { t } = useSettingWords();
  const { data: town } = useTown(chatId, turnKey, true);
  const { data: overworld } = useOverworld(chatId, turnKey, true);
  const { data: chatDetail } = useChat(chatId);
  const carried = useCarried(chatDetail?.metadata);
  const visitMutation = useTownVisit();
  const saveMutation = useTownHd2dSave();
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<Hd2dTownApi | null>(null);
  // Under the open menu nothing moves, so the town is not drawn again and again behind it.
  const menuOpen = useGameMenuStore((state) => state.page !== null);
  useEffect(() => apiRef.current?.pause(menuOpen), [menuOpen]);
  const movingRef = useRef(false);
  const walkedRef = useRef(0);
  // where the town gave a survivor group on a map not drawn yet its rooms (town-index.js placeWorldTown): that map's walls go round them
  const holdAnchorsRef = useRef<Record<string, [number, number]>>({});
  const placingRef = useRef<{
    index: Hd2dTownIndex;
    byKey: Map<string, string>;
    spotWords: (key: string, info: Hd2dDoor) => string;
    venues: () => Hd2dVenueDoor[];
    /** What the world's building behind a door sells, and its heading; null when it sells nothing, undefined when the
     *  world has no such building of its own. */
    shopAt: (key: string) => { title: string; about?: string; listed?: string } | null | undefined;
    toldDoor: (words: string, taken: ReadonlySet<string>) => string | null;
  } | null>(null);
  /** The story itself went through the next door: no visit is told, no minutes are added. */
  const followingRef = useRef(false);
  const [ready, setReady] = useState(false);
  /** The town's buildings are known, and the party stands where it was left. */
  const [placed, setPlaced] = useState(false);
  const leaveRef = useRef(() => {});
  /** The buildings the Places window lists, by their door. */
  const [named, setNamed] = useState<Array<readonly [string, string]>>([]);
  const [where, setWhere] = useState<Hd2dWhere | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  // Homes (fork): an empty house for sale, its card shown while the party is inside it.
  const [forSale, setForSale] = useState<{
    door: Hd2dDoor & { house: NonNullable<Hd2dDoor["house"]> };
    words: string;
    quote: TownHomeQuote | null;
    error: string | null;
    /** Who will own it (homes step 4): the player's character unless more are picked. */
    owners: string[];
  } | null>(null);
  const homeMutation = useTownHome();
  // Storage at home: the Home card, while the party is inside one of its homes.
  // A place in town to go down into (a cave, a mine, a crypt, a sewer: a map made for it by hand, or its words
  // say so), offered while the party stands in its door, as the 2D town offered it on the building's card.
  /** Whether the party is inside a building of the town. */
  const [inside, setInside] = useState(false);
  /** The door key of the building the party owns and stands in, for the Rooms list; and whether the list is open. */
  const [ownedDoor, setOwnedDoor] = useState<string | null>(null);
  const [roomsOpen, setRoomsOpen] = useState(false);
  /** Build mode's state while the player moves furniture, else null. */
  const [building, setBuilding] = useState<Hd2dBuildState | null>(null);
  /** Which of the town's buildings that is, and the turn it was gone into at. */
  const [within, setWithin] = useState<{ id: string; turnKey: string | null } | null>(null);
  const turnKeyRef = useRef(turnKey);
  turnKeyRef.current = turnKey;
  /** Its name, for the place card. */
  const [indoors, setIndoors] = useState<string | null>(null);
  const [below, setBelow] = useState<{ at: string; name: string; whole?: boolean } | null>(null);
  const enterMutation = useDungeonEnter();
  const deadMutation = useTownDead();
  const belowOf = (at: string) => {
    const building = live.current.town?.buildings.find((each) => each.id === at);
    if (!building) return null;
    const place = building.placeId ? game.world.places.find((each) => each.id === building.placeId) : undefined;
    const name = building.name ?? place?.name;
    // A map drawn for the place by hand is the place itself, so it opens by itself at the door.
    if (building.placeId && worldPlaceMap(game, building.placeId)) return { at, name: name ?? "", whole: true };
    return name && dungeonSetForPlace({ name, tags: place?.tags }, worldKitArtFamily(game.kit)) ? { at, name } : null;
  };
  const [atHome, setAtHome] = useState<{
    words: string;
    door: Hd2dDoor;
    store: TownHomeStore | null;
    error: string | null;
  } | null>(null);
  const storeMutation = useTownHomeStore();
  // Buying and selling at a shop's counter or a stall, with no model call: what it is called, while the party is there.
  const [counter, setCounter] = useState<string | null>(null);
  /** The world's own building that counter is in, where it has one: what it is and what its maker listed. */
  const [shopOf, setShopOf] = useState<{ about?: string; listed?: string } | null>(null);
  /** The inn the party is in, by name, where there is dice and cards; and whether it sits at the table. */
  const [tavernHere, setTavern] = useState<string | null>(null);
  const tavern = heldBy ? null : tavernHere;
  const [playing, setPlaying] = useState(false);
  // Music (shared game-music.ts): its window, the bands in earshot, what they were tipped to play today, and the party's own
  // performance while it is on.
  const [musicOpen, setMusicOpen] = useState<{ band: string | null; talk?: () => void } | null>(null);
  const bandRef = useRef<string | null>(null);
  const requestsRef = useRef<{ day: number; songs: Map<string, SongRequest> }>({ day: -1, songs: new Map() });
  const performingRef = useRef<{ song?: SongRequest } | null>(null);
  const [performing, setPerforming] = useState(false);
  const musicMove = useMusicMove(chatId);
  /** The shop never shuts: it says so, and serves at night. */
  const [allNight, setAllNight] = useState(false);
  /** Its window is open: at once at a stall, by its button or X inside a shop, which is there to be looked at. */
  const [shopping, setShopping] = useState<"counter" | "online" | null>(null);
  const { trade, trading } = useShopTrade(chatId);
  const homeEnd = useEndHome(chatId);
  /** The party's homes in the 3D town: house key -> the home's words. */
  const homeWordsRef = useRef<Map<string, string>>(new Map());
  // (and it stands still while the town is still being built, when the player can do nothing)
  const { pendingMinutes, addMinutes } = useOverworldClock(
    chatId,
    clockRunning,
    () => movingRef.current || !ready,
    handleRef,
  );

  const settlementId = town?.settlementId ?? null;
  const settlement = settlementId ? game.world.places.find((place) => place.id === settlementId) : undefined;
  // a giant city is walked a district at a time (shared world/town-hd2d.ts worldTownDistricts)
  const district = town?.hd2d?.district || undefined;
  const districts = town?.hd2d?.districts ?? [];
  const districtName = districts.find((each) => each.key === district)?.name;
  // a house bought in one district is in that district only (its key says which)
  const districtAt = district ? districts.findIndex((each) => each.key === district) : -1;
  const districtAtRef = useRef(districtAt);
  districtAtRef.current = districtAt;
  const districtCountRef = useRef(districts.length);
  districtCountRef.current = districts.length;
  const keyAt = (doorKey: string) => (districtAt >= 0 ? `${doorKey}d${districtAt}` : doorKey);
  const districtMutation = useTownDistrict();
  // The town as first seen (the server keeps it), else as the world lays it out now.
  const spec = useMemo(
    () => town?.hd2d?.spec ?? (settlementId ? worldTownHd2dSpec(game, settlementId) : null),
    [game, settlementId, town?.hd2d?.spec],
  );
  // Its chronicle, drawn over the plan: empty houses, burned plots, a camp, a burial ground, the market.
  const chron = town?.hd2d?.chron ?? null;
  // The party's homes here (fork, homes step 3): lived in again whatever the past left them, with a sign.
  const homesKey = JSON.stringify(
    housed(town?.homes, districtAt, districts.length).map((home) => [home.words, home.key ?? "", home.status ?? ""]),
  );
  // the company's buildings the party has grown: storeys added, a cellar dug, bays built on (drawn on the house outside)
  const { data: companyView, change: companyChange } = useGameCompany(chatId);
  const grownRef = useRef<Map<string, { up: number; cellar: number; annex: number }>>(new Map());
  grownRef.current = new Map(
    (companyView?.company.buildings ?? []).flatMap((b) => {
      if (!b.shape) return [];
      const base = companyBuildingShape({ kind: b.kind });
      const up = Math.max(0, b.shape.storeys - base.storeys);
      const cellar = b.shape.basements > 0 ? 1 : 0;
      const annex = b.shape.size.w * b.shape.size.d > base.size.w * base.size.d ? 1 : 0;
      return up || cellar || annex ? [[b.words, { up, cellar, annex }] as const] : [];
    }),
  );
  const grownKey = JSON.stringify([...grownRef.current]);
  const specKey = spec
    ? JSON.stringify(spec) +
      JSON.stringify(chron) +
      JSON.stringify(town?.hd2d?.crews ?? null) +
      JSON.stringify(town?.hd2d?.emptyHolds ?? null) +
      homesKey +
      grownKey
    : "";
  const clockMinutes = time ? (time.day * 24 + time.hour) * 60 + time.minute + pendingMinutes : null;
  const hour = clockMinutes === null ? 11 : (clockMinutes / 60) % 24;
  const day = clockMinutes === null ? 0 : Math.floor(clockMinutes / 1440);
  const held = overworld?.seasons;
  // A frozen world (nuclear winter) stays in winter whatever the calendar says.
  const season =
    worldKitVariant(game.kit) === "frozen" || partyIceWorld
      ? "winter"
      : sceneSeason(
          (settlementId && held?.[settlementId]) ||
            held?.["*"] ||
            (time ? worldDrawnSeason(game, time.day) : undefined),
        );
  // A feast day decks the square (world/calendar.ts).
  const feast = useMemo(
    () => !!time && !!settlementId && worldFestivalsOn(game, time.day, settlementId).some((feast) => !feast.away),
    [game, settlementId, time?.day],
  );
  // A statue to the party, where it did a town great good (world/legend.ts).
  const statue = !!settlementId && !!overworld?.monuments?.includes(settlementId);
  // Whose army lies before this town, or who fights for its streets (world/war.ts).
  const besieged = overworld?.fronts?.find((front) => front.siege && front.placeId === settlementId);
  const siege = !!besieged;
  const guards = overworld?.guards?.town === settlementId ? overworld?.guards : null;
  // The weather where the party stands: the Game Master's hold on this town, else the chat's, else a hold on
  // the whole world. Drawn in the scene (sky, light, fog, what falls, fewer people out) and shown in the corner.
  const heldWeather = overworld?.weathers;
  const weather: WeatherType | null =
    (settlementId && heldWeather?.[settlementId]) || partyWeather || heldWeather?.["*"] || null;
  const sceneWeather = weatherEffects ? (weather ?? "clear") : "clear";
  // A shop's own people sleep above it: nobody serves before half past six or after nine (the city that never sleeps: 3 am).
  // Some shops of a modern or sci-fi town never shut (owner, 2026-12-23).
  const shutNow = game.kit?.id === "cyberpunk" ? hour >= 3 && hour < 6.5 : hour < 6.5 || hour >= 21;
  /** The keeper of the stall at hand has gone home, which they do earlier than a shop shuts. */
  const [stallShut, setStallShut] = useState(false);
  const shopShut = stallShut || (shutNow && !allNight);
  // Read once a town is mounted, never to remount it.
  const partySheets = usePartyWalkers() ?? null;
  const fighting = useGameModeStore((state) => state.gameState === "combat");
  const { data: gameAssets } = useGameAssetManifest();
  const songs = gameAssets?.byCategory.songs ?? [];
  const live = useRef({
    hour,
    skyHour,
    day,
    songs,
    season,
    feast,
    statue,
    siege,
    guards,
    canWalk,
    town,
    spots,
    sceneWeather,
    partyExotic,
    partySheets,
    locked: overworld?.locked,
    sendTurn: onSendTurn,
    caught: onCaught,
    within: within?.id ?? null,
  });
  live.current = {
    hour,
    skyHour,
    day,
    songs,
    season,
    feast,
    statue,
    siege,
    guards,
    canWalk,
    town,
    spots,
    sceneWeather,
    partyExotic,
    partySheets,
    locked: overworld?.locked,
    sendTurn: onSendTurn,
    caught: onCaught,
    within: within?.id ?? null,
  };

  // A loaded checkpoint took this walk back: where it had come to is not kept over the save's own spot, and the game
  // surface draws the town anew from that.
  const undoneRef = useRef(false);
  useEffect(() => {
    const undone = () => {
      undoneRef.current = true;
      walkedRef.current = 0;
      removeStoredValue(withinKey(chatId));
    };
    window.addEventListener(GAME_CHECKPOINT_LOADED_EVENT, undone);
    return () => window.removeEventListener(GAME_CHECKPOINT_LOADED_EVENT, undone);
  }, [chatId]);
  const keepSpot = useCallback(() => {
    const at = apiRef.current?.position();
    if (!at || !settlementId || undoneRef.current) return;
    // The building the party is in goes with the spot (combat thread's Fate game, 2027-01-01: a save made in the
    // weighing house loaded out on the street, since the building was only kept in this browser and a loaded save clears it).
    const inThere = readPartyWithin(chatId);
    saveMutation.mutate({
      chatId,
      spot: {
        settlementId,
        ...(district ? { district } : {}),
        c: Math.max(-1, Math.min(4096, at.tcell ?? -1)),
        x: Math.max(-64, Math.min(128, at.x)),
        y: Math.max(-64, Math.min(128, at.y)),
        ...(inThere && inThere.settlementId === settlementId ? { in: inThere.key.slice(0, 80) } : {}),
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId, settlementId, district]);
  // What lies under the town, down a manhole or a grate in its streets (shared world/below.ts).
  // A settlement underground has no streets under the sky (shared world/holds.ts): it is gone into from the map.
  const underground = game.world.places.some((place) => place.id === settlementId && place.hold);
  useEffect(() => {
    if (underground) leaveRef.current();
  }, [underground]);
  const under = worldTownBelow(game, settlementId ?? undefined);
  const goBelow = useRef((_way: number) => {});
  goBelow.current = (way) => {
    if (!live.current.canWalk || enterMutation.isPending) return;
    keepSpot();
    enterMutation.mutate(
      { chatId, below: true, way },
      {
        onError: (error) =>
          toast.error(error instanceof Error && error.message ? error.message : t("game.town.goDownFailed")),
      },
    );
  };

  const parcel = overworld?.onlineShop?.orders.some((order) => order.ready && order.here);
  const hasShop = inside && !heldBy && !!counter && !!overworld?.supplyShop?.length;
  useEffect(() => {
    if (!hasShop) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "x" || !gameKeysFree(event)) return;
      event.preventDefault();
      setShopping("counter");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [hasShop]);
  // ── Music: performing for tips, and requests to the bands ──
  const musicHere = ready && !heldBy && !!settlementId && !settlement?.abandoned && !performing && !building;
  const openMusic = useCallback(() => setMusicOpen({ band: bandRef.current }), []);
  useEffect(() => {
    if (!musicHere) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "n" || !gameKeysFree(event)) return;
      event.preventDefault();
      openMusic();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [musicHere, openMusic]);
  useEffect(
    () => () => {
      if (performingRef.current) useOverworldWorkStore.getState().stop();
    },
    [settlementId],
  );
  const perform = async ({ place, players, song, crowd }: Performance) => {
    const view = apiRef.current;
    if (!view || performingRef.current || useOverworldWorkStore.getState().job) return;
    setMusicOpen(null);
    view.focus();
    const sheets = live.current.partySheets ?? [];
    const seen = players.flatMap(({ name, instrument }) => {
      const at = sheets.indexOf(sheetOf(name) ?? "");
      // the player's own character leads the party, under whatever name
      const i = at < 0 && name === "Player" ? 0 : at;
      return i < 0 ? [] : [{ i, k: instrument }];
    });
    performingRef.current =
      song === "tune" ? { song: { tune: Math.floor(Math.random() * 1e6) } } : song ? { song: { song } } : {};
    setPerforming(true);
    if (!view.perform(seen.length ? seen : [{ i: 0, k: players[0]!.instrument }], crowd)) {
      performingRef.current = null;
      setPerforming(false);
      toast.error(t("game.music.failed"));
      return;
    }
    try {
      const done = await useOverworldWorkStore
        .getState()
        .run({ label: t("game.music.performing"), minutes: GAME_PERFORM_MINUTES });
      if (!done) return void toast(t("game.music.stopped"));
      const { last, time: after } = await musicMove.mutateAsync({
        kind: "perform",
        place,
        names: players.map((each) => each.name),
        ...(song && song !== "tune" ? { song: songTitle(song.path) } : {}),
      });
      const snapshot = useGameStateStore.getState().current;
      if (after && snapshot?.chatId === chatId) useGameStateStore.getState().setGameState({ ...snapshot, time: after });
      if (!last) return;
      toast.success(
        [
          t(`game.music.result.${last.result}`, { count: last.crowd }),
          last.said && t("game.music.earned", { tips: last.said }),
          last.rose && t(`game.music.rose.${last.fame}`, { town: settlement?.name ?? "" }),
          ...(last.learned ?? []).map((each) =>
            t("game.overworld3d.levelUp", {
              name: each.name,
              skill: t("game.lifeSkills.performing"),
              level: each.level,
            }),
          ),
        ]
          .filter(Boolean)
          .join(" "),
        { duration: 9000 },
      );
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : t("game.music.failed"));
    } finally {
      performingRef.current = null;
      setPerforming(false);
      view.perform(null);
    }
  };

  useEffect(() => {
    if (!tavern) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "y" || !gameKeysFree(event)) return;
      event.preventDefault();
      setPlaying(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tavern]);

  // What a shop's counter is headed with: its words without the article and the street ("Grocery store").
  const counterName = (door: Hd2dDoor) => {
    const words = (placingRef.current?.spotWords(door.key, door) ?? door.label)
      .replace(/^(an?|the) /, "")
      .replace(/ (in|on) .*$/, "");
    return words.charAt(0).toUpperCase() + words.slice(1);
  };

  // A door's words for the Game Master: a home of the party's is told as theirs ("Mara's home, the house on …").
  const doorWords = (door: Hd2dDoor) => {
    const words = homeWordsRef.current.get(door.key);
    if (words) {
      const home = (live.current.town?.homes ?? []).find((each) => each.words === words);
      const owners = home?.owners ?? [];
      const whose =
        owners.length === 0 || (owners.length === 1 && /^(the )?party$/i.test(owners[0]!))
          ? "the party's"
          : owners.length === 1
            ? `${owners[0]}'s`
            : `${owners.slice(0, -1).join(", ")} and ${owners.at(-1)}'s`;
      return `${whose} ${home?.kind ?? "home"}, ${words}`.slice(0, 120);
    }
    // before the town's words are ready: "the inn", not "Inn"
    return (
      placingRef.current?.spotWords(door.key, door) ?? `the ${door.label.charAt(0).toLowerCase()}${door.label.slice(1)}`
    );
  };

  // ── Homes for sale (fork): an empty house's door offers it, priced by the Engine ──
  const offerHome = (door: Hd2dDoor) => {
    const house = door.house;
    if (!door.empty || !house || !/^p\d+$/.test(door.key) || !live.current.canWalk) return;
    const homes = live.current.town?.homes ?? [];
    if (door.owned || homeWordsRef.current.has(door.key) || homes.some((home) => home.key === keyAt(door.key))) return;
    // Its words, unique among the party's homes here: "the house on Bell Street", "the second house on …".
    const placing = placingRef.current;
    const where = (
      placing ? placing.spotWords(door.key, { ...door, empty: false, inn: false, shop: false }) : "a house"
    ).replace(/^a house/, "house");
    const ordinals = ["", "second ", "third ", "fourth ", "fifth "];
    const taken = new Set(homes.map((home) => home.words.toLowerCase()));
    const words =
      ordinals.map((each) => `the ${each}${where}`).find((each) => !taken.has(each.toLowerCase())) ?? `the ${where}`;
    const ask = { key: keyAt(door.key), house, empty: true };
    setForSale({ door: { ...door, house }, words, quote: null, error: null, owners: [] });
    townHomeAsk(chatId, ask).then(
      (quote) =>
        setForSale((now) =>
          now?.door.key === door.key ? { ...now, quote, owners: quote.party?.slice(0, 1) ?? [] } : now,
        ),
      (error) =>
        setForSale((now) =>
          now?.door.key === door.key
            ? { ...now, error: error instanceof Error && error.message ? error.message : t("game.town3d.home.noMoney") }
            : now,
        ),
    );
  };
  const loadHome = (words: string) =>
    townHomeStore(chatId, words).then(
      (store) => setAtHome((now) => (now?.words === words ? { ...now, store, error: null } : now)),
      (error) =>
        setAtHome((now) =>
          now?.words === words
            ? { ...now, error: error instanceof Error && error.message ? error.message : t("game.town3d.home.failed") }
            : now,
        ),
    );
  const openHome = (door: Hd2dDoor) => {
    const words = homeWordsRef.current.get(door.key);
    if (!words || !live.current.canWalk) return;
    setAtHome({ words, door, store: null, error: null });
    void loadHome(words);
  };
  // a company building says what it is (1920s playtest, 2026-12-23: a rented storefront was headed "Home")
  const atHomeKind = town?.homes?.find((home) => home.words === atHome?.words)?.kind;
  const atHomeTitle = atHomeKind ? (`game.company.building.${atHomeKind}` as const) : "game.town3d.home.home";
  const endHome = async (how: "sold" | "left") => {
    if (!atHome) return;
    const { words, door } = atHome;
    await homeEnd.end(
      { words, how, provided: atHome.store?.home.how === "provided", ...(door.house ? { house: door.house } : {}) },
      () => setAtHome(null),
    );
  };
  const moveStack = (id: string, take: boolean) => {
    if (!atHome) return;
    const words = atHome.words;
    storeMutation.mutate(
      { chatId, home: words, id, take },
      {
        onSuccess: () => void loadHome(words),
        onError: (error) =>
          toast.error(error instanceof Error && error.message ? error.message : t("game.town3d.home.failed")),
      },
    );
  };
  const takeHome = (how: "bought" | "rented") => {
    if (!forSale) return;
    const { door, words, owners } = forSale;
    homeMutation.mutate(
      {
        chatId,
        key: keyAt(door.key),
        house: door.house,
        empty: true,
        how,
        words,
        ...(owners.length ? { owners } : {}),
      },
      {
        onSuccess: (res) => {
          setForSale(null);
          toast.success(
            t(how === "bought" ? "game.town3d.home.bought" : "game.town3d.home.rented", {
              owner: res.owner,
              words,
              price: res.said,
            }),
          );
        },
        onError: (error) =>
          toast.error(
            error instanceof ApiError && error.status === 402
              ? t("game.town3d.home.cannotAfford")
              : error instanceof Error && error.message
                ? error.message
                : t("game.town3d.home.failed"),
          ),
      },
    );
  };

  // ── The town, built once a settlement ──
  useEffect(() => {
    const host = hostRef.current;
    if (!host || !spec || !settlementId) return;
    let cancelled = false;
    let api: Hd2dTownApi | null = null;
    let goingBack = false;
    const music = createTownMusic(() => {
      const day = live.current.day ?? 0;
      // a request holds for the day
      if (requestsRef.current.day !== day) requestsRef.current = { day, songs: new Map() };
      return {
        day,
        songs: live.current.songs,
        requests: requestsRef.current.songs,
        performing: performingRef.current?.song,
      };
    });
    setReady(false);
    setPlaced(false);
    setInside(false);
    setCounter(null);
    setFailed(null);
    void (async () => {
      try {
        (globalThis as { HD2D_ASSETS?: string }).HD2D_ASSETS = ASSETS;
        const [{ mountHd2dTown }, indexLib, { interiorKitFor, townKitFor }] = await Promise.all([
          import("../../lib/hd2d/town-scene.js"),
          import("../../lib/hd2d/town-index.js"),
          import("../../lib/hd2d/kits.js"),
        ]);
        if (cancelled) return;
        // A real city's quarters go by their real names.
        const { earth } = game.brief;
        const placeName = game.world.places.find((each) => each.id === settlementId)?.name;
        const realCity = earth?.cities.find((city) => city.name === placeName);
        setRealCity(
          earth && placeName ? { country: earth.country, quarters: realCity && worldCityQuarters(placeName) } : null,
        );
        const plainKit = interiorKitFor(worldKitArtFamily(game.kit), game.kit?.id);
        const townKit = townKitFor(worldKitArtFamily(game.kit), game.kit?.id, worldKitVariant(game.kit));
        // The town as the story placed its buildings (fork: "the inn by the church" plans an inn beside the church).
        const wishes = indexLib.townWishes(live.current.town);
        const planSpec = (wishes.length ? { ...spec, wish: wishes } : spec) as unknown as Record<string, unknown>;
        // Each home's house: the one bought at its door, else (a home from the start) one of its kind.
        const homes = housed(live.current.town?.homes, districtAtRef.current, districtCountRef.current);
        const plots = new Map<number, string>();
        for (const home of homes) if (home.key?.startsWith("p")) plots.set(parseInt(home.key.slice(1), 10), home.words);
        // A building the story had given a door, then let to the party, stays at that door (Sonnet post-apocalyptic
        // playtest, 2026-12-25: the rented net shed was entered as a public shop full of strangers).
        const doorsTold = readToldDoors(chatId, settlementId).map(([key, name]) => [key, name] as const);
        for (const home of homes) {
          const door = home.key
            ? undefined
            : (townDoorNamed(home.words, doorsTold) ??
              // "the Corder wheelwright's shop on Shut Row" is the wheelwright's shop
              townDoorNamed(home.words.split(/,| (?:on|in|at|by|beside|near|behind|off) /u)[0]!, doorsTold));
          const plot = door && /^p\d+$/u.test(door) ? Number(door.slice(1)) : null;
          if (plot !== null && !plots.has(plot)) plots.set(plot, home.words);
        }
        let earlyIndex: Hd2dTownIndex | null = null;
        const settled = new Set(plots.values());
        const keyless = homes.filter((home) => !home.key && !settled.has(home.words));
        if (keyless.length) {
          earlyIndex = indexLib.townIndex(indexLib.g2specOf(planSpec, townKit ?? plainKit), townKit ?? plainKit);
          for (const found of indexLib.homeLots(earlyIndex, keyless, chron, [...plots.keys()])) {
            plots.set(found.plot, found.words);
          }
        }
        homeWordsRef.current = new Map([...plots].map(([plot, words]) => [`p${plot}`, words]));
        const grown = Object.fromEntries(
          [...plots].flatMap(([plot, words]) => {
            const g = grownRef.current.get(words);
            return g ? [[plot, g] as const] : [];
          }),
        );
        const sceneChron = plots.size ? { ...(chron ?? {}), owned: [...plots.keys()], grown } : chron;
        // Drawn anew while the party was in a building (a turn told of new times in town): it is still in there.
        const inThere = readPartyWithin(chatId);
        const keptSpot = live.current.spots.find(
          (spot) => spot.settlementId === settlementId && (spot.district ?? "") === (district ?? ""),
        );
        // A game opened again or a save loaded: the building it was kept in comes from the spot.
        const within: PartyWithin | null =
          inThere?.settlementId === settlementId
            ? inThere
            : keptSpot?.in && settlementId
              ? { settlementId, key: keptSpot.in, c: keptSpot.c, x: keptSpot.x, y: keptSpot.y }
              : null;
        if (within && within !== inThere) writeStoredJson(withinKey(chatId), within);
        const kept = within ?? keptSpot;
        await assetPacksReady();
        if (cancelled) return;
        const goUpTo = (who: Parameters<typeof townsperson>[0]) => {
          const label =
            (who.name
              ? who.name + (who.kind === "guest" && who.group ? `, ${who.group}` : "")
              : who.kind === "indoors" || who.kind === "person" || who.kind === "child"
                ? townsperson(who)
                : who.kind === "company"
                  ? `the party's own ${who.what ?? "stall"}`
                  : who.kind === "stall"
                    ? "a market stall and its keeper"
                    : who.kind === "guard"
                      ? who.group
                        ? `a guard of ${who.group}`
                        : "the guards at the gate"
                      : "a passer-by") +
            (who.building ? ` in ${who.building}` : "") +
            (who.where && who.where.toLowerCase() !== who.building?.toLowerCase() ? ` (${who.where})` : "");
          // In a building the world knows, the party is still there: told as a spot of the streets, the Game Master took
          // it for the square (Sonnet builder playtest, 2027-01-01).
          const room = live.current.within;
          const inRoom = room && !!live.current.town?.buildings.some((each) => each.id === room);
          const walked = walkedRef.current + (apiRef.current?.takeWalked() ?? 0);
          walkedRef.current = 0;
          keepSpot();
          visitMutation.mutate(
            {
              chatId,
              to: inRoom ? room : WORLD_TOWN_SPOT,
              label: (inRoom && who.building ? label.replace(` in ${who.building}`, "") : label).slice(0, 320),
              walked,
            },
            {
              // Somebody the story knows answers at once, as on a place's map: a talk that only showed a notice read as
              // a key that does nothing (Sonnet builder playtest, 2027-01-01).
              onSuccess: () =>
                who.name && live.current.sendTurn
                  ? live.current.sendTurn(t("game.dungeon.goUpToNobody", { name: who.name }))
                  : toast.success(t("game.town.approached", { name: label })),
              onError: (error) =>
                toast.error(error instanceof Error && error.message ? error.message : t("game.town.walkFailed")),
            },
          );
        };
        api = await mountHd2dTown(host, {
          ownBuildings: indexLib.ownBuildings(
            { spec: planSpec, plainKit, kit: townKit ?? plainKit },
            live.current.town,
            sceneChron,
            earlyIndex,
          ),
          spec: { ...planSpec, chron: sceneChron },
          hour: live.current.skyHour ?? live.current.hour,
          day: live.current.day,
          season: live.current.season,
          mood: ["haunted", "derelict", "victorian", "flooded", "frozen"].includes(worldKitVariant(game.kit) ?? "")
            ? worldKitVariant(game.kit)
            : undefined,
          feast: live.current.feast,
          statue: live.current.statue,
          siege: live.current.siege,
          below: under?.way ?? null,
          onBelow: (way) => goBelow.current(way),
          weather: live.current.sceneWeather,
          exotic: live.current.partyExotic,
          clock: false,
          hq: !weakDevice(),
          kit: plainKit,
          townKit,
          people: settlement ? worldTownPeoples(game, settlement) : null,
          alone: game.edits?.onlyMade === true || settlement?.abandoned === true,
          tones: settlementId ? (worldTownTones(game, settlementId) ?? null) : null,
          guards: live.current.guards,
          partySheets: live.current.partySheets,
          tcell: kept ? kept.c : -1,
          arriveAt: kept ? [Math.floor(kept.x), Math.floor(kept.y)] : null,
          company: companyScene(
            live.current.town,
            homeWordsRef.current,
            businessRef.current,
            districtAtRef.current,
            districtCountRef.current,
            farmRef.current,
            layoutRef.current,
            sleeperRef.current,
          ),
          busyText: t("game.town3d.building"),
          promptText: (id, name) => townPrompt(t, id, id === "below" ? (under?.name ?? null) : name),
          canTalk: () => live.current.canWalk,
          debug: true,
          pieces: live.current.town?.pieces,
          sealed: (door) => {
            const building = placingRef.current?.byKey.get(door);
            const place = live.current.town?.buildings.find((each) => each.id === building)?.placeId;
            return !!place && live.current.locked?.[place] === "sealed";
          },
          roomsByHand: (door) => {
            const building = placingRef.current?.byKey.get(door);
            const town = live.current.town;
            return building && town ? worldInteriorByHand(game, town, building) : null;
          },
          onWhere: (next) => setWhere(next),
          onMusic: (near) => {
            const bands = near.filter((each) => each.place !== "party").sort((a, b) => b.level - a.level);
            if (!performingRef.current) bandRef.current = bands[0]?.id ?? null;
            music.near(near);
          },
          onBuild: (next) => setBuilding(next),
          onExit: () => {
            if (performingRef.current) useOverworldWorkStore.getState().stop();
            setMusicOpen(null);
            removeStoredValue(withinKey(chatId));
            keepSpot();
            setInside(false);
            setOwnedDoor(null);
            setRoomsOpen(false);
            setWithin(null);
            setCounter(null);
            setTavern(null);
            setPlaying(false);
            setForSale(null);
            setAtHome(null);
            setBelow(null);
          },
          onEnter: (door) => {
            setInside(true);
            setOwnedDoor(door.owned ? door.key : null);
            const building = placingRef.current?.byKey.get(door.key);
            // (where the story itself went in, those it told of are there too)
            setWithin(
              building ? { id: building, turnKey: followingRef.current || goingBack ? "" : turnKeyRef.current } : null,
            );
            const toldAs = readToldDoors(chatId, settlementId).find(([key]) => key === door.key);
            setIndoors(
              live.current.town?.buildings.find((each) => each.id === placingRef.current?.byKey.get(door.key))?.name ??
                homeWordsRef.current.get(door.key)?.replace(/^(?:an?|the) /iu, "") ??
                toldAs?.[1] ??
                counterName(door),
            );
            offerHome(door);
            openHome(door);
            // (a building the story names a shop has a counter too, whatever house it stands in,
            // and one it names somebody's cottage has none)
            const livedIn = !!toldAs && LIVED_IN.test(toldAs.slice(1).join(" "));
            const known = toldAs ? undefined : placingRef.current?.shopAt(door.key);
            const sells =
              !door.owned &&
              !door.empty &&
              !livedIn &&
              (known === undefined ? door.shop || SHOP_WORDS.test(counterName(door)) : known !== null);
            setCounter(sells ? (known?.title ?? counterName(door)) : null);
            setShopOf(sells && known ? known : null);
            setTavern(
              !door.owned &&
                !door.empty &&
                (door.inn || TAVERN_WORDS.test([counterName(door), ...(toldAs?.slice(1) ?? [])].join(" ")))
                ? counterName(door)
                : null,
            );
            setStallShut(false);
            setAllNight(sells && worldShopNeverShuts(game.kit, counterName(door), `${settlementId}|${door.key}`));
            const placing = placingRef.current;
            const walked = walkedRef.current + (apiRef.current?.takeWalked() ?? 0);
            walkedRef.current = 0;
            const at = apiRef.current?.position() ?? api?.position();
            if (at)
              writeStoredJson(withinKey(chatId), {
                settlementId,
                key: door.key,
                c: at.tcell ?? -1,
                x: at.x,
                y: at.y,
              } satisfies PartyWithin);
            keepSpot();
            // Before the world's buildings are placed (the first moments of a town), a door is told by its words.
            const worldId = placing?.byKey.get(door.key);
            const down = worldId && live.current.canWalk ? belowOf(worldId) : null;
            setBelow(down);
            const openWhole = () => {
              if (!down?.whole) return;
              enterMutation.mutate(
                { chatId, at: down.at },
                {
                  onSuccess: () => {
                    // Coming out of the map is coming out into the street.
                    removeStoredValue(withinKey(chatId));
                    setBelow(null);
                  },
                },
              );
            };
            // a door the story already went through: its telling has the minutes, and there is no visit to tell
            const told = followingRef.current;
            followingRef.current = false;
            if (told && !goingBack) openWhole();
            if (goingBack || told || !live.current.canWalk) return;
            visitMutation.mutate(
              worldId
                ? { chatId, to: worldId, walked }
                : { chatId, to: WORLD_TOWN_SPOT, label: doorWords(door), walked },
              {
                onSuccess: () => {
                  toast.success(
                    t("game.town.walked", {
                      name: worldId
                        ? (live.current.town?.buildings.find((each) => each.id === worldId)?.name ?? door.label)
                        : doorWords(door),
                    }),
                  );
                  openWhole();
                },
                onError: (error) =>
                  toast.error(error instanceof Error && error.message ? error.message : t("game.town.walkFailed")),
              },
            );
          },
          // The world's survivor groups hold the compounds (post-apocalyptic towns, the owner 2027-01-02).
          crews: town?.hd2d?.crews,
          emptyHolds: town?.hd2d?.emptyHolds,
          holdAnchor: (name: string) => holdAnchorsRef.current[name] ?? null,
          // The walking dead outside a dead city's walls reached the party: the fight with them starts, as with foes
          // who touch the party on a dungeon's map (zombie towns, the owner 2027-01-02).
          onCaught: (n) => {
            if (!live.current.canWalk || deadMutation.isPending) return false;
            deadMutation.mutate(
              { chatId, n },
              {
                onSuccess: () => live.current.caught?.(),
                onError: (error) =>
                  toast.error(error instanceof Error && error.message ? error.message : t("game.town3d.deadFailed")),
              },
            );
            return true;
          },
          // E beside a stall, a guard or a passer-by: the story is told the party goes up to them, as a door is.
          onTalk: (who) => {
            // The party's own stall or cart: its page, where goods, prices and whoever sells there are set.
            if (who.kind === "company") openCompanyPage();
            if (who.kind === "stall") {
              setCounter(t("game.town3d.counter.stall"));
              setShopOf(null);
              setAllNight(false);
              setStallShut(!!who.shut);
              setShopping("counter");
              // nobody is there to walk up to
              if (who.shut) return;
            }
            if (!live.current.canWalk || performingRef.current) return;
            // Musicians take a request; talking to them is a button in the same window.
            if (who.plays && !who.name && !who.lives && bandRef.current) {
              setMusicOpen({ band: bandRef.current, talk: () => goUpTo(who) });
              return;
            }
            goUpTo(who);
          },
          // A lock picked inside a building is told to the story like a visit (the GM hears of it next turn); a lock that holds is
          // only said here, so trying again costs no model call.
          onDoor: (ev) => {
            const name = `${ev.room} door`;
            if (ev.act === "failed") toast(t("game.town.lockFailed", { name }));
            if (ev.act !== "picked") return;
            toast.success(t("game.town.lockPicked", { name }));
            if (!live.current.canWalk) return;
            const walked = walkedRef.current + (apiRef.current?.takeWalked() ?? 0);
            walkedRef.current = 0;
            keepSpot();
            // told as where the party walked to ("the party has walked to …")
            const label = `the ${ev.room} door${ev.building?.label ? ` in ${ev.building.label}` : ""}, and picked its lock`;
            visitMutation.mutate({ chatId, to: WORLD_TOWN_SPOT, label: label.slice(0, 120), walked });
          },
          onSave: () => keepSpot(),
          onReady: () => {
            if (cancelled) return;
            setReady(true);
            // The world's town on the 3D buildings, and the layout for the Game Master, off the first frame.
            window.setTimeout(() => {
              if (cancelled) return;
              try {
                const index =
                  earlyIndex ??
                  indexLib.townIndex(indexLib.g2specOf(planSpec, townKit ?? plainKit), townKit ?? plainKit);
                const { byKey, anchors } = indexLib.placeWorldTown(
                  index,
                  live.current.town,
                  sceneChron,
                  api?.holds(),
                  api?.holdMaps(),
                );
                holdAnchorsRef.current = anchors ?? {};
                // the houses where a survivor group holds a prisoner: a guard of theirs at the door (shared held.ts)
                api?.setHeld(
                  [...byKey].flatMap(([key, id]) => {
                    const building = live.current.town?.buildings.find((each) => each.id === id);
                    return (building?.held ?? []).flatMap((each) =>
                      each.kind === "person" && each.by ? [{ key, by: each.by, who: each.what }] : [],
                    );
                  }),
                );
                // The inn the party has a room at is the town's inn, under its own name.
                for (const home of live.current.town?.homes ?? []) {
                  const house = lodgingOf(home);
                  const given = readToldDoors(chatId, settlementId);
                  const doors = [
                    ...given.map(([key, name]) => [key, name] as const),
                    ...[...byKey].flatMap(([key, id]) => {
                      const name = live.current.town?.buildings.find((each) => each.id === id)?.name;
                      return name ? [[key, name] as const] : [];
                    }),
                  ];
                  if (!house || townDoorNamed(house, doors)) continue;
                  const taken = new Set([...byKey.keys(), ...given.map(([key]) => key)]);
                  const key = indexLib.toldDoor(index, "inn", taken, sceneChron);
                  if (key) writeStoredJson(toldDoorsKey(chatId, settlementId), [...given, [key, house, "inn"]]);
                }
                // A cinema, a garage, a mage's tower: their own fronts on the street and their own rooms inside.
                api?.setVenues([
                  ...indexLib.venueDoors(live.current.town, byKey, plainKit),
                  ...toldVenues(readToldDoors(chatId, settlementId)),
                  ...indexLib.heldDoors(live.current.town, byKey),
                ]);
                // review runs (the scene's debug handle is set): where each world building went
                if ((window as unknown as { __hd2d?: unknown }).__hd2d)
                  (window as unknown as { __hd2dHeld?: unknown }).__hd2dHeld = {
                    lots: index.lots,
                    greats: index.greats,
                    byKey: [...byKey],
                    holds: api?.holds(),
                  };
                placingRef.current = {
                  index,
                  byKey,
                  spotWords: (key, info) => indexLib.spotWords(index, key, info),
                  venues: () => [
                    ...indexLib.venueDoors(live.current.town, byKey, plainKit),
                    ...indexLib.heldDoors(live.current.town, byKey),
                  ],
                  shopAt: (key) => {
                    const building = live.current.town?.buildings.find((each) => each.id === byKey.get(key));
                    if (!building || building.kind === "home") return undefined;
                    const shop = indexLib.buildingShop(building, plainKit);
                    // a workplace without a name keeps the words of its door
                    if (!building.name) return shop?.room ? { title: shop.room } : undefined;
                    return (
                      shop && {
                        title: building.name,
                        about: [building.about, shop.room].filter(Boolean).join(", "),
                        ...(building.sells ? { listed: building.id } : {}),
                      }
                    );
                  },
                  toldDoor: (words, taken) => indexLib.toldDoor(index, words, taken, sceneChron),
                };
                // For the Places window: what the story knows by name, then the town's own great buildings near its middle.
                // The places of the world itself first: a quest's teahouse and shrine fell off the end of a long list
                // (Sonnet builder playtest, 2026-12-31).
                const buildingOf = (id: string) => live.current.town?.buildings.find((each) => each.id === id);
                const story = [...byKey]
                  .flatMap(([key, id]) => {
                    const name = buildingOf(id)?.name;
                    return name && !homeWordsRef.current.has(key)
                      ? [[key, name, buildingOf(id)?.placeId !== undefined] as const]
                      : [];
                  })
                  .sort((a, b) => Number(b[2]) - Number(a[2]));
                const ofWorld = story.filter(([, , own]) => own).length;
                const seen = new Set<string>();
                // (none in a world of only its maker's own: nobody made them)
                const made = game.edits?.onlyMade === true;
                const greats = (made ? [] : index.greats).flatMap(({ key }) => {
                  if (story.some(([known]) => known === key)) return [];
                  const words = indexLib.spotWords(index, key).replace(/^the /, "");
                  if (seen.has(words)) return [];
                  seen.add(words);
                  return [[key, words.charAt(0).toUpperCase() + words.slice(1)] as const];
                });
                setNamed(
                  [...story.map(([key, name]) => [key, name] as const), ...greats].slice(0, Math.max(12, ofWorld)),
                );
                // For the end-to-end check: where the world's buildings stand.
                (window as unknown as { __hd2dPlacing?: unknown }).__hd2dPlacing = { byKey: [...byKey] };
                const streets = under ? (api?.streets() ?? null) : null;
                saveMutation.mutate({
                  chatId,
                  brief: {
                    settlementId,
                    ...(district ? { district } : {}),
                    text: (
                      (districtName
                        ? `The party is in ${districtName}, one district of ${settlement?.name ?? "the city"} (the others: ${districts
                            .filter((each) => each.key !== district)
                            .map((each) => each.name)
                            .join(", ")}). `
                        : "") + indexLib.townBrief(index, realCity?.pop, made)
                    ).slice(0, 1500),
                  },
                  // The town's plan kept as first seen, so its streets never move.
                  ...(live.current.town?.hd2d && !live.current.town.hd2d.kept
                    ? { kept: { settlementId, ...(district ? { district } : {}), spec } }
                    : {}),
                  ...(streets ? { below: { settlementId, ...(district ? { district } : {}), streets } } : {}),
                });
                keepSpot();
              } catch (error) {
                console.warn("[hd2d] town index", error);
              }
              if (within && readPartyWithin(chatId)?.key === within.key) {
                goingBack = true;
                try {
                  if (!api?.backInside(within.key)) removeStoredValue(withinKey(chatId));
                } finally {
                  goingBack = false;
                }
              }
              setPlaced(true);
            }, 400);
          },
        });
        if (cancelled) {
          api.dispose();
          return;
        }
        apiRef.current = api;
      } catch (error) {
        console.error("[hd2d] town", error);
        if (!cancelled) setFailed(error instanceof Error ? error.message : String(error));
      }
    })();
    return () => {
      cancelled = true;
      music.stop();
      if (apiRef.current) {
        keepSpot();
        apiRef.current.dispose();
      } else api?.dispose();
      apiRef.current = null;
      placingRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [specKey, settlementId]);

  // The hour and season follow the game's clock.
  useEffect(() => {
    apiRef.current?.setHour(skyHour ?? hour, day);
  }, [Math.floor(hour * 4), day, skyHour]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    apiRef.current?.setSeason(season);
  }, [season]);
  useEffect(() => {
    apiRef.current?.setFeast(feast, statue);
  }, [feast, statue]);
  useEffect(() => {
    apiRef.current?.setSiege(siege);
  }, [siege]);
  useEffect(() => {
    apiRef.current?.setWeather(sceneWeather, partyExotic);
  }, [sceneWeather, partyExotic]);
  useEffect(() => {
    apiRef.current?.setPartySheets(partySheets);
  }, [partySheets, ready]);
  // Those the last turn had speak stand by the party, unless it has walked away from them over the map since.
  const sheetOf = usePersonSheets();
  // In a building its maker gave somebody, they are there before any turn names them (Sonnet builder playtest, 2027-01-01:
  // "Visit Quartermaster Korr", and an empty store). Those of the last turn stay where it was told.
  const placedHere = within && town?.buildings.find((each) => each.id === within.id);
  // Those placed in none are at the first building of theirs with a door here: a quest's pump keeper was nowhere to be
  // found (Sonnet builder playtest, 2027-01-01).
  const roomOf = ({ id, at, lore }: { id: string; at?: string; lore?: true }) => {
    const doors = new Set(placingRef.current?.byKey.values());
    // The lore's people keep their day, as the setting tells it (the owner, 2027-01-02): found where the hour puts them.
    if (lore && town) {
      const where = worldTownWhere(town, id, hour, time?.day);
      return (town.buildings ?? []).find((each) => each.id === where && doors.has(each.id));
    }
    const theirs = (town?.buildings ?? []).filter((each) => each.people.includes(id) && doors.has(each.id));
    return at ? theirs.find((each) => each.placeId === at) : theirs[0];
  };
  const living = placedHere ? (residents ?? []).filter((each) => roomOf(each)?.id === placedHere.id) : [];
  const toldHere = peopleLeft.get(chatId) === turnKey || (living.length && within?.turnKey === turnKey) ? [] : people;
  const guests = JSON.stringify(
    [...(toldHere ?? []), ...living.filter((each) => !toldHere?.some(({ name }) => name === each.name))].flatMap(
      ({ name, about }) => {
        const sheet = sheetOf(name, about);
        // (a prisoner of this building stands in their cell or chains)
        const held = placedHere?.held?.find((each) => each.kind === "person" && each.what === name);
        return sheet ? [{ name, sheet, ...(held ? { held: held.by ?? (true as const) } : {}) }] : [];
      },
    ),
  );
  const guestsKey = `${turnKey ?? ""}${living.length ? `|${within!.id}` : ""}`;
  useEffect(() => {
    if (placed) apiRef.current?.setGuests(JSON.parse(guests), guestsKey);
  }, [guests, guestsKey, placed]);
  // The company's carts, stalls, fields and stations: drawn again when one is bought, moved or lost.
  // the businesses the company runs here, so their rooms are furnished for the trade
  const businessRef = useRef<Map<string, BusinessScene>>(new Map());
  businessRef.current = new Map(
    (companyView?.company.buildings ?? []).flatMap((b) => {
      const words = b.trade
        ? companyView?.trades?.find((each) => each.buildingId === companyBuildingId(b) && each.trade === b.trade)?.words
        : undefined;
      // the company's own people posted here and working it: serving, cooking at one of its stations, or on guard
      const staff = (companyView?.reserves ?? []).flatMap((r) => {
        if (r.post.kind !== "place" || r.post.placeId !== b.placeId) return [];
        const job = companyView?.company.members[r.id]?.job;
        const as =
          job?.kind === "serve"
            ? ("serve" as const)
            : job?.kind === "guard"
              ? ("guard" as const)
              : job?.kind === "craft" && b.stations.includes(job.station)
                ? ("cook" as const)
                : null;
        const sheet = as && sheetOf(r.name);
        return as && sheet ? [{ name: r.name, sheet, job: as }] : [];
      });
      return words && b.trade
        ? [
            [
              b.words,
              {
                words,
                trade: b.trade,
                served: b.lastServed ?? 0,
                hands: b.hands ?? 0,
                music: companyBusinessMusic(b, (b.hands ?? 0) > 0 || staff.some((one) => one.job === "serve")),
                staff,
                baths: b.baths ?? [],
                ...(b.bathSizes ? { bathSizes: b.bathSizes } : {}),
                ...(b.bathFor ? { bathFor: b.bathFor } : {}),
              },
            ] as const,
          ]
        : [];
    }),
  );
  const businessKey = JSON.stringify([...businessRef.current]);
  // the animals the company keeps here, by the words of the building that keeps them
  const farmRef = useRef<
    Map<string, { pens: Partial<Record<string, number>>; herds: Array<{ kind: string; count: number }> }>
  >(new Map());
  farmRef.current = new Map(
    (companyView?.company.buildings ?? []).flatMap((b) => {
      const pens = (b as { pens?: Partial<Record<string, number>> }).pens;
      const herds = (b as { herds?: Array<{ kind: string; count: number }> }).herds ?? [];
      return pens && Object.values(pens).some((n) => (n ?? 0) > 0) ? [[b.words, { pens, herds }] as const] : [];
    }),
  );
  const farmKey = JSON.stringify([...farmRef.current]);
  // build mode: the room uses and names chosen for each building, by its words
  const layoutRef = useRef<Map<string, BuildingLayout>>(new Map());
  layoutRef.current = new Map(
    (companyView?.company.buildings ?? []).flatMap((b) =>
      (b.layout?.rooms && Object.keys(b.layout.rooms).length) ||
      b.layout?.floors?.length ||
      b.layout?.walls?.length ||
      b.layout?.yard?.length
        ? [[b.words, b.layout] as const]
        : [],
    ),
  );
  const layoutKey = JSON.stringify([...layoutRef.current]);
  // who sleeps in each building the company has, room by room (the berths), with the words of their card for their tastes
  const { data: berths } = useGameBerths(chatId);
  const sleeperRef = useRef<
    Map<
      string,
      Array<Array<{ name: string; about?: string; wears?: { colour?: string; accent?: string; people?: string } }>>
    >
  >(new Map());
  // the colours the player chose for a member's clothes and armour and the people they are (a made figure keeps both),
  // for their room's palette and a keepsake of their own people
  const wearsOf = (name: string) => {
    const made = readRecipe(sheetOf(name));
    return made
      ? { colour: made.col?.top, accent: made.col?.trim || made.col?.accent, people: made.race ?? undefined }
      : undefined;
  };
  sleeperRef.current = new Map(
    (companyView?.company.buildings ?? []).flatMap((b) => {
      const slug = b.words
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 40);
      const space = berths?.lodgings
        .flatMap((lodging) => lodging.spaces)
        .find((each) => each.id === `building:${b.placeId}:${slug}`);
      const aboutOf = (name: string) => {
        const card = companyView?.reserves.find((r) => r.name === name)?.card;
        return card
          ? Object.values(card)
              .filter((v): v is string => typeof v === "string")
              .join(" ")
              .slice(0, 2000)
          : "";
      };
      const rooms = (space?.rooms ?? [])
        .filter((room) => room.sleepers.length)
        .map((room) => room.sleepers.map((name) => ({ name, about: aboutOf(name), wears: wearsOf(name) })));
      return rooms.length ? [[b.words, rooms] as const] : [];
    }),
  );
  const sleeperKey = JSON.stringify([...sleeperRef.current]);
  const companyKey = JSON.stringify([
    town?.carts ?? 0,
    (town?.homes ?? []).map((home) => [home.words, home.kind ?? "", home.stations ?? []]),
  ]);
  useEffect(() => {
    if (ready)
      apiRef.current?.setCompany(
        companyScene(
          live.current.town,
          homeWordsRef.current,
          businessRef.current,
          districtAtRef.current,
          districtCountRef.current,
          farmRef.current,
          layoutRef.current,
          sleeperRef.current,
        ),
      );
  }, [companyKey, businessKey, farmKey, layoutKey, sleeperKey, ready]);

  // The narration box lies over the bottom of the view: the town is told how much it covers, so the party is kept in
  // the middle of what is left to see (playtest, 2026-12-23: the party stood half hidden behind the box's top edge).
  const narrationCover = useNarrationCover(hostRef, ready);
  useEffect(() => {
    apiRef.current?.setInset(narrationCover);
    hostRef.current?.style.setProperty("--hd2d-cover", `${narrationCover}px`);
  }, [narrationCover]);

  // The clock holds while the party walks (a walk's minutes go on the clock with the visit), and the
  // party's spot is kept now and then.
  useEffect(() => {
    if (!ready) return;
    let lastSave = Date.now();
    let moved = 0;
    const timer = window.setInterval(() => {
      const step = apiRef.current?.takeWalked() ?? 0;
      if (undoneRef.current) return;
      walkedRef.current = Math.min(20000, walkedRef.current + step);
      // A walk about town that goes through no door still takes its time: whole minutes go on the clock as
      // they are walked, and a door visit tells only what is left over.
      const minutes = Math.floor(walkedRef.current / WORLD_TOWN_HD2D_CELLS_PER_MINUTE);
      if (minutes > 0 && !movingRef.current) {
        walkedRef.current -= minutes * WORLD_TOWN_HD2D_CELLS_PER_MINUTE;
        addMinutes(minutes);
      }
      movingRef.current = step > 0.05;
      reachSpot.current();
      moved += step;
      if (moved > 0.5 && Date.now() - lastSave > SAVE_EVERY_MS) {
        lastSave = Date.now();
        moved = 0;
        keepSpot();
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [ready, keepSpot, addMinutes]);

  // A spot the story waits at: come near it and the story goes on there and then, once each time the party walks up.
  const atSpots = useRef<Set<string> | null>(null);
  const reachSpot = useRef(() => {});
  reachSpot.current = () => {
    const here = inside ? null : apiRef.current?.view();
    if (!here || !town?.storySpots) return;
    const near = town.storySpots.filter(
      (spot) => Math.hypot(here.x - spot.x - 0.5, here.y - spot.y - 0.5) <= spot.near + 0.5,
    );
    const before = atSpots.current;
    // (waits until the turn being told is done)
    if (!canWalk || visitMutation.isPending) return;
    atSpots.current = new Set(near.map((spot) => `${spot.x},${spot.y}`));
    const spot = near.find((each) => !before?.has(`${each.x},${each.y}`));
    if (!spot) return;
    const walked = walkedRef.current;
    walkedRef.current = 0;
    keepSpot();
    visitMutation.mutate(
      {
        chatId,
        to: WORLD_TOWN_SPOT,
        label: where?.where ? `a spot out in the streets (${where.where})`.slice(0, 120) : "a spot out in the streets",
        walked,
        spot: { x: spot.x, y: spot.y },
      },
      { onSuccess: () => onSendTurn?.(t("game.town3d.spotTurn")) },
    );
  };

  // By train to another station: the walk to the platform and the ride go on the clock, and the story is told of it.
  const rideTo = (name: string) => {
    const view = apiRef.current;
    if (!view || !canWalk || visitMutation.isPending) return;
    const walked = walkedRef.current + view.takeWalked();
    const ride = view.ride(name);
    if (!ride) return;
    walkedRef.current = 0;
    keepSpot();
    visitMutation.mutate(
      {
        chatId,
        to: WORLD_TOWN_SPOT,
        label: view.stationWords(ride.to).slice(0, 120),
        walked,
        rode: { line: ride.line.slice(0, 80), from: ride.from.slice(0, 80), minutes: Math.min(180, ride.minutes) },
      },
      {
        onSuccess: () => toast.success(t("game.town3d.rode", { name: ride.to, minutes: ride.minutes })),
        onError: (error) =>
          toast.error(error instanceof Error && error.message ? error.message : t("game.town.walkFailed")),
      },
    );
  };

  // What the party has here: its houses, and the cart and stall it keeps on the square.
  const stall = (town?.homes ?? []).find((home) => home.kind === "stall");
  const places: Array<readonly [string, string]> = [
    ...homeWordsRef.current,
    ...(stall ? [["stall", stall.words] as const] : []),
    ...(town?.carts ? [["cart", t("game.town3d.yourCart")] as const] : []),
    // (Sonnet army playtest, 2026-12-26: five minutes about a city, and no grate found)
    ...(under ? [["below", t("game.town3d.wayDown", { name: under.name })] as const] : []),
    ...named,
    ...(residents ?? []).flatMap((each) => {
      const room = roomOf(each);
      const key = room && [...(placingRef.current?.byKey ?? [])].find(([, id]) => id === room.id)?.[0];
      if (!key) return [];
      return [
        [
          `who:${each.id}:${key}`,
          room.name ? t("game.town3d.personAt", { name: each.name, place: room.name }) : each.name,
        ] as const,
      ];
    }),
  ];
  const goHome = (picked: string) => {
    const key = picked.replace(/^who:[^:]*:/u, "");
    if (apiRef.current?.goTo(/^p\d+$/.test(key) ? Number(key.slice(1)) : key)) apiRef.current.focus();
    else toast.error(t("game.town.walkFailed"));
  };
  // The story moved on inside the town (Sonnet company playtest, 2026-12-24: it left the guildhall and later stood at the
  // Lantern Temple, and the screen stayed in the hall): to the door of the building the turn names, else out of the one
  // the player left.
  useEffect(() => {
    const view = apiRef.current;
    if (!placed || !turnKey || !view) return;
    const followed = followedTurns.get(chatId);
    followedTurns.set(chatId, turnKey);
    // (a new session's first look is followed too: it goes on where the last one left the party)
    if (followed === turnKey || !told || (!followed && !told.begins)) return;
    const here = !told.place || told.place.toLowerCase() === settlement?.name.toLowerCase();
    const doors = [
      ...[...(placingRef.current?.byKey ?? [])].flatMap(([key, id]) => {
        const name = town?.buildings.find((building) => building.id === id)?.name;
        return name ? [[key, name] as const] : [];
      }),
      ...readToldDoors(chatId, settlementId ?? "").map(([key, name]) => [key, name] as const),
      ...places.filter(([key]) => !key.startsWith("who:")),
    ];
    // A place tag may name the building itself, not the town: its words get a door like the player's own.
    // The tag stands where the turn ended, so a building it names is one the party is in.
    const known = game.world.places.map((place) => place.name);
    const tagged =
      !here &&
      (isTaggedBuilding(told.place!, [settlement?.name ?? ""]) || isEnteredByName(told, known, settlement?.size));
    // A building just given its spot is where the player was going, unless they named a door the town has.
    const stood = here && !told.toward.some((name) => townDoorNamed(name, doors)) ? (told.stands ?? []) : [];
    const inside = told.inside || tagged || stood.length > 0;
    // A street or a riverbank the tag names is where the party ended up, whatever building it set out for.
    const outside = !here && !told.inside && isToldQuarter(told, settlement?.size, [settlement?.name ?? ""]);
    for (const name of here ? [...stood, ...told.toward] : outside ? [told.place!] : [told.place!, ...told.toward]) {
      if (name.toLowerCase() === settlement?.name.toLowerCase()) continue;
      if (isInTheHouse(name) && readPartyWithin(chatId)) continue;
      // the party's own place first, whatever else goes by that name
      let key = townDoorNamed(name, [...homeWordsRef.current]) ?? townDoorNamed(name, doors);
      const placing = placingRef.current;
      if (
        !key &&
        placing &&
        settlementId &&
        ((tagged && name === told.place) || stood.includes(name) || isToldBuilding(name, told.inside))
      ) {
        const given = readToldDoors(chatId, settlementId);
        // "the drugstore" says better than "Pell's" which building it is
        const kind =
          ((name === told.place || stood.includes(name)) &&
            (told.toward.find((word) => isToldBuilding(word, true)) ?? told.kind)) ||
          name;
        const made = placing.toldDoor(kind, new Set([...placing.byKey.keys(), ...given.map(([door]) => door)]));
        if (made) {
          key = made;
          const now: typeof given = [...given, kind === name ? [made, name] : [made, name, kind]];
          writeStoredJson(toldDoorsKey(chatId, settlementId), now);
          view.setVenues([...placing.venues(), ...toldVenues(now)]);
        }
      }
      if (!key) continue;
      if (readPartyWithin(chatId)?.key === key) return;
      followingRef.current = inside;
      if (view.goTo(/^p\d+$/.test(key) ? Number(key.slice(1)) : key, inside))
        view.takeWalked(); // the telling's own time counts
      else followingRef.current = false;
      return;
    }
    // (the map lists some quarters of a real city as places of it: "Pilsen" left the party standing in Chinatown, Sonnet
    // V20 playtest, 2026-12-27)
    const elsewhere = known.filter((place) => !worldCityQuarter(settlement?.name ?? "", place));
    // (and so is a plant or a park the world lists inside the town: the party stayed at a jeweler's, Sonnet Werewolf
    // playtest, 2026-12-27)
    const listed = here ? undefined : worldPlaceByName(game.world, told.place!);
    const within =
      !!listed &&
      !!settlement &&
      listed.rank === undefined &&
      worldSettlementOf(game, listed.id)?.id === settlement.id &&
      !worldOutInTheLand(listed, settlement);
    if (!here && (within || isToldQuarter(told, settlement?.size, elsewhere))) {
      // the party's own shop stands on that street
      const own = [...homeWordsRef.current].find(([, words]) =>
        words.toLowerCase().includes(told.place!.toLowerCase()),
      );
      if (own && readPartyWithin(chatId)?.key === own[0]) return;
      if (own && view.goTo(/^p\d+$/.test(own[0]) ? Number(own[0].slice(1)) : own[0], false)) {
        view.takeWalked();
        return;
      }
      view.goToSpot(told.place!);
      view.takeWalked();
      return;
    }
    if ((!here || !told.place) && isToldOutside(told)) {
      leaveRef.current();
      return;
    }
    if (here && told.leaving) view.stepOut();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placed, turnKey, told]);
  // The place window (GameHud) names the town, its quarter and its weather while the party is in it.
  const spotName = settlement?.name;
  const spotDetail = [
    inside ? indoors : null,
    where?.quarter,
    inside ? null : where?.trade,
    besieged
      ? `⚔ ${t(besieged.streets ? "game.overworld.foughtForBy" : "game.overworld.besiegedBy", { side: besieged.by })}`
      : null,
    weather && !inside
      ? t(
          partyInSpace && weather === "clear"
            ? "game.combat.weather.spaceCalm"
            : partyExotic && EXOTIC_WEATHER_KINDS[partyExotic]?.includes(weather)
              ? `game.combat.weather.exotic.${partyExotic}.${weather}`
              : `game.combat.weather.type.${weather}`,
        )
      : null,
  ]
    .filter(Boolean)
    .join(" · ");
  useEffect(() => {
    useGameMenuStore.setState({
      spot: spotName
        ? {
            name: spotName,
            detail: spotDetail,
            weather: weather && !inside && !(partyInSpace && weather === "clear") ? weather : null,
          }
        : null,
    });
    return () => useGameMenuStore.setState({ spot: null });
  }, [spotDetail, spotName, weather, inside, partyInSpace]);
  const leave = () => {
    removeStoredValue(withinKey(chatId));
    keepSpot();
    // The walk since the last door, on the clock before the party leaves town.
    const walked = walkedRef.current + (apiRef.current?.takeWalked() ?? 0);
    walkedRef.current = 0;
    addMinutes(Math.round(walked / WORLD_TOWN_HD2D_CELLS_PER_MINUTE));
    onLeave();
  };
  leaveRef.current = leave;

  return (
    <div
      className="absolute inset-0 z-20 overflow-hidden"
      role="region"
      aria-label={t("game.town.region")}
      data-testid="hd2d-town"
    >
      <style>{SCENE_CSS}</style>
      <div ref={hostRef} className="hd2d-host" />
      {/* said from the first moment: the scene's own words come only once its code is loaded, and a reload stood on a
          black screen for seconds (Sonnet army playtest, 2026-12-26) */}
      {!ready && !failed && (
        <div className="hd2d-busy">
          <span className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("game.town3d.building")}
          </span>
        </div>
      )}
      {ready && (
        <GamePlaces
          title={t("game.hud.fastTravel")}
          rows={canWalk ? places.map(([key, words]) => ({ id: key, name: words, onPick: () => goHome(key) })) : []}
          more={() => [
            // the stations nearest the party, where the city has elevated trains (Sonnet GURPS playtest: found by
            // the story only)
            // and from a station, the train to the others (owner's list, 2026-12-29: trains drawn but not rideable)
            ...(canWalk && !inside ? (apiRef.current?.stations().slice(0, STATIONS_SHOWN) ?? []) : []).map((stop) => {
              const ride = visitMutation.isPending ? null : (apiRef.current?.ride(stop.name, true) ?? null);
              return {
                id: `station ${stop.name}`,
                name: stop.name,
                note: ride
                  ? t("game.town3d.rideTo", { line: ride.line, minutes: ride.minutes })
                  : t("game.town3d.station", { line: stop.line }),
                onPick: () => {
                  const view = apiRef.current;
                  if (!view) return;
                  if (ride) rideTo(stop.name);
                  else view.goToSpot(view.stationWords(stop.name));
                  view.focus();
                },
              };
            }),
            ...(overworld?.onlineShop
              ? [
                  {
                    id: "online",
                    name: t("game.overworld3d.online.title"),
                    note: parcel ? t("game.overworld3d.online.parcelReady") : undefined,
                    onPick: () => setShopping("online"),
                  },
                ]
              : []),
            // the city's other districts, each drawn as a town of its own (the owner, 2027-01-01)
            ...(canWalk && !inside && settlementId
              ? districts
                  .filter((each) => each.key !== district)
                  .map((each) => ({
                    id: `district ${each.key}`,
                    name: each.name,
                    note: t("game.town3d.district", { city: settlement?.name ?? "" }),
                    onPick: () => {
                      if (!districtMutation.isPending) districtMutation.mutate({ chatId, settlementId, key: each.key });
                    },
                  }))
              : []),
            { id: "leave", name: t("game.town.leave"), note: t("game.hud.leaveTown"), onPick: leave },
          ]}
        />
      )}
      {/* the chat's round buttons sit below this, not on it */}
      <OverworldWorkBar />
      {(parcel || musicHere) && !inside && (
        <div data-chat-window-top-obstacle className="gm-skin gm-hudright">
          {parcel ? (
            <button
              type="button"
              className="gm-chip"
              onClick={() => setShopping("online")}
              data-component="Hd2dTownView.OnlineButton"
            >
              <Package size={16} aria-hidden="true" />
              {t("game.overworld3d.online.parcelReady")}
            </button>
          ) : null}
          {musicHere ? (
            <button type="button" className="gm-chip" onClick={openMusic} data-component="Hd2dTownView.Music">
              <Music size={16} aria-hidden="true" />
              {t("game.music.title")}
              <Key name="N" />
            </button>
          ) : null}
        </div>
      )}
      {inside && !building && (   // hidden in build mode, which has its own bar (playtest 2027-01-02)
        <div data-chat-window-top-obstacle className="gm-skin gm-hudright">
          {hasShop ? (
            <button
              type="button"
              className="gm-chip"
              onClick={() => setShopping("counter")}
              data-component="Hd2dTownView.Counter"
            >
              <ShoppingBag size={16} aria-hidden="true" />
              {t("game.shop.open")}
              <Key name="X" />
            </button>
          ) : null}
          {tavern ? (
            <button
              type="button"
              className="gm-chip"
              onClick={() => setPlaying(true)}
              data-component="Hd2dTownView.Tavern"
            >
              <Dices size={16} aria-hidden="true" />
              {t("game.tavern.open")}
              <Key name="Y" />
            </button>
          ) : null}
          {tavern && musicHere ? (
            <button type="button" className="gm-chip" onClick={openMusic} data-component="Hd2dTownView.Music">
              <Music size={16} aria-hidden="true" />
              {t("game.music.title")}
              <Key name="N" />
            </button>
          ) : null}
          {heldBy ? (
            <span className="gm-chip">
              <Lock size={16} aria-hidden="true" />
              {t("game.town3d.heldBy", { who: heldBy })}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => {
                apiRef.current?.stepOut();
                apiRef.current?.focus();
              }}
              className="gm-chip"
            >
              <DoorOpen size={16} />
              {t("game.town3d.stepOut")}
            </button>
          )}
        </div>
      )}
      {below && (
        <div
          className="gm-skin gm-window gm-card gm-doorcard"
          data-component="Hd2dTownView.Below"
          role="dialog"
          aria-label={below.name}
        >
          <h3>{below.name}</h3>
          <button
            type="button"
            disabled={!canWalk || enterMutation.isPending}
            onClick={() =>
              enterMutation.mutate(
                { chatId, at: below.at },
                {
                  onSuccess: () => setBelow(null),
                  onError: (error) =>
                    toast.error(error instanceof Error && error.message ? error.message : t("game.town.goDownFailed")),
                },
              )
            }
            className="gm-button is-primary"
          >
            <ArrowDownToLine size={16} aria-hidden="true" />
            {t("game.town.goDown")}
          </button>
        </div>
      )}
      {ownedDoor && !roomsOpen && !building && (
        <button
          type="button"
          className="gm-skin gm-button is-small hd2d-roomsbutton hd2d-buildbutton"
          data-component="Hd2dTownView.BuildButton"
          onClick={() => apiRef.current?.build.start()}
        >
          {t("game.town3d.build.open")}
        </button>
      )}
      {ownedDoor && building && (
        <Hd2dBuildPanel
          state={building}
          busy={companyChange.isPending}
          build={apiRef.current?.build}
          furnish={companyView?.furnish}
          currency={companyView?.company.currency ?? []}
          onSave={() => {
            const words = homeWordsRef.current.get(ownedDoor);
            const b = companyView?.company.buildings.find((each) => each.words === words && !each.lapsed);
            // build mode stays open until the company takes the save: a refused save (not enough money) keeps every change
            const saved = apiRef.current?.build.draft();
            if (!b || !saved) return;
            companyChange.mutate(
              { action: "layout", buildingId: companyBuildingId(b), ...saved },
              {
                onSuccess: () => {
                  apiRef.current?.build.stop(true);
                  toast.success(t("game.town3d.build.saved"));
                },
                onError: (error) =>
                  toast.error(
                    error instanceof Error && /money/i.test(error.message)
                      ? t("game.town3d.build.saveNoMoney")
                      : t("game.town3d.build.saveFailed", { why: error instanceof Error ? error.message : "" }),
                  ),
              },
            );
          }}
          pending={
            companyView?.company.buildings.find(
              (each) => each.words === homeWordsRef.current.get(ownedDoor) && !each.lapsed,
            )?.layout?.wallsPending?.length ?? 0
          }
          onWalls={(change) => {
            const words = homeWordsRef.current.get(ownedDoor);
            const b = companyView?.company.buildings.find((each) => each.words === words && !each.lapsed);
            if (b) companyChange.mutate({ action: "walls", buildingId: companyBuildingId(b), changes: [change] });
          }}
        />
      )}
      {ownedDoor && !roomsOpen && !building && (
        <button
          type="button"
          className="gm-skin gm-button is-small hd2d-roomsbutton"
          data-component="Hd2dTownView.RoomsButton"
          onClick={() => setRoomsOpen(true)}
        >
          {t("game.town3d.rooms.open")}
        </button>
      )}
      {ownedDoor && roomsOpen && (
        <Hd2dRoomsPanel
          rooms={() => apiRef.current?.roomsHere() ?? null}
          buildingId={(() => {
            const words = homeWordsRef.current.get(ownedDoor);
            const b = companyView?.company.buildings.find((each) => each.words === words && !each.lapsed);
            return b ? companyBuildingId(b) : null;
          })()}
          layoutKey={layoutKey}
          busy={companyChange.isPending}
          send={(action) => companyChange.mutate(action)}
          onClose={() => setRoomsOpen(false)}
        />
      )}
      {atHome && !building && (
        <div
          className="gm-skin gm-window gm-card gm-doorcard"
          data-component="Hd2dTownView.Home"
          role="dialog"
          aria-label={t(atHomeTitle)}
        >
          <h3>{t(atHomeTitle)}</h3>
          <b className="first-letter:uppercase">{atHome.words}</b>
          {!atHomeKind && <p className="gm-muted">{t("game.town3d.home.rest")}</p>}
          {atHome.error ? (
            <p className="gm-muted">{atHome.error}</p>
          ) : !atHome.store ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <div className="gm-pair">
              {(
                [
                  ["kept", atHome.store.kept, true],
                  ["carried", atHome.store.carried, false],
                ] as const
              ).map(([which, list, take]) => (
                <div key={which} className="min-w-0">
                  <h4>{t(`game.town3d.home.${which}`)}</h4>
                  <ul className="max-h-48 overflow-y-auto">
                    {list.length === 0 && <li className="gm-muted">{t("game.town3d.home.nothing")}</li>}
                    {list.map((stack) => (
                      <li key={stack.id} className="gm-cardrow">
                        <span className="min-w-0 break-words" title={stack.name}>
                          {stack.quantity > 1
                            ? t("game.town3d.home.stack", { count: stack.quantity, name: stack.name })
                            : stack.name}
                        </span>
                        <button
                          type="button"
                          disabled={storeMutation.isPending}
                          onClick={() => moveStack(stack.id, take)}
                          className="gm-button is-small"
                        >
                          {t(take ? "game.town3d.home.take" : "game.town3d.home.leave")}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
          <div className="gm-actions">
            {atHome.store && (
              <button
                type="button"
                disabled={homeEnd.isPending}
                onClick={() => void endHome(worldHomeIsTenancy(atHome.store!.home) ? "left" : "sold")}
                className="gm-button"
              >
                {t(
                  atHome.store.home.how === "provided"
                    ? "game.town3d.home.giveBack"
                    : atHome.store.home.how === "rented"
                      ? "game.town3d.home.giveUp"
                      : "game.town3d.home.sell",
                )}
              </button>
            )}
            <button type="button" onClick={() => setAtHome(null)} className="gm-button">
              {t("game.town3d.home.close")}
            </button>
          </div>
        </div>
      )}
      {overworld &&
      (shopping === "online" ? overworld.onlineShop : shopping && counter && overworld.supplyShop?.length) ? (
        <GameShop
          key={shopping}
          title={shopping === "online" ? t("game.overworld3d.online.title") : counter!}
          sides={shopping === "online" ? ["order"] : undefined}
          hours={
            shopping === "counter" && allNight
              ? t(shutNow ? "game.town3d.counter.allNightNow" : "game.town3d.counter.allNight")
              : undefined
          }
          overworld={overworld}
          held={carried}
          goods={shopGoodsFor(counter ?? "", overworld.supplyShop ?? [], shopOf ?? undefined)}
          disabled={!canWalk || (shopping === "counter" && shopShut) || trading}
          waiting={
            shopping === "counter" && shopShut
              ? t("game.town3d.counter.shut")
              : canWalk
                ? undefined
                : t(fighting ? "game.overworld3d.waitFight" : "game.overworld3d.waitNarration")
          }
          onBuy={(item, count) => trade({ kind: "buy", item, count })}
          onSell={(goods, count) => trade({ kind: "sell", goods, count })}
          onOrder={(item, count) => trade({ kind: "order", item, count })}
          onCollect={() => trade({ kind: "collect" })}
          onClose={() => {
            setShopping(null);
            // a stall is left with its window; a shop is still around the party
            if (!inside) setCounter(null);
            apiRef.current?.focus();
          }}
        />
      ) : null}
      {musicOpen ? (
        <MusicWindow
          chatId={chatId}
          place={inside ? (tavern ? "inn" : null) : "street"}
          band={!!musicOpen.band}
          canAct={canWalk}
          onPerform={(performance) => void perform(performance)}
          onRequest={(song) => {
            if (musicOpen.band)
              requestsRef.current.songs.set(
                musicOpen.band,
                song === "tune" ? { tune: Math.floor(Math.random() * 1e6) } : { song },
              );
          }}
          onTalk={
            musicOpen.talk &&
            (() => {
              musicOpen.talk?.();
              setMusicOpen(null);
              apiRef.current?.focus();
            })
          }
          onClose={() => {
            setMusicOpen(null);
            apiRef.current?.focus();
          }}
        />
      ) : null}
      {tavern && playing ? (
        <TavernGames
          chatId={chatId}
          title={tavern}
          onClose={() => {
            setPlaying(false);
            apiRef.current?.focus();
          }}
        />
      ) : null}
      {forSale && (
        <div
          className="gm-skin gm-window gm-card gm-doorcard"
          data-component="Hd2dTownView.ForSale"
          role="dialog"
          aria-label={t("game.town3d.home.forSale")}
        >
          <h3>{t("game.town3d.home.forSale")}</h3>
          <b className="first-letter:uppercase">{forSale.words}</b>
          {forSale.error ? (
            <p className="gm-muted">{forSale.error}</p>
          ) : !forSale.quote ? (
            <Loader2 size={18} className="animate-spin" />
          ) : forSale.quote.owned ? (
            <p className="gm-muted">{t("game.town3d.home.owned")}</p>
          ) : (
            <>
              <p>{t("game.town3d.home.asking", { price: forSale.quote.priceSaid, rent: forSale.quote.rentSaid })}</p>
              {forSale.quote.taxSaid && (
                <p className="gm-muted">{t("game.town3d.home.tax", { tax: forSale.quote.taxSaid })}</p>
              )}
              <p className="gm-muted">{t("game.town3d.home.purse", { purse: forSale.quote.purseSaid })}</p>
              {(forSale.quote.party?.length ?? 0) > 1 && (
                <fieldset className="flex flex-wrap gap-x-4 gap-y-1" data-component="Hd2dTownView.Owners">
                  <legend className="gm-muted">{t("game.town3d.home.owners")}</legend>
                  {forSale.quote.party!.map((name) => (
                    <label key={name} className="flex min-h-11 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={forSale.owners.includes(name)}
                        onChange={(event) =>
                          setForSale((now) =>
                            now
                              ? {
                                  ...now,
                                  owners: event.target.checked
                                    ? [...now.owners, name]
                                    : now.owners.length > 1
                                      ? now.owners.filter((each) => each !== name)
                                      : now.owners,
                                }
                              : now,
                          )
                        }
                      />
                      {name}
                    </label>
                  ))}
                </fieldset>
              )}
            </>
          )}
          <div className="gm-actions">
            {forSale.quote && !forSale.quote.owned && !forSale.error && (
              <>
                <button
                  type="button"
                  disabled={homeMutation.isPending || forSale.quote.purse < forSale.quote.price}
                  title={forSale.quote.purse < forSale.quote.price ? t("game.town3d.home.cannotAfford") : undefined}
                  onClick={() => takeHome("bought")}
                  className="gm-button is-primary"
                >
                  {t("game.town3d.home.buy")}
                </button>
                <button
                  type="button"
                  disabled={homeMutation.isPending || forSale.quote.purse < forSale.quote.rent}
                  title={forSale.quote.purse < forSale.quote.rent ? t("game.town3d.home.cannotAfford") : undefined}
                  onClick={() => takeHome("rented")}
                  className="gm-button"
                >
                  {t("game.town3d.home.rent")}
                </button>
              </>
            )}
            <button type="button" onClick={() => setForSale(null)} className="gm-button">
              {t("game.town3d.home.notNow")}
            </button>
          </div>
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-black/80 p-6 text-center text-sm text-white/80">
          <div>
            <p>{t("game.town3d.failed")}</p>
            <p className="mt-1 text-xs text-white/50">{failed}</p>
            <button type="button" onClick={onLeave} className="mt-3 rounded-md bg-white/10 px-3 py-1 hover:bg-white/20">
              {t("game.town.leave")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

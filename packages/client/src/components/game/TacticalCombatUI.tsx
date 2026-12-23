import { usePartyBeast, usePartySpriteArt, usePartySpriteKit } from "./PartySpriteArt";
import { CombatWeatherSummary } from "./CombatWeatherSummary";
import { useUIStore } from "../../stores/ui.store";
import { CombatAiControls } from "./CombatAiControls";
import { CreatureArtFigure, foeFigure, useCreatureFacings, useCreaturePacks } from "./CreatureArt";
// Game: Tactical (grid) Combat UI
//
// A Fire Emblem / Final Fantasy Tactics style grid battle that runs entirely
// off the shared pure engine (`packages/shared/src/features/tactical-combat`).
// The client renders + animates; the SERVER resolves actions (start + action
// endpoints) so the seeded RNG stays authoritative. Client-side we only use the
// engine's PURE read helpers (movement/target/forecast/summary) for highlights
// and previews — never to mutate battle state.
//
// Visual language mirrors GameCombatUI where practical: HP/MP bars, floating
// damage numbers, crit flashes, sprite/emoji/initial tokens, SFX hooks, and the
// same `onCombatEnd(outcome, CombatSummary)` contract that drives GM narration.
//
// The root is TRANSLUCENT over GameSurface's crossfaded scene background (like
// classic GameCombatUI): a dark scrim + radial vignette let the scene art show
// through while the grid stays readable. Terrain palettes are themed by the
// authoritative `state.environment` so restored snapshots keep their look.
// ──────────────────────────────────────────────
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Backpack,
  Crosshair,
  Crown,
  Eye,
  Flag,
  Footprints,
  Heart,
  Hourglass,
  Menu,
  RotateCcw,
  ScrollText,
  Shield,
  Skull,
  Sparkles,
  Sword,
  Undo2,
  UserRound,
  Users,
  Wind,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "../../lib/utils";
import { namedBeat, tacticalBeat, type NamedBlow } from "../../lib/board3d/beats";
import type { Board3dApi, Board3dFighter } from "../../lib/board3d/scene";
import { marinaraSkillEstimateLabel } from "../../lib/marinara-skill-estimate";
import { boardCellArt, boardSliceStyle, useBoardArt } from "../../lib/board-art";
import { audioManager } from "../../lib/game-audio";
import { useGameAssetManifest } from "../../hooks/use-game-assets";
import { useTacticalCombatStart, useTacticalCombatAction } from "../../hooks/use-game";
import { useUpdateChatMetadata } from "../../hooks/use-chats";
import { useCombatScreenStore } from "../../stores/combat-screen.store";
import {
  TERRAIN_DATA,
  type TacticalTerrain,
  CLASS_PROFILES,
  getMovementRange,
  getTargetsInRange,
  currentTacticalActor,
  forecastAttack,
  hasLineOfSight,
  reachFrom,
  elevationAt,
  buildTacticalSummary,
  type CombatWeather,
  type Combatant,
  type CombatSummary,
  type CombatSkill,
  type CombatItemEffect,
  type TacticalCombatState,
  type TacticalUnit,
  type TacticalAction,
  type TacticalEvent,
  type TacticalCoord,
  type TacticalBattlefieldBrief,
  type TacticalClass,
  creatureArtVariant,
  type CreatureFacing,
  type CreaturePack,
  type CreaturePackCreature,
} from "@marinara-engine/shared";
import { useTranslation as useUiTranslation } from "react-i18next";
import type { DirectedCombatView } from "@marinara-engine/shared";
import { CombatSpoils } from "./CombatSpoils";
import {
  TACTICAL_BOARD_KEYFRAMES,
  TERRAIN_PALETTES,
  TILE_ALPHA,
  TILE_TEXTURES,
  TILE_TINT_ALPHA,
  TILE_TINT_ALPHA_THEMED,
  initialsOf,
  resolveSprite,
  resolveTerrainIcon,
  ringColorFor,
  tileShadow,
  heightWash,
} from "../../lib/tactical-board-look";
import { TokenPicture } from "./TokenPicture";
import {
  fightTakesKey,
  FightEnd,
  FightersList,
  FightMenu,
  FightNotice,
  FightOrder,
  FightPortrait,
  FightStatuses,
  FightTarget,
  FightWindow,
  type FightCommand,
} from "./FightHud";
import { Bar, Key } from "./menu/parts";
import { useGameMenuStore } from "../../stores/game-menu.store";
import {
  Board3dBackdrop,
  BOARD3D_LIFT,
  BOARD3D_TOKEN,
  board3dFeet,
  board3dFront,
  board3dHides,
  board3dPlane,
  board3dSeen,
  board3dStand,
  board3dStep,
  useBoard3dTurn,
} from "./Board3dBackdrop";
import { scrollBehavior } from "../../lib/reduced-motion";
import { overworld3dOn } from "./Overworld3dView";
import { useOutcomeAfterFigures } from "./use-outcome-after-figures";

// Props

interface TacticalCombatUIProps {
  /** The setting's own words for the kinds of tile it names; the rest keep their
   *  localized names. */
  tileWords?: Partial<Record<TacticalTerrain, string>>;
  directed?: {
    state: TacticalCombatState;
    /** Each fighter's own class by unit id (a Herald), said in place of the board's class (a mage). */
    classLabels?: Record<string, string>;
    actorId?: string;
    items: Array<{ name: string; quantity: number; effect: CombatItemEffect }>;
    canAct: boolean;
    busy: boolean;
    onAction: (action: TacticalAction) => void;
    /** The fight's own lines, for its figures on the 3D board to act out as they come. */
    log?: ReadonlyArray<NamedBlow & { text: string }>;
    /** Who of the party may begin their turn now, and how they do. */
    ready?: readonly string[];
    onBegin?: (unitId: string) => void;
    /** What whoever acts has loaded or channels. */
    loads?: (actor: Combatant) => ReactNode;
    /** What else is known of the fight: bosses' extra actions, who can still react. */
    notes?: readonly string[];
    /** What the won fight gave, once it is over. */
    spoils?: DirectedCombatView["spoils"];
  };
  chatId: string;
  /** Player party combatants (same array classic GameCombatUI receives). */
  party: Combatant[];
  /** Enemy combatants. */
  enemies: Combatant[];
  /** Difficulty label from the game setup (engine normalizes unknowns to "normal"). */
  difficulty?: string;
  /**
   * Scene-derived battlefield environment (e.g. "forest", "snow", "spaceship").
   * Drives the initial terrain theming; the authoritative palette source once
   * the battle starts is `state.environment` (so restored snapshots keep theme).
   */
  environment?: string | null;
  /** Scene-derived starting formation (e.g. "ambush", "surrounded"). Passed to the start endpoint. */
  formation?: string | null;
  /** GM-proposed terrain brief for generated tactical battlefields. */
  battlefield?: TacticalBattlefieldBrief | null;
  /** Recoverable GM terrain-brief validation error; lets the user retry with generated terrain. */
  battlefieldError?: string | null;
  /** Keep the pending encounter setup aligned with the accepted terrain after fallback. */
  onBattlefieldReady?: (state: TacticalCombatState) => void;
  /** Restore an in-progress battle after a refresh (from chat metadata snapshot). */
  initialState?: TacticalCombatState | null;
  /** The party combatant that is the player's own persona (gets the crown marker). */
  playerCombatantId?: string | null;
  /** Called when combat ends. Same contract as classic GameCombatUI → drives GM narration. */
  onCombatEnd: (outcome: "victory" | "defeat" | "flee", summary: CombatSummary) => void;
  /** Lets the GM adjudicate a freeform maneuver (parity with classic, currently unused UI-side). */
  onCustomInstruction?: (instruction: string) => void;
}

// SFX (reuse classic combat sound tags)

const SFX = {
  start: "sfx:combat:sword-unsheathe",
  select: "sfx:ui:menu-confirm",
  hover: "sfx:ui:menu-hover",
  attack: "sfx:combat:sword-swing",
  crit: "sfx:combat:sword-swing-2",
  miss: "sfx:combat:sword-swing-3",
  hit: "sfx:combat:spell-hit",
  magic: "sfx:combat:magic-cast",
  defend: "sfx:combat:chainmail",
  item: "sfx:ui:potion",
  victory: "sfx:ui:coin-pickup",
  defeat: "sfx:ui:menu-cancel",
} as const;

// Animation timing (per event kind)

const NOBODY: ReadonlySet<string> = new Set();

const EVENT_DELAY: Record<string, number> = {
  move: 340,
  phase: 950,
  damage: 640,
  crit: 820,
  counter: 640,
  heal: 640,
  miss: 560,
  skill: 500,
  item: 560,
  status: 480,
  terrain: 400,
  defeat: 620,
  victory: 700,
  "defeat-end": 700,
  flee: 700,
};

// Read the authoritative environment off state without depending on the shared
// type having the field yet (the engine agent adds `environment?: TacticalEnvironment`).
function environmentOf(state: TacticalCombatState | null): string | undefined {
  return (state as { environment?: string } | null)?.environment ?? undefined;
}

// Class helpers
//
// R3-A adds `TacticalClass`, `CLASS_PROFILES`, and `TacticalUnit.unitClass?`. Old
// snapshots predate `unitClass`, so every read goes through `unitClassOf`, which
// falls back to "fighter" for absent/invalid values.

const CLASS_ICONS: Record<TacticalClass, typeof Sword> = {
  fighter: Sword,
  knight: Shield,
  rogue: Wind,
  archer: Crosshair,
  mage: Sparkles,
  healer: Heart,
};

function unitClassOf(unit: TacticalUnit): TacticalClass {
  const uc = (unit as { unitClass?: string }).unitClass;
  return uc && Object.prototype.hasOwnProperty.call(CLASS_PROFILES, uc) ? (uc as TacticalClass) : "fighter";
}

/** "1" for melee, "2-3" where the reach is a spread. */
const rangeText = (range: { min: number; max: number }) =>
  range.min === range.max ? `${range.min}` : `${range.min}-${range.max}`;

function movementLabelKey(mode: TacticalUnit["movementMode"]): string {
  if (mode === "fly") return "ui.game.tacticalcombatui.movementFlying";
  if (mode === "teleport") return "ui.game.tacticalcombatui.movementTeleporting";
  return "ui.game.tacticalcombatui.movementWalking";
}

function battlefieldSizeLabelKey(size: string): string {
  if (size === "small") return "ui.game.tacticalcombatui.sizeSmall";
  if (size === "large") return "ui.game.tacticalcombatui.sizeLarge";
  if (size === "huge") return "ui.game.tacticalcombatui.sizeHuge";
  if (size === "vast") return "ui.game.tacticalcombatui.sizeVast";
  if (size === "colossal") return "ui.game.tacticalcombatui.sizeColossal";
  return "ui.game.tacticalcombatui.sizeMedium";
}

// Transient render state (positions + hp during animation)

interface RenderUnit {
  id: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
}

function renderMapFromState(state: TacticalCombatState): Map<string, RenderUnit> {
  const m = new Map<string, RenderUnit>();
  for (const u of state.units) m.set(u.id, { id: u.id, x: u.x, y: u.y, hp: u.hp, maxHp: u.maxHp });
  return m;
}

interface FloatingPopup {
  id: number;
  // Grid coords captured at spawn time — a killing blow removes the target's
  // token from the board mid-playback, so popups must not depend on it.
  x: number;
  y: number;
  text: string;
  tone: "damage" | "crit" | "heal" | "miss" | "status";
}

// A staged clone: the selected unit teleported to `to` so pure helpers
// (forecast/targets) reflect the post-move position without mutating real state.
function withStagedMove(state: TacticalCombatState, unitId: string, to: TacticalCoord | null): TacticalCombatState {
  if (!to) return state;
  const units = state.units.map((u) => (u.id === unitId ? { ...u, x: to.x, y: to.y } : u));
  return { ...state, units };
}

type UiMode =
  | { kind: "idle" }
  | { kind: "unit"; unitId: string }
  | { kind: "skills"; unitId: string }
  | { kind: "items"; unitId: string }
  | {
      kind: "target";
      unitId: string;
      action: "attack" | "skill" | "item";
      skill?: CombatSkill;
      itemName?: string;
      itemEffect?: CombatItemEffect;
    };

const DEFAULT_ITEM_NAME = "Potion";

/** How long the board keeps playing after a fight is decided, so the last fall is seen (a fall takes 1.1 s). */
const OUTCOME_HOLD_MS = 1200;

export function TacticalCombatUI({
  tileWords,
  directed,
  chatId,
  party,
  enemies,
  environment,
  formation,
  battlefield,
  battlefieldError,
  onBattlefieldReady,
  initialState,
  playerCombatantId,
  onCombatEnd,
}: TacticalCombatUIProps) {
  // The AI's reasons for its Classic Marinara picks show only with Debug on.
  const debugMode = useUIStore((state) => state.debugMode);
  const { t: localizeUi } = useUiTranslation();
  const { data: manifest } = useGameAssetManifest();
  const assets = manifest?.assets ?? null;
  const startMut = useTacticalCombatStart();
  const playEventsRef = useRef<
    | ((
        events: TacticalEvent[],
        finalState: TacticalCombatState,
        preState: TacticalCombatState,
        onSettled?: (final: TacticalCombatState) => void,
      ) => void)
    | null
  >(null);
  const actionMut = useTacticalCombatAction();
  const updateMeta = useUpdateChatMetadata();

  const [localState, setState] = useState<TacticalCombatState | null>(initialState ?? null);
  const state = directed?.state ?? localState;
  const [starting, setStarting] = useState(!initialState);
  const [startError, setStartError] = useState<string | null>(null);
  const [terrainFallbackAvailable, setTerrainFallbackAvailable] = useState(false);

  const [ui, setUi] = useState<UiMode>({ kind: "idle" });
  const [stagedMove, setStagedMove] = useState<TacticalCoord | null>(null);
  // Optimistic move: keeps the mover's token at its committed destination through
  // network flight + event playback (sendAction clears stagedMove immediately, and
  // playEvents' baseline is the pre-action state — without this the token snaps
  // back to its origin and re-walks the move). State drives rendering; the ref
  // mirrors it so playEvents reads the current value without stale closures.
  const [optimisticMove, setOptimisticMove] = useState<{ unitId: string; to: TacticalCoord } | null>(null);
  const optimisticMoveRef = useRef<{ unitId: string; to: TacticalCoord } | null>(null);
  const [inspectTile, setInspectTile] = useState<TacticalCoord | null>(null);
  const [showThreat, setShowThreat] = useState(false);
  /** The window over the board, one at a time. */
  const [over, setOver] = useState<"tools" | "log" | "fighters" | "orders" | "flee" | "restart" | "end" | null>(null);
  /** Who would begin, while the next to act is picked. */
  const [marked, setMarked] = useState<string | null>(null);
  const [command, setCommand] = useState<string | null>(null);
  /** The commands stand at the side the fighter isn't. */
  const [dockSide, setDockSide] = useState<"left" | "right">("right");
  // The accent holds still while this board is up (see App).
  const setTacticalShowing = useCombatScreenStore((store) => store.setTacticalShowing);
  useEffect(() => {
    setTacticalShowing(true);
    return () => setTacticalShowing(false);
  }, [setTacticalShowing]);

  const rootRef = useRef<HTMLDivElement>(null);
  // Animation state.
  const [animUnits, setAnimUnits] = useState<Map<string, RenderUnit> | null>(null);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);
  const animatingRef = useRef(false);
  const [localAnimating, setAnimating] = useState(false);
  const animating = directed?.busy ?? localAnimating;
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  /** The 3D board, while it is up, and who stands on it as a 3D figure (their picture is hidden). */
  const stage3d = useRef<Board3dApi | null>(null);
  const [figures3d, setFigures3d] = useState<ReadonlySet<string>>(NOBODY);
  const figures3dRef = useRef(figures3d);
  figures3dRef.current = figures3d;
  const popupIdRef = useRef(0);
  const endedRef = useRef(false);
  const launchGenerationRef = useRef(0);

  const playSfx = useCallback((tag: string) => audioManager.playSfx(tag, assets), [assets]);

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      launchGenerationRef.current += 1;
      clearTimers();
    };
  }, [chatId, clearTimers]);

  // Persist snapshot to chat metadata after every authoritative state change
  const persistSnapshot = useCallback(
    (snap: TacticalCombatState | null) => {
      if (!directed) updateMeta.mutate({ id: chatId, gameTacticalCombatSnapshot: snap });
    },
    [chatId, updateMeta, directed],
  );

  // Launch a fresh battle (payload build + player marking + setState/persist/SFX)
  // Mount, restart, and terrain fallback all discard responses superseded by a
  // newer launch, a chat switch, or an unmount.
  const launchBattle = useCallback(
    (options?: {
      omitBattlefield?: boolean;
      weather?: CombatWeather | null;
      seed?: number;
      battlefieldOverride?: TacticalBattlefieldBrief | null;
      environmentOverride?: string | null;
      formationOverride?: string | null;
    }) => {
      const generation = ++launchGenerationRef.current;
      const isCancelled = () => generation !== launchGenerationRef.current;
      setStarting(true);
      setStartError(null);
      setTerrainFallbackAvailable(false);
      const hasBattlefieldOverride = options
        ? Object.prototype.hasOwnProperty.call(options, "battlefieldOverride")
        : false;
      const requestedBattlefield = hasBattlefieldOverride
        ? (options?.battlefieldOverride ?? null)
        : (battlefield ?? null);
      const requestBattlefield = options?.omitBattlefield ? null : requestedBattlefield;
      const requestEnvironment = options?.environmentOverride ?? environment;
      const requestFormation = options?.formationOverride ?? formation;
      // Typed intermediate (not a fresh literal) so environment/formation reach the
      // POST body even though the hook's mutationFn type predates these fields.
      const startPayload: {
        chatId: string;
        party: Combatant[];
        enemies: Combatant[];
        weather?: CombatWeather | null;
        seed?: number;
        environment?: string;
        formation?: string;
        battlefield?: TacticalBattlefieldBrief;
      } = { chatId, party, enemies };
      if (options?.weather !== undefined) startPayload.weather = options.weather;
      if (options?.seed !== undefined) startPayload.seed = options.seed;
      if (requestEnvironment) startPayload.environment = requestEnvironment;
      if (requestFormation) startPayload.formation = requestFormation;
      if (requestBattlefield) startPayload.battlefield = requestBattlefield;
      startMut
        .mutateAsync(startPayload)
        .then((res) => {
          if (isCancelled()) return;
          // Engine does NOT set isPlayer — the client marks the persona's combatant.
          const playerId = playerCombatantId ?? party[0]?.id ?? null;
          const mark = (from: TacticalCombatState): TacticalCombatState => ({
            ...from,
            units: from.units.map((u) =>
              u.side === "party" && (playerId ? u.id === playerId : false) ? { ...u, isPlayer: true } : u,
            ),
          });
          const marked = mark(res.state);
          // By initiative, whoever rolled ahead of the party has already gone: play those turns out from
          // the board as it was laid out, then settle on the fight as it stands.
          if (res.opening) {
            const before = mark(res.opening.before);
            setState(before);
            // Kept as it will stand, so a refresh while the opening plays resumes this same fight. The
            // battlefield is told now too: the opening turns move units, not the ground.
            persistSnapshot(marked);
            setStarting(false);
            playSfx(SFX.start);
            onBattlefieldReady?.(marked);
            playEventsRef.current?.(res.opening.events, marked, before);
            return;
          }
          setState(marked);
          setStarting(false);
          persistSnapshot(marked);
          playSfx(SFX.start);
          onBattlefieldReady?.(marked);
        })
        .catch((err: unknown) => {
          if (isCancelled()) return;
          setStarting(false);
          setTerrainFallbackAvailable(Boolean(requestedBattlefield && !options?.omitBattlefield));
          setStartError(err instanceof Error ? err.message : "Failed to start the tactical battle.");
        });
    },
    [
      battlefield,
      chatId,
      party,
      enemies,
      environment,
      formation,
      playerCombatantId,
      startMut,
      persistSnapshot,
      playSfx,
      onBattlefieldReady,
    ],
  );

  // Start a fresh battle (unless restoring)
  useEffect(() => {
    if (directed || initialState) return; // restored — do not re-create
    if (battlefieldError) {
      setStarting(false);
      setStartError(battlefieldError);
      setTerrainFallbackAvailable(true);
      return;
    }
    launchBattle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatId]);

  // Derived: units currently rendered (anim positions during playback)
  const liveState = state;
  // Authoritative environment → terrain palette (restored snapshots keep theme).
  const activeEnvironment = useMemo(
    () => environmentOf(liveState) ?? environment ?? undefined,
    [liveState, environment],
  );
  const palette = useMemo(
    () => TERRAIN_PALETTES[activeEnvironment ?? "default"] ?? TERRAIN_PALETTES.default,
    [activeEnvironment],
  );
  // Board art (1.338 on Classic, as on the ruleset board since 1.333): its environment's board pack draws
  // the ground, edges and raised rims; without one, the painted textures below.
  const boardArt = useBoardArt(undefined, activeEnvironment);
  // Stronger palette tint over the painted textures when a themed environment applies.
  const tileTintAlpha =
    activeEnvironment && TERRAIN_PALETTES[activeEnvironment] ? TILE_TINT_ALPHA_THEMED : TILE_TINT_ALPHA;
  const liveBattlefield = liveState?.battlefield;
  const battlefieldSummary = useMemo(() => {
    const seed = liveState?.seed;
    const size = liveBattlefield?.size;
    const parts = [
      typeof seed === "number" ? localizeUi("ui.game.tacticalcombatui.seedValue1", { value1: seed }) : null,
      size
        ? localizeUi("ui.game.tacticalcombatui.sizeValue1", {
            value1: localizeUi(battlefieldSizeLabelKey(size)),
          })
        : null,
      // A board painted for the place is named; a generated one counts its landmarks.
      liveBattlefield?.kind === "hand-made"
        ? localizeUi("ui.game.tacticalcombatui.madeMapValue1", { value1: liveBattlefield.name })
        : localizeUi("ui.game.tacticalcombatui.landmarks", {
            count: liveBattlefield?.brief?.features?.length ?? 0,
          }),
    ].filter((value): value is string => Boolean(value));
    return parts.join(" · ");
  }, [liveBattlefield, liveState?.seed, localizeUi]);

  const selectedUnitId = ui.kind === "idle" ? null : ui.unitId;
  const selectedUnit = useMemo(
    () => (liveState && selectedUnitId ? (liveState.units.find((u) => u.id === selectedUnitId) ?? null) : null),
    [liveState, selectedUnitId],
  );

  // Movement range for the selected (un-acted, un-moved) party unit.
  const movementTiles = useMemo(() => {
    if (!liveState || !selectedUnit || animating) return [];
    if (selectedUnit.hasMoved || selectedUnit.hasActed) return [];
    return getMovementRange(liveState, selectedUnit.id);
  }, [liveState, selectedUnit, animating]);

  const movementKeys = useMemo(() => new Set(movementTiles.map((t) => `${t.x},${t.y}`)), [movementTiles]);

  // Threat overlay: union of tiles any living enemy can attack (reachable + attack range).
  const threatKeys = useMemo(() => {
    if (!liveState || !showThreat) return new Set<string>();
    const keys = new Set<string>();
    for (const e of liveState.units) {
      if (e.side !== "enemy" || e.hp <= 0) continue;
      const reach = [{ x: e.x, y: e.y }, ...getMovementRange(liveState, e.id)];
      for (const tile of reach) {
        // One cell further for a ranged attack shot down from higher ground.
        const far = e.attackRange.max + 1;
        for (let dy = -far; dy <= far; dy++) {
          for (let dx = -far; dx <= far; dx++) {
            const d = Math.abs(dx) + Math.abs(dy);
            const tx = tile.x + dx;
            const ty = tile.y + dy;
            if (d < e.attackRange.min || d > reachFrom(liveState.grid, tile, { x: tx, y: ty }, e.attackRange.max))
              continue;
            if (tx < 0 || ty < 0 || tx >= liveState.grid.width || ty >= liveState.grid.height) continue;
            if (!hasLineOfSight(liveState.grid, tile, { x: tx, y: ty })) continue;
            keys.add(`${tx},${ty}`);
          }
        }
      }
    }
    return keys;
  }, [liveState, showThreat]);

  // Staged post-move state, used for target highlighting + forecast.
  const stagedState = useMemo(
    () => (liveState && selectedUnit ? withStagedMove(liveState, selectedUnit.id, stagedMove) : liveState),
    [liveState, selectedUnit, stagedMove],
  );

  // Valid targets for the current target-selection mode.
  const targetIds = useMemo(() => {
    if (!stagedState || ui.kind !== "target" || !selectedUnit) return new Set<string>();
    const from = stagedMove ?? { x: selectedUnit.x, y: selectedUnit.y };
    if (ui.action === "attack") {
      return new Set(getTargetsInRange(stagedState, selectedUnit.id, from));
    }
    if (ui.action === "skill" && ui.skill) {
      const skill = ui.skill;
      if (skill.type === "attack") {
        // Attack skills reach at least range 2.
        const ids: string[] = [];
        for (const u of stagedState.units) {
          if (u.side === selectedUnit.side || u.hp <= 0) continue;
          const d = Math.abs(u.x - from.x) + Math.abs(u.y - from.y);
          const max = skill.range ?? Math.max(selectedUnit.attackRange.max, 2);
          if (d >= 1 && d <= max && hasLineOfSight(stagedState.grid, from, u)) ids.push(u.id);
        }
        return new Set(ids);
      }
      // heal/buff → allies within support range 2; debuff → enemies within 2.
      const wantAlly = skill.type !== "debuff";
      const ids: string[] = [];
      for (const u of stagedState.units) {
        if (u.hp <= 0) continue;
        const isAlly = u.side === selectedUnit.side;
        if (wantAlly !== isAlly) continue;
        const d = Math.abs(u.x - from.x) + Math.abs(u.y - from.y);
        if (d <= (skill.range ?? 2) && hasLineOfSight(stagedState.grid, from, u)) ids.push(u.id);
      }
      return new Set(ids);
    }
    if (ui.action === "item") {
      const scope = ui.itemEffect?.target ?? "ally";
      const ids: string[] = [];
      for (const u of stagedState.units) {
        if (
          u.hp <= 0 ||
          (scope === "self" && u.id !== selectedUnit.id) ||
          (scope === "ally" && u.side !== selectedUnit.side) ||
          (scope === "enemy" && u.side === selectedUnit.side)
        )
          continue;
        const d = Math.abs(u.x - from.x) + Math.abs(u.y - from.y);
        if (d <= 2 && hasLineOfSight(stagedState.grid, from, u)) ids.push(u.id);
      }
      return new Set(ids);
    }
    return new Set<string>();
  }, [stagedState, ui, selectedUnit, stagedMove]);

  const itemScope = ui.kind === "target" && ui.action === "item" ? (ui.itemEffect?.target ?? "ally") : null;

  // Forecast for a hovered/selected target (attack + attack-skills only).
  const [forecastTargetId, setForecastTargetId] = useState<string | null>(null);
  const forecast = useMemo(() => {
    if (!stagedState || !selectedUnit || !forecastTargetId) return null;
    if (ui.kind !== "target") return null;
    if (ui.action === "item") return null;
    if (ui.action === "skill" && ui.skill && ui.skill.type !== "attack") return null;
    // A Classic Marinara fight is rolled by the director's own rules: its numbers for this target, as sent,
    // in place of the board's sums (Codex play 9: "2 at 66%" for a Power Strike that hit for 12).
    const actor = stagedState.units.find((unit) => unit.id === selectedUnit.id);
    const odds =
      ui.action === "skill" && ui.skill
        ? ui.skill.estimate?.odds?.[forecastTargetId]
        : actor?.marinaraAttackOdds?.[forecastTargetId];
    if (odds) return { damage: odds.damage, hitChance: odds.hitChance, critChance: odds.critChance, hits: 1 };
    return forecastAttack(stagedState, selectedUnit.id, forecastTargetId, ui.action === "skill" ? ui.skill : undefined);
  }, [stagedState, selectedUnit, forecastTargetId, ui]);

  const spawnPopup = useCallback(
    (at: { x: number; y: number } | undefined, text: string, tone: FloatingPopup["tone"]) => {
      if (!at) return;
      const id = ++popupIdRef.current;
      setPopups((prev) => [...prev, { id, x: at.x, y: at.y, text, tone }]);
      const t = setTimeout(() => setPopups((prev) => prev.filter((p) => p.id !== id)), 1200);
      timersRef.current.push(t);
    },
    [],
  );

  // Applies one event's visual effect to the working render map + fires popups/sfx.
  const applyEventVisual = useCallback(
    (ev: TacticalEvent, working: Map<string, RenderUnit>) => {
      switch (ev.kind) {
        case "move": {
          if (ev.actorId && ev.to) {
            const u = working.get(ev.actorId);
            if (u) {
              u.x = ev.to.x;
              u.y = ev.to.y;
            }
          }
          break;
        }
        case "damage":
        case "counter": {
          if (ev.targetId && typeof ev.amount === "number") {
            const u = working.get(ev.targetId);
            if (u) u.hp = Math.max(0, u.hp - ev.amount);
            spawnPopup(u, `-${ev.amount}`, "damage");
          }
          playSfx(SFX.hit);
          break;
        }
        case "crit": {
          if (ev.targetId && typeof ev.amount === "number") {
            const u = working.get(ev.targetId);
            if (u) u.hp = Math.max(0, u.hp - ev.amount);
            spawnPopup(u, `-${ev.amount}!`, "crit");
          }
          playSfx(SFX.crit);
          break;
        }
        case "heal": {
          if (ev.targetId && typeof ev.amount === "number") {
            const u = working.get(ev.targetId);
            if (u) u.hp = Math.min(u.maxHp, u.hp + ev.amount);
            spawnPopup(u, `+${ev.amount}`, "heal");
          }
          playSfx(SFX.item);
          break;
        }
        case "miss": {
          if (ev.targetId) spawnPopup(working.get(ev.targetId), "Miss", "miss");
          playSfx(SFX.miss);
          break;
        }
        case "status": {
          if (ev.targetId && ev.statusName) spawnPopup(working.get(ev.targetId), ev.statusName, "status");
          break;
        }
        case "skill": {
          playSfx(SFX.magic);
          break;
        }
        case "defeat": {
          if (ev.targetId) {
            const u = working.get(ev.targetId);
            if (u) u.hp = 0;
          }
          break;
        }
        case "victory":
          playSfx(SFX.victory);
          break;
        case "defeat-end":
          playSfx(SFX.defeat);
          break;
        default:
          break;
      }
    },
    [localizeUi, playSfx, spawnPopup],
  );

  // End-of-battle handoff
  const maybeEnd = useCallback(
    (s: TacticalCombatState) => {
      if (!s.outcome || endedRef.current) return;
      endedRef.current = true;
      // Terminal snapshots stay persisted (not cleared here) so a refresh mid-flight
      // restores the outcome screen instead of soft-locking or re-launching a fresh
      // battle. The snapshot is only cleared atomically with the handoff moment
      // (inside the setTimeout below, or on the defeat screen's Continue button).
      // Defeat: do NOT auto-hand off. The defeat outcome screen offers Retry / Continue
      // so the player can restart the fight instead of being dropped back to the story.
      if (s.outcome === "defeat") return;
      const summary = buildTacticalSummary(s);
      // buildTacticalSummary already maps to classic outcome values ("victory"|"defeat"|"flee").
      const t = setTimeout(() => {
        persistSnapshot(null);
        onCombatEnd(summary.outcome, summary);
      }, OUTCOME_HOLD_MS + 1400);
      timersRef.current.push(t);
    },
    [onCombatEnd, persistSnapshot],
  );

  // Restored-terminal-mount handoff
  // A snapshot restored with an outcome already set (victory/fled/defeat) never
  // went through playEvents' maybeEnd call on this mount. Without this, a
  // restored victory/fled battle would soft-lock (outcome screen shows, but
  // onCombatEnd/handoff never fires); a restored defeat just needs endedRef set
  // so its Retry / Continue buttons work normally. Runs once per mount.
  const restoredEndCheckedRef = useRef(false);
  useEffect(() => {
    if (directed || restoredEndCheckedRef.current) return;
    if (!initialState?.outcome) return;
    restoredEndCheckedRef.current = true;
    maybeEnd(initialState);
  }, [initialState, maybeEnd, directed]);

  // Event animation player
  // Plays the server-returned events sequentially over a working copy of the
  // pre-action render map, then reconciles to the authoritative final state.
  // `onSettled` fires once, after the final state is committed (used to re-select
  // a unit that only moved so the player can immediately pick its action).
  const playEvents = useCallback(
    (
      events: TacticalEvent[],
      finalState: TacticalCombatState,
      preState: TacticalCombatState,
      onSettled?: (final: TacticalCombatState) => void,
    ) => {
      clearTimers();
      if (events.length === 0) {
        // No events to animate — release the lock sendAction set before flight.
        animatingRef.current = false;
        setAnimating(false);
        optimisticMoveRef.current = null;
        setOptimisticMove(null);
        setState(finalState);
        persistSnapshot(finalState);
        maybeEnd(finalState);
        onSettled?.(finalState);
        return;
      }
      // Already locked by sendAction; keep it set through the animation + finalize.
      animatingRef.current = true;
      setAnimating(true);
      const working = renderMapFromState(preState);
      // Pre-apply the optimistic move so the animation baseline already has the
      // mover at its destination; the server's "move" event then re-sets the same
      // coords, which is a visual no-op.
      const opt = optimisticMoveRef.current;
      if (opt) {
        const mover = working.get(opt.unitId);
        if (mover) {
          mover.x = opt.to.x;
          mover.y = opt.to.y;
        }
      }
      setAnimUnits(new Map(working));

      const later = (run: () => void, delay: number) => {
        timersRef.current.push(setTimeout(run, delay));
      };
      const finish = () => {
        animatingRef.current = false;
        setAnimating(false);
        optimisticMoveRef.current = null;
        setOptimisticMove(null);
        setAnimUnits(null);
        setState(finalState);
        persistSnapshot(finalState);
        maybeEnd(finalState);
        onSettled?.(finalState);
      };
      // One after another. On the 3D board the fighters act each event out: its numbers show as the blow lands, and the
      // next waits until it is over.
      const play = (i: number) => {
        const ev = events[i];
        if (!ev) {
          finish();
          return;
        }
        const beat = tacticalBeat(ev, events[i - 1]);
        const shown = (beat && stage3d.current?.act(beat)) || { hit: 0, end: 0 };
        const walked = ev.kind === "move" && ev.from && ev.to && figures3dRef.current.has(ev.actorId ?? "");
        const walk = walked ? Math.hypot(ev.to!.x - ev.from!.x, ev.to!.y - ev.from!.y) * 190 + 60 : 0;
        later(() => {
          applyEventVisual(ev, working);
          setAnimUnits(new Map(working));
        }, shown.hit * 1000);
        later(() => play(i + 1), Math.max(EVENT_DELAY[ev.kind] ?? 500, shown.end * 900, Math.min(1150, walk)));
      };
      play(0);
    },
    [clearTimers, persistSnapshot, applyEventVisual, maybeEnd],
  );

  // Reset transient UI selection
  // Read by launchBattle, which is made before the player of events is (and calls it only once its
  // start request answers, after this has run).
  useEffect(() => {
    playEventsRef.current = playEvents;
  }, [playEvents]);

  const resetSelection = useCallback(() => {
    setUi({ kind: "idle" });
    setStagedMove(null);
    setForecastTargetId(null);
    setInspectTile(null);
  }, []);

  // Restart the whole battle with the accepted seed and terrain
  // Tears down all transient animation/selection/dialog state, clears the current
  // battle, then re-launches with the same props. Works for snapshot-restored
  // battles too (it drives launchBattle directly, independent of `initialState`).
  const restartBattle = useCallback(() => {
    if (directed) return;
    clearTimers();
    animatingRef.current = false;
    setAnimating(false);
    optimisticMoveRef.current = null;
    setOptimisticMove(null);
    setAnimUnits(null);
    setPopups([]);
    resetSelection();
    setInspectTile(null);
    setOver(null);
    endedRef.current = false;
    const restartSeed = state?.seed;
    const restartBattlefield = state
      ? state.battlefield?.kind === "generated"
        ? (state.battlefield.brief ?? null)
        : null
      : (battlefield ?? null);
    const restartEnvironment = state?.environment ?? environment ?? null;
    const restartFormation = state?.formation ?? formation ?? null;
    setState(null);
    launchBattle({
      seed: restartSeed,
      weather: state?.weather ?? null,
      battlefieldOverride: restartBattlefield,
      environmentOverride: restartEnvironment,
      formationOverride: restartFormation,
    });
  }, [directed, battlefield, clearTimers, environment, formation, launchBattle, resetSelection, state]);

  // Send one action to the server
  const sendAction = useCallback(
    (action: TacticalAction, onSettled?: (final: TacticalCombatState) => void) => {
      if (directed) {
        if (!directed.busy) {
          directed.onAction(action);
          if (action.type !== "move") resetSelection();
          else setStagedMove(null);
        }
        return;
      }
      if (!liveState || animatingRef.current) return;
      const preState = liveState;
      // Lock SYNCHRONOUSLY — before the request leaves — so the network-flight
      // window is guarded too. Without this, a second click during flight posts
      // the STALE pre-action state, whose response cancels this animation and
      // commits a pre-kill state (enemy revived, unit teleported back). The lock
      // now covers request flight + animation + commit; playEvents / the catch
      // below own its release.
      animatingRef.current = true;
      setAnimating(true);
      // Derive the optimistic move (if any) from the action before resetSelection
      // clears stagedMove, so the mover's token holds at its destination through
      // network flight instead of snapping back to its origin.
      const dest = action.type === "move" ? action.to : "to" in action ? action.to : undefined;
      const moverId = "unitId" in action ? action.unitId : undefined;
      const opt = dest && moverId ? { unitId: moverId, to: dest } : null;
      optimisticMoveRef.current = opt;
      setOptimisticMove(opt);
      resetSelection();
      actionMut
        .mutateAsync({ chatId, state: preState, action })
        .then((res) => {
          playEvents(res.events, res.state, preState, onSettled);
        })
        .catch((err: unknown) => {
          // Release the lock so a rejected action doesn't wedge the grid. The move
          // never happened, so the token must return home.
          animatingRef.current = false;
          setAnimating(false);
          optimisticMoveRef.current = null;
          setOptimisticMove(null);
          const msg = err instanceof Error ? err.message : "That action was rejected.";
          toast.error(msg);
        });
    },
    [directed, liveState, chatId, actionMut, playEvents, resetSelection],
  );

  const directedActorId = directed?.actorId,
    directedCanAct = directed?.canAct,
    hasDirector = !!directed;
  useEffect(() => {
    if (directedActorId === undefined && !hasDirector) return;
    setStagedMove(null);
    setInspectTile(null);
    setUi(directedCanAct && directedActorId ? { kind: "unit", unitId: directedActorId } : { kind: "idle" });
  }, [directedActorId, directedCanAct, hasDirector]);

  // Interaction handlers

  const onTileClick = useCallback(
    (x: number, y: number) => {
      if (!liveState || animating) return;
      setInspectTile({ x, y });
      const key = `${x},${y}`;

      // Target selection: tap a valid target token handled by onTokenClick; tapping a
      // tile in target mode is a no-op except to inspect.
      if (ui.kind === "target") return;

      // If a party unit is selected and this tile is in movement range → stage move.
      if ((ui.kind === "unit" || ui.kind === "skills") && selectedUnit && movementKeys.has(key)) {
        if (selectedUnit.hasMoved) return;
        playSfx(SFX.hover);
        setStagedMove(x === selectedUnit.x && y === selectedUnit.y ? null : { x, y });
        setUi({ kind: "unit", unitId: selectedUnit.id });
        return;
      }
    },
    [liveState, animating, ui, selectedUnit, movementKeys, playSfx],
  );

  const onTokenClick = useCallback(
    (unit: TacticalUnit) => {
      if (!liveState || animating) return;
      setInspectTile({ x: unit.x, y: unit.y });

      // Target selection mode — confirm target if valid.
      if (ui.kind === "target") {
        if (!targetIds.has(unit.id)) return;
        setForecastTargetId(unit.id);
        return;
      }

      // Select a controllable party unit (alive, un-acted).
      if (
        unit.side === "party" &&
        unit.hp > 0 &&
        !unit.hasActed &&
        liveState.phase === "player" &&
        (!liveState.initiative || currentTacticalActor(liveState)?.id === unit.id) &&
        (!directed || (directed.canAct && directed.actorId === unit.id))
      ) {
        playSfx(SFX.select);
        setStagedMove(null);
        setForecastTargetId(null);
        setUi({ kind: "unit", unitId: unit.id });
        return;
      }

      // A foe in reach is aimed at; anybody else is only looked at.
      if (
        ui.kind === "unit" &&
        selectedUnit &&
        unit.side === "enemy" &&
        getTargetsInRange(stagedState ?? liveState, selectedUnit.id, stagedMove ?? undefined).includes(unit.id)
      ) {
        playSfx(SFX.select);
        setForecastTargetId(unit.id);
        setUi({ kind: "target", unitId: selectedUnit.id, action: "attack" });
      }
    },
    [directed, liveState, animating, ui, targetIds, playSfx, selectedUnit, stagedState, stagedMove],
  );

  // Commit a pure move, then re-select the same unit so it can still act.
  const commitMove = useCallback(() => {
    if (!selectedUnit || !stagedMove || selectedUnit.hasMoved) return;
    const unitId = selectedUnit.id;
    playSfx(SFX.select);
    sendAction({ type: "move", unitId, to: stagedMove }, (final) => {
      // Only re-open the action menu if the battle continues and the mover can still act.
      if (final.outcome || final.phase !== "player") return;
      const u = final.units.find((x) => x.id === unitId);
      if (!u || u.hp <= 0 || u.hasActed) return;
      setUi({ kind: "unit", unitId });
    });
  }, [selectedUnit, stagedMove, playSfx, sendAction]);

  const chooseAction = useCallback(
    (actionId: "attack" | "skills" | "item" | "defend" | "wait") => {
      if (!selectedUnit || !liveState) return;
      playSfx(SFX.select);
      const to = stagedMove ?? undefined;
      switch (actionId) {
        case "attack":
          setUi({ kind: "target", unitId: selectedUnit.id, action: "attack" });
          setForecastTargetId(null);
          break;
        case "skills":
          setUi({ kind: "skills", unitId: selectedUnit.id });
          break;
        case "item":
          setUi(
            directed
              ? { kind: "items", unitId: selectedUnit.id }
              : { kind: "target", unitId: selectedUnit.id, action: "item", itemName: DEFAULT_ITEM_NAME },
          );
          setForecastTargetId(null);
          break;
        case "defend":
          sendAction({ type: "defend", unitId: selectedUnit.id, to });
          break;
        case "wait":
          sendAction({ type: "wait", unitId: selectedUnit.id, to });
          break;
      }
    },
    [directed, selectedUnit, liveState, stagedMove, playSfx, sendAction],
  );

  const chooseSkill = useCallback(
    (skill: CombatSkill) => {
      if (!selectedUnit) return;
      playSfx(SFX.select);
      setUi({ kind: "target", unitId: selectedUnit.id, action: "skill", skill });
      setForecastTargetId(null);
    },
    [selectedUnit, playSfx],
  );

  const confirmTarget = useCallback(() => {
    if (!selectedUnit || ui.kind !== "target" || !forecastTargetId) return;
    const to = stagedMove ?? undefined;
    playSfx(SFX.select);
    if (ui.action === "attack") {
      sendAction({ type: "attack", unitId: selectedUnit.id, targetId: forecastTargetId, to });
    } else if (ui.action === "skill" && ui.skill) {
      sendAction({ type: "skill", unitId: selectedUnit.id, skillName: ui.skill.name, targetId: forecastTargetId, to });
    } else if (ui.action === "item") {
      sendAction({
        type: "item",
        unitId: selectedUnit.id,
        itemName: ui.itemName ?? DEFAULT_ITEM_NAME,
        targetId: forecastTargetId,
        to,
      });
    }
  }, [selectedUnit, ui, forecastTargetId, stagedMove, sendAction, playSfx]);

  // Whoever may act next: a directed fight says so, any other lets each who hasn't acted.
  const readyIds = !liveState
    ? []
    : directed
      ? (directed.ready ?? [])
      : liveState.phase !== "player" || animating || liveState.outcome
        ? []
        : liveState.units
            .filter(
              (u) =>
                u.side === "party" &&
                u.hp > 0 &&
                !u.hasActed &&
                (!liveState.initiative || currentTacticalActor(liveState)?.id === u.id),
            )
            .map((u) => u.id);
  const choosing = ui.kind === "idle" && readyIds.length > 0;
  const markedId = choosing ? (readyIds.find((id) => id === marked) ?? readyIds[0]!) : null;
  const beginTurn = (id: string) => {
    playSfx(SFX.select);
    if (directed) {
      directed.onBegin?.(id);
      return;
    }
    resetSelection();
    setUi({ kind: "unit", unitId: id });
  };

  // Somebody is always aimed at while a target is picked, so what the blow would do shows at once.
  useEffect(() => {
    if (ui.kind !== "target" || (forecastTargetId && targetIds.has(forecastTargetId))) return;
    setForecastTargetId([...targetIds][0] ?? null);
  }, [ui, targetIds, forecastTargetId]);
  useEffect(() => setCommand(null), [stagedMove, ui]);

  const pressUnit = (unit: TacticalUnit) => {
    // Pressed once they are marked, pressed again they are the one.
    if (ui.kind === "target" && targetIds.has(unit.id) && unit.id === forecastTargetId) return confirmTarget();
    if (choosing && directed && readyIds.includes(unit.id)) {
      setInspectTile(null);
      if (unit.id === markedId) beginTurn(unit.id);
      else setMarked(unit.id);
      return;
    }
    onTokenClick(unit);
  };

  const endTurn = useCallback(() => {
    setOver(null);
    resetSelection();
    sendAction({ type: "endTurn" });
  }, [resetSelection, sendAction]);

  const confirmFlee = useCallback(() => {
    setOver(null);
    resetSelection();
    sendAction({ type: "flee" });
  }, [resetSelection, sendAction]);

  // Render helpers

  const gridW = liveState?.grid.width ?? 0;
  const gridH = liveState?.grid.height ?? 0;
  const isPlayerPhaseNow = liveState?.phase === "player" && !animating;
  // The HD-2D board (3D pivot, phase 7), as on the ruleset board: the squares tipped back over 3D ground, the
  // units standing up as cards. A board with pack art of its own is drawn flat; a big board scrolls under the camera.
  const bigBoard = gridW > 14 || gridH > 10;
  const [failed3d, setFailed3d] = useState(false);
  const view3d = !!liveState && !boardArt.board && !failed3d && overworld3dOn();
  const room3d = useRef<HTMLDivElement>(null);
  const board3d = useRef<HTMLDivElement>(null);
  const grid3d = liveState?.grid;
  const cells3d = useMemo(
    () =>
      !grid3d
        ? []
        : grid3d.tiles.flatMap((row, y) =>
            row.map((terrain, x) => ({
              x,
              y,
              terrain,
              height: elevationAt(grid3d, x, y),
              solid: !!TERRAIN_DATA[terrain]?.impassable || ((grid3d.walls?.[`${x},${y}`] ?? 0) & 1) === 1,
              outside: !!grid3d.outside?.[y]?.[x],
            })),
          ),
    [grid3d],
  );
  // A board that scrolls opens on the party, and follows the unit picked (Codex playtest 19: a fight opened with the
  // active unit and the player below the visible board).
  const framedOnce = useRef(false);
  const frameUnitId =
    selectedUnitId ??
    (framedOnce.current
      ? null
      : ((
          liveState?.units.find((u) => u.side === "party" && u.isPlayer && u.hp > 0) ??
          liveState?.units.find((u) => u.side === "party" && u.hp > 0)
        )?.id ?? null));
  useEffect(() => {
    const room = room3d.current;
    if (!room || !frameUnitId) return;
    if (room.scrollHeight <= room.clientHeight + 4 && room.scrollWidth <= room.clientWidth + 4) return;
    const bar = room.querySelector<HTMLElement>(`[data-unit-bar="${CSS.escape(frameUnitId)}"]`);
    if (!bar) return;
    framedOnce.current = true;
    const box = room.getBoundingClientRect();
    const at = bar.getBoundingClientRect();
    const margin = 48;
    // only when it is out of sight or near the edge, so the board does not jump about under the player
    const inSight =
      at.top >= box.top + margin &&
      at.bottom <= box.bottom - margin &&
      at.left >= box.left + margin &&
      at.right <= box.right - margin;
    if (inSight) return;
    room.scrollTo({
      top: room.scrollTop + at.top - box.top - box.height / 2,
      left: room.scrollLeft + at.left - box.left - box.width / 2,
      behavior: scrollBehavior(),
    });
  }, [frameUnitId, gridW, gridH]);
  const turn3d = useBoard3dTurn(gridW, gridH);
  const lift3d = (height: number) => `translateZ(calc(var(--cell, 0px) * ${(height * BOARD3D_LIFT).toFixed(3)}))`;
  // The squares and the fighters are each on a plane of their own, tipped back alike.
  const plane3d: CSSProperties | undefined = view3d
    ? { transform: board3dPlane(turn3d, gridW, gridH), transformStyle: "preserve-3d" }
    : undefined;

  const renderUnits = useMemo(() => {
    if (!liveState) return [];
    return (
      liveState.units
        .map((u) => {
          const anim = animUnits?.get(u.id);
          let x = anim?.x ?? u.x;
          let y = anim?.y ?? u.y;
          // Staged-move preview: while nothing is animating, render the selected unit's
          // token at its staged destination so the move reads as INSTANT feedback. The
          // token tweens there via UnitToken's framer-motion animate on left/top.
          if (!animUnits && stagedMove && selectedUnitId === u.id) {
            x = stagedMove.x;
            y = stagedMove.y;
          }
          // Committed move in flight: hold the mover at its destination until playEvents
          // takes over (its baseline is pre-applied with this same position).
          if (!animUnits && optimisticMove && optimisticMove.unitId === u.id) {
            x = optimisticMove.to.x;
            y = optimisticMove.to.y;
          }
          return {
            unit: u,
            x,
            y,
            hp: anim?.hp ?? u.hp,
            // Uncommitted move preview — the token needs distinct "not real yet" styling.
            staged: !animUnits && !!stagedMove && selectedUnitId === u.id,
          };
        })
        // KO'd units leave the battlefield (FE-style). The defeat event zeroes hp
        // in the anim map, so the token exits mid-playback via AnimatePresence;
        // they stay in `state.units` for the summary/outcome screens.
        .filter((r) => r.hp > 0)
    );
  }, [liveState, animUnits, stagedMove, selectedUnitId, optimisticMove]);
  // Who stands where on the 3D board, so a token behind one on higher ground is raised clear of it.
  const ground3d = (x: number, y: number) =>
    !liveState || liveState.grid.tiles[y]?.[x] === "water" ? 0 : elevationAt(liveState.grid, x, y);
  const standing3d = new Set(renderUnits.map(({ x, y }) => `${x},${y}`));
  // Creature art (design-game-creature-art.md): the library's creature pack, and which way each fighter faces.
  const creaturePacks = useCreaturePacks();
  const partySpriteArt = usePartySpriteArt();
  const beastOf = usePartyBeast();
  const kitId = usePartySpriteKit();
  const facings = useCreatureFacings(
    renderUnits.map(({ unit, x, y }) => ({ id: unit.id, x, y, side: unit.side })),
    String(liveState?.seed ?? ""),
  );

  // The same fighters for the 3D board, which draws whoever has a 3D body as a figure.
  const seedKey = String(liveState?.seed ?? "");
  const seats = new Map(renderUnits.filter(({ unit }) => unit.side === "party").map(({ unit }, i) => [unit.id, i]));
  const fighters3d = !view3d
    ? undefined
    : renderUnits.map(({ unit, x, y }): Board3dFighter => {
        const plain = resolveSprite(unit.sprite).kind !== "url";
        const art =
          unit.side === "party"
            ? partySpriteArt(unit.id, unit.name, plain)
            : plain
              ? foeFigure(
                  creaturePacks,
                  kitId,
                  { name: unit.name, emoji: unit.sprite, kind: unit.foeKind },
                  seedKey,
                  unit.id,
                )
              : null;
        const targeted = ui.kind === "target" && targetIds.has(unit.id);
        return {
          id: unit.id,
          side: unit.side,
          x,
          y,
          z: ground3d(x, y),
          who: {
            id: unit.id,
            name: unit.name,
            kit: kitId,
            beast: unit.side === "party" ? beastOf(unit.id, unit.name) : undefined,
            ...(unit.side === "party"
              ? art
                ? { png: art.pack.sheets[0]?.png ?? null }
                : { png: null, ally: plain, seat: seats.get(unit.id) ?? 0 }
              : { creature: art?.creature.id ?? null, size: art?.creature.size ?? null }),
          },
          flying: unit.movementMode === "fly",
          jump: unit.movementMode === "teleport",
          guarding: unit.defending,
          conditions: unit.statusEffects.map((effect) => effect.name),
          ring: targeted
            ? { color: "#ff4d63", strong: true }
            : (selectedUnitId ?? markedId) === unit.id
              ? { color: "#ffffff", strong: true }
              : { color: unit.side !== "party" ? "#e8626f" : unit.hasActed ? "#77809a" : "#6aa8ff" },
        };
      });
  const fightersKey = fighters3d && JSON.stringify(fighters3d);
  // A render that changes nobody gives the board the list it has.
  const fightersSteady = useMemo(
    () => (fightersKey ? (JSON.parse(fightersKey) as Board3dFighter[]) : undefined),
    [fightersKey],
  );
  // A directed fight comes as a new state and new lines of its log: its figures act the new lines out.
  const directedLog = directed?.log;
  const lastLine = useRef<number | null>(null);
  useEffect(() => {
    if (!directedLog) return;
    const seen = lastLine.current;
    lastLine.current = directedLog.at(-1)?.id ?? seen ?? 0;
    // What was on the log when the board opened is over.
    if (seen === null) return;
    const byName = new Map((state?.units ?? []).map((unit) => [unit.name, unit.id]));
    const beats = directedLog
      .filter((line) => line.id > seen)
      .flatMap((line) => namedBeat(line, (name) => byName.get(name)) ?? []);
    if (beats.length) stage3d.current?.perform(beats);
  }, [directedLog, state]);

  // The last blow and the fall are seen before the outcome screen covers the board.
  const outcomeShown = useOutcomeAfterFigures(state?.outcome, stage3d);

  // Keys the board takes itself; the command window has the numbers, Enter and Esc.
  const stepping = ui.kind === "unit" && !!selectedUnit && movementTiles.length > 0;
  const playersTurn = liveState?.phase === "player" && !animating && !liveState.outcome;
  const askEndTurn = () => {
    if (!playersTurn) return;
    if (choosing || (selectedUnit && !selectedUnit.hasActed)) setOver("end");
    else endTurn();
  };
  const nextAlly = () => {
    if (choosing) {
      setInspectTile(null);
      setMarked(readyIds[(readyIds.indexOf(markedId!) + 1) % readyIds.length]!);
    } else if (!directed && ui.kind === "unit" && !selectedUnit?.hasMoved && readyIds.length > 1)
      beginTurn(readyIds[(readyIds.indexOf(ui.unitId) + 1) % readyIds.length]!);
  };
  const stepMove = (screen: [number, number]) => {
    const [dx, dy] = board3dStep(view3d ? turn3d : 0, screen);
    let { x, y } = stagedMove ?? selectedUnit!;
    // Past somebody who stands in the way, to the next square that can be reached.
    for (let k = 0; k < 4; k++) {
      x += dx;
      y += dy;
      const home = x === selectedUnit!.x && y === selectedUnit!.y;
      if (!home && !movementKeys.has(`${x},${y}`)) continue;
      playSfx(SFX.hover);
      setInspectTile(home ? null : { x, y });
      setStagedMove(home ? null : { x, y });
      return;
    }
  };
  const onKey = useRef<(event: KeyboardEvent) => void>(() => {});
  onKey.current = (event) => {
    if (!fightTakesKey(event) || !liveState || liveState.outcome) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    const arrow = (
      { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] } as Record<
        string,
        [number, number]
      >
    )[key];
    if (arrow && stepping) stepMove(arrow);
    else if (event.repeat) return;
    else if (key === "x") setShowThreat((on) => !on);
    else if (key === "n") nextAlly();
    else if (key === " ") askEndTurn();
    else if (key === "w" && ui.kind === "unit" && playersTurn) chooseAction("wait");
    else if (key === "l") setOver("log");
    else if (key === "i") setOver("fighters");
    else if (key === "o") setOver("orders");
    else return;
    event.preventDefault();
  };
  useEffect(() => {
    const listen = (event: KeyboardEvent) => onKey.current(event);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  // The commands never cover whoever the player looks at: they go to the other side of the board.
  const subject = (ui.kind === "target" && forecastTargetId) || selectedUnitId || markedId;
  useEffect(() => {
    const root = rootRef.current;
    const bar = subject && root?.querySelector(`[data-unit-bar="${CSS.escape(subject)}"]`);
    if (!root || !bar) return;
    const box = root.getBoundingClientRect();
    const seen = bar.getBoundingClientRect();
    const at = (seen.left + seen.width / 2 - box.left) / box.width;
    const width = 27 / (box.width / 16);
    setDockSide((side) => (side === "right" ? (at > 1 - width ? "left" : side) : at < width ? "right" : side));
  }, [subject, stagedMove, turn3d]);

  // Loading / error states
  if (starting || !liveState)
    return (
      <div data-component="TacticalCombatUI" className="gm-fight gm-skin gm-fightwait">
        <FightNotice
          alert={!starting}
          text={
            starting
              ? localizeUi("ui.game.tacticalcombatui.deployingTheTacticalBattlefield")
              : (startError ?? localizeUi("game.fight.failed"))
          }
        >
          {starting ? null : (
            <div className="gm-actions">
              {terrainFallbackAvailable && (
                <button
                  type="button"
                  className="gm-button is-primary"
                  onClick={() => launchBattle({ omitBattlefield: true })}
                >
                  {localizeUi("ui.game.tacticalcombatui.useGeneratedTerrain")}
                </button>
              )}
              <button
                type="button"
                className="gm-button"
                onClick={() => {
                  // Clear any stale snapshot (e.g. the old terminal state after a failed
                  // restart) so the next battle can't restore — and auto-hand-off — it.
                  persistSnapshot(null);
                  onCombatEnd("flee", { outcome: "flee", rounds: 0, party: [], enemies: [] });
                }}
              >
                {localizeUi("ui.game.tacticalcombatui.retreatToStory")}
              </button>
            </div>
          )}
        </FightNotice>
      </div>
    );

  const isPlayerPhase = isPlayerPhaseNow;
  // By initiative: whose turn it is, and the order the round goes in.
  const currentActor = currentTacticalActor(liveState);

  // The same fighters as the fight's windows know them, with what the board has on them now.
  const known = new Map([...party, ...enemies].map((one) => [one.id, one]));
  const people = liveState.units.map((unit): Combatant => ({
    ...known.get(unit.id),
    id: unit.id,
    name: unit.name,
    side: unit.side === "party" ? "player" : "enemy",
    hp: unit.hp,
    maxHp: unit.maxHp,
    mp: unit.mp,
    maxMp: unit.maxMp,
    attack: unit.attack,
    defense: unit.defense,
    speed: unit.speed,
    level: unit.level,
    skills: unit.skills,
    statusEffects: unit.statusEffects,
    sprite: unit.sprite,
  }));
  const ours = people.filter((one) => one.side === "player");
  const foes = people.filter((one) => one.side === "enemy");
  const person = (id: string | null | undefined) => people.find((one) => one.id === id);
  const actor = person(selectedUnit?.id);
  const aimed = ui.kind === "target" ? person(forecastTargetId) : undefined;
  const reached =
    selectedUnit && ui.kind === "unit"
      ? getTargetsInRange(stagedState ?? liveState, selectedUnit.id, stagedMove ?? undefined).length > 0
      : false;

  /** Skills, items and Back come from the command window; a target is marked first, then confirmed. */
  const toCommands = () => {
    setForecastTargetId(null);
    setUi({ kind: "unit", unitId: selectedUnit!.id });
  };
  const commandWindow = () => {
    if (choosing)
      return (
        <FightMenu
          key="choose"
          title={localizeUi("game.fight.chooseActor")}
          skip={/^( |[ws])$/}
          at={markedId}
          onAt={(id) => {
            setInspectTile(null);
            setMarked(id);
          }}
          commands={ours
            .filter((one) => readyIds.includes(one.id))
            .map((one) => ({
              id: one.id,
              label: one.name,
              detail:
                one.controller === "ai" && one.id !== ours[0]?.id ? localizeUi("game.combat.ai.automatic") : undefined,
              note: localizeUi("game.fight.hpOf", { hp: one.hp, max: one.maxHp }),
              onPick: () => beginTurn(one.id),
            }))}
        />
      );
    if (!isPlayerPhase || !selectedUnit || !actor) return null;
    if (ui.kind === "unit") {
      const skills = selectedUnit.skills.filter((skill) => !skill.reaction);
      const commands: FightCommand[] = [
        {
          id: "attack",
          main: reached,
          label: localizeUi("game.fight.command.attack"),
          icon: Sword,
          note: reached ? undefined : localizeUi("game.fight.outOfRange"),
          disabled: !reached,
          onPick: () => chooseAction("attack"),
        },
        ...(skills.length
          ? [
              {
                id: "skill",
                label: localizeUi("game.fight.command.skill"),
                icon: Sparkles,
                onPick: () => chooseAction("skills"),
              },
            ]
          : []),
        {
          id: "item",
          label: localizeUi("game.fight.command.item"),
          icon: Backpack,
          note: directed ? localizeUi("game.fight.itemsCarried", { count: directed.items.length }) : undefined,
          disabled: directed && directed.items.length === 0,
          onPick: () => chooseAction("item"),
        },
        {
          id: "defend",
          label: localizeUi("game.fight.command.defend"),
          icon: Shield,
          onPick: () => chooseAction("defend"),
        },
        {
          id: "wait",
          label: localizeUi("game.fight.command.wait"),
          icon: Hourglass,
          cap: "W",
          onPick: () => chooseAction("wait"),
        },
        ...(stagedMove
          ? [
              {
                id: "move",
                main: !reached,
                label: localizeUi("game.fight.command.move"),
                icon: Footprints,
                onPick: commitMove,
              },
              {
                id: "undo",
                label: localizeUi("game.fight.command.undoMove"),
                icon: Undo2,
                cap: "Esc",
                onPick: () => {
                  setStagedMove(null);
                  setInspectTile(null);
                },
              },
            ]
          : []),
      ];
      return (
        <FightMenu
          key="turn"
          root
          title={selectedUnit.name}
          note={localizeUi(
            selectedUnit.hasMoved ? "game.fight.moved" : stepping ? "game.fight.moveHint" : "game.fight.chooseCommand",
          )}
          skip={stepping ? /^( |[wsqe]|Arrow.+)$/ : /^( |[ws])$/}
          at={command ?? (stagedMove && !reached ? "move" : null)}
          onAt={setCommand}
          onBack={
            stagedMove
              ? () => {
                  setStagedMove(null);
                  setInspectTile(null);
                }
              : directed
                ? undefined
                : resetSelection
          }
          commands={commands}
        >
          {directed?.loads?.(actor)}
        </FightMenu>
      );
    }
    if (ui.kind === "skills")
      return (
        <FightMenu
          key="skills"
          title={localizeUi("game.fight.command.skill")}
          note={selectedUnit.name}
          skip={/^( |[ws])$/}
          onBack={toCommands}
          commands={selectedUnit.skills
            .filter((skill) => !skill.reaction)
            .map((skill) => {
              const cooling = selectedUnit.skillCooldowns[skill.name] ?? 0;
              return {
                id: skill.id ?? skill.name,
                label: skill.name,
                note: [
                  skill.slotLevel
                    ? localizeUi("game.combat.director.slotCost", { level: skill.slotLevel })
                    : skill.mpCost > 0
                      ? localizeUi("game.combat.director.mpCost", { amount: skill.mpCost })
                      : null,
                  skill.staminaCost
                    ? localizeUi("game.combat.marinara.staminaCost", { amount: skill.staminaCost })
                    : null,
                ]
                  .filter(Boolean)
                  .join(", "),
                detail: [
                  skill.readyIn || cooling > 0
                    ? localizeUi("game.combat.marinara.readyIn", { turns: skill.readyIn || cooling })
                    : null,
                  marinaraSkillEstimateLabel(skill, localizeUi),
                  skill.description,
                ]
                  .filter(Boolean)
                  .join(" · "),
                disabled:
                  cooling > 0 ||
                  !!skill.unavailable ||
                  (skill.slotLevel
                    ? (selectedUnit.spellSlots?.[String(skill.slotLevel)] ?? 0) <= 0
                    : selectedUnit.mp < skill.mpCost),
                onPick: () => chooseSkill(skill),
              };
            })}
        />
      );
    if (ui.kind === "items" && directed)
      return (
        <FightMenu
          key="items"
          title={localizeUi("game.fight.command.item")}
          note={selectedUnit.name}
          skip={/^( |[ws])$/}
          onBack={toCommands}
          commands={directed.items.map((item) => ({
            id: item.name,
            label: item.name,
            note: `×${item.quantity}`,
            detail: item.effect.description !== item.name ? item.effect.description : undefined,
            onPick: () => {
              playSfx(SFX.select);
              setForecastTargetId(null);
              setUi({
                kind: "target",
                unitId: selectedUnit.id,
                action: "item",
                itemName: item.name,
                itemEffect: item.effect,
              });
            },
          }))}
        />
      );
    if (ui.kind !== "target") return null;
    const reach =
      ui.action === "attack"
        ? selectedUnit.attackRange
        : {
            min: 1,
            max: ui.skill?.range ?? (ui.skill?.type === "attack" ? Math.max(selectedUnit.attackRange.max, 2) : 2),
          };
    return (
      <FightMenu
        key="targets"
        title={localizeUi("game.fight.target")}
        note={
          ui.action === "skill"
            ? ui.skill?.name
            : ui.action === "item"
              ? ui.itemName
              : localizeUi("game.fight.command.attack")
        }
        skip={/^( |[ws])$/}
        at={forecastTargetId}
        onAt={setForecastTargetId}
        onBack={() => {
          setForecastTargetId(null);
          setUi({
            kind: ui.action === "skill" ? "skills" : ui.action === "item" && directed ? "items" : "unit",
            unitId: selectedUnit.id,
          });
        }}
        empty={
          itemScope === "self"
            ? localizeUi("game.combat.target.selfUnavailable")
            : localizeUi("game.fight.noneInRange", { range: reach.min > 1 ? rangeText(reach) : reach.max })
        }
        commands={people
          .filter((one) => targetIds.has(one.id))
          .map((one) => ({
            id: one.id,
            label: one.name,
            detail: localizeUi("game.fight.levelOf", { level: one.marinara?.level ?? one.level }),
            note: localizeUi("game.fight.hpOf", { hp: one.hp, max: one.maxHp }),
            onPick: () => (one.id === forecastTargetId ? confirmTarget() : setForecastTargetId(one.id)),
          }))}
      />
    );
  };

  // Everybody's word: the phase as it changes, else the newest line of the log.
  const lines = directed?.log
    ? directed.log.map((line) => ({ id: line.id as number | string, kind: line.kind, text: line.text }))
    : liveState.log.flatMap((line, id) =>
        line.kind === "reasoning" && !debugMode
          ? []
          : [
              {
                id,
                kind: line.kind,
                text: `${line.message ? localizeUi(line.message.key, { ...line.message.params, defaultValue: line.text }) : line.text}${line.message?.suffixKey ? ` ${localizeUi(line.message.suffixKey)}` : ""}`,
              },
            ],
      );
  // Whose turn it is stands in the corner already.
  const said =
    ui.kind === "target"
      ? localizeUi("game.fight.chooseEnemy")
      : lines.filter((line) => line.kind !== "phase").at(-1)?.text;

  const left = liveState.units.filter((u) => u.side === "party" && u.hp > 0 && !u.hasActed).length;
  const seen = inspectTile
    ? (liveState.units.find((u) => u.x === inspectTile.x && u.y === inspectTile.y && u.hp > 0) ?? null)
    : null;
  const shownUnit = seen ?? selectedUnit ?? liveState.units.find((u) => u.id === markedId) ?? null;
  const shownTile = inspectTile ?? stagedMove ?? shownUnit;
  const column = commandWindow();
  const boardTools = [
    {
      id: "range",
      cap: "X",
      label: localizeUi("game.fight.enemyRange"),
      icon: Eye,
      pressed: showThreat,
      run: () => setShowThreat((on) => !on),
    },
    ...(choosing || (!directed && readyIds.length > 1 && ui.kind === "unit")
      ? [{ id: "next", cap: "N", label: localizeUi("game.fight.nextAlly"), icon: UserRound, run: nextAlly }]
      : []),
  ];
  const windows = [
    { id: "log" as const, label: localizeUi("game.fight.log"), icon: ScrollText },
    { id: "fighters" as const, label: localizeUi("game.fight.fighters"), icon: Users },
    { id: "orders" as const, label: localizeUi("game.fight.orders"), icon: Flag },
  ];
  const ask = {
    end: {
      title: localizeUi("game.fight.endTurn"),
      text: localizeUi("game.fight.endTurnAsk", { count: Math.max(left, 1) }),
      go: localizeUi("game.fight.endTurn"),
      run: endTurn,
    },
    flee: {
      title: localizeUi("game.fight.command.flee"),
      text: localizeUi("ui.game.tacticalcombatui.retreatFromThisBattleTheGmWillNarrateYour"),
      go: localizeUi("game.fight.command.flee"),
      run: confirmFlee,
    },
    restart: {
      title: localizeUi("ui.game.tacticalcombatui.restartTheBattle"),
      text: localizeUi("ui.game.tacticalcombatui.restartCurrentBattlefield"),
      go: localizeUi("ui.game.tacticalcombatui.restart"),
      run: restartBattle,
    },
  };
  const asking = over === "end" || over === "flee" || over === "restart" ? ask[over] : null;

  return (
    <div
      ref={rootRef}
      data-component="TacticalCombatUI"
      className={cn("gm-fight gm-skin is-board", outcomeShown && "is-over")}
    >
      {/* One-off keyframes for shimmer / range pulse / ready glow (self-contained).
          Ready glow uses the app's --primary accent (theme-aware) via color-mix. */}
      <style>{TACTICAL_BOARD_KEYFRAMES}</style>
      <div className="gm-fightstage select-none text-white">
        {/* Battlefield */}
        {view3d && liveState && (
          <Board3dBackdrop
            room={room3d}
            board={board3d}
            width={gridW}
            height={gridH}
            environment={activeEnvironment}
            boardPack={boardArt.board}
            cells={cells3d}
            weather={liveState.weather}
            fighters={fightersSteady}
            stage={stage3d}
            onFigures={setFigures3d}
            onFailed={() => setFailed3d(true)}
          />
        )}
        {/* A board bigger than the large one keeps squares a finger can pick and scrolls (2026-10-24). */}
        <div
          ref={room3d}
          className={cn(
            "gm-boardroom",
            view3d && !bigBoard ? "overflow-hidden" : "overflow-auto",
            gridW > 14 || gridH > 10 ? "items-start" : "items-center justify-center",
          )}
        >
          <div
            ref={board3d}
            data-board-view={view3d ? "3d" : "flat"}
            className="relative m-auto shrink-0"
            style={{
              aspectRatio: `${gridW} / ${gridH}`,
              // Tipped back, the board is seen shorter than it is: it may take more of the room's height.
              width: `max(${bigBoard ? `${gridW} * 1.75rem` : "0px"}, min(${view3d ? "var(--gm-board, 82cqw)" : "100cqw"}, calc(100cqh * ${gridW} / ${gridH}${view3d ? " * 1.15" : ""})))`,
            }}
          >
            {/* Tile grid */}
            <div
              // Only its squares take a click: tipped back, the browser finds the plane itself in front of some of them.
              className={cn(
                "pointer-events-none absolute inset-0 grid [&>button]:pointer-events-auto",
                view3d ? "gap-0" : "gap-[2px]",
              )}
              style={{
                ...plane3d,
                gridTemplateColumns: `repeat(${gridW}, 1fr)`,
                gridTemplateRows: `repeat(${gridH}, 1fr)`,
              }}
            >
              {liveState.grid.tiles.flatMap((row, y) =>
                row.map((terrain, x) => {
                  const key = `${x},${y}`;
                  // Beyond the board's outline: nothing is drawn there.
                  if (liveState.grid.outside?.[y]?.[x])
                    return <div key={key} aria-hidden="true" className="pointer-events-none" />;
                  const inMove = movementKeys.has(key);
                  const inThreat = threatKeys.has(key);
                  const isStaged = stagedMove?.x === x && stagedMove?.y === y;
                  // While a move is staged, mark the unit's REAL tile so the preview
                  // reads as "came from here, not committed yet".
                  const isMoveOrigin = !!stagedMove && !!selectedUnit && selectedUnit.x === x && selectedUnit.y === y;
                  const isInspected = inspectTile?.x === x && inspectTile?.y === y;
                  const icon = resolveTerrainIcon(activeEnvironment, terrain);
                  const height = elevationAt(liveState.grid, x, y);
                  const art = boardArt.board
                    ? boardCellArt(
                        boardArt,
                        { x, y, terrain, height },
                        (cx, cy) => liveState.grid.tiles[cy]?.[cx] ?? "plains",
                        liveState.grid.width,
                        liveState.grid.height,
                      )
                    : null;
                  return (
                    <button
                      type="button"
                      key={key}
                      data-tile={key}
                      onClick={() => {
                        // A square somebody stands on is a click on them: stood up, a token leaves most of its square bare.
                        const here = renderUnits.find((u) => u.x === x && u.y === y && u.hp > 0);
                        if (here && (ui.kind === "target" || here.unit.id !== selectedUnitId)) pressUnit(here.unit);
                        else onTileClick(x, y);
                      }}
                      className={cn(
                        "group relative overflow-hidden rounded-[3px] transition-all duration-150",
                        isInspected && "ring-1 ring-white/70",
                      )}
                      style={
                        view3d
                          ? { transform: lift3d(terrain === "water" ? 0 : height) }
                          : { backgroundColor: palette[terrain] + TILE_ALPHA, boxShadow: tileShadow(terrain) }
                      }
                      title={tileWords?.[terrain] ?? localizeUi(`ui.game.tacticalcombatui.terrain.${terrain}`)}
                      aria-label={localizeUi(
                        height > 0 ? "ui.game.tacticalcombatui.tileLabelHeight" : "ui.game.tacticalcombatui.tileLabel",
                        {
                          terrain: tileWords?.[terrain] ?? localizeUi(`ui.game.tacticalcombatui.terrain.${terrain}`),
                          height,
                          row: y + 1,
                          column: x + 1,
                        },
                      )}
                    >
                      {view3d ? null : art?.ground ? (
                        // The pack's ground, then its edge blocks over it, a quarter of a corner each.
                        <>
                          <span className="pointer-events-none absolute inset-0" style={boardSliceStyle(art.ground)} />
                          {art.edges.map(({ quarter, slice }) => (
                            <span
                              key={quarter}
                              className={cn(
                                "pointer-events-none absolute h-1/2 w-1/2",
                                quarter % 2 ? "left-1/2" : "left-0",
                                quarter > 1 ? "top-1/2" : "top-0",
                              )}
                              style={boardSliceStyle(slice)}
                            />
                          ))}
                          {art.rim && (
                            <span className="pointer-events-none absolute inset-0" style={boardSliceStyle(art.rim)} />
                          )}
                        </>
                      ) : (
                        <>
                          {/* Painted terrain texture (rotated per-tile for variety) */}
                          <span
                            className="pointer-events-none absolute inset-0"
                            style={{
                              backgroundImage: `url(${TILE_TEXTURES[terrain]})`,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                              transform: `rotate(${((x * 7 + y * 13) % 4) * 90}deg) scale(1.03)`,
                            }}
                          />
                          {/* Environment palette tint over the texture */}
                          <span
                            className="pointer-events-none absolute inset-0"
                            style={{ backgroundColor: palette[terrain] + tileTintAlpha }}
                          />
                        </>
                      )}
                      {/* Top-light depth gradient */}
                      {!view3d && (
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/25" />
                      )}
                      {/* Raised ground (combat C6b): lighter a level, marked in the corner. */}
                      {height > 0 && !view3d && (
                        <span className="pointer-events-none absolute inset-0" style={heightWash(height)}>
                          <span className="absolute right-0.5 top-0 text-[0.5em] font-bold leading-none text-white/75">
                            {"▲".repeat(Math.min(height, 3))}
                          </span>
                        </span>
                      )}
                      {/* Water shimmer (CSS only) */}
                      {terrain === "water" && !view3d && (
                        <span
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(115deg, transparent 30%, rgba(125,211,252,0.35) 50%, transparent 70%)",
                            backgroundSize: "200% 200%",
                            animation: "tc-shimmer 3.5s linear infinite",
                          }}
                        />
                      )}
                      {icon && !view3d && (
                        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[0.7em] opacity-45">
                          {icon}
                        </span>
                      )}
                      {inMove && !isStaged && (
                        <span
                          className="pointer-events-none absolute inset-0 bg-[var(--gm-mp)]/35 ring-1 ring-inset ring-[var(--gm-mp)]/80"
                          style={{ animation: "tc-move-range 1.5s ease-in-out infinite" }}
                        />
                      )}
                      {inThreat && (
                        <span className="pointer-events-none absolute inset-0 bg-[var(--destructive)]/20 ring-1 ring-inset ring-[var(--destructive)]/30" />
                      )}
                      {isStaged && (
                        <span className="pointer-events-none absolute inset-0 animate-pulse bg-[var(--primary)]/50 ring-2 ring-inset ring-[var(--primary)]" />
                      )}
                      {isMoveOrigin && (
                        <span className="pointer-events-none absolute inset-0 rounded-[3px] border-2 border-dashed border-[var(--primary)]/80" />
                      )}
                    </button>
                  );
                }),
              )}
            </div>

            {/* Unit tokens (KO'd units exit-fade off the board), on a plane of their own over the squares' */}
            <div className="pointer-events-none absolute inset-0 [&>button]:pointer-events-auto" style={plane3d}>
              <AnimatePresence>
                {renderUnits.map(({ unit, x, y, hp, staged }) => {
                  // An enemy with no picture of its own is drawn with its creature art when the pack has it.
                  const creature =
                    unit.side === "party"
                      ? partySpriteArt(unit.id, unit.name, resolveSprite(unit.sprite).kind !== "url")
                      : resolveSprite(unit.sprite).kind !== "url"
                        ? foeFigure(
                            creaturePacks,
                            kitId,
                            { name: unit.name, emoji: unit.sprite, kind: unit.foeKind },
                            String(liveState?.seed ?? ""),
                            unit.id,
                          )
                        : null;
                  const isSel = (selectedUnitId ?? markedId) === unit.id;
                  const isTarget = ui.kind === "target" && targetIds.has(unit.id);
                  const isForecastTarget = forecastTargetId === unit.id;
                  const ready =
                    !isSel &&
                    isPlayerPhase &&
                    unit.side === "party" &&
                    !unit.hasActed &&
                    !unit.hasMoved &&
                    (!liveState.initiative || unit.id === currentActor?.id);
                  return (
                    <UnitToken
                      key={unit.id}
                      unit={unit}
                      hp={hp}
                      figure={view3d && figures3d.has(unit.id)}
                      art={
                        creature
                          ? {
                              pack: creature.pack,
                              creature: creature.creature,
                              variant: creatureArtVariant(creature.creature, String(liveState?.seed ?? ""), unit.id),
                              facing: facings.get(unit.id) ?? "down",
                              // A flier is drawn in its flying art (1.352).
                              flying: unit.movementMode === "fly",
                            }
                          : undefined
                      }
                      gridW={gridW}
                      gridH={gridH}
                      x={x}
                      y={y}
                      seeThrough={view3d && board3dHides(turn3d, x, y, (cx, cy) => standing3d.has(`${cx},${cy}`))}
                      behind={view3d && standing3d.has(board3dFront(turn3d, x, y).join())}
                      stand={
                        view3d
                          ? lift3d(
                              board3dSeen(turn3d, x, y, ground3d(x, y), (cx, cy) =>
                                standing3d.has(`${cx},${cy}`) ? ground3d(cx, cy) : null,
                              ),
                            )
                          : undefined
                      }
                      selected={isSel}
                      targetable={isTarget}
                      forecastTarget={isForecastTarget}
                      preview={staged}
                      ready={ready}
                      ariaLabel={localizeUi("ui.game.tacticalcombatui.unitLabel", {
                        name: unit.name,
                        movement: localizeUi(movementLabelKey(unit.movementMode)),
                        hp,
                        maxHp: unit.maxHp,
                        row: y + 1,
                        column: x + 1,
                      })}
                      onClick={(event) => {
                        // Stood up, a foe covers much of the square behind it: while a move is being picked, a click there
                        // is one on that square when it may be moved to. (An ally is picked instead, as everywhere.)
                        if (view3d && event.detail > 0 && unit.side !== "party" && ui.kind !== "target") {
                          const under = document
                            .elementsFromPoint(event.clientX, event.clientY)
                            .find((el) => el instanceof HTMLElement && el.dataset.tile) as HTMLElement | undefined;
                          const spot = under?.dataset.tile;
                          if (spot && spot !== `${x},${y}` && movementKeys.has(spot)) {
                            const [tx, ty] = spot.split(",").map(Number);
                            onTileClick(tx!, ty!);
                            return;
                          }
                        }
                        pressUnit(unit);
                      }}
                    />
                  );
                })}
              </AnimatePresence>

              {/* Floating damage popups */}
              <AnimatePresence>
                {popups.map((p) => {
                  const left = ((p.x + 0.5) / gridW) * 100;
                  const top = ((p.y + 0.5) / gridH) * 100;
                  return (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: 0, scale: 0.7 }}
                      animate={{ opacity: 1, y: -24, scale: p.tone === "crit" ? 1.35 : 1 }}
                      exit={{ opacity: 0, y: -38 }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-sm font-black drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]",
                        p.tone === "damage" && "text-red-300",
                        p.tone === "crit" && "text-amber-300",
                        p.tone === "heal" && "text-emerald-300",
                        p.tone === "miss" && "text-white/70 italic",
                        p.tone === "status" && "text-violet-300 text-xs",
                      )}
                      style={{ left: `${left}%`, top: `${top}%` }}
                    >
                      {p.text}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {!outcomeShown && (
        <div className="gm-fighttop" data-game-section="tactical-status">
          <div className="gm-turnbox">
            <h2>
              {currentActor
                ? localizeUi("ui.game.tacticalcombatui.unitsTurn", { name: currentActor.name })
                : localizeUi(liveState.phase === "player" ? "game.fight.yourTurn" : "game.fight.enemyTurn")}
            </h2>
            <span>{localizeUi("game.fight.round", { round: liveState.round })}</span>
            {!liveState.initiative && liveState.phase === "player" && (
              <span className="gm-muted">{localizeUi("game.fight.toAct", { count: left })}</span>
            )}
            {/* What it does to the fight is told in the Fighters window. */}
            {liveState.weather && liveState.weather.type !== "clear" && (
              <span className="gm-muted" aria-label={localizeUi("game.combat.weather.label")}>
                {localizeUi(`game.combat.weather.type.${liveState.weather.type}`)}
              </span>
            )}
          </div>
          {liveState.initiative && (
            <FightOrder
              label={localizeUi("ui.game.tacticalcombatui.turnOrder")}
              order={turnsAhead(liveState.initiative.order, currentActor?.id).flatMap((id) => {
                const one = person(id);
                return one && one.hp > 0 ? [one] : [];
              })}
              party={ours}
            />
          )}
          <div className="gm-fighttools">
            {boardTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                className="gm-hint"
                aria-pressed={"pressed" in tool ? tool.pressed : undefined}
                onClick={tool.run}
              >
                <Key name={tool.cap} />
                {tool.label}
              </button>
            ))}
            {liveState.phase === "player" && (
              <button type="button" className="gm-hint is-endturn" disabled={animating} onClick={askEndTurn}>
                <Key name="Space" />
                {localizeUi("game.fight.endTurn")}
              </button>
            )}
            <button
              type="button"
              className="gm-round"
              onClick={() => setOver("tools")}
              aria-label={localizeUi("game.fight.more")}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
          {said && (
            <p className="gm-fightsay" role="status">
              {said}
            </p>
          )}
        </div>
      )}

      {!outcomeShown && (
        <div className={cn("gm-boarddock", `is-${dockSide}`)} data-game-section="tactical-actions">
          <div className="gm-boardtools">
            {boardTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                aria-pressed={"pressed" in tool ? tool.pressed : undefined}
                onClick={tool.run}
              >
                <span className="gm-round">
                  <tool.icon size={20} aria-hidden="true" />
                </span>
                {tool.label}
              </button>
            ))}
          </div>
          {aimed && actor && ui.kind === "target" ? (
            <FightTarget
              title={
                ui.action === "attack"
                  ? localizeUi("game.fight.attacks", { name: actor.name, target: aimed.name })
                  : localizeUi("game.fight.uses", {
                      name: actor.name,
                      what: ui.action === "skill" ? ui.skill?.name : ui.itemName,
                      target: aimed.name,
                    })
              }
              target={aimed}
              odds={forecast ?? undefined}
              counter={forecast ? (forecast.counter ?? null) : undefined}
              estimate={
                ui.action === "skill" && ui.skill
                  ? marinaraSkillEstimateLabel(ui.skill, localizeUi)
                  : ui.itemEffect?.description
              }
            >
              <button type="button" className="gm-button is-primary" disabled={animating} onClick={confirmTarget}>
                {ui.action === "attack" ? localizeUi("game.fight.command.attack") : localizeUi("game.fight.use")}
                <Key name="Enter" />
              </button>
            </FightTarget>
          ) : shownUnit && shownTile ? (
            <UnitCard
              unit={shownUnit}
              person={person(shownUnit.id)!}
              seat={ours.findIndex((one) => one.id === shownUnit.id)}
              role={directed?.classLabels?.[shownUnit.id]}
              state={liveState}
              tile={shownTile}
              tileWords={tileWords}
            />
          ) : null}
          {column}
        </div>
      )}

      {over === "tools" && (
        <FightWindow title={localizeUi("game.fight.more")} onClose={() => setOver(null)}>
          <ul>
            {windows.map((one) => (
              <li key={one.id}>
                <button type="button" onClick={() => setOver(one.id)}>
                  <span>{one.label}</span>
                  <one.icon size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
            {liveState.phase === "player" && (
              <>
                <li className="gm-onlyphone">
                  <button type="button" disabled={animating} onClick={askEndTurn}>
                    <span>{localizeUi("game.fight.endTurn")}</span>
                    <Hourglass size={20} aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <button type="button" disabled={animating} onClick={() => setOver("flee")}>
                    <span>{localizeUi("game.fight.command.flee")}</span>
                    <Wind size={20} aria-hidden="true" />
                  </button>
                </li>
              </>
            )}
            {!directed && (
              <li>
                <button type="button" disabled={animating} onClick={() => setOver("restart")}>
                  <span>{localizeUi("ui.game.tacticalcombatui.restartTheBattle")}</span>
                  <RotateCcw size={20} aria-hidden="true" />
                </button>
              </li>
            )}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOver(null);
                  useGameMenuStore.getState().open("main");
                }}
              >
                <span>{localizeUi("game.fight.mainMenu")}</span>
                <Menu size={20} aria-hidden="true" />
              </button>
            </li>
          </ul>
        </FightWindow>
      )}
      {asking && (
        <FightWindow title={asking.title} onClose={() => setOver(null)}>
          <p>{asking.text}</p>
          <div className="gm-actions" data-game-section="tactical-confirm">
            <button type="button" className="gm-button is-primary" data-autofocus onClick={asking.run}>
              {asking.go}
            </button>
            <button type="button" className="gm-button" onClick={() => setOver(null)}>
              {localizeUi("game.fight.cancel")}
            </button>
          </div>
        </FightWindow>
      )}

      {/* How it ended. A won fight outside the director goes back to the story by itself (maybeEnd). */}
      {outcomeShown && (
        <FightEnd
          title={localizeUi(
            outcomeShown === "victory"
              ? "game.fight.victory"
              : outcomeShown === "defeat"
                ? "game.fight.defeat"
                : "ui.game.tacticalcombatui.retreated",
          )}
          note={outcomeShown === "defeat" ? localizeUi("game.combat.banner.partyFallen") : undefined}
          onContinue={() => {
            clearTimers();
            const summary = buildTacticalSummary(liveState);
            persistSnapshot(null);
            onCombatEnd(summary.outcome, summary);
          }}
        >
          <CombatSpoils spoils={directed?.spoils} />
          <div className="gm-actions">
            {!directed && outcomeShown === "defeat" && (
              <button type="button" className="gm-button" onClick={restartBattle}>
                {localizeUi("ui.game.tacticalcombatui.retryBattle")}
              </button>
            )}
            {/* The fight's log stays readable once it is over (Codex playtests: the outcome screen hid it). */}
            <button type="button" className="gm-button" onClick={() => setOver("log")}>
              {localizeUi("game.fight.log")}
            </button>
          </div>
        </FightEnd>
      )}
      {over === "log" && (
        <FightWindow title={localizeUi("game.fight.log")} onClose={() => setOver(null)}>
          <ol
            className="gm-fightlog"
            data-game-section="tactical-log"
            ref={(list) => list?.lastElementChild?.scrollIntoView({ block: "nearest" })}
          >
            {lines.map((line) => (
              <li key={line.id} className={cn(line.kind === "phase" && "is-status")}>
                {line.text}
              </li>
            ))}
          </ol>
        </FightWindow>
      )}
      {over === "fighters" && (
        <FightWindow title={localizeUi("game.fight.fighters")} onClose={() => setOver(null)}>
          {directed?.notes?.map((note) => (
            <p key={note} className="gm-muted">
              {note}
            </p>
          ))}
          <CombatWeatherSummary weather={liveState.weather} tactical inline />
          <FightersList party={ours} enemies={foes} />
          <small
            className="gm-muted"
            aria-label={localizeUi("ui.game.tacticalcombatui.battlefieldSummary", { value1: battlefieldSummary })}
          >
            {battlefieldSummary}
          </small>
        </FightWindow>
      )}
      {over === "orders" && (
        <FightWindow title={localizeUi("game.fight.orders")} onClose={() => setOver(null)}>
          <CombatAiControls
            bare
            party={liveState.units.filter((u) => u.side === "party")}
            defaultController="manual"
            locked={liveState.phase !== "player" || animating || (!directed && ui.kind !== "idle")}
            onChange={(unitId, controller) => sendAction({ type: "control", unitId, controller })}
            onOrders={(unitId, orders) => sendAction({ type: "orders", unitId, orders })}
          />
        </FightWindow>
      )}
    </div>
  );
}

/** The round's order from whoever's turn it is: those still to come, then those who went already. */
function turnsAhead(order: readonly string[], current: string | undefined): string[] {
  const at = Math.max(0, order.indexOf(current ?? ""));
  return [...order.slice(at), ...order.slice(0, at)];
}

// Sub-components

interface UnitTokenProps {
  unit: TacticalUnit;
  /** On the 3D board: the lift of the square it stands on; the token stands up off it as a card. */
  stand?: string;
  /** Somebody stands right in front on the 3D board: the bars go above the token, where they still show. */
  behind?: boolean;
  /** Somebody stands close behind on the 3D board: a tall creature's art is drawn see-through, or it hides them. */
  seeThrough?: boolean;
  hp: number;
  gridW: number;
  gridH: number;
  x: number;
  y: number;
  selected: boolean;
  targetable: boolean;
  forecastTarget: boolean;
  /** Uncommitted staged-move position — rendered translucent + dashed. */
  preview: boolean;
  ready: boolean;
  ariaLabel: string;
  onClick: (event: ReactMouseEvent) => void;
  /** It stands on the 3D board as a figure: only its bars and marks are drawn here. */
  figure?: boolean;
  /** Its creature art, when the creature pack has it (design-game-creature-art.md). */
  art?: {
    pack: CreaturePack;
    creature: CreaturePackCreature;
    variant: number;
    facing: CreatureFacing;
    flying?: boolean;
  };
}

function UnitToken({
  figure,
  unit,
  hp,
  gridW,
  gridH,
  x,
  y,
  selected,
  targetable,
  forecastTarget,
  preview,
  ready,
  ariaLabel,
  onClick,
  art,
  stand,
  behind,
  seeThrough,
}: UnitTokenProps) {
  const turn3d = useBoard3dTurn(gridW, gridH);
  const [feetX, feetY] = stand ? board3dFeet(turn3d) : [0, 0];
  const left = ((x + 0.5 + feetX) / gridW) * 100;
  const top = ((y + 0.5 + feetY) / gridH) * 100;
  const cellW = 100 / gridW;
  const size = stand ? BOARD3D_TOKEN : 0.9;
  const sprite = resolveSprite(unit.sprite);
  const ring = ringColorFor(unit.id, unit.side);
  const ClassIcon = CLASS_ICONS[unitClassOf(unit)];
  const hpPct = unit.maxHp > 0 ? Math.max(0, (hp / unit.maxHp) * 100) : 0;
  const hpColor = hpPct > 60 ? "bg-emerald-500" : hpPct > 25 ? "bg-amber-500" : "bg-red-500";
  const mpPct = unit.maxMp > 0 ? Math.max(0, (unit.mp / unit.maxMp) * 100) : 0;

  const style: CSSProperties = {
    left: `${left}%`,
    top: `${top}%`,
    width: `${cellW * size}%`,
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      initial={false}
      // Opacity lives HERE (inline) — framer would override a Tailwind opacity
      // class anyway. Exit is opacity-only: a scale would drop the centering
      // translate the className provides.
      animate={{
        left: `${left}%`,
        top: `${top}%`,
        opacity: preview ? 0.75 : unit.hasActed && unit.side === "party" ? 0.6 : 1,
      }}
      exit={{ opacity: 0 }}
      transition={{ type: "tween", duration: unit.movementMode === "teleport" && !preview ? 0.08 : 0.25 }}
      // Stood up off its square, facing the camera, its feet where it stands. Plain CSS, and the hover's growing is the
      // face's own (below): while framer scaled the button, it dropped this for a frame as the pointer came or went, and
      // a click in it missed the fighter or hit one fallen over the square in front.
      style={
        stand
          ? {
              ...style,
              transformOrigin: "50% 100%",
              transform: `translate(-50%, -100%) ${stand} ${board3dStand(turn3d)}`,
            }
          : style
      }
      className={cn(
        "group/token absolute z-10 flex flex-col items-center",
        !stand && "-translate-x-1/2 -translate-y-1/2",
        unit.hasActed && unit.side === "party" && "grayscale",
      )}
    >
      <div
        className={cn(
          "relative flex w-full origin-bottom items-center justify-center",
          figure
            ? "aspect-[3/4]"
            : "aspect-square rounded-full border-2 shadow-lg drop-shadow-[0_2px_3px_rgba(0,0,0,0.6)] transition-transform duration-200 group-hover/token:scale-[1.09]",
          !figure && selected && "ring-2 ring-[var(--primary)] ring-offset-1 ring-offset-slate-900",
          targetable && "animate-pulse",
          !figure && targetable && "ring-2 ring-[var(--destructive)]",
          !figure && forecastTarget && "ring-2 ring-[var(--destructive)] ring-offset-1 ring-offset-slate-900",
          !figure && preview && "outline-dashed outline-2 outline-offset-2 outline-[var(--primary)]",
        )}
        style={
          figure
            ? undefined
            : {
                borderColor: ring,
                backgroundColor: unit.side === "party" ? "rgba(30,58,90,0.9)" : "rgba(90,30,40,0.9)",
                animation: ready ? "tc-ready-glow 1.8s ease-in-out infinite" : undefined,
              }
        }
      >
        {figure ? null : art ? (
          // The token is smaller than its cell: its art is drawn at the creature's own size, standing on the cell.
          <span className={cn("pointer-events-none absolute inset-0 transition-opacity", seeThrough && "opacity-45")}>
            <CreatureArtFigure {...art} cellFraction={1 / size} label={unit.name} />
          </span>
        ) : sprite.kind === "url" ? (
          <TokenPicture
            src={sprite.value}
            alt={unit.name}
            className="h-full w-full rounded-full object-cover"
            fallback={<span className="text-[min(3vw,0.9rem)] font-black text-white/90">{initialsOf(unit.name)}</span>}
          />
        ) : sprite.kind === "emoji" ? (
          <span className="text-[min(4vw,1.5rem)] leading-none">{sprite.value}</span>
        ) : (
          <span className="text-[min(3vw,0.9rem)] font-black text-white/90">{initialsOf(unit.name)}</span>
        )}
        {unit.isPlayer && (
          <Crown className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 text-amber-300 drop-shadow" />
        )}
        {unit.isBoss && (
          <Skull className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 text-[var(--destructive)] drop-shadow" />
        )}
        {/* Class badge (corner, side-tinted) */}
        <span
          className="absolute -bottom-0.5 -right-0.5 flex h-[13px] w-[13px] items-center justify-center rounded-full border shadow-sm"
          style={{
            backgroundColor: unit.side === "party" ? "rgba(30,58,90,0.95)" : "rgba(90,30,40,0.95)",
            borderColor: ring,
          }}
        >
          <ClassIcon className="h-2 w-2 text-white/90" />
        </span>
      </div>
      {/* HP bar */}
      <div
        data-unit-bar={unit.id}
        className={cn(
          "h-1.5 w-full shrink-0 overflow-hidden rounded-full bg-black/60",
          behind ? "order-first mb-0.5" : "mt-0.5",
        )}
      >
        <div className={cn("h-full transition-all duration-300", hpColor)} style={{ width: `${hpPct}%` }} />
      </div>
      {unit.maxMp > 0 && (
        <div
          className={cn(
            "h-[3px] w-full shrink-0 overflow-hidden rounded-full bg-black/60",
            behind ? "order-first mb-0.5" : "mt-[1px]",
          )}
        >
          <div className="h-full bg-sky-400 transition-all duration-300" style={{ width: `${mpPct}%` }} />
        </div>
      )}
    </motion.button>
  );
}

/** Who is looked at (whoever acts, or whoever was pressed), and what the square under them or under the pointer gives. */
function UnitCard({
  unit,
  person,
  seat,
  role,
  state,
  tile,
  tileWords,
}: {
  unit: TacticalUnit;
  person: Combatant;
  seat: number;
  /** A Classic fighter's own class word: the board said Mage where the fighters list said Herald. */
  role?: string;
  state: TacticalCombatState;
  tile: TacticalCoord;
  tileWords?: Partial<Record<TacticalTerrain, string>>;
}) {
  const { t } = useUiTranslation();
  const terrain = state.grid.tiles[tile.y]?.[tile.x];
  const info = terrain && TERRAIN_DATA[terrain];
  const height = elevationAt(state.grid, tile.x, tile.y);
  const stamina = person.marinara;
  return (
    <section className="gm-window gm-unitcard" data-game-section="tactical-inspect" aria-label={unit.name}>
      <FightPortrait combatant={person} seat={seat < 0 ? undefined : seat} />
      <div>
        <h3>{unit.name}</h3>
        <small>
          {[
            t("game.fight.levelOf", { level: stamina?.level ?? unit.level }),
            role ?? CLASS_PROFILES[unitClassOf(unit)].label,
            t("game.fight.moves", { count: unit.movement }),
            unit.movementMode && unit.movementMode !== "walk" ? t(movementLabelKey(unit.movementMode)) : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </small>
        <Bar kind="hp" value={unit.hp} max={unit.maxHp} />
        {unit.maxMp > 0 && <Bar kind="mp" value={unit.mp} max={unit.maxMp} />}
        {stamina && stamina.maxStamina > 0 ? (
          <Bar kind="st" short value={stamina.stamina} max={stamina.maxStamina} />
        ) : null}
      </div>
      <p>
        {t("game.fight.stats", {
          attack: unit.attack,
          defense: unit.defense,
          range: rangeText(unit.attackRange),
        })}
        {terrain && info ? (
          <span className="block">
            {[
              tileWords?.[terrain] ?? t(`ui.game.tacticalcombatui.terrain.${terrain}`),
              height > 0 ? t("ui.game.tileinspect.height", { height }) : null,
              info.impassable
                ? t("ui.game.tileinspect.blocksWalking")
                : info.defenseBonus || info.avoidBonus
                  ? t("game.fight.cover", { defense: info.defenseBonus, evasion: info.avoidBonus })
                  : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </span>
        ) : null}
      </p>
      <FightStatuses combatant={person} />
    </section>
  );
}

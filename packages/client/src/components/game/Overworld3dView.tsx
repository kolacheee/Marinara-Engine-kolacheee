// ──────────────────────────────────────────────
// Game: the 3D Overworld (fork, phase 1 of the Engine hookup plan). The game's world built as a lit HD-2D
// diorama by lib/overworld3d from the shared worldOverworld3dData. It is drawn inside
// WorldOverworld, which keeps the party, the card, the places and the walk; this view only draws and hands
// WorldOverworld the scene's handle (onApi) and the places clicked (onPick). The only Overworld since the 2D
// map was retired (2026-12-17).
// ──────────────────────────────────────────────
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useTranslation, useTranslation as useUiTranslation } from "react-i18next";
import {
  worldDrawnSeason,
  worldOverworld3dData,
  worldSeasonNumbers,
  type GameWorld,
  type TilePack,
  type WorldOverworld3dData,
  type WorldSeason,
  type WorldTownHd2dSpec,
} from "@marinara-engine/shared";
import type { GatherNodeView, Overworld3dApi, Overworld3dOptions } from "../../lib/overworld3d/scene";
import { usePartyWalkers } from "./PartySpriteArt";
import { isTouchDevice } from "../../lib/touch-device";
import { gameKeysFree } from "../../hooks/use-game-keys";
export { overworld3dOn } from "../../lib/overworld3d-on";
import { useNarrationCover } from "../../hooks/use-narration-cover";

const SEASONS = ["spring", "summer", "autumn", "winter"] as const;

interface Overworld3dViewProps {
  game: GameWorld;
  tilePack?: TilePack | null;
  time: { day: number; hour: number; minute: number } | null;
  /** The land is held at dusk, whatever the clock says (environment.ts). */
  dusk?: boolean;
  /** The places the story holds at a season of their own. */
  seasons?: Readonly<Record<string, WorldSeason>>;
  /** The party's map cell when the scene is built (moved later through the handle). */
  party?: { x: number; y: number } | null;
  /** The scene's handle once it is drawn (null while it builds). */
  onApi?: (api: Overworld3dApi | null) => void;
  onPick?: (placeId: string | null) => void;
  /** Free roaming: where the party may step (fixed per build) and its steps. */
  roam?: Overworld3dOptions["roam"];
  onRoam?: (path: Array<[number, number]>) => void;
  /** Sites the story keeps hidden: not built until the Game Master reveals them (then the scene is built again). */
  hidden?: readonly string[];
  /** Settlements the story has ruined: built as burnt shells (the scene is built again when one falls). */
  ruined?: readonly string[];
  /** HD-2D towns as first seen, by settlement id: their plans are drawn instead of today's specs. */
  towns?: Record<string, WorldTownHd2dSpec>;
  /** Buildings the story placed beside another, by town: the miniature is planned with them (town-index wishes). */
  townPlaced?: Record<string, Array<{ name?: string; role?: string; use?: string; kind?: string; near?: string }>>;
  /** Gathering nodes (gameplay plan): drawn on the map; holding E by one takes from it. */
  nodes?: GatherNodeView[];
  onGather?: (node: GatherNodeView) => Promise<void> | void;
  /** The place the party stands at and can go into, with E as in the towns; `quiet`: its card says so already. */
  /** Names of places open quests lead to: their plates carry a star. */
  questPlaces?: readonly string[];
  /** A line under a place's name, by its id: whose army is before it. */
  notes?: Readonly<Record<string, string>>;
  atPlace?: { name: string; go: () => void; quiet?: boolean };
}

/** How long E is held to take from a node. */
const GATHER_HOLD_MS = 600;

export function Overworld3dView({
  game,
  tilePack,
  time,
  dusk = false,
  seasons,
  party,
  onApi,
  onPick,
  roam,
  onRoam,
  hidden,
  ruined,
  towns,
  townPlaced,
  nodes,
  onGather,
  questPlaces,
  notes,
  atPlace,
}: Overworld3dViewProps) {
  const { t: localizeUi } = useUiTranslation();
  const { t } = useTranslation();
  const leaderSheet = usePartyWalkers()?.[0] ?? null;
  const hostRef = useRef<HTMLDivElement | null>(null);
  const builds = useRef(0);
  const [ready, setReady] = useState(false);
  const narrationCover = useNarrationCover(hostRef, ready);
  const [failed, setFailed] = useState<string | null>(null);
  // The game object is new after each read of the chat; the scene is built again only when its world changed.
  const kept = useRef<{ key: string; data: WorldOverworld3dData } | null>(null);
  const hiddenKey = (hidden ?? []).join(",");
  const ruinedKey = (ruined ?? []).join(",");
  const townsKey = towns ? JSON.stringify(towns) : "";
  const placedKey = townPlaced ? JSON.stringify(townPlaced) : "";
  const data = useMemo(() => {
    const all = worldOverworld3dData(game);
    const gone = new Set(hiddenKey ? hiddenKey.split(",") : []);
    const fallen = new Set(ruinedKey ? ruinedKey.split(",") : []);
    const firstSeen: Record<string, WorldTownHd2dSpec> = townsKey ? JSON.parse(townsKey) : {};
    const placed: NonNullable<typeof townPlaced> = placedKey ? JSON.parse(placedKey) : {};
    const next =
      gone.size || fallen.size || townsKey || placedKey
        ? {
            ...all,
            places: all.places
              .filter((place) => !gone.has(place.id))
              .map((place) => (fallen.has(place.id) ? { ...place, ruined: true } : place))
              .map((place) => (place.town && firstSeen[place.id] ? { ...place, town: firstSeen[place.id] } : place))
              .map((place) => (place.town && placed[place.id] ? { ...place, placed: placed[place.id] } : place)),
          }
        : all;
    const key = JSON.stringify(next);
    if (kept.current?.key !== key) kept.current = { key, data: next };
    return kept.current.data;
  }, [game, hiddenKey, ruinedKey, townsKey, placedKey]);
  const season = time ? SEASONS.indexOf(worldDrawnSeason(game, time.day)) : 1;
  // Each cell in the season the story holds its nearest place at (the whole map in one, when it holds the world at it).
  const seasonsKey = JSON.stringify(seasons ?? {});
  // (a game read again is a new object: the map was built again after every turn while a season was held)
  const cellsKey = useMemo(
    () => JSON.stringify(worldSeasonNumbers(game, JSON.parse(seasonsKey) as Record<string, WorldSeason>)),
    [game, seasonsKey],
  );
  const seasonCells = useMemo(() => JSON.parse(cellsKey) as ReturnType<typeof worldSeasonNumbers>, [cellsKey]);
  const night = time ? time.hour < 6 || time.hour >= 20 : undefined;
  const live = useRef({ party, onApi, onPick, roam, onRoam, nodes, onGather, leaderSheet, questPlaces, notes });
  live.current = { party, onApi, onPick, roam, onRoam, nodes, onGather, leaderSheet, questPlaces, notes };
  // The node the party stands by, and how far the hold to take from it has come (0..1).
  const [nearNode, setNearNode] = useState<GatherNodeView | null>(null);
  const [hold, setHold] = useState(0);
  const busy = useRef(false);
  const holdStart = useRef<number | null>(null);
  const take = useCallback(async (node: GatherNodeView) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await live.current.onGather?.(node);
    } finally {
      busy.current = false;
    }
  }, []);
  const canGather = !!onGather;
  // The hold is keyed by the node's id, not the object: a scene built anew beside the shown one (night falls, the
  // season turns) reports the same node again as a new object, and that must not cancel a hold under way.
  const nearId = nearNode?.id ?? null;
  const nearRef = useRef(nearNode);
  nearRef.current = nearNode;
  // The hold lives across the parent's re-renders (a new onGather each time): it reads the latest through `live`.
  useEffect(() => {
    if (!nearId || !canGather) return;
    let raf = 0;
    const step = () => {
      const start = holdStart.current;
      if (start === null) return;
      const k = Math.min(1, (performance.now() - start) / GATHER_HOLD_MS);
      setHold(k);
      if (k >= 1) {
        holdStart.current = null;
        setHold(0);
        if (nearRef.current) void take(nearRef.current);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    // anywhere but a text field: the map need not hold the focus
    const typing = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      return !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/u.test(el.tagName));
    };
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "e" || e.repeat || holdStart.current !== null || typing(e)) return;
      holdStart.current = performance.now();
      raf = requestAnimationFrame(step);
    };
    const up = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "e") return;
      const start = holdStart.current;
      holdStart.current = null;
      cancelAnimationFrame(raf);
      setHold(0);
      // a slow frame must not eat a full hold: letting go after the whole time still gathers
      if (start !== null && performance.now() - start >= GATHER_HOLD_MS && nearRef.current) void take(nearRef.current);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      cancelAnimationFrame(raf);
      holdStart.current = null;
      setHold(0);
    };
  }, [nearId, canGather, take]);
  // E goes into the place the party stands at, unless there is something to take beside it.
  const goIn = useRef(atPlace?.go);
  goIn.current = atPlace?.go;
  const canGoIn = !!atPlace && !(nearId && canGather);
  useEffect(() => {
    if (!canGoIn) return;
    const down = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "e" || !gameKeysFree(event)) return;
      event.preventDefault();
      goIn.current?.();
    };
    window.addEventListener("keydown", down);
    return () => window.removeEventListener("keydown", down);
  }, [canGoIn]);
  useEffect(() => {
    shown.current?.api.setNodes(nodes ?? []);
  }, [nodes]);
  useEffect(() => {
    shown.current?.api.setQuests(questPlaces ?? []);
  }, [questPlaces]);
  useEffect(() => {
    shown.current?.api.setNotes(notes ?? {});
  }, [notes]);
  // Season and night are fixed when a scene is built (snow, lit windows), so a change builds a new one beside the
  // shown one, which stays until the new one is drawn.
  const shown = useRef<{ api: Overworld3dApi; el: HTMLDivElement } | null>(null);
  useEffect(() => {
    shown.current?.api.setPartySheet(leaderSheet);
  }, [leaderSheet]);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let built: { api: Overworld3dApi; el: HTMLDivElement } | null = null;
    const el = document.createElement("div");
    el.style.cssText = "position:absolute;inset:0;";
    host.prepend(el);
    setFailed(null);
    // Where a slow map went: how often it was started over, and what each build took (Sonnet V20 playtest, 2026-12-27:
    // four minutes of "Building the world…" after a fight, and nothing said why).
    const started = performance.now();
    let plansMade = started;
    builds.current += 1;
    void (async () => {
      try {
        const { mountOverworld3d, loadTownPlans } = await import("../../lib/overworld3d/scene.js");
        if (cancelled) return;
        // each settlement drawn from its own HD-2D town plan (made once in a worker, then kept by the browser)
        const townPlans = await loadTownPlans(data.places);
        plansMade = performance.now();
        if (cancelled) return;
        const party = live.current.party ? ([live.current.party.x, live.current.party.y] as [number, number]) : null;
        const mounted = await mountOverworld3d(el, {
          data,
          tilePack,
          townPlans,
          season: season < 0 ? 1 : season,
          seasonCells,
          night,
          dusk,
          party,
          partySheet: live.current.leaderSheet,
          target: party,
          onPick: (id) => live.current.onPick?.(id),
          roam: live.current.roam ?? null,
          onRoam: (path) => live.current.onRoam?.(path),
          nodes: live.current.nodes ?? [],
          onNodeNear: (node) => setNearNode(node),
          onReady: () => {
            if (cancelled || !built) return;
            const now = performance.now();
            console.info(
              `[overworld3d] map drawn in ${Math.round(now - started)} ms (town plans ${Math.round(plansMade - started)}, build ${builds.current})`,
            );
            const before = shown.current;
            shown.current = built;
            built = null;
            if (before) {
              // Nightfall can finish rebuilding after the player focused the old map. Keep WASD on the
              // replacement canvas, but leave focus alone if they moved to chat or another control.
              if (document.activeElement === before.api.canvas) shown.current.api.canvas.focus({ preventScroll: true });
              before.api.dispose();
              before.el.remove();
            }
            setReady(true);
            live.current.onApi?.(shown.current.api);
            shown.current.api.setNodes(live.current.nodes ?? []);
            shown.current.api.setQuests(live.current.questPlaces ?? []);
            shown.current.api.setNotes(live.current.notes ?? {});
            shown.current.api.setPartySheet(live.current.leaderSheet);
            // dev builds: the browser checks reach the scene
            if (import.meta.env.DEV) (window as { __ow3dScene?: unknown }).__ow3dScene = shown.current.api;
          },
        });
        if (cancelled) {
          mounted.dispose();
          el.remove();
        } else built = { api: mounted, el };
      } catch (error) {
        console.error("[overworld3d]", error);
        if (!cancelled && !shown.current) setFailed(error instanceof Error ? error.message : String(error));
      }
    })();
    return () => {
      cancelled = true;
      if (built) {
        built.api.dispose();
        built.el.remove();
      } else if (shown.current?.el !== el) el.remove();
    };
  }, [data, season, seasonCells, night, dusk, tilePack]);
  useEffect(
    () => () => {
      live.current.onApi?.(null);
      shown.current?.api.dispose();
      shown.current = null;
    },
    [],
  );

  const touch = isTouchDevice();
  return (
    <div
      className="absolute inset-0 overflow-hidden bg-[#0b0c10]"
      data-overworld3d={ready ? "ready" : failed ? "failed" : "building"}
    >
      <div ref={hostRef} className="absolute inset-0" />
      {ready && nearNode && onGather && (
        <div
          className="gm-skin gm-prompt pointer-events-auto absolute bottom-[38%] left-1/2 -translate-x-1/2"
          // above the narration box when it reaches higher than the prompt's usual place (playtest, 2026-12-23)
          style={narrationCover ? { bottom: `max(38%, ${narrationCover + 8}px)` } : undefined}
          data-gather-prompt={nearNode.id}
        >
          <div className="gm-prompt__box">
            {!touch && (
              <kbd className="gm-key relative">
                {localizeUi("ui.game.overworld3dview.e")}
                <svg className="absolute -inset-1 h-8 w-8 -rotate-90" viewBox="0 0 32 32" aria-hidden="true">
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="none"
                    stroke="var(--gm-gold)"
                    strokeWidth="2.5"
                    strokeDasharray={`${hold * 88} 88`}
                  />
                </svg>
              </kbd>
            )}
            <span>
              {/* a phone has no E key to hold: the button beside the name does it */}
              {touch
                ? nearNode.item
                : t(
                    nearNode.kind === "waystone"
                      ? "game.overworld3d.waystoneHold"
                      : nearNode.kind === "caravan" || nearNode.kind === "band" || nearNode.kind === "army"
                        ? "game.overworld3d.caravanHold"
                        : nearNode.kind === "fish"
                          ? "game.overworld3d.gatherHoldFish"
                          : nearNode.kind === "game"
                            ? "game.overworld3d.gatherHoldHunt"
                            : "game.overworld3d.gatherHold",
                    { item: nearNode.item ?? "" },
                  )}
              {nearNode.showing === "legendary" && nearNode.legend
                ? ` ${t("game.overworld3d.gatherSeesLegend", { legend: nearNode.legend })}`
                : nearNode.showing === "rare" && nearNode.rare
                  ? ` ${t("game.overworld3d.gatherSeesRare", { rare: nearNode.rare })}`
                  : ""}
            </span>
            <button type="button" onClick={() => void take(nearNode)}>
              {t(
                nearNode.kind === "waystone"
                  ? "game.overworld3d.waystoneButton"
                  : nearNode.kind === "caravan" || nearNode.kind === "band" || nearNode.kind === "army"
                    ? "game.overworld3d.caravanButton"
                    : nearNode.kind === "fish"
                      ? "game.overworld3d.fishButton"
                      : nearNode.kind === "game"
                        ? "game.overworld3d.huntButton"
                        : "game.overworld3d.gatherButton",
              )}
            </button>
          </div>
        </div>
      )}
      {ready && canGoIn && !atPlace.quiet && (
        <div
          className="gm-skin gm-prompt pointer-events-auto absolute bottom-[38%] left-1/2 -translate-x-1/2"
          style={narrationCover ? { bottom: `max(38%, ${narrationCover + 8}px)` } : undefined}
          data-enter-prompt
        >
          <div className="gm-prompt__box">
            {!touch && <kbd className="gm-key">{localizeUi("ui.game.overworld3dview.e")}</kbd>}
            <button type="button" onClick={atPlace.go}>
              {t("game.town3d.near.door", { name: atPlace.name })}
            </button>
          </div>
        </div>
      )}
      {!ready && (
        <div className="absolute inset-0 grid place-items-center bg-[#0b0c10] text-sm text-white/70">
          {failed ? (
            <span>{t("game.overworld3d.failed")}</span>
          ) : (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              {t("game.overworld3d.building")}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

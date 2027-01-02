// ──────────────────────────────────────────────
// Game: a dungeon, cave or station map drawn in 3D (fork, 3D pivot phase 6) by lib/dungeon3d from the same cells
// the 2D view draws. DungeonMapView keeps the walk, the way out and the labels; this view only draws, hands back
// the scene's handle (onApi) and the cells clicked (onPick). Shown with the 3D Overworld's dev flag.
// ──────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { DungeonMap, TilePack } from "@marinara-engine/shared";
import type { Dungeon3dApi, Dungeon3dNode, Dungeon3dPerson, Dungeon3dSite, Dungeon3dThing } from "../../lib/dungeon3d/scene";
import { usePartyWalkers } from "./PartySpriteArt";
import { wantsFullDetail, weakDevice } from "../../lib/weak-device";

export function Dungeon3dView({
  map,
  setting,
  variant,
  tilePack,
  site,
  at,
  people,
  things,
  hoard,
  dark,
  gas,
  gather,
  season,
  hour,
  turn = 0,
  onApi,
  onPick,
}: {
  map: DungeonMap;
  /** Rooms (by index) that are pitch dark (dungeon step 7). */
  dark?: readonly number[] | null;
  /** Rooms (by index) full of bad air (dungeon step 7). */
  gas?: readonly number[] | null;
  /** The game's setting (world kit id): dresses the sets for it; none keeps the generic look. */
  setting?: string | null;
  /** The game's kit variant (zombie city, frozen, haunted...): its condition layer over the setting's sets. */
  variant?: string | null;
  tilePack?: TilePack | null;
  /** A planned building's ways between its floors, and the traps the party has found. */
  site?: Dungeon3dSite | null;
  /** Where the party stands when the scene is built (moved later through the handle). */
  at: { x: number; y: number };
  /** For a map under the sky: its season, and the hour its light is of. */
  season?: string;
  hour?: number;
  /** Whoever stands there at this hour. */
  people?: readonly Dungeon3dPerson[];
  /** The doors and chests of a map made by hand. */
  things?: readonly Dungeon3dThing[];
  /** A gang holds this cave: their hoard is drawn in its deepest chamber. */
  hoard?: boolean;
  /** A cave's gathering nodes. */
  gather?: readonly Dungeon3dNode[];
  /** Quarter turns of the view: the camera swings round the party to face the map from that side, with no rebuild. */
  turn?: number;
  onApi?: (api: Dungeon3dApi | null) => void;
  onPick?: (x: number, y: number) => void;
}) {
  const { t } = useTranslation();
  const partySheets = usePartyWalkers();
  const sceneRef = useRef<Dungeon3dApi | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const darkKey = dark?.join(",") ?? "";
  const gasKey = gas?.join(",") ?? "";
  const [state, setState] = useState<"building" | "ready" | "failed">("building");
  const live = useRef({ at, onApi, onPick, partySheets, people, things, gather, turn });
  live.current = { at, onApi, onPick, partySheets, people, things, gather, turn };
  useEffect(() => {
    sceneRef.current?.setTurn(turn);
  }, [turn]);
  useEffect(() => {
    sceneRef.current?.setPartySheets(partySheets);
  }, [partySheets]);
  useEffect(() => {
    sceneRef.current?.setPeople(people);
  }, [people]);
  useEffect(() => {
    sceneRef.current?.setThings(things);
  }, [things]);
  useEffect(() => {
    sceneRef.current?.setGather(gather);
  }, [gather]);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let api: Dungeon3dApi | null = null;
    setState("building");
    void (async () => {
      try {
        const { mountDungeon3d } = await import("../../lib/dungeon3d/scene.js");
        if (cancelled) return;
        const weak = weakDevice();
        api = await mountDungeon3d(host, {
          map,
          setting,
          variant,
          tilePack,
          season,
          hour,
          site: site ?? undefined,
          at: live.current.at,
          partySheets: live.current.partySheets,
          things: live.current.things,
          gather: live.current.gather,
          hoard: !!hoard,
          dark: darkKey ? darkKey.split(",").map(Number) : undefined,
          gas: gasKey ? gasKey.split(",").map(Number) : undefined,
          low: weak,
          full: wantsFullDetail(),
          // a little further out than the walk demo, the party above the narration panel
          zoom: 1.3,
          lift: 1.6,
          onPick: (x, y) => live.current.onPick?.(x, y),
        });
        if (!api) return;
        if (cancelled) {
          api.dispose();
          return;
        }
        setState("ready");
        sceneRef.current = api;
        api.setPartySheets(live.current.partySheets);
        api.setPeople(live.current.people);
        api.setThings(live.current.things);
        api.setGather(live.current.gather);
        api.setTurn(live.current.turn, true);
        live.current.onApi?.(api);
        if (import.meta.env.DEV) (window as { __dungeon3d?: unknown }).__dungeon3d = api;
      } catch (error) {
        console.error("[dungeon3d]", error);
        if (!cancelled) setState("failed");
      }
    })();
    return () => {
      cancelled = true;
      sceneRef.current = null;
      live.current.onApi?.(null);
      api?.dispose();
    };
  }, [map, setting, variant, tilePack, site, season, hour, hoard, darkKey, gasKey]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#07060a]" data-dungeon3d={state}>
      <div ref={hostRef} className="absolute inset-0" />
      {state !== "ready" && (
        <div className="absolute inset-0 grid place-items-center bg-[#07060a] text-sm text-white/70">
          {state === "failed" ? (
            <span>{t("game.dungeon3d.failed")}</span>
          ) : (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              {t("game.dungeon3d.building")}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

// A 3D town lent to a world maker (capabilityProps.ui.openTownMap): a package shows any settlement the Engine gave it
// (POST .../world/view with a `town`) and hears which building or spot was clicked. `show` builds a changed town beside
// the one on screen and swaps them once it is drawn, with the camera where it was.
import type { CapabilityTownMap, CapabilityTownMapOptions, WorldTown } from "@marinara-engine/shared";
import type { Hd2dTownApi } from "./hd2d/town-scene";

interface TownView {
  town: WorldTown;
  spec: Record<string, unknown>;
  kit: { id: string; family: string | null };
  people: { share?: number; races: string[] } | null;
  tones: number[] | null;
  /** Nobody is out but the people the world names. */
  alone?: boolean;
}

const SEASONS = ["summer", "summer", "autumn", "winter"] as const;

export async function openTownMap(host: HTMLElement, options: CapabilityTownMapOptions): Promise<CapabilityTownMap> {
  (globalThis as { HD2D_ASSETS?: string }).HD2D_ASSETS = "/hd2d/assets/";
  const [{ mountHd2dTown }, indexLib, { interiorKitFor, townKitFor }, assets] = await Promise.all([
    import("./hd2d/town-scene.js"),
    import("./hd2d/town-index.js"),
    import("./hd2d/kits.js"),
    import("./asset-packs.js"),
  ]);
  let shown: { api: Hd2dTownApi; el: HTMLElement; id: string; drawn: string } | null = null;
  let closed = false;
  let turn = 0;
  let picked: string | null = null;
  let doors = new Map<string, string>();
  let marks: ReadonlyArray<{ x: number; y: number; name: string }> = [];
  let names: Array<{ key: string; name: string }> = [];
  const label = (api: Hd2dTownApi) =>
    api.setNames([...names, ...marks.map(({ x, y, name }) => ({ name, at: [x, y] as const }))]);
  if (getComputedStyle(host).position === "static") host.style.position = "relative";

  const show: CapabilityTownMap["show"] = async (data, look = {}) => {
    const mine = ++turn;
    const { town, spec, kit, people, tones, alone } = data as TownView;
    const season = SEASONS[look.season ?? options.season ?? 1];
    const night = look.night ?? options.night;
    const plainKit = interiorKitFor(kit.family ?? undefined, kit.id);
    const townKit = townKitFor(kit.family ?? undefined, kit.id, (kit as { variant?: string }).variant);
    const wish = indexLib.townWishes(town);
    const planSpec = wish.length ? { ...spec, wish } : spec;
    /** Which door each of the world's buildings stands at, and their names over them. */
    const settle = (api: Hd2dTownApi) => {
      const index = indexLib.townIndex(indexLib.g2specOf(planSpec, townKit ?? plainKit), townKit ?? plainKit);
      doors = indexLib.placeWorldTown(index, town).byWorld;
      names = town.buildings.flatMap(({ id, kind, name }) =>
        name && kind !== "home" && doors.has(id) ? [{ key: doors.get(id)!, name }] : [],
      );
      label(api);
    };
    await assets.assetPacksReady();
    if (closed || mine !== turn) return false;
    const own = indexLib.ownBuildings({ spec: planSpec, plainKit, kit: townKit ?? plainKit }, town);
    // The same streets as shown: only what stands where changed.
    const drawnAs = JSON.stringify([town.settlementId, own, planSpec, kit, people, season, !!night]);
    if (shown?.drawn === drawnAs) {
      settle(shown.api);
      shown.api.setPieces(town.pieces ?? null);
      return true;
    }
    const el = document.createElement("div");
    el.style.cssText = "position:absolute;inset:0;overflow:hidden;";
    host.prepend(el);
    const view = shown?.id === town.settlementId ? shown.api.view() : null;
    let drawn = () => {};
    const ready = new Promise<void>((resolve) => (drawn = resolve));
    let api: Hd2dTownApi;
    try {
      api = await mountHd2dTown(el, {
        spec: planSpec,
        season,
        hour: night ? 22 : 11,
        clock: false,
        focus: false,
        kit: plainKit,
        townKit,
        people,
        tones,
        alone,
        pieces: town.pieces,
        zoom: view?.zoom ?? 2.2,
        // (closed over: a click may come before `show` is done)
        ownBuildings: own,
        editor: { onPick: ({ key, ...at }) => options.onPick?.({ door: key, ...at }) },
        onReady: () => drawn(),
      });
    } catch (error) {
      el.remove();
      throw error;
    }
    await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 30_000))]);
    if (closed || mine !== turn) {
      api.dispose();
      el.remove();
      return false;
    }
    settle(api);
    if (view) api.lookAt(view.x, view.y);
    shown?.api.dispose();
    shown?.el.remove();
    shown = { api, el, id: town.settlementId, drawn: drawnAs };
    api.setPicked(picked);
    if (import.meta.env.DEV) (window as { __townScene?: unknown }).__townScene = api;
    return true;
  };
  return {
    show,
    select(door) {
      picked = door;
      shown?.api.setPicked(door);
    },
    goTo(where) {
      if (typeof where !== "string") shown?.api.lookAt(...where);
      else shown?.api.lookAt(doors.get(where) ?? where);
    },
    doorOf: (building) => doors.get(building) ?? null,
    setPieces(next) {
      shown?.api.setPieces([...next]);
    },
    setMarks(next) {
      marks = [...next];
      if (shown) label(shown.api);
    },
    async ownPieces() {
      await assets.assetPacksReady();
      return assets
        .assetNewPieces("prop")
        .map(({ key, label }) => ({ piece: key.slice("prop:".length), label: label ?? key }));
    },
    pause: (on) => shown?.api.pause(on),
    close() {
      closed = true;
      shown?.api.dispose();
      shown?.el.remove();
      shown = null;
    },
  };
}

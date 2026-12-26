// The 3D Overworld lent to a world maker (capabilityProps.ui.openWorldMap): a package shows any world the Engine gave
// it (POST .../world/view) and hears which place or map cell was clicked or drawn over. `show` builds a changed world
// beside the one on screen and swaps them once it is drawn, with the camera where it was.
import type { CapabilityWorldMap, CapabilityWorldMapOptions, WorldOverworld3dData } from "@marinara-engine/shared";
import type { Overworld3dApi } from "./overworld3d/scene";

export async function openWorldMap(host: HTMLElement, options: CapabilityWorldMapOptions): Promise<CapabilityWorldMap> {
  const { mountOverworld3d, loadTownPlans } = await import("./overworld3d/scene.js");
  let shown: { api: Overworld3dApi; el: HTMLElement } | null = null;
  let closed = false;
  let turn = 0;
  let selected: string | null = null;
  let brush: Parameters<CapabilityWorldMap["setBrush"]>[0] = null;
  if (getComputedStyle(host).position === "static") host.style.position = "relative";

  const show: CapabilityWorldMap["show"] = async (data, look = {}) => {
    const mine = ++turn;
    const stale = () => closed || mine !== turn;
    const world = data as WorldOverworld3dData;
    const townPlans = await loadTownPlans(world.places);
    if (stale()) return false;
    const el = document.createElement("div");
    el.style.cssText = "position:absolute;inset:0;";
    host.prepend(el);
    let drawn = () => {};
    const ready = new Promise<void>((resolve) => (drawn = resolve));
    const view = shown?.api.view();
    let api: Overworld3dApi;
    try {
      api = await mountOverworld3d(el, {
        data: world,
        townPlans,
        season: look.season ?? options.season ?? 1,
        seasonCells: world.seasonCells,
        night: look.night ?? options.night,
        ...(view ? { target: view.target, distance: view.distance } : {}),
        onPick: (place, cell) => options.onPick?.({ place, cell }),
        onReady: () => drawn(),
      });
    } catch (error) {
      el.remove();
      throw error;
    }
    await Promise.race([ready, new Promise((resolve) => setTimeout(resolve, 15_000))]);
    if (stale()) {
      api.dispose();
      el.remove();
      return false;
    }
    // The camera may have moved while this one was being built.
    const now = shown?.api.view();
    if (now) api.lookAt(now.target[0], now.target[1], now.distance);
    shown?.api.dispose();
    shown?.el.remove();
    shown = { api, el };
    api.setPickable(world.places.map((place) => place.id));
    api.setSelected(selected);
    api.setBrush(brush);
    if (import.meta.env.DEV) (window as { __ow3dScene?: unknown }).__ow3dScene = api;
    return true;
  };
  return {
    show,
    select(id) {
      selected = id;
      shown?.api.setSelected(id);
    },
    glideTo: (where) => shown?.api.glideTo(where),
    setBrush(next) {
      brush = next;
      shown?.api.setBrush(next);
    },
    setMarks: (marks) => shown?.api.setMarks(marks),
    pause: (on) => shown?.api.pause(on),
    close() {
      closed = true;
      shown?.api.dispose();
      shown?.el.remove();
      shown = null;
    },
  };
}

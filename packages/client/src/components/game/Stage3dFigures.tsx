import { useContext, useEffect, useMemo, useRef, type RefObject } from "react";
import type { Combatant } from "@marinara-engine/shared";
import type { Board3dFighter } from "../../lib/board3d/scene";
import type { Stage3dApi } from "../../lib/board3d/stage";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { BoardPlaceContext } from "./Board3dBackdrop";
import { foeFigure, useCreaturePacks } from "./CreatureArt";
import { useFoeTelling, usePartyBeast, useReserveSheet, usePartySpriteArt, usePartySpriteKit } from "./PartySpriteArt";
import { resolveSpriteKind } from "./sprite-kind";
import { inForm, withWeapon } from "../../lib/drawn-as";
import { weakDevice } from "../../lib/weak-device";

type Standing = Omit<Board3dFighter, "x" | "y" | "z">;

/** A picture this much narrower than the widest on the stage makes everybody smaller; below it, only itself. */
const NARROWEST = 0.7;

/** How far above the foot of their picture's square their feet are, so the ring round them stays clear of the name. */
const FEET = 0.15;

/**
 * The fighters of a fight without a board as 3D figures, on the spots their cards keep for them. Rendered as the first
 * child of the box the cards are in, so the cards' names, bars and badges stay above it. A card says whose it is with
 * `data-stage-fighter`; a fighter without a 3D body keeps the picture on its card.
 */
export function Stage3dFigures({
  party,
  enemies,
  indoors = false,
  airless = false,
  fight,
  activeId,
  targetIds,
  outcome,
  stage,
  onFigures,
  onFeet,
  onFailed,
}: {
  party: readonly Combatant[];
  enemies: readonly Combatant[];
  /** The fight is under a roof: the hour outside does not colour its light. */
  indoors?: boolean;
  /** Out on a ship's hull: everybody wears a helmet. */
  airless?: boolean;
  /** Which fight it is: a foe the Game Master made up keeps one look through it. */
  fight: string;
  activeId?: string;
  targetIds: readonly string[];
  outcome?: "victory" | "defeat" | "flee" | null;
  /** Filled while the figures stand there, for what they act out. */
  stage: RefObject<Stage3dApi | null>;
  /** Who stands there as a figure now: their cards hide their pictures. */
  onFigures: (ids: ReadonlySet<string>) => void;
  /** Where the fighters furthest back stand, down from the window's top in px. */
  onFeet?: (y: number) => void;
  onFailed: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const packs = useCreaturePacks();
  const partyArt = usePartySpriteArt();
  const beastOf = usePartyBeast();
  const reserveSheet = useReserveSheet();
  const telling = useFoeTelling();
  const kit = usePartySpriteKit();
  const place = useContext(BoardPlaceContext);
  const hour = indoors || place.dungeonSet ? null : (place.light ?? null);

  const people = [
    ...party.map((one, seat): Standing => {
      const plain = resolveSpriteKind(one.sprite).kind !== "url";
      const art = partyArt(one.id, one.name, plain);
      // somebody of the company who is not of the party itself
      const sheet = art?.pack.sheets[0]?.png ?? (plain ? reserveSheet(one.name) : undefined);
      return {
        ...standing(one, "party", activeId, targetIds),
        who: inForm(one, plain && kit) ?? {
          id: one.id,
          name: one.name,
          kit,
          beast: beastOf(one.id, one.name),
          ...(sheet || art ? { png: sheet ?? null } : { png: null, ally: plain, seat }),
        },
      };
    }),
    ...enemies.map((one): Standing => {
      const plain = resolveSpriteKind(one.sprite).kind !== "url";
      const look = { name: one.name, emoji: one.sprite, kind: one.foeKind };
      const art = plain ? foeFigure(packs, kit, look, fight, one.id) : null;
      return {
        ...standing(one, "enemy", activeId, targetIds),
        who: inForm(one, plain && kit) ?? {
          id: one.id,
          name: one.name,
          kit,
          creature: art?.creature.id ?? null,
          size: art?.creature.size ?? null,
          pictureless: plain,
          ...withWeapon(telling(one.name), one.wields),
        },
      };
    }),
  ];
  // A render that changes nobody leaves the figures as they are.
  const key = JSON.stringify(people);
  const steady = useMemo(() => JSON.parse(key) as Standing[], [key]);
  const live = useRef({ steady, onFigures, onFeet, onFailed, hour, airless });
  live.current = { steady, onFigures, onFeet, onFailed, hour, airless };

  /** Puts everybody on their card's spot, if a spot or somebody changed. */
  const placed = useRef("");
  const put = useRef(() => {
    const box = host.current;
    const scene = box?.parentElement;
    if (!stage.current || !box || !scene) return;
    // A stage that scrolls carries the figures' box along: hold it over what is in view.
    box.style.top = `${scene.scrollTop}px`;
    box.style.height = `${scene.clientHeight}px`;
    const view = box.getBoundingClientRect();
    const spots = new Map<string, DOMRect>();
    for (const card of scene.querySelectorAll<HTMLElement>("[data-stage-fighter]"))
      spots.set(card.dataset.stageFighter!, card.getBoundingClientRect());
    if (!view.width || !spots.size) return;
    const sizes = [...spots.values()].map((spot) => spot.height);
    const art = Math.max(Math.min(...sizes), Math.max(...sizes) * NARROWEST);
    const list = live.current.steady.flatMap((one): Board3dFighter[] => {
      const spot = spots.get(one.id);
      return spot
        ? [
            {
              ...one,
              x: Math.round(spot.left + spot.width / 2 - view.left),
              y: Math.round(spot.bottom - spot.height * FEET - view.top),
              z: 0,
            },
          ]
        : [];
    });
    const now = `${Math.round(view.width)}x${Math.round(view.height)}/${Math.round(art)}/${JSON.stringify(list)}`;
    if (now === placed.current) return;
    placed.current = now;
    stage.current.layout(view.width, view.height, art);
    stage.current.place(list);
    if (list.length)
      live.current.onFeet?.(Math.round(view.top + scene.scrollTop + Math.min(...list.map((one) => one.y))));
    live.current.onFigures(new Set(list.filter((one) => stage.current!.figure(one.id)).map((one) => one.id)));
  });

  useEffect(() => {
    const box = host.current;
    const scene = box?.parentElement;
    if (!box || !scene) return;
    let cancelled = false;
    let made: Stage3dApi | null = null;
    const follow = () => put.current();
    const sizes = new ResizeObserver(follow);
    let watch: ReturnType<typeof setInterval> | undefined;
    void (async () => {
      try {
        const [{ mountStage3d }, { assetPacksReady }] = await Promise.all([
          import("../../lib/board3d/stage.js"),
          import("../../lib/asset-packs.js"),
        ]);
        await assetPacksReady();
        if (cancelled) return;
        made = mountStage3d(box, {
          low: weakDevice(),
          calm: prefersReducedMotion(),
        });
        stage.current = made;
        made.light(live.current.hour);
        made.airless(live.current.airless);
        placed.current = "";
        follow();
        sizes.observe(scene);
        scene.addEventListener("scroll", follow, { capture: true, passive: true });
        // Cards also move without anything changing size (a name that takes a second line, a row that fills up).
        watch = setInterval(follow, 400);
        // a handle for tests and previews
        (box as HTMLDivElement & { stage3d?: Stage3dApi }).stage3d = made;
        box.dataset.stage3d = "ready";
      } catch (error) {
        console.error("[stage3d]", error);
        if (!cancelled) live.current.onFailed();
      }
    })();
    return () => {
      cancelled = true;
      clearInterval(watch);
      sizes.disconnect();
      scene.removeEventListener("scroll", follow, { capture: true });
      made?.dispose();
      if (stage.current === made) stage.current = null;
      live.current.onFigures(new Set());
    };
  }, [stage]);

  useEffect(() => put.current(), [steady]);

  useEffect(() => stage.current?.light(hour), [hour, stage]);

  useEffect(() => stage.current?.airless(airless), [airless, stage]);

  useEffect(() => {
    if (outcome === "victory") stage.current?.perform([{ do: "cheer", side: "party" }]);
    if (outcome === "defeat") stage.current?.perform([{ do: "cheer", side: "enemy" }]);
  }, [outcome, stage]);

  return (
    <div
      ref={host}
      data-stage3d="building"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden"
    />
  );
}

function standing(one: Combatant, side: "party" | "enemy", activeId: string | undefined, targets: readonly string[]) {
  return {
    id: one.id,
    side,
    down: one.hp <= 0,
    surrendered: !!one.marinara?.yielded,
    conditions: (one.statusEffects ?? []).map((effect) => effect.name),
    ring: targets.includes(one.id)
      ? { color: "#ffc040", strong: true }
      : one.id === activeId
        ? { color: "#ffffff", strong: true }
        : { color: side === "enemy" ? "#e8626f" : "#6aa8ff" },
  };
}

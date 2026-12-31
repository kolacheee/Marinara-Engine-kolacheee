// A creature's art on a fight's board: the creature pack chosen in the library, which of its creatures a
// fighter is, the way it faces, and its frame drawn at its own size, bottom centred on its cell. A fighter
// with no art keeps its token.
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  creatureArtBox,
  creatureArtFrame,
  creatureArtVariant,
  creatureFacingToward,
  CREATURE_FLY_STEPS,
  builtInCreaturePackSchema,
  creaturePackSchema,
  findCreatureArt,
  type CreatureArtFor,
  type CreatureFacing,
  type CreaturePack,
  type CreaturePackCreature,
} from "@marinara-engine/shared";
import { api } from "../../lib/api-client";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { startDecorativeInterval } from "../../hooks/use-scene-pause";
import { gamePackKeys } from "../../lib/query-keys";
import { creatureNameForEmoji, foeSpriteArt, isFantasyPerson } from "../../lib/foe-sprite-art";

/** The creature pack chosen in the library, or none (none chosen, none stored, or one that does not read). */
export function useCreaturePack(): CreaturePack | null {
  const { data } = useQuery({
    queryKey: gamePackKeys.creatures,
    queryFn: async () => {
      try {
        const answer = await api.get<{ pack: unknown }>("/game-tile-packs/creatures");
        const parsed = creaturePackSchema.safeParse(answer.pack);
        return parsed.success ? parsed.data : null;
      } catch {
        return null;
      }
    },
    staleTime: 5 * 60_000,
  });
  return data ?? null;
}

/** The Engine's own creature art (its sheets are files, loaded as a fighter shows), or none. */
export function useBuiltInCreaturePack(): CreaturePack | null {
  const { data } = useQuery({
    queryKey: ["game", "creature-pack", "builtin"],
    queryFn: async () => {
      try {
        const answer = await api.get<{ pack: unknown }>("/game-tile-packs/creatures/builtin");
        const parsed = builtInCreaturePackSchema.safeParse(answer.pack);
        return parsed.success ? parsed.data : null;
      } catch {
        return null;
      }
    },
    staleTime: Infinity,
  });
  return data ?? null;
}

/** The creature packs the game's Experience ships (Capability API 1.344), put in place by the game's
 *  screen for the fights it shows. */
export const ExperienceCreaturePacksContext = createContext<readonly CreaturePack[]>([]);

/** The foes of the map the party is on that go by a name of their own ("Captain Vane"), and which creature each is. */
export const FoeAliasesContext = createContext<ReadonlyArray<{ name: string; creature: string }>>([]);

/** The packs a maker or player drew (all but the Engine's own art), a creature found by its foe's own name too, so it
 *  looks the same on the map and in the fight. */
export function useOwnCreaturePacks(): readonly CreaturePack[] {
  const own = useContext(ExperienceCreaturePacksContext);
  const aliases = useContext(FoeAliasesContext);
  const chosen = useCreaturePack();
  return useMemo(() => {
    const packs = [...own, ...(chosen ? [chosen] : [])];
    if (!aliases.length) return packs;
    return packs.map((pack) => {
      const named = new Map<CreaturePackCreature, string[]>();
      for (const { name, creature } of aliases) {
        const is = findCreatureArt(pack, { name: creature });
        if (is && !findCreatureArt(pack, { name })) named.set(is, [...(named.get(is) ?? []), name]);
      }
      return named.size
        ? {
            ...pack,
            creatures: pack.creatures.map((each) =>
              named.has(each) ? { ...each, match: [...each.match, ...named.get(each)!] } : each,
            ),
          }
        : pack;
    });
  }, [own, chosen, aliases]);
}

/** Every creature pack a fight draws from: the Experience's own, in its order, then the library's, then
 *  the Engine's own art for any creature neither has. */
export function useCreaturePacks(): readonly CreaturePack[] {
  const own = useOwnCreaturePacks();
  const builtIn = useBuiltInCreaturePack();
  return useMemo(() => [...own, ...(builtIn ? [builtIn] : [])], [own, builtIn]);
}

/** A creature's own picture as the 3D dungeon map draws it (lib/dungeon3d/foe-picture.js), in pixels of its sheet. */
export interface CreaturePicture {
  png: string;
  sheet: [number, number];
  at: [number, number];
  frame: [number, number];
  frames: 1 | 3;
  cells: [number, number];
}

/** The picture one of these packs has for a creature of this name, with one of its looks. */
export function creaturePicture(packs: readonly CreaturePack[], name: string, key: string): CreaturePicture | null {
  const found = findCreatureArtIn(packs, { name });
  if (!found) return null;
  const { pack, creature } = found;
  const look = creature.variants[creatureArtVariant(creature, key, name)]!;
  const sheet = pack.sheets.find((each) => each.id === look.sheet);
  return sheet
    ? {
        png: sheet.png,
        sheet: [sheet.width, sheet.height],
        at: [look.x * pack.tileSize, look.y * pack.tileSize],
        frame: [creature.w * pack.tileSize, creature.h * pack.tileSize],
        frames: creature.frames,
        cells: [creature.w, creature.h],
      }
    : null;
}

/** A fighter's art in the first pack that has it, with that pack. */
export function findCreatureArtIn(
  packs: readonly CreaturePack[],
  who: CreatureArtFor,
): { pack: CreaturePack; creature: CreaturePackCreature } | null {
  for (const pack of packs) {
    const creature = findCreatureArt(pack, who);
    if (creature) return { pack, creature };
  }
  return null;
}

/** The figure of a foe with no picture of its own: its creature's art, else one of the setting's people, or none. */
export function foeFigure(
  packs: readonly CreaturePack[],
  kitId: string | null | undefined,
  who: CreatureArtFor & { emoji?: string | null; kind?: "person" | "creature" },
  fightKey: string,
  fighterId: string,
) {
  const named = findCreatureArtIn(packs, who);
  const person = () =>
    foeSpriteArt(
      kitId ?? "high_fantasy",
      { ...who, name: who.name ?? "" },
      fightKey,
      fighterId,
      import.meta.env.BASE_URL,
    );
  // The bestiary's guard is a spearman in mail: a space station's guard is one of its own people.
  if (named) return (isFantasyPerson(named.creature.id) && kitId !== "high_fantasy" ? person() : null) ?? named;
  // A person the Game Master marked is never drawn as the beast its emoji shows.
  const beast = who.kind === "person" ? null : creatureNameForEmoji(who.emoji, who.name);
  return (beast ? findCreatureArtIn(packs, { name: beast }) : null) ?? person();
}

interface Placed {
  id: string;
  x: number;
  y: number;
  side: string;
}

/** Which way each fighter faces: the way it last moved, else toward the other side's fighters. Kept
 *  between renders, so a fighter that stands still keeps facing where it last turned. */
export function useCreatureFacings(
  units: readonly Placed[],
  /** Which fight it is: a new one starts every fighter afresh, even one with an id the last had. */
  fight: string,
): ReadonlyMap<string, CreatureFacing> {
  const last = useRef(new Map<string, { x: number; y: number; facing: CreatureFacing }>());
  const lastFight = useRef(fight);
  const key = units.map((unit) => `${unit.id}:${unit.x},${unit.y}`).join("|");
  // Worked out from what the last committed render remembered, and remembered only once this one
  // commits, so a render React throws away never turns anybody.
  const seen = useMemo(() => {
    const remembered =
      lastFight.current === fight ? last.current : new Map<string, { x: number; y: number; facing: CreatureFacing }>();
    // Only the fighters still on the board are remembered.
    const next = new Map<string, { x: number; y: number; facing: CreatureFacing }>();
    const out = new Map<string, CreatureFacing>();
    for (const unit of units) {
      const before = remembered.get(unit.id);
      let facing: CreatureFacing;
      if (before) facing = creatureFacingToward(unit.x - before.x, unit.y - before.y, before.facing);
      else {
        const others = units.filter((other) => other.side !== unit.side);
        const [cx, cy] = others.length
          ? [
              others.reduce((sum, other) => sum + other.x, 0) / others.length,
              others.reduce((sum, other) => sum + other.y, 0) / others.length,
            ]
          : [unit.x, unit.y + 1];
        facing = creatureFacingToward(cx - unit.x, cy - unit.y, "down");
      }
      next.set(unit.id, { x: unit.x, y: unit.y, facing });
      out.set(unit.id, facing);
    }
    return { out, next };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, fight]);
  useEffect(() => {
    last.current = seen.next;
    lastFight.current = fight;
  }, [seen, fight]);
  return seen.out;
}

/** A creature's frame, drawn at its own size: absolutely positioned inside a token `span` cells wide, standing
 *  on the bottom of the cells it fills (`cellFraction` of its width is a cell: a token 0.9 of a cell gives 1/0.9). */
export function CreatureArtFigure({
  pack,
  creature,
  variant,
  facing,
  cellFraction = 1,
  span = 1,
  label,
  flying = false,
}: {
  pack: CreaturePack;
  creature: CreaturePackCreature;
  variant: number;
  facing: CreatureFacing;
  cellFraction?: number;
  /** How many cells a side the fighter fills (1.194). */
  span?: number;
  label: string;
  /** In the air (1.352): its flying block, played 0, 1, 2, 1, when it has one. */
  flying?: boolean;
}) {
  const flaps = useFlyStep(flying && Boolean(creature.fly));
  const frame = creatureArtFrame(pack, creature, variant, facing, flaps ?? 1, flaps !== null);
  const sheet = pack.sheets.find((each) => each.id === frame.sheet);
  if (!sheet) return null;
  const box = creatureArtBox(creature);
  const percent = (cells: number) => `${cells * cellFraction * 100}%`;
  // The frame cropped out of its sheet with the background's own size and position, in percentages so it
  // scales with the board.
  const position = (offset: number, sheetSize: number, frameSize: number) =>
    sheetSize > frameSize ? `${(offset / (sheetSize - frameSize)) * 100}%` : "0%";
  return (
    <span
      role="img"
      aria-label={label}
      data-creature-art={creature.id}
      data-facing={facing}
      data-flying={flaps !== null ? "" : undefined}
      className="pointer-events-none absolute block"
      style={{
        // Small sheets are blown up and stay crisp; the finely drawn people are shown smaller than drawn, so they blend.
        imageRendering: frame.sw >= 96 ? "auto" : "pixelated",
        // Dark clothes on a dark board: those people get their darks lifted and a thin light edge.
        filter:
          frame.sw >= 96
            ? "contrast(0.9) brightness(1.2) saturate(1.12) drop-shadow(0 0 1px rgba(255, 240, 215, 0.75))"
            : undefined,
        // Bottom centred on the cell the element stands for.
        left: `calc(50% + ${percent(box.left - 0.5)})`,
        bottom: `calc(50% - ${percent(span / 2)})`,
        width: percent(box.width),
        height: percent(box.height),
        backgroundImage: `url("${sheet.png}")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${(sheet.width / frame.sw) * 100}% ${(sheet.height / frame.sh) * 100}%`,
        backgroundPosition: `${position(frame.sx, sheet.width, frame.sw)} ${position(frame.sy, sheet.height, frame.sh)}`,
      }}
    />
  );
}

/** One still frame of a creature's art, as large as fits its box: for a portrait, or for a fight without a board. */
export function CreatureArtPicture({
  pack,
  creature,
  facing = "down",
}: {
  pack: CreaturePack;
  creature: CreaturePackCreature;
  facing?: CreatureFacing;
}) {
  const cell = `${100 / Math.max(creature.w, creature.h)}%`;
  return (
    <span className="relative block h-full w-full" data-creature-picture="" aria-hidden="true">
      {/* The figure is drawn from the bottom middle of a cell, so the cell is made as small as the box needs. */}
      <span className="absolute bottom-0 left-1/2 block -translate-x-1/2" style={{ width: cell, height: cell }}>
        <CreatureArtFigure pack={pack} creature={creature} variant={0} facing={facing} label="" />
      </span>
    </span>
  );
}

/** The flying frame to show, stepping through 0, 1, 2, 1 while `on` (held on the first one for a
 *  viewer who asks for less motion); null when not flying. */
function useFlyStep(on: boolean): 0 | 1 | 2 | null {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (prefersReducedMotion()) return;
    return startDecorativeInterval(() => setTick((value) => (value + 1) % CREATURE_FLY_STEPS.length), 180);
  }, [on]);
  return on ? CREATURE_FLY_STEPS[tick % CREATURE_FLY_STEPS.length]! : null;
}

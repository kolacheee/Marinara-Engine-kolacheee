// @ts-nocheck
// A fight underground: what stands on the squares and along the back wall of a sewer, an underground city or a bunker, the
// pieces of its own style (lib/dungeon3d/underground), so a fight in a hall is fought in that hall.
import * as THREE from "three";
import { UNDERGROUND_PIECES, undergroundPieceFits } from "@marinara-engine/shared";
import { buildPiece } from "../dungeon3d/underground/index.js";

/** What every place has some of: light cover, heavy cover, and what goes along the back wall. Low things only, or they
 *  would hide who stands behind them. */
const COMMON = {
  town: {
    light: ["stores", "table", "hearth", "stores"],
    heavy: ["barricade", "water_tank", "farm"],
    back: ["house", "shop", "tavern", "house"],
  },
  bunker: {
    light: ["stores", "radio_desk", "control_desk", "clinic_bed"],
    heavy: ["barricade", "battery_bank", "generator", "water_purifier"],
    back: ["lift_shaft", "lockers", "shelves", "serving_hatch"],
  },
  sewer: {
    light: ["stores", "junk_heap"],
    heavy: ["pump", "barricade"],
    back: ["pipe_mouth", "ladder_up", "pipe_mouth"],
  },
  catacomb: { light: ["stores", "candle_circle"], heavy: ["tomb", "barricade"], back: ["niches", "crypt_door"] },
  deep_road: { light: ["stores", "wrecked_cart"], heavy: ["cave_in", "barricade"], back: ["gate"] },
};
/** a style's own pieces too tall, too wide or too flat to fight round */
const NOT_COVER =
  /^(?:web_wall|train_carriage|rails|trap_door|boat|jetty|mosaic|missile|ring_stair|winch_lift|great_forge|camp|weir|glow_shroom|throne|great_clock|feast_table)$/;
const HEAVY =
  /tomb|coffin|engine|forge|furnace|cart|ore_pile|machine|gear|bank|generator|tower|loot|tank|filter|clock|regolith|rover|coral|crystal|turret|cage|dock/;

export const belowOf = (look, set) => {
  const id = look?.under?.id;
  if (!id) return null;
  const common = COMMON[set === "dungeon_sewer" ? "sewer" : set] ?? COMMON.town;
  const own = Object.entries(UNDERGROUND_PIECES).filter(([name, p]) => p.styles?.includes(id) && !NOT_COVER.test(name));
  const fits = (list) => list.filter((name) => UNDERGROUND_PIECES[name] && undergroundPieceFits(name, id));
  const cover = own.filter(([, p]) => p.kind === "block" && p.w * p.d <= 2).map(([name]) => name);
  return {
    id,
    light: fits([...common.light, ...cover.filter((name) => !HEAVY.test(name))]),
    heavy: fits([...common.heavy, ...cover.filter((name) => HEAVY.test(name))]),
    back: fits([...own.filter(([, p]) => p.kind === "front").map(([name]) => name), ...common.back]),
    /** One of them on a square, no higher than the walls of the board and wholly on it. */
    piece(name, seed, state) {
      const o = buildPiece(name, { style: look.under, seed: 1 + Math.floor(seed * 999), state });
      if (!o) return null;
      const box = new THREE.Box3().setFromObject(o),
        size = box.getSize(new THREE.Vector3());
      const k = Math.min(
        1,
        0.92 / Math.max(size.x, 0.01),
        0.92 / Math.max(size.z, 0.01),
        1.05 / Math.max(size.y, 0.01),
      );
      const g = new THREE.Group();
      o.scale.setScalar(k);
      o.position.set((-(box.min.x + box.max.x) / 2) * k, 0, (-(box.min.z + box.max.z) / 2) * k);
      g.add(o);
      const lamp = o.userData.lights?.[0];
      g.userData.light = lamp && [
        lamp[0] * k,
        lamp[1] * k + 0.1,
        lamp[2] * k + 0.2,
        lamp[3] * 0.28,
        lamp[4] * 0.6,
        lamp[5],
      ];
      return g;
    },
    /** What stands along the back wall of a board W squares wide: [name, middle, group, squares wide], left to right. */
    front(W, roll) {
      const list = this.back,
        out = [];
      if (!list.length) return out;
      let x = roll(0) * 0.8,
        n = Math.floor(roll(1) * list.length);
      for (let i = 0; x < W && i < 24; i++) {
        const name = list[(n + i) % list.length],
          p = UNDERGROUND_PIECES[name];
        if (x + p.w > W) break;
        const o = buildPiece(name, {
          style: look.under,
          seed: 5 + i,
          state: p.states?.includes("open") && i % 2 ? "open" : undefined,
        });
        if (o) out.push([name, x + p.w / 2, o, p.w]);
        x += p.w + 0.6 + roll(2 + i) * 1.2;
      }
      return out;
    },
  };
};

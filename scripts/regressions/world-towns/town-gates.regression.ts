/**
 * Town gates (the HD-2D town): every road the plan runs through a town wall goes through a gate's open passage,
 * never into one of the gatehouse's towers. A main avenue is three cells wide, so its gate is too.
 */
import assert from "node:assert/strict";

// @ts-expect-error: the town planner is plain JavaScript without types
import { plan2 } from "../../../packages/client/src/lib/hd2d/gen2/adapt.js";
import { gatePassage } from "../../../packages/client/src/lib/hd2d/town-scene.js";
// @ts-expect-error: plain JavaScript without types
import { MW, MH } from "../../../packages/client/src/lib/hd2d/towngen.js";

type Gate = { dir: "n" | "s" | "e" | "w"; u: number; line: number; wide?: number };
type Plan = { at(x: number, y: number): string | undefined; gates?: Gate[] };

const ROAD = new Set(["main", "street", "bridge"]);
let walled = 0;
for (let seed = 1; seed <= 40; seed++) {
  for (const region of ["en", "zh"]) {
    const plan: Plan = plan2({
      seed: seed * 7919,
      rank: 2,
      cpop: 0,
      basis: "market",
      csite: "plain",
      ground: seed % 3 ? "hill" : "flat",
      planted: false,
      cyear: 1500,
      cflags: "",
      region,
      trade: "",
      gen: 2,
    });
    if (!plan.gates?.length) continue;
    walled++;
    const inPassage = (x: number, y: number) =>
      plan.gates!.some((gate) => {
        const across = gate.dir === "n" || gate.dir === "s" ? y : x;
        const along = gate.dir === "n" || gate.dir === "s" ? x : y;
        return across === gate.line && along >= gate.u && along < gate.u + gatePassage(gate);
      });
    // a wall cell with road either side of it, or a road cell in the wall's line beside a gate, is a way through the wall
    for (let y = 1; y < MH - 1; y++) {
      for (let x = 1; x < MW - 1; x++) {
        const here = plan.at(x, y) ?? "";
        if (here !== "wall" && !ROAD.has(here)) continue;
        const nearGate = plan.gates.some((gate) => {
          const across = gate.dir === "n" || gate.dir === "s" ? y : x;
          const along = gate.dir === "n" || gate.dir === "s" ? x : y;
          return across === gate.line && along >= gate.u - 3 && along <= gate.u + 6;
        });
        if (here !== "wall" && !nearGate) continue;
        const crossed =
          (ROAD.has(plan.at(x, y - 1) ?? "") && ROAD.has(plan.at(x, y + 1) ?? "")) ||
          (ROAD.has(plan.at(x - 1, y) ?? "") && ROAD.has(plan.at(x + 1, y) ?? ""));
        if (crossed)
          assert.ok(
            inPassage(x, y),
            `seed ${seed} ${region}: the road at ${x},${y} meets the wall outside a gate's passage`,
          );
      }
    }
  }
}
assert.ok(walled >= 20, `only ${walled} walled towns were checked`);

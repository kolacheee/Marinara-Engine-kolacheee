// ──────────────────────────────────────────────
// Game: the docked map's picture while the party is in a dungeon (fork, Codex playtest 15: underground the docked
// map still showed the town). The floor's own cells, its way out and stairs, and where the party stands.
// ──────────────────────────────────────────────
import { useEffect, useRef } from "react";
import { DUNGEON_EXIT_PROP, dungeonFromGameDungeonMap, type GameDungeonMap } from "@marinara-engine/shared";

const COLOURS = { rock: "#0b0a0e", wall: "#3a3640", floor: "#8a8478", liquid: "#2f6a9a" } as const;

export function DungeonMiniMap({ map, label }: { map: GameDungeonMap; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const cells = dungeonFromGameDungeonMap(map);
    const cell = Math.max(2, Math.floor(160 / Math.max(cells.width, cells.height)));
    canvas.width = cells.width * cell;
    canvas.height = cells.height * cell;
    for (let y = 0; y < cells.height; y++)
      for (let x = 0; x < cells.width; x++) {
        const i = y * cells.width + x;
        ctx.fillStyle = COLOURS[cells.ground[i] ?? "rock"] ?? COLOURS.rock;
        ctx.fillRect(x * cell, y * cell, cell, cell);
        const prop = cells.props[i] ?? -1;
        if (prop === DUNGEON_EXIT_PROP && !cells.drawnProps) {
          // the way out, or the stairs on to the next floor
          ctx.fillStyle = "#f2c14e";
          ctx.fillRect(x * cell, y * cell, cell, cell);
        } else if (prop >= 0) {
          ctx.fillStyle = "#5a5248";
          ctx.fillRect(x * cell + cell / 4, y * cell + cell / 4, cell / 2, cell / 2);
        }
      }
    for (const link of map.links ?? []) {
      ctx.fillStyle = "#f2c14e";
      ctx.fillRect(link.x * cell, link.y * cell, cell, cell);
    }
    ctx.fillStyle = "#ff5a4e";
    ctx.beginPath();
    ctx.arc((map.at.x + 0.5) * cell, (map.at.y + 0.5) * cell, Math.max(2.5, cell * 0.8), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1;
    ctx.stroke();
  }, [map]);
  return (
    <canvas
      ref={canvasRef}
      data-component="DungeonMiniMap"
      role="img"
      aria-label={label}
      className="mx-auto block max-h-40 w-full rounded [image-rendering:pixelated]"
      style={{ objectFit: "contain" }}
    />
  );
}

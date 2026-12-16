// ──────────────────────────────────────────────
// Game: the 3D Overworld (fork, phase 1 of the Engine hookup plan). The game's world built as a lit HD-2D
// diorama by lib/overworld3d from the shared worldOverworld3dData. It replaces the 2D Overworld; for now it
// only draws the world (no party moves, no entering places) and is shown behind a dev flag
// (localStorage "marinara.overworld3d" = "1").
// ──────────────────────────────────────────────
import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { worldDrawnSeason, worldOverworld3dData, type GameWorld } from "@marinara-engine/shared";
import type { Overworld3dApi } from "../../lib/overworld3d/scene";

/** The dev flag that shows this view in place of the 2D Overworld. */
export const OVERWORLD_3D_FLAG = "marinara.overworld3d";
export const overworld3dOn = () => {
  try {
    return globalThis.localStorage?.getItem(OVERWORLD_3D_FLAG) === "1";
  } catch {
    return false;
  }
};

const SEASONS = ["spring", "summer", "autumn", "winter"] as const;

interface Overworld3dViewProps {
  game: GameWorld;
  time: { day: number; hour: number; minute: number } | null;
}

export function Overworld3dView({ game, time }: Overworld3dViewProps) {
  const { t } = useTranslation();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const data = useMemo(() => worldOverworld3dData(game), [game]);
  const season = time ? SEASONS.indexOf(worldDrawnSeason(game, time.day)) : 1;
  const night = time ? time.hour < 6 || time.hour >= 20 : undefined;
  // ponytail: season and night are fixed when the scene is built, so a change rebuilds it; phase 2 sets them live.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let api: Overworld3dApi | null = null;
    setReady(false);
    setFailed(null);
    void (async () => {
      try {
        const { mountOverworld3d } = await import("../../lib/overworld3d/scene.js");
        if (cancelled) return;
        const mounted = await mountOverworld3d(host, {
          data,
          season: season < 0 ? 1 : season,
          night,
          onReady: () => !cancelled && setReady(true),
        });
        if (cancelled) mounted.dispose();
        else api = mounted;
      } catch (error) {
        console.error("[overworld3d]", error);
        if (!cancelled) setFailed(error instanceof Error ? error.message : String(error));
      }
    })();
    return () => {
      cancelled = true;
      api?.dispose();
    };
  }, [data, season, night]);

  return (
    <div
      role="region"
      aria-label={t("game.overworld.region")}
      className="absolute inset-0 overflow-hidden bg-[#0b0c10]"
      data-overworld3d={ready ? "ready" : failed ? "failed" : "building"}
    >
      <div ref={hostRef} className="absolute inset-0" />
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

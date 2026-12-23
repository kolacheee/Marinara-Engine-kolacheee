import { useEffect, useRef } from "react";
import type { SceneryOptions } from "../../lib/board3d/scenery";
import { useUIStore } from "../../stores/ui.store";
import { useMatchMedia } from "../../hooks/use-match-media";

/** What falls: how many per million px, how fast (px a second), how far the wind carries it, how it is drawn. */
interface Fall {
  many: number;
  speed: number;
  drift: number;
  /** A streak this long, or a dot when 0. */
  length: number;
  size: number;
  color: string;
}
const FALLS: Partial<Record<string, Fall>> = {
  rain: { many: 150, speed: 900, drift: 90, length: 20, size: 1.2, color: "rgba(200,216,240,0.38)" },
  heavy_rain: { many: 330, speed: 1100, drift: 140, length: 26, size: 1.3, color: "rgba(200,216,240,0.42)" },
  storm: { many: 330, speed: 1150, drift: 220, length: 28, size: 1.3, color: "rgba(200,216,240,0.42)" },
  hail: { many: 140, speed: 800, drift: 60, length: 0, size: 2.2, color: "rgba(240,246,255,0.8)" },
  snow: { many: 130, speed: 70, drift: 30, length: 0, size: 2.1, color: "rgba(255,255,255,0.8)" },
  blizzard: { many: 380, speed: 170, drift: 260, length: 0, size: 2, color: "rgba(255,255,255,0.75)" },
  sandstorm: { many: 260, speed: 40, drift: 620, length: 14, size: 1.3, color: "rgba(224,192,144,0.45)" },
};
const WIND: Record<string, number> = { calm: 0.15, breezy: 0.6, windy: 1, gale: 1.7 };

/** Rain, snow, hail or sand coming down behind the fighters of a fight without a board. */
export function FightWeather({ weather }: { weather: NonNullable<SceneryOptions["weather"]> }) {
  const on = useUIStore((state) => state.weatherEffects);
  const still = useMatchMedia("(prefers-reduced-motion: reduce)");
  const canvas = useRef<HTMLCanvasElement>(null);
  const fall = weather.exposure === "sheltered" ? undefined : FALLS[weather.type];
  const wind = WIND[weather.wind ?? "calm"] ?? WIND.calm!;
  const shown = on && !still && !!fall;

  useEffect(() => {
    const el = canvas.current;
    const pen = el?.getContext("2d");
    if (!shown || !fall || !el || !pen) return;
    let width = 0;
    let height = 0;
    let bits: { x: number; y: number; near: number; sway: number }[] = [];
    const measure = () => {
      width = el.clientWidth;
      height = el.clientHeight;
      el.width = width;
      el.height = height;
      const count = Math.min(700, Math.round((width * height * fall.many) / 1e6));
      bits = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        near: 0.55 + Math.random() * 0.45,
        sway: Math.random() * 6.3,
      }));
    };
    const sized = new ResizeObserver(measure);
    sized.observe(el);
    let frame = 0;
    let last = performance.now();
    const drift = fall.drift * wind;
    const pace = Math.hypot(fall.speed, drift);
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      // thirty pictures a second are plenty for rain
      if (now - last < 30) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      pen.clearRect(0, 0, width, height);
      pen.beginPath();
      for (const bit of bits) {
        bit.x += (drift + (fall.length ? 0 : Math.sin(now / 900 + bit.sway) * 14)) * bit.near * dt;
        bit.y += fall.speed * bit.near * dt;
        if (bit.y > height + 30) bit.y -= height + 60;
        if (bit.x > width + 30) bit.x -= width + 60;
        if (fall.length) {
          const reach = (fall.length * bit.near) / pace;
          pen.moveTo(bit.x, bit.y);
          pen.lineTo(bit.x - drift * reach, bit.y - fall.speed * reach);
        } else {
          pen.moveTo(bit.x, bit.y);
          pen.arc(bit.x, bit.y, fall.size * bit.near, 0, 6.3);
        }
      }
      if (fall.length) {
        pen.strokeStyle = fall.color;
        pen.lineWidth = fall.size;
        pen.stroke();
      } else {
        pen.fillStyle = fall.color;
        pen.fill();
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
    };
  }, [shown, fall, wind]);

  return shown ? (
    <canvas ref={canvas} data-fight-weather={weather.type} className="absolute inset-0 h-full w-full" />
  ) : null;
}

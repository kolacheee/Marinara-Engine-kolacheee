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
  // in space: rock driving past, motes of charge, hard light
  debris_shower: { many: 60, speed: 260, drift: 900, length: 12, size: 2.2, color: "rgba(206,188,164,0.7)" },
  ion_storm: { many: 60, speed: 26, drift: 60, length: 0, size: 1.6, color: "rgba(190,140,255,0.85)" },
  sandstorm: { many: 260, speed: 40, drift: 620, length: 14, size: 1.3, color: "rgba(224,192,144,0.45)" },
};
const WIND: Record<string, number> = { calm: 0.15, breezy: 0.6, windy: 1, gale: 1.7 };

/** Rain, snow, hail or sand coming down behind the fighters of a fight without a board. */
export function FightWeather({ weather }: { weather: NonNullable<SceneryOptions["weather"]> }) {
  const on = useUIStore((state) => state.weatherEffects);
  const still = useMatchMedia("(prefers-reduced-motion: reduce)");
  const canvas = useRef<HTMLCanvasElement>(null);
  const fall = weather.exposure === "sheltered" ? undefined : FALLS[weather.type];
  const wind = weather.type === "debris_shower" ? 1 : (WIND[weather.wind ?? "calm"] ?? WIND.calm!);
  const shown = on && !still && !!fall;

  useEffect(() => {
    const el = canvas.current;
    const pen = el?.getContext("2d");
    if (!shown || !fall || !el || !pen) return;
    let width = 0;
    let height = 0;
    let bits: { x: number; y: number; near: number; sway: number }[] = [];
    // rain hitting the ground: short-lived splashes low in the picture, where the ground is
    const splashing = !!fall.length && !["sandstorm", "debris_shower"].includes(weather.type);
    let splashes: { x: number; y: number; age: number }[] = [];
    // a storm, or an ion storm in violet: the whole layer flashes now and then, and a bolt is drawn in the sky with the flash
    const ions = weather.type === "ion_storm";
    const storming = weather.type === "storm" || ions;
    let flash = 0;
    let nextFlash = 2 + Math.random() * 5;
    let bolt: [number, number][] = [];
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
      if (storming) {
        nextFlash -= dt;
        if (nextFlash <= 0) {
          flash = 0.3;
          nextFlash = 3 + Math.random() * 8;
          let x = width * (0.15 + Math.random() * 0.7);
          let y = 0;
          bolt = [[x, y]];
          while (y < height * 0.55) {
            y += 10 + Math.random() * 26;
            x += (Math.random() - 0.5) * 40;
            bolt.push([x, y]);
          }
        }
        if (flash > 0) {
          flash = Math.max(0, flash - dt);
          pen.fillStyle = `rgba(${ions ? "178,120,255" : "214,224,255"},${(flash * (ions ? 0.6 : 0.9)).toFixed(3)})`;
          pen.fillRect(0, 0, width, height);
          if (flash > 0.12 && bolt.length) {
            pen.beginPath();
            bolt.forEach(([bx, by], i) => (i ? pen.lineTo(bx, by) : pen.moveTo(bx, by)));
            pen.strokeStyle = ions ? "rgba(168,90,255,0.55)" : "rgba(140,165,255,0.5)";
            pen.lineWidth = 6;
            pen.stroke();
            pen.strokeStyle = "rgba(246,249,255,0.95)";
            pen.lineWidth = 2;
            pen.stroke();
          }
        }
      }
      // far drops are thinner and fainter than near ones, so the rain has depth
      for (const far of [true, false]) {
        pen.beginPath();
        for (const bit of bits) {
          if (bit.near < 0.75 !== far) continue;
          bit.x += (drift + (fall.length ? 0 : Math.sin(now / 900 + bit.sway) * 14)) * bit.near * dt;
          bit.y += fall.speed * bit.near * dt;
          if (bit.y > height + 30) {
            bit.y -= height + 60;
            if (splashing && !far && splashes.length < 90)
              splashes.push({ x: bit.x, y: height * (0.66 + Math.random() * 0.3), age: 0 });
          }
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
        pen.globalAlpha = far ? 0.55 : 1;
        if (fall.length) {
          pen.strokeStyle = fall.color;
          pen.lineWidth = fall.size * (far ? 0.7 : 1.25);
          pen.stroke();
        } else {
          pen.fillStyle = fall.color;
          pen.fill();
        }
        pen.globalAlpha = 1;
      }
      if (splashing) {
        pen.beginPath();
        splashes = splashes.filter((splash) => (splash.age += dt) < 0.18);
        for (const splash of splashes) {
          const spread = 2 + splash.age * 30;
          pen.moveTo(splash.x - spread, splash.y - splash.age * 10);
          pen.lineTo(splash.x - spread * 0.4, splash.y);
          pen.moveTo(splash.x + spread, splash.y - splash.age * 10);
          pen.lineTo(splash.x + spread * 0.4, splash.y);
        }
        pen.strokeStyle = fall.color;
        pen.lineWidth = 1.2;
        pen.stroke();
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
    };
  }, [shown, fall, wind, weather.type]);

  return shown ? (
    <canvas ref={canvas} data-fight-weather={weather.type} className="absolute inset-0 h-full w-full" />
  ) : null;
}

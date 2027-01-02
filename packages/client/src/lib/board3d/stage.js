// @ts-nocheck
// The fighters of a fight without a board as 3D figures: they stand on the fight's own stage, each on its card's spot,
// and act out what happens (lib/board3d/fighters.js). There is no ground of its own: the picture behind the fight stays,
// and the cards keep their names, bars and clicks.
import * as THREE from "three";
import { LIFT } from "../hd2d/folk3d/lift.js";
import { mountFighters } from "./fighters.js";

/** how far above the ground the camera looks from, as the scenery behind is seen (scenery.js SCENERY_TILT) */
const HIGH = 0.56,
  SIN = Math.sin(HIGH),
  COS = Math.cos(HIGH);
/** a grown person's height on the stage, in heights of the card's picture */
const TALL = 1.24;
/** how much more room the big ones take than a card's spot */
const SPAN = { large: 1.18, huge: 1.36, gargantuan: 1.5 };

/** host: an element over the stage that lets clicks through. low: a weak device. calm: only move while something happens. */
export function mountStage3d(host, { low = false, calm = false } = {}) {
  const R = new THREE.WebGLRenderer({ alpha: true, antialias: !low, powerPreference: "low-power" });
  R.setPixelRatio(Math.min(low ? 1 : 2, globalThis.devicePixelRatio || 1));
  R.setClearColor(0, 0);
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.05;
  const el = R.domElement;
  Object.assign(el.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" });
  el.setAttribute("aria-hidden", "true");
  host.append(el);
  const S = new THREE.Scene(),
    cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200),
    sun = new THREE.DirectionalLight("#fff0d8", 2.6),
    sky = new THREE.HemisphereLight("#dfe8ff", "#6a5e58", 1.7);
  sun.position.set(-4, -7, 9);
  sky.position.set(0, 0, 1);
  S.add(sun, sky);
  // looking from the south (y runs away from the viewer, z is up)
  cam.up.set(0, 0, 1);
  cam.position.set(0, -COS * 60, SIN * 60);
  cam.lookAt(0, 0, 0);
  const F = mountFighters(S, { low, lift: 0, charge: true, toCamera: true });
  F.lay(1, 1, 0);
  let gone = false,
    size = [0, 0],
    unit = 100,
    raf = 0,
    last = 0,
    stirred = 0,
    lost = false,
    bare = false;
  const onLost = (e) => {
      e.preventDefault();
      lost = true;
    },
    onBack = () => {
      lost = false;
      stir();
    };
  el.addEventListener("webglcontextlost", onLost);
  el.addEventListener("webglcontextrestored", onBack);
  /** keeps the picture going for a while */
  const stir = (seconds = 1) => {
    stirred = Math.max(stirred, performance.now() + seconds * 1000);
  };
  const draw = (dt) => {
    F.step(dt);
    R.render(S, cam);
  };
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const lively = F.playing || F.walking || now < stirred;
    if (lost || !size[0] || document.hidden) {
      last = now;
      return;
    }
    if (calm && !lively) return;
    if (now - last < (lively ? 15 : 40)) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    draw(dt);
  };
  raf = requestAnimationFrame(frame);
  return {
    /** The stage's own size, and the height of a card's picture, in css px. */
    layout(w, h, art) {
      const k = (art * TALL) / 1.33;
      if (w === size[0] && h === size[1] && Math.abs(k - unit) < 0.01) return;
      size = [w, h];
      unit = k;
      R.setSize(w, h, false);
      bare = true;
      cam.left = -w / 2 / k;
      cam.right = w / 2 / k;
      cam.top = h / 2 / k;
      cam.bottom = -h / 2 / k;
      cam.updateProjectionMatrix();
      stir(0.4);
    },
    /** Who stands where: as the board's fighters, but x and y are the feet on the stage in css px. */
    place(fighters) {
      /** how far it is to whoever stands next to them, so nobody's wings cover their neighbours */
      const beside = (f) =>
        fighters.reduce(
          (far, q) => (q.id !== f.id && Math.abs(q.y - f.y) < unit * 0.45 ? Math.min(far, Math.abs(q.x - f.x)) : far),
          unit * 2.6,
        );
      F.set(
        fighters.map((f) => {
          const span = SPAN[f.who.size] ?? 1,
            X = (f.x - size[0] / 2) / unit,
            Y = (size[1] / 2 - f.y) / unit / SIN;
          return {
            ...f,
            z: 0,
            span,
            x: X - (span - 1) / 2,
            y: 0.5 - Y - span * 0.6,
            snap: true,
            fit: { tall: Math.max(0.5, (f.y - 6) / unit / 0.955), wide: (beside(f) / unit) * 1.25 },
          };
        }),
      );
      stir(1.2);
      // a new size wipes the picture: put it back at once, or everybody blinks
      if (bare && !lost) {
        bare = false;
        draw(0);
      }
    },
    /** The light they stand in: the hour's, out of doors. Never so dim that a face is lost. */
    light(hour) {
      const [a, i, c, k] = {
        night: ["#b8c6ff", 1.9, "#a4b0e0", 1.55],
        dusk: ["#ffcfa4", 2.5, "#c8c0e8", 1.6],
        dawn: ["#ffdcc0", 2.5, "#d0d0f0", 1.6],
      }[hour] ?? ["#fff0d8", 2.6, "#dfe8ff", 1.7];
      LIFT.value = hour === "night" ? 0.3 : 0;
      sun.color.set(a);
      sun.intensity = i;
      sky.color.set(c);
      sky.intensity = k;
      stir(0.4);
    },
    /** Out on a ship's hull everybody wears a clear helmet. */
    airless(on) {
      F.airless(on);
      stir(0.4);
    },
    figure: (id) => F.has(id),
    get busy() {
      return F.busy;
    },
    act: (beat) => {
      stir(3);
      return F.act(beat);
    },
    perform: (beats) => {
      stir(3);
      F.perform(beats);
    },
    /** Moves on by some seconds and draws, for tests and pictures. */
    film(seconds) {
      cancelAnimationFrame(raf);
      draw(seconds);
      return el;
    },
    dispose() {
      if (gone) return;
      gone = true;
      LIFT.value = 0;
      cancelAnimationFrame(raf);
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", onBack);
      F.dispose();
      R.dispose();
      R.forceContextLoss();
      el.remove();
    },
  };
}

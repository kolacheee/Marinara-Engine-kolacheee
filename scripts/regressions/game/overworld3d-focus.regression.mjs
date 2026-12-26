import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

// Exercise the view's scene replacement without WebGL: hooks retain their slots across renders, and
// a scene becomes ready only when the case asks it to. Removing a focused canvas returns focus to body.
const doc = { activeElement: null, body: {}, documentElement: { dataset: {} } };
class Element {
  style = {};
  children = [];
  focus() {
    doc.activeElement = this;
  }
  prepend(child) {
    this.children.unshift(child);
  }
  remove() {
    if (doc.activeElement === this) doc.activeElement = doc.body;
  }
}
const slots = [];
let cursor = 0;
let effects = [];
const slot = (init) => {
  const i = cursor++;
  return (slots[i] ??= init());
};
const changed = (before, after) => !before || after.some((value, i) => !Object.is(before[i], value));
const hooks = {
  useRef: (current) => slot(() => ({ current })),
  useState: (value) => {
    const state = slot(() => ({ value }));
    return [state.value, (next) => (state.value = next)];
  },
  useMemo: (fn, deps) => {
    const state = slot(() => ({}));
    if (changed(state.deps, deps)) Object.assign(state, { value: fn(), deps });
    return state.value;
  },
  useEffect: (fn, deps) => {
    const state = slot(() => ({}));
    if (changed(state.deps, deps)) {
      effects.push(() => {
        state.cleanup?.();
        state.cleanup = fn();
      });
      state.deps = deps;
    }
  },
};
hooks.useCallback = (fn, deps) => hooks.useMemo(() => fn, deps);
const scenes = [];
const mount = async (el, opts) => {
  const canvas = new Element();
  el.prepend(canvas);
  const api = { canvas, setNodes() {}, setQuests() {}, setNotes() {}, setPartySheet() {}, setPinInset() {}, dispose: () => canvas.remove() };
  scenes.push({ api, ready: opts.onReady });
  return api;
};
const fixtureKey = "__overworld3dFocusRegression";
const priorDocument = globalThis.document;
globalThis.document = Object.assign(doc, { createElement: () => new Element(), querySelector: () => null });
globalThis[fixtureKey] = { hooks, mount };
const dir = await mkdtemp(join(tmpdir(), "overworld3d-focus-"));
try {
  // Bundle the actual component; replace only its rendering/React boundaries, not its lifecycle code.
  const stubs = {
    react: `export const { useRef, useState, useMemo, useCallback, useEffect } = globalThis.${fixtureKey}.hooks;`,
    "react/jsx-runtime": "export const jsx = (type, props) => ({ type, props }); export const jsxs = jsx;",
    "react-i18next": "export const useTranslation = () => ({ t: key => key });",
    "lucide-react": "export const Loader2 = () => null;",
    "@marinara-engine/shared":
      "export const worldDrawnSeason = () => 'spring'; export const worldOverworld3dData = game => game; export const worldSeasonNumbers = () => null;",
    // The party's card sprites (PartySpriteArt) come from a React context this fixture has no provider for.
    "./PartySpriteArt":
      "export const usePartySpriteSheets = () => undefined; export const usePartyWalkers = () => undefined;",
    // The game's key rules read stores the fixture has no use for.
    "../../hooks/use-game-keys": "export const gameKeysFree = () => true;",
    scene: `export const mountOverworld3d = globalThis.${fixtureKey}.mount; export const loadTownPlans = async () => ({});`,
  };
  const outfile = join(dir, "view.mjs");
  await build({
    entryPoints: [
      fileURLToPath(new URL("../../../packages/client/src/components/game/Overworld3dView.tsx", import.meta.url)),
    ],
    outfile,
    bundle: true,
    format: "esm",
    platform: "node",
    jsx: "automatic",
    define: { "import.meta.env.DEV": "false" },
    plugins: [
      {
        name: "view-boundaries",
        setup(builder) {
          builder.onResolve({ filter: /./ }, ({ path }) => {
            const key = path.endsWith("/overworld3d/scene.js") ? "scene" : path;
            return key in stubs ? { path: key, namespace: "fixture" } : undefined;
          });
          builder.onLoad({ filter: /./, namespace: "fixture" }, ({ path }) => ({ contents: stubs[path] }));
        },
      },
    ],
  });
  const { Overworld3dView } = await import(pathToFileURL(outfile).href);
  const host = new Element();
  const game = { places: [], kit: "cyberpunk" };
  const render = async (hour) => {
    cursor = 0;
    effects = [];
    const tree = Overworld3dView({ game, time: { day: 100, hour, minute: 0 } });
    tree.props.children[0].props.ref.current = host;
    for (const effect of effects) effect();
    await new Promise((resolve) => setImmediate(resolve));
  };
  await render(11);
  scenes[0].ready();
  assert.equal(doc.activeElement, null, "the first scene does not take focus by itself");
  scenes[0].api.canvas.focus();
  await render(20); // Merrow's trip crosses nightfall; the old scene stays usable while this builds.
  assert.equal(doc.activeElement, scenes[0].api.canvas);
  scenes[1].ready();
  assert.equal(doc.activeElement, scenes[1].api.canvas, "nightfall keeps WASD focus on the replacement map");

  await render(11);
  const chat = new Element();
  chat.focus(); // the player starts typing while the next scene builds
  scenes[2].ready();
  assert.equal(doc.activeElement, chat, "a scene replacement leaves chat focus alone");
  console.log("ok - overworld rebuild keeps map focus and leaves chat focus alone");
} finally {
  for (const state of slots) state.cleanup?.();
  globalThis.document = priorDocument;
  delete globalThis[fixtureKey];
  await rm(dir, { recursive: true, force: true });
}

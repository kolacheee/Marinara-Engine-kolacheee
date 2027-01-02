import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { PartySprite } from "@marinara-engine/shared";
import { cn } from "../../lib/utils";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { Select } from "../ui/Select";
import { Slider } from "../ui/Slider";
import { loadSpriteWorkshop, type SpriteWorkshop } from "../../lib/party-sprite-image";
import type { Recipe } from "../../lib/hd2d/folk3d/recipe.js";
import type { LivePerson, Studio, StudioView } from "../../lib/hd2d/folk3d/studio.js";

type Parts = SpriteWorkshop["parts"];
const KEY = "ui.characters.partySprite";
/** The creator's shelves: what lies on each, in order. */
const SHELVES = {
  person: ["people", "build", "shape", "ears", "horns", "crown", "nose", "head", "bones", "tail", "wings", "lower"],
  face: ["style", "eye", "pupil", "brow", "facenose", "mouth", "form", "mark", "mark2", "blush"],
  hair: ["hair", "beard"],
  clothes: ["outfit", "top", "bottom", "hat", "extra"],
  carried: ["arms", "hands", "instrument"],
  pose: ["pose"],
  colours: ["body", "cloth"],
} as const;
type Tab = keyof typeof SHELVES;
const TABS = Object.keys(SHELVES) as Tab[];
/** The measures that go with a shelf of pictures. */
const SLIDERS: Record<string, readonly string[]> = {
  build: ["tall", "wide", "headK"],
  eye: ["size", "eyeX", "eyeY", "tilt"],
  pupil: ["irisK"],
  brow: ["browA", "browK"],
  facenose: ["noseK"],
  mouth: ["mouthK"],
  form: ["jaw", "chin", "cheek", "hollow"],
  blush: ["flush"],
};
const PALETTE = {
  body: ["skin", "hair", "tip", "iris", "iris2", "fur", "inner", "horn", "glow"],
  cloth: ["top", "trim", "bottom", "shoe", "accent", "linen", "leather", "sash", "wood", "metal", "dark"],
} as const;
/** Colours a person with nothing of another people about them has no use for. */
const OF_OTHER_PEOPLES = new Set(["fur", "inner", "horn", "glow"]);
const VIEW: Record<string, StudioView> = {
  bottom: "legs",
  lower: "whole",
  tail: "back",
  wings: "back",
  top: "bust",
  extra: "bust",
  outfit: "whole",
  pose: "pose",
  instrument: "instrument",
  people: "whole",
  shape: "whole",
  arms: "hands",
  hands: "hands",
  hair: "head",
  beard: "head",
  hat: "head",
  ears: "head",
  horns: "head",
  crown: "head",
  nose: "head",
  head: "head",
  bones: "head",
  eye: "feature",
  pupil: "feature",
  brow: "feature",
  facenose: "feature",
  mouth: "feature",
};
/** Shelves where nothing at all is a choice too. */
const OPTIONAL = new Set([
  ...["ears", "horns", "crown", "nose", "head", "bones", "tail", "wings", "lower"],
  ...["hair", "beard", "hat"],
]);
const FACE_FIELD: Record<string, string> = { facenose: "nose" };
const FACE_LIST: Record<string, "eye" | "pupil" | "brow" | "nose" | "mouth" | "mark" | "form"> = {
  eye: "eye",
  pupil: "pupil",
  brow: "brow",
  facenose: "nose",
  mouth: "mouth",
  form: "form",
  mark: "mark",
  mark2: "mark",
};
const BODY_MEASURES = new Set(["tall", "wide", "headK"]);
/** Shelves whose pictures carry a name of their own underneath. */
const NAMED = new Set(["people", "shape", "outfit", "pose", "instrument"]);
const OUTFITS_PER_SET = 3;

interface Choice {
  id: string;
  recipe: Recipe;
  chosen: boolean;
  label: string;
}
/** The look of the section's own buttons (Default, Upload, Create). */
const chip = (on: boolean) =>
  cn(
    "min-h-10 rounded-lg border border-[var(--border)] px-3 text-sm",
    on && "bg-[var(--primary)] text-[var(--primary-foreground)]",
  );
const newSeed = () => 1 + Math.floor(Math.random() * 100_000);

/** Draws the pictures one by one between frames, so choosing stays smooth however many there are. */
function usePictureQueue(studio: Studio | null) {
  const waiting = useRef(new Map<HTMLCanvasElement, () => void>());
  const timer = useRef(0);
  const drain = useCallback(() => {
    timer.current = 0;
    // in reading order, whichever came into view first
    const [next] = [...waiting.current].sort(([a], [b]) =>
      a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
    );
    if (!next) return;
    waiting.current.delete(next[0]);
    next[1]();
    if (waiting.current.size) timer.current = window.setTimeout(drain, 12);
  }, []);
  useEffect(() => {
    const list = waiting.current;
    return () => {
      window.clearTimeout(timer.current);
      timer.current = 0;
      list.clear();
    };
  }, [studio]);
  return useCallback(
    (canvas: HTMLCanvasElement, draw: (() => void) | null) => {
      if (draw) waiting.current.set(canvas, draw);
      else waiting.current.delete(canvas);
      if (waiting.current.size && !timer.current) timer.current = window.setTimeout(drain, 12);
    },
    [drain],
  );
}

function Picture({
  studio,
  recipe,
  view,
  queue,
}: {
  studio: Studio;
  recipe: Recipe;
  view: StudioView;
  queue: ReturnType<typeof usePictureQueue>;
}) {
  const holder = useRef<HTMLCanvasElement>(null);
  const latest = useRef(recipe);
  latest.current = recipe;
  const made = JSON.stringify(recipe);
  useEffect(() => {
    const canvas = holder.current;
    if (!canvas) return;
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watch.disconnect();
      queue(canvas, () => {
        const to = canvas.getContext("2d");
        if (to) studio.thumb(latest.current, view, to, canvas.width, canvas.height);
      });
    });
    watch.observe(canvas);
    return () => {
      watch.disconnect();
      queue(canvas, null);
    };
  }, [studio, view, made, queue]);
  return (
    <canvas ref={holder} width={132} height={156} aria-hidden="true" className="mx-auto h-[4.875rem] w-[4.125rem]" />
  );
}

/** The person as they are now: drag to turn, walking on request. */
function LivePreview({
  studio,
  recipe,
  close,
  plays,
}: {
  studio: Studio;
  recipe: Recipe;
  close: boolean;
  plays: boolean;
}) {
  const { t } = useTranslation();
  const holder = useRef<HTMLCanvasElement>(null);
  const person = useRef<LivePerson | null>(null);
  const turn = useRef(0.35);
  const drag = useRef<number | null>(null);
  const [walking, setWalking] = useState(false);
  const wants = useRef({ close, walking });
  wants.current = { close, walking };
  const dirty = useRef(true);
  useEffect(() => {
    // sliders send many changes in a row: only the last of a burst is built
    const timer = window.setTimeout(
      () => {
        const next = studio.live(recipe, { plays });
        person.current?.drop();
        person.current = next;
        dirty.current = true;
      },
      person.current ? 90 : 0,
    );
    return () => window.clearTimeout(timer);
  }, [studio, recipe, plays]);
  useEffect(
    () => () => {
      person.current?.drop();
      person.current = null;
    },
    [studio],
  );
  useEffect(() => {
    const canvas = holder.current;
    const to = canvas?.getContext("2d");
    if (!canvas || !to) return;
    const calm = prefersReducedMotion();
    let frame = 0;
    let last = performance.now();
    let zoom = 0;
    let speed = 0;
    const tick = (now: number) => {
      frame = window.requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      if (dt < 1 / 40) return;
      last = now;
      const { close: near, walking: walks } = wants.current;
      const wasZoom = zoom;
      zoom = calm ? Number(near) : zoom + (Number(near) - zoom) * Math.min(1, dt * 7);
      speed += ((walks ? 1.5 : 0) - speed) * Math.min(1, dt * 6);
      const still = calm && !walks && Math.abs(zoom - wasZoom) < 0.001;
      if (!person.current || (still && !dirty.current)) return;
      dirty.current = false;
      person.current.draw(to, canvas.width, canvas.height, { dt: still ? 0 : dt, turn: turn.current, speed, zoom });
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [studio]);
  const turnBy = (angle: number) => {
    turn.current += angle;
    dirty.current = true;
  };
  return (
    <div className="space-y-2">
      <canvas
        ref={holder}
        width={420}
        height={620}
        role="img"
        aria-label={t(`${KEY}.preview`)}
        data-testid="party-sprite-live"
        className="mx-auto h-[13rem] w-[8.8rem] md:h-[19.375rem] md:w-[13.125rem] cursor-grab touch-pan-y select-none rounded-lg bg-[var(--secondary)] active:cursor-grabbing"
        onPointerDown={(event) => {
          drag.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          turnBy((event.clientX - drag.current) * 0.012);
          drag.current = event.clientX;
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      />
      <div className="flex justify-center gap-2">
        <button
          type="button"
          className={cn(chip(false), "min-w-10")}
          aria-label={t(`${KEY}.turnLeft`)}
          onClick={() => turnBy(-Math.PI / 4)}
        >
          ↺
        </button>
        <button
          type="button"
          className={cn(chip(false), "min-w-10")}
          aria-pressed={walking}
          onClick={() => setWalking((on) => !on)}
        >
          {t(walking ? `${KEY}.stand` : `${KEY}.walk`)}
        </button>
        <button
          type="button"
          className={cn(chip(false), "min-w-10")}
          aria-label={t(`${KEY}.turnRight`)}
          onClick={() => turnBy(Math.PI / 4)}
        >
          ↻
        </button>
      </div>
    </div>
  );
}

/** Everything that can be picked from one shelf, each as this person would look with it. */
function choicesOf(parts: Parts, shelf: string, person: Recipe, outfits: number): Omit<Choice, "label">[] {
  const { wear, worn } = parts;
  const faceList = FACE_LIST[shelf];
  if (faceList) {
    const field = FACE_FIELD[shelf] ?? shelf;
    return parts.FACE_PARTS[faceList].map((id) => ({
      id,
      recipe: { ...person, face: { ...person.face, [field]: id } },
      chosen: (person.face[field] ?? "none") === id,
    }));
  }
  if (shelf === "style") return parts.STYLES.map((id) => ({ id, recipe: parts.refaced(person, 7, id), chosen: false }));
  if (shelf === "shape")
    return parts.shapesFor(person).map((id) => ({
      id,
      recipe: { ...person, shape: id },
      chosen: (person.shape ?? parts.shapesFor(person)[0]) === id,
    }));
  if (shelf === "pose")
    return parts.posesFor(person).map((id) => ({ id, recipe: { ...person, pose: id }, chosen: person.pose === id }));
  if (shelf === "instrument")
    return [undefined, ...parts.INSTRUMENT_LIST].map((plays) => ({
      id: plays ?? "none",
      recipe: { ...person, plays },
      chosen: person.plays === plays,
    }));
  if (shelf === "people")
    return ["human", ...parts.RACES.filter((race) => race !== "human")].map((race, i) => ({
      id: race,
      recipe: parts.rollRecipe(outfits + i, {
        race: race === "human" ? undefined : race,
        fem: person.fem,
        kid: person.kid,
      }),
      chosen: (person.race ?? "human") === race,
    }));
  if (shelf === "outfit")
    return parts.SETTINGS.flatMap((set, s) =>
      Array.from({ length: OUTFITS_PER_SET }, (_, i) => ({
        id: `${set}-${i}`,
        recipe: parts.redressed(person, outfits + s * 31 + i * 7, set),
        chosen: false,
      })),
    );
  if (shelf === "arms" || shelf === "hands" || shelf === "extra") {
    const list = shelf === "extra" ? parts.CLOTHES.extra : parts.GEAR[shelf];
    return list.map((id) => {
      const has = person.parts.includes(`extra:${id}`);
      return { id, recipe: has ? person : parts.toggle(person, `extra:${id}`), chosen: has };
    });
  }
  const names = (parts.CLOTHES as Record<string, string[]>)[shelf] ?? parts.FEATURES[shelf] ?? [];
  const now = worn(person, shelf);
  const list = names
    // a bare chest is offered to grown men only, as the figure itself allows
    .filter((id) => id !== "barechest" || !(person.fem || person.kid))
    .map((id) => ({ id, recipe: wear(person, shelf, id), chosen: now === id }));
  return OPTIONAL.has(shelf)
    ? [{ id: "none", recipe: wear(person, shelf, null), chosen: now === null }, ...list]
    : list;
}

/** Puts a 3D person together part by part, for a card's party sprite. */
export function PartySpriteCreator({
  start,
  onUse,
  onError,
}: {
  start: Recipe | null;
  onUse: (sprite: PartySprite) => void;
  onError: () => void;
}) {
  const { t } = useTranslation();
  const [workshop, setWorkshop] = useState<{ parts: Parts; studio: Studio } | null>(null);
  const [person, setPerson] = useState<Recipe | null>(start);
  const [tab, setTab] = useState<Tab>("person");
  const [shelves, setShelves] = useState<Record<Tab, string>>({
    person: "people",
    face: "style",
    hair: "hair",
    clothes: "outfit",
    carried: "arms",
    pose: "pose",
    colours: "body",
  });
  const [setting, setSetting] = useState("medieval");
  const [outfits, setOutfits] = useState(newSeed);
  const [busy, setBusy] = useState(false);
  const failed = useRef(onError);
  failed.current = onError;
  useEffect(() => {
    let active = true;
    let made: Studio | null = null;
    void loadSpriteWorkshop()
      .then(({ parts, studio }) => {
        if (!active) return;
        made = studio();
        setWorkshop({ parts, studio: made });
        setPerson((now) => now ?? parts.rollRecipe(newSeed(), { set: "medieval" }));
      })
      .catch(() => {
        if (active) failed.current();
      });
    return () => {
      active = false;
      made?.dispose();
    };
  }, []);
  const queue = usePictureQueue(workshop?.studio ?? null);
  const shelf = shelves[tab];
  const choices = useMemo(
    () => (workshop && person ? choicesOf(workshop.parts, shelf, person, outfits) : []),
    [workshop, person, shelf, outfits],
  );
  if (!workshop || !person)
    return (
      <p role="status" className="text-xs">
        {t(`${KEY}.opening`)}
      </p>
    );
  const { parts, studio } = workshop;
  const nameOf = (id: string, index: number) =>
    id === "none"
      ? t(`${KEY}.none`)
      : shelf === "people"
        ? t(`${KEY}.race.${id}`)
        : shelf === "style" || shelf === "pose" || shelf === "shape" || shelf === "instrument"
          ? t(`${KEY}.${shelf}.${id}`)
          : shelf === "outfit"
            ? t(`${KEY}.outfitNumber`, {
                set: t(`${KEY}.set.${id.split("-")[0]}`),
                number: Number(id.split("-")[1]) + 1,
              })
            : t(`${KEY}.choiceNumber`, { shelf: t(`${KEY}.shelf.${shelf}`), number: index });
  const numbers = choices[0]?.id === "none" ? 0 : 1;
  const pick = (choice: Omit<Choice, "label">) => {
    if (shelf === "people")
      setPerson({ ...choice.recipe, fem: person.fem, kid: person.kid, pose: person.pose, plays: person.plays });
    else if (choice.chosen && ["arms", "hands", "extra"].includes(shelf))
      setPerson(parts.toggle(person, `extra:${choice.id}`));
    else setPerson(choice.recipe);
  };
  const surprise = () =>
    setPerson(
      parts.rollRecipe(newSeed(), { set: setting, race: person.race ?? undefined, fem: person.fem, kid: person.kid }),
    );
  const measure = (id: string) => {
    const [least, most, usual] = parts.MEASURES[id]!;
    const body = BODY_MEASURES.has(id);
    const value = Number((body ? person[id as "tall" | "wide" | "headK"] : person.face[id]) ?? usual);
    return (
      <label key={id} className="block space-y-1 text-xs">
        <span>{t(`${KEY}.measure.${id}`)}</span>
        <Slider
          className="h-10 w-full"
          min={least}
          max={most}
          step={(most - least) / 100}
          value={value}
          onChange={(next) =>
            setPerson(body ? { ...person, [id]: next } : { ...person, face: { ...person.face, [id]: next } })
          }
        />
      </label>
    );
  };
  const colour = (id: string) => {
    const eye = id === "iris" || id === "iris2";
    const value = eye ? (person.face[id] ?? person.face.iris ?? "#6a4830") : person.col[id];
    return (
      <label key={id} className="space-y-1 text-xs">
        <span className="block">{t(`${KEY}.colour.${id}`)}</span>
        <input
          type="color"
          className="block h-10 w-full cursor-pointer rounded border border-[var(--border)] bg-transparent"
          value={String(value)}
          onChange={(event) => {
            const next = event.target.value;
            // the second eye follows the first until it is given a colour of its own
            setPerson(
              eye
                ? { ...person, face: { ...person.face, [id]: next } }
                : { ...person, col: { ...person.col, [id]: next } },
            );
          }}
        />
      </label>
    );
  };
  let content: ReactNode;
  if (tab === "colours")
    content = (
      <div className="grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-3">
        {PALETTE[shelf as keyof typeof PALETTE]
          .filter((id) => !OF_OTHER_PEOPLES.has(id) || person.parts.some((part) => part.startsWith("kin:")))
          .map(colour)}
      </div>
    );
  else if (shelf === "blush")
    content = (
      <div className="flex flex-wrap gap-2">
        {parts.BLUSHES.map((tone) => (
          <button
            key={tone}

            aria-pressed={person.face.blush === tone}
            type="button"
            className={cn(chip(person.face.blush === tone), "gap-2")}
            onClick={() => setPerson({ ...person, face: { ...person.face, blush: tone } })}
          >
            <span
              aria-hidden="true"
              className="h-5 w-5 rounded-full border border-[var(--border)]"
              style={{ background: parts.blushSwatch(person.col.skin!, tone) }}
            />
            {t(`${KEY}.blush.${tone}`)}
          </button>
        ))}
      </div>
    );
  else if (shelf === "build")
    content = (
      <div className="space-y-3">
        {(
          [
            ["fem", [true, false], ["feminine", "masculine"]],
            ["kid", [false, true], ["adult", "child"]],
          ] as const
        ).map(([field, values, names]) => (
          <div key={field} role="group" aria-label={t(`${KEY}.build.${field}`)} className="flex gap-2">
            {values.map((on, i) => (
              <button
                key={names[i]}

                aria-pressed={person[field] === on}
                type="button"
                className={chip(person[field] === on)}
                onClick={() => setPerson(parts.cleanRecipe({ ...person, [field]: on }) ?? person)}
              >
                {t(`${KEY}.build.${names[i]}`)}
              </button>
            ))}
          </div>
        ))}
      </div>
    );
  else
    content = (
      <div
        role="group"
        aria-label={t(`${KEY}.shelf.${shelf}`)}
        data-testid="party-sprite-choices"
        className="grid max-h-60 md:max-h-80 grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-1 overflow-y-auto rounded-lg border border-[var(--border)] p-1"
      >
        {choices.map((choice, index) => {
          const label = nameOf(choice.id, index + numbers);
          return (
            <button
              key={choice.id}
              type="button"
              aria-pressed={choice.chosen}
              aria-label={label}
              title={label}
              onClick={() => pick(choice)}
              className={cn(
                "rounded-md border border-transparent p-1 text-[0.6875rem] leading-tight hover:bg-[var(--accent)]",
                choice.chosen && "border-[var(--primary)] bg-[var(--accent)]",
              )}
            >
              <Picture studio={studio} recipe={choice.recipe} view={VIEW[shelf] ?? "face"} queue={queue} />
              {(NAMED.has(shelf) || choice.id === "none") && (
                <span aria-hidden="true">
                  {shelf === "outfit" ? t(`${KEY}.set.${choice.id.split("-")[0]}`) : label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  return (
    <div
      className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:grid-rows-[auto_1fr]"
      data-testid="party-sprite-creator"
    >
      <LivePreview
        studio={studio}
        recipe={person}
        close={tab === "face" || tab === "hair"}
        plays={shelf === "instrument"}
      />
      <div className="min-w-0 space-y-3 md:row-span-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t(`${KEY}.shelves`)}>
          {TABS.map((id) => (
            <button
              key={id}

              aria-pressed={tab === id}
              type="button"
              className={chip(tab === id)}
              onClick={() => setTab(id)}
            >
              {t(`${KEY}.tab.${id}`)}
            </button>
          ))}
        </div>
        {SHELVES[tab].length > 1 && (
          <div className="flex flex-wrap gap-1" role="group" aria-label={t(`${KEY}.tab.${tab}`)}>
            {SHELVES[tab].map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={shelf === id}
                className={cn(
                  "min-h-10 border-b-2 border-transparent px-2 text-xs text-[var(--muted-foreground)]",
                  shelf === id && "border-[var(--primary)] text-[var(--foreground)]",
                )}
                onClick={() => setShelves({ ...shelves, [tab]: id })}
              >
                {t(`${KEY}.shelf.${id}`)}
              </button>
            ))}
          </div>
        )}
        {content}
        {(shelf === "outfit" || shelf === "people") && (
          <button type="button" className={chip(false)} onClick={() => setOutfits(newSeed())}>
            {t(`${KEY}.others`)}
          </button>
        )}
        {SLIDERS[shelf] && <div className="grid grid-cols-2 gap-3">{SLIDERS[shelf]!.map(measure)}</div>}
      </div>
      <div className="space-y-3">
        <div className="space-y-1 text-xs">
          <span>{t(`${KEY}.setting`)}</span>
          <Select
            className="min-h-10 w-full"
            label={t(`${KEY}.setting`)}
            value={setting}
            options={parts.SETTINGS.map((id) => ({ value: id, label: t(`${KEY}.set.${id}`) }))}
            onChange={setSetting}
          />
        </div>
        <button type="button" className={cn(chip(false), "w-full")} onClick={surprise}>
          {t(`${KEY}.surprise`)}
        </button>
        <button
          type="button"
          disabled={busy}
          className={cn(chip(true), "w-full disabled:opacity-50")}
          onClick={() => {
            setBusy(true);
            // a moment for the button to show that it is working, since drawing the sheet holds up the page
            window.setTimeout(() => {
              try {
                const sound = parts.cleanRecipe(person);
                if (!sound || studio.lost) throw new Error("png");
                onUse({ version: 1, png: studio.sheet(sound) });
              } catch {
                failed.current();
              } finally {
                setBusy(false);
              }
            }, 30);
          }}
        >
          {t(busy ? `${KEY}.making` : `${KEY}.use`)}
        </button>
      </div>
    </div>
  );
}

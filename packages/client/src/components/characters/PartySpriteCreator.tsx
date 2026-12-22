import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/utils";
import { loadPeople } from "../../lib/party-sprite-image";
import type { PersonColours, PersonLook } from "../../lib/hd2d/people.js";

export interface PersonChoice {
  set: string;
  id: string;
  colours: PersonColours;
}
const SETS = ["medieval", "eastern", "scrap", "modern", "cyber", "space", "twenties"] as const;
const PARTS = ["skin", "hair", "eye", "main", "second", "accent", "leather", "white", "metal", "horn"] as const;

/** Each person their own colours to start with, the same in the list and once picked. */
const seedOf = (id: string, shuffles: number) =>
  [...id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 100003, 7) + shuffles * 1009;

/** One person of the catalogue, standing: drawn once it scrolls into view. */
function PersonThumb({ set, id }: { set: string; id: string }) {
  const holder = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = holder.current;
    if (!canvas) return;
    let active = true;
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watch.disconnect();
      void (async () => {
        const lib = await loadPeople();
        const sheet = await lib.personSheet(set, id, await lib.personColours(set, id, seedOf(id, 0)));
        if (active) canvas.getContext("2d")?.drawImage(sheet, 120, 20, 120, 216, 0, 0, 120, 216);
      })().catch(() => undefined);
    });
    watch.observe(canvas);
    return () => {
      active = false;
      watch.disconnect();
    };
  }, [set, id]);
  return (
    <canvas ref={holder} width={120} height={216} aria-hidden="true" className="mx-auto h-[6.75rem] w-[3.75rem]" />
  );
}

/** Picks one of the drawn people of any setting and recolours them, for a card's party sprite. */
export function PartySpriteCreator({
  value,
  onChange,
  onError,
}: {
  value: PersonChoice | null;
  onChange: (choice: PersonChoice) => void;
  onError: () => void;
}) {
  const { t } = useTranslation();
  const [catalogue, setCatalogue] = useState<Record<string, { looks: PersonLook[] }> | null>(null);
  const [set, setSet] = useState<string>(value?.set ?? "medieval");
  const [race, setRace] = useState("human");
  const shuffles = useRef(0);
  const request = useRef(0);
  const failed = useRef(onError);
  failed.current = onError;
  useEffect(() => {
    const latest = request;
    let active = true;
    void loadPeople()
      .then((lib) => lib.people())
      .then((all) => {
        if (active) setCatalogue(all);
      })
      .catch(() => {
        if (active) failed.current();
      });
    return () => {
      active = false;
      latest.current++;
    };
  }, []);
  const looks = useMemo(() => catalogue?.[set]?.looks ?? [], [catalogue, set]);
  const races = useMemo(() => {
    const name = (id: string) => t(`ui.characters.partySprite.race.${id}`);
    return [...new Set(looks.map((look) => look.race))].sort((a, b) =>
      a === "human" ? -1 : b === "human" ? 1 : name(a).localeCompare(name(b)),
    );
  }, [looks, t]);
  const shownRace = races.includes(race) ? race : (races[0] ?? "human");
  const pick = (from: string, id: string) => {
    const ticket = ++request.current;
    void loadPeople()
      .then((lib) => lib.personColours(from, id, seedOf(id, shuffles.current)))
      .then((colours) => {
        if (ticket === request.current) onChange({ set: from, id, colours });
      })
      .catch(() => failed.current());
  };
  const field = "block min-h-10 w-full rounded border border-[var(--border)] bg-[var(--card)] px-2";
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="space-y-1 text-xs">
          <span>{t("ui.characters.partySprite.setting")}</span>
          <select className={field} value={set} onChange={(event) => setSet(event.target.value)}>
            {SETS.map((id) => (
              <option key={id} value={id}>
                {t(`ui.characters.partySprite.set.${id}`)}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-xs">
          <span>{t("ui.characters.partySprite.people")}</span>
          <select className={field} value={shownRace} onChange={(event) => setRace(event.target.value)}>
            {races.map((id) => (
              <option key={id} value={id}>
                {t(`ui.characters.partySprite.race.${id}`)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div
        role="group"
        aria-label={t("ui.characters.partySprite.look")}
        data-testid="party-sprite-people"
        className="grid max-h-64 grid-cols-[repeat(auto-fill,minmax(4.25rem,1fr))] gap-1 overflow-y-auto rounded-lg border border-[var(--border)] p-1"
      >
        {looks
          .filter((look) => look.race === shownRace)
          .map((look, index) => {
            const chosen = value?.set === set && value.id === look.id;
            return (
              <button
                key={`${set}/${look.id}`}
                type="button"
                aria-pressed={chosen}
                aria-label={t("ui.characters.partySprite.lookNumber", { number: index + 1 })}
                onClick={() => {
                  shuffles.current = 0;
                  pick(set, look.id);
                }}
                className={cn(
                  "rounded-md border border-transparent p-1 hover:bg-[var(--accent)]",
                  chosen && "border-[var(--primary)] bg-[var(--accent)]",
                )}
              >
                <PersonThumb set={set} id={look.id} />
              </button>
            );
          })}
      </div>
      {value && (
        <div className="flex flex-wrap items-end gap-3">
          {PARTS.filter((part) => value.colours[part]).map((part) => (
            <label key={part} className="space-y-1 text-xs">
              <span className="block">{t(`ui.characters.partySprite.part.${part}`)}</span>
              <input
                type="color"
                className="block h-10 w-12 cursor-pointer rounded border border-[var(--border)] bg-transparent"
                value={value.colours[part]}
                onChange={(event) => onChange({ ...value, colours: { ...value.colours, [part]: event.target.value } })}
              />
            </label>
          ))}
          <button
            type="button"
            className="min-h-10 text-xs underline"
            onClick={() => {
              shuffles.current += 1;
              pick(value.set, value.id);
            }}
          >
            {t("ui.characters.partySprite.shuffle")}
          </button>
        </div>
      )}
    </div>
  );
}

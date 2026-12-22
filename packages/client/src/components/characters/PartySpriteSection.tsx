import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { parsePartySprite, type PartySprite } from "@marinara-engine/shared";
import { cn } from "../../lib/utils";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { createPartySprite, decodePartySprite, uploadPartySprite } from "../../lib/party-sprite-image";
import { PartySpriteCreator, type PersonChoice } from "./PartySpriteCreator";

const DIRECTIONS = ["down", "left", "right", "up"] as const;
const ERROR_CODES = ["png", "size", "dimensions", "frames", "transparency"];

/** Shared by both Game card editors. Edits stay in the card draft until its ordinary Save. */
export function PartySpriteSection({
  value,
  onChange,
}: {
  value: unknown;
  onChange: (sprite: PartySprite | null) => void;
}) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<"default" | "upload" | "create">(() =>
    parsePartySprite(value) ? "upload" : "default",
  );
  const [person, setPerson] = useState<PersonChoice | null>(null);
  const [created, setCreated] = useState<PartySprite | null>(null);
  const [stored, setStored] = useState<PartySprite | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(() => prefersReducedMotion());
  const request = useRef(0);
  useEffect(
    () => () => {
      request.current++;
    },
    [],
  );
  useEffect(() => {
    let active = true;
    setStored(null);
    if (value)
      void decodePartySprite(value)
        .then((sprite) => {
          if (active) setStored(sprite);
        })
        .catch(() => {
          if (active) setError("png");
        });
    return () => {
      active = false;
    };
  }, [value]);
  useEffect(() => {
    let active = true;
    setCreated(null);
    if (mode === "create" && person)
      void createPartySprite(person.set, person.id, person.colours)
        .then((sprite) => {
          if (active) setCreated(sprite);
        })
        .catch(() => {
          if (active) setError("png");
        });
    return () => {
      active = false;
    };
  }, [mode, person]);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setTick((n) => (n + 1) % 4), 180);
    return () => window.clearInterval(timer);
  }, [paused]);
  const selectMode = (next: typeof mode) => {
    request.current++;
    setBusy(false);
    setError("");
    setMode(next);
    if (next === "default") onChange(null);
  };
  const upload = async (file: File) => {
    const ticket = ++request.current;
    setBusy(true);
    setError("");
    try {
      const sprite = await uploadPartySprite(file);
      if (ticket === request.current) onChange(sprite);
    } catch (e) {
      if (ticket === request.current)
        setError(e instanceof Error && ERROR_CODES.includes(e.message) ? e.message : "png");
    } finally {
      if (ticket === request.current) setBusy(false);
    }
  };
  const preview =
    mode === "create"
      ? created?.png
      : mode === "default"
        ? `${import.meta.env.BASE_URL}party-sprites/high_fantasy/2.png`
        : stored?.png;
  const frame = paused ? 1 : [0, 1, 2, 1][tick]!;
  return (
    <section className="space-y-3 border-t border-[var(--border)] pt-6" data-testid="party-sprite">
      <h3 className="text-sm font-semibold">{t("ui.characters.partySprite.title")}</h3>
      <p className="text-xs text-[var(--muted-foreground)]">{t("ui.characters.partySprite.description")}</p>
      <div className="flex flex-wrap gap-2">
        {(["default", "upload", "create"] as const).map((next) => (
          <button
            type="button"
            key={next}
            aria-pressed={mode === next}
            onClick={() => selectMode(next)}
            className={cn(
              "min-h-10 rounded-lg border border-[var(--border)] px-3 text-sm",
              mode === next && "bg-[var(--primary)] text-[var(--primary-foreground)]",
            )}
          >
            {t(`ui.characters.partySprite.mode.${next}`)}
          </button>
        ))}
      </div>
      {mode === "default" && (
        <p className="text-xs text-[var(--muted-foreground)]">{t("ui.characters.partySprite.defaultHint")}</p>
      )}
      {mode === "upload" && (
        <label className="block space-y-2 text-sm">
          <span>{t("ui.characters.partySprite.upload")}</span>
          <input
            className="block w-full text-xs"
            type="file"
            accept="image/png,.png"
            disabled={busy}
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              if (file) void upload(file);
            }}
          />
        </label>
      )}
      {mode === "create" && <PartySpriteCreator value={person} onChange={setPerson} onError={() => setError("png")} />}
      <div className="flex flex-wrap justify-around gap-2 rounded-lg bg-[var(--secondary)] p-3">
        {DIRECTIONS.map((direction, row) => (
          <figure key={direction} className="text-center">
            <div
              aria-hidden="true"
              className="mx-auto h-40 w-20"
              style={{
                backgroundImage: preview ? `url("${preview}")` : undefined,
                backgroundSize: "300% 400%",
                backgroundPosition: `${frame * 50}% ${(row * 100) / 3}%`,
              }}
            />
            <figcaption className="text-xs">{t(`ui.characters.partySprite.direction.${direction}`)}</figcaption>
          </figure>
        ))}
      </div>
      <button type="button" className="min-h-10 text-xs underline" onClick={() => setPaused((v) => !v)}>
        {t(paused ? "ui.characters.partySprite.play" : "ui.characters.partySprite.pause")}
      </button>
      {mode === "create" && (
        <button
          type="button"
          disabled={!created}
          className="ml-3 min-h-10 rounded-lg bg-[var(--primary)] px-3 text-sm text-[var(--primary-foreground)] disabled:opacity-50"
          onClick={() => {
            if (created) {
              onChange(created);
              setMode("upload");
              setError("");
            }
          }}
        >
          {t("ui.characters.partySprite.use")}
        </button>
      )}
      {busy && (
        <p role="status" className="text-xs">
          {t("ui.characters.partySprite.loading")}
        </p>
      )}
      {error && (
        <p role="alert" className="text-xs text-[var(--destructive)]">
          {t(`ui.characters.partySprite.error.${error}`)}
        </p>
      )}
    </section>
  );
}

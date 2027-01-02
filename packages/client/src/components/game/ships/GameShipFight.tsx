import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { registerModalOverlay } from "../../../lib/layer-stack";
import { shipSystemWords, type ShipLine, type ShipSystem } from "@marinara-engine/shared";
import { useGameShipFight, type ShipFightShipView } from "../../../hooks/use-game-ship-fight";

const STATIONS = ["helm", "guns", "engineering", "command"] as const;
type Station = (typeof STATIONS)[number];
const HELM = ["close", "hold", "open", "flee"] as const;
const AIM = ["hull", "weapons", "drive", "defence", "sensors", "life"] as const;
const ENGINE = ["brace", "boost", "fix"] as const;
const COMMAND = ["none", "rally", "demand", "board", "yield"] as const;

/**
 * A fight between ships, the same screen in every combat mode (server game-ship-fight.service.ts). The player puts
 * people at stations and gives the round's orders; the server works the round out. When it ends, `onDone` says
 * whether a fight on deck follows (the server wrote that turn), and `onFallback` hands the turn back to the mode's own
 * fight start when the server finds no ship fight in it.
 */
export function GameShipFight({
  chatId,
  messageId,
  onDone,
  onFallback,
}: {
  chatId: string;
  messageId: string;
  onDone: (deckFight: boolean) => void;
  onFallback: () => void;
}) {
  const { t } = useTranslation();
  const { data, isPending, error, change } = useGameShipFight(chatId, messageId);
  const title = t(
    data?.fight?.line === "space" || data?.line === "space" ? "game.shipFight.title.space" : "game.shipFight.title",
  );
  const started = useRef(false);
  const [posts, setPosts] = useState<Record<Station, string>>({ helm: "", guns: "", engineering: "", command: "" });
  const [helm, setHelm] = useState<(typeof HELM)[number]>("close");
  const [aim, setAim] = useState<(typeof AIM)[number]>("hull");
  const [engine, setEngine] = useState<(typeof ENGINE)[number]>("brace");
  const [command, setCommand] = useState<(typeof COMMAND)[number]>("none");
  const [target, setTarget] = useState("");

  // Opened on a new turn: start the fight, or hand the turn back when the server sees none in it.
  useEffect(() => {
    if (!data || started.current) return;
    if (data.fight && data.fight.anchor === messageId) {
      started.current = true;
      return;
    }
    if (data.done) {
      started.current = true;
      onDone(false);
      return;
    }
    if (!data.offer) {
      started.current = true;
      onFallback();
      return;
    }
    started.current = true;
    change.mutate({ action: "start", messageId });
  }, [change, data, messageId, onDone, onFallback]);

  // Everybody gets a station to begin with, the best at it first.
  const crew = useMemo(() => data?.crew ?? [], [data?.crew]);
  useEffect(() => {
    if (!crew.length) return;
    setPosts((held) => {
      if (Object.values(held).some(Boolean)) return held;
      const out = { ...held };
      STATIONS.forEach((station, n) => {
        out[station] = crew[n % crew.length]!.name;
      });
      return out;
    });
  }, [crew]);

  const fight = data?.fight && data.fight.anchor === messageId ? data.fight : null;
  const party = fight?.ships.find((ship) => ship.side === "party" && !ship.escort);
  const foes = useMemo(() => fight?.ships.filter((ship) => ship.side === "foe") ?? [], [fight]);
  const live = foes.filter((ship) => !ship.out);
  const aimAt = live.find((ship) => ship.id === target) ?? live[0];
  // Repairs switch to fixing what is broken until the player picks an order: left on "Brace for hits", a frigate
  // with its cannon out fought a sloop for 39 rounds without firing (ship screenshots 2027-01-02).
  const engineChosen = useRef(false);
  const partyDown = party?.down.length ?? 0;
  useEffect(() => {
    if (engineChosen.current) return;
    setEngine(partyDown > 0 ? "fix" : "brace");
  }, [partyDown]);
  const chooseEngine = (value: (typeof ENGINE)[number]) => {
    engineChosen.current = true;
    setEngine(value);
  };
  const logRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    logRef.current?.lastElementChild?.scrollIntoView({ block: "nearest" });
  }, [fight?.log.length]);

  if (isPending) return <Frame title={title}>{t("game.shipFight.loading")}</Frame>;
  if (error) return <Frame title={title}>{t("game.shipFight.failed")}</Frame>;
  if (!fight || !party) return <Frame title={title}>{t("game.shipFight.loading")}</Frame>;

  const outcome = fight.outcome;
  const deck = outcome?.kind === "boarding" || outcome?.kind === "crippled";
  const busy = change.isPending;
  const fightRound = () =>
    change.mutate({
      action: "round",
      orders: {
        ...(aimAt ? { target: aimAt.id } : {}),
        helm,
        aim,
        engineering: engine,
        command,
      },
      posts: STATIONS.filter((station) => posts[station]).map((station) => ({ station, name: posts[station] })),
    });

  // a ship under sail or oars has a carpenter's crew and masts, not an engine room (playtest 2027-01-02)
  const underSail = ["sail", "longship", "dhow", "eastern"].includes(String(fight.line));
  const said = (key: string) => (underSail ? t(`${key}.sail`, { defaultValue: t(key) }) : t(key));
  return (
    <Frame title={title}>
      <p className="text-sm opacity-70">{t("game.shipFight.round", { round: fight.round })}</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <ShipCard ship={party} line={fight.line as ShipLine} />
        {fight.ships
          .filter((ship) => ship.side === "party" && ship.escort)
          .map((ship) => (
            <ShipCard key={ship.id} ship={ship} line={fight.line as ShipLine} />
          ))}
        {foes.map((ship) => (
          <ShipCard key={ship.id} ship={ship} line={fight.line as ShipLine} target={ship.id === aimAt?.id} />
        ))}
      </div>
      {outcome ? (
        <div role="status" className="flex flex-wrap items-center justify-between gap-3">
          <p>
            <strong>
              {t(`game.shipFight.outcome.${outcome.kind.replaceAll("-", "_")}`, { boarders: outcome.boarders ?? 0 })}
            </strong>
          </p>
          <button
            type="button"
            className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] disabled:opacity-50"
            disabled={busy}
            onClick={() => {
              change.mutate({ action: "close" }, { onSettled: () => onDone(deck) });
            }}
          >
            {deck ? t("game.shipFight.toDeck") : t("game.shipFight.continue")}
          </button>
        </div>
      ) : fight.chase ? (
        <div className="flex flex-col gap-2 rounded-xl border border-[var(--border)] p-3 text-sm">
          <p className="font-semibold">{t("game.shipFight.chase.title")}</p>
          <p className="opacity-70">
            {t("game.shipFight.chase.hint", { helm: posts.helm || t("game.shipFight.nobody") })}
          </p>
          <div className="flex flex-wrap gap-2">
            {(["run", "close", "stand"] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                className="rounded-lg border border-[var(--border)] px-3 py-1.5 disabled:opacity-50"
                disabled={busy}
                onClick={() => change.mutate({ action: "chase", choice, ...(posts.helm ? { helm: posts.helm } : {}) })}
              >
                {t(`game.shipFight.chase.${choice}`)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <fieldset className="rounded-xl border border-[var(--border)] p-3 flex flex-col gap-2">
            <legend className="px-1 text-sm font-semibold">{t("game.shipFight.stations")}</legend>
            {STATIONS.map((station) => (
              <label key={station} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
                <span>{said(`game.shipFight.station.${station}`)}</span>
                <select
                  className="min-w-0 w-full rounded-md border border-[var(--border)] bg-[var(--secondary)] px-2 py-1 text-sm"
                  value={posts[station]}
                  disabled={busy}
                  onChange={(event) => setPosts((held) => ({ ...held, [station]: event.target.value }))}
                >
                  <option value="">{t("game.shipFight.nobody")}</option>
                  {crew.map((one) => (
                    <option key={one.name} value={one.name}>
                      {t("game.shipFight.crewSkill", { name: one.name, skill: one.skills[station] ?? 0 })}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </fieldset>
          <fieldset className="rounded-xl border border-[var(--border)] p-3 flex flex-col gap-2">
            <legend className="px-1 text-sm font-semibold">{t("game.shipFight.orders")}</legend>
            {live.length > 1 ? (
              <label className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
                <span>{t("game.shipFight.target")}</span>
                <select
                  className="min-w-0 w-full rounded-md border border-[var(--border)] bg-[var(--secondary)] px-2 py-1 text-sm"
                  value={aimAt?.id ?? ""}
                  disabled={busy}
                  onChange={(event) => setTarget(event.target.value)}
                >
                  {live.map((ship) => (
                    <option key={ship.id} value={ship.id}>
                      {ship.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            <Choice
              label={t("game.shipFight.helm")}
              value={helm}
              options={HELM}
              set={setHelm}
              prefix="helm"
              busy={busy}
            />
            <Choice
              label={t("game.shipFight.aim")}
              value={aim}
              options={AIM}
              set={setAim}
              prefix="aim"
              said={said}
              busy={busy}
            />
            <Choice
              label={said("game.shipFight.engineering")}
              value={engine}
              options={ENGINE}
              set={chooseEngine}
              prefix="engine"
              said={said}
              busy={busy}
            />
            <Choice
              label={t("game.shipFight.command")}
              value={command}
              options={COMMAND}
              set={setCommand}
              prefix="command"
              busy={busy}
            />
            <p className="text-xs opacity-70">{t(`game.shipFight.hint.${command}`)}</p>
          </fieldset>
          {change.error ? (
            <p role="alert" className="md:col-span-2">
              {change.error.message || t("game.shipFight.failed")}
            </p>
          ) : null}
          <div className="md:col-span-2 flex justify-end">
            <button
              type="button"
              className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] disabled:opacity-50"
              disabled={busy}
              onClick={fightRound}
            >
              {t("game.shipFight.fightRound")}
            </button>
          </div>
        </div>
      )}
      <ol
        ref={logRef}
        className="rounded-xl border border-[var(--border)] p-3 text-sm opacity-80"
        aria-label={t("game.shipFight.log")}
        style={{ maxHeight: "12rem", overflowY: "auto" }}
      >
        {fight.log.map((line, n) => (
          <li key={n}>{line}</li>
        ))}
      </ol>
    </Frame>
  );
}

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // The fight window is a dialog: the game's keys behind it sleep while it is open (they ask the layer stack), and a
  // key pressed outside it goes nowhere, so nothing behind it (travel, resting, the menu) can move while ships fight.
  useEffect(() => {
    const layer = registerModalOverlay(() => ref.current);
    const onKey = (event: KeyboardEvent) => {
      // Esc has no use inside the fight window, and let through it opened the Main menu over the fight (ship
      // playtest 2027-01-02).
      if (event.key !== "Escape" && ref.current && event.target instanceof Node && ref.current.contains(event.target))
        return;
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      layer.release();
    };
  }, []);
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm">
      <section
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-full w-full max-w-4xl flex-col gap-3 overflow-y-auto rounded-2xl bg-[var(--background)] p-4 shadow-2xl ring-1 ring-[var(--border)]"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        {children}
      </section>
    </div>
  );
}

function ShipCard({ ship, line, target }: { ship: ShipFightShipView; line: ShipLine; target?: boolean }) {
  const { t } = useTranslation();
  return (
    <div
      className={`rounded-xl border border-[var(--border)] p-3 flex flex-col gap-1 text-sm ${ship.out ? "opacity-60" : ""}`}
      style={{ outline: target ? "2px solid var(--primary)" : undefined }}
    >
      <h3 className="font-semibold">{ship.name}</h3>
      <p className="opacity-70">
        {ship.side === "party"
          ? t(ship.escort ? "game.shipFight.escort" : "game.shipFight.yours", { hull: ship.label.toLowerCase() })
          : t("game.shipFight.theirs", { hull: ship.label.toLowerCase() })}
      </p>
      <label>
        {t("game.ships.hull")}{" "}
        <meter min={0} max={ship.max} low={ship.max * 0.3} high={ship.max * 0.6} optimum={ship.max} value={ship.hull} />{" "}
        {`${ship.hull}/${ship.max}`}
      </label>
      {ship.side === "foe" ? <p>{t(`game.shipFight.range.${ship.range}`)}</p> : null}
      {ship.down.length ? (
        <p>
          {t("game.ships.down", {
            systems: ship.down.map((system) => shipSystemWords(system as ShipSystem, line)).join(", "),
          })}
        </p>
      ) : null}
      {ship.out ? (
        <p>
          <strong>
            {/* a ship beaten to no hull is disabled, not surrendered (playtest 2027-01-02) */}
            {t(`game.shipFight.out.${ship.out === "struck" && ship.hull <= 0 ? "crippled" : ship.out}`)}
          </strong>
        </p>
      ) : null}
    </div>
  );
}

function Choice<T extends string>({
  label,
  value,
  options,
  set,
  prefix,
  said,
  busy,
}: {
  label: string;
  value: T;
  options: readonly T[];
  set: (value: T) => void;
  prefix: string;
  said?: (key: string) => string;
  busy: boolean;
}) {
  const { t } = useTranslation();
  const word = said ?? ((key: string) => t(key));
  return (
    <label className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
      <span>{label}</span>
      <select
        className="min-w-0 w-full rounded-md border border-[var(--border)] bg-[var(--secondary)] px-2 py-1 text-sm"
        value={value}
        disabled={busy}
        onChange={(event) => set(event.target.value as T)}
      >
        {options.map((one) => (
          <option key={one} value={one}>
            {word(`game.shipFight.${prefix}.${one}`)}
          </option>
        ))}
      </select>
    </label>
  );
}

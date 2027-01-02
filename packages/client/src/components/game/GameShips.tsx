import { lazy, Suspense, useState } from "react";
import { useTranslation } from "react-i18next";
import { useGameShips, type GameShipView } from "../../hooks/use-game-ships";

const GameShipDeck = lazy(() => import("./ships/GameShipDeck").then((m) => ({ default: m.GameShipDeck })));

/** The company's ships: what each is, the hull it has left, naming one, and selling one at a port it sails to. */
export function GameShips({ chatId }: { chatId: string }) {
  const { t } = useTranslation();
  const { data, error, isPending, change } = useGameShips(chatId);
  const [below, setBelow] = useState<string | null>(null);
  const belowShip = data?.ships.find((ship) => ship.id === below);
  if (isPending) return <p role="status">{t("game.ships.loading")}</p>;
  if (error || !data) return <p role="alert">{t("game.ships.failed")}</p>;
  if (!data.ships.length) return <p className="gm-muted">{t("game.ships.none")}</p>;
  return (
    <section className="gm-prop" aria-label={t("game.ships.title")}>
      {change.error ? <p role="alert">{change.error.message || t("game.ships.failed")}</p> : null}
      {data.ships.map((ship) => (
        <Ship
          key={ship.id}
          ship={ship}
          port={data.port?.name}
          busy={change.isPending}
          onRename={(name) => change.mutate({ action: "rename", shipId: ship.id, name })}
          onSell={() => change.mutate({ action: "sell", shipId: ship.id })}
          onRepair={() => change.mutate({ action: "repair", shipId: ship.id })}
          onYard={() => change.mutate({ action: "yard", shipId: ship.id })}
          onBuild={(upgrade) => change.mutate({ action: "build", shipId: ship.id, upgrade })}
          onBelow={() => setBelow(ship.id)}
          onCharacter={(change_) => change.mutate({ action: "character", shipId: ship.id, ...change_ })}
          onTrade={(what) => change.mutate({ action: what, shipId: ship.id })}
          onHire={(count) => change.mutate({ action: "hire", shipId: ship.id, count })}
          onEscort={(on) => change.mutate({ action: "escort", shipId: ship.id, on })}
          many={data.ships.length > 1}
          fighting={data.reason === "combat"}
        />
      ))}
      {!data.port ? <p className="gm-muted">{t("game.ships.sellWhere")}</p> : null}
      {data.contracts && (data.contracts.aboard.length || data.contracts.offers.length) ? (
        <div className="gm-propcard">
          <h3>{t("game.ships.contracts.title")}</h3>
          {data.contracts.aboard.map((one) => (
            <p key={one.id} className="gm-proprow">
              <span>
                {t(`game.ships.contracts.${one.kind}`, {
                  count: one.size,
                  goods: one.goods,
                  to: one.toName,
                  due: one.due,
                })}{" "}
                {one.late
                  ? t("game.ships.contracts.late", { pay: one.nowSaid })
                  : t("game.ships.contracts.pays", { pay: one.paySaid })}
              </span>
              {one.here ? (
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={change.isPending}
                  onClick={() => change.mutate({ action: "deliver", id: one.id })}
                >
                  {t("game.ships.contracts.deliver")}
                </button>
              ) : (
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={change.isPending}
                  onClick={() => change.mutate({ action: "drop", id: one.id })}
                >
                  {t("game.ships.contracts.drop")}
                </button>
              )}
            </p>
          ))}
          {data.contracts.offers.length ? <p className="gm-muted">{t("game.ships.contracts.offered")}</p> : null}
          {data.contracts.offers.map((one) => (
            <p key={one.id} className="gm-proprow">
              <span>
                {t(`game.ships.contracts.${one.kind}`, {
                  count: one.size,
                  goods: one.goods,
                  to: one.toName,
                  due: one.due,
                })}{" "}
                {t("game.ships.contracts.pays", { pay: one.paySaid })}
              </span>
              <button
                type="button"
                className="gm-button is-small"
                disabled={change.isPending}
                onClick={() => change.mutate({ action: "contract", id: one.id })}
              >
                {t("game.ships.contracts.take")}
              </button>
            </p>
          ))}
        </div>
      ) : null}
      {data.notoriety ? <Flag view={data.notoriety} busy={change.isPending} send={change.mutate} /> : null}
      {/* how much of the game is life at sea (ships/life.ts): the player's choice */}
      {data.life ? (
        <div className="gm-propcard">
          <h3>{t("game.ships.life.title")}</h3>
          <label>
            {t("game.ships.life.label")}{" "}
            <select
              value={data.life}
              disabled={change.isPending}
              onChange={(event) => change.mutate({ action: "life", life: event.target.value })}
            >
              <option value="light">{t("game.ships.life.light")}</option>
              <option value="full">{t("game.ships.life.full")}</option>
            </select>
          </label>
          <p className="gm-muted">{t(`game.ships.life.${data.life}Hint`)}</p>
        </div>
      ) : null}
      {data.crewMood ? (
        <div className="gm-propcard">
          <h3>{t("game.ships.crew.title")}</h3>
          <p>{t(`game.ships.crew.mood.${data.crewMood.mood}`)}</p>
          <label className="gm-proprow">
            <span>{t("game.ships.crew.watches")}</span>
            <select
              value={data.crewMood.watches}
              disabled={change.isPending}
              onChange={(event) => change.mutate({ action: "watches", count: Number(event.target.value) })}
            >
              {[1, 2, 3].map((count) => (
                <option key={count} value={count}>
                  {t("game.ships.crew.watchCount", { count })}
                </option>
              ))}
            </select>
          </label>
          <p className="gm-muted">
            {data.crewMood.watches === 1
              ? t("game.ships.crew.watchOne")
              : t("game.ships.crew.watchMany", {
                  list: Object.entries(data.crewMood.watch)
                    .map(([name, watch]) => t("game.ships.crew.watchOf", { name, watch: watch + 1 }))
                    .join(", "),
                })}
          </p>
          {/* with life at sea set to "Just a way to travel" there is no mutiny to answer (ships/life.ts) */}
          {data.life !== "light" && data.crewMood.ringleader && data.crewMood.mood !== "calm" ? (
            <p className="gm-muted">{t("game.ships.crew.ringleader", { name: data.crewMood.ringleader })}</p>
          ) : null}
          {data.crewMood.refusing.length ? (
            <p className="gm-muted">{t("game.ships.crew.refusing", { names: data.crewMood.refusing.join(", ") })}</p>
          ) : null}
          {data.life !== "light" && (data.crewMood.mood !== "calm" || data.crewMood.mean < 50) ? (
            <>
              <p className="gm-muted">
                {data.crewMood.answered ? t("game.ships.crew.answered") : t("game.ships.crew.hint")}
              </p>
              {data.crewMood.answers.map((one) => (
                <p key={one.id} className="gm-proprow">
                  <span>
                    {t(`game.ships.crew.answer.${one.id}.hint`)}
                    {one.price ? ` ${t("game.ships.crew.costs", { price: one.price })}` : ""}
                  </span>
                  <button
                    type="button"
                    className="gm-button is-small"
                    disabled={change.isPending || data.crewMood!.answered || !!one.refused || data.reason === "combat"}
                    title={one.refused ? t("game.ships.crew.needsPort") : undefined}
                    onClick={() => change.mutate({ action: "answer", answer: one.id })}
                  >
                    {t(`game.ships.crew.answer.${one.id}`)}
                  </button>
                </p>
              ))}
            </>
          ) : null}
        </div>
      ) : null}
      {belowShip ? (
        <Suspense fallback={null}>
          <GameShipDeck chatId={chatId} ship={belowShip} inPort={!!data.port} onClose={() => setBelow(null)} />
        </Suspense>
      ) : null}
      <div className="gm-propcard">
        <h3>{t("game.ships.research.title")}</h3>
        <p className="gm-muted">{t("game.ships.research.hint")}</p>
        {data.research.map((one) => (
          <p key={one.id} className="gm-proprow">
            <span>{t("game.ships.research.line", { name: one.name, gives: one.gives, level: one.level })}</span>
            {one.known ? (
              <strong>{t("game.ships.research.known")}</strong>
            ) : (
              <button
                type="button"
                className="gm-button is-small"
                disabled={change.isPending || data.reason === "combat"}
                onClick={() => change.mutate({ action: "research", upgrade: one.id })}
              >
                {t("game.ships.research.do")}
              </button>
            )}
          </p>
        ))}
      </div>
    </section>
  );
}

/** The flag the company sails under, and what its name is worth from that side of the law. */
function Flag({
  view,
  busy,
  send,
}: {
  view: NonNullable<ReturnType<typeof useGameShips>["data"]>["notoriety"] & object;
  busy: boolean;
  send: (change: Record<string, unknown>) => void;
}) {
  const { t } = useTranslation();
  const [serves, setServes] = useState(view.serves ?? "");
  return (
    <div className="gm-propcard">
      <h3>{t("game.ships.flag.title")}</h3>
      <label className="gm-proprow">
        <span>{t("game.ships.flag.label")}</span>
        <select
          value={view.flag}
          disabled={busy}
          onChange={(event) => send({ action: "flag", flag: event.target.value, serves: serves || undefined })}
        >
          {(["free", "outlaw", "service"] as const).map((flag) => (
            <option key={flag} value={flag}>
              {t(`game.ships.flag.${flag}`)}
            </option>
          ))}
        </select>
      </label>
      {view.flag === "service" ? (
        <>
          <label className="gm-proprow">
            <span>{t("game.ships.flag.serves")}</span>
            <input
              value={serves}
              maxLength={80}
              placeholder={t("game.ships.flag.servesPlaceholder", { navy: view.navy })}
              onChange={(event) => setServes(event.target.value)}
              onBlur={() => serves !== (view.serves ?? "") && send({ action: "flag", flag: "service", serves })}
            />
          </label>
          <p>{t("game.ships.flag.rank", { rank: view.rank, standing: Math.round(view.standing) })}</p>
        </>
      ) : (
        <p>{t(`game.ships.flag.band.${view.band}`, { navy: view.navy })}</p>
      )}
    </div>
  );
}

function Ship({
  ship,
  port,
  busy,
  onRename,
  onSell,
  onRepair,
  onYard,
  onBuild,
  onBelow,
  onCharacter,
  onTrade,
  onHire,
  onEscort,
  many,
  fighting,
}: {
  ship: GameShipView;
  port?: string;
  busy: boolean;
  onRename: (name: string) => void;
  onSell: () => void;
  onRepair: () => void;
  onYard: () => void;
  onBuild: (upgrade: string) => void;
  onBelow: () => void;
  onCharacter: (change: { figurehead?: string; mascot?: string }) => void;
  onTrade: (what: "trader" | "recall") => void;
  onHire: (count: number) => void;
  onEscort: (on: boolean) => void;
  /** The company has more than one ship, so one can escort another. */
  many: boolean;
  fighting: boolean;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState(ship.name);
  const [selling, setSelling] = useState(false);
  return (
    <div className="gm-propcard">
      <h3>{ship.called}</h3>
      <p>{t("game.ships.classLine", { hullClass: ship.hullClass, item: ship.item })}</p>
      {/* in lieu of a cart: the ship carries the company's trade, sent from the Company tab's carts (ships/trade.ts) */}
      {ship.trader ? (
        <p className="gm-proprow">
          <span>
            {ship.trader.bound
              ? t("game.ships.trade.bound", { place: ship.trader.bound })
              : t("game.ships.trade.lies", { place: ship.trader.at ?? "?" })}
          </span>
          <button
            type="button"
            className="gm-button is-small"
            disabled={busy || fighting || !!ship.trader.bound}
            onClick={() => onTrade("recall")}
          >
            {t("game.ships.trade.recall")}
          </button>
          {ship.trader.bound ? <small className="gm-muted">{t("game.ships.trade.recallAtSea")}</small> : null}
        </p>
      ) : port ? (
        <p className="gm-proprow">
          <span className="gm-muted">{t("game.ships.trade.hint")}</span>
          <button
            type="button"
            className="gm-button is-small"
            disabled={busy || fighting}
            onClick={() => onTrade("trader")}
          >
            {t("game.ships.trade.give")}
          </button>
        </p>
      ) : null}
      <p>
        <label>
          {t("game.ships.hull")}{" "}
          <meter min={0} max={ship.maxHull} low={ship.maxHull * 0.5} high={ship.maxHull * 0.75} value={ship.hull} />{" "}
          {ship.hull}/{ship.maxHull}
        </label>{" "}
        <strong>
          {t(`game.ships.state.${ship.state === "sound" && ship.hull < ship.maxHull ? "scratched" : ship.state}`)}
        </strong>
      </p>
      {ship.down.length ? <p>{t("game.ships.down", { systems: ship.down.join(", ") })}</p> : null}
      {!ship.trader ? (
        <Sailors ship={ship} port={!!port} busy={busy || fighting} many={many} onHire={onHire} onEscort={onEscort} />
      ) : null}
      {ship.weatherDown?.length ? (
        <p>
          {t("game.ships.weatherDown", {
            weather: (ship.weather ?? "").replace(/_/g, " "),
            systems: ship.weatherDown.join(", "),
          })}
        </p>
      ) : null}
      <p className="gm-muted">
        {t("game.ships.stats", {
          mounts: ship.mounts,
          gun: ship.gun,
          crew: ship.crew,
          beds: ship.beds,
          rooms: ship.rooms,
          cargo: ship.cargo,
          slots: ship.slots,
        })}
      </p>
      <p className="gm-muted">{t("game.ships.noRegen")}</p>
      {ship.character ? (
        <>
          <label className="gm-proprow">
            <span>{t(`game.ships.character.label.${ship.figureheadKind}`)}</span>
            <input
              defaultValue={ship.character.figurehead}
              maxLength={80}
              disabled={busy}
              onBlur={(event) =>
                event.target.value.trim() !== ship.character!.figurehead &&
                onCharacter({ figurehead: event.target.value })
              }
            />
          </label>
          <label className="gm-proprow">
            <span>{t("game.ships.character.mascot")}</span>
            <input
              defaultValue={ship.character.mascot}
              maxLength={80}
              disabled={busy}
              onBlur={(event) =>
                event.target.value.trim() !== ship.character!.mascot && onCharacter({ mascot: event.target.value })
              }
            />
          </label>
        </>
      ) : null}
      {ship.log?.length ? (
        <details>
          <summary>{t("game.ships.character.log")}</summary>
          <ol className="gm-muted">
            {ship.log.map((entry, n) => (
              <li key={n}>{t("game.ships.character.logEntry", { day: entry.day, text: entry.text })}</li>
            ))}
          </ol>
        </details>
      ) : null}
      <p>
        <button type="button" className="gm-button is-small" onClick={onBelow}>
          {t("game.ships.below")}
        </button>
      </p>
      {ship.hull < ship.maxHull || ship.down.length ? (
        <div className="gm-proprow">
          <span>{t("game.ships.mendsHeld", { item: ship.mends, count: ship.mendsHeld })}</span>
          <button
            type="button"
            className="gm-button is-small"
            disabled={busy || fighting || ship.mendsHeld < 1}
            title={t("game.ships.repairHint")}
            onClick={onRepair}
          >
            {t("game.ships.repair")}
          </button>
          {port && ship.yardSaid ? (
            <button type="button" className="gm-button is-small" disabled={busy} onClick={onYard}>
              {t("game.ships.yard", { money: ship.yardSaid })}
            </button>
          ) : null}
        </div>
      ) : null}
      <details>
        <summary>{t("game.ships.upgrades.title", { free: ship.slotsFree, slots: ship.slots })}</summary>
        {ship.upgrades
          .filter((one) => one.rank > 0 || one.refused !== "not-researched")
          .map((one) => (
            <p key={one.id} className="gm-proprow">
              <span>
                {t("game.ships.upgrades.line", { name: one.name, gives: one.gives, rank: one.rank, max: one.max })}
              </span>
              {one.materials ? (
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={busy || !port || ship.mendsHeld < one.materials}
                  title={port ? undefined : t("game.ships.upgrades.atPort")}
                  onClick={() => onBuild(one.id)}
                >
                  {t("game.ships.upgrades.build", { count: one.materials, item: ship.mends, hours: one.hours })}
                </button>
              ) : one.refused ? (
                <span className="gm-muted">{t(`game.ships.upgrades.refused.${one.refused.replaceAll("-", "_")}`)}</span>
              ) : null}
            </p>
          ))}
        {ship.upgrades.every((one) => one.rank === 0 && one.refused === "not-researched") ? (
          <p className="gm-muted">{t("game.ships.upgrades.none")}</p>
        ) : null}
        {!port ? <p className="gm-muted">{t("game.ships.upgrades.atPort")}</p> : null}
      </details>
      <form
        className="gm-proprow"
        onSubmit={(event) => {
          event.preventDefault();
          onRename(name);
        }}
      >
        <label>
          {t("game.ships.name")}{" "}
          <input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} disabled={busy} />
        </label>
        <button type="submit" className="gm-button is-small" disabled={busy || name === ship.name}>
          {t("game.ships.rename")}
        </button>
      </form>
      {port && ship.sellSaid ? (
        selling ? (
          <p className="gm-proprow">
            <span>{t("game.ships.sellAsk", { ship: ship.called, port, money: ship.sellSaid })}</span>
            <button type="button" className="gm-button is-small" disabled={busy} onClick={onSell}>
              {t("game.ships.sellConfirm")}
            </button>
            <button type="button" className="gm-button is-small" onClick={() => setSelling(false)}>
              {t("game.ships.keep")}
            </button>
          </p>
        ) : (
          <button type="button" className="gm-button is-small" disabled={busy} onClick={() => setSelling(true)}>
            {t("game.ships.sell", { money: ship.sellSaid })}
          </button>
        )
      ) : null}
    </div>
  );
}

/** Hired sailors and escort duty (ships/crew.ts). */
function Sailors({
  ship,
  port,
  busy,
  many,
  onHire,
  onEscort,
}: {
  ship: GameShipView;
  port: boolean;
  busy: boolean;
  many: boolean;
  onHire: (count: number) => void;
  onEscort: (on: boolean) => void;
}) {
  const { t } = useTranslation();
  // the party aboard counts as crew: only the rest need hiring
  const short = Math.max(0, ship.crewNeed - ship.partyAboard);
  const [count, setCount] = useState(Math.max(1, ship.hands || short || 1));
  return (
    <div className="flex flex-col gap-1">
      <p>
        {ship.hands
          ? t("game.ships.sailors.aboard", { count: ship.hands, need: ship.crewNeed, day: ship.handsUntil })
          : ship.partyAboard >= ship.crewNeed
            ? t("game.ships.sailors.partyEnough", { count: ship.partyAboard, need: ship.crewNeed })
            : ship.partyAboard
              ? t("game.ships.sailors.partyShort", { count: ship.partyAboard, need: ship.crewNeed, short })
              : t("game.ships.sailors.none", { need: ship.crewNeed })}
      </p>
      {port ? (
        <p className="gm-proprow">
          <label>
            {t("game.ships.sailors.count")}{" "}
            <input
              type="number"
              className="w-16"
              min={1}
              max={ship.crewNeed}
              value={count}
              onChange={(event) => setCount(Math.max(1, Math.min(ship.crewNeed, Number(event.target.value) || 1)))}
            />
          </label>
          <button type="button" className="gm-button is-small" disabled={busy} onClick={() => onHire(count)}>
            {t("game.ships.sailors.hire")}
          </button>
          {ship.hands ? (
            <button type="button" className="gm-button is-small" disabled={busy} onClick={() => onHire(0)}>
              {t("game.ships.sailors.payOff")}
            </button>
          ) : null}
        </p>
      ) : null}
      {port && ship.hirePerHand ? (
        <small className="gm-muted">{t("game.ships.sailors.price", { price: ship.hirePerHand })}</small>
      ) : !port ? (
        <small className="gm-muted">{t("game.ships.sailors.inPort")}</small>
      ) : null}
      {many && ship.lead && !ship.escort ? (
        <p className="gm-muted text-sm">{t("game.ships.sailors.lead")}</p>
      ) : many ? (
        <label className="gm-proprow">
          <input
            type="checkbox"
            checked={ship.escort}
            disabled={busy || (!ship.escort && !!ship.escortWhyNot)}
            onChange={(event) => onEscort(event.target.checked)}
          />{" "}
          {t("game.ships.sailors.escort")}
        </label>
      ) : null}
      {many && !ship.lead && !ship.escort && ship.escortWhyNot ? (
        <small className="gm-muted">{ship.escortWhyNot}</small>
      ) : null}
    </div>
  );
}

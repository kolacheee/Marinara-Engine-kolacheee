import { useState } from "react";
import {
  gameCompanyName,
  companyBuildingId,
  companyBuildingsHere,
  companyCapacity,
  companyHasShop,
  companyRented,
  companyTaxed,
  worldHomeDuty,
  worldHomeIsTenancy,
  companyJobReason,
  companyOrdersSchema,
  type CompanyOrder,
  type GameReserve,
  worldHomeSaid,
  companyCartRisk,
  SHIP_TRADE_GUARDS,
  companyCartsHere,
  COMPANY_CART_CAPACITY,
  COMPANY_GROWTH,
  type CompanyGrowth,
  COMPANY_ROOMS,
  COMPANY_TRADE_SPECS,
  COMPANY_SIGNATURE_SOLD,
  COMPANY_SIGNATURE_DAYS,
  type CompanyTrade,
  type CompanyRoom,
} from "@marinara-engine/shared";
import { useEndHome } from "../../hooks/use-end-home";
import { useSettingWords } from "../../hooks/use-setting-words";
import { useGameCompany, type CompanyView } from "../../hooks/use-game-company";
import { useGameModeStore } from "../../stores/game-mode.store";
import { useChat } from "../../hooks/use-chats";
import { useOverworld } from "../../hooks/use-game";
import { usePersona } from "../../hooks/use-characters";
import { ApiError } from "../../lib/api-client";
import { companyCraftHere, companyGatherChoices, companyReasonWords, stationWords } from "./company-words";

/** A building's size, and the work that makes it bigger: a row of bays, a storey, a basement, the next plot. */
function CompanyBuildingGrowth({
  building,
  view,
  busy,
  beyond,
  send,
}: {
  building: CompanyView["company"]["buildings"][number];
  view: CompanyView;
  busy: boolean;
  beyond: (price: number) => boolean;
  send: (action: Record<string, unknown>) => void;
}) {
  const { t } = useSettingWords();
  const id = companyBuildingId(building);
  const growth = view.growth?.find((each) => each.buildingId === id);
  const [room, setRoom] = useState<CompanyRoom>("store");
  if (!growth || building.kind === "field") return null;
  const { shape } = growth;
  return (
    <details>
      <summary>{t("game.company.growth.summary", { building: building.words })}</summary>
      <p>
        {t("game.company.growth.size", {
          w: shape.size.w,
          d: shape.size.d,
          storeys: shape.storeys,
          basements: shape.basements,
          plotW: shape.plot.w,
          plotD: shape.plot.d,
        })}
      </p>
      {growth.lighting ? (
        <p>
          {t(growth.powered ? "game.company.light.linePowered" : "game.company.light.line", {
            windows: growth.lighting.windows,
            lamps: growth.lighting.lamps,
          })}
        </p>
      ) : null}
      <div className="gm-proprow">
        {(growth.lights ?? []).map((option) => (
          <button
            type="button"
            key={option.what}
            className="gm-button is-small"
            disabled={busy || !!option.reason || beyond(option.price)}
            title={option.reason ? companyReasonWords(t, view, option.reason) : undefined}
            onClick={() => send({ action: "light", buildingId: id, what: option.what })}
          >
            {t(`game.company.light.${option.what}`, { price: worldHomeSaid(option.price, view.company.currency) })}
          </button>
        ))}
      </div>
      {growth.works ? (
        <p role="status">{t(`game.company.growth.working.${growth.works.work}`, { day: growth.works.until })}</p>
      ) : (
        <>
          <label>
            {t("game.company.growth.room")}{" "}
            <select value={room} onChange={(e) => setRoom(e.target.value as CompanyRoom)}>
              {COMPANY_ROOMS.map((each) => (
                <option key={each} value={each}>
                  {t(`game.company.growth.rooms.${each}`)}
                </option>
              ))}
            </select>
          </label>
          <div className="gm-proprow">
            {growth.options.map((option) => {
              // the room picked decides whether a cellar can be dug here
              const reason =
                option.reason ??
                (room === "cellar" && option.work !== "basement" && option.work !== "plot"
                  ? "cellar-below"
                  : undefined);
              return (
                <button
                  type="button"
                  key={option.work}
                  className="gm-button is-small"
                  disabled={busy || !!reason || beyond(option.price)}
                  title={reason ? companyReasonWords(t, view, reason) : undefined}
                  onClick={() =>
                    send({
                      action: "grow",
                      buildingId: id,
                      work: option.work,
                      ...(option.work === "plot" ? {} : { room }),
                    })
                  }
                >
                  {t(`game.company.growth.work.${option.work}`, {
                    price: worldHomeSaid(option.price, view.company.currency),
                    days: option.days,
                  })}
                </button>
              );
            })}
          </div>
        </>
      )}
    </details>
  );
}
/** The business a building runs: pick a trade (or none) and name it; its standing with the town. */
function CompanyBusiness({
  building,
  view,
  busy,
  send,
}: {
  building: CompanyView["company"]["buildings"][number];
  view: CompanyView;
  busy: boolean;
  send: (action: Record<string, unknown>) => void;
}) {
  const { t } = useSettingWords();
  const id = companyBuildingId(building);
  const trades = (view.trades ?? []).filter((each) => each.buildingId === id);
  const [name, setName] = useState(building.tradeName ?? "");
  // a new trade refits the rooms, so the player is told before it happens (playtest 2027-01-02: beds vanished unasked)
  const [asked, setAsked] = useState<string | null>(null);
  if (building.kind === "field" || !trades.length) return null;
  const pick = (trade: string) =>
    send({
      action: "trade",
      buildingId: id,
      trade: trade || null,
      ...(trade && name.trim() ? { name: name.trim() } : {}),
    });
  // stations a trade still needs, installable right here (playtest 2027-01-02: the Install buttons were out of sight)
  const missing = [
    ...new Set(
      trades.flatMap((each) => {
        const station = view.stations.find((offer) => each.reason === `needs-${offer.kind}`);
        return station && !building.stations.includes(station.kind) ? [station.kind] : [];
      }),
    ),
  ];
  const askedWords = asked === "" ? t("game.company.business.none") : trades.find((each) => each.trade === asked)?.words;
  return (
    <div className="gm-proprow">
      <label>
        {t("game.company.business.label")}{" "}
        <select
          value={building.trade ?? ""}
          disabled={busy}
          onChange={(e) => (building.kind === "home" || building.layout ? setAsked(e.target.value) : pick(e.target.value))}
        >
          <option value="">{t("game.company.business.none")}</option>
          {trades.map((each) => (
            <option key={each.trade} value={each.trade} disabled={!!each.reason}>
              {each.reason
                ? t("game.company.jobReason", {
                    job: each.words,
                    reason: companyReasonWords(t, view, each.reason),
                  })
                : each.words}
            </option>
          ))}
        </select>
      </label>
      {asked !== null ? (
        <div className="gm-proprow" role="alert">
          <small>{t(asked ? "game.company.business.refit" : "game.company.business.refitClose", { trade: askedWords ?? "" })}</small>
          <button
            type="button"
            className="gm-button is-small is-primary"
            disabled={busy}
            onClick={() => {
              pick(asked);
              setAsked(null);
            }}
          >
            {t(asked ? "game.company.business.refitYes" : "game.company.business.refitCloseYes", { trade: askedWords ?? "" })}
          </button>
          <button type="button" className="gm-button is-small" onClick={() => setAsked(null)}>
            {t("game.company.business.refitNo")}
          </button>
        </div>
      ) : null}
      {missing.map((kind) => {
        const offer = view.stations.find((each) => each.kind === kind)!;
        return (
          <button
            type="button"
            key={kind}
            className="gm-button is-small"
            disabled={busy}
            onClick={() => send({ action: "install", buildingId: id, station: kind })}
          >
            {t("game.company.business.installFor", {
              station: offer.words,
              price: worldHomeSaid(offer.price, view.company.currency),
              trades: trades
                .filter((each) => each.reason === `needs-${kind}`)
                .map((each) => each.words)
                .join(", "),
            })}
          </button>
        );
      })}
      {building.trade ? (
        <>
          <label>
            {t("game.company.business.name")}{" "}
            <input
              type="text"
              value={name}
              maxLength={48}
              placeholder={trades.find((each) => each.trade === building.trade)?.words}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => {
                if (name.trim() !== (building.tradeName ?? "")) pick(building.trade!);
              }}
            />
          </label>
          <p>{t("game.company.business.standing", { standing: Math.round(building.standing ?? 30) })}</p>
          <label className="is-check">
            <input
              type="checkbox"
              checked={!!building.buyIn}
              disabled={busy}
              onChange={(e) => send({ action: "buy-in", buildingId: id, enabled: e.target.checked })}
            />{" "}
            {t("game.company.business.buyIn")}
          </label>
          {view.hire ? (
            <label>
              {t("game.company.business.hands", {
                wage: worldHomeSaid(view.hire.wage, view.company.currency),
              })}{" "}
              <select
                value={building.hands ?? 0}
                disabled={busy}
                onChange={(e) => send({ action: "hands", buildingId: id, count: Number(e.target.value) })}
              >
                {Array.from({ length: view.hire.max + 1 }, (_, n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
          {!COMPANY_TRADE_SPECS[building.trade as CompanyTrade]?.serves.includes("drink") ? null : view.hire?.drink ===
            "licence" ? (
            building.licence ? (
              <p>{t("game.company.business.licenced")}</p>
            ) : (
              <p>
                {t("game.company.business.noLicence")}{" "}
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={busy}
                  onClick={() => send({ action: "licence", buildingId: id })}
                >
                  {t("game.company.business.buyLicence", {
                    price: worldHomeSaid(view.hire.licence, view.company.currency),
                  })}
                </button>
              </p>
            )
          ) : view.hire?.drink === "prohibition" ? (
            <p>{t("game.company.business.speakeasy")}</p>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
type BusinessView = NonNullable<CompanyView["businesses"]>[number];
type Send = (action: Record<string, unknown>) => void;
/** Regulars' interest runs from the boredom floor (0.8) to fresh (1): shown as a share of that span. */
const interestShare = (appeal: number) => Math.max(0, Math.min(1, (appeal - 0.8) / 0.2));
/** A business's book: its menu, the ingredients it buys and its animals, one tab each. */
function CompanyBusinessBook({
  building,
  view,
  busy,
  beyond,
  send,
}: {
  building: CompanyView["company"]["buildings"][number];
  view: CompanyView;
  busy: boolean;
  beyond: (price: number) => boolean;
  send: Send;
}) {
  const { t } = useSettingWords();
  const buildingId = companyBuildingId(building);
  const business = view.businesses?.find((each) => each.buildingId === buildingId);
  const here = view.livestock?.buildings.find((b) => b.buildingId === buildingId);
  const tabs = [
    business?.menu ? ("menu" as const) : null,
    business && (business.orders.length || business.sellers.some((s) => s.goods.length)) ? ("supply" as const) : null,
    here && (here.owned || here.herds.length) ? ("animals" as const) : null,
    view.baths?.some((each) => each.buildingId === buildingId) ? ("baths" as const) : null,
  ].filter((tab): tab is "menu" | "supply" | "animals" | "baths" => !!tab);
  const [picked, setPicked] = useState<"menu" | "supply" | "animals" | "baths">("menu");
  if (!tabs.length) return null;
  const tab = tabs.includes(picked) ? picked : tabs[0]!;
  return (
    <section className="gm-bizbook">
      <div role="tablist" className="gm-biztabs" aria-label={t("game.company.book.label")}>
        {tabs.map((each) => (
          <button
            key={each}
            type="button"
            role="tab"
            aria-selected={tab === each}
            className={tab === each ? "is-active" : undefined}
            onClick={() => setPicked(each)}
          >
            {t(`game.company.book.${each}`)}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="gm-bizpanel">
        {tab === "menu" && business ? <CompanyMenu business={business} busy={busy} send={send} /> : null}
        {tab === "supply" && business ? (
          <CompanySuppliers business={business} currency={view.company.currency} busy={busy} send={send} />
        ) : null}
        {tab === "animals" ? (
          <CompanyAnimals buildingId={buildingId} view={view} busy={busy} beyond={beyond} send={send} />
        ) : null}
        {tab === "baths" ? (
          <CompanyBathRooms buildingId={buildingId} view={view} busy={busy} beyond={beyond} send={send} />
        ) : null}
      </div>
    </section>
  );
}
/** A bathhouse's bath rooms: what each does, its price, and a button to build it; what the store holds that they use. */
function CompanyBathRooms({
  buildingId,
  view,
  busy,
  beyond,
  send,
}: {
  buildingId: string;
  view: CompanyView;
  busy: boolean;
  beyond: (price: number) => boolean;
  send: Send;
}) {
  const { t } = useSettingWords();
  const here = view.baths?.find((each) => each.buildingId === buildingId);
  if (!here) return null;
  const built = (room: string) => here.rooms.some((each) => each.room === room && each.built);
  return (
    <div className="gm-bizbaths">
      <ul className="gm-penlist">
        {here.rooms.map((each) => (
          <li key={each.room} className="gm-pencard">
            <strong>{t(`game.company.baths.${each.room}.name`)}</strong>
            <p>{t(`game.company.baths.${each.room}.does`)}</p>
            {each.built ? (
              <p>{t("game.company.baths.built")}</p>
            ) : (
              <button
                type="button"
                className="gm-button is-small"
                disabled={busy || !!each.reason || beyond(each.price)}
                title={each.reason ? companyReasonWords(t, view, each.reason) : undefined}
                onClick={() => send({ action: "bath", buildingId, room: each.room })}
              >
                {t("game.company.baths.build", { price: worldHomeSaid(each.price, view.company.currency) })}
              </button>
            )}
          </li>
        ))}
      </ul>
      <h4>{t("game.company.baths.pools")}</h4>
      <p>{t("game.company.baths.sizeHelp")}</p>
      <ul className="gm-penlist">
        {here.pools.map((each) => (
          <li key={each.pool} className="gm-pencard">
            <strong>{t(`game.company.baths.pool.${each.pool}`)}</strong>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
              {each.sizes.map((one) =>
                one.size === each.size ? (
                  <span key={one.size} style={{ fontWeight: 600 }}>
                    {t("game.company.baths.current", { size: t(`game.company.baths.size.${one.size}`) })}
                  </span>
                ) : (
                  <button
                    key={one.size}
                    type="button"
                    className="gm-button is-small"
                    disabled={busy || !!one.reason || beyond(one.price)}
                    title={one.reason ? companyReasonWords(t, view, one.reason) : undefined}
                    onClick={() => send({ action: "bathsize", buildingId, pool: each.pool, size: one.size })}
                  >
                    {t("game.company.baths.resize", {
                      size: t(`game.company.baths.size.${one.size}`),
                      price: worldHomeSaid(one.price, view.company.currency),
                    })}
                  </button>
                ),
              )}
            </div>
            {here.separate ? (
              <label style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                {t("game.company.baths.forLabel")}
                <select
                  value={each.for}
                  disabled={busy}
                  onChange={(e) =>
                    send({
                      action: "bathfor",
                      buildingId,
                      pool: each.pool,
                      for: e.target.value as "men" | "women" | "mixed",
                    })
                  }
                >
                  {(["men", "women", "mixed"] as const).map((who) => (
                    <option key={who} value={who}>
                      {t(`game.company.baths.for.${who}`)}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </li>
        ))}
      </ul>
      {here.separate && !here.separated ? <p>{t("game.company.baths.notSeparated")}</p> : null}
      {built("scented") ? <p>{t("game.company.baths.scents", { count: here.scents })}</p> : null}
      {built("sauna") && !here.powered ? <p>{t("game.company.baths.firewood", { count: here.firewood })}</p> : null}
      {here.lastDay && (here.lastDay.scented || here.lastDay.private) ? (
        <p>{t("game.company.baths.lastDay", { scented: here.lastDay.scented, private: here.lastDay.private })}</p>
      ) : null}
    </div>
  );
}
/** A business's menu: each dish as a card with its stock, sales, tastes and how interested regulars still are;
 *  beside it, what customers asked for and went without this week, and the house's signature. */
function CompanyMenu({ business, busy, send }: { business: BusinessView; busy: boolean; send: Send }) {
  const { t } = useSettingWords();
  const menu = business.menu;
  if (!menu) return null;
  const save = (change: { pinned?: string[]; special?: string | null; signature?: string | null }) =>
    send({
      action: "menu",
      buildingId: business.buildingId,
      pinned: change.pinned ?? menu.pinned,
      special: change.special === undefined ? menu.special : change.special,
      signature: change.signature === undefined ? menu.signature : change.signature,
    });
  const missed = Object.entries(menu.missed)
    .filter(([, n]) => (n ?? 0) > 0)
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
    .slice(0, 4);
  return (
    <div className="gm-bizmenu">
      <div className="gm-dishes">
        {menu.today.length ? (
          menu.today.map((item) => {
            const pinned = menu.pinned.includes(item.name);
            const special = menu.special === item.name;
            const signature = menu.signature === item.name;
            const tired = item.appeal < 0.9;
            const share = Math.round(interestShare(item.appeal) * 100);
            return (
              <article key={item.name} className={special ? "gm-dish is-special" : "gm-dish"}>
                <header>
                  <h4 className="gm-propname">{item.name}</h4>
                  <span className="gm-badges">
                    {signature ? (
                      <span className="gm-badge is-gold">{t("game.company.menu.signatureMark")}</span>
                    ) : null}
                    {special ? <span className="gm-badge is-pink">{t("game.company.menu.specialMark")}</span> : null}
                    {pinned ? <span className="gm-badge">{t("game.company.menu.pinnedMark")}</span> : null}
                  </span>
                </header>
                {item.tags.length ? (
                  <div className="gm-chips" aria-label={t("game.company.menu.tastes")}>
                    {item.tags.map((tag) => (
                      <span key={tag} className="gm-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <dl className="gm-dishstats">
                  <div>
                    <dt>{t("game.company.menu.stock")}</dt>
                    <dd>{item.stock}</dd>
                  </div>
                  <div>
                    <dt>{t("game.company.menu.week")}</dt>
                    <dd>{item.week}</dd>
                  </div>
                </dl>
                <div className="gm-meter">
                  <div className="gm-meterhead">
                    <span>{t("game.company.menu.interest")}</span>
                    <span className={tired ? "is-warn" : "is-good"}>
                      {t(tired ? "game.company.menu.tired" : "game.company.menu.fresh")}
                    </span>
                  </div>
                  <div
                    className={tired ? "gm-meterbar is-warn" : "gm-meterbar"}
                    role="meter"
                    aria-label={t("game.company.menu.interest")}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={share}
                  >
                    <span style={{ width: `${share}%` }} />
                  </div>
                </div>
                <div className="gm-dishbuttons">
                  <button
                    type="button"
                    className="gm-button is-small"
                    disabled={busy}
                    onClick={() =>
                      save({
                        pinned: pinned ? menu.pinned.filter((n) => n !== item.name) : [...menu.pinned, item.name],
                      })
                    }
                  >
                    {t(pinned ? "game.company.menu.unpin" : "game.company.menu.pin")}
                  </button>
                  <button
                    type="button"
                    className="gm-button is-small"
                    disabled={busy}
                    onClick={() => save({ special: special ? null : item.name })}
                  >
                    {t(special ? "game.company.menu.unspecial" : "game.company.menu.special")}
                  </button>
                  {item.ready && !signature ? (
                    <button
                      type="button"
                      className="gm-button is-small"
                      disabled={busy}
                      onClick={() => save({ signature: item.name })}
                    >
                      {t("game.company.menu.signature")}
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })
        ) : (
          <p className="gm-muted">{t("game.company.menu.empty")}</p>
        )}
      </div>
      <aside className="gm-bizside">
        <div className="gm-bizbox">
          <h4>{t("game.company.menu.missedTitle")}</h4>
          {missed.length ? (
            <>
              <p>{t("game.company.menu.missedHint")}</p>
              <ul className="gm-bizlist">
                {missed.map(([tag, n]) => (
                  <li key={tag}>
                    <span className="gm-propname">{tag}</span>
                    <strong>{t("game.company.menu.missedCount", { count: n ?? 0 })}</strong>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>{t("game.company.menu.missedNone")}</p>
          )}
        </div>
        <div className="gm-bizbox">
          <h4>{t("game.company.menu.signatureTitle")}</h4>
          <p>
            {menu.signature
              ? t("game.company.menu.signatureIs", { dish: menu.signature })
              : t("game.company.menu.signatureNone", {
                  sold: COMPANY_SIGNATURE_SOLD,
                  days: COMPANY_SIGNATURE_DAYS,
                })}
          </p>
          {menu.signature ? (
            <button
              type="button"
              className="gm-button is-small"
              disabled={busy}
              onClick={() => save({ signature: null })}
            >
              {t("game.company.menu.clearSignature")}
            </button>
          ) : null}
        </div>
        <p className="gm-muted">{t("game.company.menu.hint")}</p>
      </aside>
    </div>
  );
}
/** A business's ingredients bought each morning: how many to keep, the most to pay, and from whom. */
function CompanySuppliers({
  business,
  currency,
  busy,
  send,
}: {
  business: BusinessView;
  currency: CompanyView["company"]["currency"];
  busy: boolean;
  send: Send;
}) {
  const { t } = useSettingWords();
  const goods = [...new Set(business.sellers.flatMap((s) => s.goods.map((g) => g.item)))].sort((a, b) =>
    a.localeCompare(b),
  );
  const [adding, setAdding] = useState("");
  const sellerName = (id: string) => {
    const s = business.sellers.find((one) => one.id === id);
    if (!s) return id;
    const town = s.townName ?? "";
    return t(s.kind === "farm" ? "game.company.supply.farm" : "game.company.supply.market", { town });
  };
  const offering = (item: string) =>
    business.sellers
      .map((s) => ({ s, g: s.goods.find((g) => g.item === item) }))
      .filter(
        (x): x is { s: BusinessView["sellers"][number]; g: BusinessView["sellers"][number]["goods"][number] } => !!x.g,
      );
  const orders = business.orders;
  const save = (next: Array<BusinessView["orders"][number] & { contract?: unknown }>) =>
    send({
      action: "supply",
      buildingId: business.buildingId,
      orders: next.map((o) => ({
        item: o.item,
        keep: o.keep,
        most: o.most,
        sellers: o.sellers,
        ...(o.contract ? { contract: true } : {}),
      })),
    });
  const edit = (i: number, change: Partial<BusinessView["orders"][number]> & { contract?: unknown }) =>
    save(orders.map((o, n) => (n === i ? { ...o, ...change } : o)) as never);
  const unit = worldHomeSaid(1, currency).replace(/^1\s*/, "");
  return (
    <div className="gm-bizsupply">
      <div className="gm-bizbar">
        <p className="gm-muted">{t("game.company.supply.hint")}</p>
      </div>
      {orders.length ? (
        <div className="gm-biztablewrap">
          <table className="gm-biztable">
            <thead>
              <tr>
                <th scope="col">{t("game.company.supply.item")}</th>
                <th scope="col">{t("game.company.supply.keep")}</th>
                <th scope="col">{t("game.company.supply.most", { currency: unit })}</th>
                <th scope="col">{t("game.company.supply.seller")}</th>
                <th scope="col">{t("game.company.supply.contractHead")}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => {
                const sellers = offering(o.item);
                const best = sellers.find(({ s }) => s.id === o.sellers[0])?.g.price;
                return (
                  <tr key={o.item}>
                    <th scope="row">
                      <span className="gm-propname">{o.item}</span>
                      <button
                        type="button"
                        className="gm-bizlink"
                        disabled={busy}
                        onClick={() => save(orders.filter((_, n) => n !== i))}
                      >
                        {t("game.company.supply.removeShort")}
                      </button>
                    </th>
                    <td>
                      <input
                        type="number"
                        min={0}
                        max={999}
                        aria-label={t("game.company.supply.keepFor", { item: o.item })}
                        defaultValue={o.keep}
                        disabled={busy}
                        onBlur={(e) =>
                          Number(e.target.value) !== o.keep &&
                          edit(i, { keep: Math.max(0, Math.floor(Number(e.target.value) || 0)) })
                        }
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        aria-label={t("game.company.supply.mostFor", { item: o.item })}
                        defaultValue={o.most}
                        disabled={busy}
                        onBlur={(e) =>
                          Number(e.target.value) !== o.most &&
                          edit(i, { most: Math.max(0, Number(e.target.value) || 0) })
                        }
                      />
                      {best !== undefined && best > o.most ? (
                        <small className="is-warn">{t("game.company.supply.overLimit")}</small>
                      ) : null}
                    </td>
                    <td>
                      <select
                        value={o.sellers[0]}
                        aria-label={t("game.company.supply.sellerFor", { item: o.item })}
                        disabled={busy}
                        onChange={(e) =>
                          edit(i, {
                            sellers: [e.target.value, ...o.sellers.filter((s) => s !== e.target.value)].slice(0, 4),
                          })
                        }
                      >
                        {sellers.map(({ s, g }) => (
                          <option key={s.id} value={s.id}>
                            {t("game.company.supply.sellerLine", {
                              seller: sellerName(s.id),
                              price: worldHomeSaid(g.price, currency),
                            })}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <label className="is-check">
                        <input
                          type="checkbox"
                          checked={!!o.contract}
                          disabled={busy || business.sellers.find((s) => s.id === o.sellers[0])?.refused}
                          onChange={(e) => {
                            if (
                              !e.target.checked &&
                              o.contract &&
                              !window.confirm(t("game.company.supply.breakContract"))
                            )
                              return;
                            edit(i, { contract: e.target.checked ? true : undefined } as never);
                          }}
                        />{" "}
                        {o.contract
                          ? t("game.company.supply.contractUntil", { day: o.contract.until })
                          : business.sellers.find((s) => s.id === o.sellers[0])?.kind === "farm"
                            ? t("game.company.supply.contractFine")
                            : t("game.company.supply.contract")}
                      </label>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="gm-muted">{t("game.company.supply.none")}</p>
      )}
      <div className="gm-proprow">
        <select
          value={adding}
          disabled={busy}
          aria-label={t("game.company.supply.pick")}
          onChange={(e) => setAdding(e.target.value)}
        >
          <option value="">{t("game.company.supply.pick")}</option>
          {goods
            .filter((item) => !orders.some((o) => o.item === item))
            .map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
        </select>
        <button
          type="button"
          className="gm-button is-small"
          disabled={busy || !adding}
          onClick={() => {
            const sellers = offering(adding).sort((a, b) => a.g.price - b.g.price);
            if (!sellers.length) return;
            save([
              ...orders,
              {
                item: adding,
                keep: 10,
                most: Math.ceil(sellers[0]!.g.price * 1.25),
                sellers: sellers.map((x) => x.s.id).slice(0, 4),
              },
            ]);
            setAdding("");
          }}
        >
          {t("game.company.supply.add")}
        </button>
      </div>
      {business.sellers.length ? (
        <>
          <h4 className="gm-bizhead">{t("game.company.supply.sellersTitle")}</h4>
          <div className="gm-bizgrid">
            {business.sellers.map((s) => (
              <div key={s.id} className="gm-bizbox">
                <h4>{sellerName(s.id)}</h4>
                {s.refused ? <p className="is-warn">{t("game.company.supply.refused")}</p> : null}
                <ul className="gm-bizlist">
                  {s.goods.map((g) => (
                    <li key={g.item}>
                      <span>{g.item}</span>
                      <strong>{worldHomeSaid(g.price, currency)}</strong>
                      <small>{t("game.company.supply.daily", { count: g.daily })}</small>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
/** The animals a building keeps: one card per kind of pen with how full it is, the herds in it and what they
 *  wait to give; then the market's animals and new pens. */
function CompanyAnimals({
  buildingId,
  view,
  busy,
  beyond,
  send,
}: {
  buildingId: string;
  view: CompanyView;
  busy: boolean;
  beyond: (price: number) => boolean;
  send: Send;
}) {
  const { t } = useSettingWords();
  const stock = view.livestock;
  const here = stock?.buildings.find((b) => b.buildingId === buildingId);
  const [count, setCount] = useState(1);
  if (!stock || !here || (!here.owned && !here.herds.length)) return null;
  const currency = view.company.currency;
  const penOf = (kind: string) => stock.market.find((m) => m.kind === kind)?.pen;
  const holds = (pen: string) => (here.pens[pen] ?? 0) * (stock.pens.find((p) => p.pen === pen)?.holds ?? 0);
  const used = (pen: string) => here.herds.filter((h) => penOf(h.kind) === pen).reduce((s, h) => s + h.count, 0);
  const room = (pen: string) => holds(pen) - used(pen);
  const kept = stock.pens.filter((p) => (here.pens[p.pen] ?? 0) > 0 || here.herds.some((h) => penOf(h.kind) === p.pen));
  return (
    <div className="gm-bizanimals">
      <p className="gm-muted">{t("game.company.animals.hint")}</p>
      {kept.length ? (
        <div className="gm-bizgrid">
          {kept.map((p) => {
            const herds = here.herds.filter((h) => penOf(h.kind) === p.pen);
            const size = holds(p.pen);
            const full = used(p.pen);
            return (
              <div key={p.pen} className="gm-bizbox gm-pencard">
                <h4>
                  {t(`game.company.animals.penName.${p.pen}`)}
                  {(here.pens[p.pen] ?? 0) > 1 ? ` ×${here.pens[p.pen]}` : ""}
                </h4>
                <div className="gm-meter">
                  <div className="gm-meterhead">
                    <span>{t("game.company.animals.animalsIn", { count: full })}</span>
                    <span>{t("game.company.animals.room", { count: size })}</span>
                  </div>
                  <div
                    className="gm-meterbar"
                    role="meter"
                    aria-label={t("game.company.animals.roomUsed")}
                    aria-valuemin={0}
                    aria-valuemax={Math.max(size, full)}
                    aria-valuenow={full}
                  >
                    <span style={{ width: `${size ? Math.min(100, Math.round((100 * full) / size)) : 100}%` }} />
                  </div>
                </div>
                {herds.map((h) => {
                  const waiting = Object.entries(h.ready ?? {}).filter(([, n]) => n >= 1);
                  const trouble = h.sick
                    ? t("game.company.animals.sick")
                    : (h.hungry ?? 0) > 0
                      ? t("game.company.animals.hungry")
                      : null;
                  return (
                    <div key={h.kind} className="gm-herd">
                      <div className="gm-herdhead">
                        <strong className="gm-propname">
                          {t(`game.company.animals.kind.${h.kind}`, { count: h.count })}
                        </strong>
                        <span className={trouble ? "is-warn" : "is-good"}>
                          {trouble ?? t("game.company.animals.well")}
                        </span>
                      </div>
                      {waiting.length ? (
                        <p className="gm-herdready">
                          {t("game.company.animals.waiting", {
                            goods: waiting.map(([good, n]) => `${good} (${Math.floor(n)})`).join(", "),
                          })}
                        </p>
                      ) : null}
                      <div className="gm-dishbuttons">
                        <button
                          type="button"
                          className="gm-button is-small"
                          disabled={busy || h.count < count}
                          onClick={() => send({ action: "herd", buildingId, op: "sell", kind: h.kind, count })}
                        >
                          {t("game.company.animals.sell", { count })}
                        </button>
                        {stock.market.find((m) => m.kind === h.kind)?.butcher ? (
                          <button
                            type="button"
                            className="gm-button is-small"
                            disabled={busy || h.count < count}
                            onClick={() => send({ action: "herd", buildingId, op: "butcher", kind: h.kind, count })}
                          >
                            {t("game.company.animals.butcher", { count })}
                          </button>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      ) : null}
      <div className="gm-bizbar">
        <label>
          {t("game.company.animals.count")}{" "}
          <input
            type="number"
            min={1}
            max={100}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(100, Math.floor(Number(e.target.value) || 1))))}
          />
        </label>
      </div>
      {stock.market.length ? (
        <>
          <h4 className="gm-bizhead">{t("game.company.animals.buyTitle")}</h4>
          <div className="gm-proprow">
            {stock.market.map((m) => (
              <button
                key={m.kind}
                type="button"
                className="gm-button is-small"
                disabled={busy || room(m.pen) < count || beyond(m.price * count)}
                title={room(m.pen) < count ? t("game.company.reason.needs_pen") : undefined}
                onClick={() => send({ action: "herd", buildingId, op: "buy", kind: m.kind, count })}
              >
                {t("game.company.animals.buy", {
                  animal: t(`game.company.animals.kind.${m.kind}`, { count }),
                  price: worldHomeSaid(m.price * count, currency),
                })}
              </button>
            ))}
          </div>
        </>
      ) : null}
      {here.owned ? (
        <>
          <h4 className="gm-bizhead">{t("game.company.animals.buildTitle")}</h4>
          <div className="gm-bizgrid is-small">
            {stock.pens.map((p) => (
              <div key={p.pen} className="gm-bizbox">
                <h4>{t(`game.company.animals.penName.${p.pen}`)}</h4>
                <p>
                  {(() => {
                    const animals = stock.market
                      .filter((m) => m.pen === p.pen)
                      .map((m) => t(`game.company.animals.kind.${m.kind}`, { count: 2 }).replace(/^2\s*/, ""))
                      .join(", ");
                    return animals
                      ? t("game.company.animals.penFor", { animals, holds: p.holds })
                      : t("game.company.animals.penHolds", { holds: p.holds });
                  })()}
                  {here.pens[p.pen] ? ` ${t("game.company.animals.built", { count: here.pens[p.pen] })}` : ""}
                </p>
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={busy || beyond(p.price)}
                  onClick={() => send({ action: "pen", buildingId, pen: p.pen })}
                >
                  {t("game.company.animals.build", { price: worldHomeSaid(p.price, currency) })}
                </button>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
const isGrowth = (what: string): what is CompanyGrowth => (COMPANY_GROWTH as readonly string[]).includes(what);
const keyPart = (value: string | undefined) => (value ?? "unknown").replaceAll("-", "_");
export function GameCompanyProperty() {
  const chatId = useGameModeStore((s) => s.activeSessionChatId);
  return chatId ? <CompanyProperty key={chatId} chatId={chatId} /> : null;
}
function CompanyProperty({ chatId }: { chatId: string }) {
  const { t } = useSettingWords();
  const { data, error, isPending, refetch, change } = useGameCompany(chatId);
  const { data: named } = useChat(chatId);
  const { data: overworld } = useOverworld(chatId, null, true);
  const purse = overworld?.supplyPurse?.value;
  const beyond = (price: number) => purse !== undefined && purse < price;
  const send = (action: Record<string, unknown>) => change.mutate(action);
  const homeEnd = useEndHome(chatId);
  const reason = change.error instanceof ApiError ? (change.error.payload as { reason?: string })?.reason : undefined;
  return (
    <section id="game-company" className="gm-prop" aria-label={t("game.company.title")}>
      <h3>{gameCompanyName(named?.metadata) || t("game.company.title")}</h3>
      {isPending ? <p role="status">{t("game.company.loading")}</p> : null}
      {error ? (
        <p role="alert">
          {t("game.company.failed")}{" "}
          <button type="button" className="gm-button is-small" onClick={() => void refetch()}>
            {t("game.hiring.retry")}
          </button>
        </p>
      ) : null}
      {change.error ? (
        // the button may be far down the page
        <p key={change.submittedAt} role="alert" ref={(told) => told?.scrollIntoView({ block: "nearest" })}>
          {reason === "needs-tool" && data
            ? companyReasonWords(t, data, reason, [
                ...new Set(Object.values(data.gather ?? {}).flatMap((g) => g.tools)),
              ])
            : t(`game.company.reason.${keyPart(reason)}`, { defaultValue: t("game.company.failed") })}
        </p>
      ) : null}
      {/* beside the place, so nothing below moves under the pointer between two clicks */}
      <p className="gm-proprow">
        <span>{data?.placeName ? t("game.company.partyAt", { place: data.placeName }) : null}</span>
        <small role="status">{change.isSuccess ? t("game.company.saved") : null}</small>
      </p>
      {data ? (
        <>
          {data.reserves.map((r) => (
            <Reserve key={r.id} reserve={r} view={data} send={send} busy={change.isPending || !!data.reason} />
          ))}
          {data.reason ? (
            <p>{t(`game.company.reason.${keyPart(data.reason)}`, { defaultValue: t("game.company.failed") })}</p>
          ) : (
            <fieldset disabled={change.isPending}>
              <legend>{t("game.company.property")}</legend>
              <details className="gm-propcard" open={!companyCapacity(data.company, data.placeId)}>
                <summary>{t("game.company.section.property")}</summary>
                {overworld?.supplyPurse ? (
                  <p className="gm-muted">{t("game.company.purse", { money: overworld.supplyPurse.said })}</p>
                ) : null}
                {data.offers
                  .filter(
                    (o) =>
                      !companyBuildingsHere(data.company, data.placeId).some(
                        (b) => b.words === (o.words ?? `${o.kind} on the market street`),
                      ),
                  )
                  .map((o) => (
                    <div key={o.kind} className="gm-proprow">
                      <span>
                        {t(`game.company.building.${keyPart(o.kind)}`)}
                        {o.tax ? (
                          <small>
                            {t("game.company.taxOffer", { tax: worldHomeSaid(o.tax, data.company.currency) })}
                          </small>
                        ) : null}
                      </span>
                      <button
                        type="button"
                        className="gm-button is-small"
                        disabled={beyond(o.price)}
                        onClick={() => send({ action: "acquire", kind: o.kind, how: "bought" })}
                      >
                        {t("game.company.buy", { price: worldHomeSaid(o.price, data.company.currency) })}
                      </button>
                      <button
                        type="button"
                        className="gm-button is-small"
                        aria-label={t("game.company.rentNamed", {
                          kind: t(`game.company.building.${keyPart(o.kind)}`),
                          price: worldHomeSaid(o.rent, data.company.currency),
                        })}
                        disabled={beyond(o.rent)}
                        onClick={() => send({ action: "acquire", kind: o.kind, how: "rented" })}
                      >
                        {t("game.company.rent", { price: worldHomeSaid(o.rent, data.company.currency) })}
                      </button>
                    </div>
                  ))}
              </details>
              <details className="gm-propcard">
                <summary>{t("game.company.section.carts")}</summary>
                <div>
                  <p>
                    {t("game.company.carts", {
                      count: companyCartsHere(data.company, data.placeId).filter((cart) => !cart.trip).length,
                      capacity: COMPANY_CART_CAPACITY,
                    })}
                  </p>
                  {data.cart ? (
                    <button
                      type="button"
                      className="gm-button is-small"
                      disabled={beyond(data.cart)}
                      onClick={() => send({ action: "cart" })}
                    >
                      {t("game.company.buyCart", { price: worldHomeSaid(data.cart, data.company.currency) })}
                    </button>
                  ) : null}
                  <p>
                    {data.company.permits?.[data.placeId]
                      ? t("game.company.permitUntil", { day: data.company.permits[data.placeId]!.until })
                      : t("game.company.noPermit")}
                  </p>
                  <div className="gm-proprow">
                    {(data.permits ?? []).map((p) => (
                      <button
                        type="button"
                        key={p.length}
                        className="gm-button is-small"
                        onClick={() => send({ action: "permit", length: p.length })}
                      >
                        {t(`game.company.permit.${p.length}`, { price: worldHomeSaid(p.price, data.company.currency) })}
                      </button>
                    ))}
                  </div>
                  {companyCartsHere(data.company, data.placeId)
                    .filter((c) => !c.trip)
                    .map((c) => (
                      <SendCart key={c.id} cart={c} view={data} send={send} />
                    ))}
                  {(data.company.carts ?? [])
                    .filter((c) => c.trip)
                    .map((c) => (
                      <p key={c.id}>
                        {t("game.company.cartOnRoad", {
                          cart: c.words,
                          to: c.trip!.toName,
                          day: Math.floor(c.trip!.arrive / 1440),
                        })}
                      </p>
                    ))}
                </div>
              </details>
              {companyBuildingsHere(data.company, data.placeId).map((b) => (
                <div key={companyBuildingId(b)} className="gm-propcard">
                  <p className="gm-propname">
                    {b.words[0]?.toLocaleUpperCase()}
                    {b.words.slice(1)} ·{" "}
                    {/* a rented one says its rent and when it is next due (Sonnet company playtest, 2026-12-23) */}
                    {companyRented(b) && !b.lapsed && b.rentPerMonth > 0
                      ? t("game.overview.rent", {
                          price: worldHomeSaid(b.rentPerMonth, data.company.currency),
                          day: b.nextRentDay,
                        })
                      : t(`game.company.tenure.${b.how}`)}
                  </p>
                  {b.how === "provided" ? (
                    <p>
                      {b.duty
                        ? t("game.company.providedFor", { group: b.by ?? "", duty: b.duty })
                        : t("game.company.providedBy", { group: b.by ?? "" })}{" "}
                      {b.duty && data.day !== undefined
                        ? t(`game.company.duty.${worldHomeDuty(b, data.day) ?? "quiet"}`)
                        : null}
                    </p>
                  ) : null}
                  {companyTaxed(b) ? (
                    <p>
                      {t("game.company.tax", {
                        tax: worldHomeSaid(b.tax.perMonth, data.company.currency),
                        town: b.tax.townName,
                        day: b.tax.nextDay,
                      })}
                    </p>
                  ) : null}
                  {companyTaxed(b) && b.tax.owed ? (
                    <p>
                      {t("game.company.taxOwed", {
                        owed: worldHomeSaid(b.tax.owed, data.company.currency),
                        town: b.tax.townName,
                      })}
                    </p>
                  ) : null}
                  <p>
                    {t("game.company.stations", {
                      stations: b.stations.map((s) => stationWords(t, data, s)).join(", ") || t("game.company.none"),
                    })}
                  </p>
                  <CompanyBuildingGrowth building={b} view={data} busy={change.isPending} beyond={beyond} send={send} />
                  <CompanyBusiness building={b} view={data} busy={change.isPending} send={send} />
                  <CompanyBusinessBook building={b} view={data} busy={change.isPending} beyond={beyond} send={send} />
                  {b.upgrades ? (
                    <p>
                      {[
                        b.upgrades.beds ? t("game.company.moreBeds", { count: 2 * b.upgrades.beds }) : null,
                        b.upgrades.store ? t("game.company.moreStore", { percent: 50 * b.upgrades.store }) : null,
                        b.upgrades.defence ? t(`game.company.defence.step${b.upgrades.defence}`) : null,
                        b.upgrades.comfort ? t(`game.company.comfort.step${b.upgrades.comfort}`) : null,
                        ...(b.upgrades.fine ?? []).map((s) =>
                          t("game.company.fineStation", { station: stationWords(t, data, s) }),
                        ),
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  ) : null}
                  <details>
                    <summary>{t("game.company.section.improveNamed", { building: b.words })}</summary>
                    {overworld?.supplyPurse &&
                    [...data.stations, ...(data.upgrades ?? [])].some((u) => beyond(u.price)) ? (
                      <small className="gm-muted">
                        {t("game.company.tooDear", { money: overworld.supplyPurse.said })}
                      </small>
                    ) : null}
                    <div className="gm-proprow">
                      {data.stations.map((s) =>
                        b.stations.includes(s.kind) ? (
                          // stays in its place, so the next click doesn't land on something else
                          <p key={s.kind}>{t("game.company.installed", { station: s.words })}</p>
                        ) : (
                          <button
                            type="button"
                            key={s.kind}
                            className="gm-button is-small"
                            disabled={beyond(s.price)}
                            onClick={() =>
                              send({ action: "install", buildingId: companyBuildingId(b), station: s.kind })
                            }
                          >
                            {t("game.company.install", {
                              station: s.words,
                              price: worldHomeSaid(s.price, data.company.currency),
                            })}
                          </button>
                        ),
                      )}
                      {(data.upgrades ?? [])
                        .filter((u) => u.buildingId === companyBuildingId(b))
                        .map((u) => (
                          <button
                            type="button"
                            key={u.what}
                            className="gm-button is-small"
                            disabled={beyond(u.price)}
                            onClick={() => send({ action: "upgrade", buildingId: u.buildingId, what: u.what })}
                          >
                            {t(
                              isGrowth(u.what)
                                ? u.what === "beds" || u.what === "store"
                                  ? `game.company.upgrade.${u.what}`
                                  : `game.company.upgrade.${u.what}.step${(b.upgrades?.[u.what] ?? 0) + 1}`
                                : "game.company.upgrade.station",
                              {
                                price: worldHomeSaid(u.price, data.company.currency),
                                ...(isGrowth(u.what) ? {} : { station: stationWords(t, data, u.what) }),
                              },
                            )}
                          </button>
                        ))}
                    </div>
                  </details>
                  {b.kind === "stall" || b.kind === "storefront" || (b.kind === "home" && b.market) ? (
                    <label className="is-check">
                      <input
                        type="checkbox"
                        checked={b.shop}
                        onChange={(e) =>
                          send({ action: "shop", buildingId: companyBuildingId(b), enabled: e.target.checked })
                        }
                      />{" "}
                      {t("game.company.shop")}
                    </label>
                  ) : null}
                  <button
                    type="button"
                    className="gm-button is-small"
                    disabled={homeEnd.isPending}
                    onClick={() =>
                      void homeEnd.end(
                        {
                          words: b.words,
                          how: worldHomeIsTenancy(b) ? "left" : "sold",
                          provided: b.how === "provided",
                        },
                        () => void refetch(),
                      )
                    }
                  >
                    {t(
                      b.how === "provided"
                        ? "game.town3d.home.giveBack"
                        : b.how === "rented"
                          ? "game.town3d.home.giveUp"
                          : "game.town3d.home.sell",
                    )}
                  </button>
                </div>
              ))}
              {data.beds?.all ? <p>{t("game.company.beds", { free: data.beds.free, count: data.beds.all })}</p> : null}
              {companyCapacity(data.company, data.placeId) ? (
                <>
                  <Convoy key={data.placeId} view={data} send={send} />
                  <Orders
                    key={`orders:${data.placeId}`}
                    orders={data.company.stashes[data.placeId]?.orders ?? []}
                    save={(orders) => send({ action: "orders", placeId: data.placeId, orders })}
                  />
                </>
              ) : (
                <p>{t("game.company.noStash")}</p>
              )}
            </fieldset>
          )}
        </>
      ) : null}
    </section>
  );
}
function Reserve({
  reserve: r,
  view,
  send,
  busy,
}: {
  reserve: GameReserve;
  view: CompanyView;
  send: (action: Record<string, unknown>) => void;
  busy: boolean;
}) {
  const { t } = useSettingWords();
  const savedJob = view.company.members[r.id]?.job;
  const state = view.company.members[r.id];
  const placeId = r.post.kind === "place" ? r.post.placeId : undefined;
  const craft = companyCraftHere(view, placeId);
  const [recipe, setRecipe] = useState(
    savedJob?.kind === "craft" ? (savedJob.recipe ?? "") : (craft.first?.recipe ?? ""),
  );
  const selected = craft.recipes.find((one) => one.id === recipe);
  const buildings = placeId ? companyBuildingsHere(view.company, placeId) : [];
  // each worker's block set off from the next (Sonnet company playtest, 2026-12-23: they ran together)
  return (
    <div className="gm-propcard">
      <p className="gm-propname">
        {r.name} ·{" "}
        {state?.captive
          ? t("game.company.heldAt", { place: state.captive.name })
          : placeId
            ? (view.placeNames[placeId] ?? placeId)
            : t("game.company.camp")}{" "}
        · {t(state?.hungry ? (placeId ? "game.company.hungryHint" : "game.company.hungry") : "game.company.fed")}
        {state?.thirsty ? t("game.company.thirstySuffix") : ""}
      </p>
      <p>
        {t("game.company.stations", {
          stations:
            buildings
              .flatMap((b) => b.stations)
              .map((s) => stationWords(t, view, s))
              .join(", ") || t("game.company.none"),
        })}{" "}
        · {t(placeId && companyHasShop(view.company, placeId) ? "game.company.hasShop" : "game.company.noShop")}
      </p>
      <p>
        {state?.jobStopped
          ? t("game.company.jobStopped", {
              reason: companyReasonWords(t, view, state.jobStopped, view.gather?.[r.id]?.tools),
            })
          : t("game.company.jobRuns")}
      </p>
      {/* only a crafter has a recipe to pick (Sonnet company playtest, 2026-12-23: every worker showed one) */}
      {savedJob?.kind === "craft" ? (
        <label>
          {t("game.company.recipe")}{" "}
          <select aria-label={t("game.company.recipe")} value={recipe} onChange={(e) => setRecipe(e.target.value)}>
            {craft.menu ? <option value="">{t("game.company.followMenu")}</option> : null}
            {craft.recipes.map((one) => (
              <option key={one.id} value={one.id}>
                {one.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      {savedJob?.kind === "gather" && view.gather?.[r.id]?.items?.length ? (
        <label>
          {t("game.company.gatherWhat")}{" "}
          <select
            aria-label={t("game.company.gatherWhat")}
            disabled={busy}
            value={savedJob.item ?? ""}
            onChange={(e) =>
              send({
                action: "job",
                memberId: r.id,
                job: { kind: "gather", ...(e.target.value ? { item: e.target.value } : {}) },
              })
            }
          >
            <option value="">{t("game.company.gatherAny")}</option>
            {companyGatherChoices(view, r.id, savedJob.item).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        {t("game.company.job")}{" "}
        <select
          aria-label={t("game.company.job")}
          disabled={busy}
          value={state?.job?.kind ?? "rest"}
          onChange={(e) =>
            send({
              action: "job",
              memberId: r.id,
              job:
                e.target.value === "craft"
                  ? selected
                    ? { kind: "craft", station: selected.station, recipe }
                    : craft.first
                  : { kind: e.target.value },
            })
          }
        >
          {(["gather", "farm", "tend", "craft", "sell", "serve", "work", "rest", "guard", "repair"] as const)
            .filter((kind) => kind !== "repair" || !!view.ships)
            .map((kind) => {
              const reason =
                (kind === "craft" ? craft.reason : companyJobReason(view.company, placeId, { kind })) ??
                (kind === "gather" ? view.gather?.[r.id]?.reason : undefined);
              return (
                <option key={kind} value={kind} disabled={!!reason}>
                  {reason
                    ? t("game.company.jobReason", {
                        job: t(`game.company.job.${kind}`),
                        reason: companyReasonWords(t, view, reason, view.gather?.[r.id]?.tools),
                      })
                    : t(`game.company.job.${kind}`)}
                </option>
              );
            })}
        </select>
      </label>
      {savedJob?.kind === "craft" ? (
        <button
          type="button"
          className="gm-button is-small"
          disabled={
            busy ||
            (selected
              ? !!companyJobReason(view.company, placeId, { kind: "craft", station: selected.station })
              : !(recipe === "" && craft.menu))
          }
          onClick={() =>
            selected
              ? send({ action: "job", memberId: r.id, job: { kind: "craft", recipe, station: selected.station } })
              : craft.menu && send({ action: "job", memberId: r.id, job: { kind: "craft", station: craft.menu } })
          }
        >
          {t("game.company.saveCraft")}
        </button>
      ) : null}
      {r.post.kind === "camp" && companyCapacity(view.company, view.placeId) > 0 ? (
        <button
          type="button"
          className="gm-button is-small"
          disabled={busy || !view.beds?.free}
          title={view.beds?.free ? undefined : t("game.company.reason.no_bed")}
          onClick={() => send({ action: "post", memberId: r.id, placeId: view.placeId })}
        >
          {t("game.company.post")}
        </button>
      ) : null}
      {r.post.kind === "camp" && companyCapacity(view.company, view.placeId) > 0 && !view.beds?.free ? (
        <small className="gm-muted">{t("game.company.reason.no_bed")}</small>
      ) : null}
    </div>
  );
}
function SendCart({
  cart,
  view,
  send,
}: {
  cart: { id: string; words: string; ship?: { id: string } };
  view: CompanyView;
  send: (action: Record<string, unknown>) => void;
}) {
  const { t } = useSettingWords();
  // a ship sailing for the trade goes port to port by sea (ships/trade.ts)
  const destinations = cart.ship ? view.seaDestinations : view.destinations;
  const [to, setTo] = useState(destinations?.[0]?.id ?? "");
  const [members, setMembers] = useState<string[]>([]);
  const [hired, setHired] = useState(0);
  const here = view.reserves.filter((r) => r.post.kind === "place" && r.post.placeId === view.placeId);
  const dest = destinations?.find((d) => d.id === to);
  const days = dest?.days ?? 1;
  // a seller needs that town's permit when the cart gets there
  const arrives = (view.day ?? 0) + days;
  const permitted = dest?.permitUntil != null && dest.permitUntil >= arrives;
  if (!destinations?.length) return null;
  return (
    <div className="gm-propsub">
      <label>
        {t("game.company.sendCart", { cart: cart.words })}{" "}
        <select
          aria-label={t("game.company.sendCart", { cart: cart.words })}
          value={to}
          onChange={(e) => setTo(e.target.value)}
        >
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              {t("game.company.destinationDays", { name: d.name, days: d.days, count: d.days })}
            </option>
          ))}
        </select>
      </label>
      {dest?.wants?.length || dest?.plenty?.length ? (
        <p>
          {t("game.company.destinationTaste", {
            wants: dest.wants?.join(", ") || "—",
            plenty: dest.plenty?.join(", ") || "—",
          })}
        </p>
      ) : null}
      {dest?.permits?.length ? (
        <>
          <p role={permitted ? undefined : "note"}>
            {permitted
              ? t("game.company.destinationPermit", { name: dest.name, day: dest.permitUntil })
              : t(
                  dest.permitUntil == null ? "game.company.destinationNoPermit" : "game.company.destinationPermitShort",
                  {
                    name: dest.name,
                    day: dest.permitUntil,
                    arrive: arrives,
                  },
                )}
          </p>
          <div className="gm-proprow">
            {dest.permits.map((p) => (
              <button
                type="button"
                key={p.length}
                className="gm-button is-small"
                onClick={() => send({ action: "permit", length: p.length, townId: dest.id })}
              >
                {t("game.company.permitIn", {
                  name: dest.name,
                  permit: t(`game.company.permit.${p.length}`, {
                    price: worldHomeSaid(p.price, view.company.currency),
                  }),
                })}
              </button>
            ))}
          </div>
        </>
      ) : null}
      {here.map((r) => (
        <label key={r.id} className="is-check">
          <input
            type="checkbox"
            checked={members.includes(r.id)}
            disabled={!members.includes(r.id) && members.length >= 3}
            onChange={(e) => setMembers(e.target.checked ? [...members, r.id] : members.filter((one) => one !== r.id))}
          />
          {r.name}
          {members.includes(r.id)
            ? t("game.company.role", {
                role: t(members.indexOf(r.id) === 0 ? "game.company.seller" : "game.company.guard"),
              })
            : null}
        </label>
      ))}
      <label>
        {t("game.company.hiredGuards", {
          price: view.guard ? worldHomeSaid(view.guard * days, view.company.currency) : "",
        })}{" "}
        <input
          type="number"
          min={0}
          max={3}
          value={hired}
          aria-label={t("game.company.hiredGuardsCount")}
          onChange={(e) => setHired(Math.max(0, Math.min(3, Number(e.target.value) || 0)))}
        />
      </label>
      {/* the road's danger beside the guards that answer it (Sonnet company playtest, 2026-12-23: an unguarded cart
          lost its load with no word of the risk) */}
      {(() => {
        const risk = companyCartRisk(
          days,
          Math.max(0, members.length - 1) + hired + (cart.ship ? SHIP_TRADE_GUARDS : 0),
        );
        const lost = Math.round(100 * risk.attacked * (1 - risk.foughtOff));
        return <p role="note">{t("game.company.cartRisk", { attacked: Math.round(100 * risk.attacked), lost })}</p>;
      })()}
      <button
        type="button"
        className="gm-button is-small"
        onClick={() => send({ action: "send-cart", cartId: cart.id, to, members, hired })}
      >
        {t("game.company.sendCartGo", { cart: cart.words })}
      </button>
    </div>
  );
}

function Convoy({ view, send }: { view: CompanyView; send: (action: Record<string, unknown>) => void }) {
  const { t } = useSettingWords();
  const [destination, setDestination] = useState("stash");
  const [amount, setAmount] = useState(1);
  // the player's own bag under the persona's name, not "Player" beside it as another person (Sonnet modern
  // supernatural playtest, 2026-12-23)
  const { data: chat } = useChat(useGameModeStore((s) => s.activeSessionChatId));
  const { data: persona } = usePersona(chat?.personaId ?? null, { inChat: true });
  const playerName = persona?.name || t("game.company.player");
  const stash = view.company.stashes[view.placeId];
  // The party's coins are put in with the store's own money control below, not stack by stack.
  const coins = new Set(view.company.currency.map((coin) => coin.item));
  const rows = [
    ...view.inventory
      .filter((s) => !s.item || !coins.has(s.item))
      .filter((s) => view.holders.some((h) => (h ?? "").toLowerCase() === (s.holder ?? "").toLowerCase()))
      .map((s) => ({ stack: s, from: { holder: s.holder } })),
    ...(stash?.items ?? []).map((s) => ({ stack: s, from: { stash: true } })),
  ];
  return (
    <div className="gm-propcard">
      <h3>
        {t("game.company.stash", {
          used: stash?.items.length ?? 0,
          capacity: companyCapacity(view.company, view.placeId),
          money: worldHomeSaid(stash?.money ?? 0, view.company.currency),
        })}
      </h3>
      <label>
        {t("game.company.destination")}{" "}
        <select
          aria-label={t("game.company.destination")}
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        >
          <option value="stash">{t("game.company.stashName")}</option>
          {/* the player is there without a name already, and may have a card under their own */}
          {view.holders.map((h, i) =>
            h?.toLowerCase() === playerName.toLowerCase() ? null : (
              <option key={i} value={`holder:${h ?? ""}`}>
                {h ?? playerName}
              </option>
            ),
          )}
        </select>
      </label>
      {/* what the party carries, then what the stash holds, each under its own head (Sonnet company playtest,
          2026-12-23: one mixed list, and the stash's Move buttons greyed with no hint) */}
      {destination === "stash" && !!stash?.items.length && (
        <p className="gm-muted">{t("game.company.stashTakeHint")}</p>
      )}
      {rows.map(({ stack, from }, i) => (
        <div key={`${stack.id}:${i}`} className="gm-proprow">
          {(i === 0 || ("stash" in from && !("stash" in rows[i - 1]!.from))) && (
            <h3>{"stash" in from ? t("game.company.stashName") : t("game.company.carriedHere")}</h3>
          )}
          <span>
            {t("game.company.stackLine", {
              name: stack.name,
              count: stack.quantity,
              holder: "stash" in from ? t("game.company.stashName") : (stack.holder ?? playerName),
            })}
          </span>{" "}
          {[1, 10, stack.quantity]
            .filter((count, n, all) => count <= stack.quantity && all.indexOf(count) === n)
            .map((count) => {
              const key = count === 1 ? "move" : count === stack.quantity ? "moveAll" : "moveSome";
              return (
                <button
                  key={count}
                  type="button"
                  className="gm-button is-small"
                  disabled={
                    !!stack.equipped ||
                    !!stack.bound ||
                    (destination === "stash"
                      ? "stash" in from
                      : !("stash" in from) && destination === `holder:${stack.holder ?? ""}`)
                  }
                  aria-label={t(`game.company.${key}Named`, { name: stack.name, count })}
                  onClick={() =>
                    send({
                      action: "convoy",
                      placeId: view.placeId,
                      stackId: stack.id,
                      count,
                      from,
                      to: destination === "stash" ? { stash: true } : { holder: destination.slice(7) || undefined },
                    })
                  }
                >
                  {t(`game.company.${key}`, { count })}
                </button>
              );
            })}
        </div>
      ))}
      {!!(stash?.items.length || stash?.money) && <p className="gm-muted">{t("game.company.theftHint")}</p>}
      <label>
        {t("game.company.moneyAmount")}{" "}
        <input
          type="number"
          min={1}
          max={100000000}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
      </label>
      <div className="gm-proprow">
        <button
          type="button"
          className="gm-button is-small"
          onClick={() => send({ action: "money", placeId: view.placeId, amount, deposit: true })}
        >
          {t("game.company.deposit")}
        </button>
        <button
          type="button"
          className="gm-button is-small"
          onClick={() => send({ action: "money", placeId: view.placeId, amount, deposit: false })}
        >
          {t("game.company.withdraw")}
        </button>
      </div>
    </div>
  );
}
function Orders({ orders, save }: { orders: CompanyOrder[]; save: (orders: CompanyOrder[]) => void }) {
  const { t } = useSettingWords();
  const [kind, setKind] = useState<CompanyOrder["kind"]>("keep");
  const [item, setItem] = useState("");
  const [count, setCount] = useState(1);
  const next = [
    ...orders.filter((o) => !(o.kind === kind && o.item.toLowerCase() === item.trim().toLowerCase())),
    { kind, item: item.trim(), count },
  ];
  return (
    <div className="gm-propcard">
      <h3>{t("game.company.orders")}</h3>
      {/* a sell order sits idle with nobody to carry it out (Sonnet company playtest, 2026-12-23: 25 days, nothing sold) */}
      {orders.some((o) => o.kind === "sell-over") && <p className="gm-muted">{t("game.company.ordersSeller")}</p>}
      {orders.map((o, i) => (
        <div key={`${keyPart(o.kind)}:${o.item}`} className="gm-proprow">
          <span>
            {t("game.company.orderLine", {
              order: t(`game.company.order.${keyPart(o.kind)}`),
              count: o.count,
              item: o.item,
            })}
          </span>
          <button
            type="button"
            className="gm-button is-small"
            onClick={() => {
              setKind(o.kind);
              setItem(o.item);
              setCount(o.count);
            }}
          >
            {t("game.company.edit")}
          </button>
          <button type="button" className="gm-button is-small" onClick={() => save(orders.filter((_, n) => n !== i))}>
            {t("game.company.remove")}
          </button>
        </div>
      ))}
      <label>
        {t("game.company.orderKind")}{" "}
        <select
          aria-label={t("game.company.orderKind")}
          value={kind}
          onChange={(e) => setKind(e.target.value as CompanyOrder["kind"])}
        >
          {(["keep", "sell-over", "protect"] as const).map((k) => (
            <option key={k} value={k}>
              {t(`game.company.order.${keyPart(k)}`)}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t("game.company.item")} <input value={item} maxLength={120} onChange={(e) => setItem(e.target.value)} />
      </label>
      <label>
        {t("game.company.count")}{" "}
        <input type="number" min={0} max={100000} value={count} onChange={(e) => setCount(Number(e.target.value))} />
      </label>
      <button
        type="button"
        className="gm-button is-small"
        disabled={!companyOrdersSchema.safeParse(next).success}
        onClick={() => save(next)}
      >
        {t("game.company.saveOrder")}
      </button>
    </div>
  );
}

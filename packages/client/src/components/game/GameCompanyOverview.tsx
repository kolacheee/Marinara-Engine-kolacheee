import { useState, type ReactNode } from "react";
import {
  GAME_COMPANY_NAME_MAX,
  gameCompanyName,
  companyBeds,
  companyBedsFree,
  companyBuildingsHere,
  companyCapacity,
  companyHasShop,
  companyRented,
  companyTaxed,
  companyThe,
  companyJobReason,
  worldHomeSaid,
  type CompanyJob,
  type GameReserve,
} from "@marinara-engine/shared";
import { useSettingWords } from "../../hooks/use-setting-words";
import { useChat } from "../../hooks/use-chats";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { ApiError } from "../../lib/api-client";
import { useGameCompany, type CompanyService, type CompanyView } from "../../hooks/use-game-company";
import { CompanyUnitPanel } from "./CompanyUnitPanel";
import { companyCraftHere, companyGatherChoices, companyReasonWords, stationWords } from "./company-words";
import { CompanyColors } from "./GearColors";
import { CompanionNotes } from "../overhaul/CompanionNotes";

const JOBS = ["rest", "gather", "farm", "tend", "craft", "sell", "serve", "work", "guard", "repair"] as const;

/** Whom the party serves: as what, for how much, what they want of it, and the way out. */
function InService({ chatId, services, view }: { chatId: string; services: CompanyService[]; view: CompanyView }) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const [leaving, setLeaving] = useState<string | null>(null);
  return (
    <section data-component="CompanyService">
      <h3 className="mb-1 font-semibold">{t("game.service.title")}</h3>
      <ul className="flex flex-col">
        {services.map((each) => (
          <li key={each.group} className="flex flex-col gap-1 border-t border-current/10 py-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span>{[each.group, each.rank ?? each.role].join(" · ")}</span>
              {leaving === each.group ? null : (
                <button type="button" className="gm-button" onClick={() => setLeaving(each.group)}>
                  {t("game.service.resign")}
                </button>
              )}
            </div>
            <p className="gm-muted text-sm">
              {[
                each.rank ? each.role : null,
                each.pay ? t("game.service.pay", { pay: each.pay }) : t("game.service.unpaid"),
                each.duty ? t("game.service.duty", { duty: each.duty }) : null,
                t("game.service.jobs", { count: each.jobs }),
                each.next === undefined
                  ? null
                  : each.next === 0
                    ? t("game.service.earned")
                    : t("game.service.next", { count: each.next }),
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <p className="text-sm">
              {each.state === "warned" || each.state === "cut" || each.state === "last" ? (
                <Trouble>{t(`game.service.state.${each.state}`)}</Trouble>
              ) : each.orders?.length ? null : (
                t(`game.service.state.${each.state}`)
              )}
            </p>
            {each.orders?.length ? (
              <ul className="gm-rows">
                {each.orders.map((order) => (
                  <li key={order.name}>
                    <span>{order.name}</span>
                    {order.days === undefined ? null : (
                      <small>
                        {order.days < 0
                          ? t("game.service.orderLate")
                          : t("game.service.orderDays", { count: order.days })}
                      </small>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
            <CompanyUnitPanel
              chatId={chatId}
              service={each}
              view={view}
              taken={services.some((other) => other.unit && other.group !== each.group)}
            />
            {leaving === each.group ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm">{t("game.service.sure", { group: each.group })}</span>
                <button
                  type="button"
                  className="gm-button"
                  disabled={change.isPending}
                  onClick={() =>
                    change.mutate({ action: "resign", group: each.group }, { onSuccess: () => setLeaving(null) })
                  }
                >
                  {t("game.service.resign")}
                </button>
                <button type="button" className="gm-button" onClick={() => setLeaving(null)}>
                  {t("game.service.stay")}
                </button>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

type Active = {
  /** Who walks with the player now, the player included; `movable` ones may be sent to the reserve. */
  active: Array<{ id: string; name: string; movable: boolean }>;
  /** Nobody can be sent to the reserve now. */
  locked: boolean;
  onRest: (id: string) => void;
};

/** The company's name, for the player to change. An empty one puts the plain words back. */
function CompanyName({ chatId, name, unit }: { chatId: string; name: string; unit?: string }) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const [draft, setDraft] = useState<string | null>(null);
  if (draft === null)
    return (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl [font-family:var(--gm-head)]">{name || unit || t("game.overview.title")}</h2>
        <button type="button" className="gm-button" onClick={() => setDraft(name)}>
          {t(name ? "game.overview.rename" : "game.overview.giveName")}
        </button>
      </div>
    );
  return (
    <form
      className="flex flex-wrap items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        change.mutate({ action: "rename", name: draft }, { onSuccess: () => setDraft(null) });
      }}
    >
      <label className="flex min-w-0 flex-1 basis-48 flex-col gap-1 text-sm">
        {t("game.overview.nameLabel")}
        <input
          autoFocus
          value={draft}
          maxLength={GAME_COMPANY_NAME_MAX}
          placeholder={t("game.overview.title")}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            // only the renaming is given up, not the page
            event.stopPropagation();
            setDraft(null);
          }}
          className="min-h-11 w-full rounded border border-current bg-transparent px-2 py-1"
        />
      </label>
      <button type="submit" className="gm-button is-primary" disabled={change.isPending}>
        {t("game.overview.nameSave")}
      </button>
      <button type="button" className="gm-button" onClick={() => setDraft(null)}>
        {t("game.overview.nameCancel")}
      </button>
      {change.error ? (
        <p role="alert" className="w-full">
          {t("game.company.failed")}
        </p>
      ) : null}
    </form>
  );
}

/** An attack the company's watch heard of, or one at the doors now: the player can stand against it. */
function Raid({ view, onSendTurn }: { view: CompanyView; onSendTurn?: (text: string) => void }) {
  const { t } = useSettingWords();
  const raid = view.company.raid;
  if (!raid || (!raid.here && !raid.heard)) return null;
  const building = view.company.buildings.find((each) => each.placeId === raid.placeId && !each.lapsed);
  const what = {
    who: raid.who,
    day: raid.day,
    building: building ? companyThe(building.words) : "",
    place: view.placeNames[raid.placeId] ?? "",
  };
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-2 rounded border border-current/30 p-2"
    >
      <p className="first-letter:uppercase">
        {t(raid.here ? "game.company.raidHere" : "game.company.raidComing", what)}
      </p>
      {raid.here ? (
        <button
          type="button"
          className="gm-button is-primary"
          disabled={!onSendTurn}
          onClick={() => {
            useGameMenuStore.getState().close();
            onSendTurn?.(t("game.company.raidTurn", what));
          }}
        >
          {t("game.company.raidDefend")}
        </button>
      ) : null}
    </div>
  );
}

/** Everyone in the company on one page (hookup plan, phase 9): where they are, what they do, what the company has there,
 *  and anything that has gone wrong. No model call. */
export function CompanyOverview({
  chatId,
  active,
  locked,
  onRest,
  onSendTurn,
}: { chatId: string; onSendTurn?: (text: string) => void } & Active) {
  const { t } = useSettingWords();
  const { data: view, error, change } = useGameCompany(chatId);
  const { data: chat } = useChat(chatId);
  if (error) return <p role="alert">{t("game.company.failed")}</p>;
  if (!view) return <p role="status">{t("game.company.loading")}</p>;
  const company = view.company;
  const companyName = gameCompanyName(chat?.metadata);
  const changeReason =
    change.error instanceof ApiError ? (change.error.payload as { reason?: string } | undefined)?.reason : undefined;
  const placeOf = (reserve: GameReserve) => (reserve.post.kind === "place" ? reserve.post.placeId : "");
  // the camp first, then every place with a building or somebody waiting
  const places = [
    ...new Set([
      ...(view.reserves.some((reserve) => !placeOf(reserve)) ? [""] : []),
      ...view.reserves.map(placeOf).filter(Boolean),
      ...company.buildings.map((building) => building.placeId),
    ]),
  ];
  return (
    <div className="flex flex-col gap-4">
      {/* why, not only that it failed (Sonnet company playtest, 2026-12-23: "could not be updated" for needs-place) */}
      {change.error ? (
        <p role="alert">
          {t(`game.company.reason.${(changeReason ?? "unknown").replaceAll("-", "_")}`, {
            defaultValue: t("game.company.failed"),
          })}
        </p>
      ) : null}
      <CompanyName key={companyName} chatId={chatId} name={companyName} unit={company.unit?.name} />
      <CompanyColors chatId={chatId} />
      {view.service?.length ? <InService chatId={chatId} services={view.service} view={view} /> : null}
      <Raid view={view} onSendTurn={onSendTurn} />
      <Summary view={view} />
      {/* The people walking along come first: a page called the company that named nobody read as broken. */}
      <section aria-label={t("game.overview.party")}>
        <h3 className="mb-1 font-semibold">{t("game.overview.party")}</h3>
        <ul className="flex flex-col">
          {active.map((member) => (
            <li
              key={member.id}
              className="flex flex-wrap items-center justify-between gap-2 border-t border-current/10 py-1.5"
            >
              <span>{member.name}</span>
              {member.movable ? (
                <button
                  type="button"
                  className="rounded border border-current px-2 py-1 text-sm disabled:opacity-50"
                  disabled={locked}
                  onClick={() => onRest(member.id)}
                >
                  {t("game.roster.rest")}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        {active.some((member) => member.movable) ? (
          <p className="text-xs opacity-70">{t("game.overview.partyHelp")}</p>
        ) : null}
      </section>
      {view.shipNames?.length ? (
        <section aria-label={t("game.overview.ships")}>
          <h3 className="mb-1 font-semibold">{t("game.overview.ships")}</h3>
          <p>{view.shipNames.join(", ")}</p>
        </section>
      ) : null}
      {!places.length && !view.shipNames?.length ? <p>{t("game.overview.empty")}</p> : null}
      {places.map((placeId) => (
        <section key={placeId} aria-label={placeId ? (view.placeNames[placeId] ?? placeId) : t("game.company.camp")}>
          <h3 className="mb-1 font-semibold">
            {placeId ? (view.placeNames[placeId] ?? placeId) : t("game.company.camp")}
          </h3>
          {placeId ? <Property view={view} placeId={placeId} /> : null}
          <ul className="flex flex-col">
            {view.reserves
              .filter((reserve) => placeOf(reserve) === placeId)
              .map((reserve) => (
                <Person
                  key={reserve.id}
                  view={view}
                  reserve={reserve}
                  metadata={chat?.metadata}
                  busy={change.isPending || !!view.reason}
                  onJob={(job) => change.mutate({ action: "job", memberId: reserve.id, job })}
                  ransoming={change.isPending || view.reason === "combat"}
                  onRansom={() => change.mutate({ action: "ransom", memberId: reserve.id })}
                />
              ))}
          </ul>
        </section>
      ))}
      {view.reason ? <p className="text-xs opacity-70">{t("game.overview.jobsWhere")}</p> : null}
    </div>
  );
}

/** The company's books on one line each (Sonnet company playtest, 2026-12-23: checking that the numbers add up took
 *  the Inventory, Party and Journal in turn): the party's purse, what rent and land tax take each month and when next,
 *  the carts and the trading permits. */
function Summary({ view }: { view: CompanyView }) {
  const { t } = useSettingWords();
  const { company } = view;
  const money = (amount: number) => worldHomeSaid(amount, company.currency);
  // every coin, not rounded to two kinds as a price is (Sonnet company playtest, 2026-12-23: 9 copper left out of
  // "2 gold 6 silver"), and carried up into the larger coins (then "1 gold 1 silver 188 copper" was hard to read)
  const total = view.inventory.reduce((sum, stack) => {
    const coin = company.currency.find((each) => (stack.item ? each.item === stack.item : each.name === stack.name));
    return sum + (coin ? coin.value * stack.quantity : 0);
  }, 0);
  let rest = total;
  const purse = [...company.currency]
    .filter((coin) => coin.value > 0)
    .sort((a, b) => b.value - a.value)
    .flatMap((coin) => {
      const count = Math.floor(rest / coin.value);
      rest -= count * coin.value;
      return count > 0 ? [worldHomeSaid(count * coin.value, [coin])] : [];
    })
    .join(" ");
  const kept = company.buildings.filter((building) => !building.lapsed);
  const monthly = kept.reduce(
    (sum, building) =>
      sum +
      (companyRented(building) ? building.rentPerMonth : 0) +
      (companyTaxed(building) ? building.tax.perMonth : 0),
    0,
  );
  const due = kept
    .flatMap((building) => [
      ...(companyRented(building) ? [building.nextRentDay] : []),
      ...(companyTaxed(building) ? [building.tax.nextDay] : []),
    ])
    .sort((a, b) => a - b)[0];
  // what falls due on that day, not the month's whole (Sonnet company playtest, 2026-12-23: "1 gold 2 silver ... next
  // due on day 69" when only the stall's 1 gold 1 silver was)
  const dueThen = kept.reduce(
    (sum, building) =>
      sum +
      (companyRented(building) && building.nextRentDay === due ? building.rentPerMonth : 0) +
      (companyTaxed(building) && building.tax.nextDay === due ? building.tax.perMonth : 0),
    0,
  );
  const carts = company.carts ?? [];
  const permits = Object.values(company.permits ?? {}).filter(
    (permit) => view.day === undefined || permit.until >= view.day,
  );
  return (
    <section aria-label={t("game.overview.books")} className="text-sm">
      <h3 className="mb-1 font-semibold">{t("game.overview.books")}</h3>
      <p>{t("game.overview.purse", { money: purse || t("game.overview.nothing") })}</p>
      {/* what came of the work, without looking through the journal (Sonnet village playtest, 2026-12-23) */}
      {company.lastWork ? <p>{t("game.overview.lastWork", company.lastWork)}</p> : null}
      <p>
        {monthly
          ? t("game.overview.monthly", { money: money(monthly), next: money(dueThen), day: due })
          : t("game.overview.monthlyNone")}
      </p>
      <p>
        {[
          carts.length
            ? t("game.overview.carts", { count: carts.length, away: carts.filter((cart) => cart.trip).length })
            : t("game.overview.cartsNone"),
          permits.length
            ? t("game.overview.permits", {
                list: permits.map((permit) => t("game.overview.permitUntil", permit)).join(", "),
              })
            : null,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
    </section>
  );
}

const Trouble = ({ children }: { children: ReactNode }) => (
  <span className="mr-2 text-xs font-medium text-amber-300">{children}</span>
);

function Property({ view, placeId }: { view: CompanyView; placeId: string }) {
  const { t } = useSettingWords();
  const { company } = view;
  const money = (amount: number) => worldHomeSaid(amount, company.currency);
  const stash = company.stashes[placeId];
  const capacity = companyCapacity(company, placeId);
  return (
    <div className="mb-1 text-sm opacity-90">
      {company.buildings
        .filter((building) => building.placeId === placeId)
        .map((building) => (
          <p key={building.words} className="first-letter:uppercase">
            {[
              building.words,
              // an ended rental says only that it ended (Sonnet company playtest, 2026-12-23)
              building.lapsed
                ? null
                : companyRented(building)
                  ? t("game.overview.rent", { price: money(building.rentPerMonth), day: building.nextRentDay })
                  : t(`game.company.tenure.${building.how}`),
              companyTaxed(building)
                ? t("game.overview.tax", {
                    tax: money(building.tax.perMonth),
                    day: building.tax.nextDay,
                  })
                : null,
              ...building.stations.map((station) => stationWords(t, view, station)),
            ]
              .filter(Boolean)
              .join(" · ")}{" "}
            {building.lapsed ? (
              <Trouble>{t(building.seized ? "game.overview.seized" : "game.overview.lapsed")}</Trouble>
            ) : companyTaxed(building) && building.tax.owed ? (
              <Trouble>
                {t("game.company.taxOwed", { owed: money(building.tax.owed), town: building.tax.townName })}
              </Trouble>
            ) : building.warnedDay !== undefined ? (
              <Trouble>{t("game.overview.rentUnpaid")}</Trouble>
            ) : null}
          </p>
        ))}
      {companyBuildingsHere(company, placeId).length ? (
        <p>
          {[
            t("game.overview.store", { used: stash?.items.length ?? 0, capacity }),
            t("game.company.beds", {
              free: companyBedsFree(company, view.reserves, placeId),
              count: companyBeds(company, placeId),
            }),
            stash?.money ? money(stash.money) : null,
            companyHasShop(company, placeId) ? t("game.company.hasShop") : null,
          ]
            .filter(Boolean)
            .join(" · ")}{" "}
          {stash && stash.items.length >= capacity ? <Trouble>{t("game.company.reason.stash_full")}</Trouble> : null}
        </p>
      ) : null}
    </div>
  );
}

function Person({
  view,
  reserve,
  metadata,
  busy,
  onJob,
  ransoming,
  onRansom,
}: {
  view: CompanyView;
  reserve: GameReserve;
  metadata: Record<string, unknown> | undefined;
  busy: boolean;
  onJob: (job: CompanyJob) => void;
  ransoming: boolean;
  onRansom: () => void;
}) {
  const { t } = useSettingWords();
  const { company } = view;
  const placeId = reserve.post.kind === "place" ? reserve.post.placeId : undefined;
  const state = company.members[reserve.id];
  const craft = companyCraftHere(view, placeId);
  const recipes = craft.recipes;
  const crafting = state?.job?.kind === "craft" ? state.job : null;
  // a crafting job is always for a recipe the stations here can make: the first, until another is picked
  const jobFor = (kind: (typeof JOBS)[number]): CompanyJob | undefined =>
    kind !== "craft" ? { kind } : (crafting ?? craft.first);
  const hurt = (reserve.card?.marinaraVitals as { hpLost?: unknown } | undefined)?.hpLost;
  // someone sent with a cart is on its road: no job or hunger at the post they left (Sonnet company playtest,
  // 2026-12-23: the rider still read as working at the stall, hungry, after a reload)
  const trip = (company.carts ?? []).find((cart) => cart.trip?.members.includes(reserve.id))?.trip;
  const orders = company.unit?.orders?.members.includes(reserve.id) ? company.unit.orders : undefined;
  const out = !!trip || !!orders;
  const trouble = orders
    ? [t("game.roster.onOrders", { day: orders.until })]
    : trip
      ? [t("game.roster.onRoad", { place: trip.toName, day: Math.floor(trip.arrive / 1440) })]
      : [
          // where to put the food, not only that there is none (playtest, 2026-12-23)
          state?.hungry ? t(reserve.post?.kind === "place" ? "game.company.hungryHint" : "game.company.hungry") : null,
          state?.thirsty ? t("game.company.thirsty") : null,
          state?.wagesOwed
            ? t("game.overview.owed", { price: worldHomeSaid(state.wagesOwed, company.currency) })
            : null,
          state?.jobStopped
            ? t("game.company.jobStopped", {
                reason: companyReasonWords(t, view, state.jobStopped, view.gather?.[reserve.id]?.tools),
              })
            : null,
          typeof hurt === "number" && hurt > 0 ? t("game.roster.hurt", { count: Math.round(hurt) }) : null,
          state?.captive
            ? t("game.company.captive", {
                place: state.captive.name,
                price: worldHomeSaid(state.captive.ransom, company.currency),
              })
            : null,
        ].filter(Boolean);
  const freeHere = !!state?.captive && state.captive.placeId === view.heldHere;
  return (
    // two columns, so a long note wraps beside the job instead of pushing it onto a line of its own (Sonnet company
    // playtest, 2026-12-23)
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 border-t border-current/10 py-1.5">
      <span className="flex min-w-0 flex-col">
        <span>{reserve.name}</span>
        <CompanionNotes name={reserve.name} metadata={metadata} />
        {trouble.length ? <Trouble>{trouble.join(" · ")}</Trouble> : null}
      </span>
      <span className="flex max-w-[14rem] flex-col items-end gap-1 text-sm">
        {freeHere ? (
          <button
            type="button"
            className="rounded border border-current px-2 py-1 text-sm"
            disabled={ransoming}
            onClick={onRansom}
          >
            {t("game.company.payRansom", { price: worldHomeSaid(state!.captive!.ransom, company.currency) })}
          </button>
        ) : null}
        {crafting && !out ? (
          <select
            className="max-w-full rounded border border-current bg-transparent p-1 text-sm"
            aria-label={t("game.overview.recipeOf", { name: reserve.name })}
            disabled={busy}
            value={crafting.recipe ?? ""}
            onChange={(event) => {
              const picked = recipes.find((each) => each.id === event.target.value);
              if (picked) onJob({ kind: "craft", station: picked.station, recipe: picked.id });
            }}
          >
            {recipes.map((each) => (
              <option key={each.id} value={each.id}>
                {each.name}
              </option>
            ))}
          </select>
        ) : null}
        {state?.job?.kind === "gather" && !out && view.gather?.[reserve.id]?.items?.length ? (
          <select
            className="max-w-full rounded border border-current bg-transparent p-1 text-sm"
            aria-label={t("game.overview.gathersOf", { name: reserve.name })}
            disabled={busy}
            value={state.job.item ?? ""}
            onChange={(event) => onJob({ kind: "gather", ...(event.target.value ? { item: event.target.value } : {}) })}
          >
            <option value="">{t("game.company.gatherAny")}</option>
            {companyGatherChoices(view, reserve.id, state.job.item).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        ) : null}
        {out ? null : (
          <select
            className="max-w-full rounded border border-current bg-transparent p-1 text-sm"
            aria-label={t("game.overview.jobOf", { name: reserve.name })}
            disabled={busy}
            value={state?.job?.kind ?? "rest"}
            onChange={(event) => {
              const job = jobFor(event.target.value as (typeof JOBS)[number]);
              if (job) onJob(job);
            }}
          >
            {JOBS.filter((kind) => kind !== "repair" || !!view.ships).map((kind) => {
              // the same reasons as the Party tab's list, said beside the job (playtest, 2026-12-23)
              const job = jobFor(kind);
              const reason =
                (job ? companyJobReason(company, placeId, job) : craft.reason) ??
                (kind === "gather" ? view.gather?.[reserve.id]?.reason : undefined);
              return (
                <option key={kind} value={kind} disabled={!!reason}>
                  {reason
                    ? t("game.company.jobReason", {
                        job: t(`game.company.job.${kind}`),
                        reason: companyReasonWords(t, view, reason, view.gather?.[reserve.id]?.tools),
                      })
                    : t(`game.company.job.${kind}`)}
                </option>
              );
            })}
          </select>
        )}
      </span>
    </li>
  );
}

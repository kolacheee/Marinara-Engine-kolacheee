// The shop window (mockups "Game Mode UI", approved 2026-12-23): what is for sale or can be sold on the left, the picked
// one with its price and how many on the right. The same at a counter or stall in town and from a town's card on the map.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Coins, Minus, Plus, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { worldHomeSaid } from "@marinara-engine/shared";
import { useBackDismiss } from "../../hooks/use-back-dismiss";
import type { OverworldState } from "../../hooks/use-game";
import { stepFocus } from "../../hooks/use-game-keys";
import { useOverlayFocus } from "../../hooks/use-overlay-focus";
import { cn } from "../../lib/utils";
import { Tabs } from "../ui/Tabs";
import { Key } from "./menu/parts";

const MOST = 500;

const FOOD_SHOP =
  /\b(bak\w+|butcher\w*|shambles|fish\w*|grocer\w*|provision\w*|deli|dairy|greengrocer\w*|food|protein|ration\w*|confection\w*|noodle\w*)\b/iu;
const TOOL_SHOP = /\b(hardware|iron\w*|smith\w*|tools?)\b/iu;
const CORNER_SHOP = /\b(convenience|corner)\b/iu;
const CLOTH_SHOP =
  /\b(silk|tailor\w*|seamstress\w*|cloth\w*|drap\w*|fabric\w*|fashion|mercer\w*|rag|weav\w*|synth-fabric|tanner\w*|leather)\b/iu;
const LIGHT_SHOP = /\b(chandler\w*|candle\w*|lamps?|lanterns?)\b/iu;
const ODD_SHOP = /\b(flowers?|florist\w*|toys?|puppets?|dolls?|gifts?|souvenirs?)\b/iu;
const ARMS_SHOP =
  /\b(weapon\w*|arms|armou?r\w*|guns?|gunsmith\w*|swords?\w*|blades?|fletcher\w*|bowyer\w*|cutler\w*|surplus)\b/iu;
const REMEDY_SHOP =
  /\b(apothecar\w*|pharmac\w*|herbal\w*|drug\w*|clinic|medic\w*|alchem\w*|chemist\w*|physician\w*)\b/iu;
const CHARM_SHOP = /\b(gold\w*|silver\w*|jewel\w*|chrome|occult|curio\w*|pawn\w*|antique\w*|charms?)\b/iu;
const SHOE_SHOP = /\b(cordwain\w*|shoe\w*|boots?|cobbler\w*)\b/iu;
/** Trades that sell nothing a traveller needs. They still buy. */
const OTHER_TRADE = /\b(cooper\w*)\b/iu;
/** Where vehicles are sold: a stall sold a starship (Sonnet space playtest, 2026-12-23). The map's town card still lists
 *  what the whole settlement has. */
const VEHICLE_SHOP =
  /\b(garage|motor\w*|vehicles?|cars?|boats?|shipyard|spaceport|hangar|stables?|livery|cart\w*|wagon\w*)\b/iu;
/** Words that say a building of the story's own sells things over a counter. */
export const SHOP_WORDS = /\b(shops?|stores?|grocer\w*|baker\w*|butcher\w*|shambles|chandler\w*|market stalls?)\b/iu;
const MUSIC_SHOP =
  /\b(music(?:al)? (?:shop|store|dealer\w*|stall|instruments?)|instrument\w*|luthier\w*|(?:piano|guitar|record|synth) (?:shop|store))\b/iu;
/** What others brought in: trinkets, and now and then a fiddle. */
const PAWN_SHOP = /\b(pawn\w*|curio\w*|antique\w*|second-?hand|thrift)\b/iu;
const PAPER_SHOP = /\b(book\w*|stationer\w*|scriven\w*|data|paper|post|mail)\b/iu;

/** Supplies a vehicle runs on are called differently in every setting; the rest by these. */
const SUPPLIES = new Set(["provisions", "water", "light", "tent", "tool", "recipe", "vehicle"]);

/** What each trade's counter has: supplies by their kind, and wares by the trade they belong to. The first that fits the
 *  shop's words. */
const COUNTERS: ReadonlyArray<readonly [RegExp, readonly string[]]> = [
  [OTHER_TRADE, []],
  [VEHICLE_SHOP, ["vehicle", "ride", "upkeep"]],
  [MUSIC_SHOP, ["music"]],
  [PAWN_SHOP, ["charm", "music"]],
  [CHARM_SHOP, ["charm"]],
  [ARMS_SHOP, ["arms", "dress"]],
  [REMEDY_SHOP, ["remedy"]],
  [SHOE_SHOP, ["dress"]],
  [CLOTH_SHOP, ["tent", "dress"]],
  [FOOD_SHOP, ["provisions", "water", "meal"]],
  [TOOL_SHOP, ["tool", "light", "tent", "upkeep", "arms", "sundry"]],
  [LIGHT_SHOP, ["light"]],
  [CORNER_SHOP, ["provisions", "water", "light", "tent", "upkeep", "meal", "remedy", "paper", "sundry"]],
  [PAPER_SHOP, ["recipe", "paper"]],
  [ODD_SHOP, ["sundry"]],
];

const wareTrade = (good: { supply: string; trade?: string }) =>
  good.trade ?? (SUPPLIES.has(good.supply) ? good.supply : "upkeep");

/** The kinds a long list is sorted by, in the order they are shown, each with the trades that belong to it. */
const KINDS = {
  food: ["provisions", "water", "meal"],
  travel: ["light", "tent", "tool", "upkeep"],
  arms: ["arms"],
  dress: ["dress"],
  remedy: ["remedy"],
  charm: ["charm"],
  paper: ["recipe", "paper"],
  music: ["music"],
  vehicle: ["vehicle", "ride"],
  other: ["sundry"],
} satisfies Record<string, readonly string[]>;
type Kind = keyof typeof KINDS;
const KIND_IDS = Object.keys(KINDS) as Kind[];
const kindOf = (good: Good): Kind =>
  KIND_IDS.find((kind) => (KINDS[kind] as readonly string[]).includes(wareTrade(good))) ?? "other";
/** A list longer than this gets its kinds as filters. */
const LONG_LIST = 14;

/** What the shop behind a door has on its counter, by its words: food at a grocer's, blades at an ironmonger's, recipes
 *  at a bookshop, and everything but vehicles and arms at a general store or a stall. A shop with nothing of its own
 *  trade to sell here says so, rather than selling another's (Sonnet wuxia playtest, 2026-12-23: a goldsmith sold buns,
 *  a tent and a fishing rod). */
export function shopGoodsFor<T extends { supply: string; trade?: string; at?: readonly string[]; only?: true }>(
  words: string,
  goods: readonly T[],
  /** The world's building it is in: what is told of it, and its place's id where its maker listed what it sells. */
  shop: { about?: string; listed?: string } = {},
): T[] {
  if (shop.listed) return goods.filter((good) => good.at?.includes(shop.listed!));
  const of = (said: string | undefined) => (said ? COUNTERS.find(([trade]) => trade.test(said))?.[1] : undefined);
  const kept = of(words) ?? of(shop.about);
  return goods.filter((good) => {
    if (good.only) return false;
    const kind = wareTrade(good);
    return kept ? kept.includes(kind) : !["vehicle", "ride", "arms"].includes(kind);
  });
}

type Good = NonNullable<OverworldState["supplyShop"]>[number];

type ShopSide = "buy" | "sell" | "order";

export interface GameShopProps {
  title: string;
  overworld: OverworldState;
  /** How many the party holds, by lower-case name. */
  held: ReadonlyMap<string, number>;
  /** What this shop sells; everything the settlement has when left out. */
  goods?: readonly Good[];
  disabled: boolean;
  /** Why nothing can be bought or sold yet, if the story is still being told or the shop is shut. */
  waiting?: string;
  /** Its sides, the first one open: goods can also be ordered where the setting has delivery. */
  sides?: readonly ShopSide[];
  /** The opening hours, where they are worth telling. */
  hours?: string;
  onBuy: (item: string, count: number) => void;
  onSell: (goods: string, count: number) => void;
  onOrder: (item: string, count: number) => void;
  onCollect: () => void;
  onClose: () => void;
}

/** One line of the shop: what it is, what is said under it, and what so many of it cost or bring. */
interface Ware {
  id: string;
  name: string;
  note: string;
  mood?: "is-good" | "is-low";
  /** How many are traded unless another number is asked for: the fewest that bring a coin. */
  least: number;
  /** The most that can be traded at once. */
  most: number;
  price: (count: number) => number;
  /** How the price of one is told. */
  said: string;
  food?: boolean;
  /** The supply it counts as, and how much of that the party holds under any name. */
  total?: { label: string; held: number };
}

export function GameShop(props: GameShopProps) {
  const layer = document.querySelector("[data-gm-layer]");
  return layer ? createPortal(<OpenShop {...props} />, layer) : null;
}

function OpenShop({
  title,
  overworld,
  held,
  goods = overworld.supplyShop ?? [],
  disabled,
  waiting,
  sides = ["buy", "sell"],
  hours,
  onBuy,
  onSell,
  onOrder,
  onCollect,
  onClose,
}: GameShopProps) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  const [side, setSide] = useState<ShopSide>(sides[0]!);
  const [asKind, setAsKind] = useState<Kind | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  /** What costs more than half the purse is asked twice: the ware and count the first press was for. */
  const [asked, setAsked] = useState<string | null>(null);
  const { supplyPurse: purse, supplyMoney: money, shopBuys: counter } = overworld;
  const online = side === "order" ? overworld.onlineShop : undefined;
  const everything = side === "order" ? (online?.goods ?? []) : goods;
  const kinds =
    side !== "sell" && everything.length > LONG_LIST
      ? KIND_IDS.filter((kind) => everything.some((good) => kindOf(good) === kind))
      : [];
  const kind = asKind && kinds.length > 1 && kinds.includes(asKind) ? asKind : null;
  const stock = kind
    ? everything.filter((good) => kindOf(good) === kind)
    : kinds.length
      ? kinds.flatMap((each) => everything.filter((good) => kindOf(good) === each))
      : everything;
  const told = (value: number) => (money?.length ? worldHomeSaid(value, money) : String(value));

  const wares: Ware[] =
    side !== "sell"
      ? stock.map((good) => {
          // each its own count in the list; what the supply comes to under all its names is told beside the picked one
          const supply = overworld.supplies?.find((each) => each.id === good.supply);
          const single = good.supply === "vehicle" || good.supply === "recipe";
          return {
            id: good.name,
            name: good.name,
            note:
              good.supply === "vehicle"
                ? good.runsOn
                  ? t("game.shop.vehicleRuns", { fuel: good.runsOn })
                  : t("game.shop.vehicle")
                : t("game.shop.have", { have: held.get(good.name.toLowerCase()) ?? 0 }),
            total: supply && { label: supply.label, held: supply.held },
            least: 1,
            most: single ? 1 : MOST,
            price: (count) => good.price * count + (online?.fee.value ?? 0),
            said: good.said,
            food: good.supply === "provisions",
          };
        })
      : (counter?.offers ?? []).map((offer) => {
          const least = offer.prices.findIndex((price) => price > 0) + 1;
          return {
            id: offer.kind,
            name: offer.quality ? `${t(`game.quality.${offer.quality}`)} ${offer.item}` : offer.item,
            note: [
              t("game.shop.have", { have: offer.held }),
              offer.asked === "usual"
                ? null
                : t(offer.asked === "wanted" ? "game.overworld3d.shopWanted" : "game.overworld3d.shopPlenty"),
            ]
              .filter(Boolean)
              .join(" · "),
            mood: offer.asked === "wanted" ? "is-good" : offer.asked === "plenty" ? "is-low" : undefined,
            least: Math.max(1, least),
            most: offer.prices.length,
            price: (count) => offer.prices[count - 1] ?? 0,
            // past the day's limit there is no price to tell
            said: !offer.prices.length
              ? ""
              : !least
                ? t("game.overworld3d.shopTooFew")
                : least > 1
                  ? t("game.shop.priceFor", { price: told(offer.prices[least - 1]!), count: least })
                  : told(offer.prices[0]!),
          };
        });

  const ware = wares.find((each) => each.id === picked) ?? wares[0];
  const count = ware ? Math.min(Math.max(1, ware.most), Math.max(1, Math.floor(Number(typed)) || ware.least)) : 1;
  const price = ware?.price(count) ?? 0;
  // What sells at a coin for several goes by the coin: a fifth of four a copper would only be given away
  // (Sonnet high fantasy playtest, 2026-12-24).
  const stepCount = (step: 1 | -1) => {
    if (!ware || side !== "sell") return Math.max(1, count + step);
    let next = count + step;
    if (step > 0) while (next < ware.most && ware.price(next) === price) next++;
    else while (next > ware.least && ware.price(next - 1) === ware.price(next)) next--;
    return step > 0 && ware.price(Math.min(next, ware.most)) === price ? count : Math.max(ware.least, next);
  };
  const broke = side !== "sell" && !!purse && purse.value < price;
  const closed = disabled || !ware || broke || (side === "sell" && (price < 1 || (counter?.left ?? 0) < 1));
  const dear = side !== "sell" && !!purse && price * 2 > purse.value && !closed;
  const order = ware ? `${side}:${ware.id}:${count}` : null;
  const asking = dear && asked === order;
  // told in the largest coins, which can leave out what so small a sum changes
  const left = purse && !broke && price > 0 ? told(purse.value + (side === "sell" ? price : -price)) : null;
  const mouths = Math.max(1, overworld.workers?.length ?? 1);
  const pick = (id: string) => {
    setPicked(id);
    setTyped("");
  };
  const show = (next: ShopSide) => {
    setSide(next);
    setPicked(null);
    setTyped("");
  };
  const showKind = (next: Kind | null) => {
    setAsKind(next);
    setPicked(null);
    setTyped("");
  };
  /** The kinds in turn, everything first. */
  const stepKind = (step: 1 | -1) => {
    if (kinds.length < 2) return;
    const all = [null, ...kinds];
    showKind(all[(all.indexOf(kind) + step + all.length) % all.length]!);
  };
  // the chosen kind is kept in sight on a phone, where the row scrolls; the row that had the focus is gone
  useEffect(() => {
    root.current?.querySelector(".gm-kinds .is-on")?.scrollIntoView({ block: "nearest", inline: "center" });
    root.current?.querySelector(".gm-shopbody > .gm-list > ul:last-of-type")?.scrollTo({ top: 0 });
    if (kind && !document.activeElement?.closest(".gm-kinds"))
      root.current?.querySelector<HTMLElement>(".gm-list li button")?.focus();
  }, [kind]);
  const trade = () => {
    if (closed || !ware) return;
    if (dear && !asking) return setAsked(order);
    setAsked(null);
    ({ buy: onBuy, sell: onSell, order: onOrder })[side](ware.id, count);
    setTyped("");
  };

  useOverlayFocus(root, { initialFocus: "li button" });
  useBackDismiss(true, onClose);
  const latest = useRef({ onClose, show, side, sides, stepCount, stepKind, trade });
  useLayoutEffect(() => {
    latest.current = { onClose, show, side, sides, stepCount, stepKind, trade };
  });
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      const now = latest.current;
      const take = (run: () => void) => {
        event.preventDefault();
        event.stopPropagation();
        run();
      };
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const at = event.target instanceof Element ? event.target : null;
      if (key === "Escape") return take(now.onClose);
      if (key === "Enter") {
        // the tabs, the steps and the close button keep Enter for themselves
        if (!at?.closest("button") || at.closest("li")) {
          if (event.repeat) event.preventDefault();
          else take(now.trade);
        }
        return;
      }
      if (key === "z" || key === "x") {
        const { sides, side } = now;
        const step = key === "x" ? 1 : sides.length - 1;
        return take(() => now.show(sides[(sides.indexOf(side) + step) % sides.length]!));
      }
      if ((key === "q" || key === "e") && !at?.closest("input")) return take(() => now.stepKind(key === "e" ? 1 : -1));
      if (key === "ArrowUp" || key === "ArrowDown") {
        const rows = root.current?.querySelectorAll<HTMLButtonElement>("li button");
        if (rows?.length) take(() => stepFocus(rows, key));
      } else if ((key === "ArrowLeft" || key === "ArrowRight") && !at?.closest("input, [role='tablist']"))
        take(() => setTyped(String(now.stepCount(key === "ArrowLeft" ? -1 : 1))));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div
      ref={root}
      className="gm gm-shop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-chat-floating-panel=""
      data-component="GameShop"
    >
      <header className="gm-head">
        <h2>{title}</h2>
        {purse ? (
          <div className="gm-facts">
            <span>
              <Coins size={15} aria-hidden="true" />
              {purse.said}
            </span>
          </div>
        ) : null}
        <button type="button" className="gm-round" onClick={onClose} aria-label={t("game.shop.leave")}>
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <div className="gm-shopbody">
        <section className="gm-window gm-list">
          {sides.length > 1 ? (
            <Tabs
              variant="underline"
              label={title}
              value={side}
              onChange={show}
              items={sides.map((id) => ({
                id,
                label: t(id === "order" ? "game.overworld3d.online.title" : `game.town3d.counter.${id}`),
              }))}
            />
          ) : null}
          {hours ? <p className="gm-muted">{hours}</p> : null}
          {waiting ? (
            <p className="gm-muted" role="status">
              {waiting}
            </p>
          ) : null}
          {side === "sell" && counter?.offers.length ? (
            <p className="gm-muted">
              {counter.left > 0
                ? t("game.overworld3d.shopLeft", { count: counter.left })
                : t("game.overworld3d.shopFull")}
            </p>
          ) : null}
          {online ? (
            <>
              <p className="gm-muted">
                {t("game.overworld3d.online.terms", { fee: online.fee.said, count: online.hours })}
              </p>
              {online.orders.length ? (
                <ul className="gm-rows gm-parcels">
                  {online.orders.map((order) => (
                    <li key={order.id}>
                      <span>{t("game.overworld3d.online.parcel", order)}</span>
                      <b className={cn(order.ready && "is-good")}>
                        {order.ready && order.here
                          ? t("game.overworld3d.online.ready")
                          : t(order.ready ? "game.overworld3d.online.readyIn" : "game.overworld3d.online.coming", {
                              name: order.townName,
                            })}
                      </b>
                    </li>
                  ))}
                </ul>
              ) : null}
              {online.orders.some((order) => order.ready && order.here) ? (
                <button type="button" className="gm-button" disabled={disabled} onClick={onCollect}>
                  {t("game.overworld3d.online.collect")}
                </button>
              ) : null}
            </>
          ) : null}
          {kinds.length > 1 ? (
            <div className="gm-kinds" role="group" aria-label={t("game.shop.kinds")}>
              {[null, ...kinds].map((each) => (
                <button
                  key={each ?? "all"}
                  type="button"
                  className={cn(each === kind && "is-on")}
                  aria-pressed={each === kind}
                  onClick={() => showKind(each)}
                >
                  {t(`game.shop.kind.${each ?? "all"}`)}
                </button>
              ))}
            </div>
          ) : null}
          {wares.length ? (
            <ul>
              {wares.map((each) => (
                <li key={each.id}>
                  <button
                    type="button"
                    className={cn(each === ware && "is-on")}
                    aria-pressed={each === ware}
                    onClick={() => pick(each.id)}
                    onFocus={() => each !== ware && pick(each.id)}
                  >
                    <span>
                      {each.name}
                      <small className={each.mood}>{each.note}</small>
                    </span>
                    <span>{each.said}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="gm-muted">
              {t(side === "sell" ? "game.overworld3d.shopNothingToSell" : "game.overworld3d.shopNothingToBuy")}
            </p>
          )}
        </section>
        {ware ? (
          <section className="gm-window gm-ware" aria-label={ware.name}>
            <h3>{ware.name}</h3>
            {ware.most > 1 ? (
              <div className="gm-count">
                <span>{t("game.shop.quantity")}</span>
                <button
                  type="button"
                  className="gm-button"
                  disabled={count <= 1 || stepCount(-1) >= count}
                  onClick={() => setTyped(String(stepCount(-1)))}
                  aria-label={t("game.shop.fewer")}
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={ware.most}
                  value={typed || ware.least}
                  aria-label={t(side === "sell" ? "game.overworld3d.shopSellCount" : "game.overworld3d.supplyCount", {
                    name: ware.name,
                  })}
                  onChange={(event) => setTyped(event.target.value)}
                  onBlur={() => setTyped(String(count))}
                />
                <button
                  type="button"
                  className="gm-button"
                  disabled={count >= ware.most || stepCount(1) <= count}
                  onClick={() => setTyped(String(stepCount(1)))}
                  aria-label={t("game.shop.more")}
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            ) : null}
            <ul className="gm-rows">
              <li>
                <span>
                  {t(side === "sell" ? "game.shop.earn" : online ? "game.shop.costDelivered" : "game.shop.cost")}
                </span>
                <b className={cn(broke && "is-bad")}>
                  {count === 1 && side === "buy"
                    ? ware.said
                    : price > 0
                      ? told(price)
                      : t("game.overworld3d.shopTooFew")}
                </b>
              </li>
              {left ? (
                <li>
                  <span>{t("game.shop.remaining")}</span>
                  <b>{left}</b>
                </li>
              ) : null}
              {ware.total ? (
                <li>
                  <span>{t("game.shop.total", { supply: ware.total.label })}</span>
                  <b>{ware.total.held}</b>
                </li>
              ) : null}
              {ware.food && side !== "sell" ? (
                /* always there, so the button under it stays where it is */
                <li className={cn(count < mouths && "invisible")}>
                  <span>{t("game.shop.lasts")}</span>
                  <b>{t("game.shop.days", { count: Math.floor(count / mouths) })}</b>
                </li>
              ) : null}
            </ul>
            <button type="button" className="gm-button is-primary" disabled={closed} onClick={trade}>
              {t(
                asking
                  ? "game.shop.confirm"
                  : side === "buy"
                    ? "game.overworld3d.supplyBuy"
                    : side === "sell"
                      ? "game.overworld3d.shopSell"
                      : "game.shop.order",
                { count },
              )}
              <Key name="Enter" />
            </button>
            {broke ? <p className="gm-bad">{t("game.shop.broke")}</p> : null}
            {asking ? (
              <p className="gm-bad" role="status">
                {t("game.shop.dear")}
              </p>
            ) : null}
          </section>
        ) : null}
      </div>
      <footer className="gm-keys" aria-hidden="true">
        {sides.length > 1 ? (
          <span>
            <Key name="Z" /> <Key name="X" /> {t("game.menu.keys.tabs")}
          </span>
        ) : null}
        {kinds.length > 1 ? (
          <span>
            <Key name="Q" /> <Key name="E" /> {t("game.shop.kinds")}
          </span>
        ) : null}
        <span>
          <Key name="↑↓" /> {t("game.menu.keys.choose")}
        </span>
        <span>
          <Key name="←→" /> {t("game.shop.quantity")}
        </span>
        <span>
          <Key name="Enter" /> {t(side === "order" ? "game.shop.orderKey" : `game.town3d.counter.${side}`)}
        </span>
        <span>
          <Key name="Esc" /> {t("game.shop.leave")}
        </span>
      </footer>
    </div>
  );
}

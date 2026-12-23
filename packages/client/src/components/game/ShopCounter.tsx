import { useState } from "react";
import { useTranslation } from "react-i18next";
import { worldHomeSaid } from "@marinara-engine/shared";
import type { OverworldState } from "../../hooks/use-game";
import { SupplyBuy } from "./SupplyBuy";

type Offer = NonNullable<OverworldState["shopBuys"]>["offers"][number];

const FOOD_SHOP =
  /\b(bak\w+|butcher\w*|fish\w*|grocer\w*|provision\w*|deli|dairy|greengrocer\w*|food|protein|ration\w*|confection\w*|noodle\w*)\b/iu;
const TOOL_SHOP = /\b(hardware|iron\w*|smith\w*|tools?)\b/iu;
const CORNER_SHOP = /\b(convenience|corner)\b/iu;
const CLOTH_SHOP =
  /\b(silk|cloth\w*|drap\w*|fabric\w*|fashion|mercer\w*|rag|weav\w*|synth-fabric|tanner\w*|leather)\b/iu;
const LIGHT_SHOP = /\b(chandler\w*|candle\w*|lamp\w*)\b/iu;
/** Trades that sell nothing a traveller needs. They still buy. */
const OTHER_TRADE = /\b(gold\w*|silver\w*|jewel\w*|chrome|cooper\w*|cordwain\w*|shoe\w*)\b/iu;
/** Where vehicles are sold: a stall sold a starship (Sonnet space playtest, 2026-12-23). The map's town card still lists
 *  what the whole settlement has. */
const VEHICLE_SHOP =
  /\b(garage|motor\w*|vehicles?|cars?|boats?|shipyard|spaceport|hangar|stables?|livery|cart\w*|wagon\w*)\b/iu;
/** Words that say a building of the story's own sells things over a counter. */
export const SHOP_WORDS = /\b(shops?|stores?|grocer\w*|baker\w*|butcher\w*|chandler\w*|market stalls?)\b/iu;
const PAPER_SHOP = /\b(book\w*|stationer\w*|scriven\w*|data|paper)\b/iu;

const SMALL_GOODS = new Set(["provisions", "water", "light", "tent", "tool", "recipe"]);

/** What the shop behind a door has on its counter, by its words: food at a grocer's, tools at an ironmonger's, recipes at
 *  a bookshop, and everything at a general store or a stall. Nothing at a
 *  goldsmith's (Sonnet wuxia playtest, 2026-12-23: one sold buns, a tent and a fishing rod). */
export function shopGoodsFor<T extends { supply: string }>(words: string, goods: readonly T[]): T[] {
  if (OTHER_TRADE.test(words)) return [];
  if (VEHICLE_SHOP.test(words)) return goods.filter(({ supply }) => !SMALL_GOODS.has(supply));
  goods = goods.filter(({ supply }) => supply !== "vehicle");
  if (CLOTH_SHOP.test(words)) return goods.filter(({ supply }) => supply === "tent");
  // a shop with nothing of its own trade to sell here says so, rather than selling another's
  return goods.filter(({ supply }) =>
    FOOD_SHOP.test(words)
      ? supply === "provisions" || supply === "water"
      : TOOL_SHOP.test(words)
        ? !["provisions", "water", "recipe"].includes(supply)
        : LIGHT_SHOP.test(words)
          ? supply === "light"
          : CORNER_SHOP.test(words)
            ? !["tool", "recipe"].includes(supply)
            : !PAPER_SHOP.test(words) || supply === "recipe",
  );
}

/** The settlement's supplies, each with how many to buy. */
export function ShopGoods({
  overworld,
  held,
  goods = overworld.supplyShop ?? [],
  disabled,
  waiting,
  onBuy,
}: {
  overworld: OverworldState;
  /** How many the party holds, by lower-case name. */
  held: ReadonlyMap<string, number>;
  goods?: NonNullable<OverworldState["supplyShop"]>;
  disabled: boolean;
  waiting?: string;
  onBuy: (item: string, count: number) => void;
}) {
  const { t } = useTranslation();
  if (!goods.length) return <p className="text-[0.65rem] text-white/50">{t("game.overworld3d.shopNothingToBuy")}</p>;
  return (
    <ul className="flex flex-col gap-1">
      {goods.map((good) => {
        // all of the supply held, whatever its name, so it is told by the supply (a playtester's "Sandwich, 14 held"
        // were cans of food); once, on the supply's first ware, the others tell their own count (modern playtest,
        // 2026-12-23: every food row said "28 provisions held")
        const supply = overworld.supplies?.find((each) => each.id === good.supply);
        const first = goods.find((each) => each.supply === good.supply) === good;
        return (
          <li key={good.name} className="flex flex-wrap items-center justify-between gap-x-2">
            <span className="min-w-32 flex-1">
              <span className="block truncate text-white/85">{good.name}</span>
              <span className="block text-[0.65rem] text-white/50">
                {good.supply === "vehicle"
                  ? good.runsOn
                    ? t("game.overworld3d.vehicleGoodRuns", { price: good.said, fuel: good.runsOn })
                    : t("game.overworld3d.vehicleGood", { price: good.said })
                  : supply && first
                    ? t("game.overworld3d.supplyGoodOf", {
                        price: good.said,
                        have: supply.held,
                        supply: supply.label,
                      })
                    : t("game.overworld3d.supplyGood", {
                        price: good.said,
                        have: held.get(good.name.toLowerCase()) ?? 0,
                      })}
              </span>
            </span>
            <SupplyBuy
              good={good}
              single={good.supply === "vehicle" || good.supply === "recipe"}
              purse={overworld.supplyPurse}
              money={overworld.supplyMoney}
              members={overworld.workers?.length ?? 1}
              disabled={disabled}
              waiting={waiting}
              onBuy={(count) => onBuy(good.name, count)}
            />
          </li>
        );
      })}
    </ul>
  );
}

function SellRow({
  offer,
  money,
  disabled,
  waiting,
  onSell,
}: {
  offer: Offer;
  money?: OverworldState["supplyMoney"];
  disabled: boolean;
  waiting?: string;
  onSell: (count: number) => void;
}) {
  const { t } = useTranslation();
  const most = offer.prices.length;
  const [typed, setTyped] = useState("1");
  const count = Math.min(Math.max(1, most), Math.max(1, Math.floor(Number(typed)) || 1));
  const price = offer.prices[count - 1] ?? 0;
  const name = offer.quality ? `${t(`game.quality.${offer.quality}`)} ${offer.item}` : offer.item;
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-2">
      <span className="min-w-32 flex-1">
        <span className="block truncate text-white/85">{name}</span>
        <span className="block text-[0.65rem] text-white/50">
          {t("game.overworld3d.shopHeld", { have: offer.held })}
          {offer.asked === "usual" ? null : (
            <span className={offer.asked === "wanted" ? "text-emerald-300" : "text-amber-200/80"}>
              {" · "}
              {t(offer.asked === "wanted" ? "game.overworld3d.shopWanted" : "game.overworld3d.shopPlenty")}
            </span>
          )}
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-1">
        <span className="text-[0.65rem] text-white/70">
          {/* past the day's limit there is no price to tell */}
          {most < 1
            ? null
            : price > 0 && money?.length
              ? worldHomeSaid(price, money)
              : t("game.overworld3d.shopTooFew")}
        </span>
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={most}
          value={typed}
          disabled={most < 1}
          aria-label={t("game.overworld3d.shopSellCount", { name })}
          onChange={(event) => setTyped(event.target.value)}
          onBlur={() => setTyped(String(count))}
          className="w-14 rounded border border-white/20 bg-black/40 px-1.5 py-0.5 text-right text-[0.65rem]"
        />
        <button
          type="button"
          disabled={disabled || price < 1}
          title={waiting}
          onClick={() => onSell(count)}
          className="rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
        >
          {t("game.overworld3d.shopSell", { count })}
        </button>
      </span>
    </li>
  );
}

/** What the shops here give for the party's own goods, by the piece. */
export function ShopSell({
  overworld,
  disabled,
  waiting,
  onSell,
}: {
  overworld: OverworldState;
  disabled: boolean;
  waiting?: string;
  onSell: (goods: string, count: number) => void;
}) {
  const { t } = useTranslation();
  const counter = overworld.shopBuys;
  if (!counter) return null;
  if (!counter.offers.length)
    return <p className="text-[0.65rem] text-white/50">{t("game.overworld3d.shopNothingToSell")}</p>;
  return (
    <>
      <p className="mb-1 text-[0.65rem] text-white/50">
        {counter.left > 0 ? t("game.overworld3d.shopLeft", { count: counter.left }) : t("game.overworld3d.shopFull")}
      </p>
      <ul className="flex flex-col gap-1">
        {counter.offers.map((offer) => (
          <SellRow
            key={offer.kind}
            offer={offer}
            money={overworld.supplyMoney}
            disabled={disabled || counter.left < 1}
            waiting={waiting}
            onSell={(count) => onSell(offer.kind, count)}
          />
        ))}
      </ul>
    </>
  );
}

/** Ordering online: the parcels of the party, and the catalogue, at any hour. */
export function OnlineShop({
  overworld,
  held,
  disabled,
  waiting,
  onOrder,
  onCollect,
}: {
  overworld: OverworldState;
  held: ReadonlyMap<string, number>;
  disabled: boolean;
  waiting?: string;
  onOrder: (item: string, count: number) => void;
  onCollect: () => void;
}) {
  const { t } = useTranslation();
  const shop = overworld.onlineShop;
  if (!shop) return null;
  const purse = overworld.supplyPurse;
  return (
    <div data-component="ShopCounter.OnlineShop">
      <p className="mb-1 text-[0.65rem] text-white/50">
        {t("game.overworld3d.online.terms", { fee: shop.fee.said, count: shop.hours })}
      </p>
      {shop.orders.length > 0 && (
        <ul className="mb-1.5 flex flex-col gap-0.5 border-b border-white/10 pb-1.5">
          {shop.orders.map((order) => (
            <li key={order.id} className="flex items-baseline justify-between gap-2 text-[0.65rem]">
              <span className="text-white/80">{t("game.overworld3d.online.parcel", order)}</span>
              <span className={order.ready ? "text-emerald-300" : "text-white/50"}>
                {order.ready && order.here
                  ? t("game.overworld3d.online.ready")
                  : t(order.ready ? "game.overworld3d.online.readyIn" : "game.overworld3d.online.coming", {
                      name: order.townName,
                    })}
              </span>
            </li>
          ))}
          {shop.orders.some((order) => order.ready && order.here) && (
            <li>
              <button
                type="button"
                disabled={disabled}
                title={waiting}
                onClick={onCollect}
                className="mt-0.5 rounded border border-emerald-300/40 bg-emerald-900/40 px-2 py-0.5 text-[0.65rem] font-semibold hover:bg-emerald-900/70 disabled:opacity-35"
              >
                {t("game.overworld3d.online.collect")}
              </button>
            </li>
          )}
        </ul>
      )}
      <ShopGoods
        // the delivery is paid from the same purse
        overworld={purse ? { ...overworld, supplyPurse: { ...purse, value: purse.value - shop.fee.value } } : overworld}
        held={held}
        goods={shop.goods}
        disabled={disabled}
        waiting={waiting}
        onBuy={onOrder}
      />
    </div>
  );
}

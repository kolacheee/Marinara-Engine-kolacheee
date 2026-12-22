import { useState } from "react";
import { useTranslation } from "react-i18next";
import { worldHomeSaid } from "@marinara-engine/shared";

const MOST = 500;

/** How many of a supply to buy, with what they cost together and how long that much food lasts the party. */
export function SupplyBuy({
  good,
  single,
  purse,
  money,
  members,
  disabled,
  waiting,
  onBuy,
}: {
  good: { name: string; price: number; supply: string };
  /** One at a time: a vehicle, a recipe. */
  single: boolean;
  purse?: { value: number; said: string };
  money?: ReadonlyArray<{ name: string; value: number; one?: string }>;
  members: number;
  disabled: boolean;
  /** Why nothing can be bought yet, if the story is still being told. */
  waiting?: string;
  onBuy: (count: number) => void;
}) {
  const { t } = useTranslation();
  const [typed, setTyped] = useState("1");
  const count = single ? 1 : Math.min(MOST, Math.max(1, Math.floor(Number(typed)) || 1));
  const broke = purse !== undefined && purse.value < good.price * count;
  const total = count > 1 && money?.length ? worldHomeSaid(good.price * count, money) : null;
  return (
    <span className="flex shrink-0 flex-col items-end gap-0.5">
      <span className="flex gap-1">
        {single ? null : (
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={MOST}
            value={typed}
            aria-label={t("game.overworld3d.supplyCount", { name: good.name })}
            onChange={(event) => setTyped(event.target.value)}
            onBlur={() => setTyped(String(count))}
            className="w-14 rounded border border-white/20 bg-black/40 px-1.5 py-0.5 text-right text-[0.65rem]"
          />
        )}
        <button
          type="button"
          disabled={disabled || broke}
          title={broke ? t("game.overworld3d.supplyBroke", { purse: purse.said }) : waiting}
          onClick={() => onBuy(count)}
          className="rounded border border-white/20 px-2 py-0.5 text-[0.65rem] hover:bg-white/10 disabled:opacity-35"
        >
          {t("game.overworld3d.supplyBuy", { count })}
        </button>
      </span>
      {total ? (
        <span className={`text-[0.65rem] ${broke ? "text-red-300" : "text-white/55"}`}>
          {t("game.overworld3d.supplyTotal", { price: total })}
          {good.supply === "provisions" ? (
            <> · {t("game.overworld3d.supplyDays", { count: Math.floor(count / Math.max(1, members)) })}</>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}

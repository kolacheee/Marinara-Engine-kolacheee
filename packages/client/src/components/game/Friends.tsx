import {
  gameInventoryStackLabel,
  normalizeGameInventoryStacks,
  type GameFriendRow,
  type GameRomanceStage,
} from "@marinara-engine/shared";
import { Cake, Gift, Heart, HeartCrack } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { useChat } from "../../hooks/use-chats";
import { useGameFriends } from "../../hooks/use-game-company";
import { showConfirmDialog } from "../../lib/app-dialogs";
import { cn } from "../../lib/utils";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { Select } from "../ui/Select";

const button =
  "ov-hit-y flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[0.6875rem] text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent";

/** The journal's friends: how the people the player knows feel, gifts, and the romances the player chose (shared
 *  game-friends.ts). Every step of a romance is asked for here and confirmed, and nothing else moves one. */
export function Friends({
  chatId,
  turnKey,
  onSendTurn,
}: {
  chatId: string;
  turnKey: string | null;
  /** Sends the turn that gives a gift or takes a step; left out while the game does not wait on the player. */
  onSendTurn?: (text: string) => void;
}) {
  const { t } = useTranslation();
  const { data, gift, romance } = useGameFriends(chatId, turnKey);
  const { data: chat } = useChat(chatId);
  const [giving, setGiving] = useState<string | null>(null);
  const [stackId, setStackId] = useState("");
  if (!data) return null;
  const meta = typeof chat?.metadata === "string" ? {} : ((chat?.metadata ?? {}) as Record<string, unknown>);
  // One row for each kind of thing, whoever carries it, and no coins: money is no gift.
  const coins = new Set((data.coins ?? []).map((name) => name.toLowerCase()));
  const shown = new Set<string>();
  const stacks = normalizeGameInventoryStacks(meta.gameInventory).filter((stack) => {
    const row = `${gameInventoryStackLabel(stack)}|${stack.quality ?? ""}`.toLowerCase();
    if (stack.equipped || stack.bound || coins.has(stack.name.toLowerCase()) || shown.has(row)) return false;
    shown.add(row);
    return true;
  });
  const failed = (error: unknown) =>
    toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
  const busy = gift.isPending || romance.isPending || !onSendTurn;
  const send = (said: string) => {
    useGameMenuStore.getState().close();
    onSendTurn?.(said);
  };
  const give = async (to: string) => {
    const stack = stacks.find((each) => each.id === stackId);
    if (!stack) return;
    const said = t("game.friends.giftTurn", { name: to, item: stack.name });
    try {
      const { taste } = await gift.mutateAsync({ to, stackId: stack.id, said });
      setGiving(null);
      toast.success(t(`game.friends.took.${taste}`, { name: to }));
      send(said);
    } catch (error) {
      failed(error);
    }
  };
  const others = (name: string) => data.people.filter((each) => each.romance && each.name !== name);
  const step = async (person: GameFriendRow, to: GameRomanceStage | "end" | "only") => {
    const name = person.name;
    const over = others(name)
      .map((each) => each.name)
      .join(", ");
    const confirmed = await showConfirmDialog({
      title: t(`game.friends.step.${to}`, { name }),
      message: t(`game.friends.confirm.${to}`, { name, others: over }),
      confirmLabel: t(`game.friends.step.${to}`, { name }),
      ...(to === "end" || to === "only" ? { tone: "destructive" as const } : {}),
    });
    if (!confirmed) return;
    const said = t(`game.friends.turn.${to}`, { name });
    try {
      await romance.mutateAsync({ with: name, step: to, said });
      send(said);
    } catch (error) {
      failed(error);
    }
  };
  const card = (person: GameFriendRow) => {
    const { name, next } = person;
    return (
      <li
        key={name}
        className={cn(
          "flex flex-col gap-2 rounded-lg border border-white/5 bg-white/3 px-3 py-2 text-xs text-white/70",
          person.asked && "border-white/25",
        )}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span>
            <b className="text-white/85">{name}</b>
            {person.companion ? <span className="ml-2 text-white/50">{t("game.friends.companion")}</span> : null}
          </span>
          <span className="flex items-center gap-2">
            {person.birthday ? (
              <span className="flex items-center gap-1 text-amber-200">
                <Cake size={12} aria-hidden="true" />
                {t("game.friends.birthday")}
              </span>
            ) : null}
            {person.romance ? (
              <span className="flex items-center gap-1 text-rose-300">
                <Heart size={12} aria-hidden="true" className="fill-current" />
                {t(`game.friends.stage.${person.romance}`)}
              </span>
            ) : null}
            {t(`game.friends.band.${person.band}`)}
          </span>
        </div>
        {person.tastes.length ? (
          <p className="text-white/50">
            {person.tastes
              .map(({ kind, taste }) => t(`game.friends.taste.${taste}`, { what: t(`game.friends.kind.${kind}`) }))
              .join(" · ")}
          </p>
        ) : null}
        {person.asked ? <p className="text-white/85">{t("game.friends.asked", { name })}</p> : null}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={button}
            disabled={busy || !!person.noGift || !stacks.length}
            title={person.noGift ? t(`game.friends.noGift.${person.noGift}`, { name }) : undefined}
            aria-expanded={giving === name}
            onClick={() => {
              setStackId(stacks[0]?.id ?? "");
              setGiving(giving === name ? null : name);
            }}
          >
            <Gift size={12} aria-hidden="true" />
            {t("game.friends.gift")}
          </button>
          {next ? (
            <button
              type="button"
              className={button}
              disabled={busy || !next.ready}
              title={next.wait ? t(`game.friends.wait.${next.wait}`, { name }) : undefined}
              onClick={() => void step(person, next.stage)}
            >
              <Heart size={12} aria-hidden="true" />
              {t(`game.friends.step.${next.stage}`, { name })}
            </button>
          ) : null}
          {person.romance && others(name).length ? (
            <button type="button" className={button} disabled={busy} onClick={() => void step(person, "only")}>
              {t("game.friends.step.only", { name })}
            </button>
          ) : null}
          {person.romance ? (
            <button type="button" className={button} disabled={busy} onClick={() => void step(person, "end")}>
              <HeartCrack size={12} aria-hidden="true" />
              {t("game.friends.step.end", { name })}
            </button>
          ) : null}
          {next?.wait ? <span className="text-white/45">{t(`game.friends.wait.${next.wait}`, { name })}</span> : null}
        </div>
        {giving === name ? (
          <div className="flex flex-wrap items-center gap-2">
            <Select
              label={t("game.friends.pick")}
              value={stackId}
              onChange={setStackId}
              className="min-w-48"
              options={stacks.map((stack) => ({
                value: stack.id,
                label: t("game.friends.stack", { item: gameInventoryStackLabel(stack), count: stack.quantity }),
              }))}
            />
            <button type="button" className={button} disabled={busy || !stackId} onClick={() => void give(name)}>
              {t("game.friends.give")}
            </button>
          </div>
        ) : null}
      </li>
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {data.people.length ? (
        <ul className="flex flex-col gap-2">{data.people.map(card)}</ul>
      ) : (
        <p className="py-4 text-center text-xs text-white/50">{t("game.friends.none")}</p>
      )}
      <p className="text-xs text-white/50">{t("game.friends.about")}</p>
      {data.people.filter((each) => each.companion).length > 1 ? (
        <label className="flex min-h-11 items-center gap-2 text-xs text-white/70">
          <input
            type="checkbox"
            checked={data.pairing}
            disabled={romance.isPending}
            onChange={(event) => romance.mutate({ pairing: event.target.checked }, { onError: failed })}
          />
          {t("game.friends.pairing")}
        </label>
      ) : null}
    </div>
  );
}

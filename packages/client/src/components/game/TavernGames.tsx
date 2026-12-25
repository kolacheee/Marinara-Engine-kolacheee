// Dice and cards at the inn (shared tavern-games.ts): pick a game and a stake, or play a companion for nothing. The
// server throws and draws; this shows the table and sends what the player does with it.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Coins, X } from "lucide-react";
import {
  sixDiceScore,
  SIX_DICE_GOAL,
  tavernGameOver,
  twentyOneCount,
  type SixDiceGame,
  type TavernCard,
  type TavernGameKind,
  type TavernMove,
  type TavernView,
  type TwentyOneGame,
} from "@marinara-engine/shared";
import { toast } from "sonner";
import { useBackDismiss } from "../../hooks/use-back-dismiss";
import { useTavern } from "../../hooks/use-game-company";
import { useOverlayFocus } from "../../hooks/use-overlay-focus";
import { useSettingWords } from "../../hooks/use-setting-words";
import { cn } from "../../lib/utils";
import { Key } from "./menu/parts";

export function TavernGames({ chatId, title, onClose }: { chatId: string; title: string; onClose: () => void }) {
  const layer = document.querySelector("[data-gm-layer]");
  return layer ? createPortal(<OpenTable chatId={chatId} title={title} onClose={onClose} />, layer) : null;
}

function OpenTable({ chatId, title, onClose }: { chatId: string; title: string; onClose: () => void }) {
  const { t } = useSettingWords();
  const root = useRef<HTMLDivElement>(null);
  const { view, isError, move } = useTavern(chatId);
  const [again, setAgain] = useState(false);
  const game = view?.game;
  const over = !!game && tavernGameOver(game.state);
  const [asked, setAsked] = useState(false);
  const play = (played: TavernMove) =>
    move.mutate(played, {
      onSuccess: () => {
        setAgain(false);
        setAsked(false);
      },
      onError: (error) =>
        toast.error(error instanceof Error && error.message ? error.message : t("game.tavern.failed")),
    });
  // Getting up from an open game with coin on it is asked twice.
  const leave = () => {
    if (!game || over) return onClose();
    if (game.stake && !asked) return setAsked(true);
    move.mutate({ kind: "leave" }, { onSettled: onClose });
  };
  useOverlayFocus(root, { onEscape: leave });
  useBackDismiss(true, leave);
  return (
    <div
      ref={root}
      className="gm gm-shop"
      role="dialog"
      aria-modal="true"
      aria-label={t("game.tavern.title")}
      tabIndex={-1}
      data-chat-floating-panel=""
      data-component="TavernGames"
    >
      <header className="gm-head">
        <h2>{title}</h2>
        {view?.purse ? (
          <div className="gm-facts">
            <span>
              <Coins size={15} aria-hidden="true" />
              {view.purse}
            </span>
          </div>
        ) : null}
        <button type="button" className="gm-round" onClick={leave} aria-label={t("game.tavern.leave")}>
          <X size={20} aria-hidden="true" />
        </button>
      </header>
      <div className="gm-tavern">
        <section className="gm-window">
          {asked ? (
            <div className="gm-tavern__ask" role="alert">
              <p>{t("game.tavern.leaveAsk", { stake: game?.said })}</p>
              <button type="button" className="gm-button" onClick={leave}>
                {t("game.tavern.leave")}
              </button>
              <button type="button" className="gm-button" onClick={() => setAsked(false)}>
                {t("game.tavern.stay")}
              </button>
            </div>
          ) : null}
          {isError || (view && !view.town) ? (
            <p className="gm-muted">{t("game.tavern.none")}</p>
          ) : !view ? null : !game || (over && again) ? (
            <Choose view={view} busy={move.isPending} onPlay={play} />
          ) : (
            <>
              <p className="gm-muted">
                {t(game.with ? "game.tavern.against" : "game.tavern.forCoin", {
                  name: game.with,
                  stake: game.said,
                })}
              </p>
              {game.state.kind === "dice" ? (
                <Dice
                  game={game.state}
                  them={game.with ?? t("game.tavern.regular")}
                  busy={move.isPending}
                  onPlay={play}
                />
              ) : (
                <Cards
                  game={game.state}
                  them={game.with ?? t("game.tavern.regular")}
                  busy={move.isPending}
                  onPlay={play}
                />
              )}
              {over ? (
                <div className="gm-tavern__end" role="status">
                  <b>
                    {game.state.won === undefined
                      ? t("game.tavern.even")
                      : t(
                          game.stake
                            ? game.state.won
                              ? "game.tavern.wonStake"
                              : "game.tavern.lostStake"
                            : game.state.won
                              ? "game.tavern.won"
                              : "game.tavern.lost",
                          { stake: game.said },
                        )}
                  </b>
                  <button type="button" className="gm-button" onClick={() => setAgain(true)}>
                    {t("game.tavern.again")}
                  </button>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function Choose({ view, busy, onPlay }: { view: TavernView; busy: boolean; onPlay: (move: TavernMove) => void }) {
  const { t } = useSettingWords();
  const [kind, setKind] = useState<TavernGameKind>("dice");
  const coin = view.open && !view.dry;
  return (
    <>
      <div className="gm-tavern__pick" role="group" aria-label={t("game.tavern.title")}>
        {(["dice", "cards"] as const).map((each) => (
          <button
            key={each}
            type="button"
            className={cn("gm-button", each === kind && "is-on")}
            aria-pressed={each === kind}
            onClick={() => setKind(each)}
          >
            {t(`game.tavern.${each}.name`)}
          </button>
        ))}
      </div>
      <p>{t(`game.tavern.${kind}.rules`, { goal: SIX_DICE_GOAL })}</p>
      <h3>{t("game.tavern.regulars")}</h3>
      {coin ? null : <p className="gm-muted">{t(view.open ? "game.tavern.dry" : "game.tavern.shut")}</p>}
      <div className="gm-tavern__pick">
        {view.stakes.map(({ stake, said, can }) => (
          <button
            key={stake}
            type="button"
            className="gm-button"
            disabled={busy || !coin || !can}
            title={can ? undefined : t("game.tavern.short")}
            onClick={() => onPlay({ kind: "start", game: kind, stake })}
          >
            {t("game.tavern.playFor", { stake: said })}
          </button>
        ))}
      </div>
      {view.companions.length ? (
        <>
          <h3>{t("game.tavern.friendly")}</h3>
          {view.open ? null : <p className="gm-muted">{t("game.tavern.shut")}</p>}
          <div className="gm-tavern__pick">
            {view.companions.map((name) => (
              <button
                key={name}
                type="button"
                className="gm-button"
                disabled={busy || !view.open}
                onClick={() => onPlay({ kind: "start", game: kind, stake: 0, with: name })}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}

const PIPS: Record<number, number[]> = {
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
};
function Die({
  face,
  on,
  onClick,
  disabled,
}: {
  face: number;
  on?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}) {
  const pips = (
    <>
      {PIPS[face]!.map((at) => (
        <i key={at} style={{ gridArea: `${Math.ceil(at / 3)} / ${((at - 1) % 3) + 1}` }} />
      ))}
    </>
  );
  return onClick ? (
    <button
      type="button"
      className={cn("gm-die", on && "is-on")}
      aria-label={String(face)}
      aria-pressed={!!on}
      disabled={disabled}
      onClick={onClick}
    >
      {pips}
    </button>
  ) : (
    <span className={cn("gm-die is-small", on && "is-on")} role="img" aria-label={String(face)}>
      {pips}
    </span>
  );
}

function Dice({
  game,
  them,
  busy,
  onPlay,
}: {
  game: SixDiceGame;
  them: string;
  busy: boolean;
  onPlay: (move: TavernMove) => void;
}) {
  const { t } = useSettingWords();
  const [picked, setPicked] = useState<number[]>([]);
  // a new throw is a new choice
  const thrown = `${game.dice.join("")}|${game.held}|${game.scores.you}|${game.scores.them}`;
  useEffect(() => setPicked([]), [thrown]);
  const worth = sixDiceScore(picked.map((place) => game.dice[place]).filter((face): face is number => !!face));
  const left = game.dice.length - picked.length || 6;
  const go = (then: "throw" | "stop") => worth && !busy && onPlay({ kind: "dice", keep: picked, then });
  const now = useRef(go);
  now.current = go;
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      const key = event.key.toLowerCase();
      if (/^[1-6]$/u.test(key)) {
        const place = Number(key) - 1;
        setPicked((was) => (was.includes(place) ? was.filter((each) => each !== place) : [...was, place]));
      } else if (key === "z") now.current("throw");
      else if (key === "x") now.current("stop");
      else return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);
  return (
    <>
      <ul className="gm-rows">
        <li>
          <span>{t("game.tavern.you")}</span>
          <b>{t("game.tavern.score", { score: game.scores.you, goal: SIX_DICE_GOAL })}</b>
        </li>
        <li>
          <span>{them}</span>
          <b>{t("game.tavern.score", { score: game.scores.them, goal: SIX_DICE_GOAL })}</b>
        </li>
      </ul>
      {game.bust ? (
        <div className="gm-tavern__told">
          <span>{t("game.tavern.dice.bust")}</span>
          {game.bust.map((face, index) => (
            <Die key={index} face={face} />
          ))}
        </div>
      ) : null}
      {game.theirs?.map((each, index) => (
        <div key={index} className="gm-tavern__told">
          {each.dice.map((face, place) => (
            <Die key={place} face={face} on={each.kept.includes(place)} />
          ))}
          <span>
            {each.kept.length
              ? t("game.tavern.dice.theyHold", { name: them, held: each.held })
              : t("game.tavern.dice.theyBust", { name: them })}
          </span>
        </div>
      ))}
      {game.dice.length ? (
        <>
          <h3>{t("game.tavern.dice.yours", { held: game.held })}</h3>
          <div className="gm-tavern__dice">
            {game.dice.map((face, place) => (
              <Die
                key={place}
                face={face}
                on={picked.includes(place)}
                disabled={busy}
                onClick={() =>
                  setPicked((was) => (was.includes(place) ? was.filter((each) => each !== place) : [...was, place]))
                }
              />
            ))}
          </div>
          <p className="gm-muted" role="status">
            {worth
              ? t("game.tavern.dice.worth", { worth })
              : t(picked.length ? "game.tavern.dice.noScore" : "game.tavern.dice.pick")}
          </p>
          <div className="gm-tavern__pick">
            <button type="button" className="gm-button" disabled={!worth || busy} onClick={() => go("throw")}>
              {t("game.tavern.dice.throw", { count: left })}
              <Key name="Z" />
            </button>
            <button type="button" className="gm-button" disabled={!worth || busy} onClick={() => go("stop")}>
              {t("game.tavern.dice.stop", { held: game.held + worth })}
              <Key name="X" />
            </button>
          </div>
        </>
      ) : null}
    </>
  );
}

const SUIT = { spades: "♠\uFE0E", hearts: "♥\uFE0E", diamonds: "♦\uFE0E", clubs: "♣\uFE0E" };
const RANK: Record<number, string> = { 1: "A", 11: "J", 12: "Q", 13: "K" };
function Hand({ cards, label, count }: { cards: readonly TavernCard[]; label: string; count: string }) {
  return (
    <div className="gm-tavern__hand">
      <h3>
        {label} <small>{count}</small>
      </h3>
      <div className="gm-tavern__dice">
        {cards.map(({ rank, suit }) => (
          <span
            key={`${rank}${suit}`}
            className={cn("gm-playcard", (suit === "hearts" || suit === "diamonds") && "is-red")}
          >
            <b>{RANK[rank] ?? rank}</b>
            <span aria-hidden="true">{SUIT[suit]}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Cards({
  game,
  them,
  busy,
  onPlay,
}: {
  game: TwentyOneGame;
  them: string;
  busy: boolean;
  onPlay: (move: TavernMove) => void;
}) {
  const { t } = useSettingWords();
  const over = tavernGameOver(game);
  const go = (then: "card" | "stop") => !over && !busy && onPlay({ kind: "cards", then });
  const now = useRef(go);
  now.current = go;
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      const key = event.key.toLowerCase();
      if (key !== "z" && key !== "x") return;
      now.current(key === "z" ? "card" : "stop");
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);
  return (
    <>
      <Hand cards={game.them} label={them} count={String(twentyOneCount(game.them))} />
      <Hand cards={game.you} label={t("game.tavern.you")} count={String(twentyOneCount(game.you))} />
      {over ? null : (
        <div className="gm-tavern__pick">
          <button type="button" className="gm-button" disabled={busy} onClick={() => go("card")}>
            {t("game.tavern.cards.card")}
            <Key name="Z" />
          </button>
          <button type="button" className="gm-button" disabled={busy} onClick={() => go("stop")}>
            {t("game.tavern.cards.stop")}
            <Key name="X" />
          </button>
        </div>
      )}
    </>
  );
}

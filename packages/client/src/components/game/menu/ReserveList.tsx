import { useTranslation } from "react-i18next";
import { companyFromMetadata, gameReservesFromMetadata } from "@marinara-engine/shared";
import { useChat } from "../../../hooks/use-chats";
import { useGameHiring } from "../../../hooks/use-game-hiring";
import { defaultPartySpriteArt } from "../../../lib/party-sprite-member";
import { useGameModeStore } from "../../../stores/game-mode.store";
import { CompanionNotes } from "../../overhaul/CompanionNotes";
import { usePartySpriteKit } from "../PartySpriteArt";
import type { GameMenuMember, GameMenuRoster } from "./game-menu-types";
import { MemberPortrait } from "./PartyFigure";

/** Why the party can't change now: the roster's own word, else a fight or a dungeon the game's state shows. */
export function rosterLockWhy(
  roster: GameMenuRoster,
  metadata: Record<string, unknown> | undefined,
): "fighting" | "dungeon" | undefined {
  if (roster.lockedWhy) return roster.lockedWhy;
  if (metadata?.gameActiveState === "combat") return "fighting";
  if (metadata?.gameDungeonMap) return "dungeon";
  return undefined;
}

/** Who waits in reserve and where. While the party is being edited each can be called in, or swapped for `swapOut`. */
export function ReserveList({
  roster,
  editing,
  swapOut,
}: {
  roster: GameMenuRoster;
  editing: boolean;
  swapOut?: GameMenuMember;
}) {
  const { t } = useTranslation();
  const kit = usePartySpriteKit();
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  const { data: chat } = useChat(chatId);
  const { data: hiring } = useGameHiring(chatId);
  const metadata = chat?.metadata as Record<string, unknown> | undefined;
  const why = rosterLockWhy(roster, metadata);
  const company = companyFromMetadata(metadata ?? {});
  const people = company.members;
  // Someone sent with a cart is on its road, not waiting at the post they left (playtest 2026-12-22).
  const riding = (id: string) => (company.carts ?? []).find((cart) => cart.trip?.members.includes(id))?.trip;
  // Held captive, or on a cart's road: they can't be called into the party until back.
  const away = (id: string) => (people[id]?.captive ? "captive" : riding(id) ? "elsewhere" : undefined);
  const posts = new Map(
    gameReservesFromMetadata(metadata).map(({ id, post }) => [
      id,
      people[id]?.captive
        ? t("game.company.heldAt", { place: people[id].captive.name })
        : riding(id)
          ? t("game.roster.onRoad", { place: riding(id)!.toName, day: Math.floor(riding(id)!.arrive / 1440) })
          : post.kind === "camp"
            ? t("game.roster.atCamp")
            : t("game.roster.atPlace", { place: hiring?.placeNames[post.placeId] ?? post.placeId }),
    ]),
  );
  const full = roster.active >= roster.size;
  return (
    <>
      {editing ? (
        <p className="gm-muted" role="status">
          {why
            ? t(`game.roster.why.${why}`)
            : swapOut
              ? t("game.menu.swapFor", { name: swapOut.name })
              : t(full ? "game.menu.pickToSwap" : "game.menu.pickToJoin")}
        </p>
      ) : null}
      {roster.reserves.length ? null : <p className="gm-muted">{t("game.menu.reserveNone")}</p>}
      <ul className="gm-people">
        {roster.reserves.map((reserve) => {
          const blocked = why ?? away(reserve.id);
          return (
            <li key={reserve.id}>
              <button
                type="button"
                className="gm-person"
                aria-label={t("game.roster.sheetNamed", { name: reserve.name })}
                onClick={() => useGameModeStore.getState().openCharacterSheet(reserve.id)}
              >
                <MemberPortrait
                  member={reserve}
                  sheet={
                    reserve.avatarUrl
                      ? null
                      : defaultPartySpriteArt(kit, 1, import.meta.env.BASE_URL, reserve.name).pack.sheets[0]?.png
                  }
                />
                <span>
                  <b>{reserve.name}</b>
                  <small>
                    {[
                      reserve.className,
                      reserve.level ? t("game.menu.level", { level: reserve.level }) : null,
                      reserve.hurt ? t("game.roster.hurt", { count: reserve.hurt }) : null,
                      posts.get(reserve.id) ?? t("game.roster.atCamp"),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </small>
                  <CompanionNotes name={reserve.name} metadata={metadata} />
                </span>
              </button>
              {editing && (!full || swapOut) ? (
                <button
                  type="button"
                  className="gm-button is-small"
                  disabled={roster.locked || !!blocked}
                  title={blocked ? t(`game.roster.why.${blocked}`) : undefined}
                  aria-label={
                    swapOut
                      ? t("game.roster.swapNamed", { out: swapOut.name, in: reserve.name })
                      : t("game.roster.joinNamed", { name: reserve.name })
                  }
                  onClick={() => roster.onMove({ ...(swapOut ? { rest: swapOut.id } : {}), call: reserve.id })}
                >
                  {t(swapOut ? "game.menu.swapIn" : "game.roster.join")}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      {editing && swapOut ? (
        <button
          type="button"
          className="gm-button"
          disabled={roster.locked || roster.campFull || !!why}
          title={why ? t(`game.roster.why.${why}`) : roster.campFull ? t("game.roster.why.crowded") : undefined}
          onClick={() => roster.onMove({ rest: swapOut.id })}
        >
          {t("game.menu.restNamed", { name: swapOut.name })}
        </button>
      ) : null}
    </>
  );
}

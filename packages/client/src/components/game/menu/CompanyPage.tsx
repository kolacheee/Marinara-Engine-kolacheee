import { useTranslation } from "react-i18next";
import { useChat } from "../../../hooks/use-chats";
import { useGameHiring } from "../../../hooks/use-game-hiring";
import { useGameModeStore } from "../../../stores/game-mode.store";
import { useGameMenuStore } from "../../../stores/game-menu.store";
import { Tabs } from "../../ui/Tabs";
import { CompanyOverview } from "../GameCompanyOverview";
import { GameCompanyProperty } from "../GameCompanyProperty";
import { GameHiringBoard } from "../GameHiringBoard";
import type { GameMenuMember, GameMenuRoster } from "./game-menu-types";
import { rosterLockWhy } from "./ReserveList";

/** The company: who is in it and what they do, what it owns here, and who can be hired in this settlement. */
export function CompanyPage({
  members,
  roster,
  onSendTurn,
}: {
  members: GameMenuMember[];
  roster?: GameMenuRoster;
  /** Sends a turn from the page; left out while the game does not wait on the player. */
  onSendTurn?: (text: string) => void;
}) {
  const { t } = useTranslation();
  const chatId = useGameModeStore((state) => state.activeSessionChatId);
  const { data: chat } = useChat(chatId);
  const { data: hiring } = useGameHiring(chatId);
  const { companyTab: tab, setCompanyTab: setTab } = useGameMenuStore();
  if (!chatId) return null;
  const metadata = chat?.metadata as Record<string, unknown> | undefined;
  return (
    <>
      <Tabs
        variant="underline"
        label={t("game.menu.page.company")}
        value={tab}
        onChange={setTab}
        items={[
          { id: "overview", label: t("game.menu.companyTab.overview") },
          { id: "property", label: t("game.menu.companyTab.property") },
          { id: "hiring", label: t("game.menu.companyTab.hiring") },
        ]}
      />
      <div className="gm-window gm-company">
        {tab === "overview" ? (
          <CompanyOverview
            chatId={chatId}
            active={members.map((member) => ({
              id: member.id,
              name: member.name,
              movable: !!roster?.movable.has(member.id),
            }))}
            locked={!roster || roster.locked || roster.campFull || !!rosterLockWhy(roster, metadata)}
            onRest={(id) => roster?.onMove({ rest: id })}
            onSendTurn={onSendTurn}
          />
        ) : tab === "property" ? (
          <GameCompanyProperty />
        ) : hiring?.reason === "place" ? (
          <p className="gm-muted">{t("game.menu.hiringWhere")}</p>
        ) : (
          <GameHiringBoard />
        )}
      </div>
    </>
  );
}

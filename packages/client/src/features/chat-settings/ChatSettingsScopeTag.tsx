import { useTranslation } from "react-i18next";
import { useOverhaulStore } from "../../stores/overhaul.store";
import { chatSettingsSectionScope } from "./section-scope";

/**
 * The small tag after a section's name in Chat settings (new layout only): "This chat" when the section changes only
 * this chat, "All chats" when it changes every chat, both when it holds some of each (owner call 5).
 */
export function ChatSettingsScopeTag({ sectionId }: { sectionId: string }) {
  const { t } = useTranslation();
  const enabled = useOverhaulStore((state) => state.enabled);
  const scope = chatSettingsSectionScope(sectionId);
  if (!enabled || !scope) return null;
  const chatTag = (
    <span className="ov-cs-scope" data-scope="chat">
      {t("chat.settings.scope.thisChat")}
    </span>
  );
  const allTag = (
    <span className="ov-cs-scope" data-scope="all">
      {t("chat.settings.scope.allChats")}
    </span>
  );
  return (
    <span className="ov-cs-scope-tags" title={t(`chat.settings.scope.${scope}Help`)} data-chat-settings-scope={scope}>
      {scope !== "all" ? chatTag : null}
      {scope !== "chat" ? allTag : null}
    </span>
  );
}

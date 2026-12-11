import { WandSparkles } from "lucide-react";
import { useTranslation as useUiTranslation } from "react-i18next";
import { requestGuidedRegenerate } from "../../lib/guided-regenerate";
import { MESSAGE_ACTION_ICON_SIZE, MessageActionButton } from "./MessageActionButton";

/**
 * "Regenerate with guidance": a new swipe steered by the text in the message box, in every chat mode's ⋯ menu and
 * hold sheet (QC panel 7 owner call 7). With an empty box the chat says to type a direction first.
 */
export function RegenerateWithGuidanceButton({ messageId, className }: { messageId: string; className?: string }) {
  const { t: localizeUi } = useUiTranslation();
  return (
    <MessageActionButton
      icon={<WandSparkles size={MESSAGE_ACTION_ICON_SIZE} />}
      onClick={() => requestGuidedRegenerate(messageId)}
      title={localizeUi("chat.message.regenerateWithGuidance.label")}
      className={className}
    />
  );
}

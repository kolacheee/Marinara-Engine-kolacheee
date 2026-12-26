import { useState, type ReactNode } from "react";
import { Lightbulb, PenLine, Sparkles, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "../../lib/utils";
import { Spinner } from "../ui/Spinner";

export type GameDmAssistKind = "draft" | "polish" | "ideas";
/** One DM tool call: the text it wrote, or null when it failed (the caller says why). */
export type GameDmAssist = (kind: GameDmAssistKind, text: string) => Promise<string | null>;

interface GameDmToolsProps {
  dmMode: "co" | "player";
  /** What the composer holds: the notes for a draft, the scene to polish. */
  text: string;
  disabled?: boolean;
  inline?: boolean;
  onAssist: GameDmAssist;
  /** Put text into the composer, where the DM changes it before sending. */
  onText: (text: string) => void;
}

const TOOL_BUTTON =
  "inline-flex min-h-7 items-center gap-1 rounded-lg px-2 text-[0.6875rem] font-medium text-foreground/60 transition-colors hover:bg-foreground/10 hover:text-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 disabled:cursor-not-allowed disabled:opacity-40 max-sm:min-h-9";

/** The human DM's AI tools above the game composer: nothing they write is sent until the DM sends it. */
export function GameDmTools({ dmMode, text, disabled, inline, onAssist, onText }: GameDmToolsProps) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState<GameDmAssistKind | null>(null);
  const [ideas, setIdeas] = useState<string | null>(null);
  const run = async (kind: GameDmAssistKind) => {
    if (busy) return;
    setBusy(kind);
    try {
      const result = await onAssist(kind, text);
      if (!result) return;
      if (kind === "ideas") setIdeas(result);
      else onText(result);
    } finally {
      setBusy(null);
    }
  };
  const icon = (kind: GameDmAssistKind, node: ReactNode) => (busy === kind ? <Spinner size="sm" /> : node);
  return (
    <div className={cn("flex flex-col gap-1", inline ? "px-0 pb-1" : "border-b border-foreground/10 px-3 py-1.5")}>
      {ideas && (
        <div className="relative rounded-lg border border-foreground/10 bg-foreground/5 p-2 pr-7 text-xs leading-relaxed text-foreground/80">
          <p className="mb-1 text-[0.625rem] font-semibold uppercase tracking-wide text-foreground/50">
            {t("game.dm.tools.ideasTitle")}
          </p>
          <p className="whitespace-pre-wrap">{ideas}</p>
          <div className="mt-1.5 flex gap-1">
            <button
              type="button"
              className={TOOL_BUTTON}
              onClick={() => {
                onText(text.trim() ? `${text.trim()}\n${ideas}` : ideas);
                setIdeas(null);
              }}
            >
              {t("game.dm.tools.useIdeas")}
            </button>
          </div>
          <button
            type="button"
            aria-label={t("game.dm.tools.closeIdeas")}
            className="absolute right-1 top-1 rounded p-1 text-foreground/40 hover:text-foreground/80"
            onClick={() => setIdeas(null)}
          >
            <X size={12} />
          </button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-1" role="toolbar" aria-label={t("game.dm.tools.label")}>
        <span className="mr-1 text-[0.625rem] font-semibold uppercase tracking-wide text-foreground/45">
          {t(dmMode === "player" ? "game.dm.tools.titleDm" : "game.dm.tools.titleCoDm")}
        </span>
        {dmMode === "player" && (
          <>
            <button
              type="button"
              className={TOOL_BUTTON}
              disabled={disabled || !!busy}
              title={t("game.dm.tools.draftHint")}
              onClick={() => void run("draft")}
            >
              {icon("draft", <Sparkles size={12} />)}
              {t("game.dm.tools.draft")}
            </button>
            <button
              type="button"
              className={TOOL_BUTTON}
              disabled={disabled || !!busy || !text.trim()}
              title={t("game.dm.tools.polishHint")}
              onClick={() => void run("polish")}
            >
              {icon("polish", <PenLine size={12} />)}
              {t("game.dm.tools.polish")}
            </button>
          </>
        )}
        <button
          type="button"
          className={TOOL_BUTTON}
          disabled={disabled || !!busy}
          title={t("game.dm.tools.ideasHint")}
          onClick={() => void run("ideas")}
        >
          {icon("ideas", <Lightbulb size={12} />)}
          {t("game.dm.tools.ideas")}
        </button>
        <span className="ml-auto hidden text-[0.625rem] text-foreground/40 sm:inline">
          {t("game.dm.tools.asideHint")}
        </span>
      </div>
    </div>
  );
}

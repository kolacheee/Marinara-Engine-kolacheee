// The ruleset sheet of one member of a new game, made or changed from the setup page itself (Sonnet playtests,
// 2026-12-26: the guided steps were only found in the card's editor, so games began on blank sheets). It is kept on the
// character's or persona's card, where setup copies it from.
import { showConfirmDialog } from "../../lib/app-dialogs";
import { createRulesetSheetEnvelope, RULESET_SHEET_MAX_BYTES } from "@marinara-engine/shared";
import type { InstalledRuleset, RulesetSheetEnvelope } from "@marinara-engine/shared";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUpdateCharacter, useUpdatePersona } from "../../hooks/use-characters";
import { RulesetSheetEditor } from "../rulesets/RulesetSheetEditor";
import { SHEET_BUTTON_PRIMARY, SHEET_BUTTON_SECONDARY } from "../ui/neutral-surface-styles";
import { Modal } from "../ui/Modal";

export interface SetupSheetMember {
  id: string;
  kind: "character" | "persona";
  name: string;
  /** Every ruleset sheet on the card, by ruleset id. */
  sheets: Record<string, unknown>;
  /** The persona's other stats, kept beside its sheets. */
  stats: Record<string, unknown>;
  envelope: RulesetSheetEnvelope | null;
}

export function GameSetupSheetModal({
  member,
  ruleset,
  onClose,
}: {
  member: SetupSheetMember;
  ruleset: InstalledRuleset;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const { definition } = ruleset;
  const [envelope, setEnvelope] = useState(() => member.envelope ?? createRulesetSheetEnvelope(definition));
  const [problem, setProblem] = useState<string | null>(null);
  const updateCharacter = useUpdateCharacter();
  const updatePersona = useUpdatePersona();
  const saving = updateCharacter.isPending || updatePersona.isPending;

  // Rolled abilities and a half-made character are not thrown away by a click beside the window.
  const [opened] = useState(envelope);
  const leave = async () => {
    if (
      envelope === opened ||
      (await showConfirmDialog({
        title: t("game.ruleset.setup.sheetLeave"),
        message: t("game.ruleset.setup.sheetLeaveHow"),
        confirmLabel: t("game.ruleset.setup.sheetLeaveYes"),
        tone: "destructive",
      }))
    )
      onClose();
  };

  const save = async () => {
    if (new TextEncoder().encode(JSON.stringify(envelope)).length > RULESET_SHEET_MAX_BYTES) {
      setProblem(t("ui.rulesets.sheets.changeRefused", { limit: Math.floor(RULESET_SHEET_MAX_BYTES / 1024) }));
      return;
    }
    const rulesetSheets = { ...member.sheets, [definition.id]: envelope };
    try {
      if (member.kind === "persona") {
        await updatePersona.mutateAsync({
          id: member.id,
          personaStats: { enabled: false, bars: [], ...member.stats, rulesetSheets },
        });
      } else {
        await updateCharacter.mutateAsync({ id: member.id, data: { extensions: { rulesetSheets } } });
      }
      onClose();
    } catch {
      setProblem(t("game.ruleset.setup.sheetNotSaved"));
    }
  };

  return (
    <Modal
      open
      onClose={() => void leave()}
      closeDisabled={saving}
      title={t("game.ruleset.setup.sheetOf", { member: member.name, name: definition.name })}
      width="max-w-3xl"
      mobileFullscreen
      topLayer
      footer={
        <>
          <button type="button" onClick={() => void leave()} disabled={saving} className={SHEET_BUTTON_SECONDARY}>
            {t("game.ruleset.sheet.cancel")}
          </button>
          <button type="button" onClick={() => void save()} disabled={saving} className={SHEET_BUTTON_PRIMARY}>
            {saving ? t("game.ruleset.sheet.saving") : t("game.ruleset.sheet.save")}
          </button>
        </>
      }
    >
      <div className="space-y-3" data-component="GameSetupSheetModal">
        {problem && (
          <p role="alert" className="text-xs text-[var(--destructive)]">
            {problem}
          </p>
        )}
        <RulesetSheetEditor definition={definition} envelope={envelope} onChange={setEnvelope} />
      </div>
    </Modal>
  );
}

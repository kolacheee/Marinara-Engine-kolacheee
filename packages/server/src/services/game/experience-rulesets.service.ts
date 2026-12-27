// The rulesets an Experience file brings (Capability API 1.890, `mapPack.rules`): each a ruleset package file, installed
// as the player would import it themselves, so a game of the Experience finds the rules its setup names.
import {
  communityRulesetId,
  RULESET_LOCAL_NAMESPACE,
  rulesetTranslationLanguages,
  type ExperienceRulesetInstall,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { getCustomAgentImportPolicy } from "../agents/custom-agent-import-policy.service.js";
import { capabilityPackageManager } from "../capability-packages/package-manager.service.js";
import {
  createGameRulesetsStorage,
  RulesetRefusedError,
  RulesetVersionConflictError,
} from "../storage/game-rulesets.storage.js";
import { readRulesetPackageFile } from "./ruleset-package-file.js";

/** Installs them, and says what became of each. Rulesets follow the Agent import setting, as an import of one does. */
export async function installExperienceRulesets(db: DB, packageId: string): Promise<ExperienceRulesetInstall[]> {
  const files = await capabilityPackageManager.readExperienceRules(packageId);
  if (!files.length) return [];
  const allowed = (await getCustomAgentImportPolicy(db)).enabled;
  const installed: ExperienceRulesetInstall[] = [];
  for (const { path, data } of files) {
    const failed = (reason: "disabled" | "conflict" | "invalid", name = path) => {
      logger.warn("[game/rulesets] %s's ruleset %s was not installed: %s", packageId, name, reason);
      installed.push({ name, status: reason });
    };
    let document: unknown;
    try {
      document = JSON.parse(data.toString("utf8"));
    } catch {
      failed("invalid");
      continue;
    }
    const read = readRulesetPackageFile(document);
    if (!read.ok) {
      failed("invalid");
      continue;
    }
    const { name, version, id } = read.definition;
    if (!allowed) {
      failed("disabled", name);
      continue;
    }
    const language = rulesetTranslationLanguages(await capabilityPackageManager.rulesetLanguage()).find(
      (each) => read.locales[each] !== undefined,
    );
    try {
      await createGameRulesetsStorage(db).put({
        rulesetId: communityRulesetId(RULESET_LOCAL_NAMESPACE, id),
        version,
        sourceKind: "local",
        definition: read.ruleset,
        catalogs: read.catalogs,
        locales: language ? { [language]: read.locales[language]! } : undefined,
      });
      installed.push({ name, status: "installed" });
    } catch (error) {
      if (error instanceof RulesetVersionConflictError) failed("conflict", name);
      else if (error instanceof RulesetRefusedError) failed("invalid", name);
      else throw error;
    }
  }
  return installed;
}

// Spending earned points on the sheet (Capability API 1.891): what the ruleset sells for them, with today's prices.
import { useEffect, useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import { useTranslation as useUiTranslation } from "react-i18next";
import {
  buyRulesetAdvancement,
  rulesetAdvancementCatalogIds,
  rulesetAdvancementOffers,
  rulesetAdvancementPoints,
  type RulesetAdvancementOffer,
  type RulesetCatalogEntriesById,
  type RulesetDefinition,
  type RulesetSheetBuild,
} from "@marinara-engine/shared";
import { rulesetCatalogQuery } from "../../hooks/use-capability-packages";
import { useRulesetText } from "../../lib/ruleset-text";

interface RulesetAdvancementProps {
  definition: RulesetDefinition;
  build: RulesetSheetBuild;
  /** Stores the sheet with the thing bought; it rejects where the save failed. */
  onBuy: (build: RulesetSheetBuild) => Promise<void> | void;
  disabled?: boolean;
}

export function RulesetAdvancement({ definition, build, onBuy, disabled }: RulesetAdvancementProps) {
  const { t: localizeUi } = useUiTranslation();
  const text = useRulesetText();
  const [saving, setSaving] = useState(false);
  // The sheet with the purchase is here: the next one may follow, however long the save's own answer takes (Sonnet V20
  // playtest, 2026-12-28: every button stayed disabled after one purchase).
  useEffect(() => setSaving(false), [build]);
  const catalogIds = useMemo(() => rulesetAdvancementCatalogIds(definition), [definition]);
  const results = useQueries({
    queries: catalogIds.map((catalogId) => rulesetCatalogQuery(definition.id, catalogId, definition.version)),
  });
  const ready = results.every((result) => result.data);
  const failed = results.some((result) => result.isError);
  const catalogs: RulesetCatalogEntriesById = Object.fromEntries(
    catalogIds.map((catalogId, index) => [catalogId, results[index]?.data?.entries ?? []]),
  );
  const offers = ready ? rulesetAdvancementOffers(definition, build, catalogs) : [];
  const buys = definition.sheet.advancement?.buys ?? [];

  const take = async (offer: RulesetAdvancementOffer) => {
    const next = buyRulesetAdvancement(definition, build, offer, catalogs);
    if (!next || saving) return;
    setSaving(true);
    try {
      await onBuy(next);
    } catch {
      // The host reports the failure; the sheet and its points stay as they were.
    } finally {
      setSaving(false);
    }
  };

  if (!ready)
    return (
      <p className="text-xs text-[var(--muted-foreground)]" role="status">
        {localizeUi(failed ? "game.ruleset.advancement.failed" : "game.ruleset.advancement.loading")}
      </p>
    );
  return (
    <div className="mari-ruleset-advancement space-y-3">
      {buys.map((buy) => {
        const group = offers.filter((offer) => offer.buy === buy.id);
        if (!group.length) return null;
        const field = definition.sheet.fields.find((entry) => entry.id === buy.with);
        return (
          <section key={buy.id} className="space-y-1" data-buy={buy.id}>
            <h4 className="flex items-baseline justify-between gap-2 text-[0.6875rem] font-semibold text-[var(--foreground)]">
              <span>{text(buy.label)}</span>
              <span className="font-normal text-[var(--muted-foreground)]">
                {localizeUi("game.ruleset.advancement.left", {
                  points: rulesetAdvancementPoints(definition, build, buy),
                  label: text(field?.label ?? buy.with),
                })}
              </span>
            </h4>
            <ul className="max-h-72 space-y-1 overflow-y-auto pr-1">
              {group.map((offer) => (
                <li
                  key={`${offer.kind}:${offer.id}`}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-2 py-1"
                >
                  <span className="min-w-0 text-xs text-[var(--foreground)]">
                    {text(offer.label)}
                    {offer.next !== undefined && (
                      <span className="ml-1.5 tabular-nums text-[var(--muted-foreground)]">
                        {localizeUi("game.ruleset.advancement.step", { now: offer.now, next: offer.next })}
                      </span>
                    )}
                    {offer.summary && (
                      <span className="block text-[0.6875rem] text-[var(--muted-foreground)]">
                        {text(offer.summary)}
                      </span>
                    )}
                    {offer.short === "climb" && (
                      <span className="block text-[0.6875rem] text-[var(--muted-foreground)]">
                        {localizeUi("game.ruleset.advancement.climb")}
                      </span>
                    )}
                  </span>
                  <button
                    type="button"
                    disabled={disabled || saving || !!offer.short}
                    onClick={() => void take(offer)}
                    aria-label={localizeUi("game.ruleset.advancement.buy", {
                      name: text(offer.label),
                      cost: offer.cost,
                    })}
                    className="shrink-0 rounded-lg border border-[var(--border)] px-2 py-1 text-[0.6875rem] tabular-nums text-[var(--foreground)] transition-colors hover:bg-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {localizeUi("game.ruleset.advancement.cost", { cost: offer.cost })}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {offers.length === 0 && (
        <p className="text-xs text-[var(--muted-foreground)]">{localizeUi("game.ruleset.advancement.nothing")}</p>
      )}
    </div>
  );
}

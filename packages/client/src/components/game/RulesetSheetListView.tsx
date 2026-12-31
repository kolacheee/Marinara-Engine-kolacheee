// A list on a ruleset's sheet, to be read: on the full sheet and on the game menu's Skills page.
import { Check } from "lucide-react";
import type { RulesetDefinition, RulesetList } from "@marinara-engine/shared";
import { useRulesetText, type RulesetText } from "../../lib/ruleset-text";

const cardClass = "rounded-lg border border-[var(--border)] bg-[var(--secondary)] px-2 py-1.5";
const labelClass = "text-[0.6875rem] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]";

/** One cell in words, or nothing where it holds nothing worth reading. */
function cellText(column: RulesetList["columns"][number], value: unknown, text: RulesetText, yes: string): string[] {
  if (value === undefined || value === null || value === "" || value === false) return [];
  // "None" of something is nothing to sum a row up by.
  if (column.type === "enum" && value === "none") return [];
  const label = text(column.label);
  if (value === true) return [`${label}: ${yes}`];
  if (column.type === "enum") return typeof value === "string" ? [text(column.valueLabels?.[value] ?? value)] : [];
  if (typeof value === "number") return [`${label} ${value}`];
  return typeof value === "string" ? [text(value)] : [];
}

/** A list by its rows' names, under a heading for each
 *  place a number column puts them in ("Cantrips", "1st level"), with a tick for a yes-or-no column. */
export function RulesetSheetListView({
  definition,
  list,
  rows,
  yes,
  use,
}: {
  definition: RulesetDefinition;
  list: RulesetList;
  rows: unknown;
  yes: string;
  /** Puts one of its rows to use in the story, where the screen it stands on can. */
  use?: {
    label: string;
    of: (name: string) => string;
    onUse: (name: string) => void;
    /** What it costs and there is none left of, by the pool's name. */
    short?: (name: string) => string | undefined;
  };
}) {
  const text = useRulesetText();
  const display = list.display;
  const summary = definition.gm.sheetSummary.lists.find((entry) => entry.list === list.id);
  const nameColumn =
    summary?.nameColumn ?? list.pools?.nameColumn ?? list.columns.find((column) => column.type === "text")?.id;
  const entries = (Array.isArray(rows) ? rows : []).flatMap((raw, index) => {
    if (!raw || typeof raw !== "object") return [];
    const row = raw as Record<string, unknown>;
    const name = nameColumn ? row[nameColumn] : undefined;
    if (typeof name !== "string" || !name.trim()) return [];
    const place = display?.by ? row[display.by.column] : undefined;
    return [
      {
        key: `${index}`,
        name: name.trim(),
        place: typeof place === "number" && Number.isInteger(place) ? place : undefined,
        // What the ruleset itself sums the row up by: a power's cost, a weapon's dice.
        detail: (summary?.columns ?? []).flatMap((id) => {
          const column = list.columns.find((one) => one.id === id);
          return column && id !== display?.mark && id !== display?.by?.column
            ? cellText(column, row[id], text, yes)
            : [];
        }),
        notes: typeof row.notes === "string" ? row.notes : undefined,
        marked: display?.mark ? row[display.mark] === true : false,
      },
    ];
  });
  const groups = new Map<number | undefined, typeof entries>();
  for (const entry of entries) groups.set(entry.place, [...(groups.get(entry.place) ?? []), entry]);
  const ordered = [...groups.entries()].sort(([left], [right]) => (left ?? -1) - (right ?? -1));
  return (
    <div className="mari-ruleset-sheet__list space-y-1.5" data-list={list.id}>
      <p className={`mari-ruleset-sheet__heading ${labelClass}`}>{text(list.label)}</p>
      {entries.length === 0 && <p className="text-[0.6875rem] text-[var(--muted-foreground)]">—</p>}
      {ordered.map(([place, group]) => (
        <div key={place ?? "none"} className="space-y-1">
          {place !== undefined && display?.by && (
            <p className="text-[0.6875rem] font-semibold text-[var(--foreground)]">
              {text(display.by.labels[place] ?? String(place))}
            </p>
          )}
          <ul className="m-0 grid list-none gap-1 p-0 sm:grid-cols-2">
            {group.map((entry) => (
              <li
                key={entry.key}
                className={`mari-ruleset-sheet__list-row flex items-center gap-1.5 ${cardClass}`}
                data-marked={entry.marked ? "true" : undefined}
              >
                {display?.mark && (
                  <span
                    className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
                    title={entry.marked ? yes : undefined}
                  >
                    {entry.marked && <Check size={12} aria-label={yes} className="text-[var(--primary)]" />}
                  </span>
                )}
                <span
                  className="min-w-0 break-words text-xs text-[var(--foreground)]"
                  title={entry.notes ? text(entry.notes) : undefined}
                >
                  {text(entry.name)}
                  {entry.detail.length > 0 && (
                    <small className="block text-[0.6875rem] text-[var(--muted-foreground)]">
                      {entry.detail.join(" · ")}
                    </small>
                  )}
                </span>
                {use && (
                  <button
                    type="button"
                    className="gm-button ml-auto shrink-0"
                    aria-label={use.of(text(entry.name))}
                    disabled={!!use.short?.(entry.name)}
                    title={use.short?.(entry.name)}
                    onClick={() => use.onUse(text(entry.name))}
                  >
                    {use.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

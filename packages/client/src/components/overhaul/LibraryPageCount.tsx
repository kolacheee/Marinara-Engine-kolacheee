// ──────────────────────────────────────────────
// UI overhaul: the plain count beside a Library page's title ("9 characters")
//
// Every Library page says how many items it holds, in the same unit as its count in the Library list (QC panel 7
// p2-10, owner's call: a plain count in every header). Sections with a Library-list count reuse that number and its
// words (library-count-label.ts), so the two never disagree; the Assets tabs, which have no list count, pass their
// own words. `extra` adds a second count after a dot ("6 connections · 10 models", owner's call on the QC panel 7
// board: the Connections header counts both, in the words the page uses).
// ──────────────────────────────────────────────
import { useLibraryCountLabel, useLibraryCounts } from "./LibraryNav";

export function LibraryPageCount({
  section,
  text,
  extra,
}: {
  section?: string;
  text?: string | null;
  extra?: string | null;
}) {
  if (text !== undefined) return text ? <small className="ov-page-count">{text}</small> : null;
  return section ? <SectionCount section={section} extra={extra} /> : null;
}

function SectionCount({ section, extra }: { section: string; extra?: string | null }) {
  const counts = useLibraryCounts();
  const label = useLibraryCountLabel()(section, counts[section]);
  if (!label) return null;
  return (
    <small className="ov-page-count">
      {label}
      {extra ? <span> · </span> : null}
      {extra}
    </small>
  );
}

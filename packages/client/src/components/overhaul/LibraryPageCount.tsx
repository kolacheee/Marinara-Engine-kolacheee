// ──────────────────────────────────────────────
// UI overhaul: the plain count beside a Library page's title ("9 characters")
//
// Every Library page says how many items it holds, in the same unit as its count in the Library list (QC panel 7
// p2-10, owner's call: a plain count in every header). Sections with a Library-list count reuse that number and its
// words (library-count-label.ts), so the two never disagree; the Assets tabs, which have no list count, pass their
// own words.
// ──────────────────────────────────────────────
import { useLibraryCountLabel, useLibraryCounts } from "./LibraryNav";

export function LibraryPageCount({ section, text }: { section?: string; text?: string | null }) {
  if (text !== undefined) return text ? <small className="ov-page-count">{text}</small> : null;
  return section ? <SectionCount section={section} /> : null;
}

function SectionCount({ section }: { section: string }) {
  const counts = useLibraryCounts();
  const label = useLibraryCountLabel()(section, counts[section]);
  return label ? <small className="ov-page-count">{label}</small> : null;
}

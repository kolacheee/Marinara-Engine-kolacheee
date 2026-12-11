// regression-layout: source-path these are stylesheet rules, so the stylesheet's text is what is checked.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Ultrawide editors: the Inspector and the narrower card fields only exist from a wide main area (120rem) up, so
// 1440 and 1920 windows and each side of a split view keep today's full-width editor (owner, Nov 27 and Dec 2).
const css = readFileSync(
  new URL("../../../packages/client/src/styles/ultrawide-editor.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//gu, "");

const layoutRules = [...css.matchAll(/([^{}]*\.mari-editor-content-inner[^{}]*|[^{}]*\.ov-ed > \.uw-[^{}]*)\{/gu)];
assert.ok(layoutRules.length >= 4, "the editor layout rules are found");
for (const rule of layoutRules) {
  const before = css.slice(0, rule.index);
  const opened = before.lastIndexOf("@container");
  assert.ok(opened >= 0, `${rule[1].trim()} sits inside a container query`);
  const query = css.slice(opened, css.indexOf("{", opened));
  assert.match(query, /@container mari-main \(min-width: 1[27]0rem\)/u, `${rule[1].trim()} is a wide or ultra rule`);
}
// The middle column grows between the rail and the Inspector (owner, Dec 11: QC panel 7, call 15), no longer a
// centred 60rem / 64rem column.
assert.match(css, /\.ov-ed:has\(> \.uw-ins\) \.mari-editor-content-inner \{\s+max-width: 120rem;/u);
assert.doesNotMatch(css, /max-width: (?:60|64)rem/u);
assert.match(css, /@container mari-main \(min-width: 170rem\) \{\s+\.ov-ed > \.uw-ins \{\s+width: 46rem;/u);
// Editors no longer centre at the 82rem page width; list pages and Mari's page still do (ultrawide.css).
const pageCss = readFileSync(
  new URL("../../../packages/client/src/styles/ultrawide.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//gu, "");
assert.doesNotMatch(pageCss, /\.mari-editor-shell/u);
assert.match(
  pageCss,
  /\.mari-detail-editor-surface > \.ov-mari > :not\(\.sr-only\) \{[^}]*max-width: var\(--ov-page-max\)/u,
);
// Physical sides only, with right-to-left overrides (the build rejects logical properties).
assert.doesNotMatch(css, /(?:margin|padding|inset|border)-(?:inline|block)/u);
assert.match(css, /\[dir="rtl"\] \.ov-ed > \.uw-ins/u);

console.log("ultrawide editor stylesheet: ok");

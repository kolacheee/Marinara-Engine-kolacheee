/** Normalize a displayed or recorded Game Mode choice for stable comparison. */
export function normalizeChoiceText(value: string): string {
  return value
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/\s+/g, " ")
    .toLocaleLowerCase();
}

/** The story's choices with the Engine's own beside them (pay for a roll, push it). Where the story offers to push the
 *  roll itself, the Engine's push is left out: it stood there twice (Sonnet Call of Cthulhu playtest, 2027-01-01). */
export function withLateChoices(shown: string[], late: string[]): string[] {
  if (shown === late) return shown;
  const pushes = (choice: string) => /^\W*push\b/iu.test(choice);
  return [...shown, ...(shown.some(pushes) ? late.filter((choice) => !pushes(choice)) : late)];
}

import { figureLook, type FigureLook } from "./figure-look";

/** Somebody in another form (a war form, a wild shape) as its creature. `kit` is false for a picture of their own. */
export const inForm = (one: { id: string; drawnAs?: string }, kit: string | null | undefined | false) =>
  one.drawnAs && kit !== false ? { id: one.id, name: one.drawnAs, kit, pictureless: true } : undefined;

/** An attack made with no weapon at all. */
const UNARMED = /\b(?:claws?|talons?|bites?|fangs?|jaws|teeth|fists?|punch(?:es)?|kicks?|slam|horns?|tentacles?)\b/i;

/** What is known of a foe, with the weapon of its main attack in its hand. The weapon the story tells of stays. */
export function withWeapon<T extends { look?: FigureLook }>(telling: T, wields: string | undefined): T {
  if (!wields || telling.look?.arm) return telling;
  const arm = figureLook(wields).arm ?? (UNARMED.test(wields) ? "none" : undefined);
  return arm ? { ...telling, look: { ...telling.look, arm } } : telling;
}

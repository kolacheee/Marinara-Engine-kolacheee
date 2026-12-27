/** Somebody in another form (a war form, a wild shape) as its creature. `kit` is false for a picture of their own. */
export const inForm = (one: { id: string; drawnAs?: string }, kit: string | null | undefined | false) =>
  one.drawnAs && kit !== false ? { id: one.id, name: one.drawnAs, kit, pictureless: true } : undefined;

/** Whether the world being drawn is a cozy one (shared edits.ts `cozy`): nobody in it is drawn with a weapon. Set by the
 *  game's own surface before anybody is drawn. */
let unarmed = false;

export const setUnarmedWorld = (on: boolean): void => {
  unarmed = on;
};
export const unarmedWorld = (): boolean => unarmed;

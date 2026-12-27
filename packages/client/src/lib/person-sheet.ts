import { worldTitleSex } from "@marinara-engine/shared";
import { figureLook, type FigureLook } from "./figure-look";
import { defaultPartySpriteArt } from "./party-sprite-member";
import { femByName, nameLook } from "./told-look";
import { unarmedWorld } from "./unarmed-world";

/** The walk sheet of one of the story's people, the same in the town, beside their words and in a fight: somebody of the
 *  town, in its everyday clothes, unless more is told of them (lib/hd2d/folk3d/companion.js). */
export function personSheet(kit: string | null | undefined, name: string, about?: FigureLook): string | undefined {
  const told = { ...figureLook(nameLook(name, kit)), ...about };
  const titled = worldTitleSex(name); // Father Halloran is a man, whoever else the telling spoke of
  const fem = titled ? titled === "woman" : (told.fem ?? femByName(name)); // the name, until the game has told
  const look = JSON.stringify({ ...told, fem, folk: true, ...(unarmedWorld() ? { unarmed: true } : {}) });
  return defaultPartySpriteArt(kit, 0, import.meta.env.BASE_URL, name, look).pack.sheets[0]?.png;
}

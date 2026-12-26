// A world's own setting as a maker writes it by hand: its groups, dated past, peoples, cultures, faiths, places
// held outside nature, war and feasts, over the world as it stands. It is kept in the world's brief, whose names of
// places are then any of the made world's (`hand`); nothing of it moves the map. Capability API 1.889.
import type { WorldBrief } from "../../schemas/world-brief.schema.js";
import type { CompiledWorld } from "./compile.js";
import { worldPlaceNamed } from "./edits.js";

/** The parts of a brief a maker writes as the world's setting. */
export const WORLD_SETTING_KEYS = Object.freeze([
  "premise",
  "events",
  "groups",
  "peoples",
  "folk",
  "faiths",
  "environments",
  "war",
  "festivals",
  "ownFestivals",
] as const);
export type WorldSetting = Pick<WorldBrief, (typeof WORLD_SETTING_KEYS)[number]>;

export const worldSettingOf = (brief: WorldBrief): WorldSetting =>
  Object.fromEntries(
    WORLD_SETTING_KEYS.flatMap((key) => (brief[key] === undefined ? [] : [[key, brief[key]]])),
  ) as WorldSetting;

/** A brief whose places are read again by `placeOf`: a name it gives nothing for goes, and what cannot be without it. */
export function worldBriefPlaced(brief: WorldBrief, placeOf: (name: string) => string | undefined): WorldBrief {
  const every = (names: readonly string[]) => [...new Set(names.flatMap((name) => placeOf(name) ?? []))];
  const one = <Item extends object, Key extends keyof Item>(item: Item, key: Key): Item => {
    if (item[key] === undefined) return item;
    const { [key]: name, ...rest } = item;
    const now = placeOf(name as string);
    return (now ? { ...rest, [key]: now } : rest) as Item;
  };
  // A side of the war that is no place is a group or a people.
  const sides = brief.war?.sides?.map((name) => placeOf(name) ?? name) as [string, string] | undefined;
  return {
    ...brief,
    groups: brief.groups.map((group) => one(group, "seat")),
    events: brief.events.map((event) => ({ ...event, places: every(event.places) })),
    peoples: brief.peoples.map((people) => one(people, "home")),
    folk: brief.folk.map((folk) => ({ ...folk, places: every(folk.places) })),
    faiths: brief.faiths.map((faith) => ({ ...faith, holy: every(faith.holy) })),
    environments: brief.environments.flatMap((each) => {
      const place = each.place === "world" ? "world" : placeOf(each.place);
      return place ? [{ ...each, place }] : [];
    }),
    ...(brief.festivals
      ? {
          festivals: brief.festivals.flatMap((feast) => {
            const kept = one(feast, "place");
            return feast.place && !kept.place ? [] : [kept];
          }),
        }
      : {}),
    ...(brief.war && sides ? { war: { ...brief.war, sides } } : {}),
  };
}

/** A setting written by hand after its world changed: each place it names by what it is called now, by its id (`ids`
 *  where the world was grown again and gave them new ones). One written with the world is left as it is. */
export function worldSettingMoved(
  brief: WorldBrief,
  before: CompiledWorld,
  after: CompiledWorld,
  ids: Readonly<Record<string, string>> = {},
): WorldBrief {
  if (!brief.hand) return brief;
  const now = new Map(after.places.map((place) => [place.id, place.name]));
  return worldBriefPlaced(brief, (name) => {
    const place = worldPlaceNamed(before.places, name);
    return place && now.get(ids[place.id] ?? place.id);
  });
}

/** The Capability API minor a shipped world's brief needs: an older Engine refuses keys it does not know. */
export const worldBriefCapabilityMinor = (brief: Pick<WorldBrief, "hand" | "festivals" | "ownFestivals">): number =>
  brief.hand || brief.festivals || brief.ownFestivals ? 889 : 0;

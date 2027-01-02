// The people a game's lorebooks tell, read again while the game is played: an edited lore entry reaches the world's
// people (their looks, manner, habits, secrets, ties, and who is held or can be hired), a group's new named members, and
// the named people in no group. The world's places, groups and leaders stay as they are, because the world's past
// already has them; the Game Master can still play a change of leader in the story.
import type { WorldBrief, WorldBriefGroup } from "../../schemas/world-brief.schema.js";

type PersonTold = NonNullable<WorldBriefGroup["looks"]>[number];
type Loner = NonNullable<WorldBrief["loners"]>[number];

const key = (name: string) => name.trim().toLowerCase();
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Lore entries read with the names in them as the brief writes them: a read person replaces the one of the same
 *  name, a new one is added (up to the brief's limit), and a person the lore no longer names is kept. */
function mergedPeople<T extends { name: string }>(
  was: T[] | undefined,
  read: T[] | undefined,
  limit: number,
  changed: Set<string>,
): T[] | undefined {
  if (!read?.length) return was;
  const out = [...(was ?? [])];
  for (const person of read) {
    const at = out.findIndex((each) => key(each.name) === key(person.name));
    if (at >= 0) {
      if (!same(out[at], person)) {
        out[at] = person;
        changed.add(person.name);
      }
    } else if (out.length < limit) {
      out.push(person);
      changed.add(person.name);
    }
  }
  return out;
}

/** The brief with the people its lorebooks tell now, and the names of the people that changed. */
export function worldBriefWithLorePeople(
  brief: WorldBrief,
  read: { groups?: WorldBriefGroup[]; loners?: Loner[] },
): { brief: WorldBrief; changed: string[] } {
  const changed = new Set<string>();
  const groups = brief.groups.map((group) => {
    const told = read.groups?.find((each) => key(each.name) === key(group.name));
    if (!told) return group;
    const looks = mergedPeople<PersonTold>(group.looks, told.looks, 13, changed);
    const members = [...(group.members ?? [])];
    for (const name of told.members ?? [])
      if (
        members.length < 12 &&
        !members.some((each) => key(each) === key(name)) &&
        key(name) !== key(group.leader ?? "")
      ) {
        members.push(name);
        changed.add(name);
      }
    return {
      ...group,
      ...(looks ? { looks } : {}),
      ...(members.length ? { members } : {}),
    };
  });
  // A loner the lore now places in one of the groups is that group's, not also a loner.
  const inGroups = new Set(groups.flatMap((group) => [group.leader ?? "", ...(group.members ?? [])].map(key)));
  const loners = mergedPeople<Loner>(
    brief.loners,
    read.loners?.filter((each) => !inGroups.has(key(each.name))),
    12,
    changed,
  );
  if (!changed.size) return { brief, changed: [] };
  return { brief: { ...brief, groups, ...(loners?.length ? { loners } : {}) }, changed: [...changed] };
}

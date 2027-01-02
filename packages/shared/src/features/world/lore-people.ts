// The people a game's lorebooks tell, read again while the game is played: an edited lore entry reaches the world's
// people (their looks, manner, habits, secrets, ties, and who is held or can be hired), a group's new named members, and
// the named people in no group. The world's places, groups and leaders stay as they are, because the world's past
// already has them; the Game Master can still play a change of leader in the story.
import type { WorldBrief, WorldBriefGroup } from "../../schemas/world-brief.schema.js";

type PersonTold = NonNullable<WorldBriefGroup["looks"]>[number];
type Loner = NonNullable<WorldBrief["loners"]>[number];

const key = (name: string) => name.trim().toLowerCase();
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const TITLE =
  /^(?:dr|doc|mr|mrs|ms|miss|sir|lady|lord|father|sister|brother|cpt|capt|captain|sgt|sn|tsgt|msgt|sgm|lt|1lt|2lt|maj|col|gen|pvt|cpl|spc|pfc)\.?$/u;
const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
const nameWords = (name: string) => words(name).filter((word) => !TITLE.test(word));

/** The same person under another form of their name: one of their other names, or a shorter form of the full name
 *  ("Dr. Hong" is "Dr. Kylie Hong", "Ortiz" is "SN Maria Ortiz"). */
function samePerson(a: { name: string; aka?: string[] }, b: { name: string; aka?: string[] }): boolean {
  const names = (each: { name: string; aka?: string[] }) => [each.name, ...(each.aka ?? [])].map(key);
  const theirs = new Set(names(b));
  if (names(a).some((name) => theirs.has(name))) return true;
  const [short, long] = [nameWords(a.name), nameWords(b.name)].sort((x, y) => x.length - y.length);
  return !!short?.length && short.length < long!.length && short.every((word) => long!.includes(word));
}

/** A name in a list of names, in any of its forms. */
const namedIn = (names: readonly string[], name: string) => names.some((each) => samePerson({ name: each }, { name }));

/** Whether a new reading of a line says something new: a reworded line with the same words, or a shorter line the old
 *  one already says ("Snake Pit" for "imprisoned in the Snake Pit by SERPENTES"), is not a change. */
function saysMore(was: unknown, now: unknown): boolean {
  if (typeof was !== "string" || typeof now !== "string") return !same(was, now);
  const old = new Set(words(was)),
    fresh = words(now);
  if (!fresh.length) return false;
  const shared = fresh.filter((word) => old.has(word)).length;
  return shared < fresh.length && shared / new Set([...old, ...fresh]).size < 0.7;
}

/** One person as the lore tells them now, kept under the world's name for them: a line the new reading leaves out or
 *  only rewords stays as it was. */
function mergedPerson<T extends { name: string; aka?: string[] }>(was: T, read: T): { person: T; changed: boolean } {
  const out: Record<string, unknown> = { ...was };
  let changed = false;
  for (const [field, value] of Object.entries(read)) {
    if (field === "name" || value === undefined || value === "") continue;
    if (field === "aka") {
      const aka = [...new Set([...(was.aka ?? []), ...(value as string[]), read.name])].filter(
        (name) => key(name) !== key(was.name),
      );
      if (aka.length !== (was.aka ?? []).length) changed = true;
      out.aka = aka.slice(0, 6);
      continue;
    }
    if (saysMore(out[field], value)) {
      out[field] = value;
      changed = true;
    }
  }
  return { person: out as T, changed };
}

/** Lore entries read with the names in them as the brief writes them: a read person updates the one the world has
 *  under any form of their name, a new one is added (up to the brief's limit), and a person the lore no longer names
 *  is kept. */
function mergedPeople<T extends { name: string; aka?: string[] }>(
  was: T[] | undefined,
  read: T[] | undefined,
  limit: number,
  changed: Set<string>,
): T[] | undefined {
  if (!read?.length) return was;
  const out = [...(was ?? [])];
  for (const person of read) {
    const at = out.findIndex((each) => samePerson(each, person));
    if (at >= 0) {
      const merged = mergedPerson(out[at]!, person);
      if (merged.changed) {
        out[at] = merged.person;
        changed.add(out[at]!.name);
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
        !namedIn([...members, group.leader ?? ""], name) &&
        !(looks ?? []).some(
          (each) => samePerson(each, { name }) && namedIn([...members, group.leader ?? ""], each.name),
        )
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
  const inGroups = groups.flatMap((group) => [group.leader ?? "", ...(group.members ?? [])]).filter(Boolean);
  const loners = mergedPeople<Loner>(
    brief.loners,
    read.loners?.filter((each) => !namedIn(inGroups, each.name)),
    12,
    changed,
  );
  if (!changed.size) return { brief, changed: [] };
  return { brief: { ...brief, groups, ...(loners?.length ? { loners } : {}) }, changed: [...changed] };
}

/** Combat IDs can differ from card IDs. A name fallback is safe only when unambiguous. */
export function findPartySpriteMember<T extends { id: string; name: string }>(
  members: readonly T[],
  id: string,
  name: string,
): T | null {
  const exact = members.find((member) => member.id === id);
  if (exact) return exact;
  const normalized = name.trim().toLocaleLowerCase();
  const matches = members.filter((member) => member.name.trim().toLocaleLowerCase() === normalized);
  return matches.length === 1 ? matches[0]! : null;
}

/** Scene slots follow party order, including members without validated art. Never promote a
 * follower's sheet into the leader's slot or collapse gaps between members. */
export function partySpriteMemberSheets<T extends { id: string; name: string }>(
  members: readonly T[],
  sheetFor: (id: string, name: string) => string | null,
): readonly (string | null)[] {
  return members.map((member) => sheetFor(member.id, member.name));
}

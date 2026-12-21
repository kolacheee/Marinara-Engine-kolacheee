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

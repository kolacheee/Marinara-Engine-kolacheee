import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { sheetPngSize, type CreaturePack, type CreaturePackCreature } from "@marinara-engine/shared";
import { decodePartySprite } from "../../lib/party-sprite-image";
import { findPartySpriteMember, partySpriteMemberSheets } from "../../lib/party-sprite-member";

interface Member {
  id: string;
  name: string;
  partySprite?: unknown;
}
type Art = { pack: CreaturePack; creature: CreaturePackCreature };
const PartySpriteContext = createContext<(id: string, name: string) => Art | null>(() => null);
export const usePartySpriteArt = () => useContext(PartySpriteContext);
const PartySpriteSheetsContext = createContext<readonly (string | null)[] | undefined>(undefined);
/** Validated sheets in party order; undefined outside a game preserves the scenes' legacy party. */
export const usePartySpriteSheets = () => useContext(PartySpriteSheetsContext);

/** Validate imported pixels once per mounted party, then reuse the normal board art renderer. */
export function PartySpriteProvider({ members, children }: { members: readonly Member[]; children: ReactNode }) {
  const [ready, setReady] = useState<{ members: readonly Member[]; art: Map<string, Art> } | null>(null);
  useEffect(() => {
    let active = true;
    void Promise.all(
      members.map(async (member): Promise<[string, Art] | null> => {
        if (!member.partySprite) return null;
        try {
          const sprite = await decodePartySprite(member.partySprite);
          const size = sheetPngSize(sprite.png)!;
          const creature: CreaturePackCreature = {
            id: "party",
            match: [member.name],
            size: "medium",
            w: 1,
            h: 2,
            frames: 3,
            variants: [{ sheet: "party", x: 0, y: 0 }],
          };
          const pack: CreaturePack = {
            creaturePackVersion: 1,
            id: "party",
            name: "party",
            version: 1,
            tileSize: size.width / 3,
            sheets: [{ id: "party", png: sprite.png, ...size }],
            creatures: [creature],
          };
          return [member.id, { pack, creature }];
        } catch {
          return null;
        }
      }),
    ).then((entries) => {
      if (active) setReady({ members, art: new Map(entries.filter((entry) => entry !== null)) });
    });
    return () => {
      active = false;
    };
  }, [members]);
  const artFor = useMemo(
    () => (id: string, name: string) => {
      if (ready?.members !== members) return null;
      const member = findPartySpriteMember(members, id, name);
      return member ? (ready.art.get(member.id) ?? null) : null;
    },
    [members, ready],
  );
  const sheets = useMemo(
    () => partySpriteMemberSheets(members, (id, name) => artFor(id, name)?.pack.sheets[0]?.png ?? null),
    [members, artFor],
  );
  return (
    <PartySpriteContext.Provider value={artFor}>
      <PartySpriteSheetsContext.Provider value={sheets}>{children}</PartySpriteSheetsContext.Provider>
    </PartySpriteContext.Provider>
  );
}

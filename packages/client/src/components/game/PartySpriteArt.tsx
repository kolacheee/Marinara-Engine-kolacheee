import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { sheetPngSize, type CreaturePack, type CreaturePackCreature } from "@marinara-engine/shared";
import { type EquippedWeapon, type FigureLook } from "../../lib/figure-look";
import { companionLook } from "../../lib/told-look";
import { useChangedMembers } from "../../hooks/use-ruleset-members";
import { inShape, withBeast } from "../../lib/tamed-beast";
import { withGear } from "../../lib/party-gear";
import { decodePartySprite } from "../../lib/party-sprite-image";
import { defaultPartySpriteArt, findPartySpriteMember, partySpriteMemberSheets } from "../../lib/party-sprite-member";

interface Member {
  id: string;
  name: string;
  partySprite?: unknown;
  /** What their card says they look like: its appearance, else its description. */
  about?: string;
  /** The same with what the story told of them (lib/told-look.ts lookTold). */
  look?: FigureLook;
  /** What they have equipped (lib/equipped-weapon.ts), for their figure to hold. */
  weapon?: EquippedWeapon;
  /** The tamed beast at their side (lib/tamed-beast.ts). */
  beast?: string;
}
type Art = { pack: CreaturePack; creature: CreaturePackCreature };
const PartySpriteKitContext = createContext<string | null | undefined>(undefined);
export const usePartySpriteKit = () => useContext(PartySpriteKitContext);
const PartySpriteContext = createContext<(id: string, name: string, includeDefault?: boolean) => Art | null>(
  () => null,
);
export const usePartySpriteArt = () => useContext(PartySpriteContext);
const PartySpriteSheetsContext = createContext<readonly (string | null)[] | undefined>(undefined);
/** Validated card sheets or kit defaults in party order; undefined outside a game preserves the legacy party. */
export const usePartySpriteSheets = () => useContext(PartySpriteSheetsContext);
/** What is known of a foe by name: what the story says they look like, and whether several here go by that name. */
export interface FoeTelling {
  look?: FigureLook;
  many?: boolean;
  /** Their walk sheet, for somebody the story already showed. */
  sheet?: string;
  /** What the fight itself was told they look like, for a creature nobody has in a book. */
  said?: string;
}
export const FoeTellingContext = createContext<(name: string, said?: string) => FoeTelling>(() => ({}));
export const useFoeTelling = () => useContext(FoeTellingContext);
const ReserveSheetContext = createContext<(name: string) => string | undefined>(() => undefined);
/** Somebody in reserve is the same person when they speak or stand in the journal. */
export const useReserveSheet = () => useContext(ReserveSheetContext);
const PartyBeastContext = createContext<(id: string, name: string) => string | undefined>(() => undefined);
/** The tamed beast at a party member's side, for a fight to draw beside them. */
export const usePartyBeast = () => useContext(PartyBeastContext);
const PartyWalkersContext = createContext<readonly (string | null)[] | undefined>(undefined);
/** The sheets as the places the party walks through take them: a tamer's brings their beast, and whoever has no health
 *  left lies on the ground ("#down", lib/hd2d/party-figures.js). */
export const usePartyWalkers = () => useContext(PartyWalkersContext);

/** Validate imported pixels once per mounted party, then reuse the normal board art renderer. */
export function PartySpriteProvider({
  members,
  reserveSheets = "[]",
  kitId,
  children,
}: {
  members: readonly Member[];
  /** The walk sheets of those in reserve, as JSON pairs of a name in small letters and a sheet. */
  reserveSheets?: string;
  kitId?: string | null;
  children: ReactNode;
}) {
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
            sheets: [{ id: "party", png: withGear(sprite.png, member.look), ...size }],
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
  const defaults = useMemo(
    () =>
      members.map((member, slot) => {
        const look = companionLook(member.name, member.look ?? member.about, member.weapon, kitId);
        // A leader without a card is the setting's own hero; one with a name is somebody from the start, or they would
        // turn into somebody else with the first word the story tells of their looks.
        // (nor would one the world's maker described)
        const own = slot > 0 || member.id !== "persona:default" || Boolean(member.about);
        const art = defaultPartySpriteArt(kitId, slot, import.meta.env.BASE_URL, own ? member.name : "", look);
        // the setting's hero has no look of their own to carry the colors in
        return own
          ? art
          : {
              ...art,
              pack: {
                ...art.pack,
                sheets: art.pack.sheets.map((sheet) => ({ ...sheet, png: withGear(sheet.png, member.look) })),
              },
            };
      }),
    [members, kitId],
  );
  const artFor = useMemo(
    () =>
      (id: string, name: string, includeDefault = true) => {
        const member = findPartySpriteMember(members, id, name);
        if (!member) return null;
        return (
          (ready?.members === members ? ready.art.get(member.id) : null) ??
          (includeDefault ? defaults[members.indexOf(member)]! : null)
        );
      },
    [members, ready, defaults],
  );
  const sheets = useMemo(
    () => partySpriteMemberSheets(members, (id, name) => artFor(id, name)?.pack.sheets[0]?.png ?? null),
    [members, artFor],
  );
  const reserveSheet = useMemo(() => {
    const known = (JSON.parse(reserveSheets) as Array<[string, string]>).map(([name, sheet]) => ({
      id: "",
      name,
      sheet,
    }));
    return (name: string) => findPartySpriteMember(known, name, name)?.sheet;
  }, [reserveSheets]);
  const beastOf = useMemo(
    () => (id: string, name: string) => findPartySpriteMember(members, id, name)?.beast,
    [members],
  );
  const changed = useChangedMembers(members.map((member) => member.name));
  const walkers = useMemo(() => {
    const now = changed ? (JSON.parse(changed) as Array<boolean | string>) : [];
    return sheets.map((sheet, i) => {
      const as = now[i];
      if (typeof as === "string") return inShape(sheet, as);
      const own = withBeast(sheet, members[i]?.beast);
      return own && as ? `${own}#down` : own;
    });
  }, [sheets, members, changed]);
  return (
    <PartySpriteKitContext.Provider value={kitId}>
      <PartySpriteContext.Provider value={artFor}>
        <PartySpriteSheetsContext.Provider value={sheets}>
          <PartyWalkersContext.Provider value={walkers}>
            <ReserveSheetContext.Provider value={reserveSheet}>
              <PartyBeastContext.Provider value={beastOf}>{children}</PartyBeastContext.Provider>
            </ReserveSheetContext.Provider>
          </PartyWalkersContext.Provider>
        </PartySpriteSheetsContext.Provider>
      </PartySpriteContext.Provider>
    </PartySpriteKitContext.Provider>
  );
}

import { useMemo, useRef, useState } from "react";
import type { Combatant, GameFightRound } from "@marinara-engine/shared";
import { useTranslation } from "react-i18next";
import type { Stage3dApi } from "../../lib/board3d/stage";
import { outInSpace } from "../../lib/out-in-space";
import type { SceneryOptions } from "../../lib/board3d/scenery";
import { useRulesetMembers } from "../../hooks/use-ruleset-members";
import type { FightDeck } from "../../lib/fight-scenery-words";
import { cn } from "../../lib/utils";
import { FightScenery } from "./FightScenery";
import { useFightPicture, type FightPictureAsk } from "./fight-picture";
import { Stage3dFigures } from "./Stage3dFigures";
import type { GameMenuCard, GameMenuMember, StoredMenuCard } from "./menu/game-menu-types";
import { memberBars, type MemberBar } from "./menu/member-bars";
import "../../styles/game-told-fight.css";

/** The most opponents drawn: a crowd past it is told by its count. */
const FOES_DRAWN = 6;
const INDOORS = ["castle", "mansion", "dungeon", "cave", "spaceship"];

/** How much is left, of how much. */
const shownOf = (bar: MemberBar) => `${bar.value}/${bar.max}`;

export type ToldFoe = { name: string; count?: number; left: number };
export const toldFoeState = (left: number) => (left >= 1 ? "unhurt" : left > 0.5 ? "hurt" : "badlyHurt");

const standIn = (id: string, name: string, side: Combatant["side"], hp: number, maxHp: number): Combatant => ({
  id,
  name,
  side,
  hp,
  maxHp,
  attack: 0,
  defense: 0,
  speed: 0,
  level: 1,
});

/**
 * A fight the story tells, seen: the place it happens in, with the party on the left, the opponents on the right, and
 * how each of them is doing. It only shows; the story's window stays below it, and the story decides what happens.
 */
export function ToldFightStage({
  fight,
  environment,
  deck,
  picture: ask,
  weather,
  members,
  cards,
  storedCard,
  foes,
  lasting,
}: {
  /** Which fight it is, so that its scenery and its opponents keep one look. */
  fight: string;
  environment?: string;
  deck?: FightDeck;
  /** What a picture of the place is asked for by, in a game that has its fights pictured. */
  picture: FightPictureAsk;
  weather?: SceneryOptions["weather"];
  members: readonly GameMenuMember[];
  cards: Record<string, GameMenuCard>;
  storedCard?: (memberId: string) => StoredMenuCard | undefined;
  foes: readonly ToldFoe[];
  /** What still lasts on each of them, by name. */
  lasting?: GameFightRound["lasting"];
}) {
  const { t } = useTranslation();
  const ofRuleset = useRulesetMembers();
  const stage = useRef<Stage3dApi | null>(null);
  const [figures, setFigures] = useState<ReadonlySet<string>>(new Set());
  const [feet, setFeet] = useState<number | null>(null);
  const picture = useFightPicture(ask);

  const party = members.map((member) => {
    const stored = storedCard?.(member.id);
    const sheet = ofRuleset?.(stored);
    const bars: MemberBar[] = sheet?.bars ?? memberBars(cards[member.id], stored);
    // A ruleset's sheet says itself who is down: its first bar may be stress that counts up from nothing (Fate
    // playtests, 2026-12-29: both fencers drawn lying on the floor, unhurt, through the whole fight)
    const health = sheet ? { value: sheet.down ? 0 : 1, max: 1 } : bars.find((bar) => bar.kind === "hp" && !bar.open);
    return { member, health, bars: bars.filter((bar) => !bar.open).slice(0, 2) };
  });
  const opponents = useMemo(() => {
    const named = new Map<string, number>();
    return foes
      .flatMap((foe) => Array.from({ length: Math.min(foe.count ?? 1, FOES_DRAWN) }, () => foe))
      .slice(0, FOES_DRAWN)
      .map((foe) => {
        const nth = (named.get(foe.name) ?? 0) + 1;
        named.set(foe.name, nth);
        return { id: `told:${foe.name}:${nth}`, foe };
      });
  }, [foes]);

  const still = (name: string) => {
    const items = lasting?.find((one) => one.name.toLowerCase() === name.toLowerCase())?.items ?? [];
    return items.length > 0 && <small>{items.map((item) => item.label).join(", ")}</small>;
  };

  return (
    <section className="gm-skin gm-toldfight" aria-label={t("game.hud.fight")}>
      <FightScenery
        environment={environment}
        deck={deck}
        picture={picture}
        weather={weather}
        seed={fight}
        feet={feet}
      />
      <div className="gm-toldfight__ground">
        <Stage3dFigures
          party={party.map(({ member, health }) =>
            standIn(member.id, member.name, "player", health ? health.value : 1, health?.max ?? 1),
          )}
          enemies={opponents.map(({ id, foe }) => standIn(id, foe.name, "enemy", foe.left > 0 ? 1 : 0, 1))}
          indoors={INDOORS.includes(environment ?? "")}
          airless={outInSpace(environment, weather)}
          fight={fight}
          targetIds={[]}
          stage={stage}
          onFigures={setFigures}
          onFeet={setFeet}
          onFailed={() => setFigures(new Set())}
        />
        <ul className="gm-toldfight__side" aria-label={t("game.menu.title")}>
          {party.map(({ member, bars }) => (
            <li key={member.id}>
              <i data-stage-fighter={member.id} className={cn(!figures.has(member.id) && "is-empty")} />
              <div>
                <b title={member.name}>{member.name}</b>
                {bars.map((bar) => (
                  <span key={bar.label ?? bar.kind} className={`is-${bar.kind}`}>
                    <em>{bar.label ?? t(`game.menu.bar.${bar.kind}`)}</em>
                    <strong>{shownOf(bar)}</strong>
                    <i>
                      <i style={{ width: `${bar.max > 0 ? Math.min(100, (bar.value / bar.max) * 100) : 0}%` }} />
                    </i>
                  </span>
                ))}
                {still(member.name)}
              </div>
            </li>
          ))}
        </ul>
        <ul className="gm-toldfight__side is-foes" aria-label={t("game.hud.enemies")}>
          {opponents.map(({ id, foe }) => {
            const state = toldFoeState(foe.left);
            return (
              <li key={id}>
                <i data-stage-fighter={id} className={cn(!figures.has(id) && "is-empty")} />
                <div>
                  <b title={foe.name}>{foe.name}</b>
                  <span className={`is-${state}`}>
                    <em>{t(`game.hud.enemy.${state}`)}</em>
                  </span>
                  {still(foe.name)}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

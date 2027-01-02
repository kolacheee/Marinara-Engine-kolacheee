import {
  gameHurts,
  gameLifeSkillBook,
  gameLifeSkillsOf,
  gameWorldKitFromMetadata,
  GAME_LIFE_SKILL_MAX,
  MARINARA_XP_PER_LEVEL,
  normalizeGameInventoryStacks,
  readMarinaraCardProgression,
  worldHasMagic,
} from "@marinara-engine/shared";
import { useRulesetMembers } from "../../../hooks/use-ruleset-members";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { useChat } from "../../../hooks/use-chats";
import { cn } from "../../../lib/utils";
import { useGameMenuStore } from "../../../stores/game-menu.store";
import { useGameModeStore } from "../../../stores/game-mode.store";
import { MemberGearColors } from "../GearColors";
import { lifeSkillRows, LIFE_SKILL_GROUPS, useLifeSkillPerkWords } from "../LifeSkillsPanel";
import { MemberSong } from "../MemberSong";
import { MarinaraClassSheet } from "../MarinaraClassSheet";
import { usePartySpriteSheets, usePartyWalkers } from "../PartySpriteArt";
import type { GameMenuCard, GameMenuMember, StoredMenuCard } from "./game-menu-types";
import { memberAttributes, memberBars, memberClass } from "./member-bars";
import { Bar, Key, Meter } from "./parts";
import { MemberPortrait, PartyFigure } from "./PartyFigure";
import { RulesetSkills } from "./RulesetSkills";
import { WorldRulesCard } from "./WorldRulesCard";

/** One party member: what they wear, what they can do, or how they are. The row on top picks whose page it is. */
export function MemberPage({
  chatId,
  page,
  member,
  members,
  card,
  stored,
  fighting,
  onSendTurn,
  onEditSheet,
  world = false,
}: {
  chatId: string;
  page: "equipment" | "skills" | "status";
  member: GameMenuMember;
  members: GameMenuMember[];
  card?: GameMenuCard;
  stored?: StoredMenuCard;
  fighting: boolean;
  onSendTurn?: (text: string) => void;
  onEditSheet?: () => void;
  /** The game has a world to work in, so the Skills page shows the practised skills too. */
  world?: boolean;
}) {
  const { t } = useSettingWords();
  const sheets = usePartySpriteSheets();
  const walkers = usePartyWalkers();
  const { data: chat } = useChat(chatId);
  const metadata = (chat?.metadata ?? {}) as Record<string, unknown>;
  const progression = stored ? readMarinaraCardProgression(stored.marinara) : null;
  const ofRuleset = useRulesetMembers()?.(stored);
  const told = memberClass(card, progression, stored);
  const role = ofRuleset ? { name: told.name, level: ofRuleset.level } : told;
  const sheet = walkers?.[members.indexOf(member)]?.replace(/#down$/u, "");
  const openSheet = () => useGameModeStore.getState().openCharacterSheet(member.id);
  const day = (metadata.gameTime as { day?: number } | undefined)?.day ?? 1;
  const { hurts } = gameHurts(stored, day);
  const magic = worldHasMagic(gameWorldKitFromMetadata(metadata));
  const lifePoints = world ? gameLifeSkillsOf(gameLifeSkillBook(metadata), member.name) : undefined;
  const perkWords = useLifeSkillPerkWords();
  const classic =
    stored && !metadata.gameRuleset ? (
      <MarinaraClassSheet
        chatId={chatId}
        name={member.name}
        stored={stored.marinara}
        hurts={hurts}
        only={page === "status" ? ["status"] : page === "skills" ? ["skills", "classes"] : ["gear"]}
      />
    ) : null;
  // The player's own things name no holder.
  const carried = normalizeGameInventoryStacks(metadata.gameInventory).filter((stack) =>
    stack.holder ? stack.holder.toLowerCase() === member.name.toLowerCase() : member.id.startsWith("persona:"),
  );
  const worn = carried.filter((stack) => stack.equipped);
  const lifeSkills = lifePoints ? lifeSkillRows(lifePoints, magic) : [];
  const attributes = ofRuleset?.attributes ?? memberAttributes(card);
  // A party that has gone without says so before its health does (playtest N108, 2027-01-02: "None." while hungry).
  const short = (metadata.gameSupplies as { short?: Record<string, number> } | null | undefined)?.short;
  const conditions = [
    (short?.provisions ?? 0) > 0 && t("game.menu.hungry"),
    (short?.water ?? 0) > 0 && t("game.menu.thirsty"),
    ...new Set([...(ofRuleset?.conditions ?? []), ...(card?.conditions ?? [])]),
    card?.status,
    card?.mood,
  ].filter((each): each is string => !!each);
  const untreated = hurts.filter((hurt) => !hurt.cared);
  const about = card?.gameCard?.shortDescription || card?.bio;
  return (
    <div className="gm-memberpage">
      <aside className="gm-window gm-stage">
        <div className="gm-switch" role="group" aria-label={t("game.menu.whose")}>
          {members.map((each, index) => (
            <button
              key={each.id}
              type="button"
              className={cn(each.id === member.id && "is-on")}
              aria-pressed={each.id === member.id}
              aria-label={each.name}
              title={each.name}
              onClick={() => useGameMenuStore.getState().setMember(each.id)}
            >
              <MemberPortrait member={each} sheet={sheets?.[index]} />
            </button>
          ))}
        </div>
        {sheet ? (
          <PartyFigure key={sheet} sheet={sheet} view="whole" />
        ) : (
          <MemberPortrait member={member} className="is-large" />
        )}
      </aside>
      <div className="gm-column">
        <section className="gm-window gm-who">
          <div className="gm-who__name">
            <b>{member.shownAs ?? member.name}</b>
            <small>
              {role.name && role.level
                ? t("game.menu.classLevel", { name: role.name, level: role.level })
                : (role.name ?? (role.level ? t("game.menu.level", { level: role.level }) : ""))}
            </small>
          </div>
          {progression ? (
            <Meter
              label={t("game.menu.nextLevel")}
              value={progression.xp}
              max={MARINARA_XP_PER_LEVEL}
              className="is-gold"
            />
          ) : null}
          <div className="gm-who__bars">
            {(ofRuleset?.bars ?? memberBars(card, stored, fighting)).map((bar) => (
              <Bar key={bar.label ?? bar.kind} {...bar} />
            ))}
          </div>
        </section>
        {page === "equipment" ? (
          <>
            <section className="gm-window">
              <h3>{t("game.menu.equipped")}</h3>
              {classic ?? (
                <>
                  {worn.length ? (
                    <ul className="gm-rows">
                      {worn.map((stack) => (
                        <li key={stack.id}>{stack.nickname || stack.name}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="gm-muted">{t("game.menu.equippedNone")}</p>
                  )}
                  <button type="button" className="gm-button" onClick={() => useGameMenuStore.getState().open("items")}>
                    {t("game.menu.openItems")}
                    <Key name="I" />
                  </button>
                </>
              )}
            </section>
            <MemberGearColors chatId={chatId} name={member.name} sheet={sheet} />
            <MemberSong chatId={chatId} name={member.name} />
          </>
        ) : page === "skills" ? (
          <>
            <section className="gm-window">
              {classic ?? (
                <>
                  <h3>{t("game.menu.page.skills")}</h3>
                  {metadata.gameRuleset ? (
                    <RulesetSkills
                      metadata={metadata}
                      sheet={stored?.rulesetSheet}
                      name={typeof stored?.name === "string" ? stored.name : member.name}
                      onUse={
                        onSendTurn && !fighting
                          ? (what) => {
                              useGameMenuStore.getState().close();
                              onSendTurn(
                                member.id.startsWith("persona:")
                                  ? t("game.menu.useTurn", { what })
                                  : t("game.menu.useTurnOf", { name: member.name, what }),
                              );
                            }
                          : undefined
                      }
                    />
                  ) : card?.gameCard?.abilities.length ? (
                    <ul className="gm-rows">
                      {card.gameCard.abilities.map((ability) => (
                        <li key={ability}>{ability}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="gm-muted">{t("game.menu.skillsNone")}</p>
                  )}
                </>
              )}
            </section>
            {lifeSkills.length ? (
              <section className="gm-window" data-component="MemberPage.LifeSkills">
                <h3>{t("game.lifeSkills.title")}</h3>
                <p className="gm-muted">{t("game.lifeSkills.about")}</p>
                {LIFE_SKILL_GROUPS.map((group) => (
                  <div key={group} className="gm-life">
                    <h4>{t(`game.lifeSkills.group.${group}`)}</h4>
                    {lifeSkills
                      .filter((row) => row.group === group)
                      .map((row) => (
                        <div key={row.skill} title={perkWords(row)} className={row.practised ? undefined : "is-new"}>
                          <Meter
                            label={t(`game.lifeSkills.${row.skill}`)}
                            value={row.level}
                            max={GAME_LIFE_SKILL_MAX}
                            className="is-gold"
                          />
                        </div>
                      ))}
                  </div>
                ))}
              </section>
            ) : null}
          </>
        ) : (
          <>
            <div className="gm-pair">
              <section className="gm-window">
                <h3>{t(ofRuleset?.inWords ? "game.menu.inWords" : "game.menu.attributes")}</h3>
                {classic ??
                  (attributes.length ? (
                    <ul className="gm-rows">
                      {attributes.map((each) => (
                        <li key={each.name}>
                          <span>{each.name}</span>
                          <b>{each.value}</b>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="gm-muted">{t("game.menu.onSheet")}</p>
                  ))}
              </section>
              <section className="gm-window">
                <h3>{t("game.menu.effects")}</h3>
                {conditions.length || !ofRuleset?.told?.length ? (
                  <p className={conditions.length ? undefined : "gm-muted"}>
                    {conditions.length
                      ? conditions.map((each) => each.charAt(0).toUpperCase() + each.slice(1)).join(". ")
                      : t("game.menu.effectsNone")}
                  </p>
                ) : null}
                {/* (the marks the wood left stood on the full sheet alone: Sonnet Trophy Dark playtest, 2027-01-01) */}
                {ofRuleset?.told?.map((each) => (
                  <p key={each.name}>
                    <b>{each.name}:</b> {each.value}
                  </p>
                ))}
                {untreated.length && onSendTurn && !fighting ? (
                  <button
                    type="button"
                    className="gm-button"
                    onClick={() => {
                      useGameMenuStore.getState().close();
                      onSendTurn(
                        t("game.hurt.careTurn", {
                          name: member.name,
                          what: untreated.map((hurt) => hurt.what ?? t(`game.hurt.part.${hurt.part}`)).join(", "),
                        }),
                      );
                    }}
                  >
                    {t("game.hurt.care")}
                  </button>
                ) : null}
              </section>
            </div>
            {metadata.gameRuleset ? <WorldRulesCard chatId={chatId} name={member.name} fighting={fighting} /> : null}
            <section className="gm-window">
              <h3>{t("game.menu.about")}</h3>
              <p className={about ? undefined : "gm-muted"}>{about || t("game.menu.aboutNone")}</p>
              {card?.customFields && Object.keys(card.customFields).length ? (
                <ul className="gm-rows">
                  {Object.entries(card.customFields).map(([name, value]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <b>{value}</b>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          </>
        )}
        <div className="gm-actions">
          <button type="button" className="gm-button" onClick={openSheet}>
            {t("game.menu.fullSheet")}
          </button>
          {onEditSheet ? (
            <button type="button" className="gm-button" onClick={onEditSheet}>
              {t("game.menu.characterCard")}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

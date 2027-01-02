import { useMemo, useState } from "react";
import { MessagesSquare, Tent } from "lucide-react";
import { useTranslation as useUiTranslation } from "react-i18next";
import { toast } from "sonner";
import {
  gameLifeSkillKey,
  gameLifeSkillLevel,
  gameLifeSkillTeacher,
  gameLifeSkillPerks,
  gameRecipeWork,
  normalizeGameInventoryStacks,
  worldGoodsEffects,
  worldRecipePlans,
  worldRecipes,
  worldRecipesResearched,
  worldRecipesUnknown,
  worldResearchWork,
  WORLD_RESEARCH_AHEAD,
  type GameLifeSkill,
  type GameWorld,
} from "@marinara-engine/shared";
import { useChat } from "../../../hooks/use-chats";
import { useOverworld, useOverworldCraft } from "../../../hooks/use-game";
import { useCompanyBonds, useCompanyTalk } from "../../../hooks/use-game-company";
import { useSettingWords } from "../../../hooks/use-setting-words";
import { cn } from "../../../lib/utils";
import { useGameMenuStore } from "../../../stores/game-menu.store";
import { useGameStateStore } from "../../../stores/game-state.store";
import { useOverworldWorkStore } from "../../../stores/overworld-work.store";
import { Select } from "../../ui/Select";

/** Rest and crafting, wherever the party stands: the recipes on the left, the picked one's goods and maker on the right. */
export function CampPage({
  chatId,
  game,
  turnKey,
  canAct,
  onSendTurn,
}: {
  chatId: string;
  game: GameWorld;
  turnKey: string | null;
  /** The game waits on the player: no turn being written, no fight. */
  canAct: boolean;
  /** Sends a turn of its own: the party was set upon in the night. */
  onSendTurn: (text: string) => void;
}) {
  const { t: localizeUi } = useUiTranslation();
  const { t } = useSettingWords();
  const { data: overworld } = useOverworld(chatId, turnKey, true);
  const { data: chat } = useChat(chatId);
  const craftMutation = useOverworldCraft();
  const companions = useCompanyBonds(chatId, turnKey).data?.companions ?? 0;
  const talkMutation = useCompanyTalk(chatId);
  const [pickedId, setPickedId] = useState<string | null>(null);
  /** What the last rest did, said where it was taken. */
  const [rested, setRested] = useState<string | null>(null);
  const working = useOverworldWorkStore((state) => !!state.job);
  const asked = useGameMenuStore((state) => state.worker);
  const setAsked = useGameMenuStore((state) => state.setWorker);
  const workers = overworld?.workers ?? [];
  // (someone picked who has since gone to the reserve is no longer asked)
  const worker = workers.some((each) => each.name === asked) ? asked : "";
  const makerOf = (skill: GameLifeSkill) => {
    const levelled = workers.map((each) => ({ name: each.name, level: gameLifeSkillLevel(each.skills[skill]) }));
    const maker =
      levelled.find((each) => each.name === worker) ??
      levelled.reduce<(typeof levelled)[number] | undefined>(
        (best, each) => (best && best.level >= each.level ? best : each),
        undefined,
      );
    if (!maker) return undefined;
    const book = Object.fromEntries(workers.map((each) => [gameLifeSkillKey(each.name), each.skills]));
    const names = workers.map((each) => each.name);
    return { ...maker, teacher: gameLifeSkillTeacher(book, maker.name, names, skill)?.name };
  };
  const stacks = useMemo(
    () => normalizeGameInventoryStacks((chat?.metadata as Record<string, unknown> | undefined)?.gameInventory),
    [chat?.metadata],
  );
  const held = useMemo(() => {
    const counts = new Map<string, number>();
    for (const stack of stacks)
      counts.set(stack.name.toLowerCase(), (counts.get(stack.name.toLowerCase()) ?? 0) + stack.quantity);
    return counts;
  }, [stacks]);
  const has = (item: string) => held.get(item.toLowerCase()) ?? 0;
  // A ruleset's own recipes (1.870) where it declares any, else the setting's; the ones the party can't make yet are
  // found, bought or taught (market.ts).
  // Found notes are researched before they make anything (market.ts): those the party holds are listed apart.
  const { recipes, plans, toFind } = useMemo(() => {
    const all = overworld?.recipes ?? worldRecipes(game);
    const researched = worldRecipesResearched(chat?.metadata as Record<string, unknown> | undefined);
    const unknown = worldRecipesUnknown(all, researched);
    const plans = worldRecipePlans(
      all,
      stacks.map((stack) => stack.name),
      researched,
    );
    const missing = (recipe: (typeof all)[number]) =>
      recipe.inputs.every((input) => (held.get(input.item.toLowerCase()) ?? 0) >= input.count) ? 0 : 1;
    // what the party has the goods for comes first, so a long list still opens on what it can make
    return {
      recipes: all.filter((recipe) => !unknown.includes(recipe)).sort((a, b) => missing(a) - missing(b)),
      plans,
      toFind: unknown.length - plans.length,
    };
  }, [chat?.metadata, game, held, overworld?.recipes, stacks]);
  const effects = useMemo(() => worldGoodsEffects(game), [game]);
  const canRoam = game.kit.scale !== "sector";
  const metadata = chat?.metadata as
    { gameSetupConfig?: { marinaraClasses?: boolean }; gameRuleset?: unknown } | undefined;
  const classic = metadata?.gameSetupConfig?.marinaraClasses === true && metadata.gameRuleset == null;
  const restOut = (overworld?.supplies ?? [])
    .filter((supply) => supply.held === 0 && (supply.use === "rest" || supply.use === "day"))
    .map((supply) => supply.label);
  const rooms = canRoam && !!overworld?.lodging;
  const poor =
    !!overworld?.lodging &&
    !overworld.lodging.home &&
    overworld.supplyPurse !== undefined &&
    overworld.supplyPurse.value < overworld.lodging.price;

  const act = async (
    body:
      | { kind: "craft"; recipe: string; by?: string }
      | { kind: "research"; recipe: string; by?: string }
      | { kind: "camp"; rooms?: boolean },
  ): Promise<void> => {
    try {
      // crafting and research play out in real time before they are done (Kenshi-style, the owner 2027-01-01)
      if (body.kind !== "camp") {
        const recipe = [...recipes, ...plans].find((each) => each.id === body.recipe);
        const skill = body.kind === "research" ? ("research" as const) : recipe ? gameRecipeWork(recipe).skill : null;
        const by = skill ? makerOf(skill) : undefined;
        const minutes =
          body.kind === "research"
            ? recipe && by
              ? worldResearchWork(recipe, by.level).minutes
              : 60
            : (recipe?.minutes ?? 30) * gameLifeSkillPerks(by?.level ?? 1).time;
        const label = t(body.kind === "research" ? "game.work.research" : "game.work.craft", {
          item: recipe?.output.item ?? "",
        });
        if (!(await useOverworldWorkStore.getState().run({ label, who: by?.name, skill: skill ?? undefined, minutes })))
          return;
      }
      const spot = await useGameMenuStore.getState().partySpot?.();
      const done = await craftMutation.mutateAsync({ chatId, body, ...(spot ? { at: spot } : {}) });
      const snapshot = useGameStateStore.getState().current;
      if (snapshot?.chatId === chatId) useGameStateStore.getState().setGameState({ ...snapshot, time: done.formatted });
      toast.success(
        t(/^\p{Lu}/u.test(done.line) ? "game.overworld3d.doneBy" : "game.overworld3d.done", { what: done.line }),
      );
      const evening = done.evening;
      if (evening)
        void Promise.all([import("../../../lib/hd2d/town-music"), import("../../../lib/hd2d/folk3d/music.js")]).then(
          ([{ flourish }, { soloFor }]) =>
            flourish(soloFor(game.kit.id, evening.instrument).style, evening.instrument, 14, evening.name),
        );
      if (body.kind === "camp")
        setRested(
          [
            t("game.menu.rested", { time: done.formatted }),
            done.restored && t(`game.menu.restored.${done.restored}`),
            done.evening && t("game.music.evening", { what: done.evening.what }),
            done.mended && `${done.mended.join("; ")}.`,
            done.hungry && t("game.menu.restedHungry"),
          ]
            .filter(Boolean)
            .join(" "),
        );
      if (done.levelUp)
        toast.success(
          t("game.overworld3d.levelUp", {
            name: done.levelUp.name,
            skill: t(`game.lifeSkills.${done.levelUp.skill}`),
            level: done.levelUp.level,
          }),
        );
      // set upon in the night: the Game Master is asked at once, as a roam's meeting is
      if (done.met) {
        useGameMenuStore.getState().close();
        onSendTurn(t("game.overworld.ambushTurn"));
      }
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
    }
  };

  /** The company sits down together: the turn asks for it, and the Engine has picked who talks and about what. */
  const talk = async () => {
    const where = rooms ? (overworld!.lodging!.home ? "home" : "inn") : "camp";
    const said = t(`game.menu.talkTurn.${where}`);
    try {
      await talkMutation.mutateAsync({ said, placeId: overworld?.here, where });
      useGameMenuStore.getState().close();
      onSendTurn(said);
    } catch (error) {
      toast.error(error instanceof Error && error.message ? error.message : t("game.overworld.walkFailed"));
    }
  };

  const plan = plans.find((recipe) => recipe.id === pickedId);
  const picked = plan ?? recipes.find((recipe) => recipe.id === pickedId) ?? recipes[0];
  const work = picked
    ? plan
      ? { skill: "research" as const, difficulty: plan.difficulty ?? 3 }
      : gameRecipeWork(picked)
    : null;
  const maker = work ? makerOf(work.skill) : undefined;
  const study = plan && maker ? worldResearchWork(plan, maker.level) : null;
  const ready = !!picked?.inputs.every((input) => has(input.item) >= input.count);
  const locked = !canAct || craftMutation.isPending || working;
  return (
    <div className="gm-camp">
      <section className="gm-window gm-rest">
        <h3>{t("game.menu.rest")}</h3>
        {(overworld?.supplies?.length ?? 0) > 0 ? (
          <ul className="gm-chips" aria-label={t("game.menu.supplies")}>
            {overworld!.supplies!.map((supply) => (
              <li
                key={supply.id}
                title={supply.names.join(", ")}
                className={cn(supply.held === 0 && (supply.short > 0 ? "is-bad" : "is-low"))}
              >
                {supply.label} <b>{supply.held}</b>
              </li>
            ))}
          </ul>
        ) : null}
        <button
          type="button"
          className="gm-button"
          disabled={locked}
          onClick={() => void act(rooms ? { kind: "camp", rooms: true } : { kind: "camp" })}
        >
          <Tent size={16} aria-hidden="true" />
          {rooms
            ? overworld!.lodging!.home
              ? t("game.overworld3d.restHome")
              : poor
                ? t("game.overworld3d.sleepRough")
                : t("game.overworld3d.lodgeFor", { price: overworld!.lodging!.said })
            : canRoam
              ? t("game.overworld3d.camp")
              : t("game.overworld3d.restAboard")}
        </button>
        {companions ? (
          <button
            type="button"
            className="gm-button"
            disabled={locked || talkMutation.isPending}
            title={t("game.menu.talkHelp")}
            onClick={() => void talk()}
          >
            <MessagesSquare size={16} aria-hidden="true" />
            {t("game.menu.talk")}
          </button>
        ) : null}
        {restOut.length && !rooms ? (
          <p className="gm-muted">{t("game.overworld3d.campPoor", { names: restOut.join(", ") })}</p>
        ) : null}
        <p className="gm-muted">{t(classic ? "game.menu.restHelpClassic" : "game.menu.restHelp")}</p>
        {rested ? <p role="status">{rested}</p> : null}
        {canAct ? null : <p className="gm-muted">{t("game.menu.waitTurn")}</p>}
      </section>
      <section className="gm-window gm-recipes">
        <h3>{t("game.menu.recipes")}</h3>
        {recipes.length ? (
          <ul className="gm-picks">
            {recipes.map((recipe) => {
              const short = recipe.inputs.filter((input) => has(input.item) < input.count).length;
              return (
                <li key={recipe.id}>
                  <button
                    type="button"
                    aria-pressed={recipe === picked}
                    className={cn(recipe === picked && "is-on")}
                    onClick={() => setPickedId(recipe.id)}
                  >
                    <span>
                      {recipe.output.count > 1 &&
                        localizeUi("ui.game.worldoverworld.value1", { value1: recipe.output.count })}{" "}
                      {recipe.output.item}
                    </span>
                    {short ? <small>{t("game.menu.missing", { count: short })}</small> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="gm-muted">{t("game.menu.recipesNone")}</p>
        )}
        {plans.length ? (
          <>
            <h3>{t("game.menu.plans")}</h3>
            <ul className="gm-picks" data-component="CampPage.Plans">
              {plans.map((recipe) => (
                <li key={recipe.id}>
                  <button
                    type="button"
                    aria-pressed={recipe === picked}
                    className={cn(recipe === picked && "is-on")}
                    onClick={() => setPickedId(recipe.id)}
                  >
                    <span>{recipe.output.item}</span>
                    <small>{t("game.menu.planLevel", { level: recipe.difficulty ?? 3 })}</small>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {toFind > 0 ? <p className="gm-muted">{t("game.overworld3d.recipesToFind", { count: toFind })}</p> : null}
      </section>
      {plan && work ? (
        <section className="gm-window gm-recipe" data-component="CampPage.Research">
          <h3>{plan.output.item}</h3>
          <p>{t("game.menu.researchHelp")}</p>
          <p className="gm-muted">{t("game.menu.researchWhere")}</p>
          <h3>{t("game.menu.researcher")}</h3>
          {workers.length > 1 ? (
            <Select
              label={t("game.overworld3d.worker")}
              value={worker}
              className="gm-select"
              onChange={(next) => setAsked(next ?? "")}
              options={[
                { value: "", label: t("game.overworld3d.workerBest") },
                ...workers.map((each) => ({ value: each.name, label: each.name })),
              ]}
            />
          ) : null}
          {maker && study ? (
            <p className={study.tooHard ? "is-bad" : undefined}>
              {study.tooHard
                ? t("game.menu.researchTooHard", {
                    name: maker.name,
                    level: maker.level,
                    need: study.difficulty - WORLD_RESEARCH_AHEAD,
                  })
                : t("game.menu.researchTime", {
                    name: maker.name,
                    level: maker.level,
                    hours: Math.round((study.minutes / 60) * 10) / 10,
                  })}
              {maker.teacher ? <> {t("game.lifeSkills.taught", { name: maker.teacher })}</> : null}
            </p>
          ) : null}
          <button
            type="button"
            className="gm-button is-primary"
            disabled={locked || !!study?.tooHard}
            onClick={() => void act({ kind: "research", recipe: plan.id, ...(worker ? { by: worker } : {}) })}
          >
            {t("game.menu.research")}
          </button>
        </section>
      ) : picked && work ? (
        <section className="gm-window gm-recipe">
          <h3>{picked.output.item}</h3>
          {effects[picked.output.item] ? <p>{effects[picked.output.item]}</p> : null}
          <p className="gm-muted">
            {picked.station === "camp"
              ? t(canRoam ? "game.overworld3d.atCamp" : "game.overworld3d.atAboard")
              : t("game.overworld3d.atWorkshop")}
            {picked.station === "camp" || picked.station === "town" ? null : (
              <> ({t(`game.company.station.${picked.station}`)})</>
            )}
          </p>
          <h3>{t("game.menu.materials")}</h3>
          <ul className="gm-rows">
            {picked.inputs.map((input) => (
              <li key={input.item}>
                <span>{input.item}</span>
                <b className={has(input.item) >= input.count ? "is-good" : "is-bad"}>
                  {t("game.menu.needHave", { need: input.count, have: has(input.item) })}
                </b>
              </li>
            ))}
          </ul>
          <h3>{t("game.menu.crafter")}</h3>
          {workers.length > 1 ? (
            <Select
              label={t("game.overworld3d.worker")}
              value={worker}
              className="gm-select"
              onChange={(next) => setAsked(next ?? "")}
              options={[
                { value: "", label: t("game.overworld3d.workerBest") },
                ...workers.map((each) => ({ value: each.name, label: each.name })),
              ]}
            />
          ) : null}
          {maker ? (
            <p>
              {t("game.overworld3d.maker", {
                name: maker.name,
                skill: t(`game.lifeSkills.${work.skill}`),
                level: maker.level,
              })}
              {maker.teacher ? <> {t("game.lifeSkills.taught", { name: maker.teacher })}</> : null}
            </p>
          ) : null}
          <button
            type="button"
            className="gm-button is-primary"
            disabled={locked || !ready}
            onClick={() => void act({ kind: "craft", recipe: picked.id, ...(worker ? { by: worker } : {}) })}
          >
            {t("game.menu.craft")}
          </button>
        </section>
      ) : null}
    </div>
  );
}

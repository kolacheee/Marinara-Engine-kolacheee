import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  compileGameWorld,
  gameWorldFromSnapshot,
  storyPerson,
  type StoryScript,
  type WorldKit,
} from "@marinara-engine/shared";
import { Checkbox } from "../ui/Checkbox";
import type { worldDraftConfig } from "./GameSetupWorldChooser";

type WorldMade = Extract<ReturnType<typeof worldDraftConfig>, { ok: true }>;

/** Who the world's story starts the party with: the ones it always does, and the ones the player may leave behind. */
export function GameSetupStartCompanions({
  kit,
  world,
  snapshot,
  story,
  left,
  onChange,
}: {
  kit: WorldKit;
  world: WorldMade["world"];
  snapshot: WorldMade["snapshot"];
  story: StoryScript;
  /** The optional ones left behind, by person id. */
  left: readonly string[];
  onChange: (left: string[]) => void;
}) {
  const { t } = useTranslation();
  // The world is made anew at every render of the setup; the same one is told by what it is made from.
  const key = JSON.stringify([world, story.companions]);
  const people = useMemo(() => {
    const game = snapshot
      ? gameWorldFromSnapshot(snapshot)
      : { kit, ...world, world: compileGameWorld({ kit, ...world }) };
    return story.companions.flatMap((each) => {
      const person = storyPerson(game, each.person);
      return person ? [{ ...each, name: person.name, role: person.role }] : [];
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, kit]);
  if (!people.length) return null;
  return (
    <fieldset className="mb-4 space-y-1.5 text-xs">
      <legend className="mb-1 block font-medium text-[var(--foreground)]">{t("game.world.setup.companions")}</legend>
      <p className="text-[var(--muted-foreground)]">{t("game.world.setup.companionsHelp")}</p>
      {people.map(({ person, optional, name, role }) => (
        <label key={person} className="flex items-center gap-2 text-[var(--foreground)]">
          <Checkbox
            checked={!optional || !left.includes(person)}
            disabled={!optional}
            onChange={(event) =>
              onChange(event.target.checked ? left.filter((id) => id !== person) : [...left, person])
            }
          />
          <span>
            {name}
            {role ? <span className="ml-1.5 text-[var(--muted-foreground)]">{role}</span> : null}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

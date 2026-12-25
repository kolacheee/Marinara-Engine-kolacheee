import { useEffect, useId, useRef, useState } from "react";
import {
  GAME_GEAR_PARTS,
  gameCompanyColors,
  gameMemberGear,
  type GameCompanyColors,
  type GameGearPart,
  type GameMemberGear,
} from "@marinara-engine/shared";
import { useChat } from "../../hooks/use-chats";
import { useGameCompany } from "../../hooks/use-game-company";
import { useSettingWords } from "../../hooks/use-setting-words";

/** A color to pick. The picker tells of every color it is dragged over: only the one it rests on is kept. */
function Swatch({
  label,
  color,
  onPick,
  children,
}: {
  label: string;
  color: string;
  onPick: (color: string) => void;
  children?: React.ReactNode;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const pick = useRef(onPick);
  pick.current = onPick;
  useEffect(() => setDraft(null), [color]);
  useEffect(() => {
    if (draft === null) return;
    const wait = window.setTimeout(() => pick.current(draft), 350);
    return () => window.clearTimeout(wait);
  }, [draft]);
  return (
    <div className="flex min-h-11 items-center gap-2">
      <input
        id={id}
        type="color"
        value={draft ?? color}
        onChange={(event) => setDraft(event.target.value)}
        className="h-8 w-11 shrink-0 cursor-pointer border border-current/40 bg-transparent p-0.5"
      />
      <label htmlFor={id} className="min-w-0 flex-1 text-sm">
        {label}
      </label>
      {children}
    </div>
  );
}

const FIRST: GameCompanyColors = { main: "#34599a", second: "#d2a640" };

/** The company's two colors, which everybody in it wears. */
export function CompanyColors({ chatId }: { chatId: string }) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const { data: chat } = useChat(chatId);
  const colors = gameCompanyColors(chat?.metadata as Record<string, unknown> | undefined);
  const save = (next: GameCompanyColors | null) => change.mutate({ action: "colors", colors: next });
  const heading = <h3 className="font-semibold">{t("game.colors.company")}</h3>;
  if (!colors)
    return (
      <section className="flex flex-wrap items-center justify-between gap-2" data-component="CompanyColors">
        <div>
          {heading}
          <p className="gm-muted text-sm">{t("game.colors.companyNone")}</p>
        </div>
        <button type="button" className="gm-button" disabled={change.isPending} onClick={() => save(FIRST)}>
          {t("game.colors.choose")}
        </button>
      </section>
    );
  return (
    <section className="flex flex-col gap-1" data-component="CompanyColors">
      {heading}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <Swatch label={t("game.colors.main")} color={colors.main} onPick={(main) => save({ ...colors, main })} />
        <Swatch
          label={t("game.colors.second")}
          color={colors.second}
          onPick={(second) => save({ ...colors, second })}
        />
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={colors.sash === true}
            onChange={(event) =>
              save({ main: colors.main, second: colors.second, ...(event.target.checked ? { sash: true } : {}) })
            }
          />
          {t("game.colors.sashOnly")}
        </label>
        <button type="button" className="gm-button" disabled={change.isPending} onClick={() => save(null)}>
          {t("game.colors.companyClear")}
        </button>
      </div>
      <p className="gm-muted text-sm">{t("game.colors.companyNote")}</p>
    </section>
  );
}

/** The colors of one member's clothes and gear, each to be changed by hand. `sheet`: how they are drawn now. */
export function MemberGearColors({ chatId, name, sheet }: { chatId: string; name: string; sheet?: string | null }) {
  const { t } = useSettingWords();
  const { change } = useGameCompany(chatId);
  const { data: chat } = useChat(chatId);
  const metadata = chat?.metadata as Record<string, unknown> | undefined;
  const gear: GameMemberGear = gameMemberGear(metadata, name) ?? { colors: {} };
  const company = gameCompanyColors(metadata);
  const [worn, setWorn] = useState<Partial<Record<GameGearPart, string>> | null>(null);
  useEffect(() => {
    let active = true;
    void import("../../lib/hd2d/folk3d/gear.js").then(({ gearOf }) => {
      if (active) setWorn(gearOf(sheet ?? null));
    });
    return () => {
      active = false;
    };
  }, [sheet]);
  const save = (next: GameMemberGear) => change.mutate({ action: "gear", member: name, gear: next });
  // somebody drawn by hand, or the setting's own hero, has no clothes to dye
  if (!worn) return null;
  return (
    <section className="gm-window" data-component="MemberGearColors">
      <h3>{t("game.colors.gear")}</h3>
      {company ? (
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={!gear.plain}
            onChange={(event) => save({ colors: gear.colors, ...(event.target.checked ? {} : { plain: true }) })}
          />
          {t("game.colors.wearCompany")}
        </label>
      ) : null}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-x-4">
        {GAME_GEAR_PARTS.filter((part) => worn[part]).map((part) => (
          <Swatch
            key={`${name}-${part}`}
            label={t(`game.colors.part.${part}`)}
            color={gear.colors[part] ?? worn[part]!}
            onPick={(color) => save({ ...gear, colors: { ...gear.colors, [part]: color } })}
          >
            {gear.colors[part] ? (
              <button
                type="button"
                className="gm-button"
                aria-label={t("game.colors.resetPart", { part: t(`game.colors.part.${part}`) })}
                onClick={() => {
                  const { [part]: _gone, ...colors } = gear.colors;
                  save({ ...gear, colors });
                }}
              >
                {t("game.colors.reset")}
              </button>
            ) : null}
          </Swatch>
        ))}
      </div>
      {change.error ? <p role="alert">{t("game.company.failed")}</p> : null}
    </section>
  );
}

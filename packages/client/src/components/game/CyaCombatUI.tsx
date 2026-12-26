// Choose Your Action on the screen: the place behind it, foes and party at its sides, what has happened down the middle,
// and what the player may do under that. The server plays the fight (/game/cya); this shows it and sends one command at
// a time.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LogOut, MessageCircle, Package, ScanEye, Sparkles, Swords, type LucideIcon } from "lucide-react";
import type {
  Combatant,
  CombatSummary,
  CyaAction,
  CyaCommand,
  CyaMeter,
  CyaRoll,
  CyaView,
} from "@marinara-engine/shared";
import { api, ApiError } from "../../lib/api-client";
import { prefersReducedMotion } from "../../lib/reduced-motion";
import { RulesetTextContext, rulesetTextLookup, useRulesetText } from "../../lib/ruleset-text";
import { cn } from "../../lib/utils";
import { useRulesetStrings } from "../../hooks/use-capability-packages";
import type { CombatSurfaceContext } from "./combat-styles";
import { FightEnd, FightMenu, FightNotice, FightOrder, FightPortrait, type FightCommand } from "./FightHud";
import { FightScenery } from "./FightScenery";
import { Meter } from "./menu/parts";
import { overworld3dOn } from "./Overworld3dView";
import "../../styles/game-cya.css";

type Fight = CyaView & { anchor: string; look?: string; summary?: CombatSummary };
type Unit = CyaView["units"][number];

/** How long a line stays the newest while a round is told, in ms. */
const TELLING = 650;
const GROUPS: ReadonlyArray<{ id: CyaAction["group"]; icon: LucideIcon }> = [
  { id: "attack", icon: Swords },
  { id: "act", icon: Sparkles },
  { id: "opening", icon: ScanEye },
  { id: "talk", icon: MessageCircle },
  { id: "item", icon: Package },
  { id: "leave", icon: LogOut },
];
/** With this many actions or fewer the menu lists them all at once. */
const FLAT = 7;

/** A log code as its text's key: `out_dead` is `outDead`. */
const keyOf = (code: string) => code.replace(/[_-](\w)/g, (_, letter: string) => letter.toUpperCase());

/** A fighter as the portraits and the order know one. */
const asCombatant = (unit: Unit): Combatant => ({
  id: unit.card ?? unit.id,
  name: unit.name,
  side: unit.side === "foe" ? "enemy" : "player",
  hp: unit.out ? 0 : 1,
  maxHp: 1,
  attack: 0,
  defense: 0,
  speed: 0,
  level: 1,
});

/** The fight, with the ruleset's own words in the player's language where it ships a translation. */
export function CyaCombatUI({ ctx }: { ctx: CombatSurfaceContext }) {
  const { i18n } = useTranslation();
  const ruleset = ctx.chatMeta.gameRuleset as { id?: string; version?: number } | null | undefined;
  const strings = useRulesetStrings(ruleset?.id, ruleset?.version, i18n.resolvedLanguage ?? i18n.language);
  const text = useMemo(() => rulesetTextLookup(strings.data?.strings), [strings.data]);
  return (
    <RulesetTextContext.Provider value={text}>
      <CyaFight ctx={ctx} />
    </RulesetTextContext.Provider>
  );
}

function CyaFight({ ctx }: { ctx: CombatSurfaceContext }) {
  const { t } = useTranslation();
  const { chatId, anchorMessageId: anchor } = ctx;
  const [fight, setFight] = useState<Fight | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** The newest line of the log that is on screen; a round is told line by line. */
  const [told, setTold] = useState(0);
  /** The fighters as they stood before the lines still to be told. */
  const [before, setBefore] = useState<Unit[] | null>(null);
  const last = fight?.log.at(-1)?.id ?? 0;
  const telling = told < last;

  const show = useCallback((next: Fight, tell: boolean) => {
    setFight((had) => {
      if (tell && had) setBefore(had.units);
      return next;
    });
    if (!tell || prefersReducedMotion()) setTold(next.log.at(-1)?.id ?? 0);
  }, []);

  const start = useCallback(async () => {
    if (!anchor) return;
    setBusy(true);
    setError(null);
    try {
      const answer = await api.post<{ fight: Fight }>("/game/cya/start", { chatId, anchor });
      show(answer.fight, false);
    } catch (failed) {
      setError(failed instanceof ApiError ? failed.message : t("game.cya.failed"));
    } finally {
      setBusy(false);
    }
  }, [anchor, chatId, show, t]);
  useEffect(() => void start(), [start]);

  const send = async (command: CyaCommand) => {
    if (!fight || busy) return;
    setBusy(true);
    setError(null);
    try {
      const answer = await api.post<{ fight: Fight }>("/game/cya/command", {
        chatId,
        anchor: fight.anchor,
        revision: fight.revision,
        command,
      });
      show(answer.fight, true);
    } catch (failed) {
      // The fight as it is now comes with the refusal: another tab may have played on.
      const now = failed instanceof ApiError ? (failed.payload as { fight?: Fight } | undefined)?.fight : undefined;
      if (now) show(now, false);
      setError(failed instanceof ApiError ? failed.message : t("game.cya.failed"));
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!telling || !fight) return;
    const next = fight.log.find((entry) => entry.id > told)!;
    const wait = setTimeout(() => setTold(next.id), TELLING);
    return () => clearTimeout(wait);
  }, [fight, told, telling]);

  const units = telling && before ? before : (fight?.units ?? []);
  const party = units.filter((unit) => unit.side === "party");
  const foes = units.filter((unit) => unit.side === "foe");
  const zones = useMemo(() => new Map(fight?.zones.map((zone) => [zone.id, zone.label])), [fight?.zones]);
  const order = useMemo(
    () =>
      fight
        ? [...(fight.turn ? [fight.turn.unit] : []), ...fight.coming].flatMap((id) => {
            const unit = fight.units.find((one) => one.id === id);
            return unit ? [asCombatant(unit)] : [];
          })
        : [],
    [fight],
  );

  if (!fight)
    return (
      <div className="gm-skin gm-fight gm-cya" data-testid="cya-fight">
        <div className="gm-cya-wait">
          {error ? (
            <FightNotice alert text={error}>
              <button type="button" className="gm-button is-primary" disabled={busy} onClick={() => void start()}>
                {t("game.cya.retry")}
              </button>
              <button
                type="button"
                className="gm-button"
                onClick={() =>
                  ctx.onCombatEnd("flee", {
                    outcome: "flee",
                    rounds: 0,
                    party: [],
                    enemies: [],
                    cya: {
                      kind: "ended",
                      lines: ["The fight could not be played out here. Tell in the story how it goes."],
                    },
                  })
                }
              >
                {t("game.cya.toStory")}
              </button>
            </FightNotice>
          ) : (
            <FightNotice text={t("game.cya.starting")} />
          )}
        </div>
        <div className="gm-fighttools">{ctx.controlsSlot}</div>
      </div>
    );

  const { outcome, summary } = fight;
  return (
    <div className="gm-skin gm-fight gm-cya" data-testid="cya-fight">
      {overworld3dOn() && <FightScenery environment={fight.look} seed={`${chatId}:${fight.anchor}`} />}
      <header className="gm-cya-top">
        <FightOrder
          order={order}
          party={fight.units.filter((unit) => unit.side === "party").map(asCombatant)}
          label={t("game.cya.order")}
        />
        <span className="gm-cya-round">{t("game.cya.round", { round: fight.round })}</span>
        <div className="gm-cya-tools">{ctx.controlsSlot}</div>
      </header>
      <CyaSide
        label={t("game.cya.foes")}
        side="foe"
        units={foes}
        zones={zones}
        fight={fight}
        onRun={fight.dm && !outcome && !busy ? (unit, run) => void send({ type: "run", unit, run }) : undefined}
      />
      <CyaStory fight={fight} told={told} onSkip={telling ? () => setTold(last) : undefined} />
      <CyaSide
        label={t("game.cya.party")}
        side="party"
        units={party}
        zones={zones}
        fight={fight}
        onRun={outcome || busy ? undefined : (unit, run) => void send({ type: "run", unit, run })}
      />
      <div className="gm-cya-do">
        {error ? <FightNotice alert text={error} /> : null}
        {telling ? (
          <button type="button" className="gm-button" onClick={() => setTold(last)}>
            {t("game.cya.skip")}
          </button>
        ) : outcome && summary ? (
          <FightEnd
            title={t(`game.cya.end.${outcome.kind}`)}
            note={outcome.text}
            lost={outcome.kind === "lost"}
            onContinue={() => ctx.onCombatEnd(summary.outcome, summary)}
          />
        ) : (
          <CyaMenu key={fight.revision} fight={fight} busy={busy} onSend={(command) => void send(command)} />
        )}
        {fight.dm && !outcome && !telling ? (
          <CyaDmBar fight={fight} busy={busy} onSend={(command) => void send(command)} />
        ) : null}
      </div>
    </div>
  );
}

/** A human DM's hand on the fight: let the rules pick for whoever the fight waits on, change somebody's health, bring in
 *  or take out a foe, or end it. */
function CyaDmBar({ fight, busy, onSend }: { fight: Fight; busy: boolean; onSend: (command: CyaCommand) => void }) {
  const { t } = useTranslation();
  const people = fight.units.filter((unit) => !unit.out || unit.out === "down");
  const [who, setWho] = useState(() => fight.turn?.unit ?? people[0]?.id ?? "");
  const [amount, setAmount] = useState("5");
  const unit = people.find((one) => one.id === who) ?? people[0];
  const waitsOn = fight.asking?.unit ?? fight.turn?.unit;
  const by = Math.max(1, Math.min(9999, Math.round(Number(amount) || 0)));
  return (
    <section className="gm-cya-dm" aria-label={t("game.cya.dm.title")}>
      <b>{t("game.cya.dm.title")}</b>
      {waitsOn ? (
        <button type="button" className="gm-button" disabled={busy} onClick={() => onSend({ type: "dm", do: "auto" })}>
          {t("game.cya.dm.auto", { name: fight.units.find((one) => one.id === waitsOn)?.name ?? "" })}
        </button>
      ) : null}
      <details className="gm-cya-dm__more">
        <summary>{t("game.cya.dm.more")}</summary>
        {unit ? (
          <span className="gm-cya-dm__row">
            <select
              aria-label={t("game.cya.dm.who")}
              value={unit.id}
              onChange={(event) => setWho(event.target.value)}
              disabled={busy}
            >
              {people.map((one) => (
                <option key={one.id} value={one.id}>
                  {one.out ? t("game.cya.dm.whoOut", { name: one.name, why: t(`game.cya.out.${one.out}`) }) : one.name}
                </option>
              ))}
            </select>
            {fight.dm?.mend ? (
              <>
                <input
                  aria-label={t("game.cya.dm.amount")}
                  inputMode="numeric"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value.replace(/[^\d]/gu, "").slice(0, 4))}
                  disabled={busy}
                />
                <button
                  type="button"
                  className="gm-button"
                  disabled={busy}
                  onClick={() => onSend({ type: "dm", do: "mend", unit: unit.id, amount: -by })}
                >
                  {t("game.cya.dm.hurt")}
                </button>
                <button
                  type="button"
                  className="gm-button"
                  disabled={busy}
                  onClick={() => onSend({ type: "dm", do: "mend", unit: unit.id, amount: by })}
                >
                  {t("game.cya.dm.heal")}
                </button>
              </>
            ) : null}
            {fight.dm?.copy && unit.side === "foe" ? (
              <button
                type="button"
                className="gm-button"
                disabled={busy}
                onClick={() => onSend({ type: "dm", do: "copy", unit: unit.id })}
              >
                {t("game.cya.dm.copy")}
              </button>
            ) : null}
            {!unit.out ? (
              <button
                type="button"
                className="gm-button"
                disabled={busy}
                onClick={() => onSend({ type: "dm", do: "remove", unit: unit.id })}
              >
                {t("game.cya.dm.remove")}
              </button>
            ) : null}
          </span>
        ) : null}
        <span className="gm-cya-dm__row">
          <span>{t("game.cya.dm.end")}</span>
          {(["won", "fled", "lost", "ended"] as const).map((outcome) => (
            <button
              key={outcome}
              type="button"
              className="gm-button"
              disabled={busy}
              onClick={() => onSend({ type: "dm", do: "end", outcome })}
            >
              {t(`game.cya.dm.endAs.${outcome}`)}
            </button>
          ))}
        </span>
      </details>
    </section>
  );
}

/** How likely it is, as the rules say it: two dice of which the worse counts are said in words. */
const chanceOf = (t: (key: string, values: Record<string, string>) => string, chance?: string) =>
  chance?.replace(/worst:(\S+)/u, (_, dice: string) => t("game.cya.worstOf", { dice }));

function CyaMeterView({ meter }: { meter: CyaMeter }) {
  const text = useRulesetText();
  const label = text(meter.label);
  if (meter.shape === "bar")
    return (
      <Meter
        label={label}
        value={meter.value}
        max={meter.max}
        className={meter.tone === "good" ? "is-hp" : meter.tone === "bad" ? "is-bad" : "is-mp"}
      />
    );
  const stands = meter.shape === "number" ? String(meter.value) : `${meter.value}/${meter.max}`;
  if (meter.shape === "number" || meter.max > 12)
    return (
      <span className="gm-cya-number">
        {label} <b>{stands}</b>
      </span>
    );
  return (
    <span className="gm-cya-boxes" role="img" aria-label={[label, stands].join(" ")}>
      {label}
      <span aria-hidden="true">
        {Array.from({ length: meter.max }, (_, at) => (
          <i key={at} className={cn(at < meter.value && (meter.tone === "bad" ? "is-bad" : "is-full"))} />
        ))}
      </span>
    </span>
  );
}

function CyaSide({
  label,
  side,
  units,
  zones,
  fight,
  onRun,
}: {
  label: string;
  side: Unit["side"];
  units: Unit[];
  zones: ReadonlyMap<string, string>;
  fight: Fight;
  onRun?: (unit: string, run: Unit["run"]) => void;
}) {
  const { t } = useTranslation();
  const text = useRulesetText();
  const placed = fight.openings.filter((one) => !one.on && side === "foe");
  return (
    <section className={cn("gm-cya-side", side === "foe" ? "is-foes" : "is-party")} aria-label={label}>
      {units.map((unit, seat) => (
        <article
          key={unit.id}
          className={cn("gm-cya-card", unit.out && "is-out", fight.turn?.unit === unit.id && "is-acting")}
        >
          <FightPortrait combatant={asCombatant(unit)} seat={side === "party" ? seat : undefined} />
          <div>
            <h3>{unit.name}</h3>
            {unit.at && zones.size > 1 && zones.has(unit.at) ? <small>{text(zones.get(unit.at)!)}</small> : null}
            {unit.out ? (
              <em>{t(`game.cya.out.${unit.out}`)}</em>
            ) : (
              unit.meters.map((meter) => <CyaMeterView key={meter.id} meter={meter} />)
            )}
            {unit.marks.length ? (
              <span className="gm-statuses">
                {unit.marks.map((mark) => (
                  <span key={mark} className={side === "party" ? "is-bad" : undefined}>
                    {text(mark)}
                  </span>
                ))}
              </span>
            ) : null}
            {fight.openings
              .filter((one) => one.on === unit.id)
              .map((one) => (
                <span key={one.id} className="gm-cya-opening" title={one.text}>
                  {text(one.label)}
                </span>
              ))}
            {unit.leans?.length && !unit.out && !fight.outcome ? (
              <small className="gm-cya-leans">
                {t("game.cya.nextRoll", {
                  what: unit.leans.map((one) => [text(one.from), one.by].join(" ")).join("; "),
                })}
              </small>
            ) : null}
            {onRun && !unit.out ? (
              <button
                type="button"
                className="gm-cya-run"
                aria-pressed={unit.run === "auto"}
                onClick={() => onRun(unit.id, unit.run === "auto" ? "player" : "auto")}
              >
                {t(unit.run === "auto" ? "game.cya.runAuto" : "game.cya.runPlayer")}
              </button>
            ) : null}
          </div>
        </article>
      ))}
      {placed.length ? (
        <p className="gm-cya-place">
          <b>{t("game.cya.place")}</b>
          {placed.map((one) => (
            <span key={one.id} className="gm-cya-opening" title={one.text}>
              {text(one.label)}
            </span>
          ))}
        </p>
      ) : null}
    </section>
  );
}

/** A throw as it fell: the dice, what they came to, and what the rules call that. */
function CyaDice({ roll, name }: { roll: CyaRoll; name: string }) {
  const { t } = useTranslation();
  const text = useRulesetText();
  const dark = roll.faces.length - (roll.dark ?? 0);
  return (
    <span className={cn("gm-cya-roll", roll.good === true && "is-good", roll.good === false && "is-bad")}>
      <span>{[name, text(roll.label)].filter(Boolean).join(": ")}</span>
      <span className="gm-cya-faces" aria-hidden="true">
        {roll.faces.map((face, at) => (
          <i key={at} className={cn(at >= dark && "is-dark")}>
            {face}
          </i>
        ))}
      </span>
      <b>
        {roll.against === undefined ? roll.total : t("game.cya.against", { total: roll.total, against: roll.against })}
      </b>
      {roll.result ? <em>{text(roll.result)}</em> : null}
      {roll.note ? <small>{text(roll.note)}</small> : null}
    </span>
  );
}

function CyaStory({ fight, told, onSkip }: { fight: Fight; told: number; onSkip?: () => void }) {
  const { t, i18n } = useTranslation();
  const text = useRulesetText();
  const list = useRef<HTMLOListElement>(null);
  const name = (id?: string) => fight.units.find((unit) => unit.id === id)?.name ?? "";
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [told, fight.revision]);
  return (
    <section className="gm-cya-story" aria-label={t("game.cya.story")} onClick={onSkip}>
      <ol ref={list} aria-live="polite" tabIndex={0}>
        {fight.scene ? <li className="gm-cya-scene">{fight.scene}</li> : null}
        {fight.log
          .filter((entry) => entry.id <= told)
          .map((entry) => {
            const said = entry.code ? `game.cya.log.${keyOf(entry.code)}` : "";
            const key = entry.target && i18n.exists(`${said}At`) ? `${said}At` : said;
            const values = Object.fromEntries(
              Object.entries(entry.values ?? {}).map(([id, value]) => [
                id,
                typeof value === "string" && id !== "words" ? text(value) : value,
              ]),
            );
            const line =
              key && i18n.exists(key)
                ? t(key, { ...values, actor: name(entry.actor), target: name(entry.target) })
                : null;
            return (
              <li key={entry.id} className={cn(entry.tone && `is-${entry.tone}`, entry.code === "round" && "is-round")}>
                {line ? <p>{line}</p> : null}
                {entry.text ? <p className={cn(line && "gm-cya-words")}>{text(entry.text)}</p> : null}
                {entry.rolls?.map((roll, at) => (
                  <CyaDice key={at} roll={roll} name={name(roll.who)} />
                ))}
              </li>
            );
          })}
      </ol>
    </section>
  );
}

/** What the player may do now: a question to answer, or an action, whom it is aimed at, and what is added to it. */
function CyaMenu({ fight, busy, onSend }: { fight: Fight; busy: boolean; onSend: (command: CyaCommand) => void }) {
  const { t } = useTranslation();
  const text = useRulesetText();
  const [group, setGroup] = useState<CyaAction["group"] | null>(null);
  const [picked, setPicked] = useState<CyaAction | null>(null);
  const [aimed, setAimed] = useState<string[]>([]);
  const [added, setAdded] = useState<string[]>([]);
  const [words, setWords] = useState("");
  // An action may be aimed at somebody, at a place, or at something to be used.
  const name = (id: string) =>
    fight.units.find((unit) => unit.id === id)?.name ??
    text([...fight.zones, ...fight.openings].find((one) => one.id === id)?.label ?? id);
  const why = (off?: string) => (off === "cost" ? t("game.cya.offCost") : off && text(off));

  const { asking, turn } = fight;
  if (asking) {
    const values = Object.fromEntries(
      Object.entries(asking.values ?? {}).map(([id, value]) => [id, typeof value === "string" ? text(value) : value]),
    );
    const code = asking.code?.startsWith("marinara.") ? undefined : asking.code;
    return (
      <FightMenu
        title={name(asking.unit)}
        note={code ? t(`game.cya.ask.${keyOf(code)}`, values) : asking.text && text(asking.text)}
        commands={asking.options.map((option) => ({
          id: option.id,
          label:
            option.label === "keep"
              ? t("game.cya.keep")
              : option.label === "taken_out"
                ? t("game.cya.takenOut")
                : text(option.label),
          detail: why(option.off) ?? (option.text && text(option.text)),
          note: [option.cost && text(option.cost), chanceOf(t, option.chance)].filter(Boolean).join(" · ") || undefined,
          disabled: busy || !!option.off,
          onPick: () =>
            onSend({
              type: "answer",
              asking: asking.id,
              option: option.id,
              ...(option.words && words.trim() ? { words: words.trim() } : {}),
            }),
        }))}
      >
        {code && asking.text ? <p>{text(asking.text)}</p> : null}
        {asking.rolls?.map((roll, at) => (
          <CyaDice key={at} roll={roll} name={name(roll.who)} />
        ))}
        {asking.options.some((option) => option.words) ? (
          <label className="gm-cya-say">
            {t(asking.kind === "harm" ? "game.cya.wordsWound" : "game.cya.wordsLeave")}
            <input value={words} maxLength={200} onChange={(event) => setWords(event.target.value)} />
          </label>
        ) : null}
      </FightMenu>
    );
  }
  if (!turn) return <FightNotice text={t("game.cya.waiting")} />;

  const act = (action: CyaAction, targets: string[]) =>
    onSend({
      type: "act",
      unit: turn.unit,
      action: action.id,
      ...(targets.length ? { targets } : {}),
      ...(added.length ? { extras: added } : {}),
      ...(words.trim() ? { words: words.trim() } : {}),
    });
  const clear = () => {
    setPicked(null);
    setAimed([]);
    setAdded([]);
    setWords("");
  };
  const pick = (action: CyaAction) => {
    const only = action.targets && action.targets.ids.length <= action.targets.min ? action.targets.ids : [];
    if ((!action.targets || only.length) && !action.extras?.length && !action.words) return act(action, only);
    setPicked(action);
    setAimed(only);
  };

  if (picked) {
    const { targets, extras } = picked;
    const several = (targets?.max ?? 0) > 1;
    const plain = !extras?.length && !picked.words;
    const ready = (!targets || aimed.length >= targets.min) && (picked.words !== "required" || !!words.trim());
    const aim = (id: string) => {
      if (!several && plain) return act(picked, [id]);
      setAimed((had) =>
        had.includes(id) ? had.filter((one) => one !== id) : several ? [...had, id].slice(-targets!.max) : [id],
      );
    };
    const commands: FightCommand[] = [
      ...(targets?.ids ?? []).map((id) => ({
        id: `at-${id}`,
        label: name(id),
        detail:
          fight.units
            .find((unit) => unit.id === id)
            ?.marks.map(text)
            .join(", ") || undefined,
        note: aimed.includes(id) ? t("game.cya.chosen") : undefined,
        disabled: busy,
        onPick: () => aim(id),
      })),
      ...(extras ?? []).map((extra) => ({
        id: `with-${extra.id}`,
        label: t("game.cya.add", { extra: text(extra.label) }),
        detail: why(extra.off) ?? (extra.text && text(extra.text)),
        note:
          [added.includes(extra.id) && t("game.cya.chosen"), extra.chance, extra.cost && text(extra.cost)]
            .filter(Boolean)
            .join(" · ") || undefined,
        disabled: busy || !!extra.off,
        onPick: () =>
          setAdded((had) => (had.includes(extra.id) ? had.filter((one) => one !== extra.id) : [...had, extra.id])),
      })),
      ...(several || !plain
        ? [
            {
              id: "go",
              label: t("game.cya.go"),
              main: true,
              disabled: busy || !ready,
              onPick: () => act(picked, aimed),
            },
          ]
        : []),
    ];
    return (
      <FightMenu title={text(picked.label)} note={chanceOf(t, picked.chance)} commands={commands} onBack={clear}>
        {picked.text ? <p>{text(picked.text)}</p> : null}
        {picked.words ? (
          <label className="gm-cya-say">
            {t(picked.words === "required" ? "game.cya.words" : "game.cya.wordsOptional")}
            <input value={words} maxLength={200} onChange={(event) => setWords(event.target.value)} />
          </label>
        ) : null}
      </FightMenu>
    );
  }

  const listed = (actions: CyaAction[]): FightCommand[] =>
    actions.map((action) => ({
      id: action.id,
      label: text(action.label),
      icon: GROUPS.find((one) => one.id === action.group)!.icon,
      detail: why(action.off) ?? (action.text && text(action.text)),
      note:
        [
          action.uses === "bonus" ? t("game.cya.bonus") : action.uses === "free" ? t("game.cya.free") : "",
          action.cost && text(action.cost),
          chanceOf(t, action.chance),
        ]
          .filter(Boolean)
          .join(" · ") || undefined,
      disabled: busy || !!action.off,
      onPick: () => pick(action),
    }));
  if (group)
    return (
      <FightMenu
        title={t(`game.cya.group.${group}`)}
        commands={listed(fight.actions.filter((action) => action.group === group))}
        onBack={() => setGroup(null)}
      />
    );
  const pass: FightCommand = {
    id: "pass",
    label: t("game.cya.pass"),
    icon: LogOut,
    disabled: busy,
    onPick: () => onSend({ type: "pass", unit: turn.unit }),
  };
  const groups = GROUPS.map((one) => ({ ...one, of: fight.actions.filter((action) => action.group === one.id) }));
  return (
    <FightMenu
      title={t("game.cya.turn", { name: name(turn.unit) })}
      note={turn.bonus ? t("game.cya.budget", { main: turn.main, bonus: turn.bonus }) : undefined}
      commands={
        fight.actions.length <= FLAT
          ? [...listed(fight.actions), pass]
          : [
              ...groups.flatMap(({ id, icon, of }): FightCommand[] =>
                of.length < 2
                  ? listed(of)
                  : [
                      {
                        id: `group-${id}`,
                        label: t(`game.cya.group.${id}`),
                        icon,
                        note: of.filter((action) => !action.off).length,
                        disabled: busy,
                        onPick: () => setGroup(id),
                      },
                    ],
              ),
              pass,
            ]
      }
    />
  );
}

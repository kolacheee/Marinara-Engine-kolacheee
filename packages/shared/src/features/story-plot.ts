// The story's threads (the owner, 2026-12-25: does a game follow a genuine storyline?). Six finished games read back
// showed strong openings that wore off: no planned twist was ever revealed, the companions' own stories never came up,
// and clues and people were dropped without a word. The Game Master now marks what it plants, moves and closes with
// `[plot: ...]`; read back from its own replies, that is what is still open, and the one thing most overdue is named.
import { readGmTagAttributes } from "../utils/skill-check-tag.js";

export interface StoryThread {
  name: string;
  /** What the party knows of it, as last told. */
  note?: string;
  /** The turns (counted from 1) it was opened and last moved in. */
  opened: number;
  moved: number;
  /** The game day it is decided on without the party, and what comes of it then (the owner, 2026-12-25: "things should
   *  be able to happen without the party if they choose not to act on them … only for things that it makes sense for"). */
  until?: number;
  otherwise?: string;
}
export interface StoryPlot {
  /** Replies read so far. */
  turn: number;
  /** Threads still open, oldest first. */
  threads: StoryThread[];
  /** Every thread ever opened, by its plain name: a closed one is not started again. */
  known: Set<string>;
  /** Per twist, by its number in the plan. */
  twists: Map<number, { hints: number; last: number; revealed: boolean }>;
  /** Per companion, by lower-case name: when their own story last came up. */
  companions: Map<string, { last: number; settled: boolean }>;
}

/** The most threads kept open; past it the longest untouched one gives way. */
const THREADS_MOST = 12;
const PLOT_TAG = /\[plot:([^[\]]*)\]/giu;
const keyOf = (name: string) =>
  name
    .normalize("NFKC")
    .toLowerCase()
    .replace(/^the\s+/u, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
const tagValues = (body: string) =>
  new Map(
    readGmTagAttributes(body).map((attribute) => [
      attribute.key.trim().toLowerCase(),
      attribute.rawValue
        .trim()
        .replace(/^["']|["']$/gu, "")
        .trim(),
    ]),
  );

/** The story's threads, twists and companions' stories as the Game Master's replies left them. */
export function readStoryPlot(replies: readonly string[], carried: readonly StoryThread[] = []): StoryPlot {
  const threads = new Map(carried.map((thread) => [keyOf(thread.name), { ...thread, opened: 0, moved: 0 }]));
  const plot: StoryPlot = {
    turn: replies.length,
    threads: [],
    known: new Set(threads.keys()),
    twists: new Map(),
    companions: new Map(),
  };
  replies.forEach((reply, index) => {
    const turn = index + 1;
    for (const [, body] of reply.matchAll(PLOT_TAG)) {
      const values = tagValues(body ?? "");
      const step = values.get("step")?.toLowerCase() ?? "";
      const twist = Number(values.get("twist"));
      const companion = values.get("companion");
      const name = values.get("thread")?.slice(0, 80);
      if (Number.isInteger(twist) && twist > 0) {
        const was = plot.twists.get(twist) ?? { hints: 0, last: 0, revealed: false };
        const revealed = was.revealed || /reveal/u.test(step);
        plot.twists.set(twist, { hints: was.hints + (revealed ? 0 : 1), last: turn, revealed });
      }
      if (companion) {
        const settled = plot.companions.get(companion.toLowerCase())?.settled || /settl|clos|resolv/u.test(step);
        plot.companions.set(companion.toLowerCase(), { last: turn, settled });
      }
      const key = name ? keyOf(name) : "";
      if (!name || !key) continue;
      plot.known.add(key);
      if (/clos|resolv|settl|done/u.test(step)) {
        threads.delete(key);
        continue;
      }
      const note = values.get("note")?.slice(0, 160);
      const was = threads.get(key);
      // The day it runs out on moves only when the story says another; "none" takes it off.
      const day = values.get("until")?.toLowerCase();
      const until = day === "none" ? undefined : Number(/\d+/u.exec(day ?? "")?.[0]) || was?.until;
      const otherwise = values.get("otherwise")?.slice(0, 200) || was?.otherwise;
      threads.set(key, {
        name: was?.name ?? name,
        opened: was?.opened ?? turn,
        moved: turn,
        ...(note || was?.note ? { note: note || was!.note } : {}),
        ...(until ? { until } : {}),
        ...(until && otherwise ? { otherwise } : {}),
      });
      if (threads.size > THREADS_MOST) {
        const [stale] = [...threads].filter(([each]) => each !== key).sort((a, b) => a[1].moved - b[1].moved)[0]!;
        threads.delete(stale);
      }
    }
  });
  plot.threads = [...threads.values()].sort((a, b) => a.opened - b.opened);
  return plot;
}

export interface StoryPlan {
  twists: readonly string[];
  /** The companions with a story of their own, by name. */
  companions: readonly string[];
  /** The plan's pressure clocks: what goes wrong if nobody stops it. Six games read back, 2026-12-25: none ever moved,
   *  through weeks of travel. In play each is a thread that runs out on a day. */
  clocks?: ReadonlyArray<{ name: string; failure?: string }>;
}

/** The plan's clocks not yet in play. */
const clocksUnset = (plot: StoryPlot, plan: StoryPlan) =>
  (plan.clocks ?? []).filter((clock) => clock.name?.trim() && !plot.known.has(keyOf(clock.name)));

/** Turns without a sign of it before a thing is due. */
const DUE = { clock: 2, plant: 5, hint: 6, reveal: 5, companion: 8, thread: 7 };
/** Hints a twist has had before its reveal is due. */
const HINTS = 2;

/** The one thing the story has left lying longest, as a direction for the Game Master, or "" when nothing is due. */
export function storyPlotDue(plot: StoryPlot, plan: StoryPlan): string {
  const due: Array<{ over: number; line: string }> = [];
  const put = (idle: number, limit: number, line: string) => {
    if (idle >= limit) due.push({ over: idle / limit, line });
  };
  const told = [...plot.twists.values()];
  const sinceTwist = plot.turn - Math.max(0, ...told.map((twist) => twist.last));
  const next = plan.twists.findIndex((_, index) => !plot.twists.get(index + 1)?.revealed) + 1;
  if (next) {
    const state = plot.twists.get(next);
    if (!state) put(sinceTwist, DUE.plant, `plant the first sign of twist ${next}, small enough to miss`);
    else if (state.hints < HINTS)
      put(plot.turn - state.last, DUE.hint, `let twist ${next} show again, plainer than before`);
    else
      put(
        plot.turn - state.last,
        DUE.reveal,
        `reveal twist ${next}: the party has had its signs, so let it come out through something that happens or is found`,
      );
  }
  const [clock] = clocksUnset(plot, plan);
  // by itself: until it has its day, the days that pass cost the story nothing
  if (clock && plot.turn >= DUE.clock)
    return `set "${clock.name}" going: show the party a sign of it and open it as a thread of that name, with until= the day it would really come to a head and otherwise= how it ends unattended`;
  for (const name of plan.companions) {
    const state = plot.companions.get(name.toLowerCase());
    if (!state?.settled)
      put(plot.turn - (state?.last ?? 0), DUE.companion, `let ${name}'s own story touch what is going on`);
  }
  for (const thread of plot.threads)
    put(plot.turn - thread.moved, DUE.thread, `bring back "${thread.name}", or let the party see how it ended`);
  return due.sort((a, b) => b.over - a.over)[0]?.line ?? "";
}

/** Days before a thread runs out when the party is shown that it will. */
const WARNING_DAYS = 2;

/** What happens without the party today: threads whose day has passed, and those close to it. */
export function storyPlotRunsOut(plot: StoryPlot, day: number | undefined): string[] {
  if (day === undefined) return [];
  return plot.threads.flatMap((thread) => {
    if (!thread.until) return [];
    if (day > thread.until)
      return [
        `Run out: "${thread.name}" was to be decided by day ${thread.until}, and it is day ${day}. Unless the party is in the middle of it in this very scene, it has happened without them${thread.otherwise ? `: ${thread.otherwise}` : ", as those who had a hand in it would have done"}. Someone else acted, for good or ill. Do not undo it or hold it open. Let them learn of it in a way that could reach them where they are (a rider, talk at an inn, an empty cell, someone who blames them), let the people concerned remember who did not come, close the thread with step="closed" once it is told, and open what follows from it.`,
      ];
    if (thread.until - day <= WARNING_DAYS)
      return [
        `Running out: "${thread.name}" is decided on day ${thread.until}, and it is day ${day}. If the party has not had a sign of that lately, give one that could reach them here, without telling them what to do.`,
      ];
    return [];
  });
}

/** What the Game Master is told each turn of where the story's threads stand. Empty for a game with no plan and
 *  nothing open. */
export function storyPlotText(plot: StoryPlot, plan: StoryPlan, day?: number): string {
  if (!plan.twists.length && !plan.companions.length && !plan.clocks?.length && !plot.threads.length) return "";
  const ago = (turn: number) =>
    turn <= 0 ? "before this session" : plot.turn - turn <= 0 ? "last turn" : `${plot.turn - turn + 1} turns ago`;
  const lines = [
    plot.threads.length
      ? `Open threads: ${plot.threads
          .map(
            (thread) =>
              `"${thread.name}"${thread.note ? ` (${thread.note})` : ""}, last moved ${ago(thread.moved)}${thread.until ? `, runs out on day ${thread.until}` : ""}`,
          )
          .join("; ")}.`
      : "",
    plan.twists.length
      ? `Twists: ${plan.twists
          .map((_, index) => {
            const state = plot.twists.get(index + 1);
            return `${index + 1} ${state?.revealed ? "revealed" : state ? `hinted ${state.hints}×, last ${ago(state.last)}` : "not yet hinted"}`;
          })
          .join("; ")}.`
      : "",
    ...clocksUnset(plot, plan).map(
      (clock) =>
        `Not yet in play: "${clock.name}"${clock.failure ? `, which left alone ends so: ${clock.failure}` : ""}.`,
    ),
    ...storyPlotRunsOut(plot, day),
    (() => {
      const due = storyPlotDue(plot, plan);
      return due
        ? `Due: ${due}. Do it in this reply or the next where the scene allows it; never in the middle of a fight, and never by breaking what the player is doing.`
        : "";
    })(),
  ].filter(Boolean);
  return lines.join("\n");
}

/** How the Game Master keeps them. */
export const STORY_PLOT_INSTRUCTION =
  '- [plot: thread="Short name" step="open|moved|closed" note="what the party knows of it"] - when a clue, a promise, a job, a person who will be back or an unanswered question enters the story, moves on or ends. [plot: twist="N" step="hinted|revealed"] when a planned twist shows or comes out, and [plot: companion="Name" step="touched|settled"] when a companion\'s own story does. The player never sees these. When a thread would not wait for the party (a captive, a siege, a sickness, a rival after the same thing), add until="the day number it is decided on" and otherwise="what happens then if the party does nothing, and who does it", from what those people would really do; let the party know in the story that time matters. A thing that can wait gets no day. When the party acts on it, move the day or write until="none". Nothing opened is dropped in silence: it comes back or is closed in the story, and new trouble grows out of what is open sooner than out of nothing.';

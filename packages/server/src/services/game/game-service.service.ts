// The weekly pay of whom the party serves (shared world/service.ts), into the party's purse as the days pass.
import {
  applyGameInventoryOps,
  worldHomeSaid,
  worldServiceCommand,
  worldServiceLevel,
  worldServiceNext,
  worldServicePaid,
  worldServicePay,
  worldServiceState,
  worldServiceWeeksDue,
  worldTownWork,
  type GameWorld,
  type WorldActsPending,
  type WorldPresent,
} from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { logger } from "../../lib/logger.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { rollDieSecurely } from "./dice-rng.js";
import { parseMeta } from "./game-chat-records.js";
import { gameHomeGatherCoins, gameHomeMoney } from "./game-homes.service.js";
import { commitGameInventoryChange, loadGameInventoryItemBook } from "./game-inventory.service.js";
import { createOverworld } from "./overworld.service.js";

const paidUpTo = (meta: Record<string, unknown>, group: string): number | undefined => {
  const book = meta.gameServicePaid as Record<string, unknown> | undefined;
  const key = group.toLowerCase();
  const day = book && Object.hasOwn(book, key) ? book[key] : undefined;
  return typeof day === "number" && Number.isFinite(day) ? day : undefined;
};

/** What a day's hired work earns one worker where the game began: every service's pay is told in it. */
async function workday(db: DB, chatId: string, meta: Record<string, unknown>, world: GameWorld, everyday: number) {
  const food = await createOverworld(db).overworldProvisionsPrice(chatId, meta, world);
  return (food ?? everyday) * (worldTownWork(world, world.world.startId, 0)?.rate ?? 2);
}

/** Pays the weeks that are due, and tells the Game Master with what else happened since the last turn. */
export async function payGameService(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  world: GameWorld,
  present: Pick<WorldPresent, "service" | "day">,
): Promise<void> {
  const { day } = present;
  const due = (present.service ?? []).filter((each) => worldServiceWeeksDue(each, paidUpTo(meta, each.group), day) > 0);
  if (!due.length) return;
  const money = await gameHomeMoney(db, chatId);
  if (!money) return;
  const wage = await workday(db, chatId, meta, world, money.everyday);
  const book = await loadGameInventoryItemBook(db, { chatId }, "game-master");
  await commitGameInventoryChange(db, chatId, (stacks, current) => {
    const paid = { ...((current.gameServicePaid as Record<string, number> | undefined) ?? {}) };
    const lines: string[] = [];
    const events: Array<{ title: string; content: string }> = [];
    let total = 0;
    for (const service of due) {
      const weeks = worldServiceWeeksDue(service, paidUpTo(current, service.group), day);
      if (!weeks) continue;
      const from = Math.max(service.day, paidUpTo(current, service.group) ?? service.day);
      // Weeks they did nothing for are not paid later either.
      paid[service.group.toLowerCase()] = from + weeks * 7;
      if (!worldServicePaid(worldServiceState(service, day))) continue;
      const sum = worldServicePay(service, wage) * weeks;
      total += sum;
      const said = worldHomeSaid(sum, money.family);
      const time = weeks === 1 ? "a week" : `${weeks} weeks`;
      lines.push(`${service.group} paid the party ${said} for ${time} in its service`);
      events.push({ title: "Pay received", content: `${service.group}: ${said} for ${time} of service.` });
    }
    const ops: Array<Parameters<typeof applyGameInventoryOps>[1][number]> = [];
    let rest = total;
    for (const coin of [...money.family].sort((a, b) => b.value - a.value)) {
      const count = Math.floor(rest / coin.value);
      if (count > 0) ops.push({ op: "add", name: coin.name, item: coin.item, count, log: true });
      rest -= count * coin.value;
    }
    const got = ops.length ? applyGameInventoryOps(stacks, ops, undefined, book ?? undefined, rollDieSecurely) : null;
    const pending = (current.gameActsPending as WorldActsPending | undefined) ?? { lines: [] };
    return {
      stacks: got ? gameHomeGatherCoins(got.stacks, money) : stacks,
      journal: got?.journal ?? [],
      ...(events.length ? { events } : {}),
      value: null,
      metadata: {
        gameServicePaid: paid,
        ...(lines.length ? { gameActsPending: { ...pending, lines: [...pending.lines, ...lines].slice(-60) } } : {}),
      },
    };
  });
}

/** The pay that came due as the clock moved, without a reply: a week rested at home was a week unpaid (Sonnet 1920s
 *  playtest, 2026-12-26). Logged, never thrown: the clock moved either way. */
export async function payGameServiceNow(db: DB, chatId: string): Promise<void> {
  try {
    const chat = await createChatsStorage(db).getById(chatId);
    if (!chat) return;
    const meta = parseMeta(chat.metadata);
    if (meta.gameWorld == null) return;
    const { presentOf } = await import("./game-company.service.js");
    const now = await presentOf(db, chatId, meta);
    if (now?.present.service?.length) await payGameService(db, chatId, meta, now.world, now.present);
  } catch (error) {
    logger.warn(error, "[game/service] Pay for chat %s could not be settled", chatId);
  }
}

/** Whom the party serves, for the company's page. */
export async function gameServiceView(
  db: DB,
  chatId: string,
  meta: Record<string, unknown>,
  world: GameWorld | null,
  present: Pick<WorldPresent, "service" | "day"> | null,
) {
  if (!world || !present?.service?.length) return [];
  const money = await gameHomeMoney(db, chatId);
  const wage = money ? await workday(db, chatId, meta, world, money.everyday) : 0;
  return present.service.map((each) => {
    const state = worldServiceState(each, present.day);
    const pay = money ? worldServicePay(each, wage) : 0;
    return {
      group: each.group,
      role: each.role,
      ...(each.rank ? { rank: each.rank } : {}),
      ...(each.duty ? { duty: each.duty } : {}),
      state,
      ...(each.unit ? { unit: each.unit } : {}),
      /** People its rank may lead. */
      command: worldServiceCommand(each),
      jobs: each.jobs,
      ...(money && pay ? { pay: worldHomeSaid(pay, money.family) } : {}),
      /** Jobs before the next rank; 0 when it is earned and waits to be given. */
      next: worldServiceLevel(each.jobs) > each.rankAt ? 0 : worldServiceNext(each.jobs),
    };
  });
}
export type GameServiceView = Awaited<ReturnType<typeof gameServiceView>>[number];

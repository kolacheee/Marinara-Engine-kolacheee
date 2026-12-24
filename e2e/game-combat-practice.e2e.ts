// A practice bout (fork): offered over the first real fight, coached a card at a time, and gone without a trace.
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { openGame, seedFight } from "./game-ruleset-fight-fixture.js";

const unit = (id: string, name: string, side: "player" | "enemy") => ({
  id,
  name,
  side,
  hp: 40,
  maxHp: 40,
  mp: 10,
  maxMp: 10,
  attack: 8,
  defense: 4,
  speed: side === "player" ? 9 : 3,
  level: 1,
});

async function openFight(page: Page, request: APIRequestContext, combatStyle: "classic" | "tactical") {
  const created = await request.post("/api/game/create", {
    data: {
      name: "Practice",
      setupConfig: {
        genre: "fantasy",
        setting: "Ruins",
        tone: "Adventure",
        difficulty: "normal",
        playerGoals: "Hold",
        gmMode: "standalone",
        rating: "sfw",
        partyCharacterIds: [],
        combatStyle,
        combatDirector: true,
        marinaraClasses: true,
      },
    },
  });
  expect(created.ok(), await created.text()).toBeTruthy();
  const chatId = (await created.json()).sessionChat.id as string;
  const message = await request.post(`/api/chats/${chatId}/messages`, {
    data: { role: "assistant", content: "A bandit steps out." },
  });
  const anchor = (await message.json()).id as string;
  const party = [unit("ayla", "Ayla", "player")];
  const enemies = [unit("bandit", "Bandit", "enemy")];
  const patched = await request.patch(`/api/chats/${chatId}/metadata`, {
    data: {
      gameSessionStatus: "active",
      gameIntroPresented: true,
      gameImageAutoGenerationEnabled: false,
      enableAgents: false,
      gameCharacterCards: [{ name: "Ayla" }],
      gameActiveState: "combat",
      gameCombatState: {
        party,
        enemies,
        itemEffects: [],
        mechanics: [],
        dialogueCues: [],
        startMessageId: anchor,
        combatStyle,
      },
    },
  });
  expect(patched.ok(), await patched.text()).toBeTruthy();
  // a player who was never offered the bout (the other specs start as one who was)
  await page.addInitScript(() => {
    if (localStorage.getItem("marinara.combatPractice.seen") === null)
      localStorage.setItem("marinara.combatPractice.seen", "0");
  });
  await openGame(page, chatId);
  return chatId;
}

test("the first fight offers a practice bout, which teaches and leaves no trace", async ({ page, request }) => {
  test.setTimeout(240_000);
  const chatId = await openFight(page, request, "classic");
  const offer = page.getByTestId("combat-practice-offer");
  await expect(offer).toBeVisible({ timeout: 60_000 });
  await page.screenshot({ path: test.info().outputPath("offer.png") });
  await offer.getByRole("button", { name: "Practice first" }).click();

  const bout = page.getByTestId("combat-practice");
  const step = bout.getByTestId("combat-practice-step");
  await expect(step).toHaveAttribute("data-step", "attack", { timeout: 60_000 });
  await page.screenshot({ path: test.info().outputPath("attack.png") });
  await bout
    .getByRole("button", { name: /^Attack/ })
    .first()
    .click();
  await bout
    .getByRole("button", { name: /Sparring partner/ })
    .first()
    .click();
  await expect(step).not.toHaveAttribute("data-step", "attack", { timeout: 30_000 });
  await page.screenshot({ path: test.info().outputPath("skill.png") });
  await bout.getByRole("button", { name: "Skip this" }).click();
  await expect(step).toHaveAttribute("data-step", "defend");
  await bout
    .getByRole("button", { name: /^Defend/ })
    .first()
    .click({ timeout: 30_000 });
  await expect(step).toHaveAttribute("data-step", "finish", { timeout: 30_000 });
  await bout.getByRole("button", { name: "End practice" }).click();
  await expect(bout).toHaveCount(0);

  // The real fight is where it was, the offer doesn't come twice, and the copy is gone.
  await expect(page.getByText("Bandit").first()).toBeVisible();
  await expect(offer).toHaveCount(0);
  const chats = (await (await request.get("/api/chats")).json()) as Array<{ name: string }>;
  expect(chats.some((chat) => chat.name === "Practice bout")).toBe(false);
  await request.delete(`/api/chats/${chatId}?force=true`);
});

test("on a Tactical board the coach says how a turn begins before it speaks of marked squares", async ({
  page,
  request,
}) => {
  test.setTimeout(240_000);
  await openFight(page, request, "tactical");
  await page.getByTestId("combat-practice-offer").getByRole("button", { name: "Practice first" }).click();
  const bout = page.getByTestId("combat-practice");
  const step = bout.getByTestId("combat-practice-step");
  await expect(step).toContainText("Choose Ayla in the list", { timeout: 60_000 });
  await bout.locator(".gm-fightmenu").getByRole("button", { name: /^Ayla/ }).click();
  await expect(step).toContainText("marked squares", { timeout: 30_000 });
  const confirm = bout.getByRole("button", { name: /^Move here/ });
  await page.screenshot({ path: test.info().outputPath("lit.png") });
  for (const tile of await bout.locator("[data-tile]").all()) {
    await tile.dispatchEvent("click");
    if (await confirm.isVisible()) break;
  }
  await confirm.click();
  await expect(step).toHaveAttribute("data-step", "attack", { timeout: 30_000 });
});

test("a game on a ruleset practises by its own rules, against its weakest kind of foe", async ({ request }) => {
  const doc = JSON.parse(readFileSync(new URL("../docs/examples/rulesets/ember-roads.json", import.meta.url), "utf8"));
  const seeded = await seedFight(
    request,
    { ...doc, id: `${doc.id}-practice` },
    { name: "Ruleset practice", genre: "fantasy", setting: "The road", tone: "Plain" },
    {
      gameCharacterCards: [
        {
          name: "Ayla",
          rulesetSheet: {
            v: 1,
            build: {
              abilities: { brawn: 3, wits: 1, heart: 0 },
              fields: { toughness: 6 },
              lists: { gear: [{ name: "Road axe", swing: "brawn", damage: "1d6", harm: "cut" }] },
            },
          },
        },
      ],
    },
    {},
    "A bandit steps out.",
  );
  const made = await request.post("/api/game/combat/director/practice", {
    data: { chatId: seeded.chatId, style: "classic", partner: "Sparring partner" },
  });
  expect(made.ok(), await made.text()).toBeTruthy();
  const bout = await made.json();
  expect(bout.style).toBe("ruleset");
  const start = await request.post("/api/game/combat/director/start", { data: bout });
  expect(start.ok(), await start.text()).toBeTruthy();
  const { session } = await start.json();
  expect(session.ruleset.combatants.map((one: { name: string }) => one.name).sort()).toEqual([
    "Ayla",
    "Sparring partner",
  ]);
  const gone = await request.delete(`/api/game/combat/director/practice/${bout.chatId}`);
  expect(gone.ok(), await gone.text()).toBeTruthy();
});

// Types for work.js (a party member's work loops while the Overworld's work bar runs).
import type { GameLifeSkill } from "@marinara-engine/shared";

export declare const WORK: Readonly<
  Record<GameLifeSkill, { doing: string; tool?: string; at?: string; sits?: boolean }>
>;
/** Shows the work on the party figure drawn from this walk sheet; null stops. */
export declare function setWorking(job: { sheet: string | null | undefined; skill: GameLifeSkill } | null): void;

// What a fight's own events ask of the figures on its 3D board (lib/board3d/fighters.js): one line of the fight, one
// thing to act out. Nothing here decides anything; a line the figures have no use for is left out.
import type { CombatAttackResult, DirectedRulesetEvent, TacticalEvent } from "@marinara-engine/shared";
import type { Board3dBeat } from "./scene";

/** A Classic board's event. `before`: the event before it (one spell over many is acted out once). */
export function tacticalBeat(event: TacticalEvent, before?: TacticalEvent): Board3dBeat | null {
  const { actorId: by, targetId: to, skillName: name, element } = event;
  const again =
    !!name &&
    !!before &&
    before.actorId === by &&
    before.skillName === name &&
    before.targetId !== to &&
    ["damage", "crit", "miss", "heal"].includes(before.kind);
  switch (event.kind) {
    case "damage":
    case "counter":
    case "crit":
    case "miss": {
      if (!to) return null;
      const blow = {
        to,
        name,
        element,
        amount: event.amount,
        crit: event.kind === "crit",
        miss: event.kind === "miss",
      };
      return again || !by ? { do: "hurt", ...blow } : { do: "attack", by, spell: !!name, ...blow };
    }
    case "heal":
      return to ? { do: "help", by: again ? undefined : by, to, name: name ?? "Potion" } : null;
    case "skill":
      return by ? { do: "cast", by, to, name, element } : null;
    case "status":
      if (by && to && event.statusName) return { do: "cast", by, to, name: name ?? event.statusName, status: true };
      if (to && event.statusName) return { do: "mark", to, name: event.statusName };
      return by && event.message?.key === "game.combat.event.defend" ? { do: "guard", by } : null;
    case "defeat":
      return to ? { do: "fall", to } : null;
    case "victory":
      return { do: "cheer", side: "party" };
    case "defeat-end":
      return { do: "cheer", side: "enemy" };
    default:
      return null;
  }
}

/** A line of a directed Classic fight's log, which names its fighters. */
export interface NamedBlow {
  id: number;
  kind: string;
  actorId?: string;
  params?: Record<string, string | number>;
}
export function namedBeat(line: NamedBlow, idOf: (name: string) => string | undefined): Board3dBeat | null {
  const told = line.params;
  if (line.kind === "defend") return line.actorId ? { do: "guard", by: line.actorId } : null;
  if (!told || typeof told.actor !== "string") return null;
  const by = line.actorId ?? idOf(told.actor);
  const to = typeof told.target === "string" ? idOf(told.target) : undefined;
  if (!by || !["action", "legendary", "reaction"].includes(line.kind)) return null;
  const name = typeof told.skill === "string" && told.skill ? told.skill : undefined;
  const element = typeof told.element === "string" && told.element ? told.element : undefined;
  const amount = Number(String(told.amount ?? "").replace(/[^\d.]/g, "")) || 0;
  if (told.outcome === "heal" || String(told.amount ?? "").startsWith("+"))
    return { do: "help", by, to: to ?? by, name, element };
  if (!to) return name ? { do: "cast", by, name, element } : null;
  return {
    do: "attack",
    by,
    to,
    name,
    element,
    amount,
    spell: !!name,
    crit: told.outcome === "critical",
    miss: told.outcome === "miss",
  };
}

/** One action of a Classic round. */
export function roundBeat(action: CombatAttackResult): Board3dBeat | null {
  const { attackerId: by, defenderId: to, skillName: name, element } = action;
  // Something that came to nothing (an item its user could not use) is only told.
  if (action.note) return null;
  if (action.isHeal) return { do: "help", by, to, name, element };
  return {
    do: "attack",
    by,
    to,
    name,
    element,
    amount: action.finalDamage,
    spell: !!name,
    crit: action.isCritical,
    miss: action.isMiss,
  };
}

/** What a ruleset fight's new events ask for, in order. An attack is told before its damage, a spell's saves before
 *  the harm they were for: each is one thing to see, with its kind of harm looked up ahead. */
export function rulesetBeats(events: ReadonlyArray<DirectedRulesetEvent>): Board3dBeat[] {
  const beats: Board3dBeat[] = [];
  /** Whose thing (an attack, a spell) is being acted out, so that its later targets only show what it does to them. */
  let going: { by: string; label?: string } | null = null;
  const harm = (from: number, targetId: string, sourceId?: string) => {
    for (let i = from + 1; i < Math.min(events.length, from + 9); i++) {
      const next = events[i]!;
      if (next.type === "attack" || next.type === "turn") return null;
      if (next.type === "damage" && next.targetId === targetId && (!sourceId || next.sourceId === sourceId))
        return next;
    }
    return null;
  };
  /** Damage an attack or a save already showed. */
  const shown = new Set<DirectedRulesetEvent>();
  events.forEach((event, i) => {
    switch (event.type) {
      case "attack": {
        const hit = harm(i, event.targetId, event.actorId);
        if (hit) shown.add(hit);
        going = { by: event.actorId, label: event.label };
        beats.push({
          do: "attack",
          by: event.actorId,
          to: event.targetId,
          name: event.label,
          element: hit?.damageType,
          amount: hit?.dealt,
          crit: event.outcome === "critical",
          miss: event.outcome === "miss",
        });
        break;
      }
      case "save": {
        if (!event.sourceId || !event.label || event.sourceId === event.actorId) break;
        const hit = harm(i, event.actorId);
        if (hit) shown.add(hit);
        const same = going?.by === event.sourceId && going.label === event.label;
        going = { by: event.sourceId, label: event.label };
        const blow = {
          to: event.actorId,
          name: event.label,
          element: hit?.damageType,
          amount: hit?.dealt ?? 0,
          miss: event.success && !hit,
        };
        beats.push(
          same ? { do: "hurt", ...blow } : { do: hit ? "attack" : "cast", by: event.sourceId, status: !hit, ...blow },
        );
        break;
      }
      case "damage": {
        if (shown.has(event) || !event.dealt) break;
        const own = event.sourceId && event.sourceId !== event.targetId && event.label;
        const same = going && going.by === event.sourceId && going.label === event.label;
        const blow = { to: event.targetId, name: event.label, element: event.damageType, amount: event.dealt };
        if (own && !same) {
          going = { by: event.sourceId!, label: event.label };
          beats.push({ do: "attack", by: event.sourceId, spell: true, ...blow });
        } else beats.push({ do: "hurt", ...blow });
        break;
      }
      case "heal":
      case "temporary": {
        if (event.type === "temporary" && event.lost) break;
        const label = event.type === "heal" ? event.label : undefined;
        const same = going && going.by === event.sourceId && going.label === label;
        if (event.sourceId && !same) going = { by: event.sourceId, label };
        beats.push({ do: "help", by: same ? undefined : event.sourceId, to: event.targetId, name: label ?? "Heal" });
        break;
      }
      case "condition":
        if (event.active && event.reason !== "already" && event.reason !== "immune")
          beats.push({ do: "mark", to: event.targetId, name: event.condition });
        break;
      case "split":
        beats.push({ do: "cast", by: event.actorId, name: "Split" });
        break;
      case "blink":
        beats.push({ do: "poof", to: event.actorId });
        break;
      case "turn":
        going = null;
        break;
      default:
        break;
    }
  });
  return beats;
}

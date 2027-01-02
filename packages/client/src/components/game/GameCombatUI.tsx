import { artPortraitFor } from "@marinara-engine/shared";
import { ArtIcon } from "./ArtIcon";
import { CombatAiControls } from "./CombatAiControls";
// Game: Turn-Based Combat UI
//
// Classic JRPG/FF-style battle screen with:
// - Party members (left/bottom) vs. Enemies (right/top)
// - HP/MP bars with animated depletion
// - Turn order timeline
// - Action menu (Attack, Skill, Special, Defend, Item, Flee)
// - Floating damage numbers
// - Status effect icons
// - Victory / defeat overlays
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { marinaraSkillEstimateLabel } from "../../lib/marinara-skill-estimate";
import { cn } from "../../lib/utils";
import { useRenderTimer } from "../../lib/perf-diagnostics";
import { audioManager } from "../../lib/game-audio";
import { getOrCreateCachedTTSAudioBlob } from "../../lib/tts-audio-cache";
import {
  getTTSNpcChosenVoice,
  normalizeTTSCharacterName,
  resolveTTSVoiceForSpeaker,
  splitTTSChunks,
} from "../../lib/tts-dialogue";
import { normalizeGameTtsEmotion } from "../../lib/game-tts-emotion";
import { ttsService } from "../../lib/tts-service";
import { useGameAssetManifest } from "../../hooks/use-game-assets";
import { useCombatRound } from "../../hooks/use-game";
import { useTTSConfig } from "../../hooks/use-tts";
import { useGameMenuStore } from "../../stores/game-menu.store";
import { useGameModeStore } from "../../stores/game-mode.store";
import { AnimatedText } from "./AnimatedText";
import {
  combatInterruptFields,
  worldElementId,
  type CombatOrders,
  type WorldElementSet,
} from "@marinara-engine/shared";
import type {
  Combatant,
  CombatAttackResult,
  CombatRoundResult,
  CombatPlayerAction,
  CombatSummary,
  CombatDialogueCue,
  CombatItemEffect,
  CombatMechanic,
  CombatSkill,
  CombatStatus,
  CombatWeather,
  DirectedRulesetView,
  RulesetDefinition,
  PartyDialogueLine,
  TTSConfig,
} from "@marinara-engine/shared";
import { RulesetCombatMenu } from "./RulesetCombatMenu";
import { rulesetBudgetMarks } from "./RulesetBudgetPip";
import { CombatWeatherSummary } from "./CombatWeatherSummary";
import { RulesetFightWindows } from "./RulesetCombatScreen";
import { RulesetCallouts } from "./RulesetTurnBar";
import { useRulesetText } from "../../lib/ruleset-text";
import {
  Backpack,
  Flag,
  Menu,
  Pause,
  Play,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Sword,
  Users,
  VolumeX,
  Wind,
  Zap,
} from "lucide-react";
import { CombatSpoils } from "./CombatSpoils";
import {
  FightEnd,
  FightersList,
  FightMenu,
  FightOrder,
  FightParty,
  fightTakesKey,
  FightTarget,
  FightWindow,
} from "./FightHud";
import { Key } from "./menu/parts";
import { useTranslation as useUiTranslation } from "react-i18next";
import { TokenPicture } from "./TokenPicture";
import { FightScenery } from "./FightScenery";
import { CreatureArtPicture, foeFigure, useCreaturePacks } from "./CreatureArt";
import { usePartySpriteKit } from "./PartySpriteArt";
import { Stage3dFigures } from "./Stage3dFigures";
import { overworld3dOn } from "./Overworld3dView";
import { useOutcomeAfterFigures } from "./use-outcome-after-figures";
import { outInSpace } from "../../lib/out-in-space";
import type { SceneryOptions } from "../../lib/board3d/scenery";
import { resolveSpriteKind } from "./sprite-kind";
import { namedBeat, roundBeat, rulesetBeats } from "../../lib/board3d/beats";
import type { Stage3dApi } from "../../lib/board3d/stage";
import { useCombatNarration } from "../../lib/combat-narration";
import { COMBAT_NARRATION_MAX_BEATS, type CombatNarrationBeat } from "@marinara-engine/shared";
import type { TFunction } from "i18next";
import { Spinner } from "../ui/Spinner";
import { NARROW_PHONE_QUERY, useMatchMedia } from "../../hooks/use-match-media";
import { translate } from "../../localization/i18n";

type CombatSkillType = NonNullable<Combatant["skills"]>[number]["type"];
type CombatStatusStat = NonNullable<Combatant["statusEffects"]>[number]["stat"];

function stringFromUnknown(value: unknown): string | undefined {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || undefined;
  }
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    return (
      stringFromUnknown(record.name) ??
      stringFromUnknown(record.label) ??
      stringFromUnknown(record.id) ??
      stringFromUnknown(record.type)
    );
  }
  return undefined;
}

function numberFromUnknown(value: unknown, fallback: number): number {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : fallback;
}

function normalizeCombatSkillType(value: unknown): CombatSkillType {
  return value === "heal" || value === "buff" || value === "debuff" ? value : "attack";
}

function combatSkillTargetsAllies(type: CombatSkillType | undefined): boolean {
  return type === "heal" || type === "buff";
}

function combatSkillDescriptionKey(type: CombatSkillType): string {
  if (type === "heal") return "ui.game.gamecombatui.restoresHp";
  if (type === "buff") return "ui.game.gamecombatui.strengthensAnAlly";
  if (type === "debuff") return "ui.game.gamecombatui.weakensAnEnemy";
  return "ui.game.gamecombatui.specialAttack";
}

function normalizeCombatStatusStat(value: unknown): CombatStatusStat {
  return value === "attack" || value === "defense" || value === "speed" || value === "hp" ? value : "hp";
}

/** What a skill costs, as shown on its button: a spell slot, stamina or MP. A Classic Marinara skill
 *  that costs nothing (Power Strike pays with time on the timeline) shows no cost rather than "0 MP". */
function skillCostLabel(
  skill: CombatSkill,
  localizeUi: (key: string, options?: Record<string, unknown>) => string,
): string | null {
  if (skill.slotLevel) return localizeUi("game.combat.director.slotCost", { level: skill.slotLevel });
  if (skill.staminaCost) return localizeUi("game.combat.marinara.staminaCost", { amount: skill.staminaCost });
  if (skill.aims !== undefined && !skill.mpCost) return null;
  return localizeUi("game.combat.director.mpCost", { amount: skill.mpCost });
}

function sanitizeCombatSkills(skills: unknown): Combatant["skills"] {
  if (!Array.isArray(skills)) return undefined;
  const sanitized: CombatSkill[] = [];
  for (const [index, raw] of skills.entries()) {
    if (!raw || typeof raw !== "object") continue;
    const skill = raw as Record<string, unknown>;
    const name = stringFromUnknown(skill.name);
    if (!name) continue;
    const next: CombatSkill = {
      id: stringFromUnknown(skill.id) ?? `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index}`,
      name,
      type: normalizeCombatSkillType(skill.type),
      mpCost: Math.max(0, numberFromUnknown(skill.mpCost, 0)),
      power: Math.max(0.1, numberFromUnknown(skill.power, 1)),
    };
    // Classic Marinara: what a skill costs in stamina, when it's ready and why it can't be used now.
    const staminaCost = numberFromUnknown(skill.staminaCost, 0);
    if (staminaCost > 0) next.staminaCost = staminaCost;
    const readyIn = numberFromUnknown(skill.readyIn, 0);
    if (readyIn > 0) next.readyIn = readyIn;
    if (
      skill.unavailable === "cost" ||
      skill.unavailable === "cooldown" ||
      skill.unavailable === "used" ||
      skill.unavailable === "row" ||
      skill.unavailable === "immune" ||
      skill.unavailable === "companion" ||
      skill.unavailable === "friend" ||
      skill.unavailable === "unchanneled"
    )
      next.unavailable = skill.unavailable;
    if (skill.takesAction === true) next.takesAction = true;
    if (typeof skill.aims === "string") next.aims = skill.aims as CombatSkill["aims"];
    const estimate = skill.estimate as CombatSkill["estimate"] | undefined;
    if (
      estimate &&
      (estimate.kind === "damage" || estimate.kind === "heal") &&
      Number.isFinite(estimate.min) &&
      Number.isFinite(estimate.max)
    )
      next.estimate = estimate;
    for (const [field, schema] of Object.entries(combatInterruptFields)) {
      const parsed = schema.safeParse(skill[field]);
      if (parsed.success && parsed.data !== undefined) Object.assign(next, { [field]: parsed.data });
    }
    const description = stringFromUnknown(skill.description);
    if (description) next.description = description;
    if (typeof skill.cooldown === "number" && Number.isFinite(skill.cooldown)) next.cooldown = skill.cooldown;
    const element = stringFromUnknown(skill.element);
    if (element) next.element = element;
    const statusEffect = stringFromUnknown(skill.statusEffect);
    if (statusEffect) next.statusEffect = statusEffect;
    sanitized.push(next);
  }
  return sanitized.length > 0 ? sanitized : undefined;
}

function sanitizeCombatStatusEffects(statusEffects: unknown): Combatant["statusEffects"] {
  if (!Array.isArray(statusEffects)) return undefined;
  const sanitized = statusEffects
    .map((raw) => {
      if (!raw || typeof raw !== "object") return null;
      const effect = raw as Record<string, unknown>;
      const name = stringFromUnknown(effect.name);
      if (!name) return null;
      return {
        name,
        modifier: numberFromUnknown(effect.modifier, 0),
        stat: normalizeCombatStatusStat(effect.stat),
        turnsLeft: Math.max(1, Math.floor(numberFromUnknown(effect.turnsLeft, 1))),
      };
    })
    .filter((effect): effect is NonNullable<Combatant["statusEffects"]>[number] => !!effect);
  return sanitized.length > 0 ? sanitized : undefined;
}

function sanitizeElementAura(elementAura: unknown): Combatant["elementAura"] | undefined {
  if (elementAura == null) return elementAura as null | undefined;
  if (!elementAura || typeof elementAura !== "object") return undefined;
  const aura = elementAura as Record<string, unknown>;
  const element = stringFromUnknown(aura.element);
  const sourceId = stringFromUnknown(aura.sourceId);
  if (!element || !sourceId) return undefined;
  return {
    element,
    gauge: numberFromUnknown(aura.gauge, 1),
    sourceId,
  };
}

function sanitizeCombatItemEffect(effect: unknown): CombatItemEffect | undefined {
  if (!effect || typeof effect !== "object") return undefined;
  const raw = effect as Record<string, unknown>;
  const name = stringFromUnknown(raw.name);
  if (!name) return undefined;
  const target =
    raw.target === "self" || raw.target === "ally" || raw.target === "enemy" || raw.target === "any"
      ? raw.target
      : "any";
  const type =
    raw.type === "heal" ||
    raw.type === "damage" ||
    raw.type === "buff" ||
    raw.type === "debuff" ||
    raw.type === "status" ||
    raw.type === "utility"
      ? raw.type
      : "utility";
  const status =
    raw.status && typeof raw.status === "object"
      ? (() => {
          const rawStatus = raw.status as Record<string, unknown>;
          const statusName = stringFromUnknown(rawStatus.name);
          if (!statusName) return undefined;
          const status: CombatStatus = {
            name: statusName,
            emoji: stringFromUnknown(rawStatus.emoji) ?? "",
            duration: Math.max(1, Math.floor(numberFromUnknown(rawStatus.duration, 2))),
          };
          if (typeof rawStatus.modifier === "number" && Number.isFinite(rawStatus.modifier)) {
            status.modifier = rawStatus.modifier;
          }
          if (
            rawStatus.stat === "attack" ||
            rawStatus.stat === "defense" ||
            rawStatus.stat === "speed" ||
            rawStatus.stat === "hp"
          ) {
            status.stat = rawStatus.stat;
          }
          return status;
        })()
      : undefined;
  return {
    name,
    target,
    type,
    description: stringFromUnknown(raw.description) ?? name,
    power: typeof raw.power === "number" && Number.isFinite(raw.power) ? raw.power : undefined,
    element: stringFromUnknown(raw.element),
    status,
    consumes: typeof raw.consumes === "boolean" ? raw.consumes : undefined,
  };
}

function sanitizeCombatMechanics(mechanics: unknown): CombatMechanic[] | undefined {
  if (!Array.isArray(mechanics)) return undefined;
  const sanitized: CombatMechanic[] = [];
  for (const raw of mechanics) {
    if (!raw || typeof raw !== "object") continue;
    const mechanic = raw as Record<string, unknown>;
    const name = stringFromUnknown(mechanic.name);
    const description = stringFromUnknown(mechanic.description);
    if (!name || !description) continue;
    const next: CombatMechanic = {
      name,
      description,
      trigger:
        mechanic.trigger === "round_interval" ||
        mechanic.trigger === "hp_threshold" ||
        mechanic.trigger === "on_hit" ||
        mechanic.trigger === "on_attack" ||
        mechanic.trigger === "passive"
          ? mechanic.trigger
          : "passive",
    };
    const ownerName = stringFromUnknown(mechanic.ownerName);
    if (ownerName) next.ownerName = ownerName;
    if (typeof mechanic.interval === "number" && Number.isFinite(mechanic.interval)) next.interval = mechanic.interval;
    if (typeof mechanic.hpThreshold === "number" && Number.isFinite(mechanic.hpThreshold)) {
      next.hpThreshold = mechanic.hpThreshold;
    }
    const counterplay = stringFromUnknown(mechanic.counterplay);
    if (counterplay) next.counterplay = counterplay;
    if (
      mechanic.effectType === "damage_all" ||
      mechanic.effectType === "damage_one" ||
      mechanic.effectType === "buff_self" ||
      mechanic.effectType === "debuff_party" ||
      mechanic.effectType === "status_party" ||
      mechanic.effectType === "status_enemy"
    ) {
      next.effectType = mechanic.effectType;
    }
    if (typeof mechanic.power === "number" && Number.isFinite(mechanic.power)) next.power = mechanic.power;
    const element = stringFromUnknown(mechanic.element);
    if (element) next.element = element;
    const status = sanitizeCombatItemEffect({ name, target: "any", type: "status", status: mechanic.status })?.status;
    if (status) next.status = status;
    sanitized.push(next);
  }
  return sanitized.length > 0 ? sanitized : undefined;
}

function sanitizeCombatantForRound(combatant: Combatant): Omit<Combatant, "sprite"> {
  return {
    tactics: combatant.tactics,
    controller: combatant.controller,
    skillCooldowns: combatant.skillCooldowns,
    spellSlots: combatant.spellSlots,
    id: stringFromUnknown(combatant.id) ?? combatant.id,
    name: stringFromUnknown(combatant.name) ?? combatant.name,
    hp: numberFromUnknown(combatant.hp, 0),
    maxHp: Math.max(1, numberFromUnknown(combatant.maxHp, 1)),
    mp: combatant.mp == null ? undefined : numberFromUnknown(combatant.mp, 0),
    maxMp: combatant.maxMp == null ? undefined : Math.max(0, numberFromUnknown(combatant.maxMp, 0)),
    attack: Math.max(1, numberFromUnknown(combatant.attack, 1)),
    defense: Math.max(0, numberFromUnknown(combatant.defense, 0)),
    speed: Math.max(0, numberFromUnknown(combatant.speed, 0)),
    level: Math.max(1, numberFromUnknown(combatant.level, 1)),
    side: combatant.side,
    skills: sanitizeCombatSkills(combatant.skills),
    statusEffects: sanitizeCombatStatusEffects(combatant.statusEffects),
    element: stringFromUnknown(combatant.element),
    elementAura: sanitizeElementAura(combatant.elementAura),
  };
}

type CombatPhase =
  | "intro"
  | "player-turn"
  | "skill-select"
  | "item-select"
  | "custom-action"
  | "target-select"
  | "resolving"
  | "animating"
  | "round-end"
  | "victory"
  | "defeat";

interface DamagePopup {
  id: string;
  targetId: string;
  amount: number;
  isCritical: boolean;
  isMiss: boolean;
  isHeal?: boolean;
  /** Elemental reaction label shown above the damage number */
  reactionLabel?: string;
}

interface CombatLogEntry {
  id: string;
  text: string;
  tone?: "system" | "action" | "status";
  /** The blow this line tells, for battle narration: its prose replaces `text` once it arrives. */
  beat?: string;
  /** The blow's numbers, shown after its prose ("24 damage!"). */
  tail?: string;
}

type CombatVoiceEntry =
  { status: "loading"; urls?: undefined } | { status: "ready"; urls: string[] } | { status: "error"; urls?: undefined };

type CombatVoiceLine = PartyDialogueLine & {
  chunks: string[];
  voice?: string;
  voiceKey: string;
};

function CombatantSpriteVisual({
  combatant,
  imageClassName,
  textClassName,
  emojiClassName,
}: {
  combatant: Combatant;
  imageClassName: string;
  textClassName: string;
  emojiClassName?: string;
}) {
  const spriteKind = resolveSpriteKind(combatant.sprite);
  const packs = useCreaturePacks();
  const kit = usePartySpriteKit();
  // A foe with no 3D body and no picture of its own: its creature's drawn image, facing the party.
  const drawn =
    combatant.side === "enemy" && spriteKind.kind !== "url"
      ? foeFigure(
          packs,
          kit,
          { name: combatant.name, emoji: combatant.sprite, kind: combatant.foeKind },
          "",
          combatant.id,
        )
      : null;
  if (drawn) return <CreatureArtPicture pack={drawn.pack} creature={drawn.creature} facing="right" />;
  // No picture of their own: their pixel bust from the portraits pack (1.338), else their initial.
  const portrait = (
    <ArtIcon
      kind="portraits"
      ids={[artPortraitFor(combatant.name)]}
      label={combatant.name}
      className={imageClassName}
      fallback={<span className={textClassName}>{combatant.name.charAt(0).toUpperCase()}</span>}
    />
  );
  if (spriteKind.kind === "url") {
    return <TokenPicture src={spriteKind.value} alt={combatant.name} className={imageClassName} fallback={portrait} />;
  }

  if (spriteKind.kind === "emoji") {
    return (
      <span className={emojiClassName ?? textClassName} aria-hidden="true">
        {spriteKind.value}
      </span>
    );
  }

  return portrait;
}

interface GameCombatUIProps {
  /** The game's elements, whose own colours mark an aura. */
  elements?: WorldElementSet;
  /** The kind of place the fight is in (forest, castle, ...) and its weather, for the scenery behind it. */
  environment?: string;
  weather?: SceneryOptions["weather"];
  /** false: the scene's own picture stays behind the fight. */
  scenery?: boolean;
  directed?: {
    /** The fight's own identity: a restored or branched fight under the same screen is told afresh. */
    instanceId?: string;
    actorId?: string;
    canAct: boolean;
    /** The fight waits on a choice shown beside it (sparing yielded foes): no "resolving" spinner. */
    paused?: boolean;
    round: number;
    outcome?: "victory" | "defeat" | "flee";
    /** What the won fight gave, once it is over. */
    spoils?: import("@marinara-engine/shared").DirectedCombatView["spoils"];
    /** What the acting fighter has loaded or channels, with its choices, for the command window. */
    loads?: (actor: Combatant) => ReactNode;
    /** What else is worth knowing of the fighters (a boss's points, reactions left). */
    notes?: string[];
    /** The battle's weather, with what it does to it. */
    weather?: CombatWeather;
    onAction: (action: CombatPlayerAction) => void;
    onControl: (id: string, controller: "manual" | "ai") => void;
    /** The director's log, its lines already in the player's language: what the combat log shows. */
    log?: Array<{
      id: number;
      kind: string;
      actorId?: string;
      text: string;
      params?: Record<string, string | number>;
    }>;
    /** A companion's standing orders, or null to go back to its default. */
    onOrders?: (id: string, orders: CombatOrders | null) => void;
    /** Present only for a fight the game's own ruleset resolves. The stage above is unchanged (the
     *  server keeps `party` and `enemies` in step with the fight), and this replaces the hardcoded
     *  attack/skill/defend menu with the ruleset's own legal menu. Absent, every path below is the
     *  Classic one. */
    ruleset?: {
      definition: RulesetDefinition;
      view: DirectedRulesetView;
      /** How it ended, once it has. */
      end?: ReactNode;
      /** The ruleset's own name for a budget id. */
      budgetLabel: (id: string) => string;
      /** What the ruleset calls its defense. */
      defenseLabel?: string;
      busy: boolean;
      onChoose: (optionId: string, targetIds: string[], payWith?: string) => void;
      onFlee: () => void;
      onYield?: () => void;
      /** Whether the player picks their own symbol spends (1.382). */
      onSpends?: (choose: boolean) => void;
      /** A carried item taken in hand, and the stack a weapon shoots first. */
      onDraw?: (unitId: string, item: number) => void;
      onAmmo?: (unitId: string, weapon: number, stack: number) => void;
      onIdea?: (unitId: string, words: string) => void;
    };
  };
  chatId: string;
  /** Player party combatants. */
  party: Combatant[];
  /** Enemy combatants. */
  enemies: Combatant[];
  /** Player inventory items available during combat. */
  inventoryItems?: Array<{ name: string; quantity: number }>;
  /** Called when combat ends (victory, defeat, or flee). Receives a summary for GM narration. */
  onCombatEnd: (outcome: "victory" | "defeat" | "flee", summary: CombatSummary) => void;
  /** Called after a combat item successfully resolves so the used item can be consumed. */
  onInventoryItemUsed?: (itemName: string) => void | Promise<void>;
  /** Mirrors internal combatant HP/status changes back to the game surface. */
  onCombatantsChange?: (party: Combatant[], enemies: Combatant[]) => void;
  /** Lets the GM adjudicate a freeform combat maneuver. */
  onCustomInstruction?: (instruction: string) => void;
  /** GM narration to display alongside combat. */
  narration?: string;
  /** GM-produced battle dialogue lines shown in the combat UI. */
  combatDialogue?: PartyDialogueLine[];
  /** GM-produced battle dialogue cues from the encounter blueprint. */
  combatDialogueCues?: CombatDialogueCue[];
  /** GM interpretation of the player's inventory for this encounter. */
  combatItemEffects?: CombatItemEffect[];
  /** GM-authored special encounter rules, usually for bosses. */
  combatMechanics?: CombatMechanic[];
  /** Speaker names eligible for combat voice-over. Unnamed enemies are intentionally omitted by the caller. */
  voicedCombatSpeakerNames?: string[];
  /** Effective game-mode TTS playback volume, 0–1. */
  gameVoiceVolume?: number;
  /** Optional controls rendered immediately above the bottom combat panel. */
  combatControlsSlot?: ReactNode;
  /** Suggested sprite focus for the full-body overlay. */
  onSpriteSuggestionChange?: (suggestion: { name: string; pose: string } | null) => void;
  /** Whether we're waiting for a GM response. */
  isStreaming?: boolean;
}

// Constants

const ACTION_MENU = [
  { id: "attack", icon: Sword },
  { id: "skill", icon: Sparkles },
  { id: "custom", icon: Zap },
  { id: "defend", icon: Shield },
  { id: "item", icon: Backpack },
  { id: "flee", icon: Wind },
] as const;

const COMBAT_SFX = {
  start: "sfx:combat:sword-unsheathe",
  attack: "sfx:combat:sword-swing",
  criticalHit: "sfx:combat:sword-swing-2",
  miss: "sfx:combat:sword-swing-3",
  defend: "sfx:combat:chainmail",
  magic: "sfx:combat:magic-cast",
  hit: "sfx:combat:spell-hit",
  item: "sfx:ui:potion",
  menuSelect: "sfx:ui:menu-confirm",
  menuHover: "sfx:ui:menu-hover",
  victory: "sfx:ui:coin-pickup",
  defeat: "sfx:ui:menu-cancel",
} as const;

const DAMAGE_DISPLAY_MS = 1200;
const INTRO_DURATION_MS = 1500;
const COMBAT_ACTION_DELAY_MS = 1800;
const COMBAT_REACTION_DELAY_MS = 2200;
const COMBAT_ACTION_START_DELAY_MS = 400;

/** Element‐to‐color mapping for aura badges. */
const ELEMENT_AURA_COLORS: Record<string, string> = {
  fire: "#ff4500",
  pyro: "#ff4500",
  ice: "#00bfff",
  cryo: "#00bfff",
  lightning: "#8b5cf6",
  electro: "#9b59b6",
  hydro: "#4169e1",
  anemo: "#77dd77",
  wind: "#77dd77",
  geo: "#daa520",
  dendro: "#228b22",
  poison: "#9400d3",
  holy: "#fffacd",
  shadow: "#4a0080",
  physical: "#c0c0c0",
  quantum: "#6a0dad",
  imaginary: "#ffd700",
};

const STATUS_EFFECT_EMOJI_RULES: Array<{ pattern: RegExp; emoji: string }> = [
  { pattern: /bleed|hemorrhage/i, emoji: "🩸" },
  { pattern: /poison|venom|toxin/i, emoji: "☠️" },
  { pattern: /burn|ignite|scorch/i, emoji: "🔥" },
  { pattern: /bless|holy|radiant/i, emoji: "✨" },
  { pattern: /regen|recover|mend|heal/i, emoji: "💚" },
  { pattern: /shield|barrier|ward|guard|fortify/i, emoji: "🛡️" },
  { pattern: /haste|swift|quick|faster/i, emoji: "💨" },
  { pattern: /slow|chill|freeze/i, emoji: "🧊" },
  { pattern: /stun|shock|paraly/i, emoji: "⚡" },
  { pattern: /curse|weaken|blind|fear/i, emoji: "💀" },
];

/** An effect no picture stands for goes by its name: "💥99" told nobody of a war form, nor "💨19" of fed blood (Sonnet Werewolf playtest,
 *  2026-12-27). */
const statusEffectNamed = (effect: NonNullable<Combatant["statusEffects"]>[number]) =>
  !STATUS_EFFECT_EMOJI_RULES.some((rule) => rule.pattern.test(effect.name));

/** Whether the turns left are worth a number: not for what lasts the whole fight, or until something ends it. */
const turnsCounted = (effect: NonNullable<Combatant["statusEffects"]>[number]) =>
  effect.turnsLeft > 0 && effect.turnsLeft <= 10;

function getStatusEffectEmoji(effect: NonNullable<Combatant["statusEffects"]>[number]): string {
  for (const rule of STATUS_EFFECT_EMOJI_RULES) {
    if (rule.pattern.test(effect.name)) return rule.emoji;
  }

  if (effect.modifier > 0) {
    if (effect.stat === "attack") return "⚔️";
    if (effect.stat === "defense") return "🛡️";
    if (effect.stat === "speed") return "💨";
    return "💚";
  }

  if (effect.stat === "attack") return "⚔️";
  if (effect.stat === "defense") return "🪨";
  if (effect.stat === "speed") return "⚡";
  return "💥";
}

function hashCombatVoiceKey(value: string): string {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

function buildCombatVoiceConfigSignature(config?: TTSConfig | null): string {
  if (!config) return "combat-tts:none";
  return [
    config.connectionId,
    config.source,
    config.baseUrl,
    config.model,
    config.voice,
    config.skipTagContent ? "skip-tags" : "read-tags",
    config.skipCodeBlocks !== false ? "skip-code" : "read-code",
    config.skipBracketedText ? "skip-brackets" : "read-brackets",
    config.roleplaySpeakerExtractorEmotionsEnabled ? "emotions" : "no-emotions",
    config.narratorVoiceEnabled ? "narrator-voice" : "narrator-global",
    config.narratorVoice,
    config.voiceMode,
    JSON.stringify(config.voiceAssignments ?? []),
    config.npcDefaultVoicesEnabled ? "npc-defaults" : "npc-global",
    JSON.stringify(config.npcDefaultMaleVoices ?? []),
    JSON.stringify(config.npcDefaultFemaleVoices ?? []),
    config.speed,
    config.elevenLabsStability,
    config.elevenLabsLanguageCode,
  ].join("|");
}

function buildCombatVoiceLineKey(
  configSignature: string,
  line: PartyDialogueLine,
  chunks: string[],
  voice?: string,
): string {
  return `combat-voice-v1:${hashCombatVoiceKey(
    [configSignature, line.character, line.type, line.expression ?? "", voice ?? "", JSON.stringify(chunks)].join("\n"),
  )}`;
}

function isSpokenCombatDialogue(line: PartyDialogueLine): boolean {
  return line.type === "main" || line.type === "side" || line.type === "extra" || line.type === "whisper";
}

function isShoutedCombatDialogue(line: PartyDialogueLine): boolean {
  return /angry|furious|shout|roar|rage|battle|determined|panic|scared/i.test(line.expression ?? "");
}

function normalizeCombatCueName(value?: string): string {
  return (value ?? "").trim().toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ");
}

function buildCombatDialogueLineKey(line: PartyDialogueLine): string {
  return [
    normalizeCombatCueName(line.character),
    line.type,
    normalizeCombatCueName(line.target),
    line.expression ?? "",
    line.content.trim(),
  ].join("\u0001");
}

function findDialogueCombatant(
  line: PartyDialogueLine,
  party: Combatant[],
  enemies: Combatant[],
): { combatant: Combatant; side: "player" | "enemy" } | null {
  const speakerKey = normalizeCombatCueName(line.character);
  if (!speakerKey) return null;

  const partyMatch = party.find(
    (combatant) =>
      normalizeCombatCueName(combatant.name) === speakerKey || normalizeCombatCueName(combatant.id) === speakerKey,
  );
  if (partyMatch) return { combatant: partyMatch, side: "player" };

  const enemyMatch = enemies.find(
    (combatant) =>
      normalizeCombatCueName(combatant.name) === speakerKey || normalizeCombatCueName(combatant.id) === speakerKey,
  );
  if (enemyMatch) return { combatant: enemyMatch, side: "enemy" };

  return null;
}

function combatCueToPartyLine(cue: CombatDialogueCue): PartyDialogueLine {
  return {
    character: cue.speaker,
    type: cue.type === "extra" ? "side" : cue.type,
    content: cue.content,
    expression: cue.expression,
    target: cue.target,
  };
}

function getCombatItemEffect(itemName: string, effects: CombatItemEffect[]): CombatItemEffect | undefined {
  const normalizedName = normalizeCombatCueName(itemName.replace(/\s+x\d+$/i, ""));
  return effects.find((effect) => normalizeCombatCueName(effect.name.replace(/\s+x\d+$/i, "")) === normalizedName);
}

function combatItemTargetsAllies(effect?: CombatItemEffect): boolean {
  return !effect || effect.target === "self" || effect.target === "ally" || effect.target === "any";
}

function combatItemTargetsEnemies(effect?: CombatItemEffect): boolean {
  return effect?.target === "enemy" || effect?.target === "any";
}

// Component

export function GameCombatUI({
  elements,
  environment,
  weather,
  scenery = true,
  directed,
  chatId,
  party: initialParty,
  enemies: initialEnemies,
  inventoryItems = [],
  onCombatEnd,
  onInventoryItemUsed,
  onCombatantsChange,
  onCustomInstruction,
  narration,
  combatDialogue = [],
  combatDialogueCues = [],
  combatItemEffects = [],
  combatMechanics = [],
  voicedCombatSpeakerNames = [],
  gameVoiceVolume = 1,
  combatControlsSlot,
  onSpriteSuggestionChange,
  isStreaming,
}: GameCombatUIProps) {
  const { t: localizeUi } = useUiTranslation();
  useRenderTimer("game-combat"); // [#3104 diagnostic]
  // Combat state
  const [phase, setPhase] = useState<CombatPhase>(() =>
    !initialEnemies.some((c) => c.hp > 0) ? "victory" : !initialParty.some((c) => c.hp > 0) ? "defeat" : "intro",
  );
  const [round, setRound] = useState(Math.max(1, ...initialParty.map((c) => c.combatRound ?? 1)));
  const [queuedOrders, setQueuedOrders] = useState<Record<string, CombatPlayerAction>>({});
  const [party, setParty] = useState<Combatant[]>(initialParty);
  const [enemies, setEnemies] = useState<Combatant[]>(initialEnemies);
  const lastPartyProp = useRef(initialParty);
  const lastEnemiesProp = useRef(initialEnemies);
  const [activePlayerIndex, setActivePlayerIndex] = useState(
    Math.max(
      0,
      initialParty.findIndex((c) => c.hp > 0),
    ),
  );
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [selectedItemName, setSelectedItemName] = useState<string | null>(null);
  const [turnOrder, setTurnOrder] = useState<Array<{ id: string; name: string }>>([]);
  const [damagePopups, setDamagePopups] = useState<DamagePopup[]>([]);
  const [roundResult, setRoundResult] = useState<CombatRoundResult | null>(null);
  const [animatingActionIndex, setAnimatingActionIndex] = useState(-1);
  const [customInstruction, setCustomInstruction] = useState("");
  const [customInstructionPending, setCustomInstructionPending] = useState(false);
  const [customInstructionSawStreaming, setCustomInstructionSawStreaming] = useState(false);
  const [combatLogEntries, setCombatLogEntries] = useState<CombatLogEntry[]>(() =>
    narration ? [{ id: "combat-start", text: narration, tone: "system" }] : [],
  );
  const [combatVoiceVersion, setCombatVoiceVersion] = useState(0);
  const [combatVoicePlaying, setCombatVoicePlaying] = useState(false);
  const [combatVoicePaused, setCombatVoicePaused] = useState(false);
  const [lastCombatVoiceKeys, setLastCombatVoiceKeys] = useState<string[]>([]);
  const [dismissedCombatDialogueKeys, setDismissedCombatDialogueKeys] = useState<Set<string>>(() => new Set());
  const [mobileCombatDialogueKey, setMobileCombatDialogueKey] = useState<string | null>(null);

  const combatRound = useCombatRound();
  const { data: ttsConfig } = useTTSConfig();
  const gameNpcs = useGameModeStore((s) => s.npcs);
  const { data: manifest } = useGameAssetManifest();
  const assets = manifest?.assets ?? null;

  const popupCounter = useRef(0);
  const combatLogCounter = useRef(0);
  const introTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const combatVoiceAudioRef = useRef<HTMLAudioElement | null>(null);
  const combatVoiceCacheRef = useRef<Map<string, CombatVoiceEntry>>(new Map());
  const combatVoicePendingRef = useRef<Map<string, AbortController>>(new Map());
  const combatVoiceSequenceRef = useRef(0);
  const lastAutoPlayedCombatVoiceGroupRef = useRef<string | null>(null);
  // A phone shows one line of battle dialogue at a time, over the party.
  const isMobile = useMatchMedia(NARROW_PHONE_QUERY);
  // The fighters as 3D figures on their cards' spots, where the browser can draw them.
  const [failed3d, setFailed3d] = useState(false);
  const stage3d = useRef<Stage3dApi | null>(null);
  const [figures, setFigures] = useState<ReadonlySet<string>>(() => new Set());
  /** Somebody stands there as a figure: the cards make room for them. */
  const stands = figures.size > 0;
  const showFigures = useCallback(
    (ids: ReadonlySet<string>) =>
      setFigures((prev) => (prev.size === ids.size && [...ids].every((id) => prev.has(id)) ? prev : ids)),
    [],
  );
  /** Where the fighters furthest back stand: the ground behind the fight reaches past them. */
  const [backFeet, setBackFeet] = useState<number | null>(null);
  /** The ground the fighters stand on, as large as the windows leave it. */
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const [stageBox, setStageBox] = useState<{ width: number; height: number } | null>(null);
  useEffect(() => {
    const stage = stageBoxRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setStageBox({ width: Math.round(entry.contentRect.width), height: Math.round(entry.contentRect.height) });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const appendCombatLog = useCallback(
    (text: string, tone: CombatLogEntry["tone"] = "action", told?: { beat: string; tail: string }) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setCombatLogEntries((prev) =>
        [...prev, { id: `combat-log-${++combatLogCounter.current}`, text: trimmed, tone, ...told }].slice(-80),
      );
    },
    [],
  );
  const { prose: narrated, narrate, reset: resetNarration } = useCombatNarration();

  // A directed fight's own log, new lines only, each blow told as prose. What was on the log when the
  // fight opened (a fight read back) is shown as it was, never sent for narration again.
  const directedLog = directed?.log;
  const directedLogSeen = useRef<number | null>(null);
  // Blows wait here until the player's next choice, the round's end or the fight's end, so one request
  // tells them all even when the director stops between them (a GM decision, a reaction).
  const directedPending = useRef<{ round: number; beats: CombatNarrationBeat[] }>({ round: 0, beats: [] });
  const flushDirected = useCallback(() => {
    const { beats } = directedPending.current;
    if (beats.length === 0) return;
    directedPending.current = { round: directedPending.current.round, beats: [] };
    narrate(beats);
  }, [narrate]);
  const [directedBlow, setDirectedBlow] = useState<CombatLogEntry | null>(null);
  // A log line names its fighters; the figures go by id. (A ref: a wound does not make the log new.)
  const fightersNow = useRef<Combatant[]>([]);
  fightersNow.current = [...party, ...enemies];
  const fighterNamed = useCallback((name: string) => fightersNow.current.find((one) => one.name === name)?.id, []);
  // A ruleset fight's figures act out what each new view adds to its events.
  const rulesetEvents = directed?.ruleset?.view.events;
  const rulesetEventSeen = useRef<number | null>(null);
  useEffect(() => {
    if (!rulesetEvents) return;
    const seen = rulesetEventSeen.current;
    rulesetEventSeen.current = rulesetEvents.at(-1)?.seq ?? seen ?? 0;
    if (seen === null) return;
    const beats = rulesetBeats(rulesetEvents.filter((one) => one.seq > seen).map((one) => one.event));
    if (beats.length) stage3d.current?.perform(beats);
  }, [rulesetEvents]);
  const directedInstance = useRef(directed?.instanceId);
  useEffect(() => {
    if (directedInstance.current !== directed?.instanceId) {
      // Another fight took this screen: its log starts over, and nothing of the last one is told.
      directedInstance.current = directed?.instanceId;
      directedLogSeen.current = null;
      directedPending.current = { round: 0, beats: [] };
      resetNarration();
      setCombatLogEntries([]);
    }
    if (!directedLog) return;
    const first = directedLogSeen.current === null;
    const fresh = directedLog.filter((entry) => entry.id > (directedLogSeen.current ?? -1));
    if (fresh.length === 0) {
      directedLogSeen.current ??= -1;
      return;
    }
    directedLogSeen.current = fresh.at(-1)!.id;
    if (!first) {
      const acted = fresh.flatMap((line) => namedBeat(line, fighterNamed) ?? []);
      if (acted.length) stage3d.current?.perform(acted);
    }
    const beats: CombatNarrationBeat[] = [];
    let blow: CombatLogEntry | null = null;
    for (const entry of first ? fresh.slice(-12) : fresh) {
      const beat = entry.kind === "action" ? directedLogBeat(entry) : null;
      if (beat && !first) {
        beats.push(beat);
        blow = { id: beat.id, text: entry.text, beat: beat.id, tail: directedLogTail(entry.params!, beat, localizeUi) };
      }
      appendCombatLog(
        entry.text,
        entry.kind === "action" ? "action" : entry.kind === "status" ? "status" : "system",
        beat ? { beat: beat.id, tail: directedLogTail(entry.params!, beat, localizeUi) } : undefined,
      );
    }
    if (beats.length) {
      const round = directed?.round ?? 0;
      if (round !== directedPending.current.round) flushDirected();
      directedPending.current = { round, beats: [...directedPending.current.beats, ...beats] };
      if (directedPending.current.beats.length >= COMBAT_NARRATION_MAX_BEATS) flushDirected();
    }
    if (blow) setDirectedBlow(blow);
  }, [
    directedLog,
    directed?.round,
    directed?.instanceId,
    appendCombatLog,
    flushDirected,
    resetNarration,
    localizeUi,
    fighterNamed,
  ]);
  const directedWaits = !!(directed?.canAct || directed?.outcome || directed?.paused);
  useEffect(() => {
    if (directedWaits) {
      flushDirected();
      return;
    }
    // A fight the player never steps into (every fighter on AI) still gets told, a little later.
    if (directedPending.current.beats.length === 0) return;
    const timer = setTimeout(flushDirected, 15_000);
    return () => clearTimeout(timer);
  }, [directedWaits, directedLog, flushDirected]);
  // The newest blow stays up a while, longer once its prose is in, then makes way for the stage.
  const directedBlowTold = directedBlow?.beat ? narrated.has(directedBlow.beat) : false;
  useEffect(() => {
    if (!directedBlow) return;
    const timer = setTimeout(() => setDirectedBlow(null), directedBlowTold ? 7000 : 12000);
    return () => clearTimeout(timer);
  }, [directedBlow, directedBlowTold]);

  useEffect(() => {
    if (combatLogEntries.length === 0 && narration) {
      setCombatLogEntries([{ id: "combat-start", text: narration, tone: "system" }]);
    }
  }, [combatLogEntries.length, narration]);

  const visibleCombatDialogue = useMemo(() => {
    const combatants = [...party, ...enemies];
    const activeAction =
      phase === "animating" && roundResult && animatingActionIndex >= 0
        ? (roundResult.actions[animatingActionIndex] ?? null)
        : null;
    const attacker = activeAction ? combatants.find((combatant) => combatant.id === activeAction.attackerId) : null;
    const defender = activeAction ? combatants.find((combatant) => combatant.id === activeAction.defenderId) : null;

    const cueLines = combatDialogueCues
      .filter((cue) => {
        if (!cue.speaker?.trim() || !cue.content?.trim()) return false;
        const speakerKey = normalizeCombatCueName(cue.speaker);
        const speaker = combatants.find((combatant) => normalizeCombatCueName(combatant.name) === speakerKey);
        const hpPercent = speaker && speaker.maxHp > 0 ? (speaker.hp / speaker.maxHp) * 100 : 100;

        if (cue.trigger === "intro") return round === 1 && phase !== "intro";
        if (cue.trigger === "round") return (cue.round ?? round) === round && phase !== "intro";
        if (cue.trigger === "charge") {
          const every = Math.max(1, Math.floor(Number(cue.everyNRounds) || Number(cue.round) || 0));
          return phase !== "intro" && !!every && round % every === 0;
        }
        if (cue.trigger === "phase_75") return phase !== "intro" && hpPercent <= 75;
        if (cue.trigger === "phase_50") return phase !== "intro" && hpPercent <= 50;
        if (cue.trigger === "phase_25" || cue.trigger === "low_hp") return phase !== "intro" && hpPercent <= 25;
        if (cue.trigger === "attack")
          return phase === "animating" && normalizeCombatCueName(attacker?.name) === speakerKey;
        if (cue.trigger === "hit")
          return phase === "animating" && normalizeCombatCueName(defender?.name) === speakerKey;
        if (cue.trigger === "victory") return phase === "victory";
        if (cue.trigger === "defeat") return phase === "defeat";
        return false;
      })
      .map(combatCueToPartyLine);

    return [...combatDialogue, ...cueLines].filter((line) => line.content.trim() && line.type !== "action");
  }, [animatingActionIndex, combatDialogue, combatDialogueCues, enemies, party, phase, round, roundResult]);

  useEffect(() => {
    const visibleKeys = new Set(visibleCombatDialogue.map(buildCombatDialogueLineKey));
    setDismissedCombatDialogueKeys((previous) => {
      if (previous.size === 0) return previous;

      let changed = false;
      const next = new Set<string>();
      for (const key of previous) {
        if (visibleKeys.has(key)) {
          next.add(key);
        } else {
          changed = true;
        }
      }

      return changed ? next : previous;
    });
  }, [visibleCombatDialogue]);

  const dismissCombatDialogueLine = useCallback((line: PartyDialogueLine) => {
    const key = buildCombatDialogueLineKey(line);
    setDismissedCombatDialogueKeys((previous) => {
      if (previous.has(key)) return previous;
      const next = new Set(previous);
      next.add(key);
      return next;
    });
  }, []);

  const displayableCombatDialogue = useMemo(
    () => visibleCombatDialogue.filter((line) => !dismissedCombatDialogueKeys.has(buildCombatDialogueLineKey(line))),
    [dismissedCombatDialogueKeys, visibleCombatDialogue],
  );

  useEffect(() => {
    if (!isMobile || displayableCombatDialogue.length === 0) {
      setMobileCombatDialogueKey(null);
      return;
    }

    setMobileCombatDialogueKey((current) => {
      if (current && displayableCombatDialogue.some((line) => buildCombatDialogueLineKey(line) === current)) {
        return current;
      }
      return buildCombatDialogueLineKey(displayableCombatDialogue[0]!);
    });
  }, [displayableCombatDialogue, isMobile]);

  const renderedCombatDialogue = useMemo(() => {
    if (!isMobile) return displayableCombatDialogue;
    if (displayableCombatDialogue.length === 0) return [];
    const selected =
      displayableCombatDialogue.find((line) => buildCombatDialogueLineKey(line) === mobileCombatDialogueKey) ??
      displayableCombatDialogue[0]!;
    return [selected];
  }, [displayableCombatDialogue, isMobile, mobileCombatDialogueKey]);

  const combatDialogueLayout = useMemo(() => {
    const byCombatantId = new Map<string, PartyDialogueLine[]>();
    const unanchored: PartyDialogueLine[] = [];

    for (const line of renderedCombatDialogue) {
      const match = findDialogueCombatant(line, party, enemies);
      if (!match) {
        unanchored.push(line);
        continue;
      }

      const existing = byCombatantId.get(match.combatant.id) ?? [];
      byCombatantId.set(match.combatant.id, [...existing, line].slice(-2));
    }

    return { byCombatantId, unanchored: unanchored.slice(-3) };
  }, [enemies, party, renderedCombatDialogue]);

  const voicedCombatSpeakerSet = useMemo(
    () => new Set(voicedCombatSpeakerNames.map(normalizeTTSCharacterName).filter(Boolean)),
    [voicedCombatSpeakerNames],
  );

  const combatVoiceConfigSignature = useMemo(() => buildCombatVoiceConfigSignature(ttsConfig), [ttsConfig]);
  const normalizedGameVoiceVolume = Math.max(0, Math.min(1, gameVoiceVolume));

  const combatVoiceLines = useMemo<CombatVoiceLine[]>(() => {
    if (!ttsConfig?.enabled || !ttsConfig.autoplayGame) return [];

    const lines: CombatVoiceLine[] = [];
    for (const line of renderedCombatDialogue) {
      if (!isSpokenCombatDialogue(line)) continue;
      const speaker = normalizeTTSCharacterName(line.character);
      if (!voicedCombatSpeakerSet.has(speaker)) continue;

      // An NPC's own voice from the Adventure Journal, as in Game narration.
      const npc = gameNpcs.find((candidate) => normalizeTTSCharacterName(candidate.name) === speaker);
      const voice =
        getTTSNpcChosenVoice(ttsConfig, npc?.ttsVoice) || resolveTTSVoiceForSpeaker(ttsConfig, line.character);
      if (ttsConfig.source === "elevenlabs" && !voice) continue;

      const chunks = splitTTSChunks(line.content, ttsConfig);
      if (chunks.length === 0) continue;

      lines.push({
        ...line,
        chunks,
        voice: voice || undefined,
        voiceKey: buildCombatVoiceLineKey(combatVoiceConfigSignature, line, chunks, voice),
      });
    }

    return lines;
  }, [combatVoiceConfigSignature, gameNpcs, renderedCombatDialogue, ttsConfig, voicedCombatSpeakerSet]);

  const stopCombatVoicePlayback = useCallback(() => {
    combatVoiceSequenceRef.current += 1;
    if (combatVoiceAudioRef.current) {
      combatVoiceAudioRef.current.pause();
      combatVoiceAudioRef.current.onended = null;
      combatVoiceAudioRef.current.onerror = null;
      combatVoiceAudioRef.current = null;
    }
    setCombatVoicePlaying(false);
    setCombatVoicePaused(false);
  }, []);

  const playCombatVoiceKeys = useCallback(
    (keys: string[]) => {
      const playableKeys = keys.filter((key) => {
        const entry = combatVoiceCacheRef.current.get(key);
        return entry?.status === "ready" && entry.urls.length > 0;
      });
      if (playableKeys.length === 0) return;

      audioManager.unlock();
      stopCombatVoicePlayback();
      const sequence = ++combatVoiceSequenceRef.current;
      setLastCombatVoiceKeys(playableKeys);
      setCombatVoicePaused(false);
      let keyIndex = 0;
      let urlIndex = 0;

      const playNext = () => {
        if (combatVoiceSequenceRef.current !== sequence) return;
        const key = playableKeys[keyIndex];
        if (!key) {
          combatVoiceAudioRef.current = null;
          setCombatVoicePlaying(false);
          setCombatVoicePaused(false);
          return;
        }

        const entry = combatVoiceCacheRef.current.get(key);
        if (!entry || entry.status !== "ready" || entry.urls.length === 0) {
          keyIndex += 1;
          urlIndex = 0;
          playNext();
          return;
        }

        const url = entry.urls[urlIndex];
        if (!url) {
          keyIndex += 1;
          urlIndex = 0;
          playNext();
          return;
        }

        const audio = new Audio(url);
        audio.preload = "auto";
        audioManager.setMediaElementVolume(audio, normalizedGameVoiceVolume);
        audio.muted = normalizedGameVoiceVolume <= 0;
        combatVoiceAudioRef.current = audio;
        setCombatVoicePlaying(true);
        setCombatVoicePaused(false);
        audio.onended = () => {
          if (combatVoiceSequenceRef.current !== sequence || combatVoiceAudioRef.current !== audio) return;
          urlIndex += 1;
          playNext();
        };
        audio.onerror = () => {
          if (combatVoiceSequenceRef.current !== sequence || combatVoiceAudioRef.current !== audio) return;
          combatVoiceAudioRef.current = null;
          setCombatVoicePlaying(false);
          setCombatVoicePaused(false);
        };
        audio.play().catch(() => {
          if (combatVoiceSequenceRef.current !== sequence || combatVoiceAudioRef.current !== audio) return;
          combatVoiceAudioRef.current = null;
          setCombatVoicePlaying(false);
          setCombatVoicePaused(false);
        });
      };

      playNext();
    },
    [normalizedGameVoiceVolume, stopCombatVoicePlayback],
  );

  const playableCombatVoiceKeys = combatVoiceLines
    .filter((line) => {
      const entry = combatVoiceCacheRef.current.get(line.voiceKey);
      return entry?.status === "ready" && entry.urls.length > 0;
    })
    .map((line) => line.voiceKey);
  const activeMobileCombatDialogue = isMobile ? (renderedCombatDialogue[0] ?? null) : null;
  const activeMobileCombatDialogueKey = activeMobileCombatDialogue
    ? buildCombatDialogueLineKey(activeMobileCombatDialogue)
    : null;
  const showNextMobileCombatDialogue = useCallback(() => {
    if (!isMobile || !activeMobileCombatDialogue || !activeMobileCombatDialogueKey) return;
    const currentIndex = displayableCombatDialogue.findIndex(
      (line) => buildCombatDialogueLineKey(line) === activeMobileCombatDialogueKey,
    );
    const nextLine = currentIndex >= 0 ? displayableCombatDialogue[currentIndex + 1] : undefined;
    setDismissedCombatDialogueKeys((previous) => {
      if (previous.has(activeMobileCombatDialogueKey)) return previous;
      const next = new Set(previous);
      next.add(activeMobileCombatDialogueKey);
      return next;
    });
    setMobileCombatDialogueKey(nextLine ? buildCombatDialogueLineKey(nextLine) : null);
  }, [activeMobileCombatDialogue, activeMobileCombatDialogueKey, displayableCombatDialogue, isMobile]);

  const pauseCombatVoicePlayback = useCallback(() => {
    if (!combatVoiceAudioRef.current || !combatVoicePlaying || combatVoicePaused) return;
    combatVoiceAudioRef.current.pause();
    setCombatVoicePaused(true);
  }, [combatVoicePaused, combatVoicePlaying]);

  const resumeCombatVoicePlayback = useCallback(() => {
    const audio = combatVoiceAudioRef.current;
    if (!audio || !combatVoicePlaying || !combatVoicePaused) return;
    setCombatVoicePaused(false);
    void audio.play().catch(() => {
      if (combatVoiceAudioRef.current !== audio) return;
      combatVoiceAudioRef.current = null;
      setCombatVoicePlaying(false);
      setCombatVoicePaused(false);
    });
  }, [combatVoicePaused, combatVoicePlaying]);

  const restartCombatVoicePlayback = useCallback(() => {
    const keys = lastCombatVoiceKeys.length > 0 ? lastCombatVoiceKeys : playableCombatVoiceKeys;
    if (keys.length > 0) playCombatVoiceKeys(keys);
  }, [lastCombatVoiceKeys, playableCombatVoiceKeys, playCombatVoiceKeys]);

  useEffect(() => {
    if (!combatVoiceAudioRef.current) return;
    audioManager.setMediaElementVolume(combatVoiceAudioRef.current, normalizedGameVoiceVolume);
    combatVoiceAudioRef.current.muted = normalizedGameVoiceVolume <= 0;
  }, [normalizedGameVoiceVolume]);

  useEffect(() => {
    if (!ttsConfig || combatVoiceLines.length === 0) return;

    for (const line of combatVoiceLines) {
      if (combatVoiceCacheRef.current.has(line.voiceKey) || combatVoicePendingRef.current.has(line.voiceKey)) continue;
      const controller = new AbortController();
      combatVoicePendingRef.current.set(line.voiceKey, controller);
      combatVoiceCacheRef.current.set(line.voiceKey, { status: "loading" });
      setCombatVoiceVersion((version) => version + 1);

      void (async () => {
        const blobs: Blob[] = [];
        let failed = false;
        for (const [chunkIndex, chunk] of line.chunks.entries()) {
          if (controller.signal.aborted) break;
          const chunkKey = `${line.voiceKey}:${chunkIndex}`;
          try {
            const blob = await getOrCreateCachedTTSAudioBlob(chunkKey, () =>
              ttsService.generateAudio(chunk, {
                speaker: line.character,
                tone: normalizeGameTtsEmotion(line.expression) ?? undefined,
                voice: line.voice,
                signal: controller.signal,
              }),
            );
            blobs.push(blob);
          } catch (err) {
            if (controller.signal.aborted || (err instanceof Error && err.name === "AbortError")) break;
            failed = true;
            console.warn(
              `[combat-tts] Failed to generate combat voice line chunk ${chunkIndex + 1}/${line.chunks.length}`,
              err,
            );
            break;
          }
        }

        try {
          if (controller.signal.aborted) return;
          const urls = blobs.map((blob) => URL.createObjectURL(blob));
          if (failed || urls.length !== line.chunks.length) {
            for (const url of urls) URL.revokeObjectURL(url);
          }
          combatVoiceCacheRef.current.set(
            line.voiceKey,
            !failed && urls.length === line.chunks.length ? { status: "ready", urls } : { status: "error" },
          );
        } finally {
          combatVoicePendingRef.current.delete(line.voiceKey);
          if (!controller.signal.aborted) {
            setCombatVoiceVersion((version) => version + 1);
          }
        }
      })();
    }
  }, [combatVoiceLines, ttsConfig]);

  useEffect(() => {
    const groupKey = combatVoiceLines.map((line) => line.voiceKey).join("|");
    if (!groupKey) {
      lastAutoPlayedCombatVoiceGroupRef.current = null;
      stopCombatVoicePlayback();
      return;
    }
    if (lastAutoPlayedCombatVoiceGroupRef.current === groupKey) return;

    const entries = combatVoiceLines.map((line) => combatVoiceCacheRef.current.get(line.voiceKey));
    if (entries.some((entry) => !entry || entry.status === "loading")) return;

    lastAutoPlayedCombatVoiceGroupRef.current = groupKey;
    playCombatVoiceKeys(
      combatVoiceLines.filter((_, index) => entries[index]?.status === "ready").map((line) => line.voiceKey),
    );
  }, [combatVoiceLines, combatVoiceVersion, playCombatVoiceKeys, stopCombatVoicePlayback]);

  useEffect(() => {
    const pending = combatVoicePendingRef.current;
    const cached = combatVoiceCacheRef.current;
    return () => {
      stopCombatVoicePlayback();
      for (const controller of pending.values()) {
        controller.abort();
      }
      pending.clear();
      for (const entry of cached.values()) {
        if (entry.status === "ready") {
          for (const url of entry.urls) URL.revokeObjectURL(url);
        }
      }
      cached.clear();
    };
  }, [stopCombatVoicePlayback]);

  const combatVoiceControls =
    playableCombatVoiceKeys.length > 0 || combatVoicePlaying ? (
      <div className="inline-flex items-center gap-0.5 rounded-full border border-white/10 bg-black/45 p-0.5 shadow-lg backdrop-blur-md">
        {combatVoicePlaying ? (
          <>
            <button
              type="button"
              onClick={combatVoicePaused ? resumeCombatVoicePlayback : pauseCombatVoicePlayback}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-sky-100 transition-colors hover:bg-white/10"
              title={
                combatVoicePaused
                  ? localizeUi("ui.game.gamecombatui.resumeCombatVoiceOver")
                  : localizeUi("ui.game.gamecombatui.pauseCombatVoiceOver")
              }
              aria-label={
                combatVoicePaused
                  ? localizeUi("ui.game.gamecombatui.resumeCombatVoiceOver")
                  : localizeUi("ui.game.gamecombatui.pauseCombatVoiceOver")
              }
            >
              {combatVoicePaused ? <Play size={12} /> : <Pause size={12} />}
            </button>
            <button
              type="button"
              onClick={restartCombatVoicePlayback}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-sky-100 transition-colors hover:bg-white/10"
              title={localizeUi("ui.game.gamecombatui.restartCombatVoiceOver")}
              aria-label={localizeUi("ui.game.gamecombatui.restartCombatVoiceOver")}
            >
              <RotateCcw size={12} />
            </button>
            <button
              type="button"
              onClick={stopCombatVoicePlayback}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-sky-100 transition-colors hover:bg-white/10"
              title={localizeUi("ui.game.gamecombatui.stopCombatVoiceOver")}
              aria-label={localizeUi("ui.game.gamecombatui.stopCombatVoiceOver")}
            >
              <VolumeX size={12} />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => playCombatVoiceKeys(playableCombatVoiceKeys)}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
            title={localizeUi("ui.game.gamecombatui.playCombatVoiceOver")}
            aria-label={localizeUi("ui.game.gamecombatui.playCombatVoiceOver")}
            disabled={playableCombatVoiceKeys.length === 0}
          >
            <Play size={12} />
          </button>
        )}
      </div>
    ) : null;

  useEffect(() => {
    if (phase !== "resolving" && phase !== "animating" && initialParty !== lastPartyProp.current) {
      lastPartyProp.current = initialParty;
      setParty(initialParty);
    }
  }, [initialParty, phase]);

  useEffect(() => {
    if (phase !== "resolving" && phase !== "animating" && initialEnemies !== lastEnemiesProp.current) {
      lastEnemiesProp.current = initialEnemies;
      setEnemies(initialEnemies);
    }
  }, [initialEnemies, phase]);

  const directedRound = directed?.round,
    directedActorId = directed?.actorId,
    // The last blow and the fall are seen before the end of the fight is told.
    directedOutcome = useOutcomeAfterFigures(directed?.outcome, stage3d),
    directedEnds = !!directed?.outcome,
    directedCanAct = directed?.canAct;
  useEffect(() => {
    if (directedRound === undefined) return;
    setParty(initialParty);
    setEnemies(initialEnemies);
    setRound(directedRound);
    const index = initialParty.findIndex((c) => c.id === directedActorId);
    if (index >= 0) setActivePlayerIndex(index);
    if (directedEnds && !directedOutcome) return;
    setPhase(
      directedOutcome === "victory"
        ? "victory"
        : directedOutcome === "defeat"
          ? "defeat"
          : directedCanAct
            ? "player-turn"
            : "resolving",
    );
  }, [directedRound, directedActorId, directedOutcome, directedEnds, directedCanAct, initialParty, initialEnemies]);

  useEffect(() => {
    if (phase !== "intro" || directed) return;
    introTimer.current = setTimeout(() => {
      setPhase("player-turn");
    }, INTRO_DURATION_MS);
    return () => clearTimeout(introTimer.current);
  }, [phase, directed]);

  // All combatants merged for server requests
  const allCombatants = useMemo(
    () => [
      ...party.map((c) => ({ ...c, side: "player" as const })),
      ...enemies.map((c) => ({ ...c, side: "enemy" as const })),
    ],
    [party, enemies],
  );

  const buildSummary = useCallback(
    (outcome: "victory" | "defeat" | "flee"): CombatSummary => {
      return {
        outcome,
        rounds: round,
        party: party.map((c) => ({
          name: c.name,
          hp: c.hp,
          maxHp: c.maxHp,
          ko: c.hp <= 0,
          // Carried like the director's and the tactical summary do: what a battle spent is what a
          // ruleset sheet has to be told about afterwards.
          mp: c.mp,
          maxMp: c.maxMp,
          spellSlots: c.spellSlots,
          statusEffects: (c.statusEffects ?? []).map((e) => e.name),
        })),
        enemies: enemies.map((c) => ({
          name: c.name,
          defeated: c.hp <= 0,
          hp: c.hp,
          maxHp: c.maxHp,
        })),
      };
    },
    [party, enemies, round],
  );

  // A scene fight the party got out of ends at once, as an ordinary Flee does: the battle used to stay on "Resolving
  // actions..." with the only way on a button in the strip under it (playtest, 2026-12-23: ten minutes on the spinner).
  const fledEnded = useRef(false);
  useEffect(() => {
    if (directedOutcome !== "flee" || fledEnded.current) return;
    fledEnded.current = true;
    onCombatEnd("flee", buildSummary("flee"));
  }, [directedOutcome, onCombatEnd, buildSummary]);

  const activePlayer = party[activePlayerIndex] ?? null;
  const selectedSkill = activePlayer?.skills?.find((skill) => skill.id === selectedSkillId) ?? null;
  const selectedItemEffect = selectedItemName ? getCombatItemEffect(selectedItemName, combatItemEffects) : undefined;
  const selectingAllyTarget =
    (selectedAction === "skill" && combatSkillTargetsAllies(selectedSkill?.type)) ||
    (selectedAction === "item" &&
      combatItemTargetsAllies(selectedItemEffect) &&
      !combatItemTargetsEnemies(selectedItemEffect));
  const activeCombatAction =
    phase === "animating" && roundResult && animatingActionIndex >= 0
      ? (roundResult.actions[animatingActionIndex] ?? null)
      : null;

  const combatSpriteSuggestion = useMemo(() => {
    if (phase === "victory") {
      const celebrant = activePlayer ?? party.find((member) => member.hp > 0) ?? party[0] ?? null;
      return celebrant ? { name: celebrant.name, pose: "victory" } : null;
    }

    if (phase === "defeat") {
      const fallenMember = activePlayer ?? party[0] ?? null;
      return fallenMember ? { name: fallenMember.name, pose: "hurt" } : null;
    }

    if (phase === "animating" && roundResult && animatingActionIndex >= 0) {
      if (activeCombatAction) {
        const attacker = allCombatants.find((combatant) => combatant.id === activeCombatAction.attackerId) ?? null;
        const defender = allCombatants.find((combatant) => combatant.id === activeCombatAction.defenderId) ?? null;

        if (attacker?.side === "player") {
          return { name: attacker.name, pose: activeCombatAction.skillName ? "casting" : "attack" };
        }
        if (defender?.side === "player") {
          return { name: defender.name, pose: activeCombatAction.isHeal ? "casting" : "hurt" };
        }
      }
    }

    if (activePlayer) {
      if (phase === "resolving") {
        if (selectedAction === "defend") return { name: activePlayer.name, pose: "defend" };
        if (selectedAction === "item") return { name: activePlayer.name, pose: "casting" };
        if (selectedAction === "skill") return { name: activePlayer.name, pose: "casting" };
        if (selectedAction === "attack") return { name: activePlayer.name, pose: "attack" };
      }

      if (
        phase === "skill-select" ||
        phase === "item-select" ||
        phase === "custom-action" ||
        (phase === "target-select" && selectedAction === "skill")
      ) {
        return { name: activePlayer.name, pose: "casting" };
      }

      return { name: activePlayer.name, pose: "battle_stance" };
    }

    return null;
  }, [
    activeCombatAction,
    activePlayer,
    allCombatants,
    animatingActionIndex,
    party,
    phase,
    roundResult,
    selectedAction,
  ]);

  useEffect(() => {
    onSpriteSuggestionChange?.(combatSpriteSuggestion);
    return () => {
      onSpriteSuggestionChange?.(null);
    };
  }, [combatSpriteSuggestion, onSpriteSuggestionChange]);

  const playSfx = useCallback(
    (tag: string) => {
      audioManager.playSfx(tag, assets);
    },
    [assets],
  );

  useEffect(() => {
    if (phase !== "intro" || directed) return;
    playSfx(COMBAT_SFX.start);
  }, [phase, playSfx, directed]);

  const spawnDamage = useCallback(
    (
      targetId: string,
      amount: number,
      isCritical: boolean,
      isMiss: boolean,
      reactionLabel?: string,
      isHeal = false,
    ) => {
      const id = `dmg-${++popupCounter.current}`;
      const popup: DamagePopup = { id, targetId, amount, isCritical, isMiss, reactionLabel, isHeal };
      setDamagePopups((prev) => [...prev, popup]);
      setTimeout(() => {
        setDamagePopups((prev) => prev.filter((p) => p.id !== id));
      }, DAMAGE_DISPLAY_MS);
    },
    [],
  );

  const updateCombatantHp = useCallback((id: string, newHp: number) => {
    setParty((prev) => prev.map((c) => (c.id === id ? { ...c, hp: Math.max(0, newHp) } : c)));
    setEnemies((prev) => prev.map((c) => (c.id === id ? { ...c, hp: Math.max(0, newHp) } : c)));
  }, []);

  // Apply round end — check victory/defeat
  const applyRoundEnd = useCallback(
    (updatedCombatants: Combatant[]) => {
      const updatedParty = party.map((p) => {
        const u = updatedCombatants.find((c) => c.id === p.id);
        return u
          ? {
              ...p,
              hp: u.hp,
              mp: u.mp ?? p.mp,
              maxMp: u.maxMp ?? p.maxMp,
              spellSlots: u.spellSlots ?? p.spellSlots,
              statusEffects: u.statusEffects,
              drawnAs: u.drawnAs,
              wields: u.wields,
              elementAura: u.elementAura,
              element: u.element,
              tactics: u.tactics,
              controller: u.controller,
              skillCooldowns: u.skillCooldowns,
              combatRound: u.combatRound,
            }
          : p;
      });
      const updatedEnemies = enemies.map((e) => {
        const u = updatedCombatants.find((c) => c.id === e.id);
        return u
          ? {
              ...e,
              hp: u.hp,
              mp: u.mp ?? e.mp,
              maxMp: u.maxMp ?? e.maxMp,
              spellSlots: u.spellSlots ?? e.spellSlots,
              statusEffects: u.statusEffects,
              drawnAs: u.drawnAs,
              wields: u.wields,
              elementAura: u.elementAura,
              element: u.element,
              tactics: u.tactics,
              controller: u.controller,
              skillCooldowns: u.skillCooldowns,
              combatRound: u.combatRound,
            }
          : e;
      });

      setParty(updatedParty);
      setEnemies(updatedEnemies);
      onCombatantsChange?.(updatedParty, updatedEnemies);
      setAnimatingActionIndex(-1);

      const partyAlive = updatedParty.some((c) => c.hp > 0);
      const enemiesAlive = updatedEnemies.some((c) => c.hp > 0);

      if (!enemiesAlive) {
        playSfx(COMBAT_SFX.victory);
        setPhase("victory");
        return;
      }

      if (!partyAlive) {
        playSfx(COMBAT_SFX.defeat);
        setPhase("defeat");
        return;
      }

      setRound((r) => r + 1);
      setPhase("player-turn");
      setSelectedAction(null);
      setSelectedSkillId(null);
      setSelectedItemName(null);
      setActivePlayerIndex(
        Math.max(
          0,
          updatedParty.findIndex((c) => c.hp > 0),
        ),
      );
      setQueuedOrders({});
    },
    [party, enemies, onCombatantsChange, playSfx],
  );

  const actingId =
    phase === "animating"
      ? roundResult?.actions[animatingActionIndex]?.attackerId
      : phase === "resolving" || phase === "intro"
        ? undefined
        : (directed?.actorId ?? activePlayer?.id);
  const backdrop = scenery && overworld3dOn() && (
    <FightScenery
      environment={environment}
      weather={weather}
      seed={`${chatId}:${directed?.instanceId ?? ""}`}
      feet={backFeet}
    />
  );

  // Animate round results one action at a time
  const animateRoundResults = useCallback(
    (result: CombatRoundResult, updatedCombatants: Combatant[]) => {
      setPhase("animating");
      let actionIdx = 0;
      const combatantsForLog = allCombatants;

      const playNextAction = () => {
        if (actionIdx >= result.actions.length) {
          for (const tick of result.statusTicks) {
            const combatant = combatantsForLog.find((c) => c.id === tick.id);
            appendCombatLog(
              tick.expired
                ? localizeUi("ui.game.gamecombatui.log.effectFades", {
                    effect: tick.effect,
                    name: combatant?.name ?? localizeUi("ui.game.gamecombatui.log.aCombatant"),
                  })
                : localizeUi("ui.game.gamecombatui.log.affectedBy", {
                    name: combatant?.name ?? localizeUi("ui.game.gamecombatui.log.aCombatant"),
                    effect: tick.effect,
                  }),
              "status",
            );
          }
          appendCombatLog(localizeUi("ui.game.gamecombatui.log.roundEnds", { round: result.round }), "system");
          applyRoundEnd(updatedCombatants);
          return;
        }

        const action = result.actions[actionIdx]!;
        setAnimatingActionIndex(actionIdx);
        const beat = classicBeatId(result, actionIdx);
        appendCombatLog(
          formatCombatActionNarration(action, combatantsForLog),
          "action",
          action.note
            ? undefined
            : { beat, tail: classicActionTail(action, combatantsForLog, localizeUi as unknown as TFunction) },
        );

        // A figure's blow lands a moment after it starts: the sound, the number and the wound wait for it.
        const acted = roundBeat(action);
        const { hit = 0, end = 0 } = (acted && stage3d.current?.act(acted)) || {};
        const land = () => {
          if (action.isMiss) playSfx(COMBAT_SFX.miss);
          else if (action.isCritical) playSfx(COMBAT_SFX.criticalHit);
          else playSfx(COMBAT_SFX.hit);

          // Show reaction text if an elemental reaction triggered
          if (action.reaction) {
            spawnDamage(
              action.defenderId,
              action.finalDamage,
              action.isCritical,
              action.isMiss,
              action.reaction.reaction,
              action.isHeal ?? false,
            );
          } else {
            spawnDamage(
              action.defenderId,
              action.finalDamage,
              action.isCritical,
              action.isMiss,
              undefined,
              action.isHeal ?? false,
            );
          }

          if (!action.isMiss) updateCombatantHp(action.defenderId, action.remainingHp);
        };
        if (hit > 0) setTimeout(land, hit * 1000);
        else land();

        actionIdx++;
        const pause = action.reaction ? COMBAT_REACTION_DELAY_MS : COMBAT_ACTION_DELAY_MS;
        setTimeout(playNextAction, Math.max(pause, hit * 1000 + 900, end * 1000 + 150));
      };

      setTimeout(playNextAction, COMBAT_ACTION_START_DELAY_MS);
    },
    [allCombatants, appendCombatLog, playSfx, spawnDamage, applyRoundEnd, updateCombatantHp, localizeUi],
  );

  // Resolve a combat round on the server
  const resolveRound = useCallback(
    (playerAction: CombatPlayerAction) => {
      if (directed) {
        if (directed.canAct) directed.onAction(playerAction);
        return;
      }
      if (!activePlayer) return;
      const orders = { ...queuedOrders, [activePlayer.id]: playerAction };
      const nextManual = party.findIndex(
        (member, index) =>
          member.hp > 0 &&
          !(member.id in orders) &&
          (index === party.findIndex((c) => c.hp > 0) || member.controller === "manual"),
      );
      if (nextManual >= 0) {
        setQueuedOrders(orders);
        setActivePlayerIndex(nextManual);
        setSelectedAction(null);
        setSelectedSkillId(null);
        setSelectedItemName(null);
        setPhase("player-turn");
        return;
      }
      setPhase("resolving");

      combatRound.mutate(
        {
          chatId,
          combatants: allCombatants.filter((c) => c.hp > 0).map((c) => sanitizeCombatantForRound(c)),
          round,
          partyActions: orders,
          controlledId: activePlayer.id,
          playerAction:
            playerAction.type === "item"
              ? { ...playerAction, itemEffect: sanitizeCombatItemEffect(playerAction.itemEffect) }
              : playerAction,
          mechanics: sanitizeCombatMechanics(combatMechanics),
        },
        {
          onSuccess: (data) => {
            const result = data.result as CombatRoundResult;
            const updatedCombatants = (data.combatants as Combatant[]).map((c) => ({
              ...c,
              combatRound: result.round + 1,
            }));
            onCombatantsChange?.(
              party.map((c) => ({ ...c, ...updatedCombatants.find((u) => u.id === c.id) })),
              enemies.map((c) => ({ ...c, ...updatedCombatants.find((u) => u.id === c.id) })),
            );
            // Consume from accepted orders, never a discarded choice from an earlier failed request.
            // Only the leader has an item menu; a KO/skipped turn must not spend the queued item.
            // ponytail: legacy rounds retain separate inventory persistence; migrate them to the
            // director ledger for atomic round/item commits and idempotent persistence retries.
            for (const [actorId, order] of Object.entries(orders)) {
              if (
                order.type === "item" &&
                (order.itemEffect?.consumes !== false || order.itemEffect?.charges) &&
                result.actions.some((action) => action.attackerId === actorId && action.skillName === order.itemId)
              )
                void onInventoryItemUsed?.(order.itemId);
            }
            setRoundResult(result);
            setTurnOrder(result.initiative.map((e) => ({ id: e.id, name: e.name })));
            narrate(
              result.actions.flatMap((action, index) =>
                action.note ? [] : [classicActionBeat(action, allCombatants, classicBeatId(result, index))],
              ),
            );
            animateRoundResults(result, updatedCombatants);
          },
          onError: () => setPhase("player-turn"),
        },
      );
    },
    [
      directed,
      chatId,
      allCombatants,
      round,
      combatRound,
      combatMechanics,
      onInventoryItemUsed,
      animateRoundResults,
      activePlayer,
      queuedOrders,
      party,
      enemies,
      onCombatantsChange,
      narrate,
    ],
  );

  // A fight the game's own ruleset resolves brings its whole menu with it, so none of the Classic
  // menu, its sub-phases or its keyboard handling is reachable while this is set.
  const rulesetFight = directed?.ruleset;
  const byRuleset = !!rulesetFight;
  const text = useRulesetText();
  const rulesetMarks = useMemo(
    () => rulesetBudgetMarks(directed?.ruleset?.definition, text),
    [directed?.ruleset?.definition, text],
  );

  const actionMenu = (
    activePlayerIndex === party.findIndex((c) => c.hp > 0)
      ? ACTION_MENU
      : ACTION_MENU.filter((a) => a.id === "attack" || a.id === "skill" || a.id === "defend")
  ).filter((a) => !directed || a.id !== "custom");

  const handleActionSelect = useCallback(
    (actionId: string) => {
      if (directed && actionId === "custom") return;
      if (directed && actionId === "flee") {
        directed.onAction({ type: "flee" });
        return;
      }
      playSfx(COMBAT_SFX.menuSelect);

      if (actionId === "flee") {
        onCombatEnd("flee", buildSummary("flee"));
        return;
      }
      if (actionId === "defend") {
        setSelectedAction("defend");
        playSfx(COMBAT_SFX.defend);
        appendCombatLog(
          localizeUi("ui.game.gamecombatui.log.defends", {
            name: activePlayer?.name ?? localizeUi("ui.game.gamecombatui.log.theParty"),
          }),
          "system",
        );
        resolveRound({ type: "defend" });
        return;
      }
      if (actionId === "attack") {
        setSelectedAction("attack");
        setSelectedSkillId(null);
        setSelectedItemName(null);
        setPhase("target-select");
        return;
      }
      if (actionId === "skill") {
        setSelectedAction("skill");
        setSelectedSkillId(null);
        setSelectedItemName(null);
        setPhase("skill-select");
        return;
      }
      if (actionId === "item") {
        setSelectedAction("item");
        setSelectedSkillId(null);
        setSelectedItemName(null);
        setPhase("item-select");
        return;
      }
      if (actionId === "custom") {
        setSelectedAction("custom");
        setSelectedSkillId(null);
        setSelectedItemName(null);
        setPhase("custom-action");
        return;
      }
    },
    [directed, activePlayer?.name, appendCombatLog, playSfx, onCombatEnd, resolveRound, buildSummary, localizeUi],
  );

  const submitCustomInstruction = useCallback(() => {
    const instruction = customInstruction.trim();
    if (!instruction || !onCustomInstruction) return;
    playSfx(COMBAT_SFX.menuSelect);
    setSelectedAction("custom");
    setCustomInstruction("");
    setCustomInstructionPending(true);
    setCustomInstructionSawStreaming(false);
    setPhase("resolving");
    onCustomInstruction(instruction);
  }, [customInstruction, onCustomInstruction, playSfx]);

  useEffect(() => {
    if (!customInstructionPending) return;
    if (isStreaming) {
      setCustomInstructionSawStreaming(true);
      return;
    }
    if (!customInstructionSawStreaming) return;
    setCustomInstructionPending(false);
    setCustomInstructionSawStreaming(false);
    setSelectedAction(null);
    setSelectedItemName(null);
    setPhase("player-turn");
  }, [isStreaming, customInstructionPending, customInstructionSawStreaming]);

  const handleItemSelect = useCallback(
    (itemName: string) => {
      const normalizedItemName = itemName.trim();
      if (!activePlayer || !normalizedItemName) return;
      playSfx(COMBAT_SFX.item);
      setSelectedAction("item");
      setSelectedSkillId(null);
      setSelectedItemName(normalizedItemName);
      const itemEffect = getCombatItemEffect(normalizedItemName, combatItemEffects);
      if (combatItemTargetsEnemies(itemEffect) || (itemEffect?.target === "ally" && party.length > 1)) {
        setPhase("target-select");
        return;
      }
      const targetId = itemEffect?.target === "ally" ? party.find((member) => member.hp > 0)?.id : activePlayer.id;
      resolveRound({ type: "item", itemId: normalizedItemName, targetId, itemEffect });
    },
    [activePlayer, combatItemEffects, party, playSfx, resolveRound],
  );

  const handleTargetSelect = useCallback(
    (targetId: string) => {
      playSfx(
        selectedAction === "skill" ? COMBAT_SFX.magic : selectedAction === "item" ? COMBAT_SFX.item : COMBAT_SFX.attack,
      );
      const action: CombatPlayerAction =
        selectedAction === "skill" && selectedSkillId
          ? { type: "skill", skillId: selectedSkillId, targetId }
          : selectedAction === "item" && selectedItemName
            ? {
                type: "item",
                itemId: selectedItemName,
                targetId,
                itemEffect: selectedItemEffect,
              }
            : { type: "attack", targetId };
      resolveRound(action);
    },
    [selectedAction, selectedItemEffect, selectedItemName, selectedSkillId, playSfx, resolveRound],
  );

  const aiControls = (
    <>
      <CombatAiControls
        // In a shared room's ruleset fight only the viewer's own are offered, as on a board.
        party={
          rulesetFight?.view.yours ? party.filter((member) => rulesetFight.view.yours!.includes(member.id)) : party
        }
        defaultController="ai"
        // A ruleset fight has no queued orders and lets anybody be handed over at any point, so the
        // only thing that locks the toggle is a step already on its way to the server.
        bare
        locked={rulesetFight ? rulesetFight.busy : phase !== "player-turn" || Object.keys(queuedOrders).length > 0}
        onChange={(id, controller) => {
          if (directed) {
            directed.onControl(id, controller);
            return;
          }
          const updated = party.map((c) => (c.id === id ? { ...c, controller } : c));
          setParty(updated);
          onCombatantsChange?.(updated, enemies);
        }}
        onOrders={directed?.onOrders}
        usual={rulesetFight?.view.ranges ? "free" : "guard"}
      />
    </>
  );

  // A special rule goes with its owner: one whose owner isn't in this fight says nothing here.
  const fighting = new Set(allCombatants.map((one) => one.name.trim().toLowerCase()));
  const fightMechanics = combatMechanics.filter(
    (mechanic) => !mechanic.ownerName || fighting.has(mechanic.ownerName.trim().toLowerCase()),
  );

  // The windows over the fight, one at a time.
  const [over, setOver] = useState<"tools" | "log" | "fighters" | "orders" | null>(null);
  const tools = [
    { id: "log" as const, key: "L", label: localizeUi("game.fight.log"), icon: ScrollText },
    { id: "fighters" as const, key: "I", label: localizeUi("game.fight.fighters"), icon: Users },
    { id: "orders" as const, key: "O", label: localizeUi("game.fight.orders"), icon: Flag },
  ];
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      // A ruleset fight has windows of its own (RulesetFightWindows).
      if (byRuleset || event.repeat || !fightTakesKey(event)) return;
      const window = { l: "log", i: "fighters", o: "orders" }[event.key.toLowerCase()];
      if (!window) return;
      event.preventDefault();
      setOver(window as "log" | "fighters" | "orders");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [byRuleset]);

  // Who is aimed at: whoever was last, while they stand, else the first in the front line. Nobody who has yielded, unless
  // the player points at them (playtest, 2026-12-25: Enter killed a militiaman who had laid down his arms).
  const [aim, setAim] = useState<string | null>(null);
  const gaveUp = (one: Combatant) => (one.marinara?.yielded ? 1 : 0);
  // whoever yields is no longer aimed at, until they are pointed at again
  const yielded = enemies.flatMap((one) => (gaveUp(one) ? [one.id] : [])).join("|");
  useEffect(() => {
    setAim((at) => (at && yielded.split("|").includes(at) ? null : at));
  }, [yielded]);
  const targets =
    phase === "target-select"
      ? (selectingAllyTarget
          ? party
          : [...enemies].sort((a, b) => gaveUp(a) - gaveUp(b) || rowOf(a) - rowOf(b))
        ).filter((one) => one.hp > 0)
      : [];
  const aimed = targets.find((one) => one.id === aim) ?? targets[0];

  const figureStage = overworld3dOn() && !failed3d && (
    <Stage3dFigures
      party={party}
      enemies={enemies}
      fight={`${chatId}:${directed?.instanceId ?? ""}`}
      indoors={["castle", "mansion", "dungeon", "cave", "spaceship"].includes(environment ?? "")}
      airless={outInSpace(environment, weather)}
      activeId={actingId}
      targetIds={aimed ? [aimed.id] : []}
      outcome={phase === "victory" || phase === "defeat" ? phase : null}
      stage={stage3d}
      onFigures={showFigures}
      onFeet={setBackFeet}
      onFailed={() => setFailed3d(true)}
    />
  );

  const toMenu = () => {
    setPhase("player-turn");
    setSelectedAction(null);
    setSelectedSkillId(null);
    setSelectedItemName(null);
    setCustomInstruction("");
  };

  const skillCommands = (activePlayer?.skills ?? [])
    .filter((skill) => !skill.reaction)
    .map((skill) => {
      const why = skill.readyIn
        ? localizeUi("game.combat.marinara.readyIn", { turns: skill.readyIn })
        : skill.unavailable && SKILL_REASONS[skill.unavailable]
          ? localizeUi(SKILL_REASONS[skill.unavailable]!)
          : skill.takesAction && !skill.unavailable
            ? localizeUi("game.combat.marinara.bonusSpent")
            : null;
      return {
        id: skill.id,
        label: skill.name,
        note: skillCostLabel(skill, localizeUi),
        detail: [
          why,
          marinaraSkillEstimateLabel(skill, localizeUi),
          skill.description || localizeUi(combatSkillDescriptionKey(skill.type)),
        ]
          .filter(Boolean)
          .join(" · "),
        disabled:
          // A Classic Marinara skill says itself why it can't be used now (cost, cooldown, once a fight).
          !!skill.unavailable ||
          (activePlayer?.skillCooldowns?.[skill.id] ?? 0) > 0 ||
          (skill.slotLevel
            ? (activePlayer?.spellSlots?.[String(skill.slotLevel)] ?? 0) <= 0
            : (activePlayer?.mp ?? 0) < skill.mpCost),
        onPick: () => {
          // A skill on the user, the whole party or every foe has no one to pick: it goes at once.
          if (skill.aims === "self" || skill.aims === "party" || skill.aims === "all-enemies") {
            playSfx(COMBAT_SFX.magic);
            resolveRound({ type: "skill", skillId: skill.id, targetId: activePlayer!.id });
            return;
          }
          playSfx(COMBAT_SFX.menuSelect);
          setSelectedAction("skill");
          setSelectedSkillId(skill.id);
          setSelectedItemName(null);
          setPhase("target-select");
        },
      };
    });

  /** The command window of whoever acts, or what stands in its place. */
  const commandWindow = () => {
    if (!activePlayer) return null;
    if (phase === "player-turn") {
      const ready = skillCommands.filter((skill) => !skill.disabled).length;
      return (
        <FightMenu
          key="turn"
          root
          title={activePlayer.name}
          note={
            activePlayer.marinara
              ? localizeUi(`game.fight.rows.${activePlayer.marinara.row}`)
              : localizeUi("game.fight.round", { round })
          }
          commands={actionMenu.map((action) => ({
            id: action.id,
            main: action.id === "attack",
            label: localizeUi(`game.fight.command.${action.id}`),
            icon: action.icon,
            note:
              action.id === "skill"
                ? localizeUi("game.fight.skillsReady", { count: ready })
                : action.id === "item"
                  ? localizeUi("game.fight.itemsCarried", { count: inventoryItems.length })
                  : undefined,
            onPick: () => handleActionSelect(action.id),
          }))}
        >
          {directed?.loads?.(activePlayer)}
        </FightMenu>
      );
    }
    if (phase === "skill-select")
      return (
        <FightMenu
          key="skills"
          title={localizeUi("game.fight.command.skill")}
          note={activePlayer.name}
          commands={skillCommands}
          empty={localizeUi("ui.game.gamecombatui.noCombatSkillsAreAvailableForThisCombatant")}
          onBack={toMenu}
        />
      );
    if (phase === "item-select")
      return (
        <FightMenu
          key="items"
          title={localizeUi("game.fight.command.item")}
          note={activePlayer.name}
          commands={inventoryItems
            .filter((item) => item.quantity > 0)
            .map((item) => ({
              id: item.name,
              label: item.name,
              note: `×${item.quantity}`,
              detail:
                getCombatItemEffect(item.name, combatItemEffects)?.description ||
                localizeUi("game.fight.itemOn", { name: activePlayer.name }),
              onPick: () => handleItemSelect(item.name),
            }))}
          empty={localizeUi("ui.game.gamecombatui.noItemsAreAvailableInYourInventory")}
          onBack={toMenu}
        />
      );
    if (phase === "target-select")
      return (
        <FightMenu
          key="targets"
          title={localizeUi("game.fight.target")}
          note={
            selectedAction === "skill" && selectedSkill
              ? selectedSkill.name
              : selectedAction === "item" && selectedItemName
                ? selectedItemName
                : localizeUi("game.fight.command.attack")
          }
          commands={targets.map((one) => ({
            id: one.id,
            label: one.name,
            // The level tells two foes of one name apart.
            detail: [
              localizeUi("game.fight.levelOf", { level: one.marinara?.level ?? one.level }),
              one.marinara ? localizeUi(`game.fight.rows.${one.marinara.row}`) : null,
              one.marinara?.yielded ? localizeUi("game.combat.marinara.yielded") : null,
            ]
              .filter(Boolean)
              .join(" · "),
            note: localizeUi("game.fight.hpOf", { hp: one.hp, max: one.maxHp }),
            onPick: () => handleTargetSelect(one.id),
          }))}
          at={aimed?.id}
          onAt={setAim}
          onBack={() => {
            if (selectedAction === "skill" || selectedAction === "item") setPhase(`${selectedAction}-select`);
            else toMenu();
          }}
        />
      );
    if (phase === "custom-action")
      return (
        <section className="gm-window gm-list gm-fightmenu" data-toast-bottom-obstacle>
          <header>
            <h3>{localizeUi("game.fight.command.custom")}</h3>
          </header>
          <p className="gm-muted">{localizeUi("ui.game.gamecombatui.describeWhatYouAttemptTheGmResolvesIt")}</p>
          <textarea
            value={customInstruction}
            onChange={(event) => setCustomInstruction(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") toMenu();
              if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                submitCustomInstruction();
              }
            }}
            aria-label={localizeUi("game.fight.command.custom")}
            placeholder={localizeUi("ui.game.gamecombatui.iKickSandIntoTheRuinGuardSCracked")}
            autoFocus
          />
          <div className="gm-actions">
            <button
              type="button"
              className="gm-button is-primary"
              onClick={submitCustomInstruction}
              disabled={!customInstruction.trim() || !onCustomInstruction}
            >
              {localizeUi("ui.game.gamecombatui.askGm")}
            </button>
            <button type="button" className="gm-button" onClick={toMenu}>
              {localizeUi("game.menu.back")}
            </button>
          </div>
        </section>
      );
    return null;
  };

  /** The line under the order: the blow that lands, else what the fight waits for. */
  const toldAction = phase === "animating" && roundResult ? roundResult.actions[animatingActionIndex] : undefined;
  const message = toldAction ? (
    <ActionNarration
      action={toldAction}
      allCombatants={allCombatants}
      told={narrated.get(classicBeatId(roundResult!, animatingActionIndex))}
    />
  ) : directedBlow && phase !== "target-select" ? (
    <CombatLogLine entry={directedBlow} told={directedBlow.beat ? narrated.get(directedBlow.beat) : undefined} />
  ) : phase === "resolving" && !directed?.paused ? (
    <>
      <Spinner size="sm" />
      {selectedAction === "custom"
        ? localizeUi("ui.game.gamecombatui.theGameMasterIsAdjudicatingYourManeuver")
        : localizeUi("ui.game.gamecombatui.resolvingActions")}
    </>
  ) : phase === "target-select" ? (
    localizeUi(selectingAllyTarget ? "game.fight.chooseAlly" : "game.fight.chooseEnemy")
  ) : phase === "player-turn" && activePlayer && !rulesetFight ? (
    localizeUi("game.fight.turn", { name: activePlayer.name })
  ) : null;

  // Who acts next: a Classic Marinara fight knows it from its timeline, any other as its round is played.
  const order: Combatant[] = allCombatants.some((one) => one.marinara)
    ? allCombatants
        .filter((one) => one.marinara && one.hp > 0)
        .sort((a, b) =>
          a.id === directed?.actorId ? -1 : b.id === directed?.actorId ? 1 : a.marinara!.next - b.marinara!.next,
        )
    : turnOrder.flatMap((entry) => allCombatants.find((one) => one.id === entry.id) ?? []);

  const ended = phase === "victory" || phase === "defeat";
  const spots = stageSpots(enemies, party, stageBox, stands);

  return (
    <div
      className={cn("gm-fight gm-skin", rulesetFight && "is-rules", (ended || rulesetFight?.end) && "is-over")}
      data-game-section="combat"
      data-phase={phase}
      data-component="GameCombatUI"
      style={{ "--gm-party": Math.min(party.length, 6) } as CSSProperties}
    >
      {backdrop}
      <div className="gm-fightstage">
        {figureStage}
        <div ref={stageBoxRef} className="gm-fightground">
          {(["enemy", "player"] as const).map((side) => (
            <div key={side} data-stage-side={side} className="contents">
              {(side === "enemy" ? enemies : party).map((one) => {
                const spot = spots?.get(one.id);
                if (!spot) return null;
                const canAim = targets.includes(one);
                return (
                  <StageFighter
                    key={one.id}
                    combatant={one}
                    side={side}
                    spot={spot}
                    elements={elements}
                    figure={figures.has(one.id)}
                    isActive={one.id === actingId}
                    isAimed={aimed?.id === one.id}
                    onAim={canAim ? () => setAim(one.id) : undefined}
                    onPick={
                      canAim
                        ? () => handleTargetSelect(one.id)
                        : // A foe pressed while the commands show is aimed at.
                          phase === "player-turn" && side === "enemy" && one.hp > 0 && !rulesetFight
                          ? () => {
                              setAim(one.id);
                              handleActionSelect("attack");
                            }
                          : undefined
                    }
                    damagePopups={damagePopups.filter((popup) => popup.targetId === one.id)}
                    dialogue={isMobile ? undefined : combatDialogueLayout.byCombatantId.get(one.id)?.at(-1)}
                    onDismissDialogue={dismissCombatDialogueLine}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {!ended && !rulesetFight?.end && (
        <div className="gm-fighttop">
          {!rulesetFight && (
            <>
              <FightOrder order={order.slice(0, 8)} party={party} />
              <div className="gm-fighttools">
                {combatVoiceControls}
                {tools.map((tool) => (
                  <button key={tool.id} type="button" className="gm-hint" onClick={() => setOver(tool.id)}>
                    <Key name={tool.key} />
                    {tool.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="gm-round"
                  onClick={() => setOver("tools")}
                  aria-label={localizeUi("game.fight.more")}
                >
                  <Menu size={20} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
          {message && !rulesetFight && (
            <p className="gm-fightsay" role="status" data-game-section="combat-banner">
              {message}
            </p>
          )}
          <CombatMechanicsPanel mechanics={fightMechanics} round={round} chargingOnly />
          {!isMobile && combatDialogueLayout.unanchored.length > 0 && phase !== "intro" && (
            <CombatDialoguePanel lines={combatDialogueLayout.unanchored} voiceableSpeakers={voicedCombatSpeakerSet} />
          )}
        </div>
      )}

      {phase === "intro" && (
        <div className="gm-fightbanner">
          <h2>{localizeUi("game.fight.start")}</h2>
          <p>{enemies.map((one) => one.name).join(", ")}</p>
        </div>
      )}

      {rulesetFight && !rulesetFight.end && (
        <>
          <RulesetFightWindows
            definition={rulesetFight.definition}
            view={rulesetFight.view}
            units={allCombatants}
            weather={directed.weather}
            busy={rulesetFight.busy}
            onControl={directed.onControl}
            onSpends={rulesetFight.onSpends}
            controls={aiControls}
            onFlee={rulesetFight.onFlee}
            onYield={rulesetFight.onYield}
          />
          <div className="gm-ruledock">
            <RulesetCallouts view={rulesetFight.view} />
            <RulesetCombatMenu
              view={rulesetFight.view}
              units={allCombatants}
              marks={rulesetMarks}
              budgetLabel={rulesetFight.budgetLabel}
              defenseLabel={rulesetFight.defenseLabel}
              busy={rulesetFight.busy}
              onChoose={rulesetFight.onChoose}
              onDraw={rulesetFight.onDraw}
              onAmmo={rulesetFight.onAmmo}
              onIdea={rulesetFight.onIdea}
            />
          </div>
        </>
      )}
      {rulesetFight?.end}

      {!ended && !rulesetFight && (
        <div className="gm-fightdock">
          {activeMobileCombatDialogue && phase !== "intro" && (
            <button type="button" onClick={showNextMobileCombatDialogue} className="gm-bark is-docked">
              <b>{activeMobileCombatDialogue.character}</b> {activeMobileCombatDialogue.content}
            </button>
          )}
          <FightParty
            party={party}
            activeId={phase === "resolving" || phase === "intro" ? undefined : actingId}
            onPick={phase === "target-select" && selectingAllyTarget ? handleTargetSelect : undefined}
          />
          {phase === "target-select" && aimed && (
            <FightTarget
              target={aimed}
              odds={selectedAction === "attack" ? activePlayer?.marinaraAttackOdds?.[aimed.id] : undefined}
              estimate={
                selectedAction === "skill" && selectedSkill
                  ? marinaraSkillEstimateLabel(selectedSkill, localizeUi)
                  : selectedAction === "item"
                    ? selectedItemEffect?.description
                    : undefined
              }
            />
          )}
          {commandWindow()}
        </div>
      )}

      {ended && !rulesetFight && (
        <FightEnd
          title={localizeUi(phase === "victory" ? "game.fight.victory" : "game.fight.defeat")}
          lost={phase === "defeat"}
          note={phase === "defeat" ? localizeUi("game.combat.banner.partyFallen") : undefined}
          onContinue={() => onCombatEnd(phase, buildSummary(phase))}
        >
          {phase === "victory" && <CombatSpoils spoils={directed?.spoils} />}
        </FightEnd>
      )}

      {over === "tools" && (
        <FightWindow title={localizeUi("game.fight.more")} onClose={() => setOver(null)}>
          <ul>
            {tools.map((tool) => (
              <li key={tool.id}>
                <button type="button" onClick={() => setOver(tool.id)}>
                  <span>{tool.label}</span>
                  <tool.icon size={20} aria-hidden="true" />
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOver(null);
                  useGameMenuStore.getState().open("main");
                }}
              >
                <span>{localizeUi("game.fight.mainMenu")}</span>
                <Menu size={20} aria-hidden="true" />
              </button>
            </li>
          </ul>
        </FightWindow>
      )}
      {over === "log" && (
        <FightWindow title={localizeUi("game.fight.log")} hotkey="l" onClose={() => setOver(null)}>
          {combatLogEntries.length === 0 ? (
            <p className="gm-muted">{localizeUi("ui.game.gamecombatui.noCombatEventsRecordedYet")}</p>
          ) : (
            <ol className="gm-fightlog" ref={(list) => list?.lastElementChild?.scrollIntoView({ block: "nearest" })}>
              {combatLogEntries.map((entry) => (
                <li key={entry.id} className={entry.tone && `is-${entry.tone}`}>
                  <CombatLogLine entry={entry} told={entry.beat ? narrated.get(entry.beat) : undefined} />
                </li>
              ))}
            </ol>
          )}
          {combatControlsSlot && <div className="gm-actions">{combatControlsSlot}</div>}
        </FightWindow>
      )}
      {over === "fighters" && (
        <FightWindow title={localizeUi("game.fight.fighters")} hotkey="i" onClose={() => setOver(null)}>
          {directed?.notes?.map((note) => (
            <p key={note} className="gm-muted">
              {note}
            </p>
          ))}
          <CombatWeatherSummary weather={directed?.weather} tactical={false} />
          <CombatMechanicsPanel mechanics={fightMechanics} round={round} />
          <FightersList party={party} enemies={enemies} />
        </FightWindow>
      )}
      {over === "orders" && (
        <FightWindow title={localizeUi("game.fight.orders")} hotkey="o" onClose={() => setOver(null)}>
          {aiControls}
        </FightWindow>
      )}
    </div>
  );
}

// Sub-components

/** Who is in front: 0 in the front line, 1 behind it. */
const rowOf = (one: Combatant) => (one.marinara?.row === "back" ? 1 : 0);

const SKILL_REASONS: Partial<Record<NonNullable<CombatSkill["unavailable"]>, string>> = {
  row: "game.combat.marinara.frontRowOnly",
  immune: "game.combat.marinara.noneCanBeAffected",
  companion: "game.combat.marinara.needsCompanion",
  friend: "game.combat.marinara.needsFriend",
  unchanneled: "game.combat.marinara.channelFirst",
};

/** Lines of battle dialogue whose speaker isn't on the stage. */
function CombatDialoguePanel({
  lines,
  voiceableSpeakers,
}: {
  lines: PartyDialogueLine[];
  voiceableSpeakers: Set<string>;
}) {
  return lines.map((line, index) => (
    <p
      key={`${line.character}-${line.type}-${index}-${line.content}`}
      className={cn(
        "gm-bark is-loose",
        !voiceableSpeakers.has(normalizeTTSCharacterName(line.character)) && "is-foe",
        isShoutedCombatDialogue(line) && "is-shout",
        `is-${line.type}`,
      )}
    >
      <b>{line.character}</b> {line.content}
    </p>
  ));
}

/** The fight's special rules; with `chargingOnly`, just the one that comes this round. */
function CombatMechanicsPanel({
  mechanics,
  round,
  chargingOnly = false,
}: {
  mechanics: CombatMechanic[];
  round: number;
  chargingOnly?: boolean;
}) {
  const { t: localizeUi } = useUiTranslation();
  const shown = mechanics
    .filter((mechanic) => mechanic.name?.trim() && mechanic.description?.trim())
    .map((mechanic) => {
      const interval = Math.max(0, Math.floor(Number(mechanic.interval) || 0));
      return {
        mechanic,
        interval,
        charging: mechanic.trigger === "round_interval" && interval > 0 && round % interval === 0,
      };
    })
    .filter((one) => !chargingOnly || one.charging);
  if (shown.length === 0) return null;
  return (
    <ul className={cn("gm-mechanics", chargingOnly && "is-charging")}>
      {shown.map(({ mechanic, interval, charging }, index) => (
        <li key={`${mechanic.name}-${index}`}>
          {chargingOnly && <small>{localizeUi("ui.game.combatmechanicspanel.now")}</small>} <b>{mechanic.name}</b>:{" "}
          {interval > 0 && !charging && <small>{localizeUi("game.combat.everyRounds", { count: interval })}</small>}{" "}
          {charging && mechanic.counterplay ? mechanic.counterplay : mechanic.description}
        </li>
      ))}
    </ul>
  );
}

/** How far a 3D figure's head stands above its square, in squares. */
const FIGURE_HEAD = 0.3;

interface StageSpot {
  /** The middle of the square's foot, and the square's side, in px. */
  x: number;
  y: number;
  art: number;
}

/**
 * Where everybody stands: the foes on the left and the party on the right, each side in a front line and a line behind
 * it, never more (owner, 2026-12-23). A side with only one row and more than three in it stands two deep. Lines slant,
 * whoever is nearer the viewer further in, so nobody hides whoever is behind.
 */
function stageSpots(
  enemies: readonly Combatant[],
  party: readonly Combatant[],
  box: { width: number; height: number } | null,
  stands: boolean,
): Map<string, StageSpot> | null {
  if (!box) return null;
  const sides = [enemies, party].map((list) => {
    const lines = [0, 1].map((row) => list.filter((one) => rowOf(one) === row)).filter((line) => line.length > 0);
    if (lines.length !== 1 || list.length <= 3) return lines;
    const half = Math.ceil(list.length / 2);
    return [list.slice(0, half), list.slice(half)];
  });
  const tallest = Math.max(1, ...sides.flat().map((line) => line.length));
  const narrow = box.width < 640;
  // in squares: from one fighter to the next in line, how much further in they stand, a line's width, the ground between
  const step = stands ? (tallest > 3 ? 0.62 : 0.86) : 1.42;
  const slant = stands ? (narrow ? 0.16 : tallest > 3 ? 0.24 : 0.34) : 0;
  let across = stands ? (narrow ? 0.78 : 1.02) : 1.2;
  let between = narrow ? 0.55 : 0.95;
  // a foe's name and bar: under a figure's feet (two lines of name), over a picture
  const plate = stands ? 52 : 34;
  const deepest = Math.max(...sides.map((lines) => lines.length));
  const wide = 2 * (deepest * across + slant * (tallest - 1)) + between;
  const high = 1 + (stands ? FIGURE_HEAD : 0.35) + step * (tallest - 1);
  const art = Math.max(28, Math.floor(Math.min(stands ? 210 : 104, box.width / wide, (box.height - plate) / high)));
  // Ground left over on a wide stage goes between the lines, up to half as much again.
  const loose = Math.min(1.5, (box.width / art - 2 * slant * (tallest - 1)) / (wide - 2 * slant * (tallest - 1)));
  if (loose > 1) {
    across *= loose;
    between *= loose;
  }
  const spots = new Map<string, StageSpot>();
  // The two lines of a side don't stand level: a step's part further up behind.
  const foot = Math.min(box.height, box.height / 2 + ((high * art) / 2 + (stands ? -plate : plate) / 2));
  sides.forEach((lines, s) => {
    const out = s === 0 ? -1 : 1;
    lines.forEach((line, l) => {
      line.forEach((one, place) => {
        const behind = line.length - 1 - place;
        const spare = ((tallest - line.length) * step) / 2;
        spots.set(one.id, {
          x: box.width / 2 + out * art * (between / 2 + (l + 0.5) * across + (behind + spare / (step || 1)) * slant),
          y: foot - art * ((behind + spare) * step + (l && stands ? 0.12 : 0)),
          art,
        });
      });
    });
  });
  return spots;
}

/** Somebody on the stage: a 3D figure's spot or their picture, a foe's name and HP over it, and what is on them. */
function StageFighter({
  combatant,
  side,
  spot,
  figure,
  isActive,
  isAimed,
  onAim,
  onPick,
  damagePopups,
  dialogue,
  onDismissDialogue,
  elements,
}: {
  combatant: Combatant;
  side: "player" | "enemy";
  spot: StageSpot;
  /** They stand on this spot as a 3D figure: no picture, no frame. */
  figure: boolean;
  isActive: boolean;
  isAimed: boolean;
  /** Set while they can be picked: the pointer over them marks them. */
  onAim?: () => void;
  onPick?: () => void;
  damagePopups: DamagePopup[];
  dialogue?: PartyDialogueLine;
  onDismissDialogue: (line: PartyDialogueLine) => void;
  elements?: WorldElementSet;
}) {
  const { t: localizeUi } = useUiTranslation();
  const isKo = combatant.hp <= 0;
  const share = combatant.maxHp > 0 ? Math.max(0, Math.min(100, (combatant.hp / combatant.maxHp) * 100)) : 0;
  // An aura's colour is its element's own in a setting kit's set, else the older colours by its word, as a
  // game without a kit (Classic Game Mode) always drew them.
  const auraColor = combatant.elementAura
    ? ((elements
        ? elements.elements.find((element) => element.id === worldElementId(elements, combatant.elementAura!.element))
            ?.color
        : undefined) ?? ELEMENT_AURA_COLORS[combatant.elementAura.element])
    : undefined;
  return (
    <div
      data-stage-card=""
      data-row={combatant.marinara?.row}
      className={cn(
        "gm-fighter",
        side === "enemy" ? "is-foe" : "is-ally",
        figure && "is-figure",
        isKo && "is-down",
        isActive && "is-active",
        isAimed && "is-aimed",
      )}
      style={{ left: spot.x, top: spot.y, width: spot.art, zIndex: Math.round(spot.y) }}
    >
      {damagePopups.map((popup) => (
        <DamageNumber key={popup.id} popup={popup} />
      ))}
      <button
        type="button"
        tabIndex={-1}
        disabled={!onPick}
        onClick={onPick}
        onPointerEnter={(event) => event.pointerType === "mouse" && onAim?.()}
        aria-label={combatant.name}
        data-stage-art=""
        data-stage-fighter={combatant.id}
        data-stage-figure={figure || undefined}
        className="gm-fighter__spot"
      >
        {!figure && (
          <CombatantSpriteVisual
            combatant={combatant}
            imageClassName="h-full w-full object-cover"
            textClassName="text-2xl font-semibold"
            emojiClassName="text-3xl leading-none"
          />
        )}
      </button>
      {(side === "enemy" || !figure) && (
        <div className="gm-plate">
          <b>{combatant.name}</b>
          <i>
            <i style={{ width: `${share}%` }} />
          </i>
          {combatant.marinara?.yielded && !isKo && <em>{localizeUi("game.combat.marinara.yielded")}</em>}
        </div>
      )}
      {!isKo && ((combatant.statusEffects?.length ?? 0) > 0 || combatant.elementAura) && (
        <div className="gm-badges">
          {combatant.elementAura && (
            <span
              style={{ color: auraColor }}
              title={localizeUi("ui.game.combatantcard.value1AuraGaugeValue2", {
                value1: combatant.elementAura.element,
                value2: combatant.elementAura.gauge,
              })}
            >
              {combatant.elementAura.element}
            </span>
          )}
          {combatant.statusEffects?.slice(0, 4).map((effect, index) => (
            <span
              key={`${effect.name}-${index}`}
              className={effect.modifier > 0 ? "is-good" : "is-bad"}
              title={
                turnsCounted(effect)
                  ? localizeUi("ui.chat.statusbadges.statusTurns", {
                      name: effect.name,
                      count: effect.turnsLeft,
                    })
                  : effect.name
              }
            >
              {statusEffectNamed(effect) ? (
                <span className="gm-badges__name">{effect.name} </span>
              ) : (
                <span aria-hidden="true">{getStatusEffectEmoji(effect)}</span>
              )}
              {turnsCounted(effect) ? effect.turnsLeft : null}
            </span>
          ))}
        </div>
      )}
      {dialogue && (
        <button
          type="button"
          title={localizeUi("ui.game.combatantcard.dismissDialogue")}
          onClick={() => onDismissDialogue(dialogue)}
          className={cn(
            "gm-bark",
            isShoutedCombatDialogue(dialogue) && "is-shout",
            dialogue.type !== "side" && `is-${dialogue.type}`,
          )}
        >
          <b>{dialogue.character}</b> {dialogue.content}
        </button>
      )}
    </div>
  );
}

/** Floating damage number animation. */
function DamageNumber({ popup }: { popup: DamagePopup }) {
  const { t: localizeUi } = useUiTranslation();
  return (
    <div
      className={cn(
        "gm-damage",
        popup.isMiss
          ? "is-miss"
          : popup.isHeal
            ? "is-heal"
            : (popup.isCritical || popup.reactionLabel) && "is-critical",
      )}
      style={{ animation: `combat-damage-float ${DAMAGE_DISPLAY_MS}ms ease-out forwards` }}
    >
      {popup.reactionLabel && <small>{popup.reactionLabel}</small>}
      {popup.isMiss
        ? localizeUi("ui.game.damagenumber.miss")
        : popup.isCritical
          ? localizeUi("ui.game.damagenumber.value1", { value1: popup.amount })
          : popup.amount}
    </div>
  );
}

/** A Classic round's blow, keyed by its round and place in it. */
function classicBeatId(result: CombatRoundResult, index: number): string {
  return `r${result.round}:${index}`;
}

function classicActionBeat(action: CombatAttackResult, allCombatants: Combatant[], id: string): CombatNarrationBeat {
  const name = (combatantId: string) => allCombatants.find((c) => c.id === combatantId)?.name ?? "???";
  return {
    id,
    actor: name(action.attackerId),
    target: name(action.defenderId),
    ...(action.skillName ? { move: action.skillName } : {}),
    outcome: action.isHeal ? "heal" : action.isMiss ? "miss" : action.isCritical ? "critical" : "hit",
    ...(action.isKo ? { ko: true } : {}),
    ...(action.finalDamage === 0 ? { harmless: true } : {}),
    ...(action.element ? { element: action.element } : {}),
    ...(action.reaction ? { reaction: action.reaction.reaction } : {}),
  };
}

/** The numbers that follow a blow's prose: "Critical hit! 24 damage! Houndoom is defeated!" */
function narrationTail(
  t: TFunction,
  told: { outcome: CombatNarrationBeat["outcome"]; amount: string | number; target?: string; ko?: boolean },
  reaction?: { name: string; multiplier: string | number },
): string {
  const parts = [
    told.outcome === "miss"
      ? t("game.combat.narration.tail.miss")
      : told.outcome === "heal"
        ? t("game.combat.narration.tail.heal", { amount: told.amount })
        : reaction
          ? t("game.combat.narration.tail.reaction", {
              reaction: reaction.name,
              amount: told.amount,
              multiplier: reaction.multiplier,
            })
          : told.outcome === "critical"
            ? t("game.combat.narration.tail.critical", { amount: told.amount })
            : t("game.combat.narration.tail.damage", { amount: told.amount }),
  ];
  if (told.ko && told.outcome !== "heal" && told.outcome !== "miss")
    parts.push(t("game.combat.narration.tail.ko", { target: told.target ?? "" }));
  return parts.join(" ");
}

function classicActionTail(action: CombatAttackResult, allCombatants: Combatant[], t: TFunction): string {
  return narrationTail(
    t,
    {
      outcome: action.isHeal ? "heal" : action.isMiss ? "miss" : action.isCritical ? "critical" : "hit",
      amount: action.finalDamage,
      target: allCombatants.find((c) => c.id === action.defenderId)?.name,
      ko: action.isKo,
    },
    action.reaction ? { name: action.reaction.reaction, multiplier: action.reaction.damageMultiplier } : undefined,
  );
}

const NARRATION_OUTCOMES = ["hit", "critical", "miss", "heal"] as const;

/** A director's "action" line as a blow. Lines saved before the director named outcomes read as a
 *  hit, or a heal when they gave health. */
function directedLogBeat(entry: { id: number; params?: Record<string, string | number> }): CombatNarrationBeat | null {
  const params = entry.params;
  if (!params || typeof params.actor !== "string" || !params.actor) return null;
  const outcome =
    NARRATION_OUTCOMES.find((one) => one === params.outcome) ??
    (String(params.amount).startsWith("+") ? "heal" : "hit");
  const effect = params.effect;
  return {
    id: `d${entry.id}`,
    actor: params.actor,
    ...(typeof params.target === "string" && params.target ? { target: params.target } : {}),
    ...(typeof params.skill === "string" && params.skill ? { move: params.skill } : {}),
    outcome,
    ...(params.ko ? { ko: true } : {}),
    ...(typeof params.element === "string" && params.element ? { element: params.element } : {}),
    ...(typeof params.reaction === "string" && params.reaction ? { reaction: params.reaction } : {}),
    ...(effect === "strong" || effect === "weak" || effect === "immune" ? { effect } : {}),
  };
}

function directedLogTail(params: Record<string, string | number>, beat: CombatNarrationBeat, t: TFunction): string {
  return narrationTail(
    t,
    {
      outcome: beat.outcome,
      amount: String(params.amount ?? "").replace(/^[+−-]/, ""),
      target: beat.target,
      ko: beat.ko,
    },
    beat.reaction && params.multiplier !== undefined
      ? { name: beat.reaction, multiplier: params.multiplier }
      : undefined,
  );
}

/** A log line: the blow's prose and its numbers once told, its plain line until then. */
function CombatLogLine({ entry, told }: { entry: CombatLogEntry; told?: string }) {
  if (!told) return <>{entry.text}</>;
  return (
    <span data-combat-narration="">
      {told}
      {/* A real space, not only a margin: copied or read aloud, "a step back." ran into "8 damage!". */}
      {entry.tail && (
        <>
          {" "}
          <strong className="font-semibold text-white/90">{entry.tail}</strong>
        </>
      )}
    </span>
  );
}

function formatCombatActionNarration(action: CombatAttackResult, allCombatants: Combatant[]): string {
  const attacker = allCombatants.find((c) => c.id === action.attackerId);
  const defender = allCombatants.find((c) => c.id === action.defenderId);
  const attackerName = attacker?.name ?? "???";
  const defenderName = defender?.name ?? "???";

  let text: string;
  if (action.note) {
    text = action.note;
  } else if (action.isMiss) {
    text = action.skillName
      ? translate("ui.game.gamecombatui.log.skillMisses", {
          attacker: attackerName,
          skill: action.skillName,
          defender: defenderName,
        })
      : translate("ui.game.gamecombatui.log.attackMisses", { attacker: attackerName, defender: defenderName });
  } else if (action.isHeal) {
    text = action.skillName
      ? translate("ui.game.gamecombatui.log.skillHeals", {
          attacker: attackerName,
          skill: action.skillName,
          defender: defenderName,
          amount: action.finalDamage,
        })
      : translate("ui.game.gamecombatui.log.heals", {
          attacker: attackerName,
          amount: action.finalDamage,
          defender: defenderName,
        });
  } else if (action.reaction) {
    text = action.skillName
      ? translate("ui.game.gamecombatui.log.skillReacts", {
          attacker: attackerName,
          skill: action.skillName,
          reaction: action.reaction.reaction,
          defender: defenderName,
          damage: action.finalDamage,
          multiplier: action.reaction.damageMultiplier,
        })
      : translate("ui.game.gamecombatui.log.reacts", {
          attacker: attackerName,
          reaction: action.reaction.reaction,
          defender: defenderName,
          damage: action.finalDamage,
          multiplier: action.reaction.damageMultiplier,
        });
  } else if (action.isCritical) {
    text = action.skillName
      ? translate("ui.game.gamecombatui.log.skillCrits", {
          attacker: attackerName,
          skill: action.skillName,
          defender: defenderName,
          damage: action.finalDamage,
        })
      : translate("ui.game.gamecombatui.log.crits", {
          attacker: attackerName,
          defender: defenderName,
          damage: action.finalDamage,
        });
  } else if (action.skillName) {
    text = translate("ui.game.gamecombatui.log.skillHits", {
      attacker: attackerName,
      skill: action.skillName,
      defender: defenderName,
      damage: action.finalDamage,
    });
  } else {
    text = translate("ui.game.gamecombatui.log.hits", {
      attacker: attackerName,
      defender: defenderName,
      damage: action.finalDamage,
    });
  }

  if (action.isKo) {
    text += ` ${translate("ui.game.gamecombatui.log.defeated", { defender: defenderName })}`;
  }

  return text;
}

/** Narration text for an individual combat action. */
function ActionNarration({
  action,
  allCombatants,
  told,
}: {
  action: CombatAttackResult;
  allCombatants: Combatant[];
  /** The blow's prose, once battle narration has told it. */
  told?: string;
}) {
  const { t } = useUiTranslation();
  const text = told
    ? `${told} ${classicActionTail(action, allCombatants, t as unknown as TFunction)}`
    : formatCombatActionNarration(action, allCombatants);
  return (
    <AnimatedText
      html={text}
      className={cn(
        "min-w-0 break-words [overflow-wrap:anywhere]",
        (action.isCritical || action.isKo) && "font-semibold",
      )}
    />
  );
}

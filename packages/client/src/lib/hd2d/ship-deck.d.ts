import type { ShipDeck, ShipTopDeck } from "@marinara-engine/shared";

export function mountShipDeck(
  host: HTMLElement,
  options: {
    deck: ShipDeck | ShipTopDeck;
    kit?: unknown;
    sheets?: unknown;
    onRoom?: (index: number) => void;
    onExit?: () => void;
    onHatch?: () => void;
    dark?: boolean;
    sleepers?: Array<Array<{ name: string; about?: string }>> | null;
  },
): Promise<{ dispose(): void }>;

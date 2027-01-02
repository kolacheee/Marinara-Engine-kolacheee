import type { ShipDeck } from "@marinara-engine/shared";

export function mountShipDeck(
  host: HTMLElement,
  options: {
    deck: ShipDeck;
    kit?: unknown;
    sheets?: unknown;
    onRoom?: (index: number) => void;
    onExit?: () => void;
    dark?: boolean;
  },
): Promise<{ dispose(): void }>;

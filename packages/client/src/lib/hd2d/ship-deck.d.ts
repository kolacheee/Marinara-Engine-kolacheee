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
    /** Build mode: a click on a cell of the deck (its own coordinates); true when it took the click. */
    onCell?: (x: number, y: number) => boolean;
    dark?: boolean;
    sleepers?: Array<Array<{ name: string; about?: string }>> | null;
  },
): Promise<{ dispose(): void; mark(x?: number | null, y?: number | null): void }>;

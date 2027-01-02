import { create } from "zustand";

/** The Game Mode menu's pages, in the order Q and E turn them. */
export const GAME_MENU_PAGES = [
  "items",
  "equipment",
  "skills",
  "status",
  "journal",
  "map",
  "company",
  "camp",
  "saves",
  "settings",
] as const;
export type GameMenuPage = (typeof GAME_MENU_PAGES)[number];

interface GameMenuState {
  /** "main": the menu's first page, with the party. Null: closed. */
  page: GameMenuPage | "main" | null;
  /** Opened by its own key or button rather than from the menu: Escape goes straight back to the game. */
  direct: boolean;
  /** The party member the Equipment, Skills and Status pages show. */
  memberId: string | null;
  /** The Company page's tab. */
  companyTab: "overview" | "property" | "hiring" | "ships" | "beds";
  setCompanyTab: (tab: GameMenuState["companyTab"]) => void;
  open: (page: GameMenuPage | "main", memberId?: string) => void;
  /** Escape and the Back button: a page opened from the menu goes back to it, anything else to the game. */
  back: () => void;
  close: () => void;
  setMember: (memberId: string) => void;
  /** The player writes what they say or do: the story window shows the message box. */
  acting: boolean;
  setActing: (acting: boolean) => void;
  /** Where the 3D view on screen has the party: the town and its quarter, or the nearest place. */
  spot: { name: string; detail?: string; weather?: string | null } | null;
  /** A place picked on the Map page: the region map glides to it and shows its card once it is on screen; an
   *  empty name asks for the whole region around the party. */
  showPlace: string | null;
  /** Who does the gathering and crafting; empty: whoever is best at it. */
  worker: string;
  setWorker: (worker: string) => void;
  /** Set by the 3D map while it is on screen: tells the server where the party has walked to, before a rest or a craft. */
  partySpot: (() => Promise<{ x: number; y: number } | undefined>) | null;
}

export const useGameMenuStore = create<GameMenuState>()((set) => ({
  page: null,
  direct: false,
  memberId: null,
  companyTab: "overview",
  setCompanyTab: (companyTab) => set({ companyTab }),
  open: (page, memberId) =>
    set((state) => ({
      page,
      direct: page !== "main" && (state.page === null || (state.page !== "main" && state.direct)),
      ...(memberId ? { memberId } : {}),
    })),
  back: () => set((state) => ({ page: state.page === "main" || state.direct ? null : "main" })),
  close: () => set({ page: null }),
  setMember: (memberId) => set({ memberId }),
  acting: false,
  setActing: (acting) => set({ acting }),
  spot: null,
  showPlace: null,
  worker: "",
  setWorker: (worker) => set({ worker }),
  partySpot: null,
}));

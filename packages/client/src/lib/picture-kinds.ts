// ──────────────────────────────────────────────
// The kinds of picture the one Create with AI window makes
// ──────────────────────────────────────────────
// Every "make a picture" button of a character or persona (avatar Generate, Images › Create with AI, the sheet's
// Create, the Sprites tab's Generate) opens the same window with its Type set; changing Type keeps the connection.
// Expressions are picked, cut and named on the Sprites tab's own page, so that Type hands the window's connection,
// prompt and pictures over to it, and the page's Type hands them back.

import type { PickedImageReference } from "../components/ui/ImageReferencePicker";

export type PictureKind =
  "avatar" | "character-sheet" | "expressions" | "background" | "sticker-sheet" | "emoji-sheet" | "outfit" | "cover";

/** The Type list of a character or persona, in order. Outfit and cover belong to their own owners (an item, a book). */
export const CARD_PICTURE_KINDS: readonly PictureKind[] = [
  "avatar",
  "character-sheet",
  "expressions",
  "background",
  "sticker-sheet",
  "emoji-sheet",
];

export const PICTURE_KIND_LABEL_KEY: Record<PictureKind, string> = {
  avatar: "ui.ui.avatargenerationmodal.kindAvatar",
  "character-sheet": "ui.ui.avatargenerationmodal.kindCharacterSheet",
  expressions: "ui.ui.avatargenerationmodal.kindExpressions",
  background: "ui.ui.avatargenerationmodal.kindBackground",
  "sticker-sheet": "ui.ui.avatargenerationmodal.kindStickerSheet",
  "emoji-sheet": "ui.ui.avatargenerationmodal.kindEmojiSheet",
  outfit: "ui.ui.avatargenerationmodal.kindOutfit",
  cover: "ui.ui.avatargenerationmodal.kindCover",
};

/** The job the model picker names ("Model for …"): the Type being made, not always "Avatar images". */
export const PICTURE_KIND_JOB_KEY: Record<PictureKind, string> = {
  avatar: "connections.picker.job.avatarImages",
  "character-sheet": "connections.picker.job.images",
  expressions: "connections.picker.job.sprites",
  background: "connections.picker.job.images",
  "sticker-sheet": "connections.picker.job.images",
  "emoji-sheet": "connections.picker.job.emoji",
  outfit: "connections.picker.job.images",
  cover: "connections.picker.job.images",
};

/**
 * The Types a window offers: a card's list when the opener can save every one of them (Expressions only where the
 * Sprites tab can take the hand-over), else only the one Type it was opened for (an item's outfit, a book's cover).
 */
export function offeredPictureKinds(options: {
  cardKinds: boolean;
  canHandOffExpressions: boolean;
  fixedKind: PictureKind;
}): PictureKind[] {
  if (!options.cardKinds) return [options.fixedKind];
  return CARD_PICTURE_KINDS.filter((kind) => kind !== "expressions" || options.canHandOffExpressions);
}

/** What goes with the user from one picture page to the other when Type changes. */
export type PictureHandoff = {
  connectionId: string | null;
  /** The look typed so far; empty when the Type left was a place (a background), whose prompt is no look. */
  appearance?: string;
  /** The References row as it stood, numbered pictures in send order with their jobs. */
  references?: PickedImageReference[];
};

/**
 * One remembered image connection for every Type, so each picture starts where the last one was made. Before the
 * one window each kind kept its own; those are still read once nothing shared is stored.
 */
const SHARED_CONNECTION_KEY = "image-generator-connection:picture";
const legacyConnectionKey = (kind: string) => `image-generator-connection:${kind}`;

export function readRememberedPictureConnection(kind?: PictureKind): string | null {
  try {
    return (
      localStorage.getItem(SHARED_CONNECTION_KEY) ?? (kind ? localStorage.getItem(legacyConnectionKey(kind)) : null)
    );
  } catch {
    return null;
  }
}

export function rememberPictureConnection(connectionId: string | null) {
  try {
    if (connectionId) localStorage.setItem(SHARED_CONNECTION_KEY, connectionId);
    else localStorage.removeItem(SHARED_CONNECTION_KEY);
  } catch {
    /* storage unavailable */
  }
}

/** A short id the window sends with a request and polls for its "n of N" line. */
export function newPictureProgressId(): string {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

// ──────────────────────────────────────────────
// Library › Assets › All images (QC panel 7 p10-12, owner's call)
//
// Every picture in the profile in one list: character and persona avatars, their galleries and character sheets,
// sprites, chat gallery pictures and the profile-wide gallery. Each row names its owner and carries the existing
// route that serves it and, where one exists, the existing route that deletes it, so the page reuses both.
// Backgrounds keep their own tab. Items in Recently deleted are left out.
// ──────────────────────────────────────────────
import { PROFESSOR_MARI_ID } from "@marinara-engine/shared";
import type { DB } from "../../db/connection.js";
import { characterImages } from "../../db/schema/index.js";
import { createCharactersStorage } from "../storage/characters.storage.js";
import { createChatsStorage } from "../storage/chats.storage.js";
import { createGalleryStorage } from "../storage/gallery.storage.js";
import { createGlobalGalleryStorage } from "../storage/global-gallery.storage.js";
import { listSpriteCatalog } from "../sprites/sprite-catalog.js";
import { storedGalleryFilename } from "./gallery-file-lifecycle.js";

export type AllImageKind = "avatar" | "gallery" | "sheet" | "sprite" | "chat" | "global";

export type AllImage = {
  /** Unique across kinds. */
  key: string;
  kind: AllImageKind;
  ownerType: "character" | "persona" | "chat" | null;
  ownerId: string | null;
  ownerName: string;
  /** A label of its own when it has one (an expression, a sticker name), else "". */
  label: string;
  url: string;
  /** The existing route that deletes it (DELETE), or null when it has none here (an avatar is changed in its editor). */
  deleteUrl: string | null;
  createdAt: string;
};

function cardName(data: string) {
  try {
    const parsed = JSON.parse(data) as { name?: unknown };
    return typeof parsed?.name === "string" ? parsed.name : "";
  } catch {
    return "";
  }
}

function sheetImageId(data: string) {
  try {
    const id = (JSON.parse(data) as { extensions?: { characterSheetImageId?: unknown } })?.extensions
      ?.characterSheetImageId;
    return typeof id === "string" && id ? id : null;
  } catch {
    return null;
  }
}

const enc = encodeURIComponent;

export async function listAllImages(db: DB): Promise<AllImage[]> {
  const cardsStorage = createCharactersStorage(db);
  const cards = [
    ...(await cardsStorage.list({ library: "character" })),
    ...(await cardsStorage.list({ library: "persona" })),
  ].filter((card) => card.id !== PROFESSOR_MARI_ID);
  const images: AllImage[] = [];
  const cardsById = new Map(cards.map((card) => [card.id, card]));
  const urlBase = (id: string, persona: boolean) =>
    persona ? `/api/characters/personas/${enc(id)}` : `/api/characters/${enc(id)}`;

  for (const card of cards) {
    const persona = card.library === "persona";
    const owner = {
      ownerType: persona ? ("persona" as const) : ("character" as const),
      ownerId: card.id,
      ownerName: cardName(card.data),
    };
    if (card.avatarPath && card.avatarPath.startsWith("/api/")) {
      images.push({
        key: `avatar:${card.id}`,
        kind: "avatar",
        ...owner,
        label: "",
        url: card.avatarPath,
        deleteUrl: null,
        createdAt: card.updatedAt,
      });
    }
    for (const sprite of listSpriteCatalog(card.id).sprites) {
      images.push({
        key: `sprite:${card.id}:${sprite.expression}`,
        kind: "sprite",
        ...owner,
        label: sprite.label || sprite.expression,
        url: sprite.url,
        deleteUrl: `/api/sprites/${enc(card.id)}/${enc(sprite.expression)}`,
        createdAt: card.updatedAt,
      });
    }
  }

  const sheets = new Map(cards.map((card) => [card.id, sheetImageId(card.data)]));
  for (const image of await db.select().from(characterImages)) {
    const card = cardsById.get(image.characterId);
    if (!card) continue;
    const persona = card.library === "persona";
    const base = urlBase(card.id, persona);
    images.push({
      key: `gallery:${image.id}`,
      kind: sheets.get(card.id) === image.id ? "sheet" : "gallery",
      ownerType: persona ? "persona" : "character",
      ownerId: card.id,
      ownerName: cardName(card.data),
      label: image.customName ?? "",
      url: `${base}/gallery/file/${enc(storedGalleryFilename(image.filePath))}`,
      deleteUrl: `${base}/gallery/${enc(image.id)}`,
      createdAt: image.createdAt,
    });
  }

  // Chat pictures: one per version stack (the version on show), like the chat's own gallery.
  const chats = await createChatsStorage(db).list();
  const chatNames = new Map(chats.map((chat) => [chat.id, chat.name]));
  const chatImages = chats.length ? await createGalleryStorage(db).listByChatIds(chats.map((chat) => chat.id)) : [];
  const stacks = new Map<string, (typeof chatImages)[number]>();
  for (const image of chatImages) {
    const stack = image.variantGroupId ? `${image.chatId}:${image.variantGroupId}` : `${image.chatId}:${image.id}`;
    const shown = stacks.get(stack);
    if (
      !shown ||
      (image.variantSelected && !shown.variantSelected) ||
      (!shown.variantSelected && image.createdAt > shown.createdAt)
    )
      stacks.set(stack, image);
  }
  for (const image of stacks.values()) {
    images.push({
      key: `chat:${image.id}`,
      kind: "chat",
      ownerType: "chat",
      ownerId: image.chatId,
      ownerName: chatNames.get(image.chatId) ?? "",
      label: image.customName ?? "",
      url: `/api/gallery/file/${enc(image.chatId)}/${enc(storedGalleryFilename(image.filePath))}`,
      deleteUrl: `/api/gallery/${enc(image.id)}?chatId=${enc(image.chatId)}`,
      createdAt: image.createdAt,
    });
  }

  for (const image of await createGlobalGalleryStorage(db).listImages()) {
    images.push({
      key: `global:${image.id}`,
      kind: "global",
      ownerType: null,
      ownerId: null,
      ownerName: "",
      label: image.customName ?? "",
      url: `/api/global-gallery/file/${enc(storedGalleryFilename(image.filePath))}`,
      deleteUrl: `/api/global-gallery/${enc(image.id)}`,
      createdAt: image.createdAt,
    });
  }

  return images.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.key.localeCompare(b.key));
}

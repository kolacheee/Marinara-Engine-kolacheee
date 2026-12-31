// A command the Game Master began with a space, "[ inventory: ...]", was read by nobody and stood in the story as written.
import { RESERVED_GM_TAG_NAMES } from "@marinara-engine/shared";

const SPACED = new RegExp(`\\[[ \\t]+(${RESERVED_GM_TAG_NAMES.join("|")})[ \\t]*:`, "giu");

/** The reply with its commands written the way they are read. */
export const withTightGmTags = (reply: string): string => reply.replace(SPACED, "[$1:");

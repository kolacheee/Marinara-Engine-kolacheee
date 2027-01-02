import { File, FileAudio, FileImage, FileText } from "lucide-react";
import { IMAGE_EXTS, AUDIO_EXTS, GAME_SONGS_FOLDER, MIDI_EXTS, TEXT_EXTS } from "@marinara-engine/shared";
import type { TreeNode } from "../../hooks/use-game-assets";

export function isImage(ext?: string) {
  return IMAGE_EXTS.has(ext ?? "");
}

export function isAudio(ext?: string) {
  return AUDIO_EXTS.has(ext ?? "");
}

/** A song of the player's own, for the musicians of the 3D Overworld. */
export function isSong(node: { path: string; ext?: string }) {
  return node.path.startsWith(`${GAME_SONGS_FOLDER}/`) && (isAudio(node.ext) || MIDI_EXTS.has(node.ext ?? ""));
}

export function isEditableText(ext?: string) {
  return TEXT_EXTS.has(ext ?? "");
}

/** The Lucide icon for a file extension (lower case with its dot, such as ".png"). */
export function FileIcon({ ext, className, size }: { ext?: string; className?: string; size?: string | number }) {
  if (isImage(ext)) {
    return <FileImage className={className} size={size} />;
  }
  if (isAudio(ext) || MIDI_EXTS.has(ext ?? "")) {
    return <FileAudio className={className} size={size} />;
  }
  if (isEditableText(ext)) {
    return <FileText className={className} size={size} />;
  }
  return <File className={className} size={size} />;
}

/**
 * Recursively count files and folders inside a tree node, so the delete confirmation can warn how
 * many items go with it.
 */
export function countItems(node: TreeNode): number {
  if (node.type === "file") return 1;
  if (!node.children || node.children.length === 0) return 0;
  // Count each child: files are 1, folders are 1 (themselves) + their contents
  return node.children.reduce((sum, child) => {
    return sum + (child.type === "file" ? 1 : 1 + countItems(child));
  }, 0);
}

import type { AnimationClip, Group, Object3D, Texture } from "three";
import type { AssetPack, AssetPackKind } from "@marinara-engine/shared";
export declare function setAssetPacks(packs: readonly AssetPack[]): Promise<void>;
export declare function assetPacksReady(): Promise<void>;
export declare function assetPacksChanged(): Promise<void>;
export declare function assetPacksOfGame(packageId: string | null): void;
export declare function assetTexture(name: string, builtIn: string): Texture;
export declare function assetNewPieces(kind: AssetPackKind): AssetPack["pieces"];
export declare function assetNamed(kind: AssetPackKind, words: string | null | undefined): string | null;
export declare function assetModel(
  kind: AssetPackKind,
  name: string,
  style?: string | null,
): { root: Group; piece: AssetPack["pieces"][number]; clips: AnimationClip[] } | null;
export declare function builtIns<T>(make: () => T): T;
export declare function readAssetModel(
  dataUrl: string,
  piece?: { scale?: number; turn?: number },
): Promise<{ root: Group; clips: AnimationClip[] }>;
export declare function standIn<T extends Object3D | null>(
  kind: AssetPackKind,
  name: string,
  style: string | null | undefined,
  builtIn: T,
): Object3D | T;

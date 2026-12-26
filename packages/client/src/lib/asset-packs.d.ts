import type { Object3D } from "three";
import type { AssetPack, AssetPackKind } from "@marinara-engine/shared";
export declare function setAssetPacks(packs: readonly AssetPack[]): Promise<void>;
export declare function assetPacksReady(): Promise<void>;
export declare function assetTextureUrl(name: string, style?: string | null): string | null;
export declare function assetNewPieces(kind: AssetPackKind): AssetPack["pieces"];
export declare function standIn<T extends Object3D | null>(
  kind: AssetPackKind,
  name: string,
  style: string | null | undefined,
  builtIn: T,
): Object3D | T;

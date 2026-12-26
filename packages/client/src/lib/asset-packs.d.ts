import type { Object3D, Texture } from "three";
import type { AssetPack, AssetPackKind } from "@marinara-engine/shared";
export declare function setAssetPacks(packs: readonly AssetPack[]): Promise<void>;
export declare function assetPacksReady(): Promise<void>;
export declare function assetPacksChanged(): Promise<void>;
export declare function assetPacksOfGame(packageId: string | null): void;
export declare function assetTexture(name: string, builtIn: string): Texture;
export declare function assetNewPieces(kind: AssetPackKind): AssetPack["pieces"];
export declare function standIn<T extends Object3D | null>(
  kind: AssetPackKind,
  name: string,
  style: string | null | undefined,
  builtIn: T,
): Object3D | T;

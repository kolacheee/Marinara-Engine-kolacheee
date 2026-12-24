// platform/unzip.ts for the phone build (#11270): gzip and zlib come from fflate, as in ./zlib.ts.
// ponytail: no Brotli decoder in fflate or in a web view, so the Earth news (earth-news.json.br) is not read there and
// the lookup fails as it does with the file missing. Upgrade path: bake the news as gzip, at about a fifth more bytes.
import { gunzipSync, unzlibSync } from "fflate";
import type * as Platform from "../platform/unzip.js";
import type { WebVersionOf } from "./shape.js";
import type * as Web from "./unzip.js";

export type Shape = WebVersionOf<typeof Web, typeof Platform>;

const bufferOf = (bytes: Uint8Array) => Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);

export const gunzip: typeof Platform.gunzip = (data) => bufferOf(gunzipSync(data));
export const inflateZlib: typeof Platform.inflateZlib = (data) => bufferOf(unzlibSync(data));
export const unbrotli: typeof Platform.unbrotli = () => {
  throw new Error("Brotli is not available on phones");
};

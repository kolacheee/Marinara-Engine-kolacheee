// Whole files unzipped at once: the Earth seed's grids, its past and its news (services/game/earth-data.ts).
import zlib from "node:zlib";

export const gunzip = (data: Uint8Array): Buffer => zlib.gunzipSync(data);
/** A zlib stream (DEFLATE with a header) inflated. */
export const inflateZlib = (data: Uint8Array): Buffer => zlib.inflateSync(data);
export const unbrotli = (data: Uint8Array): Buffer => zlib.brotliDecompressSync(data);

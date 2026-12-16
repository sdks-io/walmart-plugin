import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Compression applied to the document; decompress before parsing if present */
export const CompressionAlgorithmFeeds = {
  Gzip: "GZIP",
} as const;
export type CompressionAlgorithmFeeds =
  | (typeof CompressionAlgorithmFeeds)[keyof typeof CompressionAlgorithmFeeds]
  | (string & {});

export const compressionAlgorithmFeedsSchema: EnumSchema<CompressionAlgorithmFeeds> =
  s.enumOf<CompressionAlgorithmFeeds>(CompressionAlgorithmFeeds);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CompressionAlgorithm = {
  Gzip: "GZIP",
} as const;
export type CompressionAlgorithm =
  | (typeof CompressionAlgorithm)[keyof typeof CompressionAlgorithm]
  | (string & {});

export const compressionAlgorithmSchema: EnumSchema<CompressionAlgorithm> =
  s.enumOf<CompressionAlgorithm>(CompressionAlgorithm);

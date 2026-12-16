import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compressionAlgorithmSchema, type CompressionAlgorithm } from "./compression-algorithm.js";

export type Document = {
  documentId: string;
  /** Pre-signed URL to download query result data — do not log */
  url: string;
  compressionAlgorithm?: CompressionAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const documentProperties: s.Shape<Document> = {
  documentId: s.string(),
  url: s.string(),
  compressionAlgorithm: s.optional(s.lazy(() => compressionAlgorithmSchema)),
};

export const documentInternalSchema: Schema<Document> = s.object<Document>(documentProperties, {
  additionalProperties: s.json(),
});

export const documentSchema: Schema<Document> = s.lazySchema(() =>
  s.object<Document>(
    {
      ...documentProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);

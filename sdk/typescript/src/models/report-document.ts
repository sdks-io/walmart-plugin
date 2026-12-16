import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compressionAlgorithmSchema, type CompressionAlgorithm } from "./compression-algorithm.js";

export type ReportDocument = {
  reportDocumentId: string;
  /** Pre-signed URL to download the report — do not log */
  url: string;
  compressionAlgorithm?: CompressionAlgorithm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reportDocumentProperties: s.Shape<ReportDocument> = {
  reportDocumentId: s.string(),
  url: s.string(),
  compressionAlgorithm: s.optional(s.lazy(() => compressionAlgorithmSchema)),
};

export const reportDocumentInternalSchema: Schema<ReportDocument> = s.object<ReportDocument>(
  reportDocumentProperties,
  { additionalProperties: s.json() },
);

export const reportDocumentSchema: Schema<ReportDocument> = s.lazySchema(() =>
  s.object<ReportDocument>(
    {
      ...reportDocumentProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);

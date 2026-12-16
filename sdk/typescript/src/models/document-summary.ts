import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DocumentSummary = {
  documentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentSummarySchema: Schema<DocumentSummary> = s.object<DocumentSummary>(
  {
    documentId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

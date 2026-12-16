import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentSummarySchema, type DocumentSummary } from "./document-summary.js";
import { paginationQuerySchema, type PaginationQuery } from "./pagination-query.js";
import { processingStatusSchema, type ProcessingStatus } from "./processing-status.js";

export type Query = {
  queryId: string;
  query?: string;
  processingStatus: ProcessingStatus;
  createdAt?: Date;
  updatedAt?: Date;
  /** Present only when processingStatus is DONE */
  dataDocuments?: DocumentSummary[];
  pagination?: PaginationQuery;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const querySchema: Schema<Query> = s.object<Query>(
  {
    queryId: s.string(),
    query: s.optional(s.string()),
    processingStatus: processingStatusSchema,
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    dataDocuments: s.optional(s.array(s.lazy(() => documentSummarySchema))),
    pagination: s.optional(s.lazy(() => paginationQuerySchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  competitiveSummaryRequestSchema,
  type CompetitiveSummaryRequest,
} from "./competitive-summary-request.js";

/** Request body for the `getCompetitiveSummary` operation. */
export type CompetitiveSummaryBatchRequest = {
  /** Competitive summary requests to process in the batch. Contains at least one request. */
  requests?: CompetitiveSummaryRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const competitiveSummaryBatchRequestProperties: s.Shape<CompetitiveSummaryBatchRequest> = {
  requests: s.optional(s.array(s.lazy(() => competitiveSummaryRequestSchema))),
};

export const competitiveSummaryBatchRequestInternalSchema: Schema<CompetitiveSummaryBatchRequest> =
  s.object<CompetitiveSummaryBatchRequest>(competitiveSummaryBatchRequestProperties, {
    additionalProperties: s.json(),
  });

export const competitiveSummaryBatchRequestSchema: Schema<CompetitiveSummaryBatchRequest> = s.lazySchema(() =>
  s.object<CompetitiveSummaryBatchRequest>(
    {
      ...competitiveSummaryBatchRequestProperties,
      requests: s.optional(s.array(s.lazy(() => competitiveSummaryRequestSchema)).check(s.minLength(1))),
    },
    { additionalProperties: s.json() },
  ),
);

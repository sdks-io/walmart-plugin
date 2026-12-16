import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  competitiveSummaryResponseInternalSchema,
  competitiveSummaryResponseSchema,
  type CompetitiveSummaryResponse,
} from "./competitive-summary-response.js";

/** Response schema for the `getCompetitiveSummary` operation. */
export type CompetitiveSummaryBatchResponse = {
  /** Competitive summary responses returned for the batch. */
  responses?: CompetitiveSummaryResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const competitiveSummaryBatchResponseProperties: s.Shape<CompetitiveSummaryBatchResponse> = {
  responses: s.optional(s.array(s.lazy(() => competitiveSummaryResponseInternalSchema))),
};

export const competitiveSummaryBatchResponseInternalSchema: Schema<CompetitiveSummaryBatchResponse> =
  s.object<CompetitiveSummaryBatchResponse>(competitiveSummaryBatchResponseProperties, {
    additionalProperties: s.json(),
  });

export const competitiveSummaryBatchResponseSchema: Schema<CompetitiveSummaryBatchResponse> = s.lazySchema(
  () =>
    s.object<CompetitiveSummaryBatchResponse>(
      {
        ...competitiveSummaryBatchResponseProperties,
        responses: s.optional(s.array(s.lazy(() => competitiveSummaryResponseSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
